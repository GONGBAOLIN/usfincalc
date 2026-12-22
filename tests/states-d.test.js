const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const window = {USFC: {clamp: (v, lo, hi) => Math.min(hi, Math.max(v, lo))}};
const context = vm.createContext({window, document: {readyState:'loading', addEventListener(){}}});
for (const file of ['data/federal-tax','data/state-tax','paycheck']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets/js', file+'.js'),'utf8'), context);
}
// Each pair is taxable income and cumulative tax before rounding.
const fixtures = {
  VA: [[3000,60],[5000,120],[17000,720],[18000,777.5]],
  VT: [[50750,1700.125],[122850,6458.725],[256300,16600.925],[257300,16688.425]],
  WI: [[15110,528.85],[51950,2149.81],[332720,17030.62],[333720,17107.12]],
  WV: [[10000,211],[25000,632.5],[40000,1106.5],[60000,1950.5],[61000,1996.3]],
};
for (const [state, rows] of Object.entries(fixtures)) {
  test(state + ' 2026 simplified single brackets', () => {
    for (const [salary, expected] of rows) {
      const actual = window.USFC_paycheck.compute({state, salary}).state;
      assert.ok(Math.abs(actual - expected) < 1e-7, state + ' ' + salary + ' returned ' + actual);
    }
  });
}
