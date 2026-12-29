import * as THREE from "three";
import { engine, loadSound, songTime, startSong } from "./audio/engine";
import { listen } from "./input";
import { Opening } from "./opening/opening";
import { Show } from "./show";
import "./style.css";

const base = import.meta.env.BASE_URL, query = new URLSearchParams(location.search), touch = matchMedia("(pointer: coarse)").matches; // prettier-ignore
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
document.body.append(renderer.domElement);
const opening = new Opening(base), show = new Show(renderer, 4, touch ? 28 : 48); // prettier-ignore

// quality: the picture gives up sharpness before it gives up smoothness, and never takes it back in the middle of the song
const steps = touch ? [1.5, 1.25, 1, 0.8] : [2, 1.5, 1.25, 1, 0.8];
let step = 0, slow = 0, mean = 1 / 60; // prettier-ignore
const size = (): void => show.resize(innerWidth, innerHeight, Math.min(devicePixelRatio, steps[step]));
addEventListener("resize", size);
size();
if (touch) show.forest.plain = true;

try {
  let sound = 0, parts = 0; // prettier-ignore
  const grow = (): void => opening.progress(sound * 0.5 + (parts / 8) * 0.5);
  await Promise.all([loadSound((d, n) => { sound = d / n; grow(); }), show.load(base, () => { parts++; grow(); })]); // prettier-ignore
  if (!query.has("still")) show.warm();
} catch (error) {
  opening.fail("the light did not catch — please reload");
  throw error;
}
show.lake.plain = touch;
const hands = listen(show, renderer.domElement);
Object.assign(window, { __show: { at: (t: number) => show.draw(t), show, engine, renderer, post: show.post, songTime, startSong }, __ready: true });

if (!query.has("still")) {
  await opening.ready();
  await startSong(Number(query.get("t") ?? 0));
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    hands(dt);
    show.draw(songTime());
    if (document.hidden || dt >= 0.1) return;
    mean += (dt - mean) * 0.04;
    slow = mean > 1 / 47 ? slow + dt : 0;
    if (slow > 2.5 && step < steps.length - 1) { step++; if (step > 1) show.forest.plain = show.lake.plain = true; slow = 0; mean = 1 / 60; size(); } // prettier-ignore
  });
} else opening.fail("");
if (query.has("still")) document.getElementById("opening")!.remove();
