/** A long exposure of her head: while she shakes it is drawn by itself, and what it was a moment ago stays in the picture and fades. */
import * as THREE from "three";

const quad = `varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

export class Trail {
  /** Stands in the show in place of the head. */
  readonly mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly now = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  private kept = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }));
  private readonly scene = new THREE.Scene();
  private readonly eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly add = new THREE.ShaderMaterial({ uniforms: { tNow: { value: null }, tKept: { value: null }, uNew: { value: 1 } }, depthTest: false, depthWrite: false, vertexShader: quad, fragmentShader: `varying vec2 u; uniform sampler2D tNow, tKept; uniform float uNew; void main() { gl_FragColor = mix(texture2D(tKept, u), min(texture2D(tNow, u), vec4(12.)), uNew); }` }); // prettier-ignore
  private fresh = true;

  constructor() {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.add); q.frustumCulled = false; this.scene.add(q); // prettier-ignore
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, uniforms: { tNow: { value: this.now.texture }, tKept: { value: null }, uSmear: { value: 0 }, uDepth: { value: 0 } },
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
      vertexShader: `varying vec2 u; uniform float uDepth; void main() { u = uv; gl_Position = vec4(position.xy, uDepth, 1.); }`,
      fragmentShader: `varying vec2 u; uniform sampler2D tNow, tKept; uniform float uSmear; void main() { vec4 a = texture2D(tNow, u), b = texture2D(tKept, u); vec4 c = mix(a, b + a * .30 * (1. - b.a), uSmear); if (c.a < .02) discard; gl_FragColor = c; }` })); // prettier-ignore
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.mesh.visible = false; // prettier-ignore
  }
  async ready(r: THREE.WebGLRenderer): Promise<void> { r.setRenderTarget(this.kept[0]); const done = r.compileAsync(this.scene, this.eye); r.setRenderTarget(null); await done; } // prettier-ignore
  forget(): void { this.fresh = true; } // prettier-ignore
  /** Draws `head` out of `scene` alone, and adds it to what is kept. `smear` 0 to 1: how much of the picture is memory. */
  take(r: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, head: THREE.Object3D, size: { width: number; height: number }, dt: number, smear: number): void {
    if (this.now.width !== size.width || this.now.height !== size.height) { this.now.setSize(size.width, size.height); for (const k of this.kept) k.setSize(Math.ceil(size.width / 2), Math.ceil(size.height / 2)); this.fresh = true; } // prettier-ignore
    const seen = scene.children.map((o) => o.visible), c = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(); // prettier-ignore
    for (const o of scene.children) o.visible = o === head;
    r.setClearColor(0, 0); r.setRenderTarget(this.now); r.clear(); r.render(scene, camera); r.setClearColor(c, a); // prettier-ignore
    scene.children.forEach((o, i) => (o.visible = seen[i]));
    const [from, to] = this.kept; this.add.uniforms.tNow.value = this.now.texture; this.add.uniforms.tKept.value = from.texture; this.add.uniforms.uNew.value = this.fresh ? 1 : 1 - Math.exp(-dt / 0.085); // prettier-ignore
    r.setRenderTarget(to); r.render(this.scene, this.eye); this.kept = [to, from]; this.fresh = false; // prettier-ignore
    const u = this.mesh.material.uniforms; u.tKept.value = to.texture; u.uSmear.value = smear; u.uDepth.value = head.position.clone().project(camera).z; // prettier-ignore
  }
}
