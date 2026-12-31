/**
 * The glass over her head. It is broken in advance into pieces that nobody sees: neighbours are joined by bonds, each with its own flaw, and all are held to the
 * head beneath. A blow lands on one point; the pieces there take its impulse, and whatever is strained beyond its strength lets go. What is loose keeps its
 * plates, stays behind when the head is knocked away, turns, and drifts back only weakly; what is thrown hard enough falls into the water.
 */
import * as THREE from "three";
import { random } from "./ball";

/** Seconds from the burst until the pieces fall. */
export const HANG = 1;
/** How hard one blow of the visitor is on the glass around the place where it lands; how many of them one place bears, about; and how much still sits on her when the rest bursts. */
const WEAR = 0.5, TOUGH = 9, BARE = 0.66; // prettier-ignore
const SUB = 8, H = 1 / 60 / SUB, NEAR = 12; // prettier-ignore
export interface Knock { at: number; /** Where it lands (her own space). */ on: readonly [number, number, number]; /** The way it pushes, as speed. */ push: readonly [number, number, number]; reach: number; /** Nothing holds on after this one. */ all?: boolean } // prettier-ignore
export interface Frame { x: number; y: number; z: number; q: THREE.Quaternion } // prettier-ignore

export interface Body { position: Float32Array; normal: Float32Array; info: Uint8Array; index: Uint32Array }
/** Cuts her glass into `n` pieces: where they lie, which triangles belong to them and how far they touch. */
export function* cut(body: Body, knocks: readonly Knock[], n = 130) {
  const R = random(11), P = body.position, V = P.length / 3; // prettier-ignore
  // seeds of the pieces: spread over the glass, closer together where a blow will land
  const pick: number[] = [], best = new Float32Array(V).fill(1e9), dense = (i: number): number => { let d = 1; for (const k of knocks) d = Math.min(d, 0.52 + 0.48 * Math.min(1, Math.hypot(P[i * 3] - k.on[0], P[i * 3 + 1] - k.on[1], P[i * 3 + 2] - k.on[2]) / 13)); return d; }, scale = new Float32Array(V); // prettier-ignore
  for (let i = 0; i < V; i++) scale[i] = (0.75 + 0.5 * R()) / dense(i);
  for (let at = 7, k = 0; k < n; k++) { yield; pick.push(at); let far = -1, next = 0; for (let i = 0; i < V; i++) { const d = Math.hypot(P[i * 3] - P[at * 3], P[i * 3 + 1] - P[at * 3 + 1], P[i * 3 + 2] - P[at * 3 + 2]); if (d < best[i]) best[i] = d; const e = best[i] * scale[i]; if (e > far) { far = e; next = i; } } at = next; } // prettier-ignore
  const S = Float64Array.from(pick.flatMap((i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]])), dist = (i: number, k: number): number => Math.hypot(P[i * 3] - S[k * 3], P[i * 3 + 1] - S[k * 3 + 1], P[i * 3 + 2] - S[k * 3 + 2]); // prettier-ignore
  // every triangle goes to each piece that may own a part of it; the picture cuts them exactly
  const near: number[][] = [], id = new Map<number, number>(), pos: number[] = [], nor: number[] = [], inf: number[] = [], own: number[] = [], idx: number[] = [], home = new Int16Array(V), touch = new Map<number, [number, number, number, number]>(); // prettier-ignore
  for (let i = 0; i < V; i++) { if (i % 256 === 0) yield; let a = 1e9, o = 0; const ds = new Float32Array(n); for (let k = 0; k < n; k++) { ds[k] = dist(i, k); if (ds[k] < a) { a = ds[k]; o = k; } } home[i] = o; const l: number[] = []; for (let k = 0; k < n; k++) if (ds[k] < a + 1.7) l.push(k); near.push(l); } // prettier-ignore
  const vert = (i: number, k: number): number => { const key = i * 256 + k; let j = id.get(key); if (j === undefined) { j = pos.length / 3; id.set(key, j); for (let c = 0; c < 3; c++) { pos.push(P[i * 3 + c]); nor.push(body.normal[i * 3 + c]); } for (let c = 0; c < 4; c++) inf.push(body.info[i * 4 + c]); own.push(k); } return j; }; // prettier-ignore
  const area = new Float64Array(n), sum = new Float64Array(n * 3); // prettier-ignore
  for (let f = 0; f < body.index.length; f += 3) {
    if (f % 1536 === 0) yield;
    const [a, b, c] = [body.index[f], body.index[f + 1], body.index[f + 2]], set = new Set([...near[a], ...near[b], ...near[c]]); // prettier-ignore
    for (const k of set) idx.push(vert(a, k), vert(b, k), vert(c, k));
    const o = home[a]; area[o]++; for (let d = 0; d < 3; d++) sum[o * 3 + d] += P[a * 3 + d]; // prettier-ignore
    for (const [s, t] of [[a, b], [b, c], [c, a]]) { const u = Math.min(home[s], home[t]), w = Math.max(home[s], home[t]); if (u !== w) { const e = touch.get(u * 256 + w) ?? [0, 0, 0, 0]; e[0]++; for (let d = 0; d < 3; d++) e[d + 1] += (P[s * 3 + d] + P[t * 3 + d]) / 2; touch.set(u * 256 + w, e); } } // prettier-ignore
  }
  return { R, S, pos, nor, inf, own, idx, area, sum, touch, n };
}
type Cut = ReturnType<typeof cut> extends Generator<void, infer T> ? T : never;

export class Shell {
  readonly geometry = new THREE.BufferGeometry();
  readonly count: number;
  /** Place and turn of every piece in her space, two texels each. */
  readonly pieces: THREE.DataTexture;
  /** For every piece its middle and size, then its neighbours: which, and whether the bond is broken. */
  readonly map: THREE.DataTexture;
  private readonly c: Float64Array; private readonly r: Float64Array; private readonly mass: Float64Array; // prettier-ignore
  private readonly p: Float64Array; private readonly q: Float64Array; private readonly v: Float64Array; private readonly w: Float64Array; private readonly p0: Float64Array; private readonly q0: Float64Array; // prettier-ignore
  private readonly pair: Int16Array; private readonly mid: Float64Array; private readonly force: Float64Array; private readonly whole: Uint8Array; // prettier-ignore
  private readonly held: Uint8Array; private readonly grip: Float64Array; private readonly lost: Uint8Array; private readonly slot: Int32Array; // prettier-ignore
  clock: number;
  /** When and where a piece went into the water, and how big it was. */
  readonly splashes: [number, number, number, number][] = [];
  /** What the visitor has struck: remembered until the song is wound back. */
  private readonly struck: Knock[] = [];
  /** Which pieces the visitor has knocked loose: they do not hover, they fall. */
  private readonly free: Uint8Array;
  /** After a blow of the visitor: how many pieces have come off. */
  onBreak: (pieces: number) => void = () => {};
  /** A piece that the visitor knocked off reaches the water. */
  onSplash: (size: number) => void = () => {};
  private listen = -1;
  /** A blow of the visitor first only cracks her. The cracks run out from where it landed, further with every blow, and what has been struck often enough falls. */
  /** What every bond has had to bear, the cracks that are still running (which bond, and when), and all blows so far. */
  private worn!: Float64Array; private readonly running: [number, number][] = []; private readonly blows: THREE.Vector3[] = []; // prettier-ignore
  /** When all of it burst at once, in seconds of the song; -1 before. Then it flies apart, hangs in the air, and falls. */
  burstAt = -1;
  onBurst: () => void = () => {};
  /** What nobody has broken by then breaks by itself. */
  ends = Infinity;
  /** Cracks that come with the song, without a blow: when, where, how far. */
  hairlines: readonly (readonly [number, number, number, number, number])[] = []; private drawn = 0; // prettier-ignore
  /** All that is left goes at once. */
  burst(on = new THREE.Vector3(0, 3, 9)): void {
    if (this.burstAt >= 0 || this.left === 0) return;
    this.struck.push({ at: this.clock + 1e-3, on: [on.x, on.y, on.z], push: [0, 14, 92], reach: 60, all: true }); this.burstAt = this.clock; if (this.now - this.clock < 0.3) this.onBurst(); // opened at a later second it has been heard already // prettier-ignore
  }
  /** The time in which the pieces live: for a second after the burst it all but stands still. */
  private slowed(t: number): number { const e = t - this.burstAt; return this.burstAt < 0 || e < 0.13 ? t : this.burstAt + (e < HANG ? 0.13 + (e - 0.13) * 0.09 : 0.13 + (HANG - 0.13) * 0.09 + e - HANG); } // prettier-ignore
  /** How near the place of the last blow is to falling, 0 to 1. */
  strained = 0;
  private readonly head = new THREE.Matrix4(); private readonly turn = new THREE.Quaternion(); // prettier-ignore

  constructor({ R, S, pos, nor, inf, own, idx, area, sum, touch, n }: Cut, private readonly begin: number, private readonly knocks: readonly Knock[], private readonly pose: (t: number) => Frame, private readonly water: number) {
    this.count = n;
    const g = this.geometry; g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aRest", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("aInfo", new THREE.BufferAttribute(Uint8Array.from(inf), 4, true)); g.setAttribute("aShard", new THREE.Float32BufferAttribute(own, 1)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 120); // prettier-ignore
    const f = (k: number): Float64Array => new Float64Array(n * k), bonds = [...touch.entries()].filter(([, e]) => e[0] > 3); // prettier-ignore
    this.c = f(3); this.r = f(1); this.mass = f(1); this.p = f(3); this.q = f(4); this.v = f(3); this.w = f(3); this.p0 = f(3); this.q0 = f(4); this.held = new Uint8Array(n); this.grip = f(1); this.lost = new Uint8Array(n); this.free = new Uint8Array(n); // prettier-ignore
    for (let k = 0; k < n; k++) { const a = Math.max(1, area[k]); for (let d = 0; d < 3; d++) this.c[k * 3 + d] = area[k] ? sum[k * 3 + d] / a : S[k * 3 + d]; this.r[k] = Math.max(0.6, Math.sqrt(a * 0.055)); this.mass[k] = Math.max(0.15, a / 550); } // prettier-ignore
    this.pair = new Int16Array(bonds.length * 2); this.mid = new Float64Array(bonds.length * 3); this.force = new Float64Array(bonds.length); this.whole = new Uint8Array(bonds.length); this.slot = new Int32Array(bonds.length * 2).fill(-1); // prettier-ignore
    const W = NEAR + 1, m = new Float32Array(W * n * 4).fill(-1), used = new Uint8Array(n); // prettier-ignore
    for (let k = 0; k < n; k++) m.set([S[k * 3], S[k * 3 + 1], S[k * 3 + 2], this.r[k]], k * W * 4);
    bonds.forEach(([key, e], i) => {
      const a = key >> 8, b = key & 255; this.pair[i * 2] = a; this.pair[i * 2 + 1] = b; for (let d = 0; d < 3; d++) this.mid[i * 3 + d] = e[d + 1] / e[0]; // prettier-ignore
      this.force[i] = Math.sqrt(e[0]) * (0.35 + 1.3 * R() * R());
    });
    // for the cut the nearest seeds count, joined or not
    for (let k = 0; k < n; k++) {
      const order = Array.from({ length: n }, (_, j) => j).filter((j) => j !== k).sort((a, b) => Math.hypot(S[a * 3] - S[k * 3], S[a * 3 + 1] - S[k * 3 + 1], S[a * 3 + 2] - S[k * 3 + 2]) - Math.hypot(S[b * 3] - S[k * 3], S[b * 3 + 1] - S[k * 3 + 1], S[b * 3 + 2] - S[k * 3 + 2])), joined = order.filter((j) => touch.has(Math.min(j, k) * 256 + Math.max(j, k))), list = [...joined, ...order.filter((j) => !joined.includes(j))].slice(0, NEAR); // prettier-ignore
      for (const j of list) { const o = (k * W + 1 + used[k]) * 4; m.set([S[j * 3], S[j * 3 + 1], S[j * 3 + 2], 0], o); bonds.forEach((_, i) => { if (this.pair[i * 2] === k && this.pair[i * 2 + 1] === j) this.slot[i * 2] = o + 3; if (this.pair[i * 2] === j && this.pair[i * 2 + 1] === k) this.slot[i * 2 + 1] = o + 3; }); used[k]++; } // prettier-ignore
    }
    const tex = (d: Float32Array, w: number, h: number): THREE.DataTexture => { const t = new THREE.DataTexture(d as Float32Array<ArrayBuffer>, w, h, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; }; // prettier-ignore
    this.map = tex(m, W, n); this.pieces = tex(new Float32Array(n * 8), 2, n); this.clock = begin; this.reset(); // prettier-ignore
  }
  reset(): void {
    const R = random(5); this.clock = this.begin; this.frame(this.begin); this.splashes.length = 0; this.was = 1; this.listen = -1; // prettier-ignore
    this.worn = new Float64Array(this.whole.length); this.running.length = this.blows.length = 0; this.strained = 0; // prettier-ignore
    this.burstAt = -1; this.now = -1; this.drawn = 0;
    this.struck.length = 0; const a = new THREE.Vector3();
    for (let k = 0; k < this.count; k++) { a.set(this.c[k * 3], this.c[k * 3 + 1], this.c[k * 3 + 2]).applyMatrix4(this.head); this.p.set([a.x, a.y, a.z], k * 3); this.q.set([this.turn.x, this.turn.y, this.turn.z, this.turn.w], k * 4); this.held[k] = 1; this.lost[k] = this.free[k] = 0; this.grip[k] = 1.1 + 1.6 * R(); } // prettier-ignore
    this.v.fill(0); this.w.fill(0); this.whole.fill(1); const m = this.map.image.data as unknown as Float32Array; for (const s of this.slot) if (s >= 0) m[s] = 0; this.map.needsUpdate = true; // prettier-ignore
  }
  private frame(t: number): void { const f = this.pose(t); this.turn.copy(f.q); this.head.makeRotationFromQuaternion(this.turn).setPosition(f.x, f.y, f.z); } // prettier-ignore
  /** How many bonds have gone, 0 to 1. */
  get broken(): number { let b = 0; for (const w of this.whole) b += 1 - w; return b / this.whole.length; } // prettier-ignore

  /** How much of it still sits on her, 0 to 1. */
  /** Nothing has struck it yet: it is one piece. */
  get sound(): boolean { return !this.struck.length && !this.blows.length && !this.drawn && !this.knocks.some((k) => k.at > this.begin && k.at - 1 / 30 <= this.clock); } // prettier-ignore
  get left(): number { let k = 0; for (const h of this.held) k += h; return k / this.count; } // prettier-ignore
  /** The piece that still holds nearest to a point, within a hand's breadth; -1 if there is none. */
  private nearest(x: number, y: number, z: number): number {
    let best = 8, at = -1; for (let i = 0; i < this.count; i++) if (this.held[i]) { const d = Math.hypot(this.c[i * 3] - x, this.c[i * 3 + 1] - y, this.c[i * 3 + 2] - z); if (d < best) { best = d; at = i; } } // prettier-ignore
    return at;
  }
  /** The visitor strikes her at a point of her own space, along `way`. It cracks; where it has been struck often enough a piece comes out, and once her face is free the rest bursts. Says whether there was glass. */
  strike(on: THREE.Vector3, way: THREE.Vector3): boolean {
    if (this.nearest(on.x, on.y, on.z) < 0) return false;
    if (this.crack(on) < 1) return true;
    // what is struck out springs towards the visitor and to the side
    if (this.left < BARE) { this.burst(on); return true; } // prettier-ignore
    const again = Math.min(3, this.struck.filter((k) => Math.hypot(k.on[0] - on.x, k.on[1] - on.y, k.on[2] - on.z) < 9).length), out = new THREE.Vector3(on.x * 0.07, 0.25 + on.y * 0.012, 0.8).normalize().addScaledVector(way, -0.3).multiplyScalar(62 + 10 * again); // prettier-ignore
    this.struck.push({ at: this.clock + 1e-3, on: [on.x, on.y, on.z], push: [out.x, out.y, out.z], reach: 5.8 + 1.2 * again });
    return true;
  }

  /** One blow more: the cracks go on from there. Says how near that place is to falling; 1 is there. */
  private crack(on: THREE.Vector3): number {
    const { mid, worn, whole, force, running } = this, near = this.blows.reduce((s, b) => s + Math.exp(-b.distanceToSquared(on) / 60), 0), far = 6.5 + 1.6 * Math.min(5, near); // prettier-ignore
    this.blows.push(on.clone());
    // every blow opens something: what is still whole nearest to where it lands
    let next = -1, least = 9; for (let e = 0; e < worn.length; e++) if (whole[e]) { const d = Math.hypot(mid[e * 3] - on.x, mid[e * 3 + 1] - on.y, mid[e * 3 + 2] - on.z); if (d < least) { least = d; next = e; } } // prettier-ignore
    for (let e = 0; e < worn.length; e++) {
      const d = Math.hypot(mid[e * 3] - on.x, mid[e * 3 + 1] - on.y, mid[e * 3 + 2] - on.z), was = worn[e], bear = 0.5 + 0.8 * ((force[e] * 7.31) % 1); worn[e] += e === next ? 1.3 : Math.max(Math.exp(-(((d - least) / 2.2) ** 2)), WEAR * Math.exp(-((d / far) ** 2))); // prettier-ignore
      if (whole[e] && was < bear && worn[e] >= bear) running.push([e, this.clock + d * 0.045]); // they run, they are not just there
    }
    const gone = 0.35 * (1 - this.left) * this.count * 0.1; return (this.strained = Math.min(1, (1 + near + Math.min(1.5, gone) + 0.03 * this.blows.length) / TOUGH)); // prettier-ignore
  }

  private now = -1;
  /** While pictures are only made ready nothing has to break: the pieces stay where they are. */
  asleep = false;
  to(real: number): void {
    if (this.asleep) return;
    if (real < this.now - 1e-4) this.reset();
    this.now = real; if (this.burstAt < 0 && real >= this.ends && this.left > 0) { this.run(this.ends); this.burst(); }
    while (this.drawn < this.hairlines.length && this.hairlines[this.drawn][0] <= real) {
      const [at, x, y, z, far] = this.hairlines[this.drawn++], { mid, worn, whole, force } = this; if (this.burstAt >= 0) continue; // prettier-ignore
      for (let e = 0; e < worn.length; e++) { const d = Math.hypot(mid[e * 3] - x, mid[e * 3 + 1] - y, mid[e * 3 + 2] - z), was = worn[e], bear = 0.5 + 0.8 * ((force[e] * 7.31) % 1); worn[e] += 0.95 * Math.exp(-((d / far) ** 2)); if (whole[e] && was < bear && worn[e] >= bear) this.running.push([e, at + d * 0.03]); } // prettier-ignore
    }
    const t = this.slowed(real); if (t < this.clock - 1e-4) this.reset(); this.run(t); // prettier-ignore
  }
  private run(t: number): void {
    if (this.running.length) for (let i = this.running.length - 1; i >= 0; i--) if (this.running[i][1] <= t) { this.part(this.running[i][0]); this.running.splice(i, 1); } // prettier-ignore
    // until the first blow the glass only goes along
    const first = Math.min(...[...this.knocks, ...this.struck].map((k) => (k.at > this.begin ? k.at : Infinity))) - 1 / 60;
    if (this.clock < first) { this.clock = Math.min(t, first); this.frame(this.clock); const a = new THREE.Vector3(); for (let i = 0; i < this.count; i++) { a.set(this.c[i * 3], this.c[i * 3 + 1], this.c[i * 3 + 2]).applyMatrix4(this.head).toArray(this.p, i * 3); this.turn.toArray(this.q, i * 4); } } // prettier-ignore
    while (this.clock + 1 / 60 <= t + 1e-6) this.step(this.clock + 1 / 60);
  }
  private step(t: number): void {
    const { p, v, w, c, mass, count, lost, r } = this, a = new THREE.Vector3(); // prettier-ignore
    for (const k of [...this.knocks, ...this.struck]) if (k.at > this.clock && k.at <= t) {
      this.frame(k.at - 1e-3); const mine = this.struck.includes(k); if (mine && this.listen < 0) { this.listen = t + 0.07; this.was = this.left; } if (mine) { if (k.all) this.held.fill(0); else { const i = this.nearest(...k.on); if (i >= 0) { this.held[i] = 0; this.free[i] = 1; } } }
      for (let i = 0; i < count; i++) {
        const o = i * 3, d = Math.hypot(c[o] - k.on[0], c[o + 1] - k.on[1], c[o + 2] - k.on[2]) / k.reach, e = Math.exp(-d * d); if (e < 0.01) continue; if (mine && (e > 0.3 || k.all)) this.free[i] = 1; // prettier-ignore
        // pushed the way the blow goes, and out from where it landed
        a.set(c[o] - k.on[0], c[o + 1] - k.on[1], (c[o + 2] - k.on[2]) + 5).normalize().multiplyScalar(0.75 * Math.hypot(...k.push)).add(new THREE.Vector3(...k.push).multiplyScalar(0.55)).multiplyScalar(e / Math.sqrt(mass[i] + 0.35)).applyQuaternion(this.turn);
        v[o] += a.x; v[o + 1] += a.y; v[o + 2] += a.z; const s = (1.6 * e) / r[i]; w[o] += a.y * s; w[o + 1] -= a.x * s; w[o + 2] += (a.x - a.y) * s * 0.5; // prettier-ignore
      }
    }
    this.frame(this.clock);
    for (let s = 0; s < SUB; s++) this.sub(this.clock + (s + 1) * H);
    for (let i = 0; i < count; i++) if (lost[i] === 1 && p[i * 3 + 1] < this.water) { lost[i] = 2; this.splashes.push([this.burstAt < 0 ? t : this.now, p[i * 3], p[i * 3 + 2], r[i]]); if (this.free[i]) this.onSplash(r[i]); v[i * 3] *= 0.2; v[i * 3 + 1] *= 0.15; v[i * 3 + 2] *= 0.2; } // prettier-ignore
    this.clock = t; // prettier-ignore
    if (this.listen > 0 && t >= this.listen) { this.listen = -1; if (this.burstAt < 0) this.onBreak(Math.round((this.was - this.left) * this.count)); } // prettier-ignore
  }
  private was = 1;
  private sub(t: number): void {
    const { p, q, v, w, p0, q0, c, count, held, lost, grip, pair, mid, force, whole, r } = this, a = new THREE.Vector3(), Q = this.turn; // prettier-ignore
    // what sits on the head is carried by it; only the blow itself can tear it off
    for (let i = 0; i < count; i++) if (held[i]) { const o = i * 3; a.set(c[o], c[o + 1], c[o + 2]).applyMatrix4(this.head); p[o] -= a.x; p[o + 1] -= a.y; p[o + 2] -= a.z; } // prettier-ignore
    const by = Q.clone().invert(), was = new THREE.Quaternion(); this.frame(t); by.premultiply(Q); // prettier-ignore
    for (let i = 0; i < count; i++) if (held[i]) { const o = i * 3; a.set(c[o], c[o + 1], c[o + 2]).applyMatrix4(this.head); p[o] += a.x; p[o + 1] += a.y; p[o + 2] += a.z; was.fromArray(q, i * 4).premultiply(by).toArray(q, i * 4); } // prettier-ignore
    for (let i = 0; i < count; i++) {
      const o = i * 3, m = i * 4; // prettier-ignore
      if (lost[i]) { v[o + 1] -= (lost[i] === 2 ? 5 : 46) * H; const k = Math.exp(-(lost[i] === 2 ? 3 : 0.15) * H); for (let d = 0; d < 3; d++) { v[o + d] *= k; w[o + d] *= k; } } // prettier-ignore
      else if (!held[i]) { // loose: the head still draws it, a little
        a.set(c[o] * 1.16, c[o + 1] * 1.05, c[o + 2] * 1.2 + 1.5).applyMatrix4(this.head); const k = Math.exp(-2.1 * H); for (let d = 0; d < 3; d++) { v[o + d] = (v[o + d] + ((d ? (d === 1 ? a.y : a.z) : a.x) - p[o + d]) * 9 * H) * k; w[o + d] *= Math.exp(-0.55 * H); } // prettier-ignore
        const far = Math.hypot(a.x - p[o], a.y - p[o + 1], a.z - p[o + 2]); if (this.free[i] ? far > 5 : far > 13 && (i * 0.618) % 1 > 0.66) lost[i] = 1; // prettier-ignore
      }
      if (held[i] && Math.hypot(v[o], v[o + 1], v[o + 2]) > 17 * grip[i]) held[i] = 0; // struck harder than it is glued
      for (let d = 0; d < 3; d++) { p0[o + d] = p[o + d]; p[o + d] += v[o + d] * H; }
      const qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3], h = H * 0.5, x = w[o], y = w[o + 1], z = w[o + 2]; q0[m] = qx; q0[m + 1] = qy; q0[m + 2] = qz; q0[m + 3] = qw; // prettier-ignore
      this.put(m, qx + h * (x * qw + y * qz - z * qy), qy + h * (y * qw + z * qx - x * qz), qz + h * (z * qw + x * qy - y * qx), qw - h * (x * qx + y * qy + z * qz));
    }
    // joined pieces keep their common edge together, until it is asked too much
    for (let e = 0; e < whole.length; e++) {
      if (!whole[e]) continue;
      const i = pair[e * 2], j = pair[e * 2 + 1]; this.arm(i, mid, e * 3, A); this.arm(j, mid, e * 3, B); // prettier-ignore
      const x = p[j * 3] + B[0] - p[i * 3] - A[0], y = p[j * 3 + 1] + B[1] - p[i * 3 + 1] - A[1], z = p[j * 3 + 2] + B[2] - p[i * 3 + 2] - A[2], l = Math.hypot(x, y, z); // prettier-ignore
      const twist = 1 - Math.abs(q[i * 4] * q[j * 4] + q[i * 4 + 1] * q[j * 4 + 1] + q[i * 4 + 2] * q[j * 4 + 2] + q[i * 4 + 3] * q[j * 4 + 3]);
      if (l > 0.055 * force[e] || twist > 0.0009 * force[e] || lost[i] || lost[j]) { this.part(e); continue; } // prettier-ignore
      if (l > 1e-7) this.pull(i, j, A, B, x / l, y / l, z / l, l);
      // and their common plane
      for (let d = 0; d < 4; d++) { const s = q[i * 4] * q[j * 4] + q[i * 4 + 1] * q[j * 4 + 1] + q[i * 4 + 2] * q[j * 4 + 2] + q[i * 4 + 3] * q[j * 4 + 3] < 0 ? -1 : 1, h = (q[i * 4 + d] + s * q[j * 4 + d]) / 2; q[i * 4 + d] += (h - q[i * 4 + d]) * 0.5; q[j * 4 + d] += (s * h - q[j * 4 + d]) * 0.5; } // prettier-ignore
      this.norm(i * 4); this.norm(j * 4); // prettier-ignore
    }
    // and what still sits on the head goes where it goes
    for (let i = 0; i < count; i++) {
      const o = i * 3, m = i * 4; // prettier-ignore
      if (held[i]) {
        a.set(c[o], c[o + 1], c[o + 2]).applyMatrix4(this.head); const x = a.x - p[o], y = a.y - p[o + 1], z = a.z - p[o + 2], l = Math.hypot(x, y, z); // prettier-ignore
        if (l > 0.075 * grip[i]) held[i] = 0;
        else { p[o] += x * 0.55; p[o + 1] += y * 0.55; p[o + 2] += z * 0.55; const s = q[m] * Q.x + q[m + 1] * Q.y + q[m + 2] * Q.z + q[m + 3] * Q.w < 0 ? -1 : 1; q[m] += (s * Q.x - q[m]) * 0.5; q[m + 1] += (s * Q.y - q[m + 1]) * 0.5; q[m + 2] += (s * Q.z - q[m + 2]) * 0.5; q[m + 3] += (s * Q.w - q[m + 3]) * 0.5; this.norm(m); } // prettier-ignore
      } else if (!lost[i]) { // it does not go through the head
        a.set(p[o], p[o + 1], p[o + 2]).applyMatrix4(INV.copy(this.head).invert()); const x = a.x / 10.5, y = (a.y - 2) / 13, z = (a.z + 1) / 12, l = Math.hypot(x, y, z); if (l < 1 && l > 0) { a.set(a.x / l, (a.y - 2) / l + 2, (a.z + 1) / l - 1).applyMatrix4(this.head); p[o] += (a.x - p[o]) * 0.12; p[o + 1] += (a.y - p[o + 1]) * 0.12; p[o + 2] += (a.z - p[o + 2]) * 0.12; } // prettier-ignore
      }
    }
    // loose pieces push each other aside
    for (let i = 0; i < count; i++) if (!held[i] && lost[i] < 2) for (let j = i + 1; j < count; j++) if (!held[j] && lost[j] < 2) { const x = p[j * 3] - p[i * 3], y = p[j * 3 + 1] - p[i * 3 + 1], z = p[j * 3 + 2] - p[i * 3 + 2], R = (r[i] + r[j]) * 0.42, d = x * x + y * y + z * z; if (d < R * R && d > 0) { const l = Math.sqrt(d), e = ((R - l) / l) * 0.25; p[i * 3] -= x * e; p[i * 3 + 1] -= y * e; p[i * 3 + 2] -= z * e; p[j * 3] += x * e; p[j * 3 + 1] += y * e; p[j * 3 + 2] += z * e; } } // prettier-ignore
    for (let i = 0; i < count; i++) {
      const o = i * 3, m = i * 4; for (let d = 0; d < 3; d++) v[o + d] = (p[o + d] - p0[o + d]) / H; // prettier-ignore
      const l = Math.hypot(v[o], v[o + 1], v[o + 2]); if (l > 160) for (let d = 0; d < 3; d++) v[o + d] *= 160 / l; // prettier-ignore
      const ax = q[m], ay = q[m + 1], az = q[m + 2], aw = q[m + 3], bx = -q0[m], by = -q0[m + 1], bz = -q0[m + 2], bw = q0[m + 3], sw = aw * bw - ax * bx - ay * by - az * bz, g = (2 / H) * (sw < 0 ? -1 : 1); // prettier-ignore
      w[o] = g * (aw * bx + ax * bw + ay * bz - az * by); w[o + 1] = g * (aw * by - ax * bz + ay * bw + az * bx); w[o + 2] = g * (aw * bz + ax * by - ay * bx + az * bw); // prettier-ignore
      const k = Math.hypot(w[o], w[o + 1], w[o + 2]); if (k > 14) for (let d = 0; d < 3; d++) w[o + d] *= 14 / k; // prettier-ignore
    }
  }
  private part(e: number): void { this.whole[e] = 0; const m = this.map.image.data as unknown as Float32Array; for (const s of [this.slot[e * 2], this.slot[e * 2 + 1]]) if (s >= 0) m[s] = 1; this.map.needsUpdate = true; } // prettier-ignore
  /** From the middle of piece `i` to a point given in her space, turned as the piece is turned. */
  private arm(i: number, at: Float64Array, o: number, to: Float64Array): void { const q = this.q, m = i * 4, x = at[o] - this.c[i * 3], y = at[o + 1] - this.c[i * 3 + 1], z = at[o + 2] - this.c[i * 3 + 2], qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3], tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x); to[0] = x + qw * tx + qy * tz - qz * ty; to[1] = y + qw * ty + qz * tx - qx * tz; to[2] = z + qw * tz + qx * ty - qy * tx; } // prettier-ignore
  private pull(i: number, j: number, a: Float64Array, b: Float64Array, nx: number, ny: number, nz: number, l: number): void {
    const { p, mass, r } = this, I = 2.5 / (r[i] * r[i]) / mass[i], J = 2.5 / (r[j] * r[j]) / mass[j], ax = a[1] * nz - a[2] * ny, ay = a[2] * nx - a[0] * nz, az = a[0] * ny - a[1] * nx, bx = b[1] * nz - b[2] * ny, by = b[2] * nx - b[0] * nz, bz = b[0] * ny - b[1] * nx, wi = 1 / mass[i], wj = 1 / mass[j], s = l / (wi + wj + (ax * ax + ay * ay + az * az) * I + (bx * bx + by * by + bz * bz) * J); // prettier-ignore
    p[i * 3] += nx * s * wi; p[i * 3 + 1] += ny * s * wi; p[i * 3 + 2] += nz * s * wi; p[j * 3] -= nx * s * wj; p[j * 3 + 1] -= ny * s * wj; p[j * 3 + 2] -= nz * s * wj; // prettier-ignore
    this.spin(i * 4, ax * s * I, ay * s * I, az * s * I); this.spin(j * 4, -bx * s * J, -by * s * J, -bz * s * J); // prettier-ignore
  }
  private spin(m: number, x: number, y: number, z: number): void { const q = this.q, qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3]; x *= 0.5; y *= 0.5; z *= 0.5; this.put(m, qx + x * qw + y * qz - z * qy, qy + y * qw + z * qx - x * qz, qz + z * qw + x * qy - y * qx, qw - x * qx - y * qy - z * qz); } // prettier-ignore
  private norm(m: number): void { const q = this.q; this.put(m, q[m], q[m + 1], q[m + 2], q[m + 3]); } // prettier-ignore
  private put(m: number, x: number, y: number, z: number, w: number): void { const q = this.q, l = Math.hypot(x, y, z, w); q[m] = x / l; q[m + 1] = y / l; q[m + 2] = z / l; q[m + 3] = w / l; } // prettier-ignore

  /** Hands the pieces to the picture, as seen from the head. */
  show(): void {
    this.frame(this.clock); const d = this.pieces.image.data as unknown as Float32Array, inv = this.head.clone().invert(), back = this.turn.clone().invert(), a = new THREE.Vector3(), b = new THREE.Quaternion(); // prettier-ignore
    for (let i = 0; i < this.count; i++) {
      a.set(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]).applyMatrix4(inv); b.set(this.q[i * 4], this.q[i * 4 + 1], this.q[i * 4 + 2], this.q[i * 4 + 3]).premultiply(back); // prettier-ignore
      const o = i * 3; let free = this.held[i] ? 0 : 1; if (this.lost[i]) free = 2; // the shift is given for a turn round the middle of the piece // prettier-ignore
      const c = new THREE.Vector3(this.c[o], this.c[o + 1], this.c[o + 2]), s = a.sub(c.clone().applyQuaternion(b)); d.set([s.x, s.y, s.z, free, b.x, b.y, b.z, b.w], i * 8); // prettier-ignore
    }
    this.pieces.needsUpdate = true;
  }
}
const A = new Float64Array(3), B = new Float64Array(3), INV = new THREE.Matrix4(); // prettier-ignore
