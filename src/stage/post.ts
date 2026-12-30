/** The print: depth of field, glow, and a dark violet film with grain. Everything is drawn once in high range, then developed here. */
import * as THREE from "three";

const quad = /* glsl */ `varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const head = /* glsl */ `varying vec2 u; uniform vec2 uTexel;`;

/** Colour in rgb, blur radius in a: negative in front of the focus. Fireflies are held down so that they cannot flicker. */
const PREP = head + /* glsl */ `
uniform sampler2D tColor, tDepth; uniform vec2 uLens; uniform float uFocus, uRange, uAperture;
float dist(vec2 p) { float z = texture2D(tDepth, p).r * 2. - 1.; return 2. * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
void main() {
  vec3 c = vec3(0.); float w = 0., coc = 0., nearest = 1e9;
  for (int i = 0; i < 4; i++) { vec2 p = u + (vec2(float(i & 1), float(i >> 1)) - .5) * uTexel; vec3 s = min(texture2D(tColor, p).rgb, vec3(40.)); float k = 1. / (1. + max(s.r, max(s.g, s.b))); c += s * k; w += k; float d = dist(p); nearest = min(nearest, d); }
  float d = nearest; coc = (d - uFocus); coc = sign(coc) * max(abs(coc) - uRange, 0.) / d * uAperture;
  gl_FragColor = vec4(c / w, clamp(coc, -1., 1.));
}`;
const BLUR = head + /* glsl */ `
uniform sampler2D tPrep; uniform float uRadius, uJitter;
void main() {
  vec4 c0 = texture2D(tPrep, u); vec3 far = c0.rgb, near = vec3(0.); float fw = 1., nw = 0., nc = 0.;
  float own = max(c0.a, 0.); float a = uJitter * 6.2831 + fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * .6;
  for (int i = 1; i <= TAPS; i++) {
    float r = sqrt((float(i) - .5) / float(TAPS)); a += 2.39996323; vec2 o = vec2(cos(a), sin(a)) * r * uRadius; vec4 s = texture2D(tPrep, u + o * uTexel);
    float f = smoothstep(r - .12, r + .12, min(max(s.a, 0.), max(own, s.a > c0.a ? own : s.a))); far += s.rgb * f; fw += f;
    float m = smoothstep(r - .12, r + .12, max(-s.a, 0.)); near += s.rgb * m; nw += m;
  }
  nc = clamp(nw / float(TAPS) * 1.9, 0., 1.);
  vec3 f = far / fw, n = nw > 0. ? near / nw : f;
  gl_FragColor = vec4(mix(f, n, nc), max(nc, smoothstep(.04, .28, own)));
}`;
const DOWN = head + /* glsl */ `
uniform sampler2D tIn; uniform float uFirst, uKnee;
void main() {
  vec2 t = uTexel; vec3 a = texture2D(tIn, u + t * vec2(-1., -1.)).rgb, b = texture2D(tIn, u + t * vec2(1., -1.)).rgb, c = texture2D(tIn, u + t * vec2(-1., 1.)).rgb, d = texture2D(tIn, u + t * vec2(1., 1.)).rgb, e = texture2D(tIn, u).rgb;
  vec3 s = (a + b + c + d) * .125 + e * .5;
  if (uFirst > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uKnee * .5, uKnee * 1.6, l) / (1. + l * .05); }
  gl_FragColor = vec4(s, 1.);
}`;
const UP = head + /* glsl */ `
uniform sampler2D tIn, tAdd; uniform float uSpread;
void main() { vec3 s = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tIn, u + vec2(float(x), float(y)) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(s / 16. * uSpread + texture2D(tAdd, u).rgb, 1.); }`;
const PRINT = head + /* glsl */ `
uniform sampler2D tColor, tBlur, tBloom, tPrep; uniform float uExposure, uBloom, uGrain, uTime, uVignette, uFringe, uWhite, uBlack, uRipple, uRippleT, uAspect, uSat, uIris, uStreak; uniform vec4 uRing; uniform vec3 uWhiteColor, uShadow, uTint;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
vec3 film(vec3 x) { x = max(vec3(0.), x - .0012); vec3 y = (x * (6.2 * x + .5)) / (x * (6.2 * x + 1.7) + .06); return y; } // Hejl and Burgess-Dawson, already in display space
void main() {
  vec2 c = u - .5, p = u;
  if (uRipple > .001) { // the wet lens of the film: neighbouring roots bend together
    vec2 q = u * vec2(uAspect, 1.) * 5.5 + vec2(0., -uRippleT * .9); vec2 w = vec2(vn(q * 2.1 + 7.), vn(q * 2.1 + 31.)) - .5; float mask = smoothstep(.42, .72, vn(q * .55 + uRippleT * .25));
    p += w * vec2(.030, .012) * uRipple * mask;
  }
  float ring_ = 0.; if (uRing.w > .001) { vec2 q = (c - uRing.xy) * vec2(uAspect, 1.); float l = length(q) + 1e-4, e = l - uRing.z; p -= q / l / vec2(uAspect, 1.) * e * exp(-e * e * 700.) * uRing.w * 1.2; ring_ = uRing.w * (exp(-e * e * 90000.) * .9 + exp(-abs(e) * 26.) * .28); }
  vec2 f = c * dot(c, c) * uFringe; vec3 sharp = vec3(texture2D(tColor, p + f).r, texture2D(tColor, p).g, texture2D(tColor, p - f).b);
  vec4 b = texture2D(tBlur, p); vec3 soft = vec3(texture2D(tBlur, p + f).r, b.g, texture2D(tBlur, p - f).b);
  vec3 col = mix(min(sharp, vec3(60.)), soft, b.a) + texture2D(tBloom, p).rgb * uBloom;
  if (uStreak > .001) { vec3 q = col; float wsum = 1.; for (int i = 1; i <= 9; i++) { float k = float(i) / 9., w = 1. - k * .6; vec2 d = vec2(c.x * .10, -.30) * k * uStreak; q += (min(texture2D(tColor, p + d).rgb, vec3(30.)) + min(texture2D(tColor, p - d * .3).rgb, vec3(30.))) * w * .5; wsum += w; } col = mix(col, q / wsum, min(1., uStreak * 2.)); }
  float vig = 1. - uVignette * smoothstep(.12, .62, dot(c * vec2(1., .92), c * vec2(1., .92))); col *= vig * uExposure * uTint * (1. - uBlack) * (1. - uBlack);
  col += vec3(1.5, 1.15, 2.1) * ring_;
  if (uIris > .001) { float r = length(c * vec2(uAspect, 1.)); col *= 1. - uIris * smoothstep(.10, .42 + (1. - uIris) * .8, r); }
  float l0 = dot(col, vec3(.2126, .7152, .0722)); col = max(mix(vec3(l0), col, uSat), 0.);
  col = film(col) + uShadow * (1. - smoothstep(0., .25, l0));
  float g = hash(gl_FragCoord.xy + floor(uTime * 24.) * vec2(37.7, 91.3)) + hash(gl_FragCoord.yx * .5 + floor(uTime * 24.) * 17.3) - 1.; float l = dot(col, vec3(.3, .6, .1));
  col += g * uGrain * (.35 + .65 * (1. - l)) * smoothstep(-.02, .10, l + .02);
  col = mix(col, uWhiteColor, uWhite);
  gl_FragColor = vec4(col + (hash(gl_FragCoord.xy + 5.) - .5) / 255., 1.);
}`;

const pass = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, defines = {}): THREE.ShaderMaterial => new THREE.ShaderMaterial({ vertexShader: quad, fragmentShader, uniforms: { uTexel: { value: new THREE.Vector2() }, ...uniforms }, defines, depthTest: false, depthWrite: false }); // prettier-ignore
const val = (value: unknown): THREE.IUniform => ({ value });

export class Post {
  /** What the show turns: read by `render`. */
  look = { focus: 160, range: 14, aperture: 1.25, exposure: 1, bloom: 0.5, knee: 1, grain: 0.05, vignette: 0.62, fringe: 0.006, white: 0, black: 0, ripple: 0, rippleT: 0, sat: 1, iris: 0, streak: 0, ring: 0, ringAt: 0, ringX: 0, ringY: 0, time: 0 };
  readonly whiteColor = new THREE.Color("#f3ecff");
  /** The temperature of the age. */
  readonly tint = new THREE.Color(1, 1, 1);
  readonly shadow = new THREE.Color(0.012, 0.009, 0.026);
  readonly target: THREE.WebGLRenderTarget;
  /** Where the finished picture goes: the screen, or a place where nobody sees it. */
  sink: THREE.WebGLRenderTarget | null = null;
  private readonly half: THREE.WebGLRenderTarget[];
  private readonly chain: THREE.WebGLRenderTarget[] = [];
  private readonly up: THREE.WebGLRenderTarget[] = [];
  private readonly scene = new THREE.Scene();
  private readonly eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly prep = pass(PREP, { tColor: val(null), tDepth: val(null), uLens: val(new THREE.Vector2()), uFocus: val(1), uRange: val(1), uAperture: val(1) });
  private readonly blur: THREE.ShaderMaterial;
  private readonly down = pass(DOWN, { tIn: val(null), uFirst: val(0), uKnee: val(1) });
  private readonly rise = pass(UP, { tIn: val(null), tAdd: val(null), uSpread: val(0.9) });
  private readonly print = pass(PRINT, { tColor: val(null), tBlur: val(null), tBloom: val(null), tPrep: val(null), uExposure: val(1), uBloom: val(0), uGrain: val(0), uTime: val(0), uVignette: val(0), uFringe: val(0), uWhite: val(0), uBlack: val(0), uRipple: val(0), uRippleT: val(0), uAspect: val(1), uSat: val(1), uIris: val(0), uStreak: val(0), uRing: val(new THREE.Vector4()), uWhiteColor: val(this.whiteColor), uShadow: val(this.shadow), uTint: val(this.tint) }); // prettier-ignore

  constructor(private readonly renderer: THREE.WebGLRenderer, samples: number, taps: number) {
    const type = THREE.HalfFloatType;
    this.target = new THREE.WebGLRenderTarget(4, 4, { type, samples, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    this.half = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { type, depthBuffer: false }));
    for (let i = 0; i < 6; i++) { this.chain.push(new THREE.WebGLRenderTarget(4, 4, { type, depthBuffer: false })); this.up.push(new THREE.WebGLRenderTarget(4, 4, { type, depthBuffer: false })); } // prettier-ignore
    this.blur = pass(BLUR, { tPrep: val(null), uRadius: val(1), uJitter: val(0) }, { TAPS: taps });
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }
  resize(w: number, h: number): void {
    this.target.setSize(w, h);
    for (const t of this.half) t.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    this.chain.forEach((t, i) => { const d = 4 << i; t.setSize(Math.max(2, Math.ceil(w / d)), Math.max(2, Math.ceil(h / d))); this.up[i].setSize(t.width, t.height); }); // prettier-ignore
  }
  private draw(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null, from: { width: number; height: number }): void {
    (m.uniforms.uTexel.value as THREE.Vector2).set(1 / from.width, 1 / from.height);
    this.quad.material = m;
    this.renderer.setRenderTarget(to);
    this.renderer.render(this.scene, this.eye);
  }
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera): void {
    const L = this.look, r = this.renderer, set = (m: THREE.ShaderMaterial, v: Record<string, unknown>): void => { for (const k in v) m.uniforms[k].value = v[k]; }; // prettier-ignore
    r.setRenderTarget(this.target); r.clear(); r.render(scene, camera); // prettier-ignore
    const [prep, blur] = this.half;
    (this.prep.uniforms.uLens.value as THREE.Vector2).set(camera.near, camera.far);
    set(this.prep, { tColor: this.target.texture, tDepth: this.target.depthTexture, uFocus: L.focus, uRange: L.range, uAperture: L.aperture }); this.draw(this.prep, prep, this.target); // prettier-ignore
    set(this.blur, { tPrep: prep.texture, uRadius: prep.height * 0.030 }); this.draw(this.blur, blur, prep); // prettier-ignore
    let from: THREE.WebGLRenderTarget = prep;
    this.chain.forEach((t, i) => { set(this.down, { tIn: from.texture, uFirst: i === 0 ? 1 : 0, uKnee: L.knee }); this.draw(this.down, t, from); from = t; }); // prettier-ignore
    for (let i = this.chain.length - 2; i >= 0; i--) { set(this.rise, { tIn: from.texture, tAdd: this.chain[i].texture }); this.draw(this.rise, this.up[i], from); from = this.up[i]; } // prettier-ignore
    (this.print.uniforms.uRing.value as THREE.Vector4).set(L.ringX, L.ringY, L.ringAt, L.ring);
    set(this.print, { tColor: this.target.texture, tBlur: blur.texture, tBloom: from.texture, tPrep: prep.texture, uExposure: L.exposure, uBloom: L.bloom, uGrain: L.grain, uTime: L.time, uVignette: L.vignette, uFringe: L.fringe, uWhite: L.white, uBlack: L.black, uRipple: L.ripple, uRippleT: L.rippleT, uAspect: this.target.width / this.target.height, uSat: L.sat, uIris: L.iris, uStreak: L.streak }); // prettier-ignore
    this.draw(this.print, this.sink, this.target);
  }
}
