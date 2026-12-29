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
  readonly strain: Float32Array;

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
    this.strain = new Float32Array(this.count * 2);
    const soft = new Uint8Array(this.count * 4);
    for (let v = 0; v < this.count; v++) for (let c = 0; c < 4; c++) { let s = 0; for (let k = this.start[v]; k < this.start[v + 1]; k++) s += info[this.from[k] * 4 + c] * this.weight[k]; soft[v * 4 + c] = s; } // prettier-ignore
    const g = this.geometry;
    this.follow(cage);
    g.setAttribute("position", new THREE.BufferAttribute(this.position, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("normal", new THREE.BufferAttribute(this.normal, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aRest", new THREE.BufferAttribute(this.position.slice(), 3));
    g.setAttribute("aInfo", new THREE.BufferAttribute(soft, 4, true));
    g.setAttribute("aStrain", new THREE.BufferAttribute(this.strain, 2).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(this.index, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 80);
  }

  private need!: Uint8Array;
  /** Lays the skin over the cage; with `moved`, only where the cage has moved now or the last time. */
  follow(cage: Float32Array, strain?: Float32Array, moved?: Uint8Array): void {
    const { start, from, weight, position: p, normal: n, index, count } = this, g = this.geometry.attributes; // prettier-ignore
    const need = (this.need ??= new Uint8Array(count).fill(3)), all = !moved, s = this.strain; // prettier-ignore
    for (let v = 0; v < count; v++) {
      let hot = all, x = 0, y = 0, z = 0; const a = start[v], b = start[v + 1]; // prettier-ignore
      if (!all) for (let k = a; k < b; k++) if (moved[from[k]]) { hot = true; break; } // prettier-ignore
      need[v] = ((need[v] << 1) & 2) | (hot ? 1 : 0); if (!need[v]) continue; // prettier-ignore
      for (let k = a; k < b; k++) { const f = from[k] * 3, w = weight[k]; x += cage[f] * w; y += cage[f + 1] * w; z += cage[f + 2] * w; } // prettier-ignore
      const o = v * 3; p[o] = x; p[o + 1] = y; p[o + 2] = z; n[o] = n[o + 1] = n[o + 2] = 0; // prettier-ignore
      if (strain) { let c = 0, d = 0; for (let k = a; k < b; k++) { c += strain[from[k] * 2] * weight[k]; d += strain[from[k] * 2 + 1] * weight[k]; } s[v * 2] = c; s[v * 2 + 1] = d; } // prettier-ignore
    }
    for (let i = 0; i < index.length; i += 3) {
      const ia = index[i], ib = index[i + 1], ic = index[i + 2]; if (!(need[ia] | need[ib] | need[ic])) continue; // prettier-ignore
      const a = ia * 3, b = ib * 3, c = ic * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; // prettier-ignore
      if (need[ia]) { n[a] += x; n[a + 1] += y; n[a + 2] += z; } if (need[ib]) { n[b] += x; n[b + 1] += y; n[b + 2] += z; } if (need[ic]) { n[c] += x; n[c + 1] += y; n[c + 2] += z; } // prettier-ignore
    }
    for (let v = 0; v < count; v++) { if (!need[v]) continue; const i = v * 3, l = Math.sqrt(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } // prettier-ignore
    if (g.position) g.position.needsUpdate = g.normal.needsUpdate = true;
    if (strain && g.aStrain) g.aStrain.needsUpdate = true;
  }
}
