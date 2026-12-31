/** What her body does: where the blows land on her, and how she is shaken. */
import * as THREE from "three";
import type { Frame, Knock } from "./physics/shell";
import { clamp, CUE, keys } from "./score";

/** Bass strikes of the glass age, and how hard: the water feels them. */
export const PRESS: readonly (readonly [number, number])[] = [[68.1, 0.8], [71.88, 1], [74.0, 0.6], [74.7, 0.6], [75.18, 0.55], [75.67, 1.1], [79.45, 1], [81.53, 0.7], [83.22, 0.8], [84.98, 0.5], [86.53, 0.5], [87.02, 0.8], [89.72, 0.7], [90.8, 0.9], [92.42, 0.5], [94.57, 0.8], [97.27, 0.6]];
/** The last seconds before she is still: the cracks open with every cut of the voice. */
const CHOP: readonly number[] = [111.57, 111.78, 111.9, 112.25, 112.6, 112.97, 113.33];

/** What the glass and the water feel once it begins to break: when, how hard and to which side, and where on her it lands. */
export interface Blow { at: number; force: number; x: number; y: number } // prettier-ignore
const HITS: readonly (readonly [number, number, readonly [number, number, number], readonly [number, number, number], number])[] = [
  [87.02, 0.5, [-8.5, 20, 5], [-52, 20, 34], 6], [90.8, 0.8, [6.5, 17, 8], [44, 26, 58], 7.5], [94.57, -0.75, [-8, -14, 7], [-54, 12, 40], 7],
  [98.4, 0.9, [-0.5, 3, 12], [30, 16, 84], 9.5], [100.25, -0.62, [9.5, -6, 7], [-64, -6, -10], 4.5], [102.13, 0.78, [-9, -10, 7], [66, 5, -12], 5.2], [104.02, -1.0, [2, 24, 8], [-14, 40, 62], 6.5],
  [105.91, 1.35, [-9, 4, 8], [70, 8, -10], 6.5], [107.8, -0.6, [8, 20, 6], [-56, -10, -8], 5], [109.69, -0.95, [9, -2, 8], [-74, 8, -12], 6], [110.62, 0.5, [-10, 16, 5], [60, 10, 10], 4.6], [111.57, 0.6, [-6, -14, 8], [46, 14, -10], 5], [112.25, -0.45, [10, 12, 5], [-56, 8, 14], 4.6], [112.61, 0.45, [-9, 8, 6], [54, 12, 12], 4.6], [112.97, -0.5, [8, -14, 6], [-52, 16, 12], 4.8],
]; // prettier-ignore
export const KNOCKS: readonly Knock[] = HITS.map(([at, , on, push, reach]) => ({ at, on, push, reach }));

/** The mask on its way to the lens: it drifts, and then it comes. */
const leaves = (e: number): number => (e < 1.43 ? 1.8 * e * e : 3.7 + 5.1 * (e - 1.43) + 38 * (e - 1.43) ** 2);
const still = (): Frame => ({ x: 0, y: 0, z: 0, q: new THREE.Quaternion() });
/** Where the mask is, and how it is turned: she floats in her place until the glass has gone. */
export function pose(t: number): Frame {
  if (t < CUE.flake) return { x: 0, y: 0.9 * Math.sin(t * 0.61 + 1), z: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.05 * Math.sin(t * 0.29), 0)) }; // she floats // prettier-ignore
  return { ...still(), y: 0.9 * Math.sin(t * 0.61 + 1) * (1 - clamp((t - CUE.flake) / 2)), x: 0.24 * leaves(t - CUE.flake), z: leaves(t - CUE.flake) };
}
/** The bars from the first tear to the last note of the song; and the notes that carry over the drone in them, measured, with who wins on each. There is no drum here any more. */
export const BARS = [115.31, 117.2, 119.09, 120.98, 122.87, 124.76, 126.65] as const;
export const NOTES: readonly (readonly [at: number, age: 0 | 1 | 2])[] = [[115.91, 0], [116.15, 1], [116.62, 2], [117.2, 0], [117.81, 1], [118.51, 2], [118.87, 0], [119.1, 1], [119.69, 0], [119.93, 2], [120.4, 1], [120.99, 0], [121.35, 1], [121.7, 2], [122.05, 0], [122.3, 1], [122.65, 0], [122.88, 2], [123.23, 1], [123.59, 0], [124.06, 1], [124.41, 2], [124.76, 0], [125.01, 1], [125.25, 0], [125.6, 1], [125.95, 0], [126.18, 1], [126.3, 0]]; // prettier-ignore
/** Before the notes take over, each of the three has the image to itself for a while, so that one knows whom one sees. */
export const TURNS: readonly (readonly [until: number, a: number, b: number])[] = [[116.15, -5.2, 2.4], [117.2, 9, 11.5], [118.15, -12.5, -10], [119.09, -5.4, 2.4]];
/** The quarrel reaches her half a bar after it has taken the image. */
export const CLIMB = [BARS[2] + 0.945, BARS[3] + 0.945, BARS[4] + 0.945] as const;
/** The first cracks of the glass, long before anything falls: with the blows of the bass. */
export const HAIRLINES: readonly (readonly [at: number, x: number, y: number, z: number, reach: number])[] = [[71.88, 6, -3, 9, 3.4], [75.67, -7, 5, 8, 3.8], [79.45, 1, 14, 11, 4.2], [81.53, -6, -11, 8, 4], [83.22, 0, 2, 12, 7.5], [85, 8, 9, 7, 5], [86.53, -8, 19, 5, 5.5], [88.6, 6, 17, 8, 6], [89.72, -9, 17, 5, 5], [92.42, -6, -14, 8, 6.5], [97.27, 0, 3, 12, 9]]; // prettier-ignore
/** How hard the three pull at her, 0 to about 1: a step harder with every bar, a jerk on every note, and over with the last. */
export function shiver(t: number): number {
  if (t < BARS[0] || t > BARS[6] + 0.3) return 0;
  return 0.16 * clamp((t - BARS[0]) / 1.9) + 0.13 * BARS.slice(1, 6).reduce((n, b) => n + clamp((t - b) / 0.12), 0) + 0.25 * NOTES.reduce((v, [at]) => (t < at ? v : Math.exp(-6 * (t - at))), 0) * clamp((t - BARS[0]) / 3.8); // prettier-ignore
}
/** The long roar after the glass has gone, the heaviest sound of the song: the three tear at her herself, until they are thrown off into the water. */
export const rage = (t: number): number => keys(t, [[CUE.flake, 0], [CUE.flake + 0.12, 1], [114.6, 0.92], [115.4, 0.5], [116.5, 0]]);
/** Before that she trembles inside the glass with every cut of the voice, each time harder: where she is thrown, -1 to 1. */
export const judder = (t: number): number => CHOP.reduce((s, at, i) => { const e = t - at; return e < 0 || e > 0.6 ? s : s + (i % 2 ? -1 : 1) * (0.35 + 0.11 * i) * Math.exp(-7 * e) * Math.sin(52 * e); }, 0); // prettier-ignore
/** Where the head is: in the mask, then alone in one place, where it is shaken. `calm` 0 to 1: how little of it she lets happen. */
export function head(t: number, calm = 0): Frame {
  if (t < CUE.flake) return pose(t);
  // sixteenths of the song: back and forth on the beat, never twice the same way
  const a = (shiver(t) + 1.15 * rage(t)) * (1 - 0.92 * calm), p = t * (127 / 60) * 2 * Math.PI, s = (f: number, o: number): number => Math.sin(p * f + o); // prettier-ignore
  const swing = s(2, 0), side = Math.sign(swing) * Math.abs(swing) ** 0.45; // she stops for an instant at either side, so that two faces stand in the blur and not one smear
  const yaw = 0.86 * side * (0.72 + 0.28 * s(0.37, 1)) + 0.16 * s(3, 1.3), pitch = 0.20 * s(1.5, 0.6) + 0.13 * s(3.3, 2), roll = 0.17 * s(1.25, 2.2) + 0.10 * s(2.6, 0.4); // prettier-ignore
  const e = clamp((t - CUE.rise) / 5), breath = 0.012 * Math.sin(t * 1.9); // prettier-ignore
  return { x: a * 1.6 * s(2, 0.5), y: a * 0.9 * s(1.7, 1) + 3.2 * e * e, z: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(a * pitch + breath - 0.05 * e, a * yaw, a * roll)) };
}
/** The same blows as the water feels them. */
export const BLOWS: readonly Blow[] = HITS.map(([at, force]) => { const p = pose(at + 0.01); return { at, force, x: p.x, y: p.y }; }); // prettier-ignore
/** 0 to 1 in steps: how far the last fracture has opened. */
export const chop = (t: number): number => CHOP.reduce((s, at) => s + clamp((t - at) / 0.05) * (0.8 + 0.2 * Math.exp(-6 * Math.max(0, t - at))), 0) / CHOP.length;
