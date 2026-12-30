/**
 * The show. `draw(t)` paints the picture that belongs to second `t` of the song. Only what a visitor did (a pull, thrown metal, a turned key,
 * caught words) is remembered; everything else follows from `t`, so any second can be opened directly and looks the same on every screen.
 */
import * as THREE from "three";
import { Flakes } from "./ash/flakes";
import { alarm, BLOWS, chop, kink, KNOCKS, LIFT, pose, press, PRESS, wrench } from "./dance";
import { Chamber } from "./chamber/chamber";
import { Forest } from "./forest/forest";
import { readShapes, Skin } from "./her/body";
import { herMaterial, worldUniforms } from "./her/material";
import { filings } from "./metal/filings";
import { Swarm } from "./metal/swarm";
import { Instrument, motes, Sky } from "./orbit/orbit";
import { BLINK, BLINK_LENGTH, clamp, CUE, decay, keys, mix, ramp, smooth } from "./score";
import { shotAt, SHOTS } from "./shots";
import { Seed } from "./opening/seed";
import { Rubber } from "./physics/rubber";
import { Shell } from "./physics/shell";
import { Touch } from "./physics/touch";
import { Post } from "./stage/post";
import { Lake, LEVEL } from "./lake/lake";

/** The blows as pushes: when, to the side, up, towards the lens. The two last belong to the bare head. */
const HITS: readonly (readonly [number, number, number, number])[] = [...BLOWS.map((b) => [b.at, b.force, 0.1, 0.2] as const), [120, 0.75, 0.2, 0.3], [121.0, -0.3, -0.1, 0]];
/** What the water feels: the bass that presses her, and the blows. */
const STIRS: readonly (readonly number[])[] = [...PRESS.map(([t, a]) => [t, a * 0.12]), ...HITS];

/** Seconds in which the lens draws back from the seed. */
const ZOOM = 3;

/** Smooth noise of time, -1 to 1: `f` swings a second. */
function wander(t: number, f: number, seed: number): number {
  const x = t * f + seed * 17.13, i = Math.floor(x), k = x - i, h = (n: number): number => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; }; // prettier-ignore
  return mix(h(i), h(i + 1), k * k * k * (k * (k * 6 - 15) + 10));
}

export class Show {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 2, 2200);
  readonly post: Post;
  readonly forest = new Forest();
  swarm!: Swarm;
  readonly sky = new Sky();
  readonly instrument = new Instrument();
  readonly dust = motes();
  readonly seed = new Seed();
  /** How long the seed waited to be touched: the roots go on swaying from there. */
  private waited = 0;
  chamber!: Chamber;
  lake!: Lake;
  mask!: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  face!: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  springs!: Rubber;
  /** The glass that breaks. */
  shell!: Shell;
  /** The coarse cage, for finding out what the hand touches. */
  touch!: THREE.Mesh;
  private filings!: ReturnType<typeof filings>;
  private skin!: Skin;
  private ash!: Flakes;
  private faceAsh!: Flakes;
  /** 1 or -1: which way the third age turns. */
  turn = 1;
  /** How close the visitor leans in, 0 to 1. */
  lean = 0;
  readonly hand = new THREE.Vector3(0, 0, 60);
  handSeen = 0;
  private orbit = 0;
  private spun = 0;
  private last = -1;
  time = 0;
  /** Free look in the chamber: angle, height, distance, and how fast the room turns. */
  readonly look = { angle: 0.6, tilt: -0.72, far: 96, speed: 0.8 };

  constructor(readonly renderer: THREE.WebGLRenderer, samples: number, taps: number) {
    this.post = new Post(renderer, samples, taps);
    this.scene.add(this.dust, this.seed.group);
  }

  async load(base: string, step: () => void): Promise<void> {
    const loader = new THREE.TextureLoader(), get = async <T>(p: Promise<T>): Promise<T> => { const r = await p; step(); return r; }; // prettier-ignore
    const [, her, stone, slopes, portrait, carve, song, shape] = await Promise.all([
      get(this.forest.load(loader, base).then(() => { this.scene.add(this.forest.group); })), get(fetch(`${base}data/her.bin`).then((r) => { if (!r.ok) throw new Error(`her ${r.status}`); return r.arrayBuffer(); })),
      get(loader.loadAsync(`${base}tex/stone.webp`)), get(loader.loadAsync(`${base}tex/stone-n.webp`)), get(loader.loadAsync(`${base}img/portrait.webp`)), get(loader.loadAsync(`${base}tex/carving.webp`)), get(fetch(`${base}data/song.bin`).then((r) => r.arrayBuffer())), get(fetch(`${base}data/touch.bin`).then((r) => { if (!r.ok) throw new Error(`touch ${r.status}`); return r.arrayBuffer(); })), get(document.fonts.load('600 40px "Gelasio"')),
    ]); // prettier-ignore
    this.pulse = new Uint8Array(song);
    this.listen();
    const [maskShape, faceShape] = readShapes(her);
    this.skin = new Skin(maskShape);
    this.swarm = new Swarm(new Touch(shape));
    this.springs = new Rubber(maskShape.cage, maskShape.faces, maskShape.info); this.springs.lead.at.set(-0.4, 29.7, 2);
    this.mask = new THREE.Mesh(this.skin.geometry, herMaterial());
    this.shell = new Shell({ position: this.skin.position, normal: this.skin.normal, info: this.skin.geometry.attributes.aInfo.array as Uint8Array, index: this.skin.geometry.index!.array as Uint32Array }, CUE.shake - 0.05, KNOCKS, pose, LEVEL - 3);
    this.mask.material.uniforms.uPieces.value = this.shell.pieces; this.mask.material.uniforms.uMap.value = this.shell.map; // prettier-ignore
    const cage = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(this.springs.now, 3)).setIndex(new THREE.BufferAttribute(maskShape.faces, 1)); // prettier-ignore
    cage.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3, 0), 90);
    this.touch = new THREE.Mesh(cage);
    this.touch.matrixAutoUpdate = false;
    this.filings = filings(this.skin.geometry, 16000); this.filings.matrixAutoUpdate = false;
    this.face = new THREE.Mesh(new Skin(faceShape).geometry, herMaterial());
    carve.anisotropy = 8; this.mask.material.uniforms.uCarve.value = this.face.material.uniforms.uCarve.value = carve; // prettier-ignore
    this.mask.material.uniforms.uBehind.value = this.behind.texture; // prettier-ignore
    this.mask.renderOrder = 2; this.face.renderOrder = 1; this.mask.frustumCulled = this.face.frustumCulled = false; // prettier-ignore
    this.ash = new Flakes(this.skin.geometry, 3800); this.faceAsh = new Flakes(this.face.geometry, 800); // prettier-ignore
    this.chamber = new Chamber(stone, slopes, portrait);
    { const u = this.forest.uniforms; this.lake = new Lake(u.uBark.value!, u.uBarkN.value!); this.scene.add(this.lake.group); }
    this.scene.add(this.sky.mesh, this.swarm.group, this.filings, this.face, this.mask, this.instrument.group, this.ash.mesh, this.faceAsh.mesh, this.chamber.group);
  }
  /** Where a ray meets her, if it does. */
  meets(ray: THREE.Raycaster): THREE.Vector3 | null {
    this.mask.updateMatrixWorld();
    this.touch.matrixWorld.copy(this.mask.matrixWorld);
    return ray.intersectObject(this.touch, false)[0]?.point ?? null;
  }
  /** Compiles every material while the seed still glows, so that no cue has to wait for it. */
  async warm(between: () => Promise<void>): Promise<void> {
    const sink = new THREE.WebGLRenderTarget(4, 4);
    for (const t of [3, 40, 80, 117, 126, 131]) { this.post.sink = sink; this.draw(t); this.post.sink = null; await between(); } // prettier-ignore
    sink.dispose();
    this.reset();
  }
  /** Before the song: only the seed, held by the roots, and what its light reaches. `grown` follows the loading, `near` the hand. */
  wait(time: number, grown: number, near: number): void {
    const U = this.forest.uniforms, P = this.post.look; this.waited = time; // prettier-ignore
    for (const o of this.scene.children) o.visible = o === this.dust || o === this.seed.group || o === this.forest.group;
    const far = this.frame(0, new THREE.Vector3(0, 3, 0));
    U.uMoon.value.set(-96, 118, 92).applyMatrix4(this.camera.matrixWorldInverse); U.uMoonColor.value.setRGB(0.20, 0.17, 0.34).multiplyScalar(grown); // prettier-ignore
    U.uKey.value.setRGB(0.05, 0.04, 0.09); U.uMist.value.setRGB(0.019, 0.012, 0.050).multiplyScalar(grown); U.uSky.value.setRGB(0.012, 0.010, 0.026); U.uTime.value = time; U.uClick.value = 0; U.uTension.value = 0; U.uHer.value.set(0, 3, 0); U.uMid.value.set(0, 0, far + 26); // prettier-ignore
    U.uLampColor.value.setRGB(0, 0, 0); this.openSeed(0, grown * (1 + 0.35 * near)); if (this.forest.group.parent) this.forest.place(this.ahead(0), this.climbed(0), this.camera); // prettier-ignore
    this.dust.material.uniforms.uTime.value = time; this.dust.material.uniforms.uShow.value = 0.25 + 0.5 * grown; worldUniforms.uHaze.value = worldUniforms.uDawn.value = 0; // prettier-ignore
    Object.assign(P, { time, white: 0, black: 0, ripple: 0, iris: 0, streak: 0, sat: 1, exposure: 1.12, aperture: 0.72, grain: 0.05, bloom: 0.62 + 0.25 * near, knee: 1, vignette: 0.62, focus: far - 8, range: 22 });
    this.last = -1;
    this.post.render(this.scene, this.camera);
  }
  /** The seed lights the roots that hold it; when it opens they part and the light goes into her. */
  private openSeed(t: number, glow: number): void {
    const open = clamp(t / 2.1), U = this.forest.uniforms, at = new THREE.Vector3(-0.4 * open, 3, 15 - 2.5 * open), pulse = 0.88 + 0.12 * Math.sin((t + this.waited) * 1.35); // prettier-ignore
    this.seed.place(at, t + this.waited, glow, open);
    U.uShut.value = 1 - smooth(t / 2.6);
    if (open < 1) { const f = glow * pulse * (1 + 7 * smooth(t / 0.25) * (1 - open)) * (1 - open * open); U.uLamp.value.copy(at).add(new THREE.Vector3(0, 0, 7)).applyMatrix4(this.camera.matrixWorldInverse); U.uLampColor.value.add(new THREE.Color(2.7, 2.0, 8.6).multiplyScalar(f)); } // prettier-ignore
  }
  reset(): void {
    this.orbit = this.spun = 0; this.last = -1; this.swarm.reset(); this.springs.reset(); this.skin.follow(this.springs.now); this.look.angle = 0.6; // prettier-ignore
  }
  resize(w: number, h: number, ratio: number): void {
    this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h); const s = this.renderer.getDrawingBufferSize(new THREE.Vector2()); // prettier-ignore
    this.post.resize(s.x, s.y); this.behind.setSize(Math.ceil(s.x / 2), Math.ceil(s.y / 2)); this.camera.aspect = w / h; this.height = s.y; this.lens(); // prettier-ignore
  }
  private height = 1;
  private lens(): void {
    const tall = Math.tan((this.camera.fov * Math.PI) / 360) * 2; // prettier-ignore
    this.camera.updateProjectionMatrix();
    this.forest.uniforms.uFrame.value = (tall / 2) * Math.max(0.62, this.camera.aspect); this.forest.uniforms.uPixel.value = tall / this.height; // prettier-ignore
    if (this.mask) this.mask.material.uniforms.uPixel.value = this.face.material.uniforms.uPixel.value = tall / this.height; // prettier-ignore
    this.instrument.plasma.uniforms.uPixel.value = this.dust.material.uniforms.uPixel.value = this.height / tall;
  }

  /** Metres travelled along the passage, and up the roots. */
  private ahead(t: number): number { return 0.30 * Math.min(t, 27.5) + (t > 27.5 ? 0.17 * (Math.min(t, 68) - 27.5) : 0) + 0.9 * ramp(t, 27.5, 3); } // prettier-ignore
  private climbed(t: number): number { const u = Math.max(0, t - CUE.soften), s = Math.max(0, Math.min(t, 69) - CUE.surge); return 0.014 * u + 0.0004 * u * u + 3.4 * s ** 2.6; } // prettier-ignore

  draw(t: number): void {
    const dt = this.last < 0 || t < this.last || t - this.last > 1 ? 0 : t - this.last;
    if (dt === 0 && t !== this.last) this.jump();
    this.last = this.time = t;
    const glass = t >= CUE.glass, stone = t >= CUE.chamber, P = this.post.look; // prettier-ignore
    P.time = t; worldUniforms.uWorldTime.value = t; // prettier-ignore
    // ---- iron and rubber run at their own sixtieth of a second
    let moved = false;
    if (t >= CUE.glass) { if (this.springs.busy) { this.springs.reset(); this.springs.busy = 0; this.skin.follow(this.springs.now, this.springs.strain); } } // glass does not give // prettier-ignore
    else moved = this.iron(t);
    if (moved) this.skin.follow(this.springs.now, this.springs.strain, this.last < 0 || dt === 0 ? undefined : this.springs.wide);
    this.seed.group.visible = false; this.forest.group.visible = !glass; this.sky.mesh.visible = !stone; this.mask.visible = !stone && t < CUE.rise; this.face.visible = !stone; // prettier-ignore
    this.swarm.group.visible = t > 0.05 && !stone; this.filings.visible = t > 0.05 && t < 30.4; this.dust.visible = !stone; this.instrument.group.visible = glass && !stone; this.chamber.group.visible = stone; // prettier-ignore
    this.ash.mesh.visible = t > CUE.flake && !stone; this.faceAsh.mesh.visible = t > CUE.rise && !stone; // prettier-ignore
    P.white = P.black = P.ripple = P.iris = P.streak = P.ring = 0; P.sat = 1; P.exposure = 1; P.aperture = 0.72; P.grain = 0.05; P.bloom = 0.5; P.knee = 1; P.vignette = 0.62; // prettier-ignore
    if (stone) this.drawChamber(t);
    else if (glass) this.drawOrbit(t, dt);
    else this.drawForest(t);
    this.mask?.material.uniforms.uScreen.value.set(this.post.target.width, this.post.target.height);
    const wet = glass && !stone; this.lake.group.visible = wet; worldUniforms.uNight.value = wet && t >= 68.08 ? 1 : 0;
    if (wet) {
      const L = this.lake, s = this.post.target; L.resize(s.width, s.height); L.set(t, this.instrument.plasma.uniforms.uPixel.value as number, STIRS, BLOWS, this.shell.splashes); L.reflect(this.camera); L.water.visible = false;
      const dust = this.dust.visible; this.dust.visible = false; this.renderer.setRenderTarget(L.mirror); this.renderer.clear(); this.renderer.render(this.scene, L.eye); this.dust.visible = dust; L.water.visible = true; // her glass shows the upright room there, which nobody can tell in moving water
    }
    if (glass && this.mask.visible) {
      this.mask.visible = this.ash.mesh.visible = false;
      this.renderer.setRenderTarget(this.behind); this.renderer.clear(); this.renderer.render(this.scene, this.camera); // prettier-ignore
      this.mask.visible = true; this.ash.mesh.visible = t > CUE.flake; // prettier-ignore
    }
    this.post.render(this.scene, this.camera);
  }
  /** Iron and rubber, brought to song time `t` in steps of a sixtieth of a second. As long as she is stone only the iron moves. Opened in the middle, the iron falls into place first and the rubber follows it for the last second. */
  private iron(t: number): boolean {
    const w = this.swarm, behind = Math.round((t - w.clock) * 60), jump = behind > 12; let moved = false, n = 0; // prettier-ignore
    if (t < w.clock - 0.5) { w.reset(); this.springs.reset(); moved = true; }
    const late = t - w.clock > 1.2; if (late) { this.springs.reset(); moved = true; } if (late && t > 38) w.skip(t - 1.2); // prettier-ignore
    while (w.clock + 1 / 60 <= t + 1e-6 && n++ < 2400) {
      w.step(t - w.clock > 0.25);
      if (w.clock < CUE.soften) continue;
      this.springs.lead.pull.set(0, keys(w.clock, LIFT), 0);
      // a slow machine gets fewer steps of rubber, never slower time
      if (jump ? t - w.clock < 1 : t - w.clock < 1.9 / 60) moved = this.springs.step(w.bodies, 900 * Math.max(0, this.hits(w.clock, 0) - this.hits(w.clock - 0.07, 0))) || moved;
    }
    return moved;
  }
  private jump(): void {
    this.orbit = 0;
  }
  /** Puts the lens where the cut wants it. A cut waits while she is being held. Returns how far it stands from what it looks at. */
  private frame(t: number, centre: THREE.Vector3, shake = 0): number {
    const now = shotAt(t);
    if (!this.springs?.holding || Math.abs(now.index - this.shot) > 3) this.shot = now.index;
    const s = SHOTS[this.shot], q = this.shot !== now.index ? 1 : t > 71.8 && t < CUE.shake ? this.along(t) : now.passed, p = s.slow ? q ** 2.4 : q, a = s.aim ?? [0, 0, 0], b = s.aimTo ?? a, to = s.to ?? s.from; // prettier-ignore
    const at = new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), p), eye = new THREE.Vector3(...s.from).lerp(new THREE.Vector3(...to), p).sub(at); // prettier-ignore
    // on a narrow screen the lens steps back until she fits
    const narrow = Math.max(1, 0.92 / this.camera.aspect), close = eye.length(); // prettier-ignore
    eye.multiplyScalar(mix(1, Math.max(0.42, 40 / close), this.lean) * (close > 90 ? Math.min(1.5, narrow) : Math.min(1.25, narrow))).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.orbit);
    at.add(centre); if (s.hold) at.add(this.carried);
    this.camera.position.copy(at).add(eye).add(new THREE.Vector3(wander(t, 0.35, 1), wander(t, 0.31, 2), 0).multiplyScalar((s.lock ? 0 : 1) * eye.length() * (0.004 + shake * 0.012)));
    const still = t < ZOOM ? 1 - smooth(t / ZOOM) : 0, fov = mix(s.fov ?? 38, 15, still); at.lerp(new THREE.Vector3(0, 0.5, 14).add(centre), still); // the film begins close to the seed and draws back
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.lens(); } // prettier-ignore
    if (t >= CUE.glass) this.camera.position.y = Math.max(this.camera.position.y, LEVEL + 3.2); // the lens may skim the water, not sink
    this.camera.lookAt(at);
    this.camera.rotateZ((s.roll ?? 0) + (s.lock ? 0 : 0.006) * wander(t, 0.3, 3) + shake * 0.02 * wander(t, 5, 4));
    this.camera.updateMatrixWorld();
    return eye.length();
  }
  private shot = 0;
  /** Two clocks that run on sound: how far the metal has flowed and the rings have turned by every sixtieth of a second. In a silence both stand still. */
  private flow = new Float32Array(1);
  private turned = new Float32Array(1);
  private listen(): void {
    const n = this.pulse.length / 3; let loud = 0; this.flow = new Float32Array(n + 1); this.turned = new Float32Array(n + 1); // prettier-ignore
    for (let i = 0; i < n; i++) {
      const p = this.pulse, x = Math.max(p[i * 3], p[i * 3 + 1], p[i * 3 + 2] * 0.7) / 255; // prettier-ignore
      loud += (x - loud) * (x > loud ? 0.6 : 0.16);
      const v = 0.05 + 1.75 * loud * loud;
      this.flow[i + 1] = this.flow[i] + v / 60; this.turned[i + 1] = this.turned[i] + (i < CUE.glass * 60 ? 0 : (v * this.spinSpeed(i / 60)) / 60); // prettier-ignore
    }
  }
  private read(a: Float32Array, t: number): number { const x = Math.max(0, Math.min(a.length - 1.001, t * 60)), i = Math.floor(x); return mix(a[i], a[i + 1] ?? a[i], x - i); } // prettier-ignore
  private pulse = new Uint8Array(3);
  /** How hard the song hits at `t`: 0 bass, 1 body, 2 clicks. */
  private hits(t: number, band: 0 | 1 | 2): number {
    const x = Math.max(0, t * 60), i = Math.floor(x), a = this.pulse[i * 3 + band] ?? 0, b = this.pulse[i * 3 + 3 + band] ?? 0; // prettier-ignore
    return mix(a, b, x - i) / 255;
  }
  /** What stands behind the glass, for the glass to bend. */
  private readonly behind = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  /** In the glass age the lens, too, moves only while something sounds. */
  private along(t: number): number { const a = SHOTS[this.shot].at, b = SHOTS[this.shot + 1].at, f = (x: number): number => this.read(this.flow, x); return (f(t) - f(a)) / (f(b) - f(a)); } // prettier-ignore
  private readonly carried = new THREE.Vector3();
  private spinSpeed(t: number): number { return keys(t, [[67.5, 1.5], [70, 0.55], [98, 0.6], [104, 1.7], [113.5, 1.1], [120, 2.4], [127, 1.6]]); } // prettier-ignore

  private drawForest(t: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, U = this.forest.uniforms, P = this.post.look; // prettier-ignore
    const hard = t >= CUE.soften ? 1 : 0, surge = Math.max(0, t - CUE.surge), gather = ramp(t, CUE.gather, 2) * (1 - hard); // prettier-ignore
    const flash = decay(t, CUE.soften, 0.72), seen = decay(t, CUE.light + 0.34, 1.35); // prettier-ignore
    // she floats; a pull sways all of her
    const L = this.springs.lean, T = this.springs.tension, lift = 58 * surge ** 3.6; // prettier-ignore
    this.mask.position.set(0.7 * Math.sin(t * 0.43) + L.x * 0.03, 0.9 * Math.sin(t * 0.61 + 1) + L.y * 0.03 + lift, 0);
    this.mask.rotation.set(0.030 * Math.sin(t * 0.37 + 2) - L.y * 0.0016, 0.055 * Math.sin(t * 0.29) + L.x * 0.0022, 0.014 * Math.sin(t * 0.33));
    const far = this.frame(t, new THREE.Vector3(0, 3 + Math.min(lift, 14) * 0.5, 0), surge); // prettier-ignore
    this.face.position.set(this.mask.position.x, this.mask.position.y - 1, -9); this.face.rotation.set(0, 0, 0); this.face.scale.setScalar(0.74); this.face.visible = false; // prettier-ignore
    this.mask.scale.set(1, 1, 1);
    m.uShear.value = m.uKink.value = m.uHot.value = m.uShell.value = 0; this.mask.geometry = this.skin.geometry;
    for (const u of [m, f]) { u.uOre.value = 1 - hard; u.uRubber.value = hard; u.uGlass.value = u.uAsh.value = 0; u.uTime.value = t; u.uAlpha.value = 1; } // prettier-ignore
    const dim = keys(t, [[0, 0.02], [0.3, 0.04], [0.53, 0.04], [0.75, 0.16], [2.95, 0.20], [3.1, 0.40], [3.8, 0.44], [3.95, 1.05], [5, 1]]) * (1 + gather * 0.5 + (t < 27.5 ? 0.42 * this.hits(t, 2) : 0)); // prettier-ignore
    (m.uKey.value as THREE.Color).setRGB(5.0, 4.5, 5.9).multiplyScalar(dim * (1 + flash * 3 + seen * 5)); (m.uFill.value as THREE.Color).setRGB(1.15, 1.2, 3.1).multiplyScalar(dim * (1 + seen * 2)); // prettier-ignore
    (m.uGaze.value as THREE.Vector2).set(clamp((this.hand.x - 0) / 70, -1, 1) * 0.34 * this.handSeen + 0.05 * wander(t, 0.7, 40), clamp((this.hand.y - 18) / 60, -1, 1) * 0.16 * this.handSeen + 0.03 * wander(t, 0.6, 41)); // prettier-ignore
    // stone, and yet the eyes are alive: they look away, find the lens, and blink
    const blinkAt = [18.5, 21.3, 24.13, 27.32]; m.uLid.value = clamp(keys(t, [[15.62, 1], [16.02, 0.05], [17.2, 0.12]]) + (t > 17 ? 0.04 * Math.sin(t * 0.7) - 0.10 * gather : 0) + blinkAt.reduce((s, b) => s + (t < b ? smooth(1 - (b - t) / 0.11) : smooth(1 - (t - b - 0.04) / 0.32)), 0)); // shut fast, open slowly // prettier-ignore
    const G = m.uGaze.value as THREE.Vector2; G.x += keys(t, [[15.9, -0.30], [16.7, -0.28], [16.84, 0.02], [19, 0.02], [19.12, 0.36], [21.2, 0.34], [21.34, -0.1], [22.7, -0.42], [24.5, -0.40], [24.66, 0.0], [26.4, 0.02], [26.52, 0.26], [27.15, 0.26], [27.3, 0.0]]); G.y += keys(t, [[27.5, 0], [29.3, 0.12]]); // prettier-ignore
    U.uClick.value = this.hits(t, 2) * keys(t, [[0, 1.2], [15, 1.2], [15.4, 2.2], [27, 3.6], [29.4, 4.2], [29.5, 1]]); // the drums shake the roots, more as they thicken
    m.uFlash.value = gather * 0.16 + flash * 0.6; m.uCrack.value = keys(t, [[45.33, 0], [45.5, 0.24], [49.2, 0.30], [53, 0.46], [56.8, 0.62], [60.6, 0.88], [61.6, 0.62], [62.6, 0.42], [63.9, 0.22], [64.3, 1.2]]); (m.uBass.value as THREE.Vector4).setScalar(this.hits(t, 0));  // prettier-ignore
    const force = this.swarm.magnet.strength; m.uField.value = hard ? 0 : force * (0.30 + 0.45 * this.hits(t, 0) + 0.8 * gather); // the lines of force glow in the cuts, with the bass
    { const F = this.filings.material.uniforms; this.mask.updateMatrix(); this.filings.matrix.copy(this.mask.matrix); F.uTime.value = t; F.uForce.value = force * (0.86 + 0.14 * this.hits(t, 1)); F.uGrow.value = smooth((t - 2) / 9) * (1 - smooth((t - CUE.soften) / 0.7)); (F.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color); (F.uFill.value as THREE.Color).copy(m.uFill.value as THREE.Color); } // prettier-ignore
    // the light in the hand
    const hand = this.handSeen * (t < CUE.soften ? 1 : 0.55); (m.uHandLight.value as THREE.Vector3).copy(this.hand); (m.uHandColor.value as THREE.Color).setRGB(1.5, 1.15, 2.6).multiplyScalar(hand); // prettier-ignore
    U.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse); U.uLampColor.value.setRGB(1.1, 0.85, 2).multiplyScalar(hand * 0.9); // prettier-ignore
    U.uMoon.value.set(-96, 118, 92).applyMatrix4(this.camera.matrixWorldInverse); U.uMoonColor.value.setRGB(3.3, 2.95, 4.7).multiplyScalar(dim * (0.85 + 0.25 * wander(t, 0.2, 9)) * (1 + seen * 5 + flash * 2 + surge)); // prettier-ignore
    U.uTime.value = t + this.waited; U.uHer.value.copy(this.mask.position).add(new THREE.Vector3(0, 3, 0)); U.uTension.value = T; U.uHand.value.copy(this.springs.grip).add(this.mask.position); U.uHandPull.value.set(L.x, L.y).multiplyScalar(0.55); // prettier-ignore
    const wake = keys(t, [[0, 0.08], [2.6, 1], [27.5, 1], [29.4, 2.1], [29.5, 1.35], [34, 1.05], [45, 1.1], [64, 1.35], [65.3, 3]]) + seen * 5 + flash * 2; // prettier-ignore
    U.uKey.value.setRGB(0.62, 0.52, 1).multiplyScalar(wake); U.uMist.value.setRGB(0.052, 0.040, 0.118).multiplyScalar(0.55 + 0.45 * wake); U.uSky.value.setRGB(0.10, 0.09, 0.2).multiplyScalar(0.7 + 0.3 * wake); // prettier-ignore
    { const c = U.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse); U.uMid.value.set(c.x / -c.z, c.y / -c.z + 0.05, -c.z + 26); (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize(); } // prettier-ignore
    this.openSeed(t, 1); this.mask.visible = t > 0.05; m.uAlpha.value = smooth((t - 0.05) / 0.8); // she comes out of the light
    this.forest.place(this.ahead(t), this.climbed(t), this.camera);
    { this.swarm.draw(this.mask); (this.swarm.material.uniforms.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color); this.swarm.material.uniforms.uShow.value = dim * (1 + seen * 1.5); } // prettier-ignore
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = 0.10 + 0.25 * gather + seen + 0.12 * this.handSeen; // prettier-ignore
    worldUniforms.uHaze.value = 0; worldUniforms.uDawn.value = 0; // prettier-ignore
    if (hard) this.post.tint.setRGB(0.93, 0.98, 1.05); else this.post.tint.setRGB(1, 1, 1);
    P.focus = far - 4; P.range = far > 100 ? 34 : 9; P.aperture = far > 100 ? 0.72 : 0.6; P.ripple = 0.5 * Math.max(0, Math.sin((t - 1.4) * 1.5708)) ** 6 * (t < 27 ? 1 : 0.4) + gather * 0.8; P.rippleT = t; // prettier-ignore
    P.white = flash ** 1.4 + seen ** 1.6; P.bloom = 0.5 + gather * 0.5 + flash * 1.6 + seen * 2.4; P.exposure = 1.12 + surge * 0.4; P.streak = clamp((surge - 0.75) / 0.6) * 0.34; // prettier-ignore
    this.wave(t, CUE.soften, 1.4, 0.06, 0.84); this.wave(t, CUE.light + 0.34, 1.5, 0.04, 0.64);
    P.iris = t >= CUE.light && t < CUE.light + 0.34 ? smooth((t - CUE.light) / 0.34) : 0;
    P.black = smooth((t - CUE.black) / 0.12);
  }

  /** Both white flashes send a ring of light out of her that bends what it passes. */
  private wave(t: number, at: number, length: number, from: number, to: number): void {
    const e = (t - at) / length, P = this.post.look; if (e < 0 || e >= 1) return; // prettier-ignore
    const c = this.mask.position.clone().add(new THREE.Vector3(0, 3, 0)).project(this.camera);
    P.ring = 0.95 * (1 - e); P.ringAt = mix(from, to, 1 - (1 - e) ** 4); P.ringX = c.x / 2; P.ringY = c.y / 2; // prettier-ignore
  }
  private drawOrbit(t: number, dt: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, P = this.post.look; // prettier-ignore
    this.orbit += (this.turn < 0 ? -0.16 : this.orbit < -0.004 ? 0.16 : 0) * dt; if (this.turn > 0 && this.orbit > 0) this.orbit = 0; this.spun = this.read(this.turned, t); // prettier-ignore
    const again = t >= CUE.shakeAgain; // prettier-ignore
    const burn = t < CUE.flake ? 0 : clamp(0.20 + (t - CUE.flake) / 7.7), up = Math.max(0, t - CUE.rise), away = Math.max(0, t - CUE.turn); // prettier-ignore
    const dawn = smooth((t - 125.4) / 3.1); // prettier-ignore
    // she is struck, and has weight: each blow pushes her a certain way and she comes back slowly. One is meant.
    const struck = (lag: number, k: 1 | 2 | 3): number => HITS.reduce((v, b) => { const e = t - lag - b[0]; return e < 0 || e > 4 ? v : v + b[k] * (1 - Math.exp(-26 * e)) * Math.exp(-2.1 * e) * (0.78 + 0.22 * Math.cos(6.5 * e)); }, 0); // prettier-ignore
    const bass = (lag: number): number => (t < CUE.shake ? 1 : 0.55) * (t < CUE.flake ? this.hits(t - lag, 0) : 0);
    const tremble = t >= CUE.flake && !again ? 0.05 + 0.32 * clamp((t - CUE.flake) / 6) : 0;
    const jolt = t > 105.8 && t < CUE.flake ? this.hits(t, 1) - this.hits(t - 0.09, 1) : 0, cut = Math.floor((t - 0.07) / 0.2362) % 2 ? 1 : -1; // the chopped voice jolts her // prettier-ignore
    const at = pose(t), lag = pose(t - 0.07), flow = this.read(this.flow, t), flat = t < CUE.flake ? press(t) : 0, wr = t < CUE.shake ? 1.6 * wrench(t) : 0, last = t >= CUE.shakeAgain ? 1 : 0; // prettier-ignore
    const x = at.x + last * 13 * struck(0, 1) + 1.6 * jolt * cut + tremble * wander(t, 13, 21) + 1.6 * wr, y = at.y + last * 9 * struck(0, 2) + tremble * wander(t, 14, 22) + 0.9 * Math.sin(flow * 0.7) - 2.6 * flat, z = at.z + last * 10 * struck(0, 3) + tremble * wander(t, 12, 23); this.carried.set(x, y, z); // prettier-ignore
    const far = this.frame(t, new THREE.Vector3(0, 3 + up * up * 0.35, 0), Math.abs(struck(0, 1)) * 0.5), blink = BLINK.some((b) => t >= b && t < b + BLINK_LENGTH), dark = (SHOTS[this.shot].dark === true || t < 68.08) !== (alarm(t) || blink), bare = SHOTS[this.shot].bare ? 0.1 : 1; // prettier-ignore
    const reveal = t < CUE.shakeAgain ? 0 : 1.05 * (1 - smooth((t - 120.2) / 3.4)), chin = smooth((t - 122.6) / 2.2); // one turn, out of profile into the lens; then she lifts her eyes // prettier-ignore
    const rise = up ** 2 * 0.5 + away ** 3 * 14;
    const free = smooth((burn - 0.2) / 0.8); // the head comes forward as the mask leaves
    this.face.position.set(x + 0.4, y - 0.5 - free + rise, z - 7.5 + free * 3.5 - away ** 3 * 6);
    this.face.scale.setScalar(0.62 + 0.20 * free); // hidden in the mask until it burns
    this.face.rotation.set(-0.34 * struck(0, 2) - 0.10 * chin + tremble * 0.02 * wander(t, 12, 24), at.turn + last * 0.72 * struck(0, 1) - reveal * last + 0.05 * Math.sin(flow * 0.35) + 0.10 * wr, at.tilt - last * 0.26 * struck(0, 1) + away * 0.35 + 0.05 * wr);
    const part = burn * burn * 7; // the mask lifts off while it burns
    const late = (lag.x - at.x) / 15; // glass gives before what it covers
    this.mask.position.set(x + late * 5 + 1.2 * jolt * cut + at.x * 0.10, y, z + part + Math.abs(struck(0, 1)) * 2.4); this.mask.rotation.copy(this.face.rotation); const broken = t >= CUE.shake; m.uShell.value = broken ? 1 : 0; this.mask.geometry = broken ? this.shell.geometry : this.skin.geometry;
    if (broken) { this.shell.to(t); this.shell.show(); this.mask.position.set(x, y, z + part); this.mask.rotation.copy(this.face.rotation); } else this.mask.rotation.z += late * 0.22; // prettier-ignore
    const wide = broken ? 1 : 1 + 0.085 * flat, tall = broken ? 1 : 1 - 0.15 * flat; this.mask.scale.set(wide, tall, wide); if (t < CUE.flake) this.face.scale.multiply(new THREE.Vector3(1 + 0.05 * flat, 1 - 0.10 * flat, 1 + 0.05 * flat)); // prettier-ignore
    m.uShear.value = 1.5 * wr; m.uKink.value = kink(t); m.uHot.value = t < CUE.shake ? 0 : ramp(t, 111.9, 1.5) * (1 - ramp(t, 113.9, 2)); // the bass presses her flat, the rasp shears her, a beep makes the glass jump // prettier-ignore
    f.uWhole.value = free; this.mask.visible = burn < 1; // prettier-ignore
    for (const u of [m, f]) { u.uOre.value = u.uRubber.value = 0; u.uGlass.value = 1; u.uTime.value = flow; u.uFlash.value = 0; (u.uKey.value as THREE.Color).setRGB(4.4, 3.9, 5.6); } // prettier-ignore
    const kindle = t < 68.08; this.face.visible = !kindle; if (kindle) this.mask.visible = false; // prettier-ignore
    m.uMetal.value = keys(t, [[67.5, 0.16], [76, 0.44], [98.4, 0.60], [113.5, 0.84]]) + 0.14 * Math.abs(struck(0.12, 1)) + 0.05 * Math.abs(wr); m.uCrack.value = t < CUE.shake ? 0 : BLOWS.reduce((v, b) => v + 0.085 * (0.5 + Math.abs(b.force)) * ramp(t, b.at, 0.10), 0) + 0.55 * chop(t); m.uAsh.value = burn; for (const u of [m, f]) (u.uBass.value as THREE.Vector4).set(bass(0), bass(0.06), bass(0.12), bass(0.18)); // prettier-ignore
    (f.uGaze.value as THREE.Vector2).set(keys(t, [[123.4, -0.34], [124.25, -0.30], [124.42, 0.02], [125.6, 0.03]]), keys(t, [[123.4, -0.12], [124.25, -0.10], [124.42, 0.04]]));
    f.uShut.value = keys(t, [[123.6, 1], [124.15, 0.20], [125.35, 0.24], [126.15, 1]]); // she has slept in there all along: she wakes once, looks, and closes her eyes
    f.uInner.value = keys(t, [[98.4, 0], [120, 0.25], [127, 0.8]]); f.uMetal.value = keys(t, [[98.4, 0], [120, 0.42], [122.9, 0.50], [125.4, 0.10]]); f.uAsh.value = clamp((t - 125.2) / 3.8) * 0.95; // prettier-ignore
    const light = t >= CUE.handLight && t < CUE.shake ? this.handSeen * ramp(t, CUE.handLight, 1.2) : 0;
    for (const u of [m, f]) { (u.uHandLight.value as THREE.Vector3).copy(this.hand); (u.uHandColor.value as THREE.Color).setRGB(3.4, 3, 5).multiplyScalar(light); } // prettier-ignore
    this.ash.uniforms.uAsh.value = clamp(0.20 + (t - CUE.flake) / 7.7, 0, 3); this.ash.uniforms.uSpan.value = 7.7 / 1.22; this.ash.uniforms.uTime.value = t; this.ash.mesh.position.copy(this.mask.position); this.ash.mesh.rotation.copy(this.mask.rotation); // prettier-ignore
    if (t >= CUE.shakeAgain) this.ash.mesh.position.set(0, 0, 7), this.ash.mesh.rotation.set(0, 0, 0);
    this.faceAsh.uniforms.uAsh.value = clamp((t - 125.2) / 3.8) * 0.95; this.faceAsh.uniforms.uSpan.value = 3.8 / 1.22; this.faceAsh.uniforms.uTime.value = t; this.faceAsh.mesh.position.copy(this.face.position); this.faceAsh.mesh.rotation.copy(this.face.rotation); this.faceAsh.mesh.scale.copy(this.face.scale); // prettier-ignore
    (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize().add(new THREE.Vector3(0, 0.10, 0)).normalize(); // prettier-ignore
    worldUniforms.uHaze.value = dark ? 0 : keys(t, [[67.5, 1], [124, 1], [126, 1.15]]); worldUniforms.uDawn.value = blink ? 0 : dawn; // prettier-ignore
    const I = this.instrument; I.metal.uniforms.uShow.value = bare * (kindle ? 0 : 1) * (1 - ramp(t, 121, 5)); I.metal.uniforms.uTime.value = t; I.plasma.uniforms.uTime.value = flow * 0.9; I.plasma.uniforms.uShow.value = bare * keys(t, [[67.35, 0], [68.05, 0.8], [70, 1], [78, 1], [88, 0.7]]) * (1 - ramp(t, 122, 5)); I.plasma.uniforms.uWild.value = 0.25 + 0.9 * bass(0.08) + 0.6 * Math.abs(struck(0.05, 1)) + burn * (1 - burn) * 2; // prettier-ignore
    I.halo.position.y = keys(t, [[96, -7], [98.4, -19], [113, -19], [115, -9]]); I.place(this.spun, 1.6 * struck(0.02, 1) + 0.9 * bass(0.16), new THREE.Vector3(0, 3, 0), this.camera.position);
    this.swarm.drift(t, this.camera.position); this.swarm.material.uniforms.uShow.value = kindle ? 0 : 1; if (t > 124.5) this.swarm.group.visible = false; // prettier-ignore
    (this.swarm.material.uniforms.uKey.value as THREE.Color).setRGB(4.4, 3.9, 5.6); // prettier-ignore
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = (0.35 + burn * (t < 122 ? 0.6 : 0.2)) * (1 - dawn); // prettier-ignore
    P.focus = far - 5; P.range = far > 122 ? 90 : far > 90 ? 26 : 13; P.aperture = 0.75; P.bloom = dark ? 0.16 : 0.24; P.knee = 1.7; const loud = clamp(Math.max(this.hits(t, 0), this.hits(t, 1), 0.7 * this.hits(t, 2)) * 1.15), hush = t < 83.2 ? smooth((t - 69.9) / 0.4) : 0; P.exposure = (dark ? 0.86 : 1) * mix(1, 0.50 + 0.62 * loud, hush); P.vignette = 0.5; // the light breathes with the gaps in the song
    const warm = smooth((t - 119) / 4); this.post.tint.setRGB(mix(0.93, 1.07, warm), mix(1.0, 0.99, warm), mix(1.07, 0.93, warm)); // prettier-ignore
    P.black = 0; // first only the ring of sparks catches in the dark; the picture lands with the drum
    P.white = smooth((t - 126.6) / 2.1);
  }

  private drawChamber(t: number): void {
    this.post.tint.setRGB(1, 1, 1);
    const c = this.chamber, P = this.post.look, v = this.look; // prettier-ignore
    const y = 15 + v.far * Math.sin(v.tilt), r = v.far * Math.cos(v.tilt); // prettier-ignore
    this.camera.position.set(Math.sin(v.angle) * r, y, Math.cos(v.angle) * r);
    if (this.camera.fov !== 42) { this.camera.fov = 42; this.lens(); } this.camera.lookAt(0, 15, 0); this.camera.updateMatrixWorld(); c.update(t, this.camera); // prettier-ignore
    P.focus = v.far + 40; P.range = 90; P.aperture = 0.35; P.bloom = 0.24; P.vignette = 0.6; P.white = 1 - smooth((t - CUE.chamber) / 1.8); P.exposure = 1.0; // prettier-ignore
  }
}
