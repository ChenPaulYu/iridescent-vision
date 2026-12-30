/**
 * The closing chamber: carved stone, words that fly as light, the portrait of the artist. Rules as in the first release: touch a flying line to pin it
 * under the ceiling for twelve seconds; pin all of them, or whirl the room round the portrait, and the poem shows whole for ten.
 */
import * as THREE from "three";
import { mix } from "../score";
import { NOISE } from "../util/glsl";

const POEMS = [
  ["IN EVERY AGE WE CARVED A FACE", "TO HOLD THE THINGS WE CHOSE TO TRUST,", "FROM PRIMAL ROOT TO POST-TECH GRACE —", "SHE ROSE FROM US, RETURNS TO DUST.", "AND IF YOU ASK WHAT FUTURES GLEAM:", "ONLY THE SAME RETURNING DREAM."],
  ["FROM PRIMAL ROOT TO POST-TECH LIGHT", "WE SHAPED HER FACE TO LEAD OUR FLIGHT,", "AND ALL THE FUTURES WE PURSUE", "ARE VISIONS DREAMING US ANEW."],
  ["WHAT COMES NEXT? THE STONE REPLIES:", "ANOTHER FACE, ANOTHER RISE —", "FOR EVERY AGE MUST DREAM HER TRUE,", "THE OLDEST VISION, EVER NEW."],
]; // prettier-ignore
export const PORTRAIT_LINK = "https://www.facebook.com/events/1852794901530594/";
/** Where the first line waits, straight in front of whoever comes in. */
const FIRST = new THREE.Vector3(-20, 6, 6), alone0 = (c: { line: number }, i: number): number => (c.line === 0 && i % 2 === 0 ? 1 : 0); // prettier-ignore
const HOLD = 12, WHOLE = 10, SIZE = new THREE.Vector3(400, 280, 400), FACE = '600 %px "Gelasio", Georgia, serif'; // prettier-ignore

interface Charm { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; line: number; w: number[]; a: number[]; p: number[]; clock: number; caught: boolean; pin: number; hush: number; seat: THREE.Vector3 } // prettier-ignore

function strip(line: string): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = 256; c.height = 1024; const g = c.getContext("2d")!; // prettier-ignore
  const words = line.replace(/[—:;,.?]/g, "").split(/\s+/).filter(Boolean), step = (1024 - 150) / words.length; // prettier-ignore
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; // prettier-ignore
  words.forEach((w, i) => { let s = Math.min(62, step * 0.74); do g.font = FACE.replace("%", String(s)); while (g.measureText(w).width > 214 && --s > 20); g.fillText(w, 128, 75 + step * (i + 0.5)); }); // prettier-ignore
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; // prettier-ignore
}
function whole(poem: string[]): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = c.height = 2048; const g = c.getContext("2d")!; let s = 100; // prettier-ignore
  do g.font = FACE.replace("%", String(s)); while (Math.max(...poem.map((l) => g.measureText(l).width)) > 1780 && --s > 40);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; poem.forEach((l, i) => g.fillText(l, 1024, 1024 + (i - (poem.length - 1) / 2) * s * 1.9)); // prettier-ignore
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; // prettier-ignore
}
const LETTER = /* glsl */ `varying vec2 vUv; uniform sampler2D uMap; uniform float uShow, uHeat; void main() { float core = texture2D(uMap, vUv).r, glow = 0.; for (int i = 1; i < 5; i++) glow += textureLod(uMap, vUv, float(i) + 1.2).r * .32; vec3 c = vec3(1.05, .95, 1.5) * core * (1.05 + uHeat * .8) + vec3(.42, .26, 1.15) * glow * (.30 + uHeat * .5); gl_FragColor = vec4(c * uShow, 1.); }`;

export class Chamber {
  readonly group = new THREE.Group();
  readonly portrait: THREE.Mesh;
  poem = POEMS[Math.floor(Math.random() * POEMS.length)];
  private charms: Charm[] = [];
  private lines: { caught: boolean; since: number }[] = [];
  private ceiling!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private completed = -1;
  private read = 0;
  private facing = 0;
  /** Someone is close to the portrait. */
  near = false;
  /** The whole poem is on the ceiling. */
  get reading(): boolean {
    return this.completed >= 0;
  }
  private last = 0;
  private readonly lamps = Array.from({ length: 12 }, () => new THREE.Vector4());
  private readonly touches = Array.from({ length: 5 }, () => new THREE.Vector4());
  private marks = 0;
  /** A hand glides over the wall at this place. */
  touch(at: THREE.Vector3): void { this.touches[this.marks++ % 5].set(at.x, at.y, at.z, 1); } // prettier-ignore
  readonly wall: THREE.ShaderMaterial;

  constructor(stone: THREE.Texture, slopes: THREE.Texture, face: THREE.Texture) {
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
    this.group.add(room, this.portrait);
    this.write();
    this.group.visible = false;
  }
  private letters(map: THREE.Texture): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uMap: { value: map }, uShow: { value: 0 }, uHeat: { value: 0 } }, vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: LETTER }); // prettier-ignore
  }
  private write(): void {
    const n = this.poem.length;
    this.lines = this.poem.map(() => ({ caught: false, since: 0 }));
    this.poem.forEach((l, line) => {
      const map = strip(l);
      for (let c = 0; c < 2; c++) {
        const i = line * 2 + c, mesh = new THREE.Mesh(new THREE.PlaneGeometry(9, 36), this.letters(map)); // prettier-ignore
        this.group.add(mesh);
        this.charms.push({ mesh, line, clock: 5.5, caught: false, pin: 0, hush: 0, w: [0.13 + (i % 5) * 0.05, 0.11 + (i % 4) * 0.055, 0.15 + (i % 3) * 0.047], a: [70 + (i % 3) * 26, 52 + (i % 4) * 16, 70 + ((i + 1) % 3) * 26], p: [i * 2.39, i * 1.71, i * 3.11], seat: new THREE.Vector3((line - (n - 1) / 2) * 32, 112, 0) }); // prettier-ignore
      }
    });
    this.ceiling = new THREE.Mesh(new THREE.PlaneGeometry(250, 250), this.letters(whole(this.poem)));
    this.ceiling.rotation.x = Math.PI / 2;
    this.ceiling.position.y = 137;
    this.group.add(this.ceiling);
  }
  /** Lines that can be touched now. */
  get free(): THREE.Mesh[] {
    return this.charms.filter((c) => !c.caught && c.hush < 0.5).map((c) => c.mesh);
  }
  pin(mesh: THREE.Object3D, now: number): void {
    const c = this.charms.find((x) => x.mesh === mesh);
    if (!c || this.lines[c.line].caught) return;
    this.lines[c.line] = { caught: true, since: now };
    c.caught = true;
    if (this.lines.every((l) => l.caught)) this.completed = now;
  }
  gather(now: number): void {
    if (this.completed >= 0) return;
    this.lines.forEach((l) => { l.caught = true; l.since = now; }); // prettier-ignore
    this.charms.forEach((c, i) => (c.caught = i % 2 === 0));
    this.completed = now;
  }
  update(now: number, camera: THREE.Camera): void {
    const dt = Math.min(0.05, Math.max(0, now - this.last)), k = dt * 60, ease = (x: number): number => x * x * (3 - 2 * x); // prettier-ignore
    this.last = now; for (const m of this.touches) m.w *= Math.exp(-1.5 * dt); // prettier-ignore
    if (this.completed >= 0 && now - this.completed > WHOLE) { this.lines.forEach((l) => (l.caught = false)); this.charms.forEach((c) => (c.caught = false)); this.completed = -1; } // prettier-ignore
    else if (this.completed < 0) this.lines.forEach((l, i) => { if (l.caught && now - l.since > HOLD) { l.caught = false; this.charms.forEach((c) => { if (c.line === i) c.caught = false; }); } }); // prettier-ignore
    const done = this.completed >= 0;
    this.read = Math.min(1, Math.max(0, this.read + (done ? 0.012 : -0.012) * k));
    const show = ease(this.read), hurry = 1 + 1.6 * (this.lines.filter((l) => l.caught).length / this.lines.length); // prettier-ignore
    this.charms.forEach((c, i) => {
      const l = this.lines[c.line];
      c.pin = Math.min(1, Math.max(0, c.pin + (c.caught ? 0.03 : -0.055) * k)); c.hush = Math.min(1, Math.max(0, c.hush + (l.caught && !c.caught ? 0.05 : -0.05) * k)); c.clock += dt * hurry; // prettier-ignore
      const g = ease(c.pin), f = (d: number, m: number): number => (Math.sin(c.clock * c.w[d] + c.p[d]) + 0.45 * Math.sin(c.clock * c.w[d] * m + c.p[d] * 1.7)) * c.a[d] * 0.72; // prettier-ignore
      c.mesh.position.set(f(0, 2.33), 28 + f(1, 2.1), f(2, 2.61)).lerp(FIRST, alone0(c, i) * (1 - Math.min(1, Math.max(0, (now - 143) / 8)))).lerp(c.seat, g);
      c.mesh.lookAt(camera.position);
      c.mesh.scale.setScalar(1 + 0.5 * alone0(c, i) * (1 - Math.min(1, Math.max(0, (now - 143) / 8))));
      c.mesh.rotateZ(Math.sin(now * 0.45 + i * 1.7) * 0.1 * (1 - g));
      const breath = 0.62 + 0.3 * Math.sin(now * 0.5 + i * 1.7), left = HOLD - (now - l.since); // prettier-ignore
      const alone = c.line === 0 && i % 2 === 0, come = Math.min(1, Math.max(0, (now - (alone ? 130.2 : 139.5 + i * 0.7)) / 2.5)); // one line is there first, the others gather quietly round it // prettier-ignore
      let o = (breath + (1.25 - breath) * g) * (alone ? 1.15 : mix(0.42, 0.8, Math.min(1, Math.max(0, (now - 150) / 10)))) * come * (1 - c.hush) * (1 - show);
      if (c.caught && !done && left < 3) o *= 0.55 + 0.45 * Math.sin(now * 9);
      c.mesh.material.uniforms.uShow.value = o; c.mesh.material.uniforms.uHeat.value = g; // prettier-ignore
      if (i < 11) this.lamps[i + 1].set(c.mesh.position.x, c.mesh.position.y, c.mesh.position.z, 0.72 * o);
    });
    for (let i = this.charms.length + 1; i < 12; i++) this.lamps[i].w = 0;
    this.lamps[0].set(0, 52, 0, 1.75 + 0.12 * Math.sin(now * 0.8));
    if (this.read <= 0.02) { // the poem turns to where the visitor stands when it appears, and lies ahead of them, clear of the portrait
      this.facing = Math.atan2(camera.position.x, camera.position.z);
      this.ceiling.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.facing).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2));
      this.ceiling.position.set(-Math.sin(this.facing) * 62, 137, -Math.cos(this.facing) * 62);
    }
    this.ceiling.material.uniforms.uShow.value = show * 0.85; this.ceiling.material.uniforms.uHeat.value = 0.4; // prettier-ignore
    this.portrait.lookAt(camera.position); this.portrait.rotateX(-0.36); this.portrait.rotateY(-1.06 + 0.10 * Math.sin(now * 0.3)); // she looks at whoever stands here // prettier-ignore
    this.wall.uniforms.uTime.value = now;
    const face = (this.portrait.material as THREE.ShaderMaterial).uniforms; face.uTime.value = now; face.uSeen.value += ((this.near || now > 146 ? 1 : 0) - face.uSeen.value) * Math.min(1, dt * 1.6); // prettier-ignore
  }
}
