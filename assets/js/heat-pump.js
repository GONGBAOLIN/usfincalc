(function () {
  'use strict';
  if (!window.USFC) return;
  var U = window.USFC;

  var ids = ['fuelType','fuelPrice','electricRate','gridFactor','oldSEER','annualHeating','annualCooling',
             'hspf','seer','installCost','existingEfficiency',
             'climateZone','federalCredit','stateRebate'];
  var el = {};

  var CLIMATE_FACTORS = {
    '1': { heat: 0.4, cool: 1.6 },
    '2': { heat: 0.6, cool: 1.4 },
    '3': { heat: 0.8, cool: 1.2 },
    '4': { heat: 1.0, cool: 1.0 },
    '5': { heat: 1.2, cool: 0.8 },
    '6': { heat: 1.4, cool: 0.6 },
    '7': { heat: 1.6, cool: 0.4 }
  };

  // EIA heat content per therm, gallon or kWh and pounds CO2 per unit.
  var BTU = { gas: 100000, oil: 138500, propane: 91452, electric: 3412 };
  var CO2 = { gas: 11.665, oil: 22.45, propane: 12.68, electric: 0 };

  function compute(i) {
    var netCost = Math.max(0, i.installCost - (i.federalCredit || 0) - i.stateRebate);
    var cf = CLIMATE_FACTORS[i.climateZone] || CLIMATE_FACTORS['4'];
    var heating = i.annualHeating * cf.heat;
    var cooling = i.annualCooling * cf.cool;
    var electric = i.fuelType === 'electric';
    var rate = i.electricRate;
    var units = heating / (electric ? rate : i.fuelPrice);
    var delivered = units * BTU[i.fuelType] * (electric ? 1 : i.existingEfficiency / 100);
    var heatingKWh = delivered / (1000 * i.hspf);
    var annualHeatingSavings = heating - heatingKWh * rate;
    var annualCoolingSavings = cooling * (1 - i.oldSEER / i.seer);
    var annualSavings = annualHeatingSavings + annualCoolingSavings;
    var paybackYears = annualSavings > 0 ? netCost / annualSavings : null;
    var avoidedKWh = (electric ? units : 0) - heatingKWh + annualCoolingSavings / rate;
    var co2Reduction = i.gridFactor == null ? null :
      units * CO2[i.fuelType] + avoidedKWh * i.gridFactor;

    var cumulativeSavings = [];
    var costLine = [];
    for (var y = 1; y <= 15; y++) {
      cumulativeSavings.push(annualSavings * y);
      costLine.push(netCost);
    }

    return {
      annualSavings: annualSavings,
      paybackYears: paybackYears,
      totalSavings15yr: annualSavings * 15,
      co2Reduction: co2Reduction,
      monthlyHeatingSavings: annualHeatingSavings / 12,
      monthlyCoolingSavings: annualCoolingSavings / 12,
      netCost: netCost,
      cumulativeSavings: cumulativeSavings,
      costLine: costLine
    };
  }

  function readInputs() {
    var grid = U.readField(el.gridFactor, { min: 0, required: !!el.gridFactor.value.trim() });
    return {
      electricRate: U.readField(el.electricRate, { required: true, min: 0.001, fallback: 0.16 }).value,
      oldSEER: U.readField(el.oldSEER, { required: true, min: 1, fallback: 13 }).value,
      gridFactor: el.gridFactor.value.trim() ? grid.value : null,
      fuelType: el.fuelType.value,
      fuelPrice: U.readField(el.fuelPrice, { required: true, min: 0.01, fallback: 1.20 }).value,
      annualHeating: U.readField(el.annualHeating, { min: 0, fallback: 1800 }).value,
      annualCooling: U.readField(el.annualCooling, { min: 0, fallback: 600 }).value,
      hspf: U.readField(el.hspf, { required: true, min: 5, max: 20, fallback: 10 }).value,
      seer: U.readField(el.seer, { required: true, min: 8, max: 40, fallback: 20 }).value,
      installCost: U.readField(el.installCost, { min: 0, fallback: 12000 }).value,
      existingEfficiency: U.readField(el.existingEfficiency, { required: true, min: 40, max: 100, fallback: 80 }).value,
      climateZone: el.climateZone.value,
      federalCredit: U.readField(el.federalCredit, { min: 0, max: 2000, fallback: 0 }).value,
      stateRebate: U.readField(el.stateRebate, { min: 0, fallback: 0 }).value
    };
  }

  function render(r) {
    U.setText('outAnnualSavings', U.formatUSD(r.annualSavings, false));
    U.setText('outPayback', r.paybackYears !== null ? r.paybackYears.toFixed(1) + ' years' : 'No payback');
    U.setText('outSavings15', U.formatUSD(r.totalSavings15yr, false));
    U.setText('outCO2', r.co2Reduction === null ? 'Enter grid factor' : U.formatNumber(Math.round(r.co2Reduction)) + ' lbs/yr');
    U.setText('outMonthlyHeating', U.formatUSD(r.monthlyHeatingSavings, true));
    U.setText('outMonthlyCooling', U.formatUSD(r.monthlyCoolingSavings, true));
    U.setText('outNetCost', U.formatUSD(r.netCost, false));

    U.announce('Estimated annual savings ' + U.formatUSD(r.annualSavings, false) +
               ', payback: ' + (r.paybackYears !== null ? r.paybackYears.toFixed(1) + ' years' : 'none') + '.');

    drawChart(r);
  }

  function drawChart(r) {
    var container = document.getElementById('heatPumpChart');
    if (!container || !U.renderLineChart) return;
    if (!r.cumulativeSavings.length) { container.innerHTML = ''; return; }

    U.renderLineChart(container, {
      series: [
        { points: r.cumulativeSavings, color: 'var(--chart-1)', label: 'Cumulative savings' },
        { points: r.costLine, color: 'var(--chart-2)', label: 'Installation cost' }
      ],
      xLabel: 'Years',
      xTicks: [
        { i: 0, label: '1' },
        { i: 4, label: '5' },
        { i: 9, label: '10' },
        { i: 14, label: '15' }
      ],
      yFormat: function (v) { return U.formatUSD(v, false); },
      title: 'Cumulative heat pump savings vs. installation cost over 15 years'
    });
  }

  function recalc() {
    var input = readInputs();
    var invalid = ids.some(function (id) {
      if (input.fuelType === 'electric' && (id === 'fuelPrice' || id === 'existingEfficiency')) return false;
      return el[id].getAttribute('aria-invalid') === 'true';
    });
    if (invalid) {
      document.querySelectorAll('#heatPumpForm [id^="out"]').forEach(function (node) {
        node.textContent = '—';
      });
      U.setText('outAnnualSavings', 'Check inputs');
      U.setText('heatPumpChart', '');
      U.announce('Check the highlighted inputs.');
      return;
    }
    render(compute(input));
  }

  function init() {
    var ok = true;
    ids.forEach(function (id) { el[id] = document.getElementById(id); if (!el[id]) ok = false; });
    if (!ok) return;

    function setUnits() {
      var electric = el.fuelType.value === 'electric';
      el.fuelPrice.closest('.field').hidden = electric;
      el.existingEfficiency.closest('.field').hidden = electric;
      U.setText('fuelUnit', el.fuelType.value === 'gas' ? '$/therm' : '$/gal');
    }
    setUnits();
    el.fuelType.addEventListener('change', setUnits);
    var debounced = U.debounce(recalc, 120);
    ids.forEach(function (id) {
      var node = el[id];
      var evt = node.tagName === 'SELECT' ? 'change' : 'input';
      node.addEventListener(evt, debounced);
    });
    recalc();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  window.USFC_heatPump = { compute: compute };
})();
