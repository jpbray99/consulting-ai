#!/usr/bin/env python3
"""Sorell Insights gates. Stdlib only. Exit 0 = green, 1 = red (prints every failure).

  python3 tools/check.py                 content + built-output gates, sources of articles
                                         modified in the last 3 days are fetched and quote-checked
  python3 tools/check.py --id <id>       also quote-check that article's sources (always)
  python3 tools/check.py --all-sources   quote-check every source of every article (slow)
  python3 tools/check.py --offline       skip all network checks (say so in any report)

Gates, and the lesson each one carries:
  G1  no em or en dashes anywhere we generate (house rule)
  G2  banned names never appear (client permission pending)
  G3  structure: answer-first paragraph, question H2s, TL;DR, FAQ >= 4, length, FR parity
  G4  every number-like claim (%, $, million) sits in a block that links a source
  G5  every external link in a body is a listed source or an allowed own site
  G6  every source is FETCHED and its verbatim quote is found on the page
      (Biomi 2026-10-27: a 200 is not proof; the page can have changed)
  G7  no duplicate topic: slugs unique, titles not near-identical
  G8  built pages: canonical, reciprocal hreflang, JSON-LD types actually EMITTED and
      FAQ schema text equal to visible text (Biomi 2026-08-13: declared != emitted)
  G9  sitemap + llms.txt list every article URL in both languages
  G10 every relative link in dist resolves to a file
  G11 dates are real ISO dates from article.json, never in the future
"""
import argparse
import html
import json
import os
import re
import sys
import urllib.request
from datetime import date, timedelta
from html.parser import HTMLParser

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build  # noqa: E402

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
OWN_HOSTS = ("helionai.ca", "sorellpartners.com", "jpbray99.github.io")
DASHES = ("—", "–")
FAILS = []


def fail(msg):
    FAILS.append(msg)


def norm(s):
    s = html.unescape(s)
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace(" ", " ").replace(" ", " ")
    s = re.sub(r"[^\w%$']+", " ", s.lower())
    return re.sub(r"\s+", " ", s).strip()


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-CA,en;q=0.9,fr-CA;q=0.8"})
    with urllib.request.urlopen(req, timeout=25) as r:
        raw = r.read()
        ctype = r.headers.get("Content-Type", "")
        return r.status, raw.decode("utf-8", errors="ignore"), ctype


class Blocks(HTMLParser):
    """Collect top-level-ish text blocks (p, li, td, th) with whether they contain a link."""
    def __init__(self):
        super().__init__()
        self.blocks, self.stack, self.links, self.first_tag, self.h2 = [], [], [], None, []
        self._h2 = None

    def handle_starttag(self, tag, attrs):
        if self.first_tag is None and tag not in ("div", "section"):
            self.first_tag = (tag, dict(attrs).get("class", ""))
        if tag in ("p", "li", "td", "th"):
            self.stack.append({"text": "", "link": False})
        if tag == "a":
            href = dict(attrs).get("href", "")
            self.links.append(href)
            if self.stack and href.startswith("http"):
                self.stack[-1]["link"] = True
        if tag == "h2":
            self._h2 = ""

    def handle_endtag(self, tag):
        if tag in ("p", "li", "td", "th") and self.stack:
            b = self.stack.pop()
            self.blocks.append(b)
            if self.stack:
                self.stack[-1]["text"] += " " + b["text"]
                self.stack[-1]["link"] = self.stack[-1]["link"] or b["link"]
        if tag == "h2" and self._h2 is not None:
            self.h2.append(self._h2.strip())
            self._h2 = None

    def handle_data(self, data):
        if self.stack:
            self.stack[-1]["text"] += data
        if self._h2 is not None:
            self._h2 += data


NUM = re.compile(r"\d[\d\s.,  ]*\s?(%|\$)|\$\s?\d|\b(million|millions|billion|milliard|milliards)\b", re.I)


def check_article(a, cfg, net_ids):
    aid = a["id"]
    for k in ("date_published", "date_modified"):
        try:
            d = date.fromisoformat(a[k])
            if d > date.today():
                fail(f"G11 {aid}: {k} {a[k]} is in the future")
        except Exception:
            fail(f"G11 {aid}: {k} missing or not ISO")
    src_urls = {s["url"] for s in a.get("sources", [])}
    if len(a.get("sources", [])) < 2:
        fail(f"G6 {aid}: needs at least 2 real sources")
    lens = {}
    for lang in ("en", "fr"):
        L = a[lang]
        tag = f"{aid}/{lang}"
        for k in ("slug", "title", "description", "tldr", "faq"):
            if not L.get(k):
                fail(f"G3 {tag}: missing {k}")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", L.get("slug", "")):
            fail(f"G3 {tag}: slug must be lowercase ascii words joined by hyphens")
        if len(L.get("title", "")) > 75:
            fail(f"G3 {tag}: title over 75 chars")
        dl = len(L.get("description", ""))
        if not 100 <= dl <= 170:
            fail(f"G3 {tag}: description {dl} chars, want 100-170")
        if not 3 <= len(L.get("tldr", [])) <= 5:
            fail(f"G3 {tag}: TL;DR needs 3-5 bullets")
        faq = L.get("faq", [])
        if len(faq) < 4:
            fail(f"G3 {tag}: FAQ needs at least 4 questions")
        for q in faq:
            n = len(build.text_of(q["a"]).split())
            if not 15 <= n <= 130:
                fail(f"G3 {tag}: FAQ answer {n} words (15-130): {q['q'][:50]}")
            if re.search(r"(as (mentioned|discussed|noted) above|see above|ci-dessus|plus haut\b)", q["a"], re.I):
                fail(f"G3 {tag}: FAQ answer not self-contained: {q['q'][:50]}")
            if not q["q"].rstrip().endswith("?"):
                fail(f"G3 {tag}: FAQ question must end with '?': {q['q'][:50]}")
        for t in list(L.get("tldr", [])) + [q["a"] for q in faq]:
            if NUM.search(build.text_of(t)) and "http" not in t:
                fail(f"G4 {tag}: number claim in TL;DR/FAQ without a source link: {build.text_of(t)[:90]}")
        body = L["body"]
        p = Blocks()
        p.feed(body)
        if not p.first_tag or p.first_tag[0] != "p" or "answer" not in p.first_tag[1]:
            fail(f"G3 {tag}: body must open with <p class=\"answer\"> (answer first)")
        else:
            first = re.search(r"<p[^>]*>(.*?)</p>", body, re.S).group(1)
            n = len(build.text_of(first).split())
            if not 25 <= n <= 90:
                fail(f"G3 {tag}: answer-first paragraph {n} words, want 25-90")
        if len(p.h2) < 4:
            fail(f"G3 {tag}: need at least 4 H2 sections, found {len(p.h2)}")
        elif sum(1 for h in p.h2 if h.endswith("?")) < 0.6 * len(p.h2):
            fail(f"G3 {tag}: at least 60% of H2s must be questions")
        lens[lang] = build.words(body)
        for b in p.blocks:
            if NUM.search(b["text"]) and not b["link"]:
                fail(f"G4 {tag}: number claim without a source link in the same block: {b['text'].strip()[:90]}")
        for href in p.links:
            if href.startswith("http") and href not in src_urls and not any(h in href for h in OWN_HOSTS):
                fail(f"G5 {tag}: external link not in sources: {href}")
    if lens.get("en", 0) < 900 or lens.get("en", 0) > 2200:
        fail(f"G3 {aid}: EN body {lens.get('en')} words, want 900-2200")
    if lens.get("en") and not 0.75 <= lens.get("fr", 0) / lens["en"] <= 1.45:
        fail(f"G3 {aid}: FR body {lens.get('fr')} words vs EN {lens['en']}: not a full French version")
    if aid in net_ids:
        for s in a.get("sources", []):
            check_source(aid, s)


def check_source(aid, s):
    url, quote = s.get("url", ""), s.get("quote", "")
    if not quote or len(quote.split()) < 5:
        fail(f"G6 {aid}: source needs a verbatim quote of 5+ words: {url}")
        return
    try:
        status, body, ctype = fetch(url)
    except Exception as e:
        fail(f"G6 {aid}: could not fetch {url}: {e}. Use another source or cut the claim.")
        return
    if "pdf" in ctype.lower():
        fail(f"G6 {aid}: {url} is a PDF; the quote cannot be verified, cite an HTML page")
        return
    text = re.sub(r"<script.*?</script>|<style.*?</style>", " ", body, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    if norm(quote) not in norm(text):
        fail(f"G6 {aid}: quote NOT found on {url} (HTTP {status}): \"{quote[:80]}\"")


def check_dist(cfg, articles):
    base = cfg["base_url"]
    dist = build.DIST
    for root, _, files in os.walk(dist):
        for fn in files:
            if not fn.endswith((".html", ".txt", ".xml", ".js", ".css")):
                continue
            p = os.path.join(root, fn)
            s = open(p, encoding="utf-8", errors="ignore").read()
            rel = os.path.relpath(p, dist)
            for d in DASHES:
                if d in s:
                    fail(f"G1 dist/{rel}: contains a {'em' if d == DASHES[0] else 'en'} dash")
            for t in cfg["banned_terms"]:
                if re.search(r"\b" + re.escape(t) + r"\b", s, re.I):
                    fail(f"G2 dist/{rel}: contains banned name '{t}'")
            if fn.endswith(".html"):
                for href in re.findall(r'(?:href|src)="([^"]+)"', s):
                    if href.startswith(("http", "mailto:", "#", "data:", "tel:")) or href.startswith("?"):
                        continue
                    target = href.split("#")[0].split("?")[0]
                    if not target:
                        continue
                    tp = os.path.normpath(os.path.join(os.path.dirname(p), target))
                    if os.path.isdir(tp):
                        tp = os.path.join(tp, "index.html")
                    if not os.path.exists(tp):
                        fail(f"G10 dist/{rel}: broken relative link {href}")
    sm = open(os.path.join(dist, "sitemap.xml"), encoding="utf-8").read()
    lt = open(os.path.join(dist, "llms.txt"), encoding="utf-8").read()
    for a in articles:
        for lang in ("en", "fr"):
            path = build.paths(a, lang)
            url = f"{base}/{path}"
            if f"<loc>{url}</loc>" not in sm:
                fail(f"G9 sitemap missing {url}")
            if url not in lt:
                fail(f"G9 llms.txt missing {url}")
            page = open(os.path.join(dist, path, "index.html"), encoding="utf-8").read()
            if f'<link rel="canonical" href="{url}">' not in page:
                fail(f"G8 {path}: canonical is not {url}")
            for l2 in ("en", "fr"):
                want = f'hreflang="{l2}" href="{base}/{build.paths(a, l2)}"'
                if want not in page:
                    fail(f"G8 {path}: missing hreflang {l2}")
            blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S)
            types = set()
            faq_text = []
            for b in blocks:
                try:
                    data = json.loads(b)
                except Exception as e:
                    fail(f"G8 {path}: invalid JSON-LD: {e}")
                    continue
                for node in data.get("@graph", [data]):
                    t = node.get("@type")
                    types.update(t if isinstance(t, list) else [t])
                    if t == "FAQPage":
                        faq_text = [(q["name"], q["acceptedAnswer"]["text"]) for q in node["mainEntity"]]
            for t in ("Article", "FAQPage", "BreadcrumbList", "Organization"):
                if t not in types:
                    fail(f"G8 {path}: JSON-LD type {t} not emitted")
            visible = norm(re.sub(r"<script.*?</script>", " ", page, flags=re.S))
            for q, ans in faq_text:
                if norm(q) not in visible or norm(ans) not in visible:
                    fail(f"G8 {path}: FAQ schema text not visible on page: {q[:50]}")
            if "<h1>" not in page:
                fail(f"G8 {path}: no h1")
    home = open(os.path.join(dist, "index.html"), encoding="utf-8").read()
    for want in (f'<link rel="canonical" href="{base}/">', 'hreflang="fr"', '"ProfessionalService"', 'href="insights/"'):
        if want not in home:
            fail(f"G8 index.html: missing {want}")
    rb = open(os.path.join(dist, "robots.txt"), encoding="utf-8").read()
    if re.search(r"^Disallow:\s*/\s*$", rb, re.M):
        fail("G8 robots.txt disallows everything")
    for bot in ("GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot",
                "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"):
        if f"User-agent: {bot}\nAllow: /" not in rb:
            fail(f"G8 robots.txt does not allow {bot}")


def check_dupes(articles):
    seen = {}
    for a in articles:
        for lang in ("en", "fr"):
            key = (lang, a[lang]["slug"])
            if key in seen:
                fail(f"G7 duplicate {lang} slug {a[lang]['slug']} in {a['id']} and {seen[key]}")
            seen[key] = a["id"]
    def toks(t):
        return {w for w in re.findall(r"[a-z]{4,}", t.lower())}
    for i, a in enumerate(articles):
        for b in articles[i + 1:]:
            x, y = toks(a["en"]["title"]), toks(b["en"]["title"])
            if x and y and len(x & y) / len(x | y) >= 0.6:
                fail(f"G7 near-duplicate titles: {a['id']} vs {b['id']}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--id", action="append", default=[])
    ap.add_argument("--all-sources", action="store_true")
    ap.add_argument("--offline", action="store_true")
    args = ap.parse_args()
    cfg = build.load_config()
    articles = build.load_articles()
    recent = (date.today() - timedelta(days=3)).isoformat()
    net_ids = set()
    if not args.offline:
        net_ids = {a["id"] for a in articles if args.all_sources or a["date_modified"] >= recent} | set(args.id)
    # Published inputs only. content/ENGINE.md names the banned terms as rules, so it is not scanned.
    scan = [(os.path.join(build.ROOT, "content"), [], ["backlog.md"])] + list(os.walk(build.ARTICLES))
    for d in ("content",):
        for root, _, files in scan:
            for fn in files:
                s = open(os.path.join(root, fn), encoding="utf-8", errors="ignore").read()
                for ch in DASHES:
                    if ch in s:
                        fail(f"G1 {os.path.relpath(os.path.join(root, fn), build.ROOT)}: contains an em/en dash")
                for t in cfg["banned_terms"]:
                    if re.search(r"\b" + re.escape(t) + r"\b", s, re.I):
                        fail(f"G2 {os.path.relpath(os.path.join(root, fn), build.ROOT)}: banned name '{t}'")
    for a in articles:
        check_article(a, cfg, net_ids)
    check_dupes(articles)
    check_dist(cfg, articles)
    if FAILS:
        print(f"RED: {len(FAILS)} failure(s)")
        for f in FAILS:
            print(" -", f)
        return 1
    print(f"GREEN: {len(articles)} article(s); sources verified for: {', '.join(sorted(net_ids)) or 'none (offline or none recent)'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
