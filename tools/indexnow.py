#!/usr/bin/env python3
"""Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver share submissions; Bing's index
feeds ChatGPT search and Copilot). The key file dist/<32 hex>.txt must be live first.
Run after verify_live.py passes: python3 tools/indexnow.py"""
import glob
import json
import os
import re
import sys
import urllib.error
import urllib.request
from urllib.parse import urlparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # noqa: E402

cfg = build.load_config()
keys = [os.path.basename(p)[:-4] for p in glob.glob(os.path.join(build.DIST, "*.txt")) if re.fullmatch(r"[0-9a-f]{32}\.txt", os.path.basename(p))]
if not keys:
    sys.exit("no IndexNow key file in dist/")
key = keys[0]
host = urlparse(cfg["base_url"]).hostname
urls = [u.replace("&amp;", "&") for u in re.findall(r"<loc>([^<]+)</loc>", open(os.path.join(build.DIST, "sitemap.xml"), encoding="utf-8").read())]
body = json.dumps({"host": host, "key": key, "keyLocation": f"{cfg['base_url']}/{key}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
try:
    with urllib.request.urlopen(req, timeout=60) as r:
        print(f"IndexNow: HTTP {r.status} for {len(urls)} URLs")
except urllib.error.HTTPError as e:
    print(f"IndexNow: HTTP {e.code} {e.read()[:300]!r} for {len(urls)} URLs")
