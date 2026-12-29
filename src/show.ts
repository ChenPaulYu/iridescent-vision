/**
 * The show. `draw(t)` paints the picture that belongs to second `t` of the song. Only what a visitor did (a pull, thrown metal, a turned key,
 * caught words) is remembered; everything else follows from `t`, so any second can be opened directly and looks the same on every screen.
 */
import * as THREE from "three";
import { Flakes } from "./ash/flakes";
import { Chamber } from "./chamber/chamber";
import { Forest } from "./forest/forest";
import { readShapes, Skin, Springs } from "./her/body";
import { herMaterial, worldUniforms } from "./her/material";
import { Swarm } from "./metal/swarm";
import { filings } from "./metal/filings";
import { Instrument, motes, Sky } from "./orbit/orbit";
import { BLINK, BLINK_LENGTH, clamp, CUE, decay, keys, mix, ramp, smooth } from "./score";
import { shotAt, SHOTS } from "./shots";
import { Post } from "./stage/post";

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
  readonly swarm = new Swarm();
  readonly sky = new Sky();
  readonly instrument = new Instrument();
  readonly dust = motes();
  chamber!: Chamber;
  mask!: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  face!: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  springs!: Springs;
  /** The coarse cage, for finding out what the hand touches. */
  touch!: THREE.Mesh;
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
  private springTime = 0;
  private last = -1;
  time = 0;
  /** Free look in the chamber: angle, height, distance, and how fast the room turns. */
  readonly look = { angle: 0.6, tilt: -0.72, far: 96, speed: 0.8 };

  constructor(readonly renderer: THREE.WebGLRenderer, samples: number, taps: number) {
    this.post = new Post(renderer, samples, taps);
  }

  async load(base: string, step: () => void): Promise<void> {
    const loader = new THREE.TextureLoader(), get = async <T>(p: Promise<T>): Promise<T> => { const r = await p; step(); return r; }; // prettier-ignore
    const [, her, stone, slopes, portrait, carve] = await Promise.all([
      get(this.forest.load(loader, base)), get(fetch(`${base}data/her.bin`).then((r) => { if (!r.ok) throw new Error(`her ${r.status}`); return r.arrayBuffer(); })),
      get(loader.loadAsync(`${base}tex/stone.webp`)), get(loader.loadAsync(`${base}tex/stone-n.webp`)), get(loader.loadAsync(`${base}img/portrait.webp`)), get(loader.loadAsync(`${base}tex/carving.webp`)), get(document.fonts.load('600 40px "Gelasio"')),
    ]); // prettier-ignore
    const [maskShape, faceShape] = readShapes(her);
    this.skin = new Skin(maskShape);
    this.springs = new Springs(maskShape.cage, maskShape.faces);
    this.mask = new THREE.Mesh(this.skin.geometry, herMaterial());
    const cage = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(this.springs.now, 3)).setIndex(new THREE.BufferAttribute(maskShape.faces, 1)); // prettier-ignore
    cage.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3, 0), 90);
    this.touch = new THREE.Mesh(cage);
    this.touch.matrixAutoUpdate = false;
    this.face = new THREE.Mesh(new Skin(faceShape).geometry, herMaterial());
    carve.anisotropy = 8; this.mask.material.uniforms.uCarve.value = this.face.material.uniforms.uCarve.value = carve; // prettier-ignore
    this.mask.material.uniforms.uBehind.value = this.behind.texture; // prettier-ignore
    this.mask.renderOrder = 2; this.face.renderOrder = 1; this.mask.frustumCulled = this.face.frustumCulled = false; // prettier-ignore
    this.ash = new Flakes(this.skin.geometry, 1500); this.faceAsh = new Flakes(this.face.geometry, 800); // prettier-ignore
    this.chamber = new Chamber(stone, slopes, portrait);
    this.spikes = filings(this.skin.geometry, 5200);
    this.mask.add(this.spikes);
    this.scene.add(this.dust, this.sky.mesh, this.forest.group, this.swarm.group, this.face, this.mask, this.instrument.group, this.ash.mesh, this.faceAsh.mesh, this.chamber.group);
  }
  /** Where a ray meets her, if it does. */
  meets(ray: THREE.Raycaster): THREE.Vector3 | null {
    this.mask.updateMatrixWorld();
    this.touch.matrixWorld.copy(this.mask.matrixWorld);
    return ray.intersectObject(this.touch, false)[0]?.point ?? null;
  }
  /** Compiles every material while the seed still glows, so that no cue has to wait for it. */
  warm(): void {
    for (const t of [3, 40, 80, 117, 126, 131]) this.draw(t);
    this.reset();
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
  private climbed(t: number): number { const u = Math.max(0, t - CUE.magnet), s = Math.max(0, Math.min(t, 69) - CUE.surge); return 0.014 * u + 0.0004 * u * u + 3.4 * s ** 2.6; } // prettier-ignore

  draw(t: number): void {
    const dt = this.last < 0 || t < this.last || t - this.last > 1 ? 0 : t - this.last;
    if (dt === 0 && t !== this.last) this.jump(t);
    this.last = this.time = t;
    const glass = t >= CUE.glass, stone = t >= CUE.chamber, P = this.post.look; // prettier-ignore
    P.time = t; worldUniforms.uWorldTime.value = t; // prettier-ignore
    // ---- springs run at their own sixtieth of a second
    this.springTime += dt;
    let moved = false;
    while (this.springTime > 1 / 60) { this.springTime -= 1 / 60; moved = this.springs.step() || moved; } // prettier-ignore
    if (moved) this.skin.follow(this.springs.now);
    this.forest.group.visible = !glass; this.sky.mesh.visible = !stone; this.mask.visible = !stone && t < CUE.rise; this.face.visible = !stone; // prettier-ignore
    this.swarm.group.visible = t >= CUE.magnet && !stone; this.dust.visible = !stone; this.instrument.group.visible = glass && !stone; this.chamber.group.visible = stone; // prettier-ignore
    this.ash.mesh.visible = t > CUE.flake && !stone; this.faceAsh.mesh.visible = t > CUE.rise && !stone; // prettier-ignore
    P.white = P.black = P.ripple = P.iris = P.streak = 0; P.sat = 1; P.exposure = 1; P.aperture = 0.72; P.grain = 0.05; P.bloom = 0.5; P.knee = 1; P.vignette = 0.62; // prettier-ignore
    if (stone) this.drawChamber(t);
    else if (glass) this.drawOrbit(t, dt);
    else this.drawForest(t);
    this.mask?.material.uniforms.uScreen.value.set(this.post.target.width, this.post.target.height);
    if (glass && this.mask.visible) {
      this.mask.visible = this.ash.mesh.visible = false;
      this.renderer.setRenderTarget(this.behind); this.renderer.clear(); this.renderer.render(this.scene, this.camera); // prettier-ignore
      this.mask.visible = true; this.ash.mesh.visible = t > CUE.flake; // prettier-ignore
    }
    this.post.render(this.scene, this.camera);
  }
  private jump(t: number): void {
    this.orbit = 0; this.spun = 0; // what the third age has turned by itself until now // prettier-ignore
    for (let x = CUE.glass; x < Math.min(t, CUE.turn); x += 0.1) { this.spun += this.spinSpeed(x) * 0.1; } // prettier-ignore
  }
  /** Puts the lens where the cut wants it. A cut waits while she is being held. Returns how far it stands from what it looks at. */
  private frame(t: number, centre: THREE.Vector3, shake = 0): number {
    const now = shotAt(t);
    if (!this.springs.holding || Math.abs(now.index - this.shot) > 3) this.shot = now.index;
    const s = SHOTS[this.shot], p = this.shot === now.index ? now.passed : 1, a = s.aim ?? [0, 0, 0], b = s.aimTo ?? a, to = s.to ?? s.from; // prettier-ignore
    const at = new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), p), eye = new THREE.Vector3(...s.from).lerp(new THREE.Vector3(...to), p).sub(at); // prettier-ignore
    // on a narrow screen the lens steps back until she fits
    const narrow = Math.max(1, 0.92 / this.camera.aspect), close = eye.length(); // prettier-ignore
    eye.multiplyScalar(mix(1, Math.max(0.42, 40 / close), this.lean) * (close > 90 ? Math.min(1.5, narrow) : Math.min(1.25, narrow))).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.orbit);
    at.add(centre);
    this.camera.position.copy(at).add(eye).add(new THREE.Vector3(wander(t, 0.35, 1), wander(t, 0.31, 2), 0).multiplyScalar(eye.length() * (0.004 + shake * 0.012)));
    if (this.camera.fov !== (s.fov ?? 38)) { this.camera.fov = s.fov ?? 38; this.lens(); } // prettier-ignore
    this.camera.lookAt(at);
    this.camera.rotateZ((s.roll ?? 0) + 0.006 * wander(t, 0.3, 3) + shake * 0.02 * wander(t, 5, 4));
    this.camera.updateMatrixWorld();
    return eye.length();
  }
  private shot = 0;
  private spikes!: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** What stands behind the glass, for the glass to bend. */
  private readonly behind = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  private spinSpeed(t: number): number { return keys(t, [[67.5, 1.5], [70, 0.55], [98, 0.6], [104, 1.7], [113.5, 1.1], [120, 2.4], [127, 1.6]]); } // prettier-ignore

  private drawForest(t: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, U = this.forest.uniforms, P = this.post.look; // prettier-ignore
    const hard = t >= CUE.magnet ? 1 : 0, surge = Math.max(0, t - CUE.surge), gather = ramp(t, CUE.gather, 2) * (1 - hard); // prettier-ignore
    const flash = decay(t, CUE.magnet, 1.6), seen = decay(t, CUE.light + 0.34, 2.2); // prettier-ignore
    // she floats; a pull sways all of her
    const L = this.springs.lean, T = this.springs.tension, lift = 58 * surge ** 3.6; // prettier-ignore
    this.mask.position.set(0.7 * Math.sin(t * 0.43) + L.x * 0.03, 0.9 * Math.sin(t * 0.61 + 1) + L.y * 0.03 + lift, 0);
    this.mask.rotation.set(0.030 * Math.sin(t * 0.37 + 2) - L.y * 0.0016, 0.055 * Math.sin(t * 0.29) + L.x * 0.0022, 0.014 * Math.sin(t * 0.33));
    const far = this.frame(t, new THREE.Vector3(0, 3 + Math.min(lift, 14) * 0.5, 0), surge); // prettier-ignore
    this.face.position.set(this.mask.position.x, this.mask.position.y - 1, -9); this.face.rotation.set(0, 0, 0); this.face.scale.setScalar(0.74); this.face.visible = false; // prettier-ignore
    for (const u of [m, f]) { u.uSoft.value = 1 - hard; u.uMagnet.value = hard; u.uGlass.value = u.uAsh.value = 0; u.uTime.value = t; u.uAlpha.value = 1; } // prettier-ignore
    const dim = keys(t, [[0, 0.75], [2.5, 1]]) * (1 + gather * 0.5); // prettier-ignore
    this.spikes.visible = hard > 0; const K = this.spikes.material.uniforms; K.uTime.value = t; (K.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color); (K.uFill.value as THREE.Color).copy(m.uFill.value as THREE.Color); // prettier-ignore
    (m.uKey.value as THREE.Color).setRGB(5.0, 4.5, 5.9).multiplyScalar(dim * (1 + flash * 3 + seen * 5)); (m.uFill.value as THREE.Color).setRGB(1.15, 1.2, 3.1).multiplyScalar(dim * (1 + seen * 2)); // prettier-ignore
    (m.uGaze.value as THREE.Vector2).set(clamp((this.hand.x - 0) / 70, -1, 1) * 0.34 * this.handSeen + 0.05 * wander(t, 0.7, 40), clamp((this.hand.y - 18) / 60, -1, 1) * 0.16 * this.handSeen + 0.03 * wander(t, 0.6, 41)); // prettier-ignore
    m.uFlash.value = gather * 0.16 + flash * 0.6; m.uField.value = 0.25 + 0.75 * Math.max(flash, decay(t % 8 < 0 ? 0 : ((t - CUE.magnet) % 8), 0, 1.6) * hard) + surge * 1.2; // prettier-ignore
    K.uField.value = (m.uField.value as number) * ramp(t, CUE.magnet + 0.1, 1.1); // prettier-ignore
    // the light in the hand
    const hand = this.handSeen * (t < CUE.magnet ? 1 : 0.55); (m.uHandLight.value as THREE.Vector3).copy(this.hand); (m.uHandColor.value as THREE.Color).setRGB(1.5, 1.15, 2.6).multiplyScalar(hand); // prettier-ignore
    U.uLamp.value.copy(this.hand).applyMatrix4(this.camera.matrixWorldInverse); U.uLampColor.value.setRGB(1.1, 0.85, 2).multiplyScalar(hand * 0.9); // prettier-ignore
    U.uMoon.value.set(-96, 118, 92).applyMatrix4(this.camera.matrixWorldInverse); U.uMoonColor.value.setRGB(3.3, 2.95, 4.7).multiplyScalar(dim * (0.85 + 0.25 * wander(t, 0.2, 9)) * (1 + seen * 5 + flash * 2 + surge)); // prettier-ignore
    U.uTime.value = t; U.uHer.value.copy(this.mask.position).add(new THREE.Vector3(0, 3, 0)); U.uTension.value = T; U.uHand.value.copy(this.springs.grip).add(this.mask.position); U.uHandPull.value.set(L.x, L.y).multiplyScalar(0.55); // prettier-ignore
    const wake = keys(t, [[0, 0.7], [3, 1], [27.5, 1], [29.4, 2.1], [29.5, 1.35], [34, 1.05], [45, 1.1], [64, 1.35], [65.3, 3]]) + seen * 5 + flash * 2; // prettier-ignore
    U.uKey.value.setRGB(0.62, 0.52, 1).multiplyScalar(wake); U.uMist.value.setRGB(0.052, 0.040, 0.118).multiplyScalar(0.55 + 0.45 * wake); U.uSky.value.setRGB(0.10, 0.09, 0.2).multiplyScalar(0.7 + 0.3 * wake); // prettier-ignore
    { const c = U.uHer.value.clone().applyMatrix4(this.camera.matrixWorldInverse); U.uMid.value.set(c.x / -c.z, c.y / -c.z + 0.05, -c.z + 26); (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize(); } // prettier-ignore
    this.forest.place(this.ahead(t), this.climbed(t), this.camera);
    if (hard) { this.swarm.to(t); this.swarm.draw(this.mask.position, 1); (this.swarm.material.uniforms.uKey.value as THREE.Color).copy(m.uKey.value as THREE.Color); this.swarm.material.uniforms.uShow.value = dim * (1 + seen * 1.5); } // prettier-ignore
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = 0.10 + 0.25 * gather + seen + 0.12 * this.handSeen; // prettier-ignore
    worldUniforms.uHaze.value = 0; worldUniforms.uDawn.value = 0; // prettier-ignore
    P.focus = far - 4; P.range = far > 100 ? 34 : 9; P.aperture = far > 100 ? 0.72 : 0.6; P.ripple = 0.5 * Math.max(0, Math.sin((t - 1.4) * 1.5708)) ** 6 * (t < 27 ? 1 : 0.4) + gather * 0.8; P.rippleT = t; // prettier-ignore
    P.white = flash ** 1.4 * (t < CUE.magnet + 0.05 ? 1 : 1) + seen ** 1.6; P.bloom = 0.5 + gather * 0.5 + flash * 1.6 + seen * 2.4; P.exposure = 1.12 + surge * 0.4; P.streak = clamp((surge - 0.55) / 0.75) * 0.55; // prettier-ignore
    P.iris = t >= CUE.light && t < CUE.light + 0.34 ? smooth((t - CUE.light) / 0.34) : 0;
    P.black = smooth((t - CUE.black) / 0.12);
  }

  private drawOrbit(t: number, dt: number): void {
    const m = this.mask.material.uniforms, f = this.face.material.uniforms, P = this.post.look; // prettier-ignore
    this.orbit += (this.turn < 0 ? -0.16 : this.orbit < -0.004 ? 0.16 : 0) * dt; if (this.turn > 0 && this.orbit > 0) this.orbit = 0; this.spun += this.spinSpeed(t) * dt; // prettier-ignore
    const again = t >= CUE.shakeAgain, shaking = (t >= CUE.shake && t < CUE.flake) || (again && t < CUE.rise); // prettier-ignore
    const burn = clamp((t - CUE.flake - 0.4) / 6.2), up = Math.max(0, t - CUE.rise), away = Math.max(0, t - CUE.turn); // prettier-ignore
    const dawn = smooth((t - 125.4) / 3.1); // prettier-ignore
    // how hard she shakes: a blow on every beat, each ringing out before the next, harder and closer as it goes on
    const s = t < CUE.shake ? 0 : t < CUE.flake ? smooth((t - CUE.shake) / 9) : again && t < CUE.rise ? 0.7 : 0, one = 60 / 127, every = shaking && s < 0.35 ? 2 : 1; // prettier-ignore
    const hit = (seed: number): number => {
      if (!shaking) return 0;
      let v = 0;
      const last = Math.floor((t - 0.07) / one);
      for (let k = last; k > last - 6; k--) { const e = t - 0.07 - k * one; if (k % every === 0 && k * one + 0.07 > (again ? CUE.shakeAgain : CUE.shake) - 0.1) v += wander(k, 1, seed) * Math.exp(-5.2 * e) * Math.sin(e * 17) * 1.7; } // prettier-ignore
      return v;
    };
    const amp = 3 + 8.5 * s, tremble = t >= CUE.flake && !again ? 0.05 + 0.32 * clamp((t - CUE.flake) / 6) : up > 0 ? 0.22 : 0; // prettier-ignore
    const x = amp * hit(11) + tremble * wander(t, 13, 21), y = amp * 0.7 * hit(12) + tremble * wander(t, 14, 22) + 0.9 * Math.sin(t * 0.6), z = amp * hit(13) + tremble * wander(t, 12, 23); // prettier-ignore
    const far = this.frame(t, new THREE.Vector3(0, 3 + up * up * 0.35, 0), Math.abs(hit(14)) * 0.5), dark = SHOTS[this.shot].dark === true || t < 68.08; // prettier-ignore
    const rise = up ** 2 * 0.5 + away ** 3 * 14;
    const free = smooth((burn - 0.2) / 0.8); // the head comes forward as the mask leaves
    this.face.position.set(x + 0.6, y - 1.5 + rise, z - 15 + free * 11 - away ** 3 * 6);
    this.face.scale.setScalar(0.74 + 0.08 * free);
    this.face.rotation.set(amp * 0.040 * hit(14) + tremble * 0.02 * wander(t, 12, 24) - up * 0.10, amp * 0.062 * hit(15) + 0.05 * Math.sin(t * 0.3) + up * 0.09 * this.turn, amp * 0.036 * hit(16) + away * 0.5);
    const part = burn * burn * 7; // the mask lifts off while it burns
    this.mask.position.set(x, y, z + part); this.mask.rotation.copy(this.face.rotation); this.mask.visible = burn < 1; // prettier-ignore
    for (const u of [m, f]) { u.uSoft.value = u.uMagnet.value = 0; u.uGlass.value = 1; u.uTime.value = t; u.uFlash.value = 0; (u.uKey.value as THREE.Color).setRGB(4.4, 3.9, 5.6); } // prettier-ignore
    this.spikes.visible = false; const kindle = t < 68.08; this.face.visible = !kindle; if (kindle) this.mask.visible = false; // prettier-ignore
    m.uMetal.value = keys(t, [[67.5, 0.16], [76, 0.44], [98.4, 0.66], [113.5, 0.92]]); m.uAsh.value = burn; // prettier-ignore
    f.uInner.value = keys(t, [[98.4, 0], [120, 0.25], [127, 0.8]]); f.uMetal.value = keys(t, [[98.4, 0], [120, 0.35], [127, 0.75]]); f.uAsh.value = clamp((t - CUE.rise - 0.6) / 4.4) * 0.95; // prettier-ignore
    const light = t >= CUE.handLight && t < CUE.shake ? this.handSeen * ramp(t, CUE.handLight, 1.2) : 0;
    for (const u of [m, f]) { (u.uHandLight.value as THREE.Vector3).copy(this.hand); (u.uHandColor.value as THREE.Color).setRGB(3.4, 3, 5).multiplyScalar(light); } // prettier-ignore
    this.ash.uniforms.uAsh.value = clamp((t - CUE.flake - 0.4) / 6.2, 0, 3); this.ash.uniforms.uSpan.value = 6.2 / 1.22; this.ash.uniforms.uTime.value = t; this.ash.mesh.position.copy(this.mask.position); this.ash.mesh.rotation.copy(this.mask.rotation); // prettier-ignore
    if (t >= CUE.shakeAgain) this.ash.mesh.position.set(0, 0, 7), this.ash.mesh.rotation.set(0, 0, 0);
    this.faceAsh.uniforms.uAsh.value = clamp((t - CUE.rise - 0.6) / 4.4) * 0.95; this.faceAsh.uniforms.uSpan.value = 4.4 / 1.22; this.faceAsh.uniforms.uTime.value = t; this.faceAsh.mesh.position.copy(this.face.position); this.faceAsh.mesh.rotation.copy(this.face.rotation); this.faceAsh.mesh.scale.copy(this.face.scale); // prettier-ignore
    const blink = BLINK.some((b) => t >= b && t < b + BLINK_LENGTH);
    (worldUniforms.uBack.value as THREE.Vector3).set(0, 3, 0).sub(this.camera.position).normalize().add(new THREE.Vector3(0, 0.10, 0)).normalize(); // prettier-ignore
    worldUniforms.uHaze.value = dark ? 0 : blink ? 0.3 : keys(t, [[67.5, 1], [124, 1], [126, 1.15]]); worldUniforms.uDawn.value = blink ? 0 : dawn; // prettier-ignore
    const I = this.instrument; I.metal.uniforms.uShow.value = (kindle ? 0 : 1) * (1 - ramp(t, 121, 5)); I.metal.uniforms.uTime.value = t; I.plasma.uniforms.uTime.value = t; I.plasma.uniforms.uShow.value = keys(t, [[67.35, 0], [68.05, 0.8], [70, 1], [78, 1], [88, 0.7]]) * (1 - ramp(t, 122, 5)); I.plasma.uniforms.uWild.value = 0.25 + s * 1.3 + burn * (1 - burn) * 2; // prettier-ignore
    I.place(this.spun, amp * 0.05 * hit(31), new THREE.Vector3(0, 3, 0), this.camera.position);
    this.swarm.drift(t); this.swarm.material.uniforms.uShow.value = kindle ? 0 : 1; if (t > 124.5) this.swarm.group.visible = false; // prettier-ignore
    (this.swarm.material.uniforms.uKey.value as THREE.Color).setRGB(4.4, 3.9, 5.6); // prettier-ignore
    this.dust.material.uniforms.uTime.value = t; this.dust.material.uniforms.uShow.value = (0.35 + burn * (t < 122 ? 0.6 : 0.2)) * (1 - dawn); // prettier-ignore
    P.focus = far - 5; P.range = far > 90 ? 26 : 13; P.aperture = 0.75; P.bloom = dark ? 0.16 : 0.24; P.knee = 1.7; P.exposure = dark ? 0.86 : 1; P.vignette = 0.5; // prettier-ignore
    P.black = 0; // first only the ring of sparks catches in the dark; the picture lands with the drum
    P.white = smooth((t - 126.6) / 2.1);
  }

  private drawChamber(t: number): void {
    const c = this.chamber, P = this.post.look, v = this.look; // prettier-ignore
    const y = 15 + v.far * Math.sin(v.tilt), r = v.far * Math.cos(v.tilt); // prettier-ignore
    this.camera.position.set(Math.sin(v.angle) * r, y, Math.cos(v.angle) * r);
    if (this.camera.fov !== 42) { this.camera.fov = 42; this.lens(); } this.camera.lookAt(0, 15, 0); this.camera.updateMatrixWorld(); c.update(t, this.camera); // prettier-ignore
    P.focus = v.far + 40; P.range = 90; P.aperture = 0.35; P.bloom = 0.24; P.vignette = 0.6; P.white = 1 - smooth((t - CUE.chamber) / 1.8); P.exposure = 1.0; // prettier-ignore
  }
}
