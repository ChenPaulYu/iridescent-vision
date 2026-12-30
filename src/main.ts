import * as THREE from "three";
import { engine, loadSound, songTime, startSong } from "./audio/engine";
import { listen } from "./input";
import { Opening } from "./opening/opening";
import { Show } from "./show";
import "./style.css";

const base = import.meta.env.BASE_URL, query = new URLSearchParams(location.search), touch = matchMedia("(pointer: coarse)").matches; // prettier-ignore
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
document.body.append(renderer.domElement);
const opening = new Opening(), show = new Show(renderer, 4, touch ? 28 : 48); // prettier-ignore

// quality: the picture gives up sharpness before it gives up smoothness, and never takes it back in the middle of the song
const steps = touch ? [1.5, 1.25, 1, 0.8, 0.65] : [2, 1.5, 1.25, 1, 0.8, 0.65];
let step = 0, slow = 0, mean = 1 / 60; // prettier-ignore
const size = (): void => show.resize(innerWidth, innerHeight, Math.min(devicePixelRatio, steps[step]));
addEventListener("resize", size);
size();
if (touch) show.forest.plain = true;

const still = query.has("still"), frame = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r())); // prettier-ignore
let last = performance.now(), waited = 0, grown = 0, near = 0; // prettier-ignore
/** Until the song begins the seed waits; its light follows the loading, and leans towards the hand. */
const wait = (now: number): void => {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now; waited += dt; grown += (0.12 + 0.88 * opening.grown - grown) * (1 - Math.exp(-dt * 1.8)); near += ((opening.near ? 1 : 0) - near) * (1 - Math.exp(-dt * 5)); // prettier-ignore
  show.seed.charge = Math.min(1, Math.max(0, show.seed.charge + (opening.holding ? dt / 2.8 : -dt * 1.6))); show.seed.hand.set(opening.hand.x, opening.hand.y); show.wait(waited, grown, near); // prettier-ignore
};
if (!still) renderer.setAnimationLoop(wait);

try {
  let sound = 0, parts = 0; // prettier-ignore
  const grow = (): void => opening.progress(sound * 0.5 + (parts / 11) * 0.5);
  await Promise.all([loadSound((d, n) => { sound = d / n; grow(); }), show.load(base, () => { parts++; grow(); })]); // prettier-ignore
  if (!still) {
    await show.warm(frame);
    // a machine that is far too slow begins smaller; a small lack is made up for while the song runs
    const sharp = (i: number): number => Math.min(devicePixelRatio, steps[i]), cost = await show.measure(frame);
    if (cost > 30) while (step < steps.length - 1 && cost * (sharp(step) / sharp(0)) ** 2 > 20) step++;
    if (step) { if (sharp(step) < 1) show.forest.plain = show.lake.plain = true; size(); } // prettier-ignore
  }
} catch (error) {
  opening.fail("the light did not catch — please reload");
  throw error;
}
show.lake.plain ||= touch;
const hands = listen(show, renderer.domElement);
Object.assign(window, { __show: { at: (t: number) => show.draw(t), show, engine, renderer, post: show.post, songTime, startSong }, __ready: true });

if (!still) {
  opening.onHold = (on) => { if (on) void engine.core.resume().then(() => { if (opening.holding) engine.charge.trigger(); }); else engine.charge.stopAll(); }; // prettier-ignore
  await opening.ready();
  await startSong(Number(query.get("t") ?? 0));
  last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    hands(dt);
    show.draw(songTime());
    if (document.hidden || dt >= 0.1) return;
    mean += (dt - mean) * 0.04;
    slow = mean > 1 / 47 ? slow + dt : 0;
    if (slow > 1.2 && step < steps.length - 1) { step++; if (step > 1) show.forest.plain = show.lake.plain = true; slow = 0; mean = 1 / 60; size(); } // prettier-ignore
  });
} else opening.remove();
