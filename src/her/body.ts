/**
 * Her two bodies: the mask that can be pulled, and the head within. A coarse cage of springs does the moving, exactly as in the first release;
 * a smooth skin with four times the triangles follows it, so that the pull feels the same and looks much finer.
 */
import * as THREE from "three";

export interface Shape { cage: Float32Array; faces: Uint16Array; info: Uint8Array } // prettier-ignore

export function readShapes(data: ArrayBuffer): Shape[] {
  const n = new DataView(data).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, n))) as { v: number; f: number; lo: number[]; hi: number[] }[]; // prettier-ignore
  const base = 4 + n;
  let at = base;
  return head.map(({ v, f, lo, hi }) => {
    const q = new Uint16Array(data, at, v * 3), faces = new Uint16Array(data, at + v * 6, f * 3); // prettier-ignore
    at += v * 6 + f * 6;
    at += (4 - ((at - base) % 4)) % 4;
    const info = new Uint8Array(data, at, v * 4);
    at += v * 4;
    return { cage: Float32Array.from(q, (x, i) => lo[i % 3] + (x / 65535) * (hi[i % 3] - lo[i % 3])), faces, info };
  });
}

/** One round of Loop subdivision, kept as weights so that it can be applied again whenever the cage moves. */
export class Skin {
  readonly geometry = new THREE.BufferGeometry();
  readonly count: number;
  private readonly start: Uint32Array;
  private readonly from: Uint32Array;
  private readonly weight: Float32Array;
  private readonly index: Uint32Array;
  readonly position: Float32Array;
  readonly normal: Float32Array;

  constructor(readonly shape: Shape) {
    const { cage, faces, info } = shape, V = cage.length / 3; // prettier-ignore
    const edge = new Map<number, { a: number; b: number; o: number[]; id: number }>(), near: Set<number>[] = Array.from({ length: V }, () => new Set()), rim: number[][] = Array.from({ length: V }, () => []); // prettier-ignore
    const key = (a: number, b: number): number => (a < b ? a * 65536 + b : b * 65536 + a);
    let id = V;
    for (let f = 0; f < faces.length; f += 3) for (let k = 0; k < 3; k++) {
      const a = faces[f + k], b = faces[f + ((k + 1) % 3)], c = faces[f + ((k + 2) % 3)], e = edge.get(key(a, b)); // prettier-ignore
      near[a].add(b); near[b].add(a); // prettier-ignore
      if (e) e.o.push(c); else edge.set(key(a, b), { a, b, o: [c], id: id++ }); // prettier-ignore
    }
    for (const e of edge.values()) if (e.o.length === 1) { rim[e.a].push(e.b); rim[e.b].push(e.a); } // prettier-ignore
    const rows: [number, number][][] = [];
    for (let v = 0; v < V; v++) {
      const ring = [...near[v]], n = ring.length; // prettier-ignore
      if (rim[v].length === 2) rows.push([[v, 0.75], [rim[v][0], 0.125], [rim[v][1], 0.125]]);
      else if (rim[v].length || n < 3) rows.push([[v, 1]]);
      else { const b = n === 3 ? 3 / 16 : 3 / (8 * n); rows.push([[v, 1 - n * b], ...ring.map((x): [number, number] => [x, b])]); } // prettier-ignore
    }
    for (const e of edge.values()) rows[e.id] = e.o.length === 2 ? [[e.a, 0.375], [e.b, 0.375], [e.o[0], 0.125], [e.o[1], 0.125]] : [[e.a, 0.5], [e.b, 0.5]]; // prettier-ignore
    this.count = rows.length;
    this.start = new Uint32Array(this.count + 1);
    rows.forEach((r, i) => (this.start[i + 1] = this.start[i] + r.length));
    this.from = Uint32Array.from(rows.flatMap((r) => r.map((x) => x[0])));
    this.weight = Float32Array.from(rows.flatMap((r) => r.map((x) => x[1])));
    this.index = new Uint32Array(faces.length * 4);
    for (let f = 0, i = 0; f < faces.length; f += 3) {
      const [a, b, c] = [faces[f], faces[f + 1], faces[f + 2]], ab = edge.get(key(a, b))!.id, bc = edge.get(key(b, c))!.id, ca = edge.get(key(c, a))!.id; // prettier-ignore
      for (const x of [a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca]) this.index[i++] = x;
    }
    this.position = new Float32Array(this.count * 3);
    this.normal = new Float32Array(this.count * 3);
    const soft = new Uint8Array(this.count * 4);
    for (let v = 0; v < this.count; v++) for (let c = 0; c < 4; c++) { let s = 0; for (let k = this.start[v]; k < this.start[v + 1]; k++) s += info[this.from[k] * 4 + c] * this.weight[k]; soft[v * 4 + c] = s; } // prettier-ignore
    const g = this.geometry;
    this.follow(cage);
    g.setAttribute("position", new THREE.BufferAttribute(this.position, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("normal", new THREE.BufferAttribute(this.normal, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aRest", new THREE.BufferAttribute(this.position.slice(), 3));
    g.setAttribute("aInfo", new THREE.BufferAttribute(soft, 4, true));
    g.setIndex(new THREE.BufferAttribute(this.index, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 80);
  }

  follow(cage: Float32Array): void {
    const { start, from, weight, position: p, normal: n, index } = this;
    for (let v = 0; v < this.count; v++) {
      let x = 0, y = 0, z = 0; // prettier-ignore
      for (let k = start[v]; k < start[v + 1]; k++) { const f = from[k] * 3, w = weight[k]; x += cage[f] * w; y += cage[f + 1] * w; z += cage[f + 2] * w; } // prettier-ignore
      p[v * 3] = x; p[v * 3 + 1] = y; p[v * 3 + 2] = z; // prettier-ignore
    }
    n.fill(0);
    for (let i = 0; i < index.length; i += 3) {
      const a = index[i] * 3, b = index[i + 1] * 3, c = index[i + 2] * 3; // prettier-ignore
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2]; // prettier-ignore
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; // prettier-ignore
      for (const k of [a, b, c]) { n[k] += x; n[k + 1] += y; n[k + 2] += z; } // prettier-ignore
    }
    for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } // prettier-ignore
    if (this.geometry.attributes.position) this.geometry.attributes.position.needsUpdate = this.geometry.attributes.normal.needsUpdate = true;
  }
}

const REST = new THREE.Vector3();

/** The springs of the soft mask. Same numbers as the first release, stepped sixty times a second on every screen. */
export class Springs {
  readonly now: Float32Array;
  private readonly was: Float32Array;
  private readonly links: Uint16Array;
  private readonly rest: Float32Array;
  private readonly far: Float32Array;
  private held = -1;
  private awake = 0;
  private readonly goal = new THREE.Vector3();
  /** 0 at rest, about 1 at a strong pull; and which way she is pulled. */
  tension = 0;
  readonly lean = new THREE.Vector3();
  readonly grip = new THREE.Vector3(0, 0, -999);

  constructor(private readonly origin: Float32Array, faces: Uint16Array) {
    this.now = origin.slice();
    this.was = origin.slice();
    this.far = new Float32Array(origin.length / 3);
    const seen = new Set<number>(), l: number[] = []; // prettier-ignore
    for (let f = 0; f < faces.length; f += 3) for (let k = 0; k < 3; k++) { const a = faces[f + k], b = faces[f + ((k + 1) % 3)], q = Math.min(a, b) * 65536 + Math.max(a, b); if (!seen.has(q)) { seen.add(q); l.push(a, b); } } // prettier-ignore
    this.links = Uint16Array.from(l);
    this.rest = Float32Array.from({ length: l.length / 2 }, (_, i) => Math.hypot(...[0, 1, 2].map((c) => origin[l[i * 2] * 3 + c] - origin[l[i * 2 + 1] * 3 + c])));
  }
  get holding(): boolean {
    return this.held >= 0;
  }
  /** Takes hold of the point nearest to `at` (her own space). */
  grab(at: THREE.Vector3): void {
    let best = Infinity;
    for (let i = 0; i < this.now.length; i += 3) { const d = (this.now[i] - at.x) ** 2 + (this.now[i + 1] - at.y) ** 2 + (this.now[i + 2] - at.z) ** 2; if (d < best) { best = d; this.held = i; } } // prettier-ignore
    for (let i = 0; i < this.far.length; i++) this.far[i] = Math.hypot(...[0, 1, 2].map((c) => this.origin[i * 3 + c] - this.origin[this.held + c]));
    this.goal.set(this.now[this.held], this.now[this.held + 1], this.now[this.held + 2]);
  }
  drag(to: THREE.Vector3): void {
    // the further she is pulled, the harder she holds: past thirty units the hand slides
    const o = this.origin, h = this.held; // prettier-ignore
    if (h < 0) return;
    this.goal.copy(to).sub(REST.set(o[h], o[h + 1], o[h + 2]));
    const d = this.goal.length(); // prettier-ignore
    if (d > 0) this.goal.multiplyScalar((24 * Math.tanh(d / 24)) / d);
    this.goal.add(REST);
  }
  release(): void {
    this.held = -1;
  }
  reset(): void {
    this.held = -1; this.awake = 0; this.now.set(this.origin); this.was.set(this.origin); this.tension = 0; // prettier-ignore
  }
  /** One sixtieth of a second. Says whether anything moved. */
  step(): boolean {
    if (this.held >= 0) this.awake = 200;
    else if (this.awake > 0) this.awake--;
    if (this.awake <= 0) { this.tension *= 0.9; return false; } // prettier-ignore
    const { now: p, was: q, origin: o, links, rest } = this, dt2 = 0.04 * 0.04 * 10, k = (8.5 / 0.1) * dt2; // prettier-ignore
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2], ox = o[i], oy = o[i + 1], oz = o[i + 2]; // prettier-ignore
      const away = (x - ox) ** 2 + (y - oy) ** 2 + (z - oz) ** 2, before = (q[i] - ox) ** 2 + (q[i + 1] - oy) ** 2 + (q[i + 2] - oz) ** 2, drag = away < before ? 0.5 : 0.97; // prettier-ignore
      p[i] = x + (x - q[i]) * drag + (ox - x) * k; p[i + 1] = y + (y - q[i + 1]) * drag + (oy - y) * k; p[i + 2] = z + (z - q[i + 2]) * drag + (oz - z) * k; // prettier-ignore
      q[i] = x; q[i + 1] = y; q[i + 2] = z; // prettier-ignore
    }
    for (let pass = 0; pass < 2; pass++) {
      if (this.held >= 0) {
        const h = this.held, dx = this.goal.x - p[h], dy = this.goal.y - p[h + 1], dz = this.goal.z - p[h + 2]; // prettier-ignore
        for (let i = 0; i < this.far.length; i++) if (this.far[i] < 25) { const w = Math.min(1, Math.max(0, 1 - 0.04 * this.far[i])), s = w * w * (3 - 2 * w); p[i * 3] += dx * s; p[i * 3 + 1] += dy * s; p[i * 3 + 2] += dz * s; } // prettier-ignore
      }
      const n = rest.length;
      for (let c = 0; c < n; c++) {
        const e = pass ? n - 1 - c : c, a = links[e * 2] * 3, b = links[e * 2 + 1] * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z); // prettier-ignore
        if (d === 0) continue;
        const s = 0.5 * (1 - rest[e] / d);
        p[a] += x * s; p[a + 1] += y * s; p[a + 2] += z * s; p[b] -= x * s; p[b + 1] -= y * s; p[b + 2] -= z * s; // prettier-ignore
      }
    }
    const h = this.held;
    if (h >= 0) { this.lean.set(p[h] - o[h], p[h + 1] - o[h + 1], p[h + 2] - o[h + 2]); this.grip.set(p[h], p[h + 1], p[h + 2]); this.tension += (Math.min(1.4, this.lean.length() / 30) - this.tension) * 0.25; } // prettier-ignore
    else { this.lean.multiplyScalar(0.9); this.tension *= 0.9; } // prettier-ignore
    return true;
  }
}
