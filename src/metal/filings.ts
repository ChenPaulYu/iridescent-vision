/** Iron filings: fine spikes that stand on her along the lines of force of the very poles that draw the lumps, and lie down when the field is gone. */
import * as THREE from "three";
import { NOISE, WORLD } from "../util/glsl";
import { worldUniforms } from "../her/material";
import { POLES } from "../physics/magnet";

export function filings(body: THREE.BufferGeometry, count: number): THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const g = new THREE.ConeGeometry(1, 1, 5, 3, true).translate(0, 0.5, 0), rest = body.attributes.aRest as THREE.BufferAttribute, nor = body.attributes.normal as THREE.BufferAttribute, info = body.attributes.aInfo as THREE.BufferAttribute; // prettier-ignore
  const R = new Float32Array(count * 3), N = new Float32Array(count * 3), S = new Float32Array(count * 4), B = new Float32Array(count * 4); // prettier-ignore
  let i = 0;
  for (let k = 0; i < count && k < count * 60; k++) {
    const r = (q: number): number => (k * q) % 1, v = Math.floor(r(0.7548777) * rest.count), x = rest.getX(v), y = rest.getY(v), z = rest.getZ(v), front = nor.getZ(v); // prettier-ignore
    if (info.getZ(v) * 5.1 > 1.5 || info.getY(v) < 0.5) continue;
    // each pole lies a little under the surface, and its lines run outward from it
    let bx = 0, by = 0, bz = 0; for (const P of POLES) { const dx = x - P[0] * 0.8, dy = y - P[1] * 0.94, dz = z - P[2] * 0.6, d2 = dx * dx + dy * dy + dz * dz + 2, f = P[3] / (d2 * Math.sqrt(d2)); bx += dx * f; by += dy * f; bz += dz * f; } // prettier-ignore
    const l = Math.hypot(bx, by, bz) || 1, s = Math.min(1, l / 0.05);
    // the features stay readable: none grow on the front of the faces
    if (r(0.5698403) > s ** 2.4 || ((front > 0.35 || z > 5) && Math.abs(x + 0.4) < 7.6 && y < 25.5 && y > -18)) continue;
    for (let c = 0; c < 3; c++) { R[i * 3 + c] = rest.array[v * 3 + c]; N[i * 3 + c] = nor.array[v * 3 + c]; } // prettier-ignore
    B.set([bx / l, by / l, bz / l, s], i * 4);
    S.set([r(0.3819660), r(0.6180340), r(0.1459), r(0.8541)], i * 4);
    i++;
  }
  g.setAttribute("aFrom", new THREE.InstancedBufferAttribute(R, 3)); g.setAttribute("aOut", new THREE.InstancedBufferAttribute(N, 3)); g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(S, 4)); g.setAttribute("aField", new THREE.InstancedBufferAttribute(B, 4)); // prettier-ignore
  const m = new THREE.ShaderMaterial({
    uniforms: { ...worldUniforms, uTime: { value: 0 }, uForce: { value: 0 }, uGrow: { value: 0 }, uKey: { value: new THREE.Color() }, uFill: { value: new THREE.Color() } },
    vertexShader: /* glsl */ `attribute vec3 aFrom, aOut; attribute vec4 aSeed, aField; uniform float uTime, uForce, uGrow; varying vec3 vN, vW; varying float vT; ${NOISE}
      void main() { vec3 tip = (h33(floor(aFrom * .95) + 3.) - .5); // neighbours lean together, tip to tip, as iron does
        float f = clamp(uForce * (.9 + .2 * sin(uTime * 2.3 + aSeed.w * 6.3)), 0., 1.2); vec3 up = normalize(aField.xyz + aOut * .45 + tip * 1.05 + (aSeed.xyz - .5) * .16), flat_ = normalize(vec3(0., -1., 0.) - aOut * dot(vec3(0., -1., 0.), aOut) * .82 + tip * .5 + .001), d = normalize(mix(flat_, up, smoothstep(0., .8, f)));
        float come = smoothstep(aSeed.y * .8, aSeed.y * .8 + .2, uGrow), len = (.3 + 2.5 * aField.w * aField.w * (.25 + .75 * aSeed.x * aSeed.x)) * (.6 + .4 * f) * come, w = (.028 + .030 * aField.w) * come;
        vec3 s = normalize(cross(d, vec3(.31, .2, .93))), u = cross(s, d), p = aFrom - aOut * .08 + d * position.y * len + (s * position.x + u * position.z) * w; vT = position.y; vN = normalize(mat3(modelMatrix) * (s * normal.x + u * normal.z + d * .12)); vec4 g = modelMatrix * vec4(p, 1.); vW = g.xyz; gl_Position = projectionMatrix * viewMatrix * g; }`,
    fragmentShader: /* glsl */ `varying vec3 vN, vW; varying float vT; uniform vec3 uKey, uFill; ${NOISE} ${WORLD}
      void main() { vec3 v = normalize(cameraPosition - vW), n = normalize(vN), L = normalize(vec3(-.52, .74, .60)), L2 = normalize(vec3(.94, .18, -.30)), rf = reflect(-v, n); vec3 c = vec3(.0035, .0032, .0045) + studio(rf, .45) * .05 * (.25 + .75 * vT); c += uKey * (pow(max(dot(n, normalize(L + v)), 0.), 24.) * .16 + max(dot(n, L), 0.) * .008) * (.2 + .8 * vT) + uFill * pow(max(dot(n, normalize(L2 + v)), 0.), 22.) * .14; gl_FragColor = vec4(c, 1.); }`,
  }); // prettier-ignore
  const mesh = new THREE.InstancedMesh(g, m, i), one = new THREE.Matrix4(); for (let k = 0; k < i; k++) mesh.setMatrixAt(k, one); // prettier-ignore
  mesh.frustumCulled = false;
  return mesh;
}
