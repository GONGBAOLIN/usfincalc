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
test('single filer state rates on modeled taxable income',()=>{
  for (const [code,tax] of Object.entries({GA:4990,ID:5300,IN:2950,AK:0,FL:0,AZ:2500,AL:4960})) check(code,100000,tax);
});
test('Schedule X and Hawaii marginal stacks',()=>{
  check('CA',75197,3310.88);
  check('CA',100000,5617.56);
  check('HI',9600,134.4);
  check('HI',100000,6491.20);
});
test('Arkansas estimated tax schedule including transition rows',()=>{
  for(const [income,tax] of [[5600,0],[16000,255],[30000,741],[94701,3136],[94800,3136],[94801,3150],[97600,3519],[97601,3533],[100000,3618]]) check('AR',income,tax);
  assert.equal(window.USFC_rsu.compute({state:'AR',baseSalary:94701,shares:1,vestPrice:100}).rsuState,14);
});
