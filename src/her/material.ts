/**
 * What she is made of. One material walks through the ages: soft skin, magnetic stone, glass with metal running over it, ash.
 * Each is a full answer to the same light, and the show blends from one to the next.
 */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";

const vertex = /* glsl */ `
attribute vec3 aRest; attribute vec4 aInfo;
uniform float uMagnet, uTime, uBreath, uPixel, uSoft, uGlass, uMouth, uLift; uniform vec2 uTurn; uniform vec4 uBass; // bass now, and a tenth, two and three tenths of a second ago
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${NOISE}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  p += normal * uBreath * .16 * sin(uTime * 1.15 + aRest.y * .05);
  float bust_ = step(.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 1.5);
  float head_ = uSoft * clamp(bust_ + step(1.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 2.5) + step(2.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 3.5) * step(12., aRest.y), 0., 1.); // face, eyes and the ring in her nose
  vec3 nn = normal; if (head_ > .001) { vec2 tn = uTurn * smoothstep(4., 13., aRest.y); vec3 q = p - vec3(-.4, 11., 0.); float cy = cos(tn.x), sy = sin(tn.x), cx = cos(tn.y), sx = sin(tn.y); mat3 M = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); p = mix(p, M * q + vec3(-.4, 11., 0.), head_); nn = mix(nn, M * nn, head_); }
  float cheek = uSoft * bust_ * uLift * exp(-pow((aRest.y - 17.6) / 1.7, 2.) - pow((abs(aRest.x + .42) - 4.6) / 1.9, 2.)); p += nn * cheek * .42; // the cheek rises under the eye
  p.y -= uSoft * uMouth * bust_ * step(8., aRest.z) * .55 * exp(-pow((aRest.y - 13.35) / .8, 2.) - pow((aRest.x + .42) / 2.6, 2.)); // the lips part
  // a blow of the bass enters at the chin and runs up through her
  float up_ = (aRest.y + 22.) / 51.; float wave = mix(mix(uBass.x, uBass.y, clamp(up_ * 3., 0., 1.)), mix(uBass.z, uBass.w, clamp(up_ * 3. - 2., 0., 1.)), clamp(up_ * 3. - 1., 0., 1.));
  p += normal * uGlass * wave * (.42 * sin(aRest.y * .62 - uTime * 11.) + .24 * sin(aRest.x * .9 + aRest.y * .35 - uTime * 7.));
  float dist = length((viewMatrix * modelMatrix * vec4(p, 1.)).xyz); if (abs(aInfo.z * 5.1 - 3.) < .45) p += normal * max(0., dist * uPixel * .75 - .17); // rings never get thinner than the picture can hold
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * nn);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * nn;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform vec4 uBass; uniform float uLid, uLift, uCrack, uWhole; uniform float uSoft, uMagnet, uGlass, uAsh, uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform sampler2D uCarve, uBehind; uniform vec2 uScreen; uniform mat3 normalMatrix;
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
  float px = length(fwidth(vR)); vec3 nw = fwidth(n); float haste = min(dot(nw, nw) * .55, .20); /* where the surface turns within a pixel it is rougher, or it would sparkle */ float ao = mix(1., vI.x, .92), crease = mix(1., vI.y, .85);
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
      vec3 w = vec3(.26, .10, .07) * sss, diff = max((vec3(mix(d, dg, sss * .5)) + w) / ((1. + w) * (1. + w)), 0.); vec3 h = normalize(L + wv); float nh = max(dot(wn, h), 0.), nl = max(d, 0.), nv = max(dot(wn, wv), .05), a = min(rough * rough + haste, 1.), vis = .5 / mix(2. * nl * nv, nl + nv, a);
      float fr = f0 + (1. - f0) * pow(1. - max(dot(h, wv), 0.), 5.); float sp = ggx(nh, a) * .80 + ggx(nh, a * .35 + haste) * .20 * gloss; c += base * lc * diff * (i == 0 ? sh1 : ao * .75) + (f0 > .3 ? sheen : vec3(1.)) * lc * min(sp * vis * fr * nl, 3.) * gloss * .62 * (i == 0 ? sh1 : ao) * mix(.35, 1., crease); }
    c += base * mix(vec3(.022, .016, .050), vec3(.20, .16, .34), wn.y * .5 + .5) * ao * 1.2;
    vec3 rf = reflect(-wv, wn); float fe = f0 + (1. - f0) * pow(1. - max(dot(wn, wv), 0.), 5.); c += (f0 > .3 ? sheen : vec3(1.)) * studio(rf, rough) * fe * .26 * gloss * ao * crease;
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; float hn = max(dot(wn, hl) * .8 + .2, 0.); c += (base * hn * 1.4 + min(ggx(max(dot(wn, normalize(hl + wv)), 0.), rough * rough), 6.) * f0 * .12 * gloss) * uHandColor / (1. + hd * hd * .0009) * ao;
    if (eye) { // a wet dark eye that follows the light in the visitor's hand
      vec2 ec = vec2(vR.x > 0. ? 3.55 : -4.35, 20.55) + uGaze, q = (vR.xy - ec) / .92; float rr = length(q), an2 = atan(q.y, q.x), iris = smoothstep(1., .93, rr), pupil = smoothstep(.40, .34, rr), ray = .55 + .45 * vnoise(vec3(an2 * 7., rr * 2.5, 2.));
      vec3 white = vec3(.050, .040, .048) * mix(.10, 1., smoothstep(21.25, 20.35, vR.y)); vec3 ir = mix(vec3(.004, .002, .005), vec3(.052, .026, .080), smoothstep(.95, .45, rr) * ray); vec3 e = mix(mix(white, ir, iris), vec3(.002), pupil); e *= mix(1., .35, smoothstep(.86, 1., rr) * iris);
      vec3 en = normalize(wg + .10 * iv * vec3(0.)); c = e * (uKey * max(dot(en, L1), 0.) * .8 + uFill * .25 + uHandColor * .5) * ao + studio(reflect(-wv, en), .02) * (.035 + .9 * pow(1. - max(dot(en, wv), 0.), 5.)) * .30 + uKey * smoothstep(.17, .09, length(q - vec2(-.34, .30))) * .45; c *= mix(.25, 1., smoothstep(21.35, 20.75, vR.y)); float ex = (vR.x - ec.x + uGaze.x) / 1.5, side_ = vR.x > 0. ? 1. : -1., lidY = mix(21.55, 20.18, uLid) - .16 * ex * ex * (1. - uLid) + .03 * side_ * uLid, lowY = mix(19.55, 20.12, uLid * uLid) + .10 * uLift, lid_ = clamp(smoothstep(-.07, .05, vR.y - lidY) + smoothstep(.06, -.05, vR.y - lowY), 0., 1.); c = mix(c, vec3(.034, .017, .014) * (uKey * max(dot(wg, L1) * .7 + .3, 0.) + uFill * .3) + uKey * .006 * smoothstep(.30, .0, abs(vR.y - lidY - .28)), lid_ * .97); }
    if (metal) { float hammer = vnoise(vR * 1.9), scratch = vnoise(vec3(vR.x * 21., vR.y * 2.5, vR.z * 9.)), line = 0.;
      if (pendant) { vec2 q = vR.xy - vec2(-.42, 3.2); float rd = length(vec2(q.x, q.y + 3.2)); line = smoothstep(.10, .03, abs(fract(rd * 1.35) - .5)) * step(.5, on.z) * smoothstep(1.9, 1.5, abs(q.x)); }
      vec3 hg = dnoise(vR * .9) * (pendant ? .30 : .10); vec3 mm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))); float tarnish = smoothstep(.35, .70, fbm(vR * .9 + 4.)) * (1. - .6 * smoothstep(.7, 1., vI.y)); bool horn_ = !pendant && vR.y < -5. && abs(vR.x + .42) > 4.;
      vec3 f1 = horn_ ? vec3(.30, .235, .20) * mix(.30, 1., smoothstep(6.2, 7.3, vR.z)) : mix(vec3(.80, .66, .58), vec3(.20, .14, .17), tarnish + line * .5); float mr = horn_ ? .34 : mix(.20, .50, tarnish); vec3 re = reflect(-wv, mm); mr = sqrt(mr * mr + haste); c = f1 * studio(re, mr) * (horn_ ? .22 : .72) * ao; for (int i = 0; i < 2; i++) { vec3 L = i == 0 ? L1 : L2; c += f1 * (i == 0 ? uKey : uFill) * min(ggx(max(dot(mm, normalize(L + wv)), 0.), mr * mr), 5.) * max(dot(mm, L), 0.) * .16 * ao; } if (horn_) c += vec3(.030, .020, .018) * uKey * max(dot(mm, L1), 0.) * ao; }
    col += c * uSoft * uForestDim;
  }
  // ---- magnet: dense black iron ore, broken in grains; the filings on it are real spikes (metal/filings.ts)
  if (uMagnet > .001) {
    float fine = 1. - smoothstep(.10, .40, px), mid = 1. - smoothstep(.35, 1.1, px); vec3 dg = dnoise(vR * 1.15) * .34 * mid + dnoise(vR * 3.4 + 7.) * .20 * fine; vec3 m = normalize(n - normalMatrix * (dg - on * dot(dg, on))); wn = iv * m;
    float grain = vnoise(vR * 3.4 + 7.), vein = fbm3(vR * .30 + 3.), rough = mix(.62, .36, smoothstep(.45, .70, vein)); float a = min(rough * rough + haste, 1.); vec3 base = mix(vec3(.0060, .0058, .0080), vec3(.0220, .0205, .0270), smoothstep(.35, .8, vein) * .6 + grain * .4) * mix(.25, 1., crease) * (1. + clamp(cut * 1.6, -.8, .7)); vec3 f0 = mix(vec3(.060), vec3(.17, .165, .19), smoothstep(.45, .70, vein));
    vec3 L1 = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), L3 = normalize(vec3(-.88, .02, -.40)), c = vec3(0.); float fr = pow(1. - max(dot(wn, wv), 0.), 5.);
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey * .95 : i == 1 ? uFill * 2.6 : uFill * 1.6; vec3 h = normalize(L + wv); float nl = max(dot(wn, L), 0.); c += (base + f0 * min(ggx(max(dot(wn, h), 0.), a), 5.) * .16) * lc * nl * ao; }
    c += (f0 + (1. - f0) * fr) * studio(reflect(-wv, wn), rough) * .10 * ao * crease;
    float glint = step(.90, h31(floor(vR * 5.))) * pow(max(dot(normalize(wn + (h33(floor(vR * 5.)) - .5) * .8), normalize(L1 + wv)), 0.), 60.); c += glint * fine * uKey * .10 * ao;
    float th = acos(clamp((vR.y - 3.2) / 25.4, -.999, .999)), flow = fract(th / PI * 2. - uTime * .10), pulse = smoothstep(0., .16, flow) * smoothstep(.42, .16, flow); c += vec3(.055, .040, .170) * smoothstep(.05, .35, -cut) * (.35 + pulse * 1.6 + uField * 1.2) * ao; // the force glows faintly in the cuts
    if (uCrack > .001) { // the second flash has split her: light stands in the seams, and more of it with every line she sings
      // they start at the pendant on her brow and reach further with every line, thin at their ends, now and then broken off
      float reach = uCrack * 52. + 6. * (fbm3(vR * .13 + 8.) - .5) * 2., r0 = length((vR - vec3(-.4, 3.4, 12.)) * vec3(1.15, .92, .6)), grown = smoothstep(reach, reach - 15., r0);
      vec3 cp = vR * .098 + .85 * (vec3(vnoise(vR * .21), vnoise(vR * .21 + 9.), vnoise(vR * .21 + 21.)) - .5) + .16 * (vec3(vnoise(vR * 1.1), vnoise(vR * 1.1 + 9.), vnoise(vR * 1.1 + 21.)) - .5); vec2 ck = cells(cp); float seam = ck.y - ck.x, gate = smoothstep(.34, .56, vnoise(vR * .16 + 2.)), wide = .030 * grown * gate * (.35 + 1.0 * vnoise(vR * .7 + 4.));
      float fw = fwidth(seam) + .0015, open_ = smoothstep(wide + fw, wide * .55, seam) * step(.0008, wide), lip_ = smoothstep(wide * 5. + .01, wide, seam) * (1. - open_) * grown * gate; float hot = .30 + .45 * vnoise(vR * .5 + vec3(0., -uTime * .9, 0.)) + .65 * uBass.x;
      c = mix(c, (vec3(.26, .13, .95) + vec3(.75, .62, 1.0) * smoothstep(wide * .6, 0., seam)) * hot * 1.15, open_ * step(part, 1.5)); c = mix(c, c * .45, lip_ * .6) + vec3(.040, .018, .150) * lip_ * hot * step(part, 1.5); }
    if (metal || eye) { vec3 hg = dnoise(vR * .8) * .28, st = studio(reflect(-wv, iv * normalize(n - normalMatrix * (hg - on * dot(hg, on)))), .24); c = eye ? vec3(.006, .005, .010) + st * .030 + vec3(.10, .07, .30) * smoothstep(1., .2, length((vR.xy - vec2(vR.x > 0. ? 3.55 : -4.35, 20.55)) / .9)) * (.25 + uField) : vec3(.26, .245, .30) * st / (1. + st.b * .5) * ao; }
    col += c * uMagnet * uForestDim;
  }
  // ---- glass, with liquid metal creeping over it
  if (uGlass > .001) {
    vec3 mp = vec3(0.); float edge = 0., run = 0.;
    { // the metal is a height: its slope is taken in her space, and its border is as wide as a pixel
      float H[4]; for (int i = 0; i < 4; i++) { vec3 q = vR + (i == 1 ? vec3(.07, 0., 0.) : i == 2 ? vec3(0., .07, 0.) : i == 3 ? vec3(0., 0., .07) : vec3(0.)); float sw = fbm3(q * .11 + vec3(0., -uTime * .045, uTime * .02)), rn = fbm3(q * vec3(.20, .085, .20) + vec3(3., uTime * .09, 0.) + sw * 1.4); float e = rn + (sw - .5) * .35 - mix(.86, .30, uMetal) + .16 * uBass.z * (.5 + sin(q.y * .5 - uTime * 6.) * .5); H[i] = .55 * smoothstep(-.01, .085, e) + rn * 1.5; if (i == 0) { edge = e; run = rn; } }
      mp = vec3(H[1] - H[0], H[2] - H[0], H[3] - H[0]) / .07; }
    float w = max(fwidth(edge) * .8, .002), cover = smoothstep(-w, w, edge); vec3 m = normalize(n - normalMatrix * (mp - on * dot(mp, on)) * 1.5); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.);
    vec3 mw = world(reflect(-wv, wn), .05 + haste); mw = mw / (1. + max(mw.r, max(mw.g, mw.b)) * .34); vec3 mc = vec3(.90, .89, .94) * mw * mix(.40, 1., ao) * (1. + clamp(cut * 1.2, -.65, .3));
    float film = nv * 3.1 + run * 2.4 + uTime * .05; vec3 rain = .5 + .5 * cos(6.2831 * (film * vec3(.85, 1., 1.18) + vec3(0., .33, .67))); mc *= mix(vec3(1.), .55 + .85 * rain, .26); mc *= mix(.35, 1., smoothstep(0., .05, edge)); // it curves away at its border
    float ng = max(dot(wg, wv), 0.), thick = 1. - ng, fr = .045 + .955 * pow(thick, 4.2);
    // what stands behind is bent by the thickness of the glass, each colour a little differently
    vec2 suv = gl_FragCoord.xy / uScreen, off = n.xy * vec2(1., uScreen.x / uScreen.y) * (.030 + .085 * thick * thick) + cg * .010; vec3 bent = vec3(texture2D(uBehind, suv - off * .92).r, texture2D(uBehind, suv - off).g, texture2D(uBehind, suv - off * 1.09).b);
    vec3 absorb = exp(-vec3(1.15, 1.45, .55) * (.18 + 2.6 * pow(thick, 1.7) + .5 * (1. - ao))); vec3 g = bent * absorb * (1. + clamp(cut * 1.2, -.55, .6)) + world(reflect(-wv, wg), .02) * fr * 1.25;
    // a few old fractures inside, seen only when one of them turns to the light
    vec3 cid = floor(vR * .16 + 3.), pl = normalize(h33(cid) - .5); float sheet = abs(dot(vR * .16 + 3. - cid - .5, pl)), flash_ = pow(max(dot(pl, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 26.); g += vec3(.9, .85, 1.2) * smoothstep(.16, .0, sheet) * flash_ * 1.3;
    vec3 h1 = normalize(normalize(vec3(-.52, .74, .60)) + wv), h2 = normalize(normalize(vec3(.94, .18, -.30)) + wv); g += (vec3(1.) * min(ggx(max(dot(wg, h1), 0.), .012 + haste), 9.) * .10 + vec3(.6, .7, 1.2) * min(ggx(max(dot(wg, h2), 0.), .02 + haste), 9.) * .10) * uKey * .30 * ao;
    if (uCrack > .001 && !inner) {
      float reach = uCrack * 46., r0 = length(vR - vec3(3., -4., 12.)), grown = smoothstep(reach, reach - 12., r0 + 9. * (vnoise(vR * .2 + 5.) - .5)); vec3 cp = vR * .13 + .5 * (vec3(vnoise(vR * .3 + 60.), vnoise(vR * .3 + 71.), vnoise(vR * .3 + 82.)) - .5); vec2 ck = cells(cp); float seam = ck.y - ck.x, fw2 = fwidth(seam) + .001, line_ = smoothstep(.012 + fw2, .004, seam) * grown * smoothstep(.30, .5, vnoise(vR * .19 + 33.));
      vec3 side_ = h33(floor(cp + .5)) - .5; g *= 1. + grown * .55 * side_.x; g += (vec3(.85, .80, 1.15) * (.35 + 1.6 * uBass.x) + uKey * .10) * line_; mc = mix(mc, vec3(.01, .008, .02), line_ * .85); }
    if (inner) { // the head within: a dark bronze that has never been touched
      vec3 dg = dnoise(vR * 1.1) * .10; vec3 bm = iv * normalize(n - normalMatrix * (dg - on * dot(dg, on))); vec3 f0 = mix(vec3(.115, .066, .060), vec3(.215, .135, .125), smoothstep(.3, .7, fbm3(vR * .3))); vec3 br = reflect(-wv, bm); float bf = pow(1. - max(dot(bm, wv), 0.), 5.); if (!gl_FrontFacing) f0 *= .12;
      g = (f0 + (1. - f0) * bf * .6) * (world(br, .30) * .80) * mix(.12, 1., ao * ao) + vec3(.012, .006, .007) * (.4 + .6 * bm.y) * ao; g += f0 * uKey * (pow(max(dot(bm, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 22.) * .42 + max(dot(bm, normalize(vec3(-.52, .74, .60))), 0.) * .10) * ao;
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner);
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); if (torn < 1.8 + 5. * (1. - smoothstep(.0, 1., uWhole))) discard; g += vec3(.75, .50, .42) * uKey * .02 * smoothstep(.45, .05, torn - 1.8);
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = mix(col, c, uGlass); alpha = 1.;
  }
  // ---- ash: she burns away from the edges in curling flakes; a violet ember runs ahead of the hole
  if (uAsh > .0001) {
    vec2 fl = cells(vR * .34); float order = fbm(vR * .075 + 5.) * .62 + (vnoise(vR * .95 + 40.) - .5) * .09 + fl.x * .10 + (vR.y + 22.) / 51. * .30; float a = uAsh * 1.22 - .08, d = order - a;
    if (d < 0.) discard;
    float ember = exp(-d * 60.), char_ = smoothstep(.16, .02, d); vec3 ashc = vec3(.020, .019, .023) * (.6 + .8 * vnoise(vR * 1.7)); col = mix(col, ashc * (.5 + studio(iv * n, .8) * .8), char_ * .92); alpha = mix(alpha, 1., char_); col += vec3(2.3, 1.0, 2.2) * ember * 1.7;
  }
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  col = mix(col, vec3(1.25, 1.2, 1.35), uDawn * uDawn * .92);
  gl_FragColor = vec4(col * alpha * uAlpha, alpha * uAlpha);
}`;

export const worldUniforms = { uHaze: { value: 0 }, uDawn: { value: 0 }, uWorldTime: { value: 0 }, uBack: { value: new THREE.Vector3(0, 0, -1) } };

export function herMaterial(): THREE.ShaderMaterial {
  const n = (value: number): THREE.IUniform => ({ value });
  return new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { ...worldUniforms, uSoft: n(1), uMagnet: n(0), uGlass: n(0), uAsh: n(0), uMetal: n(0), uTime: n(0), uFlash: n(0), uAlpha: n(1), uCarved: n(0.5), uGaze: { value: new THREE.Vector2() }, uCarve: { value: null }, uInner: n(0), uSeen: n(1), uField: n(0), uBreath: n(1), uPixel: n(.001), uMouth: n(0), uLift: n(0), uTurn: { value: new THREE.Vector2() }, uLid: n(0), uWhole: n(1), uCrack: n(0), uBass: { value: new THREE.Vector4() }, uBehind: { value: null }, uScreen: { value: new THREE.Vector2(1, 1) },
      uHandLight: { value: new THREE.Vector3(0, 0, 60) }, uHandColor: { value: new THREE.Color(0, 0, 0) }, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uFill: { value: new THREE.Color(0.9, 1.0, 2.6) }, uForestDim: { value: new THREE.Color(1, 1, 1) } }, // prettier-ignore
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
}
