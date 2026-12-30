import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { BARS } from "../src/dance";
import { FALL, Quarrel } from "../src/her/quarrel";

const materials = [0, 1, 2].map(() => new THREE.ShaderMaterial({ uniforms: { uRange: { value: new THREE.Vector2() } } }));
const run = (from: number, to: number, dt: number, hand: number | null): Quarrel => { const q = new Quarrel(new THREE.BufferGeometry(), materials); q.reset(); for (let t = from; t < to; t += dt) q.set(t, dt, hand); return q; }; // prettier-ignore

describe("the three who fight over one head", () => {
  it("lets the one win on whose side the hand lies", () => {
    expect(run(BARS[2], BARS[2] + 1.2, 1 / 60, -9).at[0]).toBeGreaterThan(4); // iron, from the left
    expect(run(BARS[2], BARS[2] + 1.2, 1 / 60, 9).at[1]).toBeLessThan(-6); // rubber, from the right
    const [a, b] = run(BARS[2], BARS[2] + 1.2, 1 / 60, 0).at; expect(b - a).toBeGreaterThan(17); // herself // prettier-ignore
  });
  it("stays whole when the machine stumbles", () => {
    const [a, b] = run(BARS[3], BARS[5], 0.4, null).at; expect(Math.abs(a)).toBeLessThan(40); expect(Math.abs(b)).toBeLessThan(40); // prettier-ignore
  });
  it("has all three of them there when she meets the water", () => {
    const [a, b] = run(BARS[4], FALL + 0.12, 1 / 60, null).at; expect(a).toBeGreaterThan(-9); expect(b).toBeLessThan(6); expect(b - a).toBeGreaterThan(4); // prettier-ignore
  });
});
