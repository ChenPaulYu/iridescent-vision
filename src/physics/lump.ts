/** A ball of crumpled foil. One function says where its surface lies, so that what is drawn, what lands and what dents the rubber are the same thing. */
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function random(seed: number): () => number {
  let s = seed;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // prettier-ignore
}
const M = 48;
export class Lump {
  readonly geometry: THREE.BufferGeometry;
  /** The outermost points, on which it comes to rest. */
  readonly tips: Float32Array;
  private readonly reach = new Float32Array(M * M);
  constructor(seed: number) {
    const r = random(seed), v = new THREE.Vector3(), dir = (): THREE.Vector3 => new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(); // prettier-ignore
    const planes = Array.from({ length: 30 }, (_, i) => ({ n: dir(), d: i < 12 ? 0.62 + r() * 0.2 : 0.8 + r() * 0.14 })), pits = Array.from({ length: 11 }, () => ({ n: dir(), w: 0.1 + r() * 0.2, d: 0.1 + r() * 0.16 })); // prettier-ignore
    const creases = Array.from({ length: 16 }, () => ({ n: dir().multiplyScalar(1.6 + r() * 3.4), q: r() * 9, a: 0.012 + r() * 0.03 })), stretch = new THREE.Vector3(0.8 + r() * 0.35, 1 + r() * 0.4, 0.8 + r() * 0.35); // prettier-ignore
    // big planes pressed flat by a hand, sharp ridges where they meet, and small creases that run across them
    const surface = (u: THREE.Vector3): number => {
      let d = 1.02;
      for (const c of planes) { const k = u.dot(c.n); if (k > 0.12) d = Math.min(d, c.d / k); } // prettier-ignore
      for (const c of pits) { const k = 1 - u.dot(c.n); if (k < c.w) d -= c.d * (1 - k / c.w); } // prettier-ignore
      for (const c of creases) { const x = u.dot(c.n) + c.q, t = Math.abs((((x % 1) + 1) % 1) - 0.5) * 2; d -= c.a * Math.max(0, 1 - t * 3.2) - c.a * 0.4 * t; } // prettier-ignore
      return Math.max(0.4, d);
    };
    const g = (this.geometry = mergeVertices(new THREE.IcosahedronGeometry(1, 20).deleteAttribute("uv").deleteAttribute("normal"))), p = g.attributes.position as THREE.BufferAttribute; // prettier-ignore
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); v.multiplyScalar(surface(v)).multiply(stretch); p.setXYZ(i, v.x, v.y, v.z); } // prettier-ignore
    g.computeVertexNormals();
    const tips = new Set<number>(), N = 150; // prettier-ignore
    for (let k = 0; k < N; k++) {
      const y = 1 - (2 * k + 1) / N, s = Math.sqrt(1 - y * y), a = k * 2.39996323, x = Math.cos(a) * s, z = Math.sin(a) * s; let best = -9, at = 0; // prettier-ignore
      for (let i = 0; i < p.count; i++) { const d = p.getX(i) * x + p.getY(i) * y + p.getZ(i) * z; if (d > best) { best = d; at = i; } } // prettier-ignore
      tips.add(at);
    }
    this.tips = Float32Array.from([...tips].flatMap((i) => [p.getX(i), p.getY(i), p.getZ(i)]));
    // how far the surface lies from the middle, for every direction, on an unfolded octahedron
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
      const x = ((i + 0.5) / M) * 2 - 1, y = ((j + 0.5) / M) * 2 - 1, z = 1 - Math.abs(x) - Math.abs(y), f = Math.max(-z, 0); // prettier-ignore
      v.set(x + (x >= 0 ? -f : f), y + (y >= 0 ? -f : f), z).normalize(); const u = v.clone().divide(stretch), l = u.length(); // prettier-ignore
      this.reach[j * M + i] = surface(u.divideScalar(l)) / l;
    }
  }
  /** Distance from the middle to the surface along a direction (of length 1). */
  radius(x: number, y: number, z: number): number {
    const s = Math.abs(x) + Math.abs(y) + Math.abs(z); let a = x / s, b = y / s; // prettier-ignore
    if (z < 0) { const c = (1 - Math.abs(b)) * (a >= 0 ? 1 : -1); b = (1 - Math.abs(a)) * (b >= 0 ? 1 : -1); a = c; } // prettier-ignore
    return this.reach[Math.min(M - 1, ((b * 0.5 + 0.5) * M) | 0) * M + Math.min(M - 1, ((a * 0.5 + 0.5) * M) | 0)];
  }
}
