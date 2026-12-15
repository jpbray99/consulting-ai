#!/usr/bin/env python3
"""Read the LIVE site back after a push. A deploy that does not read itself back is not done
(Biomi lesson 2026-10-12). Polls until GitHub Pages serves the new build or the timeout hits.

  python3 tools/verify_live.py                 every article (both languages) + indexes + sitemap + llms.txt
  python3 tools/verify_live.py --id <id>       only that article (plus indexes, sitemap, llms.txt)
  python3 tools/verify_live.py --wait 420      seconds to keep polling (default 420)

Exit 0 only if every URL returns 200 AND contains the expected text. Prints one line per URL.
"""
import argparse
import os
import socket
import subprocess
import sys
import time
from urllib.parse import urlparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # noqa: E402

UA = "Mozilla/5.0 (compatible; SorellLiveCheck/1.0)"


def resolve_args(url):
    """If this Mac's resolver cannot see the host (stale negative cache right after a DNS
    change), pin it to a public-DNS answer so we still test the real server."""
    host = urlparse(url).hostname
    try:
        socket.gethostbyname(host)
        return []
    except OSError:
        out = subprocess.run(["dig", "+short", "@1.1.1.1", host, "A"], capture_output=True, text=True).stdout.split()
        ips = [x for x in out if x[0].isdigit()]
        return ["--resolve", f"{host}:443:{ips[0]}"] if ips else []


def get(url):
    sep = "&" if "?" in url else "?"
    cmd = ["curl", "-sS", "-L", "--max-time", "20", "-A", UA, "-H", "Cache-Control: no-cache",
           "-w", "\n%{http_code}", *resolve_args(url), f"{url}{sep}cb={int(time.time())}"]
    r = subprocess.run(cmd, capture_output=True, text=True, errors="ignore")
    body, _, code = r.stdout.rpartition("\n")
    return (int(code) if code.strip().isdigit() else 0), body


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--id", action="append", default=[])
    ap.add_argument("--wait", type=int, default=420)
    args = ap.parse_args()
    cfg = build.load_config()
    base = cfg["base_url"]
    arts = [a for a in build.load_articles() if not args.id or a["id"] in args.id]
    checks = []
    for a in arts:
        for lang in ("en", "fr"):
            url = f"{base}/{build.paths(a, lang)}"
            checks.append((url, [build.esc(a[lang]["title"]), f'datetime="{a["date_published"]}"']))
    for lang in ("en", "fr"):
        checks.append((f"{base}/{build.index_path(lang)}", [build.esc(a[lang]["title"]) for a in arts]))
    checks.append((f"{base}/sitemap.xml", [f"{base}/{build.paths(a, l)}" for a in arts for l in ("en", "fr")]))
    checks.append((f"{base}/llms.txt", [f"{base}/{build.paths(a, l)}" for a in arts for l in ("en", "fr")]))
    checks.append((f"{base}/robots.txt", ["User-agent: GPTBot", "User-agent: ClaudeBot"]))
    checks.append((f"{base}/", ['href="insights/"', '"ProfessionalService"']))
    deadline = time.time() + args.wait
    pending = list(checks)
    results = {}
    while pending and time.time() < deadline:
        still = []
        for url, needles in pending:
            status, body = get(url)
            missing = [n for n in needles if n not in body]
            results[url] = (status, missing)
            if status != 200 or missing:
                still.append((url, needles))
        pending = still
        if pending:
            time.sleep(20)
    ok = True
    for url, _ in checks:
        status, missing = results.get(url, (0, ["not checked"]))
        good = status == 200 and not missing
        ok &= good
        print(f"{'OK  ' if good else 'FAIL'} {status} {url}" + ("" if good else f"  missing: {missing[:3]}"))
    print("LIVE: verified" if ok else "LIVE: NOT verified")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
