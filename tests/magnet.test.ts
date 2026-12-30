import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ball } from "../src/physics/ball";
import { Magnet } from "../src/physics/magnet";
import { Touch } from "../src/physics/touch";

const file = readFileSync("public/data/touch.bin"), touch = new Touch(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer); // prettier-ignore
const p = ball().attributes.position;
/** How far the real surface of every ball is from her: below 0 it has gone in. */
function gaps(m: Magnet): number[] {
  return Array.from({ length: m.count }, (_, i) => {
    const s = m.size[i], [x, y, z, w] = m.q.subarray(i * 4, i * 4 + 4); let g = 99; // prettier-ignore
    for (let k = 0; k < p.count; k += 3) {
      const a = p.getX(k) * s, b = p.getY(k) * s, c = p.getZ(k) * s, tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a); // prettier-ignore
      g = Math.min(g, touch.far(m.p[i * 3] + a + w * tx + y * tz - z * ty, m.p[i * 3 + 1] + b + w * ty + z * tx - x * tz, m.p[i * 3 + 2] + c + w * tz + x * ty - y * tx));
    }
    return g;
  });
}

describe("the magnet", () => {
  const m = new Magnet(110, touch); let hits = 0, first = 0, now = 29.5; m.onHit = () => { hits++; first ||= now; }; // prettier-ignore
  it("brings the iron onto her face, not near it and not into it", () => {
    for (; now < 45; ) { now += 1 / 60; if (now >= 37.5 && now < 37.5 + 1 / 60) m.scatter(false); m.step(now, false); }
    const g = gaps(m), held = g.map((x, i) => [x, m.size[i], m.sat[i]]).filter((x) => x[2] > 1); // prettier-ignore
    expect(held.length).toBeGreaterThan(85);
    expect(held.filter(([x]) => x > 0.15).length).toBe(0); // none hovers
    expect(held.filter(([x, s]) => x < -0.6 * s - 0.2).length).toBeLessThan(held.length * 0.08); // hardly any has sunk in further than rubber gives
  });
  it("lets it lie still", () => {
    const p = m.p.slice(), s = m.sat.slice(); for (let i = 0; i < 24; i++) m.step((now += 1 / 60), false); // prettier-ignore
    let far = 0, n = 0; for (let i = 0; i < 110; i++) if (s[i] > 1.5) { n++; if (Math.hypot(m.p[i * 3] - p[i * 3], m.p[i * 3 + 1] - p[i * 3 + 1], m.p[i * 3 + 2] - p[i * 3 + 2]) > 0.3) far++; } // prettier-ignore
    expect(far).toBeLessThan(n * 0.1);
  });
  it("sounds when it lands", () => { expect(hits).toBeGreaterThan(60); expect(first).toBeGreaterThan(30); expect(first).toBeLessThan(31.5); }); // prettier-ignore
  it("gives up iron to a hand near her, not all of it, and it slams back and makes her stronger", () => {
    let home = 0; m.onHome = () => home++; const step = (n: number): void => { for (let i = 0; i < n; i++) m.step((now += 1 / 60), false); }; // prettier-ignore
    Object.assign(m.hand, { on: true, x: 0, y: 20, z: 22 }); step(3); expect(m.load).toBe(0); step(70); const near = m.load; expect(near).toBeGreaterThan(5); expect(near).toBeLessThan(80); // it clings first // prettier-ignore
    m.hand.x = 30; step(30); expect(m.load).toBeGreaterThan(3); expect(m.charge).toBeLessThan(0.1); // prettier-ignore
    m.hand.on = false; step(60); expect(m.load).toBe(0); expect(home).toBeGreaterThan(3); expect(m.charge).toBeGreaterThan(0.02); // prettier-ignore
    m.reset(); expect(m.charge).toBe(0);
  });
});
