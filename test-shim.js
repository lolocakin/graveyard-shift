// Headless DOM-shim test for Kiro-generated app.js (main-line verification, 2026-11-13)
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(__dirname + '/app.js', 'utf8');

function makeEl(id) {
  return {
    id, textContent: '', className: '', disabled: false, children: [], _html: '', listeners: {},
    set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
    get innerHTML() { return this._html; },
    addEventListener(ev, fn) { this.listeners[ev] = fn; },
    appendChild(c) { this.children.push(c); },
    click() { if (this.listeners.click) this.listeners.click(); }
  };
}

function runApp(preload, DateImpl) {
  const store = new Map(Object.entries(preload || {}));
  const els = {};
  ['checkInBtn', 'checkInStatus', 'streak', 'countdown', 'shiftLog'].forEach(id => els[id] = makeEl(id));
  const document = {
    readyState: 'complete',
    getElementById: id => els[id],
    createElement: tag => makeEl(tag),
    addEventListener: () => {}
  };
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v))
  };
  const sandbox = { document, localStorage, console, setInterval, clearInterval, Date: DateImpl || Date };
  vm.runInNewContext(src, sandbox);
  return { els, store };
}

const iso = d => d.toISOString().split('T')[0];
const today = iso(new Date());
const yest = iso(new Date(Date.now() - 86400000));
const d2 = iso(new Date(Date.now() - 2 * 86400000));
const d4 = iso(new Date(Date.now() - 4 * 86400000));
let pass = 0, fail = 0;
const check = (name, cond) => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); cond ? pass++ : fail++; };

// Test 1: fresh user -> check in -> dedupe
{
  const { els, store } = runApp();
  check('fresh streak = 0 days', els.streak.textContent === '0 days');
  els.checkInBtn.click();
  const saved = JSON.parse(store.get('graveyard_shift_checkins') || '[]');
  check('after click: 1 record = today', saved.length === 1 && saved[0] === today);
  check('streak = 1 day', els.streak.textContent === '1 day');
  check('button disabled after check-in', els.checkInBtn.disabled === true);
  els.checkInBtn.click();
  const saved2 = JSON.parse(store.get('graveyard_shift_checkins') || '[]');
  check('second click: still 1 record (dedupe)', saved2.length === 1);
  check('log has 1 item', els.shiftLog.children.length === 1);
}

// Test 2: streak of 3 with a gap day
{
  const preload = { graveyard_shift_checkins: JSON.stringify([d4, d2, yest, today]) };
  const { els } = runApp(preload);
  check('streak counts 3 (gap at d4 ignored)', els.streak.textContent === '3 days');
  check('log newest first', els.shiftLog.children.length === 4 && els.shiftLog.children[0].innerHTML.includes(today));
}

// Test 2b: a single missing day must break the streak
{
  const d3 = iso(new Date(Date.now() - 3 * 86400000));
  const preload = { graveyard_shift_checkins: JSON.stringify([d3, yest, today]) };
  const { els } = runApp(preload);
  check('gap day breaks streak (expect 2 days)', els.streak.textContent === '2 days');
}

// Test 2c: local-midnight day boundary (00:30 CST must record the local date, not UTC date)
// Run node with TZ=Asia/Shanghai for this to be meaningful.
{
  const FIXED = new Date('2026-11-13T00:30:00+08:00').getTime();
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [FIXED])); }
    static now() { return FIXED; }
  }
  const { els, store } = runApp(null, FakeDate);
  els.checkInBtn.click();
  const saved = JSON.parse(store.get('graveyard_shift_checkins') || '[]');
  check('00:30 local records 2026-11-13 (local date)', saved[0] === '2026-11-13');
}

// Test 3: countdown format + ticks down
{
  const { els } = runApp();
  const t1 = els.countdown.textContent;
  check('countdown HH:MM:SS format', /^\d{2}:\d{2}:\d{2}$/.test(t1));
  const toSec = s => s.split(':').reduce((a, b) => a * 60 + +b, 0);
  setTimeout(() => {
    const t2 = els.countdown.textContent;
    check('countdown ticks down ~1s', toSec(t1) - toSec(t2) >= 1);
    console.log(`RESULT: ${pass} passed, ${fail} failed`);
    process.exit(fail ? 1 : 0);
  }, 1300);
}
