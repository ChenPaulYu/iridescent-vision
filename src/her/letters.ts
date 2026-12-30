/** At the end she goes over into writing: wherever her head has just dissolved a letter is set free, rises, and gathers in the portrait of the stone chamber. */
import * as THREE from "three";
import { random } from "../physics/ball";
import { CUE } from "../score";
import { NOISE } from "../util/glsl";

/** How long it takes until nothing of her is left. */
export const FADE = 1.75;
/** 0 to about 1 over her head: what is low goes first, her eyes last. The same in the skin and in the letters. */
export const ORDER = /* glsl */ `float order(vec3 p) { float eyes = exp(-dot(p.xy - vec2(-.4, 8.6), (p.xy - vec2(-.4, 8.6)) * vec2(.014, .05))) * smoothstep(4., 14., p.z); return clamp(.08 + .52 * (p.y + 16.) / 43. + .26 * (vnoise(p * .24 + 3.) - .3) + .14 * vnoise(p * .9) + .34 * eyes, .0, 1.); }`;

const SIGNS = "INEVERYAGEWECARVEDFACETOHLDSHPURMQBKXZJ", GRID = 8; // prettier-ignore

function sheet(): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d")!, s = 1024 / GRID; // prettier-ignore
  g.font = `600 ${s * 0.72}px "Gelasio", Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; // prettier-ignore
  for (let i = 0; i < GRID * GRID; i++) g.fillText(SIGNS[i % SIGNS.length], ((i % GRID) + 0.5) * s, (Math.floor(i / GRID) + 0.54) * s);
  const t = new THREE.CanvasTexture(c); t.flipY = false; return t; // prettier-ignore
}

export class Letters {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor(rest: Float32Array, normal: Float32Array, n = 1500) {
    const r = random(29), g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), q = new Float32Array(n * 3), s = new Float32Array(n * 4), V = rest.length / 3; // prettier-ignore
    for (let i = 0; i < n; i++) { let v = 0; do v = Math.floor(r() * V); while (rest[v * 3 + 1] < -13); for (let c = 0; c < 3; c++) { p[i * 3 + c] = rest[v * 3 + c]; q[i * 3 + c] = normal[v * 3 + c]; } for (let c = 0; c < 4; c++) s[i * 4 + c] = r(); } // prettier-ignore
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(q, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(s, 4)); // prettier-ignore
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uSigns: { value: sheet() }, uT: { value: 0 }, uPixel: { value: 800 }, uHead: { value: new THREE.Matrix4() } },
      vertexShader: /* glsl */ `attribute vec4 aSeed; uniform float uT, uPixel; uniform mat4 uHead; varying float vA, vTurn; varying vec2 vSign; ${NOISE} ${ORDER}
        vec3 at(float e, vec3 p, vec3 n) { float up = 3. * e + (9. + 17. * aSeed.x) * e * e; vec3 w = vec3(vnoise(p * .06 + e * .55) - .5, 0., vnoise(p * .06 + 31. + e * .55) - .5); return p + n * (3.5 + 7. * aSeed.y) * (1. - exp(-1.8 * e)) + vec3(0., up, 0.) + w * 30. * e; }
        void main() { float born = order(position) * ${FADE.toFixed(2)}, e = uT - born, in_ = max(uT - ${(CUE.chamber - CUE.turn).toFixed(1)}, 0.); gl_Position = vec4(0., 0., 3., 1.); vA = 0.; if (e < 0.) return;
          vec3 p = at(e - in_, (uHead * vec4(position, 1.)).xyz, normalize(mat3(uHead) * normal)); float home = smoothstep(.0, 1., (in_ - .7 * aSeed.z) / 2.1); // in the chamber all of it is drawn into the portrait
          vec3 to = vec3(0., 52., 0.) - p; p += to * home * home + cross(normalize(to + .01), vec3(0., 1., 0.)) * sin(home * 3.1416) * 16.;
          vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float s = mix(1.7, 5.2, pow(aSeed.w, 2.4)) * (1. - .7 * home); gl_PointSize = clamp(s * uPixel / -mv.z, 2., 90.); vA = smoothstep(0., .10, e) * (1. - smoothstep(.80, 1., home)) * (.45 + .75 * aSeed.y) * (1. + 1.2 * exp(-e * 7.)) * smoothstep(8., 26., -mv.z); vTurn = (aSeed.z - .5) * (.5 + 1.6 * e); float k = floor(aSeed.x * ${GRID * GRID}.); vSign = vec2(mod(k, ${GRID}.), floor(k / ${GRID}.)); }`,
      fragmentShader: /* glsl */ `varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q * 1.25; if (max(abs(q.x), abs(q.y)) > .5 || vA < .01) discard; vec2 u = (vSign + q + .5) / ${GRID}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.).r; gl_FragColor = vec4(vec3(1.0, .86, 1.42) * core * min(vA, 1.6) + vec3(.20, .12, .55) * glow * .30 * vA, min(core * vA, 1.) * .75); }` })); // prettier-ignore
    this.points.frustumCulled = false; this.points.renderOrder = 8; this.points.visible = false; // prettier-ignore
  }
}
