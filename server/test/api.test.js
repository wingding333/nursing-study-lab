import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "../app.js";
import { loadConfig, parseOrigins } from "../lib/config.js";
import { issueToken, revokeToken, verifyToken } from "../lib/auth.js";

const ORIGIN = "https://studio.example";
const S = "SECRET"; // marks every value a student payload must not contain
const opt = (t, c) => [t, c, `${S}-why-${t}`];
const common = (id) => ({ id, tp: "t1", fx: `${S}-fx`, stem: `stem ${id}`, st: `${S}-st`, src: `${S}-src`, note: `${S}-note` });
const ITEMS = [
  { ...common("mc1"), fmt: "mc", o: [opt("a", 1), opt("b", 0), opt("c", 0), opt("d", 0)] },
  { ...common("sata1"), fmt: "sata", o: [opt("a", 1), opt("b", 1), opt("c", 0)] },
  { ...common("mx1"), fmt: "mx", cols: ["y", "n"], rows: [["r0", 0, `${S}-x`], ["r1", 1, `${S}-x`]] },
  { ...common("mxm1"), fmt: "mxm", cols: ["y", "n"], rows: [["r0", [0], `${S}-x`], ["r1", [0, 1], `${S}-x`]] },
  { ...common("cl1"), fmt: "cloze", s: "{0}", b: [[opt("a", 1), opt("b", 0)]] },
  { ...common("bow1"), fmt: "bow", a: [opt("a", 1), opt("b", 1), opt("c", 0)], c: [opt("d", 1), opt("e", 0)], m: [opt("f", 1), opt("g", 1), opt("h", 0)] },
  { ...common("hl1"), fmt: "hl", p: ["intro", opt("x", 1), opt("y", 0)] },
  { ...common("num1"), fmt: "num", ans: 987654, tol: 0, steps: `${S}-steps`, unit: "mL" },
  { id: "old1", topic: "t1", fx: `${S}-fx`, stem: "legacy", options: ["p", "q"], answer: 1, rationale: `${S}-r`, cite: `${S}-c` },
  { id: "odd1", stem: "unknown shape", fmt: "future", key: `${S}-key` },
];
const EXAM = {
  id: "ex1", course: "c1", title: "T", _note: `${S}-note`, chapters: [],
  topics: [{ id: "t1", chapter: "1", blueprintFocus: `${S}-bp` }],
  pools: { QB: ITEMS },
};

let dir, tokens, student, owner;
const servers = [];

async function serve(over = {}, logs = []) {
  const config = {
    ...loadConfig({ CLIENT_ORIGIN: ORIGIN, DATA_DIR: dir, AUTH_TOKENS_FILE: tokens }),
    minAnswerMs: 0,
    ...over,
  };
  config.limits = { windowMs: 60000, ip: 1000, content: 1000, answers: 1000, ...over.limits };
  const server = createApp(config, { log: (e) => logs.push(e) }).listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  servers.push(server);
  const base = `http://127.0.0.1:${server.address().port}`;
  return (path, { token = student.token, body, raw, headers = {} } = {}) =>
    fetch(base + path, {
      method: body !== undefined || raw !== undefined ? "POST" : "GET",
      headers: {
        ...(token && { authorization: `Bearer ${token}` }),
        ...((body !== undefined || raw !== undefined) && { "content-type": "application/json" }),
        ...headers,
      },
      body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined),
    });
}

let api;
before(async () => {
  dir = await mkdtemp(join(tmpdir(), "exam-"));
  await mkdir(join(dir, "exams"));
  await writeFile(join(dir, "courses.json"), JSON.stringify([{ id: "c1", title: "C", exams: ["ex1"] }]));
  await writeFile(join(dir, "exams", "ex1.json"), JSON.stringify(EXAM));
  tokens = join(dir, "secrets", "tokens.json");
  student = await issueToken(tokens, { role: "student" });
  owner = await issueToken(tokens, { role: "owner" });
  api = await serve();
});
after(async () => {
  for (const s of servers) s.close();
  await rm(dir, { recursive: true, force: true });
});

const view = async (id, call = api, token) => {
  const pool = await (await call("/api/exams/ex1/pools/QB", { token })).json();
  return pool.find((i) => i.id === id);
};

test("origin config rejects wildcards and non-origins; default is none", () => {
  for (const bad of ["*", "https://*.example", "null", "https://a.example/", "a.example", "file://x"])
    assert.throws(() => parseOrigins(bad), undefined, bad);
  assert.deepEqual(loadConfig({}).origins, []);
  assert.equal(loadConfig({}).host, "127.0.0.1");
  assert.deepEqual(parseOrigins("https://a.example, http://localhost:5173"), ["https://a.example", "http://localhost:5173"]);
});

test("CORS: listed origin allowed, others refused, never *", async () => {
  const ok = await api("/api/health", { headers: { origin: ORIGIN } });
  assert.equal(ok.headers.get("access-control-allow-origin"), ORIGIN);
  for (const origin of ["https://evil.example", "null", `${ORIGIN}.evil.example`]) {
    const r = await api("/api/health", { headers: { origin } });
    assert.equal(r.status, 403, origin);
    assert.equal(r.headers.get("access-control-allow-origin"), null);
  }
});

test("every route except health needs a valid token", async () => {
  assert.equal((await api("/api/health", { token: null })).status, 200);
  for (const path of ["/api/courses", "/api/exams/ex1", "/api/exams/ex1/pools/QB", "/api/owner/exams/ex1", "/api/nope"]) {
    assert.equal((await api(path, { token: null })).status, 401, path);
    assert.equal((await api(path, { token: "x".repeat(43) })).status, 401, path);
  }
  assert.equal((await api("/api/validate", { token: null, body: {} })).status, 401);
  assert.equal((await api("/api/exams/ex1/answers", { token: null, body: {} })).status, 401);
});

test("tokens: stored hashed, expire, revocable; no file means no access", async () => {
  const t = await issueToken(tokens, { days: 1 });
  assert.ok(!(await readFile(tokens, "utf8")).includes(t.token));
  assert.equal((await api("/api/courses", { token: t.token })).status, 200);
  await revokeToken(tokens, t.id);
  assert.equal((await api("/api/courses", { token: t.token })).status, 401);
  const e = await issueToken(tokens, { days: 1e-9 });
  await new Promise((r) => setTimeout(r, 5));
  assert.equal(await verifyToken(tokens, e.token), null);
  assert.equal(await verifyToken(join(dir, "missing.json"), student.token), null);
  await assert.rejects(issueToken(tokens, { role: "admin" }));
});

test("student payloads carry no answers, rationales, tags or unknown items", async () => {
  for (const path of ["/api/courses", "/api/exams/ex1", "/api/exams/ex1/pools/QB"]) {
    const r = await api(path);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("cache-control"), "no-store");
    const text = await r.text();
    assert.ok(!text.includes(S), path);
    assert.ok(!text.includes("987654"), path);
    assert.ok(!/"(answer|ans|tol|rationale|cite|fx|st|src|steps|blueprintFocus)"/.test(text), path);
  }
  const pool = await (await api("/api/exams/ex1/pools/QB")).json();
  assert.deepEqual(pool.map((i) => i.id), ITEMS.slice(0, -1).map((i) => i.id));
  assert.ok(pool.find((i) => i.id === "mc1").o.every((o) => typeof o === "string"));
});

test("option order is stable per token and differs between tokens", async () => {
  const first = (await view("mc1")).o.join();
  assert.equal((await view("mc1")).o.join(), first);
  const seen = new Set();
  for (let i = 0; i < 8; i++) seen.add((await view("mc1", api, (await issueToken(tokens)).token)).o.join());
  assert.ok(seen.size > 1);
});

test("grades every format against the shuffled view", async () => {
  const at = (list, ...texts) => texts.map((t) => list.indexOf(t));
  const rows = (v, by) => v.rows.map((r) => by[r]);
  const cases = {
    mc1: [(v) => ({ selected: at(v.o, "a") }), 1, 1],
    sata1: [(v) => ({ selected: at(v.o, "a", "b") }), 2, 2],
    mx1: [(v) => ({ rows: rows(v, { r0: [0], r1: [1] }) }), 2, 2],
    mxm1: [(v) => ({ rows: rows(v, { r0: [0], r1: [0, 1] }) }), 3, 3],
    cl1: [(v) => ({ blanks: at(v.b[0], "a") }), 1, 1],
    bow1: [(v) => ({ a: at(v.a, "a", "b"), c: at(v.c, "d"), m: at(v.m, "f", "h") }), 4, 5],
    hl1: [() => ({ selected: [1, 2] }), 0, 1],
    num1: [() => ({ value: "987,654" }), 1, 1],
    old1: [(v) => ({ selected: at(v.o, "q") }), 1, 1],
  };
  for (const [id, [respond, score, max]] of Object.entries(cases)) {
    const v = await view(id);
    const r = await api("/api/exams/ex1/answers", { body: { itemId: id, v: v.v, response: respond(v) } });
    const body = await r.json();
    assert.equal(r.status, 200, `${id} ${JSON.stringify(body)}`);
    assert.deepEqual([body.score, body.max], [score, max], id);
    // feedback covers this item only
    for (const other of ITEMS) if (other.id !== id) assert.ok(!JSON.stringify(body).includes(`"${other.id}"`));
  }
});

test("malformed, incomplete and stale submissions are refused without feedback", async () => {
  const v = await view("mc1");
  const send = (body) => api("/api/exams/ex1/answers", { body });
  const base = { itemId: "mc1", v: v.v };
  for (const response of [{}, { selected: [] }, { selected: [0, 1] }, { selected: [9] }, { selected: ["0"] },
    { selected: [0.5] }, { selected: [0], extra: 1 }, [0], null, "a"]) {
    const r = await send({ ...base, response });
    assert.equal(r.status, 400, JSON.stringify(response));
    assert.ok(!(await r.text()).includes(S));
  }
  assert.equal((await send({ ...base })).status, 400);
  assert.equal((await send({ ...base, response: { selected: [0] }, x: 1 })).status, 400);
  assert.equal((await send({ itemId: "../x", v: v.v, response: {} })).status, 400);
  assert.equal((await send({ itemId: "nope", v: v.v, response: {} })).status, 404);
  assert.equal((await send({ itemId: "odd1", v: v.v, response: {} })).status, 404);
  assert.equal((await send({ itemId: "mc1", v: "0".repeat(16), response: { selected: [0] } })).status, 409);
  const hl = await view("hl1");
  assert.equal((await send({ itemId: "hl1", v: hl.v, response: { selected: [0] } })).status, 400);
});

test("bad ids, prototype keys, bad JSON, wrong type and large bodies", async () => {
  for (const path of ["/api/exams/..%2Fcourses", "/api/exams/EX1", "/api/exams/ex1/pools/constructor",
    "/api/exams/ex1/pools/__proto__", "/api/exams/ex1/pools/toString"])
    assert.equal((await api(path)).status, 404, path);
  const url = "/api/exams/ex1/answers";
  const broken = await api(url, { raw: "{nope" });
  assert.equal(broken.status, 400);
  assert.deepEqual(await broken.json(), { error: "bad request" });
  assert.equal((await api(url, { raw: "x", headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await api(url, { raw: JSON.stringify({ a: "x".repeat(20000) }) })).status, 413);
});

test("owner copy is unlocked; owner routes refuse students", async () => {
  assert.equal((await api("/api/owner/exams/ex1")).status, 403);
  assert.deepEqual(await (await api("/api/owner/exams/ex1", { token: owner.token })).json(), EXAM);
  assert.equal((await api("/api/validate", { body: EXAM })).status, 403);
  const ok = await api("/api/validate", { token: owner.token, body: EXAM });
  assert.equal(ok.status, 200);
  for (const body of [{}, { pools: [] }, { pools: { QB: 1 } }, { pools: { QB: [null] } }, { pools: {}, topics: [null] }])
    assert.equal((await api("/api/validate", { token: owner.token, body })).status, 400, JSON.stringify(body));
  const many = { pools: { QB: Array.from({ length: 3001 }, () => ({})) } };
  assert.equal((await api("/api/validate", { token: owner.token, body: many })).status, 413);
});

test("rate limits: content per token, answers per token, all traffic per IP", async () => {
  const logs = [];
  const call = await serve({ limits: { content: 2, answers: 1 } }, logs);
  const codes = [];
  for (let i = 0; i < 3; i++) codes.push((await call("/api/exams/ex1")).status);
  assert.deepEqual(codes, [200, 200, 429]);
  assert.equal((await call("/api/exams/ex1", { token: owner.token })).status, 200);
  await call("/api/exams/ex1/answers", { body: {} });
  assert.equal((await call("/api/exams/ex1/answers", { body: {} })).status, 429);
  assert.ok(logs.some((l) => l.event === "rate_limited" && l.token === student.id));
  assert.ok(!JSON.stringify(logs).includes(student.token));

  const ip = await serve({ limits: { ip: 2 } });
  const guesses = [];
  for (let i = 0; i < 3; i++) guesses.push((await ip("/api/courses", { token: "g".repeat(43) })).status);
  assert.deepEqual(guesses, [401, 401, 429]);
});

test("answers faster than the minimum interval are refused", async () => {
  const call = await serve({ minAnswerMs: 60000 });
  const send = async (id) => {
    const v = await view(id, call);
    return (await call("/api/exams/ex1/answers", { body: { itemId: id, v: v.v, response: { selected: [0] } } })).status;
  };
  assert.equal(await send("mc1"), 200);
  assert.equal(await send("old1"), 429);
});
