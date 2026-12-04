// node scripts/token.mjs issue [student|owner] [days]
// node scripts/token.mjs revoke <id>
// node scripts/token.mjs list
import { issueToken, revokeToken, readTokens } from "../lib/auth.js";
import { tokensFile } from "../lib/config.js";

const [cmd, a, b] = process.argv.slice(2);
const file = tokensFile(process.env);
if (cmd === "issue") {
  const t = await issueToken(file, { role: a || "student", days: b ? Number(b) : 30 });
  console.log(`id ${t.id}  role ${t.role}  expires ${t.expires}`);
  console.log(`token (shown once): ${t.token}`);
} else if (cmd === "revoke" && a) {
  console.log((await revokeToken(file, a)) ? "revoked" : "no such id");
} else if (cmd === "list") {
  for (const t of await readTokens(file)) console.log(t.id, t.role, t.expires);
} else {
  console.error("usage: token.mjs issue [role] [days] | revoke <id> | list");
  process.exit(1);
}
