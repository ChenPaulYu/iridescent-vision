/** Rebuilds the rings that tools/blender/forest.py grew and lit. Order and ring basis must stay the same as there. */
import * as THREE from "three";

export interface Tile {
  depth: number;
  height: number;
  /** Per curtain: every root, and a plain copy for where it is out of focus or lost in the dark. */
  curtains: [THREE.BufferGeometry, THREE.BufferGeometry][];
}
interface Head { depth: number; height: number; lo: number[]; hi: number[]; rmax: number; keyMax: number; skyMax: number; verts: number; nodes: number; strands: [number, number, number, number, number][] } // prettier-ignore

/** Around how many metres of bark one turn of the texture covers. */
const BARK = [1.15, 0.62, 0.2, 0.2];

export function* readTile(data: ArrayBuffer): Generator<void, Tile> {
  const n = new DataView(data).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, n))) as Head;
  let at = 4 + n;
  const pos = new Uint16Array(data, at, head.nodes * 3); at += head.nodes * 6; // prettier-ignore
  const rad = new Uint16Array(data, at, head.nodes); at += head.nodes * 2; // prettier-ignore
  const fac = new Uint8Array(data, at, head.verts), key = new Uint8Array(data, at + head.verts, head.verts), sky = new Uint8Array(data, at + 2 * head.verts, head.verts); // prettier-ignore
  const curtains: Tile["curtains"] = [];
  let node = 0, ring = 0; // prettier-ignore
  for (let c = 0; c < 3; c++) {
    const mine = head.strands.filter((s) => s[4] === c);
    const V = mine.reduce((a, s) => a + s[0] * (s[1] + 1), 0), I = mine.reduce((a, s) => a + (s[0] - 1) * s[1] * 6, 0); // prettier-ignore
    const centre = new Float32Array(V * 3), out = new Int8Array(V * 4), normal = new Int8Array(V * 4), size = new Float32Array(V), uv = new Float32Array(V * 2), light = new Uint8Array(V * 4), index = new Uint32Array(I), stand = new Float32Array(V * 2); // prettier-ignore
    let v = 0, i = 0; // prettier-ignore
    for (const [len, m, kind, closed] of mine) {
      yield;
      const P: THREE.Vector3[] = [];
      for (let k = 0; k < len; k++) P.push(new THREE.Vector3(...[0, 1, 2].map((d) => head.lo[d] + (pos[(node + k) * 3 + d] / 65535) * (head.hi[d] - head.lo[d]))));
      const seed = (Math.imul(node + 1, 2654435761) >>> 24) & 255;
      const t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), y = new THREE.Vector3(0, 1, 0); // prettier-ignore
      const frames: { a: THREE.Vector3; b: THREE.Vector3; t: THREE.Vector3; r: number }[] = [];
      for (let k = 0; k < len; k++) {
        if (closed && (k === 0 || k === len - 1)) t.copy(P[1]).sub(P[len - 2]).add(new THREE.Vector3(0, 0, head.height));
        else t.copy(P[Math.min(k + 1, len - 1)]).sub(P[Math.max(k - 1, 0)]);
        t.normalize(); a.crossVectors(t, y).normalize(); b.crossVectors(t, a); // prettier-ignore
        frames.push({ a: a.clone(), b: b.clone(), t: t.clone(), r: (rad[node + k] / 65535) * head.rmax });
      }
      const mean = frames.reduce((s, f) => s + f.r, 0) / len, turns = Math.max(1, Math.round((2 * Math.PI * mean) / BARK[kind])); // prettier-ignore
      const mx = P.reduce((s, q) => s + q.x, 0) / len, my = P.reduce((s, q) => s + q.y, 0) / len; // where this strand stands: all of it gives the same way when something has to pass
      let along = 0;
      const first = v;
      for (let k = 0; k < len; k++) {
        if (k) along += P[k].distanceTo(P[k - 1]);
        const f = frames[k];
        for (let j = 0; j <= m; j++) {
          const jj = j % m, th = (2 * Math.PI * jj) / m, w = ring + k * m + jj, r = f.r * (0.5 + fac[w] / 255); // prettier-ignore
          const cs = Math.cos(th), sn = Math.sin(th); // prettier-ignore
          // tangent space (x right, depth, up) becomes the stage's (x, up, -depth)
          const dx = cs * f.a.x + sn * f.b.x, dy = cs * f.a.y + sn * f.b.y, dz = cs * f.a.z + sn * f.b.z; // prettier-ignore
          const rn = f.r * (0.5 + fac[ring + k * m + ((jj + 1) % m)] / 255), rp = f.r * (0.5 + fac[ring + k * m + ((jj + m - 1) % m)] / 255); // prettier-ignore
          const slope = (rn - rp) / (2 * Math.max(r, 1e-5) * ((2 * Math.PI) / m)); // ribs lean the normal round the root
          const nx = dx - slope * (-sn * f.a.x + cs * f.b.x), ny = dy - slope * (-sn * f.a.y + cs * f.b.y), nz = dz - slope * (-sn * f.a.z + cs * f.b.z), l = Math.hypot(nx, ny, nz); // prettier-ignore
          centre.set([P[k].x, P[k].z, -P[k].y], v * 3); out.set([dx * 127, dz * 127, -dy * 127, 0], v * 4); stand.set([mx, -my], v * 2); normal.set([(nx / l) * 127, (nz / l) * 127, (-ny / l) * 127, 0], v * 4); // prettier-ignore
          size[v] = !closed && (k === 0 || k === len - 1) ? r * 0.04 : !closed && kind === 1 && (k === 1 || k === len - 2) ? r * 0.7 : r; uv.set([(j / m) * turns, along / BARK[kind] + seed * 0.37], v * 2); light.set([key[w], sky[w], kind * 85, seed], v * 4); // prettier-ignore
          if (k < len - 1 && j < m) { const p = first + k * (m + 1) + j, q = p + m + 1; index.set([p, q, p + 1, p + 1, q, q + 1], i); i += 6; } // prettier-ignore
          v++;
        }
      }
      node += len;
      ring += len * m;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(centre, 3)); // the centre line: the shader adds the thickness, so that no root gets thinner than a pixel
    g.setAttribute("aOut", new THREE.BufferAttribute(out, 4, true));
    g.setAttribute("normal", new THREE.BufferAttribute(normal, 4, true));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    g.setAttribute("aLight", new THREE.BufferAttribute(light, 4, true));
    g.setAttribute("aStand", new THREE.BufferAttribute(stand, 2));
    g.setIndex(new THREE.BufferAttribute(index, 1));
    g.userData.light = [head.keyMax, head.skyMax];
    yield; curtains.push([g, thin(g, mine)]); yield; // prettier-ignore
  }
  return { depth: head.depth, height: head.height, curtains };
}

/** Same points, fewer triangles: every second ring and side, without the finest threads. */
function thin(g: THREE.BufferGeometry, strands: Head["strands"]): THREE.BufferGeometry {
  const idx: number[] = [];
  let at = 0;
  strands.forEach(([len, m, kind], s) => {
    if (kind < 2 || (kind === 2 && s % 4 === 0) || (kind === 3 && len > 20 && s % 4 === 0)) {
      const sj = m % 2 === 0 ? 2 : 1, sk = len > 90 ? 3 : len > 40 ? 2 : 3; // prettier-ignore
      for (let k = 0; k < len - 1; k += sk) for (let j = 0; j < m; j += sj) {
        const k2 = Math.min(len - 1, k + sk), p = at + k * (m + 1) + j, q = at + k2 * (m + 1) + j; // prettier-ignore
        idx.push(p, q, p + sj, p + sj, q, q + sj);
      }
    }
    at += len * (m + 1);
  });
  const t = new THREE.BufferGeometry();
  for (const k in g.attributes) t.setAttribute(k, g.attributes[k]);
  t.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
  return t;
}
