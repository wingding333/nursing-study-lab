import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { createStore, getPool, findItem } from "./lib/store.js";
import { validateExam, MAX_ITEMS } from "./lib/validate.js";
import { publicExam, publicPool, publicItem, viewOrders } from "./lib/publicView.js";
import { normalise, ITEM_ID } from "./lib/items.js";
import { grade, BadResponse } from "./lib/grade.js";
import { verifyToken } from "./lib/auth.js";

const EXAM_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const POOL_KEY = /^[A-Za-z][A-Za-z0-9_]{0,31}$/;

const fail = (res, status, error) => res.status(status).json({ error });
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function createApp(config, { log = (entry) => console.log(JSON.stringify(entry)) } = {}) {
  const app = express();
  const store = createStore(config.dataDir);
  const lastAnswer = new Map(); // token id -> ms of last graded answer

  app.disable("x-powered-by");
  app.set("trust proxy", config.trustProxy);

  app.use((req, res, next) => {
    res.set({
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    });
    next();
  });

  const limiter = (limit, keyed) =>
    rateLimit({
      windowMs: config.limits.windowMs,
      limit,
      standardHeaders: true,
      legacyHeaders: false,
      ...(keyed && { keyGenerator: (req) => req.auth.id }),
      handler: (req, res) => {
        log({ event: "rate_limited", token: req.auth?.id, ip: req.ip, path: req.path });
        fail(res, 429, "too many requests");
      },
    });

  app.use(limiter(config.limits.ip, false)); // also bounds token guessing

  app.use((req, res, next) => {
    const origin = req.get("origin");
    if (origin !== undefined && !config.origins.includes(origin)) return fail(res, 403, "origin not allowed");
    next();
  });
  app.use(cors({
    origin: config.origins.length ? config.origins : false,
    methods: ["GET", "POST"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }));

  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  const authenticate = wrap(async (req, res, next) => {
    const m = /^Bearer ([A-Za-z0-9_-]{20,128})$/.exec(req.get("authorization") || "");
    const auth = m && (await verifyToken(config.tokensFile, m[1]));
    if (!auth) {
      log({ event: "auth_failed", ip: req.ip, path: req.originalUrl.split("?")[0].slice(0, 200) });
      res.set("WWW-Authenticate", "Bearer");
      return fail(res, 401, "authentication required");
    }
    req.auth = auth;
    next();
  });
  const ownerOnly = (req, res, next) => (req.auth.role === "owner" ? next() : fail(res, 403, "owner only"));
  const contentLimit = limiter(config.limits.content, true);
  const answerLimit = limiter(config.limits.answers, true);

  app.use("/api", authenticate); // everything below needs a token

  const loadExam = wrap(async (req, res, next) => {
    const { examId } = req.params;
    req.exam = EXAM_ID.test(examId) ? await store.getExam(examId) : null;
    // a file not yet listed in courses.json is a draft: owner only
    if (!req.exam || (req.auth.role !== "owner" && !(await store.isPublished(examId))))
      return fail(res, 404, "exam not found");
    next();
  });
  const scope = (req) => `${req.auth.id}|${req.params.examId}`;

  app.get("/api/courses", wrap(async (_req, res) => {
    const courses = await store.listCourses();
    res.json(courses.map((c) => ({ id: c.id, title: c.title, exams: c.exams })));
  }));

  app.get("/api/exams/:examId", contentLimit, loadExam, (req, res) => {
    log({ event: "exam_read", token: req.auth.id, exam: req.params.examId });
    res.json(publicExam(req.exam, config.secret, scope(req)));
  });

  app.get("/api/exams/:examId/pools/:pool", contentLimit, loadExam, (req, res) => {
    const pool = POOL_KEY.test(req.params.pool) ? getPool(req.exam, req.params.pool) : null;
    if (!pool) return fail(res, 404, "pool not found");
    log({ event: "pool_read", token: req.auth.id, exam: req.params.examId, pool: req.params.pool });
    res.json(publicPool(pool, config.secret, scope(req)));
  });

  const jsonBody = (limit) => [
    (req, res, next) => (req.is("application/json") ? next() : fail(res, 415, "send application/json")),
    express.json({ limit }),
  ];

  app.post("/api/exams/:examId/answers", answerLimit, jsonBody("8kb"), loadExam, (req, res) => {
    const body = req.body;
    const keys = body && !Array.isArray(body) ? Object.keys(body).sort().join() : "";
    if (keys !== "itemId,response,v") return fail(res, 400, "body needs exactly: itemId, v, response");
    if (typeof body.itemId !== "string" || !ITEM_ID.test(body.itemId) || typeof body.v !== "string")
      return fail(res, 400, "invalid itemId or v");
    const raw = findItem(req.exam, body.itemId);
    const q = raw && normalise(raw);
    if (!q) return fail(res, 404, "item not found");
    if (publicItem(raw, config.secret, scope(req)).v !== body.v)
      return fail(res, 409, "item view is out of date; fetch it again");

    const now = Date.now();
    if (now - (lastAnswer.get(req.auth.id) ?? -Infinity) < config.minAnswerMs) {
      log({ event: "too_fast", token: req.auth.id, item: q.id });
      return fail(res, 429, "answering too fast");
    }

    let result;
    try {
      result = grade(q, viewOrders(q, config.secret, scope(req)), body.response);
    } catch (e) {
      if (e instanceof BadResponse) return fail(res, 400, e.message);
      throw e;
    }
    lastAnswer.set(req.auth.id, now);
    log({ event: "answer", token: req.auth.id, exam: req.params.examId, item: q.id, score: result.score, max: result.max });
    res.json({
      itemId: q.id,
      ...result,
      ...(q.rationale && { rationale: q.rationale }),
      ...(q.st && { strategy: q.st }),
      ...(q.src && { source: q.src }),
    });
  });

  // The owner's copy is unlocked: full content, answers included.
  app.get("/api/owner/exams/:examId", ownerOnly, loadExam, (req, res) => {
    log({ event: "owner_read", token: req.auth.id, exam: req.params.examId });
    res.json(req.exam);
  });

  app.post("/api/validate", ownerOnly, jsonBody("4mb"), (req, res) => {
    const exam = req.body;
    const pools = exam?.pools;
    const shaped =
      pools && typeof pools === "object" && !Array.isArray(pools) &&
      Object.values(pools).every((a) => Array.isArray(a) && a.every((it) => it && typeof it === "object")) &&
      (exam.topics === undefined || (Array.isArray(exam.topics) && exam.topics.every((t) => t && typeof t === "object")));
    if (!shaped) return fail(res, 400, "not an exam: pools must be an object of item arrays");
    if (Object.values(pools).reduce((n, a) => n + a.length, 0) > MAX_ITEMS)
      return fail(res, 413, `more than ${MAX_ITEMS} items`);
    res.json(validateExam(exam));
  });

  app.use((_req, res) => fail(res, 404, "not found"));

  // no stack traces or parser details to clients
  app.use((err, req, res, _next) => {
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) log({ event: "error", token: req.auth?.id, message: err.message });
    fail(res, status, status === 413 ? "payload too large" : status === 500 ? "server error" : "bad request");
  });

  return app;
}
