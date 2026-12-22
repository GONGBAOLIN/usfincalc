# 2026 single-filer wage schedules, Kentucky through North Dakota

The paycheck estimator applies annual marginal rates to wages after modeled deferrals. It omits state deductions, exemptions, credits, local taxes, filing-status changes, special recapture rules and rounding of cumulative base taxes. These checks do not establish actual pay-period withholding.

## Changed schedules and official evidence

- [Kentucky](https://revenue.ky.gov/Forms/42A804%20%28K-4%29%20%282026%29.pdf) specifies 3.5% on taxable income. The calculator omits the $3,360 deduction.
- [Maine](https://www1.maine.gov/revenue/sites/maine.gov.revenue/files/2026-05/ind_tax_rate_sched_2026_rev.pdf) revised single brackets at $27,400 and $64,850 plus a two-point surcharge above $1 million.
- [Maryland](https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf) adds 6.25% above $500,000 and 6.5% above $1 million. County taxes remain excluded.
- [Massachusetts](https://www.mass.gov/info-details/tax-rates) adds four points above $1,107,750 to the 5% wage rate.
- [Minnesota](https://www.revenue.state.mn.us/mndor-pp/21641?type=html) adjusted single cutoffs to $33,310, $109,430 and $203,150.
- [Mississippi](https://www.dor.ms.gov/general-information) taxes only the excess above $10,000 at 4%.
- [Missouri](https://dor.mo.gov/forms/MO-1040%20Instructions_2026.pdf#page=21) indexes bands in $1,348 steps, reaching 4.7% above $9,436.
- [Montana](https://revenue.mt.gov/news/recent-news/HB-337) applies 4.7% through $47,500 and 5.65% above for ordinary income.
- [Nebraska thresholds](https://revenue.nebraska.gov/sites/default/files/doc/research/chronology/4-607table1.pdf) are $4,130, $24,760 and $39,900. [Statute](https://www.nebraskalegislature.gov/laws/statutes.php?statute=77-2715.03) sets both upper rates at 4.55%.
- [New York §601](https://www.nysenate.gov/legislation/laws/TAX/601) lowers the first five single rates to 3.90%, 4.40%, 5.15%, 5.40% and 5.90%. High-income supplemental tax remains excluded.
- [North Dakota](https://www.tax.nd.gov/sites/www/files/documents/forms/software-developer/individual-income-forms/28709-form-nd-1es-2026%20final.pdf#page=2) moves single breakpoints to $49,575 and $250,400.

## Confirmed unchanged schedules

- [Louisiana Department of Revenue](https://revenue.louisiana.gov/individuals/general-resources/individual-income-tax/) lists 3% across all income bands from 2025 onward.
- [Michigan Treasury](https://www.michigan.gov/treasury/reference/taxpayer-notices/2026/04/15/425-income-tax-rate-for-individuals-and-fiduciaries-in-2026-tax-year) confirmed 4.25% for 2026 on April 15.
- [USDA National Finance Center](https://help.nfc.usda.gov/systems/taxes/) lists Nevada and New Hampshire as having no state income tax on wages.
- [New Jersey 2026 NJ-1040, Table A](https://www.nj.gov/treasury/taxation/pdf/current/1040i.pdf#page=65) matches all seven single marginal rates and six cutoffs. The simplified taxable-income model omits the [gross-income exemption](https://nj.gov/treasury/taxation/git_over.shtml) for single filers with $10,000 or less of annual income.
- [New Mexico legislative analysis, Appendix I](https://www.nmlegis.gov/handouts/RSTP%20121426%20Item%2011%20RSTP%202026%20Policy%20Highlights%20and%20Collected%20Analysis.pdf#page=197) confirms all six single rates and five thresholds in December 2026.

## Coverage

Run `node --test tests/states-b.test.js`. All 17 state tests passed locally. They check changes in annual tax on $100 increments around marginal breakpoints.

USDA National Finance Center cross-checks provide payroll context. Michigan bulletin NFC-26-1781704387 corroborates 4.25%. Louisiana bulletin NFC-26-1767639939 uses 3.09% for withholding. New Jersey's 2021 withholding bulletin uses a different top rate and New Mexico's 2026 bulletin offsets thresholds for deductions. These payroll rules were not substituted for annual rates. Some government hosts blocked direct curl checks, so link availability from the deployment environment remains untested.
