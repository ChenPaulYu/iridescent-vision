import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { BLINK, CUE } from "../src/score";

/** The first release, as committed before the remake. */
const old = execSync("git show 22dc6c6:src/app.js", { encoding: "utf8", maxBuffer: 1e8 });

describe("the score", () => {
  it("keeps every cue of the first release", () => {
    const plain = [...old.matchAll(/^ {6}\}, (\d+), ([\d.]+)\);$|^ {4}\}, (\d+), ([\d.]+)\);$/gm)].map((m) => Number(m[1] ?? m[3]) * 60 + Number(m[2] ?? m[4]));
    const tone = [...old.matchAll(/^ {6}\}, ([\d.]+)\);$/gm)].map((m) => Number(m[1])).filter((x) => x < 60);
    const was = [...new Set([...plain, ...tone])].filter((x) => x !== 30).sort((a, b) => a - b); // 0:30 belonged to a function nothing called
    const now = [CUE.begin, CUE.gather, CUE.soften, CUE.light, CUE.surge, CUE.glass, CUE.shake, CUE.flake, CUE.shakeAgain, CUE.rise, CUE.turn, CUE.chamber];
    expect(was.map((x) => +x.toFixed(3))).toEqual(now);
  });
  it("keeps the blinks", () => {
    expect([...BLINK]).toEqual([98.4, 100.25, 102.1, 103.95, 120, 120.8, 121.6, 122.4, 124]);
  });
});

it("shakes only between stillness and stillness, and wears another face only while she shakes", async () => {
  const { FACES, head, shiver } = await import("../src/dance");
  expect(shiver(115)).toBe(0); expect(shiver(125)).toBe(0); expect(shiver(123.24)).toBeGreaterThan(0.6); // prettier-ignore
  for (const [at, , l] of FACES) { expect(shiver(at)).toBeGreaterThan(0.2); expect(at + l).toBeLessThanOrEqual(124.001); } // prettier-ignore
  const turn = (calm: number): number => Math.max(...Array.from({ length: 60 }, (_, i) => Math.abs(head(122 + i / 60, calm).q.y)));
  expect(turn(1)).toBeLessThan(turn(0) * 0.2);
});

it("stays in her place while the glass breaks", async () => {
  const { pose } = await import("../src/dance"), { CUE } = await import("../src/score");
  for (let t = CUE.glass; t < CUE.flake; t += 0.1) { const p = pose(t); expect(Math.hypot(p.x, p.y, p.z)).toBeLessThan(1); expect(Math.abs(p.q.y)).toBeLessThan(0.05); } // prettier-ignore
});
