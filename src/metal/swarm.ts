/** Balls of polished steel that the magnet draws in, holds, and lets go of. A click throws them off; a double click throws all of them hard. */
import * as THREE from "three";
import { worldUniforms } from "../her/material";
import { ball } from "../physics/ball";
import { Magnet } from "../physics/magnet";
import type { Touch } from "../physics/touch";
import { CUE, RELEASE } from "../score";
import { NOISE, WORLD } from "../util/glsl";

const N = 110;

export class Swarm {
  readonly group = new THREE.Group();
  readonly material: THREE.ShaderMaterial;
  readonly magnet: Magnet;
  private readonly mesh: THREE.InstancedMesh;
  clock: number = CUE.begin;

  constructor(touch: Touch) {
    this.material = new THREE.ShaderMaterial({
      uniforms: { ...worldUniforms, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uShow: { value: 1 }, uDim: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: /* glsl */ `varying vec3 vN, vW, vL; void main() { mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.); vW = w.xyz; vL = position + vec3(instanceMatrix[3].w); vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec3 vN, vW, vL; uniform vec3 uKey, uDim; uniform float uShow; ${NOISE} ${WORLD}
        // what polished steel sees here: much darkness, one tall window, the lit roots standing all round, and her, dark, close by
        vec3 room(vec3 d, float r) {
          vec3 c = studio(d, max(r, .12)) * .034 * (.35 + 1.3 * smoothstep(.55, 1., d.y)) + haze(d) * uHaze * .8; float a = atan(d.x, d.z), up = smoothstep(.95, .3, abs(d.y)), e = .015 + r * .5;
          vec3 K = normalize(vec3(-.52, .74, .60)), X = normalize(cross(vec3(0., 1., 0.), K)), Y = cross(K, X); vec2 w = vec2(dot(d, X), dot(d, Y)) / max(dot(d, K), .001);
          if (dot(d, K) > 0.) c += vec3(1.9, 1.75, 2.3) * smoothstep(.30 + e, .30 - e, abs(w.x)) * smoothstep(.46 + e, .46 - e, abs(w.y)) * (1. - .85 * smoothstep(.035 + e, .035 - e * .5, abs(w.x + .04)));
          c += vec3(.22, .34, .85) * smoothstep(.86 - e, .93 + e, d.x + d.z * .1) * smoothstep(.75, .35, abs(d.y));
          float root = pow(vnoise(vec3(a * 9. + sin(d.y * 3. + a * 2.) * .5, d.y * 1.1, 3.)), 3.) * .55 + pow(vnoise(vec3(a * 23. + d.y * 2., d.y * 1.5, 8.)), 4.) * .4; c += vec3(.62, .50, .95) * root * up * (1. - .7 * uHaze);
          vec3 S = vec3(10.5, 27., 11.), o = (vW - vec3(0., 3., 0.)) / S, q = d / S; float A = dot(q, q), B = dot(o, q), D = B * B - A * (dot(o, o) - 1.); if (D > 0. && B < 0.) c = mix(c, vec3(.012, .010, .024) + studio(normalize(o + q * (-B - sqrt(D)) / A), .7) * .02, smoothstep(0., .02, D) * (1. - uHaze));
          return c; }
        void main() {
          vec3 v = normalize(cameraPosition - vW), n0 = normalize(vN), n = normalize(n0 - dnoise(vL * 1.3) * .012), fw = fwidth(n0); float nv = max(dot(n, v), 0.), rough = .015 + smoothstep(.5, .8, fbm3(vL * 3.)) * .05 + min(dot(fw, fw) * .5, .2);
          float film = nv * 1.6 + fbm3(vL * .8) * .9; vec3 f0 = vec3(.80, .79, .84) * mix(vec3(1.), .55 + .6 * (.5 + .5 * cos(6.2831 * (film * vec3(.8, 1., 1.25) + vec3(.0, .3, .62)))), .16); // steel that has once been hot
          vec3 c = (f0 + (1. - f0) * pow(1. - nv, 5.)) * room(reflect(-v, n), rough); c += f0 * uKey * pow(max(dot(n, normalize(normalize(vec3(-.52, .74, .60)) + v)), 0.), 700.) * .35;
          vec3 at = vW - vec3(0., 3., 0.); c *= mix(1., .35, smoothstep(.2, -.9, dot(n, normalize(at / vec3(90., 676., 100.)))) * smoothstep(1.5, 1., length(at / vec3(9.5, 26., 10.))) * (1. - uHaze)); // darker where it lies on her
          c *= uDim * uShow; c = c / (1. + max(c.r, max(c.g, c.b)) * .55); float air = 1. - exp(-pow(max(length(cameraPosition - vW) - 60., 0.) * .0062, 1.3)); c = mix(c, haze(-v), air * uHaze); gl_FragColor = vec4(c, 1.); }`,
    });
    this.magnet = new Magnet(N, touch);
    this.mesh = new THREE.InstancedMesh(ball(), this.material, N); this.mesh.frustumCulled = false; this.group.add(this.mesh); // prettier-ignore
  }
  set onHit(f: (strength: number) => void) { this.magnet.onHit = f; } // prettier-ignore
  set onRoll(f: () => void) { this.magnet.onRoll = f; } // prettier-ignore
  reset(): void { this.magnet.reset(); this.clock = CUE.begin; } // prettier-ignore
  /** Lets go. `all` throws every ball, and harder. */
  scatter(all: boolean): void { this.magnet.scatter(all); } // prettier-ignore

  /** Goes on to the next sixtieth of a second. */
  step(quiet: boolean): void {
    const t = this.clock + 1 / 60;
    if (this.magnet.charge < 1 && RELEASE.some((x) => x > this.clock && x <= t)) this.scatter(false);
    this.magnet.step(t, quiet); this.clock = t; // prettier-ignore
  }
  /** Puts the balls on the stage. They live in her own space, so they go where she goes. */
  draw(her: THREE.Object3D): void {
    const g = this.magnet, m = new THREE.Matrix4(), at = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); her.updateMatrixWorld(); // prettier-ignore
    for (let i = 0; i < N; i++) this.mesh.setMatrixAt(i, m.compose(at.fromArray(g.p, i * 3), q.fromArray(g.q, i * 4), s.setScalar(g.size[i])).premultiply(her.matrixWorld));
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
