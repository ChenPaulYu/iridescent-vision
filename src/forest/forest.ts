/**
 * The forest of hanging roots. One lit tile repeats along the passage and upward, so the goddess can drift through gate after gate
 * and later be pulled up through the crowns. Light was traced in Blender; here it only gets its colour, its wet shine and the fog.
 */
import * as THREE from "three";
import { readTile, type Tile } from "./tubes";

/** Stage units in one metre of forest. */
export const METRE = 26;

const vertex = /* glsl */ `
attribute vec4 aOut; attribute float aSize; attribute vec4 aLight;
uniform float uTime, uPixel, uTension; uniform vec3 uHer, uHand; uniform vec2 uHandPull;
varying vec3 vN, vP; varying vec2 vUv; varying vec4 vL; varying float vThin, vDepth;
#include <common>
void main() {
  mat4 im = modelMatrix * instanceMatrix;
  vec3 c = (im * vec4(position, 1.)).xyz;
  float kind = aLight.z * 3., loose = kind < .5 ? .15 : kind < 1.5 ? .45 : 1.;
  // breath of the passage: slow, larger in the thin roots
  float ph = aLight.w * 6.2831;
  c.x += loose * (.28 * sin(uTime * .55 + c.y * .035 + ph) + .10 * sin(uTime * 1.27 + c.y * .09 + ph * 3.));
  c.z += loose * .22 * sin(uTime * .47 + c.y * .04 + ph * 2.);
  // she parts the roots, and what bends under her pull goes taut
  vec3 q = (c - uHer) / vec3(19., 34., 21.); float r = length(q);
  if (r < 1.6) { float k = 1. - smoothstep(.55, 1.6, r); vec2 d = normalize(q.xz + vec2(sign(c.x - uHer.x) * .02 + .001, 0.)); c.xz += d * k * 15. * (1. + .25 * uTension); }
  vec3 h = c - uHand; float hk = exp(-dot(h, h) / 620.) * uTension; c.xy += uHandPull * hk * (.35 + .65 * loose);
  vec4 mv = viewMatrix * vec4(c, 1.);
  float px = -mv.z * uPixel, r0 = aSize * ${METRE.toFixed(1)}, rr = max(r0, px * .75);
  vThin = clamp(r0 / rr, 0., 1.);
  mv.xyz += mat3(viewMatrix) * aOut.xyz * rr;
  vN = normalize(mat3(viewMatrix) * normal); vP = mv.xyz; vUv = uv; vL = aLight; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform sampler2D uBark, uBarkN, uFine, uFineN;
uniform vec3 uKey, uSky, uFog, uGlow; uniform vec2 uScale; uniform float uFogDensity, uWet, uFade, uDim; uniform vec3 uLamp, uLampColor;
varying vec3 vN, vP; varying vec2 vUv; varying vec4 vL; varying float vThin, vDepth;
#include <common>
vec3 bend(vec3 n, vec3 p, vec2 uv, vec3 t) { // normal map without stored tangents
  vec3 dx = dFdx(p), dy = dFdy(p); vec2 ux = dFdx(uv), uy = dFdy(uv); vec3 a = cross(dy, n), b = cross(n, dx);
  vec3 T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float m = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12));
  return normalize(T * m * t.x + B * m * t.y + n * t.z);
}
void main() {
  float kind = vL.z * 3.;
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(-vP), albedo; float rough;
  if (kind < 1.5) {
    bool old = kind < .5;
    vec4 t = old ? texture2D(uBark, vUv) : texture2D(uFine, vUv); vec3 nm = (old ? texture2D(uBarkN, vUv) : texture2D(uFineN, vUv)).xyz * 2. - 1.;
    float near = 1. - smoothstep(180., 330., vDepth); nm.xy *= (old ? 1.7 : 1.2) * near;
    n = bend(n, vP, vUv, normalize(nm)); albedo = old ? t.rgb * 1.55 : t.rgb * .62; rough = t.a;
    albedo = mix(vec3(dot(albedo, vec3(.3, .6, .1))), albedo, .55); // the bark keeps a little of its own brown, the light does the rest
  } else { albedo = vec3(.20, .17, .16) * (.6 + .8 * vL.w); rough = .55; }
  float key = vL.x * vL.x * uScale.x, sky = vL.y * vL.y * uScale.y;
  // damp runs down the roots in long uneven streaks
  float damp = smoothstep(.35, .8, .5 + .5 * sin(vUv.x * 6.2831 + vL.w * 40. + sin(vUv.y * 1.7) * 1.4)) * smoothstep(.2, .7, .5 + .5 * sin(vUv.y * .9 + vL.w * 70.));
  damp = mix(.25, 1., damp) * uWet; albedo *= mix(1., .55, damp); rough = mix(rough, .16, damp * .8);
  vec3 up = normalize(mat3(viewMatrix) * vec3(.12, 1., .35)), l2 = normalize(mat3(viewMatrix) * vec3(-.7, .45, .55));
  vec3 light = uKey * key * (.72 + .55 * clamp(dot(n, up), -1., 1.) + .30 * dot(n, l2)) + uSky * sky * (.75 + .25 * n.y);
  vec3 col = albedo * max(light, 0.);
  float a2 = pow(max(rough, .12), 4.); vec3 sp = vec3(0.);
  for (int i = 0; i < 2; i++) { vec3 h = normalize((i == 0 ? up : l2) + v); float nh = max(dot(n, h), 0.), d = nh * nh * (a2 - 1.) + 1.; sp += (i == 0 ? 1. : .6) * a2 / (PI * d * d) * vec3(1.) * max(dot(n, i == 0 ? up : l2), 0.); }
  float fres = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.);
  col += uKey * key * min(sp, vec3(24.)) * .055 * (.4 + damp) + (uKey * key + uSky * sky) * fres * .22 * (1. - rough);
  // light that she carries, or that the hand carries
  vec3 L = uLamp - vP; float d2 = dot(L, L); L = normalize(L); float wrap = max(dot(n, L) * .8 + .2, 0.);
  col += albedo * uLampColor * wrap / (1. + d2 * .0016) * (.35 + 1.3 * vL.y);
  float fog = 1. - exp(-pow(max(vDepth - 60., 0.) * uFogDensity, 1.35));
  col = mix(col, uFog + uGlow * key * .05, fog);
  gl_FragColor = vec4(col * uDim, vThin * uFade);
}`;

export class Forest {
  readonly group = new THREE.Group();
  readonly uniforms = {
    uTime: { value: 0 }, uPixel: { value: 0.001 }, uTension: { value: 0 }, uHer: { value: new THREE.Vector3(0, 3, 0) }, uHand: { value: new THREE.Vector3(0, 0, -999) }, uHandPull: { value: new THREE.Vector2() },
    uBark: { value: null as THREE.Texture | null }, uBarkN: { value: null as THREE.Texture | null }, uFine: { value: null as THREE.Texture | null }, uFineN: { value: null as THREE.Texture | null },
    uKey: { value: new THREE.Color(0.62, 0.52, 1) }, uSky: { value: new THREE.Color(0.1, 0.09, 0.2) }, uFog: { value: new THREE.Color(0.004, 0.0035, 0.011) }, uGlow: { value: new THREE.Color(0.3, 0.25, 0.6) },
    uScale: { value: new THREE.Vector2(1, 1) }, uFogDensity: { value: 0.0042 }, uWet: { value: 0.8 }, uFade: { value: 1 }, uDim: { value: 1 }, uLamp: { value: new THREE.Vector3() }, uLampColor: { value: new THREE.Color(0, 0, 0) },
  }; // prettier-ignore
  private meshes: THREE.InstancedMesh[] = [];
  private tile!: Tile;
  private readonly m = new THREE.Matrix4();

  async load(loader: THREE.TextureLoader, base: string): Promise<void> {
    const [data, ...t] = await Promise.all([fetch(`${base}data/forest.bin`).then((r) => { if (!r.ok) throw new Error(`forest ${r.status}`); return r.arrayBuffer(); }), ...["hackberry", "hackberry-n", "camphor", "camphor-n"].map((n) => loader.loadAsync(`${base}tex/${n}.webp`))]); // prettier-ignore
    t.forEach((x, i) => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; if (i % 2 === 0) x.colorSpace = THREE.SRGBColorSpace; }); // prettier-ignore
    [this.uniforms.uBark.value, this.uniforms.uBarkN.value, this.uniforms.uFine.value, this.uniforms.uFineN.value] = t;
    this.tile = readTile(data);
    const [k, s] = this.tile.curtains[0].userData.light as number[];
    this.uniforms.uScale.value.set(k, s);
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: vertex, fragmentShader: fragment, alphaToCoverage: true, side: THREE.FrontSide });
    for (const g of this.tile.curtains) {
      const mesh = new THREE.InstancedMesh(g, material, 24);
      mesh.frustumCulled = false;
      this.meshes.push(mesh);
      this.group.add(mesh);
    }
  }

  /** `ahead` and `climbed` are metres travelled along the passage and up the roots. */
  place(ahead: number, climbed: number, camera: THREE.PerspectiveCamera, far = 13.5): void {
    const { depth, height } = this.tile, D = depth / 3, eye = camera.position.z / METRE; // prettier-ignore
    const half = Math.tan((camera.fov * Math.PI) / 360);
    this.meshes.forEach((mesh, c) => {
      let n = 0;
      for (let i = -3; i <= 4 && n < 24; i++) {
        // curtain c of tile i sits at metres c*D .. (c+1)*D along the passage; the stage's origin is where she floats
        const z0 = i * depth - (((ahead % depth) + depth) % depth), near = z0 + c * D, end = near + D; // prettier-ignore
        if (end < -eye - 0.3 || near > far) continue;
        const reach = (Math.max(end + eye, 0.5) * half + 1.4) * 1.05;
        for (let j = -4; j <= 4 && n < 24; j++) {
          const h0 = j * height - (((climbed % height) + height) % height) - 2.25; // 2.25 m up the tile is the middle of the opening
          if (h0 > reach || h0 + height < -reach) continue;
          this.m.makeScale(METRE, METRE, METRE).setPosition(0, h0 * METRE + 3, -z0 * METRE);
          mesh.setMatrixAt(n++, this.m);
        }
      }
      mesh.count = n;
      mesh.instanceMatrix.needsUpdate = true;
    });
  }
}
