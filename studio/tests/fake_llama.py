"""Stand-in for llama-server. It exercises the adapter's protocol handling only; no model runs."""
import contextlib
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


def reply(content, finish="stop", **message):
    return 200, json.dumps({"choices": [{"finish_reason": finish,
                                         "message": {"content": content, **message}}]}).encode(), {}


@contextlib.contextmanager
def serve(handler):
    """`handler(request_json) -> (status, body, headers)`. Yields (url, list of requests seen)."""
    seen = []

    class H(BaseHTTPRequestHandler):
        def do_POST(self):
            req = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            seen.append((self.path, req))
            status, body, headers = handler(req)
            self.send_response(status)
            for k, v in headers.items():
                self.send_header(k, v)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            with contextlib.suppress(OSError):
                self.wfile.write(body)

        def log_message(self, *a):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), H)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_address[1]}", seen
    finally:
        server.shutdown()
        server.server_close()
