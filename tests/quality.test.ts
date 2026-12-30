import { expect, test } from "vitest";
import { levels, Quality } from "../src/stage/quality";

const run = (q: Quality, seconds: number, dt: (q: Quality) => number): void => { for (let t = 0; t < seconds; ) { const d = dt(q); q.feel(d); t += d; } }; // prettier-ignore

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
