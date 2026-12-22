# USFinCalc remediation

**Hold AdSense review.** Local branch codex/remediation starts from 70c2414. No deployment, ad activation or review submission.

## Plan and execution

Inspected the static HTML and JavaScript site first. Six specialists used separate Git worktrees. Tax, loan QA and content ran first alongside energy remediation. Trust and SEO followed. AdSense reviewed an integrated snapshot and the lead checked subsequent changes.

- P0. [Tax audit](tax-audit-report.md) and [calculation audit](calculation-audit.md) cover four expired credit defaults, capital gains, the head-of-household bracket, elective deferrals and auto-loan overpayment. Browser testing also caught and resolved a shared startup failure.
- P1. [Content](content-audit-report.md) and [trust](trust-audit-report.md) cover directory edits, energy examples, author attribution and corrections.
- P2. [Technical SEO](technical-seo-report.md) records route and mobile checks, table overflow and the clusters redirect.
- P3. [Readiness](adsense-readiness-report.md) records outstanding publication and advertising checks.

## Evidence and remaining work

Run `node --test tests/*.test.js` from the repository root. All 77 tests passed, including scenarios across all 21 calculators, guide examples and offline consent checks. Run `python3 tests/mobile.py` with Python Playwright and Chrome. All 86 local page-width checks passed. Browser startup checks do not validate every formula.

Resolve the two state schedule limitations below. Verify consent behavior, account ownership and live indexing before ad activation. Deployment requires human approval.

## Second pass

Replaced the heat pump spending proxy with a fuel-unit and electricity model, including negative savings and optional grid emissions. Verified payroll constants, capped HSA payroll contributions at wages and corrected the North Carolina rate. Fixed affordability near the PMI threshold, emergency savings with no deposits and Social Security month counting. Recalculated eight rows across two guides. The disabled ad loader now requires explicit consent. See the linked audits for sources, tests and remaining limitations.

## Third pass on December 22, 2026

**Production remains blocked.** The [read-only production checks](technical-seo-report.md) found all 43 public pages reachable, but all 21 live calculators failed initialization. No deployment or review request occurred. The local branch passed all 86 page-width checks, including calculator startup and selected interaction checks.

- The [tax inventory](tax-audit-report.md) now covers 50 states and DC. Updated 26 state entries. The Idaho indexed zero band is unresolved and Vermont thresholds are preliminary. Both have calculator warnings.
- The [guide review](content-audit-report.md) covers 12 additional guides with original worked examples and 13 additional tests. The earlier two guides have separate table checks.
- [Google policy verification](google-policy-check.md) distinguishes current display requirements from the upcoming AdSense for Search change. The [readiness decision](adsense-readiness-report.md) remains hold until production functionality and consent are verified.
