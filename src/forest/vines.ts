/** The roots that take hold of her: where she is hung up one of them comes down, winds itself round the tip of the rubber, draws tight and is bent by her pull. Let go, it unwinds first and swings away. */
import * as THREE from "three";
import type { Hook } from "../physics/rubber";
import { clamp, mix, smooth } from "../score";

const N = 132, SIDES = 9, MOST = 8, TURNS = 2.35, GIRTH = 1.75; // prettier-ignore
interface Vine { hook: Hook | null; age: number; left: number; side: number; seed: number; tip: THREE.Vector3; into: THREE.Vector3; /** Middle of the rubber where the coil lies, and how thick it is there before it is laced in. */ neck: THREE.Vector3; thick: number; /** The points of the rubber that can come to lie there. */ close: number[]; mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> } // prettier-ignore

export class Vines {
  readonly group = new THREE.Group();
  /** For the rubber: where it is laced in (her own space) and how tightly; and which way the tip points. */
  readonly laced = Array.from({ length: 6 }, () => new THREE.Vector4());
  readonly out = Array.from({ length: 6 }, () => new THREE.Vector4(1, 0, 0, 2));
  /** Clears the depth behind them, so that no other root cuts them to pieces. */
  private readonly veil = new THREE.ShaderMaterial({ transparent: true, colorWrite: false, depthFunc: THREE.AlwaysDepth, side: THREE.DoubleSide, vertexShader: "void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }", fragmentShader: "void main() { gl_FragColor = vec4(0.); }" });
  private readonly all: Vine[] = [];
  private readonly material: THREE.ShaderMaterial;
  onTight: () => void = () => {};
  constructor(bark: Record<string, THREE.IUniform>) {
    this.material = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { uFine: bark.uFine, uFineN: bark.uFineN, uKey: bark.uKey, uMoon: { value: new THREE.Vector3(-96, 118, 92) } },
      vertexShader: `attribute float aThick; varying vec3 vN, vW; varying vec2 vUv; varying float vT; void main() { vW = position; vN = normal; vUv = uv; vT = aThick; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: `varying vec3 vN, vW; varying vec2 vUv; varying float vT; uniform sampler2D uFine, uFineN; uniform vec3 uKey, uMoon;
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uFineN, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 1.5);
          vec3 al = pow(texture2D(uFine, vUv).rgb, vec3(1.7)); float L = dot(al, vec3(.3, .6, .1)) * 1.15, key = max(dot(n, normalize(uMoon - vW)), 0.), rim = pow(1. - max(dot(n, v), 0.), 3.), wet = pow(max(dot(n, normalize(normalize(uMoon - vW) + v)), 0.), 46.);
          float l = L * (.05 + 1.25 * key * key + .12 * max(n.y, 0.)) + .035 * rim + wet * .30 * smoothstep(.02, .2, L); l *= .35 + .65 * smoothstep(-.5, .6, dot(n, v)); vec3 c = l * mix(vec3(1.95, .50, .92), vec3(2.15, .82, .98), smoothstep(0., .35, l)) + vec3(.016, .003, .008); gl_FragColor = vec4(c * 1.25, 1.); }` }); // prettier-ignore
  }
  reset(): void { for (const v of this.all) { this.group.remove(v.mesh); v.mesh.geometry.dispose(); } this.all.length = 0; for (const l of this.laced) l.w = 0; } // prettier-ignore
  /** They begin to unwind; the rubber goes a moment later. */
  loosen(): void { for (const v of this.all) if (v.left < 0) v.left = 0; } // prettier-ignore
  get busy(): boolean { return this.all.length > 0; } // prettier-ignore

  /** `shape` is the rubber as it is now, `her` where it hangs on the stage. */
  step(dt: number, t: number, hooks: readonly Hook[], shape: Float32Array, rest: Float32Array, her: THREE.Object3D): void {
    for (const h of hooks) if (!this.all.some((v) => v.hook === h) && this.all.length < MOST) {
      const g = new THREE.BufferGeometry(), n = N * (SIDES + 1); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setAttribute("aThick", new THREE.BufferAttribute(new Float32Array(n), 1)); // prettier-ignore
      g.setIndex(new THREE.BufferAttribute(INDEX, 1));
      const mesh = new THREE.Mesh(g, this.material); mesh.frustumCulled = false; mesh.renderOrder = 1.5; this.group.add(mesh); { const w = new THREE.Mesh(g, this.veil); w.frustumCulled = false; w.renderOrder = 0.98; mesh.add(w); } // prettier-ignore
      const close: number[] = [], hx = rest[h.point], hy = rest[h.point + 1], hz = rest[h.point + 2]; for (let q = 0; q < rest.length; q += 3) { const a = rest[q] - hx, b = rest[q + 1] - hy, c = rest[q + 2] - hz; if (a * a + b * b + c * c < 420) close.push(q); } // prettier-ignore
      const x = h.at.x - rest[h.point]; this.all.push({ hook: h, age: 0, left: -1, side: Math.abs(x) > 4 ? Math.sign(x) : h.at.x < -0.4 ? -1 : 1, seed: this.all.length * 2.39 + Math.abs(h.at.y), tip: new THREE.Vector3(), into: new THREE.Vector3(), neck: new THREE.Vector3(), thick: 4, close, mesh }); // prettier-ignore
    }
    for (const l of this.laced) l.w = 0;
    her.updateMatrixWorld(); INV.copy(her.matrixWorld).invert(); let k = 0; // prettier-ignore
    for (let i = this.all.length - 1; i >= 0; i--) {
      const v = this.all[i], was = v.age; v.age += dt; if (v.hook && !hooks.includes(v.hook)) { v.hook = null; if (v.left < 0) v.left = 0; } if (v.left >= 0) v.left += dt; // prettier-ignore
      if (v.left > 1.9) { this.group.remove(v.mesh); v.mesh.geometry.dispose(); this.all.splice(i, 1); continue; } // prettier-ignore
      if (v.hook) { const p = v.hook.point; v.tip.set(shape[p], shape[p + 1], shape[p + 2]); v.into.set(rest[p], rest[p + 1], rest[p + 2] - 3).sub(v.tip).normalize(); // prettier-ignore
        // where the coil is to lie: the middle of what is there, five units in from the tip
        const [tx, ty, tz] = [v.tip.x, v.tip.y, v.tip.z], [ix, iy, iz] = [v.into.x, v.into.y, v.into.z]; let n = 0, x = 0, y = 0, z = 0, r2 = 0; // prettier-ignore
        for (const q of v.close) { const a = shape[q] - tx, b = shape[q + 1] - ty, c = shape[q + 2] - tz, s = a * ix + b * iy + c * iz; if (s < 4 || s > 6.4) continue; const d = a * a + b * b + c * c - s * s; if (d > 170) continue; n++; x += a; y += b; z += c; } // prettier-ignore
        if (n > 5) { P7.set(tx + x / n, ty + y / n, tz + z / n); for (const q of v.close) { const a = shape[q] - tx, b = shape[q + 1] - ty, c = shape[q + 2] - tz, s = a * ix + b * iy + c * iz; if (s < 4 || s > 6.4 || a * a + b * b + c * c - s * s > 170) continue; const e = shape[q] - P7.x, f = shape[q + 1] - P7.y, h = shape[q + 2] - P7.z, w = e * ix + f * iy + h * iz; r2 += e * e + f * f + h * h - w * w; } const to = v.age < 0.03 ? 1 : 1 - Math.exp(-14 * dt); v.neck.lerp(P7, to); v.thick += (Math.sqrt(r2 / n) - v.thick) * to; } // prettier-ignore
      }
      const grab = smooth((v.age - 0.10) / 0.42) * (v.left < 0 ? 1 : 1 - smooth(v.left / 0.24)), tight = smooth((v.age - 0.46) / 0.22) * (v.left < 0 ? 1 : 1 - smooth(v.left / 0.10)); if (was < 0.5 && v.age >= 0.5 && v.left < 0) this.onTight(); // prettier-ignore
      if (v.hook && k < 6 && tight > 0) { this.laced[k].set(v.neck.x, v.neck.y, v.neck.z, tight); this.out[k++].set(-v.into.x, -v.into.y, -v.into.z, GIRTH); } // prettier-ignore
      this.draw(v, t, grab, tight, her.matrixWorld);
    }
  }
  private draw(v: Vine, t: number, grab: number, tight: number, her: THREE.Matrix4): void {
    const gone = Math.max(0, v.left), W = P0.copy(v.neck).applyMatrix4(her), D = P1.copy(v.into).transformDirection(her), swing = v.left < 0 ? 0 : 9 * Math.exp(-2.2 * gone) * Math.sin(7.5 * gone), high = 78 * (1 - smooth(v.age / 0.34)) + 115 * smooth((gone - 0.45) / 1.35); // prettier-ignore
    const A = P2.set(W.x + v.side * (11 + 3 * Math.sin(v.seed)) + 0.6 * Math.sin(t * 0.7 + v.seed), 84, W.z - 5), rc = mix(Math.max(4.5, v.thick * 1.45 + 1.4), GIRTH + 0.75, tight) + 0.10 * Math.sin(t * 1.7 + v.seed);
    // it arrives from above, on the side of the coil where it already moves the right way
    const U = P3.copy(A).sub(W); U.addScaledVector(D, -U.dot(D)).normalize(); const V = P4.copy(D).cross(U).multiplyScalar(v.side), a0 = Math.PI / 2, coil = 0.56, tail = 0.80, S = P5.copy(W).addScaledVector(V, rc).addScaledVector(D, -1.7); // prettier-ignore
    const g = v.mesh.geometry, pos = g.attributes.position.array as Float32Array, nor = g.attributes.normal.array as Float32Array, uv = g.attributes.uv.array as Float32Array, len = A.distanceTo(S), X = PATH; // prettier-ignore
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1), q = X[i]; // prettier-ignore
      if (s < coil) { const k = s / coil, k2 = k * k, k3 = k2 * k, h1 = 2 * k3 - 3 * k2 + 1, h2 = k3 - 2 * k2 + k, h3 = -2 * k3 + 3 * k2, h4 = k3 - k2; q.copy(A).multiplyScalar(h1).addScaledVector(DOWN, h2 * len * 1.15).addScaledVector(S, h3).addScaledVector(U, -h4 * len * 0.75); } // prettier-ignore
      else { const k = Math.min(1, (s - coil) / (tail - coil)), a = a0 + k * TURNS * 6.2832, r = rc * (1 + 0.05 * Math.sin(a * 1.3 + v.seed)); q.copy(W).addScaledVector(U, Math.cos(a) * r).addScaledVector(V, Math.sin(a) * r).addScaledVector(D, -1.7 + 3.6 * k); // prettier-ignore
        if (s > tail) { const e = (s - tail) / (1 - tail), L = 15; q.addScaledVector(U, -Math.sin(a) * e * L * 0.55).addScaledVector(V, Math.cos(a) * e * L * 0.55); q.y -= L * e * e * 0.8; q.x += v.side * L * 0.5 * e * e + Math.sin(e * 5 + t * 1.1 + v.seed) * 0.8 * e; q.z += 2.5 * e; } } // prettier-ignore
      // free, it simply hangs; what is nearer to its end is caught up first
      const hang = P6.set(A.x + v.side * 3 + Math.sin(s * 5 + v.seed) * 1.6 + swing * s * s, 84 - s * (84 - W.y + 26), W.z - 3 + Math.cos(s * 4 + v.seed) * 1.5), w = clamp(grab * 1.35 - 0.35 * (1 - s)); q.lerp(hang, 1 - w); q.y += high; // prettier-ignore
    }
    FR.set(0, 0, 1);
    for (let i = 0, o = 0; i < N; i++) {
      const s = i / (N - 1), d = P6.copy(X[Math.min(N - 1, i + 1)]).sub(X[Math.max(0, i - 1)]).normalize(); FR.addScaledVector(d, -FR.dot(d)).normalize(); const b = P7.copy(d).cross(FR); // prettier-ignore
      const thick = (s < coil ? mix(1.7, 0.98, s / coil) : s < tail ? 0.98 - 0.26 * ((s - coil) / (tail - coil)) : 0.72 * (1 - ((s - tail) / (1 - tail)) ** 1.6) + 0.05) * (1 + 0.10 * Math.sin(s * 61 + v.seed) + 0.07 * Math.sin(s * 23));
      for (let j = 0; j <= SIDES; j++, o++) { const a = (j / SIDES) * 6.2832, c = Math.cos(a), z = Math.sin(a), nx = FR.x * c + b.x * z, ny = FR.y * c + b.y * z, nz = FR.z * c + b.z * z; pos[o * 3] = X[i].x + nx * thick; pos[o * 3 + 1] = X[i].y + ny * thick; pos[o * 3 + 2] = X[i].z + nz * thick; nor[o * 3] = nx; nor[o * 3 + 1] = ny; nor[o * 3 + 2] = nz; uv[o * 2] = j / SIDES; uv[o * 2 + 1] = s * 15 + v.seed; } // prettier-ignore
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; g.attributes.uv.needsUpdate = true; // prettier-ignore
  }
}
/** Every one of them is woven alike. */
const INDEX = Uint16Array.from(Array.from({ length: (N - 1) * SIDES }, (_, k) => { const p = Math.floor(k / SIDES) * (SIDES + 1) + (k % SIDES), q = p + SIDES + 1; return [p, q, p + 1, q, q + 1, p + 1]; }).flat()); // prettier-ignore
const vec = (): THREE.Vector3 => new THREE.Vector3(), P0 = vec(), P1 = vec(), P2 = vec(), P3 = vec(), P4 = vec(), P5 = vec(), P6 = vec(), P7 = vec(), FR = vec(), DOWN = new THREE.Vector3(0, -1, 0), INV = new THREE.Matrix4(), PATH = Array.from({ length: N }, vec); // prettier-ignore
