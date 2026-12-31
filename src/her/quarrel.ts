/** Three ages fight over one head: first in the water, then over herself; until on the last note she falls and meets her image. */
import * as THREE from "three";
import { BARS, head, NOTES, rage, TURNS } from "../dance";
import { clamp, CUE, smooth } from "../score";

/** From here she falls, and her image comes up to meet her; when her chin touches the water; when nothing more of her is to be seen. */
export const FALL = BARS[6] - 0.12, TOUCH = BARS[6] + 0.01, UNDER = TOUCH + 0.16, GATHER = BARS[6] + 3.5; // on the last note she is gone; the water comes to rest; then her pieces begin to come // prettier-ignore
/** How far she has fallen. */
export const fallen = (t: number): number => Math.min(90, 980 * Math.max(0, t - FALL) ** 2);

/** Three ages want the same head. Each holds a part of it, turns as it likes, and gives way to the hand. */
export class Quarrel {
  readonly group = new THREE.Group();
  readonly bounds = [new THREE.Vector2(-99, -5.4), new THREE.Vector2(-5.4, 2.6), new THREE.Vector2(2.6, 99)];
  private a = -5.4; private b = 2.6; private va = 0; private vb = 0; // prettier-ignore
  constructor(geometry: THREE.BufferGeometry, materials: THREE.ShaderMaterial[]) {
    materials.forEach((m, i) => { m.uniforms.uRange.value = this.bounds[i]; const o = new THREE.Mesh(geometry, m); o.frustumCulled = false; o.renderOrder = 2; this.group.add(o); }); this.group.visible = false; // prettier-ignore
  }
  reset(): void { this.a = -30; this.b = 30; this.va = this.vb = 0; } // prettier-ignore
  /** `hand`: where the hand is across her head, in her measure; null when nobody is there. Says who holds most. */
  set(t: number, dt: number, hand: number | null): void {
    const wild = rage(t), on = clamp((t - CUE.flake) / 0.5), hit = NOTES.findLast(([at]) => at <= t), fresh = hit ? Math.exp(-3.2 * (t - hit[0])) : 0, who = hit?.[1] ?? 2, wave = Math.sin(t * 5.1) * 1.6 + Math.sin(t * 8.3 + 1) * 1.1; // prettier-ignore
    let a = -5.4 + wave, b = 2.4 + wave * 0.8; if (who === 0) { a += 9 * fresh; b += 7 * fresh; } else if (who === 1) { a -= 7 * fresh; b -= 9 * fresh; } // prettier-ignore
    const own = TURNS.find(([until]) => t < until); if (own) { a = own[1]; b = own[2]; } // prettier-ignore
    if (hand !== null) { if (hand < -5) { a = 7; b = 9.5; } else if (hand > 2) { a = -11.5; b = -9; } else { a = -12.5 + wave * 0.6; b = 9 + wave * 0.6; } } // prettier-ignore
    if (t > FALL - 0.12) { a = -5.2; b = 2.4; } // all three of them meet the water
    if (t < BARS[0]) { a = -4.5 + 8 * Math.sin(t * 17); b = 2.6 + 8 * Math.sin(t * 21 + 1); } // no turns yet: all of them at once
    if (on === 0) { a = -30; b = 30; } // prettier-ignore
    const hurry = clamp((t - BARS[2]) / 7), k = 190 + 420 * Math.max(hurry, wild), c = 17 + 9 * Math.max(hurry, wild); for (let i = 0, n = Math.max(1, Math.ceil(dt * 240)), d = dt / n; i < n; i++) { /* small steps, or a stumble would throw them off */ this.va += ((a - this.a) * k - this.va * c) * d; this.vb += ((b - this.b) * k - this.vb * c) * d; this.a += this.va * d; this.b += this.vb * d; } this.b = Math.max(this.b, this.a + 0.8); // prettier-ignore
  }
  /** Somebody has touched the water: the image is thrown to one side. */
  jolt(way: number): void { this.va += way * 260; this.vb += way * 230; } // prettier-ignore
  /** Shows the quarrel as far as `much` 0 to 1: at 0 there is only she, at rest; then the two others come in from the sides. */
  show(t: number, much: number, calm: number): void {
    const u = smooth(much), a = -17 + (this.a + 17) * u, b = 14 + (this.b - 14) * u, m = head(t, 1).q, wide = 1 + 1.1 * rage(t) + 0.55 * clamp((t - BARS[2]) / 7) + 1.3 * clamp((t - BARS[6] + 0.62) / 0.5) ** 2; /* furthest apart just before she drops */ this.bounds[0].y = this.bounds[1].x = a; this.bounds[1].y = this.bounds[2].x = b; // prettier-ignore
    this.group.children.forEach((o, i) => { const s = i - 1; o.quaternion.copy(m).slerp(P4.copy(head(t - 0.07 * (i + 1), i === 1 ? Math.max(calm, 0.55) : calm).q).multiply(Q.setFromEuler(E.set(0, s * 0.10 * wide, -s * 0.04 * wide))), u); o.position.set(s * 0.9 * wide * u, 0, i === 1 ? 0 : -0.4 * u); }); // prettier-ignore
  }
  /** Where the two borders lie now. */
  get at(): [number, number] { return [this.a, this.b]; } // prettier-ignore
}

const E = new THREE.Euler(), Q = new THREE.Quaternion(), P4 = new THREE.Quaternion(); // prettier-ignore
