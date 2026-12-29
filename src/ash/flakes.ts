/** Curled flakes that come off a burning body. They are born where the material in her/material.ts burns through, by the same order. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";

export class Flakes {
  readonly mesh: THREE.InstancedMesh;
  readonly uniforms = { ...worldUniforms, uAsh: { value: 0 }, uTime: { value: 0 }, uSpan: { value: 6 }, uShow: { value: 1 }, uSize: { value: 1 } };
  constructor(from: THREE.BufferGeometry, count: number) {
    const g = new THREE.PlaneGeometry(1, 1, 5, 4), rest = from.attributes.aRest as THREE.BufferAttribute, nor = from.attributes.normal as THREE.BufferAttribute; // prettier-ignore
    const R = new Float32Array(count * 3), N = new Float32Array(count * 3), S = new Float32Array(count * 4); // prettier-ignore
    for (let i = 0; i < count; i++) { const v = Math.floor(((i + 0.5) / count) * rest.count + 977 * i) % rest.count; for (let k = 0; k < 3; k++) { R[i * 3 + k] = rest.array[v * 3 + k]; N[i * 3 + k] = nor.array[v * 3 + k]; } for (let k = 0; k < 4; k++) S[i * 4 + k] = ((i * [0.7548777, 0.5698403, 0.3819660, 0.6180340][k]) % 1); } // prettier-ignore
    g.setAttribute("aFrom", new THREE.InstancedBufferAttribute(R, 3)); g.setAttribute("aOut", new THREE.InstancedBufferAttribute(N, 3)); g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(S, 4)); // prettier-ignore
    const material = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: this.uniforms,
      vertexShader: /* glsl */ `attribute vec3 aFrom, aOut; attribute vec4 aSeed; uniform float uAsh, uTime, uSpan, uSize; varying vec3 vN, vW; varying vec2 vUv; varying float vAge, vK; ${NOISE}
        vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float a = 8.; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 g = vec3(x, y, z), r = g + h33(i + g) - f; a = min(a, dot(r, r)); } return vec2(sqrt(a)); }
        mat3 rot(vec3 a, float t) { float c = cos(t), s = sin(t); vec3 k = a * (1. - c); return mat3(k.x * a.x + c, k.x * a.y + a.z * s, k.x * a.z - a.y * s, k.y * a.x - a.z * s, k.y * a.y + c, k.y * a.z + a.x * s, k.z * a.x + a.y * s, k.z * a.y - a.x * s, k.z * a.z + c); }
        void main() { vec3 vR = aFrom; float order = fbm(vR * .075 + 5.) * .62 + (vnoise(vR * .95 + 40.) - .5) * .09 + cells(vR * .34).x * .10 + (vR.y + 22.) / 51. * .30; float a = uAsh * 1.22 - .08; vAge = (a - order) * uSpan; vK = aSeed.w;
          if (vAge < 0. || vAge > 7.) { gl_Position = vec4(0., 0., 3., 1.); return; }
          float s = (.12 + 3.5 * pow(aSeed.x, 9.) + .62 * aSeed.x * aSeed.x) * uSize * smoothstep(0., .18, vAge) * (1. - smoothstep(4.5, 7., vAge)); vec3 q = position; float curl = (.5 + 1.6 * aSeed.y) * (.4 + min(vAge, 2.) * .5); q.xy += (vec2(vnoise(vec3(q.xy * 3.1, aSeed.x * 50.)), vnoise(vec3(q.yx * 3.1, aSeed.y * 50.))) - .5) * .34; float ang = q.x * curl; vec3 b = vec3(sin(ang) / curl, q.y, (1. - cos(ang)) / curl + q.y * q.y * .35 * (aSeed.z - .3)), bn = vec3(-sin(ang), 0., cos(ang));
          vec3 out3 = normalize(aOut), t1 = normalize(cross(out3, vec3(.13, 1., .07))), t2 = cross(out3, t1); mat3 lay = mat3(t1, t2, out3); vec3 ax = normalize(h33(aSeed.xyz * 91.) - .5); mat3 turn = rot(ax, vAge * vAge * (.35 + 1.5 * aSeed.z) + vAge * .3);
          float e = 1. - exp(-vAge * .55); vec3 c = aFrom + out3 * (e * (4. + 13. * aSeed.y)); vec3 f = c * .035 + vec3(0., -uTime * .10, aSeed.x * .6); vec3 sw = vec3(vnoise(f) - .5, vnoise(f + 31.) - .38, vnoise(f + 67.) - .5); c += sw * vAge * vAge * 5.2 + vec3(2.6 * vAge * vAge, 1.0 * vAge * vAge, .8 * vAge); // the wind takes it to the right
          vec4 w = modelMatrix * vec4(c, 1.); s *= smoothstep(26., 48., distance(w.xyz, cameraPosition)); w.xyz += turn * (lay * b) * s; vW = w.xyz; vN = turn * (lay * bn); vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec3 vN, vW; varying vec2 vUv; varying float vAge, vK; uniform float uShow; ${NOISE} ${WORLD}
        void main() { vec2 p = abs(vUv - .5) * 2.; float ragged = max(p.x, p.y) + (vnoise(vec3(vUv * 7., vK * 90.)) - .5) * .7; if (ragged > .92) discard; vec3 v = normalize(cameraPosition - vW), n = normalize(vN); if (dot(n, v) < 0.) n = -n;
          float vein = vnoise(vec3(vUv * vec2(5., 14.), vK * 40.)); vec3 ash = mix(vec3(.0045, .0042, .0052), vec3(.085, .082, .090), smoothstep(.55, .95, ragged) * smoothstep(.3, 2.2, vAge) * (.4 + .6 * vein) + .10 * vein); vec3 c = ash * (studio(n, .9) * 1.4 + haze(n) * uHaze * .9) ;
          float hot = exp(-vAge * 1.5); c += vec3(2.6, 1.15, 2.2) * hot * smoothstep(.72, .92, ragged) * 2.6 * (.4 + 1.1 * vein); c = mix(c, vec3(1.25, 1.2, 1.35), uDawn); gl_FragColor = vec4(c, uShow); }`,
    }); // prettier-ignore
    this.mesh = new THREE.InstancedMesh(g, material, count);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }
}
