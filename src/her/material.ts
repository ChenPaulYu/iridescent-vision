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
uniform float uSoft, uMagnet, uGlass, uAsh, uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform sampler2D uCarve; uniform mat3 normalMatrix;
${NOISE}
${WORLD}
const float PI = 3.14159265;
vec3 bumpN(vec3 n, vec3 p, float h, float k) { vec3 dx = dFdx(p), dy = dFdy(p); float a = dFdx(h), b = dFdy(h); vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (a * r1 + b * r2); return normalize(abs(det) * n - k * g); }
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  float part = floor(vI.z * 5.1 + .5); bool pendant = part == 5., metal = part == 3. || pendant, eye = part == 2., inner = part == 4., bust = part == 1.;
  vec3 n = normalize(vN), v = normalize(-vP); if (!gl_FrontFacing) n = -n;
  // the carving lies on the front of the mask, like a drawing projected from the lens
  vec3 on = normalize(vO), cv = texture2D(uCarve, vec2((vR.x + 16.) / 32., (vR.y + 24.5) / 54.)).rgb; float cw = step(part, .5) * smoothstep(.12, .45, on.z), cut = (cv.b - .62) * cw, stud = cw * smoothstep(.70, .80, cv.b) * step(vR.y, -5.) * step(4.2, abs(vR.x + .42)); vec2 cg = (cv.rg - .5) / .085 * cw;
  vec3 cn = vec3(cg, 0.); n = normalize(n - normalMatrix * (cn - on * dot(cn, on)) * uCarved);
  float px = length(fwidth(vR)); float ao = mix(1., vI.x, .92), crease = mix(1., vI.y, .85);
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1.;
  // ---- soft: living skin above; below it oiled ebony, chalk in the cuts, studs of brass, worn bright where hands have been
  if (uSoft > .001) {
    vec3 wg = iv * n, m = n, base, sheen = vec3(0.); float fine = 1. - smoothstep(.05, .22, px), rough, gloss = 1., sss = 0., f0 = .04, chalk = 0., broad = fbm(vR * .22 + 3.);
    if (bust) {
      vec2 fold = cells(vR * vec3(5.2, 6.4, 5.2)); float lines = smoothstep(.02, .16, fold.y - fold.x), pore = smoothstep(.30, .06, cells(vR * 3.7 + 9.).x), lip = smoothstep(1.7, .7, length((vR.xy - vec2(-.42, 14.4)) / vec2(1.9, .82))) * step(9., vR.z);
      m = bumpN(n, vP, (lines * .016 - pore * .020 + vnoise(vR * 1.3) * .05 + lip * sin(vR.x * 13.) * .010) * fine, 1.);
      base = mix(vec3(.026, .0125, .0100), vec3(.060, .030, .0235), smoothstep(.25, .75, broad)); base = mix(base, vec3(.046, .015, .018), lip * .75); base *= mix(vec3(.46, .30, .26), vec3(1.), crease) * (.86 + .14 * lines);
      // cropped hair: the scalp darkens along a soft hairline
      float hair = smoothstep(-.55, .75, (vR.y - 24.6) * .62 + (6.5 - vR.z) * .30 + (fbm(vR * .8) - .5) * 1.4) * step(16., vR.y); float curl = vnoise(vR * 6.4) * vnoise(vR * 11. + 3.); base = mix(base, vec3(.010, .007, .008) + vec3(.030, .022, .026) * curl, hair * .90); m = normalize(mix(m, bumpN(n, vP, curl * .16 * fine, 1.), hair));
      // brows
      float bx = abs(vR.x + .42), brow = smoothstep(.34, .06, abs(vR.y - (22.35 + .10 * bx - .070 * (bx - 3.9) * (bx - 3.9))) - .05 * vnoise(vR * 5.)) * smoothstep(1.5, 2.2, bx) * smoothstep(6.6, 5.2, bx) * step(5., vR.z); base = mix(base, vec3(.010, .006, .007), brow * (.55 + .45 * smoothstep(.25, .6, vnoise(vec3(vR.x * 9. + vR.y * 7., vR.y * 2.2, 3.)))) * .88);
      float oil = smoothstep(.40, .70, fbm(vR * .35 + 2.)); rough = mix(.52, .33, oil) + .30 * hair - .08 * lip; gloss = mix(.9, 1.35, oil) * (.55 + .45 * lines); sss = 1. - hair;
    } else {
      vec3 g = vR + .9 * (vec3(vnoise(vR * .16), 0., vnoise(vR * .16 + 7.)) - .5) * 3.; float ring = length(g.xz - vec2(3.5, -9.)) * 1.55 + g.y * .05, year = .5 + .5 * sin(ring * 6.2831), fibre = vnoise(vec3(g.x * 7.5, g.y * .42, g.z * 7.5)), vessel = smoothstep(.72, .86, vnoise(vec3(g.x * 12., g.y * .85, g.z * 12.) + 30.));
      float worn = smoothstep(.62, 1., vI.y) * smoothstep(.42, .72, fbm(vR * .31 + 11.)) * smoothstep(.2, .9, on.z), dent = smoothstep(.60, .85, vnoise(vR * .95 + 50.));
      m = bumpN(n, vP, (fibre * .016 - vessel * .016 + year * .006) * fine - dent * .05, 1.);
      base = mix(vec3(.0125, .0075, .0085), vec3(.046, .026, .023), fibre * .55 + year * .25 + worn * .45); base *= mix(.30, 1., crease) * (1. - .5 * vessel * fine); rough = mix(.44, .23, worn) + vessel * .2; gloss = .9 + .8 * worn; f0 = .05;
      // chalk was rubbed into every cut, and most of it has stayed
      float deep = smoothstep(.02, .30, -cut), flakes_ = smoothstep(.30, .52, vnoise(vR * 3.1 + 5.) * .55 + fbm(vR * .5 + 21.) * .6), lid = smoothstep(1.02, .94, length(vec2(abs(vR.x + .42) - 5.72, vR.y + 1.55) / 3.62)) * step(.3, on.z);
      chalk = deep * flakes_ * step(-24., vR.y) * (1. - smoothstep(9.2, 9.8, abs(vR.x + .42))); base = mix(base, vec3(.255, .228, .262) * (.70 + .45 * vnoise(vR * 9.)), chalk * .90); rough = mix(rough, .95, chalk); gloss *= 1. - .97 * chalk; f0 *= 1. - .8 * chalk;
      base = mix(base, vec3(.050, .020, .115) * (.6 + .6 * vnoise(vR * 4.)), lid * .60 * smoothstep(.34, .58, fbm(vR * .7 + 2.)) * (1. - chalk)); // indigo on the lids
      float plait = smoothstep(9.0, 9.9, abs(vR.x + .42)) * step(1.8, vR.y); base = mix(base, mix(vec3(.012, .008, .010), vec3(.070, .046, .040), clamp(.35 + cut * .8, 0., 1.)) * (.6 + .8 * vnoise(vR * vec3(8., 2., 8.))), plait); rough = mix(rough, .62, plait);
      if (stud > .5) { base = vec3(.62, .40, .27) * .10; f0 = .62; rough = .30 + .2 * vnoise(vR * 6.); gloss = 1.15; sheen = vec3(1., .74, .55); }
    }
    wn = iv * m;
    vec3 L1 = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), L3 = normalize(vec3(-.88, .02, -.40)), c = vec3(0.);
    float sh1 = smoothstep(.12, .85, ao) * ao;
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey * vec3(1.02, .96, .92) : i == 1 ? uFill * .95 : uFill * vec3(1.0, .72, 1.0) * .8; float d = dot(wn, L), dg = dot(wg, L);
      vec3 w = vec3(.26, .10, .07) * sss, diff = max((vec3(mix(d, dg, sss * .5)) + w) / ((1. + w) * (1. + w)), 0.); vec3 h = normalize(L + wv); float nh = max(dot(wn, h), 0.), nl = max(d, 0.), nv = max(dot(wn, wv), .05), a = rough * rough, vis = .5 / mix(2. * nl * nv, nl + nv, a);
      float fr = f0 + (1. - f0) * pow(1. - max(dot(h, wv), 0.), 5.); float sp = ggx(nh, a) * .80 + ggx(nh, a * .35) * .20 * gloss; c += base * lc * diff * (i == 0 ? sh1 : ao * .75) + (f0 > .3 ? sheen : vec3(1.)) * lc * min(sp * vis * fr * nl, 3.) * gloss * .62 * (i == 0 ? sh1 : ao) * mix(.35, 1., crease); }
    c += base * mix(vec3(.022, .016, .050), vec3(.20, .16, .34), wn.y * .5 + .5) * ao * 1.2;
    vec3 rf = reflect(-wv, wn); float fe = f0 + (1. - f0) * pow(1. - max(dot(wn, wv), 0.), 5.); c += (f0 > .3 ? sheen : vec3(1.)) * studio(rf, rough) * fe * .26 * gloss * ao * crease;
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; float hn = max(dot(wn, hl) * .8 + .2, 0.); c += (base * hn * 1.4 + min(ggx(max(dot(wn, normalize(hl + wv)), 0.), rough * rough), 6.) * f0 * .12 * gloss) * uHandColor / (1. + hd * hd * .0009) * ao;
    if (eye) { // a wet dark eye that follows the light in the visitor's hand
      vec2 ec = vec2(vR.x > 0. ? 3.55 : -4.35, 20.55) + uGaze, q = (vR.xy - ec) / .92; float rr = length(q), an2 = atan(q.y, q.x), iris = smoothstep(1., .93, rr), pupil = smoothstep(.40, .34, rr), ray = .55 + .45 * vnoise(vec3(an2 * 7., rr * 2.5, 2.));
      vec3 white = vec3(.050, .040, .048) * mix(.10, 1., smoothstep(21.25, 20.35, vR.y)); vec3 ir = mix(vec3(.004, .002, .005), vec3(.052, .026, .080), smoothstep(.95, .45, rr) * ray); vec3 e = mix(mix(white, ir, iris), vec3(.002), pupil); e *= mix(1., .35, smoothstep(.86, 1., rr) * iris);
      vec3 en = normalize(wg + .10 * iv * vec3(0.)); c = e * (uKey * max(dot(en, L1), 0.) * .8 + uFill * .25 + uHandColor * .5) * ao + studio(reflect(-wv, en), .02) * (.035 + .9 * pow(1. - max(dot(en, wv), 0.), 5.)) * .30 + uKey * smoothstep(.17, .09, length(q - vec2(-.34, .30))) * .45; c *= mix(.25, 1., smoothstep(21.35, 20.75, vR.y)); }
    if (metal) { float hammer = vnoise(vR * 1.9), scratch = vnoise(vec3(vR.x * 21., vR.y * 2.5, vR.z * 9.)), line = 0.;
      if (pendant) { vec2 q = vR.xy - vec2(-.42, 3.2); float rd = length(vec2(q.x, q.y + 3.2)); line = smoothstep(.10, .03, abs(fract(rd * 1.35) - .5)) * step(.5, on.z) * smoothstep(1.9, 1.5, abs(q.x)); }
      vec3 mm = iv * bumpN(n, vP, hammer * (pendant ? .16 : .05) + scratch * .004 * fine - line * .045, 1.); float tarnish = smoothstep(.35, .70, fbm(vR * .9 + 4.)) * (1. - .6 * smoothstep(.7, 1., vI.y)); bool horn_ = !pendant && vR.y < -5. && abs(vR.x + .42) > 4.;
      vec3 f1 = horn_ ? vec3(.30, .235, .20) * mix(.30, 1., smoothstep(6.2, 7.3, vR.z)) : mix(vec3(.80, .66, .58), vec3(.20, .14, .17), tarnish + line * .5); float mr = horn_ ? .34 : mix(.20, .50, tarnish); vec3 re = reflect(-wv, mm); c = f1 * studio(re, mr) * (horn_ ? .22 : .72) * ao; for (int i = 0; i < 2; i++) { vec3 L = i == 0 ? L1 : L2; c += f1 * (i == 0 ? uKey : uFill) * min(ggx(max(dot(mm, normalize(L + wv)), 0.), mr * mr), 5.) * max(dot(mm, L), 0.) * .16 * ao; } if (horn_) c += vec3(.030, .020, .018) * uKey * max(dot(mm, L1), 0.) * ao; }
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
    vec3 rf = reflect(-wv, wn); float rough = mix(.50, .30, smoothstep(.1, .5, facet)); vec3 base = vec3(.0135, .0125, .0170) * (.45 + 1.1 * chip) * mix(.35, 1., crease) * (1. + clamp(cut * 1.8, -.8, .6));
    vec3 L1 = normalize(vec3(-.35, .86, .62)), L2 = normalize(vec3(.90, .20, -.35)), L3 = normalize(vec3(-.9, .1, -.25)); vec3 f0 = vec3(.115, .110, .135), c = base * .15; float fr = pow(1. - max(dot(wn, wv), 0.), 5.);
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey : uFill * 1.4; vec3 h = normalize(L + wv); c += (base + f0 * ggx(max(dot(wn, h), 0.), rough * rough + .02) * .10) * lc * max(dot(wn, L), 0.) * ao; }
    c += (f0 + (1. - f0) * fr) * studio(rf, rough) * .17 * ao;
    float flow = fract(th / PI * 2. - uTime * .10), pulse = smoothstep(0., .16, flow) * smoothstep(.42, .16, flow);
    float glint = step(.86, h31(floor(vR * 7.))) * pow(max(dot(normalize(wn + (h33(floor(vR * 7.)) - .5) * .9), normalize(L1 + wv)), 0.), 40.);
    c += filing * (uKey * .0075 + vec3(.13, .11, .34) * (.05 + pulse * .55 + uField * .6)) * ao + glint * fine * uKey * .10 * ao;
    if (metal || eye) { vec3 st = studio(reflect(-wv, iv * bumpN(n, vP, vnoise(vR * 2.1) * .14, 1.)), .24); c = eye ? vec3(.010, .009, .016) + st * .030 + vec3(.10, .07, .30) * smoothstep(1., .2, length((vR.xy - vec2(vR.x > 0. ? 3.55 : -4.35, 20.55)) / .9)) * (.25 + uField) : vec3(.30, .285, .34) * st / (1. + st.b * .5) * ao; }
    col += c * uMagnet * uForestDim;
  }
  // ---- glass, with liquid metal creeping over it
  if (uGlass > .001) {
    float swell = fbm(vR * .11 + vec3(0., -uTime * .045, uTime * .02)), run = fbm(vR * vec3(.20, .085, .20) + vec3(3., uTime * .09, 0.) + swell * 1.4);
    float edge = run + (swell - .5) * .35 - mix(.86, .30, uMetal); float cover = smoothstep(-.006, .012, edge), lip = smoothstep(.0, .075, edge);
    vec3 m = bumpN(n, vP, lip * 1.15 + run * 1.4 * cover, 1.); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.);
    vec3 rf = reflect(-wv, wn); vec3 mw = world(rf, .03); mw = mw / (1. + max(mw.r, max(mw.g, mw.b)) * .34); vec3 mc = vec3(.90, .89, .94) * mw * mix(.40, 1., ao) * (1. + clamp(cut * 1.2, -.65, .3)); mc += vec3(.35, .28, .75) * pow(1. - nv, 3.) * .6;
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
    if (metal || eye) { cover = 1.; vec3 hm = iv * bumpN(n, vP, vnoise(vR * 1.9) * .30 + vnoise(vR * 5.) * .05, 1.), wm = world(reflect(-wv, hm), .06); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y) + (eye ? vec3(.0) : vec3(.03, .02, .05)); if (eye) mc *= .55; }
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
    uniforms: { ...worldUniforms, uSoft: n(1), uMagnet: n(0), uGlass: n(0), uAsh: n(0), uMetal: n(0), uTime: n(0), uFlash: n(0), uAlpha: n(1), uCarved: n(0.5), uGaze: { value: new THREE.Vector2() }, uCarve: { value: null }, uInner: n(0), uSeen: n(1), uField: n(0), uBreath: n(1), uShiver: n(0),
      uHandLight: { value: new THREE.Vector3(0, 0, 60) }, uHandColor: { value: new THREE.Color(0, 0, 0) }, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uFill: { value: new THREE.Color(0.9, 1.0, 2.6) }, uForestDim: { value: new THREE.Color(1, 1, 1) } }, // prettier-ignore
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
    transparent: true,
    depthWrite: true,
  });
}
