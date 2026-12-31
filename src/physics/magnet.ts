/**
 * Iron and a magnet. Each ball is a rigid body that lands on her real shape with its own outermost points, grips by friction, pushes and draws its neighbours,
 * and settles where the field is strongest. A pole that is covered with iron pulls less, so that the next ball looks for another place.
 * Positions are solved as in "Detailed Rigid Body Simulation with Extended Position Based Dynamics" (Mueller and others, 2020), in her own space.
 * One thing is not nature: far away the pull fades more slowly than a magnet's, or the iron would come long after the song.
 */
import { random, TIPS } from "./ball";
import type { Touch } from "./touch";

/** Where she is magnetic (her own space) and how strongly: crown, temples, jaw, chin, plaits. The eyes, noses and mouths are left free. */
const POLES: readonly (readonly [number, number, number, number])[] = [
  [-0.4, 30, 2, 1.5], [-6.5, 27.5, 5, 1.1], [6, 27.5, 5, 1.1], [-0.4, 27, 9, 0.8], [-8.6, 21, 2, 1], [7.8, 21, 2, 1], [-7.2, 14.5, 7, 0.8], [6.6, 14.5, 7, 0.8], [-0.4, 9.5, 11, 0.7],
  [-10.5, 6, 2, 1], [9.7, 6, 2, 1], [-11, -1, 4, 1], [10.2, -1, 4, 1], [-0.4, 4, 12, 0.6], [-9.5, -8, 6, 1], [8.7, -8, 6, 1], [-7, -13.5, 8, 0.9], [6.2, -13.5, 8, 0.9], [-4.5, -19, 8, 1.2], [3.7, -19, 8, 1.2], [-0.4, -23, 6, 1.6], [-0.4, -17.5, 10.5, 0.7],
]; // prettier-ignore
const SUB = 6, H = 1 / 60 / SUB; // prettier-ignore

export class Magnet {
  readonly p: Float64Array; readonly q: Float64Array; readonly size: Float64Array; // prettier-ignore
  private readonly v: Float64Array; private readonly w: Float64Array; private readonly p0: Float64Array; private readonly q0: Float64Array; // prettier-ignore
  /** Song time of the last moment in which a ball touched her, and how long it has sat there. */
  readonly touched: Float64Array; readonly sat: Float64Array; // prettier-ignore
  private readonly pole = new Float64Array(POLES.length);
  private readonly was: Float64Array;
  /** Steps for which a ball has not stirred, and where it lay then. Held iron that lies still sleeps. */
  private readonly calm: Float64Array; private readonly lay: Float64Array; // prettier-ignore
  private asleep(i: number): boolean { return this.calm[i] > 18; } // prettier-ignore
  private readonly n = new Float64Array(3);
  private readonly depth: Float64Array;
  /** How strongly each is drawn from afar: they come one after another. */
  private readonly eager: Float64Array;
  /** Where each ball was when all its points were last measured, and how far from her each of them then was: until it has moved by as much, a point need not be measured again. */
  private readonly seen: Float64Array; private readonly clear: Float32Array; // prettier-ignore
  private off = 0;
  private fling = 0;
  private rnd = random(7);
  /** The field as it shows on her: it dies at once and takes a moment to come back. */
  strength = 0;
  /** A stronger magnet in the visitor's hand, in her own space. */
  readonly hand = { on: false, x: 0, y: 0, z: 0 };
  /** The hand and she contend for the iron: it is taken from her piece by piece, and slams back when it is let go. What the hand carries, how near each is to letting go of her, and what is on its way back. */
  readonly carried: Uint8Array; private readonly strain: Float64Array; private readonly back: Uint8Array; // prettier-ignore
  get load(): number { let k = 0; for (const c of this.carried) k += c; return k; } // prettier-ignore
  /** 0 to 1: every blow that comes home makes her stronger, and that stays. Full, she never lets go by herself again. */
  charge = 0;
  /** How much harder she draws than at first. */
  greed = 1;
  onPluck: (load: number) => void = () => {};
  onHome: (strength: number, x: number, y: number) => void = () => {};
  onHit: (strength: number) => void = () => {};
  onRoll: () => void = () => {};

  constructor(readonly count: number, private readonly touch: Touch) {
    const a = (k: number): Float64Array => new Float64Array(count * k);
    this.p = a(3); this.v = a(3); this.w = a(3); this.p0 = a(3); this.q = a(4); this.q0 = a(4); this.size = a(1); this.touched = a(1); this.sat = a(1); this.depth = a(1); this.eager = a(1); this.was = a(1); this.calm = a(1); this.lay = a(3); this.seen = a(7); this.clear = new Float32Array(count * TIPS.length / 3); this.strain = a(1); this.carried = new Uint8Array(count); this.back = new Uint8Array(count); // prettier-ignore
    this.reset();
  }
  reset(): void {
    const r = (this.rnd = random(7));
    for (let i = 0; i < this.count; i++) {
      this.size[i] = 0.30 + 0.92 * r() ** 2;
      const a = r() * 6.283, d = 60 + r() * 60, k = i * 3; this.eager[i] = 9 + 62 * ((i * 0.618) % 1) ** 2; // prettier-ignore
      this.p[k] = Math.cos(a) * d; this.p[k + 1] = (r() - 0.5) * 120; this.p[k + 2] = Math.sin(a) * d * 0.8 - 10; // prettier-ignore
      for (let c = 0; c < 3; c++) { this.v[k + c] = 0; this.w[k + c] = (r() - 0.5) * 6; } // prettier-ignore
      const x = r() - 0.5, y = r() - 0.5, z = r() - 0.5, w = r() - 0.5, l = Math.hypot(x, y, z, w); this.q.set([x / l, y / l, z / l, w / l], i * 4); // prettier-ignore
      this.seen[i * 7] = 1e9; this.touched[i] = -9; this.sat[i] = this.calm[i] = 0; // prettier-ignore
    }
    this.off = this.fling = this.strength = this.charge = 0; this.hand.on = false; this.carried.fill(0); this.back.fill(0); this.strain.fill(0); // prettier-ignore
  }
  /** The magnet lets go for a moment, and the iron is thrown off. */
  scatter(all: boolean): void { this.fling = all ? 2 : 1; } // prettier-ignore

  /** The hand takes what lies under it: the iron clings, and then comes away all at once. Far out she draws some of it back; let go, all of it goes home. */
  private contend(): void {
    const { p, v, size, hand: h, carried, strain, back } = this, reach = Math.hypot(h.x + 0.4, (h.y - 3) * 0.75); let load = this.load; // prettier-ignore
    for (let i = 0; i < this.count; i++) {
      const k = i * 3, near = (112 - p[k + 2]) / (112 - h.z), d = Math.hypot(p[k] - h.x * near, p[k + 1] - h.y * near); // prettier-ignore
      if (carried[i]) {
        if (h.on && !(reach > 34 && this.rnd() < ((reach - 34) / 40) * (0.2 + 0.012 * load) * (1.5 - size[i]) / 60)) continue;
        // home: straight at the place she shows to it, the harder the further it has been taken
        const ax = Math.max(-9.5, Math.min(8.8, p[k])), ay = Math.max(-19, Math.min(29, p[k + 1])), X = ax * 0.85 - p[k], Y = ay * 0.9 - p[k + 1], Z = 2 - p[k + 2], D = Math.hypot(X, Y, Z) || 1, f = Math.min(165, 55 + 2.6 * D) / D; // prettier-ignore
        v[k] = X * f; v[k + 1] = Y * f; v[k + 2] = Z * f; carried[i] = 0; back[i] = 1; load--; // prettier-ignore
      } else if (h.on && !back[i] && load < 80 && d < (this.sat[i] > 0 ? 14 : 24) && (this.sat[i] <= 0 || p[k + 2] > -3)) {
        strain[i] += (this.sat[i] > 0 ? (1 - d / 14) * 9 : 30) / (0.5 + size[i]) / 60;
        if (strain[i] > 1) { strain[i] = 0; carried[i] = 1; load++; this.touched[i] = -9; v[k + 2] += 46; this.onPluck(load); } // prettier-ignore
      } else strain[i] *= 0.9;
    }
  }
  /** One sixtieth of a second, which ends at song time `t`. */
  step(t: number, quiet: boolean): void {
    const { p, v, w, size, count, pole } = this, r = this.rnd; // prettier-ignore
    if (this.fling) {
      const f0 = this.fling; this.fling = 0; this.off = 0.22; // prettier-ignore
      for (let i = 0; i < count; i++) {
        const k = i * 3, some = !this.carried[i] && (f0 === 2 || r() > 0.25), a = r(), b = r(), c = r(), d = r(); // prettier-ignore
        if (!some) continue;
        const x = p[k] + 0.4, y = (p[k + 1] - 3.2) * 0.45, z = p[k + 2] - 1.5, l = Math.hypot(x, y, z) || 1, f = (f0 === 2 ? 120 : 74) * (0.55 + a * 0.75); // prettier-ignore
        v[k] = (x / l + (b - 0.5) * 0.7) * f; v[k + 1] = (y / l + (c - 0.35) * 0.8) * f; v[k + 2] = (z / l + (d - 0.5) * 0.7) * f; // prettier-ignore
        for (let c2 = 0; c2 < 3; c2++) w[k + c2] = (r() - 0.5) * 16;
        this.sat[i] = 0;
      }
    }
    this.contend();
    this.off = Math.max(0, this.off - 1 / 60);
    { const f = this.off > 0 ? 0 : 1; this.strength += (f - this.strength) * (f < this.strength ? 0.3 : 0.07); } // prettier-ignore
    // iron on a pole leads its field away
    for (let j = 0; j < pole.length; j++) { let iron = 0; for (let i = 0; i < count; i++) { if (this.sat[i] <= 0) continue; const k = i * 3, d2 = (p[k] - POLES[j][0]) ** 2 + (p[k + 1] - POLES[j][1]) ** 2 + (p[k + 2] - POLES[j][2]) ** 2; if (d2 < 49) iron += size[i] ** 2; } pole[j] = POLES[j][3] / (1 + 0.78 * iron); } // prettier-ignore
    if (this.off > 0 || this.hand.on) this.calm.fill(0);
    const hit = new Float64Array(count);
    for (let s = 0; s < SUB; s++) this.sub(t, hit);
    for (let i = 0; i < count; i++) {
      { const k = i * 3, l = this.lay; if (this.sat[i] < 0.6 || Math.abs(p[k] - l[k]) + Math.abs(p[k + 1] - l[k + 1]) + Math.abs(p[k + 2] - l[k + 2]) > 0.09) { this.calm[i] = 0; l[k] = p[k]; l[k + 1] = p[k + 1]; l[k + 2] = p[k + 2]; } else this.calm[i]++; } // prettier-ignore
      const on = this.depth[i] > -0.06 && !this.carried[i]; // it lies on her // prettier-ignore
      if (this.back[i] && on) { const f = Math.min(1, hit[i] / 110); this.back[i] = 0; this.charge = Math.min(1, this.charge + 0.009 * f); this.onHome(f, p[i * 3], p[i * 3 + 1]); } // prettier-ignore
      if (hit[i] > 9 && !quiet) { if (t - this.touched[i] > 0.2) this.onHit(Math.min(1, hit[i] / 80)); else this.onRoll(); } // prettier-ignore
      if (on) { this.touched[i] = t; this.sat[i] += 1 / 60; } else if (t - this.touched[i] > 0.1) this.sat[i] = 0; // prettier-ignore
    }
  }

  private sub(t: number, hit: Float64Array): void {
    const { p, v, w, q, p0, q0, size, count, n, pole, touch, depth } = this, pull = this.off > 0 ? 0 : 1; // prettier-ignore
    for (let i = 0; i < count; i++) {
      if (this.asleep(i)) { const k = i * 3, m = i * 4; for (let c = 0; c < 3; c++) p0[k + c] = p[k + c]; for (let c = 0; c < 4; c++) q0[m + c] = q[m + c]; continue; } // prettier-ignore
      const k = i * 3, x = p[k], y = p[k + 1], z = p[k + 2]; let gx = 0, gy = 0, gz = 0; // prettier-ignore
      if (this.carried[i]) { // drawn to the hand, and round it
        const X = this.hand.x - x, Y = this.hand.y - y, Z = this.hand.z - z, D = Math.hypot(X, Y, Z) || 1, a = Math.min(900, 60 * D) / D, s = 70 / (6 + D); this.sat[i] = 0; // prettier-ignore
        v[k] += (X * a - Y * s) * H; v[k + 1] += (Y * a + X * s) * H; v[k + 2] += Z * a * H; const e = Math.exp(-3.4 * H); v[k] *= e; v[k + 1] *= e; v[k + 2] *= e; // prettier-ignore
      } else {
      // which way the field grows, and how fast
      for (let j = 0; j < pole.length; j++) { const P = POLES[j], dx = P[0] - x, dy = P[1] - y, dz = P[2] - z, d2 = dx * dx + dy * dy + dz * dz + 3, f = pole[j] / (d2 * d2); gx += dx * f; gy += dy * f; gz += dz * f; } // prettier-ignore
      const l = Math.hypot(gx, gy, gz) || 1, d = Math.hypot(x + 0.4, (y - 3.2) * 0.5, z - 1.5), near = Math.max(0, Math.min(1, (26 - d) / 12)); // prettier-ignore
      let a = pull * (this.eager[i] + 900 / Math.max(9, d)) * this.greed * (1 + near * 1.6);
      const drag = near > 0 ? 0.6 + near * 1.6 : 0.9;
      if (this.sat[i] > 0) {
        // held: the pull goes straight into her, so that it is friction that keeps the ball where it landed
        touch.out(x, y, z, n); const stuck = this.was[i] > size[i] * 0.22, hold = stuck ? -160 : pull * 340; /* what is wedged in a fold works itself out */ v[k] += (-n[0] * hold + (gx / l) * a * 0.10) * H; v[k + 1] += (-n[1] * hold + (gy / l) * a * 0.10 - 0.6) * H; v[k + 2] += (-n[2] * hold + (gz / l) * a * 0.10) * H; a = 0; // prettier-ignore
      } else { v[k] += (gx / l) * a * H; v[k + 1] += ((gy / l) * a - 5) * H; v[k + 2] += (gz / l) * a * H; if (d > 26) { v[k] -= (gz / l) * 26 * H; v[k + 2] += (gx / l) * 26 * H; } } // prettier-ignore
      const keep = Math.exp(-drag * H); for (let c = 0; c < 3; c++) v[k + c] *= keep;
      }
      const turn = Math.exp(-(this.sat[i] > 0 ? 5 : 0.5) * H); // prettier-ignore
      for (let c = 0; c < 3; c++) { w[k + c] *= turn; p0[k + c] = p[k + c]; p[k + c] += v[k + c] * H; } // prettier-ignore
      const m = i * 4, qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3], h = H * 0.5, wx = w[k], wy = w[k + 1], wz = w[k + 2]; q0[m] = qx; q0[m + 1] = qy; q0[m + 2] = qz; q0[m + 3] = qw; // prettier-ignore
      this.put(m, qx + h * (wx * qw + wy * qz - wz * qy), qy + h * (wy * qw + wz * qx - wx * qz), qz + h * (wz * qw + wx * qy - wy * qx), qw - h * (wx * qx + wy * qy + wz * qz));
      this.was[i] = depth[i]; depth[i] = -9;
    }
    // iron against iron
    for (let i = 0; i < count; i++) for (let j = i + 1; j < count; j++) {
      const a = i * 3, b = j * 3, x = p[b] - p[a]; if (x > 2.2 || x < -2.2) continue; /* no two are larger than that */ const y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], R = (size[i] + size[j]) * 0.9, d2 = x * x + y * y + z * z; // prettier-ignore
      if (d2 >= R * R || d2 === 0) continue;
      const si = this.asleep(i), sj = this.asleep(j); if (si && sj) continue; // prettier-ignore
      const d = Math.sqrt(d2), firm = R - d < 0.25, mi = si && firm ? 0 : 1 / size[i] ** 3, mj = sj && firm ? 0 : 1 / size[j] ** 3, o = (R - d) / d / (mi + mj); // prettier-ignore
      p[a] -= x * o * mi; p[a + 1] -= y * o * mi; p[a + 2] -= z * o * mi; p[b] += x * o * mj; p[b + 1] += y * o * mj; p[b + 2] += z * o * mj; // prettier-ignore
    }
    // iron against her: every outermost point for itself
    for (let i = 0; i < count; i++) {
      const k = i * 3, m = i * 4, s = size[i]; // prettier-ignore
      if (this.asleep(i) || touch.far(p[k], p[k + 1], p[k + 2]) > s * 1.55) continue;
      const tips = TIPS, I = 2.5 / (s * s), T = tips.length / 3, clear = this.clear; let gone = this.gone(i), all = gone > 0.3 * s; // prettier-ignore
      if (all) { const e = this.seen, o = i * 7; for (let c = 0; c < 3; c++) e[o + c] = p[k + c]; for (let c = 0; c < 4; c++) e[o + 3 + c] = q[m + c]; gone = 0; } // prettier-ignore
      for (let c = 0, at = i * T; c < tips.length; c += 3, at++) {
        if (!all && clear[at] > gone) continue;
        const ax = tips[c] * s, ay = tips[c + 1] * s, az = tips[c + 2] * s, qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3]; // prettier-ignore
        const tx = 2 * (qy * az - qz * ay), ty = 2 * (qz * ax - qx * az), tz = 2 * (qx * ay - qy * ax), rx = ax + qw * tx + qy * tz - qz * ty, ry = ay + qw * ty + qz * tx - qx * tz, rz = az + qw * tz + qx * ty - qy * tx; // prettier-ignore
        const X = p[k] + rx, Y = p[k + 1] + ry, Z = p[k + 2] + rz, e = -touch.far(X, Y, Z); if (all) clear[at] = (-e - 0.08) / 1.5 - gone; if (e > depth[i]) depth[i] = e; // prettier-ignore
        if (e <= 0) continue;
        touch.out(X, Y, Z, n); const nx = n[0], ny = n[1], nz = n[2], vn = v[k] * nx + v[k + 1] * ny + v[k + 2] * nz; if (-vn > hit[i] && t - this.touched[i] > 0.03) hit[i] = -vn; // prettier-ignore
        const push = Math.min(e, 0.35 * s); this.shove(k, m, rx, ry, rz, nx, ny, nz, push / (1 + this.lever(rx, ry, rz, nx, ny, nz, I)), I);
        // the grip: the point may not slide along her further than the push allows
        const bx = tips[c] * s, by = tips[c + 1] * s, bz = tips[c + 2] * s, ux = q0[m], uy = q0[m + 1], uz = q0[m + 2], uw = q0[m + 3], sx = 2 * (uy * bz - uz * by), sy = 2 * (uz * bx - ux * bz), sz = 2 * (ux * by - uy * bx); // prettier-ignore
        let dx = X - (p0[k] + bx + uw * sx + uy * sz - uz * sy), dy = Y - (p0[k + 1] + by + uw * sy + uz * sx - ux * sz), dz = Z - (p0[k + 2] + bz + uw * sz + ux * sy - uy * sx); const dn = dx * nx + dy * ny + dz * nz; dx -= dn * nx; dy -= dn * ny; dz -= dn * nz; // prettier-ignore
        const slip = Math.hypot(dx, dy, dz); if (slip < 1e-7) { gone = this.gone(i); continue; } const f = Math.min(slip, push * 2.2 + (this.sat[i] > 0.05 ? 0.004 : 0)) / slip; // prettier-ignore
        dx *= -f; dy *= -f; dz *= -f; const l = Math.hypot(dx, dy, dz) || 1; this.shove(k, m, rx, ry, rz, dx / l, dy / l, dz / l, l / (1 + this.lever(rx, ry, rz, dx / l, dy / l, dz / l, I)), I); gone = this.gone(i); // prettier-ignore
      }
    }
    for (let i = 0; i < count; i++) {
      const k = i * 3, m = i * 4; // prettier-ignore
      for (let c = 0; c < 3; c++) v[k + c] = (p[k + c] - p0[k + c]) / H;
      const ax = q[m], ay = q[m + 1], az = q[m + 2], aw = q[m + 3], bx = -q0[m], by = -q0[m + 1], bz = -q0[m + 2], bw = q0[m + 3], sw = aw * bw - ax * bx - ay * by - az * bz, g = (2 / H) * (sw < 0 ? -1 : 1); // prettier-ignore
      w[k] = g * (aw * bx + ax * bw + ay * bz - az * by); w[k + 1] = g * (aw * by - ax * bz + ay * bw + az * bx); w[k + 2] = g * (aw * bz + ax * by - ay * bx + az * bw); // prettier-ignore
      const l = Math.hypot(v[k], v[k + 1], v[k + 2]); if (l > 170) for (let c = 0; c < 3; c++) v[k + c] *= 170 / l; // prettier-ignore
      const o = Math.hypot(w[k], w[k + 1], w[k + 2]); if (o > 22) for (let c = 0; c < 3; c++) w[k + c] *= 22 / o; // prettier-ignore
    }
  }
  /** The furthest that any point of a ball can have come since all of them were measured. */
  private gone(i: number): number {
    const { p, q, seen: e } = this, k = i * 3, m = i * 4, o = i * 7, a = q[m], b = q[m + 1], c = q[m + 2], d = q[m + 3], s = a * e[o + 3] + b * e[o + 4] + c * e[o + 5] + d * e[o + 6] < 0 ? -1 : 1; // prettier-ignore
    return Math.sqrt((p[k] - e[o]) ** 2 + (p[k + 1] - e[o + 1]) ** 2 + (p[k + 2] - e[o + 2]) ** 2) + 2 * this.size[i] * Math.sqrt((a - s * e[o + 3]) ** 2 + (b - s * e[o + 4]) ** 2 + (c - s * e[o + 5]) ** 2 + (d - s * e[o + 6]) ** 2);
  }
  private lever(rx: number, ry: number, rz: number, nx: number, ny: number, nz: number, I: number): number { const a = ry * nz - rz * ny, b = rz * nx - rx * nz, c = rx * ny - ry * nx; return (a * a + b * b + c * c) * I; } // prettier-ignore
  private shove(k: number, m: number, rx: number, ry: number, rz: number, nx: number, ny: number, nz: number, a: number, I: number): void {
    const { p, q } = this; p[k] += nx * a; p[k + 1] += ny * a; p[k + 2] += nz * a; // prettier-ignore
    const wx = (ry * nz - rz * ny) * a * I * 0.5, wy = (rz * nx - rx * nz) * a * I * 0.5, wz = (rx * ny - ry * nx) * a * I * 0.5, qx = q[m], qy = q[m + 1], qz = q[m + 2], qw = q[m + 3]; // prettier-ignore
    this.put(m, qx + wx * qw + wy * qz - wz * qy, qy + wy * qw + wz * qx - wx * qz, qz + wz * qw + wx * qy - wy * qx, qw - wx * qx - wy * qy - wz * qz);
  }
  private put(m: number, x: number, y: number, z: number, w: number): void { const q = this.q, l = Math.hypot(x, y, z, w); q[m] = x / l; q[m + 1] = y / l; q[m + 2] = z / l; q[m + 3] = w / l; } // prettier-ignore
}
