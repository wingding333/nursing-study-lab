// Converts the lab's build/*.js pool arrays into this server's exam JSON schema.
//
// The lab stores pools as JS arrays (ADR-3). This script loads those modules in
// a sandbox, maps each item to { id, topic, fx, stem, options, answer, rationale,
// cite }, groups by pool key, and writes data/exams/<examId>.json.
//
// Usage: node scripts/import-lab-pools.mjs nurs316-exam4
//
// Left as a documented stub because the mapping depends on each pool file's
// variable name and item shape; fill `POOLS` with { key, file, varName } rows
// from build/ once the final field names are frozen after the audits land.

const POOLS = [
  // { key: "QB", file: "../../build/qb_ch50a.js", varName: "QB_CH50A", topicFrom: (it) => it.tp },
  // ...
];

if (POOLS.length === 0) {
  console.log("import stub: fill POOLS[] with build/ pool files to run a real import.");
  process.exit(0);
}
