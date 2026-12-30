/**
 * Her as a skin of rubber: every point of the cage has weight, is tied to its neighbours by threads that give a little, resists being folded, and is drawn back
 * to where it belongs. What lies on her presses its own shape into it; what sticks to it pulls it along until the rubber lets go.
 * Threads and contacts are solved with XPBD ("XPBD: Position-Based Simulation of Compliant Constrained Dynamics", Macklin and others, 2016), sixty times a second.
 */
import * as THREE from "three";
import type { Lump } from "./lump";

/** Something that touches her, in her own space. */
export interface Body { /** Near enough to matter. */ on: boolean; x: number; y: number; z: number; qx: number; qy: number; qz: number; qw: number; size: number; shape: Lump; /** Rubber sticks to it. */ sticky: boolean; /** How far the rubber may be drawn before it lets go. */ grip: number } // prettier-ignore

const SUB = 3, H = 1 / 60 / SUB, CELL = 2, WAY = new THREE.Vector3(); // prettier-ignore

export class Rubber {
  readonly now: Float32Array;
  /** For every point: how much it is pressed, and how far its threads are drawn. */
  readonly strain: Float32Array;
  private readonly n: number;
  private readonly v: Float32Array;
  private readonly last: Float32Array;
  private readonly out: Float32Array;
  private readonly firm: Float32Array;
  private readonly soft: Float32Array;
  private readonly swell: Float32Array;
  private readonly thread: Uint16Array; private readonly length: Float32Array; // prettier-ignore
  private readonly fold: Uint16Array; private readonly width: Float32Array; // prettier-ignore
  private readonly count: Uint8Array;
  private readonly grid = new Map<number, number[]>();
  private readonly stuck: Int16Array; private readonly place: Float32Array; // prettier-ignore
  private readonly far: Float32Array;
  private readonly live: Uint8Array; private readonly list: Uint16Array; private readonly lt: Uint32Array; private readonly lf: Uint32Array; private readonly W: Float32Array; private readonly C: Float32Array; private readonly A: Float32Array; // prettier-ignore
  /** Which points were reckoned in the last step: the others are where they were. */
  readonly wide: Uint8Array;
  private readonly asleep: Uint8Array;
  private readonly seat: { x: number; y: number; z: number; qw: number; calm: number }[] = [];
  /** How many. */
  busy = 0;
  private held = -1;
  private awake = 0;
  private readonly goal = new THREE.Vector3();
  /** 0 at rest, about 1 at a strong pull; and which way she is pulled. */
  tension = 0;
  readonly lean = new THREE.Vector3();
  readonly grip = new THREE.Vector3(0, 0, -999);
  /** Where the film itself draws her, and how far. */
  readonly lead = { at: new THREE.Vector3(), pull: new THREE.Vector3(), reach: 11 };

  constructor(private readonly rest: Float32Array, faces: Uint16Array, info: Uint8Array) {
    const n = (this.n = rest.length / 3), f = (k: number): Float32Array => new Float32Array(n * k); // prettier-ignore
    this.now = rest.slice(); this.last = rest.slice(); this.v = f(3); this.out = f(3); this.firm = f(1); this.soft = f(1); this.swell = f(1); this.far = f(1); this.strain = f(2); this.place = f(3); this.count = new Uint8Array(n); this.stuck = new Int16Array(n).fill(-1); // prettier-ignore
    const edge = new Map<number, number[]>(), a: number[] = [], b: number[] = []; // prettier-ignore
    for (let i = 0; i < faces.length; i += 3) {
      const [p, q, r] = [faces[i], faces[i + 1], faces[i + 2]].map((x) => x * 3), ux = rest[q] - rest[p], uy = rest[q + 1] - rest[p + 1], uz = rest[q + 2] - rest[p + 2], wx = rest[r] - rest[p], wy = rest[r + 1] - rest[p + 1], wz = rest[r + 2] - rest[p + 2]; // prettier-ignore
      for (const k of [p, q, r]) { this.out[k] += uy * wz - uz * wy; this.out[k + 1] += uz * wx - ux * wz; this.out[k + 2] += ux * wy - uy * wx; } // prettier-ignore
      for (let k = 0; k < 3; k++) { const s = faces[i + k], t = faces[i + ((k + 1) % 3)], o = faces[i + ((k + 2) % 3)], key = Math.min(s, t) * 65536 + Math.max(s, t), e = edge.get(key); if (e) { if (e.length === 3) { b.push(e[2], o); e.push(o); } } else { edge.set(key, [s, t, o]); a.push(s, t); } } // prettier-ignore
    }
    const span = (l: number[]): Float32Array => Float32Array.from({ length: l.length / 2 }, (_, i) => Math.hypot(...[0, 1, 2].map((c) => rest[l[i * 2] * 3 + c] - rest[l[i * 2 + 1] * 3 + c]))); // prettier-ignore
    this.thread = Uint16Array.from(a); this.length = span(a); this.fold = Uint16Array.from(b); this.width = span(b); for (const x of a) this.count[x]++; // prettier-ignore
    this.live = new Uint8Array(n); this.asleep = new Uint8Array(n); this.wide = new Uint8Array(n); this.list = new Uint16Array(n); this.lt = new Uint32Array(a.length / 2); this.lf = new Uint32Array(b.length / 2); this.W = f(1); this.C = f(1); this.A = f(1); // prettier-ignore
    const round = (x: number, y: number, w: number, h: number): number => Math.exp(-((x / w) ** 4) - (y / h) ** 4);
    for (let i = 0; i < n; i++) {
      const k = i * 3, l = Math.hypot(this.out[k], this.out[k + 1], this.out[k + 2]) || 1, x = Math.abs(rest[k] + 0.42), y = rest[k + 1], z = rest[k + 2], part = Math.round((info[i * 4 + 2] / 255) * 5.1); // prettier-ignore
      for (let c = 0; c < 3; c++) this.out[k + c] /= l;
      // bone lies close under the sockets, the bridge of the nose and the rim; the cheeks, the lips and the brow are deep
      const bone = part > 1.5 ? 1 : Math.min(1, z < 0 ? 0.55 : 0) + round(x - 3.95, y - 20.5, 1.9, 1.5) * 0.8 + round(x, y - 20, 1.4, 3) * 0.7 + round(x, y - 14.2, 2.6, 1) * 0.35 + round(x - 5.7, y + 1.5, 3.4, 1.4) * 0.6; // prettier-ignore
      this.soft[i] = 1 - Math.min(1, bone); this.firm[i] = Math.min(1, bone); // prettier-ignore
      const key = this.key(rest[k], rest[k + 1], rest[k + 2]), g = this.grid.get(key); if (g) g.push(i); else this.grid.set(key, [i]); // prettier-ignore
    }
  }
  private key(x: number, y: number, z: number): number { return (Math.floor(x / CELL) + 64) * 65536 + (Math.floor(y / CELL) + 64) * 256 + Math.floor(z / CELL) + 64; } // prettier-ignore

  get holding(): boolean { return this.held >= 0; } // prettier-ignore
  /** Takes hold of the point nearest to `at` (her own space). */
  grab(at: THREE.Vector3): void {
    let best = Infinity; const p = this.now, r = this.rest; // prettier-ignore
    for (let i = 0; i < p.length; i += 3) { const d = (p[i] - at.x) ** 2 + (p[i + 1] - at.y) ** 2 + (p[i + 2] - at.z) ** 2; if (d < best) { best = d; this.held = i; } } // prettier-ignore
    for (let i = 0; i < this.n; i++) this.far[i] = Math.hypot(r[i * 3] - r[this.held], r[i * 3 + 1] - r[this.held + 1], r[i * 3 + 2] - r[this.held + 2]);
    this.goal.set(p[this.held], p[this.held + 1], p[this.held + 2]);
  }
  drag(to: THREE.Vector3): void {
    // the further she is pulled, the harder she holds: past thirty units the hand slides
    const o = this.rest, h = this.held; // prettier-ignore
    if (h < 0) return;
    this.goal.copy(to).sub(WAY.set(o[h], o[h + 1], o[h + 2]));
    const d = this.goal.length(); // prettier-ignore
    if (d > 0) this.goal.multiplyScalar((24 * Math.tanh(d / 24)) / d);
    this.goal.add(WAY);
  }
  release(): void { this.held = -1; } // prettier-ignore
  reset(): void {
    this.held = -1; this.awake = 0; this.now.set(this.rest); this.last.set(this.rest); this.v.fill(0); this.stuck.fill(-1); this.strain.fill(0); this.seat.length = 0; this.lead.pull.set(0, 0, 0); this.tension = 0; // prettier-ignore
  }

  /** One sixtieth of a second. `bodies` touch her; `shake` is how hard she is jolted, back and forth. Says whether anything moved. */
  step(bodies: readonly Body[] = [], shake = 0): boolean {
    const led = this.lead.pull.lengthSq() > 0.01; if (this.held >= 0 || led || bodies.some((b) => b.on) || shake > 0.01) this.awake = 240; // prettier-ignore
    else if (this.awake > 0) this.awake--;
    const { now: p, last: q, v, rest: o, n, out, firm, soft, swell, strain, stuck, place } = this; // prettier-ignore
    if (this.awake <= 0) { this.tension *= 0.9; return false; } // prettier-ignore
    // which points each body could reach, and how much rubber it pushes aside
    // a lump that has come to rest, and the rubber under it, sleep until it stirs
    const asleep = this.asleep, seat = this.seat; // prettier-ignore
    bodies.forEach((b, j) => {
      const m = (seat[j] ??= { x: 1e9, y: 0, z: 0, qw: 0, calm: 0 }), d = Math.abs(b.x - m.x) + Math.abs(b.y - m.y) + Math.abs(b.z - m.z) + 2 * Math.abs(b.qw - m.qw); // prettier-ignore
      if (!b.on || d > 0.12 || shake > 4) { m.x = b.x; m.y = b.y; m.z = b.z; m.qw = b.qw; m.calm = 0; } else m.calm++; // prettier-ignore
    });
    asleep.fill(0);
    const near: number[][] = bodies.map((b, j) => {
      if (!b.on) return [];
      const l: number[] = [], R = b.size * 1.75, c = (a: number): number => Math.floor(a / CELL); // prettier-ignore
      for (let x = c(b.x - R); x <= c(b.x + R); x++) for (let y = c(b.y - R); y <= c(b.y + R); y++) for (let z = c(b.z - R); z <= c(b.z + R); z++) { const g = this.grid.get((x + 64) * 65536 + (y + 64) * 256 + z + 64); if (g) for (const i of g) l.push(i); } // prettier-ignore
      if (seat[j].calm > 10) { for (const i of l) asleep[i] = 1; return []; } // prettier-ignore
      return l;
    });
    swell.fill(0);
    bodies.forEach((b, j) => {
      let gone = 0, ring = 0; const R = b.size; // prettier-ignore
      for (const i of near[j]) { const k = i * 3, d = Math.hypot(o[k] - b.x, o[k + 1] - b.y, o[k + 2] - b.z) / R; if (d < 1.15) gone += Math.max(0, -((p[k] - o[k]) * out[k] + (p[k + 1] - o[k + 1]) * out[k + 1] + (p[k + 2] - o[k + 2]) * out[k + 2])); else if (d < 1.9) ring += soft[i]; } // prettier-ignore
      if (gone > 0 && ring > 3) { const up = Math.min(0.45 * R, (gone / ring) * 0.85); for (const i of near[j]) { const k = i * 3, d = Math.hypot(o[k] - b.x, o[k + 1] - b.y, o[k + 2] - b.z) / R; if (d >= 1.15 && d < 1.9) swell[i] = Math.max(swell[i], up * Math.sin(((d - 1.15) / 0.75) * Math.PI) ** 0.8); } } // prettier-ignore
    });
    // only what moves, what is touched, and what hangs on it is reckoned
    const live = this.live, wide = this.wide; let m = 0; // prettier-ignore
    for (let i = 0; i < n; i++) { const k = i * 3; live[i] = shake > 4 || (!asleep[i] && Math.abs(v[k]) + Math.abs(v[k + 1]) + Math.abs(v[k + 2]) > 0.55) ? 1 : 0; } // prettier-ignore
    for (const l of near) for (const i of l) live[i] = 1;
    if (this.held >= 0) for (let i = 0; i < n; i++) if (this.far[i] < 9) live[i] = 1; // prettier-ignore
    if (led) { const g = this.lead; for (let i = 0; i < n; i++) if (Math.hypot(o[i * 3] - g.at.x, o[i * 3 + 1] - g.at.y, o[i * 3 + 2] - g.at.z) < g.reach) live[i] = 1; } // prettier-ignore
    wide.set(live); const T = this.thread, F = this.fold; // prettier-ignore
    for (let e = 0; e < T.length; e += 2) if (live[T[e]] | live[T[e + 1]]) wide[T[e]] = wide[T[e + 1]] = 1;
    const list = this.list; for (let i = 0; i < n; i++) if (wide[i]) list[m++] = i; // prettier-ignore
    let nt = 0, nf = 0; const lt = this.lt, lf = this.lf; // prettier-ignore
    for (let e = 0; e < this.length.length; e++) if (wide[T[e * 2]] & wide[T[e * 2 + 1]]) lt[nt++] = e;
    for (let e = 0; e < this.width.length; e++) if (wide[F[e * 2]] & wide[F[e * 2 + 1]]) lf[nf++] = e;
    this.busy = m; for (let i = 0; i < n; i++) if (!wide[i]) v[i * 3] = v[i * 3 + 1] = v[i * 3 + 2] = 0; // prettier-ignore
    const calm = this.held < 0 && !led && !bodies.some((b) => b.on) ? Math.max(0, 200 - this.awake) / 10 : 0, loose = 120 * (1 + calm), damp = 6.5, grain = 9e-5 / (H * H), crease = 1.4e-3 / (H * H), W = this.W, C = this.C, A = this.A; // prettier-ignore
    for (let u = 0; u < m; u++) { const i = list[u]; W[i] = loose + firm[i] * 5200; C[i] = Math.exp(-(damp + firm[i] * 60 + 34 * Math.min(1, strain[i * 2 + 1])) * H); A[i] = shake > 0 ? shake * soft[i] * (0.65 + 0.35 * Math.sin(o[i * 3 + 1] * 0.4)) : 0; strain[i * 2] *= 0.82; } // prettier-ignore
    for (let s = 0; s < SUB; s++) {
      for (let u = 0; u < m; u++) {
        const i = list[u], k = i * 3, w = W[i], c = C[i], b = swell[i] * soft[i], a = A[i], f = 1 / (1 + w * H * H), x = p[k], y = p[k + 1], z = p[k + 2]; q[k] = x; q[k + 1] = y; q[k + 2] = z; // prettier-ignore
        p[k] = x + (v[k] * c + H * w * (o[k] + out[k] * b - x)) * f * H; p[k + 1] = y + (v[k + 1] * c + H * (w * (o[k + 1] + out[k + 1] * b - y) + a * 0.35)) * f * H; p[k + 2] = z + (v[k + 2] * c + H * (w * (o[k + 2] + out[k + 2] * b - z) + a)) * f * H; // prettier-ignore
      }
      this.tie(T, this.length, lt, nt, grain, 1); if (s === 1) this.tie(F, this.width, lf, nf, crease * 0.6, 0); // prettier-ignore
      if (led) { const g = this.lead, R = g.reach * g.reach; for (let u = 0; u < m; u++) { const i = list[u], k = i * 3, x = o[k] - g.at.x, y = o[k + 1] - g.at.y, z = o[k + 2] - g.at.z, e = 1 - (x * x + y * y + z * z) / R; if (e <= 0) continue; const f = e * e * 0.35; p[k] += (o[k] + g.pull.x * e - p[k]) * f; p[k + 1] += (o[k + 1] + g.pull.y * e - p[k + 1]) * f; p[k + 2] += (o[k + 2] + g.pull.z * e - p[k + 2]) * f; } } // prettier-ignore
      if (this.held >= 0) {
        const h = this.held, dx = this.goal.x - p[h], dy = this.goal.y - p[h + 1], dz = this.goal.z - p[h + 2]; // prettier-ignore
        for (let i = 0; i < n; i++) if (this.far[i] < 7) { const w = 1 - this.far[i] / 7, e = w * w * (3 - 2 * w) * 0.5; p[i * 3] += dx * e; p[i * 3 + 1] += dy * e; p[i * 3 + 2] += dz * e; } // prettier-ignore
      }
      for (let j = 0; j < bodies.length; j++) {
        const b = bodies[j], S = b.size, x0 = -b.qx, y0 = -b.qy, z0 = -b.qz, w0 = b.qw; // prettier-ignore
        for (const i of near[j]) {
          const k = i * 3, x = p[k] - b.x, y = p[k + 1] - b.y, z = p[k + 2] - b.z, l = Math.hypot(x, y, z); // prettier-ignore
          if (l > S * 1.6 || l < 1e-6) continue;
          const tx = 2 * (y0 * z - z0 * y), ty = 2 * (z0 * x - x0 * z), tz = 2 * (x0 * y - y0 * x), X = x + w0 * tx + y0 * tz - z0 * ty, Y = y + w0 * ty + z0 * tx - x0 * tz, Z = z + w0 * tz + x0 * ty - y0 * tx, r = b.shape.radius(X / l, Y / l, Z / l) * S; // prettier-ignore
          if (l > r) continue;
          // out of the iron, down towards the bone
          const face = (x * out[k] + y * out[k + 1] + z * out[k + 2]) / l, e = Math.min(S, (r - l) / Math.max(0.4, -face)); if (face > 0.5) continue; // prettier-ignore
          p[k] -= out[k] * e; p[k + 1] -= out[k + 1] * e; p[k + 2] -= out[k + 2] * e; strain[i * 2] = Math.min(1, strain[i * 2] + 0.12); // prettier-ignore
          if (b.sticky && stuck[i] < 0 && firm[i] < 0.7) { stuck[i] = j; const g = r / l; place[k] = X * g; place[k + 1] = Y * g; place[k + 2] = Z * g; } // prettier-ignore
        }
      }
      for (let u = 0; u < m; u++) {
        const i = list[u], j = stuck[i]; if (j < 0) continue; // prettier-ignore
        const b = bodies[j], k = i * 3; if (!b || !b.on || !b.sticky) { stuck[i] = -1; continue; } // prettier-ignore
        const x = place[k], y = place[k + 1], z = place[k + 2], tx = 2 * (b.qy * z - b.qz * y), ty = 2 * (b.qz * x - b.qx * z), tz = 2 * (b.qx * y - b.qy * x), X = b.x + x + b.qw * tx + b.qy * tz - b.qz * ty, Y = b.y + y + b.qw * ty + b.qz * tx - b.qx * tz, Z = b.z + z + b.qw * tz + b.qx * ty - b.qy * tx; // prettier-ignore
        if (Math.hypot(X - o[k], Y - o[k + 1], Z - o[k + 2]) > b.grip || Math.hypot(X - p[k], Y - p[k + 1], Z - p[k + 2]) > b.grip * 0.5) { stuck[i] = -1; continue; } // prettier-ignore
        p[k] += (X - p[k]) * 0.6; p[k + 1] += (Y - p[k + 1]) * 0.6; p[k + 2] += (Z - p[k + 2]) * 0.6; // prettier-ignore
      }
      // there is bone under it: what springs back does not fall through
      for (let u = 0; u < m; u++) { const i = list[u], k = i * 3, x = p[k] - o[k], y = p[k + 1] - o[k + 1], z = p[k + 2] - o[k + 2], d = x * out[k] + y * out[k + 1] + z * out[k + 2] + (strain[i * 2] > 0.04 ? 4.5 : 0.7 + 0.5 * soft[i]); if (d < 0) { p[k] -= out[k] * d; p[k + 1] -= out[k + 1] * d; p[k + 2] -= out[k + 2] * d; } } // prettier-ignore
      for (let u = 0; u < m; u++) { const k = list[u] * 3; for (let d = k; d < k + 3; d++) { const e = (p[d] - q[d]) / H; v[d] = e > 120 ? 120 : e < -120 ? -120 : e; } } // prettier-ignore
    }
    for (let i = 0; i < n; i++) strain[i * 2 + 1] = 0;
    for (let u = 0; u < nt; u++) { const e = lt[u], i = T[e * 2], j = T[e * 2 + 1], a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z) / this.length[e] - 1; if (d > 0) { strain[i * 2 + 1] += d / this.count[i]; strain[j * 2 + 1] += d / this.count[j]; } } // prettier-ignore
    const h = this.held;
    if (h >= 0) { this.lean.set(p[h] - o[h], p[h + 1] - o[h + 1], p[h + 2] - o[h + 2]); this.grip.set(p[h], p[h + 1], p[h + 2]); this.tension += (Math.min(1.4, this.lean.length() / 30) - this.tension) * 0.25; } // prettier-ignore
    else { this.lean.multiplyScalar(0.9); this.tension *= 0.9; } // prettier-ignore
    return true;
  }
  private tie(pairs: Uint16Array, length: Float32Array, list: Uint32Array, many: number, give: number, hard: number): void {
    const p = this.now, firm = this.firm; // prettier-ignore
    for (let u = 0; u < many; u++) {
      const e = list[u], i = pairs[e * 2], j = pairs[e * 2 + 1], a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z), L = length[e]; if (d < 1e-9 || L < 1e-9) continue; // prettier-ignore
      const wi = 1 - 0.95 * firm[i], wj = 1 - 0.95 * firm[j], over = hard && d > L * 1.9 ? 0.15 : 1, s = (d - L) / (d * (wi + wj + (give * over) / (L * L))), si = s * wi, sj = s * wj; // drawn to twice its length it hardly gives any more // prettier-ignore
      p[a] += x * si; p[a + 1] += y * si; p[a + 2] += z * si; p[b] -= x * sj; p[b + 1] -= y * sj; p[b + 2] -= z * sj; // prettier-ignore
    }
  }
}
