# Federal tax calculator audit

Scope covers the 2026 federal model shared by paycheck, capital gains, HSA and RSU. Tests exercise production compute functions with Node, without browser input handling. Energy credits are covered separately by the integration lead.

## Corrections

- [IRS Revenue Procedure 2025-32](https://www.irs.gov/irb/2025-45_IRB) sets the head-of-household 32% bracket start above $201,750. The shared table previously used $201,775. At $201,850 taxable income the corrected tax is $39,239.
- [IRS Topic 409](https://www.irs.gov/taxtopics/tc409) and the revenue procedure above establish the ordinary and preferential treatment. Both gain paths lost unused standard deductions. A single filer with no other income and $70,000 long-term gain previously showed $3,082.50 instead of $667.50 before rounding. The field now requests pre-deduction income and mixed rates display as blended. [NIIT](https://www.irs.gov/taxtopics/tc559) still uses the full gain in approximate MAGI.
- Paycheck now applies the [IRS basic 401(k) deferral limit](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits) of $24,500. The field discloses that catch-ups are excluded. Corrected the $100,000 salary example to a $7,800 net reduction for $10,000 deferred in a no-income-tax state.

## Checks and remaining risk

- [IRS Revenue Procedure 2025-19](https://www.irs.gov/irb/2025-21_IRB) supports $4,400 self-only and $8,750 family limits. HSA assumes full-year eligibility and available contribution room. Employer deposits, Medicare enrollment and Additional Medicare Tax savings are unmodeled. Payroll contributions now stop at entered wages before computing taxes and growth. Direct contributions remain independent of payroll. A result note flags the wage cap. Corrected the state rate hint and qualified the 7.65% examples.
- RSU tests check the model's supplemental withholding split and remaining Social Security wage base. Checked [2026 IRS Publication 15](https://www.irs.gov/pub/irs-prior/p15--2026.pdf), sections 7 and 9, for optional 22% supplemental withholding, mandatory 37% above $1 million in annual supplemental wages, employee Social Security at 6.2%, Medicare at 1.45% and Additional Medicare at 0.9%. The [SSA contribution base](https://www.ssa.gov/oact/cola/cbb.html) confirms $184,500 for 2026. Employer Additional Medicare withholding begins above $200,000 regardless of status. Paycheck and RSU model [annual liability](https://www.irs.gov/taxtopics/tc560) at $250,000 for joint returns and $200,000 for single and head of household. Prior supplemental wages and aggregate withholding are unmodeled.
- Paycheck estimates annual liability allocated across pay periods. It does not model Form W-4 withholding. State tables and indirect tax assumptions in other planning tools have not been certified. No personalized filing advice or professional sign-off.

Run `node --test tests/federal.test.js`. Nine tests passed in the isolated tax worktree.

## Residential energy and new EV purchases

Checked IRS guidance for [25D](https://www.irs.gov/credits-deductions/residential-clean-energy-credit), [25C](https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit) and [30D](https://www.irs.gov/credits-deductions/credits-for-new-clean-vehicles-purchased-in-2023-or-after). New residential solar and storage installations completed after December 31, 2025 and heat pumps placed in service after that date receive zero in these scenarios. For EVs the acquisition cutoff was September 30, 2025. A qualifying earlier acquisition can have later delivery.

Removed automatic 30%, $2,000 and $7,500 assumptions from forms and blank-input fallbacks. Historical inputs are user estimates, without eligibility, tax liability or carryforward calculations. Solar pairing alone no longer switches off an entered historical battery credit. Replaced credit-dependent tables with worked examples and updated metadata, FAQs and instructions.

## State follow-up

The [North Carolina Department of Revenue schedule](https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules) gives 3.99% for 2026, replacing 4.25%. Verified $3,990 on a modeled $100,000 base and $3,591 after a 10% deferral. These are simplified rate checks. State deductions, local taxes and filing differences are excluded. Indiana and Kentucky source retrieval was inconclusive. Their values were left unchanged and need review, along with the rest of the state table.

## December 22, 2026 state review

This supersedes the earlier state coverage limitations for rate checks. The four inventories cover all 50 states and DC.

- [AL through KS and DC](states-a.md)
- [KY through ND excluding NC](states-b.md)
- [NC and remaining states except VA, VT, WI and WV](states-c.md)
- [VA, VT, WI and WV](states-d.md)

The [Idaho statute](https://legislature.idaho.gov/statutesrules/idstat/title63/t63ch30/sect63-3024/) sets 5.3% above an indexed threshold. The 2026 annual threshold was not established. No unadjusted or payroll threshold was inserted. Vermont IN-114 remains preliminary. Both calculators now display state-specific cautions. The model approximates taxable wages using single schedules even for joint filers. A verified marginal rate does not establish a personalized paycheck or final tax liability.
