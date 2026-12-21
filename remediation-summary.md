# USFinCalc remediation

**Hold AdSense review.** Local branch codex/remediation starts from 70c2414. No deployment, ad activation or review submission.

## Plan and execution

Inspected the static HTML and JavaScript site first. Six specialists used separate Git worktrees. Tax, loan QA and content ran first alongside energy remediation. Trust and SEO followed. AdSense reviewed an integrated snapshot and the lead checked subsequent changes.

- P0. [Tax audit](tax-audit-report.md) and [calculation audit](calculation-audit.md) cover four expired credit defaults, capital gains, the head-of-household bracket, elective deferrals and auto-loan overpayment. Browser testing also caught and resolved a shared startup failure.
- P1. [Content](content-audit-report.md) and [trust](trust-audit-report.md) cover directory edits, energy examples, author attribution and corrections.
- P2. [Technical SEO](technical-seo-report.md) records route and mobile checks, table overflow and the clusters redirect.
- P3. [Readiness](adsense-readiness-report.md) records outstanding publication and advertising checks.

## Evidence and remaining work

Run `node --test tests/*.test.js` from the repository root. All 14 tests passed across 11 calculators. Run `python3 tests/mobile.py` with Python Playwright and Chrome. All 86 local page-width checks passed. Browser startup checks do not validate every formula.

Prioritize the heat pump cost and emissions model, state tax and payroll validation, remaining calculator scenarios and individual guide fact checks. Verify current Google guidance, consent behavior and publisher ownership before ad activation. Live indexing and redirect behavior require separate production checks. Deployment requires human approval.
