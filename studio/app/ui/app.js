"use strict";
// All server and document text goes in through textContent. No innerHTML anywhere in this file.
const main = document.getElementById("main");
const nav = document.getElementById("nav");
const message = document.getElementById("message");
let me = null;
let timer = null;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key === "text") node.textContent = value;
    else if (value !== false && value != null) node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat(Infinity).filter((c) => c != null && c !== false));
  return node;
}

function fail(error) {
  message.textContent = error.message || "Something went wrong";
  message.hidden = false;
}

// A button that reports errors and cannot be double-submitted.
function action(label, run, cls) {
  const button = el("button", { type: "button", class: cls, text: label });
  button.addEventListener("click", async () => {
    message.hidden = true;
    button.disabled = true;
    try { await run(); } catch (error) { fail(error); }
    button.disabled = false;
  });
  return button;
}

function cookie(suffix) {
  const found = document.cookie.split("; ").map((c) => c.split("="))
    .find(([name]) => name === "__Host-" + suffix || name === suffix);
  return found ? found[1] : "";
}

async function api(path, body) {
  const options = { credentials: "same-origin" };
  if (body !== undefined) {
    options.method = "POST";
    options.headers = { "Content-Type": "application/json", "X-CSRF-Token": cookie("studio-csrf") };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(path, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || data.detail || "Request failed");
  return data;
}

const fromB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const toB64 = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer)))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function register(code) {
  const { challenge_id, options } = await api("/api/auth/register/begin", { code });
  options.challenge = fromB64(options.challenge);
  options.user.id = fromB64(options.user.id);
  options.excludeCredentials = [];
  const c = await navigator.credentials.create({ publicKey: options });
  await api("/api/auth/register/complete", { code, challenge_id, credential: {
    id: c.id, rawId: toB64(c.rawId), type: c.type, authenticatorAttachment: c.authenticatorAttachment, response: {
      transports: c.response.getTransports(),
      clientDataJSON: toB64(c.response.clientDataJSON),
      attestationObject: toB64(c.response.attestationObject) } } });
}

async function login() {
  const { challenge_id, options } = await api("/api/auth/login/begin", {});
  options.challenge = fromB64(options.challenge);
  options.allowCredentials = [];
  const c = await navigator.credentials.get({ publicKey: options });
  await api("/api/auth/login/complete", { challenge_id, credential: {
    id: c.id, rawId: toB64(c.rawId), type: c.type, authenticatorAttachment: c.authenticatorAttachment, response: {
      clientDataJSON: toB64(c.response.clientDataJSON),
      authenticatorData: toB64(c.response.authenticatorData),
      signature: toB64(c.response.signature) } } });
  me = await api("/api/me");
  await go(home);
}

async function go(screen, ...args) {
  clearInterval(timer);
  message.hidden = true;
  try {
    const parts = await screen(...args);
    main.replaceChildren(...parts.flat(Infinity).filter(Boolean));
    drawNav();
    window.scrollTo(0, 0);
  } catch (error) { fail(error); }
}

const staff = () => me && (me.role === "owner" || me.role === "editor");

function drawNav() {
  nav.replaceChildren();
  if (!me) return;
  nav.append(action("Study", () => go(home)));
  if (staff()) nav.append(action("Grading", () => go(grading)));
  if (me.role === "owner") nav.append(action("Manage", () => go(manage)));
  nav.append(action("Sign out", async () => {
    await api("/api/auth/logout", {});
    me = null;
    await go(welcome);
  }));
}

async function welcome() {
  const code = el("input", { id: "code", autocomplete: "off", size: 44 });
  return [el("h1", { text: "Sign in" }),
    el("section", {}, el("p", { text: "Use the passkey you registered for this server. Only Touch ID on a Mac or Windows Hello is accepted; security keys and phones are not." }),
      action("Sign in with passkey", login, "primary")),
    el("section", {}, el("h2", { text: "First time here" }),
      el("label", { class: "field", for: "code", text: "Registration code" }), code,
      el("div", { class: "row" }, action("Register passkey", async () => {
        await register(code.value.trim());
        await login();
      })))];
}

async function home() {
  const [collections, exams] = await Promise.all([api("/api/collections"), api("/api/exams")]);
  const cards = collections.map((c) => {
    const count = el("input", { type: "number", min: 1, max: 100, value: 10, "aria-label": "Number of questions" });
    const level = el("select", { "aria-label": "Difficulty" },
      el("option", { value: "", text: "Any difficulty" }),
      ["easy", "medium", "hard"].map((d) => el("option", { value: d, text: d })));
    const minutes = el("input", { type: "number", min: 1, max: 360, placeholder: "Minutes",
      "aria-label": "Time limit in minutes" });
    const immediate = me.immediate_reveal && el("input", { type: "checkbox" });
    return el("section", {}, el("h2", { text: c.name }),
      el("div", { class: "row" }, count, level, minutes,
        immediate && el("label", {}, immediate, " Show answers as I go")),
      el("div", { class: "row" },
        action("Start exam", async () => {
          const { id } = await api("/api/exams", { collection_id: c.id, count: Number(count.value),
            difficulty: level.value || null, immediate: Boolean(immediate && immediate.checked),
            time_limit_seconds: minutes.value ? Number(minutes.value) * 60 : null });
          await go(exam, id);
        }, "primary"),
        action("Flashcards", () => go(flashcards, c.id)),
        staff() && action("Library and review", () => go(library, c))));
  });
  const past = exams.map((e) => el("section", {},
    el("p", { text: new Date(e.created_at).toLocaleString() }),
    el("progress", { max: e.total, value: e.answered, "aria-label": "Questions answered" }),
    el("p", { class: "muted", text: `${e.answered} of ${e.total} answered` +
      (e.closed ? `, ${e.points} points` : ", in progress") +
      (e.closed && e.awaiting_grading ? `, ${e.awaiting_grading} awaiting grading` : "") }),
    action(e.closed ? "Review" : "Resume", () => go(exam, e.id))));
  return [el("h1", { text: "Study" }),
    cards.length ? cards : el("section", { text: "No collections are shared with you yet." }),
    past.length ? [el("h1", { text: "Your exams" }), past] : null,
    action("Download my data", async () => {
      const data = await api("/api/me/export");
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      el("a", { href: url, download: "my-study-data.json" }).click();
      URL.revokeObjectURL(url);
    })];
}

function answerControls(q) {
  if (q.qtype === "short") {
    const box = el("textarea", { "aria-label": "Your answer", maxlength: 4000 });
    box.value = q.answer || "";
    box.disabled = q.answered;
    return { nodes: [box], value: () => box.value.trim() || null };
  }
  const type = q.qtype === "msel" ? "checkbox" : "radio";
  const inputs = q.options.map((o) => {
    const input = el("input", { type, name: q.id, value: o.id, disabled: q.answered });
    input.checked = (q.answer || []).includes(o.id);
    return { input, node: el("label", { class: "option" }, input, el("span", { text: o.text })) };
  });
  return { nodes: inputs.map((i) => i.node), value: () => {
    const picked = inputs.filter((i) => i.input.checked).map((i) => i.input.value);
    return picked.length ? picked : null;
  } };
}

function keyBlock(q) {
  const names = new Map(q.options.map((o) => [o.id, o.text]));
  const verdict = q.score === 1 ? ["good", "Correct"] : q.score === 0 ? ["bad", "Incorrect"]
    : q.score != null ? ["muted", `Scored ${q.score}`]
    : q.answered ? ["muted", "Awaiting grading"] : ["bad", "Not answered"];
  return el("div", {}, el("p", { class: verdict[0], text: verdict[1] }),
    el("p", { text: "Answer: " + q.key.correct.map((c) => names.get(c) || c).join("; ") }),
    el("p", { text: q.key.explanation }),
    q.key.rubric && el("p", { class: "muted", text: "Rubric: " + q.key.rubric }),
    q.key.sources.map((s) => el("blockquote", {}, el("div", { text: s.quote }),
      el("small", { class: "muted", text: "Source " + Object.entries(s.locator || {})
        .map(([k, v]) => `${k} ${v}`).join(", ") }))));
}

async function exam(id) {
  const data = await api("/api/exams/" + id);
  const parts = [el("h1", { text: data.closed ? "Results" : "Exam" })];
  if (data.summary) parts.push(el("section", { id: "summary", text:
    `${data.summary.points} of ${data.summary.total} points. ${data.summary.answered} answered, ` +
    `${data.summary.awaiting_grading} awaiting grading.` }));
  if (data.seconds_left != null) {
    const clock = el("p", { class: "muted", role: "timer" });
    const end = Date.now() + data.seconds_left * 1000;
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = `Time left ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      // reload once at zero; the server decides whether the exam is closed
      if (!left) { clearInterval(timer); setTimeout(() => go(exam, id), 1500); }
    };
    timer = setInterval(tick, 1000);
    tick();
    parts.push(clock);
  }
  // Saving replaces only that card, so unsaved choices on other questions stay put.
  const card = (view, q, index) => {
    const controls = answerControls(q);
    const node = el("section", { "data-qtype": q.qtype },
      el("h2", { text: `Question ${index + 1} of ${view.questions.length}` }), el("p", { text: q.stem }),
      q.qtype === "msel" && el("p", { class: "muted", text: "Select all that apply." }), controls.nodes);
    if (q.key) node.append(keyBlock(q));
    else if (q.answered) node.append(el("p", { class: "muted", text: "Answer saved" }));
    else if (!view.closed) {
      node.append(el("div", { class: "row" }, action("Save answer", async () => {
        const value = controls.value();
        if (value == null) throw new Error("Choose or type an answer first");
        await api(`/api/exams/${id}/answers`, { question_id: q.id, value });
        const fresh = await api("/api/exams/" + id);
        if (fresh.closed) await go(exam, id);
        else node.replaceWith(card(fresh, fresh.questions[index], index));
      })));
    }
    return node;
  };
  data.questions.forEach((q, index) => parts.push(card(data, q, index)));
  if (!data.closed) parts.push(action("Finish exam", async () => {
    await api(`/api/exams/${id}/finish`, {});
    await go(exam, id);
  }, "primary"));
  return parts;
}

async function flashcards(collection) {
  const cards = await api(`/api/collections/${collection}/flashcards`);
  if (!cards.length) return [el("h1", { text: "Flashcards" }), el("section", { text: "No approved flashcards yet." })];
  let index = 0;
  const holder = el("div");
  const show = () => {
    const card = cards[index];
    const back = el("div", { hidden: true }, el("p", { class: "good", text: card.back }),
      el("p", { class: "muted", text: card.explanation }));
    holder.replaceChildren(el("section", {}, el("h2", { text: `Card ${index + 1} of ${cards.length}` }),
      el("p", { text: card.front }), back,
      el("div", { class: "row" }, action("Show answer", async () => { back.hidden = false; }, "primary"),
        action("Next card", async () => { index = (index + 1) % cards.length; show(); }))));
  };
  show();
  return [el("h1", { text: "Flashcards" }), holder];
}

async function library(collection) {
  const [docs, pending] = await Promise.all([api(`/api/collections/${collection.id}/documents`),
    api(`/api/collections/${collection.id}/review`)]);
  const documents = docs.map((d) => {
    const type = el("select", { "aria-label": "Question type" },
      [["mc", "Multiple choice"], ["msel", "Select all"], ["case", "Case scenario"], ["short", "Short answer"],
        ["flashcard", "Flashcard"]].map(([v, t]) => el("option", { value: v, text: t })));
    const count = el("input", { type: "number", min: 1, max: 10, value: 3, "aria-label": "How many" });
    const note = el("p", { class: "muted", role: "status" });
    return el("section", {}, el("h2", { text: d.title }),
      el("p", { class: "muted", text: `${d.fmt}, ${d.chunks} passages` }),
      el("div", { class: "row" }, type, count, action("Generate drafts", async () => {
        note.textContent = "Generating with the local model...";
        const out = await api(`/api/versions/${d.version_id}/generate`,
          { collection_id: collection.id, qtype: type.value, count: Number(count.value) });
        await go(library, collection);
        if (!out.created.length) fail(new Error(out.status === "insufficient_evidence"
          ? "The source did not support questions of this type."
          : `No usable drafts. ${out.rejected.length} failed validation.`));
      }, "primary")), note,
      me.role === "owner" && action("Delete document", async () => {
        if (!confirm(`Delete ${d.title}, its questions and all answers to them? This cannot be undone.`)) return;
        await api(`/api/versions/${d.version_id}/delete`, {});
        await go(library, collection);
      }));
  });
  const drafts = pending.map((q) => {
    const names = new Map(q.options.map((o) => [o.id, o.text]));
    const decide = (approve) => async () => {
      await api(`/api/questions/${q.id}/review`, { approve });
      await go(library, collection);
    };
    return el("section", { class: "draft" }, el("p", { class: "muted", text: `${q.qtype}, ${q.difficulty}` }),
      el("p", { text: q.stem }), el("ul", {}, q.options.map((o) => el("li", { text: o.text }))),
      el("p", { class: "good", text: "Answer: " + q.correct.map((c) => names.get(c) || c).join("; ") }),
      el("p", { text: q.explanation }), q.rubric && el("p", { text: "Rubric: " + q.rubric }),
      q.evidence.map((e) => el("blockquote", { text: e.quote })),
      el("div", { class: "row" }, action("Approve", decide(true), "primary"), action("Reject", decide(false))));
  });
  return [el("h1", { text: collection.name }),
    documents.length ? documents : el("section", { text:
      "No documents yet. Files arrive as signed imports from the sender tool." }),
    el("h1", { text: "Drafts to review" }),
    el("p", { class: "muted", text:
      "Check that each quote actually supports the answer. The system only checks that the quote exists." }),
    drafts.length ? drafts : el("section", { text: "Nothing waiting." })];
}

async function grading() {
  const queue = await api("/api/grading");
  return [el("h1", { text: "Short answers to grade" }),
    queue.length ? queue.map((item) => el("section", {}, el("p", { text: item.stem }),
      el("blockquote", { text: item.answer }), el("p", { class: "muted", text: "Model answer: " + item.model_answer }),
      el("p", { class: "muted", text: "Rubric: " + (item.rubric || "none") }),
      el("div", { class: "row" }, [["Full credit", 1], ["Half", 0.5], ["No credit", 0]].map(([label, score]) =>
        action(label, async () => {
          await api(`/api/attempts/${item.attempt_id}/grade`, { score });
          await go(grading);
        })))))
      : el("section", { text: "Nothing to grade." })];
}

async function manage() {
  const [users, collections] = await Promise.all([api("/api/users"), api("/api/collections")]);
  const name = el("input", { "aria-label": "Username", placeholder: "Username" });
  const role = el("select", { "aria-label": "Role" },
    ["student", "editor", "owner"].map((r) => el("option", { value: r, text: r })));
  const issued = el("p", { id: "issued", role: "status" });
  const collection = el("input", { "aria-label": "Collection name", placeholder: "Collection name" });
  const who = el("select", { "aria-label": "Member" }, users.filter((u) => u.active && u.role !== "importer")
    .map((u) => el("option", { value: u.id, text: u.username })));
  const where = el("select", { "aria-label": "Collection" },
    collections.map((c) => el("option", { value: c.id, text: c.name })));
  return [el("h1", { text: "Manage" }),
    el("section", {}, el("h2", { text: "New collection" }), el("div", { class: "row" }, collection,
      action("Create collection", async () => {
        await api("/api/collections", { name: collection.value.trim() });
        await go(manage);
      }))),
    el("section", {}, el("h2", { text: "Invite a person" }), el("div", { class: "row" }, name, role,
      action("Create invite", async () => {
        const out = await api("/api/users", { username: name.value.trim(), role: role.value });
        issued.replaceChildren("Single-use code, valid 24 hours, shown once: ",
          el("span", { class: "code", text: out.registration_code }));
      })), issued),
    el("section", {}, el("h2", { text: "Share a collection" }), el("div", { class: "row" }, who, where,
      action("Add member", async () => {
        await api(`/api/collections/${where.value}/members`, { user_id: who.value });
        await go(manage);
      }))),
    el("section", {}, el("h2", { text: "People" }), users.map((u) => el("div", { class: "row" },
      el("span", { text: `${u.username} (${u.role}${u.active ? "" : ", deactivated"})` }),
      u.active && u.id !== me.user_id && action("Deactivate", async () => {
        if (!confirm(`Deactivate ${u.username}?`)) return;
        await api(`/api/users/${u.id}/deactivate`, {});
        await go(manage);
      }))))];
}

(async () => {
  try { me = await api("/api/me"); } catch { me = null; }
  await go(me ? home : welcome);
})();
