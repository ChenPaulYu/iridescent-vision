/** She has sunk. Then, piece by piece and without haste, letters come up out of the water, drift, and find their place, until they are her face; the eyes come last. */
import * as THREE from "three";
import { random } from "../physics/ball";
import type { Likeness } from "../chamber/verse";
import { CUE } from "../score";
import { GATHER } from "./quarrel";
import { NOISE } from "../util/glsl";

const SIGNS = "INEVERYAGEWECARVEDFACETOHLDSHPURMQBKXZJ", GRID = 8; // prettier-ignore

/** All letters on one sheet. */
function sheet(): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d")!, s = 1024 / GRID; // prettier-ignore
  g.font = `600 ${s * 0.72}px "Gelasio", Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; // prettier-ignore
  for (let i = 0; i < GRID * GRID; i++) g.fillText(SIGNS[i % SIGNS.length], ((i % GRID) + 0.5) * s, (Math.floor(i / GRID) + 0.54) * s);
  const t = new THREE.CanvasTexture(c); t.flipY = false; return t; // prettier-ignore
}

export class Runes {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor(face: Likeness, sea: number) {
    const n = face.light.length, r = random(61), g = new THREE.BufferGeometry(); // prettier-ignore
    g.setAttribute("position", new THREE.BufferAttribute(face.at, 3)); g.setAttribute("aLight", new THREE.BufferAttribute(face.light, 1)); g.setAttribute("aSize", new THREE.BufferAttribute(face.size, 1)); g.setAttribute("aSeed", new THREE.BufferAttribute(Float32Array.from({ length: n * 4 }, r), 4)); // prettier-ignore
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uSigns: { value: sheet() }, uT: { value: 0 }, uPixel: { value: 800 } },
      vertexShader: /* glsl */ `attribute vec4 aSeed; attribute float aLight, aSize; uniform float uT, uPixel; varying float vA, vTurn, vHot; varying vec2 vSign; ${NOISE}
        void main() {
          const float LAST = ${(CUE.chamber - GATHER).toFixed(3)}; float eyes = exp(-dot(position.xy - vec2(-.4, 8.6), (position.xy - vec2(-.4, 8.6)) * vec2(.016, .07))), mouth = exp(-dot(position.xy - vec2(-1.2, -2.9), (position.xy - vec2(-1.2, -2.9)) * vec2(.05, .16))), T = min(uT, LAST), in_ = max(uT - LAST, 0.), order_ = clamp(.70 * pow(aSeed.z, .55) + .14 * vnoise(position * .22 + 4.) + .30 * max(eyes, mouth) - .05, 0., 1.), d = 3.25 * order_, k0 = clamp((T - d) / (1.35 + .45 * aSeed.w), 0., 1.), k = k0 * k0 * (3. - 2. * k0); gl_Position = vec4(0., 0., 3., 1.); vA = vHot = 0.; if (T < d) return;
          vec3 to = position * .84 + vec3(.6, -12.5, -3.), from = vec3(to.x * 1.5 + (aSeed.x - .5) * 44., ${(sea - 4).toFixed(1)}, to.z + (aSeed.y - .5) * 40.);
          vec3 p = mix(from, to, k); p += sin(k * 3.1416) * vec3(9. * (vnoise(vec3(aSeed.xy * 30., uT * .5)) - .5), 2. + 9. * aSeed.w, 7. * (aSeed.x - .5)); { float a = (1. - k) * (1. - k) * (1.5 * aSeed.x - .3), c = cos(a), s = sin(a); p.xz = mat2(c, -s, s, c) * p.xz; }
          p += .22 * vec3(sin(uT * 7. + aSeed.x * 40.), sin(uT * 6. + aSeed.y * 40.), 0.) * k;
          float L = max(0., T - LAST + .75 * aSeed.y) * .8; p += normalize(vec3(position.x, 4., position.z)) * 16. * L + vec3(0., 24. * L + 70. * L * L * (.5 + aSeed.w), 0.); // and up
          float home = smoothstep(0., 1., (in_ - .7 * aSeed.z) / 2.1); vec3 way = vec3(0., 52., 0.) - p; p += way * home * home + cross(normalize(way + .01), vec3(0., 1., 0.)) * sin(home * 3.1416) * 16.;
          vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = aSize * mix(2.2 + 4.2 * smoothstep(.95, 1., aSeed.w), 1.5, k) * (1. - .6 * home); gl_PointSize = clamp(s * uPixel / -mv.z, 2., 60.);
          float dry = in_ > 0. ? 1. : smoothstep(${(sea - 0.6).toFixed(1)}, ${(sea + 0.8).toFixed(1)}, p.y); vHot = .45 * (1. - k) + exp(-abs(T - d - 1.2) * 5.) * .55; /* it lights up when it finds its place */ vA = dry * mix(.42, .03 + .85 * aLight * aLight, k) * (1. - smoothstep(.80, 1., home)) * smoothstep(8., 26., -mv.z); vTurn = (1. - k) * (aSeed.z - .5) * 6. + (aSeed.z - .5) * (.25 + 5. * L); float c = floor(aSeed.x * 64.); vSign = vec2(mod(c, 8.), floor(c / 8.)); }`,
      fragmentShader: /* glsl */ `varying float vA, vTurn, vHot; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q * 1.25; if (max(abs(q.x), abs(q.y)) > .5 || vA < .01) discard; vec2 u = (vSign + q + .5) / 8.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.).r; gl_FragColor = vec4(mix(vec3(1.05, .86, 1.5), vec3(2.2, 1.9, 2.8), vHot) * core * min(vA, 1.5) + vec3(.20, .12, .55) * glow * .28 * vA, min(core * vA, 1.) * .8); }` })); // prettier-ignore
    this.points.frustumCulled = false; this.points.renderOrder = 8; this.points.visible = false; // prettier-ignore
  }
  set(t: number): void { const e = t - GATHER; this.points.visible = e > 0 && t < CUE.chamber + 4; this.points.material.uniforms.uT.value = e; } // prettier-ignore
}
