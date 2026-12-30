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
export const shotAt = (t: number): Shot => SHOTS.findLast((s) => t >= s.at) ?? SHOTS[0];
