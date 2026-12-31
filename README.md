# Iridescent Vision

An interactive music video that runs in the browser. A goddess is remade by every age that believed in her: she waits as magnetic stone in a forest of roots and draws iron out of the dark, turns to garnet rubber when the magnet dies, then to glass over dark water that cracks, bursts and leaves her bare. Her image in the water turns against her, all her ages tear at her, and on the last note she falls in. Letters rise and are her face for a while. What is left is a stone room with words in the air and a few voices humming.

**Live: <https://chenpaulyu.github.io/iridescent-vision/>** (sound on)

## What you can do

| When | Gesture |
|---|---|
| Before | Touch anywhere to begin, also while it is still loading. Stay on it and the light gathers strength first. |
| 0:00 | Click to throw off the iron that clings to her; the magnet draws it back. A double click throws all of it. |
| 0:00 | Hold on to her and draw the iron away: it clings, comes off piece by piece and follows your hand. Let go and it slams back, the harder the further it was. Every blow makes her carving glow brighter, and that stays. |
| 0:00 | Push through the roots: they give way, swing back in their own time, rustle and knock against each other. |
| 0:29 | Take hold of her and pull. Let go over her face and she springs back; let go among the roots and one of them comes down, winds itself round the tip and draws tight, up to six of them. Take a tip back to hang it elsewhere, or touch her and all of them let go. The tighter she is, the duller the song. |
| 0:29 | The roots are alive now: they lean towards your hand, and something warm runs along them where you touched. |
| 1:08 | Strike the glass: cracks run from every blow, a piece falls out where you strike often, and in the end all of it bursts. Move over it to light it and make it sing. The left and right arrow keys turn the view. |
| 1:08 | Touch the water, or draw your hand through it. |
| 1:55 | Her image in the water is no longer hers: iron, rubber and she herself fight over it, and at two minutes over her. The side on which your hand lies wins; in the middle she does. Touch the water and the image is thrown aside. |
| 2:17 | Drag to look round. Glide over the walls and the carving glows. The poem turns round the portrait in rings: touch a ring and it opens into its line and is spoken. Open them all, or stay on the portrait until the room whirls, and the letters become her face and say the whole poem. Touch the portrait to meet the artist. |

The wheel or a pinch leans in at any time. If you touch nothing, everything still happens on time.

## How it is built

```
src/
├── score.ts          when everything happens, in seconds of the song (frozen by tests/score.test.ts)
├── shots.ts          where the lens stands: in front of her; it only ever goes slowly in, with a new place where the world changes
├── show.ts           paints the picture that belongs to second t
├── input.ts          the visitor's hand
├── opening/          the first page: a seed of light in the dark, the title and one line
├── audio/engine.ts   the song and the noises, on @audiorective/core
├── forest/           the root forest: one lit tile that repeats along the passage and upward; and the roots that catch her
├── her/              her two bodies, one material for all four ages, the quarrel over her, and her face of letters
├── dance.ts          what her body does with single sounds, where the blows land, and how she is torn
├── physics/          iron on a magnet, a body of rubber, a shell of glass: solved sixty times a second
├── metal/            the steel balls that the magnet draws in
├── orbit/            haze, engraved rings, the ring of sparks
├── lake/             the black water, its reflection and splashes, and the aisle of giant roots
├── chamber/          the carved room
└── stage/           depth of field, glow and film grain, and how finely the scene is drawn
```

- **The picture is a function of song time.** Any second can be opened directly (`?t=85`), looks the same on every screen, and can be rendered frame by frame. Only what a visitor did is remembered.
- **The light in the forest was traced in Blender** and is stored per vertex, so the browser draws thousands of roots without computing shadows.
- **The glass really bends what stands behind it:** the scene is drawn once without the mask, and the mask reads that picture through its own thickness.
- **Slow machines** give up the finest roots and reflections before the mask loses sharpness, and get back what they gave up when there is time for it.

## Work on it

```bash
npm install
npm run dev         # http://localhost:5174
npm test
npm run build
npm run deploy      # publishes dist/ to GitHub Pages
```

| Tool | Makes |
|---|---|
| `tools/blender/forest.py` | `public/data/forest.bin`: grows and lights the roots |
| `tools/blender/her.py` | `public/data/her.bin`: her bodies, from `art/models` |
| `tools/field.py` | `public/data/touch.bin`: the shape of her mask, for whatever touches it |
| `tools/carving.py` | the carving on the mask |
| `tools/calm.py` | `public/sounds/after/hum.mp3`: takes the flutter out of the humming in the chamber, and makes it loop |
| `tools/voice.py` | `public/sounds/voice`: cuts the readings into lines and puts them into a stone room |
| `tools/skin.py` | `public/tex/skin.webp`: the skin of the head from the first release, seen from the front |
| `tools/stone.py` | the carved walls |
| `tools/shoot.mjs`, `tools/record.mjs` | exact stills, and the whole film frame by frame |
| `tools/play.mjs` | plays the site with a real mouse and checks every gesture |

The Blender scripts need `pip install bpy numpy` on Python 3.11 and a GPU. `docs/style-anchor.md` holds the rules for colour and tone; `docs/first-release/` describes the version this one replaces.

## Credits

- **Song and original music video:** *Iridescent Vision*, [Sonia Calico feat. Taj Raiden](https://www.youtube.com/watch?v=ybhHULq5148); visuals of the video by Celso Urroz.
- **First interactive version (2019):** Sonia Lai, [lojoyu](https://github.com/lojoyu) and [Paul Chen](https://github.com/ChenPaulYu). The mask, the head, the portrait and the sounds come from it ([original repository](https://github.com/Sonia-lai/Iridescent-Vision)).
- **Remake (2026):** Paul Chen.
- **Sounds of glass, roots, water, stone, field and breath** (`public/sounds/glass`, `public/sounds/hand`, `public/sounds/water`): generated with OpenAI's sound model.
- **The voice in the last room** (`public/sounds/voice`): a synthetic voice made with OpenAI's sound model; no real person speaks.
- Bark and rock scans from [Poly Haven](https://polyhaven.com) (CC0). Typeface Gelasio (OFL).
