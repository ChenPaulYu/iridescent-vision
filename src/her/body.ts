/** Her two bodies: the mask and the head within. A coarse cage does the moving (physics/rubber.ts); a smooth skin with four times the triangles follows it. */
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

  /** Works out how the fine skin hangs on the cage. */
  static *grow(shape: Shape): Generator<void, Skin> {
    const { cage, faces } = shape, V = cage.length / 3; // prettier-ignore
    const edge = new Map<number, { a: number; b: number; o: number[]; id: number }>(), near: Set<number>[] = Array.from({ length: V }, () => new Set()), rim: number[][] = Array.from({ length: V }, () => []); // prettier-ignore
    const key = (a: number, b: number): number => (a < b ? a * 65536 + b : b * 65536 + a);
    let id = V;
    for (let f = 0; f < faces.length; f += 3) for (let k = 0; k < 3; k++) {
      if (k === 0 && f % 1536 === 0) yield;
      const a = faces[f + k], b = faces[f + ((k + 1) % 3)], c = faces[f + ((k + 2) % 3)], e = edge.get(key(a, b)); // prettier-ignore
      near[a].add(b); near[b].add(a); // prettier-ignore
      if (e) e.o.push(c); else edge.set(key(a, b), { a, b, o: [c], id: id++ }); // prettier-ignore
    }
    for (const e of edge.values()) if (e.o.length === 1) { rim[e.a].push(e.b); rim[e.b].push(e.a); } // prettier-ignore
    const rows: [number, number][][] = [];
    for (let v = 0; v < V; v++) {
      if (v % 1024 === 0) yield;
      const ring = [...near[v]], n = ring.length; // prettier-ignore
      if (rim[v].length === 2) rows.push([[v, 0.75], [rim[v][0], 0.125], [rim[v][1], 0.125]]);
      else if (rim[v].length || n < 3) rows.push([[v, 1]]);
      else { const b = n === 3 ? 3 / 16 : 3 / (8 * n); rows.push([[v, 1 - n * b], ...ring.map((x): [number, number] => [x, b])]); } // prettier-ignore
    }
    for (const e of edge.values()) rows[e.id] = e.o.length === 2 ? [[e.a, 0.375], [e.b, 0.375], [e.o[0], 0.125], [e.o[1], 0.125]] : [[e.a, 0.5], [e.b, 0.5]]; // prettier-ignore
    yield;
    return new Skin(shape, rows, (a, b) => edge.get(key(a, b))!.id);
  }
  private constructor(readonly shape: Shape, rows: [number, number][][], between: (a: number, b: number) => number) {
    const { cage, faces, info } = shape;
    this.count = rows.length;
    this.start = new Uint32Array(this.count + 1);
    rows.forEach((r, i) => (this.start[i + 1] = this.start[i] + r.length));
    this.from = Uint32Array.from(rows.flatMap((r) => r.map((x) => x[0])));
    this.weight = Float32Array.from(rows.flatMap((r) => r.map((x) => x[1])));
    this.index = new Uint32Array(faces.length * 4);
    for (let f = 0, i = 0; f < faces.length; f += 3) {
      const [a, b, c] = [faces[f], faces[f + 1], faces[f + 2]], ab = between(a, b), bc = between(b, c), ca = between(c, a); // prettier-ignore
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

  /** How the cage and the skin lean at rest, and how the cage leans now. */
  private rest!: Float32Array; private lean0!: Float32Array; private lean!: Float32Array; private turn!: Float32Array; // prettier-ignore
  /** Lays the skin over the cage. Its light is reckoned on the cage alone: what has turned there turns the finer skin by as much. */
  follow(cage: Float32Array, inTurn = false): void {
    const { position: p, normal: n, count } = this, g = this.geometry.attributes, V = cage.length / 3, F = this.shape.faces; // prettier-ignore
    if (!this.lean) {
      this.lean = new Float32Array(cage.length); this.lean0 = this.lean.slice(); normals(cage, F, this.lean0); this.turn = new Float32Array(cage.length); this.rest = new Float32Array(p.length); // prettier-ignore
      this.lay(0, count, cage, 1); normals(p, this.index, n); this.rest.set(n); return; // prettier-ignore
    }
    if (inTurn) { // for slow machines: she moves in every picture, her light is reckoned over two
      this.lay(0, V, cage, 1); this.edges(cage, 1); g.position.needsUpdate = true; // prettier-ignore
      if ((this.odd = !this.odd)) this.bend(cage); else { this.lay(0, V, cage, 2); this.edges(cage, 2); g.normal.needsUpdate = true; } // prettier-ignore
      return;
    }
    this.bend(cage); this.lay(0, V, cage, 3); this.edges(cage, 3); g.position.needsUpdate = g.normal.needsUpdate = true; // prettier-ignore
  }
  private odd = false;
  /** How the cage has turned at each of its points. */
  private bend(cage: Float32Array): void { const a = this.lean, b = this.lean0, T = this.turn; normals(cage, this.shape.faces, a); for (let i = 0; i < T.length; i++) T[i] = a[i] - b[i]; } // prettier-ignore
  /** The points that lie on an edge, which are most of them, and hang on four others: these go all in one. `what`: 1 where they lie, 2 their light, 3 both. */
  private edges(cage: Float32Array, what: number): void {
    const { start, from, weight, position: p, normal: n, count, turn: T, rest: r } = this, V = cage.length / 3; // prettier-ignore
    for (let v = V, o = V * 3; v < count; v++, o += 3) {
      const k = start[v]; if (start[v + 1] - k !== 4) { this.lay(v, v + 1, cage, what); continue; } // prettier-ignore
      const i = from[k] * 3, j = from[k + 1] * 3, l = from[k + 2] * 3, m = from[k + 3] * 3, w = weight[k], u = weight[k + 2]; // prettier-ignore
      if (what & 1) { p[o] = (cage[i] + cage[j]) * w + (cage[l] + cage[m]) * u; p[o + 1] = (cage[i + 1] + cage[j + 1]) * w + (cage[l + 1] + cage[m + 1]) * u; p[o + 2] = (cage[i + 2] + cage[j + 2]) * w + (cage[l + 2] + cage[m + 2]) * u; } // prettier-ignore
      if (what & 2) {
        const x = r[o] + (T[i] + T[j]) * w + (T[l] + T[m]) * u, y = r[o + 1] + (T[i + 1] + T[j + 1]) * w + (T[l + 1] + T[m + 1]) * u, z = r[o + 2] + (T[i + 2] + T[j + 2]) * w + (T[l + 2] + T[m + 2]) * u, h = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); // prettier-ignore
        n[o] = x * h; n[o + 1] = y * h; n[o + 2] = z * h; // prettier-ignore
      }
    }
  }
  /** The points from `v` up to `end`, on however many others they hang. */
  private lay(v: number, end: number, cage: Float32Array, what: number): void {
    const { start, from, weight, position: p, normal: n, turn: T, rest: r } = this; // prettier-ignore
    for (let o = v * 3; v < end; v++, o += 3) {
      const e = start[v + 1];
      if (what & 1) { let x = 0, y = 0, z = 0; for (let k = start[v]; k < e; k++) { const f = from[k] * 3, w = weight[k]; x += cage[f] * w; y += cage[f + 1] * w; z += cage[f + 2] * w; } p[o] = x; p[o + 1] = y; p[o + 2] = z; } // prettier-ignore
      if (what & 2) { let a = r[o], b = r[o + 1], c = r[o + 2]; for (let k = start[v]; k < e; k++) { const f = from[k] * 3, w = weight[k]; a += T[f] * w; b += T[f + 1] * w; c += T[f + 2] * w; } const l = Math.sqrt(a * a + b * b + c * c) || 1; n[o] = a / l; n[o + 1] = b / l; n[o + 2] = c / l; } // prettier-ignore
    }
  }
}
function normals(p: Float32Array, index: ArrayLike<number>, n: Float32Array): void {
  n.fill(0);
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i] * 3, b = index[i + 1] * 3, c = index[i + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; // prettier-ignore
    n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z; // prettier-ignore
  }
  for (let i = 0; i < n.length; i += 3) { const l = Math.sqrt(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } // prettier-ignore
}
