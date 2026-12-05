// File-based content store. Content travels as plain JSON.
//
// Layout (under DATA_DIR, default server/data):
//   courses.json          -> [{ id, title, exams:[examId,...] }]
//   exams/<examId>.json   -> one exam (see schema in README)
//
// Adding future exam content = drop a new exams/<id>.json and list it in
// courses.json. No code change.
//
// Everything returned here includes answers. Student routes must pass it
// through lib/publicView.js first.

import { readFile, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "data");

export function createStore(root = DEFAULT_ROOT) {
  const readJSON = async (path) => JSON.parse(await readFile(path, "utf8"));
  const listCourses = () => readJSON(join(root, "courses.json"));
  return {
    listCourses,
    async isPublished(examId) {
      return (await listCourses()).some((c) => Array.isArray(c.exams) && c.exams.includes(examId));
    },
    // throws if the content tree cannot be read (used at startup)
    async check() {
      if (!Array.isArray(await listCourses())) throw new Error("courses.json must be an array");
      await readdir(join(root, "exams"));
    },
    async getExam(examId) {
      // matched against the on-disk listing before use (no path traversal)
      const files = await readdir(join(root, "exams"));
      const name = `${examId}.json`;
      if (!files.includes(name)) return null;
      return readJSON(join(root, "exams", name));
    },
  };
}

// Own properties only, so keys like "constructor" never resolve.
export function getPool(exam, key) {
  const pools = exam?.pools || {};
  return Object.hasOwn(pools, key) && Array.isArray(pools[key]) ? pools[key] : null;
}

export function findItem(exam, itemId) {
  for (const key of Object.keys(exam.pools || {})) {
    const hit = (getPool(exam, key) || []).find((it) => it && it.id === itemId);
    if (hit) return hit;
  }
  return null;
}
