/**
 * The cut. Every shot begins on a beat: the song has 127 beats a minute and lands heavily on every eighth, first at 0.07 s.
 * Places are measured from her middle, x to the right, y up, z towards the first lens; `to` is where the shot ends.
 */
import { CUE } from "./score";

type V = readonly [number, number, number];
export interface Shot {
  at: number;
  from: V;
  to?: V;
  aim?: V;
  aimTo?: V;
  /** Height of the picture in degrees. */
  fov?: number;
  roll?: number;
  /** The black room instead of the haze. */
  dark?: boolean;
}
/** The heavy beat number `n`; halves fall between. */
export const beat = (n: number): number => 0.07 + (n * 8 * 60) / 127;

export const SHOTS: readonly Shot[] = [
  // I: she waits in the roots
  { at: -1, from: [0, 4, 236], to: [0, 2, 168], fov: 34 },
  { at: beat(2), from: [-52, 6, 56], to: [-44, 0, 60], aim: [-1, -5, 2], fov: 36, roll: -0.05 },
  { at: beat(3), from: [9, 9, 58], to: [-3, 11, 50], aim: [0, 16, 4], aimTo: [0, 17, 4], fov: 30 },
  { at: beat(4), from: [6, 0, 142], to: [-4, 1, 122] },
  { at: beat(6), from: [92, -22, 58], to: [80, -14, 74], aim: [0, 2, 0], fov: 34, roll: 0.06 },
  { at: beat(7), from: [0, 2, 176], to: [0, 1, 128] },
  // II: iron
  { at: CUE.magnet, from: [0, 1, 128], to: [0, 1, 150] },
  { at: beat(9), from: [44, 66, 96], to: [30, 74, 92], aim: [0, 0, 0], roll: -0.10 },
  { at: beat(10), from: [-62, -44, 118], to: [-74, -34, 104], aim: [0, 1, 0], roll: 0.08 },
  { at: beat(11), from: [26, -24, 46], to: [15, -20, 50], aim: [0, -12, 4], fov: 38 },
  { at: CUE.light, from: [0, 1, 158], to: [0, 1, 140] },
  { at: beat(13), from: [-104, 8, 34], to: [-98, 3, 56], aim: [0, 1, 0], fov: 32 },
  { at: beat(14), from: [-8, 22, 50], to: [6, 19, 54], aim: [0, 15, 4], fov: 32, roll: 0.05 },
  { at: beat(15), from: [34, -62, 84], to: [10, -66, 88], aim: [0, 4, 0], roll: -0.06 },
  { at: beat(16), from: [0, 2, 150], to: [0, 0, 104] },
  { at: CUE.surge, from: [10, -58, 104], to: [4, -78, 96], aim: [0, 4, 0], aimTo: [0, 14, 0], fov: 44 },
  // III: glass
  { at: CUE.glass, from: [0, 2, 150], to: [0, 1, 116] },
  { at: beat(19), from: [-34, 18, 52], to: [-22, 15, 56], aim: [0, 13, 0], fov: 34 },
  { at: beat(20), from: [96, 30, 104], to: [56, 24, 128], aim: [0, 0, 0], fov: 42, roll: 0.10 },
  { at: beat(21), from: [30, -6, 100], to: [6, 0, 106], aim: [0, 0, 0] },
  { at: beat(22), from: [0, -4, 78], to: [0, -6, 62], aim: [0, -5, 0], dark: true, fov: 36 },
  { at: beat(23), from: [-88, 4, 62], to: [-96, 6, 30], aim: [0, 0, -5] },
  { at: beat(24), from: [40, -52, 78], to: [22, -56, 84], aim: [0, 2, 0], dark: true, roll: 0.12 },
  { at: beat(25), from: [-40, 34, 122], to: [-10, 14, 132], fov: 42 },
  // she shakes: every four beats
  { at: CUE.shake, from: [0, 1, 112], to: [0, 1, 100] },
  { at: beat(26.5), from: [-30, 12, 66], to: [-26, 10, 62], aim: [0, 8, 0], roll: 0.12 },
  { at: beat(27), from: [0, 0, 92], to: [0, 0, 80], dark: true },
  { at: beat(27.5), from: [84, -20, 70], to: [80, -16, 76], roll: -0.10 },
  { at: beat(28), from: [-8, -44, 84], to: [0, -46, 80], dark: true, aim: [0, 2, 0] },
  { at: beat(28.5), from: [24, 24, 70], to: [20, 20, 66], aim: [0, 9, 0], roll: 0.08 },
  { at: beat(29), from: [-90, 14, 84], to: [-70, 12, 96], fov: 42 },
  { at: beat(29.5), from: [0, 2, 74], to: [0, 2, 66], aim: [0, 3, 0], dark: true },
  // IV: fire, and who was behind it
  { at: CUE.flake, from: [0, 2, 112], to: [16, 2, 98] },
  { at: beat(31), from: [-46, 6, 62], to: [-34, 4, 60], aim: [0, 0, 0], fov: 38 },
  { at: CUE.shakeAgain, from: [64, -12, 92], to: [58, -8, 96], roll: 0.10 },
  { at: beat(32), from: [6, 2, 62], to: [2, 2, 54], aim: [0, 1, 0], dark: true, fov: 36 },
  { at: beat(32.5), from: [-60, 18, 90], to: [-52, 14, 92], roll: -0.08 },
  { at: CUE.rise, from: [22, -8, 66], to: [10, -12, 74], aim: [0, 3, 0], fov: 38 },
  { at: beat(33.5), from: [0, -6, 92], to: [0, -26, 150] },
];

/** Which shot runs at `t`, and how much of it has passed. */
export function shotAt(t: number): { index: number; passed: number } {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].at) i++;
  const from = Math.max(SHOTS[i].at, 0), end = SHOTS[i + 1]?.at ?? CUE.chamber; // prettier-ignore
  return { index: i, passed: (t - from) / (end - from) };
}
