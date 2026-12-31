import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { BLINK, CUE, SONG_LENGTH } from "../src/score";

/** The first release, as committed before the remake. */
const old = execSync("git show 22dc6c6:src/app.js", { encoding: "utf8", maxBuffer: 1e8 });

describe("the score", () => {
  it("keeps every cue of the first release", () => {
    const plain = [...old.matchAll(/^ {6}\}, (\d+), ([\d.]+)\);$|^ {4}\}, (\d+), ([\d.]+)\);$/gm)].map((m) => Number(m[1] ?? m[3]) * 60 + Number(m[2] ?? m[4]));
    const tone = [...old.matchAll(/^ {6}\}, ([\d.]+)\);$/gm)].map((m) => Number(m[1])).filter((x) => x < 60);
    const was = [...new Set([...plain, ...tone])].filter((x) => x !== 30).sort((a, b) => a - b); // 0:30 belonged to a function nothing called
    const now = [CUE.begin, CUE.gather, CUE.soften, CUE.light, CUE.surge, CUE.glass, CUE.shake, CUE.flake, CUE.shakeAgain, CUE.rise, CUE.turn, 129]; // the chamber now waits until the letters have become a face; the song is over by then
    expect(was.map((x) => +x.toFixed(3))).toEqual(now); expect(CUE.chamber).toBeGreaterThan(SONG_LENGTH);
  });
  it("keeps the blinks", () => {
    expect([...BLINK]).toEqual([98.4, 100.25, 102.1, 103.95, 120, 120.8, 121.6, 122.4, 124]);
  });
});

it("is torn harder with every bar, on the notes, and not after the last", async () => {
  const { BARS, NOTES, shiver } = await import("../src/dance"), most = (from: number, to: number): number => Math.max(...Array.from({ length: 60 }, (_, i) => shiver(from + ((to - from) * i) / 60)));
  expect(shiver(BARS[0] - 0.1)).toBe(0); expect(shiver(BARS[6] + 0.31)).toBe(0); // prettier-ignore
  for (let i = 1; i < 5; i++) expect(most(BARS[i + 1], BARS[i + 2])).toBeGreaterThan(most(BARS[i], BARS[i + 1]));
  NOTES.forEach(([at], i) => { expect(at).toBeGreaterThan(NOTES[i - 1]?.[0] ?? 0); expect(at).toBeLessThan(BARS[6]); }); // prettier-ignore
});

it("lets her fall on the last note, gives the water time to rest, and has her face whole before the chamber", async () => {
  const { BARS } = await import("../src/dance"), { FALL, fallen, GATHER, TOUCH, UNDER } = await import("../src/her/quarrel");
  expect(Math.abs(TOUCH - BARS[6])).toBeLessThan(0.05); expect(fallen(FALL)).toBe(0); expect(fallen(UNDER)).toBeGreaterThan(58); expect(UNDER - FALL).toBeLessThan(0.35); // prettier-ignore
  expect(GATHER - UNDER).toBeGreaterThan(3); expect(CUE.chamber - GATHER).toBeGreaterThan(5); // prettier-ignore
});

it("stays in her place while the glass breaks", async () => {
  const { pose } = await import("../src/dance"), { CUE } = await import("../src/score");
  for (let t = CUE.glass; t < CUE.flake; t += 0.1) { const p = pose(t); expect(Math.hypot(p.x, p.y, p.z)).toBeLessThan(1); expect(Math.abs(p.q.y)).toBeLessThan(0.05); } // prettier-ignore
});

it("fills her with light after she has seen it, more with every strike, and has let go before she is taken up", async () => {
  const { CUE, LIGHTS, rapture, throb } = await import("../src/score");
  expect(rapture(CUE.light)).toBe(0); expect(throb(LIGHTS[0] - 0.01)).toBe(0); expect(rapture(CUE.surge)).toBe(0); expect(throb(CUE.surge)).toBeLessThan(0.01); // prettier-ignore
  LIGHTS.slice(1).forEach((at, i) => { expect(throb(at + 0.15)).toBeGreaterThan(throb(LIGHTS[i] + 0.15)); expect(rapture(at)).toBeGreaterThan(rapture(LIGHTS[i])); }); // prettier-ignore
});
