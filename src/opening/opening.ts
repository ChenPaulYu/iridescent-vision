/** The words round the seed. The seed itself and the roots that hold it are part of the film (opening/seed.ts); here is only what is read and pressed. */
export class Opening {
  private readonly root = document.createElement("div");
  private readonly seed: HTMLButtonElement;
  /** 0 to 1: how far everything has loaded. */
  grown = 0;
  /** The hand is over the seed, or the keyboard is on it. */
  near = false;
  constructor() {
    this.root.id = "opening";
    this.root.innerHTML = `<header><h1>Iridescent Vision</h1></header><button class="seed" disabled aria-label="Begin" aria-describedby="hint"></button><p class="hint" id="hint" role="status"></p><footer><p>from primal root to post-tech light,<br>a goddess remade by every age we believed in</p><p class="ask">what comes next — or is it a vision we keep dreaming again?</p><p class="foot">sound on</p></footer>`;
    document.body.append(this.root);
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
    this.say("touch the light");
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
