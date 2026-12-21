const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function rows(name) {
  const html = fs.readFileSync(path.join(__dirname, '..', 'guides', name + '.html'), 'utf8');
  return [...html.matchAll(/<tr><td>(.*?)<\/tr>/g)].map(match =>
    match[1].split('</td><td>').map(cell => Number(cell.replace(/[^0-9]/g, ''))));
}

test('529 guide uses annual growth on savings and monthly growth on deposits', () => {
  const table = rows('529-growth-projections');
  assert.deepEqual(table.map(row => row[0]), [5,10,15,18]);
  for (const [years, contributed, balance, growth] of table) {
    let savings = 10000, deposits = 0;
    for (let year = 0; year < years; year++) {
      savings *= 1.06;
      for (let month = 0; month < 12; month++) deposits = deposits * 1.005 + 300;
    }
    assert.equal(contributed, 10000 + 3600 * years);
    assert.equal(balance, Math.round(savings + deposits));
    assert.equal(growth, balance - contributed);
  }
});

test('student loan guide payments amortize balances over 120 months', () => {
  const table = rows('student-loan-payment-estimate');
  assert.deepEqual(table.map(row => row[0]), [10000,20000,30000,50000]);
  for (const [principal, payment, interest] of table) {
    const exact = principal * .005 / (1 - 1.005 ** -120);
    assert.equal(payment, Math.round(exact));
    assert.equal(interest, Math.round(120 * exact - principal));
  }
});
