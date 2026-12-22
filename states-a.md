# Annual single-filer wage tax checks, AL through KS

Paycheck and RSU approximate taxable income using wages, with pretax deferrals subtracted on Paycheck. These are annual estimates. State deductions, filing-status adjustments, credits and local taxes remain outside the model. Rate verification alone does not validate a paycheck.

| State | Primary evidence and disposition |
| --- | --- |
| AL | [Alabama DOR single schedule](https://www.revenue.alabama.gov/faqs/what-is-alabamas-individual-income-tax-rate/) confirms 2% through $500, 4% to $3,000 and 5% above that. The agency lists current rules without a specific tax year. |
| AK | [USDA National Finance Center](https://help.nfc.usda.gov/systems/taxes/) lists Alaska as having no state income tax on wages. |
| AZ | [DOR](https://azdor.gov/individuals/withholding-calculations) confirms 2.5% on taxable income from 2023 onward. |
| AR | [2026 AR1000ES, May revision](https://www.dfa.arkansas.gov/wp-content/uploads/2026_Final_AR1000ES_2.pdf) replaces 3.9% with 3.7%, adds a zero band through $5,600 and a 3.4% band from $16,000. Both calculators use the worksheet bases and all 29 transition rows starting at $94,701. At $100,000 the worksheet gives $3,618. Sub-cent differences from worksheet cent cutoffs are possible. |
| CA | [FTB October 2026 Schedule X](https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html) replaces all eight cutoffs. At $100,000, $3,310.88 plus 9.3% of $24,803 gives $5,617.56. Updated the Paycheck comparison. Separate high-income surtaxes are excluded. |
| CO | [2026 DR 0104EP](https://tax.colorado.gov/sites/default/files/documents/DR_0104EP_2026.pdf#page=3) worksheet line 2 uses 4.4% of Colorado taxable income for annual estimates. |
| CT | [2026 Table B](https://portal.ct.gov/-/media/drs/forms/2025/income/ct1040es-flat0126.pdf) matches seven rates from 2% through 6.99% above $500,000. Phase-out and recapture omitted. |
| DE | [Delaware Title 30 §1102(a)(14)](https://delcode.delaware.gov/title30/c011/sc01/index.html) supports the seven bands from zero through $2,000 to 6.6% over $60,000. |
| DC | [2026 D-40ES](https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/2026_D40ES_Book_wLinks04012026.pdf) directs estimators to the prior-year table. All seven marginal rates match, with cutoffs at $10,000, $40,000, $60,000, $250,000, $500,000 and $1 million, then 10.75%. |
| FL | [USDA National Finance Center](https://help.nfc.usda.gov/systems/taxes/) lists Florida as having no state income tax on wages. |
| GA | [DOR 2026 changes](https://dor.georgia.gov/taxes/important-tax-updates) replace 5.39% with 4.99%. The $15,000 single deduction is excluded under the common simplified model. |
| HI | [Department schedule](https://tax.hawaii.gov/forms/d_25table-on/d_25table-on_p13/0/) replaces legacy cutoffs with $9,600 through $325,000. Uses continuous marginal slices, so published whole-dollar base amounts may differ slightly. The schedule applies to years beginning after December 31, 2024. Hawaii requires its tax table below $100,000 for actual filing. |
| ID | [Tax Commission schedule](https://tax.idaho.gov/taxes/income-tax/individual-income/individual-income-tax-rate-schedule/) shows 5.3% for 2025, replacing 5.695%. [July 2026 withholding tables](https://tax.idaho.gov/wp-content/uploads/pubs/EPB00744/EPB00744_07-23-2026.pdf) corroborate the rate only. The annual 2026 zero-rate band remains unverified and the flat approximation omits it, overstating estimated tax. |
| IL | [Department rates](https://tax.illinois.gov/research/taxrates/income) confirm 4.95% of net income. |
| IN | [DOR rates](https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/) change 3% to 2.95% for 2026. County amounts excluded. |
| IA | [2026 announcement](https://revenue.iowa.gov/press-release/2025-10-21/idr-announces-2026-individual-income-tax-and-interest-rates) confirms 3.8%. |
| KS | [2026 worksheet](https://ksrevenue.gov/pdf/ip26.pdf#page=34) confirms 5.2% through $23,000 then 5.58%. Model uses continuous marginal arithmetic before rounding. |

Run `node --test tests/states-a.test.js` to reproduce three test groups using the production scripts.
