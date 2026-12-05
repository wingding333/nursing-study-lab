// Opaque bearer tokens. Only the SHA-256 of a token is stored. The file is read
// on every request so revocation takes effect at once. No file = no access.

import { createHash, randomBytes } from "node:crypto";
import { readFile, writeFile, mkdir, rename, open, rm } from "node:fs/promises";
import { dirname } from "node:path";

export const ROLES = ["student", "owner"];
const MAX_DAYS = 366;
const sha = (s) => createHash("sha256").update(s).digest("hex");

export async function readTokens(file) {
  try {
    const list = JSON.parse(await readFile(file, "utf8"));
    return Array.isArray(list) ? list.filter((t) => t && typeof t === "object") : [];
  } catch (e) {
    if (e.code === "ENOENT") return [];
    throw e;
  }
}

// Read-modify-write under a lock file, so a concurrent issue cannot undo a revoke.
async function locked(file, fn) {
  await mkdir(dirname(file), { recursive: true, mode: 0o700 });
  const lock = `${file}.lock`;
  const deadline = Date.now() + 5000;
  for (;;) {
    try {
      await (await open(lock, "wx", 0o600)).close();
      break;
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      if (Date.now() > deadline)
        throw new Error(`token file is locked; if no other token command is running, delete ${lock}`);
      await new Promise((r) => setTimeout(r, 10 + Math.random() * 20));
    }
  }
  try {
    return await fn();
  } finally {
    await rm(lock, { force: true });
  }
}

async function writeTokens(file, list) {
  await writeFile(`${file}.tmp`, JSON.stringify(list, null, 2), { mode: 0o600 });
  await rename(`${file}.tmp`, file);
}

export async function issueToken(file, { role = "student", days = 30 } = {}) {
  if (!ROLES.includes(role)) throw new Error(`role must be one of ${ROLES.join(", ")}`);
  if (!(days > 0 && days <= MAX_DAYS)) throw new Error(`days must be in (0, ${MAX_DAYS}]`);
  const token = randomBytes(32).toString("base64url");
  const record = {
    id: randomBytes(6).toString("hex"),
    role,
    hash: sha(token),
    expires: new Date(Date.now() + days * 864e5).toISOString(),
  };
  await locked(file, async () => writeTokens(file, [...(await readTokens(file)), record]));
  return { token, id: record.id, role, expires: record.expires };
}

export async function revokeToken(file, id) {
  return locked(file, async () => {
    const list = await readTokens(file);
    const next = list.filter((t) => t.id !== id);
    await writeTokens(file, next);
    return next.length !== list.length;
  });
}

export async function verifyToken(file, token) {
  const hash = sha(token);
  const hit = (await readTokens(file)).find((t) => t.hash === hash);
  // an unparseable expiry is treated as expired
  if (!hit || !ROLES.includes(hit.role) || !(Date.parse(hit.expires) > Date.now())) return null;
  return { id: hit.id, role: hit.role };
}
