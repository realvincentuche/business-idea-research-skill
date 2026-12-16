import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { cohort, scenarios, score } from '../business-idea-research/scripts/evaluate.mjs';

const file = name => new URL('../examples/b2b-saas/' + name + '.json', import.meta.url);
const load = name => JSON.parse(readFileSync(file(name), 'utf8'));
const model = load('model');
const { base } = model;
const { weights } = load('score');
const close = (actual, expected) =>
  assert.ok(typeof actual === 'number' && Math.abs(actual - expected) < 1e-8,
    String(actual) + ' expected ' + expected);
const single = { months: 1, leads: 100, conversion: 1, spend: 0,
  price: 10, refund: 0, fee: 0, direct: 0, variable: 0,
  fixed: 0, orders: [1], cash: 0, lag: 0, target: 0 };

test('subscription cohort reconciles to independent worked values', () => {
  const r = cohort(base);
  const expected = { buyers:30, cac:30, unitsPerBuyer:2.44, revenueLtv:244,
    grossLtv:170.8, contributionLtv:146.4, ltvCac:4.88, paybackMonth:1,
    revenue:7320, grossProfit:5124, grossMargin:0.7, contributionMargin:0.6,
    contribution:4392, profit:1692, breakEvenBuyers:16, maxCac:86.4,
    minPrice:40 + 2700/73.2, requiredConversion:2700/29280,
    requiredSurvival:(Math.sqrt(3)-1)/2 };
  for (const [key, value] of Object.entries(expected)) close(r[key], value);
});

test('delayed collections reconcile cash and receivables', () => {
  const r = cohort(base);
  assert.deepEqual(r.cashPath, [1100, -700, 740, 1772]);
  assert.equal(r.firstShortfall, 1);
  assert.equal(r.extraCapital, 700);
  close(r.receivables, 1920);
  close(r.cashPath.at(-1) + r.receivables - base.cash, r.profit);
  const late = cohort({ ...base, lag: 6, cash: 0 });
  assert.equal(late.firstShortfall, 0);
  close(late.receivables, late.revenue);
});

test('one-time event invitation CAC depends on conversion without repeat sales', () => {
  const c = { ...single, leads:1000, price:20, spend:500, fixed:5000 };
  const r = cohort({ ...c, conversion:0.1 });
  assert.equal(r.cac, 5);
  assert.equal(r.breakEvenBuyers, 334);
  assert.equal(r.revenue, 2000);
  assert.equal(cohort({ ...c, conversion:0.025 }).breakEvenBuyers, null);
  const upside = cohort({ ...c, conversion:0.15 });
  close(upside.cac, 500 / 150);
  assert.equal(upside.revenue, 3000);
  const weak = cohort({ ...c, conversion:0.02 });
  assert.equal(weak.cac, 25);
  assert.equal(weak.breakEvenBuyers, null);
  assert.equal(weak.paybackMonth, null);
});

test('receivables platform first receipts do not imply renewals', () => {
  const c = { ...single, leads:4, months:2, price:20 };
  assert.equal(cohort({ ...c, orders:[1,0] }).revenue, 80);
  assert.equal(cohort({ ...c, orders:[1,0.5] }).revenue, 120);
  assert.equal(cohort({ ...c, orders:[1,1] }).revenue, 160);
});

test('marketplace charges processing against GMV through explicit cost', () => {
  const r = cohort({ ...single, price:80, direct:30, variable:15, spend:3000 });
  assert.equal(r.revenue, 8000);
  assert.equal(r.profit, 500);
});

test('stock payment and expensed inventory differ', () => {
  const r = cohort({ ...single, leads:80, price:40, direct:20, variable:6, spend:800 });
  assert.equal(r.profit, 320);
  assert.equal(r.profit - (100-80)*20, -80);
  assert.equal(r.breakEvenBuyers, 0); // zero recurring overhead, CAC scales with volume
  assert.equal(Math.ceil(r.requiredConversion * 80), 58); // fixed campaign spend
});

test('service capacity fails despite optimistic volume', () => {
  const capacity = 2 * 120 / 4;
  const r = cohort({ ...single, leads:capacity, price:150, direct:90, fixed:4200 });
  assert.equal(r.breakEvenBuyers, 70);
  assert.equal(r.profit, -600);
  assert.equal(r.minPrice, 160);
  assert.ok(r.requiredConversion > 1);
});

test('negative economics survive zero CAC and higher volume', () => {
  const r = cohort({ ...single, direct:11 });
  assert.equal(r.maxCac, -1);
  assert.equal(r.profit, -100);
  assert.equal(r.breakEvenBuyers, null);
  assert.equal(r.ltvCac, null);
  assert.equal(r.requiredConversion, null);
  assert.equal(cohort({ ...single, direct:11, leads:200 }).profit, -200);
});

test('zero conversion does not invent CAC or hide spend', () => {
  const r = cohort({ ...base, conversion:0 });
  for (const key of ['cac','maxCac','minPrice','ltvCac','paybackMonth','grossMargin'])
    assert.equal(r[key], null);
  assert.equal(r.profit, -2700);
});

test('refunds and original-price fees change sustainable price', () => {
  const c = { ...single, refund:0.2, fee:0.1, direct:3, variable:1, spend:100, target:50 };
  const r = cohort(c);
  close(r.revenue, 800);
  close(r.profit, 200);
  close(cohort({ ...c, price:r.minPrice }).profit, c.target);
  assert.equal(cohort({ ...c, refund:1 }).minPrice, null);
  assert.equal(cohort({ ...c, refund:1 }).grossMargin, null);
});

test('exact break-even in decimal currency does not require an extra buyer', () => {
  const r = cohort({ ...single, price:0.3, direct:0.2, fixed:0.3 });
  assert.equal(r.breakEvenBuyers, 3);
  assert.equal(cohort({ ...single, price:0.3, direct:0.2, fixed:0.30001 }).breakEvenBuyers, 4);
});

test('decimal precision at cash, payback and fee boundaries', () => {
  const r = cohort({ ...single, leads:1, price:0.3, direct:0.2, spend:0.1, cash:0.1, fixed:0.1 });
  assert.equal(r.firstShortfall, null);
  assert.equal(r.paybackMonth, 1);
  assert.equal(r.breakEvenBuyers, null);
  assert.equal(cohort({ ...single, refund:0.7, fee:0.3 }).minPrice, null);
});

test('irregular purchases use original-buyer schedule exactly once', () => {
  const c = { ...single, months:4, orders:[1,0,0.3,0.2], spend:1400 };
  const r = cohort(c);
  close(r.revenueLtv, 15);
  assert.equal(r.paybackMonth, 4);
  assert.equal(r.requiredSurvival, null);
  const result = scenarios({ conservative:c, base:c, optimistic:c });
  assert.equal(result.sensitivity.length, 7);
});

test('survival boundaries and infeasible targets', () => {
  assert.equal(cohort({ ...base, churn:1 }).unitsPerBuyer, 1);
  assert.equal(cohort({ ...base, churn:0 }).unitsPerBuyer, 3);
  assert.equal(cohort({ ...base, fixed:0 }).requiredSurvival, 0);
  assert.equal(cohort({ ...base, target:1e6 }).requiredSurvival, null);
  const r = cohort({ ...base, target:1000 });
  close(cohort({ ...base, conversion:r.requiredConversion }).profit, 1000);
  assert.equal(r.targetBuyers, 25);
});

test('three scenarios and isolated sensitivities reconcile', () => {
  const r = scenarios(model);
  close(r.cases.conservative.profit, -531.9);
  close(r.cases.optimistic.profit, 3348.72);
  assert.equal(r.sensitivity.length, 8);
  assert.equal(r.sensitivity[0].driver, 'price');
  const expected = { price:732, cac:-90, conversion:439.2, frequency:439.2,
    volume:349.2, overhead:-180, grossMargin:366, churn:-92.88 };
  for (const x of r.sensitivity) close(x.up, expected[x.driver]);
});

test('reject manipulated rates, unknown fields, mixed models, missing costs and overflow', () => {
  for (const patch of [{conversion:10}, {churn:-1}, {direct:-2}, {months:0},
    {months:601}, {lag:0.5}, {refund:1.2}, {orders:[1,2,3]}, {leads:'100'},
    {forecastRevenue:999999}, {price:1e308}, {fee:null}, {fixed:undefined}])
    assert.throws(() => cohort({ ...base, ...patch }));
  assert.throws(() => cohort({ ...single, orders:[] }));
  assert.throws(() => cohort({ ...single, orders:[-1] }));
  assert.throws(() => scenarios({ ...model, optimistic:single }));
  assert.throws(() => scenarios({ base }));
});

test('missing observations span full range, one observed row does not dominate', () => {
  const rows = Array(15).fill(null);
  assert.deepEqual(score({ weights, rows }), { lower:0, upper:100, scored:0,
    confidence:{ high:0, medium:0, low:0, unknown:100 } });
  rows[0] = { low:8, high:9, confidence:'medium', evidence:['E1'] };
  const r = score({ weights, rows });
  assert.equal(r.lower, 12);
  assert.equal(r.upper, 98.5);
  assert.equal(r.scored, 15);
  assert.equal(r.confidence.unknown, 85);
});

test('all supported scores have zero uncertainty width for point judgments', () => {
  for (let i = 0; i <= 10; i++) {
    const rows = Array(15).fill({ low:i, high:i, confidence:'high', evidence:['E1'] });
    const r = score({ weights, rows });
    close(r.lower, i * 10);
    close(r.upper, i * 10);
    assert.equal(r.confidence.high, 100);
    assert.equal(r.verdict, undefined);
  }
});

test('scores reject weight manipulation, unsupported rows and inverted intervals', () => {
  const x = load('score');
  for (const row of [{low:-1}, {high:11}, {evidence:[]}, {evidence:[' ']},
    {low:8,high:7}, {confidence:'unknown'}, {low:'2'}]) {
    const rows = [...x.rows];
    rows[3] = { ...rows[3], ...row };
    assert.throws(() => score({ weights, rows }));
  }
  assert.throws(() => score({ ...x, weights:weights.map(v => v*2) }));
  assert.throws(() => score({ ...x, weights:[-1,31,...weights.slice(2)] }));
  assert.throws(() => score({ ...x, rows:x.rows.slice(1) }));
});

test('published CLI runs both examples and rejects invalid invocation', () => {
  const run = (...args) => spawnSync(process.execPath,
    [fileURLToPath(new URL('../business-idea-research/scripts/evaluate.mjs', import.meta.url)), ...args],
    { encoding:'utf8' });
  for (const cmd of ['model','score']) {
    const result = run(cmd, fileURLToPath(file(cmd)));
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), cmd === 'model' ? scenarios(model) : score(load(cmd)));
  }
  assert.equal(run('bad').status, 1);
});
