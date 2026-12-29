/**
 * What she is made of. One material walks through the ages: soft skin, magnetic stone, glass with metal running over it, ash.
 * Each is a full answer to the same light, and the show blends from one to the next.
 */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";

const vertex = /* glsl */ `
attribute vec3 aRest; attribute vec4 aInfo;
uniform float uMagnet, uTime, uBreath, uShiver;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${NOISE}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  p += normal * uBreath * .16 * sin(uTime * 1.15 + aRest.y * .05);
  // iron that stands up along the field, strongest at crown and chin
  float pole = smoothstep(.55, 1., abs(aRest.y - 3.2) / 25.4) * step(aInfo.z, .55);
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * normal);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * normal;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform float uSoft, uMagnet, uGlass, uAsh, uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform sampler2D uCarve; uniform mat3 normalMatrix;
${NOISE}
${WORLD}
const float PI = 3.14159265;
vec3 bumpN(vec3 n, vec3 p, float h, float k) { vec3 dx = dFdx(p), dy = dFdy(p); float a = dFdx(h), b = dFdy(h); vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (a * r1 + b * r2); return normalize(abs(det) * n - k * g); }
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  float part = vI.z * 4.25; bool metal = part > 2.6 && part < 3.6; bool eye = part > 1.6 && part <= 2.6; bool inner = part >= 3.6;
  vec3 n = normalize(vN), v = normalize(-vP); if (!gl_FrontFacing) n = -n;
  // the carving lies on the front of the mask, like a drawing projected from the lens
  vec3 on = normalize(vO), cv = texture2D(uCarve, vec2((vR.x + 16.) / 32., (vR.y + 24.5) / 54.)).rgb; float cw = step(part, .5) * smoothstep(.12, .45, on.z), cut = (cv.b - .62) * cw; vec2 cg = (cv.rg - .5) / .085 * cw;
  vec3 cn = vec3(cg, 0.); n = normalize(n - normalMatrix * (cn - on * dot(cn, on)) * uCarved);
  float px = length(fwidth(vR)); float ao = mix(1., vI.x, .92), crease = mix(1., vI.y, .85);
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1.;
  // ---- soft: skin of dark plum, wet, light bleeding through the thin parts
  if (uSoft > .001) {
    float grain = vnoise(vR * 5.2) * .6 + vnoise(vR * 11.) * .4, pores = smoothstep(.35, .0, cells(vR * 2.6).x), broad = fbm(vR * .22 + 3.);
    float fine = 1. - smoothstep(.10, .34, px); vec3 m = bumpN(n, vP, (grain * .022 - pores * .030) * fine, 1.);
    wn = iv * m; vec3 wg = iv * n;
    vec3 skin = mix(vec3(.030, .013, .014), vec3(.082, .036, .030), smoothstep(.25, .75, broad)); skin = mix(skin, vec3(.060, .034, .046), part < .5 ? .45 : 0.); skin *= mix(vec3(.42, .24, .34), vec3(1.), crease) * (1. + clamp(cut * 1.7, -.75, .5));
    float wetness = .55 + .45 * smoothstep(.35, .7, fbm(vR * vec3(.32, .13, .32) + 9.)); float rough = mix(.52, .24, wetness);
    vec3 L1 = normalize(vec3(-.35, .86, .62)), L2 = normalize(vec3(.90, .20, -.35)), L3 = normalize(vec3(-.85, .05, -.30)); vec3 c = vec3(0.);
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3; vec3 lc = i == 0 ? uKey : i == 1 ? uFill * 1.25 : uFill * vec3(1.25, .8, 1.1); float d = dot(wg, L), dm = dot(wn, L);
      vec3 w = vec3(.42, .20, .14); vec3 diff = max((vec3(mix(d, dm, .55)) + w) / (1. + w) / (1. + w), 0.); vec3 h = normalize(L + wv); float nh = max(dot(wn, h), 0.), sh = i == 0 ? ao : ao * .7;
      c += skin * lc * diff * sh + lc * (ggx(nh, rough * rough + .03) * .034 + ggx(max(dot(wg, h), 0.), .10) * .008 * wetness) * max(dm, 0.) * ao; }
    c += skin * mix(vec3(.030, .020, .060), vec3(.16, .12, .30), wn.y * .5 + .5) * ao * 1.3;
    vec3 rf = reflect(-wv, wn); float fr = .035 + .965 * pow(1. - max(dot(wn, wv), 0.), 5.); c += studio(rf, rough) * fr * .38 * ao;
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; c += skin * uHandColor * max(dot(wn, hl) * .7 + .3, 0.) / (1. + hd * hd * .0011) * ao + uHandColor * ggx(max(dot(wn, normalize(hl + wv)), 0.), .11) * .012 / (1. + hd * hd * .0009);
    if (eye) { vec3 e = vec3(.012, .008, .014); c = e + studio(rf, .04) * (.05 + .95 * pow(1. - max(dot(wg, wv), 0.), 4.)) * .55 * ao; }
    if (metal) { vec3 f0 = vec3(.86, .74, .66); vec3 mr = reflect(-wv, iv * bumpN(n, vP, vnoise(vR * 3.) * .06, 1.)); c = f0 * studio(mr, .16) * ao * .85 + f0 * uKey * .05 * ao; }
    col += c * uSoft * uForestDim;
  }
  // ---- magnet: dense black iron ore, and filings combed along the lines of force
  if (uMagnet > .001) {
    vec3 q = vR - vec3(0., 3.2, 0.); float az = atan(q.x, q.z), t = clamp(q.y / 25.4, -.999, .999), th = acos(t);
    vec2 fc = cells(vR * .62); float facet = fc.y - fc.x; float chip = vnoise(vR * 2.6); vec3 face = h33(floor(vR * .62 + 100.)) - .5;
    float fine = 1. - smoothstep(.12, .5, px);
    float line = az * 15. + sin(th * 3.) * .9 + (vnoise(vR * .35) - .5) * 2.2; float comb = abs(fract(line / 6.2831 * 3.) - .5) * 2., hairs = vnoise(vec3(line * 9., th * 5., 3.)); float pole = pow(abs(t), 3.);
    float filing = smoothstep(.62 - .30 * pole, .95, comb * .58 + hairs * .50) * (.35 + .65 * pole + .25 * uField);
    vec3 m = bumpN(n, vP, (facet * .22 + chip * .10) * fine + filing * .10 * fine, 1.); wn = iv * m;
    vec3 rf = reflect(-wv, wn); float rough = mix(.50, .30, smoothstep(.1, .5, facet)); vec3 base = vec3(.040, .038, .052) * (.55 + .9 * chip) * mix(.35, 1., crease) * (1. + clamp(cut * 1.8, -.8, .6));
    vec3 L1 = normalize(vec3(-.35, .86, .62)), L2 = normalize(vec3(.90, .20, -.35)), L3 = normalize(vec3(-.9, .1, -.25)); vec3 f0 = vec3(.19, .185, .22), c = base * .15; float fr = pow(1. - max(dot(wn, wv), 0.), 5.);
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey : uFill * 1.4; vec3 h = normalize(L + wv); c += (base + f0 * ggx(max(dot(wn, h), 0.), rough * rough + .02) * .10) * lc * max(dot(wn, L), 0.) * ao; }
    c += (f0 + (1. - f0) * fr) * studio(rf, rough) * .17 * ao;
    float flow = fract(th / PI * 2. - uTime * .10), pulse = smoothstep(0., .16, flow) * smoothstep(.42, .16, flow);
    float glint = step(.86, h31(floor(vR * 7.))) * pow(max(dot(normalize(wn + (h33(floor(vR * 7.)) - .5) * .9), normalize(L1 + wv)), 0.), 40.);
    c += filing * (uKey * .022 + vec3(.20, .17, .46) * (.05 + pulse * .55 + uField * .6)) * ao + glint * fine * uKey * .22 * ao;
    if (metal || eye) { vec3 f1 = vec3(.62, .60, .70) * (eye ? .16 : .6); c = f1 * studio(reflect(-wv, iv * n), .22) * ao; }
    col += c * uMagnet * uForestDim;
  }
  // ---- glass, with liquid metal creeping over it
  if (uGlass > .001) {
    float swell = fbm(vR * .11 + vec3(0., -uTime * .045, uTime * .02)), run = fbm(vR * vec3(.20, .085, .20) + vec3(3., uTime * .09, 0.) + swell * 1.4);
    float edge = run + (swell - .5) * .35 - mix(.86, .30, uMetal); float cover = smoothstep(-.006, .012, edge), lip = smoothstep(.0, .075, edge);
    vec3 m = bumpN(n, vP, lip * 1.15 + run * 1.4 * cover, 1.); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.);
    vec3 rf = reflect(-wv, wn); vec3 mc = vec3(.93, .92, .96) * world(rf, .03) * mix(.55, 1., ao); mc += vec3(.35, .28, .75) * pow(1. - nv, 3.) * .6;
    float film = nv * 3.1 + run * 2.4 + uTime * .05; vec3 rain = .5 + .5 * cos(6.2831 * (film * vec3(.85, 1., 1.18) + vec3(0., .33, .67))); mc *= mix(vec3(1.), .55 + .85 * rain, .26);
    float ng = max(dot(wg, wv), 0.); float fr = .045 + .955 * pow(1. - ng, 4.2); vec3 bent; for (int i = 0; i < 3; i++) { vec3 rr = refract(-wv, wg, .80 + float(i) * .022); bent[i] = world(rr, .02)[i]; }
    vec2 ck = cells(vR * .115 + vec3(0., uTime * .004, 0.)); float crack = 1. - smoothstep(.0, .05, ck.y - ck.x); float thick = 1. - ng;
    vec3 g = bent * mix(vec3(.66, .60, .90), vec3(.13, .09, .30), smoothstep(.15, .85, thick)) * mix(.45, 1., ao) * (1. + clamp(cut * 1.4, -.6, .5)) + world(reflect(-wv, wg), .02) * fr * 1.15 + vec3(.75, .72, 1.1) * crack * (.10 + .55 * pow(thick, 1.5)); g += vec3(.9, .85, 1.2) * pow(thick, 6.) * .5;
    float ga = clamp(.58 + .42 * pow(thick, .9) + crack * .25 + abs(cut) * .5, 0., 1.);
    if (inner) { // the head within: a dark bronze that has never been touched
      vec3 bm = iv * bumpN(n, vP, fbm(vR * 1.6) * .045, 1.); vec3 f0 = mix(vec3(.115, .066, .060), vec3(.215, .135, .125), smoothstep(.3, .7, fbm(vR * .3))); vec3 br = reflect(-wv, bm); float bf = pow(1. - max(dot(bm, wv), 0.), 5.);
      g = (f0 + (1. - f0) * bf) * (world(br, .30) * .80) * mix(.12, 1., ao * ao) + vec3(.020, .009, .010) * (.4 + .6 * bm.y) * ao; g += f0 * uKey * pow(max(dot(bm, normalize(normalize(vec3(-.35, .86, .62)) + wv)), 0.), 24.) * .30 * ao; ga = 1.;
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner);
    }
    if (metal || eye) cover = 1.;
    vec3 c = mix(g, mc, cover); float a = mix(ga, 1., cover);
    vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .06) / (1. + hd * hd * .0012);
    col = mix(col, c, uGlass); alpha = mix(1., a, uGlass);
  }
  // ---- ash: she burns away from the edges in curling flakes; a violet ember runs ahead of the hole
  if (uAsh > .0001) {
    vec2 fl = cells(vR * .34); float order = fbm(vR * .075 + 5.) * .62 + h31(floor(vR * .34 * 3.)) * .05 + fl.x * .10 + (vR.y + 22.) / 51. * .30; float a = uAsh * 1.22 - .08, d = order - a;
    if (d < 0.) discard;
    float ember = exp(-d * 34.), char_ = smoothstep(.16, .02, d); vec3 ashc = vec3(.055, .052, .062) * (.6 + .8 * vnoise(vR * 1.7)); col = mix(col, ashc * (.5 + studio(iv * n, .8) * .8), char_ * .92); alpha = mix(alpha, 1., char_); col += vec3(1.5, .82, 2.7) * ember * 2.2;
  }
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  gl_FragColor = vec4(col * alpha * uAlpha, alpha * uAlpha);
}`;

export const worldUniforms = { uHaze: { value: 0 }, uDawn: { value: 0 }, uWorldTime: { value: 0 }, uHalo: { value: new THREE.Vector4() } };

export function herMaterial(): THREE.ShaderMaterial {
  const n = (value: number): THREE.IUniform => ({ value });
  return new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { ...worldUniforms, uSoft: n(1), uMagnet: n(0), uGlass: n(0), uAsh: n(0), uMetal: n(0), uTime: n(0), uFlash: n(0), uAlpha: n(1), uCarved: n(0.3), uCarve: { value: null }, uInner: n(0), uSeen: n(1), uField: n(0), uBreath: n(1), uShiver: n(0),
      uHandLight: { value: new THREE.Vector3(0, 0, 60) }, uHandColor: { value: new THREE.Color(0, 0, 0) }, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uFill: { value: new THREE.Color(0.9, 1.0, 2.6) }, uForestDim: { value: new THREE.Color(1, 1, 1) } }, // prettier-ignore
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
    transparent: true,
    depthWrite: true,
  });
}
