# Content audit

The homepage promoted a solar credit and a heat pump credit without dates. Both claims could mislead someone pricing a new 2026 installation. The IRS pages for the [Residential Clean Energy Credit](https://www.irs.gov/credits-deductions/residential-clean-energy-credit) and [Energy Efficient Home Improvement Credit](https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit) confirm the December 31, 2025 cutoff for these installations.

Updated the four energy cards in index.html to describe model outputs, escaped bare ampersands in card descriptions and replaced generic directory copy in clusters.html with a two-run battery comparison. The battery model includes annual backup value in cumulative benefits, so the zero-value run helps isolate bill savings.

Checked the guide directory and llms.txt for matching energy claims. No matching promotion required edits there. Compared all href values before and after editing both pages and checked removal of the stale card phrases. This was a targeted review. Other guides still need individual fact checks and a reader review of examples.

## Worked examples

Screened the guide collection for dated figures and dollar examples. Recalculated all eight rows in two tables.

- The 529 projection formula previously compounded opening savings monthly. The calculator in assets/js/college-savings.js compounds those savings annually and monthly deposits monthly. Aligned the guide with that implementation, documented the zero-return case and corrected the claim that twelve $200 deposits exceed six $500 deposits. The calculator’s mixed compounding convention merits separate product review.
- The student loan payment guide now treats 120 payments as an example. Its first payment at 6% on $10,000 includes $50 interest, contradicting the previous claim that early payments are mostly interest. The guide directs readers to Federal Student Aid for the applicable rate and no longer promises a current rate table. The 6% example is hypothetical. No current loan rates were independently certified.

Both tests passed with `node --test tests/guide-examples.test.js`. Guide JSON-LD parsed successfully. The other guides did not receive full numerical or regulatory review.

## Additional guide review

Each row identifies the new example and the official reference checked for the underlying topic. Amounts and scenario assumptions are illustrative. Tests check selected arithmetic, not individual eligibility or the entire legal treatment.

- [28-36-rule-explained](guides/28-36-rule-explained.html) — Check which limit binds. [CFPB debt-to-income definition](https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/).
- [529-qualified-expenses](guides/529-qualified-expenses.html) — Reconcile the tuition bill. [IRS Publication 970, chapter 7](https://www.irs.gov/publications/p970).
- [how-much-car-can-i-afford](guides/how-much-car-can-i-afford.html) — Back into a payment ceiling. [CFPB auto loan resources](https://www.consumerfinance.gov/consumer-tools/auto-loans/).
- [how-pmi-works](guides/how-pmi-works.html) — Mark two dates on the amortization schedule. [CFPB PMI cancellation guidance](https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/).
- [hsa-triple-tax-advantage](guides/hsa-triple-tax-advantage.html) — Compare two contribution routes. [IRS Publication 969](https://www.irs.gov/publications/p969).
- [long-term-vs-short-term-capital-gains](guides/long-term-vs-short-term-capital-gains.html) — Compare a price change with the tax saving. [IRS Topic 409](https://www.irs.gov/taxtopics/tc409).
- [maximize-401k-employer-match](guides/maximize-401k-employer-match.html) — Check the last pay stub. [IRS retirement plan contributions](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions).
- [rsu-tax-explained](guides/rsu-tax-explained.html) — Reconcile shares with payroll. [IRS Publication 15, supplemental wages](https://www.irs.gov/publications/p15).
- [student-loan-interest-capitalization](guides/student-loan-interest-capitalization.html) — Compare statement periods. [CFPB student loan rate guidance](https://www.consumerfinance.gov/ask-cfpb/what-are-the-interest-rates-on-my-student-loans-en-571/).
- [student-loan-payoff-strategies](guides/student-loan-payoff-strategies.html) — Confirm which balance fell. [CFPB early payoff guidance](https://www.consumerfinance.gov/ask-cfpb/can-i-make-additional-payments-on-my-student-loan-en-609/).
- [take-home-pay-by-state](guides/take-home-pay-by-state.html) — Normalize the pay schedule. [IRS federal withholding estimator](https://www.irs.gov/individuals/tax-withholding-estimator).
- [understanding-tax-brackets](guides/understanding-tax-brackets.html) — Reconcile the raise. [IRS federal rate explanation](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets).

Corrected the hypothetical $46,000 tax example from $4,800 to $5,400 (11.7% of taxable income). Updated 529 instructional materials and exam eligibility, distinguished scheduled PMI termination from requested cancellation, qualified HSA payroll savings and RSU withholding, and removed guaranteed student debt returns. The daily interest illustration uses a 365-day assumption. The CFPB source covers rates, not a universal divisor. State-specific rules, award agreements and individual plan terms remain outside this review.
