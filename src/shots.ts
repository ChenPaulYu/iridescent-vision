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
  /** Starts from rest and gathers speed. */
  slow?: boolean;
  /** The black room instead of the haze. */
  dark?: boolean;
}
/** The heavy beat number `n`; halves fall between. */
export const beat = (n: number): number => 0.07 + (n * 8 * 60) / 127;

export const SHOTS: readonly Shot[] = [
  // I: she waits in the roots
  { at: -1, from: [34, 26, 262], to: [6, 6, 176], aim: [20, 12, 0], aimTo: [0, 0, 0], fov: 34 },
  { at: beat(2), from: [-52, 6, 56], to: [-44, 0, 60], aim: [-1, -5, 2], fov: 36, roll: -0.05 },
  { at: beat(3), from: [30, 17, 48], to: [20, 17, 47], aim: [0.5, 15.5, 4], aimTo: [0, 16, 4], fov: 30 },
  { at: beat(4), from: [34, -16, 62], to: [25, -9, 66], aim: [0, 1, 4], fov: 40, roll: 0.07 },
  { at: beat(5), from: [-14, -8, 124], to: [-6, -3, 104], aim: [0, 0, 0] },
  { at: beat(6), from: [-40, 24, 62], to: [-30, 20, 60], aim: [0, 10, 2], fov: 34, roll: 0.06 },
  { at: beat(7), from: [12, 18, 38], to: [7, 18, 32], aim: [2.6, 16.6, 6], aimTo: [2.4, 17, 6], fov: 27 },
  // II: iron
  { at: CUE.magnet, from: [0, 1, 128], to: [0, 1, 150] },
  { at: beat(9), from: [40, 62, 88], to: [26, 70, 84], aim: [0, 0, 0], roll: -0.10 },
  { at: beat(10), from: [-70, -26, 92], to: [-80, -18, 76], aim: [-3, 0, 0], fov: 34, roll: 0.10 },
  { at: beat(11), from: [26, -24, 46], to: [15, -20, 50], aim: [0, -12, 4], fov: 38 },
  { at: CUE.light, from: [-12, -10, 84], to: [-6, -4, 76], aim: [0, 3, 0], fov: 36 },
  { at: beat(13), from: [17, 17, 38], to: [13, 19, 36], aim: [3, 18, 5], fov: 30, roll: -0.08 },
  { at: beat(14), from: [-8, 22, 50], to: [6, 19, 54], aim: [0, 15, 4], fov: 32, roll: 0.05 },
  { at: beat(15), from: [34, -58, 76], to: [12, -62, 80], aim: [0, 4, 0], roll: -0.06 },
  { at: beat(16), from: [-34, -6, 32], to: [-30, -4, 38], aim: [-5, -4, 6], fov: 34 },
  { at: CUE.surge, from: [8, -46, 96], to: [4, -52, 92], aim: [0, 6, 0], fov: 46 },
  // III: glass
  { at: CUE.glass, from: [0, 10, 176], to: [0, 8, 150], aim: [0, -9, 0] },
  { at: beat(19), from: [-34, 18, 52], to: [-22, 15, 56], aim: [0, 13, 0], fov: 34 },
  { at: beat(20), from: [34, 15, 26], to: [26, 13, 32], aim: [3, 14, 7], fov: 34, roll: 0.10 },
  { at: beat(21), from: [22, -4, 34], to: [12, 4, 32], aim: [4, -5, 9], aimTo: [2, 3, 8], fov: 25, roll: 0.12 }, // along the metal as it runs
  { at: beat(22), from: [-6, -14, 132], to: [-4, -15, 116], aim: [0, -8, 0], dark: true, fov: 36 },
  { at: beat(23), from: [-56, 16, 66], to: [-46, 14, 72], aim: [0, 3, 0], fov: 34, roll: -0.05 },
  { at: beat(24), from: [40, -30, 88], to: [22, -31, 94], aim: [0, 0, 0], dark: true, roll: 0.10 },
  { at: beat(25), from: [-20, 4, 130], to: [-46, 34, 330], aim: [0, 0, 0], aimTo: [-22, -8, 0], fov: 36 },
  // she is struck
  { at: CUE.shake, from: [30, -30, 96], to: [22, -26, 88], roll: 0.05 },
  { at: beat(26.5), from: [10, 74, 46], to: [4, 70, 54], aim: [0, 6, 0], fov: 36, roll: 0.16 },
  { at: beat(27), from: [6, -4, 84], to: [0, -2, 72], dark: true },
  { at: beat(28), from: [8, 4, 124], to: [4, 2, 116], dark: true, aim: [0, -10, 0] },
  { at: beat(28.5), from: [-14, -31, 88], to: [4, -32, 80], dark: true, aim: [0, 2, 0] },
  { at: beat(29), from: [18, 20, 62], to: [8, 8, 56], aim: [0, 7, 0], dark: true, roll: 0.06 },
  { at: beat(29.5), from: [-16, 0, 36], to: [-12, -3, 30], aim: [-3, -3, 8], fov: 27, dark: true, roll: -0.10 }, // the damage
  // IV: fire, and who was behind it
  { at: CUE.flake, from: [0, 2, 112], to: [8, 2, 98] },
  { at: beat(31), from: [8, 2, 98], to: [4, 4, 114], aim: [0, 0, 0], aimTo: [30, 8, 0], fov: 38 },
  { at: CUE.shakeAgain, from: [66, -8, 88], to: [50, -4, 84], aim: [15, 3, -4], aimTo: [6, 2, 0], dark: true, roll: 0.06 },
  { at: beat(32.5), from: [0, 1, 56], to: [0, 1.5, 47], aim: [0, 1.5, 0], fov: 34 }, // she looks at us, and nothing moves but her
  { at: beat(33.5), from: [0, 1.5, 47], to: [0, -6, 122], aim: [0, 1.5, 0], fov: 34, slow: true }, // the same picture goes on, and she recedes into the light
];

/** Which shot runs at `t`, and how much of it has passed. */
export function shotAt(t: number): { index: number; passed: number } {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].at) i++;
  const from = Math.max(SHOTS[i].at, 0), end = SHOTS[i + 1]?.at ?? CUE.chamber; // prettier-ignore
  return { index: i, passed: (t - from) / (end - from) };
}
