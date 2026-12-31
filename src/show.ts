/**
 * The show. `draw(t)` paints the picture that belongs to second `t` of the song. Only what a visitor did (a pull, thrown metal, a turned key,
 * caught words) is remembered; everything else follows from `t`, so any second can be opened directly and looks the same on every screen.
 */
import * as THREE from "three";
import { BARS, BLOWS, chop, CLIMB, HAIRLINES, head, judder, KNOCKS, pose, PRESS, rage } from "./dance";
import { Chamber } from "./chamber/chamber";
import { likeness } from "./chamber/verse";
import { Forest } from "./forest/forest";
import { readShapes, Skin } from "./her/body";
import { GLASS, HEAD, herMaterials, ORE, rangeMaterials, RUBBER, veilMaterial, worldUniforms } from "./her/material";
import { FALL, fallen, GATHER, Quarrel, TOUCH, UNDER } from "./her/quarrel";
import { Runes } from "./her/runes";
import { Vines } from "./forest/vines";
import { Swarm } from "./metal/swarm";
import { Instrument, motes, Sky } from "./orbit/orbit";
import { BLINK, BLINK_LENGTH, clamp, CUE, decay, keys, LIGHTS, mix, NEAR, ramp, rapture, smooth, throb, TURN } from "./score";
import { drawnBack, shotAt } from "./shots";
import { Seed } from "./opening/seed";
import { Rubber } from "./physics/rubber";
import { cut, HANG, Shell } from "./physics/shell";
import { Touch } from "./physics/touch";
import { Air } from "./stage/air";
import { Post } from "./stage/post";
import { Lake, LEVEL, roots } from "./lake/lake";
import { frame as nextFrame, unfold } from "./util/later";

/** What the water feels: the bass that presses her, the blows, and her fall. */
const STIRS: readonly (readonly number[])[] = [...PRESS.map(([t, a]) => [t, a * 0.12]), ...BLOWS.map((b) => [b.at, b.force]), [TOUCH, 1.4, 0], [TOUCH + 0.06, 2.4, 0]];


/** Seconds in which the seed bursts and the picture comes up behind its light. */
const BURST = 2.2;

const CLOSE = new THREE.Vector3(0, -14, 128);
const UP = new THREE.Vector3(0, 1, 0), GAZE = new THREE.Vector2(), V3 = new THREE.Vector3(), V4 = new THREE.Vector3();

/** Smooth noise of time, -1 to 1: `f` swings a second. */
function wander(t: number, f: number, seed: number): number {
  const x = t * f + seed * 17.13, i = Math.floor(x), k = x - i, h = (n: number): number => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; }; // prettier-ignore
  return mix(h(i), h(i + 1), k * k * k * (k * (k * 6 - 15) + 10));
}

/**
 * Metres a second along the passage. What moves has weight: it starts from rest, never keeps one speed for long, all but stops while the light gathers,
 * is pushed by the two flashes and glides on, and comes to rest before she is taken upward.
 */
function pace(t: number): number {
  const push = (at: number, v: number, glide: number): number => (t < at ? 0 : v * (1 - Math.exp(-(t - at) / 0.18)) * Math.exp(-(t - at) / glide)); // prettier-ignore
  const calm = keys(t, [[0, 0], [6.5, 0.17], [16, 0.13], [23, 0.19], [28.4, 0.02], [29.5, 0.02], [37, 0.09], [44, 0.04], [45.3, 0.04], [54, 0.10], [63.5, 0]]);
  return calm * (1 + 0.28 * Math.sin(t * 0.61 + 0.8) + 0.16 * Math.sin(t * 0.27 + 2)) + push(CUE.soften, 0.52, 2.4) + push(CUE.light + 0.34, 0.42, 2.1) + 0.16 * rapture(t) + LIGHTS.reduce((s, at, i) => s + push(at, 0.16 + 0.05 * i, 0.75), 0) * (1 - smooth((t - 61) / 2.4)); // prettier-ignore
}

/** One thing by itself, without taking it out of the scene. */
class Alone extends THREE.Object3D {
  constructor(private readonly one: THREE.Object3D) { super(); } // prettier-ignore
  override traverse(f: (o: THREE.Object3D) => void): void { f(this.one); } // prettier-ignore
  override traverseVisible(): void {}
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
  private ages!: THREE.ShaderMaterial[];
  /** Roots that take hold of the rubber where it is hung up. */
  vines!: Vines;
  private rubberAtRest!: Float32Array;
  quarrel!: Quarrel;
  /** Which way the image in the water was thrown last. */
  private thrown = 1; private brokeAt = -9; // prettier-ignore
  breakImage(): void { if (this.time - this.brokeAt > 0.25) { this.thrown *= -1; this.brokeAt = this.time; this.quarrel.jolt(this.thrown); } } // prettier-ignore
  /** Who has just won most of her: 0 iron, 1 herself, 2 rubber; and whether the hand did it. */
  onWin: (who: number, byHand: boolean) => void = () => {};
  private winner = 1;
  /** She falls into the water; and later the letters begin to rise from it. */
  onDip: () => void = () => {};
  onGather: () => void = () => {};
  runes!: Runes;
  /** 0 to 1: she is under the water, and we hear as if we were. */
  get sunk(): number { const t = this.time; return smooth((t - TOUCH + 0.05) / 0.06) * (1 - smooth((t - GATHER - 0.1) / 2.6)); } // prettier-ignore
  springs!: Rubber;
  /** The glass that breaks. */
  shell!: Shell;
  /** The coarse cage, for finding out what the hand touches. */
  touch!: THREE.Mesh;
  private skin!: Skin;
  /** 1 or -1: which way the third age turns. */
  turn = 1;
  /** How close the visitor leans in, 0 to 1. */
  lean = 0;
  readonly hand = new THREE.Vector3(0, 0, 60);
  handSeen = 0;
  /** The visitor's hand has moved within the last few seconds. */
  company = false;
  /** Drawn just before her while she is stretched: it clears the depth of the roots behind her outline, so that none of them runs through the rubber. */
  private veil!: THREE.Mesh;
  /** One push from a blow that lands on her. */
  private readonly shoved = new THREE.Vector3(); private readonly shoving = new THREE.Vector3(); // prettier-ignore
  shove(x: number, y: number, z: number): void { this.shoving.add(V3.set(x, y, z)).clampLength(0, 60); } // prettier-ignore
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
    const [, her, stone, slopes, portrait, carve, cap, grain, song, shape, , skin] = await Promise.all([
      get(this.forest.load(loader, base).then(() => { this.scene.add(this.forest.group); })), get(fetch(`${base}data/her.bin`).then((r) => { if (!r.ok) throw new Error(`her ${r.status}`); return r.arrayBuffer(); })),
      get(loader.loadAsync(`${base}tex/stone.webp`)), get(loader.loadAsync(`${base}tex/stone-n.webp`)), get(loader.loadAsync(`${base}img/portrait.webp`)), get(loader.loadAsync(`${base}tex/carving.webp`)), get(loader.loadAsync(`${base}tex/rubber.webp`)), get(loader.loadAsync(`${base}tex/rubber-grain.webp`)), get(fetch(`${base}data/song.bin`).then((r) => r.arrayBuffer())), get(fetch(`${base}data/touch.bin`).then((r) => { if (!r.ok) throw new Error(`touch ${r.status}`); return r.arrayBuffer(); })), get(document.fonts.load('600 40px "Gelasio"')), get(loader.loadAsync(`${base}tex/skin.webp`)),
    ]); // prettier-ignore
    this.pulse = new Uint8Array(song);
    this.wind();
    const [maskShape, faceShape] = readShapes(her);
    this.skin = await unfold(Skin.grow(maskShape));
    this.swarm = new Swarm(new Touch(shape));
    this.springs = new Rubber(maskShape.cage, maskShape.faces);
    this.mask = new THREE.Mesh(this.skin.geometry, (this.ages = herMaterials(ORE, RUBBER, GLASS))[0]);
    this.veil = new THREE.Mesh(this.skin.geometry, veilMaterial(this.mask.material)); this.vines = new Vines(this.forest.uniforms); this.scene.add(this.vines.group); this.rubberAtRest = maskShape.cage; this.mask.material.uniforms.uLaced.value = this.vines.laced; this.mask.material.uniforms.uOut.value = this.vines.out; // prettier-ignore
    this.veil.frustumCulled = false; this.veil.renderOrder = 0.99; this.scene.add(this.veil); // prettier-ignore
    const glass = { position: this.skin.position, normal: this.skin.normal, info: this.skin.geometry.attributes.aInfo.array as Uint8Array, index: this.skin.geometry.index!.array as Uint32Array };
    this.shell = new Shell(await unfold(cut(glass, KNOCKS)), CUE.glass, KNOCKS, pose, LEVEL - 3); this.shell.ends = CUE.flake; this.shell.hairlines = HAIRLINES; await nextFrame();
    this.mask.material.uniforms.uPieces.value = this.shell.pieces; this.mask.material.uniforms.uMap.value = this.shell.map; // prettier-ignore
    const cage = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(this.springs.now, 3)).setIndex(new THREE.BufferAttribute(maskShape.faces, 1)); // prettier-ignore
    cage.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3, 0), 90);
    this.touch = new THREE.Mesh(cage);
    this.touch.matrixAutoUpdate = false;
    { const skin_ = await unfold(Skin.grow(faceShape)); this.face = new THREE.Mesh(skin_.geometry, herMaterials(HEAD)[0]); this.quarrel = new Quarrel(skin_.geometry, rangeMaterials(this.face.material, ORE, HEAD, RUBBER)); this.scene.add(this.quarrel.group); await nextFrame(); } // prettier-ignore
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.anisotropy = 8; this.mask.material.uniforms.uCap.value = cap; this.mask.material.uniforms.uGrain.value = grain;
    this.face.material.uniforms.uShut.value = 0.16; // her eyes are open all along
    this.face.material.uniforms.uCap.value = cap; this.face.material.uniforms.uGrain.value = grain; this.face.material.uniforms.uBehind.value = this.behind.texture; // prettier-ignore
    skin.anisotropy = 8; this.face.material.uniforms.uSkin.value = skin; // prettier-ignore
    carve.anisotropy = 8; this.mask.material.uniforms.uCarve.value = this.face.material.uniforms.uCarve.value = carve; // prettier-ignore
    this.mask.material.uniforms.uBehind.value = this.behind.texture; // prettier-ignore
    this.mask.renderOrder = 1; this.face.renderOrder = 2; /* what the mask hides of the head is never painted */ this.mask.frustumCulled = this.face.frustumCulled = false; // prettier-ignore
    { const g = this.face.geometry, face = likeness(g.attributes.aRest.array as Float32Array, g.attributes.normal.array as Float32Array, g.index!.array, skin.image as HTMLImageElement); await nextFrame(); this.chamber = new Chamber(stone, slopes, portrait, face); this.runes = new Runes(face, LEVEL); this.scene.add(this.runes.points); } await nextFrame();
    { const u = this.forest.uniforms; this.lake = new Lake(u.uBark.value!, u.uBarkN.value!, await unfold(roots())); this.scene.add(this.lake.group); }
    this.scene.add(this.sky.mesh, this.swarm.group, this.face, this.mask, this.instrument.group, this.chamber.group);
    this.lens(); // the first page has been running all the while, with half of this not yet there
  }
  /** Where a ray meets her, if it does. */
  meets(ray: THREE.Raycaster): THREE.Vector3 | null {
    this.mask.updateMatrixWorld();
    this.touch.matrixWorld.copy(this.mask.matrixWorld);
    return ray.intersectObject(this.touch, false)[0]?.point ?? null;
  }
  /** The first page: its programs are made before it moves. */
  async first(): Promise<void> {
    await this.post.ready(); await this.make(this.seed.group); await this.make(this.dust); // prettier-ignore
  }
  private async make(o: THREE.Object3D): Promise<void> {
    this.renderer.setRenderTarget(this.post.target); const done = this.renderer.compileAsync(o, this.camera, this.scene); this.renderer.setRenderTarget(null); await done; // prettier-ignore
  }
  /** Makes every program and sends everything to the card while the seed glows, a little for every picture, so that nothing has to wait for it later. */
  async warm(progress: (done: number) => void): Promise<void> {
    const seen = new Set<THREE.Material>(), all: THREE.Object3D[] = [], maps = new Set<THREE.Texture>(); // prettier-ignore
    const apart = new Set<THREE.Object3D>(this.quarrel.group.children); // three of one kind, each with a border of its own
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.ShaderMaterial | undefined; if (!m || apart.has(o)) return; // prettier-ignore
      if (!seen.has(m)) { seen.add(m); all.push(o); for (const u of Object.values(m.uniforms ?? {})) if (u.value instanceof THREE.Texture && u.value.image && !(u.value as THREE.Texture & { isRenderTargetTexture?: boolean }).isRenderTargetTexture) maps.add(u.value); } // prettier-ignore
    });
    let n = 0; const times = [3, 40, 80, 100, 117, 123, 126, 128, 132, 138], steps = maps.size + all.length + 3 + this.ages.length + 9 + 8 + times.length, frame = (): Promise<void> => { progress(++n / steps); return nextFrame(); }; // prettier-ignore
    for (const t of maps) { const i = t.image as HTMLImageElement; if (i.decode) await i.decode().catch(() => {}); this.renderer.initTexture(t); await frame(); } // prettier-ignore
    for (const o of all) { await this.make(new Alone(o)); await frame(); } // prettier-ignore
    for (const m of apart) { await this.make(new Alone(m)); await frame(); } // prettier-ignore
    for (const m of this.ages) { const o = new THREE.Mesh(this.shell.geometry, m); await this.make(o); await frame(); } // prettier-ignore
    await this.air.ready(this.renderer);
    this.post.blind = this.shell.asleep = true;
    for (let i = 0; i < 9; i++) { this.forest.solo = i; this.draw(3); this.post.settle(); await frame(); } // prettier-ignore
    this.forest.solo = -1; await this.rehearse(frame);
    for (const t of times) { this.draw(t); this.post.settle(); await frame(); } // prettier-ignore
    this.post.blind = this.shell.asleep = false; this.reset(); // prettier-ignore
  }
  /** Before the song: only the seed in the dark. `grown` follows the loading, `near` the hand. */
  /** The finger comes down: the stone flares, and a ring of light leaves it. */
  touched(): void { this.flare = 1; this.flaredAt = this.waited; } // prettier-ignore
  private flare = 0; private flaredAt = -9; // prettier-ignore
  wait(time: number, grown: number, near: number): void {
    const P = this.post.look; this.flare *= Math.exp(-3.2 * Math.max(0, time - this.waited)); this.waited = time; // prettier-ignore
    for (const o of this.scene.children) o.visible = o === this.dust || o === this.seed.group;
    const far = this.frame(0, true);
    this.glow = grown * (1 + 0.35 * near); this.openSeed(0, Math.max(0.35 * this.flare, this.glow) * (1 + 1.6 * this.flare), true); this.seed.group.scale.setScalar(1 + 0.07 * this.flare); // prettier-ignore
    this.dust.material.uniforms.uTime.value = time; this.dust.material.uniforms.uShow.value = 0.18 * grown; worldUniforms.uHaze.value = 0; // prettier-ignore
    Object.assign(P, { time, white: 0, black: 0, iris: 0, streak: 0, sat: 1, exposure: 1.12, aperture: 0.72, grain: 0.05, bloom: 0.62 + 0.25 * near, knee: 1, vignette: 0.62, focus: far - 8, range: 22 });
    { const e = (time - this.flaredAt) / 0.9; P.ring = e < 1 ? 1.1 * (1 - e) ** 1.5 : 0; P.ringAt = mix(0.05, 0.75, 1 - (1 - clamp(e)) ** 3); P.ringX = P.ringY = 0; P.bloom += 0.7 * this.flare; P.exposure += 0.35 * this.flare; }
    this.last = -1;
    this.post.render(this.scene, this.camera);
  }
  /** The seed waits in the dark. Touched, it opens, and its light brings the picture out of the night. */
  private glow = 1;
  private openSeed(t: number, glow: number, waiting = false): void {
    const U = this.forest.uniforms, at = new THREE.Vector3(0, 3, 15), open = clamp(t / BURST), live = t + this.waited; let size = 1; // prettier-ignore
    if (!waiting) { const near = 90; this.camera.getWorldDirection(at).multiplyScalar(near).add(this.camera.position); size = (near / 248) * (Math.tan((this.camera.fov * Math.PI) / 360) / Math.tan((15 * Math.PI) / 360)); } // the cut must not change how large it looks // prettier-ignore
    this.seed.place(at, live, glow, open, size, waiting);
    if (open < 1) { const f = glow * (1 + this.seed.charge) * 5 * smooth(t / 0.9) * (1 - open) ** 2; U.uLamp.value.set(0, 3, 22).applyMatrix4(this.camera.matrixWorldInverse); U.uLampColor.value.add(new THREE.Color(2.7, 2.0, 8.6).multiplyScalar(f)); } // prettier-ignore
  }
  reset(): void {
    this.orbit = this.spun = 0; this.last = -1; this.swarm.reset(); this.springs.reset(); this.still(); this.skin.follow(this.springs.now); this.look.angle = 0.6; // prettier-ignore
  }
  /** The print is always as fine as the screen; the scene in it is drawn with `fine` pixels for every point of the page. */
  resize(w: number, h: number, screen: number, fine = screen): void {
    if (this.renderer.getPixelRatio() !== screen) this.renderer.setPixelRatio(screen);
    const old = this.renderer.getSize(new THREE.Vector2()); if (old.x !== w || old.y !== h) this.renderer.setSize(w, h); // prettier-ignore
    const s = new THREE.Vector2(Math.round(w * fine), Math.round(h * fine));
    this.post.resize(s.x, s.y); this.behind.setSize(Math.ceil(s.x / 2), Math.ceil(s.y / 2)); this.camera.aspect = w / h; this.height = s.y; this.lens(); // prettier-ignore
  }
  private height = 1;
  private lens(): void {
    const tall = Math.tan((this.camera.fov * Math.PI) / 360) * 2; // prettier-ignore
    this.camera.updateProjectionMatrix();
    this.forest.uniforms.uFrame.value = (tall / 2) * Math.max(0.62, this.camera.aspect); this.forest.uniforms.uPixel.value = tall / this.height; // prettier-ignore
    if (this.mask && this.face) this.mask.material.uniforms.uPixel.value = this.face.material.uniforms.uPixel.value = tall / this.height; // prettier-ignore
    if (this.runes) this.runes.points.material.uniforms.uPixel.value = this.height / tall;
    this.instrument.plasma.uniforms.uPixel.value = this.dust.material.uniforms.uPixel.value = this.height / tall;
  }

  /** Metres travelled along the passage, and up the roots. */
  private ahead(t: number): number { return this.read(this.way, Math.min(t, CUE.glass)); } // prettier-ignore
  private climbed(t: number): number { const u = Math.max(0, t - CUE.soften), s = Math.max(0, Math.min(t, 69) - CUE.surge); return 0.0007 * u * u + 0.018 * Math.max(0, Math.min(t, 69) - TURN.last) ** 2.2 + 3.4 * s ** 2.6; } // prettier-ignore

  draw(t: number): void {
    const dt = this.last < 0 || t < this.last || t - this.last > 1 ? 0 : t - this.last;
    const jumped = dt === 0 && t !== this.last; if (jumped) this.jump(); // prettier-ignore
    this.lastStep = dt; this.last = this.time = t; this.forest.uniforms.uNow.value = t; this.forest.uniforms.uStrokes.value = this.forest.uniforms.uStroke.value.some((v) => t - v.w < 5 && t >= v.w) ? 8 : 0; // prettier-ignore
    const glass = t >= CUE.glass, stone = t >= CUE.chamber, P = this.post.look; // prettier-ignore
    P.time = t; worldUniforms.uWorldTime.value = t; // prettier-ignore
    // ---- iron and rubber run at their own sixtieth of a second
    if (this.feel(t, dt, jumped)) this.skin.follow(this.springs.now, this.forest.plain && this.springs.stirs && !this.springs.settled);
    this.seed.group.scale.setScalar(1); this.seed.group.visible = false; this.forest.group.visible = !glass; this.sky.mesh.visible = !stone; this.mask.visible = !stone && t < CUE.rise; this.face.visible = !stone; // prettier-ignore
    this.quarrel.group.visible = this.veil.visible = false; this.runes.set(t); this.swarm.group.visible = t < CUE.soften; this.dust.visible = !stone; this.instrument.group.visible = glass && !stone; this.chamber.group.visible = stone; // prettier-ignore
    this.post.shadow.setRGB(0.012, 0.009, 0.026); P.white = P.black = P.iris = P.streak = P.ring = 0; P.sat = 1; P.exposure = 1; P.aperture = 0.72; P.grain = 0.05; P.bloom = 0.5; P.knee = 1; P.vignette = 0.62; // prettier-ignore
    this.watch(dt); { const u = this.forest.uniforms; u.uReach.value += ((this.among && t < CUE.surge ? 1 : 0) - u.uReach.value) * (1 - Math.exp(-(t < CUE.soften ? 3.2 : 1.5) * dt)); u.uReachWay.value.copy(this.hand).sub(this.camera.position).normalize(); } // prettier-ignore
    this.vines.group.visible = !glass; if (glass && this.vines.busy) this.vines.reset();
    if (stone) this.drawChamber(t);
    else if (glass) this.drawOrbit(t, dt);
    else this.drawForest(t);
    this.mask?.material.uniforms.uScreen.value.set(this.post.target.width, this.post.target.height);
    const wet = glass && !stone; if (wet) this.air.paint(this.renderer); this.lake.group.visible = wet; worldUniforms.uNight.value = wet ? 1 : 0;
    if (wet) {
      const L = this.lake, s = this.post.target; L.resize(s.width, s.height); L.water.material.uniforms.uStill.value = smooth((t - CUE.flake) / 1.5) * (1 + 0.42 * smooth((t - BARS[0] + 0.6) / 0.8) * (1 - smooth((t - BARS[3]) / 1.5))); const above = t > CUE.flake && t < UNDER ? this.inTheWater(t) : null; L.set(t, this.instrument.plasma.uniforms.uPixel.value as number, STIRS, BLOWS, this.shell.splashes); L.reflect(this.camera); L.water.visible = false;
      const dust = this.dust.visible; this.dust.visible = false; this.renderer.setRenderTarget(L.mirror); this.renderer.clear(); L.pillars(0.45); this.renderer.render(this.scene, L.eye); L.pillars(1); this.dust.visible = dust; L.water.visible = true; above?.(); // her glass shows the upright room there, which nobody can tell in moving water
    }
    if (glass && this.mask.visible) {
      const face = this.face.visible; this.mask.visible = this.face.visible = false; // the head is not to be seen through the glass, only where the glass has gone
      this.window(t >= CUE.shake || this.shell.left < 1); this.renderer.setRenderTarget(this.behind); this.renderer.clear(); this.lake.pillars(0.6); this.renderer.render(this.scene, this.camera); this.lake.pillars(1); // prettier-ignore
      this.mask.visible = true; this.face.visible = face;
    }
    this.post.render(this.scene, this.camera);
  }
  /** Whether the visitor's hand is in among the roots. */
  among = false;
  /** Her eyes follow the hand; when nobody is there they look straight at us. */
  private watch(dt: number): void {
    const g = this.face.material.uniforms.uGaze.value as THREE.Vector2, k = this.company ? 1 : 0, p = this.face.position; // prettier-ignore
    g.lerp(GAZE.set(0.02 + k * 0.36 * clamp((this.hand.x - p.x) / 34, -1, 1), 0.04 + k * 0.20 * clamp((this.hand.y - p.y - 3) / 26, -1, 1)), 1 - Math.exp(-7 * dt));
  }
  /** Iron on stone, and then rubber, in steps of a sixtieth of a second. Says whether her shape has changed. */
  private feel(t: number, dt: number, jumped: boolean): boolean {
    const w = this.swarm, r = this.springs; let moved = false; // prettier-ignore
    if (t < CUE.soften) {
      if (t < w.clock - 0.5) w.reset();
      const until = performance.now() + this.patience; // iron that is far behind catches up over several pictures, instead of holding up one
      while (w.clock + 1 / 60 <= t + 1e-6) { w.step(t - w.clock > 0.25); if (performance.now() > until) break; } // prettier-ignore
    }
    { const s = this.shoving, p = this.shoved; s.addScaledVector(p, -260 * dt).multiplyScalar(Math.exp(-32 * dt)); p.addScaledVector(s, dt); this.struck *= Math.exp(-3.2 * dt); } // no swinging: there and back once // prettier-ignore
    if (dt === 0 && !jumped) return moved;
    if (t < CUE.soften || t >= CUE.glass || dt === 0) { if (r.tension > 0 || r.hooks.length) { r.reset(); moved = true; } this.owed = 0; return moved; } // prettier-ignore
    // on a phone, rubber that only breathes takes turns: she moves in one picture, her skin is laid over her in the next
    if (this.forest.plain && r.settled) { this.owed += dt; this.turns = !this.turns; if (this.turns) return true; r.step(Math.min(6, this.owed * 60)); this.owed = 0; return false; } // prettier-ignore
    if (this.forest.plain) { this.owed = Math.min(this.owed + dt, 2 / 60); if (Math.abs(this.owed - 1 / 60) < 0.4 / 60) this.owed = 1 / 60 + 1e-9; } // a picture that comes a little early or late takes one step, not none and then two
    this.owed = Math.min(this.forest.plain ? this.owed : this.owed + dt, 3 / 60); // a slow machine gets fewer steps, never a jam
    while (this.owed >= 1 / 60) { this.owed -= 1 / 60; moved = r.step() || moved; } // prettier-ignore
    return moved;
  }
  private owed = 0;
  private turns = false;
  /** Milliseconds a picture may spend on iron. Without end, any second looks the same however it was reached. */
  patience = Infinity;
  private pulled = 0;
  private lastStep = 0;
  /** Lets the three ages fight, as the song and the hand will have it. */
  private quarrelOn(t: number, dt: number): void {
    const F = this.face, f = F.material.uniforms, g = this.quarrel.group, H = V4.copy(this.hand).project(this.camera).clone(), c = V3.copy(F.position).project(this.camera).clone(), dx = (H.x - c.x) * this.camera.aspect; // prettier-ignore
    // the hand may lie on her or on her image
    const deep = V4.set(F.position.x, 2 * LEVEL - F.position.y, F.position.z).project(this.camera).y, there = this.company && Math.abs(dx) < 0.42 && (Math.abs(H.y - c.y) < 0.4 || Math.abs(H.y - deep) < 0.45); // prettier-ignore
    this.quarrel.set(t, dt, there ? dx * 62 - 1.6 : null); g.position.copy(F.position); g.scale.copy(F.scale); // prettier-ignore
    const [a, b] = this.quarrel.at, who = a > 1 ? 0 : b < -4 ? 2 : 1; if (who !== this.winner) { this.winner = who; if (t > BARS[0]) this.onWin(who, there); } // prettier-ignore
    f.uSeam.value = 0.9 + 1.4 * clamp((t - BARS[3]) / 5.6) ** 2; f.uSea.value = LEVEL;
  }
  private wasBefore = 0;
  /** The three ages fight over her image in the water first; from two minutes on the quarrel climbs up to herself. */
  private inTheWater(t: number): () => void {
    const g = this.quarrel.group, wild = smooth(rage(t) / 0.75), up = wild + 0.45 * smooth((t - CLIMB[0] + 0.5) / 1.5) + 0.3 * smooth((t - CLIMB[1] + 0.3) / 1.1) + 0.25 * smooth((t - CLIMB[2] + 0.2) / 0.8), f = this.face, was = f.visible; // prettier-ignore
    const one = clamp((t - FALL + 0.5) / 1.1); this.quarrel.show(t, Math.max(wild, 0.55 * smooth((t - BARS[0]) / 1.5) + 0.45 * smooth((t - BARS[1] + 0.3) / 1.1)), mix(0.12, 0.3, one)); // the nearer they come, the more alike they are
    f.visible = false; g.visible = true; g.updateMatrixWorld(true); // prettier-ignore
    return () => { this.quarrel.show(t, mix(Math.min(1, up) * 0.96, 1, one), mix(0.45 * (1 - wild), 0.3, one)); g.updateMatrixWorld(true); g.visible = up > 0.001; f.visible = was && !g.visible; }; // prettier-ignore
  }
  /** Lights her cuts for a moment when iron comes home. */
  struck = 0;
  /** Pulls her and hangs her up once where nobody sees it, or the first real pull would have to wait for all that belongs to it. */
  private async rehearse(frame: () => Promise<void>): Promise<void> {
    const r = this.springs, at = new THREE.Vector3(), tight = this.vines.onTight; this.vines.onTight = () => {}; this.draw(33); // prettier-ignore
    for (let i = 0; i < 8; i++) {
      if (i === 0 || i === 4) { const x = i ? -1 : 1; r.grab(at.set(6 * x, 0, 12)); r.drag(at.set(30 * x, 3, 30)); }
      for (let k = 0; k < 8; k++) { r.step(); this.skin.follow(r.now, k % 3 > 0); if (r.hooks.length) this.vines.step(1 / 60, 33, r.hooks, r.now, this.rubberAtRest, this.mask); } // prettier-ignore
      if (i === 3 || i === 5) r.hang(); this.last = 33 + i / 60; /* the seed has been drawn in between */ this.draw(33 + (i + 1) / 60); this.post.settle(); await frame(); // prettier-ignore
    }
    this.vines.onTight = tight; r.reset(); this.vines.reset(); this.skin.follow(r.now); // prettier-ignore
  }
  private still(): void { this.vines?.reset(); this.quarrel?.reset(); this.winner = 1; this.brokeAt = -9; } // prettier-ignore
  private jump(): void {
    this.still();
    this.orbit = 0;
  }
  /** Puts the lens in its place. Returns how far it stands from her. */
  private frame(t: number, seed = false): number {
    const s = drawnBack(t, keys(CUE.flake - 0.05, NEAR)) ?? shotAt(t), near = smooth((t - BARS[5]) / 3.8), at = new THREE.Vector3(...s.aim).add(V3.set(0, 2 * near, 0)), eye = new THREE.Vector3(...s.from).lerp(CLOSE, near).sub(at).multiplyScalar(seed ? 262 / 112 : 1), far = eye.length(), fov = seed ? 15 : s.fov; // before the song the lens stands far off and looks closely // prettier-ignore
    // on a narrow screen the lens steps back until she fits
    if (!seed) eye.multiplyScalar(keys(t, NEAR));
    eye.multiplyScalar(mix(1, 0.42, this.lean) * Math.min(1.5, Math.max(1, 0.92 / this.camera.aspect))).applyAxisAngle(UP, this.orbit);
    at.y += 3; this.camera.position.copy(at).add(eye); if (seed) at.set(0, 3.5, 14); // prettier-ignore
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.lens(); } // prettier-ignore
    if (t >= CUE.glass) this.camera.position.y = Math.max(this.camera.position.y, LEVEL + 3.2); // the lens may skim the water, not sink
    this.camera.lookAt(at); this.camera.updateMatrixWorld(); // prettier-ignore
    return far;
  }
  /** How far we have come along the passage by every sixtieth of a second. */
  private way = new Float32Array(1);
  /** How far the rings have turned by then. */
  private turned = new Float32Array(1);
  private wind(): void {
    const n = this.pulse.length / 3; this.turned = new Float32Array(n + 1); this.way = new Float32Array(n + 1); // prettier-ignore
    for (let i = 0; i < n; i++) this.way[i + 1] = this.way[i] + pace(i / 60) / 60;
    for (let i = CUE.glass * 60; i < n; i++) this.turned[i + 1] = this.turned[i] + (0.5 * this.spinSpeed(i / 60)) / 60;
  }
  private read(a: Float32Array, t: number): number { const x = Math.max(0, Math.min(a.length - 1.001, t * 60)), i = Math.floor(x); return mix(a[i], a[i + 1] ?? a[i], x - i); } // prettier-ignore
  private pulse = new Uint8Array(3);
  /** How hard the song hits at `t`: 0 bass, 1 body, 2 clicks. */
  private hits(t: number, band: 0 | 1 | 2): number {
    const x = Math.max(0, t * 60), i = Math.floor(x), a = this.pulse[i * 3 + band] ?? 0, b = this.pulse[i * 3 + 3 + band] ?? 0; // prettier-ignore
    return mix(a, b, x - i) / 255;
  }
  /** While the glass is whole, only what lies behind it need be drawn for it to bend. */
  private window(all: boolean): void {
    const b = this.behind, w = b.width, h = b.height, p = new THREE.Vector3(); b.scissorTest = !all; if (all) return; // prettier-ignore
    let l = 1, r = -1, d = 1, u = -1; this.mask.updateMatrixWorld(); // prettier-ignore
    for (let i = 0; i < 8; i++) { p.set(i & 1 ? 15 : -16, i & 2 ? 32 : -25, i & 4 ? 15 : -12).applyMatrix4(this.mask.matrixWorld).project(this.camera); l = Math.min(l, p.x); r = Math.max(r, p.x); d = Math.min(d, p.y); u = Math.max(u, p.y); } // prettier-ignore
    const x = Math.max(0, Math.floor((l / 2 + 0.38) * w)), y = Math.max(0, Math.floor((d / 2 + 0.34) * h)); // an eighth more on every side: the glass looks past its own edge
    b.scissor.set(x, y, Math.min(w, Math.ceil((r / 2 + 0.62) * w)) - x, Math.min(h, Math.ceil((u / 2 + 0.66) * h)) - y);
  }
  /** Milliseconds for one picture of the heaviest age at the size of now: the best of several, for a machine that has just loaded all this is still busy with it. */
  async measure(): Promise<number> {
    let best = 1e9;
    for (let i = 0; i < 14; i++) { const a = performance.now(); this.post.blind = true; this.draw(80 + i / 60); this.post.settle(); this.post.blind = false; best = Math.min(best, performance.now() - a); if (i > 2 && best > 150) break; await nextFrame(); } // prettier-ignore
    this.reset(); return best; // prettier-ignore
  }
  private readonly air = new Air();
  /** What stands behind the glass, for the glass to bend. */
  private readonly behind = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  private spinSpeed(t: number): number { return keys(t, [[67.5, 1.5], [69.6, 0.35], [71.7, 0.12], [71.95, 0.9], [74, 0.15], [75.5, 0.12], [75.75, 1], [78, 0.15], [79.3, 0.12], [79.5, 0.9], [81, 0.25], [83.15, 0.7], [83.35, 3.0], [96.4, 2.7], [97.6, 0.1], [98.3, 0], [98.6, 1.4], [104, 2.2], [113.4, 2.8], [113.6, 1.1], [120, 1.4], [127, 0.6]]); } // prettier-ignore

  private drawForest(t: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, U = this.forest.uniforms, P = this.post.look; // prettier-ignore
    const hard = t >= CUE.soften ? 1 : 0, surge = Math.max(0, t - CUE.surge), gather = ramp(t, CUE.gather, 2) * (1 - hard); // prettier-ignore
    const flash = decay(t, CUE.soften, 0.72), seen = decay(t, CUE.light + 0.34, 1.35), full = rapture(t), beat = throb(t); // prettier-ignore
    // she floats; at the end something takes her up and away, out of the picture
    const L = this.springs.lean, T = this.springs.tension, drawn = hard ? keys(t, [[TURN.strain, 0], [TURN.last - 0.6, 0.5], [TURN.last + 0.2, 0.62], [CUE.surge, 1]]) : 0, lift = 105 * surge ** 2.6 + 5.5 * drawn ** 1.3; // prettier-ignore
    this.mask.position.set(0.7 * Math.sin(t * 0.43), 0.9 * Math.sin(t * 0.61 + 1) + lift + 1.2 * beat, 6 * beat);
    this.mask.rotation.set(0.030 * Math.sin(t * 0.37 + 2), 0.055 * Math.sin(t * 0.29), 0.014 * Math.sin(t * 0.33));
    const far = this.frame(t); // prettier-ignore
    // the head is behind the mask all along: one sees it past the edge, and when the rubber is pulled aside
    this.mask.position.add(this.shoved); this.mask.rotation.x -= this.shoved.y * 0.004;
    { const g = this.swarm.magnet; if (!hard) { const k = g.load / 60; this.pulled += (k - this.pulled) * 0.08; this.mask.rotation.y += 0.16 * this.pulled * clamp(g.hand.x / 40, -1, 1); this.mask.rotation.x -= 0.10 * this.pulled * clamp((g.hand.y - 3) / 40, -1, 1); } } // she is drawn after her iron
    this.face.position.set(this.mask.position.x + 0.6, this.mask.position.y - 2.2, -19); this.face.rotation.copy(this.mask.rotation); this.face.scale.setScalar(0.98); this.face.visible = true; // prettier-ignore
    if (hard) this.vines.step(this.lastStep, t, this.springs.hooks, this.springs.now, this.rubberAtRest, this.mask);
    this.veil.visible = hard === 1 && this.springs.stirs; this.veil.position.copy(this.mask.position); this.veil.quaternion.copy(this.mask.quaternion); // prettier-ignore
    { const pull = smooth(drawn) + 0.8 * smooth(surge / 0.6); this.mask.scale.set((1 - 0.06 * pull) * (1 + 0.035 * beat), (1 + 0.11 * pull) * (1 + 0.05 * beat), 1 + 0.06 * beat); this.veil.scale.copy(this.mask.scale); } // she is drawn long before she is torn away
    this.mask.geometry = this.skin.geometry; this.mask.material = this.ages[hard ? RUBBER : ORE];
    m.uTime.value = t; f.uWhole.value = 1; f.uInner.value = f.uMetal.value = 0; f.uTime.value = t; // prettier-ignore
    const dim = (0.02 + 0.98 * smooth(t / BURST)) * (1 + gather * 0.5 + (t < 27.5 ? 0.42 * this.hits(t, 2) : 0)); // prettier-ignore
    (m.uKey.value as THREE.Color).setRGB(5.0, 4.5, 5.9).multiplyScalar(dim * (1 + flash * 3 + seen * 5 + 0.25 * full + 1.5 * beat)); (m.uFill.value as THREE.Color).setRGB(1.15, 1.2, 3.1).multiplyScalar(dim * (1 + seen * 2)); // prettier-ignore
    (f.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color).multiplyScalar(0.55); f.uWarm.value = hard; f.uDusk.value = 1; (f.uHandLight.value as THREE.Vector3).copy(this.hand); (f.uHandColor.value as THREE.Color).setRGB(0.7, 0.5, 0.8).multiplyScalar(this.handSeen);
    (m.uGaze.value as THREE.Vector2).set(clamp((this.hand.x - 0) / 70, -1, 1) * 0.34 * this.handSeen + 0.05 * wander(t, 0.7, 40), clamp((this.hand.y - 18) / 60, -1, 1) * 0.16 * this.handSeen + 0.03 * wander(t, 0.6, 41)); // prettier-ignore
    // stone, and yet the eyes are alive: they look away, find the lens, and blink
    const blinkAt = [18.5, 21.3, 24.13, 27.32]; m.uLid.value = clamp(keys(t, [[15.62, 1], [16.02, 0.05], [17.2, 0.12]]) + (t > 17 ? 0.04 * Math.sin(t * 0.7) - 0.10 * gather : 0) + blinkAt.reduce((s, b) => s + (t < b ? smooth(1 - (b - t) / 0.11) : smooth(1 - (t - b - 0.04) / 0.32)), 0)); // shut fast, open slowly // prettier-ignore
    const G = m.uGaze.value as THREE.Vector2; G.x += keys(t, [[15.9, -0.30], [16.7, -0.28], [16.84, 0.02], [19, 0.02], [19.12, 0.36], [21.2, 0.34], [21.34, -0.1], [22.7, -0.42], [24.5, -0.40], [24.66, 0.0], [26.4, 0.02], [26.52, 0.26], [27.15, 0.26], [27.3, 0.0]]); G.y += keys(t, [[27.5, 0], [29.3, 0.12]]); // prettier-ignore
    U.uClick.value = this.hits(t, 2) * keys(t, [[0, 0.5], [15, 0.5], [TURN.tight + 0.3, 0.8], [22.6, 0.9], [23, 1.35], [27, 1.6], [29.4, 2.0], [29.5, 0.4], [45.4, 0.4], [52.9, 0.9], [58.7, 1.5], [63.5, 1.3]]); // the drums stir the roots, a little more as they thicken
    m.uFlash.value = gather * 0.16 + flash * 0.6; U.uSwell.value = 0.12 * full + 0.62 * beat; m.uCrack.value = 0; (m.uBass.value as THREE.Vector4).setScalar(this.hits(t, 0));  // prettier-ignore
    const press = 0.5 * smooth((t - TURN.tight) / 0.4) + 0.5 * smooth((t - TURN.tighter) / 0.4), force = this.swarm.magnet.strength * (1 + 1.3 * press); this.swarm.magnet.greed = 1 + 0.35 * press + 1.6 * gather; m.uField.value = hard ? 0.35 * full + 1.1 * beat : force * (0.30 + 0.45 * this.hits(t, 0) + 0.8 * gather) * (1 + 1.5 * this.swarm.magnet.charge) + 9 * this.swarm.magnet.charge + 16 * this.struck + 1.6 * press + 5 * ramp(t, TURN.melt, 3.6) * (1 - hard) + 5 * decay(t, TURN.tight, 1.1) + 6 * decay(t, TURN.tighter, 1.1); m.uHeat.value = smooth((t - TURN.melt) / 3.4) * (1 - hard); // it reddens from within before it turns // the lines of force glow in the cuts, with the bass
    // the light in the hand
    const hand = this.handSeen * (t < CUE.soften ? 1 : 0.55); (m.uHandLight.value as THREE.Vector3).copy(this.hand); (m.uHandColor.value as THREE.Color).setRGB(1.5, 1.15, 2.6).multiplyScalar(hand); // prettier-ignore
    U.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse); U.uLampColor.value.setRGB(hard ? 2.6 : 1.1, hard ? 0.95 : 0.85, hard ? 1.2 : 2).multiplyScalar(hand * 0.9); // prettier-ignore
    if (full) { const k = smooth(full * 4); U.uLamp.value.lerp(V4.set(0, 4, 16).add(this.mask.position).applyMatrix4(this.camera.matrixWorldInverse), k); U.uLampColor.value.multiplyScalar(1 - k).add(new THREE.Color(9.5, 5.2, 8.6).multiplyScalar(0.35 * full + 1.5 * beat)); } // the light is in her now, and falls on the roots all round
    U.uMoon.value.set(-96, 118, 92).applyMatrix4(this.camera.matrixWorldInverse); U.uMoonColor.value.setRGB(3.3, 2.95, 4.7).multiplyScalar(dim * (0.85 + 0.25 * wander(t, 0.2, 9)) * (1 + seen * 5 + flash * 2 + surge + 0.3 * full + 1.7 * beat)); // prettier-ignore
    U.uTime.value = t + this.waited; U.uHer.value.copy(this.mask.position).add(new THREE.Vector3(0, 3, 0)); U.uTension.value = T; U.uHand.value.copy(this.springs.grip).add(this.mask.position); U.uHandPull.value.set(L.x, L.y).multiplyScalar(0.55); // prettier-ignore
    { const out = smooth(t / 1.7); U.uDim.value = out; f.uVein.value = 0; (m.uForestDim.value as THREE.Color).setScalar(out); m.uAlpha.value = f.uAlpha.value = smooth((t - 0.1) / 0.55); } // the roots and she come out of the dark while the seed opens // prettier-ignore
    const wake = keys(t, [[0, 0.08], [BURST, 1], [27.5, 1], [29.4, 2.1], [29.5, 1.35], [34, 1.05], [45, 1.1], [64, 1.35], [65.3, 3]]) + seen * 5 + flash * 2 + 0.5 * full + 2.6 * beat; // prettier-ignore
    U.uKey.value.setRGB(0.62, 0.52, 1).multiplyScalar(wake); U.uMist.value.setRGB(0.050, 0.040, 0.140).multiplyScalar(0.55 + 0.45 * wake); U.uSky.value.setRGB(0.10, 0.09, 0.2).multiplyScalar(0.7 + 0.3 * wake); // prettier-ignore
    { const c = U.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse); U.uMid.value.set(c.x / -c.z, c.y / -c.z + 0.05, -c.z + 26); (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize(); } // prettier-ignore
    // stone is cold; rubber lies in something warm. The colour goes out from her with the flash
    const since = Math.max(0, t - CUE.soften); U.uFlesh.value = hard; U.uFront.value = 1.5 * (1 - Math.exp(-1.25 * Math.max(0, since - 0.42))); U.uWet.value = mix(0.8, 1.15, smooth(since / 3)); U.uBreath.value = 0.55 * decay(t, TURN.tight, 1.5) + 0.7 * decay(t, TURN.tighter, 1.5) + keys(t, [[0, 0.05], [12, 0.12], [15.4, 0.22], [22.6, 0.24], [23.2, 0.36], [28, 0.46], [29.5, 0.30], [40, 0.20], [52.9, 0.22], [57, 0.38], [60, 0.46], [64, 0.62]]) + 0.22 * hard * U.uReach.value; // prettier-ignore
    this.openSeed(t, mix(this.glow, 1, smooth(t))); this.mask.visible = true;
    this.forest.place(this.ahead(t), this.climbed(t), this.camera);
    if (!hard) { this.swarm.draw(this.mask); (this.swarm.material.uniforms.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color); this.swarm.material.uniforms.uShow.value = dim * (1 + seen * 1.5); } // prettier-ignore
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = 0.10 + 0.25 * gather + seen + 0.5 * full + 0.5 * beat + 0.12 * this.handSeen; // prettier-ignore
    worldUniforms.uHaze.value = 0;
    { const w = smooth(since / 2.4); this.post.tint.setRGB(mix(1, 1.05, w), mix(1, 0.97, w), 1); this.post.shadow.setRGB(mix(0.012, 0.026, w), mix(0.009, 0.006, w), mix(0.026, 0.018, w)); }
    P.focus = far - 4; P.range = 26; P.aperture = 1.05; // prettier-ignore
    P.white = flash ** 1.4 + 0.42 * seen ** 1.6; P.bloom = 0.5 + gather * 0.5 + flash * 1.6 + seen * 1.1 + 0.2 * full + 0.7 * beat; P.exposure = 1.12 + surge * 0.4; P.streak = clamp((surge - 0.75) / 0.6) * 0.34 + 0.16 * beat * full; // prettier-ignore
    this.wave(t, CUE.soften, 1.4, 0.06, 0.84); this.wave(t, LIGHTS[3], 1.5, 0.08, 0.86, 0.5); this.wave(t, LIGHTS[6], 1.7, 0.06, 0.9, 0.9); // prettier-ignore
    P.iris = t >= CUE.light && t < CUE.light + 0.34 ? 0.3 * smooth((t - CUE.light) / 0.34) : 0;
    P.black = smooth((t - CUE.black) / 0.12);
  }

  /** Both white flashes send a ring of light out of her that bends what it passes. */
  private wave(t: number, at: number, length: number, from: number, to: number, bright = 0.95): void {
    const e = (t - at) / length, P = this.post.look; if (e < 0 || e >= 1) return; // prettier-ignore
    const c = (at >= TOUCH ? new THREE.Vector3(0, LEVEL, 0) : this.mask.position.clone().add(new THREE.Vector3(0, 3, 0))).project(this.camera);
    P.ring = bright * (1 - e); P.ringAt = mix(from, to, 1 - (1 - e) ** 4); P.ringX = c.x / 2; P.ringY = c.y / 2; // prettier-ignore
  }
  private drawOrbit(t: number, dt: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, P = this.post.look; // prettier-ignore
    this.orbit += (this.turn < 0 ? -0.16 : this.orbit < -0.004 ? 0.16 : 0) * dt; if (this.turn > 0 && this.orbit > 0) this.orbit = 0; this.spun = this.read(this.turned, t); // prettier-ignore
    // every blow is felt by the rings, the sparks and the metal that runs over her
    const struck = (lag: number): number => BLOWS.reduce((v, b) => { const e = t - lag - b.at; return e < 0 || e > 4 ? v : v + b.force * (1 - Math.exp(-26 * e)) * Math.exp(-2.1 * e) * (0.78 + 0.22 * Math.cos(6.5 * e)); }, 0); // prettier-ignore
    const flow = t * 0.45, broken = t >= CUE.shake, alone = Math.max(0, t - CUE.flake), alarm = ramp(t, 81.6, 1.4) * (1 - ramp(t, TURN.groove, 0.12)), beat = (broken ? 0.55 : t > TURN.groove ? 0.9 : 0.22) * (alone ? 0 : 1) * this.hits(t, 0); // prettier-ignore
    const far = this.frame(t), dark = BLINK.some((b) => t >= b && t < b + BLINK_LENGTH) && t < CUE.flake;
    // alone she stands in one place and looks at us; what shakes is not she
    const free = smooth((alone - 1.4) / 1.6), h = head(t, 1 - rage(t)); this.face.quaternion.copy(h.q); // prettier-ignore
    this.face.position.set(0.4, -0.5 - free, -7.5 + free * 3.5).applyQuaternion(h.q).add(V3.set(h.x, h.y, h.z));
    this.face.position.y -= fallen(t);
    f.uVein.value = 0.9 * [125.58, 125.95, 126.3, 126.67].reduce((v, at) => (t < at ? v : Math.max(v, Math.exp(-5 * (t - at)) * (0.45 + (at - 125.58) * 0.5))), 0); this.face.visible = t < UNDER; // prettier-ignore
    this.face.scale.setScalar(0.62 + 0.20 * free); // hidden in the mask until it has gone
    if (t > CUE.flake && t < UNDER) this.quarrelOn(t, dt); else f.uSea.value = -999;
    { const e = t - TOUCH - 0.02, c = this.lake.crown; c.visible = e > 0 && e < 0.62; c.material.uniforms.uE.value = e; }
    for (const [at, tell] of [[TOUCH, this.onDip], [GATHER, this.onGather]] as const) if (this.wasBefore < at && t >= at && t - at < 0.3) tell();
    this.lake.water.material.uniforms.uDeep.value = 0.35 * decay(t, TOUCH + 0.05, 1.5) + 0.85 * smooth((t - GATHER + 0.9) / 1.6) * (1 - 0.9 * smooth((t - GATHER - 2) / 3)); // something shines down there
    this.wasBefore = t;
    this.mask.geometry = this.shell.geometry; this.mask.material = this.ages[GLASS]; this.mask.scale.set(1, 1, 1); // prettier-ignore
    { this.shell.to(t); const p = pose(this.shell.burstAt < 0 ? t : this.shell.clock); this.mask.position.set(p.x, p.y, p.z); this.mask.quaternion.copy(p.q); this.mask.visible = p.z < 150 || this.shell.burstAt >= 0; if (this.shell.burstAt >= 0 && t - this.shell.burstAt > 3.7) this.mask.visible = false; if (this.mask.visible) { this.shell.show(); m.uSplit.value = this.shell.sound ? 0 : 1; } } // prettier-ignore
    if (this.shell.burstAt < 0 && t < CUE.flake) { const j = judder(t); this.mask.position.x += 1.5 * j; this.mask.position.y += 0.5 * j; this.mask.rotation.z += 0.05 * j; this.mask.rotation.y += 0.10 * j; this.face.position.x += 0.9 * j; this.face.rotation.y -= 0.22 * j; } // prettier-ignore
    f.uWhole.value = 1; f.uWarm.value = f.uDusk.value = 0; m.uAlpha.value = f.uAlpha.value = 1; // prettier-ignore
    for (const u of [m, f]) { u.uTime.value = flow; u.uFlash.value = u === m ? alarm * (0.10 + 0.09 * Math.sin(t * 46)) + 0.35 * decay(t, TURN.groove, 0.5) + 0.4 * decay(t, CUE.shake, 0.5) : 0; (u.uKey.value as THREE.Color).setRGB(4.4, 3.9, 5.6); } // prettier-ignore
    m.uMetal.value = keys(t, [[67.5, 0.16], [76, 0.44], [98.4, 0.60], [113.5, 0.7]]) + 0.14 * Math.abs(struck(0.12)); m.uCrack.value = broken ? BLOWS.reduce((v, b) => v + 0.085 * (0.5 + Math.abs(b.force)) * ramp(t, b.at, 0.10), 0) + 0.55 * chop(t) : 1; for (const u of [m, f]) (u.uBass.value as THREE.Vector4).setScalar(beat); // prettier-ignore
    f.uInner.value = keys(t, [[98.4, 0], [120, 0.25], [127, 0.8]]); f.uMetal.value = keys(t, [[98.4, 0], [120, 0.42], [122.9, 0.50], [125.4, 0.10]]); // prettier-ignore
    const light = t >= CUE.handLight && t < CUE.shake ? this.handSeen * ramp(t, CUE.handLight, 1.2) : 0;
    for (const u of [m, f]) { (u.uHandLight.value as THREE.Vector3).copy(this.hand); (u.uHandColor.value as THREE.Color).setRGB(3.4, 3, 5).multiplyScalar(light); } // prettier-ignore
    (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize().add(new THREE.Vector3(0, 0.10, 0)).normalize(); // prettier-ignore
    worldUniforms.uHaze.value = dark ? 0 : keys(t, [[67.5, 1], [TURN.groove - 0.02, 1], [TURN.groove + 0.1, 0.16], [90, 0.24], [97, 0.12], [98.38, 0.06], [98.55, 1], [124, 1], [126, 1.15]]); // prettier-ignore
    const I = this.instrument; I.metal.uniforms.uShow.value = keys(t, [[70, 1], [73, 0.62], [83.1, 0.62], [83.3, 0.95], [97, 0.7], [98.5, 0.55]]) * (1 - ramp(t, CUE.flake, 8)); I.metal.uniforms.uTime.value = t; I.plasma.uniforms.uTime.value = flow; I.plasma.uniforms.uShow.value = keys(t, [[67.5, 0.8], [70, 1], [78, 1], [88, 0.7]]) * (1 - ramp(t, CUE.flake, 8)); I.plasma.uniforms.uWild.value = 0.25 + 0.6 * Math.abs(struck(0.05)); // prettier-ignore
    I.halo.position.y = keys(t, [[96, -7], [98.4, -19], [113, -19], [115, -9]]); I.place(this.spun, 1.6 * struck(0.02), new THREE.Vector3(0, 3, 0), this.camera.position);
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = 0.35; // prettier-ignore
    P.focus = far - 5; P.range = far > 122 ? 90 : far > 90 ? 26 : 13; P.aperture = 0.75 * (1 - smooth((t - TOUCH) / 0.5)); /* the writing must be sharp */ P.bloom = dark ? 0.16 : 0.24; P.knee = 1.7; P.vignette = 0.5;
    const warm = smooth((t - 119) / 4); this.post.tint.setRGB(mix(0.93, 1.07, warm), mix(1.0, 0.99, warm), mix(1.07, 0.93, warm)); // prettier-ignore
    if (this.shell.burstAt >= 0) { // it bursts: a flash, a ring, all light drawn in while the pieces hang; then it lets go
      const e = t - this.shell.burstAt, hang = smooth((e - 0.08) / 0.3) * (1 - smooth((e - HANG + 0.15) / 1.6)) /* the colour comes back slowly */, at = this.shell.burstAt; // prettier-ignore
      P.white = Math.max(P.white, 0.62 * decay(t, at, 0.28)); this.wave(t, at, 0.95, 0.02, 0.9);
      P.sat = 1 - 0.55 * hang; P.exposure = 1 - 0.30 * hang + 0.14 * smooth((e - HANG) / 0.5) * (1 - smooth((e - HANG - 0.5) / 1.4)); P.vignette = 0.5 + 0.35 * hang; P.bloom += 0.5 * hang + 0.6 * decay(t, at, 0.5); P.streak = 0.22 * decay(t, at, 0.35); // prettier-ignore
    }
    { const w = rage(t); P.fringe = 0.006 + 0.014 * w; P.streak += 0.07 * w; }
    P.bloom += 0.3 * decay(t, TOUCH, 0.6); if (t > GATHER) P.bloom *= 0.5; worldUniforms.uHaze.value *= 1 - 0.72 * smooth((t - TOUCH - 0.05) / 0.9); /* the light goes into the letters */ // prettier-ignore
    P.black = 1 - (1 - (1 - clamp((t - CUE.black - 2.52) / 0.26)) ** 2); // the dark lasts over the change and then lifts
  }

  private drawChamber(t: number): void {
    this.post.tint.setRGB(1, 1, 1);
    const c = this.chamber, P = this.post.look, v = this.look; // prettier-ignore
    const y = 15 + v.far * Math.sin(v.tilt), r = v.far * Math.cos(v.tilt); // prettier-ignore
    this.camera.position.set(Math.sin(v.angle) * r, y, Math.cos(v.angle) * r);
    if (this.camera.fov !== 42) { this.camera.fov = 42; this.lens(); } this.camera.lookAt(0, 15 + 25 * smooth((t - CUE.chamber - 0.4) / 4), 0); this.camera.updateMatrixWorld(); c.update(t, this.camera, this.instrument.plasma.uniforms.uPixel.value as number); // prettier-ignore
    P.focus = v.far + 40; P.range = 220; P.aperture = 0.35; P.bloom = 0.16; P.vignette = 0.6; P.exposure = 1.0; // prettier-ignore
  }
}
