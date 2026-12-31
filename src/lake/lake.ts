/** Where the third age plays: black water under her, and an aisle of giant roots that fades into the haze. */
import * as THREE from "three";
import type { Blow } from "../dance";
import { worldUniforms } from "../her/material";
import { NOISE, WORLD } from "../util/glsl";

export const LEVEL = -35;
export const AIR = /* glsl */ `
uniform float uNight;
vec3 night(vec3 d) { float k = max(dot(d, uBack), 0.), veil = .5 + .8 * air_(d).a; float h = exp(-abs(d.y - .02) * 9.); return vec3(.0025, .002, .007) + uNight * (vec3(.030, .023, .075) + vec3(.13, .10, .27) * pow(k, 10.)) * h * veil; }
vec3 deep(vec3 d) { float k = max(dot(d, uBack), 0.); return haze(d) * mix(vec3(.20, .17, .25), vec3(1.02, .98, 1.), smoothstep(.78, .995, k)); }
vec3 air(vec3 d) { return mix(night(d), deep(d), uHaze); }`;
const rnd = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; // prettier-ignore

class Build {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; idx: number[] = []; stand: number[] = [];
  /** Where the thing that is being built stands, and how much room it needs. */
  at: [number, number, number] = [0, 0, 0];
  tube(path: (k: number) => [number, number, number, number], seg: number, sides: number, lump: number, seed: number): void {
    const base = this.pos.length / 3, u = new THREE.Vector3(1, 0, 0.2);
    for (let i = 0; i <= seg; i++) {
      const k = i / seg, [x, y, z, r] = path(k), a = path(Math.max(0, k - 0.012)), b = path(k + 0.012); // prettier-ignore
      const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), keep = u.addScaledVector(d, -u.dot(d)).normalize(), v = d.clone().cross(keep); // prettier-ignore
      for (let j = 0; j <= sides; j++) {
        const an = ((j % sides) / sides) * Math.PI * 2, w = r * (1 + lump * (Math.sin(an * 2 + k * 9 + seed) * 0.5 + Math.sin(an * 3 - k * 15 + seed * 2) * 0.35 + Math.sin(k * 40 + seed) * 0.2)), n = u.clone().multiplyScalar(Math.cos(an)).addScaledVector(v, Math.sin(an)); // prettier-ignore
        this.pos.push(x + n.x * w, y + n.y * w, z + n.z * w); this.nor.push(n.x, n.y, n.z); this.uv.push((j / sides) * Math.max(1, Math.round(r / 3.2)), (i / seg) * 11 + seed); this.stand.push(...this.at); // prettier-ignore
      }
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < sides; j++) { const p = base + i * (sides + 1) + j, q = p + sides + 1; this.idx.push(p, p + 1, q, q, p + 1, q + 1); } // prettier-ignore
  }
  /** Where in the index every pillar begins, and how far it stands from the lens. */
  parts: [number, number][] = [];
  /** The nearest first, so that what they hide need not be painted. */
  private sorted(): number[] { const p = this.parts.map(([from, far], i) => ({ far, own: this.idx.slice(from, this.parts[i + 1]?.[0]) })).sort((a, b) => a.far - b.far); return p.flatMap((x) => x.own); } // prettier-ignore
  done(): THREE.BufferGeometry { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute("aStand", new THREE.Float32BufferAttribute(this.stand, 3)); g.setIndex(this.sorted()); g.computeVertexNormals(); return g; } // prettier-ignore
}
/** An aisle of giant root pillars that lean together far above. */
export function* roots(): Generator<void, THREE.BufferGeometry> {
  const b = new Build(), R = rnd(7); // prettier-ignore
  const pillar = function* (X: number, Z: number, size: number): Generator<void> {
    const far = Math.hypot(X, Z - 110), less = far > 420, side = Math.sign(X), n = 26, tw = (R() - 0.5) * 2.4; b.at = [X, Z, size + 24]; b.parts.push([b.idx.length, far]); // prettier-ignore
    for (let s = 0; s < n; s++) {
      const a0 = (s / n) * 6.283 + R() * 0.5, inner = s % 5 === 0 ? 0.25 : 1, r0 = size * (0.09 + 0.17 * R() ** 1.5), w1 = R() * 6, w2 = R() * 6, arch = R(), H = 330 + 90 * R(), sp = 0.8 + 0.5 * R(), R0 = R() ** 2; // prettier-ignore
      yield; b.tube((k) => {
        const y = LEVEL - 14 + H * k ** 2.1, h = Math.max(0, y - LEVEL), flare = 1 + (0.9 + 1.3 * R0) * sp * Math.exp(-h / 19) + 0.5 * Math.exp(-h / 90), up = Math.max(0, h - 110) / 200, a = a0 + tw * k + 0.4 * Math.sin(k * 7 + w1); // prettier-ignore
        const rad = size * 0.62 * inner * flare * (1 + 0.9 * up * up); // prettier-ignore
        return [X + Math.cos(a) * rad + 5 * Math.sin(h * 0.02 + w2) - side * up * up * (30 + 60 * arch), y, Z + Math.sin(a) * rad + 5 * Math.sin(h * 0.017 + w1), r0 * (1 - 0.45 * k) * (1 + 0.25 * Math.exp(-h / 30))];
      }, less ? 30 : 46, less ? 6 : 8, 0.13, s * 1.7 + X); // prettier-ignore
    }
    for (let s = 0; s < 9; s++) { // aerial roots that hang to the water
      const x = X - side * size * (0.4 + 2.2 * R()), z = Z + (R() - 0.5) * size * 5, r = 0.5 + 1.3 * R() * R(), w = R() * 6, end = R() < 0.6 ? LEVEL - 4 : LEVEL + 20 + 90 * R(); b.at = [x, z, 24]; // prettier-ignore
      b.tube((k) => { const y = end + (300 - end) * k; return [x + 3 * Math.sin(y * 0.03 + w), y, z + 3 * Math.cos(y * 0.024 + w), r * (0.7 + 0.8 * k)]; }, 26, 5, 0.1, s);
    }
  };
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) { const Z = 300 - i * 122 + (R() - 0.5) * 46; yield* pillar(side * (128 + R() * 26 + Math.max(0, i - 5) * -7), Z, 25 + 12 * R()); if (i > 1) yield* pillar(side * (250 + R() * 90), Z - 60, 32 + 14 * R()); } // prettier-ignore
  yield; return b.done();
}
const DROPS = 640;
/** The water she strikes up: every blow throws a crown of drops, and where they are follows from the time alone. */
function splash(her: boolean): THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const g = new THREE.BufferGeometry(), s = new Float32Array(DROPS * 4 * 4), R = rnd(3), who = new Float32Array(DROPS * 4); // prettier-ignore
  for (let i = 0; i < s.length; i++) s[i] = R(); for (let i = 0; i < who.length; i++) who[i] = i % 4; // prettier-ignore
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(DROPS * 12), 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(s, 4)); g.setAttribute("aWho", new THREE.BufferAttribute(who, 1)); // prettier-ignore
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...worldUniforms, uTime: { value: 0 }, uPixel: { value: 800 }, uDrop: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -99, 0)) } },
    vertexShader: `attribute vec4 aSeed; attribute float aWho; uniform float uTime, uPixel; uniform vec4 uDrop[4]; varying float vA; void main() {${her ? ` vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .10, f = abs(d.w), s_ = sign(d.w); vec3 v = vec3(s_ * (16. + 44. * aSeed.x * aSeed.x), 20. * (aSeed.y - .25), 30. * (aSeed.z - .4)) * (.5 + .7 * f); vec3 p = vec3(d.x + s_ * 7. + 5. * (aSeed.w - .5), d.y + (aSeed.y - .45) * 40., 2. + 10. * aSeed.z) + v * (e + .02) - vec3(0., 26. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.20 + .95 * pow(fract(aSeed.x * 17.3 + aSeed.y * 5.), 6.)) * step(fract(aSeed.z * 31.), .22 + .4 * f); gl_PointSize = clamp(s * uPixel / -mv.z, 0., 14.); vA = step(0., e) * step(LEVEL_, p.y) * step(.02, f) * step(.01, s) * smoothstep(1.7, 1.2, e) * clamp(s * uPixel / -mv.z, .25, 1.); } void unused() {`.replace("LEVEL_", LEVEL.toFixed(1)) : ""} vec4 d = uDrop[int(aWho + .5)]; float e = uTime - d.z - aSeed.w * .07, a = aSeed.x * 6.2832, pow_ = d.w * (.45 + .75 * aSeed.y * aSeed.y); vec3 v = vec3(cos(a) * (9. + 13. * aSeed.z), 52. * (.35 + .65 * aSeed.w), sin(a) * (9. + 13. * aSeed.z)) * pow_; vec3 p = vec3(d.x, ${LEVEL.toFixed(1)}, d.y) + vec3(cos(a), 0., sin(a)) * (4. + 5. * d.w) + v * e - vec3(0., 34. * e * e, 0.); vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = (.22 + 1.15 * pow(aSeed.z, 4.)); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 14.); vA = step(0., e) * step(${LEVEL.toFixed(1)}, p.y) * step(.02, d.w) * clamp(s * uPixel / -mv.z, .25, 1.); }`,
    fragmentShader: `varying float vA; ${NOISE} ${WORLD} ${AIR} void main() { vec2 q = (gl_PointCoord - .5) * 2.; float r = dot(q, q); if (r > 1. || vA < .01) discard; vec3 n = vec3(q.x, -q.y, sqrt(1. - r)); float k = pow(max(dot(n, normalize(vec3(-.5, .7, .5))), 0.), 12.); vec3 c = mix(vec3(.05, .04, .11), vec3(.55, .45, .85), pow(1. - n.z, 1.5)) * (.6 + .8 * uHaze) + vec3(2.6, 2.4, 3.2) * k; gl_FragColor = vec4(c, vA * smoothstep(1., .8, r)); }` }); // prettier-ignore
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 5; return p; // prettier-ignore
}

export class Lake {
  readonly drops = splash(false);
  /** The sheet of water that something heavy pushes aside; it stands for a moment and falls back as drops. */
  readonly crown = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 144, 20, true).translate(0, 0.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...worldUniforms, uE: { value: -1 } },
    vertexShader: `uniform float uE; varying vec3 vW; varying float vH, vEdge; ${NOISE} vec3 at(float a, float h) { float k = clamp(uE / .62, 0., 1.), up = sin(3.1416 * pow(k, .62)), n = .45 + .9 * vnoise(vec3(cos(a) * 3.2, sin(a) * 3.2, 2.)) + .45 * vnoise(vec3(cos(a) * 11., sin(a) * 11., uE * 3.)), H = 23. * up * n, r = 13. + 26. * uE + h * h * (5. + 11. * k); return vec3(cos(a) * r, ${LEVEL.toFixed(1)} - .5 + H * h, sin(a) * r - 4.); }
      void main() { float a = atan(position.z, position.x); vec3 p = at(a, position.y); vW = p; vH = position.y; vEdge = vnoise(vec3(cos(a) * 14., sin(a) * 14., position.y * 5. - uE * 9.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float uE; varying vec3 vW; varying float vH, vEdge; ${NOISE} ${WORLD} void main() { float k = clamp(uE / .62, 0., 1.); if (vEdge < smoothstep(.45, 1., vH) * .62 + k * k * .75 - .12) discard; vec3 v = normalize(cameraPosition - vW), n = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(n, v) < 0.) n = -n; n = normalize(n + .55 * (vec3(vnoise(vW * .5), vnoise(vW * .5 + 9.), vnoise(vW * .5 + 17.)) - .5)); float f = .06 + .94 * pow(1. - max(dot(n, v), 0.), 4.); vec3 c = world(reflect(-v, n), .06) * (.25 + f) + vec3(1.8, 1.6, 2.4) * pow(max(dot(n, normalize(normalize(vec3(-.5, .7, .5)) + v)), 0.), 40.) * .6 + vec3(.20, .15, .36) * .5; gl_FragColor = vec4(c, (.30 + .55 * f + .25 * vH) * (1. - k * .6)); }` }));
  /** Liquid metal thrown off her, away from the blow. */
  readonly spray = splash(true);
  /** How many of the pillars are drawn, the nearest first: on slow machines not all of them are needed in the water and behind the glass. */
  pillars(part: number): void { const g = this.giants.geometry; g.setDrawRange(0, this.plain ? Math.floor((g.index!.count * part) / 3) * 3 : Infinity); } // prettier-ignore
  /** On slow machines the reflection is coarser. */
  plain = false;
  readonly group = new THREE.Group();
  readonly water: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly giants: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly mirror = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 });
  readonly eye = new THREE.PerspectiveCamera();
  constructor(bark: THREE.Texture, slope: THREE.Texture, giants: THREE.BufferGeometry) {
    this.giants = new THREE.Mesh(giants, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: { ...worldUniforms, uMap: { value: bark }, uSlope: { value: slope } },
      vertexShader: `attribute vec3 aStand; varying vec3 vW, vN; varying vec2 vUv; varying float vClear; void main() { vec2 a = cameraPosition.xz, d = -a; float l = length(d), k = dot(aStand.xy - a, d) / (l * l); vClear = k > 1. - 30. / l || k < -.2 ? 99. : length(aStand.xy - a - d * max(k, 0.)) - aStand.z; /* whole roots give way when they come between the lens and her */ vW = position; vN = normal; vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: `varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D uMap, uSlope; varying float vClear; ${NOISE} ${WORLD} ${AIR}
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; if (dist < 90. && vnoise(vW * .16) > (dist - 28.) / 62.) discard; if (vClear < 5. && vClear < 5. * vnoise(vW * .16)) discard; vec3 n = normalize(vN); if (dot(n, V) > 0.) n = -n;
          vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); vec3 a = cross(dy, n), b = cross(n, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); vec3 s = texture2D(uSlope, vUv).xyz * 2. - 1.; if (q > 1e-14) n = normalize(n + (T * s.x + B * s.y) * inversesqrt(q) * 2.6 * (1. - smoothstep(250., 700., dist)));
          vec3 al = pow(texture2D(uMap, vUv).rgb, vec3(1.6)); al = mix(vec3(dot(al, vec3(.33))), al, .4) * 1.25; float h = vW.y - (${LEVEL.toFixed(1)}); float wet = exp(-max(h, 0.) / 13.); al *= mix(1., .35, wet); float ao = mix(.45, 1., smoothstep(0., 60., h)) * mix(1., .55 + .45 * smoothstep(-.4, .6, n.y + dot(n, -V)), .8);
          float day = uHaze, rim = pow(1. - max(dot(n, -V), 0.), 2.6);
          vec3 back = normalize(vec3(uBack.x, .25, uBack.z)); float graze = pow(max(dot(n, back) * .5 + .5, 0.), 3.);
          vec3 key = normalize(vec3(-.55, .75, .35)); vec3 L = mix(vec3(.10, .085, .21), vec3(.36, .27, .74), day) * (.35 + .65 * n.y * .5 + .3) + mix(vec3(.60, .54, 1.05), vec3(1.0, .82, 1.55), day) * max(dot(n, key), 0.) * .8 + vec3(1.1, .85, 1.9) * graze * mix(.5, 1.2, day);
          vec3 c = al * L * ao + (rim * .20 + pow(max(dot(reflect(V, n), back), 0.), mix(14., 40., wet)) * (.10 + .5 * wet)) * mix(vec3(.18, .15, .36), vec3(.75, .6, 1.25), day) * ao;
          float f = 1. - exp(-pow(dist / mix(620., 640., uHaze), 1.6)); f = max(f, (1. - exp(-dist / 260.)) * exp(-max(h, 0.) / 20.) * .42); // mist lies on the water
          gl_FragColor = vec4(mix(c, air(normalize(vec3(V.x, V.y, V.z))), clamp(f, 0., 1.)), 1.); }`,
    })); // prettier-ignore
    this.giants.frustumCulled = false;
    const plane = new THREE.CircleGeometry(1500, 96); plane.rotateX(-Math.PI / 2); // prettier-ignore
    this.water = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: { ...worldUniforms, uMirror: { value: this.mirror.texture }, uMat: { value: new THREE.Matrix4() }, uDrop: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0)) }, uTime: { value: 0 }, uStill: { value: 0 }, uDeep: { value: 0 } },
      vertexShader: `varying vec3 vW; varying vec4 vM; uniform mat4 uMat; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vM = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `varying vec3 vW; varying vec4 vM; uniform sampler2D uMirror; uniform vec4 uDrop[8]; uniform float uTime, uStill, uDeep; ${NOISE} ${WORLD} ${AIR}
        float wave(vec2 p) { float h = 0.; if (dot(p, p) > 90000.) return h; for (int i = 0; i < 8; i++) { float e = uTime - uDrop[i].z; if (e < 0. || e > 9.) continue; float r = length(p - uDrop[i].xy), x = r - 34. * e - 2.; h += uDrop[i].w * 1.25 * exp(-x * x / (50. + 60. * e)) * cos(x * .62) * exp(-e * .42) / (1. + r * .008); } return h; }
        void main() {
          vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; vec2 p = vW.xz; float calm = 1. / (1. + dist * .004);
          const float E = .35; float h0 = wave(p); vec2 g = vec2(wave(p + vec2(E, 0.)) - h0, wave(p + vec2(0., E)) - h0) / E;
          vec3 q = vec3(p.x * .055, uTime * .16, p.y * .055); g += (dnoise(q).xz * .030 + dnoise(q * vec3(3.7, 1.7, 3.7) + 9.).xz * .016) * calm * (1. - .72 * uStill);
          vec3 n = normalize(vec3(-g.x, 1., -g.y)); float nv = max(dot(n, -V), 0.02);
          vec2 m = vM.xy / vM.w * .5 + .5; vec3 vn = mat3(viewMatrix) * vec3(n.x, 0., n.z); vec2 o = vec2(vn.x, vn.y - vn.z * .6) * .55 * (1. - .62 * uStill) / (1. + dist * .002);
          vec3 r = vec3(0.); float ws = 0.; for (int i = -3; i <= 3; i++) { float w = exp(-float(i * i) * .22); r += min(texture2D(uMirror, clamp(m + o + vec2(0., float(i) * .0028 * (.4 + dist * .004)), .002, .998)).rgb, vec3(12.)) * w; ws += w; } r /= ws;
          float fr = .02 + .98 * pow(1. - nv, 5.); fr = mix(mix(.17, .85, pow(fr, .85)), .92, uStill * .85); // blacker and brighter than water: a mirror of ink
          vec3 c = vec3(.004, .003, .012) + r * fr * vec3(.86, .84, .98);
          { vec2 s = p + g * 60.; float r = length(s), ray = .7 + .5 * vnoise(vec3(atan(s.y, s.x) * 3., uTime * 1.5, r * .05)); c += vec3(.62, .40, 1.45) * uDeep * (exp(-r * r / 260.) * 1.5 + exp(-r / 26.) * .55 * ray); }
          vec3 R = reflect(V, n); c += world(R, .1) * .05 * length(g) * 3.;
          float f = 1. - exp(-pow(dist / 900., 2.4)); vec3 hd = normalize(vec3(V.x, max(V.y, 0.) + .004, V.z)); gl_FragColor = vec4(mix(c, air(hd), clamp(f, 0., 1.)), 1.); }`,
    })); // prettier-ignore
    this.water.position.y = LEVEL; this.water.renderOrder = -4; this.water.frustumCulled = false; // prettier-ignore
    this.crown.frustumCulled = false; this.crown.visible = false; this.crown.renderOrder = 4; this.group.add(this.crown); // prettier-ignore
    this.group.add(this.drops, this.spray, this.water, this.giants);
  }
  /** Where the visitor has touched the water: when, how hard, x and z. */
  private readonly touches: [number, number, number, number][] = [];
  touch(t: number, x: number, z: number, force: number): void { this.touches.push([t, force, x, z]); if (this.touches.length > 10) this.touches.shift(); } // prettier-ignore
  resize(w: number, h: number): void { const k = this.plain ? 0.28 : 0.5; this.mirror.setSize(Math.ceil(w * k), Math.ceil(h * k)); }
  /** The same view from under the water. */
  reflect(cam: THREE.PerspectiveCamera): void {
    const e = this.eye; e.position.copy(cam.position); e.position.y = 2 * LEVEL - e.position.y; // prettier-ignore
    const d = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), u = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); d.y *= -1; u.y *= -1; e.up.copy(u); e.lookAt(e.position.clone().add(d)); e.updateMatrixWorld(); // prettier-ignore
    e.projectionMatrix.copy(cam.projectionMatrix); e.near = cam.near; e.far = cam.far; // prettier-ignore
    (this.water.material.uniforms.uMat.value as THREE.Matrix4).copy(e.projectionMatrix).multiply(e.matrixWorldInverse);
    // nothing below the water may show in it
    const P = new THREE.Plane(new THREE.Vector3(0, 1, 0), -LEVEL + 0.05).applyMatrix4(e.matrixWorldInverse), c = new THREE.Vector4(P.normal.x, P.normal.y, P.normal.z, P.constant), M = e.projectionMatrix.elements, q = new THREE.Vector4((Math.sign(c.x) + M[8]) / M[0], (Math.sign(c.y) + M[9]) / M[5], -1, (1 + M[10]) / M[14]); // prettier-ignore
    c.multiplyScalar(2 / c.dot(q)); M[2] = c.x; M[6] = c.y; M[10] = c.z + 1; M[14] = c.w; e.projectionMatrixInverse.copy(e.projectionMatrix).invert(); // prettier-ignore
  }
  set(t: number, pixel: number, blows: readonly (readonly number[])[], hits: readonly Blow[], fallen: readonly (readonly [number, number, number, number])[]): void {
    const U = this.water.material.uniforms, all: [number, number, number, number?][] = []; for (const [at, x, z, r] of fallen) all.push([at, 0.10 + 0.10 * r, x, z]); all.push(...this.touches); U.uTime.value = t; // prettier-ignore
    for (let n = 25; n < 34; n++) if (n < 26 || n > 29) all.push([0.07 + (n * 480) / 127, 0.42, 0]);
    for (const b of blows) all.push([b[0] + 0.06, 0.45 + 0.6 * Math.abs(b[1]), b[2] ?? 13 * b[1]]);
    const D = this.drops.material.uniforms, big = blows.filter((b) => b[0] + 0.05 <= t && t - b[0] < 3).slice(-4); D.uTime.value = t; D.uPixel.value = pixel; // prettier-ignore
    (D.uDrop.value as THREE.Vector4[]).forEach((v, i) => { const b = big[i]; if (b) v.set(b[2] ?? 13 * b[1], 0, b[0] + 0.05, 0.35 + 0.75 * Math.abs(b[1])); else v.set(0, 0, -99, 0); }); // prettier-ignore
    const Y = this.spray.material.uniforms, just = hits.filter((b) => b.at <= t && t - b.at < 2.2).slice(-4); Y.uTime.value = t; Y.uPixel.value = pixel; // prettier-ignore
    (Y.uDrop.value as THREE.Vector4[]).forEach((v, i) => { const b = just[i]; if (b) v.set(b.x * 0.4, 1 + b.y, b.at, b.force); else v.set(0, 0, -99, 0); }); // prettier-ignore
    const now = all.filter((x) => x[0] <= t && t - x[0] < 9).sort((a, b) => b[0] - a[0]).slice(0, 8);
    (U.uDrop.value as THREE.Vector4[]).forEach((v, i) => { const x = now[i]; if (x) v.set(x[2], x[3] ?? 0, x[0], x[1]); else v.set(0, 0, -99, 0); }); // prettier-ignore
  }
}
