# 2026 annual wage tax checks for the remaining jurisdictions

These are rates on estimated single-filer taxable income. Payroll withholding and annual liability differ. Tests check the implemented rate math before deductions, credits and local taxes.

| Jurisdiction | Decision and source |
| --- | --- |
| NC | Retain 3.99% under the [North Carolina schedule](https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules). |
| OH | Apply the $332 base once above $26,050 plus 2.75% of excess. [Annual formula](states-c-extra.md#ohio). The federal payroll withholding schedule is different. |
| OK | Use 0%, 2.5%, 3.5% and 4.5% with boundaries at $3,750, $4,900 and $7,200 under [enrolled HB 2764, subsection D](https://www.oklegislature.gov/cf_pdf/2025-26%20ENR/hB/HB2764%20ENR.PDF). |
| OR | Use $4,550, $11,400 and $125,000 under [OR-ESTIMATE chart S](https://www.oregon.gov/dor/forms/FormsPubs/publication-or-estimate_101-026_2026.pdf). Continuous arithmetic differs slightly from rounded base amounts. |
| PA | Retain 3.07% under [REV-413](states-c-extra.md#pennsylvania). |
| RI | Update limits to $82,050 and $186,450 under [Schedule I](states-c-extra.md#rhode-island). |
| SC | [SCDOR](https://dor.sc.gov/iit) specifies 1.99% through $30,000 then 5.21% on additional income. At $30,000 both formulas give $597. |
| SD | No state wage tax per [Governor’s Office](https://sdgoed.com/why-sd/tax-climate/). |
| TN | No state wage tax per [TNECD](https://tnecd.com/advantages/business-climate/). |
| TX | No state wage tax per [Office of the Governor](https://gov.texas.gov/business/page/business-climate). |
| UT | Update to 4.45% under [Utah Code](states-c-extra.md#utah). |
| WA | No general wage income tax per [USDA NFC](https://help.nfc.usda.gov/systems/taxes/). This finding does not extend to investment gains or payroll premiums. |
| WY | No state wage income tax per [USDA NFC](https://help.nfc.usda.gov/systems/taxes/). |

Run `node --test tests/states-c.test.js` to check the thresholds, Ohio RSU crossing and the wage-tax classification of every jurisdiction.
