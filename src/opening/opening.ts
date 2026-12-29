/** The first picture: a seed of light in the dark. It grows while things load, then waits to be touched. */
export class Opening {
  private readonly root = document.createElement("div");
  private readonly seed: HTMLButtonElement;
  constructor(base: string) {
    this.root.id = "opening";
    this.root.innerHTML = `<div class="void"></div><div class="title"><h1>Iridescent Vision</h1><p>from primal root to post-tech light,<br>a goddess remade by every age we believed in</p><p class="ask">what comes next — or is it a vision we keep dreaming again?</p></div><button class="seed" disabled aria-label="Begin"><i style="background-image:url(${base}img/ember.webp)"></i></button><p class="hint">touch the light</p><p class="foot">sound on</p>`;
    document.body.append(this.root);
    this.seed = this.root.querySelector("button")!;
  }
  progress(p: number): void {
    this.root.style.setProperty("--grown", String(Math.min(1, p)));
  }
  /** Waits for the touch. */
  ready(): Promise<void> {
    this.root.classList.add("ready");
    this.seed.disabled = false;
    return new Promise((done) => {
      const go = (): void => { this.root.classList.add("lit"); setTimeout(() => this.root.remove(), 1300); done(); }; // prettier-ignore
      this.seed.addEventListener("click", go, { once: true });
    });
  }
  fail(message: string): void {
    const h = this.root.querySelector(".hint")!;
    h.textContent = message;
    this.root.classList.add("failed");
  }
}
