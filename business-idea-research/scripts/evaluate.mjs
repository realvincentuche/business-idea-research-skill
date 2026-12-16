// Offline finite-cohort estimates and missing-data score bounds. Node.js 20+.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function fields(obj, keys) {
  check(obj && typeof obj === 'object' && !Array.isArray(obj), 'Expected an object');
  for (const key of keys) check(Object.hasOwn(obj, key), 'Missing ' + key);
  for (const key of Object.keys(obj)) check(keys.includes(key), 'Unexpected ' + key);
}

function number(x, name, max = Infinity) {
  check(Number.isFinite(x) && x >= 0 && x <= max, 'Invalid ' + name);
  return x;
}

function finite(result) {
  // JSON silently serializes Infinity and NaN as null. Reserve null for known gaps.
  JSON.stringify(result, (key, value) => {
    check(typeof value !== 'number' || Number.isFinite(value), 'Overflow at ' + key);
    return value;
  });
  return result;
}

const sum = values => values.reduce((a, b) => a + b, 0);
const divide = (a, b) => b > 0 ? a / b : null;
// Suppress round-off at financial boundaries, without rounding fractional buyers early.
const near = (a, b) => Math.abs(a - b) <=
  16 * Number.EPSILON * Math.max(Math.abs(a), Math.abs(b));
function wholeBuyers(x) {
  const nearest = Math.round(x);
  const result = near(x, nearest) ? nearest : Math.ceil(x);
  check(Number.isSafeInteger(result), 'Buyer threshold exceeds safe precision');
  return result;
}

export function score(data) {
  fields(data, ['weights', 'rows']);
  const { weights, rows } = data;
  for (const list of [weights, rows]) {
    check(Array.isArray(list) && list.length === 15, 'Expected 15 entries');
  }
  for (const w of weights) check(number(w, 'weight') > 0, 'Weights must be positive');
  check(Math.abs(sum(weights) - 100) < 1e-8, 'Weights must total 100');
  let lower = 0, upper = 0, scored = 0;
  const confidence = { high: 0, medium: 0, low: 0, unknown: 0 };
  for (const [i, row] of rows.entries()) {
    const w = weights[i];
    if (row === null) {
      upper += w;
      confidence.unknown += w;
      continue;
    }
    fields(row, ['low', 'high', 'confidence', 'evidence']);
    number(row.low, 'low', 10);
    number(row.high, 'high', 10);
    check(row.low <= row.high, 'Reversed interval');
    check(['high', 'medium', 'low'].includes(row.confidence), 'Invalid confidence');
    check(Array.isArray(row.evidence) && row.evidence.length &&
      row.evidence.every(id => typeof id === 'string' && id.trim()), 'Missing evidence IDs');
    confidence[row.confidence] += w;
    scored += w;
    lower += row.low * w / 10;
    upper += row.high * w / 10;
  }
  return { lower, upper, scored, confidence };
}

function validate(c) {
  const recurring = !Object.hasOwn(c, 'orders');
  const common = ['months', 'leads', 'conversion', 'spend', 'price', 'refund', 'fee',
    'direct', 'variable', 'fixed', 'cash', 'lag', 'target'];
  fields(c, common.concat(recurring ? ['churn', 'frequency'] : ['orders']));
  for (const k of common) number(c[k], k);
  for (const k of ['conversion', 'refund', 'fee']) number(c[k], k, 1);
  check(Number.isInteger(c.months) && c.months >= 1 && c.months <= 600, 'Invalid months');
  check(Number.isInteger(c.lag) && c.lag <= 600, 'Invalid lag');
  if (recurring) {
    number(c.churn, 'churn', 1);
    check(number(c.frequency, 'frequency') > 0, 'Invalid frequency');
  } else {
    check(Array.isArray(c.orders) && c.orders.length === c.months, 'Order horizon mismatch');
    for (const u of c.orders) number(u, 'orders');
    check(c.orders[0] > 0, 'First period must include a purchase');
  }
}

// Find the minimum constant monthly survival fraction meeting the target.
function survival(c, perOrder, buyers, hurdle) {
  if (c.orders || !buyers || c.months === 1 || perOrder <= 0) return null;
  const meets = rate => {
    let total = 0;
    for (let t = 0; t < c.months; t++) total += rate ** t;
    return total * c.frequency * buyers * perOrder >= hurdle;
  };
  if (meets(0)) return 0;
  if (!meets(1)) return null;
  let lo = 0, hi = 1;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (meets(mid)) hi = mid;
    else lo = mid;
  }
  return hi;
}

export function cohort(c) {
  validate(c);
  const orders = c.orders ?? Array.from({ length: c.months },
    (_, t) => c.frequency * (1 - c.churn) ** t);
  const buyers = c.leads * c.conversion;
  const cac = divide(c.spend, buyers);
  const net = c.price * (1 - c.refund);
  const fee = c.price * c.fee;
  const cost = c.direct + c.variable + fee;
  const perOrder = net - cost;
  const units = sum(orders);
  const value = units * perOrder;
  const overhead = c.fixed * c.months;
  const hurdle = overhead + c.target + c.spend;
  const contribution = buyers * value;
  const priceFloor = buyers && c.refund + c.fee < 1
    ? (c.direct + c.variable + hurdle / (buyers * units)) / (1 - c.refund - c.fee)
    : null;
  const breakEven = goal => cac !== null && value > cac && !near(value, cac)
    ? wholeBuyers((overhead + goal) / (value - cac)) : null;
  let earned = 0, paybackMonth = null;
  let balance = c.cash - c.spend, trough = balance;
  let firstShortfall = balance < 0 ? 0 : null;
  const cashPath = [balance];
  for (const [t, quantity] of orders.entries()) {
    earned += quantity * perOrder;
    if (cac !== null && (earned >= cac || near(earned, cac)) && paybackMonth === null)
      paybackMonth = t + 1;
    const received = (orders[t - c.lag] ?? 0) * buyers * net;
    const funds = balance + received;
    const payments = quantity * buyers * cost + c.fixed;
    balance = near(funds, payments) ? 0 : funds - payments;
    if (balance < 0 && firstShortfall === null) firstShortfall = t + 1;
    trough = Math.min(trough, balance);
    cashPath.push(balance);
  }
  return finite({
    buyers, cac, unitsPerBuyer: units, revenueLtv: units * net,
    grossLtv: units * (net - c.direct), contributionLtv: value,
    ltvCac: divide(value, cac), paybackMonth,
    revenue: buyers * units * net, grossProfit: buyers * units * (net - c.direct),
    grossMargin: buyers ? divide(net - c.direct, net) : null,
    contribution, contributionMargin: buyers ? divide(perOrder, net) : null,
    profit: contribution - overhead - c.spend,
    maxCac: buyers ? value - (overhead + c.target) / buyers : null,
    minPrice: priceFloor,
    breakEvenBuyers: breakEven(0), targetBuyers: breakEven(c.target),
    requiredConversion: divide(hurdle, c.leads * value),
    requiredSurvival: survival(c, perOrder, buyers, hurdle),
    cashPath, firstShortfall, extraCapital: Math.max(0, -trough),
    receivables: sum(orders.slice(Math.max(0, c.months - c.lag))) * buyers * net
  });
}

export function scenarios(input) {
  const keys = ['conservative', 'base', 'optimistic'];
  fields(input, keys);
  const cases = Object.fromEntries(keys.map(k => [k, cohort(input[k])]));
  const c = input.base;
  for (const k of keys) {
    check(input[k].months === c.months && Boolean(input[k].orders) === Boolean(c.orders),
      'Match model and horizon across cases');
  }
  const drivers = {
    cac: f => ({ spend: c.spend * f }),
    conversion: f => ({ conversion: Math.min(1, c.conversion * f) }),
    price: f => ({ price: c.price * f }),
    frequency: f => c.orders ? { orders: c.orders.map(u => u * f) }
      : { frequency: c.frequency * f },
    volume: f => ({ leads: c.leads * f, spend: c.spend * f }),
    overhead: f => ({ fixed: c.fixed * f }),
    grossMargin: f => ({ direct: Math.max(0,
      c.direct - Math.sign(f - 1) * 0.05 * c.price * (1 - c.refund)) })
  };
  if (!c.orders) drivers.churn = f => ({ churn: Math.min(1, c.churn * f) });
  const sensitivity = Object.entries(drivers).map(([driver, change]) => {
    const delta = f => cohort({ ...c, ...change(f) }).profit - cases.base.profit;
    const down = delta(0.9), up = delta(1.1);
    return { driver, down, up, impact: Math.max(Math.abs(down), Math.abs(up)) };
  }).sort((a, b) => b.impact - a.impact);
  return finite({ cases, sensitivity });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [, , command, path] = process.argv;
    check(process.argv.length === 4 && ['score', 'model'].includes(command),
      'Usage: node evaluate.mjs score|model file.json');
    const input = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
    console.log(JSON.stringify(command === 'score' ? score(input) : scenarios(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
