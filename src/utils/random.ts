/**
 * A small seeded pseudo-random generator (mulberry32).
 * The same seed always produces the same sequence, so the
 * background sky looks identical on every load and render.
 */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random number between min and max using the given generator. */
export function randomBetween(random: () => number, min: number, max: number): number {
  return min + random() * (max - min);
}
