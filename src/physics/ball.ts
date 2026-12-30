/** A steel ball: what is drawn, what lands and what dents the rubber. */
import * as THREE from "three";

export function random(seed: number): () => number {
  let s = seed;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // prettier-ignore
}
export const ball = (): THREE.BufferGeometry => new THREE.SphereGeometry(1, 48, 32);
/** Points spread evenly over it, on which it comes to rest. */
export const TIPS = Float32Array.from(Array.from({ length: 150 }, (_, k) => { const y = 1 - (2 * k + 1) / 150, s = Math.sqrt(1 - y * y), a = k * 2.39996323; return [Math.cos(a) * s, y, Math.sin(a) * s]; }).flat()); // prettier-ignore
