/**
 * What she is made of. One material walks through the ages: magnetic ore, rubber, glass with metal running over it.
 * Each is a full answer to the same light, and the show blends from one to the next.
 */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";

const vertex = /* glsl */ `
uniform vec4 uLaced[6], uOut[6];
attribute vec3 aRest; attribute vec4 aInfo;
attribute float aShard; uniform highp sampler2D uPieces; varying vec2 vShard; uniform float uLid, uTime, uPixel;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI;
${NOISE}
void main() {
  vO = normal; vec3 p = position; vR = aRest; vI = aInfo;
  float bust_ = step(.5, aInfo.z * 5.1) * step(aInfo.z * 5.1, 1.5);
  vec3 nn = normal;
  if (AGE == 0 && bust_ > .5 && aRest.z > 6.) { // the upper lid comes down over the eyeball, and the brow goes a little with it
    float sd = aRest.x > -.4 ? 1. : 0., ex = (aRest.x - mix(-4.35, 3.55, sd)) / 1.55, H = max(1. - pow(abs(ex), 2.8), 0.), yy = aRest.y - (1. - sd) * .07, w = smoothstep(20.12, 20.55, yy) * (1. - smoothstep(21.05, 22.9, yy)) * H; p.y -= 1.09 * uLid * w; p.z += .90 * uLid * w; nn = normalize(nn + vec3(0., -.35, 0.) * uLid * w); }
#if AGE == 1
  for (int i = 0; i < 6; i++) { if (uLaced[i].w < .01) continue; vec3 r = p - uLaced[i].xyz; float s = dot(r, uOut[i].xyz); r -= s * uOut[i].xyz; float l = length(r); if (l > 14. || s < -9.) continue; // a root is laced round it here: thin under the coil, round beyond it
    float waist = exp(-s * s / (s < 0. ? 15. : 6.)), knob = smoothstep(1.5, 3.4, s), want = mix(l, min(l, uOut[i].w * (.72 + .28 * smoothstep(0., 6., l))), waist * uLaced[i].w * smoothstep(14., 9., l)); want = mix(want, want * 1.10 + .5 * smoothstep(0., .8, l), knob * uLaced[i].w); p += r * (want / max(l, 1e-3) - 1.); }
#endif
  if (AGE == 2) { int k = int(aShard + .5); vec4 T = texelFetch(uPieces, ivec2(0, k), 0), Q = texelFetch(uPieces, ivec2(1, k), 0); p += 2. * cross(Q.xyz, cross(Q.xyz, p) + Q.w * p) + T.xyz; nn += 2. * cross(Q.xyz, cross(Q.xyz, nn) + Q.w * nn); vShard = vec2(aShard, T.w); } // every piece where physics/shell.ts has put it
  float dist = length((viewMatrix * modelMatrix * vec4(p, 1.)).xyz); if (abs(aInfo.z * 5.1 - 3.) < .45) p += normal * max(0., dist * uPixel * .75 - .17); // rings never get thinner than the picture can hold
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vWN = normalize(mat3(modelMatrix) * nn);
  vec4 mv = viewMatrix * w; vP = mv.xyz; vN = normalMatrix * nn;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform float uSeam, uSea; uniform vec2 uRange;
const vec2 EYE_L = vec2(-6.2, 9.15), EYE_R = vec2(5.85, 8.75);
uniform vec4 uBass; uniform highp sampler2D uMap; varying vec2 vShard; uniform float uHeat, uShut, uLid, uCrack, uWhole; uniform float uMetal, uTime, uFlash, uAlpha, uCarved, uInner, uSeen, uField; uniform vec3 uHandLight; uniform vec2 uGaze; uniform vec3 uHandColor, uKey, uFill, uForestDim;
centroid varying vec3 vN, vP, vR, vW, vWN, vO; centroid varying vec4 vI; uniform float uWarm, uDusk, uSplit, uVein; uniform sampler2D uCap, uGrain, uCarve, uBehind, uSkin; uniform vec2 uScreen; uniform mat3 normalMatrix;
${NOISE}
${WORLD}
const float PI = 3.14159265;
vec3 bumpN(vec3 n, vec3 p, float h, float k) { vec3 dx = dFdx(p), dy = dFdy(p); float a = dFdx(h), b = dFdy(h); vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (a * r1 + b * r2); return normalize(abs(det) * n - k * g); }
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
void main() {
  float part = floor(vI.z * 5.1 + .5); bool pendant = part == 5., metal = part == 3. || pendant, eye = part == 2., inner = AGE == 3, bust = part == 1.;
  vec3 n = normalize(vN), v = normalize(-vP); if (!gl_FrontFacing) n = -n;
  // the carving lies on the front of the mask, like a drawing projected from the lens
  vec3 on = normalize(vO), cv = texture2D(uCarve, vec2((vR.x + 16.) / 32., (vR.y + 24.5) / 54.)).rgb; float cw = step(part, .5) * smoothstep(.12, .45, on.z), cut = (cv.b - .62) * cw, stud = cw * smoothstep(.70, .80, cv.b) * step(vR.y, -5.) * step(4.2, abs(vR.x + .42)); vec2 cg = (cv.rg - .5) / .085 * cw;
  vec3 cn = vec3(cg, 0.); n = normalize(n - normalMatrix * (cn - on * dot(cn, on)) * uCarved);
  float px = length(fwidth(vR)); vec3 nw = fwidth(n); float haste = min(dot(nw, nw) * .55, .20); /* where the surface turns within a pixel it is rougher, or it would sparkle */ float ao = mix(1., vI.x, .92), crease = mix(1., vI.y, .85);
  if (AGE == 0 && bust) { vec2 le = (vR.xy - vec2(vR.x > -.4 ? 3.55 : -4.35, 20.4)) / vec2(2.1, 1.7); float lit_ = smoothstep(.55, .95, uLid) * smoothstep(1., .7, length(le)) * step(6., vR.z); ao = mix(ao, .95, lit_); crease = mix(crease, .95 - .55 * smoothstep(20.95, 20.55, vR.y) * step(20.1, vR.y), lit_); }
  if (part == 4.) {
      // the casting is broken off at the neck
      float torn = vR.y + 14.5 + 4.5 * fbm3(vR * .28) + 1.2 * vnoise(vR * 1.3); torn += max(vR.z - 1., 0.) * 1.5; float cut_ = torn - 1.8 - 5. * (1. - smoothstep(.0, 1., uWhole)); if (cut_ < 0.) discard;
    }
  vec3 toW = vec3(0.); vec3 wn, wv = normalize(cameraPosition - vW);
  mat3 iv = transpose(mat3(viewMatrix));
  vec3 col = vec3(0.); float alpha = 1.;
  // ---- ore: a block of magnetite, cut into her shape. Crystal faces catch the light one by one; only the eyes are not stone
#if AGE == 0
  {
    vec3 wg = iv * n, c = vec3(0.), L1 = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), L3 = normalize(vec3(-.88, .02, -.40)); float fine = 1. - smoothstep(.05, .24, px), mid = 1. - smoothstep(.25, .9, px);
    // the octahedra it is grown from: every cell of the crystal has its own flat face
    vec3 gp = vR * 1.05 + .5 * dnoise(vR * .7) * .4, gi = floor(gp), gf = fract(gp), gid = vec3(0.); float g1 = 9., g2 = 9.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(gi + g) - gf; float d = dot(r, r); if (d < g1) { g2 = g1; g1 = d; gid = gi + g; } else if (d < g2) g2 = d; }
    float broken = smoothstep(.40, .62, fbm(vR * .17 + 2.)), seam = smoothstep(.0, .10, sqrt(g2) - sqrt(g1)); vec3 face = h33(gid + 3.) - .5; // where the skin of the block has come off, the crystals show
    vec3 dg = face * .62 * broken * mid + dnoise(vR * 1.5) * .10 * mid + dnoise(vR * 6.) * .10 * fine + dnoise(vR * 17.) * .05 * fine; vec3 m = normalize(n - normalMatrix * (dg - on * dot(dg, on))); wn = iv * m;
    float grain = vnoise(vR * 9.) * .5 + vnoise(vR * 23.) * .5, tone = h31(gid + 9.), rough = mix(.60, mix(.26, .44, tone), broken), a = min(rough * rough + haste, 1.);
    vec3 base = mix(vec3(.0052, .0050, .0062), vec3(.0118, .0112, .0135), grain) * mix(.30, 1., crease) * (1. + clamp(cut * 1.7, -.85, .6)) * mix(1., .55 + .45 * seam, broken), f0 = mix(vec3(.034, .033, .039), vec3(.19, .185, .215) * (.6 + .8 * tone), broken) * mix(.35, 1., crease);
    float rust = smoothstep(.55, .78, fbm(vR * .31 + 17.)) * (1. - broken) * smoothstep(1., .6, vI.y + .25); base = mix(base, vec3(.050, .020, .013) * (.5 + grain), rust * .55); // old weather in the hollows
    for (int i = 0; i < 3; i++) { vec3 L = i == 0 ? L1 : i == 1 ? L2 : L3, lc = i == 0 ? uKey : i == 1 ? uFill * 1.9 : uFill * 1.3, h = normalize(L + wv); float nl = max(dot(wn, L), 0.); c += (base + f0 * min(ggx(max(dot(wn, h), 0.), a), 5.) * .15) * lc * nl * ao * (i == 0 ? smoothstep(.1, .8, ao) : 1.); }
    float fr = pow(1. - max(dot(wn, wv), 0.), 5.); c += (f0 + (1. - f0) * fr * .5) * studio(reflect(-wv, wn), rough) * .13 * ao * crease + base * mix(vec3(.03, .025, .07), vec3(.22, .18, .36), wn.y * .5 + .5) * ao;
    vec3 hl = uHandLight - vW; float hd = length(hl); hl /= hd; c += (base * max(dot(wn, hl), 0.) * 1.6 + f0 * min(ggx(max(dot(wn, normalize(hl + wv)), 0.), a), 5.) * .12) * uHandColor / (1. + hd * hd * .0009) * ao;
    // what holds the iron glows a little in the cuts, and swells with the drums
    c += mix(vec3(.060, .034, .190), vec3(.42, .035, .060), uHeat) * smoothstep(.05, .34, -cut) * (.10 + .9 * uField) * (.6 + .4 * sin(uTime * 1.4 - length(vR - vec3(-.4, 3.4, 10.)) * .35)) * ao;
    if (eye) { // a wet dark eye that follows the light in the visitor's hand
      float sd = vR.x > -.4 ? 1. : 0.; vec2 e0 = vec2(mix(-4.35, 3.55, sd), 20.47 + (1. - sd) * .07), q = (vR.xy - e0 - uGaze * .75) / .60; float rr = length(q), an2 = atan(q.y, q.x), iris = smoothstep(1.02, .92, rr), pupil = smoothstep(.44, .36, rr), ray = .45 + .55 * vnoise(vec3(an2 * 9., rr * 2.2, 2.)) + .3 * vnoise(vec3(an2 * 22., rr * 5., 7.));
      float exx = (vR.x - e0.x) / 1.5; vec3 white = mix(vec3(.060, .050, .056), vec3(.050, .018, .020), smoothstep(.45, 1., abs(exx)) * .8); vec3 ir = mix(vec3(.0035, .0018, .0040), vec3(.022, .010, .028), smoothstep(1., .5, rr) * ray); ir += vec3(.020, .011, .022) * smoothstep(.0, .9, -q.y) * ray * step(.4, rr) * smoothstep(1., .8, rr); vec3 e = mix(mix(white, ir, iris), vec3(.0008), pupil); e *= mix(1., .30, smoothstep(.80, 1., rr) * iris);
      float lidY = 20.99 + (1. - sd) * .07 - 1.10 * uLid * max(1. - pow(abs(exx), 4.), .4), shade = mix(.22, 1., smoothstep(.0, .42, lidY - vR.y)) * mix(.35, 1., smoothstep(1.02, .72, abs(exx)));
      vec3 en = normalize(wg); c = e * (uKey * (max(dot(en, L1), 0.) * .55 + .22) + uFill * .22 + uHandColor * .3) * shade; c += studio(reflect(-wv, en), .02) * (.010 + .5 * pow(1. - max(dot(en, wv), 0.), 5.)) * .30 * shade + uKey * (smoothstep(.20, .11, length(q - vec2(-.36, .34))) * .50 + smoothstep(.12, .05, length(q - vec2(.34, -.38))) * .07) * smoothstep(.02, .10, lidY - vR.y) + uKey * .012 * smoothstep(.10, .02, abs(vR.y - 19.98 - .06 * exx * exx)); }
    if (metal) { vec3 hg = dnoise(vR * .9) * (pendant ? .30 : .12), mm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))); float mr = sqrt(.12 + haste); c = (pendant ? vec3(.44, .40, .47) : vec3(.26, .24, .29)) * studio(reflect(-wv, mm), mr) * (pendant ? .60 : .34) * ao + vec3(.03, .027, .035) * uKey * max(dot(mm, L1), 0.) * ao; }
    col += c * uForestDim;
  }
#endif
  // ---- rubber, as in the first release: dark plum, painted by the light that a photographed ball of it caught
#if AGE == 1
  {
    vec3 an = abs(vO) / (abs(vO.x) + abs(vO.y) + abs(vO.z) + 1e-4), x = normalize(vec3(v.z, 0., -v.x)), y = cross(v, x); float h = texture2D(uGrain, vR.yz * .24).r * an.x + texture2D(uGrain, vR.xz * .24).r * an.y + texture2D(uGrain, vR.xy * .24).r * an.z;
    vec3 c = texture2D(uCap, vec2(dot(x, n), dot(y, n)) * .495 + .5 + (h - .5) * .13).rgb * 1.55 * (.72 + .56 * h) * mix(.55, 1., crease) * (1. + clamp(cut, -.5, .3)); c = c / (1. + .16 * c * c * c) * .97; { float l = dot(c, vec3(.30, .45, .25)), hi = smoothstep(.10, .55, l); c = mix(vec3(1.34, .36, .56), vec3(1.34, .86, .80), hi) * l * mix(.78, 1.15, hi); } /* dyed: garnet in the depth, rose where the light lies */ c = min(c, .84);
    c = (1.7 * c - .5 + sqrt((.5 - 1.7 * c) * (.5 - 1.7 * c) + 1.488 * c * (1. - c))) / (12.4 * (1. - c)); // so that the print shows these very colours
    c *= 1. + .45 * uField; c += vec3(1.7, .62, 1.10) * uField * smoothstep(.03, .32, -cut) * (.55 + .45 * sin(vR.y * .32 - uTime * 3.2)); /* she has seen the light: it wells up in the cuts */
    col += c;
  }
#endif
  // ---- glass, with liquid metal creeping over it
#if AGE > 1
  {
    vec3 mp = vec3(0.); float edge = 0., run = 0.;
    { // the metal is a height: its slope is taken in her space, and its border is as wide as a pixel
      vec4 sw = fbm3d(vR * .11 + vec3(0., -uTime * .045, uTime * .02)); vec3 ds = sw.yzw * .11; const vec3 K = vec3(.20, .085, .20);
      vec4 rn = fbm3d(vR * K + vec3(3., uTime * .09, 0.) + sw.x * 1.4); vec3 dr = rn.yzw * K + dot(rn.yzw, vec3(1.)) * 1.4 * ds;
      run = rn.x; edge = run + (sw.x - .5) * .35 - mix(.86, .30, uMetal); float k = clamp((edge + .01) / .095, 0., 1.); mp = .55 * 6. * k * (1. - k) / .095 * (dr + .35 * ds) + 1.5 * dr; }
    float torn_ = 0., rift = 9.;
    if (AGE == 2 && uSplit > .5) { // the triangle belongs to several pieces: here it is cut along the line where they meet
      int k = int(vShard.x + .5); vec3 x = vR + 1.1 * (vec3(vnoise(vR * .55 + 60.), vnoise(vR * .55 + 71.), vnoise(vR * .55 + 82.)) - .5) + .35 * (vec3(vnoise(vR * 2.1 + 60.), vnoise(vR * 2.1 + 71.), vnoise(vR * 2.1 + 82.)) - .5); vec3 s0 = texelFetch(uMap, ivec2(0, k), 0).xyz;
      for (int i = 1; i <= 12; i++) { vec4 s1 = texelFetch(uMap, ivec2(i, k), 0); if (s1.w < -.5) break; vec3 d = s1.xyz - s0; float b = dot((s0 + s1.xyz) * .5 - x, d) / length(d); if (b < 0.) discard; if (s1.w > .5 || vShard.y > .5) rift = min(rift, b); }
      if (rift < .035) discard; torn_ = smoothstep(.42, .0, rift); }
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
      float reach = uCrack * 46., r0 = length(vR - vec3(3., -4., 12.)), grown = smoothstep(reach, reach - 12., r0 + 9. * (vnoise(vR * .2 + 5.) - .5)); vec3 cp = vR * .13 + .5 * (vec3(vnoise(vR * .3 + 60.), vnoise(vR * .3 + 71.), vnoise(vR * .3 + 82.)) - .5); vec2 ck = cells(cp); float seam = AGE == 2 ? rift * .10 : ck.y - ck.x, fw2 = fwidth(seam) + .001, line_ = smoothstep(.012 + fw2, .004, seam) * grown * 1.;
      vec3 side_ = h33(floor(cp + .5)) - .5; g *= 1. + grown * .55 * side_.x * (1. - smoothstep(0., 3., rift)); g += (vec3(.85, .80, 1.15) * (.35 + 1.6 * uBass.x) + uKey * .10) * line_; mc = mix(mc, vec3(.01, .008, .02), line_ * .85); }
    g += vec3(.80, .62, 1.0) * uKey * .035 * torn_;
    if (inner) { // the head within: the skin of the first release, seen from the front; at the sides it goes over into plain skin
      vec2 fp = vR.xy, e0 = fp - (vR.x > 0. ? vec2(5.22, 8.38) : vec2(-6.07, 8.84)); fp -= vec2(1.6, 1.3) * uGaze * smoothstep(1., .32, length(e0 / vec2(2.5, 1.5))) * step(8., vR.z); // the eyes turn in their lids
      vec4 st = texture2D(uSkin, vec2((fp.x + 14.) / 28., (fp.y + 20.) / 40.)); float front = smoothstep(.02, .30, on.z) * step(1., vR.z); vec3 sk = pow(mix(vec3(.435, .318, .247), st.rgb, front * st.a), vec3(2.2)); sk *= mix(.86 + .28 * vnoise(vR * 1.3), 1., front * st.a);
      float white = smoothstep(1., .75, length(e0 / vec2(2.3, .95))) * front, lips = smoothstep(1., .7, length((vR.xy - vec2(-1.2, -2.9)) / vec2(4.1, 1.9))) * front;
      vec3 dg = dnoise(vR * 2.6) * .022 + dnoise(vR * 9.) * .012, bn = normalize(n - normalMatrix * (dg - on * dot(dg, on)));
      float bag = 0.; if (vR.z > 9.) { vec2 q = vR.xy - (vR.x > 0. ? EYE_R : EYE_L) - vec2(0., -1.9); bag = exp(-pow(length(q / vec2(3.4, 1.7)), 4.)); bn = normalize(mix(bn, normalMatrix * normalize(vec3(q.x * .10 + (vR.x > 0. ? .25 : -.25), .10, 1.)), bag * .62)); ao = mix(ao, 1., bag * .6); }
      if (white > 0.) { bn = normalize(mix(bn, normalMatrix * normalize(vec3(e0.x * .22, e0.y * .30, 1.)), white * .9)); ao = mix(ao, .9, white); }
      vec3 bm = iv * bn, K = normalize(vec3(-.52, .74, .60)), warm_ = mix(vec3(1.), vec3(1.12, .74, .62), uWarm); if (!gl_FrontFacing) sk *= .12;
      vec3 amb = world(bm, .9), key = uKey; amb = mix(vec3(dot(amb, vec3(.33))), amb, .55); key = mix(vec3(dot(key, vec3(.33))), key, .55); // her skin stays brown in violet light
      float nl = dot(bm, K), shade = mix(.16, 1., ao * ao); vec3 wrap = clamp((vec3(nl) + vec3(.42, .22, .16)) / vec3(1.42, 1.22, 1.16), 0., 1.); // the light goes a little way under it, the red the furthest
      g = pow(sk, vec3(1.22)) * (amb * .40 + key * (wrap * wrap * .34 + .012)) * shade * warm_;
      float bf = pow(1. - max(dot(bm, wv), 0.), 5.), ro = mix(mix(.40, .26, lips), .06, white), sp = min(ggx(max(dot(bm, normalize(K + wv)), 0.), ro * ro + haste), 12.); g += (.028 + .5 * bf) * (world(reflect(-wv, bm), ro) * mix(.42, .30, white) + key * sp * .16 * step(0., nl)) * mix(.2, 1., ao * ao) * (1. - .8 * bag * (1. - white)) * warm_;
      g += vec3(.9, .85, 1.) * white * smoothstep(.17, .07, length(e0 - vec2(-.28, .34) - uGaze * .4)) * .8;
      { float low = smoothstep(-6.5, -14., vR.y); g *= mix(1., mix(1., .10, low), uDusk); } // among the roots the neck goes down into the shade, with a clean edge
      cover *= step(.001, uInner) * smoothstep(0., .4, uInner) * (vR.z > -4. ? smoothstep(.85, 1.25, length((vR.xy - vec2(-.2, -.6)) / vec2(5.4, 8.6))) : 1.) * (1. - smoothstep(6.6, 5.6, abs(vR.x + .2)) * smoothstep(-10.5, -9., vR.y) * smoothstep(1., 0., vR.y)); // it runs off her nose and mouth first, and none stands between her lips
    }
    if (metal || eye) { cover = 1.; vec3 hg = dnoise(vR * .8) * .30; vec3 hm = iv * normalize(n - normalMatrix * (hg - on * dot(hg, on))), wm = world(reflect(-wv, hm), .06 + haste); mc = vec3(.80, .74, .84) * wm / (1. + wm.b * .30) * mix(.25, 1., ao * vI.y); if (eye) mc *= .5; }
    vec3 c = mix(g, mc, cover); vec3 hl = uHandLight - vW; float hd = length(hl); c += uHandColor * (ggx(max(dot(wn, normalize(hl / hd + wv)), 0.), .16) * .030 + .05) / (1. + hd * hd * .0012);
    col = c;
  }
#endif
  { float vein = 1. - smoothstep(.0, .016, abs(fbm3(vR * .30 + 1.5 * vec3(vnoise(vR * .33 + 5.), vnoise(vR * .33 + 17.), vnoise(vR * .33 + 29.)) + 7.) - .47)); col += vec3(1.5, .95, 3.) * vein * uVein; }
#ifdef RANGE
  col += vec3(1.5, 1.0, 3.0) * exp(-abs(vW.y - uSea) * 1.1) * 1.3; // where she and her image touch
  { float x = vR.x + 1.5 * (vnoise(vR * vec3(.5, .55, .5)) - .5) + .5 * (vnoise(vR * 2.2) - .5), e = min(x - uRange.x, uRange.y - x); if (e < 0.) discard; col += vec3(1.7, 1.05, 3.4) * uSeam * exp(-e * 5.); if (!gl_FrontFacing) col = mix(col, vec3(.018, .009, .045), .9) + vec3(.5, .25, 1.1) * exp(-e * 1.6) * uSeam; }
#endif
  col += uFlash * vec3(.9, .82, 1.2) * (.25 + pow(1. - max(dot(n, v), 0.), 2.));
  
  if (uAlpha < .999 && h31(vec3(gl_FragCoord.xy, 1.)) > uAlpha) discard; // she gathers out of the light grain by grain
  gl_FragColor = vec4(col * alpha, alpha);
}`;

export const worldUniforms = { uAir: { value: null as THREE.Texture | null }, uHaze: { value: 0 }, uWorldTime: { value: 0 }, uBack: { value: new THREE.Vector3(0, 0, -1) }, uNight: { value: 0 } };

function herUniforms(): Record<string, THREE.IUniform> {
  const n = (value: number): THREE.IUniform => ({ value });
  return { ...worldUniforms, uMetal: n(0), uTime: n(0), uFlash: n(0), uAlpha: n(1), uCarved: n(0.5), uGaze: { value: new THREE.Vector2() }, uCarve: { value: null }, uSkin: { value: null }, uInner: n(0), uSeen: n(1), uField: n(0), uPixel: n(.001), uLid: n(0), uShut: n(0), uHeat: n(0), uPieces: { value: null }, uMap: { value: null }, uWhole: n(1), uCap: { value: null }, uWarm: n(0), uDusk: n(0), uVein: n(0), uSplit: n(1), uSeam: n(0), uSea: n(-999), uLaced: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uOut: { value: Array.from({ length: 6 }, () => new THREE.Vector4(1, 0, 0, 2)) }, uGrain: { value: null }, uCrack: n(0), uBass: { value: new THREE.Vector4() }, uBehind: { value: null }, uScreen: { value: new THREE.Vector2(1, 1) },
      uHandLight: { value: new THREE.Vector3(0, 0, 60) }, uHandColor: { value: new THREE.Color(0, 0, 0) }, uKey: { value: new THREE.Color(3.1, 2.7, 4.6) }, uFill: { value: new THREE.Color(0.9, 1.0, 2.6) }, uForestDim: { value: new THREE.Color(1, 1, 1) } }; // prettier-ignore
}
/** What she can be made of. Each is a program of its own; all of them share what they are told. */
export const ORE = 0, RUBBER = 1, GLASS = 2, HEAD = 3; // prettier-ignore
export function herMaterials(...ages: number[]): THREE.ShaderMaterial[] { return make(ages, herUniforms()); } // prettier-ignore
/** For a head of which each has a part. */
export function rangeMaterials(like: THREE.ShaderMaterial, ...ages: number[]): THREE.ShaderMaterial[] { return ages.map((a) => make([a], { ...like.uniforms, uRange: { value: new THREE.Vector2() } }, { RANGE: 1 })[0]); } // prettier-ignore
/** Clears the depth of whatever stands behind her outline. */
export function veilMaterial(like: THREE.ShaderMaterial): THREE.ShaderMaterial { return new THREE.ShaderMaterial({ defines: { AGE: RUBBER }, uniforms: like.uniforms, transparent: true, colorWrite: false, depthFunc: THREE.AlwaysDepth, side: THREE.DoubleSide, vertexShader: vertex.replace(/}\s*$/, ` gl_Position.z = gl_Position.w * .999999; }`), fragmentShader: `void main() { gl_FragColor = vec4(0.); }` }); } // prettier-ignore
function make(ages: number[], uniforms: Record<string, THREE.IUniform>, more = {}): THREE.ShaderMaterial[] {
  return ages.map((AGE) => new THREE.ShaderMaterial({
    defines: { AGE, ...more },
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, // prettier-ignore
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  }));
}
