/** Shader pieces that several materials share. */
export const NOISE = /* glsl */ `
float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + 1.), f.x), f.y), f.z); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
`;

/**
 * The world behind the glass: a lavender haze lit from above, darker below, with a slow drift. Drawn on the sky and also refracted
 * and mirrored by everything that shines, so that all of it agrees. uHaze 0 is the night of the forest, 1 the haze, uDawn whitens it.
 */
export const WORLD = /* glsl */ `
uniform float uHaze, uDawn, uWorldTime; uniform vec4 uHalo; // halo: tilt, radius angle, strength, thickness
vec3 studio(vec3 d, float r) { // soft lights in a dark violet room
  float s = .02 + r * .55; vec3 c = mix(vec3(.010, .008, .026), vec3(.10, .08, .22), smoothstep(-.6, .9, d.y)) * (1. + r);
  float top = smoothstep(.62 - s, .62 + s, d.y) * smoothstep(-.75 - s, -.2 + s, d.z + .55); c += vec3(3.4, 3.1, 4.6) * top;
  float left = smoothstep(.55 + s, .28 - s, abs(d.y - .12)) * smoothstep(.80 - s, .90 + s, -d.x); c += vec3(1.25, .75, 2.9) * left;
  float right = smoothstep(.62 + s, .40 - s, abs(d.y - .05)) * smoothstep(.86 - s, .93 + s, d.x + d.z * .12); c += vec3(1.0, 1.7, 3.2) * right;
  float strip = smoothstep(.055 + s, .030 - s * .3, abs(d.x - .34)) * smoothstep(.75, .55, abs(d.y - .1)) * smoothstep(.1, .5, d.z); c += vec3(2.6, 2.3, 3.4) * strip * (1. - r);
  return c;
}
vec3 haze(vec3 d) {
  float up = d.y * .5 + .5; vec3 low = vec3(.052, .036, .115), mid = vec3(.29, .218, .485), hi = vec3(1.02, .88, 1.28);
  vec3 c = mix(mix(low, mid, smoothstep(.10, .58, up)), hi, smoothstep(.50, 1.04, up));
  float a = atan(d.x, -d.z + 1e-4), shaft = .5 + .5 * sin(a * 7. + sin(a * 3. + uWorldTime * .05) * 2.); shaft *= .5 + .5 * sin(a * 17. - uWorldTime * .07);
  c *= 1. + .85 * (shaft - .22) * smoothstep(-.10, .75, d.y) * smoothstep(1.02, .6, d.y);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); c *= .52 + 1.02 * smoothstep(.28, .74, veil); c += vec3(.10, .05, .20) * smoothstep(.55, .8, veil);
  return max(c, 0.);
}
vec3 world(vec3 d, float r) { vec3 night = studio(d, r); vec3 day = haze(d) + studio(d, r) * .28; return mix(mix(night, day, uHaze), vec3(1.25, 1.2, 1.35), uDawn); }
`;
