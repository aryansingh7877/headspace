import subprocess
import time
import os
import http.server
import socketserver
import threading

PORT = 8089

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory='dist', **kwargs)
    def log_message(self, format, *args):
        pass

def start_server():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        httpd.serve_forever()

t = threading.Thread(target=start_server, daemon=True)
t.start()
time.sleep(1)

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
cwd = os.path.abspath(".")

targets = [
    (os.path.join(cwd, "screenshot-desktop.png"), 1440, 900),
    (os.path.join(cwd, "screenshot-tablet.png"), 768, 1024),
    (os.path.join(cwd, "screenshot-mobile.png"), 390, 844),
]

for filepath, w, h in targets:
    cmd = [
        edge_path,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-software-rasterizer",
        f"--window-size={w},{h}",
        f"--screenshot={filepath}",
        f"http://localhost:{PORT}"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    print(f"Captured {filepath}: {os.path.exists(filepath)}")

print("Done.")
