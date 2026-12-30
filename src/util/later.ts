/** Long work in small pieces, so that the first page never stands still while everything else is being made. */

/** The next picture; in a tab that nobody looks at, simply a little later. */
export const frame = (): Promise<void> => new Promise((r) => { if (document.hidden) setTimeout(r, 16); else requestAnimationFrame(() => r()); }); // prettier-ignore

/** Goes through `work` for a few milliseconds at a time and lets a picture be drawn in between. */
export async function unfold<T>(work: Generator<void, T>): Promise<T> {
  for (let from = performance.now(); ; ) {
    const r = work.next();
    if (r.done) return r.value;
    if (performance.now() - from > 6) { await frame(); from = performance.now(); } // prettier-ignore
  }
}
/** The same work in one go. */
export function finish<T>(work: Generator<void, T>): T {
  for (;;) { const r = work.next(); if (r.done) return r.value; } // prettier-ignore
}
