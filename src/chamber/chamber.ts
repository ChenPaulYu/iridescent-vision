/** The closing chamber: carved stone, the portrait of the artist, and round it the poem (verse.ts). */
import * as THREE from "three";
import { CUE } from "../score";
import { NOISE } from "../util/glsl";
import { type Likeness, Verse } from "./verse";

export const POEMS = [
  ["IN EVERY AGE WE CARVED A FACE", "TO HOLD THE THINGS WE CHOSE TO TRUST,", "FROM PRIMAL ROOT TO POST-TECH GRACE —", "SHE ROSE FROM US, RETURNS TO DUST.", "AND IF YOU ASK WHAT FUTURES GLEAM:", "ONLY THE SAME RETURNING DREAM."],
  ["FROM PRIMAL ROOT TO POST-TECH LIGHT", "WE SHAPED HER FACE TO LEAD OUR FLIGHT,", "AND ALL THE FUTURES WE PURSUE", "ARE VISIONS DREAMING US ANEW."],
  ["WHAT COMES NEXT? THE STONE REPLIES:", "ANOTHER FACE, ANOTHER RISE —", "FOR EVERY AGE MUST DREAM HER TRUE,", "THE OLDEST VISION, EVER NEW."],
]; // prettier-ignore
export const PORTRAIT_LINK = "https://www.facebook.com/events/1852794901530594/";
const SIZE = new THREE.Vector3(400, 280, 400); // prettier-ignore

export class Chamber {
  readonly group = new THREE.Group();
  readonly portrait: THREE.Mesh;
  /** Which of the poems it is this time. */
  readonly which = Math.floor(Math.random() * POEMS.length);
  readonly verse: Verse;
  /** Someone is close to the portrait. */
  near = false;
  private last = 0;
  private readonly lamps = Array.from({ length: 12 }, () => new THREE.Vector4());
  private readonly touches = Array.from({ length: 5 }, () => new THREE.Vector4());
  private marks = 0;
  /** A hand glides over the wall at this place. */
  touch(at: THREE.Vector3): void { this.touches[this.marks++ % 5].set(at.x, at.y, at.z, 1); } // prettier-ignore
  readonly wall: THREE.ShaderMaterial;

  constructor(stone: THREE.Texture, slopes: THREE.Texture, face: THREE.Texture, likeness: Likeness) {
    for (const t of [stone, slopes]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; } // prettier-ignore
    this.wall = new THREE.ShaderMaterial({
      uniforms: { uStone: { value: stone }, uSlope: { value: slopes }, uLamps: { value: this.lamps }, uTouch: { value: this.touches }, uTime: { value: 0 }, uShow: { value: 1 }, uPoem: { value: 0 } },
      side: THREE.BackSide,
      vertexShader: /* glsl */ `varying vec3 vP, vN; void main() { vP = position; vN = -normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `varying vec3 vP, vN; uniform sampler2D uStone, uSlope; uniform vec4 uLamps[12], uTouch[5]; uniform float uTime, uShow, uPoem; ${NOISE}
        void main() { vec3 n = normalize(vN), a = abs(n); vec3 T, B; vec2 uv; float k = 1. / 176.;
          if (a.x > .5) { T = vec3(0., 0., -n.x); B = vec3(0., 1., 0.); uv = vec2(dot(vP, T), vP.y + (n.x > 0. ? 33. : 91.)); } else if (a.z > .5) { T = vec3(n.z, 0., 0.); B = vec3(0., 1., 0.); uv = vec2(dot(vP, T) + 47., vP.y + (n.z > 0. ? 12. : 140.)); } else { T = vec3(1., 0., 0.); B = vec3(0., 0., n.y > 0. ? -1. : 1.); uv = vec2(vP.x + 20., dot(vP, B) + 60.); }
          bool floor_ = n.y > .5; vec4 st = texture2D(uStone, uv * k); vec3 sl = texture2D(uSlope, uv * k).rgb; float shade = sl.r; vec2 g = (sl.gb * 2. - 1.); // each face tells its own part of the story, and none of them starts at an edge
          vec3 m = normalize(n * sqrt(max(1. - dot(g, g), .05)) + (T * g.x + B * g.y) * 1.15); vec3 v = normalize(cameraPosition - vP);
          vec3 c = st.rgb * mix(vec3(.86, .80, 1.08), vec3(1.), .35); float damp = floor_ ? .75 : .25 * smoothstep(.45, .8, fbm(vP * vec3(.012, .03, .012))) ; float rough = mix(.55, .22, damp);
          vec3 edge = (SIZE_ * .5 - abs(vP)); float corner = 1.; vec3 e2 = max(edge, 0.); float near2 = a.x > .5 ? min(e2.y, e2.z) : a.y > .5 ? min(e2.x, e2.z) : min(e2.x, e2.y); corner = mix(.22, 1., smoothstep(0., 70., near2));
          vec3 light = vec3(.010, .008, .022); vec3 spec = vec3(0.);
          for (int i = 0; i < 12; i++) { vec4 q = uLamps[i]; vec3 L = q.xyz - vP; float d2 = dot(L, L); L *= inversesqrt(d2); float f = q.w / (1. + d2 * .00085); float d = max(dot(m, L), 0.); vec3 tint = i == 0 ? vec3(1.05, .82, 1.45) : vec3(.62, .46, 1.35); light += tint * f * d; vec3 h = normalize(L + v); spec += tint * f * pow(max(dot(m, h), 0.), mix(18., 90., damp)) * (damp * 1.2 + .06); }
          vec3 L = normalize(vec3(-20., 150., 30.) - vP); light += vec3(.30, .25, .52) * max(dot(m, L), 0.) * .10 * (floor_ ? 1.8 : 1.);
          vec3 col = c * light * shade * corner * 2.1 + spec * shade * .10 * corner; float warm = 0.; for (int i = 0; i < 5; i++) { vec3 o = vP - uTouch[i].xyz; warm += uTouch[i].w * exp(-dot(o, o) / 420.); } col += min(warm, 1.) * (vec3(1.7, 1.2, 3.6) * smoothstep(.035, .16, abs(shade - .5)) + c * vec3(.10, .08, .20)); // carving that was touched glows for a while
          gl_FragColor = vec4(col * uShow, 1.); }`.replace("SIZE_", "vec3(400., 280., 400.)"),
    }); // prettier-ignore
    const room = new THREE.Mesh(new THREE.BoxGeometry(SIZE.x, SIZE.y, SIZE.z), this.wall);
    face.colorSpace = THREE.SRGBColorSpace;
    this.portrait = new THREE.Mesh(
      new THREE.SphereGeometry(8, 64, 48),
      new THREE.ShaderMaterial({ uniforms: { uMap: { value: face }, uTime: { value: 0 }, uShow: { value: 1 }, uSeen: { value: 0 } },
        vertexShader: /* glsl */ `varying vec2 vUv; varying vec3 vN, vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform float uTime, uShow, uSeen; ${NOISE} void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float f = pow(1. - max(dot(n, v), 0.), 2.6); vec3 smoke = mix(vec3(.05, .03, .12), vec3(.42, .32, .80), smoothstep(.3, .75, fbm(n * 1.6 + vec3(0., -uTime * .12, uTime * .05)))); vec2 q = vUv + (n.xy - v.xy) * .035; vec3 pic = texture2D(uMap, q).rgb; pic = mix(vec3(dot(pic, vec3(.3, .6, .1))) * vec3(.92, .82, 1.18), pic, .55); vec3 c = mix(smoke, pic * .85, uSeen * smoothstep(.0, .35, uSeen + fbm(n * 3.) - .5)) * (1.15 - .35 * f) + vec3(.55, .40, 1.15) * f * 1.5; vec3 h = normalize(normalize(vec3(-.35, .86, .5)) + v); c += vec3(.8, .75, 1.) * pow(max(dot(n, h), 0.), 120.) * 1.2; gl_FragColor = vec4(c * uShow, 1.); }` }),
    ); // prettier-ignore
    this.portrait.position.set(0, 52, 0);
    this.verse = new Verse(POEMS[this.which], this.portrait.position, likeness);
    this.group.add(room, this.portrait, this.verse.points, ...this.verse.lines.map((l) => l.mesh));
    this.group.visible = false;
  }
  update(now: number, camera: THREE.PerspectiveCamera, pixel: number): void {
    const dt = Math.min(0.05, Math.max(0, now - this.last)), v = this.verse; this.last = now; for (const m of this.touches) m.w *= Math.exp(-1.5 * dt); // prettier-ignore
    v.update(now, dt, camera, pixel);
    // the moon lights the room, and the letters do where they are
    const Y = this.portrait.position.y, come = Math.min(1, Math.max(0, (now - CUE.chamber - 1) / 2)), f = v.face; // prettier-ignore
    this.lamps[0].set(0, Y, 0, (1.75 + 0.12 * Math.sin(now * 0.8)) * (1 - 0.55 * f));
    for (let i = 1; i < 12; i++) { const a = i * 2.4 + now * 0.12, R = 26 + 5 * (i % 4); this.lamps[i].set(Math.cos(a) * R, Y - 8 + 14 * Math.sin(a * 1.7), Math.sin(a) * R, come * (0.20 + 0.22 * f * (1 + v.voice))); } // prettier-ignore
    this.portrait.lookAt(camera.position); this.portrait.rotateX(-0.36); this.portrait.rotateY(-1.06 + 0.10 * Math.sin(now * 0.3)); // she looks at whoever stands here // prettier-ignore
    this.wall.uniforms.uTime.value = now;
    const face = (this.portrait.material as THREE.ShaderMaterial).uniforms; face.uTime.value = now; face.uSeen.value += ((this.near || now > 146 ? 1 : 0) - face.uSeen.value) * Math.min(1, dt * 1.6); this.portrait.scale.setScalar(Math.max(0.001, (1 - f * 1.6) * v.fit)); this.wall.uniforms.uShow.value = 1 - 0.62 * f; // the moon gives way to her // prettier-ignore
  }
}
