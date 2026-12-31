/**
 * Where the lens stands. It faces her, at eye level, and never turns: it only goes slowly in (score.ts, NEAR), and there is a new place only where the whole world changes.
 * Places are measured from her middle, x to the right, y up, z towards the lens.
 */
import { CUE } from "./score";

type V = readonly [number, number, number];
export interface Shot { at: number; from: V; aim: V; /** Height of the picture in degrees. */ fov: number } // prettier-ignore
export const SHOTS: readonly Shot[] = [
  { at: -1, from: [0, 0, 112], aim: [0, 0, 0], fov: 38 }, // stone and rubber
  { at: CUE.glass, from: [0, 0, 136], aim: [0, -7, 0], fov: 38 }, // glass over the water
  { at: CUE.flake, from: [0, -9, 188], aim: [0, -31, 0], fov: 38 }, // who was behind it, and her image in the water
];
/** Which one holds at `t`. */
/** From the glass to the water the lens is not put elsewhere: it draws back, straight, while the pieces still hang in the air. */
export const BACK = 3;
export const shotAt = (t: number): Shot => SHOTS.findLast((s) => t >= s.at) ?? SHOTS[0];
/** Where the lens is between two places while it draws back; `close` is how near it stood before, as a part of its distance. */
export function drawnBack(t: number, close: number): Shot | null {
  const k = (t - CUE.flake) / BACK; if (k < 0 || k >= 1) return null; // prettier-ignore
  const [, a, b] = SHOTS, e = k * k * k * (k * (k * 6 - 15) + 10), way = (p: V, q: V): V => [0, p[1] + (q[1] - p[1]) * e, p[2] + (q[2] - p[2]) * e];
  return { at: t, from: way([0, a.aim[1] + (a.from[1] - a.aim[1]) * close, a.from[2] * close], b.from), aim: way(a.aim, b.aim), fov: b.fov };
}
