/**
 * Her as a body of rubber, as in the first release: every point is drawn back to its place, neighbours keep their distance, and a hand that takes hold of one
 * point takes the whole region round it along. The figures are those of the first release, one step for every sixtieth of a second.
 */
import * as THREE from "three";

/** How strongly she returns; how much speed is kept on the way out and on the way back; how far a hand reaches, and how fast its hold fades with distance. */
const BACK = 1.36, OUT = 0.97, HOME = 0.5, REACH = 25, FADE = 0.04; // prettier-ignore

/** A place where she has been hung up: which point, how much of its way every other point goes, and where it hangs (her own space). */
export interface Hook { point: number; hold: Float32Array; at: THREE.Vector3; /** When it was hung up, on the clock of the hooks. */ since: number } // prettier-ignore

export class Rubber {
  readonly hooks: Hook[] = [];
  /** The clock of the hooks. */
  private strain = 0;
  /** When a hand last did something to her, on the same clock. */
  private stirred = 0;
  /** She hangs, nobody holds her, and she has come to rest but for a slow breath. */
  get settled(): boolean { return this.hooks.length > 0 && this.held < 0 && this.strain - this.stirred > 1.8; } // prettier-ignore
  /** How far the hooks stretch her, each 0 to 1, together. */
  get hung(): number { let s = 0; for (const k of this.hooks) s += Math.min(1, Math.hypot(k.at.x - this.rest[k.point], k.at.y - this.rest[k.point + 1], k.at.z - this.rest[k.point + 2]) / 30); return s; } // prettier-ignore
  private firm(): Float32Array { const h = new Float32Array(this.n); for (let i = 0; i < h.length; i++) h[i] = Math.max(0, (this.hold[i] - 0.42) / 0.58); return h; } // prettier-ignore
  /** Leaves what the hand holds hanging where it is. */
  hang(): void {
    if (this.held < 0) return;
    this.hooks.push({ point: this.held, hold: this.firm(), at: this.goal.clone(), since: this.strain }); this.held = -1; this.near = null; this.stirred = this.strain; // prettier-ignore
  }
  /** Takes the hook nearest to `at` back into the hand, if there is one within `reach` across the picture. */
  unhook(at: THREE.Vector3, reach: number): boolean {
    let best = reach, i = -1; this.hooks.forEach((k, j) => { const d = Math.hypot(k.at.x - at.x, k.at.y - at.y); if (d < best) { best = d; i = j; } }); if (i < 0) return false; // prettier-ignore
    this.near = null; this.stirred = this.strain; const [k] = this.hooks.splice(i, 1), r = this.rest, h = k.point; this.held = h; for (let i = 0; i < this.n; i++) { const d = Math.hypot(r[i * 3] - r[h], r[i * 3 + 1] - r[h + 1], r[i * 3 + 2] - r[h + 2]); this.hold[i] = d < REACH ? Math.max(0, 1 - FADE * d) : 0; } this.goal.copy(k.at); this.grip.set(r[h], r[h + 1], r[h + 2]); return true; // prettier-ignore
  }
  /** Lets the oldest hook go. */
  drop(): boolean { this.stirred = this.strain; return this.hooks.shift() !== undefined; } // prettier-ignore
  readonly now: Float32Array;
  private readonly last: Float32Array;
  private readonly n: number;
  private readonly thread: Uint16Array;
  private readonly length: Float32Array;
  /** How much of the hand's way each point goes. */
  private readonly hold: Float32Array;
  private held = -1;
  /** Which points are away from their place or move; a thread between two others has nothing to do. */
  private readonly busy: Uint8Array;
  /** The points that the hand or a hook has any hold on; null when that has changed. */
  private near: Uint16Array | null = null;
  /** Steps for which she still swings. */
  private awake = 0;
  private readonly goal = new THREE.Vector3();
  /** 0 at rest, 1 at a strong pull; which way she is pulled; and where. */
  tension = 0;
  readonly lean = new THREE.Vector3();
  readonly grip = new THREE.Vector3(0, 0, -999);

  constructor(private readonly rest: Float32Array, faces: Uint16Array) {
    this.n = rest.length / 3; this.now = rest.slice(); this.last = rest.slice(); this.hold = new Float32Array(this.n); this.busy = new Uint8Array(rest.length); // prettier-ignore
    const seen = new Set<number>(), a: number[] = [];
    for (let i = 0; i < faces.length; i += 3) for (let k = 0; k < 3; k++) { const s = faces[i + k], t = faces[i + ((k + 1) % 3)], key = Math.min(s, t) * 65536 + Math.max(s, t); if (!seen.has(key)) { seen.add(key); a.push(s, t); } } // prettier-ignore
    this.thread = Uint16Array.from(a, (x) => x * 3);
    this.length = Float32Array.from({ length: a.length / 2 }, (_, i) => Math.hypot(...[0, 1, 2].map((c) => rest[a[i * 2] * 3 + c] - rest[a[i * 2 + 1] * 3 + c])));
  }
  /** She is held, hangs somewhere or still swings. */
  get stirs(): boolean { return this.awake > 0; } // prettier-ignore
  get holding(): boolean { return this.held >= 0; } // prettier-ignore
  /** Takes hold of the point nearest to `at` (her own space). */
  grab(at: THREE.Vector3): void {
    let best = Infinity; const p = this.now, r = this.rest; // prettier-ignore
    for (let i = 0; i < p.length; i += 3) { const d = (p[i] - at.x) ** 2 + (p[i + 1] - at.y) ** 2 + (p[i + 2] - at.z) ** 2; if (d < best) { best = d; this.held = i; } } // prettier-ignore
    const h = this.held; this.near = null;
    for (let i = 0; i < this.n; i++) { const d = Math.hypot(r[i * 3] - r[h], r[i * 3 + 1] - r[h + 1], r[i * 3 + 2] - r[h + 2]); this.hold[i] = d < REACH ? Math.max(0, 1 - FADE * d) : 0; } // prettier-ignore
    this.grip.set(r[h], r[h + 1], r[h + 2]); this.goal.set(p[h], p[h + 1], p[h + 2]); // prettier-ignore
  }
  drag(to: THREE.Vector3): void { this.goal.copy(to); } // prettier-ignore
  release(): void { this.held = -1; } // prettier-ignore
  reset(): void {
    this.hooks.length = 0;
    this.held = -1; this.awake = 0; this.now.set(this.rest); this.last.set(this.rest); this.tension = 0; this.lean.set(0, 0, 0); // prettier-ignore
  }
  /** The hand and all hooks at once: where two of them want the same point, it goes between them. */
  private stretch(pace: number): void {
    this.strain += pace / 120; // twice a step
    const { now: p, rest: r, n } = this, all = this.held >= 0 ? [...this.hooks, { point: this.held, hold: this.hold, at: this.goal }] : this.hooks, d = all.map((k, i) => { // what holds her gives way until both pull alike, and she goes on working against it
      const e = i < this.hooks.length ? Math.max(0, this.strain - this.hooks[i].since - 0.42) : 0, g = i < this.hooks.length ? 1 - 0.13 * (1 - Math.exp(-6 * e) * Math.cos(11 * e)) + 0.022 * Math.sin(this.strain * 1.35 + i * 1.9) : 1, h = k.point; // prettier-ignore
      return [r[h] + (k.at.x - r[h]) * g - p[h], r[h + 1] + (k.at.y - r[h + 1]) * g - p[h + 1], r[h + 2] + (k.at.z - r[h + 2]) * g - p[h + 2]];
    }); // prettier-ignore
    if (!this.near) { const on = new Uint16Array(n); let m = 0; for (let i = 0; i < n; i++) for (let j = 0; j < all.length; j++) if (all[j].hold[i] > 0) { on[m++] = i; break; } this.near = on.subarray(0, m); } // prettier-ignore
    for (const i of this.near) {
      const k = i * 3; this.busy[k] = 1; let x = 0, y = 0, z = 0, s = 0, sq = 0; for (let j = 0; j < all.length; j++) { const w = all[j].hold[i]; if (w > 0) { const q = w * w * w; x += d[j][0] * w * q; y += d[j][1] * w * q; z += d[j][2] * w * q; s += q; sq++; } } // prettier-ignore
      if (sq && s > 1e-6) { p[k] += x / s; p[k + 1] += y / s; p[k + 2] += z / s; } // prettier-ignore
    }
  }
  /** One sixtieth of a second; the breath of the hooks may go on by `pace` of them. Says whether anything moved. */
  step(pace = 1): boolean {
    const { now: p, last: q, rest: o, n, thread, length, hold, busy, held: h } = this; // prettier-ignore
    if (h >= 0 || this.hooks.length) this.awake = 150; else if (this.awake > 0) this.awake--; // prettier-ignore
    if (this.awake <= 0) { if (this.tension > 0) { this.reset(); return true; } return false; } // prettier-ignore
    for (let k = 0; k < n * 3; k += 3) {
      const x = p[k], y = p[k + 1], z = p[k + 2], dx = o[k] - x, dy = o[k + 1] - y, dz = o[k + 2] - z; // prettier-ignore
      const away = dx * dx + dy * dy + dz * dz; busy[k] = away > 1e-7 || (x - q[k]) ** 2 + (y - q[k + 1]) ** 2 + (z - q[k + 2]) ** 2 > 1e-7 ? 1 : 0; // prettier-ignore
      const keep = away < (o[k] - q[k]) ** 2 + (o[k + 1] - q[k + 1]) ** 2 + (o[k + 2] - q[k + 2]) ** 2 ? HOME : OUT;
      p[k] += (x - q[k]) * keep + dx * BACK; p[k + 1] += (y - q[k + 1]) * keep + dy * BACK; p[k + 2] += (z - q[k + 2]) * keep + dz * BACK; // prettier-ignore
      q[k] = x; q[k + 1] = y; q[k + 2] = z; // prettier-ignore
    }
    for (let pass = 0; pass < 2; pass++) {
      if (this.hooks.length) this.stretch(pace);
      else if (h >= 0) { const x = this.goal.x - p[h], y = this.goal.y - p[h + 1], z = this.goal.z - p[h + 2]; for (let i = 0, k = 0; i < n; i++, k += 3) { const w = hold[i]; if (w > 0) { busy[k] = 1; p[k] += x * w; p[k + 1] += y * w; p[k + 2] += z * w; } } } // prettier-ignore
      for (let j = 0, m = length.length; j < m; j++) {
        const e = pass ? m - 1 - j : j, a = thread[e * 2], b = thread[e * 2 + 1]; if (!(busy[a] | busy[b])) continue; // prettier-ignore
        const x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], l = Math.sqrt(x * x + y * y + z * z); // prettier-ignore
        if (l === 0) continue;
        const s = 0.5 * (1 - length[e] / l); p[a] += x * s; p[a + 1] += y * s; p[a + 2] += z * s; p[b] -= x * s; p[b + 1] -= y * s; p[b + 2] -= z * s; // prettier-ignore
      }
    }
    if (h >= 0) this.lean.set(p[h] - o[h], p[h + 1] - o[h + 1], p[h + 2] - o[h + 2]); else this.lean.multiplyScalar(0.8); // prettier-ignore
    this.tension = Math.min(1, this.lean.length() / 30);
    return true;
  }
}
