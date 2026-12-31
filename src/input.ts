/** What the visitor's hand does. The gestures are those of the first release, each where its stuff is: throw the iron, pull the rubber, turn the sky, light the glass, catch the words. */
import * as THREE from "three";
import { afterwards, any, engine, makeRoom, once, speak, spoken, voiceLevel } from "./audio/engine";
import { PORTRAIT_LINK } from "./chamber/chamber";
import { LEVEL } from "./lake/lake";
import { clamp, CUE } from "./score";
import type { Show } from "./show";

export function listen(show: Show, canvas: HTMLCanvasElement): (dt: number) => void {
  const at = new THREE.Vector2(0, 0), ray = new THREE.Raycaster(), plane = new THREE.Plane(), out = new THREE.Vector3(), inv = new THREE.Matrix4(); // prettier-ignore
  const down = new Map<number, { x: number; y: number }>();
  let pressed = false, pulling = false, moved = 0, wasMoved = false, over = false, song = 0, pinch = 0; // prettier-ignore
  const aim = (e: PointerEvent): void => { at.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(at, show.camera); }; // prettier-ignore
  const iron = (): boolean => show.time < CUE.soften, soft = (): boolean => show.time >= CUE.soften && show.time < CUE.glass, inside = (): boolean => show.time >= CUE.chamber; // prettier-ignore
  const { pull, letGo, fly, hum, hits, roll, glass, hand, field, rustle } = engine;
  const { skin, blow } = engine; let tight = 0, popping = -1, closed = 0, plucked = 0, cameDown = 0, tapped = -9; // prettier-ignore

  const drag = (): void => {
    // she follows the hand on a plane ten units in front of her
    const n = show.camera.position.clone().sub(show.mask.position).normalize();
    plane.setFromNormalAndCoplanarPoint(n, show.mask.position.clone().addScaledVector(n, 10));
    if (!pulling) {
      inv.copy(show.mask.matrixWorld).invert();
      const again = ray.ray.intersectPlane(plane, out) !== null && show.springs.unhook(out.clone().applyMatrix4(inv), 7), hit = again ? null : show.meets(ray); // prettier-ignore
      if (!hit && !again) return;
      pulling = true;
      if (hit) show.springs.grab(hit.clone().applyMatrix4(inv));
      once(pull); tight = 0;
      canvas.style.cursor = "grabbing";
    }
    if (ray.ray.intersectPlane(plane, out)) { const g = show.springs.grip, d = Math.hypot(out.x - show.mask.position.x - g.x, out.y - show.mask.position.y - g.y), k = clamp((d - 10) / 20); plane.setFromNormalAndCoplanarPoint(n, show.mask.position.clone().addScaledVector(n, 10 + 26 * k * k * (3 - 2 * k))); } // pulled far, she comes out in front of the roots
    if (ray.ray.intersectPlane(plane, out)) show.springs.drag(out.clone().applyMatrix4(inv.copy(show.mask.matrixWorld).invert()));
    // the tighter she is, the higher she sounds
    { const k = [0.5, 0.75, 0.95].filter((x) => show.springs.tension > x).length; if (k > tight) { pull.stopAll(); pull.trigger({ velocity: 0.55 + 0.12 * k, pitch: 2 * k - 3 }); any(hand.creak, 0.25 + 0.15 * k, -9 + k); } tight = k; } // prettier-ignore
  };
  const drop = (): void => {
    if (pulling) {
      const s = show.springs, x = s.grip.x + s.lean.x, y = s.grip.y + s.lean.y, tap = moved < 6 && s.hooks.length > 0; pull.stopAll(); // prettier-ignore
      // let go among the roots she stays hanging there; let go over her face she springs back
      if (soft() && s.hooks.length < 6 && ((x + 0.4) / 17) ** 2 + ((y - 3.4) / 33) ** 2 > 1 && s.tension > 0.3) {
        s.hang(); any(hand.litter, 0.7, -2); any(hand.creak, 0.45, 3); // prettier-ignore
        show.forest.brush(ray.ray.direction, way.set(-s.lean.x, -s.lean.y).normalize().multiplyScalar(5), show.time, false);
      } else { s.release(); if (tap) { popping = 0.15; show.vines.loosen(); any(hand.creak, 0.6, 5); } else once(letGo); } // a touch lets all of it go // prettier-ignore
    }
    pulling = pressed = false;
    canvas.style.cursor = "";
  };
  const scatter = (all: boolean): void => { show.swarm.scatter(all); fly.trigger(); }; // prettier-ignore

  /** The glass can be struck from the moment the light plays on it until it has left her. */
  const brittle = (): boolean => show.time >= CUE.handLight && show.time < CUE.flake + 2.6;
  const strike = (): void => {
    const hit = show.meets(ray); if (!hit) return; // prettier-ignore
    inv.copy(show.mask.matrixWorld).invert(); if (show.shell.strike(hit.applyMatrix4(inv), ray.ray.direction.clone().transformDirection(inv)) && show.shell.burstAt < 0) { const k = show.shell.strained, off = Math.random() - 0.5; any(blow.knock, 0.8 + 0.2 * k, 2 * off); any(blow.run, 0.35 + 0.65 * k, 1.5 * off); } // prettier-ignore
  };
  // ---- what the hand stirs in passing
  const last = new THREE.Vector2(), seen = new THREE.Vector2(), way = new THREE.Vector2(), spot = new THREE.Vector3(), sea = new THREE.Plane(new THREE.Vector3(0, 1, 0), -LEVEL), room = new THREE.Box3(new THREE.Vector3(-200, -140, -200), new THREE.Vector3(200, 140, 200)); // prettier-ignore
  let now = 0, stirred = -9, since = 0, heard = 0, groaned = 0, knocked = 0, shed = 0, speed = 0, held = 0, sighed = 0; // prettier-ignore
  /** Not more often than every `gap` seconds. */
  const ready = (then: number, gap: number): boolean => now - then > gap;
  const wet = (): boolean => show.time >= CUE.glass + 1 && show.time < CUE.chamber;
  /** How far the hand has gone across the picture since the last stroke, and how fast; null while that is too little. */
  const stroke = (least: number): number | null => {
    way.set((at.x - last.x) * show.camera.aspect, at.y - last.y); const l = way.length(); if (l < least) return null; // prettier-ignore
    const v = l / Math.max(0.016, now - since); last.copy(at); since = now; return v; // prettier-ignore
  };
  /** Roots: they are pushed aside, swing back in their own time, knock against one another and shed bits of bark. */
  const push = (): void => {
    if (!ready(heard, 0.2)) return;
    const v = stroke(0.05); if (v === null || v < 0.2) return; // prettier-ignore
    const f = Math.min(1, v / 3); heard = now; // prettier-ignore
    if (soft()) { // the second age: nothing dry is left in them. They close round the hand, groan low, and breathe
      show.forest.brush(ray.ray.direction, way.normalize().multiplyScalar(1.4 + 2.2 * f), show.time, false);
      if (f > 0.15 && ready(groaned, 1.5 + Math.random())) { groaned = now; any(hand.creak, 0.35 + 0.5 * f, -11 + 4 * Math.random()); } // prettier-ignore
      if (ready(sighed, 5)) { sighed = now; any(hand.breath, 0.55, -7 + 2 * Math.random()); } // prettier-ignore
      return;
    }
    show.forest.brush(ray.ray.direction, way.normalize().multiplyScalar(2.5 + 9 * f), show.time);
    if (f > 0.3 && ready(knocked, 0.45 + 0.5 * Math.random())) { knocked = now; any(hand.knock, 0.3 + 0.7 * f, -3 + 5 * Math.random()); } // prettier-ignore
    if (f > 0.45 && ready(groaned, 2.6)) { groaned = now; any(hand.creak, 0.3 + 0.5 * f, -3 + 4 * Math.random()); } // prettier-ignore
    if (f > 0.5 && ready(shed, 1.8)) { shed = now; any(hand.litter, 0.4 + 0.6 * f, -2 + 4 * Math.random()); } // prettier-ignore
  };
  /** Water: rings where it is touched, a swish where the hand is quick. */
  const wade = (force: number, v = 0): void => {
    if (!ray.ray.intersectPlane(sea, spot) || spot.length() > 420) return;
    show.lake.touch(show.time, spot.x, spot.z, force); if (force > 0.3) show.breakImage();
    if (v > 2.4 && ready(groaned, 0.7)) { groaned = heard = now; any(hand.swirl, Math.min(1, v / 6)); } // prettier-ignore
    else if (ready(heard, 0.13)) { heard = now; any(hand.ripple, Math.min(1, 0.35 + force), -4 + 8 * Math.random()); } // prettier-ignore
  };
  /** Stone: what is carved there glows for a while. */
  const feel = (): void => {
    if (stroke(0.09) === null || !ray.ray.intersectBox(room, spot)) return;
    show.chamber.touch(spot); if (ready(heard, 0.24)) { heard = now; any(hand.stone, 0.2 + 0.2 * Math.random(), -4 + 5 * Math.random()); } // prettier-ignore
  };

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    down.set(e.pointerId, { x: e.clientX, y: e.clientY }); aim(e); show.handSeen = Math.max(show.handSeen, 0.5); moved = 0; // prettier-ignore
    if (down.size === 2) { const [a, b] = [...down.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); drop(); return; } // prettier-ignore
    if (e.button !== 0) return;
    pressed = true;
    if (soft()) drag();
    else if (brittle() && show.meets(ray)) strike();
    else if (wet()) wade(0.55);
    else if (iron()) cameDown = e.timeStamp;
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = down.get(e.pointerId), dx = p ? e.clientX - p.x : 0, dy = p ? e.clientY - p.y : 0; // prettier-ignore
    if (p) { p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); } // prettier-ignore
    if (down.size === 2) { const [a, b] = [...down.values()], d = Math.hypot(a.x - b.x, a.y - b.y); zoom((d - pinch) * 0.006); pinch = d; return; } // prettier-ignore
    aim(e); wasMoved = true; // prettier-ignore
    if (pressed && inside()) { show.look.angle -= dx * 0.0042; show.look.tilt = clamp(show.look.tilt + dy * 0.0035, -1.25, 1.25); } // prettier-ignore
  });
  const up = (e: PointerEvent): void => {
    down.delete(e.pointerId);
    // a short touch throws the iron off; a hand that stays takes it
    if (pressed && iron() && held < 0.2 && e.timeStamp - cameDown < 220 && e.type === "pointerup") { scatter(e.timeStamp - tapped < 420); tapped = e.timeStamp; } // prettier-ignore
    if (pressed && inside() && moved < 6) {
      const word = ray.intersectObjects(show.chamber.verse.free, false)[0];
      if (word) show.chamber.verse.pin(word.object, show.time);
      else if (ray.intersectObject(show.chamber.portrait, false)[0]) window.open(PORTRAIT_LINK, "_blank", "noopener");
    }
    drop();
  };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("pointerleave", () => { wasMoved = false; if (!pressed) over = false; }); // prettier-ignore
  const zoom = (d: number): void => { if (inside()) show.look.far = clamp(show.look.far * (1 - d * 0.6), 24, 150); else show.lean = clamp(show.lean + d * 0.35); }; // prettier-ignore
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom(-Math.sign(e.deltaY) * Math.min(0.3, Math.abs(e.deltaY) * 0.0022)); }, { passive: false }); // prettier-ignore
  window.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show.turn = -1; if (e.key === "ArrowRight") show.turn = 1; }); // prettier-ignore

  let hitAt = 0;
  let struckAt = 0; show.swarm.onHit = (k) => { const n = performance.now(); if (k < 0.16 || n - struckAt < 55 + 90 * (1 - k)) return; struckAt = n; const s = hits[Math.floor(Math.random() * hits.length)]; hitAt++; s.trigger({ velocity: 0.35 + 0.65 * k }); }; // prettier-ignore
  show.vines.onTight = () => { any(hand.creak, 0.9, -7); any(hand.knock, 0.45, -9); };
  show.onDip = () => { makeRoom(); engine.plunge.trigger(); setTimeout(() => engine.under.trigger(), 290); };
  show.onGather = () => engine.rise.trigger();
  show.onWin = (who, byHand) => { const v = byHand ? 0.9 : 0.4; if (who === 0) { any(hand.stone, v, -8); any(hand.knock, 0.6 * v, -8); } else if (who === 2) { letGo.stopAll(); letGo.trigger({ velocity: 0.55 * v, pitch: -4 }); } else any(hand.breath, v, 0); }; // prettier-ignore
  show.swarm.onRoll = () => once(roll);
  show.swarm.magnet.onPluck = (load) => { const n = performance.now(); if (n - plucked < 45) return; plucked = n; hits[Math.floor(Math.random() * hits.length)].trigger({ velocity: 0.22, pitch: 5 + Math.min(9, load * 0.2) }); }; // prettier-ignore
  let slammed = 0; show.swarm.magnet.onHome = (k, x, y) => { { const n = performance.now(); if (k > 0.35 && n - slammed > 110) { slammed = n; any(hand.knock, 0.5 + 0.5 * k, -11); } } show.struck = Math.min(1, show.struck + 0.12 * k); show.shove(-x * 0.12 * k, -(y - 3) * 0.04 * k, -5.5 * k); };
  show.shell.onBurst = () => { makeRoom(); engine.finale.trigger(); setTimeout(() => engine.shards.trigger(), 1350); }; // they hang in the air for a second, and then all of them fall into the water
  show.shell.onBreak = (pieces) => { if (pieces) any(glass.break, Math.min(1, 0.45 + pieces * 0.08)); }; // prettier-ignore
  show.chamber.verse.say = speak; show.chamber.verse.length = spoken; // prettier-ignore
  let splashed = 0;
  show.shell.onSplash = (size) => { const now = performance.now(); if (now - splashed < 70 || show.shell.burstAt >= 0) return; splashed = now; any(glass.water, Math.min(1, 0.35 + size * 0.12)); }; // a shower of shards is heard as a few

  /** Once a frame. */
  return (dt) => {
    ray.setFromCamera(at, show.camera); now += dt; if (wasMoved) stirred = now; else if (now - stirred > 0.15) { last.copy(at); since = now; } // prettier-ignore
    if (pressed && soft()) drag();
    else if (pulling) drop();
    // one after another they snap back, and the last one opens the song again
    if (show.springs.hooks.length && show.time >= CUE.surge && popping < 0) { popping = 0.1; show.vines.loosen(); }
    if (popping >= 0 && (popping -= dt) < 0) { const s = show.springs, n = s.hooks.length; if (s.drop()) { letGo.stopAll(); letGo.trigger({ velocity: n === 1 ? 1 : 0.6, pitch: n === 1 ? -8 : n - 5 }); if (n === 1) any(hand.knock, 0.8, -14); show.shove(0, 0, n === 1 ? -26 : -9); popping = n > 1 ? 0.09 : -1; } else popping = -1; } // prettier-ignore
    { const s = show.springs, e = show.shell.burstAt < 0 ? 9 : show.time - show.shell.burstAt, k = soft() ? Math.min(1, (pulling ? s.tension : 0) + 0.38 * s.hung) : e < 0.98 ? 0.85 : 0.8 * show.sunk; // the song holds its breath while the glass hangs
       closed += (k - closed) * (1 - Math.exp(-dt * (k > closed ? 9 : 30))); skin.frequency.setTargetAtTime(22000 * 0.016 ** closed, engine.core.context.currentTime, 0.012); skin.Q.setTargetAtTime(9 * closed, engine.core.context.currentTime, 0.012); } // prettier-ignore
    // the light hangs between the visitor and her
    plane.setFromNormalAndCoplanarPoint(show.camera.getWorldDirection(new THREE.Vector3()).negate(), show.camera.position.clone().setLength(30));
    if (ray.ray.intersectPlane(plane, out)) show.hand.lerp(out, 1 - Math.exp(-dt * 9));
    show.handSeen += ((wasMoved || pressed ? 1 : 0.25) - show.handSeen) * (1 - Math.exp(-dt * 2.5));
    show.company = pressed || now - stirred < 5;
    // iron: a hand that stays down is the stronger magnet
    held = pressed && iron() ? held + dt : 0; const m = show.swarm.magnet.hand, was = m.on; m.on = held > 0.2; // prettier-ignore
    if (m.on) { inv.copy(show.mask.matrixWorld).invert(); { plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 22)); if (ray.ray.intersectPlane(plane, out)) { spot.copy(out).applyMatrix4(inv); m.x = spot.x; m.y = spot.y; m.z = spot.z; } } if (!was) field.trigger({ loop: true, loopStart: 0.5, loopEnd: 4.5 }); } // prettier-ignore
    else if (field.cells.activeVoices.value > 0) field.stopAll();
    // the rustle is as loud as the hand is quick, and lasts as long as it moves among them
    speed += (Math.hypot((at.x - seen.x) * show.camera.aspect, at.y - seen.y) / Math.max(dt, 0.004) - speed) * (1 - Math.exp(-dt * 10)); seen.copy(at);
    if (wasMoved || show.time >= CUE.surge) show.among = show.time > 1 && show.time < CUE.surge && !pulling && !m.on && show.meets(ray) === null; // prettier-ignore
    else if (now - stirred > 2.5) show.among = false;
    const loud = show.among ? Math.min(1, speed / 2.4) ** 0.8 : 0, r = rustle.params.volume; r.value += (0.62 * loud - r.value) * (1 - Math.exp(-dt * (loud > r.value ? 14 : 3.5))); // prettier-ignore
    if (loud > 0.03 && rustle.cells.activeVoices.value === 0) rustle.trigger({ loop: true, loopStart: 0.5, loopEnd: 5.1, offset: 0.5 + 4 * Math.random() });
    else if (r.value < 0.002 && rustle.cells.activeVoices.value > 0) rustle.stopAll();
    if (wasMoved && show.among) push();
    else if (wasMoved && wet() && !(brittle() && over)) { const v = stroke(0.06); if (v !== null && v > 0.2) wade(Math.min(0.3, 0.07 + 0.05 * v), v); } // prettier-ignore
    // the bare head breathes when a hand comes close
    if (show.time > CUE.flake + 2.6 && show.time < CUE.turn && show.company && ready(sighed, 3.6)) { spot.copy(show.face.position).project(show.camera); if (Math.hypot((spot.x - at.x) * show.camera.aspect, spot.y - at.y) < 0.55) { sighed = now; any(hand.breath, 0.9); } } // prettier-ignore
    // glass that is lit sings: three notes in turn, for as long as the light moves on it
    const singing = show.time >= CUE.handLight && show.time < CUE.shake;
    if (brittle() && wasMoved) over = show.meets(ray) !== null;
    if (singing && wasMoved && over) once(hum[song]);
    else if (hum[song].cells.activeVoices.value > 0 && (!singing || !wasMoved || !over)) { hum[song].stopAll(); song = (song + 1) % hum.length; } // prettier-ignore
    if (iron() && !pressed) { if (wasMoved) canvas.style.cursor = show.meets(ray) ? "grab" : ""; } else if (iron()) canvas.style.cursor = m.on ? "grabbing" : ""; // prettier-ignore
    else if (soft() && wasMoved && !pressed) canvas.style.cursor = show.meets(ray) ? "grab" : ""; // she can be taken hold of
    else if (brittle()) { if (wasMoved) canvas.style.cursor = over ? "pointer" : ""; } // prettier-ignore
    else if (!soft() && !inside() && !pressed) canvas.style.cursor = "";
    const moving = wasMoved; wasMoved = false; // prettier-ignore
    { const V = show.chamber.verse; afterwards(show.time > CUE.turn, show.time < CUE.chamber ? 0 : Math.max(V.face, 1 - V.free.length / V.lines.length), V.voice); }
    if (inside()) {
      const face = !pressed && ray.intersectObject(show.chamber.portrait, false).length > 0;
      show.chamber.near = face; if (moving && !face && !pressed) feel();
      show.chamber.verse.voice += (voiceLevel() - show.chamber.verse.voice) * (1 - Math.exp(-dt * 16));
      show.chamber.verse.over = face || pressed ? null : (ray.intersectObjects(show.chamber.verse.free, false)[0]?.object ?? null);
      canvas.style.cursor = face || show.chamber.verse.over ? "pointer" : pressed ? "grabbing" : "grab";
      const v = show.look, way = show.turn; // prettier-ignore
      // the portrait winds the room up; whirled fast enough, the words come home
      v.speed = face ? Math.min(46, v.speed + dt * 14) : v.speed + (0.8 - v.speed) * (1 - Math.exp(-dt * 2.2));
      if (show.chamber.verse.reading) v.speed *= Math.exp(-dt * 4); // the room holds still while she speaks
      if (!pressed) v.angle -= v.speed * way * dt * (show.chamber.verse.reading ? 0.01 : 0.105);
      if (v.speed > 30) show.chamber.verse.gather(show.time);
    }
  };
}
