# Annual single-filer wage tax checks, AL through KS

Paycheck and RSU approximate taxable income using wages, with pretax deferrals subtracted on Paycheck. These are annual estimates. State deductions, filing-status adjustments, credits and local taxes remain outside the model. Rate verification alone does not validate a paycheck.

| State | Primary evidence and disposition |
| --- | --- |
| AL | Retained 2%, 4%, 5% at $500 and $3,000. [Revenue department](https://www.revenue.alabama.gov/) annual 2026 confirmation outstanding. |
| AK | Retained no wage income tax. [State portal](https://www.alaska.gov/) year-specific check outstanding. |
| AZ | [DOR](https://azdor.gov/individuals/withholding-calculations) confirms 2.5% on taxable income from 2023 onward. |
| AR | [2026 AR1000ES, May revision](https://www.dfa.arkansas.gov/wp-content/uploads/2026_Final_AR1000ES_2.pdf) replaces 3.9% with 3.7%, adds a zero band through $5,600 and a 3.4% band from $16,000. Both calculators use the worksheet bases and all 29 transition rows starting at $94,701. At $100,000 the worksheet gives $3,618. Sub-cent differences from worksheet cent cutoffs are possible. |
| CA | [FTB October 2026 Schedule X](https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html) replaces all eight cutoffs. At $100,000, $3,310.88 plus 9.3% of $24,803 gives $5,617.56. Updated the Paycheck comparison. Separate high-income surtaxes are excluded. |
| CO | [DOR guide](https://tax.colorado.gov/individual-income-tax-guide) shows 4.4% for 2025. Retained provisionally pending 2026 final confirmation. |
| CT | [2026 Table B](https://portal.ct.gov/-/media/drs/forms/2025/income/ct1040es-flat0126.pdf) matches seven rates from 2% through 6.99% above $500,000. Phase-out and recapture omitted. |
| DE | [Title 30](https://delcode.delaware.gov/title30/c011/sc02/index.html) retrieval did not confirm the 2026 schedule. Retained existing 0–6.6% pending review. |
| DC | [2026 D-40ES](https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/2026_D40ES_Book_wLinks04012026.pdf) supports 10.75% above $1 million. Lower bands require further review. |
| FL | No wage income tax retained. [DOR](https://floridarevenue.com/) year-specific check outstanding. |
| GA | [DOR 2026 changes](https://dor.georgia.gov/taxes/important-tax-updates) replace 5.39% with 4.99%. The $15,000 single deduction is excluded under the common simplified model. |
| HI | [Department schedule](https://tax.hawaii.gov/forms/d_25table-on/d_25table-on_p13/0/) replaces legacy cutoffs with $9,600 through $325,000. Uses continuous marginal slices, so published whole-dollar base amounts may differ slightly. Reconfirm 2026 carryover before release. |
| ID | [Tax Commission](https://tax.idaho.gov/taxes/income-tax/individual-income/online-guide/) supports 5.3% for 2025, replacing stale 5.695%. Provisional pending 2026 schedule and exempt threshold verification. |
| IL | [Department rates](https://tax.illinois.gov/research/taxrates/income) confirm 4.95% of net income. |
| IN | [DOR rates](https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/) change 3% to 2.95% for 2026. County amounts excluded. |
| IA | [2026 announcement](https://revenue.iowa.gov/press-release/2025-10-21/idr-announces-2026-individual-income-tax-and-interest-rates) confirms 3.8%. |
| KS | [2026 worksheet](https://ksrevenue.gov/pdf/ip26.pdf#page=34) confirms 5.2% through $23,000 then 5.58%. Model uses continuous marginal arithmetic before rounding. |

Run `node --test tests/states-a.test.js` to reproduce three test groups using the production scripts.
