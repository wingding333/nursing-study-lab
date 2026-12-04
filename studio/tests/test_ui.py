"""Real server, real Chromium, virtual passkey authenticator, synthetic data, stand-in model."""
import contextlib
import dataclasses
import json
import os
import re
import socket
import threading
import time
import urllib.request
import uuid

import pytest
import uvicorn

pytest.importorskip("playwright")
from playwright.sync_api import expect, sync_playwright

from app import admin
from app.ai.model import LocalModel
from app.api import create_app
from app.config import Settings
from app.crypto.envelope_enc import KeyRing
from app.db import make_engine
from tests.fake_llama import reply, serve
from tests.files import make_docx

FACT = "The synthetic compound Zorbine is given every eight hours in this fictional protocol."
HOSTILE = "<img src=x onerror=window.pwned=1> How often is Zorbine given?"


def model_reply(req):
    prompt = req["messages"][1]["content"]
    alias = re.search(r"<<SOURCE (p\d+) ", prompt).group(1)
    qtype = re.search(r"questions of type (\w+)", prompt).group(1)
    q = {"stem": HOSTILE if qtype == "mc" else "Name the Zorbine interval.", "difficulty": "easy",
         "objective": "Recall", "explanation": "The protocol states the interval.",
         "options": [{"id": i, "text": t} for i, t in (("a", "Four hours"), ("b", "Eight hours"), ("c", "Daily"))],
         "correct": ["b"], "rubric": "", "evidence": [{"chunk": alias, "quote": "Zorbine is given every eight hours"}]}
    if qtype == "short":
        q.update(options=[], correct=["Every eight hours"], rubric="Names eight hours")
    return reply(json.dumps({"status": "ok", "questions": [q]}))


@pytest.fixture()
def live(pg, tmp_path):
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    origin = f"http://localhost:{port}"
    settings = Settings(database_url_app=pg["app"], tenant_id=str(uuid.uuid4()), data_dir=tmp_path / "data",
                        kek_dir=tmp_path / "keys", rp_id="localhost", origin=origin,
                        # Chromium's virtual authenticator reports this test-only model ID
                        allowed_aaguids=frozenset({"01020304-0506-0708-0102-030405060708"}))
    engine = make_engine(pg["app"])
    code = admin.init(engine, settings, "synthetic-owner")
    with serve(model_reply) as (model_url, _):
        app = create_app(settings, engine, KeyRing(settings.kek_dir, "document"), LocalModel(model_url))
        server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=port, log_level="error"))
        thread = threading.Thread(target=server.run, daemon=True)
        thread.start()
        while not server.started:
            time.sleep(0.05)
        yield origin, code, engine, settings, tmp_path
        server.should_exit = True
        thread.join(5)


def new_page(browser, origin, width, scheme, errors):
    context = browser.new_context(viewport={"width": width, "height": 860}, color_scheme=scheme)
    page = context.new_page()
    cdp = context.new_cdp_session(page)
    cdp.send("WebAuthn.enable")
    cdp.send("WebAuthn.addVirtualAuthenticator", {"options": {
        "protocol": "ctap2", "transport": "internal", "hasResidentKey": True,
        "hasUserVerification": True, "isUserVerified": True, "automaticPresenceSimulation": True}})
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: "Content Security Policy" in m.text and errors.append(m.text))
    page.on("request", lambda r: r.url.startswith(origin) or errors.append("off-origin " + r.url))
    page.goto(origin)
    return page


def sign_up(page, code):
    page.get_by_label("Registration code").fill(code)
    page.get_by_role("button", name="Register passkey").click()
    expect(page.get_by_role("heading", name="Study", exact=True)).to_be_visible()


def button(scope, name):
    return scope.get_by_role("button", name=name, exact=True)


def shot(page, name):
    if folder := os.environ.get("STUDIO_SHOTS"):
        page.screenshot(path=f"{folder}/{name}.png", full_page=True, animations="disabled")


def test_browser_journey(live):
    origin, code, engine, settings, tmp = live
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        owner = new_page(browser, origin, 1512, "light", errors)
        sign_up(owner, code)
        button(owner, "Manage").click()
        owner.get_by_label("Collection name").fill("Synthetic pharmacology")
        button(owner, "Create collection").click()
        expect(owner.get_by_label("Collection", exact=True)).to_contain_text("Synthetic pharmacology")  # re-rendered
        owner.get_by_label("Username").fill("synthetic-student")
        button(owner, "Create invite").click()
        student_code = owner.locator("#issued .code").inner_text()
        button(owner, "Manage").click()
        expect(owner.locator("#issued")).to_be_empty()  # fresh screen
        owner.get_by_label("Member", exact=True).select_option(label="synthetic-student")
        with owner.expect_response(lambda r: r.url.endswith("/members")) as added:
            button(owner, "Add member").click()
        assert added.value.ok

        # sender side: a signed import over the real HTTP endpoint
        collection = owner.evaluate("fetch('/api/collections').then(r => r.json())")[0]["id"]
        key, doc = tmp / "sender.key", tmp / "notes.docx"
        admin.add_sender(engine, settings, "synthetic-sender", admin.keygen(key), collection)
        token = admin.importer(engine, settings, "synthetic-importer")
        doc.write_bytes(make_docx([FACT]))
        request = urllib.request.Request(f"{origin}/api/imports", admin.envelope_body(
            key, "synthetic-sender", "studio-local", collection, doc),
            {"Content-Type": "application/json", "Authorization": f"Bearer {token}"})
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        assert json.load(opener.open(request, timeout=60))["status"] == "parsed"

        button(owner, "Study").click()
        button(owner, "Library and review").click()
        for index, qtype in enumerate(("mc", "short"), 1):
            owner.get_by_label("Question type").select_option(qtype)
            button(owner, "Generate drafts").click()
            expect(owner.locator("section.draft")).to_have_count(index)
        shot(owner, "review-light")
        for remaining in (1, 0):
            button(owner.locator("section.draft").first, "Approve").click()
            expect(owner.locator("section.draft")).to_have_count(remaining)

        student = new_page(browser, origin, 390, "dark", errors)
        sign_up(student, student_code)
        expect(button(student, "Manage")).to_have_count(0)
        button(student, "Start exam").click()
        mc, short = student.locator('[data-qtype="mc"]'), student.locator('[data-qtype="short"]')
        expect(mc.get_by_text(HOSTILE)).to_be_visible()  # shown as text, not parsed as markup
        expect(student.locator("blockquote")).to_have_count(0)
        short.get_by_label("Your answer").fill("Every eight hours")
        mc.get_by_label("Eight hours").check()
        button(mc, "Save answer").click()
        expect(mc.get_by_text("Answer saved")).to_be_visible()
        expect(short.get_by_label("Your answer")).to_have_value("Every eight hours")  # draft survives
        button(short, "Save answer").click()
        expect(short.get_by_text("Answer saved")).to_be_visible()
        shot(student, "exam-dark-phone")
        button(student, "Finish exam").click()
        expect(student.locator("#summary")).to_contain_text("1 of 2 points")
        expect(mc.get_by_text("Correct", exact=True)).to_be_visible()
        shot(student, "results-dark-phone")
        assert student.evaluate("document.documentElement.scrollWidth") <= 390
        assert student.evaluate("window.pwned") is None

        button(owner, "Grading").click()
        button(owner, "Full credit").click()
        expect(owner.get_by_text("Nothing to grade.")).to_be_visible()
        button(student, "Study").click()
        expect(student.get_by_text("2 of 2 answered, 2 points")).to_be_visible()
        shot(student, "home-dark-phone")
        with student.expect_download() as download:
            button(student, "Download my data").click()
        assert len(json.loads(open(download.value.path()).read())["exams"]) == 1
        button(owner, "Study").click()
        button(owner, "Library and review").click()
        owner.once("dialog", lambda d: d.accept())
        button(owner, "Delete document").click()
        expect(owner.get_by_text("No documents yet.")).to_be_visible()
        button(student, "Sign out").click()
        button(student, "Sign in with passkey").click()
        expect(student.get_by_role("heading", name="Study", exact=True)).to_be_visible()
        browser.close()
    assert errors == []
