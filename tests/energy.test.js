const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

for (const [slug, field, historical, amount, values, result, expected] of [
  ['solar', 'federalITC', 30, 7500, {systemCost:25000, stateIncentive:0, systemSize:8, sunHours:1600, degradation:0, netMetering:100, annualIncrease:0, elecRate:0.16}, 'netCost', 25000],
  ['home-battery', 'federalITC', 30, 4050, {batteryCost:10000, installCost:3500, solarPaired:'no', peakRate:0.35, offPeakRate:0.15, dailyCycling:10, demandSavings:0, backupValue:200, degradation:0}, 'netCost', 13500],
  ['heat-pump', 'federalCredit', 2000, 2000, {installCost:12000, stateRebate:0, annualHeating:1800, annualCooling:600, existingEfficiency:80, fuelType:'gas', hspf:10, seer:20}, 'netCost', 12000],
  ['ev-vs-gas', 'evCredit', 7500, 7500, {evPrice:35000, stateIncentive:0, gasCarPrice:32000, annualMiles:12000, gasMPG:28, gasPrice:3.5, elecRate:0.16, evEfficiency:3.5, fuelIncrease:0, evMaintenance:400, gasMaintenance:1000, insuranceDiff:200}, 'evTotal5yr', 35000+5*(600+12000/3.5*0.16)]
]) {
  test(slug + ' current and historical scenarios', () => {
    const html = fs.readFileSync(slug+'-calculator.html','utf8');
    assert.match(html, new RegExp('id="'+field+'"[^>]*value="0"'));
    assert.doesNotMatch(html, /through 2032/i);
    const js = fs.readFileSync('assets/js/'+slug+'.js','utf8');
    assert.match(js, new RegExp('el[.]'+field+', [^}]*fallback: 0 '));
    const window = {USFC:{}};
    vm.runInNewContext(js, {window, document:{readyState:'loading',addEventListener(){}}});
    const {compute} = Object.values(window).find(x=>x.compute);
    for (const credit of [undefined, 0, historical]) {
      const r = compute({...values,[field]:credit});
      assert.ok(Math.abs(r[result] - (expected - (credit ? amount : 0))) < 0.001);
      if (slug==='solar') assert.equal(r.cumulativeSavings[0],2048);
      if (slug==='home-battery') assert.equal(Math.round(r.annualSavings),930);
      if (slug==='ev-vs-gas' && !credit) assert.equal(r.breakEvenYear,3);
    }
  });
}
