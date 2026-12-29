import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KNOCKS, pose } from "../src/dance";
import { readShapes, Skin } from "../src/her/body";
import { Shell } from "../src/physics/shell";

const f = readFileSync("public/data/her.bin"), skin = new Skin(readShapes(f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength) as ArrayBuffer)[0]); // prettier-ignore
const shell = new Shell({ position: skin.position, normal: skin.normal, info: skin.geometry.attributes.aInfo.array as Uint8Array, index: skin.geometry.index!.array as Uint32Array }, 98.35, KNOCKS, pose, -38); // prettier-ignore

describe("the glass", () => {
  it("is whole until it is struck, and then breaks further with the blows", () => {
    shell.to(98.38); expect(shell.broken).toBe(0); // prettier-ignore
    const b = [100, 103, 107, 111, 113.4].map((t) => { shell.to(t); return shell.broken; });
    b.slice(1).forEach((x, i) => expect(x).toBeGreaterThanOrEqual(b[i]));
    expect(b[0]).toBeGreaterThan(0); expect(b[0]).toBeLessThan(0.2); expect(b[4]).toBeGreaterThan(0.6); // prettier-ignore
    expect(shell.splashes.length).toBeGreaterThan(3); // some of it falls into the water
  });
  it("breaks the same way every time", () => {
    const at = (): number[] => { shell.show(); return Array.from(shell.pieces.image.data as unknown as Float32Array); };
    shell.to(108); const a = at(); shell.to(112); shell.to(108); expect(at()).toEqual(a); expect(a.every(Number.isFinite)).toBe(true); // prettier-ignore
  });
});
