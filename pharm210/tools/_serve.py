"""Serve the repo over http://127.0.0.1 for the Playwright scripts.

Why: headless Chrome gives file:// pages an unreliable localStorage across reloads under CPU load
(about 1 run in 3 failed in playrun.py; 0 of 8 over http). Import SERVE and build URLs as SERVE + '/dist/index.html#route'.
Alternative: retry reloads only (kept in playrun.py as a backup). Trade-off: one small in-process server per script.
"""
import functools, os, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class _Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        if self.path.split('?')[0] == '/favicon.ico':  # a 404 would show up as a console error
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()


_srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(_Quiet, directory=ROOT))
threading.Thread(target=_srv.serve_forever, daemon=True).start()
SERVE = f'http://127.0.0.1:{_srv.server_address[1]}'
