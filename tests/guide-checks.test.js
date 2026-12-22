const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('28-36-rule-explained', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/28-36-rule-explained.html'), 'utf8');
  const example = html.split('<h2>Check which limit binds</h2>')[1].split('</p>')[0];
  const value = (Math.min(8000*.28,8000*.36-450)-(8000*.36-800)).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('529-qualified-expenses', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/529-qualified-expenses.html'), 'utf8');
  const example = html.split('<h2>Reconcile the tuition bill</h2>')[1].split('</p>')[0];
  const value = (12000-5000-4000).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('how-much-car-can-i-afford', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/how-much-car-can-i-afford.html'), 'utf8');
  const example = html.split('<h2>Back into a payment ceiling</h2>')[1].split('</p>')[0];
  const value = (6000*.1-145-95-60).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('how-pmi-works', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/how-pmi-works.html'), 'utf8');
  const example = html.split('<h2>Mark two dates on the amortization schedule</h2>')[1].split('</p>')[0];
  const value = (400000*.78).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('hsa-triple-tax-advantage', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/hsa-triple-tax-advantage.html'), 'utf8');
  const example = html.split('<h2>Compare two contribution routes</h2>')[1].split('</p>')[0];
  const value = (2000*.0765).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('long-term-vs-short-term-capital-gains', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/long-term-vs-short-term-capital-gains.html'), 'utf8');
  const example = html.split('<h2>Compare a price change with the tax saving</h2>')[1].split('</p>')[0];
  const value = (46000-(46000-30000)*.15).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('maximize-401k-employer-match', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/maximize-401k-employer-match.html'), 'utf8');
  const example = html.split('<h2>Check the last pay stub</h2>')[1].split('</p>')[0];
  const value = (3750*.06*.5*4).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('rsu-tax-explained', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/rsu-tax-explained.html'), 'utf8');
  const example = html.split('<h2>Reconcile shares with payroll</h2>')[1].split('</p>')[0];
  const value = (150*200).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('student-loan-interest-capitalization', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/student-loan-interest-capitalization.html'), 'utf8');
  const example = html.split('<h2>Compare statement periods</h2>')[1].split('</p>')[0];
  const value = (30000*.06*31/365).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('student-loan-payoff-strategies', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/student-loan-payoff-strategies.html'), 'utf8');
  const example = html.split('<h2>Confirm which balance fell</h2>')[1].split('</p>')[0];
  const value = (500*(.07-.04)).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('take-home-pay-by-state', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/take-home-pay-by-state.html'), 'utf8');
  const example = html.split('<h2>Normalize the pay schedule</h2>')[1].split('</p>')[0];
  const value = (2300*24-2100*26).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('understanding-tax-brackets', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/understanding-tax-brackets.html'), 'utf8');
  const example = html.split('<h2>Reconcile the raise</h2>')[1].split('</p>')[0];
  const value = (6000-5000*.12-1000*.22).toLocaleString('en-US', { maximumFractionDigits: 2 });
  assert.ok(example.includes('$' + value));
});

test('hypothetical bracket example includes the full 12% slice', () => {
  const html = fs.readFileSync(path.join(__dirname, '../guides/understanding-tax-brackets.html'), 'utf8');
  const tax = 11000 * .10 + 34000 * .12 + 1000 * .22;
  assert.ok(html.includes((tax / 460).toFixed(1) + '% ($' + tax.toLocaleString('en-US') + ' on $46,000)'));
});
