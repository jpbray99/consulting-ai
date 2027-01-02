# Sorell Insights topic backlog

The daily engine (`content/ENGINE.md`) takes the FIRST `[ ]` line, marks it `[~]` while working,
then `[x] YYYY-MM-DD <article-id>` when live, or `[!] YYYY-MM-DD <reason>` when held.
Never reuse a topic marked `[x]`. Before writing, check the angle against every published article
(`content/articles/*/article.json` titles) so two pages never answer the same question.
Add new topics at the bottom; keep one question per line, phrased the way a buyer would ask it.

**Mix rule (JP 2026-12-14: "stop only focusing on quebec and law 25").** Market = Canada AND the US.
At least 8 in 10 articles are about the three services (custom internal apps replacing expensive
software, workflow automation, AI training) for Canadian and US mid-market readers. Privacy topics
cover GDPR, CCPA, PIPEDA and Law 25 together. Quebec-only topics: at most 1 in 10 (tag `[QC]`);
never publish two `[QC]` articles within 10 days.

Format: `- [ ] <article-id> | <buyer question> | <reader> | <angle / must cover>`

## Queue

- [x] 2026-12-14 law-25-employees-chatgpt | [QC] Can your employees use ChatGPT under Quebec Law 25? | CEO, COO, privacy lead (QC) | statute sections; business vs personal plans
- [x] 2026-12-14 build-vs-buy-internal-app | When does a custom internal app beat paying for another SaaS subscription? | CEO, CFO | 3 year cost, seats vs ownership, fit, maintenance, when NOT to build
- [x] 2026-12-15 ai-implementation-partner-what-they-do | What does an AI implementation partner actually do for a mid-sized company? | CEO, COO | published
- [x] 2026-12-16 automate-accounts-payable-invoices | How can a mid-sized company automate invoice processing and three-way matching? | CFO, controller | AP steps, exceptions only, approval routing, audit trail, ERP fit
- [x] 2026-12-17 ai-training-for-employees-what-works | What does good AI training for non-technical employees look like? | CEO, HR lead | hands-on with own work, approved tools, data rules, measuring adoption
- [x] 2026-12-19 replace-spreadsheets-internal-app | When should a company replace a critical spreadsheet with an internal app? | COO, CFO | signs, risks of spreadsheet processes, what the app adds
- [x] 2026-12-20 distribution-order-entry-automation | How can a distributor automate order entry from emails and PDFs? | COO, sales ops | email and PDF parsing, ERP push, exception queue, accuracy checks
- [x] 2026-12-21 choose-first-ai-project | How do you choose your first AI project? | CEO | frequency x time x error cost, owner, measurable, small scope
- [x] 2026-12-22 chatgpt-business-vs-copilot | ChatGPT Business or Microsoft 365 Copilot: which should a mid-sized company roll out? | CEO, IT lead | data terms, M365 integration, admin controls, official pricing pages
- [x] 2026-12-23 accounting-firm-workflow-automation | Which workflows can an accounting firm automate with AI without touching professional judgment? | managing partner, firm COO | intake, document collection, reconciliation prep, reminders; AICPA or CPA Canada source
- [!] 2026-12-24 G6 network failures on older articles' sources (accounting-firm-workflow-automation, chatgpt-business-vs-copilot), none on this one; draft is complete, set status to published and re-run check | month-end-close-automation | Which month-end close tasks can finance teams automate with AI? | CFO, controller | reconciliation prep, accruals support, variance commentary drafts, controls
- [x] 2026-12-25 ai-privacy-gdpr-ccpa-pipeda | What do GDPR, CCPA and PIPEDA require when a company uses AI on customer data? | CEO, privacy lead | side by side from official sources (EUR-Lex, California AG/CPPA, OPC); Law 25 as one row
- [x] 2026-12-26 manufacturing-ai-use-cases | Where does AI pay off first in a manufacturing company with under 300 employees? | plant manager, COO | quoting, quality docs, maintenance logs, production reporting; no invented ROI
- [x] 2026-12-27 how-much-does-ai-automation-cost | How much does a workflow automation project cost for a mid-sized company? | CFO | cost drivers, fixed price build plus run fee; no invented market numbers
- [x] 2026-12-28 shadow-ai-personal-accounts | What should you do when employees already use AI on personal accounts? | COO, IT | inventory, approved alternative, policy, training (US + Canada framing)
- [x] 2026-12-29 ai-use-policy-template | What should a one-page AI use policy for employees include? | COO, HR | data classes, approved tools, review rule, incident reporting
- [x] 2026-12-30 construction-ai-use-cases | Which back-office tasks can a construction company automate with AI? | owner, controller | submittals, change orders, timesheets, subcontractor documents
- [x] 2026-12-31 measure-roi-of-ai-automation | How do you measure the ROI of an AI automation before you build it? | CFO | baseline hours, errors, cycle time, payback with a labelled hypothetical
- [x] 2027-01-01 logistics-document-automation | How can a logistics company automate bills of lading, customs and proof-of-delivery paperwork? | COO | capture, matching, exceptions, customer updates
- [x] 2027-01-02 ai-agents-for-business-explained | What is an AI agent, and when is it worth using one in operations? | CEO | plain definition, agent vs automation vs chatbot, guardrails
- [ ] retail-store-analytics-edge-ai | What is edge AI store analytics and why process video on site instead of the cloud? | retail ops, CFO | footfall, conversion, dwell time, privacy by design; Fifth Avenue proof point, no client name
- [ ] professional-firm-knowledge-assistant | How do professional firms build a private AI assistant on their own documents? | managing partner | retrieval, permissions, citations, where data lives
- [ ] rpa-vs-ai-automation | RPA or AI automation: which fits your process? | COO | rules-based vs judgment steps, brittleness, combining both
- [ ] clinic-admin-automation-privacy | How can a private clinic automate admin work without putting patient data at risk? | clinic owner | scheduling, intake, billing; HIPAA for US clinics, PIPEDA and provincial health laws for Canada
- [ ] ai-email-triage-shared-inbox | How can AI triage a shared inbox for customer service or accounts payable? | COO, office manager | classification, routing, drafts, human send
- [ ] soc-2-type-ii-explained | What is SOC 2 Type II and why should you ask your AI vendor for it? | CFO, IT | Type I vs Type II from AICPA source, what to ask a vendor
- [ ] ai-quote-generation-manufacturing | How can AI speed up quoting for custom manufacturing? | sales lead, COO | drawings and specs intake, pricing rules, human approval
- [ ] ai-hallucinations-business-controls | How do you stop AI mistakes from reaching customers? | COO | grounding, citations, review steps, thresholds, logging
- [ ] data-readiness-for-ai | Is your company's data ready for AI, and what does ready mean? | CEO, COO | where data lives, access, quality, what is enough to start
- [ ] ai-hr-onboarding-automation | Which HR and onboarding tasks can a 100 person company automate? | HR lead | documents, accounts, training schedule; caution on automated hiring decisions (NYC Local Law 144, GDPR art. 22)
- [ ] ai-procurement-checklist | What should be on your checklist before buying any AI software? | CFO, IT | data use terms, residency, SOC 2, exit, pricing model
- [ ] internal-app-maintenance-ownership | Who maintains a custom internal app after it is built? | CFO, COO | run fee, code ownership, hosting, updates, exit
- [ ] law-25-privacy-impact-assessment-ai | [QC] How do you do a Law 25 privacy impact assessment for an AI tool? | privacy lead (QC) | s.3.3 and s.17 factors, CAI guidance
- [ ] inventory-forecasting-ai-distribution | Can AI improve inventory forecasting for a mid-sized distributor? | COO, purchasing | data needed, simple vs ML, where it fails
- [ ] ai-meeting-notes-privacy | Are AI meeting note takers safe for confidential client meetings? | managing partner | consent and recording laws (US two-party states, Canada), where audio goes
- [ ] canada-us-data-residency-ai | Can you keep AI data in Canada or the US? | CEO, privacy lead | provider regions from official docs, what residency does and does not solve
- [ ] property-management-ai-automation | Which property management tasks can be automated with AI? | owner, operations | tenant requests, lease documents, invoices
- [ ] ai-change-management | Why do AI rollouts fail inside companies, and how do you get people to use the tools? | CEO, HR | adoption mechanics, champions, training on real work
- [ ] ai-document-extraction-accuracy | How accurate is AI at reading invoices, forms and contracts? | CFO | how to measure, field-level accuracy, human review; vendor docs only
- [ ] eu-ai-act-north-american-companies | Does the EU AI Act apply to a Canadian or US company? | CEO | scope from EUR-Lex, when it reaches non-EU firms, what mid-market firms usually need
- [ ] sales-ops-crm-automation | Which sales operations tasks can AI automate without buying a bigger CRM? | VP sales, COO | data entry, follow-up drafts, pipeline hygiene, reporting
- [ ] ai-automated-decisions-law-25 | [QC] What must a Quebec business tell people when AI makes a decision about them? | COO, HR (QC) | s.12.1 in full, human in the loop
- [ ] customer-service-ai-assistant | Should a mid-sized company put an AI assistant in front of customers? | COO | scope, escalation, accuracy controls, when not to
- [ ] ai-for-cfo-reporting | How can a CFO use AI for board and management reporting without losing control of the numbers? | CFO | data lineage, drafts vs numbers, review
