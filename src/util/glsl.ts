/** Shader pieces that several materials share. */
export const NOISE = /* glsl */ `
float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + 1.), f.x), f.y), f.z); }
// the same noise with its slope in yzw, both from one look at the eight corners. The slope is taken in her own space, so that relief has no pixel steps in it
vec4 noised(vec3 p) { vec3 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.), du = 30. * f * f * (f * (f - 2.) + 1.);
  float a = h31(i), b = h31(i + vec3(1,0,0)), c = h31(i + vec3(0,1,0)), d = h31(i + vec3(1,1,0)), e = h31(i + vec3(0,0,1)), g = h31(i + vec3(1,0,1)), h = h31(i + vec3(0,1,1)), k = h31(i + 1.);
  float x = b - a, y = c - a, z = e - a, xy = a - b - c + d, yz = a - c - e + h, zx = a - b - e + g, w = -a + b + c - d + e - g - h + k;
  return vec4(a + x * u.x + y * u.y + z * u.z + xy * u.x * u.y + yz * u.y * u.z + zx * u.z * u.x + w * u.x * u.y * u.z, du * vec3(x + xy * u.y + zx * u.z + w * u.y * u.z, y + yz * u.z + xy * u.x + w * u.z * u.x, z + zx * u.x + yz * u.y + w * u.x * u.y)); }
vec3 dnoise(vec3 p) { return noised(p).yzw; }
vec4 fbm3d(vec3 p) { vec4 a = noised(p), b = noised(p * 2.03 + 11.7), c = noised(p * 4.1 + 23.); return vec4(.54 * a.x + .28 * b.x + .15 * c.x, .54 * a.yzw + .5684 * b.yzw + .615 * c.yzw); }
float fbm3(vec3 p) { return .54 * vnoise(p) + .28 * vnoise(p * 2.03 + 11.7) + .15 * vnoise(p * 4.1 + 23.); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= .5; } return s; }
`;

/**
 * The world behind the glass: a lavender haze lit from above, darker below, with a slow drift. Drawn on the sky and also refracted
 * and mirrored by everything that shines, so that all of it agrees. uHaze 0 is the night of the forest, 1 the haze.
 */
export const WORLD = /* glsl */ `
uniform float uHaze, uWorldTime; uniform sampler2D uAir; uniform vec3 uBack; // the way from her to the light behind her
vec3 studio(vec3 d, float r) { // soft lights in a dark violet room
  float s = .02 + r * .55; vec3 c = mix(vec3(.010, .008, .026), vec3(.10, .08, .22), smoothstep(-.6, .9, d.y)) * (1. + r);
  float top = smoothstep(.62 - s, .62 + s, d.y) * smoothstep(-.75 - s, -.2 + s, d.z + .55); c += vec3(3.4, 3.1, 4.6) * top;
  float left = smoothstep(.55 + s, .28 - s, abs(d.y - .12)) * smoothstep(.80 - s, .90 + s, -d.x); c += vec3(1.25, .75, 2.9) * left;
  float right = smoothstep(.62 + s, .40 - s, abs(d.y - .05)) * smoothstep(.86 - s, .93 + s, d.x + d.z * .12); c += vec3(1.0, 1.7, 3.2) * right;
  float strip = smoothstep(.055 + s, .030 - s * .3, abs(d.x - .34)) * smoothstep(.75, .55, abs(d.y - .1)) * smoothstep(.1, .5, d.z); c += vec3(2.6, 2.3, 3.4) * strip * (1. - r);
  return c;
}
vec4 air_(vec3 d) { return texture2D(uAir, vec2(atan(d.x, -d.z + 1e-6) * .15915494 + .5, asin(clamp(d.y, -1., 1.)) * .31830989 + .5)); } // painted by stage/air.ts
vec3 haze(vec3 d) { return air_(d).rgb; }
vec3 world(vec3 d, float r) { vec3 night = studio(d, r); vec3 day = haze(d) + studio(d, r) * .28; return mix(night, day, uHaze); }
`;

/** How that haze is painted, by direction. */
export const HAZE = /* glsl */ `
vec3 paint(vec3 d) { // backlit: hot behind her, deep violet at the edge of the picture
  float k = max(dot(d, uBack), 0.), a = atan(d.x, -d.z + 1e-4);
  float veil = fbm(d * vec3(2.1, 1.2, 2.1) + vec3(0., -uWorldTime * .025, uWorldTime * .012) + .8 * fbm(d * 3.3 + 7.)); float smoke = .45 + 1.1 * smoothstep(.28, .74, veil);
  vec3 c = vec3(.016, .010, .050) + vec3(.075, .046, .190) * smoothstep(-.7, .9, d.y) * smoke;
  c += (vec3(.17, .115, .36) * pow(k, 4.) + vec3(.34, .26, .58) * pow(k, 16.) + vec3(.40, .34, .52) * pow(k, 70.)) * (.62 + .38 * smoke);
  float shaft = .5 + .5 * sin(a * 9. + sin(a * 4. + uWorldTime * .05) * 2.); c += vec3(.40, .31, .66) * pow(shaft, 3.) * smoothstep(.05, .95, d.y) * (.35 + .65 * k);
  return c;
}
`;
