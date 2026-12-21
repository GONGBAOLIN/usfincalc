const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const window = {};
const document = { readyState: 'loading', addEventListener() {} };
for (const name of ['core', 'auto-loan', 'mortgage', 'student-loan']) {
  const filename = path.join(__dirname, '../assets/js', name + '.js');
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), { window, document }, { filename });
}

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 0.005, actual + ' vs ' + expected);
}

test('cash above the trade-adjusted amount due cannot inflate cost', () => {
  const result = window.USFC_autoloan.compute({
    price: 20000, tradeIn: 5000, down: 20000, salesTaxPct: 6, termMonths: 60, apr: 5
  });
  close(result.salesTax, 900);
  close(result.upfront, 20900);
  close(result.totalCost, 20900);
  close(result.monthly, 0);
});

test('zero-rate financing preserves price plus modeled tax', () => {
  const result = window.USFC_autoloan.compute({
    price: 20000, tradeIn: 5000, down: 3900, salesTaxPct: 6, termMonths: 60, apr: 0
  });
  close(result.monthly, 200);
  close(result.totalCost, 20900);
  close(result.totalInterest, 0);
});

test('mortgage amortizes over 360 payments and separates ownership costs', () => {
  const input = { homePrice: 400000, downType: '%', downPayment: 20, termYears: 30,
    rate: 6, taxType: '%', taxAnnual: 1.2, insuranceAnnual: 1200, hoa: 75, pmiRate: 1 };
  const result = window.USFC_mortgage.compute(input);
  let balance = 320000;
  for (let month = 0; month < 360; month++) balance = balance * 1.005 - result.pi;
  close(balance, 0);
  close(result.monthly, result.pi + 575);
  close(result.pmiMonthly, 0);
  close(window.USFC_mortgage.compute({ ...input, downPayment: 10 }).pmiMonthly, 300);
});

test('large student loan prepayment incurs just one month of interest', () => {
  const result = window.USFC_studentloan.compute({
    balance: 12000, intRate: 6, termYears: 10, extra: 12000
  });
  close(result.interestWith, 60);
  close(result.interestSaved, result.monthly * 120 - 12000 - 60);
  assert.equal(result.monthsSaved, 119);
});
