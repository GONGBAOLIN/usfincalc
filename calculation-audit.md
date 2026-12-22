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

Four energy tests cover absent, zero and historical credits, standalone storage, first-year savings and EV crossover. Chrome showed solar net cost $25,000, battery $13,500, heat pump $12,000 and EV premium $3,000 at defaults. Solar monthly bill, battery pairing are labeled reference only. The original heat pump model was replaced in the follow-up below. See tax-audit-report.md for federal cases.

## Planning calculations

Twelve cases in `tests/planning.test.js` passed. The full local run with `node --test tests/*.test.js` passed 26 tests at this revision. These checks evaluate arithmetic within the site's models. They do not validate the empirical assumptions or individual benefit eligibility.

- Emergency fund now distinguishes an outstanding gap with zero contributions from full funding. The chart stops at 1,200 months to limit memory use, while the numeric result retains the full timeline.
- Home affordability now caps the no-PMI branch at five times the down payment. In the test, increasing a $300,000 price with $60,000 down would trigger PMI and exceed the payment limit. A separate all-cash test limits property tax to the monthly budget and caps displayed cash used.
- Social Security cumulative comparisons now start at zero and count completed months. The previous model added a thirteenth check to a one-year horizon. Break-even age and chart samples now use elapsed months.
- Additional tests cover retirement match caps, child cost sibling adjustments, closing points and cash due, college savings at zero return, health cost caps, life coverage resources and wedding budget allocation. Each is a sample scenario. Rounding of individual category amounts may differ for other budgets.

## Heat pump follow-up

Use [EIA heat content](https://www.eia.gov/energyexplained/units-and-calculators/british-thermal-units.php) and [EIA combustion coefficients](https://www.eia.gov/environment/emissions/co2_vol_mass.php). Gas uses 100,000 Btu and 11.665 lb CO₂ per therm. Oil uses 138,500 Btu and 22.45 lb per gallon. Propane uses 91,452 Btu and 12.68 lb per gallon. Resistance heating uses 3,412 Btu per kWh. Annual bills now drive the default demand. Zone adjustments are optional hypothetical scenarios.

The model converts delivered heat to kWh using HSPF. It subtracts purchased electricity and includes cooling changes in both savings and emissions. Grid intensity is optional and no emissions number appears without it. Backup heating, fixed charges and equipment life are excluded. The shared chart now scales for negative values. Browser checks reproduced $90 annual savings at $0.16/kWh, a $390 loss at $0.20/kWh, invalid fuel-price handling and fuel-unit changes. A 133.3-year simple payback is a mathematical extrapolation beyond the 15-year horizon.

## State integration

The 2026 updates affect both Paycheck and RSU. Special formulas preserve Arkansas transition rows and Ohio's discontinuity. On $100,000 with no deferral the modeled New York tax is $5,331.75, leaving $73,848.25. Updated the five-state example, including Pennsylvania monthly rounding. See the [state evidence inventory](tax-audit-report.md) and tests/states-*.test.js for coverage.
