/** How finely the scene is drawn. The far things give way before she does, and what was given up comes back when there is time for it again. */
export interface Level { fine: number; plain: boolean; /** Only the stoutest roots, but for those next to her: the last resort of a phone. */ bare?: boolean } // prettier-ignore

/** From the best to the least, in pixels of the scene for every point of the page. On a plain screen the best is finer than the screen itself, so that the carving has no steps. */
export function levels(screen: number, touch: boolean): Level[] {
  const top = Math.min(Math.max(screen, touch ? 1 : 1.5), touch ? 1.5 : 2), full = [top, ...[1.5, 1.25].filter((v) => v < top)]; // prettier-ignore
  const least = full[full.length - 1];
  return [...full.map((fine) => ({ fine, plain: touch })), ...(touch ? [] : [{ fine: least, plain: true }]), ...[1, 0.8].filter((v) => v < least).map((fine) => ({ fine, plain: true, ...(touch ? { bare: true } : {}) }))]; // prettier-ignore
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

  /** Before the song: `cost` is what one picture of the heaviest age takes at the best level, in milliseconds. The other ages are lighter: they begin finer, and `enter` changes over in the dark between them. */
  begin(cost: number, screen: number): void {
    this.heavy = this.fit(cost, screen); this.light = this.fit(cost * 0.8, screen); this.enter(false); // prettier-ignore
  }
  private fit(cost: number, screen: number): number {
    let i = 0; const last = this.list.length - 1, at = (): number => cost * (this.list[i].fine / this.list[0].fine) ** 2 * (this.list[i].plain && !this.list[0].plain ? 0.85 : 1); // prettier-ignore
    while (i < last && at() > 13.5) i++;
    while (cost > 9 && i < last && this.list[i].fine > screen && this.list[i + 1].fine >= screen && !this.list[i + 1].plain) i++; // finer than the screen only where it is cheap
    return i;
  }
  private heavy = 0;
  private light = 0;
  private inHeavy = false;
  /** A new age, of the heavy kind or not. What was learnt while the song ran counts for more than the measuring before it. True when the level has changed. */
  enter(heavy: boolean): boolean {
    if (this.inHeavy !== heavy) { if (this.inHeavy) this.heavy = this.step; else { this.heavy = Math.max(this.heavy, this.step); this.light = this.step; } } // prettier-ignore
    this.inHeavy = heavy; const to = heavy ? this.heavy : this.light, changed = to !== this.step; // prettier-ignore
    this.go(to, false); this.best = Math.max(0, to - 1); this.before = 0; this.mean = 1 / 60; this.settled = false; // prettier-ignore
    return changed;
  }
  /** One picture took `dt` seconds. True when the level has changed. A better one is only taken up while the picture is `hidden` in black or white, for the change itself takes a moment. */
  feel(dt: number, hidden: boolean): boolean {
    this.mean += (dt - this.mean) * 0.05; this.since += dt; // prettier-ignore
    if (this.settled) return false;
    this.slow = this.mean > 1 / 50 ? this.slow + dt : 0; this.well = this.mean < 1 / 56 ? this.well + dt : 0; // prettier-ignore
    if (this.slow > (this.mean > 1 / 35 ? 0.5 : 1.2) && this.since > 1.5) {
      if (this.climbed && this.since < 12) this.best = this.step + 1; // it was too much: not again
      if (!this.before || this.step <= this.from) { this.from = this.step; this.before = this.mean; } // prettier-ignore
      else if (this.area(this.step) < 0.6 * this.area(this.from) && this.mean > this.before * 0.93) { this.settled = true; return this.go(this.from, true); } // less to draw did not help, so something else holds it back: then at least let it be sharp
      // as far down as it takes, at once, and not one step after another while it stutters
      let to = this.step; const last = this.list.length - 1; while (to < last && (to === this.step || this.area(to) * this.mean > (this.area(this.step) * 1) / 52)) to++; // prettier-ignore
      if (to !== this.step) return this.go(to, false);
    }
    if (hidden && this.well > 6 && this.step > this.best) { this.before = 0; return this.go(this.step - 1, true); } // prettier-ignore
    return false;
  }
  private area(i: number): number { return this.list[i].fine ** 2 * (this.list[i].plain ? 0.85 : 1); } // prettier-ignore
  private go(step: number, climbed: boolean): boolean { this.step = step; this.climbed = climbed; this.slow = this.well = this.since = 0; return true; } // prettier-ignore
}
