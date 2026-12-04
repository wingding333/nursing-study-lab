// Runs the lab's grade() (build/qengine.js) and the server's grade() on the lab's
// own question pools and compares score and max. The lab files are read only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { grade, BadResponse } from "../lib/grade.js";
import { normalise } from "../lib/items.js";
import { publicItem, viewOrders } from "../lib/publicView.js";

const build = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "build");
const ctx = vm.createContext({ store: { get: (_k, d) => d }, G: [], esc: String });
vm.runInContext("var QB=[],NGN=[];", ctx);
vm.runInContext(readFileSync(join(build, "qengine.js"), "utf8"), ctx);
for (const f of readdirSync(build).filter((f) => /^(qb|ng)_.*\.js$/.test(f)).sort())
  vm.runInContext(readFileSync(join(build, f), "utf8"), ctx);
const all = JSON.parse(vm.runInContext("JSON.stringify([...QB,...NGN])", ctx));
// NGN also holds unfolding cases: containers whose .items are graded by the same grade()
const cases = all.filter((c) => !c.fmt && Array.isArray(c.items));
const pool = [
  ...all.filter((q) => !cases.includes(q)),
  ...cases.flatMap((c) => c.items.map((q, i) => ({ ...q, id: `${c.id}.${i}`, tp: c.tp }))),
];

let seed = 7;
const rnd = (n) => (seed = (seed * 48271) % 2147483647) % n;
const some = (n) => Array.from({ length: n }, (_, i) => i).filter(() => rnd(2));

// build matching (lab selection state, server response) pairs from authored indexes
function attempt(q, ord) {
  const shown = (order, i) => order.indexOf(i);
  const flags = (list) => Object.fromEntries(list.map((i) => [i, true]));
  const take = (n, k) => {
    const all = Array.from({ length: n }, (_, i) => i);
    return Array.from({ length: k }, () => all.splice(rnd(all.length), 1)[0]);
  };
  switch (q.fmt) {
    case "mc": {
      const i = rnd(q.o.length);
      return [flags([i]), { selected: [shown(ord.o, i)] }];
    }
    case "sata": {
      const s = some(q.o.length);
      return [flags(s), { selected: s.map((i) => shown(ord.o, i)) }];
    }
    case "hl": {
      const s = some(q.p.length).filter((i) => typeof q.p[i] !== "string");
      return [flags(s), { selected: s }];
    }
    case "mx":
    case "mxm": {
      const picks = q.rows.map(() => (q.fmt === "mx" ? [rnd(q.cols.length)] : some(q.cols.length)));
      return [Object.fromEntries(picks.map((p, i) => [i, flags(p)])), { rows: ord.rows.map((i) => picks[i]) }];
    }
    case "cloze": {
      const picks = q.b.map((b) => rnd(b.length));
      return [{ ...picks }, { blanks: picks.map((p, bi) => shown(ord.b[bi], p)) }];
    }
    case "bow": {
      const picks = { a: take(q.a.length, 2), c: take(q.c.length, 1), m: take(q.m.length, 2) };
      return [
        Object.fromEntries(Object.entries(picks).map(([k, v]) => [k, flags(v)])),
        Object.fromEntries(Object.entries(picks).map(([k, v]) => [k, v.map((i) => shown(ord[k], i))])),
      ];
    }
    case "num": {
      const v = String([q.ans, q.ans + (q.tol || 0), q.ans + (q.tol || 0) + 1, 0, "abc"][rnd(5)]);
      return [{ v }, { value: v }];
    }
  }
}

test("unfolding case containers are not served (not supported yet)", () => {
  for (const c of cases) assert.equal(publicItem(c, "k", "s"), null, c.id);
});

test("every lab question has a servable shape", (t) => {
  t.diagnostic(`${cases.length} case containers, ${pool.length} questions`);
  assert.ok(pool.length > 100, `only ${pool.length} items loaded`);
  assert.deepEqual(pool.filter((q) => !normalise(q)).map((q) => q.id), []);
  for (const raw of pool) assert.ok(publicItem(raw, "k", "s"), raw.id);
});

test("server scores match build/qengine.js", (t) => {
  let compared = 0;
  const formats = new Set();
  for (const raw of pool) {
    const q = normalise(raw);
    const ord = viewOrders(q, "k", "s");
    for (let n = 0; n < 25; n++) {
      const [sel, response] = attempt(q, ord);
      ctx.q = raw;
      ctx.st = { sel };
      const lab = vm.runInContext("grade(q,st)", ctx);
      if (lab === null) {
        assert.throws(() => grade(q, ord, response), BadResponse, q.id);
      } else {
        const mine = grade(q, ord, response);
        assert.deepEqual([mine.score, mine.max], [lab.s, lab.m], `${q.id} ${JSON.stringify(response)}`);
      }
      compared++;
    }
    formats.add(q.fmt);
  }
  t.diagnostic(`${pool.length} items, ${compared} attempts, formats ${[...formats].sort().join(",")}`);
});
