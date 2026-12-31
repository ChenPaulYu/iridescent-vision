import { expect, it } from "vitest";
import { CUE } from "../src/score";
import { BACK, drawnBack, shotAt, SHOTS } from "../src/shots";

it("moves the lens only where the world changes, and always faces her", () => {
  const cues = Object.values(CUE) as number[];
  for (const s of SHOTS.slice(1)) expect(cues).toContain(s.at);
  for (const s of SHOTS) expect([s.from[0], s.aim[0]]).toEqual([0, 0]);
  expect(shotAt(0)).toBe(SHOTS[0]); expect(shotAt(64)).toBe(SHOTS[0]); expect(shotAt(CUE.glass)).toBe(SHOTS[1]); expect(shotAt(128)).toBe(SHOTS[2]); // prettier-ignore
});

it("draws back from the glass to the water without a jump", () => {
  const at = (t: number): number => (drawnBack(t, 0.78) ?? shotAt(t)).from[2], end = CUE.flake + BACK; let most = 0; // prettier-ignore
  expect(drawnBack(CUE.flake - 0.01, 0.78)).toBeNull(); expect(at(CUE.flake)).toBeCloseTo(SHOTS[1].from[2] * 0.78); expect(at(end)).toBe(SHOTS[2].from[2]); // prettier-ignore
  for (let t = CUE.flake; t < end; t += 1 / 60) { const d = at(t + 1 / 60) - at(t); expect(d).toBeGreaterThanOrEqual(0); most = Math.max(most, d); } expect(most).toBeLessThan(1.1); // prettier-ignore
});

it("stands where it stood until the very moment the glass bursts", async () => {
  const { keys, NEAR } = await import("../src/score");
  for (const e of [0.05, 0.01, 1e-4, 1e-9]) expect(keys(CUE.flake - e, NEAR)).toBeCloseTo(0.78, 6); expect(keys(CUE.flake, NEAR)).toBe(1); // prettier-ignore
});
