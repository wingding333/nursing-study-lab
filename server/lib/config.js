import { randomBytes } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SERVER = join(dirname(fileURLToPath(import.meta.url)), "..");

export const tokensFile = (env) => env.AUTH_TOKENS_FILE || join(SERVER, ".secrets", "tokens.json");

// Comma-separated exact origins. Empty = no cross-origin browser access.
export function parseOrigins(value = "") {
  return value.split(",").map((s) => s.trim()).filter(Boolean).map((origin) => {
    let canonical = null;
    try {
      const u = new URL(origin);
      if (u.protocol === "http:" || u.protocol === "https:") canonical = u.origin;
    } catch {}
    if (canonical !== origin || origin.includes("*"))
      throw new Error(`CLIENT_ORIGIN entry "${origin}" is not an exact http(s) origin (wildcards are not allowed)`);
    return origin;
  });
}

function int(env, key, fallback, max = Number.MAX_SAFE_INTEGER) {
  if (env[key] === undefined || env[key] === "") return fallback;
  const n = Number(env[key]);
  if (!/^\d+$/.test(env[key]) || n > max) throw new Error(`${key} must be a whole number from 0 to ${max}`);
  return n;
}

export function loadConfig(env = process.env) {
  if (env.SHUFFLE_SECRET && env.SHUFFLE_SECRET.length < 32)
    throw new Error("SHUFFLE_SECRET must be at least 32 characters");
  return {
    host: env.HOST || "127.0.0.1",
    port: int(env, "PORT", 8788, 65535),
    origins: parseOrigins(env.CLIENT_ORIGIN),
    tokensFile: tokensFile(env),
    dataDir: env.DATA_DIR || join(SERVER, "data"),
    // without SHUFFLE_SECRET, option order changes on restart (clients refetch)
    secret: env.SHUFFLE_SECRET || randomBytes(32).toString("hex"),
    trustProxy: int(env, "TRUST_PROXY_HOPS", 0),
    minAnswerMs: int(env, "MIN_ANSWER_MS", 1500),
    limits: {
      windowMs: 15 * 60 * 1000,
      ip: int(env, "LIMIT_IP", 600), // all requests per IP
      content: int(env, "LIMIT_CONTENT", 30), // exam/pool reads per token
      answers: int(env, "LIMIT_ANSWERS", 300), // graded answers per token
    },
  };
}
