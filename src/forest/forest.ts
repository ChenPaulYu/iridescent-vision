/**
 * The forest of hanging roots. One lit tile repeats along the passage and upward, so the goddess can drift through gate after gate
 * and later be pulled up through the crowns. Light was traced in Blender; here it only gets its colour, its wet shine and the fog.
 */
import * as THREE from "three";
import { readTile, type Tile } from "./tubes";

/** Stage units in one metre of forest. */
export const METRE = 26;

const vertex = /* glsl */ `
attribute vec4 aOut; attribute vec2 aStand; attribute float aSize; attribute vec4 aLight;
uniform float uTime, uPixel, uTension, uFrame, uClick; uniform vec3 uHer, uHand; uniform vec2 uHandPull; uniform vec4 uStroke[4]; uniform vec2 uPush[4]; uniform int uStrokes; uniform float uNow;
centroid varying vec3 vN, vP; centroid varying vec2 vUv; centroid varying vec4 vL; centroid varying float vThin, vDepth;
#include <common>
void main() {
  mat4 im = modelMatrix * instanceMatrix;
  vec3 c = (im * vec4(position, 1.)).xyz;
  float kind = aLight.z * 3., loose = kind < .5 ? .15 : kind < 1.5 ? .45 : 1.;
  // breath of the passage: slow, larger in the thin roots
  float ph = aLight.w * 6.2831;
  c.x += loose * (.28 * sin(uTime * .55 + c.y * .035 + ph) + .10 * sin(uTime * 1.27 + c.y * .09 + ph * 3.));
  c.x += loose * uClick * .55 * sin(c.y * .21 + ph * 5.);
  c.z += loose * .22 * sin(uTime * .47 + c.y * .04 + ph * 2.);
  // she parts the roots, and what bends under her pull goes taut
  vec3 q = (c - uHer) / vec3(15., 31., 17.); float r = length(q);
  if (r < 1.6) { float k = 1. - smoothstep(.55, 1.6, r); vec2 st = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz, d = normalize(q.xz * vec2(1., .8) + vec2(st.x < uHer.x ? -.22 : .22, 0.)); c.xz += d * k * 9. * (1. + .25 * uTension); }
  // nothing may stand between the lens and her: roots that cross the line of sight are bent aside
  vec3 eye = cameraPosition, ax = uHer - eye; float len = length(ax), al = dot(c - eye, ax) / (len * len); float d = max(al, 0.) * len, wide = d * uFrame, door = smoothstep(7., 46., len - d), gap = max(wide * (.80 + .14 * sin(aLight.w * 40.)), 20.) * door;
  vec2 dir = normalize(ax.xz + vec2(1e-4, 0.)), perp = vec2(-dir.y, dir.x), stand = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz; float rx = dot(c.xz - eye.xz, perp), mid_ = dot(stand - eye.xz, perp), sd = mid_ < 0. ? -1. : 1.; float slip = mix(1., smoothstep(.4, 7., abs(mid_)), clamp(gap / 6., 0., 1.)); /* a strand on the line itself thins to nothing, so that it can change sides unseen */ c.xz += perp * (sd * sqrt(rx * rx + gap * gap) - rx); // the curtain opens like a door, whichever side the lens comes from
  vec3 h = c - uHand; float hk = exp(-dot(h, h) / 620.) * uTension; c.xy += uHandPull * hk * (.35 + .65 * loose);
  // a hand that brushes past: what it touches is carried along, springs back and swings, thin roots quicker and longer; it runs on to their neighbours
  for (int i = 0; i < uStrokes; i++) { vec3 o = c - eye; float al = dot(o, uStroke[i].xyz); if (al < 0.) continue; vec3 off = o - uStroke[i].xyz * al; float d2 = off.x * off.x + off.z * off.z + off.y * off.y * .22, R = 9. + al * .085, g = exp(-d2 / (R * R)), e = uNow - uStroke[i].w - sqrt(d2) * .010; if (g < .01 || e < 0.) continue; c.xy += uPush[i] * (.22 + .78 * loose) * g * exp(-e * mix(3.6, 2.0, loose)) * sin(e * mix(9., 17., loose)); }
  vec4 mv = viewMatrix * vec4(c, 1.);
  float px = -mv.z * uPixel, r0 = slip * aSize * ${METRE.toFixed(1)}, rr = max(r0, px * 1.05);
  vThin = clamp(r0 / rr, 0., 1.);
  mv.xyz += mat3(viewMatrix) * aOut.xyz * rr;
  vN = normalize(mat3(viewMatrix) * normal); vP = mv.xyz; vUv = uv; vL = aLight; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform sampler2D uBark, uBarkN, uFine, uFineN;
uniform vec3 uKey, uSky, uFog, uGlow, uMist, uMid; uniform vec2 uScale; uniform float uFogDensity, uWet, uFade, uDim; uniform vec3 uLamp, uLampColor, uMoon, uMoonColor;
centroid varying vec3 vN, vP; centroid varying vec2 vUv; centroid varying vec4 vL; centroid varying float vThin, vDepth;
#include <common>
vec3 bend(vec3 n, vec3 p, vec2 uv, vec3 t) { // normal map without stored tangents
  vec3 dx = dFdx(p), dy = dFdy(p); vec2 ux = dFdx(uv), uy = dFdy(uv); vec3 a = cross(dy, n), b = cross(n, dx);
  vec3 T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float q = max(dot(T, T), dot(B, B)); if (!(q > 1e-14)) return n; float m = inversesqrt(q); vec3 r = T * m * t.x + B * m * t.y + n * max(t.z, .25); float l = dot(r, r);
  return l > 1e-6 ? r * inversesqrt(l) : n;
}
void main() {
  float kind = vL.z * 3.; vec2 lit = clamp(vL.xy, 0., 1.);
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(-vP), albedo; float rough;
  if (kind < 1.5) {
    bool old = kind < .5;
    vec4 t = old ? texture2D(uBark, vUv) : texture2D(uFine, vUv); vec3 nm = (old ? texture2D(uBarkN, vUv) : texture2D(uFineN, vUv)).xyz * 2. - 1.;
    float near = 1. - smoothstep(180., 330., vDepth); nm.xy *= (old ? 2.6 : 2.0) * near;
    n = bend(n, vP, vUv, normalize(nm)); albedo = old ? pow(t.rgb, vec3(1.5)) * 5.2 : pow(t.rgb, vec3(1.7)) * (.35 + 1.15 * vL.w); rough = t.a;
    albedo = mix(vec3(dot(albedo, vec3(.3, .6, .1))), albedo, .12) * vec3(.98, .88, 2.05); // violet, as in the film: the bark gives its grain, not its brown
  } else { albedo = vec3(.084, .075, .172) * (.35 + 1.1 * vL.w * vL.w); rough = .6; }
  float key = pow(lit.x, 2.7) * uScale.x * 1.35, sky = pow(lit.y, 3.2) * uScale.y; // deeper than traced: the film lives in its blacks
  // damp runs down the roots in long uneven streaks
  float damp = smoothstep(.35, .8, .5 + .5 * sin(vUv.x * 6.2831 + vL.w * 40. + sin(vUv.y * 1.7) * 1.4)) * smoothstep(.2, .7, .5 + .5 * sin(vUv.y * .9 + vL.w * 70.));
  damp = mix(.25, 1., damp) * uWet; albedo *= mix(1., .55, damp); rough = mix(rough, .16, damp * .8);
  vec3 up = normalize(mat3(viewMatrix) * vec3(.12, 1., .35)), l2 = normalize(mat3(viewMatrix) * vec3(-.7, .45, .55));
  vec3 light = uKey * key * (.72 + .55 * clamp(dot(n, up), -1., 1.) + .30 * dot(n, l2)) + uSky * sky * (.75 + .25 * n.y);
  vec3 col = albedo * max(light, 0.);
  float a2 = pow(max(rough, .12), 4.); vec3 sp = vec3(0.);
  for (int i = 0; i < 2; i++) { vec3 h = normalize((i == 0 ? up : l2) + v); float nh = max(dot(n, h), 0.), d = nh * nh * (a2 - 1.) + 1.; sp += (i == 0 ? 1. : .6) * a2 / (PI * d * d) * vec3(1.) * max(dot(n, i == 0 ? up : l2), 0.); }
  float fres = .04 + .96 * pow(1. - max(dot(n, v), 0.), 5.);
  col += uKey * key * min(sp, vec3(5.)) * .055 * (.4 + damp) + (uKey * key + uSky * sky) * fres * .22 * (1. - rough);
  // light that she carries, or that the hand carries
  vec3 L = uLamp - vP; float d2 = dot(L, L); L = normalize(L); float wrap = max(dot(n, L) * .8 + .2, 0.);
  col += albedo * uLampColor * wrap / (1. + d2 * .0016) * (.35 + 1.3 * lit.y);
  // the moon rakes across the bark from high on the left; roots further back stand in the shade of those before them
  vec3 M = uMoon - vP; float md = length(M); M /= md; float shade = smoothstep(.06, .55, lit.y) * (.35 + .65 * lit.y), mw = max(dot(n, M), 0.); vec3 mh = normalize(M + v); float mn = max(dot(n, mh), 0.), mg = mn * mn * (a2 - 1.) + 1.;
  vec3 ml = uMoonColor * shade / (1. + md * md * .00006); col += (albedo * mw + min(a2 / (PI * mg * mg), 6.) * .035 * (.35 + damp) * mw) * ml;
  float fog = 1. - exp(-pow(max(vDepth - uMid.z, 0.) * uFogDensity, 1.35));
  // moonlit mist stands behind the gate and shows the gaps between the roots
  vec2 dc = vP.xy / vDepth - uMid.xy; vec3 air = uFog + uMist * exp(-dot(dc, dc) * vec2(9., 5.).x) ; col = mix(col, air, fog);
  gl_FragColor = vec4(col * uDim, vThin * uFade);
}`;

export class Forest {
  readonly group = new THREE.Group();
  readonly uniforms = {
    uTime: { value: 0 }, uPixel: { value: 0.001 }, uClick: { value: 0 }, uFrame: { value: 0.6 }, uTension: { value: 0 }, uStroke: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, -99)) }, uPush: { value: Array.from({ length: 4 }, () => new THREE.Vector2()) }, uStrokes: { value: 0 }, uNow: { value: 0 }, uHer: { value: new THREE.Vector3(0, 3, 0) }, uHand: { value: new THREE.Vector3(0, 0, -999) }, uHandPull: { value: new THREE.Vector2() },
    uBark: { value: null as THREE.Texture | null }, uBarkN: { value: null as THREE.Texture | null }, uFine: { value: null as THREE.Texture | null }, uFineN: { value: null as THREE.Texture | null },
    uKey: { value: new THREE.Color(0.62, 0.52, 1) }, uSky: { value: new THREE.Color(0.1, 0.09, 0.2) }, uFog: { value: new THREE.Color(0.0028, 0.0024, 0.0085) }, uGlow: { value: new THREE.Color(0.3, 0.25, 0.6) }, uMist: { value: new THREE.Color(0, 0, 0) }, uMid: { value: new THREE.Vector3() },
    uScale: { value: new THREE.Vector2(1, 1) }, uFogDensity: { value: 0.0058 }, uWet: { value: 0.8 }, uFade: { value: 1 }, uDim: { value: 1 }, uLamp: { value: new THREE.Vector3() }, uLampColor: { value: new THREE.Color(0, 0, 0) }, uMoon: { value: new THREE.Vector3() }, uMoonColor: { value: new THREE.Color() },
  }; // prettier-ignore
  private meshes: THREE.InstancedMesh[][] = [];
  /** On slow machines the fine threads stay away. */
  plain = false;
  private tile!: Tile;
  private readonly m = new THREE.Matrix4();

  async load(loader: THREE.TextureLoader, base: string): Promise<void> {
    const [data, ...t] = await Promise.all([fetch(`${base}data/forest.bin`).then((r) => { if (!r.ok) throw new Error(`forest ${r.status}`); return r.arrayBuffer(); }), ...["hackberry", "hackberry-n", "camphor", "camphor-n"].map((n) => loader.loadAsync(`${base}tex/${n}.webp`))]); // prettier-ignore
    t.forEach((x, i) => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; if (i % 2 === 0) x.colorSpace = THREE.SRGBColorSpace; }); // prettier-ignore
    [this.uniforms.uBark.value, this.uniforms.uBarkN.value, this.uniforms.uFine.value, this.uniforms.uFineN.value] = t;
    this.tile = readTile(data);
    const [k, s] = this.tile.curtains[0][0].userData.light as number[];
    this.uniforms.uScale.value.set(k, s);
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: vertex, fragmentShader: fragment, alphaToCoverage: true, side: THREE.FrontSide });
    for (const g of this.tile.curtains) {
      const pair = g.map((x) => { const mesh = new THREE.InstancedMesh(x, material, 24); mesh.frustumCulled = false; this.group.add(mesh); return mesh; }); // prettier-ignore
      this.meshes.push(pair);
    }
  }

  private next = 0;
  /** A hand passes through the roots along `ray`, with this push, at song time `t`. */
  brush(ray: THREE.Vector3, push: THREE.Vector2, t: number): void {
    const u = this.uniforms, i = this.next++ % 4; u.uStroke.value[i].set(ray.x, ray.y, ray.z, t); u.uPush.value[i].copy(push); // prettier-ignore
  }
  /** `ahead` and `climbed` are metres travelled along the passage and up the roots. */
  place(ahead: number, climbed: number, camera: THREE.PerspectiveCamera, far = 13.5): void {
    const { depth, height } = this.tile, D = depth / 3, eye = camera.position.z / METRE, away = camera.position.length() / METRE; // prettier-ignore
    const half = Math.tan((camera.fov * Math.PI) / 360);
    this.meshes.forEach((pair, c) => {
      const n = [0, 0];
      for (let i = -3; i <= 4; i++) {
        // curtain c of tile i sits at metres c*D .. (c+1)*D along the passage; the stage's origin is where she floats
        const z0 = i * depth - (((ahead % depth) + depth) % depth), near = z0 + c * D, end = near + D; // prettier-ignore
        if (end < -eye - 0.3 || near > far) continue;
        const level = !this.plain && near < 3.1 && end > -0.7 ? 0 : 1; // all of it only round her
        const reach = (Math.max(end + away, 0.5) * half * 1.15 + Math.abs(camera.position.y / METRE) * 1.4 + 1.5) * 1.05;
        for (let j = -4; j <= 4; j++) {
          const h0 = j * height - (((climbed % height) + height) % height) - 2.25; // 2.25 m up the tile is the middle of the opening
          if (h0 > reach || h0 + height < -reach) continue;
          this.m.makeScale(METRE, METRE, METRE).setPosition(0, h0 * METRE + 3, -z0 * METRE);
          const fine = level === 0 && h0 < 2.3 && h0 + height > -2.3 ? 0 : 1; // the full tile is only drawn where she is
          if (n[fine] < 24) pair[fine].setMatrixAt(n[fine]++, this.m);
        }
      }
      pair.forEach((mesh, k) => { mesh.count = n[k]; mesh.visible = n[k] > 0; mesh.instanceMatrix.needsUpdate = true; }); // prettier-ignore
    });
  }
}
