#!/usr/bin/env python3
"""Sorell Insights build. Stdlib only, no install.

Reads site.config.json (base_url lives there and nowhere else) and
content/articles/<id>/{article.json,en.html,fr.html}, then writes into dist/:
  insights/index.html, fr/insights/index.html          (Insights indexes)
  insights/<en-slug>/index.html, fr/insights/<fr-slug>/index.html
  sitemap.xml, robots.txt, llms.txt, llms-full.txt
  and the <!-- seo:start --> ... <!-- seo:end --> block in dist/index.html.

Dates come from article.json, never from the build clock (Biomi lesson 2026-11-23:
a build-day dateModified told search engines every page changed on every deploy).
Run: python3 tools/build.py
"""
import html
import json
import os
import re
import sys
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")
ARTICLES = os.path.join(ROOT, "content", "articles")

AI_CRAWLERS = [
    # OpenAI
    "GPTBot", "OAI-SearchBot", "ChatGPT-User",
    # Anthropic
    "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
    # Perplexity
    "PerplexityBot", "Perplexity-User",
    # Google / Apple / Amazon / Meta / Microsoft
    "Google-Extended", "Googlebot", "Applebot", "Applebot-Extended", "Amazonbot",
    "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot", "Bingbot",
    # Others in the group list
    "CCBot", "Bytespider", "cohere-ai", "cohere-training-data-crawler", "DuckAssistBot",
    "MistralAI-User", "YouBot", "Diffbot", "Timpibot", "PetalBot",
]

UI = {
    "en": {
        "insights": "Insights", "home": "Home", "contact": "Contact",
        "short": "Short answer", "faq": "Frequently asked questions", "sources": "Sources",
        "published": "Published", "updated": "Updated", "min": "min read",
        "cta_h": "Want this working in your business?",
        "cta_p": "Tell us the process that eats your team’s week or the software that does not fit. We will tell you plainly what is worth building.",
        "cta_b": "Start a conversation", "related": "Keep reading",
        "about_h": "About Sorell",
        "index_title": "Insights | Sorell",
        "index_h1": "Insights",
        "index_lede": "Plain answers for CEOs, COOs and finance leaders on putting AI to work in a 30 to 300 person business: custom apps, workflow automation, training, and privacy and security.",
        "index_desc": "Practical answers on AI for mid-sized businesses in Canada and the US: custom internal apps, workflow automation, AI training, and privacy and security.",
        "tagline": "We build what AI makes possible.", "privacy": "Privacy", "terms": "Terms",
        "switch": "FR", "switch_label": "Lire en français", "crumb_home": "Sorell",
        "months": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    },
    "fr": {
        "insights": "Analyses", "home": "Accueil", "contact": "Contact",
        "short": "En bref", "faq": "Questions fréquentes", "sources": "Sources",
        "published": "Publié le", "updated": "Mis à jour le", "min": "min de lecture",
        "cta_h": "Vous voulez que ça fonctionne dans votre entreprise ?",
        "cta_p": "Dites-nous quel processus gruge la semaine de votre équipe ou quel logiciel ne convient pas. Nous vous dirons franchement ce qui vaut la peine d’être bâti.",
        "cta_b": "Discutons-en", "related": "À lire aussi",
        "about_h": "À propos de Sorell",
        "index_title": "Analyses | Sorell",
        "index_h1": "Analyses",
        "index_lede": "Des réponses claires pour les PDG, directeurs des opérations et responsables des finances qui veulent mettre l’IA au travail dans une entreprise de 30 à 300 employés : applications sur mesure, automatisation, formation, confidentialité et sécurité.",
        "index_desc": "Des réponses concrètes sur l’IA pour les PME du Canada et des États-Unis : applications internes sur mesure, automatisation des processus, formation, confidentialité et sécurité.",
        "tagline": "Nous bâtissons ce que l’IA rend possible.", "privacy": "Confidentialité", "terms": "Conditions",
        "switch": "EN", "switch_label": "Read in English", "crumb_home": "Sorell",
        "months": ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    },
}

BRAND_SVG = '<svg class="brand-mark" viewBox="0 0 48 58" aria-hidden="true"><path d="M4 20h17v34H4zM20 4h17v34H20z"/></svg>'


def load_config():
    with open(os.path.join(ROOT, "site.config.json"), encoding="utf-8") as f:
        cfg = json.load(f)
    cfg["base_url"] = cfg["base_url"].rstrip("/")
    return cfg


def load_articles():
    out = []
    if not os.path.isdir(ARTICLES):
        return out
    for aid in sorted(os.listdir(ARTICLES)):
        d = os.path.join(ARTICLES, aid)
        meta_path = os.path.join(d, "article.json")
        if not os.path.isfile(meta_path):
            continue
        with open(meta_path, encoding="utf-8") as f:
            a = json.load(f)
        a["id"] = aid
        if a.get("status", "published") != "published":
            continue
        for lang in ("en", "fr"):
            with open(os.path.join(d, lang + ".html"), encoding="utf-8") as f:
                a[lang]["body"] = f.read().strip()
        out.append(a)
    out.sort(key=lambda a: (a["date_published"], a["id"]), reverse=True)
    return out


def esc(s):
    return html.escape(s, quote=True)


def text_of(fragment):
    t = re.sub(r"<[^>]+>", " ", fragment)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def words(fragment):
    return len(text_of(fragment).split())


def nice_date(iso, lang):
    y, m, d = (int(x) for x in iso.split("-"))
    months = UI[lang]["months"]
    if lang == "fr":
        return f"{'1er' if d == 1 else d} {months[m - 1]} {y}"
    return f"{months[m - 1]} {d}, {y}"


def paths(a, lang):
    """Site-relative path (no leading slash) of an article in a language."""
    slug = a[lang]["slug"]
    return f"insights/{slug}/" if lang == "en" else f"fr/insights/{slug}/"


def index_path(lang):
    return "insights/" if lang == "en" else "fr/insights/"


def rel_root(path):
    """Relative prefix from a page at `path` back to the dist root."""
    depth = path.strip("/").count("/") + 1 if path.strip("/") else 0
    return "../" * depth


def org_node(cfg, lang):
    base = cfg["base_url"]
    return {
        "@type": ["Organization", "ProfessionalService"],
        "@id": base + "/#org",
        "name": cfg["site_name"],
        "alternateName": "SORELL",
        "legalName": cfg["legal_name"],
        "url": base + "/",
        "logo": base + "/assets/logo.svg",
        "image": base + "/assets/retail-analytics-tablet.webp",
        "description": cfg["description_" + lang],
        "slogan": UI[lang]["tagline"],
        "address": {"@type": "PostalAddress", "addressLocality": cfg["city"], "addressRegion": cfg["region"], "addressCountry": cfg["country"]},
        "areaServed": [{"@type": "Country", "name": "Canada"}, {"@type": "Country", "name": "United States"}],
        "knowsAbout": ["AI implementation", "Custom internal applications", "Workflow automation", "AI training", "GDPR", "CCPA", "PIPEDA", "Quebec Law 25", "Edge AI", "Computer vision"],
        "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s[lang]}} for s in cfg["services"]],
        "availableLanguage": ["en", "fr"],
        "email": cfg["contact_email"],
        "contactPoint": {"@type": "ContactPoint", "contactType": "sales", "email": cfg["contact_email"], "availableLanguage": ["English", "French"], "areaServed": ["CA", "US"]},
    }


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>"


def head(cfg, lang, title, desc, path, alt_paths, og_type="website", extra=""):
    base = cfg["base_url"]
    r = rel_root(path)
    canon = f"{base}/{path}"
    alts = "".join(f'\n  <link rel="alternate" hreflang="{l}" href="{base}/{p}">' for l, p in alt_paths.items())
    if "en" in alt_paths:
        alts += f'\n  <link rel="alternate" hreflang="x-default" href="{base}/{alt_paths["en"]}">'
    return f"""<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#080909">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="{canon}">{alts}
  <meta property="og:type" content="{og_type}">
  <meta property="og:site_name" content="Sorell">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{canon}">
  <meta property="og:locale" content="{'fr_CA' if lang == 'fr' else 'en_CA'}">
  <meta property="og:image" content="{base}/assets/retail-analytics-tablet.webp">
  <meta name="twitter:card" content="summary_large_image">{extra}
  <link rel="icon" type="image/svg+xml" href="{r}assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{r}css/style.css">
  <link rel="stylesheet" href="{r}css/article.css">
"""


def header(lang, path, alt_href):
    u = UI[lang]
    r = rel_root(path)
    home = r + ("?lang=fr" if lang == "fr" else "")
    other = "en" if lang == "fr" else "fr"
    return f"""<body data-page-lang="{lang}">
  <header class="site-header article-header">
    <a class="brand" href="{home}" aria-label="Sorell">{BRAND_SVG}<span>SORELL</span></a>
    <nav class="article-nav" aria-label="{esc(u['insights'])}">
      <a href="{r}{index_path(lang)}">{u['insights']}</a>
      <a href="{home}#contact">{u['contact']}</a>
      <a class="lang-toggle" id="lang-switch" href="{alt_href}" hreflang="{other}" lang="{other}" data-lang-target="{other}" aria-label="{esc(u['switch_label'])}">{u['switch']}</a>
    </nav>
  </header>
"""


def footer(lang, path, cfg):
    u = UI[lang]
    r = rel_root(path)
    return f"""  <footer class="site-footer">
    <a class="brand" href="{r}" aria-label="Sorell">{BRAND_SVG}<span>SORELL</span></a>
    <p>{u['tagline']}</p>
    <div class="footer-right"><a href="{r}{index_path(lang)}">{u['insights']}</a><a href="{r}privacy.html">{u['privacy']}</a><a href="{r}terms.html">{u['terms']}</a><span>© {date.today().year} SORELL</span></div>
  </footer>
  <script src="{r}js/article.js"></script>
</body>
</html>
"""


def contact_href(lang):
    subj = "Parlons%20d%E2%80%99IA" if lang == "fr" else "Let's%20talk%20about%20AI"
    return f"mailto:hello@sorellpartners.com?subject={subj}"


def about_blurb(cfg, lang):
    if lang == "fr":
        return ("Sorell est un partenaire d’implantation de l’IA établi à Montréal pour les entreprises non technologiques de 30 à 300 employés au Canada et aux États-Unis. "
                "Nous bâtissons des applications internes sur mesure qui remplacent des logiciels coûteux, automatisons les processus répétitifs et formons les équipes aux meilleurs outils d’IA. "
                "Nos systèmes sont conçus pour le RGPD, le CCPA, la LPRPDE et la Loi 25 du Québec; pour la conformité à la Loi 25, nous travaillons avec notre produit apparenté <a href=\"https://helionai.ca\">HelionAI</a>.")
    return ("Sorell is a Montreal-based AI implementation partner for non-tech businesses with 30 to 300 employees in Canada and the United States. "
            "We build custom internal apps that replace expensive software that does not fit, automate repetitive workflows, and train teams on the best AI tools. "
            "We design for GDPR, CCPA, PIPEDA and Quebec Law 25; for Law 25 compliance we work with our sister product <a href=\"https://helionai.ca\">HelionAI</a>.")


def reading_minutes(a, lang):
    return max(3, round(words(a[lang]["body"]) / 220))


def render_article(cfg, a, lang, all_articles):
    base = cfg["base_url"]
    u = UI[lang]
    L = a[lang]
    other = "en" if lang == "fr" else "fr"
    path = paths(a, lang)
    r = rel_root(path)
    alt_paths = {"en": paths(a, "en"), "fr": paths(a, "fr")}
    url = f"{base}/{path}"
    extra = (f'\n  <meta property="article:published_time" content="{a["date_published"]}">'
             f'\n  <meta property="article:modified_time" content="{a["date_modified"]}">')
    srcs = [s for s in a.get("sources", []) if s.get("lang", "both") in ("both", lang)]
    graph = [
        {**org_node(cfg, lang)},
        {
            "@type": "Article", "@id": url + "#article", "headline": L["title"], "description": L["description"],
            "inLanguage": "fr-CA" if lang == "fr" else "en-CA",
            "datePublished": a["date_published"], "dateModified": a["date_modified"],
            "author": {"@id": base + "/#org"}, "publisher": {"@id": base + "/#org"},
            "mainEntityOfPage": url, "url": url, "image": base + "/assets/retail-analytics-tablet.webp",
            "articleSection": a["topic"][lang], "wordCount": words(L["body"]),
            "about": [{"@type": "Thing", "name": k} for k in a.get("keywords", {}).get(lang, [])],
            "citation": [{"@type": "CreativeWork", "name": s["title"], "url": s["url"]} for s in srcs],
            "isPartOf": {"@type": "CollectionPage", "@id": f"{base}/{index_path(lang)}"},
        },
        {
            "@type": "FAQPage", "@id": url + "#faq", "inLanguage": "fr-CA" if lang == "fr" else "en-CA",
            "mainEntity": [{"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": text_of(q["a"])}} for q in L["faq"]],
        },
        {
            "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Sorell", "item": base + "/"},
                {"@type": "ListItem", "position": 2, "name": u["insights"], "item": f"{base}/{index_path(lang)}"},
                {"@type": "ListItem", "position": 3, "name": L["title"], "item": url},
            ],
        },
    ]
    tldr = "".join(f"<li>{t}</li>" for t in L["tldr"])
    faq = "".join(f'<div class="faq-item"><h3>{esc(q["q"])}</h3><p>{q["a"]}</p></div>' for q in L["faq"])
    sources = "".join(
        f'<li><a href="{esc(s["url"])}" rel="noopener">{esc(s["title"])}</a>{(", " + esc(s["publisher"])) if s.get("publisher") else ""}</li>'
        for s in srcs)
    related = [o for o in all_articles if o["id"] != a["id"]][:3]
    rel_html = ""
    if related:
        items = "".join(f'<li><a href="{r}{paths(o, lang)}">{esc(o[lang]["title"])}</a></li>' for o in related)
        rel_html = f'<section class="related"><h2>{u["related"]}</h2><ul>{items}</ul></section>'
    dates = f'{u["published"]} <time datetime="{a["date_published"]}">{nice_date(a["date_published"], lang)}</time>'
    if a["date_modified"] != a["date_published"]:
        dates += f' · {u["updated"]} <time datetime="{a["date_modified"]}">{nice_date(a["date_modified"], lang)}</time>'
    out = head(cfg, lang, f'{L["title"]} | Sorell', L["description"], path, alt_paths, "article", extra)
    out += "  " + ld({"@context": "https://schema.org", "@graph": graph}) + "\n</head>\n"
    out += header(lang, path, r + paths(a, other))
    out += f"""  <main class="article-wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{r}{'?lang=fr' if lang == 'fr' else ''}">Sorell</a><span>/</span><a href="{r}{index_path(lang)}">{u['insights']}</a></nav>
    <article class="article">
      <div class="eyebrow-line-row"><span class="eyebrow-rule"></span>{esc(a['topic'][lang].upper())}</div>
      <h1>{esc(L['title'])}</h1>
      <p class="article-meta">{dates} · {reading_minutes(a, lang)} {u['min']}</p>
      <aside class="tldr" aria-label="{u['short']}"><h2>{u['short']}</h2><ul>{tldr}</ul></aside>
      <div class="article-body">
{L['body']}
      </div>
      <section class="faq" id="faq"><h2>{u['faq']}</h2>{faq}</section>
      <section class="sources" id="sources"><h2>{u['sources']}</h2><ol>{sources}</ol></section>
      <section class="article-cta"><h2>{u['cta_h']}</h2><p>{u['cta_p']}</p><a class="button button-light" href="{contact_href(lang)}">{u['cta_b']} <span>↗</span></a></section>
      <section class="about-entity"><h2>{u['about_h']}</h2><p>{about_blurb(cfg, lang)}</p></section>
      {rel_html}
    </article>
  </main>
"""
    out += footer(lang, path, cfg)
    return path, out


def render_index(cfg, articles, lang):
    base = cfg["base_url"]
    u = UI[lang]
    path = index_path(lang)
    r = rel_root(path)
    other = "en" if lang == "fr" else "fr"
    alt_paths = {"en": index_path("en"), "fr": index_path("fr")}
    url = f"{base}/{path}"
    graph = [
        org_node(cfg, lang),
        {"@type": "CollectionPage", "@id": url, "url": url, "name": u["index_title"], "description": u["index_desc"],
         "inLanguage": "fr-CA" if lang == "fr" else "en-CA", "publisher": {"@id": base + "/#org"},
         "mainEntity": {"@type": "ItemList", "itemListElement": [
             {"@type": "ListItem", "position": i + 1, "url": f"{base}/{paths(a, lang)}", "name": a[lang]["title"]} for i, a in enumerate(articles)]}},
    ]
    cards = "".join(
        f'<article class="insight-card"><div class="insight-topic">{esc(a["topic"][lang].upper())}</div>'
        f'<h2><a href="{r}{paths(a, lang)}">{esc(a[lang]["title"])}</a></h2>'
        f'<p>{esc(a[lang]["description"])}</p>'
        f'<div class="insight-date"><time datetime="{a["date_published"]}">{nice_date(a["date_published"], lang)}</time> · {reading_minutes(a, lang)} {u["min"]}</div></article>'
        for a in articles)
    out = head(cfg, lang, u["index_title"], u["index_desc"], path, alt_paths)
    out += "  " + ld({"@context": "https://schema.org", "@graph": graph}) + "\n</head>\n"
    out += header(lang, path, r + index_path(other))
    out += f"""  <main class="article-wrap insights-index">
    <div class="eyebrow-line-row"><span class="eyebrow-rule"></span>{u['index_h1'].upper()}</div>
    <h1>{u['index_h1']}</h1>
    <p class="index-lede">{u['index_lede']}</p>
    <div class="insight-list">{cards}</div>
  </main>
"""
    out += footer(lang, path, cfg)
    return path, out


def homepage_seo_block(cfg):
    base = cfg["base_url"]
    graph = [
        org_node(cfg, "en"),
        {"@type": "WebSite", "@id": base + "/#website", "url": base + "/", "name": "Sorell", "inLanguage": ["en-CA", "fr-CA"], "publisher": {"@id": base + "/#org"}},
    ]
    desc = cfg["description_en"]
    return f"""<!-- seo:start (generated by tools/build.py from site.config.json; edit there, not here) -->
  <link rel="canonical" href="{base}/">
  <link rel="alternate" hreflang="en" href="{base}/">
  <link rel="alternate" hreflang="fr" href="{base}/?lang=fr">
  <link rel="alternate" hreflang="x-default" href="{base}/">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sorell">
  <meta property="og:title" content="SORELL | We build what AI makes possible">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{base}/">
  <meta property="og:image" content="{base}/assets/retail-analytics-tablet.webp">
  <meta name="twitter:card" content="summary_large_image">
  {ld({"@context": "https://schema.org", "@graph": graph})}
  <!-- seo:end -->"""


def inject_homepage(cfg):
    p = os.path.join(DIST, "index.html")
    with open(p, encoding="utf-8") as f:
        s = f.read()
    block = homepage_seo_block(cfg)
    if "<!-- seo:start" in s:
        s2 = re.sub(r"<!-- seo:start.*?<!-- seo:end -->", lambda m: block, s, flags=re.S)
    else:
        s2 = s.replace("</head>", "  " + block + "\n</head>", 1)
    if s2 != s:
        with open(p, "w", encoding="utf-8") as f:
            f.write(s2)


def sitemap(cfg, articles):
    base = cfg["base_url"]
    newest = max([a["date_modified"] for a in articles] or [date.today().isoformat()])
    rows = []

    def url(loc, lastmod, alts=None, prio="0.7"):
        alt = ""
        if alts:
            alt = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{l}" href="{base}/{p}"/>' for l, p in alts.items())
            alt += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{base}/{alts["en"]}"/>'
        rows.append(f"  <url>\n    <loc>{base}/{loc}</loc>\n    <lastmod>{lastmod}</lastmod>{alt}\n    <priority>{prio}</priority>\n  </url>")

    home_alts = {"en": "", "fr": "?lang=fr"}
    url("", newest, home_alts, "1.0")
    url("?lang=fr", newest, home_alts, "0.9")
    idx = {"en": index_path("en"), "fr": index_path("fr")}
    for lang in ("en", "fr"):
        url(index_path(lang), newest, idx, "0.8")
    for a in articles:
        alts = {"en": paths(a, "en"), "fr": paths(a, "fr")}
        for lang in ("en", "fr"):
            url(paths(a, lang), a["date_modified"], alts, "0.7")
    for p in ("privacy.html", "terms.html"):
        url(p, "2026-12-14", None, "0.2")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + "\n".join(rows).replace("&", "&amp;").replace("&amp;amp;", "&amp;") + "\n</urlset>\n")


def robots(cfg):
    lines = ["# Sorell: search engines and AI assistants are welcome to crawl, cite and quote this site.", "",
             "User-agent: *", "Allow: /", ""]
    for bot in AI_CRAWLERS:
        lines += [f"User-agent: {bot}", "Allow: /", ""]
    lines.append(f"Sitemap: {cfg['base_url']}/sitemap.xml")
    return "\n".join(lines) + "\n"


def llms(cfg, articles, full=False):
    base = cfg["base_url"]
    out = [f"# Sorell", "", f"> {cfg['description_en']}", "",
           f"Sorell (legal entity {cfg['legal_name']}) is based in Montréal, Québec, and serves companies in Canada and the United States. "
           "It works with CEOs, COOs, CFOs and finance leads at manufacturing, distribution, retail, logistics, construction, clinics and professional firms, "
           "including accounting firms (Sorell automates their processes; it does not do accounting, audits or legal work). "
           "Proof point: an edge AI store-analytics platform live at a luxury maison's Fifth Avenue flagship, processing visitors, conversion and dwell time on site without streaming video to the cloud. "
           "Privacy work covers GDPR, CCPA, PIPEDA and Quebec Law 25; Law 25 compliance is delivered with the sister product HelionAI (https://helionai.ca). The site and all articles are bilingual, English and French.", "",
           "## Services", ""]
    out += [f"- {s['en']}" for s in cfg["services"]]
    out += ["", "## Key pages", "",
            f"- [Home (English)]({base}/): what Sorell does, how it works, security and privacy",
            f"- [Accueil (français)]({base}/?lang=fr): la même page en français",
            f"- [Insights]({base}/{index_path('en')}): every article in English",
            f"- [Analyses]({base}/{index_path('fr')}): tous les articles en français",
            "", "## Insights (English)", ""]
    out += [f"- [{a['en']['title']}]({base}/{paths(a, 'en')}): {a['en']['description']}" for a in articles]
    out += ["", "## Analyses (français)", ""]
    out += [f"- [{a['fr']['title']}]({base}/{paths(a, 'fr')}): {a['fr']['description']}" for a in articles]
    out += ["", "## Optional", "", f"- [Privacy policy]({base}/privacy.html)", f"- [Terms]({base}/terms.html)",
            f"- [Full text of every English article]({base}/llms-full.txt)", ""]
    if full:
        out += ["", "# Full articles (English)", ""]
        for a in articles:
            out += [f"## {a['en']['title']}", "", f"URL: {base}/{paths(a, 'en')}", f"Published: {a['date_published']}  Updated: {a['date_modified']}", "",
                    "Short answer:"] + [f"- {text_of(t)}" for t in a["en"]["tldr"]] + ["", block_text(a["en"]["body"]), "", "FAQ:"]
            for q in a["en"]["faq"]:
                out += [f"Q: {q['q']}", f"A: {text_of(q['a'])}"]
            out += ["", "Sources:"] + [f"- {s['title']}: {s['url']}" for s in a.get("sources", []) if s.get("lang", "both") in ("both", "en")] + [""]
    return "\n".join(out) + "\n"


def block_text(fragment):
    s = re.sub(r"<h2[^>]*>", "\n### ", fragment)
    s = re.sub(r"<h3[^>]*>", "\n#### ", s)
    s = re.sub(r"<li[^>]*>", "\n- ", s)
    s = re.sub(r"</(p|h2|h3|ul|ol|table|tr)>", "\n", s)
    s = re.sub(r"<(td|th)[^>]*>", " | ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t]+", " ", s)
    return re.sub(r"\n\s*\n+", "\n\n", s).strip()


def write(rel, content):
    p = os.path.join(DIST, rel)
    if rel.endswith("/"):
        p = os.path.join(p, "index.html")
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content)
    return p


def main():
    cfg = load_config()
    articles = load_articles()
    written = []
    for a in articles:
        for lang in ("en", "fr"):
            rel, page = render_article(cfg, a, lang, articles)
            written.append(write(rel, page))
    for lang in ("en", "fr"):
        rel, page = render_index(cfg, articles, lang)
        written.append(write(rel, page))
    written.append(write("sitemap.xml", sitemap(cfg, articles)))
    written.append(write("robots.txt", robots(cfg)))
    written.append(write("llms.txt", llms(cfg, articles)))
    written.append(write("llms-full.txt", llms(cfg, articles, full=True)))
    inject_homepage(cfg)
    # Remove generated article dirs whose article no longer exists (renamed slug, unpublished).
    keep = {os.path.normpath(os.path.join(DIST, paths(a, l))) for a in articles for l in ("en", "fr")}
    for idx in (index_path("en"), index_path("fr")):
        d = os.path.join(DIST, idx)
        for name in os.listdir(d):
            sub = os.path.normpath(os.path.join(d, name))
            if os.path.isdir(sub) and sub not in keep and os.path.isfile(os.path.join(sub, "index.html")):
                os.remove(os.path.join(sub, "index.html"))
                if not os.listdir(sub):
                    os.rmdir(sub)
    print(f"built {len(articles)} article(s), {len(written)} files, base_url={cfg['base_url']}")


if __name__ == "__main__":
    sys.exit(main())
