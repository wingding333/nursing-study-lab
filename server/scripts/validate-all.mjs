// CLI: validate the content tree (DATA_DIR, default server/data). Exit 1 on any problem.
import { loadConfig } from "../lib/config.js";
import { validateStore } from "../lib/validate.js";

const { ok, exams, problems } = await validateStore(loadConfig().dataDir);
for (const e of exams) console.log(`${e.file}: ${e.count} items, ${e.problems.length ? `${e.problems.length} problems` : "OK"}`);
for (const p of problems) console.log("  -", p);
process.exit(ok ? 0 : 1);
