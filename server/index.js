import express from "express";
import cors from "cors";
import { listCourses, getExam, getPool } from "./lib/store.js";
import { validateExam } from "./lib/validate.js";

const app = express();
const PORT = process.env.PORT || 8788;
const ORIGIN = process.env.CLIENT_ORIGIN || "*"; // lock to your lab's origin in prod

app.use(cors({ origin: ORIGIN }));
app.use(express.json({ limit: "4mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/courses", async (_req, res) => {
  res.json(await listCourses());
});

app.get("/api/exams/:examId", async (req, res) => {
  const exam = await getExam(req.params.examId);
  if (!exam) return res.status(404).json({ error: "exam not found" });
  res.json(exam);
});

app.get("/api/exams/:examId/pools/:pool", async (req, res) => {
  const pool = await getPool(req.params.examId, req.params.pool);
  if (pool === null) return res.status(404).json({ error: "pool not found" });
  res.json(pool);
});

// Validate an exam payload before you add it (same rules as tools/check.js).
app.post("/api/validate", (req, res) => {
  res.json(validateExam(req.body));
});

app.listen(PORT, () => console.log(`exam-content-server on :${PORT}`));
