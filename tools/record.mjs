// node tools/record.mjs out.mp4 1920x1080 fps from to [js] : draws every frame of the show exactly, one after another, and joins them with the song.
// The page posts its frames to this script, so nothing depends on how fast the machine is. PARTS browsers share the work. RATIO=2 draws at twice the size.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
const [out, size, fpsS, fromS, toS, pre = ""] = process.argv.slice(2), [w, h] = size.split("x"), fps = +fpsS, from = +fromS, to = +toS, parts = +(process.env.PARTS ?? 3), dir = out + ".frames", total = Math.round((to - from) * fps); // prettier-ignore
const env = { ...process.env, AGENT_BROWSER_ARGS: "--use-gl=angle,--use-angle=gl-egl,--ignore-gpu-blocklist,--autoplay-policy=no-user-gesture-required" + (process.env.RATIO ? `,--force-device-scale-factor=${process.env.RATIO}` : "") }; // prettier-ignore
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); // prettier-ignore
let done = 0, finish; const all = new Promise((r) => (finish = r)); // prettier-ignore
const server = createServer((q, s) => {
  const chunks = []; s.setHeader("access-control-allow-origin", "*"); s.setHeader("access-control-allow-headers", "*"); // prettier-ignore
  q.on("data", (c) => chunks.push(c)).on("end", () => { s.end(); if (q.method !== "POST") return; writeFileSync(`${dir}/${q.url.slice(1).padStart(6, "0")}.jpg`, Buffer.concat(chunks)); if (++done === total) finish(); }); // prettier-ignore
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const port = server.address().port, names = Array.from({ length: parts }, (_, i) => `rec${process.pid}_${i}`), ab = (s, ...a) => execFileSync("agent-browser", ["--session", s, ...a], { env, encoding: "utf8", timeout: 90000 }); // prettier-ignore
const url = (process.env.URL_ ?? "http://127.0.0.1:5174/") + "?still";
try {
  await Promise.all(names.map(async (s, i) => {
    ab(s, "open", "about:blank"); ab(s, "set", "viewport", w, h); ab(s, "open", url); // prettier-ignore
    for (let k = 0; k < 80 && ab(s, "eval", "String(!!window.__ready)").trim() !== '"true"'; k++) await new Promise((r) => setTimeout(r, 400));
    if (pre) ab(s, "eval", pre);
    const a = Math.floor((total * i) / parts), b = Math.floor((total * (i + 1)) / parts);
    ab(s, "eval", `void (async()=>{const c=__show.renderer.domElement,g=c;for(let i=${a};i<${b};i++){__show.at(${from}+i/${fps});const x=await new Promise(r=>g.toBlob(r,'image/jpeg',.95));await fetch('http://127.0.0.1:${port}/'+i,{method:'POST',body:x})}})();1`);
  })); // prettier-ignore
  const tick = setInterval(() => console.log(`${done}/${total}`), 15000);
  await Promise.race([all, new Promise((_, no) => setTimeout(() => no(new Error(`only ${done}/${total}`)), +(process.env.LIMIT ?? 900) * 1000))]); clearInterval(tick); // prettier-ignore
} finally { for (const s of names) try { ab(s, "close"); } catch {} server.close(); } // prettier-ignore
if (readdirSync(dir).length !== total) throw new Error("frames missing");
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", `${dir}/%06d.jpg`, "-ss", String(from), "-i", "public/sounds/bgm.mp3", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", process.env.CRF ?? "17", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-t", String(to - from), "-movflags", "+faststart", out], { stdio: "inherit" }); // prettier-ignore
if (r.status === 0 && !process.env.KEEP) rmSync(dir, { recursive: true });
process.exit(r.status ?? 1);
