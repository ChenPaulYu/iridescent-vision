/** Everything that sounds: the song and the noises the goddess makes when she is touched. Pictures read `songTime`, never a timer. */
import { BufferPlayer, createEngine, loadAudioBuffer, Sampler } from "@audiorective/core";
import { SONG_LENGTH } from "../score";

const url = (name: string): string => `${import.meta.env.BASE_URL}sounds/${name}.mp3`;
const dB = (x: number): number => 10 ** (x / 20);

export const engine = createEngine((context, { defineGraph }: any) => {
  // the song alone goes a third over full scale, and what is over is cut off with a crackle: all of it leaves through one door, lowered by as much
  const out = new GainNode(context, { gain: 0.72 }); out.connect(context.destination); // prettier-ignore
  const song = new BufferPlayer(context);
  const make = (level: number, release = 0.02, polyphony = 1): Sampler => new Sampler(context, { volume: Math.min(1, level), release, polyphony, steal: "none" });
  const pull = make(dB(-4)), letGo = make(dB(-2)), fly = make(1, 0.02, 3); // prettier-ignore
  const roll = make(1);
  const lift = new GainNode(context, { gain: dB(15) }); // the recording of the rolling is very quiet
  const hits = Array.from({ length: 10 }, () => make(dB(-8), 0.02, 3));
  const hum = Array.from({ length: 3 }, () => make(dB(-10), 1.5));
  // her glass: pieces that come off, and a shard in the water
  const finale = make(1), takes_ = (n: number, level: number): Sampler[] => Array.from({ length: n }, () => make(dB(level), 0.05, 3)), blow = { knock: takes_(4, 0), run: takes_(6, -1) }; // a blow that only cracks her: the hammer, and the crack that tears on from it; and the last one // prettier-ignore
  const glass = { break: Array.from({ length: 6 }, () => make(dB(-5), 0.05, 2)), water: Array.from({ length: 8 }, () => make(dB(-9), 0.05, 2)) }; // prettier-ignore
  // what the hand stirs: roots, water, stone, a sleeper's breath; and two sounds that last as long as it holds on
  const takes = (n: number, level: number, release = 0.05): Sampler[] => Array.from({ length: n }, () => make(dB(level), release, 3));
  const hand = { knock: takes(8, -9), litter: takes(5, -11), creak: takes(6, -7), ripple: takes(8, -9), swirl: takes(5, -9), breath: takes(5, -8), stone: takes(8, -7) }; // prettier-ignore
  const rustle = make(0, 0.3), charge = make(dB(-5), 0.5), field = make(dB(-9), 0.6); // prettier-ignore
  void defineGraph;
  // the poem of the last room, one reading for every line; the analyser says how loud she is
  const voice = Array.from({ length: 6 }, () => make(1, 0.35)), ear = new AnalyserNode(context, { fftSize: 1024 }); // prettier-ignore
  // what is left of the music when the song is over; it steps back while she speaks
  const plunge = make(1, 0.2), shards = make(dB(-2), 0.2), under = make(dB(-6), 0.2), rise = make(dB(-12), 0.4); for (const s of [plunge, shards, under, rise]) s.output.connect(out); // prettier-ignore
  const after = make(1, 2.5), room = new BiquadFilterNode(context, { type: "lowpass", frequency: 1200, Q: 0 }), lean = new BiquadFilterNode(context, { type: "lowshelf", frequency: 170, gain: -6 }), voices = new BiquadFilterNode(context, { type: "peaking", frequency: 520, Q: 0.8, gain: 3 }), bed = new GainNode(context, { gain: 0 }); after.output.connect(room).connect(lean).connect(voices).connect(bed).connect(out); // prettier-ignore
  for (const v of voice) v.output.connect(ear); ear.connect(out); // prettier-ignore
  // the song goes through her: what stretches her closes and tightens it
  const skin = new BiquadFilterNode(context, { type: "lowpass", frequency: 22000, Q: 0 }); const duck = new GainNode(context, { gain: 1 }); song.output.connect(skin).connect(duck).connect(out); // prettier-ignore
  for (const p of [finale, ...Object.values(blow).flat(), pull, letGo, ...hum, ...Object.values(glass).flat(), ...Object.values(hand).flat(), charge, field, rustle]) p.output.connect(out);
  // iron on her: the first half millisecond of it is many times louder than the rest, and is rounded off instead of cut
  const tame = new GainNode(context, { gain: 1 / 6 }), round = new WaveShaperNode(context, { curve: Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 6, a = Math.abs(x); return a < 0.3 ? x : Math.sign(x) * (0.3 + 0.3 * Math.tanh((a - 0.3) / 0.3)); }) }); for (const p of [...hits, fly]) p.output.connect(tame); roll.output.connect(lift).connect(tame); tame.connect(round).connect(out); // prettier-ignore
  return { song, pull, letGo, fly, roll, hits, hum, glass, hand, charge, field, rustle, voice, ear, skin, duck, out, finale, blow, after, room, bed, plunge, shards, under, rise };
});

let startedAt: number | null = null;
let from = 0;

/** Loads the song and the noises. A missing noise is silence; only the song itself is needed to begin. */
export async function loadSound(progress: (done: number, all: number) => void): Promise<void> {
  const { song, pull, letGo, fly, roll, hits, hum, glass, hand, charge, field, rustle } = engine;
  const jobs: [string, (b: AudioBuffer) => void][] = [
    ["bgm", (b) => (song.buffer = b)],
    ["mask_pull", (b) => (pull.sound = b)],
    ["mask_release", (b) => (letGo.sound = b)],
    ["ball_fly2", (b) => (fly.sound = b)],
    ["ball_roll", (b) => (roll.sound = b)],
    ...hits.map((s, i): [string, (b: AudioBuffer) => void] => [`collide/${i + 1}`, (b) => (s.sound = b)]),
    ...hum.map((s, i): [string, (b: AudioBuffer) => void] => [`light${i + 1}`, (b) => (s.sound = b)]),
    ...Object.entries(glass).flatMap(([kind, all]) => all.map((s: Sampler, i: number): [string, (b: AudioBuffer) => void] => [`glass/${kind}${i + 1}`, (b) => (s.sound = b)])),
    ...Object.entries(hand).flatMap(([kind, all]) => all.map((s: Sampler, i: number): [string, (b: AudioBuffer) => void] => [`hand/${kind}${i + 1}`, (b) => (s.sound = b)])),
    ["glass/finale", (b) => (engine.finale.sound = b)], ...Object.entries(engine.blow).flatMap(([kind, all]) => all.map((s: Sampler, i: number): [string, (b: AudioBuffer) => void] => [`glass/${kind}${i + 1}`, (b) => (s.sound = b)])),
    ["after/hum", (b) => (engine.after.sound = b)], ["water/splash", (b) => (engine.plunge.sound = b)], ["water/shards", (b) => (engine.shards.sound = b)], ["water/below", (b) => (engine.under.sound = b)], ["water/gather", (b) => (engine.rise.sound = b)],
    ["hand/charge", (b) => (charge.sound = b)], ["hand/field", (b) => (field.sound = b)], ["hand/rustle", (b) => (rustle.sound = b)],
  ];
  let done = 0;
  await Promise.all(
    jobs.map(async ([name, use]) => {
      try {
        use(await loadAudioBuffer(engine.core.context, url(name)));
      } catch (error) {
        if (name === "bgm") throw error;
        console.warn(`no sound for ${name}`, error);
      }
      progress(++done, jobs.length);
    }),
  );
}

/** How long the room answers after a word: this much of every reading is echo. */
const ECHO = 2.6;
/** Loads the readings of one poem while the song runs. Without them the poem is only written. */
export function loadVoice(poem: number, lines: number): void {
  for (let i = 0; i < lines; i++) loadAudioBuffer(engine.core.context, url(`voice/${poem + 1}-${i + 1}`)).then((b) => (engine.voice[i].sound = b)).catch((error: unknown) => console.warn(`no voice for line ${i + 1}`, error)); // prettier-ignore
}
/** The song makes room for a great blow, and comes back within a second. */
export function makeRoom(): void { const g = engine.duck.gain, t = engine.core.context.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(0.4, t, 0.004); g.setTargetAtTime(1, t + 0.22, 0.28); } // prettier-ignore
/** Says a line. If it does not follow the one before in the poem, that one is cut short. */
export function speak(line: number, follows = false): void { if (!follows) for (const v of engine.voice) v.stopAll(); engine.voice[line]?.trigger(); } // prettier-ignore
/** The music after the song. `open` 0 to 1: how much of the poem has been freed; `voice` 0 to 1: how loud she speaks. Call it once a frame. */
export function afterwards(on: boolean, open: number, voice: number): void {
  const { after, room, bed, core } = engine, now = core.context.currentTime, b = after.sound as AudioBuffer | null; // prettier-ignore
  if (on && b && after.cells.activeVoices.value === 0) after.trigger({ loop: true, loopStart: 0.5, loopEnd: b.duration - 0.5 });
  else if (!on && after.cells.activeVoices.value > 0) after.stopAll();
  const speaks = Math.min(1, voice * 3); bed.gain.setTargetAtTime(on ? (0.68 + 0.22 * open) * (1 - 0.45 * speaks) : 0, now, on ? (speaks > 0.1 ? 0.25 : 1.1) : 0.2); room.frequency.setTargetAtTime(1500 * 7 ** open, now, 0.9); // prettier-ignore
}
/** Seconds that line takes to say. */
export const spoken = (line: number): number => { const b = engine.voice[line]?.sound as AudioBuffer | null; return b ? b.duration - ECHO : 3.4; }; // prettier-ignore
const heard = new Float32Array(1024);
/** How loud she is now, 0 to 1. */
export function voiceLevel(): number { engine.ear.getFloatTimeDomainData(heard); let s = 0; for (const x of heard) s += x * x; return Math.min(1, Math.sqrt(s / heard.length) * 7); } // prettier-ignore

/** Starts the song at `offset` seconds, out of silence within `rise` seconds. Call it from the visitor's first touch. */
export async function startSong(offset = 0, rise = 0): Promise<void> {
  await engine.core.resume();
  engine.song.stop();
  const when = engine.core.context.currentTime + 0.03;
  const v = engine.song.params.volume; v.cancelScheduledValues(0);
  if (rise) v.setValueAtTime(0.03, when).linearRampToValueAtTime(0.3, when + rise * 0.5).linearRampToValueAtTime(1, when + rise); else v.setValueAtTime(1, when); // the ear hears that as an even rise // prettier-ignore
  if (offset < SONG_LENGTH) engine.song.start(when, offset);
  startedAt = when;
  from = offset;
}

/** Seconds of the song that the visitor hears now. Goes on counting after the last note, for the chamber. */
export function songTime(): number {
  return startedAt === null ? 0 : Math.max(from, from + engine.core.time.heard - startedAt);
}

/** Plays one of several takes, never the same twice in a row. */
const before = new Map<Sampler[], number>();
export function any(takes: Sampler[], velocity = 1, pitch = 0): void {
  let i = Math.floor(Math.random() * (takes.length - 1)); if (i >= (before.get(takes) ?? takes.length)) i++; // prettier-ignore
  before.set(takes, i); takes[i].trigger({ velocity, pitch }); // prettier-ignore
}

/** Plays a noise unless it is still sounding, as the first release did. */
export function once(s: Sampler): void {
  if (s.cells.activeVoices.value === 0) s.trigger();
}
