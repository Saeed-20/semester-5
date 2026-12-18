// Lab Task 3: closure-based revision tracker (ES module)
export function createTracker(start = 0) {
  let total = start;
  return {
    add(...minutes) { total += minutes.reduce((sum, m) => sum + m, 0); return total; },
    current() { return total; },
    reset() { total = start; return total; }
  };
}
