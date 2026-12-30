/** The haze of the third age, painted once for every picture on a map of all directions. Whatever shines or fades into it looks it up there instead of working it out again in every pixel. */
import * as THREE from "three";
import { HAZE, NOISE } from "../util/glsl";
import { worldUniforms } from "../her/material";

export class Air {
  private readonly target = new THREE.WebGLRenderTarget(1024, 512, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping });
  private readonly scene = new THREE.Scene();
  private readonly eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  constructor() {
    const { uBack, uWorldTime } = worldUniforms;
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { uBack, uWorldTime }, depthTest: false, depthWrite: false,
      vertexShader: `varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 u; uniform vec3 uBack; uniform float uWorldTime; ${NOISE} ${HAZE} void main() { float a = (u.x - .5) * 6.2831853, e = (u.y - .5) * 3.1415927; vec3 d = vec3(sin(a) * cos(e), sin(e), -cos(a) * cos(e)); gl_FragColor = vec4(paint(d), fbm(d * vec3(3., 7., 3.) + vec3(0., 0., uWorldTime * .02))); }` })); // prettier-ignore
    quad.frustumCulled = false; this.scene.add(quad); worldUniforms.uAir.value = this.target.texture; // prettier-ignore
  }
  async ready(r: THREE.WebGLRenderer): Promise<void> { r.setRenderTarget(this.target); const done = r.compileAsync(this.scene, this.eye); r.setRenderTarget(null); await done; } // prettier-ignore
  paint(r: THREE.WebGLRenderer): void { r.setRenderTarget(this.target); r.render(this.scene, this.eye); } // prettier-ignore
}
