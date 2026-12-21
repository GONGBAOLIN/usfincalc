# Loan and planning calculation audit

Run `node --test tests/loans.test.js` from the repository root. The tests load production scripts with browser initialization deferred. Dollar checks use a half-cent tolerance. Rates below are hypothetical test inputs.

## Verified correction

For a $20,000 vehicle with a $5,000 trade-in, 6% tax on the $15,000 difference and $20,000 offered in cash, the old model counted $25,000 upfront even though only $15,900 cash was due. The regression failed before the fix. In assets/js/auto-loan.js, cash now stops at the remaining amount due. Upfront value and total cost both equal $20,900 and financing is zero. The calculator page explains the cap.

## Checks

All four tests passed after correction, including the case above.

- With $3,900 cash instead, the same vehicle at zero APR costs $200 per month for 60 months.
- A $320,000 mortgage at 6% amortizes to zero in 360 steps when interest is applied before each payment. Monthly tax, insurance and dues add $575. The model excludes PMI at 20% down and adds $300 at 10% down on the same $400,000 home at a 1% PMI rate.
- A $12,000 student loan at 6% with $12,000 extra paid at the first installment incurs $60 interest and saves 119 months against a ten-year term.

The loan tests exercise exported calculations. They exclude rendered charts, lender rounding, daily interest and state trade-in eligibility.

## Integration checks

Four energy tests cover absent, zero and historical credits, standalone storage, first-year savings and EV crossover. Chrome showed solar net cost $25,000, battery $13,500, heat pump $12,000 and EV premium $3,000 at defaults. Solar monthly bill, battery pairing and heat pump fuel price are labeled reference only. Heat pump savings compare efficiencies without converting fuel costs, and the emissions proxy uses dollars rather than measured consumption. Neither is a validated engineering projection. See tax-audit-report.md for six additional federal cases.

## Planning calculations

Twelve cases in `tests/planning.test.js` passed. The full local run with `node --test tests/*.test.js` passed 26 tests at this revision. These checks evaluate arithmetic within the site's models. They do not validate the empirical assumptions or individual benefit eligibility.

- Emergency fund now distinguishes an outstanding gap with zero contributions from full funding. The chart stops at 1,200 months to limit memory use, while the numeric result retains the full timeline.
- Home affordability now caps the no-PMI branch at five times the down payment. In the test, increasing a $300,000 price with $60,000 down would trigger PMI and exceed the payment limit. A separate all-cash test limits property tax to the monthly budget and caps displayed cash used.
- Social Security cumulative comparisons now start at zero and count completed months. The previous model added a thirteenth check to a one-year horizon. Break-even age and chart samples now use elapsed months.
- Additional tests cover retirement match caps, child cost sibling adjustments, closing points and cash due, college savings at zero return, health cost caps, life coverage resources and wedding budget allocation. Each is a sample scenario. Rounding of individual category amounts may differ for other budgets.
