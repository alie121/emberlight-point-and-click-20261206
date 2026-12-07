// A tiny seeded random generator (mulberry32), so staged screenshots and the
// painted scenery's speckles are the same on every run for a given seed.

/** Make a `() => [0, 1)` generator from an integer seed. */
export function makeSeededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick a stable integer in [min, max] from a seeded generator. */
export function randomInt(random, min, max) {
  return min + Math.floor(random() * (max - min + 1));
}

/** Pick one element of an array from a seeded generator. */
export function randomPick(random, items) {
  return items[Math.floor(random() * items.length)];
}
