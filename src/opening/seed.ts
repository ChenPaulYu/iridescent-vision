/** What was there before her: a seed of dark rock with light in its cracks. It grows while things load, and opens when it is touched. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";

export class Seed {
  readonly group = new THREE.Group();
  readonly uniforms = { ...worldUniforms, uTime: { value: 0 }, uGlow: { value: 0 }, uOpen: { value: 0 }, uFade: { value: 1 }, uAir: { value: 1 } };
  private readonly rock: THREE.Mesh;
  private readonly air: THREE.Mesh;
  constructor() {
    const CRACK = /* glsl */ `vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
      vec3 warp(vec3 p) { return p * .98 + .75 * (vec3(vnoise(p * 1.9), vnoise(p * 1.9 + 9.), vnoise(p * 1.9 + 21.)) - .5) + .20 * (vec3(vnoise(p * 7.), vnoise(p * 7. + 9.), vnoise(p * 7. + 21.)) - .5); }
      float seam(vec3 p) { vec2 c = cells(warp(p)); return c.y - c.x; }
      float shape(vec3 p) { return 1. + .34 * (fbm(p * 1.4 + 3.) - .45) + .13 * (abs(vnoise(p * 2.6 + 8.) - .5) * 2. - .4) + .03 * (vnoise(p * 7.) - .5) - .07 * smoothstep(.12, .0, seam(p)); }`; // prettier-ignore
    this.rock = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 60),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms, transparent: true, // only so that it is drawn after the lit air
        vertexShader: /* glsl */ `varying vec3 vL, vW, vN; uniform float uOpen; ${NOISE} ${CRACK}
          void main() { vec3 p = normalize(position), t = normalize(cross(p, vec3(.31, .9, .2))), b = cross(p, t); float e = .012; vec3 a0 = p * shape(p), a1 = normalize(p + t * e), a2 = normalize(p + b * e); a1 *= shape(a1); a2 *= shape(a2); vec3 n = normalize(cross(a1 - a0, a2 - a0)); if (dot(n, p) < 0.) n = -n; vL = p; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(a0, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `varying vec3 vL, vW, vN; uniform float uTime, uGlow, uOpen, uFade; ${NOISE} ${WORLD} ${CRACK}
          void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); n = normalize(n - (dnoise(vL * 9.) - n * dot(dnoise(vL * 9.), n)) * .16 - (dnoise(vL * 26.) - n * dot(dnoise(vL * 26.), n)) * .06);
            float s = seam(vL), px = fwidth(s) + .002, live = .62 + .38 * sin(uTime * 1.35 + vnoise(vL * 2.) * 5.), alive = smoothstep(.30, .56, vnoise(vL * 1.5 + 11.)), wide = (.006 + .075 * pow(vnoise(vL * 2.7 + 4.), 2.)) * (.25 + .75 * uGlow) * alive + uOpen * 1.6; float core = smoothstep(wide + px, wide * .35, s), lip = exp(-max(s - wide, 0.) * 26.) * alive;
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
        fragmentShader: /* glsl */ `varying vec2 q; uniform float uTime, uGlow, uOpen, uAir; ${NOISE} void main() { float r = length(q); vec2 d = q / max(r, .001); float ray = .55 + .9 * vnoise(vec3(d * 2.6, uTime * .13)) * vnoise(vec3(d * 7., uTime * .21 + 4.)), smoke = .6 + .8 * fbm(vec3(q * 3.2 + vec2(0., -uTime * .06), uTime * .05)); float a = (exp(-r * r * 9.) * .55 + exp(-r * 4.2) * .5 * ray) * smoke * smoothstep(1., .55, r); gl_FragColor = vec4(vec3(.100, .066, .32) * a * uGlow * (.85 + .15 * sin(uTime * 1.35)) * (1. + 14. * uOpen) * uAir, 1.); }`,
      }),
    ); // prettier-ignore
    this.air.frustumCulled = false; this.air.renderOrder = 0.5; this.rock.renderOrder = 1; // prettier-ignore
    this.group.add(this.rock, this.air);
  }
  /** `glow` 0 to 1 while loading, a little more under the hand; `open` runs from 0 to 1 once it is touched: it swells, and bursts into light. */
  place(at: THREE.Vector3, time: number, glow: number, open: number, scale: number, waiting: boolean): void {
    this.uniforms.uAir.value = (1 - open) ** 1.5; const e = 1 - (1 - open) ** 2, swell = e < 0.4 ? 1 + 3.5 * e : 2.4 + 5 * (e - 0.4); this.uniforms.uTime.value = time; this.uniforms.uGlow.value = glow; this.uniforms.uOpen.value = 0.55 * Math.min(1, e * 1.6); this.uniforms.uFade.value = Math.max(0, 1 - Math.max(0, (e - 0.35) / 0.3)) ** 1.5; // prettier-ignore
    const size = (2.6 + 3.6 * Math.min(1, glow)) * swell * scale * (1 + 0.012 * Math.sin(time * 1.35));
    this.rock.scale.setScalar(Math.max(0.001, size)); this.rock.rotation.set(0.25 + 0.12 * Math.sin(time * 0.11), time * 0.07, 0.1);  // prettier-ignore
    (this.rock.material as THREE.ShaderMaterial).depthTest = waiting; this.rock.renderOrder = waiting ? 1 : 7; this.air.scale.setScalar(74 * scale * (1 + 0.35 * (swell - 1))); this.group.position.copy(at); this.group.visible = open < 1; // prettier-ignore
  }
}
