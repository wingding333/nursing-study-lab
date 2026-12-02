// File-based content store. Content travels as plain JSON, so the whole data/
// tree can be bundled into the desktop app or copied to a cloud host unchanged.
//
// Layout:
//   data/courses.json          -> [{ id, title, exams:[examId,...] }]
//   data/exams/<examId>.json   -> one exam (see schema in README)
//
// Adding future exam content = drop a new data/exams/<id>.json and list it in
// courses.json. No code change.

import { readFile, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "data");

async function readJSON(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

export async function listCourses() {
  return readJSON(join(ROOT, "courses.json"));
}

export async function getExam(examId) {
  // examId is validated against the on-disk listing before use (no path traversal).
  const files = await readdir(join(ROOT, "exams"));
  const name = `${examId}.json`;
  if (!files.includes(name)) return null;
  return readJSON(join(ROOT, "exams", name));
}

export async function getPool(examId, poolKey) {
  const exam = await getExam(examId);
  if (!exam) return null;
  return exam.pools?.[poolKey] ?? null;
}
