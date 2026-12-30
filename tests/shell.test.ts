import { readFileSync } from "node:fs";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { KNOCKS, pose } from "../src/dance";
import { readShapes, Skin } from "../src/her/body";
import { finish } from "../src/util/later";
import { cut, Shell } from "../src/physics/shell";

const f = readFileSync("public/data/her.bin"), skin = finish(Skin.grow(readShapes(f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength) as ArrayBuffer)[0])); // prettier-ignore
const shell = new Shell(finish(cut({ position: skin.position, normal: skin.normal, info: skin.geometry.attributes.aInfo.array as Uint8Array, index: skin.geometry.index!.array as Uint32Array }, KNOCKS)), 67.5, KNOCKS, pose, -38); // prettier-ignore

describe("the glass", () => {
  it("is whole until it is struck, and then loses a little with every blow, but holds", () => {
    shell.to(98.38); expect(shell.broken).toBe(0); // prettier-ignore
    const b = [100, 103, 107, 111, 113.4].map((t) => { shell.to(t); return shell.broken; });
    b.slice(1).forEach((x, i) => expect(x).toBeGreaterThanOrEqual(b[i]));
    expect(b[0]).toBeGreaterThan(0); expect(b[4]).toBeLessThan(0.6); // prettier-ignore
    expect(shell.splashes.length).toBeGreaterThan(1); // some of it falls into the water
  });
  it("breaks the same way every time", () => {
    const at = (): number[] => { shell.show(); return Array.from(shell.pieces.image.data as unknown as Float32Array); };
    shell.to(108); const a = at(); shell.to(112); shell.to(108); expect(at()).toEqual(a); expect(a.every(Number.isFinite)).toBe(true); // prettier-ignore
  });
  it("loses what a visitor strikes out of it, comes down in the end, and is whole again when the song is wound back", () => {
    const at = new THREE.Vector3(5, -1, 9), way = new THREE.Vector3(0, 0, -1); let pieces = 0, last = false; shell.onBreak = (n, l) => { pieces += n; last ||= l; }; // prettier-ignore
    shell.to(70); expect(shell.left).toBe(1); expect(shell.strike(at, way)).toBe(true); shell.to(70.5); expect(pieces).toBeGreaterThan(0); // prettier-ignore
    let t = 70.5; for (let i = 0; i < 40 && shell.left > 0; i++) { shell.strike(new THREE.Vector3(7 * Math.sin(i * 2.4), -14 + ((i * 7) % 38), 8), way); shell.to((t += 0.3)); } // prettier-ignore
    expect(shell.left).toBe(0); expect(last).toBe(true); expect(shell.strike(at, way)).toBe(false); // prettier-ignore
    shell.to(69); expect(shell.left).toBe(1);
  });
});
