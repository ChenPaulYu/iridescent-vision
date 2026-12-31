/**
 * The forest of hanging roots. One lit tile repeats along the passage and upward, so the goddess can drift through gate after gate
 * and later be pulled up through the crowns. Light was traced in Blender; here it only gets its colour, its wet shine and the fog.
 */
import * as THREE from "three";
import { random } from "../physics/ball";
import { unfold } from "../util/later";
import { readTile, type Aside, type Tile, upTo } from "./tubes";

/** Stage units in one metre of forest. */
export const METRE = 26;

const vertex = /* glsl */ `
attribute vec4 aOut; attribute vec2 aStand; attribute float aSize; attribute vec4 aLight;
uniform float uTime, uPixel, uTension, uFrame, uClick; uniform vec3 uHer, uHand; uniform vec2 uHandPull; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform vec3 uReachWay; uniform float uReach, uBreath, uSwell; uniform int uStrokes; uniform float uNow, uFlesh;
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
  if (r < 1.6) { float k = 1. - smoothstep(.55, 1.6, r); vec2 st = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz, d = normalize(q.xz * vec2(1., .8) + vec2(st.x < uHer.x ? -.22 : .22, 0.)); c.xz += d * k * 9. * (1. + .25 * uTension + uSwell + uBreath * (.5 * sin(uTime * .84) + .5 * sin(uTime * .84 + c.z * .045 - c.y * .03))); } // the way she is in is alive: it widens and closes, and the squeeze runs along it
  // nothing may stand between the lens and her: roots that cross the line of sight are bent aside
  vec3 eye = cameraPosition, ax = uHer - eye; float len = length(ax), al = dot(c - eye, ax) / (len * len); float d = max(al, 0.) * len, wide = d * uFrame, door = smoothstep(7., 46., len - d), gap = max(wide * (.80 + .14 * sin(aLight.w * 40.)), 20.) * door;
  vec2 dir = normalize(ax.xz + vec2(1e-4, 0.)), perp = vec2(-dir.y, dir.x), stand = (im * vec4(aStand.x, 0., aStand.y, 1.)).xz; float rx = dot(c.xz - eye.xz, perp), mid_ = dot(stand - eye.xz, perp), sd = mid_ < 0. ? -1. : 1.; float slip = mix(1., smoothstep(.4, 7., abs(mid_)), clamp(gap / 6., 0., 1.)); /* a strand on the line itself thins to nothing, so that it can change sides unseen */ c.xz += perp * (sd * sqrt(rx * rx + gap * gap) - rx); // the curtain opens like a door, whichever side the lens comes from
  vec3 h = c - uHand; float hk = exp(-dot(h, h) / 620.) * uTension; c.xy += uHandPull * hk * (.35 + .65 * loose);
  // Wood, not rubber: a root gives way along its whole length, the thin ones far, the old ones hardly at all, and each in its own time.
  if (uReach > .001 || uStrokes > 0) {
    float thick = aSize * ${METRE.toFixed(1)}, give = .30 / (.24 + thick) * (kind < .5 ? .35 : 1.), own = fract(aLight.w * 7.31 + aStand.x * 3.17), tall = 17. + 16. * min(thick, 1.); vec3 e0 = c - cameraPosition; float far = -(viewMatrix * vec4(c, 1.)).z;
    // the hand holds them aside for as long as it is there
    { vec3 h = uReachWay * (far / max(-(mat3(viewMatrix) * uReachWay).z, .05)); vec2 o = e0.xy - h.xy; float R = 4.5 + far * .032, w = max(0., 1. - abs(o.x) / R) * exp(-o.y * o.y / (tall * tall)); if (uFlesh < .5) { c.x += o.x / (abs(o.x) + .5) * w * R * .62 * min(give, 1.1) * uReach; c.z -= w * w * 3.5 * min(give, 1.) * uReach; }
      else { float wide_ = 9. + far * .07, g = exp(-o.x * o.x / (wide_ * wide_) - o.y * o.y / (tall * tall * 1.3)) * uReach * min(.30 + give, 1.) * (.75 + .25 * sin(uTime * 1.1 + own * 6.3)); c.x -= o.x * g * .62; c.z += g * 5. * own; } } // in the second age they are alive: they lean towards the hand and close round it
    // what it has let go of swings to rest like something heavy that hangs, and knocks its neighbours on
    for (int i = 0; i < uStrokes; i++) { vec3 h = uStroke[i].xyz * (far / max(-(mat3(viewMatrix) * uStroke[i].xyz).z, .05)); vec2 o = e0.xy - h.xy; float R = 6. + far * .045, g = exp(-o.x * o.x / (R * R) - o.y * o.y / (tall * tall * 1.7)); if (g < .01) continue;
      float e = uNow - uStroke[i].w - .10 * own - abs(o.x) * .016; if (e < 0.) continue; float period = mix(1.5, 2.7, own) + min(thick, 2.) * .9, swing = (1. - exp(-7. * e)) * exp(-e * (.95 + .5 * own)) * cos(6.2832 * e / period);
      c.xy += uPush[i] * vec2(1., .12) * give * g * swing; c.z += (own - .5) * length(uPush[i]) * give * g * swing * .7; c.x += step(1.5, kind) * .10 * sin(e * 21. + own * 40. + c.y * .5) * exp(-3.2 * e) * g * length(uPush[i]) * .4; }
  }
  vec4 mv = viewMatrix * vec4(c, 1.);
  float px = -mv.z * uPixel, r0 = slip * aSize * ${METRE.toFixed(1)}, rr = max(r0, px * 1.05);
  vThin = clamp(r0 / rr, 0., 1.);
  mv.xyz += mat3(viewMatrix) * aOut.xyz * rr;
  vN = normalize(mat3(viewMatrix) * normal); vP = mv.xyz; vUv = uv; vL = aLight; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform sampler2D uBark, uBarkN, uFine, uFineN;
uniform vec3 uKey, uSky, uFog, uGlow, uMist, uMid; uniform vec2 uScale; uniform float uFlesh, uFront; uniform float uFogDensity, uWet, uFade, uDim, uNow; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform int uStrokes; uniform vec3 uLamp, uLampColor, uMoon, uMoonColor;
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
  // the second age is warm: the colour goes out from her with the ring of light and stays
  if (uFlesh > .001) {
    float at = length(dc) + .05 * sin(vP.y * .11 + vL.w * 6.) - uFront, in_ = uFlesh * smoothstep(.10, -.14, at), l = dot(col, vec3(.30, .38, .32)), deep = exp(-dot(dc, dc) * 5.);
    vec3 warm = l * mix(vec3(1.95, .50, .92), vec3(2.15, .82, .98), smoothstep(.0, .35, l)) + vec3(.060, .008, .024) * deep * (.35 + .65 * fog) + vec3(.55, .16, .24) * pow(1. - max(dot(n, v), 0.), 3.) * l; // wet and red within, rose where the light lies on it
    col = mix(col, warm, in_) + uFlesh * vec3(.55, .20, .42) * exp(-at * at * 260.) * (.12 + l) * smoothstep(1.3, .2, uFront);
  }
  // and where they were touched something warm runs along them, up and down
  if (uFlesh > .5) for (int i = 0; i < uStrokes; i++) {
    float e = uNow - uStroke[i].w; if (e < 0. || e > 3.2) continue;
    vec3 h = mat3(viewMatrix) * uStroke[i].xyz; vec2 q = vP.xy / vDepth - h.xy / max(-h.z, .05); float own = fract(vL.w * 7.31), run = abs(q.y + (fract(vL.w * 23.7) - .5) * .22 + .02 * sin(vUv.x * 6.2831 + vL.w * 50.)) - .02 - e * (.09 + .10 * own), tail = run > 0. ? exp(-run * run * 900.) : .35 * exp(run * 9.) + .65 * exp(run * 34.);
    col += vec3(3.5, .85, 1.25) * exp(-q.x * q.x * 420.) * tail * exp(-1.15 * e) * smoothstep(0., .15, e) * (.08 + 1.1 * own * own) * (.05 + .5 * dot(albedo, vec3(1.)) + .25 * lit.y) * min(length(uPush[i]) * .35, 1.) * (1. - fog);
  }
  gl_FragColor = vec4(col * uDim, vThin * uFade);
}`;

const BITS = 36;
function litter(uniforms: Record<string, THREE.IUniform>): THREE.InstancedMesh {
  const g = new THREE.PlaneGeometry(1, 1), n = BITS * 8, r = random(17); // prettier-ignore
  g.setAttribute("aBit", new THREE.InstancedBufferAttribute(Float32Array.from({ length: n * 4 }, r), 4)); g.setAttribute("aWhich", new THREE.InstancedBufferAttribute(Float32Array.from({ length: n }, (_, i) => i % 8), 1)); // prettier-ignore
  const m = new THREE.ShaderMaterial({ uniforms, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `attribute vec4 aBit; attribute float aWhich; uniform vec4 uStroke[8]; uniform vec2 uPush[8]; uniform float uNow; varying float vA; varying vec3 vN; varying vec2 q;
      void main() { int i = int(aWhich + .5); float e = uNow - uStroke[i].w - aBit.w * .5, life = 1.6 + 1.4 * aBit.y; q = position.xy; vA = 0.; gl_Position = vec4(0., 0., 3., 1.); if (e < 0. || e > life || length(uPush[i]) * .11 < aBit.w) return;
        float far = 62. + 66. * aBit.z; vec3 way = uStroke[i].xyz, p = cameraPosition + way * (far / max(-(mat3(viewMatrix) * way).z, .05)); p += vec3((aBit.x - .5) * 15., (aBit.y - .2) * 16., 0.) + vec3(uPush[i] * .25 * (1. - exp(-3. * e)), 0.); float heavy = .4 + aBit.x; p.y -= 13. * heavy * (e - (1. - exp(-2.2 * e)) / 2.2); p.x += (1.4 - heavy) * 1.1 * sin(e * (3. + 3. * aBit.z) + aBit.x * 30.);
        float a = e * (2. + 7. * aBit.y) + aBit.x * 6.3, b = e * (3. + 5. * aBit.x), s = .22 + .50 * aBit.z * aBit.y; vec3 u = vec3(cos(a), sin(a), 0.), w = vec3(-sin(a) * cos(b), cos(a) * cos(b), sin(b)); vN = normalize(mat3(viewMatrix) * cross(u, w)); vA = min(1., e * 8.) * min(1., (life - e) * 2.5); gl_Position = projectionMatrix * viewMatrix * vec4(p + (u * position.x * 1.8 + w * position.y) * s * vA, 1.); }`,
    fragmentShader: /* glsl */ `varying float vA; varying vec3 vN; varying vec2 q; uniform vec3 uKey, uMoonColor; void main() { if (length(q * vec2(1., 1. + 1.2 * abs(q.x))) > .5) discard; float l = abs(dot(normalize(vN), normalize(vec3(-.5, .7, .5)))); gl_FragColor = vec4(vec3(.075, .066, .125) * (uKey * .35 + uMoonColor * l * .55), 1.); }` }); // prettier-ignore
  const mesh = new THREE.InstancedMesh(g, m, n); mesh.frustumCulled = false; mesh.visible = false; return mesh; // prettier-ignore
}

export class Forest {
  readonly group = new THREE.Group();
  readonly uniforms = {
    uTime: { value: 0 }, uPixel: { value: 0.001 }, uClick: { value: 0 }, uFrame: { value: 0.6 }, uTension: { value: 0 }, uStroke: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, -99)) }, uPush: { value: Array.from({ length: 8 }, () => new THREE.Vector2()) }, uStrokes: { value: 0 }, uReachWay: { value: new THREE.Vector3(0, 0, -1) }, uReach: { value: 0 }, uBreath: { value: 0 }, uSwell: { value: 0 }, uFlesh: { value: 0 }, uFront: { value: 0 }, uNow: { value: 0 }, uHer: { value: new THREE.Vector3(0, 3, 0) }, uHand: { value: new THREE.Vector3(0, 0, -999) }, uHandPull: { value: new THREE.Vector2() },
    uBark: { value: null as THREE.Texture | null }, uBarkN: { value: null as THREE.Texture | null }, uFine: { value: null as THREE.Texture | null }, uFineN: { value: null as THREE.Texture | null },
    uKey: { value: new THREE.Color(0.62, 0.52, 1) }, uSky: { value: new THREE.Color(0.1, 0.09, 0.2) }, uFog: { value: new THREE.Color(0.0028, 0.0024, 0.0085) }, uGlow: { value: new THREE.Color(0.3, 0.25, 0.6) }, uMist: { value: new THREE.Color(0, 0, 0) }, uMid: { value: new THREE.Vector3() },
    uScale: { value: new THREE.Vector2(1, 1) }, uFogDensity: { value: 0.0058 }, uWet: { value: 0.8 }, uFade: { value: 1 }, uDim: { value: 1 }, uLamp: { value: new THREE.Vector3() }, uLampColor: { value: new THREE.Color(0, 0, 0) }, uMoon: { value: new THREE.Vector3() }, uMoonColor: { value: new THREE.Color() },
  }; // prettier-ignore
  private meshes: THREE.InstancedMesh[][] = [];
  /** On slow machines the fine threads stay away. */
  plain = false;
  /** And on the slowest only the stout ones are left, but for those next to her. */
  bare = false;
  private tile!: Tile;
  private readonly m = new THREE.Matrix4();

  async load(loader: THREE.TextureLoader, base: string): Promise<void> {
    const [data, ...t] = await Promise.all([fetch(`${base}data/forest.bin`).then((r) => { if (!r.ok) throw new Error(`forest ${r.status}`); return r.arrayBuffer(); }), ...["hackberry", "hackberry-n", "camphor", "camphor-n"].map((n) => loader.loadAsync(`${base}tex/${n}.webp`))]); // prettier-ignore
    t.forEach((x, i) => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; if (i % 2 === 0) x.colorSpace = THREE.SRGBColorSpace; }); // prettier-ignore
    [this.uniforms.uBark.value, this.uniforms.uBarkN.value, this.uniforms.uFine.value, this.uniforms.uFineN.value] = t;
    this.tile = await unfold(readTile(data));
    const [k, s] = this.tile.curtains[0][0].userData.light as number[];
    this.uniforms.uScale.value.set(k, s);
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: vertex, fragmentShader: fragment, alphaToCoverage: true, side: THREE.FrontSide });
    for (const g of this.tile.curtains) {
      this.group.add(this.litter); const pair = g.map((x) => { const mesh = new THREE.InstancedMesh(x, material, 24); mesh.frustumCulled = false; this.group.add(mesh); return mesh; }); // prettier-ignore
      this.meshes.push(pair);
    }
  }

  /** Bits of bark and dry leaf that are shaken loose where a hand has passed. */
  readonly litter = litter(this.uniforms);
  /** While everything is sent to the graphics card for the first time: one part at a time. */
  solo = -1;
  private next = 0;
  /** A hand passes through the roots along `ray`, with this push, at song time `t`. */
  brush(ray: THREE.Vector3, push: THREE.Vector2, t: number, dry = true): void {
    const u = this.uniforms, i = this.next++ % 8; u.uStroke.value[i].set(ray.x, ray.y, ray.z, t); u.uPush.value[i].copy(push); // prettier-ignore
    this.litter.visible = dry;
  }
  /** `ahead` and `climbed` are metres travelled along the passage and up the roots. */
  place(ahead: number, climbed: number, camera: THREE.PerspectiveCamera, far = 13.5): void {
    const { depth, height } = this.tile, D = depth / 3, eye = camera.position.z / METRE, away = camera.position.length() / METRE; // prettier-ignore
    const half = Math.tan((camera.fov * Math.PI) / 360);
    this.meshes.forEach((pair, c) => {
      const n = [0, 0, 0], first = [99, 99, 99], wide = [0, 0, 0]; // the nearest tile of either kind: what stands in front is drawn first, and hides the rest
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
          const fine = level === 0 && h0 < 2.3 && h0 + height > -2.3 ? 0 : this.plain && near > (this.bare ? 0.1 : 1.6) ? 2 : 1; wide[fine] = Math.max(wide[fine], end + away); // the full tile is only drawn where she is
          first[fine] = Math.min(first[fine], Math.abs(near + D / 2 + eye)); if (n[fine] < 24) pair[fine].setMatrixAt(n[fine]++, this.m);
        }
      }
      pair.forEach((mesh, k) => { mesh.count = n[k]; mesh.renderOrder = first[k] * 0.005; mesh.geometry.setDrawRange(0, upTo(mesh.geometry.userData.aside as Aside, wide[k] * half * camera.aspect * 1.12 + 1.5)); mesh.visible = n[k] > 0 && (this.solo < 0 || this.solo === c * 3 + k); mesh.instanceMatrix.needsUpdate = true; }); // prettier-ignore
    });
  }
}
