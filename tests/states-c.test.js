const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = {USFC:{clamp:(x,min,max)=>Math.min(max,Math.max(x,min))}};
const context = vm.createContext({window,document:{readyState:'loading',addEventListener(){}}});
for (const file of ['data/state-tax','data/federal-tax','paycheck','rsu-tax']) {
  vm.runInContext(fs.readFileSync(__dirname+'/../assets/js/'+file+'.js','utf8'), context);
}
function check(state,salary,expected){
  const value=window.USFC_paycheck.compute({state,salary}).state;
  assert.ok(Math.abs(value-expected)<0.005, state+' '+salary+' returned '+value);
}
test('single-filer brackets at thresholds and on both sides',()=>{
  for(const [state,bands] of Object.entries({
    OK:[[3750,0],[4900,.025],[7200,.035],[100000,.045]],
    OR:[[4550,.0475],[11400,.0675],[125000,.0875],[150000,.099]],
    RI:[[82050,.0375],[186450,.0475],[200000,.0599]],
    SC:[[30000,.0199],[100000,.0521]]
  })){
    let prior=0, tax=0;
    for(const [end,rate] of bands){
      check(state,prior+100,tax+rate*100);
      tax+=(end-prior)*rate;
      check(state,end-100,tax-rate*100);
      check(state,end,tax);
      prior=end;
    }
  }
  check('UT',100000,4450);
  check('PA',100000,3070);
  check('NY',100000,5331.75);
});
test('all jurisdictions load and nine have zero wage tax',()=>{
  const states=Object.keys(window.USFC_STATE).filter(k=>/^[A-Z]{2}$/.test(k));
  assert.equal(states.length,51);
  for(const state of states){
    const p=window.USFC_paycheck.compute({state,salary:100000});
    assert.ok(Number.isFinite(p.state) && p.state>=0);
    assert.equal(p.state===0,'AK FL NH NV SD TN TX WA WY'.split(' ').includes(state),state);
  }
});
test('Ohio base tax activates once across wage and RSU calculations',()=>{
  check('OH',26050,0);
  check('OH',26150,334.75);
  check('OH',126050,3082);
  assert.equal(window.USFC_rsu.compute({state:'OH',baseSalary:26050,shares:1,vestPrice:100}).rsuState,334.75);
});
