import { readFileSync } from "node:fs";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { readShapes, Skin } from "../src/her/body";
import { finish } from "../src/util/later";
import { Rubber } from "../src/physics/rubber";

const file = readFileSync(new URL("../public/data/her.bin", import.meta.url)), shapes = readShapes(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer); // prettier-ignore
const far = (s: Rubber, rest: Float32Array): number => { let m = 0; for (let i = 0; i < rest.length; i += 3) m = Math.max(m, Math.hypot(s.now[i] - rest[i], s.now[i + 1] - rest[i + 1], s.now[i + 2] - rest[i + 2])); return m; }; // prettier-ignore

describe("the soft mask", () => {
  const [mask] = shapes, s = new Rubber(mask.cage, mask.faces); // prettier-ignore
  it("has two bodies, and a skin of finite numbers", () => {
    expect(shapes.length).toBe(2);
    for (const x of shapes) { const k = finish(Skin.grow(x)); expect(k.position.every(Number.isFinite) && k.normal.every(Number.isFinite)).toBe(true); } // prettier-ignore
  });
  it("goes where the hand goes", () => {
    s.grab(new THREE.Vector3(0, -12, 12));
    s.drag(new THREE.Vector3(12, -24, 24));
    for (let i = 0; i < 60; i++) s.step();
    expect(far(s, mask.cage)).toBeGreaterThan(12);
    expect(far(s, mask.cage)).toBeLessThan(30);
    expect(s.tension).toBeGreaterThan(0.4);
  });
  it("comes back to rest within three seconds of being let go", () => {
    s.release();
    for (let i = 0; i < 180; i++) s.step();
    expect(far(s, mask.cage)).toBeLessThan(0.6);
  });
});
