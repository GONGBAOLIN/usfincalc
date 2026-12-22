# 2026 single-filer state rate review

These tests treat salary as taxable income to isolate the marginal schedule in the paycheck estimator. They exclude state deductions, credits, filing-status variations and local taxes. Use the annual taxable-income schedules below for review. Payroll withholding tables use different inputs.

- [Virginia Code § 58.1-320](https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-320/) confirms the existing $3,000, $5,000 and $17,000 thresholds and rates. No data change.
- [Vermont IN-114, page 2, Schedule X](https://tax.vermont.gov/sites/tax/files/documents/IN-114-Instr-2026.pdf#page=2) gives preliminary thresholds of $50,750, $122,850 and $256,300. Updated all three. Recheck the final schedule before using for filing. The estimator accumulates fractional dollars while the published base tax rounds to whole dollars, producing differences below $0.28 at these boundaries.
- [West Virginia Tax Division](https://tax.wv.gov/Individuals/Pages/PersonalIncomeTaxReductionBill.aspx/1000) reports the reduction retroactive to January 1, 2026. Updated all five marginal rates to 2.11%, 2.81%, 3.16%, 4.22% and 4.58%.
- [Wisconsin Department of Revenue](https://www.revenue.wi.gov/Pages/FAQS/pcs-taxrates.aspx) gives 2026 single taxable-income boundaries of $15,110, $51,950 and $332,720. Updated all three.

Run `node --test tests/states-d.test.js` to check every bracket boundary and $1,000 above each top threshold.
