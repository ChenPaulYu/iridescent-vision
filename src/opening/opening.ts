/** The words round the seed. The seed itself is part of the film (opening/seed.ts); here is only what is read and pressed. */
export class Opening {
  private readonly root = document.createElement("div");
  private readonly seed: HTMLButtonElement;
  /** 0 to 1: how far everything has loaded. */
  grown = 0;
  /** The hand is over the seed, or the keyboard is on it. */
  near = false;
  /** Where the hand is, -1 to 1 across the picture. */
  readonly hand = { x: 0, y: 0 };
  constructor() {
    this.root.id = "opening";
    this.root.innerHTML = `<button class="seed" disabled aria-label="Begin" aria-describedby="hint"></button><p class="hint" id="hint" role="status"></p><h1>Iridescent Vision</h1>`;
    document.body.append(this.root);
    this.root.addEventListener("pointermove", (e) => { this.hand.x = (e.clientX / innerWidth) * 2 - 1; this.hand.y = 1 - (e.clientY / innerHeight) * 2; }); // prettier-ignore
    this.seed = this.root.querySelector("button")!;
    for (const [on, off] of [["pointerenter", "pointerleave"], ["focus", "blur"]]) { this.seed.addEventListener(on, () => (this.near = true)); this.seed.addEventListener(off, () => (this.near = false)); } // prettier-ignore
  }
  progress(p: number): void {
    this.grown = Math.min(1, p);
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
      const go = (): void => { this.root.classList.add("lit"); setTimeout(() => this.root.remove(), 1300); done(); }; // prettier-ignore
      this.seed.addEventListener("click", go, { once: true });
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
