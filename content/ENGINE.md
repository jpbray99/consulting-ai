# Sorell daily Insights engine (routine prompt, canonical copy)

This file IS the routine. The scheduled task `sorell-daily-insight-2` only says "read and follow
this file", so the instructions live in git and a scheduler re-registration can never overwrite them
(memory `reference-scheduler-silent-deregistration`). Owner: Wren (group CMO). Approved by JP
2026-12-14: daily SEO/GEO/AEO articles, published without further approval. Publishing is not gated.
Sending anything to a real person is: this routine never emails, DMs or messages a prospect.

Each run publishes ONE new bilingual article (EN + FR, each on its own URL) to https://sorellpartners.com/insights/
and /fr/insights/, then reads it back live.

## Business facts you may state (nothing else about Sorell)
- Sorell is an AI implementation partner for non-tech businesses with 30 to 300 employees in Canada and the US. Legal entity Technologies LeapVision Inc., Montreal. "The Accenture model for the mid-market" is internal positioning: never write the word Accenture.
- Three services: (1) custom internal apps that replace expensive software that does not fit; (2) workflow automation that gives each employee dozens of hours back every month; (3) AI training on the best tools and practices.
- Proof point, exact framing only: "an edge AI store-analytics platform at a luxury maison's Fifth Avenue flagship" (visitors, conversion, dwell time, processed on site without streaming video to the cloud).
- Readers: CEOs, COOs, CFOs and finance leads at manufacturing, distribution, retail, logistics, construction, clinics and professional firms, including accounting firms (we automate their processes; we do NOT do accounting, audits or legal work).
- Market: Canada AND the United States. Privacy and security are covered as GDPR (clients with European customers or staff), CCPA, PIPEDA and Quebec Law 25 together, never Law 25 alone; Law 25 compliance work goes through sister product HelionAI (https://helionai.ca). SOC 2 Type II: we hold the report (JP, 2026-12-15); say "we hold a SOC 2 Type II report"; never mention Koverhoop anywhere, never "certified"; GDPR is "aligned", never "compliant" or "certified".
- Contact: hello@sorellpartners.com (the template renders the CTA; do not add phone numbers or booking links).

## Topic mix (JP 2026-12-14: "stop only focusing on quebec and law 25")
- At least 8 in 10 articles are about the three services (custom internal apps replacing expensive software, workflow automation, AI training) for Canadian and US mid-market readers. Examples and laws should work for a reader in Ohio as well as Ontario.
- Quebec-only topics (tagged `[QC]` in the backlog) are at most 1 in 10, and never two within 10 days: if the next `[ ]` item is `[QC]` and a `[QC]` article was published in the last 10 days, skip to the next non-`[QC]` item.
- In a non-Quebec article, mention Quebec or Law 25 at most once, as one example among GDPR, CCPA and PIPEDA, or not at all.

## Hard rules (each one is a gate in tools/check.py or a judgment the gates cannot make)
1. Never name Cartier, Verizon or Accenture, in any language, anywhere (G2 fails the build).
2. No em dashes or en dashes, ever, in either language (G1). Use commas, colons, parentheses.
3. No invented statistics, no fake client stories, no made-up quotes, no "studies show". Every number (%, $, million) sits in a paragraph that links its source (G4). If you cannot open and quote a source for a claim, cut the claim.
4. Every source in article.json has a verbatim `quote` (5+ words) copied from the page; the gate fetches the page and fails if the quote is not there (G6). Prefer statutes (legisquebec.gouv.qc.ca, laws-lois.justice.gc.ca), regulators (cai.gouv.qc.ca, priv.gc.ca, canada.ca, statcan.gc.ca), standards bodies, and vendors' own official docs for vendor facts. No PDFs (unverifiable). If a site blocks the fetch, pick another source; do not weaken the gate.
5. Hypothetical examples are allowed only when labelled as such ("for example, a hypothetical 80-person distributor..."). Never imply a real client.
6. Legal topics: explain what the law says with section numbers, add "practical guidance, not legal advice" once, never promise compliance.
7. Write for the reader, not for Sorell: at most one short "How does Sorell help?" section at the end. Specific, useful, plain language for Canadian and US readers.
8. French is first-class: write it as a Quebec French article (OQLF vocabulary: courriel, logiciel, entreprise, renseignements personnels), not a literal translation. FR slug in French.

## Steps

0. `cd /Users/jpbray/Documents/Claude/consulting-ai && pwd`. Append `{"event":"start","at":"<ISO now>"}` to `data/engine_runs.jsonl` and overwrite `/Users/jpbray/.claude/scheduled-tasks/sorell-daily-insight-2/.last_run.json` with the same line. Run `memory_pressure | tail -1` (under 20% free: write the draft only, no headless browser, log `held-memory`). `git pull --ff-only` (other sessions edit this repo; never discard their work).
1. Topic: open `content/backlog.md`, take the first `- [ ]` line, change it to `- [~]`. Read every `content/articles/*/article.json` title first: if the topic is already answered by a published article, mark it `[!] <date> duplicate of <id>` and take the next. If the queue is empty, add three new buyer questions for the ICP (same format) that no article answers, then take the first.
2. Research (bounded: at most ~12 fetches). Use WebSearch/WebFetch or `curl -sL -A "Mozilla/5.0 ..."` to find 2 to 6 sources. For each, copy one verbatim sentence fragment that supports your claim into the source's `quote`.
3. Write `content/articles/<article-id>/` with three files. Copy the structure of `content/articles/law-25-employees-chatgpt/` exactly:
   - `article.json`: status "published", date_published and date_modified = today (YYYY-MM-DD), topic {en,fr}, keywords {en,fr}, en and fr objects (slug, title <= 75 chars phrased as the buyer's question, description 100 to 170 chars, tldr 3 to 5 bullets, faq 4 to 6 items with self-contained answers of 15 to 130 words, questions ending in "?"), sources (lang "en", "fr" or "both", title, publisher, url, quote). Numbers in TL;DR or FAQ need a link inside them, so keep numbers in the body.
   - `en.html` and `fr.html`: body fragments only. FIRST element `<p class="answer">` = the direct answer in 25 to 90 words. Then at least 4 `<h2>` sections, 60%+ phrased as questions. Short paragraphs, lists, a `<div class="table-scroll"><table>` when comparing. EN body 900 to 2,200 words; FR within 75 to 145% of EN. External links only to listed sources or helionai.ca. Link 1 or 2 earlier Sorell articles where genuinely relevant with relative links (`../<en-slug>/` in EN, `../<fr-slug>/` in FR).
4. `python3 tools/build.py && python3 tools/check.py --id <article-id>`. Fix every failure and re-run, at most 3 rounds. Never edit the gates to pass. Still red after 3: mark the backlog line `[!] <date> <first failure>`, set the article's status to "draft", rebuild, commit the draft + backlog, write the end record with status `held`, report, stop.
5. Publish: `git add` the explicit files only, which are `content/articles/<article-id>/article.json content/articles/<article-id>/en.html content/articles/<article-id>/fr.html content/backlog.md dist/insights dist/fr/insights dist/sitemap.xml dist/llms.txt dist/llms-full.txt dist/robots.txt dist/index.html data/engine_runs.jsonl` (dist/index.html only if `git diff` shows the seo block changed and nothing else of yours; never `git add -A`, never stage another session's files). Commit "insights: <EN title>" ending with `Co-Authored-By: Claude <noreply@anthropic.com>`. `git push origin main`, then `git fetch -q && git log origin/main -1 --format=%H` must equal your local HEAD (push exit 0 is not proof).
6. Verify live: `python3 tools/verify_live.py --id <article-id>` (polls up to 7 minutes for GitHub Pages). It must print `LIVE: verified`. If not, check `gh run list --repo jpbray99/consulting-ai -L 3`; re-run a failed Pages run once with `gh run rerun <id>`; verify again. Then `python3 tools/indexnow.py`.
7. Mark the backlog line `- [x] <date> <article-id> | ...`, append `{"event":"end","id":"<article-id>","status":"published|held|failed","en_url":"...","fr_url":"...","sha":"<sha>","sources_verified":<n>,"at":"<ISO now>"}` to `data/engine_runs.jsonl`, overwrite `.last_run.json` with it, commit both (explicit paths) and push.
8. Report to Slack #marketing (channel_id C0AU54KT45P; load the Slack send tool via ToolSearch if deferred): "Sorell Insights: <EN title>", both live URLs, target question, EN word count, number of sources quote-verified, commit SHA. If held or failed, say exactly why. No em dashes. Sign off "Wren".

If any step fails twice with no progress, stop, write the end record with status `failed` and the reason, post it, and do not loop. Start no dev servers. Close anything you open.
