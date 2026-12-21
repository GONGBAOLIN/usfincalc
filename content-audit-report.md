# Content audit

The homepage promoted a solar credit and a heat pump credit without dates. Both claims could mislead someone pricing a new 2026 installation. The IRS pages for the [Residential Clean Energy Credit](https://www.irs.gov/credits-deductions/residential-clean-energy-credit) and [Energy Efficient Home Improvement Credit](https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit) confirm the December 31, 2025 cutoff for these installations.

Updated the four energy cards in index.html to describe model outputs, escaped bare ampersands in card descriptions and replaced generic directory copy in clusters.html with a two-run battery comparison. The battery model includes annual backup value in cumulative benefits, so the zero-value run helps isolate bill savings.

Checked the guide directory and llms.txt for matching energy claims. No matching promotion required edits there. Compared all href values before and after editing both pages and checked removal of the stale card phrases. This was a targeted review. Other guides still need individual fact checks and a reader review of examples.

## Worked examples

Screened the guide collection for dated figures and dollar examples. Recalculated all eight rows in two tables.

- The 529 projection formula previously compounded opening savings monthly. The calculator in assets/js/college-savings.js compounds those savings annually and monthly deposits monthly. Aligned the guide with that implementation, documented the zero-return case and corrected the claim that twelve $200 deposits exceed six $500 deposits. The calculator’s mixed compounding convention merits separate product review.
- The student loan payment guide now treats 120 payments as an example. Its first payment at 6% on $10,000 includes $50 interest, contradicting the previous claim that early payments are mostly interest. The guide directs readers to Federal Student Aid for the applicable rate and no longer promises a current rate table. The 6% example is hypothetical. No current loan rates were independently certified.

Both tests passed with `node --test tests/guide-examples.test.js`. Guide JSON-LD parsed successfully. The other guides did not receive full numerical or regulatory review.
