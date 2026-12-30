import { expect, it } from "vitest";
import { CUE } from "../src/score";
import { shotAt, SHOTS } from "../src/shots";

it("moves the lens only where the world changes, and always faces her", () => {
  const cues = Object.values(CUE) as number[];
  for (const s of SHOTS.slice(1)) expect(cues).toContain(s.at);
  for (const s of SHOTS) expect([s.from[0], s.aim[0]]).toEqual([0, 0]);
  expect(shotAt(0)).toBe(SHOTS[0]); expect(shotAt(64)).toBe(SHOTS[0]); expect(shotAt(CUE.glass)).toBe(SHOTS[1]); expect(shotAt(128)).toBe(SHOTS[2]); // prettier-ignore
});
