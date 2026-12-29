import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Lump } from "../src/physics/lump";
import { Magnet } from "../src/physics/magnet";
import { Touch } from "../src/physics/touch";

const file = readFileSync("public/data/touch.bin"), touch = new Touch(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer); // prettier-ignore
const shapes = [5, 36, 67, 98].map((s) => new Lump(s));
/** How far the real surface of every lump is from her: below 0 it has gone in. */
export function gaps(m: Magnet): number[] {
  return Array.from({ length: m.count }, (_, i) => {
    const p = shapes[i % 4].geometry.attributes.position, s = m.size[i], [x, y, z, w] = m.q.subarray(i * 4, i * 4 + 4); let g = 99; // prettier-ignore
    for (let k = 0; k < p.count; k += 3) {
      const a = p.getX(k) * s, b = p.getY(k) * s, c = p.getZ(k) * s, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); // prettier-ignore
      g = Math.min(g, touch.far(m.p[i * 3] + a + w * tx + y * tz - z * ty, m.p[i * 3 + 1] + b + w * ty + z * tx - x * tz, m.p[i * 3 + 2] + c + w * tz + x * ty - y * tx));
    }
    return g;
  });
}
function run(m: Magnet, seconds: number, from = 29.5): number { let t = from; for (let i = 0; i < seconds * 60; i++) m.step((t = from + (i + 1) / 60), false); return t; } // prettier-ignore

describe("the magnet", () => {
  it("brings the iron onto her face, not near it and not into it", () => {
    const m = new Magnet(72, touch, shapes); const start = performance.now(); run(m, 7); const ms = (performance.now() - start) / 420; // prettier-ignore
    const g = gaps(m), on = g.filter((x, i) => x < 0.1 && x > -0.24 * m.size[i] - 0.12).length, deep = g.filter((x, i) => x < -0.24 * m.size[i] - 0.12).length, off = g.filter((x) => x >= 0.1).length; // prettier-ignore
    let moving = 0; const p = m.p.slice(); run(m, 0.5, 36.5); for (let i = 0; i < 72; i++) if (Math.hypot(m.p[i * 3] - p[i * 3], m.p[i * 3 + 1] - p[i * 3 + 1], m.p[i * 3 + 2] - p[i * 3 + 2]) > 0.15) moving++; // prettier-ignore
    console.log({ on, deep, off, moving, ms: +ms.toFixed(2), offs: g.filter((x) => x >= 0.1).map((x) => +x.toFixed(1)).join(" "), deeps: g.map((x, i) => [x, m.size[i]]).filter(([x, s]) => x < -0.24 * s - 0.12).map(([x, s]) => `${x.toFixed(1)}/${s.toFixed(1)}`).join(" ") }); // prettier-ignore
    expect(on).toBeGreaterThan(40);
  });
  it("hits over time", () => {
    const m = new Magnet(72, touch, shapes), h: number[] = []; let t = 29.5; m.onHit = () => h.push(+t.toFixed(1)); // prettier-ignore
    for (let i = 0; i < 34.5 * 60; i++) { t = 29.5 + (i + 1) / 60; if ([37.5, 45.5, 53.5, 61.5].some((s) => s > t - 1 / 60 && s <= t)) m.scatter(false); m.step(t, false); } // prettier-ignore
    const per: Record<number, number> = {}; for (const x of h) per[Math.floor(x)] = (per[Math.floor(x)] ?? 0) + 1; console.log(h.length, h[0], JSON.stringify(per)); // prettier-ignore
  });
});
