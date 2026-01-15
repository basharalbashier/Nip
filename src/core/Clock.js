// Monotonic clock for deterministic ordering in a single-process run.
class Clock {
  constructor() {
    this.counter = 0;
  }

  next() {
    this.counter += 1;
    return this.counter;
  }
}

module.exports = Clock;
