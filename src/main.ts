import * as THREE from "three";
import { any, engine, loadSound, loadVoice, songTime, startSong } from "./audio/engine";
import { listen } from "./input";
import { Opening } from "./opening/opening";
import { CUE } from "./score";
import { Show } from "./show";
import { levels, Quality } from "./stage/quality";
import "./style.css";

const base = import.meta.env.BASE_URL, query = new URLSearchParams(location.search), touch = matchMedia("(pointer: coarse)").matches; // prettier-ignore
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
document.body.append(renderer.domElement);
const opening = new Opening(), show = new Show(renderer, 4, touch ? 28 : 48); // prettier-ignore

const screen = (): number => Math.min(devicePixelRatio, 2);
const quality = new Quality(levels(screen(), touch));
const size = (): void => { show.resize(innerWidth, innerHeight, screen(), quality.now.fine); show.forest.plain = quality.now.plain; show.forest.bare = quality.now.bare ?? false; if (show.lake) show.lake.plain = quality.now.plain; }; // prettier-ignore
addEventListener("resize", size);
size();

const still = query.has("still");
let last = performance.now(), waited = 0, grown = 0, near = 0; // prettier-ignore
/** Until the song begins the seed waits; its light follows the loading, and leans towards the hand. */
const wait = (now: number): void => {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now; waited += dt; grown += (0.12 + 0.88 * opening.grown - grown) * (1 - Math.exp(-dt * 1.8)); near += ((opening.near ? 1 : 0) - near) * (1 - Math.exp(-dt * 5)); // prettier-ignore
  show.seed.charge = Math.min(1, Math.max(0, show.seed.charge + (opening.leaving ? dt / 1.4 : opening.holding ? dt / 2.8 : -dt * 1.6))); show.seed.hand.set(opening.hand.x, opening.hand.y); show.wait(waited, grown, near); // prettier-ignore
};
if (!still) void show.first().then(() => { last = performance.now(); renderer.setAnimationLoop(wait); }); // prettier-ignore

opening.onTouch = () => {
  show.touched();
  // something is heard at once, too; the swell is entered where it is already loud
  void engine.core.resume().then(() => { any(engine.hand.stone, 1, -9); any(engine.hand.knock, 0.6, -14); if (opening.leaving || opening.holding) swell(); }); // prettier-ignore
};
const swell = (): void => { if (engine.charge.cells.activeVoices.value === 0) engine.charge.trigger({ offset: 1.8 }); }; // prettier-ignore
try {
  let sound = 0, parts = 0; // prettier-ignore
  const grow = (): void => opening.progress(sound * 0.225 + (parts / 12) * 0.225); // the rest is what the card has to be told
  await Promise.all([loadSound((d, n) => { sound = d / n; grow(); }), show.load(base, () => { parts++; grow(); })]); // prettier-ignore
  if (!still) {
    await show.warm((k) => opening.progress(0.45 + 0.52 * k));
    quality.begin(await show.measure(), screen()); size(); opening.progress(1); // prettier-ignore
  }
} catch (error) {
  opening.fail("the light did not catch — please reload");
  throw error;
}
show.lake.plain = quality.now.plain;
const hands = listen(show, renderer.domElement);
Object.assign(window, { __show: { at: (t: number) => show.draw(t), show, engine, renderer, quality, post: show.post, songTime, startSong }, __ready: true });

if (!still) {
  opening.onHold = (on) => { if (on) void engine.core.resume().then(() => { if (opening.holding) swell(); }); else engine.charge.stopAll(); }; // prettier-ignore
  loadVoice(show.chamber.which, show.chamber.verse.lines.length);
  await opening.ready();
  // from the touch to the song there is a breath: the light is drawn in, with a sound that swells
  const from = Number(query.get("t") ?? 0);
  await engine.core.resume();
  if (!from) { swell(); await new Promise((r) => setTimeout(r, 550)); } // prettier-ignore
  await startSong(from, from ? 0.4 : 1.9); engine.charge.stopAll(); // prettier-ignore
  last = performance.now(); show.patience = 7; let heavy = false; // prettier-ignore
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    const before = last; last = now; // prettier-ignore
    hands(dt);
    const t = songTime(), wet = t >= CUE.black + 0.2 && t < CUE.chamber;
    if (wet !== heavy) { heavy = wet; if (quality.enter(wet)) size(); } // the water and the glass ask for more: the picture is black while it changes // prettier-ignore
    show.draw(t);
    if (document.hidden || now - before > 400) return;
    if (quality.feel(dt, show.post.look.white > 0.9 || show.post.look.black > 0.97)) size();
  });
} else opening.remove();
