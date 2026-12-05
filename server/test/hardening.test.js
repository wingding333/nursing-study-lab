import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm, readFile } from "node:fs/promises";
import { readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, spawnSync } from "node:child_process";
import vm from "node:vm";
import { createApp } from "../app.js";
import { loadConfig } from "../lib/config.js";
import { issueToken, revokeToken, readTokens, verifyToken } from "../lib/auth.js";
import { validateExam, validateStore } from "../lib/validate.js";

const server = join(dirname(fileURLToPath(import.meta.url)), "..");
const STEM = "one two three four five six seven eight nine ten eleven twelve thirteen";
const good = { id: "q1", tp: "t1", fx: "fact", stem: STEM, fmt: "mc", o: [["a", 1], ["b", 0]] };
const exam = (items, id = "ex1") => ({ id, course: "c1", title: "T", topics: [{ id: "t1" }], pools: { QB: items } });

let dir, tokens, student, owner, base, http;
const logs = [];
before(async () => {
  dir = await mkdtemp(join(tmpdir(), "hard-"));
  await mkdir(join(dir, "exams"));
  await writeFile(join(dir, "courses.json"), JSON.stringify([{ id: "c1", title: "C", exams: ["ex1"] }]));
  for (const id of ["ex1", "draft"]) await writeFile(join(dir, "exams", `${id}.json`), JSON.stringify(exam([good], id)));
  tokens = join(dir, "s", "tokens.json");
  student = await issueToken(tokens);
  owner = await issueToken(tokens, { role: "owner" });
  const config = loadConfig({ DATA_DIR: dir, AUTH_TOKENS_FILE: tokens });
  http = createApp(config, { log: (e) => logs.push(e) }).listen(0, "127.0.0.1");
  await new Promise((r) => http.once("listening", r));
  base = `http://127.0.0.1:${http.address().port}`;
});
after(async () => {
  http.close();
  await rm(dir, { recursive: true, force: true });
});
const get = (path, t = student.token) => fetch(base + path, { headers: { authorization: `Bearer ${t}` } });

test("exams not listed in courses.json are hidden from students", async () => {
  for (const path of ["/api/exams/draft", "/api/exams/draft/pools/QB"]) assert.equal((await get(path)).status, 404, path);
  const r = await fetch(`${base}/api/exams/draft/answers`, {
    method: "POST",
    headers: { authorization: `Bearer ${student.token}`, "content-type": "application/json" },
    body: JSON.stringify({ itemId: "q1", v: "x", response: { selected: [0] } }),
  });
  assert.equal(r.status, 404);
  assert.equal((await get("/api/exams/draft", owner.token)).status, 200);
  assert.equal((await get("/api/owner/exams/draft", owner.token)).status, 200);
  assert.equal((await get("/api/exams/ex1")).status, 200);
});

test("failed authentication is logged without the presented token", async () => {
  const guess = "z".repeat(43);
  assert.equal((await get("/api/courses", guess)).status, 401);
  assert.ok(logs.some((l) => l.event === "auth_failed" && l.path));
  assert.ok(!JSON.stringify(logs).includes(guess));
});

test("concurrent token writes lose neither issues nor revocations", async () => {
  const file = join(dir, "c", "tokens.json");
  const first = await issueToken(file);
  const [, ...issued] = await Promise.all([revokeToken(file, first.id), ...Array.from({ length: 8 }, () => issueToken(file))]);
  assert.equal((await readTokens(file)).length, 8);
  assert.equal(await verifyToken(file, first.token), null);
  for (const t of issued) assert.ok(await verifyToken(file, t.token));
});

test("junk entries in the token file are ignored, not a server error", async () => {
  const file = join(dir, "j.json");
  const t = await issueToken(file);
  await writeFile(file, JSON.stringify([null, 5, "x", ...JSON.parse(await readFile(file, "utf8"))]));
  assert.ok(await verifyToken(file, t.token));
  assert.equal(await verifyToken(file, "n".repeat(43)), null);
});

test("validation rejects items that would be unservable or mis-graded", () => {
  assert.deepEqual(validateExam(exam([good])).problems, []);
  const o = (...f) => f.map((c, i) => [`o${i}`, c]);
  const bad = {
    "unknown shape": { fmt: "future" },
    "legacy answer out of range": { fmt: undefined, o: undefined, options: ["a", "b"], answer: 2 },
    "mc two correct": { o: o(1, 1) },
    "mc none correct": { o: o(0, 0) },
    "sata none correct": { fmt: "sata", o: o(0, 0) },
    "mx column out of range": { fmt: "mx", cols: ["y"], rows: [["r", 3]] },
    "mxm answer not a list": { fmt: "mxm", cols: ["y"], rows: [["r", 0]] },
    "cloze without placeholder": { fmt: "cloze", s: "none", b: [o(1, 0)] },
    "cloze two correct": { fmt: "cloze", s: "{0}", b: [o(1, 1)] },
    "bow wrong key counts": { fmt: "bow", a: o(1, 0), c: o(1), m: o(1, 1) },
    "hl nothing correct": { fmt: "hl", p: ["a", ["b", 0]] },
    "bad exhibit": { ex: [null] },
    "id the API cannot accept": { id: "has space" },
    "non-string id": { id: 7 },
    "no topic": { tp: undefined },
    "unknown lab topic": { tp: "nope" },
    "non-string stem": { stem: { toString: 1 } },
  };
  for (const [name, over] of Object.entries(bad))
    assert.equal(validateExam(exam([{ ...good, ...over }])).ok, false, name);
});

test("every lab question passes the answer-key checks", () => {
  const build = join(server, "..", "build");
  const ctx = vm.createContext({ store: { get: (_k, d) => d }, G: [], esc: String });
  vm.runInContext("var QB=[],NGN=[];", ctx);
  for (const f of ["qengine.js", ...readdirSync(build).filter((f) => /^(qb|ng)_.*\.js$/.test(f)).sort()])
    vm.runInContext(readFileSync(join(build, f), "utf8"), ctx);
  const all = JSON.parse(vm.runInContext("JSON.stringify([...QB,...NGN])", ctx));
  const items = all.flatMap((q) => (!q.fmt && q.items ? q.items.map((x, i) => ({ ...x, id: `${q.id}.${i}`, tp: q.tp })) : [q]));
  const shape = validateExam({ pools: { QB: items } }).problems.filter((p) => /^(bad item|bad id)/.test(p));
  assert.deepEqual(shape, []);
});

test("store check: ids match filenames, listed exams exist", async () => {
  assert.equal((await validateStore(server + "/data")).ok, true);
  const d = join(dir, "store");
  await mkdir(join(d, "exams"), { recursive: true });
  await writeFile(join(d, "courses.json"), JSON.stringify([{ id: "c1", title: "C", exams: ["gone", "a"] }]));
  await writeFile(join(d, "exams", "a.json"), JSON.stringify(exam([good], "other")));
  await writeFile(join(d, "exams", "broken.json"), "{");
  const text = (await validateStore(d)).problems.join("\n");
  for (const want of [/gone/, /a\.json.*id/, /broken\.json/]) assert.match(text, want);
  const cli = spawnSync(process.execPath, ["scripts/validate-all.mjs"], { cwd: server, env: { ...process.env, DATA_DIR: d } });
  assert.equal(cli.status, 1);
});

test("config rejects blank, non-decimal and out-of-range numbers", () => {
  for (const env of [{ PORT: " " }, { PORT: "1e3" }, { PORT: "70000" }, { LIMIT_IP: "0x10" }, { TRUST_PROXY_HOPS: "-1" }])
    assert.throws(() => loadConfig(env), undefined, JSON.stringify(env));
  assert.equal(loadConfig({ PORT: "9000" }).port, 9000);
});

const start = (env) => spawn(process.execPath, ["index.js"], { cwd: server, env: { ...process.env, PORT: "0", ...env } });
const exit = (child) => new Promise((r) => child.once("exit", (code, signal) => r({ code, signal })));

test("process exits cleanly on SIGTERM", { timeout: 10000 }, async () => {
  const child = start({});
  await new Promise((r) => child.stdout.once("data", r));
  child.kill("SIGTERM");
  assert.deepEqual(await exit(child), { code: 0, signal: null });
});

test("process refuses to start without readable content", { timeout: 10000 }, async () => {
  const child = start({ DATA_DIR: join(dir, "nowhere") });
  const timer = setTimeout(() => child.kill("SIGKILL"), 4000);
  assert.equal((await exit(child)).code, 1);
  clearTimeout(timer);
});
