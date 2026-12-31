import { readFileSync } from "node:fs";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { HAIRLINES, KNOCKS, pose } from "../src/dance";
import { readShapes, Skin } from "../src/her/body";
import { finish } from "../src/util/later";
import { cut, Shell } from "../src/physics/shell";

const f = readFileSync("public/data/her.bin"), skin = finish(Skin.grow(readShapes(f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength) as ArrayBuffer)[0])); // prettier-ignore
const shell = new Shell(finish(cut({ position: skin.position, normal: skin.normal, info: skin.geometry.attributes.aInfo.array as Uint8Array, index: skin.geometry.index!.array as Uint32Array }, KNOCKS)), 67.5, KNOCKS, pose, -38); // prettier-ignore

describe("the glass", () => {
  it("is whole until it is struck, and then loses a little with every blow, but holds", () => {
    shell.to(86.9); expect(shell.broken).toBe(0); shell.to(98.3); expect(shell.left).toBeGreaterThan(0.6); // prettier-ignore
    const b = [100, 103, 107, 111, 113.4].map((t) => { shell.to(t); return shell.broken; });
    b.slice(1).forEach((x, i) => expect(x).toBeGreaterThanOrEqual(b[i]));
    expect(b[0]).toBeGreaterThan(0); expect(b[4]).toBeLessThan(0.6); // prettier-ignore
    expect(shell.splashes.length).toBeGreaterThan(1); // some of it falls into the water
  });
  it("breaks the same way every time", () => {
    const at = (): number[] => { shell.show(); return Array.from(shell.pieces.image.data as unknown as Float32Array); };
    shell.to(108); const a = at(); shell.to(112); shell.to(108); expect(at()).toEqual(a); expect(a.every(Number.isFinite)).toBe(true); // prettier-ignore
  });
  const at = new THREE.Vector3(5, -1, 9), way = new THREE.Vector3(0, 0, -1);
  it("cracks under the first blows, and loses a piece only when one place has been struck often", () => {
    shell.to(69); shell.to(70); expect(shell.left).toBe(1); // prettier-ignore
    let t = 70; const cracks: number[] = []; for (let i = 0; i < 7; i++) { expect(shell.strike(at, way)).toBe(true); shell.to((t += 0.6)); cracks.push(shell.broken); expect(shell.left).toBe(1); } // prettier-ignore
    cracks.forEach((x, i) => expect(x).toBeGreaterThan(cracks[i - 1] ?? 0)); // every blow opens more
    for (let i = 0; i < 4; i++) { shell.strike(at, way); shell.to((t += 0.4)); } expect(shell.left).toBeLessThan(1); expect(shell.burstAt).toBe(-1); // prettier-ignore
  });
  it("bursts in the end, hangs in the air for a second, falls, and is whole again when the song is wound back", () => {
    let t = 74, n = 0, bursts = 0; shell.onBurst = () => bursts++; // prettier-ignore
    for (; n < 90 && shell.burstAt < 0; n++) { shell.strike(new THREE.Vector3(7 * Math.sin(n * 2.4), -14 + ((n * 7) % 38), 8), way); shell.to((t += 0.2)); } // prettier-ignore
    expect(n).toBeGreaterThan(30); expect(n).toBeLessThan(60); expect(bursts).toBe(1); // prettier-ignore
    const from = shell.burstAt; shell.to(from + 0.2); const a = shell.clock; shell.to(from + 0.9); expect(shell.clock - a).toBeLessThan(0.1); shell.to(from + 2); expect(shell.clock - a).toBeGreaterThan(0.9); expect(shell.left).toBe(0); // prettier-ignore
    expect(shell.strike(at, way)).toBe(false); shell.to(69); expect(shell.left).toBe(1); expect(shell.burstAt).toBe(-1); // prettier-ignore
  });
  it("breaks by itself when nobody does it, also if a later second is opened directly", () => {
    let bursts = 0; shell.onBurst = () => bursts++; shell.ends = 113.5; // prettier-ignore
    shell.to(113.4); expect(shell.left).toBeGreaterThan(0.5); shell.to(113.52); expect(shell.burstAt).toBeCloseTo(113.5, 1); expect(bursts).toBe(1); // prettier-ignore
    shell.to(70); shell.to(116); expect(shell.left).toBe(0); expect(bursts).toBe(1); // it is not heard late // prettier-ignore
  });
  it("cracks with the song long before anything falls", () => {
    shell.ends = Infinity; shell.hairlines = HAIRLINES; shell.to(68); shell.to(71); expect(shell.broken).toBe(0); // prettier-ignore
    shell.to(76.2); const few = shell.broken; expect(few).toBeGreaterThan(0); shell.to(86.9); expect(shell.broken).toBeGreaterThan(few); expect(shell.left).toBe(1); // prettier-ignore
    let was = 1; for (const t of [88, 92, 95.8]) { shell.to(t); expect(shell.left).toBeLessThan(was); was = shell.left; } // with the groove she loses more with every phrase
  });
});
