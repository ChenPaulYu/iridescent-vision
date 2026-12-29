/** Everything that sounds: the song and the noises the goddess makes when she is touched. Pictures read `songTime`, never a timer. */
import { BufferPlayer, createEngine, loadAudioBuffer, Sampler } from "@audiorective/core";
import { SONG_LENGTH } from "../score";

const url = (name: string): string => `${import.meta.env.BASE_URL}sounds/${name}.mp3`;
const dB = (x: number): number => 10 ** (x / 20);

export const engine = createEngine((context, { defineGraph }: any) => {
  const song = new BufferPlayer(context);
  const make = (level: number, release = 0.02, polyphony = 1): Sampler => new Sampler(context, { volume: Math.min(1, level), release, polyphony, steal: "none" });
  const pull = make(1), letGo = make(1), fly = make(1, 0.02, 3); // prettier-ignore
  const roll = make(1);
  const lift = new GainNode(context, { gain: dB(15) }); // the recording of the rolling is very quiet
  const hits = Array.from({ length: 10 }, () => make(dB(-5), 0.02, 3));
  const hum = Array.from({ length: 3 }, () => make(dB(-10), 1.5));
  void defineGraph;
  for (const p of [song, pull, letGo, fly, ...hits, ...hum]) p.output.connect(context.destination);
  roll.output.connect(lift).connect(context.destination);
  return { song, pull, letGo, fly, roll, hits, hum };
});

let startedAt: number | null = null;
let from = 0;

/** Loads the song and the noises. A missing noise is silence; only the song itself is needed to begin. */
export async function loadSound(progress: (done: number, all: number) => void): Promise<void> {
  const { song, pull, letGo, fly, roll, hits, hum } = engine;
  const jobs: [string, (b: AudioBuffer) => void][] = [
    ["bgm", (b) => (song.buffer = b)],
    ["mask_pull", (b) => (pull.sound = b)],
    ["mask_release", (b) => (letGo.sound = b)],
    ["ball_fly2", (b) => (fly.sound = b)],
    ["ball_roll", (b) => (roll.sound = b)],
    ...hits.map((s, i): [string, (b: AudioBuffer) => void] => [`collide/${i + 1}`, (b) => (s.sound = b)]),
    ...hum.map((s, i): [string, (b: AudioBuffer) => void] => [`light${i + 1}`, (b) => (s.sound = b)]),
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

/** Starts the song at `offset` seconds. Call it from the visitor's first touch. */
export async function startSong(offset = 0): Promise<void> {
  await engine.core.resume();
  engine.song.stop();
  const when = engine.core.context.currentTime + 0.03;
  if (offset < SONG_LENGTH) engine.song.start(when, offset);
  startedAt = when;
  from = offset;
}

/** Seconds of the song that the visitor hears now. Goes on counting after the last note, for the chamber. */
export function songTime(): number {
  return startedAt === null ? 0 : Math.max(from, from + engine.core.time.heard - startedAt);
}

/** Plays a noise unless it is still sounding, as the first release did. */
export function once(s: Sampler): void {
  if (s.cells.activeVoices.value === 0) s.trigger();
}
