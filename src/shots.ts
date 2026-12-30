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
  /** The lens does not stir at all. */
  lock?: boolean;
  /** The lens is carried along with her. */
  hold?: boolean;
  /** Without the rings and the sparks. */
  bare?: boolean;
  /** The black room instead of the haze. */
  dark?: boolean;
}
/** The heavy beat number `n`; halves fall between. */
export const beat = (n: number): number => 0.07 + (n * 8 * 60) / 127;

export const SHOTS: readonly Shot[] = [
  // I: she sleeps in the roots
  { at: -1, from: [34, 26, 262], to: [6, 6, 176], aim: [20, 12, 0], aimTo: [0, 0, 0], fov: 34 },
  { at: beat(2), from: [-66, -8, 50], to: [-30, -10, 58], aim: [2, -8, 4], aimTo: [0, -7, 4], fov: 32, roll: -0.05 }, // along the carved face, the living one out of sight
  { at: beat(3), from: [24, 2, 40], to: [15, 5, 38], aim: [0, 4.5, 6], aimTo: [0, 11.2, 6], fov: 23, roll: 0.04 }, // from the pendant up over a breathing mouth
  { at: beat(3.5), from: [-26, 13, 46], to: [-20, 15, 46], aim: [-1, 14, 6], fov: 28 }, // she sleeps
  { at: beat(4), from: [6, 17, 40], to: [3, 17, 34], aim: [-0.4, 16.6, 7], fov: 25 }, // she opens her eyes
  { at: beat(5), from: [58, -34, 84], to: [36, -40, 92], aim: [0, 2, 0], fov: 36, roll: 0.10 },
  { at: beat(6), from: [-28, 13, 50], to: [-19, 16, 48], aim: [-1.5, 14.5, 4], fov: 30 },
  { at: beat(7), from: [12, 18, 38], to: [6, 18, 31], aim: [2.4, 16, 6], aimTo: [1, 16.8, 6], fov: 27 },
  // II: rubber
  { at: CUE.soften, from: [-32, 20, 34], to: [-27, 11, 41], aim: [-4.6, 14.5, 7], aimTo: [-3.4, 11, 6], fov: 34 }, // the first lump strikes her cheek, and drags it down with the falling note
  { at: beat(9), from: [58, 16, 74], to: [-50, 10, 78], aim: [0, 2, 0], fov: 38 }, // past her, from side to side
  { at: beat(10), from: [-34, -30, 24], to: [-30, -2, 28], aim: [-1, -14, 7], aimTo: [-1, -4, 7], fov: 33, roll: -0.08 },
  { at: beat(11), from: [36, -22, 30], to: [33, -21, 32], aim: [4, -12, 7], fov: 32, roll: 0.06 }, // one lump, from arrival to parting
  { at: CUE.light, from: [-12, -10, 84], to: [-6, -4, 76], aim: [0, 3, 0], fov: 36 },
  { at: beat(13), from: [2, 13, 42], to: [5, 13, 40], aim: [5.2, 13.6, 5], fov: 28 },
  { at: beat(14), from: [-8, 13, 42], to: [-5, 14, 43], aim: [-3.6, 14.2, 7], fov: 31, roll: 0.06 },
  { at: beat(15), from: [34, -58, 76], to: [12, -62, 80], aim: [0, 4, 0], roll: -0.06 },
  { at: beat(16), from: [-62, -16, 66], to: [-50, -26, 76], aim: [0, 9, 0], aimTo: [0, 17, 0], fov: 42, roll: 0.05 }, // from the side, so that one sees how far she is drawn
  { at: CUE.surge, from: [8, -46, 96], to: [4, -52, 92], aim: [0, 6, 0], fov: 46 },
  // III: glass
  { at: CUE.glass, from: [0, 10, 176], to: [0, 8, 150], aim: [0, -9, 0] },
  { at: beat(19), from: [27, 9, 50], aim: [1.6, 8.5, 5], fov: 38, lock: true, bare: true }, // the bronze eye under the glass; the lens does not stir, only she does
  { at: beat(20), from: [40, -22, 136], to: [22, -22, 128], aim: [0, -36, 0], fov: 54, bare: true }, // from the water, where she hangs upside down
  { at: beat(21), from: [16, 17, 40], aim: [2.6, 16.2, 7], fov: 25, lock: true, dark: true, bare: true }, // one glass eye
  { at: beat(22), from: [-6, -14, 132], to: [-4, -15, 116], aim: [0, -8, 0], dark: true, fov: 36 },
  { at: beat(23), from: [-62, -20, 88], to: [56, -14, 94], aim: [0, 0, 0], fov: 38, roll: -0.04 }, // round her, low over the water
  { at: beat(24), from: [34, 84, 66], to: [10, 90, 62], aim: [0, -8, 0], dark: true, fov: 40, roll: 0.14 }, // from above: circles in circles
  { at: beat(25), from: [-20, 4, 130], to: [-46, 34, 330], aim: [0, 0, 0], aimTo: [-22, -8, 0], fov: 36 },
  // she is struck; the lens holds still, so that it is she who moves
  { at: CUE.shake, from: [22, -22, 112], to: [20, -22, 108], aim: [0, -6, 0], fov: 38, roll: 0.03 },
  { at: beat(27), from: [-22, -31, 104], to: [-18, -31, 100], aim: [0, -14, 0], fov: 42, dark: true },
  { at: beat(28), from: [8, 4, 124], to: [4, 2, 116], dark: true, aim: [2, -12, 0] },
  { at: beat(29), from: [-34, -30, 86], to: [-26, -31, 80], dark: true, aim: [0, -6, 0], roll: 0.08 },
  { at: beat(29.5), from: [13, 3, 42], to: [11, 2, 36], aim: [3.2, -0.6, 9], fov: 27, dark: true, hold: true, bare: true }, // the eye that breaks
  // IV: fire, and who was behind it
  { at: CUE.flake, from: [0, 2, 112], to: [8, 2, 98] },
  { at: beat(31), from: [8, 2, 98], to: [4, 4, 114], aim: [0, 0, 0], aimTo: [30, 8, 0], fov: 38 },
  { at: CUE.shakeAgain, from: [66, 0, 88], to: [54, 3, 84], aim: [11, 8.5, -4], aimTo: [5, 8.5, 0], fov: 23, dark: true, bare: true, roll: 0.03 },
  { at: beat(32.5), from: [15, 3, 54], to: [0, 1.5, 47], aim: [0, 1.5, 0], fov: 34 }, // she looks at us, and nothing moves but her
  { at: beat(33.5), from: [0, 1.5, 47], to: [0, -6, 122], aim: [0, 1.5, 0], fov: 34, slow: true }, // the same picture goes on, and she recedes into the light
];

/** Which shot runs at `t`, and how much of it has passed. */
export function shotAt(t: number): { index: number; passed: number } {
  let i = 0;
  while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].at) i++;
  const from = Math.max(SHOTS[i].at, 0), end = SHOTS[i + 1]?.at ?? CUE.chamber; // prettier-ignore
  return { index: i, passed: (t - from) / (end - from) };
}
