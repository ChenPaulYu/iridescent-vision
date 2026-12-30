import { expect, test } from "vitest";
import { levels, Quality } from "../src/stage/quality";

const run = (q: Quality, seconds: number, dt: (q: Quality) => number): void => { for (let t = 0; t < seconds; ) { const d = dt(q); q.feel(d, t % 20 > 19.8); t += d; } }; // prettier-ignore

test("a smooth machine keeps the finest picture", () => {
  const q = new Quality(levels(1, false)); q.begin(6, 1); run(q, 60, () => 1 / 60); // prettier-ignore
  expect(q.now).toEqual({ fine: 1.5, plain: false });
});
test("a short hitch does not blur her for the rest of the song", () => {
  const q = new Quality(levels(2, false)); run(q, 3, () => 1 / 25); expect(q.step).toBeGreaterThan(0); // prettier-ignore
  run(q, 40, () => 1 / 60); expect(q.step).toBe(0); // prettier-ignore
});
test("a slow card settles where it is smooth, and does not go up and down for ever", () => {
  const q = new Quality(levels(2, false)); let changes = 0, was = 0; // prettier-ignore
  run(q, 180, (x) => { if (x.step !== was) { changes++; was = x.step; } return Math.max(1 / 60, (0.028 * x.now.fine ** 2) / 4); }); // prettier-ignore
  expect(q.now.fine).toBeLessThan(2); expect(changes).toBeLessThan(6); // prettier-ignore
});
test("where the browser itself holds it at thirty, she stays sharp", () => {
  const q = new Quality(levels(2, false)); run(q, 60, () => 1 / 30); // prettier-ignore
  expect(q.step).toBe(0);
});
test("a weak machine is made ready before the heavy age, and gets its sharpness back after it", () => {
  const q = new Quality(levels(2, false)); q.begin(24, 2); const light = q.now.fine; // prettier-ignore
  const cost = (x: Quality): number => Math.max(1 / 60, (0.024 * x.now.fine ** 2) / 4);
  run(q, 20, () => 1 / 60); q.enter(true); let slow = 0; run(q, 60, (x) => { const d = cost(x); if (d > 1 / 45) slow += d; return d; }); // prettier-ignore
  expect(slow).toBeLessThan(6); q.enter(false); expect(q.now.fine).toBeGreaterThanOrEqual(light); // prettier-ignore
});
test("a sudden heavy load is answered in one go", () => {
  const q = new Quality(levels(2, false)); let t = 0, first = 0; q.begin(5, 2); // prettier-ignore
  while (t < 6) { const d = (0.05 * q.now.fine ** 2) / 4; q.feel(d, false); t += d; if (!first && 1 / 50 > (0.05 * q.now.fine ** 2) / 4) first = t; } // prettier-ignore
  expect(first).toBeGreaterThan(0); expect(first).toBeLessThan(3); // prettier-ignore
});
