"""Serves this folder at http://localhost:8000 and opens it in the browser.

Usage: python serve.py [port] [--no-browser]
"""
import functools
import http.server
import pathlib
import sys
import webbrowser


class Handler(http.server.SimpleHTTPRequestHandler):
    # Set here because Windows can report the wrong types, and browsers then
    # refuse to start Stockfish.
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".wasm": "application/wasm",
    }

    def end_headers(self):
        # Always check for newer files, so edits show up on refresh.
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    # On Windows, reusing the address would let two servers share one port.
    allow_reuse_address = False


def main():
    numbers = [arg for arg in sys.argv[1:] if arg.isdigit()]
    port = int(numbers[0]) if numbers else 8000
    url = f"http://localhost:{port}/"
    folder = pathlib.Path(__file__).resolve().parent
    handler = functools.partial(Handler, directory=str(folder))
    try:
        # Only this computer can connect.
        server = Server(("127.0.0.1", port), handler)
    except OSError:
        print(f"Port {port} is in use, perhaps by another copy of this window.")
        print(f"Try opening {url}, or run: python serve.py {port + 1}")
        sys.exit(1)

    print(f"Chess analysis is running at {url}")
    print("Close this window to stop it.")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
