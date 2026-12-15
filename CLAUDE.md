# Sorell (dir/repo still named consulting-ai)

**Renamed 2026-12-02 (JP): brand is Sorell** (briefly "Sextant & Co." earlier that day, rejected). The firm builds internal AI apps and automates
processes (the Accenture model, see `Projects/AI-Native-Firm/investor-thesis.md`). Go-to-market: JP's
network + cold outreach, no partner hire yet. Brand rules: `brand-spec.md`.

(Older notes below say "Consulting AI" / "Tailored AI" / "Sextant": same business.)

AI consulting for established, non-tech SMEs: move them past "ask ChatGPT a question" to tailored
workflows, custom in-house apps, software cost review, and team adoption. Moved out of
`LeapVision/consulting-site` on 2026-10-09 (JP): it is its own business, not a LeapVision product.

## Website
- Static site in `dist/`. Brand and copy rules: `brand-spec.md`. Browser QA log: `QA.md`.
- Hosted on GitHub Pages: every push to main deploys `dist/` via `.github/workflows/pages.yml`. OpenAI Sites dropped 2026-10-09 (JP).
- **2026-12-14: custom domain https://sorellpartners.com is LIVE** (Cloudflare zone in jp@leapvision.ai's account: 4 GitHub Pages A records + www CNAME, DNS only/grey cloud; Pages custom domain set via `gh api`). Email Routing: hello@sorellpartners.com forwards to jp@leapvision.ai (receive only; no outbound mailbox yet).
- Site sections (2026-12-14): hero, three services (custom internal apps / workflow automation / AI training), use cases (no client names until written OK), security section with SOC 2 Type II "audit in progress" (Atom Assurance engagement, JP confirmed signed+paid 12-14), bilingual privacy.html + terms.html (entity Technologies LeapVision Inc., Montreal). Opens in browser language.
- Repo: `jpbray99/consulting-ai` (public, because Pages on the free plan requires it; keep secrets out). Commit and push to main after every change.
- 2026-12-02: site replaced with JP's supplied package (sorell-website-package.zip: Manrope/DM Sans, css/ js/ assets/, EN only, no FR toggle). Contact is a mailto to hello@sorellpartners.com, which does not work until the domain
  and a mailbox exist.
- Do not name Cartier, Verizon or Accenture until each approves in writing (JP asking, 12-14).

## Insights (SEO/GEO/AEO content engine, Wren, 2026-12-14)
- Articles live at /insights/<slug>/ (EN) and /fr/insights/<slug>/ (FR), one URL per language with real hreflang. Source: `content/articles/<id>/` (article.json + en.html + fr.html). Never hand-edit generated files under dist/insights, dist/fr, sitemap.xml, llms*.txt, robots.txt or the `<!-- seo:start -->` block in dist/index.html.
- Base URL lives ONLY in `site.config.json`. Pipeline: `python3 tools/build.py && python3 tools/check.py` (gates: no dashes, no banned names, answer-first, quote-verified sources), push, `python3 tools/verify_live.py`, `python3 tools/indexnow.py`.
- Daily routine: `content/ENGINE.md` (scheduled task `sorell-daily-insight-2`), topics in `content/backlog.md`, run log `data/engine_runs.jsonl`.

## Pipeline
- CRM brand `consulting-ai`, source `consulting-ai-sdr`. Leads come from the nightly
  `portfolio-crm-prospecting` job (section 8 holds the ICP).
- **ICP updated 2026-10-25 (JP):** primary target is now CEO, President, Owner, COO, VP Operations,
  **VP Finance, CFO** (new title track, added 2026-10-25) at companies with **30-300 employees**
  (new primary band) in Canada and the US. Ideally not tech companies -- excludes tech companies and
  consultancies (NAICS exclusion carried over unchanged). Targets professional firms and traditional
  businesses (manufacturing, distribution, retail, logistics, construction, healthcare clinics).
  The old 60-1,000 lane and the 15-59-employee/$10M-revenue undercount lane stay as secondary lanes
  (still valid, lower priority) -- see section 8 for the full lane breakdown.
- As of 2026-10-25 the CRM already holds 1,048 consulting-ai contacts from the nightly job
  (2026-10-09 to date); 673 of those already sit at companies in the new 30-300 band. The CFO/VP
  Finance track was essentially never pulled before (2 incidental hits out of 1,048).
- Nothing sends to these leads yet. A cold send to a real person is JP's gate.

Never use em-dashes.
