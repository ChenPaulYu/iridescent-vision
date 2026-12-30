/**
 * The poem of the last room, letter by letter. Every line is a ring that turns round the portrait; a ring that is touched opens into its line and is spoken.
 * When all of them are there, or the room is whirled, the letters become her face, and she says the whole poem while it is written below her.
 */
import * as THREE from "three";
import { CUE } from "../score";
import { random } from "../physics/ball";

const HOLD = 12, STAY = 9, FONT = '600 %px "Gelasio", Georgia, serif', SIGNS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ,.:;?'-—", GRID = 8, DEPTH = 100; // prettier-ignore
const clamp = (x: number): number => Math.min(1, Math.max(0, x)), ease = (x: number): number => { const t = clamp(x); return t * t * (3 - 2 * t); }; // prettier-ignore

/** Near 1 round her eyes and her lips, where the likeness lies and the letters must be finer. */
const fine = (x: number, y: number): number => Math.max(Math.exp(-(((Math.abs(x + 0.42) - 5.65) / 2.9) ** 4) - ((y - 8.7) / 1.5) ** 4), 0.8 * Math.exp(-(((x + 1.1) / 4.3) ** 4) - ((y + 2.9) / 1.9) ** 4)); // prettier-ignore
/** Points on her face as the visitor sees it, and how bright each is. */
export interface Likeness { at: Float32Array; light: Float32Array; size: Float32Array } // prettier-ignore
/** Takes `n` of them from her skin: more where the light falls. */
export function likeness(position: Float32Array, normal: Float32Array, index: ArrayLike<number>, skin: CanvasImageSource & { width: number; height: number }, n = 4400): Likeness {
  const c = document.createElement("canvas"); c.width = 256; c.height = 366; const g = c.getContext("2d", { willReadFrequently: true })!; g.drawImage(skin, 0, 0, 256, 366); const px = g.getImageData(0, 0, 256, 366).data; // prettier-ignore
  const r = random(41), T = index.length / 3, sum = new Float64Array(T + 1), P = position, N = normal; // prettier-ignore
  for (let i = 0; i < T; i++) {
    const [a, b, d] = [index[i * 3] * 3, index[i * 3 + 1] * 3, index[i * 3 + 2] * 3], front = N[a + 2] > 0.18 && P[a + 2] > 0 && P[a + 1] > -13; // prettier-ignore
    sum[i + 1] = sum[i] + (front ? Math.abs((P[b] - P[a]) * (P[d + 1] - P[a + 1]) - (P[b + 1] - P[a + 1]) * (P[d] - P[a])) * (1 + 7 * fine((P[a] + P[b] + P[d]) / 3, (P[a + 1] + P[b + 1] + P[d + 1]) / 3)) : 0);
  }
  const at = new Float32Array(n * 3), light = new Float32Array(n), size = new Float32Array(n);
  for (let k = 0, tries = 0; k < n && tries < n * 40; tries++) {
    const x = r() * sum[T]; let lo = 0, hi = T; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (sum[m] <= x) lo = m; else hi = m; } // prettier-ignore
    const [a, b, d] = [index[lo * 3] * 3, index[lo * 3 + 1] * 3, index[lo * 3 + 2] * 3]; let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } // prettier-ignore
    const q = [0, 1, 2].map((i) => P[a + i] + (P[b + i] - P[a + i]) * u + (P[d + i] - P[a + i]) * v), o = (Math.min(365, Math.max(0, Math.round(((20 - q[1]) / 40) * 366))) * 256 + Math.min(255, Math.max(0, Math.round(((q[0] + 14) / 28) * 256)))) * 4; // prettier-ignore
    const inside = Math.abs(q[0] + 0.5) < 11.5 && q[1] < 17 && q[1] > -10, lum = inside ? (0.3 * px[o] + 0.55 * px[o + 1] + 0.15 * px[o + 2]) / 255 : 0.33, F = fine(q[0], q[1]), lit = F + (1 - F) * (0.34 + 0.72 * Math.max(0, -0.30 * N[a] + 0.34 * N[a + 1] + 0.89 * N[a + 2])); // prettier-ignore
    const l = clamp((lum * 2.2 - 0.26 - 0.10 * F) * lit); if (r() > 0.05 + 0.95 * l) continue; // prettier-ignore
    at.set(q, k * 3); size[k] = 0.95 - 0.52 * F + 0.25 * l * (1 - F); light[k++] = l;
  }
  return { at, light, size };
}

interface Line { text: string; radius: number; mesh: THREE.Mesh; caught: boolean; since: number; open: number; near: number; angle: number; way: number; tilt: number; phase: number } // prettier-ignore
interface Letter { line: number; copy: number; /** Middle of the letter along its line, in letter heights. */ x: number; ring: number } // prettier-ignore

export class Verse {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  readonly lines: Line[];
  private readonly letters: Letter[] = [];
  private readonly n: number;
  private readonly at: Float32Array; private readonly form: Float32Array; private readonly seed: Float32Array; // prettier-ignore
  private readonly widest: number;
  /** When all lines were there; -1 before. */
  private whole = -1;
  private said = 0;
  /** 0 to 1: how far the letters have become her face. */
  face = 0;
  /** The ring under the hand. */
  over: THREE.Object3D | null = null;
  /** How far the rings draw together on a narrow screen. */
  fit = 1;
  /** How loud she speaks now, 0 to 1. */
  voice = 0;
  /** Says line `i`, after another of hers or by itself; and how long that takes. */
  say: (line: number, follows: boolean) => void = () => {};
  length: (line: number) => number = () => 3.4;

  constructor(poem: readonly string[], private readonly heart: THREE.Vector3, private readonly likeness: Likeness) {
    const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d")!, cell = 1024 / GRID, h = cell * 0.70; g.font = FONT.replace("%", String(h)); // prettier-ignore
    const wide = (s: string): number => g.measureText(s).width / h, r = random(5); // prettier-ignore
    const S = 3.05; // height of a letter in a ring
    this.lines = poem.map((text, i) => {
      const radius = 13 + i * (poem.length > 4 ? 3.9 : 5.2), mesh = new THREE.Mesh(new THREE.RingGeometry(radius - 1.9, radius + 2.2, 64), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); mesh.visible = false; // only for the hand // prettier-ignore
      return { text, radius, mesh, caught: false, since: 0, open: 0, near: 0, angle: r() * 6.28, way: (i % 2 ? -1 : 1) * (0.16 - i * 0.012), tilt: 0.20, phase: i * 0.22 };
    });
    let widest = 0;
    this.lines.forEach((l, line) => {
      const own = wide(l.text) + 0.02 * l.text.length, copies = Math.max(1, Math.floor((2 * Math.PI * l.radius) / S / (own + 1.6))), turn = (2 * Math.PI) / copies; widest = Math.max(widest, own); // prettier-ignore
      for (let copy = 0; copy < copies; copy++) { let x = 0; for (const s of l.text) { const w = wide(s) + 0.02; if (s !== " ") this.letters.push({ line, copy, x: x + w / 2 - own / 2, ring: copy * turn + ((x + w / 2) / (own + 1.6)) * turn }); x += w; } } // prettier-ignore
    });
    this.widest = widest;
    const written = this.letters.length, n = (this.n = Math.max(written, likeness.light.length + this.letters.filter((x) => x.copy === 0).length)); // prettier-ignore
    const sign = new Float32Array(n); this.at = new Float32Array(n * 3); this.form = new Float32Array(n * 3); this.seed = Float32Array.from({ length: n * 3 }, r); // prettier-ignore
    let k = 0; for (const l of this.lines) for (let copy = 0; ; copy++) { const mine = this.letters.filter((x) => x.line === this.lines.indexOf(l) && x.copy === copy); if (!mine.length) break; for (const s of l.text) if (s !== " ") sign[k++] = Math.max(0, SIGNS.indexOf(s)); } // prettier-ignore
    for (; k < n; k++) sign[k] = Math.floor(r() * 26);
    g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#fff"; for (let i = 0; i < SIGNS.length; i++) g.fillText(SIGNS[i], ((i % GRID) + 0.5) * cell, (Math.floor(i / GRID) + 0.5) * cell + h * 0.34); // prettier-ignore
    const map = new THREE.CanvasTexture(c); map.flipY = false; map.anisotropy = 4; // prettier-ignore
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(this.at, 3).setUsage(THREE.DynamicDrawUsage)); G.setAttribute("aForm", new THREE.BufferAttribute(this.form, 3).setUsage(THREE.DynamicDrawUsage)); G.setAttribute("aSign", new THREE.BufferAttribute(sign, 1)); // prettier-ignore
    this.points = new THREE.Points(G, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uSigns: { value: map }, uPixel: { value: 800 } },
      vertexShader: /* glsl */ `attribute vec3 aForm; attribute float aSign; uniform float uPixel; varying float vA, vTurn; varying vec2 vSign; void main() { vec4 mv = viewMatrix * vec4(position, 1.); gl_Position = aForm.z < .004 ? vec4(0., 0., 3., 1.) : projectionMatrix * mv; gl_PointSize = clamp(aForm.x * ${(1 / 0.7).toFixed(3)} * uPixel / -mv.z, 2., 400.); vA = aForm.z; vTurn = aForm.y; vSign = vec2(mod(aSign, ${GRID}.), floor(aSign / ${GRID}.)); }`,
      fragmentShader: /* glsl */ `varying float vA, vTurn; varying vec2 vSign; uniform sampler2D uSigns; void main() { vec2 q = vec2(gl_PointCoord.x - .5, .5 - gl_PointCoord.y); float c = cos(vTurn), s = sin(vTurn); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); if (max(abs(q.x), abs(q.y)) > .49) discard; vec2 u = (vSign + vec2(q.x, -q.y) + .5) / ${GRID}.; float core = texture2D(uSigns, u).r, glow = textureLod(uSigns, u, 3.2).r; gl_FragColor = vec4((vec3(1.12, 1., 1.55) * core + vec3(.40, .25, 1.1) * glow * .32) * vA, 1.); }` })); // prettier-ignore
    this.points.frustumCulled = false; this.points.renderOrder = 6; // prettier-ignore
  }
  get reading(): boolean { return this.whole >= 0; } // prettier-ignore
  get free(): THREE.Mesh[] { return this.reading ? [] : this.lines.filter((l) => !l.caught).map((l) => l.mesh); } // prettier-ignore
  /** A place on ring `i`, for whoever wants to touch it. */
  spot(i: number, a = 2.2): THREE.Vector3 { const l = this.lines[i]; return new THREE.Vector3(Math.cos(a) * l.radius, Math.sin(a) * l.radius, 0).applyMatrix4(l.mesh.matrixWorld); } // prettier-ignore
  pin(mesh: THREE.Object3D, now: number): void {
    const i = this.lines.findIndex((l) => l.mesh === mesh), l = this.lines[i]; if (!l || l.caught || this.reading) return; // prettier-ignore
    l.caught = true; l.since = now;
    if (this.lines.every((x) => x.caught)) this.gather(now); else this.say(i, false); // prettier-ignore
  }
  gather(now: number): void { if (this.reading) return; this.whole = now; this.said = 0; for (const l of this.lines) { l.caught = false; l.since = now; } } // prettier-ignore
  /** When she begins line `i`, in seconds after all of them were there. */
  private begins(i: number): number { let t = 2.6; for (let k = 0; k < i; k++) t += this.length(k) + 0.75; return t; } // prettier-ignore

  private readonly right = new THREE.Vector3(); private readonly up = new THREE.Vector3(); private readonly to = new THREE.Vector3(); private readonly m = new THREE.Matrix4(); // prettier-ignore
  update(now: number, dt: number, camera: THREE.PerspectiveCamera, pixel: number): void {
    const { right, up, to, m, lines, at, form, seed } = this, q = this.whole < 0 ? -1 : now - this.whole, n = lines.length, end = this.begins(n) + STAY; // prettier-ignore
    if (q > end) { this.whole = -1; for (const l of lines) l.open = Math.min(l.open, 1); } // prettier-ignore
    const on = this.whole >= 0;
    if (on && this.said < n && q >= this.begins(this.said)) this.say(this.said++, this.said > 1);
    this.face = Math.min(1, Math.max(0, this.face + (on && q < end - 1.5 ? dt / 2.3 : -dt / 1.8)));
    camera.matrixWorld.extractBasis(right, up, to); // `to` points at the visitor
    const tall = Math.tan((camera.fov * Math.PI) / 360) * DEPTH, half = tall * camera.aspect, eye = camera.position; // prettier-ignore
    const S = Math.min(2.9, (half * 1.8) / this.widest), row = S * 1.5, look = this.heart.clone().sub(eye).normalize(), centre = eye.clone().addScaledVector(look, DEPTH / Math.max(0.3, -look.dot(to))); // prettier-ignore
    const fit = this.fit = Math.min(1, (half * (this.heart.distanceTo(eye) / DEPTH) * 0.97) / (lines[n - 1].radius + 2)); // on a narrow screen the rings draw together
    lines.forEach((l, i) => {
      if (l.caught && now - l.since > HOLD) l.caught = false;
      const written = on ? q > this.begins(i) - 0.5 && q < end : l.caught; l.open = clamp(l.open + (written ? dt / 1.3 : -dt / 1.6)); // prettier-ignore
      const touched = !on && !l.caught && this.over === l.mesh; l.near += ((touched ? 1 : 0) - l.near) * (1 - Math.exp(-dt * 7)); l.angle += l.way * dt * (1 - 0.9 * l.near); // prettier-ignore
      // each ring sways a little by itself, like the rings of an old sky instrument, and never turns its edge to us
      const a = l.tilt * Math.sin(now * 0.23 + l.phase), b = l.tilt * Math.cos(now * 0.19 + l.phase * 1.7), Z = to.clone().addScaledVector(right, a).addScaledVector(up, b).normalize(), X = up.clone().cross(Z).normalize(), Y = Z.clone().cross(X); // prettier-ignore
      l.mesh.matrixAutoUpdate = false; m.makeBasis(X.multiplyScalar(fit), Y.multiplyScalar(fit), Z).setPosition(this.heart); l.mesh.matrix.copy(m); l.mesh.matrixWorld.copy(m); // prettier-ignore
    });
    const yaw = 0.16 * Math.sin(now * 0.4), cy = Math.cos(yaw), sy = Math.sin(yaw), size = (tall * 1.02) / 40, p = new THREE.Vector3(), f = new THREE.Vector3(), w = new THREE.Vector3(), basis = lines.map((l) => { const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(); l.mesh.matrixWorld.extractBasis(X, Y, Z); return [X, Y] as const; }); // prettier-ignore
    const open = Math.max(...lines.map((l) => ease(l.open))), floor = -tall * 0.30; let spare = 0; // prettier-ignore
    for (let k = 0; k < this.n; k++) {
      const s0 = seed[k * 3], s1 = seed[k * 3 + 1], s2 = seed[k * 3 + 2], L = this.letters[k], first = L?.copy === 0; // prettier-ignore
      let h = 0.9, turn = 0, glow = 0; // prettier-ignore
      if (L) {
        const l = lines[L.line], come = ease((now - CUE.chamber - 0.9 - L.line * 0.28 - s0 * 0.4) / 1.7), a = Math.PI / 2 - l.angle - L.ring, R = 5 + (l.radius - 5) * come, [X, Y] = basis[L.line], cx = Math.cos(a), sx = Math.sin(a); // prettier-ignore
        w.set(X.x * cx + Y.x * sx, X.y * cx + Y.y * sx, X.z * cx + Y.z * sx); p.copy(this.heart).addScaledVector(w, R); // prettier-ignore
        turn = Math.atan2(w.dot(right), w.dot(up)); h = 3.05 * fit; glow = come * (0.50 + 0.10 * Math.sin(now * 0.7 + l.phase) + 0.75 * l.near) * (1 - 0.82 * this.face); // prettier-ignore
        w.copy(p).sub(eye); if (open > 0 && (w.dot(up) / Math.max(1, -w.dot(to))) * DEPTH < floor) glow *= 1 - 0.88 * open; // the rings give way where a line is written
        const o = ease(l.open * 1.5 - 0.5 * s1); // the letters of a line do not all leave at once
        if (first) {
          const seat = -tall * 0.36 - (L.line + (6 - n) * 0.35) * row; w.copy(eye).addScaledVector(to, -DEPTH).addScaledVector(right, L.x * S).addScaledVector(up, seat); // prettier-ignore
          const arc = Math.sin(o * Math.PI) * (4 + 7 * s2); p.lerp(w, o).addScaledVector(up, arc * (s0 - 0.3)).addScaledVector(to, arc); turn *= 1 - o; h += (S - h) * o; const now_ = on && this.said - 1 === L.line ? 0.5 * this.voice + 0.25 : l.caught ? 0.4 * this.voice : 0; glow += (1.0 + now_ - glow) * o; // prettier-ignore
        } else glow *= 1 - ease(l.open * 2);
      } else { // the rest hangs round it as a faint belt
        const a = s0 * 6.283 + now * (0.02 + 0.03 * s1), R = 38 + 26 * s1 ** 1.5; p.copy(this.heart).addScaledVector(right, Math.cos(a) * R).addScaledVector(up, Math.sin(a) * R * 0.92).addScaledVector(to, (s2 - 0.5) * 30); turn = s2 * 6.28 + now * 0.1 * (s1 - 0.5); h = 0.6 + 0.9 * s2; glow = 0.07 * ease((now - 133 - 3 * s1) / 3) * (0.6 + 0.4 * Math.sin(now * 0.8 + s0 * 40)); // prettier-ignore
      }
      if (!first && this.face > 0) {
        const j = spare++ % this.likeness.light.length, v = this.likeness.at, x = v[j * 3] + 1, y = v[j * 3 + 1] - 3, z = v[j * 3 + 2] - 6, e = ease(this.face * 1.7 - 0.7 * s1), li = this.likeness.light[j]; // prettier-ignore
        f.copy(centre).addScaledVector(right, (x * cy + z * sy) * size).addScaledVector(up, (y + 0.15 * Math.sin(now * 1.3)) * size + tall * 0.10).addScaledVector(to, (z * cy - x * sy) * size);
        const arc = Math.sin(e * Math.PI) * 14; p.lerp(f, e).addScaledVector(right, arc * (s0 - 0.5)).addScaledVector(to, arc * s2); turn += ((s2 - 0.5) * 0.7 - (turn % 6.283)) * e; h += (this.likeness.size[j] * size * 1.2 - h) * e; glow += ((0.03 + 0.46 * li ** 1.6) * (0.92 + 0.10 * Math.sin(now * 3 + s0 * 50)) * (1 + 0.55 * this.voice) - glow) * e; // prettier-ignore
      } else if (!first) spare++;
      p.toArray(at, k * 3); form[k * 3] = h; form[k * 3 + 1] = turn; form[k * 3 + 2] = glow; // prettier-ignore
    }
    this.points.geometry.attributes.position.needsUpdate = this.points.geometry.attributes.aForm.needsUpdate = true; this.points.material.uniforms.uPixel.value = pixel; // prettier-ignore
  }
}
