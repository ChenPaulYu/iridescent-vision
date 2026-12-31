/**
 * The score: when everything happens, in seconds of the song. Frozen on 2026-12-29 from the first release;
 * tests/score.test.ts holds a second copy, so a cue cannot drift unnoticed. Pictures are functions of these times.
 */
export const CUE = {
  /** The seed is touched: song, forest and the soft mask begin. */
  begin: 0,
  /** Two seconds of gathering light before the first change. */
  gather: 27.5,
  /** Flash. The magnet dies and the stone goes soft: rubber. */
  soften: 29.5,
  /** "Can you see the light": the eye closes and snaps open. */
  light: 45,
  /** She is pulled upward. */
  surge: 64,
  /** The picture snaps to black in the middle of the climb. */
  black: 65.3,
  /** She is glass. */
  glass: 67.5,
  /** The light in the hand returns. */
  handLight: 69.8,
  shake: 98.4,
  /** All at once she is still; the mask leaves her, towards us. */
  flake: 113.5,
  shakeAgain: 120,
  rise: 124,
  turn: 127,
  /** The stone chamber: long after the last note, when her face of letters is whole. The song is over by then. */
  chamber: 136.6,
} as const;

/** The magnet lets go of the iron and draws it back, without a click: five times, as in the first release, evenly over its age and on the beat. */
export const RELEASE = [3.849, 9.519, 15.188, 20.857, 26.526] as const;

/** For a tenth of a second the light behind her goes out. */
export const BLINK = [98.4, 100.25, 102.1, 103.95, 120, 120.8, 121.6, 122.4, 124] as const;
export const BLINK_LENGTH = 0.1;

/** Where the arrangement turns inside an age: the magnet tightens twice; the voice says its last "light"; the groove comes in under the glass, and draws back. */
export const TURN = { tight: 15.1, tighter: 22.7, melt: 25.4, strain: 52.9, last: 59.7, groove: 83.2, withdraw: 97.0 } as const;
/** How near the lens stands, as a part of its distance: it only ever goes straight in, and starts afresh where the picture is white, black or changes. */
export const NEAR: readonly (readonly [number, number])[] = [[11.7, 1], [16.9, 0.87], [22.7, 0.87], [28.5, 0.79], [29.49, 0.79], [29.52, 1], [46, 1], [52.9, 0.94], [58.7, 0.86], [63.8, 0.84], [65.4, 0.84], [65.6, 1], [83.18, 1], [83.75, 0.86], [97, 0.80], [98.39, 0.80], [98.5, 0.88], [111.5, 0.78], [113.45, 0.78], [113.5, 1]];

export const SONG_LENGTH = 128.52;

export const clamp = (x: number, a = 0, b = 1): number => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (x: number): number => { const t = clamp(x); return t * t * (3 - 2 * t); }; // prettier-ignore
/** 0 before `at`, 1 after `at + length`, eased. */
export const ramp = (t: number, at: number, length: number): number => smooth((t - at) / length);
/** Rises at once at `at` and falls away: 1 to 0 over `length`. */
export const decay = (t: number, at: number, length: number): number => (t < at ? 0 : (1 - clamp((t - at) / length)) ** 2);
/** Keyframes `[time, value]` with eased steps between them. */
export function keys(t: number, k: readonly (readonly [number, number])[]): number {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], smooth((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
  return k[k.length - 1][1];
}

/** She has seen the light: the bass strikes from there to where the drums fall silent. The light grows in her with every one of them. */
export const LIGHTS = [47.29, 49.17, 51.08, 52.98, 54.86, 56.74, 58.65] as const;
/** How full of light she is, 0 to 1: it gathers, is fullest at the last strike, and has gone when she is drawn upward. */
export const rapture = (t: number): number => keys(t, [[45.4, 0], [47.3, 0.3], [52.9, 0.58], [58.65, 1], [60.4, 0.8], [63.2, 0]]);
/** The strikes themselves: up at once, and slowly down, each stronger than the one before. */
export const throb = (t: number): number => LIGHTS.reduce((s, at, i) => { const e = t - at; return e < 0 ? s : Math.max(s, (0.4 + 0.1 * i) * (1 - Math.exp(-22 * e)) * Math.exp(-2.3 * e)); }, 0); // prettier-ignore
