// CLI: validate every exam in data/exams/. Exit 1 on any problem (CI-friendly).
import { readdir, readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { validateExam } from "../lib/validate.js";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "exams");
let bad = 0;
for (const f of await readdir(dir)) {
  if (!f.endsWith(".json")) continue;
  const exam = JSON.parse(await readFile(join(dir, f), "utf8"));
  const r = validateExam(exam);
  console.log(`${f}: ${r.count} items — ${r.ok ? "OK" : r.problems.length + " problems"}`);
  for (const p of r.problems) console.log("  -", p);
  if (!r.ok) bad++;
}
process.exit(bad ? 1 : 0);
