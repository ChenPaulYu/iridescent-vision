/**
 * What her body does with the song. Every number here is a sound that can be heard: the bass that presses her flat, the rasp that wrenches her,
 * the beeps that make the glass jump, and the way she is flung about. Measured with tools/song.py.
 */
import * as THREE from "three";
import { random } from "./physics/ball";
import type { Frame, Knock } from "./physics/shell";
import { clamp, CUE, keys, ramp } from "./score";

/** Bass strikes of the glass age, and how hard. */
export const PRESS: readonly (readonly [number, number])[] = [[68.1, 0.8], [71.88, 1], [74.0, 0.6], [74.7, 0.6], [75.18, 0.55], [75.67, 1.1], [79.45, 1], [81.53, 0.7], [83.22, 0.8], [84.98, 0.5], [86.53, 0.5], [87.02, 0.8], [89.72, 0.7], [90.8, 0.9], [92.42, 0.5], [94.57, 0.8], [97.27, 0.6]];
/** Rasping bursts: each wrenches her the other way. */
const RASP: readonly number[] = [69.05, 69.27, 69.5, 69.75, 70.92, 71.05, 71.17, 71.27, 72.83, 73.05, 73.28, 74.93, 76.62, 76.82, 77.07, 77.32, 78.47, 78.72, 78.83, 79.3, 80.38, 80.6, 80.85, 83.7, 84.62, 85.57, 87.48, 88.4, 89.35, 91.25, 92.18, 93.13, 95.03, 95.97, 96.9];
const BEEP: readonly number[] = [82.25, 82.62, 83.08];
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
/** How many places she has passed. Both times she starts slowly and is flung faster and faster; the second time begins harder. The figures are those of the first release. */
const passed = (t: number): number => {
  const go = (e: number, v: number, a: number): number => { const n = 60 * Math.max(0, e); return (v * n + (a * n * n) / 2) / 10; }; // prettier-ignore
  return go(Math.min(t, CUE.flake) - CUE.shake, 1, 0.003) + go(Math.min(t, CUE.rise) - CUE.shakeAgain, 1.5, 0.01);
};
/** The mask on its way to the lens: it drifts, and then it comes. */
const leaves = (e: number): number => (e < 1.43 ? 1.8 * e * e : 3.7 + 5.1 * (e - 1.43) + 38 * (e - 1.43) ** 2);
/** The bare head, once it hangs still, turns restlessly, a little further every moment. */
const NERVES = ((): THREE.Vector3[] => { const r = random(8), at = new THREE.Vector3(); return Array.from({ length: 200 }, (_, n) => { const d = 0.02 + 0.0005 * n; return at.add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(2 * d)).clone(); }); })(); // prettier-ignore

const still = (): Frame => ({ x: 0, y: 0, z: 0, q: new THREE.Quaternion() });
function flung(t: number): Frame {
  const n = PATH.points.length - 1, u = passed(t) / n, p = PATH.getPoint(u), q = PATH.getPoint(Math.min(1, u + 0.1 / n)); // prettier-ignore
  return { x: p.x, y: p.y, z: p.z, q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(q, p, UP)) };
}
const UP = new THREE.Vector3(0, 1, 0);
const ring = (e: number, f: number, d: number): number => (e < 0 || e > 3 ? 0 : Math.exp(-d * e) * Math.sin(f * e));
/** Where the mask is, and how it is turned. */
export function pose(t: number): Frame {
  if (t < CUE.shake) return still();
  return t < CUE.flake ? flung(t) : { ...still(), z: leaves(t - CUE.flake) };
}
/** Where the head is: in the mask, then alone; flung once more; at last it flies up and away. */
export function head(t: number): Frame {
  if (t < CUE.flake) return pose(t);
  if (t < CUE.shakeAgain) return still();
  if (t < CUE.rise) return flung(t);
  const n = (Math.min(t, CUE.turn) - CUE.rise) * 60, i = Math.min(198, Math.floor(n)), w = NERVES[i].clone().lerp(NERVES[i + 1], n - i), e = (Math.max(0, t - CUE.turn) / 2.2) ** 3; // prettier-ignore
  return { x: 0, y: 286 * e, z: -198 * e, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.08 + w.x * 0.5, -0.32 + w.y * 0.6, w.z * 0.5)) };
}
/** The same blows as the water feels them. */
export const BLOWS: readonly Blow[] = HITS.map(([at, force]) => { const p = pose(at + 0.01); return { at, force, x: p.x, y: p.y }; }); // prettier-ignore
/** How much she is pressed together: above 0 flat and wide, below 0 long and thin. */
const SQUEEZE: readonly (readonly [number, number])[] = [...PRESS.map(([at, a]): readonly [number, number] => [at, a * 1.45]), ...BLOWS.map((w): readonly [number, number] => [w.at, 0.7 + 0.5 * Math.abs(w.force)])];
export const press = (t: number): number => SQUEEZE.reduce((s, [at, a]) => { const e = t - at; return e < 0 || e > 2 ? s : s + a * (Math.min(1, e / 0.035) * Math.exp(-5.5 * e) * Math.cos(13 * e)); }, 0);
/** How far she is wrenched, and which way. */
export const wrench = (t: number): number => RASP.reduce((s, at, i) => s + (i % 2 ? -1 : 1) * ring(t - at, 26, 9), 0);
/** Jumps of the glass: three positions, one for each beep, held in between. */
export const kink = (t: number): number => (t < BEEP[0] || t > 83.2 ? 0 : t < BEEP[1] ? 2.2 : t < BEEP[2] ? -2.8 : 3.6);
/** The room itself turns inside out for a moment at every beep. */
export const alarm = (t: number): boolean => BEEP.some((b) => t >= b && t < b + 0.13);
/** 0 to 1 in steps: how far the last fracture has opened. */
export const chop = (t: number): number => CHOP.reduce((s, at) => s + clamp((t - at) / 0.05) * (0.8 + 0.2 * Math.exp(-6 * Math.max(0, t - at))), 0) / CHOP.length;

/** The single balls that are watched from arrival to parting: touch, how long it holds on, where, how big, the way it comes, and the way the rubber is drawn out before it lets go. */
type V3 = readonly [number, number, number];
export interface Visit { touch: number; part: number; at: V3; size: number; from: V3; to: V3; draw: number; slow?: readonly (readonly [number, number])[]; reach?: number } // prettier-ignore
export const VISITS: readonly Visit[] = [
  { touch: 30.28, part: 37.5, at: [-6.6, 16.6, 8.9], size: 2.3, from: [-46, 26, 60], to: [-60, 10, 40], draw: 5 },
  { touch: 38.3, part: 41.13, at: [-7.2, -7.2, 8.4], size: 2.2, from: [-60, -20, 60], to: [-64, -14, 16], draw: 8 },
  { touch: 42.08, part: 44.3, at: [6.0, -12.2, 7.2], size: 2.5, from: [60, -30, 50], to: [66, 8, -26], draw: 10 },
  { touch: 49.55, part: 52.15, at: [6.9, 15.6, 7.6], size: 1.9, from: [70, 30, 60], to: [52, -4, 34], draw: 6.5, reach: 2.9, slow: [[50.4, 0.0], [50.55, 0.22], [50.9, 0.26], [51.1, 0.52], [51.4, 0.56], [51.6, 0.82], [52.15, 1]] }, // torn off slowly, a pull for every bass note,
  { touch: 53.32, part: 55.45, at: [-6.6, 15.4, 8.2], size: 2.1, from: [-50, 10, 60], to: [-56, -6, 30], draw: 6, reach: 3.2 },
  { touch: 57.05, part: 58.65, at: [-4.6, -16.5, 8.2], size: 2.3, from: [-40, -60, 50], to: [-40, -50, 36], draw: 9 },
];
/** From 60.5 on something above draws her by the crown, a little further with every sound, until she is torn away. */
export const LIFT = [[60.5, 0], [60.75, 3], [61.4, 3.6], [61.8, 7], [62.5, 7.6], [62.9, 11], [63.6, 11.8], [64.2, 17], [65.3, 24]] as const;
/** The long falling note of 32.6 to 34.0 drags the first ball, and her cheek with it, down; when the voice returns it snaps back. */
const SLIDE = { from: 32.6, to: 34.5, by: [-1.4, -10.5, 2.2] as V3 };
/** Where the rubber is taken hold of, how far around, and how far it is pulled out. */
export interface Hold { at: V3; reach: number; pull: V3 } // prettier-ignore
const none: Hold = { at: [0, 0, 0], reach: 1, pull: [0, 0, 0] };
export function hold(t: number): Hold {
  if (t > SLIDE.from && t < SLIDE.to + 1.5) {
    const k = t < SLIDE.to ? ((t - SLIDE.from) / (SLIDE.to - SLIDE.from)) ** 1.5 * (1 + 0.02 * Math.sin(t * 60)) : Math.exp(-5 * (t - SLIDE.to)) * Math.cos(16 * (t - SLIDE.to));
    return { at: VISITS[0].at, reach: 7.5, pull: SLIDE.by.map((x) => x * k) as unknown as V3 };
  }
  for (const v of VISITS) if (t > (v.slow ? v.slow[0][0] : v.part - 0.75) && t < v.part + 1.5) {
    const e = t - v.part, l = Math.hypot(...v.to), k = e < 0 ? v.draw * (v.slow ? keys(t, v.slow) + 0.012 * Math.sin(t * 70) * ramp(t, v.slow[0][0], 1) : (1 + e / 0.75) ** 2.2) : v.draw * Math.exp(-4.2 * e) * Math.cos(15 * e); // prettier-ignore
    return { at: v.at, reach: v.reach ?? v.size * 1.5, pull: v.to.map((x) => (x / l) * k) as unknown as V3 };
  }
  return none;
}
/** Where that ball is at `t`, how deep it sits, and how much of the hollow is left after it has gone. */
export function visit(v: Visit, t: number): { on: boolean; far: number; way: V3; dent: number } {
  const before = v.touch - t, after = t - v.part; // prettier-ignore
  if (before > 0.62 || after > 4) return { on: false, far: 1, way: v.from, dent: 0 };
  if (before > 0) return { on: true, far: (before / 0.62) ** 1.15, way: v.from, dent: 0 };
  if (after < 0) { const e = -before, pull = clamp(1 - -after / 0.5); return { on: true, far: 0, way: v.to, dent: (1 + 0.75 * Math.exp(-6 * e) * Math.cos(17 * e)) * Math.min(1, e / 0.04) * (1 - 0.8 * pull * pull) }; } // it sinks in, rocks, and is dragged off with the rubber still holding on // prettier-ignore
  return { on: after < 1.1, far: v.draw / 75 + (after / 0.75) ** 1.25, way: v.to, dent: 0.85 * Math.exp(-0.55 * after) * (1 - Math.exp(-9 * after)) };
}
