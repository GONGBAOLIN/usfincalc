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

// Incremental annual state tax on $100 immediately above each breakpoint.
const schedules = {
  KY:[[0,3.5]], LA:[[0,3]], MI:[[0,4.25]], NV:[[0,0]], NH:[[0,0]],
  ME:[[0,5.8],[27400,6.75],[64850,7.15],[1000000,9.15]],
  MD:[[0,2],[1000,3],[2000,4],[3000,4.75],[100000,5],[125000,5.25],[150000,5.5],[250000,5.75],[500000,6.25],[1000000,6.5]],
  MA:[[0,5],[1107750,9]],
  MN:[[0,5.35],[33310,6.8],[109430,7.85],[203150,9.85]],
  MS:[[0,0],[10000,4]],
  MO:[[0,0],[1348,2],[2696,2.5],[4044,3],[5392,3.5],[6740,4],[8088,4.5],[9436,4.7]],
  MT:[[0,4.7],[47500,5.65]],
  NE:[[0,2.46],[4130,3.51],[24760,4.55],[39900,4.55]],
  NJ:[[0,1.4],[20000,1.75],[35000,3.5],[40000,5.525],[75000,6.37],[500000,8.97],[1000000,10.75]],
  NM:[[0,1.5],[5500,3.2],[16500,4.3],[33500,4.7],[66500,4.9],[210000,5.9]],
  NY:[[0,3.9],[8500,4.4],[11700,5.15],[13900,5.4],[80650,5.9],[215400,6.85],[1077550,9.65],[5000000,10.3],[25000000,10.9]],
  ND:[[0,0],[49575,1.95],[250400,2.5]]
};
for (const [state, bands] of Object.entries(schedules)) {
  test(state + ' marginal wage rate checks', () => {
    const tax = salary => window.USFC_paycheck.compute({state, salary}).state;
    for (const [index, [floor, expected]] of bands.entries()) {
      if (index) assert.ok(Math.abs(tax(floor)-tax(floor-100)-bands[index-1][1])<1e-7);
      assert.ok(Math.abs(tax(floor+100)-tax(floor)-expected)<1e-7, state+' above '+floor);
    }
  });
}
