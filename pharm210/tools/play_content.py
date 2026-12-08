#!/usr/bin/env python3
# Proves mod_content.js wiring: with a content API configured, a server exam's
# items merge into the live pools before boot; with a failing API, the lab
# falls back to bundled content. Routes the fetch to an in-test fixture so no
# real server is needed.
import json, pathlib, sys
from playwright.sync_api import sync_playwright

HTML = pathlib.Path("dist/index.html").resolve().as_uri()
FIXTURE = {
    "id": "nurs316-exam4",
    "pools": {"QB": [{
        "id": "qb-content-probe", "topic": "t-cirrhosis", "fx": "probe",
        "stem": "A probe item injected by the content server to verify the adapter merges remote pools correctly.",
        "options": ["Right", "Wrong1", "Wrong2", "Wrong3"], "answer": 0,
        "rationale": "probe rationale", "cite": "Std"}]},
}
GL = ("https://gl.example")  # swiftshader-free; nav only

def probe(page):
    return page.evaluate("() => (typeof QB!=='undefined') && QB.some(x=>x.id==='qb-content-probe')")

def run(configured, fail):
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=swiftshader", "--no-sandbox"])
        pg = b.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        if configured:
            pg.add_init_script(
                "localStorage.setItem('n210e4:contentApi','https://content.example');"
                "localStorage.setItem('n210e4:contentExam','nurs316-exam4');")
        def handler(route):
            if fail:
                route.abort()
            else:
                route.fulfill(status=200, content_type="application/json", body=json.dumps(FIXTURE))
        pg.route("**/content.example/api/exams/**", handler)
        pg.goto(HTML)
        pg.wait_for_timeout(1500)
        merged = probe(pg)
        b.close()
        return merged, errs

if __name__ == "__main__":
    bad = 0
    m, e = run(configured=True, fail=False)
    print(f"configured+ok   -> probe merged: {m}  pageerrors: {e}")
    if not m or e: bad += 1
    m, e = run(configured=True, fail=True)
    print(f"configured+fail -> probe merged: {m} (expect False)  pageerrors: {e}")
    if m or e: bad += 1
    m, e = run(configured=False, fail=False)
    print(f"not configured  -> probe merged: {m} (expect False)  pageerrors: {e}")
    if m or e: bad += 1
    print("TOTAL PROBLEMS", bad)
    sys.exit(1 if bad else 0)
