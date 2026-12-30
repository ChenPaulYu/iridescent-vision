/** What her body does: how she is flung about, where the blows land on her, and how she leaves. */
import * as THREE from "three";
import { random } from "./physics/ball";
import type { Frame, Knock } from "./physics/shell";
import { clamp, CUE } from "./score";

/** Bass strikes of the glass age, and how hard: the water feels them. */
export const PRESS: readonly (readonly [number, number])[] = [[68.1, 0.8], [71.88, 1], [74.0, 0.6], [74.7, 0.6], [75.18, 0.55], [75.67, 1.1], [79.45, 1], [81.53, 0.7], [83.22, 0.8], [84.98, 0.5], [86.53, 0.5], [87.02, 0.8], [89.72, 0.7], [90.8, 0.9], [92.42, 0.5], [94.57, 0.8], [97.27, 0.6]];
/** The last seconds before she is still: the cracks open with every cut of the voice. */
const CHOP: readonly number[] = [111.57, 111.78, 111.9, 112.25, 112.6, 112.97, 113.33];

/** What the glass and the water feel while she is flung about: when, how hard and to which side, and where on her it lands. */
export interface Blow { at: number; force: number; x: number; y: number } // prettier-ignore
const HITS: readonly (readonly [number, number, readonly [number, number, number], readonly [number, number, number], number])[] = [
  [98.4, 0.5, [-10, 14, 5], [58, 0, -10], 4.5], [100.25, -0.62, [9.5, -6, 7], [-64, -6, -10], 4.5], [102.13, 0.78, [-9, -10, 7], [66, 5, -12], 5], [104.02, -1.0, [2, 28, 6], [-8, -72, -12], 5.5],
  [105.91, 1.35, [-9, 4, 8], [70, 8, -10], 6.5], [107.8, -0.6, [8, 20, 6], [-56, -10, -8], 5], [109.69, -0.95, [9, -2, 8], [-74, 8, -12], 6], [111.57, 0.6, [-6, -14, 8], [46, 14, -10], 5],
]; // prettier-ignore
export const KNOCKS: readonly Knock[] = HITS.map(([at, , on, push, reach]) => ({ at, on, push, reach }));

/** The way she is flung: from place to place, always facing where she goes. */
const PATH = ((): THREE.CatmullRomCurve3 => { const r = random(3), p = Array.from({ length: 300 }, () => new THREE.Vector3(r() * 30 - 15, r() * 27 - 7, r() * 30 - 15)); return new THREE.CatmullRomCurve3(p); })(); // prettier-ignore
/** How many places she has passed. She starts slowly and is flung faster and faster. The figures are those of the first release. */
const passed = (t: number): number => {
  const go = (e: number, v: number, a: number): number => { const n = 60 * Math.max(0, e); return (v * n + (a * n * n) / 2) / 10; }; // prettier-ignore
  return go(Math.min(t, CUE.flake) - CUE.shake, 1, 0.003);
};
/** The mask on its way to the lens: it drifts, and then it comes. */
const leaves = (e: number): number => (e < 1.43 ? 1.8 * e * e : 3.7 + 5.1 * (e - 1.43) + 38 * (e - 1.43) ** 2);
const still = (): Frame => ({ x: 0, y: 0, z: 0, q: new THREE.Quaternion() });
function flung(t: number): Frame {
  const n = PATH.points.length - 1, u = passed(t) / n, p = PATH.getPoint(u), q = PATH.getPoint(Math.min(1, u + 0.1 / n)); // prettier-ignore
  return { x: p.x, y: p.y, z: p.z, q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(q, p, UP)) };
}
const UP = new THREE.Vector3(0, 1, 0);
/** Where the mask is, and how it is turned. */
export function pose(t: number): Frame {
  if (t < CUE.shake) return { x: 0, y: 0.9 * Math.sin(t * 0.61 + 1), z: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.05 * Math.sin(t * 0.29), 0)) }; // she floats // prettier-ignore
  return t < CUE.flake ? flung(t) : { ...still(), x: 0.24 * leaves(t - CUE.flake), z: leaves(t - CUE.flake) };
}
/** The drums between two minutes and four seconds past: with each of them she wears the face of an age for a moment. 0 stone, 1 rubber, 2 glass. */
export const FACES: readonly (readonly [at: number, age: 0 | 1 | 2, length: number])[] = [[118.5, 0, 0.07], [118.87, 1, 0.07], [119.45, 2, 0.09], [120.17, 0, 0.24], [120.52, 1, 0.26], [121.35, 2, 0.26], [121.7, 0, 0.26], [122.4, 1, 0.24], [122.76, 2, 0.2], [123.23, 0, 0.2], [123.43, 1, 0.15], [123.58, 2, 0.15], [123.73, 0, 0.09], [123.82, 1, 0.09], [123.91, 2, 0.09]]; // prettier-ignore
export const faceAt = (t: number): 0 | 1 | 2 | null => FACES.findLast(([at, , l]) => t >= at && t < at + l)?.[1] ?? null;
/** How hard she shakes, 0 to about 1: at first not at all, then more and more, hardest on the drums; and all at once it is over. */
export function shiver(t: number): number {
  if (t < 115.9 || t >= CUE.rise + 0.5) return 0;
  const grow = 0.05 * clamp((t - 115.9) / 1.2) + 0.38 * clamp((t - 116.4) / 3.6) ** 1.6 + 0.3 * clamp((t - CUE.shakeAgain) / 0.25), hit = FACES.reduce((v, [at, , l]) => (t < at ? v : Math.max(v, Math.min(1, l * 4) * Math.exp(-5 * (t - at)))), 0); // prettier-ignore
  return (grow + 0.42 * hit) * Math.exp(-9 * Math.max(0, t - CUE.rise));
}
/** Where the head is: in the mask, then alone in one place, where it shakes and at last holds still. `calm` 0 to 1: a hand lies on her. */
export function head(t: number, calm = 0): Frame {
  if (t < CUE.flake) return pose(t);
  // sixteenths of the song: back and forth on the beat, never twice the same way
  const a = shiver(t) * (1 - 0.92 * calm), p = t * (127 / 60) * 2 * Math.PI, s = (f: number, o: number): number => Math.sin(p * f + o); // prettier-ignore
  const swing = s(2, 0), side = Math.sign(swing) * Math.abs(swing) ** 0.45; // she stops for an instant at either side, so that two faces stand in the blur and not one smear
  const yaw = 0.86 * side * (0.72 + 0.28 * s(0.37, 1)) + 0.16 * s(3, 1.3), pitch = 0.20 * s(1.5, 0.6) + 0.13 * s(3.3, 2), roll = 0.17 * s(1.25, 2.2) + 0.10 * s(2.6, 0.4); // prettier-ignore
  const e = clamp((t - CUE.rise) / 5), breath = 0.012 * Math.sin(t * 1.9); // prettier-ignore
  return { x: a * 1.6 * s(2, 0.5), y: a * 0.9 * s(1.7, 1) + 3.2 * e * e, z: 0, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(a * pitch + breath - 0.05 * e, a * yaw, a * roll)) };
}
/** The same blows as the water feels them. */
export const BLOWS: readonly Blow[] = HITS.map(([at, force]) => { const p = pose(at + 0.01); return { at, force, x: p.x, y: p.y }; }); // prettier-ignore
/** 0 to 1 in steps: how far the last fracture has opened. */
export const chop = (t: number): number => CHOP.reduce((s, at) => s + clamp((t - at) / 0.05) * (0.8 + 0.2 * Math.exp(-6 * Math.max(0, t - at))), 0) / CHOP.length;
