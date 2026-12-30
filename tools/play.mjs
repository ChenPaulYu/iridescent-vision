// node tools/play.mjs outdir [WxH] : plays the running site with a real mouse, in real time, and checks what each gesture does
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
const out = process.argv[2], [w, h] = (process.argv[3] ?? "1280x720").split("x").map(Number), s = "play" + process.pid; // prettier-ignore
const env = { ...process.env, AGENT_BROWSER_ARGS: "--use-gl=angle,--use-angle=gl-egl,--ignore-gpu-blocklist,--autoplay-policy=no-user-gesture-required" };
const ab = (...a) => execFileSync("agent-browser", ["--session", s, ...a.map(String)], { env, encoding: "utf8", timeout: 60000 }).trim(), js = (c) => { const r = ab("eval", c); try { return JSON.parse(JSON.parse(r)); } catch { try { return JSON.parse(r); } catch { return r; } } }, wait = (ms) => new Promise((r) => setTimeout(r, ms)); // prettier-ignore
mkdirSync(out, { recursive: true });
const ok = [], say = (name, pass, more = "") => { ok.push(pass); console.log(`${pass ? "ok  " : "FAIL"} ${name} ${typeof more === "string" ? more : JSON.stringify(more)}`); }; // prettier-ignore
const mouse = (...a) => ab("mouse", ...a), cx = w / 2, cy = h / 2; // prettier-ignore
/** Counts every sound that starts, by listening at the samplers. */
const SPY = `(async()=>{const e=__show.engine;window.__n={pull:0,letGo:0,fly:0,roll:0,hit:0,hum:0};const w=(o,k)=>{const f=o.trigger.bind(o);o.trigger=(x)=>{__n[k]++;return f(x)}};for(const k in e.glass){__n[k]=0;e.glass[k].forEach(x=>w(x,k))}w(e.pull,'pull');w(e.letGo,'letGo');w(e.fly,'fly');w(e.roll,'roll');e.hits.forEach(o=>w(o,'hit'));e.hum.forEach(o=>w(o,'hum'));return 1})()`; // prettier-ignore
const go = async (t) => { js(`(__show.startSong(${t}),1)`); await wait(700); }, state = () => js(`JSON.stringify({n:window.__n,t:+__show.songTime().toFixed(2),ten:+__show.show.springs.tension.toFixed(2),lean:+__show.show.lean.toFixed(2),orbit:+__show.show.orbit.toFixed(2),turn:__show.show.turn,x:+__show.show.camera.position.x.toFixed(1)})`); // prettier-ignore
try {
  ab("open", "about:blank"); ab("set", "viewport", w, h); ab("open", process.env.URL_ ?? "http://127.0.0.1:5174/"); // prettier-ignore
  for (let i = 0; i < 80 && js("String(document.querySelector('#opening.ready')!==null)") !== true; i++) await wait(300);
  ab("screenshot", `${out}/0-opening.png`);
  ab("click", "#opening .seed"); js(SPY); await wait(1800); // prettier-ignore
  let a = state(); say("the seed starts the song", a.t > 0.5 && a.t < 20, a); // prettier-ignore
  await go(45.9); mouse("move", cx, cy + 40); await wait(120); say("the hand says that she can be held", js("document.querySelector('canvas').style.cursor") === "grab"); mouse("down"); mouse("move", cx + 60, cy + 10); await wait(250); mouse("move", cx + 150, cy - 40); await wait(500); // prettier-ignore
  a = state(); ab("screenshot", `${out}/1-pull.png`); say("pulling her stretches and sounds", a.ten > 0.2 && a.n.pull === 1, a); // prettier-ignore
  mouse("up"); await wait(900); a = state(); say("letting go sounds and she springs back", a.n.letGo === 1 && a.ten < 0.15, a); // prettier-ignore
  mouse("move", 40, 40); mouse("down"); mouse("move", 90, 90); await wait(200); mouse("up"); a = state(); say("pulling at nothing does nothing", a.n.pull === 1, a.n); // prettier-ignore
  ab("mouse", "wheel", "-600"); await wait(600); const near = state(); say("the wheel leans in", near.lean > 0.05, near.lean); ab("mouse", "wheel", "3000"); await wait(500); say("and back, not further", state().lean === 0, state().lean); // prettier-ignore
  await go(8); a = state(); say("the metal lands by itself", a.n.hit > 0, a.n); mouse("move", cx, cy); const f0 = a.n.fly; mouse("down"); mouse("up"); await wait(350); ab("screenshot", `${out}/2-scatter.png`); a = state(); say("a click throws the metal", a.n.fly === f0 + 1, a.n); // prettier-ignore
  await wait(900); mouse("down"); mouse("up"); mouse("down"); mouse("up"); await wait(400); ab("screenshot", `${out}/3-all.png`); say("a double click throws all of it", state().n.fly === f0 + 3, state().n); // prettier-ignore
  await go(72); const h0 = state().n.hum; for (let i = 0; i < 8; i++) { mouse("move", cx - 40 + i * 12, cy - 30 + i * 6); await wait(60); } ab("screenshot", `${out}/4-light.png`); say("light moving on the glass hums", state().n.hum > h0, state().n); // prettier-ignore
  { const g0 = state().n; mouse("move", cx + 10, cy - 60); mouse("down"); mouse("up"); await wait(500); const g1 = state().n, left = +js("__show.show.shell.left"); say("a blow cracks the glass and breaks pieces out", g1.crack === g0.crack + 1 && left < 1, { left, ...g1 }); ab("screenshot", `${out}/4b-struck.png`); // prettier-ignore
    for (let i = 0; i < 26 && +js("__show.show.shell.left") > 0; i++) { mouse("move", cx - 60 + ((i * 47) % 120), cy - 150 + ((i * 83) % 260)); mouse("down"); mouse("up"); await wait(110); } await wait(1500); const g2 = state().n; say("struck often enough, all of it comes down", +js("__show.show.shell.left") < 0.05 && g2.shatter > 0 && g2.water > 0, { left: +js("__show.show.shell.left"), ...g2 }); ab("screenshot", `${out}/4c-shattered.png`); } // prettier-ignore
  mouse("move", 20, 20); await go(72);
  const x0 = state().x; ab("press", "ArrowLeft"); await wait(2500); const x1 = state(); ab("press", "ArrowRight"); say("the left arrow turns the sky the other way", x1.turn === -1 && x1.orbit < -0.2, x1.orbit); // prettier-ignore
  await go(100); const h1 = state().n.hum; for (let i = 0; i < 6; i++) { mouse("move", cx + i * 9, cy); await wait(50); } say("no hum once she shakes", state().n.hum === h1); // prettier-ignore
  await go(131); await wait(2500); ab("screenshot", `${out}/5-chamber.png`);
  const charms = () => js(`JSON.stringify(__show.show.chamber.free.map(m=>{const p=m.position.clone().project(__show.show.camera);return [Math.round((p.x+1)/2*innerWidth),Math.round((1-p.y)/2*innerHeight),p.z]}).filter(p=>p[2]<1&&p[0]>20&&p[0]<innerWidth-20&&p[1]>20&&p[1]<innerHeight-20))`);
  const n0 = js("__show.show.chamber.free.length"), c = charms()[0]; if (c) { mouse("move", c[0], c[1]); const d = charms()[0]; mouse("move", d[0], d[1]); mouse("down"); mouse("up"); await wait(900); } say("touching a flying line pins it", js("__show.show.chamber.free.length") < n0, [n0, js("__show.show.chamber.free.length")]); ab("screenshot", `${out}/6-pinned.png`); // prettier-ignore
  const an = js("__show.show.look.angle"); mouse("move", 200, h - 80); mouse("down"); mouse("move", 420, h - 160); mouse("up"); say("dragging looks round the room", Math.abs(js("__show.show.look.angle") - an) > 0.4); // prettier-ignore
  js("(__show.show.chamber.gather(__show.songTime()),1)"); await wait(3000); ab("screenshot", `${out}/7-poem.png`); // prettier-ignore
  const e = ab("errors"), l = ab("console").split("\n").filter((x) => /error|warn/i.test(x)); say("no errors", !e && !l.length, (e + l.join("|")).slice(0, 300)); // prettier-ignore
} finally { try { ab("close"); } catch {} } // prettier-ignore
process.exit(ok.every(Boolean) ? 0 : 1);
