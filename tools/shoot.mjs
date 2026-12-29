// node tools/shoot.mjs outdir 1920x1080 t1,t2,... [js to run first] : exact stills of the running dev server (real GPU, WebGL 2)
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const [out, size, times, pre = ""] = process.argv.slice(2), [w, h] = size.split("x"), s = "shoot" + process.pid; // prettier-ignore
const env = { ...process.env, AGENT_BROWSER_ARGS: process.env.SW ? "--use-angle=swiftshader,--enable-unsafe-swiftshader,--autoplay-policy=no-user-gesture-required" : "--use-gl=angle,--use-angle=gl-egl,--ignore-gpu-blocklist,--autoplay-policy=no-user-gesture-required" };
const ab = (...a) => execFileSync("agent-browser", ["--session", s, ...a], { env, encoding: "utf8", timeout: 60000, maxBuffer: 1e9 });
mkdirSync(out, { recursive: true });
try {
  ab("open", "about:blank"); ab("set", "viewport", w, h); ab("open", (process.env.URL_ ?? "http://127.0.0.1:5174/") + (process.env.Q ?? "")); // prettier-ignore
  for (let i = 0; i < 160 && ab("eval", "String(!!window.__ready)").trim() !== '"true"'; i++) await new Promise((r) => setTimeout(r, 500));
  if (pre) console.log(ab("eval", pre).trim());
  for (const t of times.split(",")) {
    const d = JSON.parse(ab("eval", `(()=>{__show.at(${t});return __show.renderer.domElement.toDataURL('image/png')})()`));
    writeFileSync(`${out}/${String(t).padStart(6, "0")}.png`, Buffer.from(d.slice(22), "base64"));
  }
  const e = ab("errors").trim(), c = ab("console").split("\n").filter((x) => /error|warn/i.test(x)).slice(0, 8).join("\n"); // prettier-ignore
  if (e || c) console.log("ERRORS", e, c);
  console.log(ab("eval", "JSON.stringify({...__show.renderer.info.render,...__show.renderer.info.memory})").trim());
} finally { try { ab("close"); } catch {} } // prettier-ignore
