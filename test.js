// Run: node test.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const file = path.join(__dirname, 'index.html');
assert(fs.existsSync(file), 'index.html is missing');
const html = fs.readFileSync(file, 'utf8');

const m = html.match(/<script id="engine">([\s\S]*?)<\/script>/);
assert(m, 'engine script is missing');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(m[1] + '\nthis.E = {ROWS, PHASES, I18N, buildScript};', ctx);
const { ROWS, PHASES, I18N, buildScript } = ctx.E;
const steps = buildScript(ROWS);
const plain = v => JSON.parse(JSON.stringify(v));

const loop = ['fill', 'approve', 'workers', 'equipment', 'loop'];
assert.deepStrictEqual(plain(PHASES), ['read', 'login', 'open', ...loop, 'summary']);
assert.strictEqual(ROWS.length, 3);
const order = [];
for (const s of steps) { const k = s.phase + ':' + s.row; if (order.at(-1) !== k) order.push(k); }
assert.deepStrictEqual(order, ['read:0', 'login:0', 'open:0',
  ...[0, 1, 2].flatMap(r => loop.map(p => p + ':' + r)), 'summary:2']);
assert(steps.every(s => s.fast === (s.row > 0 && s.phase !== 'summary')), 'rows 2-3 play fast');

// every target an op touches exists in the markup
const ids = new Set([...html.matchAll(/data-t="([\w-]+)"/g)].map(x => x[1]));
for (const s of steps) for (const o of s.ops) if (o.id) assert(ids.has(o.id), 'missing target ' + o.id);
// each row's own data is typed
for (const r of ROWS) assert(steps.some(s => s.ops.some(o => o.value === r.request)), 'not typed ' + r.request);

// both languages cover every key used
assert.deepStrictEqual(Object.keys(I18N.th).sort(), Object.keys(I18N.en).sort());
const used = [...html.matchAll(/data-i="([\w.]+)"/g)].map(x => x[1]).concat(plain(steps).map(s => s.label));
for (const k of used) assert(I18N.th[k] && I18N.en[k], 'missing text ' + k);

// safe to publish
for (const bad of [/\bPEA\b/i, /กฟภ|การไฟฟ้าส่วนภูมิภาค/, /script\.google/i, /IDUDN|DUDN/i, /https?:\/\//i, /<input[^>]+type="password"/i, /<form\b/i, /\bfetch\(|XMLHttpRequest|localStorage/])
  assert(!bad.test(html), 'forbidden content ' + bad);
assert(html.includes('ธณาเทพ พรมที') && html.includes('Tanatep Promtee'), 'credit');
assert(I18N.th['sim.badge'] && html.includes('data-i="sim.badge"'), 'simulation label');
for (const c of ['play', 'step', 'restart', 'skip', 'speed']) assert(html.includes('id="btn-' + c + '"'), 'control ' + c);
console.log('PASS', steps.length, 'steps');
