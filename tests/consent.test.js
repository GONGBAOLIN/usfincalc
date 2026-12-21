const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function browser(choice, simulate = true) {
  const events = {};
  const state = { scripts: [], reloads: 0 };
  const window = {
    localStorage: {
      getItem: () => choice,
      setItem: (_, v) => { choice = v; },
      removeItem: () => { choice = null; }
    },
    location: { reload: () => state.reloads++ },
    addEventListener: (type, fn) => { events[type] = fn; },
    dispatchEvent: event => events[event.type]?.(event),
    gtag: (_, __, values) => { state.permission = values.ad_storage; }
  };
  const document = {
    readyState: 'complete',
    head: { appendChild: el => state.scripts.push(el) },
    body: { appendChild: el => { state.banner = el; } },
    getElementById: id => state.scripts.find(el => el.id === id),
    querySelectorAll: () => [],
    querySelector: () => null,
    createElement: () => ({
      children: [], setAttribute() {},
      appendChild(el) { this.children.push(el); },
      addEventListener(type, fn) { this[type] = fn; }
    })
  };
  const context = { document, window, CustomEvent: class {
    constructor(type, options) { this.type = type; this.detail = options.detail; }
  }};
  for (const file of ['consent', 'ads']) {
    let code = fs.readFileSync('assets/js/' + file + '.js', 'utf8');
    // In-memory simulation only. Fake DOM has no network or script execution.
    if (simulate) code = code.replace('var ENABLED = false;', 'var ENABLED = true;');
    vm.runInNewContext(code, context);
  }
  state.reset = window.USFC_consent.reset;
  state.choose = index => state.banner.children[0].children[1].children[index].click();
  return state;
}

test('shipped loader stays disabled even with saved grant', () => {
  assert.equal(browser('granted', false).scripts.length, 0);
});
test('missing, malformed and denied choices cannot load ads', () => {
  for (const choice of [null, 'invalid', 'denied']) assert.equal(browser(choice).scripts.length, 0);
});
test('reject, reconsider, accept and withdraw', () => {
  const b = browser(null);
  b.choose(0);
  assert.equal(b.scripts.length, 0);
  b.reset();
  b.choose(1);
  assert.equal(b.scripts.length, 1);
  assert.equal(b.permission, 'granted');
  b.reset();
  assert.equal(b.permission, 'denied');
  assert.equal(b.reloads, 1);
});
