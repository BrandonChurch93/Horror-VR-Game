# 05 · Architecture

What every phase relies on. Inner workings are the builder's choice; a better structure is allowed if it keeps these rules and is logged.

## Stack

- three.js r187 on WebGL2, Vite, plain JavaScript modules. No game engine and no UI framework. WebGPU is not used: it is unproven on the Quest browser and in this workspace's recorder (UNKNOWN), while WebGL2 is MEASURED to run here in software.
- WebXR through three.js. An emulated Quest 3 (`iwer`) drives the VR path in automated tests.
- Rapier (deterministic physics) for thrown and broken things. The player and the creatures move on the Round 15 walking grid, not on physics.
- Web Audio for 3D sound, room echo and the layered warning music.
- Build-time tools in `pipeline/`: Blender 4.5 LTS headless, Python mesh tools, glTF Transform. Nothing under a GPL or AGPL licence ships to the browser (Blender only makes files).
- Playwright on the workspace's own Chromium for tests, stills and recording. ffmpeg for video and sound.
- Phase 0 pins every version in `package.json` and `kit/PROGRESS.md`.

## One game, three settings

| Setting | For | What changes |
|---|---|---|
| `quest` | Play, in the Quest 3 browser | Lighter creature and room copies, small textures, one live shadow, cone beams, one camera feed drawn at a time |
| `desktop` | Play, on a computer or a Quest wired to a PC | Full rooms, glow, grain, soft shadows, fog light |
| `film` | Recording only | Everything on, many samples per frame, 4K textures, mirror floors, depth of field, motion blur |

The rules, the map, the creatures' behaviour and the sound are identical in all three. Only the drawing changes. Settings live in `config/showcase.json`, `tiers`.

## The rules engine

- `src/sim/` is the Round 15 simulator turned into the game's own rules: the director (wakes, faults, turn-taking), the three creature brains, light, sound and sight. It has no drawing code and runs the same in the browser and in Node.
- It thinks four times a second on the walking grid, as in Round 15. Bodies, hands and the camera move smoothly between those steps.
- The player is an interface with two users: the real player, and the Round 15 scripted players (careless, average, careful).
- `npm run balance` plays 1,500 scripted nights through the game's own rules and prints the win rates beside the Round 15 numbers (4.7, 54.7 and 71.2 percent). A rules change that moves them is shown, never silent.
- Paths are searched when needed. The Round 15 all-pairs distance table is 130 MB (MEASURED) and is not shipped; `npm run nav` rebuilds it for tests.

## Determinism

A night is a pure function of its seed and the player's inputs. A film frame is a pure function of its frame number.

- No `Math.random`, `Date.now` or `performance.now` in anything that reaches a pixel or a rule. One seeded generator with a named stream per system.
- Fixed steps: rules at 4 a second, bodies and physics at 60 a second, drawing in between by blending.
- A take is a seed, an input track and a list of staged cues. Replaying a take gives the same night, so any frame can be drawn alone and in any order. `npm run determinism` proves it.
- Sound never changes a pixel.

## The frame interface and modes

`window.__game` with at least `ready`, `info()`, `setTier()`, `setFormat()`, `loadTake()`, `renderFrame(n)`, `film()`, `filmState(n)`, `night()` (the rules state, for tests).

Modes by `?mode=`: `live` (what a player uses), `capture` (draws only when asked; every helper and the final render), `autopilot` (plays the film for a look), `probe` (frame rate on a real graphics card or headset, ending in text Brandon can copy), `bot` (a scripted player in the real 3D game, for tests and for finding film takes).

## Folders

```
config/            showcase.json (every number and name), rules.json (the night)
data/              map.json, nav.json, small tables
src/sim/           the rules engine                         (build)
src/game/          player, hands, tablet, jobs, hiding, doors, physics, flow   (build)
src/creatures/     bodies, rigs, movement, catches          (build: behaviour; quality: surface)
src/world/         rooms, materials, light, air, effects    (quality)
src/core/          renderer, settings, seeded random, time, post   (quality: look settings)
src/audio/         3D sound, echo, music layers
src/film/          takes, cameras, the cut
src/capture/       the frame interface
pipeline/          Blender and mesh scripts, light baking, picture-to-3D
tools/             helper commands (clock, still, sheet, balance, gate, status ...)
public/            what ships
references/        approved/ (never edited), rooms/, drafts/
kit/               this kit, PROGRESS.md, CLOCK.json, FAULTS.md, shared/
out/  deliver/     kept stills and clips; files for Brandon
```

## Hosting

- While building: a Perplexity-hosted preview from `dist/`, updated at each phase gate.
- The Quest browser needs a public https address with no sign-in. That is asked of Brandon at Phase 2 and nothing public is created before he says yes.
- `npm run build` on a clean clone makes the whole static site: relative paths, no server, no outside calls, no saved browser data.
- No file over 50 MB in git. Large films stay out of git until the final handoff.

## Helper commands

`build`, `clock`, `status`, `still`, `sheet`, `compare`, `seq`, `balance`, `nav`, `determinism`, `xrtest`, `gate`, `budget`, `film`, `render:local`, `review`. Long ones run detached in resumable chunks with a log, and check free disk first.
