/** The words round the seed, and the ring that closes while everything loads. They stand in index.html, so that they are there before the program is. The seed itself is part of the film (opening/seed.ts); here is only what is read and pressed. */
export class Opening {
  private readonly root = document.querySelector<HTMLElement>("#opening")!;
  private readonly seed: HTMLButtonElement;
  /** 0 to 1: how far everything has loaded. */
  grown = 0;
  /** The hand is over the seed, or the keyboard is on it. */
  near = false;
  /** A hand stays on the seed. */
  holding = false;
  /** It has been touched: the words go, and the seed draws in its light before it opens. */
  leaving = false;
  onHold: (on: boolean) => void = () => {};
  /** Where the hand is, -1 to 1 across the picture. */
  readonly hand = { x: 0, y: 0 };
  constructor() {
    this.root.addEventListener("pointermove", (e) => { this.hand.x = (e.clientX / innerWidth) * 2 - 1; this.hand.y = 1 - (e.clientY / innerHeight) * 2; }); // prettier-ignore
    this.seed = this.root.querySelector("button")!;
    for (const [on, off] of [["pointerenter", "pointerleave"], ["focus", "blur"]]) { this.seed.addEventListener(on, () => (this.near = true)); this.seed.addEventListener(off, () => (this.near = false)); } // prettier-ignore
  }
  progress(p: number): void {
    this.grown = Math.max(this.grown, Math.min(1, p));
    const n = Math.floor(this.grown * 100), ring = this.root.querySelector<SVGElement>(".ring")!;
    ring.style.setProperty("--done", String(100 - this.grown * 100)); ring.setAttribute("aria-valuenow", String(n)); this.root.querySelector(".wait span")!.textContent = `${n}%`; // prettier-ignore
  }
  private say(text: string): void {
    this.root.querySelector(".hint")!.textContent = text;
  }
  /** Waits for the touch. */
  ready(): Promise<void> {
    this.root.classList.add("ready");
    this.say("touch the light, sound on");
    this.seed.disabled = false;
    return new Promise((done) => {
      const b = this.seed; let gone = false;
      const go = (): void => { if (gone) return; gone = this.leaving = true; this.holding = false; this.root.classList.add("lit"); setTimeout(() => this.root.remove(), 1300); done(); }; // prettier-ignore
      // a touch begins; a hand that stays gathers light first and lets it go when it leaves
      b.addEventListener("pointerdown", (e) => { if (e.button === 0) { this.holding = true; this.onHold(true); } }); // prettier-ignore
      b.addEventListener("pointerup", () => { if (this.holding) go(); }); // prettier-ignore
      for (const x of ["pointerleave", "pointercancel"]) b.addEventListener(x, () => { if (this.holding && !gone) { this.holding = false; this.onHold(false); } }); // prettier-ignore
      b.addEventListener("contextmenu", (e) => e.preventDefault());
      b.addEventListener("click", go);
    });
  }
  fail(message: string): void {
    this.say(message);
    this.root.classList.add("failed");
  }
  remove(): void {
    this.root.remove();
  }
}
