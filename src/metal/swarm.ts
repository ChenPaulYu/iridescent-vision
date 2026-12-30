/** Balls of polished steel that the magnet draws in, holds, and lets go of. A click throws them off; a double click throws all of them hard. */
import * as THREE from "three";
import { hold, VISITS, visit } from "../dance";
import { worldUniforms } from "../her/material";
import { ball } from "../physics/ball";
import { Magnet } from "../physics/magnet";
import type { Body } from "../physics/rubber";
import type { Touch } from "../physics/touch";
import { CUE, RELEASE } from "../score";
import { NOISE, WORLD } from "../util/glsl";

const N = 110, G = VISITS.length; // prettier-ignore

export class Swarm {
  readonly group = new THREE.Group();
  readonly material: THREE.ShaderMaterial;
  readonly magnet: Magnet;
  /** Everything that can press into her, balls first and then the ones that are led by hand. */
  readonly bodies: Body[];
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
    this.mesh = new THREE.InstancedMesh(ball(), this.material, N + G); this.mesh.frustumCulled = false; this.group.add(this.mesh); // prettier-ignore
    this.bodies = Array.from({ length: N + G }, (_, i) => ({ on: false, x: 0, y: 0, z: 0, qx: 0, qy: 0, qz: 0, qw: 1, size: i < N ? this.magnet.size[i] : VISITS[i - N].size, sticky: true, grip: i < N ? 1.2 + this.magnet.size[i] * 1.5 : 40 })); // prettier-ignore
  }
  set onHit(f: (strength: number) => void) { this.magnet.onHit = f; } // prettier-ignore
  set onRoll(f: () => void) { this.magnet.onRoll = f; } // prettier-ignore
  reset(): void { this.magnet.reset(); this.clock = CUE.begin; } // prettier-ignore
  /** Lets go. `all` throws every ball, and harder. */
  scatter(all: boolean): void { this.magnet.scatter(all); } // prettier-ignore

  /** Goes on to the next sixtieth of a second. */
  step(quiet: boolean): void {
    const m = this.magnet, t = this.clock + 1 / 60, s = t - CUE.soften; // prettier-ignore
    if (RELEASE.some((x) => x > this.clock && x <= t)) this.scatter(false);
    // the magnet dies: what lay on stone sinks into rubber, clings to it for a while, and drops off, one after another
    m.power = s < 0 ? 1 : Math.exp(-s / 0.12); m.give = s < 0 ? 0 : 0.2 * Math.min(1, s * 1.5);
    if (s >= 0 && s < 1 / 60) for (let i = 0; i < N; i++) m.leave[i] = CUE.soften + 0.5 + 5.2 * ((i * 0.618) % 1) ** 1.2;
    this.lead(t); m.step(t, quiet); this.clock = t; // prettier-ignore
    for (let i = 0; i < N; i++) {
      const b = this.bodies[i], k = i * 3, q = i * 4, gone = t - m.touched[i]; // prettier-ignore
      b.on = gone < 0.3; b.sticky = s > 0 && (m.sat[i] > 0.12 || (b.on && m.sat[i] === 0 && gone > 0)); // prettier-ignore
      b.x = m.p[k]; b.y = m.p[k + 1]; b.z = m.p[k + 2]; b.qx = m.q[q]; b.qy = m.q[q + 1]; b.qz = m.q[q + 2]; b.qw = m.q[q + 3]; // prettier-ignore
    }
  }
  /** Long after the magnet has died there is nothing left of the iron: a film opened there need not go through it all. */
  skip(t: number): void { const g = this.magnet; g.reset(); g.power = 0; for (let i = 0; i < N; i++) { g.p[i * 3 + 1] = -900; g.leave[i] = 0; } this.clock = t; } // prettier-ignore
  /** The balls that are shown from arrival to parting go where the film wants them; the rubber finds out by itself what that does to it. */
  private lead(t: number): void {
    const h = hold(t), m = this.magnet, n = new THREE.Vector3(), at = new THREE.Vector3(), way = new THREE.Vector3(), q = new THREE.Quaternion(), ax = new THREE.Vector3(0.4, 0.8, 0.3).normalize(); // prettier-ignore
    m.solid.length = 0;
    VISITS.forEach((v, i) => {
      const s = visit(v, t), b = this.bodies[N + i]; // prettier-ignore
      b.on = s.on; if (!s.on) return; // prettier-ignore
      n.set(v.at[0] * 0.9, 0, v.at[2]).normalize(); way.set(...s.way).sub(at.set(...v.at));
      at.set(...v.at).addScaledVector(n, v.size * (0.78 - 0.36 * Math.max(0, Math.min(1.4, s.dent)))).addScaledVector(way, s.far); // prettier-ignore
      if (t < v.part && h.at === v.at) at.add(new THREE.Vector3(...h.pull));
      q.setFromAxisAngle(ax, 7 * s.far + 0.25 * Math.max(0, 1 - Math.abs(s.dent - 1)));
      b.x = at.x; b.y = at.y; b.z = at.z; b.qx = q.x; b.qy = q.y; b.qz = q.z; b.qw = q.w; b.sticky = t > v.touch + 0.08 && t < v.part; // prettier-ignore
      m.solid.push({ x: at.x, y: at.y, z: at.z, r: v.size * 0.95 });
    });
  }
  /** Puts the balls on the stage. They live in her own space, so they go where she goes. */
  draw(her: THREE.Object3D): void {
    const m = new THREE.Matrix4(), at = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); her.updateMatrixWorld(); // prettier-ignore
    this.bodies.forEach((b, i) => {
      const g = this.magnet, seen = i < N ? g.p[i * 3 + 1] > -160 : b.on; if (i < N) { b.x = g.p[i * 3]; b.y = g.p[i * 3 + 1]; b.z = g.p[i * 3 + 2]; } // prettier-ignore
      m.compose(at.set(b.x, b.y, b.z), q.set(b.qx, b.qy, b.qz, b.qw), s.setScalar(seen ? b.size : 0)).premultiply(her.matrixWorld);
      this.mesh.setMatrixAt(i, m);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  /** After the magnet has gone they hang in the haze and circle her, far and near. */
  drift(t: number, eye: THREE.Vector3): void {
    const m = new THREE.Matrix4(), at = new THREE.Vector3(), s = new THREE.Vector3(), q = new THREE.Quaternion(), ax = new THREE.Vector3(); // prettier-ignore
    for (let i = N; i < N + G; i++) this.mesh.setMatrixAt(i, m.makeScale(0, 0, 0));
    for (let i = 0; i < N; i++) {
      const g = (k: number): number => (i * k) % 1, r = 62 + 78 * g(0.7549), a = g(0.618) * 6.283 + t * (0.9 / r) * 1.6, few = i % 3 === 0 ? 1 : 0; // prettier-ignore
      at.set(Math.cos(a) * r, (g(0.5698) - 0.5) * 104 + 4 * Math.sin(t * 0.2 + i), Math.sin(a) * r);
      q.setFromAxisAngle(ax.set(g(0.31) - 0.5, g(0.47) - 0.5, g(0.83) - 0.5).normalize(), t * (0.1 + 0.25 * g(0.29)) + i);
      const clear = Math.min(1, Math.max(0, (at.distanceTo(eye) - 60) / 30)); // none drifts across the lens
      m.compose(at, q, s.setScalar(few * clear * this.magnet.size[i] * 1.35));
      this.mesh.setMatrixAt(i, m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
