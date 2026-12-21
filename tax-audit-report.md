# Federal tax calculator audit

Scope covers the 2026 federal model shared by paycheck, capital gains, HSA and RSU. Tests exercise production compute functions with Node, without browser input handling. Energy credits are covered separately by the integration lead.

## Corrections

- [IRS Revenue Procedure 2025-32](https://www.irs.gov/irb/2025-45_IRB) sets the head-of-household 32% bracket start above $201,750. The shared table previously used $201,775. At $201,850 taxable income the corrected tax is $39,239.
- [IRS Topic 409](https://www.irs.gov/taxtopics/tc409) and the revenue procedure above establish the ordinary and preferential treatment. Both gain paths lost unused standard deductions. A single filer with no other income and $70,000 long-term gain previously showed $3,082.50 instead of $667.50 before rounding. The field now requests pre-deduction income and mixed rates display as blended. [NIIT](https://www.irs.gov/taxtopics/tc559) still uses the full gain in approximate MAGI.
- Paycheck now applies the [IRS basic 401(k) deferral limit](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits) of $24,500. The field discloses that catch-ups are excluded. Corrected the $100,000 salary example to a $7,800 net reduction for $10,000 deferred in a no-income-tax state.

## Checks and remaining risk

- [IRS Revenue Procedure 2025-19](https://www.irs.gov/irb/2025-21_IRB) supports $4,400 self-only and $8,750 family limits. HSA assumes full-year eligibility and available contribution room. Employer deposits, Medicare enrollment and Additional Medicare Tax savings are unmodeled. Payroll savings may be overstated if contributions exceed wages.
- RSU tests check the model's supplemental withholding split and remaining Social Security wage base. These are regression checks only. Independently verify payroll constants against year-specific Publication 15 before release. Prior supplemental wages and aggregate withholding are unmodeled.
- Paycheck estimates annual liability allocated across pay periods. It does not model Form W-4 withholding. State tables and indirect tax assumptions in other planning tools have not been certified. No personalized filing advice or professional sign-off.

Run `node --test tests/federal.test.js`. Six tests passed in the isolated tax worktree.
