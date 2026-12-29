/** The shape that metal touches: the signed distance to her mask, measured by tools/field.py from the mask itself. Positive outside. */
export class Touch {
  private readonly grid: Int8Array;
  private readonly nx: number; private readonly nxy: number; private readonly max: number[]; // prettier-ignore
  private readonly at: number[]; private readonly step: number; private readonly unit: number; readonly band: number; // prettier-ignore
  constructor(data: ArrayBuffer) {
    const n = new DataView(data).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, n))) as { n: number[]; at: number[]; step: number; band: number }; // prettier-ignore
    this.grid = new Int8Array(data, 4 + n); this.nx = h.n[0]; this.nxy = h.n[0] * h.n[1]; this.max = h.n.map((x) => x - 1.001); this.at = h.at; this.step = h.step; this.band = h.band; this.unit = h.band / 127; // prettier-ignore
  }
  /** Distance at a point of her own space; `band` when it is further off than the table reaches. */
  far(x: number, y: number, z: number): number {
    const u = (x - this.at[0]) / this.step, v = (y - this.at[1]) / this.step, w = (z - this.at[2]) / this.step, m = this.max; // prettier-ignore
    if (!(u > 0 && v > 0 && w > 0 && u < m[0] && v < m[1] && w < m[2])) return this.band;
    const i = u | 0, j = v | 0, k = w | 0, a = u - i, b = v - j, c = w - k, g = this.grid, X = this.nx, Z = this.nxy, o = i + X * j + Z * k; // prettier-ignore
    const p = g[o] + (g[o + 1] - g[o]) * a, q = g[o + X] + (g[o + X + 1] - g[o + X]) * a, r = g[o + Z] + (g[o + Z + 1] - g[o + Z]) * a, s = g[o + Z + X] + (g[o + Z + X + 1] - g[o + Z + X]) * a, e = p + (q - p) * b; // prettier-ignore
    return (e + (r + (s - r) * b - e) * c) * this.unit;
  }
  /** The way out of her at a point, into `n`. */
  out(x: number, y: number, z: number, n: Float64Array): void {
    const h = 0.4, a = this.far(x + h, y, z) - this.far(x - h, y, z), b = this.far(x, y + h, z) - this.far(x, y - h, z), c = this.far(x, y, z + h) - this.far(x, y, z - h), l = Math.hypot(a, b, c); // prettier-ignore
    if (l < 1e-6) { const m = Math.hypot(x, y * 0.4, z) || 1; n[0] = x / m; n[1] = (y * 0.4) / m; n[2] = z / m; return; } // prettier-ignore
    n[0] = a / l; n[1] = b / l; n[2] = c / l; // prettier-ignore
  }
}
