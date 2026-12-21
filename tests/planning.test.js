const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const window = {};
const document = { readyState: 'loading', addEventListener() {} };
for (const name of ['core', 'child-cost','closing-cost','college-savings','emergency-fund','health-insurance','home-affordability','life-insurance','retirement','social-security-break-even','wedding-budget']) {
  const filename = path.join(__dirname, '../assets/js', name + '.js');
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), { window, document }, { filename });
}

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 0.005, actual + ' vs ' + expected);
}

test('emergency fund distinguishes unreachable from funded', () => {
  const input = {monthlyExpenses:1000, dependents:0, currentSavings:500, monthlySavings:0};
  const compute = window.USFC_emergencyFund.compute;
  assert.equal(compute(input).monthsToGoal, null);
  assert.equal(compute({...input, currentSavings:3000}).monthsToGoal, 0);
  assert.equal(compute({...input, monthlySavings:300}).monthsToGoal, 9);
});

test('PMI jump limits affordable price at exactly 20% down', () => {
  const r = window.USFC_affordability.compute({annualIncome:120000, dtiFront:21,
    downPayment:60000, rate:0, termYears:10, pmiRatePct:1});
  close(r.maxPrice, 300000);
  close(r.actualPiti, 2000);
});

test('one year of benefits before the second claim gives 12 checks', () => {
  const r = window.USFC_socialSecurityBreakEven.compute({
    fra:67, fraBenefit:2000, earlyAge:67, lateAge:68, lifeExp:68, cola:0});
  close(r.earlyTotal, 24000);
  close(r.lateTotal, 0);
});

test('wedding allocations reconcile and monthly savings deduct cash on hand', () => {
  const r = window.USFC_weddingBudget.compute({totalBudget:30001, guestCount:100,
    alreadySaved:6001, monthsToSave:12});
  close(r.monthlySavings, 2000);
  close(r.categories.reduce((s,c)=>s+c.dollars,0),30001);
});

test('retirement employer match stops at eligible salary fraction', () => {
  const r = window.USFC_retirement.compute({currentAge:60, retireAge:62, annualSalary:100000,
    contribPct:10, matchPct:50, matchLimitPct:6, currentBalance:50000, expReturn:0});
  close(r.totalMatch,6000);
  close(r.nominal,76000);
});

test('child cost sibling adjustment applies to 18 annual estimates', () => {
  const compute = window.USFC_childCost.compute;
  const input = {income:80000, inflation:0, existingChildren:0};
  const r = compute(input);
  assert.equal(r.yearCosts.length,18);
  close(compute({...input,existingChildren:1}).totalBirthTo17, r.totalBirthTo17 * 0.76);
});

test('closing points use loan balance and cash includes down payment', () => {
  const r = window.USFC_closingCost.compute({homePrice:300000,downPayment:20,points:1,state:'CA'});
  close(r.pointsCost,2400);
  close(r.cashNeeded,r.totalClosing + 60000);
});

test('college savings without growth or inflation', () => {
  const r = window.USFC_college.compute({childAge:16,collegeAge:18,currentSavings:1000,
    monthlyContribution:500,annualCostNow:10000,collegeYears:4});
  close(r.projSavings,13000);
  close(r.totalCost,40000);
});

test('health out-of-pocket cap excludes premiums', () => {
  const r = window.USFC_healthInsurance.compute({premium:300,expectedCosts:50000,
    deductible:2000,coinsurance:20,oopMax:6000,hsaContribution:0,taxRate:0});
  close(r.totalAnnualCost,9600);
});

test('life coverage subtracts existing resources once', () => {
  const r = window.USFC_lifeInsurance.compute({income:50000,replaceYears:10,children:1,
    collegeCost:20000,mortgageBalance:100000,otherDebt:0,finalExpenses:5000,
    existingCoverage:100000,savings:25000,spouseIncome:0});
  close(r.coverageGap,500000);
});

test('property tax limits an all-cash purchase', () => {
  const r = window.USFC_affordability.compute({annualIncome:12000, dtiFront:20,
    downPayment:300000, taxRatePct:1.2});
  close(r.maxPrice,200000);
  close(r.downUsed,200000);
  close(r.actualPiti,200);
});

test('very small savings retain the full timeline without unbounded chart allocation', () => {
  const r = window.USFC_emergencyFund.compute({monthlyExpenses:1000,dependents:0,
    currentSavings:0, monthlySavings:1});
  assert.equal(r.monthsToGoal,3000);
  assert.equal(r.points.length,1201);
});
