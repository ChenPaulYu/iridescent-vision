/**
 * What she is made of. One material walks through the ages: soft skin, magnetic stone, glass with metal running over it, ash.
 * Each is a full answer to the same light, and the show blends from one to the next.
 */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";

const vertex = /* glsl */ `
#define DENTS 40
attribute vec3 aRest; attribute vec4 aInfo;
uniform float uBurst, uLid, uShear, uMagnet, uTime, uBreath, uPixel, uSoft, uGlass, uMouth, uLift; uniform vec2 uTurn; uniform vec4 uDent[DENTS]; uniform vec4 uHold; uniform vec3 uDraw; uniform float uPush[4]; // how deep the watched lumps sit, where the rubber is held and how far it is drawn; the rest press by their size
 uniform vec3 uPeak; // height of the peaks, where the wave runs, its strength
 varying vec2 vPress; uniform vec4 uBass; // bass now, and a tenth, two and three tenths of a second ago
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${NOISE}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  float lids_ = exp(-pow((abs(aRest.x + .4) - 3.95) / 2.2, 4.) - pow((aRest.y - 20.4) / 1.8, 4.)) + exp(-pow((aRest.x + .42) / 3.4, 4.) - pow((aRest.y - 14.2) / 1.6, 4.)); p += normal * (1. - min(lids_, 1.) * step(4., aRest.z)) * uBreath * .16 * sin(uTime * 1.15 + aRest.y * .05);
  float bust_ = step(.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 1.5);
  float head_ = uSoft * clamp(bust_ + step(1.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 2.5) + step(2.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 3.5) * step(12., aRest.y), 0., 1.); // face, eyes and the ring in her nose
  vec3 nn = normal; if (head_ > .001) { vec2 tn = uTurn * smoothstep(4., 13., aRest.y); vec3 q = p - vec3(-.4, 11., 0.); float cy = cos(tn.x), sy = sin(tn.x), cx = cos(tn.y), sx = sin(tn.y); mat3 M = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx); p = mix(p, M * q + vec3(-.4, 11., 0.), head_); nn = mix(nn, M * nn, head_); }
  if (bust_ > .5 && uSoft > .5 && aRest.z > 6.) { // the upper lid comes down over the eyeball, and the brow goes a little with it
    float sd = aRest.x > -.4 ? 1. : 0., ex = (aRest.x - mix(-4.35, 3.55, sd)) / 1.55, H = max(1. - pow(abs(ex), 2.8), 0.), yy = aRest.y - (1. - sd) * .07, w = smoothstep(20.12, 20.55, yy) * (1. - smoothstep(21.05, 22.9, yy)) * H; p.y -= 1.09 * uLid * w; p.z += .90 * uLid * w; nn = normalize(nn + vec3(0., -.35, 0.) * uLid * w); }
  float cheek = uSoft * bust_ * uLift * exp(-pow((aRest.y - 17.6) / 1.7, 2.) - pow((abs(aRest.x + .42) - 4.6) / 1.9, 2.)); p += nn * cheek * .42; // the cheek rises under the eye
  p.y -= uSoft * uMouth * bust_ * step(8., aRest.z) * .55 * exp(-pow((aRest.y - 13.35) / .8, 2.) - pow((aRest.x + .42) / 2.6, 2.)); // the lips part
  // a blow of the bass enters at the chin and runs up through her
  float up_ = (aRest.y + 22.) / 51.; float wave = mix(mix(uBass.x, uBass.y, clamp(up_ * 3., 0., 1.)), mix(uBass.z, uBass.w, clamp(up_ * 3. - 2., 0., 1.)), clamp(up_ * 3. - 1., 0., 1.));
  if (uBurst > .001 && aInfo.z * 5.1 < 1.5) { vec3 cp = aRest * .21 + .6 * (vec3(vnoise(aRest * .4 + 60.), vnoise(aRest * .4 + 71.), vnoise(aRest * .4 + 82.)) - .5), i0 = floor(cp), id = vec3(0.); float d1 = 9., d2 = 9.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = i0 + vec3(x, y, z), rr = g + h33(g) - cp; float d = dot(rr, rr); if (d < d1) { d2 = d1; d1 = d; id = g; } else if (d < d2) d2 = d; } vec3 h = h33(id + 3.) - .5, away = normalize(vec3(aRest.x * .8, aRest.y * .35, aRest.z * .7 + 2.) + h * 9.); float m = uBurst * (.25 + 1.5 * h31(id + 11.) * h31(id + 11.)); vec3 c0 = (id + h33(id)) / .21; vec3 ax = normalize(h33(id + 5.) - .5); p += away * m + cross(ax, aRest - c0) * m * .055; nn = normalize(nn + cross(ax, nn) * m * .055); } // the shards stand apart, each a little turned
  p.x += uShear * uGlass * sin(aRest.y * .13 + 1.) * 1.6; p.z += uShear * uGlass * cos(aRest.y * .17) * .8; // wrung like a cloth
  p += normal * uGlass * wave * (.42 * sin(aRest.y * .62 - uTime * 11.) + .24 * sin(aRest.x * .9 + aRest.y * .35 - uTime * 7.));
  // rubber gives: every lump presses a hollow with a soft lip round it, and the bass shakes her like jelly
  vPress = vec2(0.); if (uMagnet > .001) { vec3 slope = vec3(0.); float sink = 0.;
    for (int i = 0; i < DENTS; i++) { vec4 e = uDent[i]; float own = i > DENTS - 5 ? uPush[DENTS - 1 - i] : 1.; if (e.w < .01) continue; vec3 d = aRest - e.xyz; float l = length(d) / e.w; if (l > 3.) continue; float a = exp(-l * l * 1.1), b = exp(-pow((l - 1.55) / .45, 2.)), big = i > DENTS - 5 ? 1. : 0., lip_ = mix(.13, .26, big), q = own * min(1., mix(1.8, 5.5, big) / e.w); /* no deeper than she is thick */ sink += e.w * q * (-.62 * a + lip_ * b); slope += q * (d / max(l * e.w, .01)) * (.62 * 2.2 * l * a - lip_ * 2. * (l - 1.55) / .2025 * b); vPress += vec2(a, b) * clamp(abs(own), 0., 1.2); }
    // the pull from outside draws the rubber up into blunt peaks, most of them at the crown and the chin
    if (uPeak.x > .001) { vec3 g = aRest / 4.3, i0 = floor(g), best = vec3(9.); float bd = 9., id = 0.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 c_ = i0 + vec3(x, y, z), q = c_ + .5 + (h33(c_ + 5.) - .5) * .7, e = g - q; float l2 = dot(e, e); if (l2 < bd) { bd = l2; best = e; id = h31(c_ + 2.); } }
      vec3 e = best - normal * dot(best, normal); float l2 = dot(e, e), t_ = (aRest.y - 3.2) / 25.4, pole = pow(abs(t_), 2.2), front = smoothstep(.35, .75, normal.z) * (1. - smoothstep(.72, .9, abs(t_))), run = exp(-pow((aRest.x * .8 + aRest.y * .5 - uPeak.y) / 4.5, 2.)) * uPeak.z;
      float k = 9.5, amp = 1.35 * smoothstep(-.5, 4.5, aRest.z) * uPeak.x * (.35 + .65 * id) * (.25 + 1.9 * pole + 1.3 * run) * (1. - front * (1. - run * .35)) * (.85 + .15 * sin(uTime * 2.1 + id * 30.)), a = exp(-sqrt(l2 + .012) * 4.2 - l2 * 2.) * 1.55; sink += amp * a; slope += amp * a * (-4.2 / sqrt(l2 + .012) - 4.) * e / 4.3; vPress.y += amp * a * .08; }
    vec2 face_ = vec2(abs(aRest.x + .42), aRest.y); float hole_ = exp(-pow((face_.x - 3.95) / 3., 4.) - pow((face_.y - 20.55) / 1.7, 2.)) + exp(-pow(face_.x / 4.6, 4.) - pow((face_.y - 14.2) / 1.9, 2.)) + .9 * smoothstep(4.5, 6., face_.x) * exp(-pow((face_.y - 11.) / 3.2, 2.)) + exp(-pow(face_.x / 2.4, 2.) - pow((face_.y - 17.3) / 1.6, 2.)) + exp(-pow(face_.x / 2.6, 2.) - pow((face_.y + 9.6) / 2.4, 2.)); // the openings and the noses keep their shape
    float soft_ = step(aInfo.z * 5.1, 1.5) * smoothstep(.15, .5, aInfo.y) * clamp(1. - 1.15 * hole_ * step(4., aRest.z), 0., 1.); p += normal * sink * soft_; vec3 tn_ = slope - normal * dot(slope, normal); nn = normalize(nn - tn_ * soft_ );
    { vec3 dd = aRest - uHold.xyz; float k = exp(-dot(dd, dd) / (uHold.w * uHold.w)); if (uHold.w < 4.) k *= 1. - clamp(exp(-pow((abs(aRest.x + .4) - 3.95) / 2.4, 4.) - pow((aRest.y - 20.6) / 2.2, 4.)), 0., 1.); /* the eye sockets are bone */ float l = length(uDraw); p += uDraw * k; vec3 g = dot(uDraw, normal) * (-2. * dd / (uHold.w * uHold.w)) * k; nn = normalize(nn - (g - normal * dot(g, normal))); vPress.y += min(l * .30 * k * (1. - k) + l * .02 * k, .8); }
    float jelly = uMagnet * wave * soft_; p += normal * jelly * (.50 * sin(aRest.y * .34 - uTime * 8.) + .22 * sin(aRest.x * .5 + aRest.y * .2 - uTime * 13.)); }
  float dist = length((viewMatrix * modelMatrix * vec4(p, 1.)).xyz); if (abs(aInfo.z * 5.1 - 3.) < .45) p += normal * max(0., dist * uPixel * .75 - .17); // rings never get thinner than the picture can hold
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * nn);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * nn;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
varying vec2 vPress;
uniform vec4 uBass; uniform float uBurst, uLost, uKink, uHot, uShut, uLid, uLift, uCrack, uWhole; uniform float uSoft, uMagnet, uGlass, uAsh, uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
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
  if (bust && uSoft > .5) { vec2 le = (vR.xy - vec2(vR.x > -.4 ? 3.55 : -4.35, 20.4)) / vec2(2.1, 1.7); float lit_ = smoothstep(.55, .95, uLid) * smoothstep(1., .7, length(le)) * step(6., vR.z); ao = mix(ao, .95, lit_); crease = mix(crease, .95 - .55 * smoothstep(20.95, 20.55, vR.y) * step(20.1, vR.y), lit_); }
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1., neck_ = 1.;
  // ---- soft: living skin above; below it oiled ebony, chalk in the cuts, studs of brass, worn bright where hands have been
  if (uSoft > .001) {
    vec3 wg = iv * n, m = n, base, sheen = vec3(0.); float fine = 1. - smoothstep(.05, .22, px), rough, gloss = 1., sss = 0., f0 = .04, chalk = 0., broad = fbm(vR * .22 + 3.);
    if (bust) {
      vec2 fold = cells(vR * vec3(10.5, 13., 10.5) + 1.3 * vnoise(vR * 2.1)); float lines = mix(1., smoothstep(.0, .22, fold.y - fold.x), .55), pore = smoothstep(.26, .05, cells(vR * 7.1 + 9.).x) * (.3 + .7 * vnoise(vR * .9 + 4.)), lip = smoothstep(1.7, .7, length((vR.xy - vec2(-.42, 14.4)) / vec2(1.9, .82))) * step(9., vR.z);
      m = bumpN(n, vP, (lines * .0030 - pore * .0060 + vnoise(vR * 1.3) * .035 + vnoise(vR * 5.) * .004 + lip * sin(vR.x * 13.) * .010) * fine, 1.);
      base = mix(vec3(.026, .0125, .0100), vec3(.060, .030, .0235), smoothstep(.25, .75, broad)); base = mix(base, vec3(.046, .015, .018), lip * .75); base *= mix(vec3(.46, .30, .26), vec3(1.), crease) * (.95 + .05 * lines) * (.90 + .20 * vnoise(vR * 2.3 + 40.)); base = mix(base, base * vec3(1.35, .80, .78), .55 * exp(-pow((vR.y - 17.2) / 2.6, 2.)) * smoothstep(1.5, 4.5, abs(vR.x + .42))); // blood under the cheeks
      base *= mix(1., .10, smoothstep(1.05, .5, length((vR.xy - vec2(-.42, 14.1)) / vec2(2.7, .62))) * smoothstep(9.9, 9.1, vR.z)); // the dark of the mouth
      // cropped hair: the scalp darkens along a soft hairline
      float hair = smoothstep(-.55, .75, (vR.y - 24.6) * .62 + (6.5 - vR.z) * .30 + (fbm(vR * .8) - .5) * 1.4) * step(16., vR.y); float curl = vnoise(vR * 6.4) * vnoise(vR * 11. + 3.); base = mix(base, vec3(.010, .007, .008) + vec3(.030, .022, .026) * curl, hair * .90); m = normalize(mix(m, bumpN(n, vP, curl * .16 * fine, 1.), hair));
      // brows
      float bx = abs(vR.x + .42), brow = smoothstep(.34, .06, abs(vR.y - (22.35 + .10 * bx - .070 * (bx - 3.9) * (bx - 3.9))) - .05 * vnoise(vR * 5.)) * smoothstep(1.5, 2.2, bx) * smoothstep(6.6, 5.2, bx) * step(5., vR.z); base = mix(base, vec3(.010, .006, .007), brow * (.55 + .45 * smoothstep(.25, .6, vnoise(vec3(vR.x * 9. + vR.y * 7., vR.y * 2.2, 3.)))) * .88);
      float oil = smoothstep(.40, .70, fbm(vR * .35 + 2.)); rough = mix(.56, .40, oil) + .30 * hair - .08 * lip; gloss = mix(.55, .95, oil) * (.86 + .14 * lines); sss = 1. - hair;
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
      float sd = vR.x > -.4 ? 1. : 0.; vec2 e0 = vec2(mix(-4.35, 3.55, sd), 20.47 + (1. - sd) * .07), q = (vR.xy - e0 - uGaze * .75) / .60; float rr = length(q), an2 = atan(q.y, q.x), iris = smoothstep(1.02, .92, rr), pupil = smoothstep(.44, .36, rr), ray = .45 + .55 * vnoise(vec3(an2 * 9., rr * 2.2, 2.)) + .3 * vnoise(vec3(an2 * 22., rr * 5., 7.));
      float exx = (vR.x - e0.x) / 1.5; vec3 white = mix(vec3(.060, .050, .056), vec3(.050, .018, .020), smoothstep(.45, 1., abs(exx)) * .8); vec3 ir = mix(vec3(.0035, .0018, .0040), vec3(.022, .010, .028), smoothstep(1., .5, rr) * ray); ir += vec3(.020, .011, .022) * smoothstep(.0, .9, -q.y) * ray * step(.4, rr) * smoothstep(1., .8, rr); vec3 e = mix(mix(white, ir, iris), vec3(.0008), pupil); e *= mix(1., .30, smoothstep(.80, 1., rr) * iris);
      float lidY = 20.99 + (1. - sd) * .07 - 1.10 * uLid * max(1. - pow(abs(exx), 4.), .4), shade = mix(.22, 1., smoothstep(.0, .42, lidY - vR.y)) * mix(.35, 1., smoothstep(1.02, .72, abs(exx)));
      vec3 en = normalize(wg); c = e * (uKey * (max(dot(en, L1), 0.) * .55 + .22) + uFill * .22 + uHandColor * .3) * shade; c += studio(reflect(-wv, en), .02) * (.010 + .5 * pow(1. - max(dot(en, wv), 0.), 5.)) * .30 * shade + uKey * (smoothstep(.20, .11, length(q - vec2(-.36, .34))) * .50 + smoothstep(.12, .05, length(q - vec2(.34, -.38))) * .07) * smoothstep(.02, .10, lidY - vR.y) + uKey * .012 * smoothstep(.10, .02, abs(vR.y - 19.98 - .06 * exx * exx)); }
    if (metal) { float hammer = vnoise(vR * 1.9), scratch = vnoise(vec3(vR.x * 21., vR.y * 2.5, vR.z * 9.)), line = 0.;
      if (pendant) { vec2 q = vR.xy - vec2(-.42, 3.2); float rd = length(vec2(q.x, q.y + 3.2)); line = smoothstep(.10, .03, abs(fract(rd * 1.35) - .5)) * step(.5, on.z) * smoothstep(1.9, 1.5, abs(q.x)); }
      vec3 hg = dnoise(vR * .9) * (pendant ? .30 : .10); vec3 mm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))); float tarnish = smoothstep(.35, .70, fbm(vR * .9 + 4.)) * (1. - .6 * smoothstep(.7, 1., vI.y)); bool horn_ = !pendant && vR.y < -5. && abs(vR.x + .42) > 4.;
      vec3 f1 = horn_ ? vec3(.30, .235, .20) * mix(.30, 1., smoothstep(6.2, 7.3, vR.z)) : mix(vec3(.80, .66, .58), vec3(.20, .14, .17), tarnish + line * .5); float mr = horn_ ? .34 : mix(.20, .50, tarnish); vec3 re = reflect(-wv, mm); mr = sqrt(mr * mr + haste); c = f1 * studio(re, mr) * (horn_ ? .22 : pendant ? .72 : vR.y > 10. ? .30 : .60) * ao; for (int i = 0; i < 2; i++) { vec3 L = i == 0 ? L1 : L2; c += f1 * (i == 0 ? uKey : uFill) * min(ggx(max(dot(mm, normalize(L + wv)), 0.), mr * mr), 5.) * max(dot(mm, L), 0.) * .16 * ao; } if (horn_) c += vec3(.030, .020, .018) * uKey * max(dot(mm, L1), 0.) * ao; }
    col += c * uSoft * uForestDim;
  }
  // ---- rubber: plum black, dull and warm to look at; a wide sheen from above and light that just gets through where it is thin
  if (uMagnet > .001) {
    float fine = 1. - smoothstep(.05, .20, px), mid = 1. - smoothstep(.20, .8, px);
    // the skin of a cast: shallow leather wrinkles, pinholes where air was caught
    float hole = smoothstep(.13, .05, cells(vR * 1.1 + 20.).x) * step(.62, vnoise(vR * .6 + 9.)), wr = 1.;
    vec3 m = bumpN(n, vP, (vnoise(vR * 7.) * .010 + vnoise(vR * 15.) * .005) * fine + vnoise(vR * .9) * .05 * mid - hole * .035 * fine, 1.); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.), gv = max(dot(wg, wv), 0.);
    vec3 base = mix(vec3(.0050, .0032, .0068), vec3(.0095, .0060, .0125), fbm(vR * .25 + 3.)); base *= mix(.30, 1., crease) * (1. + clamp(cut * 1.5, -.7, .5)); float worn = smoothstep(.55, .95, vI.y) * smoothstep(.40, .70, fbm(vR * .4 + 11.)); // rubbed paler where it bends
    float stretch = clamp(vPress.y, 0., 1.); base = mix(base, vec3(.030, .021, .038), worn * .30 + stretch * .55); base *= 1. - .55 * clamp(vPress.x, 0., 1.);
    float rough = mix(.62, .50, worn) + hole * .2; vec3 L1 = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), L3 = normalize(vec3(-.88, .02, -.40)), c = vec3(0.); float shade = ao * mix(.45, 1., crease);
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey : i == 1 ? uFill * 1.7 : uFill * vec3(1.2, .9, 1.1) * 1.2, h = normalize(L + wv); float w = .30, d = max((dot(wn, L) + w) / ((1. + w) * (1. + w)), 0.), nl = max(dot(wn, L), 0.), a = min(rough * rough + haste, 1.);
      c += (base * d + .017 * min(ggx(max(dot(wn, h), 0.), a), 2.5) * nl * vec3(.95, .86, 1.10)) * lc * shade * (i == 0 ? 1. : .8); }
    float top = smoothstep(-.15, .95, wn.y + .25 * wn.z); c += vec3(.016, .0125, .023) * top * top * shade * uKey * .16; // the broad pearl sheen
    float edge = pow(1. - gv, 3.2); c += vec3(.045, .017, .150) * edge * (.45 + .55 * ao) * (.8 + uField * .5); // light barely enters at the rim
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; c += (base * max(dot(wn, hl) * .7 + .3, 0.) * 1.6 + .010 * ggx(max(dot(wn, normalize(hl + wv)), 0.), .30)) * uHandColor / (1. + hd * hd * .0009) * ao;
    if (uCrack > .001) { // something is lit inside her: it shows where the rubber is drawn thin, round every dent and along the carving, and swells with the bass
      float reach = uCrack * 50. + 7. * (fbm3(vR * .13 + 8.) - .5) * 2., r0 = length((vR - vec3(-.4, 3.4, 12.)) * vec3(1.1, .9, .5)), grown = smoothstep(reach, reach - 22., r0); float vein = fbm3(vR * vec3(.20, .13, .20) + vec3(0., -uTime * .10, uTime * .03)), thin = smoothstep(.44, .72, vein) * .55 + stretch * .9 + edge * .5 + smoothstep(.05, .32, -cut) * .5;
      float beat_ = .45 + 1.3 * uBass.x + .25 * uField; vec3 inside_ = mix(vec3(.20, .045, .62), vec3(.80, .42, 1.25), clamp(thin * .55 + uBass.x * .3, 0., 1.)); c += inside_ * thin * grown * beat_ * .24 * mix(.4, 1., ao) * (.65 + .35 * wr) * (1. - .8 * clamp(vPress.x, 0., 1.)); }
    c = pow(c, vec3(1.14)) * .54; c = mix(vec3(dot(c, vec3(.25, .60, .15))), c, .58) + vec3(.022, .011, .066) * edge * (.4 + .6 * ao); c += (vec3(.0022, .0019, .0030) * clamp(vPress.y, 0., .8) + vec3(.0026, .0023, .0034) * pow(max(dot(wn, normalize(L1 + vec3(.25, 0., .5))), 0.), 5.)) * uKey * shade; /* drawn rubber goes pale, and a wide soft light lies on it */ float rim_ = pow(1. - gv, 1.7) * (smoothstep(-.1, .8, dot(wg, L2)) + .65 * smoothstep(.0, .8, dot(wg, L3))); c += vec3(.023, .021, .038) * uFill * rim_ * (.35 + .65 * ao) * (.75 + .5 * uBass.x); c *= 1. - .78 * smoothstep(.12, .95, vPress.x); /* it is dark in the hollow, and under what lies in it */ // nearly black: only the thin edges stay violet
    if (metal) { float mr = .30; c = vec3(.20, .17, .24) * studio(reflect(-wv, iv * bumpN(n, vP, vnoise(vR * 1.9) * .10, 1.)), mr) * .26 * ao + vec3(.04, .03, .06) * uKey * max(dot(iv * n, L1), 0.) * .3; }
    if (eye) c = c * .75 * smoothstep(.02, .16, abs(vR.y - 20.05 + .10 * pow(abs(vR.x + .42) - 3.95, 2.))); // cast shut, with the seam of the lids across
    col += c * uMagnet * uForestDim;
  }
  // ---- glass, with liquid metal creeping over it
  if (uGlass > .001) {
    vec3 mp = vec3(0.); float edge = 0., run = 0.;
    { // the metal is a height: its slope is taken in her space, and its border is as wide as a pixel
      float H[4]; for (int i = 0; i < 4; i++) { vec3 q = vR + (i == 1 ? vec3(.07, 0., 0.) : i == 2 ? vec3(0., .07, 0.) : i == 3 ? vec3(0., 0., .07) : vec3(0.)); float sw = fbm3(q * .11 + vec3(0., -uTime * .045, uTime * .02)), rn = fbm3(q * vec3(.20, .085, .20) + vec3(3., uTime * .09, 0.) + sw * 1.4); float e = rn + (sw - .5) * .35 - mix(.86, .30, uMetal) + .16 * uBass.z * (.5 + sin(q.y * .5 - uTime * 6.) * .5); H[i] = .55 * smoothstep(-.01, .085, e) + rn * 1.5; if (i == 0) { edge = e; run = rn; } }
      mp = vec3(H[1] - H[0], H[2] - H[0], H[3] - H[0]) / .07; }
    float torn_ = 0.;
    if (uLost > .001 && !inner && !eye) { // every blow has broken pieces out of the shell; what is behind lies bare
      vec3 cp = vR * .21 + .6 * (vec3(vnoise(vR * .4 + 60.), vnoise(vR * .4 + 71.), vnoise(vR * .4 + 82.)) - .5), i0 = floor(cp), id = vec3(0.); float d1 = 9., d2 = 9.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = i0 + vec3(x, y, z), rr = g + h33(g) - cp; float d = dot(rr, rr); if (d < d1) { d2 = d1; d1 = d; id = g; } else if (d < d2) d2 = d; }
      float when = h31(id + 7.) * (.55 + .75 * smoothstep(-20., 26., vR.y)), rimm = sqrt(d2) - sqrt(d1); if (when < uLost || rimm < min(uBurst * .045, .11)) discard; torn_ = smoothstep(uLost + .10, uLost, when) * .6 + smoothstep(.10, .0, rimm) * max(smoothstep(uLost + .25, uLost, when), min(uBurst * .5, .8)); }
    float w = max(fwidth(edge) * .8, .002), cover = smoothstep(-w, w, edge); vec3 m = normalize(n - normalMatrix * (mp - on * dot(mp, on)) * 1.5); wn = iv * m; vec3 wg = iv * n; float nv = max(dot(wn, wv), 0.);
    vec3 mw = world(reflect(-wv, wn), .05 + haste); mw = mw / (1. + max(mw.r, max(mw.g, mw.b)) * .34); vec3 mc = vec3(.90, .89, .94) * mw * mix(.40, 1., ao) * (1. + clamp(cut * 1.2, -.65, .3));
    float film = nv * 3.1 + run * 2.4 + uTime * .05; vec3 rain = .5 + .5 * cos(6.2831 * (film * vec3(.85, 1., 1.18) + vec3(0., .33, .67))); mc *= mix(vec3(1.), .55 + .85 * rain, .26); mc *= mix(.35, 1., smoothstep(0., .05, edge)); // it curves away at its border
    float ng = max(dot(wg, wv), 0.), thick = 1. - ng, fr = .045 + .955 * pow(thick, 4.2);
    // what stands behind is bent by the thickness of the glass, each colour a little differently
    vec2 suv = gl_FragCoord.xy / uScreen, off = n.xy * vec2(1., uScreen.x / uScreen.y) * (.030 + .085 * thick * thick) + cg * .010 + uKink * vec2(.022, -.012) * (.4 + thick); vec3 bent = vec3(texture2D(uBehind, suv - off * .92).r, texture2D(uBehind, suv - off).g, texture2D(uBehind, suv - off * 1.09).b);
    vec3 absorb = exp(-vec3(1.15, 1.45, .55) * (.18 + 2.6 * pow(thick, 1.7) + .5 * (1. - ao))); vec3 g = bent * absorb * (1. + clamp(cut * 1.2, -.55, .6)) + world(reflect(-wv, wg), .02) * fr * 1.25;
    // a few old fractures inside, seen only when one of them turns to the light
    vec3 cid = floor(vR * .16 + 3.), pl = normalize(h33(cid) - .5); float sheet = abs(dot(vR * .16 + 3. - cid - .5, pl)), flash_ = pow(max(dot(pl, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 26.); g += vec3(.9, .85, 1.2) * smoothstep(.16, .0, sheet) * flash_ * 1.3;
    vec3 h1 = normalize(normalize(vec3(-.52, .74, .60)) + wv), h2 = normalize(normalize(vec3(.94, .18, -.30)) + wv); g += (vec3(1.) * min(ggx(max(dot(wg, h1), 0.), .012 + haste), 9.) * .10 + vec3(.6, .7, 1.2) * min(ggx(max(dot(wg, h2), 0.), .02 + haste), 9.) * .10) * uKey * .30 * ao;
    if (uCrack > .001 && !inner) {
      float reach = uCrack * 46., r0 = length(vR - vec3(3., -4., 12.)), grown = smoothstep(reach, reach - 12., r0 + 9. * (vnoise(vR * .2 + 5.) - .5)); vec3 cp = vR * .13 + .5 * (vec3(vnoise(vR * .3 + 60.), vnoise(vR * .3 + 71.), vnoise(vR * .3 + 82.)) - .5); vec2 ck = cells(cp); float seam = ck.y - ck.x, fw2 = fwidth(seam) + .001, line_ = smoothstep(.012 + fw2, .004, seam) * grown * smoothstep(.30, .5, vnoise(vR * .19 + 33.));
      vec3 side_ = h33(floor(cp + .5)) - .5; g *= 1. + grown * .55 * side_.x; g += (vec3(.85, .80, 1.15) * (.35 + 1.6 * uBass.x) + uKey * .10) * line_ * (1. + 2.5 * uHot); g += (vec3(3.2, 1.25, 1.7) * line_ + vec3(1.5, .42, .75) * exp(-seam * 26.) * grown) * uHot * exp(-pow(length(vR.xy - vec2(5.2, -1.4)) / 9., 2.)); mc = mix(mc, vec3(.01, .008, .02), line_ * .85); }
    g += vec3(.80, .62, 1.0) * uKey * .035 * torn_;
    if (inner) { // the head within: a dark bronze that has never been touched
      vec3 dg = dnoise(vR * 2.6) * .022, bn = normalize(n - normalMatrix * (dg - on * dot(dg, on))); float seam_ = 0.;
      if (vR.z > 9.) { vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(0., -1.9); float bag = exp(-pow(length(q / vec2(3.4, 1.7)), 4.)); bn = normalize(mix(bn, normalMatrix * normalize(vec3(q.x * .10 + (vR.x > 0. ? .25 : -.25), .10, 1.)), bag * .62)); ao = mix(ao, 1., bag * .6); }
      if (uShut > .001 && vR.z > 10.) { // the lids: a smooth cover over the carved eye, with the lashes lying in a dark line
        vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L); float ex = q.x / 2.85, arch = max(1. - ex * ex, 0.), up_ = 1.5 * arch + .25, low = -1.45 * arch, sh = clamp(uShut + (vR.x > 0. ? .05 : 0.) * uShut * (1. - uShut) * 2., 0., 1.), edge_ = mix(up_, low, sh), on_ = smoothstep(1.04, .90, abs(ex)) * smoothstep(edge_ - .05, edge_ + .05, q.y) * smoothstep(up_ + .75, up_ - .15, q.y);
        float yy = (q.y - .1) / 1.9; vec3 lid = normalize(vec3(ex * .62 + (vR.x > 0. ? .22 : -.22), yy * .55 - .06, 1.)); bn = normalize(mix(bn, normalMatrix * lid, on_ * .92)); ao = mix(ao, .92, on_); seam_ = smoothstep(.17, .03, abs(q.y - edge_)) * smoothstep(1.02, .85, abs(ex)) * smoothstep(0., .3, uShut); }
      float iris_ = 0., pupil_ = 0., spark_ = 0.;
      if (vR.z > 10.) { // drilled eyes, as the old bronze casters made them: a ring, a deep pupil, and one point of light left standing in it
        vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(vR.x > 0. ? -.10 : .10, .02) - uGaze; float r = length(q), ex = (q.x) / 2.7, sh = clamp(uShut + (vR.x > 0. ? .05 : 0.) * uShut * (1. - uShut) * 2., 0., 1.), lidY = mix(1.05 * (1. - ex * ex), -1.45 * (1. - ex * ex), sh), open_ = smoothstep(lidY + .04, lidY - .10, q.y) * smoothstep(-1.12, -.92, q.y) * step(r, 1.4) * (1. - smoothstep(.9, 1., uShut));
        iris_ = smoothstep(.13, .03, abs(r - 1.02)) * open_; pupil_ = smoothstep(.56, .40, r) * open_; spark_ = smoothstep(.17, .07, length(q - vec2(-.20, .24))) * open_; }
      vec3 bm = iv * bn; vec3 f0 = mix(vec3(.140, .084, .074), vec3(.178, .110, .099), fbm3(vR * .3)); vec3 br = reflect(-wv, bm); float bf = pow(1. - max(dot(bm, wv), 0.), 5.); if (!gl_FrontFacing) f0 *= .12;
      g = (f0 + (1. - f0) * bf * .6) * (world(br, .30) * .80) * mix(.12, 1., ao * ao) + vec3(.012, .006, .007) * (.4 + .6 * bm.y) * ao; g += f0 * uKey * (pow(max(dot(bm, normalize(normalize(vec3(-.52, .74, .60)) + wv)), 0.), 22.) * .42 + max(dot(bm, normalize(vec3(-.52, .74, .60))), 0.) * .17) * ao;
      g *= (1. - .82 * seam_) * (1. - .60 * iris_) * (1. - .94 * pupil_); g += vec3(.95, .80, 1.05) * spark_;
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner) * (vR.z > -4. ? smoothstep(.85, 1.25, length((vR.xy - vec2(-.2, -.6)) / vec2(5.4, 8.6))) : 1.) * (1. - smoothstep(6.6, 5.6, abs(vR.x + .2)) * smoothstep(-10.5, -9., vR.y) * smoothstep(1., 0., vR.y)); // it runs off her nose and mouth first, and none stands between her lips
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); torn += max(vR.z - 1., 0.) * 1.5; float gone = torn - 1.8 - 5. * (1. - smoothstep(.0, 1., uWhole)); if (gone < 0.) discard; neck_ = smoothstep(0., gl_FrontFacing ? 12. : 3., gone + 3.4 * (vnoise(vR * vec3(1.1, .35, 1.1) + vec3(0., uTime * .5, 0.)) - .5));
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = mix(col, c, uGlass); alpha = neck_;
  }
  // ---- ash: she burns away from the edges in curling flakes; a violet ember runs ahead of the hole
  if (uAsh > .0001) {
    vec2 fl = cells(vR * .34); float order = fbm(vR * .075 + 5.) * .62 + (vnoise(vR * .95 + 40.) - .5) * .09 + fl.x * .10 + (vR.y + 22.) / 51. * .30; float a = uAsh * 1.22 - .08, d = order - a;
    if (d < 0.) discard;
    float ember = exp(-d * 60.), char_ = smoothstep(.16, .02, d); vec3 ashc = vec3(.020, .019, .023) * (.6 + .8 * vnoise(vR * 1.7)); col = mix(col, ashc * (.5 + studio(iv * n, .8) * .8), char_ * .92); alpha = mix(alpha, 1., char_); col += vec3(2.3, 1.0, 2.2) * ember * 1.7;
  }
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  col = mix(col, vec3(1.25, 1.2, 1.35), uDawn * uDawn * .92);
  if (uAlpha < .999 && h31(vec3(gl_FragCoord.xy, 1.)) > uAlpha) discard; // she gathers out of the light grain by grain
  gl_FragColor = vec4(col * alpha, alpha);
}`;

export const worldUniforms = { uHaze: { value: 0 }, uDawn: { value: 0 }, uWorldTime: { value: 0 }, uBack: { value: new THREE.Vector3(0, 0, -1) }, uNight: { value: 0 } };

export function herMaterial(): THREE.ShaderMaterial {
  const n = (value: number): THREE.IUniform => ({ value });
  return new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { ...worldUniforms, uSoft: n(1), uMagnet: n(0), uGlass: n(0), uAsh: n(0), uMetal: n(0), uTime: n(0), uFlash: n(0), uAlpha: n(1), uCarved: n(0.5), uGaze: { value: new THREE.Vector2() }, uCarve: { value: null }, uInner: n(0), uSeen: n(1), uField: n(0), uBreath: n(1), uPixel: n(.001), uMouth: n(0), uLift: n(0), uTurn: { value: new THREE.Vector2() }, uLid: n(0), uShut: n(0), uShear: n(0), uLost: n(0), uBurst: n(0), uKink: n(0), uHot: n(0), uWhole: n(1), uCrack: n(0), uBass: { value: new THREE.Vector4() }, uPush: { value: [0, 0, 0, 0] }, uHold: { value: new THREE.Vector4(0, 0, 0, 1) }, uDraw: { value: new THREE.Vector3() }, uDent: { value: Array.from({ length: 40 }, () => new THREE.Vector4()) }, uPeak: { value: new THREE.Vector3(0, -99, 0) }, uBehind: { value: null }, uScreen: { value: new THREE.Vector2(1, 1) },
      uHandLight: { value: new THREE.Vector3(0, 0, 60) }, uHandColor: { value: new THREE.Color(0, 0, 0) }, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uFill: { value: new THREE.Color(0.9, 1.0, 2.6) }, uForestDim: { value: new THREE.Color(1, 1, 1) } }, // prettier-ignore
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
}
