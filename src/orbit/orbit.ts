/** The third age: haze instead of night, the rings of an old sky instrument turning round her, and one ring of living light. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";
import { AIR } from "../lake/lake";

export class Sky {
  readonly mesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  constructor() {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(900, 48, 32),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, uniforms: { ...worldUniforms, uShow: { value: 1 } },
        vertexShader: /* glsl */ `varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,
        fragmentShader: /* glsl */ `varying vec3 d; uniform float uShow; ${NOISE} ${WORLD} ${AIR} void main() { vec3 n = normalize(d); vec3 c = mix(mix(vec3(.002, .0018, .006), night(n), uNight), mix(haze(n), deep(n), uNight), uHaze); gl_FragColor = vec4(mix(c, vec3(1.25, 1.2, 1.35), uDawn) * uShow, 1.); }`,
      }),
    ); // prettier-ignore
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -5;
  }
}

const TAU = Math.PI * 2;
/** A flat band bent into a circle, with chamfered edges: radius, width along the axis, thickness. */
function band(radius: number, width: number, thick: number): THREE.BufferGeometry {
  const c = thick * 0.28, w = width / 2, h = thick / 2, shape = [[-w + c, h], [w - c, h], [w, h - c], [w, -h + c], [w - c, -h], [-w + c, -h], [-w, -h + c], [-w, h - c]]; // prettier-ignore
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [], S = 256; // prettier-ignore
  for (let e = 0; e < 8; e++) {
    const a = shape[e], b = shape[(e + 1) % 8], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, base = pos.length / 3; // prettier-ignore
    for (let i = 0; i <= S; i++) for (const [q, s] of [[a, 0], [b, 1]] as const) {
      const t = (i / S) * TAU, r = radius + q[1]; // prettier-ignore
      pos.push(Math.cos(t) * r, Math.sin(t) * r, q[0]); nor.push(Math.cos(t) * ny, Math.sin(t) * ny, nx); uv.push(i / S, e === 0 ? 1 + (s ? 1 - c / width : c / width) * 0.98 : e === 4 ? 3 + s : -1); // prettier-ignore
    }
    for (let i = 0; i < S; i++) { const k = base + i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } // prettier-ignore
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); // prettier-ignore
  return g;
}

/** Specks that hang in the air and show how deep it is. */
export function motes(): THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const n = 1500, g = new THREE.BufferGeometry(), seed = new Float32Array(n * 4); // prettier-ignore
  for (let i = 0; i < n * 4; i++) seed[i] = (Math.imul(i + 1, 2654435761) >>> 0) / 4294967296;
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4)); // prettier-ignore
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uShow: { value: 0 }, uPixel: { value: 800 } },
    vertexShader: /* glsl */ `attribute vec4 aSeed; uniform float uTime, uPixel, uShow; varying float vA; void main() { vec3 p = (aSeed.xyz - .5) * vec3(230., 170., 250.) + vec3(sin(uTime * .11 + aSeed.w * 40.) * 9., mod(uTime * (.5 + aSeed.w) * 1.3 + aSeed.y * 170., 170.) - aSeed.y * 170., cos(uTime * .09 + aSeed.x * 40.) * 9.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = .10 + .34 * pow(aSeed.w, 6.); gl_PointSize = clamp(s * uPixel / -mv.z, 1., 7.); vA = uShow * clamp(s * uPixel / -mv.z, .15, 1.) * (.4 + .6 * sin(uTime * .8 + aSeed.x * 60.)) * smoothstep(6., 30., -mv.z); }`,
    fragmentShader: /* glsl */ `varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1.0, .88, 1.5) * max(vA, 0.) * smoothstep(.5, .1, d), 1.); }`,
  }); // prettier-ignore
  const p = new THREE.Points(g, m);
  p.frustumCulled = false; p.renderOrder = 6; // prettier-ignore
  return p;
}

export class Instrument {
  readonly group = new THREE.Group();
  readonly metal: THREE.ShaderMaterial;
  readonly plasma: THREE.ShaderMaterial;
  private readonly rings: { mesh: THREE.Mesh; speed: number; lean: number; phase: number }[] = [];
  readonly halo: THREE.Points;
  constructor() {
    this.metal = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: true, uniforms: { ...worldUniforms, uShow: { value: 0 }, uTime: { value: 0 }, uNone: { value: 0 } },
      vertexShader: /* glsl */ `varying vec3 vN, vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec3 vN, vW; varying vec2 vUv; uniform float uShow, uTime; ${NOISE} ${WORLD}
        float groove(float x, float w) { float d = fwidth(x); return 1. - smoothstep(w, w + max(d, .002) * 1.5, abs(x)); }
        float cut(vec2 p) { // graduations and invented characters, engraved in the outer and inner face
          float a = p.x * 360., s = 0.; s = max(s, groove(p.y - .10, .012)); s = max(s, groove(p.y - .90, .012)); s = max(s, groove(p.y - .36, .008));
          float f1 = abs(fract(a) - .5), f10 = abs(fract(a / 10.) - .5); s = max(s, (1. - smoothstep(.06, .06 + fwidth(a) * 1.5, .5 - f1)) * step(.10, p.y) * step(p.y, .24)); s = max(s, (1. - smoothstep(.012, .012 + fwidth(a / 10.) * 1.5, .5 - f10)) * step(.10, p.y) * step(p.y, .36));
          vec2 g = vec2(a / 5., (p.y - .42) / .42); if (g.y > 0. && g.y < 1.) { vec2 id = vec2(floor(g.x), 3.), q = vec2(fract(g.x), g.y); vec3 r = h33(vec3(id, 1.)), t = h33(vec3(id, 7.)); float d = 9.; vec2 A = vec2(.25 + .5 * r.x, .12 + .3 * r.y), B = vec2(.25 + .5 * t.x, .6 + .3 * t.y), C = vec2(.25 + .5 * r.z, .5); vec2 e = B - A, u = q - A; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); e = C - B; u = q - B; d = min(d, length(u - e * clamp(dot(u, e) / dot(e, e), 0., 1.))); d = min(d, abs(length(q - vec2(.5, .34 + .3 * t.z)) - .13 * step(.45, t.x) - 9. * step(t.x, .45))); s = max(s, 1. - smoothstep(.045, .045 + fwidth(g.x) * 1.4, d)); }
          return s; }
        void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float s = 0.; if (vUv.y > .999) { vec2 p = vec2(vUv.x, fract(vUv.y - (vUv.y >= 3. ? 3. : 1.))); s = cut(p); }
          float brush = vnoise(vec3(vUv.x * 2600., vUv.y * 40., 1.)); n = normalize(n + (brush - .5) * .10 * vec3(0., 0., 1.)); vec3 rf = reflect(-v, n); float wear = fbm(vW * .11); vec3 f0 = mix(vec3(.34, .31, .42), vec3(.66, .61, .74), wear); float fr = pow(1. - max(dot(n, v), 0.), 5.);
          vec3 c = (f0 + (1. - f0) * fr) * (studio(rf, .24) * .42 + haze(rf) * uHaze * .34); c = mix(c, vec3(.030, .022, .060) + vec3(.55, .42, 1.2) * .10, s * .92);
          float dist = length(cameraPosition - vW); vec3 air = mix(vec3(.004, .0035, .011), haze(-v) , uHaze); c = mix(c, air, (1. - exp(-pow(max(dist - 120., 0.) * .0034, 1.4))) * .85); c = mix(c, vec3(1.25, 1.2, 1.35), uDawn); gl_FragColor = vec4(c, uShow); }`,
    }); // prettier-ignore
    const spec: [number, number, number, number, [number, number, number]][] = [[58, 3.0, 1.0, 0.045, [0.40, 0.0, 0]], [50, 2.2, 0.8, -0.075, [0.52, 2.2, 0]], [43.5, 1.6, 0.7, 0.11, [0.46, 4.3, 0]]]; // prettier-ignore
    for (const [r, w, h, speed, tilt] of spec) { const mesh = new THREE.Mesh(band(r, w, h), this.metal); mesh.renderOrder = 3; this.rings.push({ mesh, speed, lean: tilt[0], phase: tilt[1] }); this.group.add(mesh); } // prettier-ignore
    // the ring of light: thousands of sparks that follow one circle and are torn away from it
    const n = 42000, seed = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) seed[i] = Math.random(); // prettier-ignore
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4)); // prettier-ignore
    this.plasma = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, blending: THREE.AdditiveBlending, uniforms: { uTime: { value: 0 }, uShow: { value: 0 }, uRadius: { value: 47 }, uPixel: { value: 800 }, uWild: { value: 0.3 }, uDawn: worldUniforms.uDawn },
      vertexShader: /* glsl */ `attribute vec4 aSeed; uniform float uTime, uRadius, uPixel, uWild, uShow; varying float vA; varying vec3 vC; ${NOISE}
        void main() { float life = fract(aSeed.w + uTime * (.22 + .3 * aSeed.z)), a = aSeed.x * 6.28318 + uTime * .55 + life * .9 * (aSeed.z - .2); vec3 ring = vec3(cos(a), 0., sin(a)); vec3 q = ring * 2.4 + vec3(0., uTime * .5, 0.);
          vec3 tear = vec3(vnoise(q * 1.7) - .5, vnoise(q * 1.7 + 17.) - .5, vnoise(q * 1.7 + 41.) - .5); float loose = pow(aSeed.y, 1.7) * (1. + 5. * uWild * vnoise(q * .8 + 5.)); float rag = smoothstep(.30, .62, vnoise(ring * 3.1 + vec3(0., uTime * .7, 0.))); vec3 p = ring * (uRadius + (aSeed.z - .5) * 1.6) + tear * (3.2 + 15. * loose * life) + vec3(0., (aSeed.y - .5) * .7, 0.) + ring * loose * life * 7.;
          vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(.75, .22, loose) * (1. - life * .6); gl_PointSize = clamp(s * uPixel / -mv.z * .58, 1.2, 6.5); vA = (1. - life) * smoothstep(0., .1, life) * uShow * mix(.62, .8, loose) * (.22 + .95 * rag); vC = mix(vec3(1.6, 1.5, 2.6), vec3(.42, .36, 1.9), smoothstep(.0, .8, loose + life * .5)); }`,
      fragmentShader: /* glsl */ `varying float vA; varying vec3 vC; void main() { float d = length(gl_PointCoord - .5); if (d > .46 || vA < .02) discard; float a = smoothstep(.5, .08, d); gl_FragColor = vec4(vC * a * vA * .62, 1.); }`,
    }); // prettier-ignore
    this.halo = new THREE.Points(g, this.plasma); this.halo.frustumCulled = false; this.halo.renderOrder = 4; this.group.add(this.halo); // prettier-ignore
  }
  /** `spin` is the angle travelled, so that the rings can hurry without jumping. */
  place(spin: number, shake: number, at: THREE.Vector3, eye: THREE.Vector3): void {
    const Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3(1, 0, 0), q = new THREE.Quaternion(), face = new THREE.Quaternion().setFromUnitVectors(Z, eye.clone().sub(at).normalize()); // prettier-ignore
    this.group.position.copy(at);
    // the rings wobble round the line of sight like a slowing top: they frame her and never cross her face
    for (const r of this.rings) {
      const turn = r.phase + spin * r.speed * 9, lean = r.lean + 0.13 * Math.sin(spin * 0.8 + r.phase) + shake * 0.12; // prettier-ignore
      r.mesh.quaternion.copy(face).multiply(q.setFromAxisAngle(Z, turn)).multiply(new THREE.Quaternion().setFromAxisAngle(X, lean)).multiply(new THREE.Quaternion().setFromAxisAngle(Z, spin * r.speed * 4 - turn)); // prettier-ignore
    }
    this.halo.rotation.set(0.30 + 0.07 * Math.sin(spin * 0.5) + shake * 0.05, 0, 0.10 + 0.05 * Math.cos(spin * 0.37));
  }
}
