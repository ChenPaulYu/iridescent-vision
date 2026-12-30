/** What was there before her: a seed of dark rock with light in its cracks. It grows while things load, and opens when it is touched. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";

/** An uneven heart: no two beats are as far apart or as strong; each is followed by a smaller one. */
const BEAT = /* glsl */ `float x = t * .36 + .30 * sin(t * .31), k = floor(x), e = (x - k) * 2.8, s = .45 + .55 * dice(k), d = e - .42; return s * (smoothstep(0., .10, e) * exp(-3.4 * max(e - .10, 0.)) + .45 * smoothstep(0., .10, d) * exp(-3. * max(d - .10, 0.)));`;

export class Seed {
  /** Where the hand is, -1 to 1 across the picture: the stone turns towards it. */
  readonly hand = new THREE.Vector2();
  private readonly to = new THREE.Vector2();
  /** Every beat gives it a push another way; between them it glides to rest. */
  private roll(t: number): void {
    const dice = (n: number): number => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); }, x = t * 0.36 + 0.3 * Math.sin(t * 0.31), k = Math.floor(x), e = (1 - Math.exp(-3.4 * (x - k))) / (1 - Math.exp(-3.4)); // prettier-ignore
    const at = (n: number, s: number): number => 1.5 * (dice(n + s) - 0.5), go = (s: number): number => at(k, s) + (at(k + 1, s) - at(k, s)) * e; // prettier-ignore
    this.to.lerp(this.hand, 0.05);
    this.rock.rotation.set(0.25 + 0.5 * go(5) - 0.45 * this.to.y, go(11) + 0.05 * t + 0.6 * this.to.x, 0.35 * go(23));
  }
  readonly group = new THREE.Group();
  readonly uniforms = { ...worldUniforms, uTime: { value: 0 }, uGlow: { value: 0 }, uOpen: { value: 0 }, uFade: { value: 1 }, uAir: { value: 1 } };
  private readonly rock: THREE.Mesh;
  private readonly air: THREE.Mesh;
  constructor() {
    const CRACK = /* glsl */ `uniform float uTime;
      float dice(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
      float beat(float t) { ${BEAT} }
      vec4 cells(vec3 p) { vec3 i = floor(p), f = fract(p), id = vec3(0.); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), o = h33(i + g), r = g + o - f; float d = dot(r, r); if (d < a) { b = a; a = d; id = i + g + o; } else if (d < b) b = d; } return vec4(id, sqrt(b) - sqrt(a)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { return cells(warp(p)).w; }
      // a beat runs over the stone from one side to the other, every time from another side
      float late(vec3 p) { float k = floor(uTime * .36 + .30 * sin(uTime * .31)); vec3 from = normalize(vec3(dice(k + 3.), dice(k + 17.), dice(k + 29.)) - .5); return .30 * (1. + dot(normalize(p + .01), from)); }
      float shape(vec3 p) { vec4 c = cells(warp(p)); float up = beat(uTime - late(c.xyz) - .25 * dice(dot(c.xyz, vec3(3.1, 5.7, 1.3)))); // every plate is lifted for itself
        return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, c.w) + .17 * up * smoothstep(.0, .10, c.w); }`; // prettier-ignore
    this.rock = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 60),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms, transparent: true, // only so that it is drawn after the lit air
        vertexShader: /* glsl */ `varying vec3 vL, vW, vN; uniform float uOpen; ${NOISE} ${CRACK}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `varying vec3 vL, vW, vN; uniform float uGlow, uOpen, uFade; ${NOISE} ${WORLD} ${CRACK}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = fwidth(s) + .002, now = beat(uTime - late(vL)), live = .42 + .16 * vnoise(vec3(vL * 2. + uTime * .3)) + 1.1 * now, alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * (1. + 1.6 * now) * mix(alive, 1., .5 * now) + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s), lip = exp(-max(s - wide, 0.) * 26.) * alive;
            float rough = fbm3(vL * 3.); vec3 rock = mix(vec3(.006, .005, .008), vec3(.034, .027, .038), rough * rough * 1.6) * (.25 + 1.6 * max(dot(n, normalize(vec3(-.5, .8, .5))), 0.)); vec3 c = rock + (.04 + .3 * rough) * studio(reflect(-v, n), .35) * (.04 + .5 * pow(1. - max(dot(n, v), 0.), 4.));
            float vein = .55 + .9 * vnoise(vL * 5. + vec3(0., -uTime * .55, 0.)); c += vec3(.24, .085, .80) * lip * .60 * uGlow * live * vein; c = mix(c, (vec3(1.5, .85, 3.4) + vec3(3.4, 2.7, 3.2) * smoothstep(wide * .5, 0., s)) * vein * live * 1.35, core * smoothstep(0., .15, uGlow)); c += vec3(2.2, 1.5, 4.) * uOpen * uOpen; gl_FragColor = vec4(c, uFade); }`,
      }),
    ); // prettier-ignore
    // the lit damp air round it: drawn over the roots and under everything that stands before it
    this.air = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `varying vec2 q; void main() { q = position.xy * 2.; vec4 c = viewMatrix * modelMatrix[3]; c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }`,
        fragmentShader: /* glsl */ `varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${NOISE} float dice(float n) { return fract(sin(n * 12.9898) * 43758.5453); } float beat(float t) { ${BEAT} } void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.62 + .75 * beat(uTime - .3)) * (1. + 14. * uOpen) * uAir, 1.); }`,
      }),
    ); // prettier-ignore
    this.air.frustumCulled = false; this.air.renderOrder = 0.5; this.rock.renderOrder = 1; // prettier-ignore
    this.group.add(this.rock, this.air);
  }
  /** `glow` 0 to 1 while loading, a little more under the hand; `open` runs from 0 to 1 once it is touched: it swells, and bursts into light. */
  place(at: THREE.Vector3, time: number, glow: number, open: number, scale: number, waiting: boolean): void {
    this.uniforms.uAir.value = (1 - open) ** 1.5; const e = 1 - (1 - open) ** 2, swell = e < 0.4 ? 1 + 3.5 * e : 2.4 + 5 * (e - 0.4); this.uniforms.uTime.value = time; this.uniforms.uGlow.value = glow; this.uniforms.uOpen.value = 0.55 * Math.min(1, e * 1.6); this.uniforms.uFade.value = Math.max(0, 1 - Math.max(0, (e - 0.35) / 0.3)) ** 1.5; // prettier-ignore
    const size = (2.6 + 3.6 * Math.min(1, glow)) * swell * scale ;
    this.rock.scale.setScalar(Math.max(0.001, size)); this.roll(time);  // prettier-ignore
    (this.rock.material as THREE.ShaderMaterial).depthTest = waiting; this.rock.renderOrder = waiting ? 1 : 7; this.air.scale.setScalar(74 * scale * (1 + 0.35 * (swell - 1))); this.group.position.copy(at); this.group.visible = open < 1; // prettier-ignore
  }
}
