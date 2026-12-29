/** Iron filings: real spikes that stand on her along the lines of force, longest where the field leaves her, at the crown and the chin. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";

export function filings(body: THREE.BufferGeometry, count: number): THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const g = new THREE.ConeGeometry(1, 1, 5, 3, true).translate(0, 0.5, 0), rest = body.attributes.aRest as THREE.BufferAttribute, nor = body.attributes.normal as THREE.BufferAttribute, info = body.attributes.aInfo as THREE.BufferAttribute; // prettier-ignore
  const R = new Float32Array(count * 3), N = new Float32Array(count * 3), S = new Float32Array(count * 4); // prettier-ignore
  for (let i = 0, k = 0; i < count && k < count * 40; k++) {
    const r = (q: number): number => (k * q) % 1, v = Math.floor(r(0.7548777) * rest.count); // prettier-ignore
    const y = (rest.getY(v) - 3.2) / 25.4, z = nor.getZ(v), want = 0.10 + 0.9 * Math.abs(y) ** 2.6 + (z < 0.35 ? 0.22 : 0); // prettier-ignore
    // the features stay readable: few grow on the front of the faces, none on eyes and metal
    if (info.getZ(v) * 5.1 > 1.5 || info.getY(v) < 0.5 || r(0.5698403) > want * (z > 0.55 && Math.abs(y) < 0.72 ? 0.16 : 1)) continue;
    for (let c = 0; c < 3; c++) { R[i * 3 + c] = rest.array[v * 3 + c]; N[i * 3 + c] = nor.array[v * 3 + c]; } // prettier-ignore
    S.set([r(0.3819660), r(0.6180340), r(0.1459), r(0.8541)], i * 4);
    i++;
  }
  g.setAttribute("aFrom", new THREE.InstancedBufferAttribute(R, 3)); g.setAttribute("aOut", new THREE.InstancedBufferAttribute(N, 3)); g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(S, 4)); // prettier-ignore
  const m = new THREE.ShaderMaterial({
    uniforms: { ...worldUniforms, uTime: { value: 0 }, uField: { value: 0 }, uGrow: { value: 0 }, uWave: { value: -99 }, uKey: { value: new THREE.Color() }, uFill: { value: new THREE.Color() } },
    vertexShader: /* glsl */ `attribute vec3 aFrom, aOut; attribute vec4 aSeed; uniform float uTime, uField, uGrow, uWave; varying vec3 vN, vW; varying float vT; ${NOISE}
      void main() { vec3 q = (aFrom - vec3(-.4, 3.2, 1.)) / 25.4, r = normalize(q); float t = clamp(q.y, -1., 1.); vec3 B = normalize(3. * r.y * r - vec3(0., 1., 0.)); if (dot(B, aOut) < 0.) B = -B;
        vec3 cell = floor(aFrom * .55), tip = (h33(cell + 3.) - .5) * 1.1; // neighbours lean together, as wet iron does
        vec3 d = normalize(aOut * .75 + B * .75 + tip * .55 + (aSeed.xyz - .5) * .32); float pole = pow(abs(t), 2.6), wave = .5 + .5 * sin(uTime * 2.1 + aFrom.y * .32 + aSeed.w * 2.); float len = (.35 + 3.4 * pole + 1.1 * aSeed.x * aSeed.x) * (.30 + .85 * uField + .16 * wave) * uGrow * (1. + 1.8 * exp(-pow((aFrom.x * .8 + aFrom.y * .5 - uWave) / 3.2, 2.))) , w = .085 + .10 * pole + .03 * aSeed.y;
        vec3 s = normalize(cross(d, vec3(.31, .2, .93))), u = cross(s, d); vec3 p = aFrom - aOut * .10 + d * position.y * len + (s * position.x + u * position.z) * w * (1. - position.y * .25); vT = position.y; vN = normalize(mat3(modelMatrix) * (s * normal.x + u * normal.z + d * .12)); vec4 g = modelMatrix * vec4(p, 1.); vW = g.xyz; gl_Position = projectionMatrix * viewMatrix * g; }`,
    fragmentShader: /* glsl */ `varying vec3 vN, vW; varying float vT; uniform vec3 uKey, uFill; ${NOISE} ${WORLD}
      void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN), L = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)); vec3 rf = reflect(-v, n); vec3 c = vec3(.0035, .0032, .0045) + studio(rf, .45) * .035 * (.25 + .75 * vT); c += uKey * (pow(max(dot(n, normalize(L + v)), 0.), 34.) * .20 + max(dot(n, L), 0.) * .006) * (.2 + .8 * vT) + uFill * pow(max(dot(n, normalize(L2 + v)), 0.), 22.) * .16; gl_FragColor = vec4(c, 1.); }`,
  }); // prettier-ignore
  const mesh = new THREE.InstancedMesh(g, m, count);
  mesh.frustumCulled = false;
  return mesh;
}
