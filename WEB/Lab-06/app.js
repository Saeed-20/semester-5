import { createTracker } from './tracker.js';

// Activity 1 + Lab Task 1: safe marks analyser (does not mutate input)
export function analyseMarks(rawMarks) {
  if (!Array.isArray(rawMarks)) throw new Error('Marks must be an array');
  if (rawMarks.length === 0) return { count: 0, total: 0, average: 0, passed: 0, highest: null };
  const marks = rawMarks.map((value) => {
    if (value === '' || value === null || value === undefined || typeof value === 'boolean')
      throw new Error(`Invalid mark: ${value}`);
    const n = Number(value);
    if (!Number.isFinite(n)) throw new Error(`Non-numeric mark: ${value}`);
    if (n < 0 || n > 100) throw new Error(`Mark out of range (0-100): ${value}`);
    return n;
  });
  const total = marks.reduce((s, m) => s + m, 0);
  return {
    count: marks.length, total,
    average: total / marks.length,
    passed: marks.filter((m) => m >= 50).length,
    highest: Math.max(...marks)
  };
}

// Activity 2: functions, closures and this
function makeCounter() { let count = 0; return () => ++count; }
const student = { name: 'Alex', greet() { return `Hello, I am ${this.name}`; } };

// Activity 3 + Lab Task 2: book catalogue, non-mutating report
export const books = [
  { title: '  clean code ', author: 'Robert Martin', price: 3000, stock: 5 },
  { title: 'JavaScript Guide', author: 'David Flanagan', price: 4500, stock: 3 },
  { title: 'Algorithms', author: 'Thomas Cormen', price: 6000, stock: 2 },
  { title: 'Clean Architecture', author: 'Robert Martin', price: 3500, stock: 4 }
];
export function buildReport(list, searchText = '', discount = 0.10) {
  const term = String(searchText).trim().toLowerCase();
  const normalised = list.map((b) => ({ ...b, title: b.title.trim().replace(/\b\w/g, (c) => c.toUpperCase()) }));
  const matches = normalised.filter((b) => b.title.toLowerCase().includes(term));
  const discounted = matches.map((b) => ({ ...b, discountedPrice: Math.round(b.price * (1 - discount)) }));
  const totalStockValue = normalised.reduce((s, b) => s + b.price * b.stock, 0);
  const ranking = [...normalised].sort((a, b) => a.price - b.price).map((b) => b.title);
  return {
    matches: discounted,
    totalStockValue,
    ranking,
    cheapest: normalised.find((b) => b.price === Math.min(...normalised.map((x) => x.price))),
    anyOutOfStock: normalised.some((b) => b.stock === 0),
    allInStock: normalised.every((b) => b.stock > 0)
  };
}

// Activity 4: modular marks report + demo output
const counter = makeCounter();
const trackerA = createTracker();
const trackerB = createTracker(30);
trackerA.add(20, 15); trackerB.add(10); trackerA.reset();

const lines = [
  student.greet(),
  `Counter: ${counter()}, ${counter()}`,
  'Marks [88, 76, 92, 64]: ' + JSON.stringify(analyseMarks([88, 76, 92, 64])),
  'Empty marks: ' + JSON.stringify(analyseMarks([])),
  'Report for "clean": ' + JSON.stringify(buildReport(books, 'clean'), null, 2),
  `Tracker A after reset: ${trackerA.current()} (independent)`,
  `Tracker B: ${trackerB.current()} (unaffected by A reset)`
];
document.getElementById('output').textContent = lines.join('\n');
