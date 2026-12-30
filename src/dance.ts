/**
 * What her body does with the song. Every number here is a sound that can be heard: the bass that presses her flat, the rasp that wrenches her,
 * the beeps that make the glass jump, the blows that knock her from one pose into the next. Measured with tools/song.py.
 */
import type { Knock } from "./physics/shell";
import { clamp, keys, ramp } from "./score";

/** Bass strikes of the glass age, and how hard. */
export const PRESS: readonly (readonly [number, number])[] = [[68.1, 0.8], [71.88, 1], [74.0, 0.6], [74.7, 0.6], [75.18, 0.55], [75.67, 1.1], [79.45, 1], [81.53, 0.7], [83.22, 0.8], [84.98, 0.5], [86.53, 0.5], [87.02, 0.8], [89.72, 0.7], [90.8, 0.9], [92.42, 0.5], [94.57, 0.8], [97.27, 0.6]];
/** Rasping bursts: each wrenches her the other way. */
const RASP: readonly number[] = [69.05, 69.27, 69.5, 69.75, 70.92, 71.05, 71.17, 71.27, 72.83, 73.05, 73.28, 74.93, 76.62, 76.82, 77.07, 77.32, 78.47, 78.72, 78.83, 79.3, 80.38, 80.6, 80.85, 83.7, 84.62, 85.57, 87.48, 88.4, 89.35, 91.25, 92.18, 93.13, 95.03, 95.97, 96.9];
const BEEP: readonly number[] = [82.25, 82.62, 83.08];
/** Lets go of her in the last seconds before the fire: one crack for every cut of the voice. */
const CHOP: readonly number[] = [111.57, 111.78, 111.9, 112.25, 112.6, 112.97, 113.33];

/** A blow: when, where it leaves her (side, down, towards the lens) and how far she tilts and turns. She is not put back. */
export interface Blow { at: number; force: number; x: number; y: number; z: number; tilt: number; turn: number } // prettier-ignore
const b = (at: number, force: number, x: number, y: number, z: number, tilt: number, turn: number): Blow => ({ at, force, x, y, z, tilt, turn }); // prettier-ignore
export const BLOWS: readonly Blow[] = [
  b(98.4, 0.5, 8, -1, 0, -0.10, 0.22), b(100.25, -0.62, -7, -2.5, 3, 0.16, -0.30), b(102.13, 0.78, 8, -3, -6, -0.20, -0.42), b(104.02, -1.0, -2, -13, 4, 0.10, -0.10),
  b(105.91, 1.35, 16, -7, 14, -0.50, 0.55), b(107.8, -0.6, 5, -9, 6, -0.30, 0.1), b(109.69, -0.95, -14, -10.5, 6, 0.46, -0.5), b(111.57, 0.6, -2, -11, 4, 0.16, -0.12), b(112.52, 0.5, 3, -11, 5, -0.12, 0.06),
]; // prettier-ignore

/** A push into thick air: all the speed is there at once, and dies away. She stays where it ends. */
const thrown = (e: number): number => (e <= 0 ? 0 : 1 - Math.exp(-6.5 * e));
const ring = (e: number, f: number, d: number): number => (e < 0 || e > 3 ? 0 : Math.exp(-d * e) * Math.sin(f * e));

/** The same blows as the glass feels them: where they land, which way they push, and how much of it they reach. */
export const KNOCKS: readonly Knock[] = [
  { at: 98.4, on: [-10, 14, 5], push: [58, 0, -10], reach: 5.5 }, { at: 100.25, on: [9.5, -6, 7], push: [-64, -6, -10], reach: 6 }, { at: 102.13, on: [-9, -10, 7], push: [66, 5, -12], reach: 6.5 }, { at: 104.02, on: [2, 28, 6], push: [-8, -72, -12], reach: 8 },
  { at: 105.91, on: [-9, 4, 8], push: [70, 8, -10], reach: 13 }, { at: 107.8, on: [8, 20, 6], push: [-56, -10, -8], reach: 8 }, { at: 109.69, on: [9, -2, 8], push: [-74, 8, -12], reach: 11.5 }, { at: 111.57, on: [-6, -14, 8], push: [46, 14, -10], reach: 8.5 }, { at: 112.52, on: [-3, 6, 12], push: [44, 14, 40], reach: 13 },
  // every cut of the voice breaks another place that still held
  ...CHOP.slice(1).map((at, i): Knock => ({ at, on: ([[5.5, -1, 11], [-0.4, 9, 12], [-8, -3, 8], [6, -11, 9], [3, 18, 10], [-3, -16, 10]] as const)[i], push: [i % 2 ? -40 : 40, 8, 54], reach: 7 })),
  { at: 113.5, on: [-0.4, 3, 2], push: [0, 14, 62], reach: 34 }, // the fire bursts what is left from within
].sort((a, b) => a.at - b.at) as Knock[];
/** Where the blows have left her by `t`. */
export function pose(t: number): { x: number; y: number; z: number; tilt: number; turn: number } {
  const p = { x: 0, y: 0, z: 0, tilt: 0, turn: 0 }, back = 1 - ramp(t, 113.5, 3.2); // prettier-ignore
  let was: Blow = b(0, 0, 0, 0, 0, 0, 0);
  for (const w of BLOWS) { const k = thrown(t - w.at) * back; p.x += (w.x - was.x) * k; p.y += (w.y - was.y) * k; p.z += (w.z - was.z) * k; p.tilt += (w.tilt - was.tilt) * k; p.turn += (w.turn - was.turn) * k; was = w; } // prettier-ignore
  return p;
}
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

/** The single lumps that are watched from arrival to parting: touch, how long it holds on, where, how big, the way it comes, and the way the rubber is drawn out before it lets go. */
type V3 = readonly [number, number, number];
export interface Visit { touch: number; part: number; at: V3; size: number; from: V3; to: V3; draw: number; slow?: readonly (readonly [number, number])[]; reach?: number } // prettier-ignore
export const VISITS: readonly Visit[] = [
  { touch: 30.28, part: 37.5, at: [-6.6, 16.6, 8.9], size: 3.6, from: [-46, 26, 60], to: [-60, 10, 40], draw: 5 },
  { touch: 38.3, part: 41.13, at: [-7.2, -7.2, 8.4], size: 3.4, from: [-60, -20, 60], to: [-64, -14, 16], draw: 8 },
  { touch: 42.08, part: 44.3, at: [6.0, -12.2, 7.2], size: 3.9, from: [60, -30, 50], to: [66, 8, -26], draw: 10 },
  { touch: 49.55, part: 52.15, at: [6.9, 15.6, 7.6], size: 2.7, from: [70, 30, 60], to: [52, -4, 34], draw: 6.5, reach: 2.9, slow: [[50.4, 0.0], [50.55, 0.22], [50.9, 0.26], [51.1, 0.52], [51.4, 0.56], [51.6, 0.82], [52.15, 1]] }, // torn off slowly, a pull for every bass note,
  { touch: 53.32, part: 55.45, at: [-6.6, 15.4, 8.2], size: 3.2, from: [-50, 10, 60], to: [-56, -6, 30], draw: 6, reach: 3.2 },
  { touch: 57.05, part: 58.65, at: [-4.6, -16.5, 8.2], size: 3.6, from: [-40, -60, 50], to: [-40, -50, 36], draw: 9 },
];
/** From 60.5 on something above draws her by the crown, a little further with every sound, until she is torn away. */
export const LIFT = [[60.5, 0], [60.75, 3], [61.4, 3.6], [61.8, 7], [62.5, 7.6], [62.9, 11], [63.6, 11.8], [64.2, 17], [65.3, 24]] as const;
/** The long falling note of 32.6 to 34.0 drags the first lump, and her cheek with it, down; when the voice returns it snaps back. */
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
/** Where that lump is at `t`, how deep it sits, and how much of the hollow is left after it has gone. */
export function visit(v: Visit, t: number): { on: boolean; far: number; way: V3; dent: number } {
  const before = v.touch - t, after = t - v.part; // prettier-ignore
  if (before > 0.62 || after > 4) return { on: false, far: 1, way: v.from, dent: 0 };
  if (before > 0) return { on: true, far: (before / 0.62) ** 1.15, way: v.from, dent: 0 };
  if (after < 0) { const e = -before, pull = clamp(1 - -after / 0.5); return { on: true, far: 0, way: v.to, dent: (1 + 0.75 * Math.exp(-6 * e) * Math.cos(17 * e)) * Math.min(1, e / 0.04) * (1 - 0.8 * pull * pull) }; } // it sinks in, rocks, and is dragged off with the rubber still holding on // prettier-ignore
  return { on: after < 1.1, far: v.draw / 75 + (after / 0.75) ** 1.25, way: v.to, dent: 0.85 * Math.exp(-0.55 * after) * (1 - Math.exp(-9 * after)) };
}
