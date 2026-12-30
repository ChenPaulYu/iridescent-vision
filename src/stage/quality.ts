/** How finely the scene is drawn. The far things give way before she does, and what was given up comes back when there is time for it again. */
export interface Level { fine: number; plain: boolean } // prettier-ignore

/** From the best to the least, in pixels of the scene for every point of the page. On a plain screen the best is finer than the screen itself, so that the carving has no steps. */
export function levels(screen: number, touch: boolean): Level[] {
  const top = Math.min(Math.max(screen, touch ? 1 : 1.5), touch ? 1.5 : 2), full = [top, ...[1.5, 1.25].filter((v) => v < top)]; // prettier-ignore
  const least = full[full.length - 1];
  return [...full.map((fine) => ({ fine, plain: touch })), ...(touch ? [] : [{ fine: least, plain: true }]), ...[1, 0.8].filter((v) => v < least).map((fine) => ({ fine, plain: true }))]; // prettier-ignore
}

export class Quality {
  step = 0;
  private mean = 1 / 60;
  private slow = 0;
  private well = 0;
  /** Seconds since the last change, and whether it was a climb. */
  private since = 0;
  private climbed = false;
  /** The best step that still may be tried. */
  private best = 0;
  /** Where the present descent began, and how slow it was there. */
  private from = 0;
  private before = 0;
  private settled = false;

  constructor(public list: Level[]) {}
  get now(): Level { return this.list[this.step]; } // prettier-ignore

  /** Before the song: `cost` is what one picture takes at the best level, in milliseconds. */
  begin(cost: number, screen: number): void {
    const at = (i: number): number => cost * (this.list[i].fine / this.list[0].fine) ** 2, last = this.list.length - 1; // prettier-ignore
    if (cost > 30) while (this.step < last && at(this.step) > 20) this.step++;
    else if (cost > 12) while (this.step < last && this.list[this.step].fine > screen && this.list[this.step + 1].fine >= screen && !this.list[this.step + 1].plain) this.step++; // finer than the screen only where it is cheap
    this.best = this.step;
  }
  /** One picture took `dt` seconds. True when the level has changed. */
  feel(dt: number): boolean {
    this.mean += (dt - this.mean) * 0.04; this.since += dt; // prettier-ignore
    if (this.settled) return false;
    this.slow = this.mean > 1 / 47 ? this.slow + dt : 0; this.well = this.mean < 1 / 56 ? this.well + dt : 0; // prettier-ignore
    if (this.slow > 1.5 && this.since > 2.5) {
      if (this.climbed && this.since < 12) this.best = this.step + 1; // it was too much: not again
      if (this.step <= this.from || !this.before) { this.from = this.step; this.before = this.mean; } // prettier-ignore
      else if (this.step - this.from >= 2 && this.mean > this.before * 0.93) { this.settled = true; return this.go(this.from, true); } // less to draw did not help, so something else holds it back: then at least let it be sharp
      if (this.step < this.list.length - 1) return this.go(this.step + 1, false);
    }
    if (this.well > 6 && this.step > this.best) { this.before = 0; return this.go(this.step - 1, true); } // prettier-ignore
    return false;
  }
  private go(step: number, climbed: boolean): boolean { this.step = step; this.climbed = climbed; this.slow = this.well = this.since = 0; return true; } // prettier-ignore
}
