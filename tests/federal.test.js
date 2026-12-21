const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const window = {USFC: {clamp: (v, lo, hi) => Math.min(hi, Math.max(v, lo))}};
const context = vm.createContext({window, document: {readyState:'loading', addEventListener(){}}});
for (const file of ['data/federal-tax','data/state-tax','capital-gains','paycheck','rsu-tax','hsa']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets/js', file+'.js'),'utf8'), context);
}
const sale = window.USFC_capitalgains.compute;
const pay = window.USFC_paycheck.compute;

test('apply the remaining deduction once for each holding period', () => {
  assert.equal(sale({salePrice:70000, holding:'long'}).federal, 667.5);
  assert.equal(sale({salePrice:6100, otherIncome:10000, holding:'short'}).federal, 0);
  assert.equal(sale({salePrice:7100, otherIncome:10000, holding:'short'}).federal, 100);
  assert.equal(sale({salePrice:32200, filingStatus:'married', holding:'short'}).federal, 0);
});
test('identify both mixed bands and preserve the gross NIIT proxy', () => {
  for (const threshold of [49450,545500]) {
    assert.equal(sale({salePrice:1000, otherIncome:16100+threshold-500, holding:'long'}).rateLabel, 'blended');
  }
  assert.equal(sale({salePrice:10000, otherIncome:195000, holding:'long'}).niit,190);
});
test('IRS head of household table at $201,750 plus $100', () => {
  assert.equal(pay({salary:24150+201850, filingStatus:'head'}).federal,39207+32);
});
test('basic deferral cap leaves FICA unchanged', () => {
  const p = pay({salary:100000,k401:30});
  assert.equal(p.pretax401k,24500);
  assert.equal(p.socialSecurity,6200);
  assert.equal(p.medicare,1450);
  assert.equal(pay({salary:100000}).net-pay({salary:100000,k401:10}).net,7800);
});
test('RSU flat supplemental withholding and remaining Social Security room', () => {
  const r = window.USFC_rsu.compute({baseSalary:184000, shares:1001, vestPrice:1000});
  assert.equal(r.withheld,220370);
  assert.equal(r.rsuSS,31);
});
test('HSA family and self-only caps, direct contribution', () => {
  const hsa = window.USFC_hsa.compute;
  assert.equal(hsa({coverage:'family',income:90000,age:54,contribution:9500}).contribution,8750);
  assert.equal(hsa({age:55}).limit,5400);
  assert.equal(hsa({income:90000,payroll:false}).ficaSavings,0);
});
test('payroll contributions and growth cannot exceed available wages at zero return for one year', () => {
  const r = window.USFC_hsa.compute({income:1000, contribution:4400, years:1, stateRatePct:5});
  assert.equal(r.cappedAtWages,true);
  assert.equal(r.contribution,1000);
  assert.equal(r.ficaSavings,76.5);
  assert.equal(r.stateSavings,50);
  assert.equal(r.growth,1000);
  assert.equal(window.USFC_hsa.compute({income:0, contribution:4400}).totalSavings,0);
  assert.equal(window.USFC_hsa.compute({income:0, contribution:4400, payroll:false}).contribution,4400);
});
test('only the portion below the Social Security base saves 6.2%', () => {
  const r = window.USFC_hsa.compute({income:185500, contribution:2000});
  assert.equal(r.ficaSavings,91);
});
test('joint Medicare liability begins above $250,000, independent of withholding', () => {
  assert.equal(pay({salary:251000, filingStatus:'married'}).medicare,3648.5);
  assert.equal(pay({salary:251000, filingStatus:'single'}).medicare,4098.5);
});
test('North Carolina 2026 simplified rate on modeled taxable wages', () => {
  assert.equal(pay({salary:100000,state:'NC'}).state,3990);
  assert.equal(pay({salary:100000,state:'NC',k401:10}).state,3591);
});
