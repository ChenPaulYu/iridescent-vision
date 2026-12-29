import { describe, expect, it } from "vitest";
import { CUE } from "../src/score";
import { beat, shotAt, SHOTS } from "../src/shots";

describe("the cut", () => {
  it("runs forward and never cuts faster than a second", () => {
    SHOTS.slice(1).forEach((s, i) => expect(s.at - Math.max(0, SHOTS[i].at)).toBeGreaterThan(0.95));
    expect(SHOTS.at(-1)!.at).toBeLessThan(CUE.chamber);
  });
  it("cuts only on a beat or on a cue", () => {
    const cues = Object.values(CUE) as number[];
    for (const s of SHOTS.slice(1)) { const n = (s.at - beat(0)) / (beat(1) - beat(0)); expect(cues.includes(s.at) || Math.abs(n * 2 - Math.round(n * 2)) < 1e-6).toBe(true); } // prettier-ignore
  });
  it("finds the shot of a moment", () => {
    expect(shotAt(0).index).toBe(0);
    expect(SHOTS[shotAt(CUE.glass).index].at).toBe(CUE.glass);
    expect(shotAt(beat(33.5)).passed).toBeCloseTo(0);
  });
});
