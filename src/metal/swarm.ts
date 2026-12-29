/** Lumps of crumpled metal that the magnet draws in, holds, and lets go of. A click throws them off; a double click throws all of them hard. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";
import { CUE, SCATTER } from "../score";

const N = 72;
/** The body that the lumps land on: half sizes of an ellipsoid round the mask. */
const R = new THREE.Vector3(12.2, 25.4, 10.5);
const C = new THREE.Vector3(-0.4, 3.2, 1.5);

function random(seed: number): () => number {
  let s = seed;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // prettier-ignore
}
/** A ball of foil: planes cut it again and again, which leaves flat facets and sharp folds. */
function lump(seed: number): THREE.BufferGeometry {
  const r = random(seed), g = new THREE.IcosahedronGeometry(1, 14), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(); // prettier-ignore
  const cuts = Array.from({ length: 46 }, () => ({ n: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), d: 0.66 + r() * 0.3 }));
  const stretch = new THREE.Vector3(0.8 + r() * 0.3, 1 + r() * 0.45, 0.8 + r() * 0.3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let d = 1.08;
    for (const c of cuts) { const k = v.dot(c.n); if (k > 0.05) d = Math.min(d, c.d / k); } // prettier-ignore
    v.multiplyScalar(d).multiply(stretch);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export class Swarm {
  readonly group = new THREE.Group();
  readonly material: THREE.ShaderMaterial;
  /** Called for a hard landing and for a lump that rolls along. */
  onHit: (strength: number) => void = () => {};
  onRoll: () => void = () => {};
  private readonly p = new Float32Array(N * 3);
  private readonly v = new Float32Array(N * 3);
  private readonly seat = new Float32Array(N * 3);
  private readonly q: THREE.Quaternion[] = [];
  private readonly w = new Float32Array(N * 3);
  private readonly size = new Float32Array(N);
  private readonly touched = new Float32Array(N).fill(-9);
  private readonly meshes: THREE.InstancedMesh[] = [];
  private rnd = random(7);
  private clock: number = CUE.magnet;
  private fling = 0;

  constructor() {
    this.material = new THREE.ShaderMaterial({
      uniforms: { ...worldUniforms, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uShow: { value: 1 }, uDim: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: /* glsl */ `varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${NOISE} ${WORLD}
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN + (vec3(vnoise(vL * 7.), vnoise(vL * 7. + 9.), vnoise(vL * 7. + 21.)) - .5) * .34);
          float fold = fbm(vL * 2.2), rough = .10 + .22 * fold; vec3 f0 = mix(vec3(.60, .58, .66), vec3(.80, .77, .84), fold), rf = reflect(-v, n); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * min(studio(rf, rough), vec3(2.2)) * (.20 + .34 * fold); vec3 h = normalize(normalize(vec3(-.35, .86, .62)) + v); c += f0 * uKey * pow(max(dot(n, h), 0.), 60.) * .16;
          float rust = smoothstep(.56, .72, fbm(vL * 1.3 + 4.)); c = mix(c, vec3(.030, .022, .034) * (1. + 3. * max(n.y, 0.)), rust * .55); c = c * uDim * uShow; float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, mix(haze(-v), vec3(1.25, 1.2, 1.35), uDawn), air * uHaze); gl_FragColor = vec4(c, 1.); }`,
    });
    for (let k = 0; k < 4; k++) { const m = new THREE.InstancedMesh(lump(k * 31 + 5), this.material, N / 4); m.frustumCulled = false; this.meshes.push(m); this.group.add(m); } // prettier-ignore
    for (let i = 0; i < N; i++) this.q.push(new THREE.Quaternion());
    this.reset();
  }

  reset(): void {
    this.rnd = random(7);
    const r = this.rnd;
    for (let i = 0; i < N; i++) {
      this.size[i] = 0.75 + 2.9 * r() ** 2.4;
      const a = r() * 6.283, d = 60 + r() * 60; // prettier-ignore
      this.p.set([Math.cos(a) * d, (r() - 0.5) * 120, Math.sin(a) * d * 0.8 - 10], i * 3);
      this.v.set([0, 0, 0], i * 3);
      this.w.set([(r() - 0.5) * 6, (r() - 0.5) * 6, (r() - 0.5) * 6], i * 3);
      // seats lie on the body, more of them where the field comes out: at the crown and at the chin
      const s = Math.sign(r() - 0.5) * r() ** 0.55 * 0.95, f = r() * 6.283, o = Math.sqrt(1 - s * s); // prettier-ignore
      this.seat.set([Math.cos(f) * o, s, Math.sin(f) * o], i * 3);
      this.q[i].set(r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      this.touched[i] = -9;
    }
    this.clock = CUE.magnet;
    this.fling = 0;
  }
  /** Lets go. `all` throws every lump, and harder. */
  scatter(all: boolean): void {
    this.fling = all ? 2 : 1;
  }

  /** Brings the lumps to song time `t` in steps of a sixtieth of a second. */
  to(t: number, quiet = false): void {
    if (t < this.clock - 0.5) this.reset();
    if (t < CUE.magnet) return;
    let n = 0;
    while (this.clock < t && n++ < 2400) {
      const next = this.clock + 1 / 60;
      if (SCATTER.some((s) => s > CUE.magnet && s >= this.clock && s < next)) this.scatter(false);
      this.step(quiet || t - next > 0.2);
      this.clock = next;
    }
  }
  private step(quiet: boolean): void {
    const { p, v, seat, size, w } = this, dt = 1 / 60, r = this.rnd, fling = this.fling; // prettier-ignore
    this.fling = 0;
    for (let i = 0; i < N; i++) {
      const k = i * 3, s = size[i]; // prettier-ignore
      const sx = C.x + seat[k] * (R.x + s * 0.7), sy = C.y + seat[k + 1] * (R.y + s * 0.7), sz = C.z + seat[k + 2] * (R.z + s * 0.7); // prettier-ignore
      let dx = sx - p[k], dy = sy - p[k + 1], dz = sz - p[k + 2]; // prettier-ignore
      const d = Math.hypot(dx, dy, dz) || 1;
      dx /= d; dy /= d; dz /= d; // prettier-ignore
      if (fling && (fling === 2 || r() > 0.25)) {
        const ox = p[k] - C.x, oy = (p[k + 1] - C.y) * 0.45, oz = p[k + 2] - C.z, l = Math.hypot(ox, oy, oz) || 1, f = (fling === 2 ? 120 : 74) * (0.55 + r() * 0.75); // prettier-ignore
        v[k] = (ox / l + (r() - 0.5) * 0.7) * f; v[k + 1] = (oy / l + (r() - 0.35) * 0.8) * f; v[k + 2] = (oz / l + (r() - 0.5) * 0.7) * f; // prettier-ignore
        w[k] = (r() - 0.5) * 16; w[k + 1] = (r() - 0.5) * 16; w[k + 2] = (r() - 0.5) * 16; // prettier-ignore
      }
      // a magnet pulls harder the closer the iron comes, and holds it there
      const pull = d > 9 ? 78 + 900 / d : d * 19, drag = d > 9 ? 0.985 : 0.86; // prettier-ignore
      v[k] = (v[k] + dx * pull * dt) * drag; v[k + 1] = (v[k + 1] + dy * pull * dt) * drag; v[k + 2] = (v[k + 2] + dz * pull * dt) * drag; // prettier-ignore
      if (d > 9) { const sw = 26 * dt; v[k] += -dz * sw; v[k + 2] += dx * sw; } // the field turns them as they come // prettier-ignore
      p[k] += v[k] * dt; p[k + 1] += v[k + 1] * dt; p[k + 2] += v[k + 2] * dt; // prettier-ignore
      // land on the body
      const ex = (p[k] - C.x) / (R.x + s * 0.62), ey = (p[k + 1] - C.y) / (R.y + s * 0.62), ez = (p[k + 2] - C.z) / (R.z + s * 0.62), e = Math.hypot(ex, ey, ez); // prettier-ignore
      if (e < 1) {
        let nx = ex / R.x, ny = ey / R.y, nz = ez / R.z; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; // prettier-ignore
        p[k] = C.x + (p[k] - C.x) / e; p[k + 1] = C.y + (p[k + 1] - C.y) / e; p[k + 2] = C.z + (p[k + 2] - C.z) / e; // prettier-ignore
        const vn = v[k] * nx + v[k + 1] * ny + v[k + 2] * nz;
        if (vn < 0) {
          const b = -vn * 1.28;
          v[k] += nx * b; v[k + 1] += ny * b; v[k + 2] += nz * b; // prettier-ignore
          if (vn < -9) { if (!quiet) { if (this.clock - this.touched[i] > 0.2) this.onHit(Math.min(1, -vn / 80)); else this.onRoll(); } this.touched[i] = this.clock; } // prettier-ignore
          w[k] *= 0.7; w[k + 1] *= 0.7; w[k + 2] *= 0.7; // prettier-ignore
        }
      }
      if (d < 4) { w[k] *= 0.9; w[k + 1] *= 0.9; w[k + 2] *= 0.9; } // prettier-ignore
      const q = this.q[i], h = dt * 0.5, { x, y, z, w: qw } = q; // prettier-ignore
      q.set(x + h * (w[k] * qw + w[k + 1] * z - w[k + 2] * y), y + h * (w[k + 1] * qw + w[k + 2] * x - w[k] * z), z + h * (w[k + 2] * qw + w[k] * y - w[k + 1] * x), qw - h * (w[k] * x + w[k + 1] * y + w[k + 2] * z)).normalize();
    }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], m = (size[i] + size[j]) * 0.95, d2 = x * x + y * y + z * z; // prettier-ignore
      if (d2 >= m * m || d2 === 0) continue;
      const d = Math.sqrt(d2), o = ((m - d) / d) * 0.5; // prettier-ignore
      p[a] -= x * o; p[a + 1] -= y * o; p[a + 2] -= z * o; p[b] += x * o; p[b + 1] += y * o; p[b + 2] += z * o; // prettier-ignore
    }
  }
  /** After the magnet has gone they hang in the haze and circle her, far and near. */
  drift(t: number): void {
    const m = new THREE.Matrix4(), at = new THREE.Vector3(), s = new THREE.Vector3(), q = new THREE.Quaternion(), ax = new THREE.Vector3(); // prettier-ignore
    for (let i = 0; i < N; i++) {
      const g = (k: number): number => (i * k) % 1, r = 62 + 78 * g(0.7549), a = g(0.618) * 6.283 + t * (0.9 / r) * 1.6, few = i % 3 === 0 ? 1 : 0; // prettier-ignore
      at.set(Math.cos(a) * r, (g(0.5698) - 0.5) * 104 + 4 * Math.sin(t * 0.2 + i), Math.sin(a) * r);
      q.setFromAxisAngle(ax.set(g(0.31) - 0.5, g(0.47) - 0.5, g(0.83) - 0.5).normalize(), t * (0.1 + 0.25 * g(0.29)) + i);
      m.compose(at, q, s.setScalar(few * this.size[i] * 1.35));
      this.meshes[i % 4].setMatrixAt(i >> 2, m);
    }
    for (const mesh of this.meshes) mesh.instanceMatrix.needsUpdate = true;
  }
  /** Puts the lumps on the stage; `grow` lets them arrive out of the dark. */
  draw(offset: THREE.Vector3, grow: number): void {
    const m = new THREE.Matrix4(), at = new THREE.Vector3(), s = new THREE.Vector3(); // prettier-ignore
    for (let i = 0; i < N; i++) {
      const mesh = this.meshes[i % 4];
      m.compose(at.set(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]).add(offset), this.q[i], s.setScalar(this.size[i] * grow));
      mesh.setMatrixAt(i >> 2, m);
    }
    for (const mesh of this.meshes) mesh.instanceMatrix.needsUpdate = true;
  }
}
