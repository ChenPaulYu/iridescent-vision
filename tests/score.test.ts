import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { BLINK, CUE, SCATTER } from "../src/score";

/** The first release, as committed before the remake. */
const old = execSync("git show 22dc6c6:src/app.js", { encoding: "utf8", maxBuffer: 1e8 });

describe("the score", () => {
  it("keeps every cue of the first release", () => {
    const plain = [...old.matchAll(/^ {6}\}, (\d+), ([\d.]+)\);$|^ {4}\}, (\d+), ([\d.]+)\);$/gm)].map((m) => Number(m[1] ?? m[3]) * 60 + Number(m[2] ?? m[4]));
    const tone = [...old.matchAll(/^ {6}\}, ([\d.]+)\);$/gm)].map((m) => Number(m[1])).filter((x) => x < 60);
    const was = [...new Set([...plain, ...tone])].filter((x) => x !== 30).sort((a, b) => a - b); // 0:30 belonged to a function nothing called
    const now = [CUE.begin, CUE.gather, CUE.magnet, CUE.light, CUE.surge, CUE.glass, CUE.shake, CUE.flake, CUE.shakeAgain, CUE.rise, CUE.turn, CUE.chamber];
    expect(was.map((x) => +x.toFixed(3))).toEqual(now);
  });
  it("keeps the scatter every eight seconds and the blinks", () => {
    expect(old).toContain("}, 8000);");
    expect([...SCATTER]).toEqual([0, 1, 2, 3, 4].map((i) => CUE.magnet + 8 * i));
    expect([...BLINK]).toEqual([98.4, 100.25, 102.1, 103.95, 120, 120.8, 121.6, 122.4, 124]);
  });
});
