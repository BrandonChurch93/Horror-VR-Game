# Progress

The Builder's memory. Read it at the start of every run and after every compaction. Keep every section. Write `none` where there is nothing.

## Status

- Build: running since Dec 10, 2026 (Brandon: "You may start build everything start to finish")
- Phase: 1, The look sample (Phase 0 finished Dec 10, 11:51 PM MT)
- Review: not reached
- Quality check: not reached
- Extensions: 0
- Shared rules: `kit/shared/` copied from `studio-workflow` at commit 165d26fc1d74
- Review page: none
- Live address: none
- Repo: public, branch `build`
- Wake-up: see "Running jobs"

## Latest pictures

- `deliver/Horror VR Game - 01 - Approved creatures and catches the build is held to - 1600x1540.jpg` (sent with the first status, Dec 10)
- `deliver/Horror VR Game - 02 - Sculpture court grey-box drawn by the frame capture - 1600x900.jpg` (second status, Dec 10)
- `deliver/Horror VR Game - 03 - Whole museum grey-box drawn from the map data - 1600x900.jpg` (second status, Dec 10)

## Clock

36 hours, picked by Brandon on Dec 10, 2026 at 11:27 PM MT ("Set the quality clock to 36 hours"). Not started: it starts when the first unit has no stand-in left. Used 0, left 36.

## Phases

| Phase | Plain summary (one line) | Brandon receives | Status |
| --- | --- | --- | --- |
| 0 | Ground truth: repo, kit, scaffold, tools, measurements | The plan and the first status | done |
| 1 | The look sample: the Sculpture court finished to the Film setting | One still beside its room picture, a six second clip | in progress |
| 2 | The grey-box night: the whole game on stand-ins | The live address and how to open it on the Quest | pending |
| 3 | The museum: the other 13 rooms | Each room's still as it lands | pending |
| 4 | The three creatures, one at a time, with their catches | A sheet, two stills and three catches per creature | pending |
| 5 | Hands, jobs, hiding, screens: the finished game | The live address and a capture of a full night | pending |
| 6 | Sound, once there is a budget | Audio clips to judge | waiting on Brandon's number |
| 7 | The film: takes, cameras, cut, preview | The preview film. Review stop | pending |
| 8 | Quality finish, final render, delivery | Both cuts, portfolio files, review page | pending |

## Phase 0 steps

- [x] Project folder, approved pictures with hashes, map data, simulator copied in
- [x] Kit written: `kit/00` to `kit/13`, `AGENTS.md`, configs
- [x] `config/rules.json` made from the Round 15 sources; `npm run balance` matches Round 15
- [x] Master plan assembled and shared
- [x] Repo created and `build` pushed (public, `https://github.com/BrandonChurch93/Horror-VR-Game`)
- [x] Wake-up set: "Horror VR Game - build wake-up", every 15 minutes, until Jan 1, 2027
- [x] `npm run clock`, `npm run gate` (approved-picture hashes, file sizes, keys, free disk, branch). Scores live in `kit/SCORES.json`
- [x] Vite and three r187 scaffold; settings quest, desktop, film; seeded random with named streams (`src/core/random.js`); fixed steps, 60 a second for bodies and every 15th for the rules (`src/core/time.js`). The test room is the whole museum grey-box from `data/map.json` (`src/world/greybox.js`), with creature stand-ins where they wake
- [x] The frame interface `window.__game` (`src/capture/interface.js`) and the modes live, capture, autopilot, probe; `npm run still`. `bot` mode and `night()` wait for the rules in the browser
- [x] `npm run determinism` on a test room: PASS (see QA results)
- [x] Frame time per setting on a test room in the test browser; largest picture; recorded under Workspace record (`npm run measure`)
- [x] Blender 4.5.3 LTS at `/home/user/workspace/tools/blender-4.5.3-linux-x64/blender`; `pipeline/blender/selftest.py` bakes light on the processor and exports glTF
- [x] `npm run nav`: path search on demand (`src/sim/paths.js`), `--rebuild` writes `data/dist.u16`, `--parity` compares with the Round 15 table: PASS, no entry differs
- [x] Simulator moved to shared modules for browser and Node, results unchanged: `src/sim/night.js` (the rules), `src/sim/paths.js` (distances), `src/sim/presets.js`. The frozen Round 15 files are in `tools/frozen/` and are only used by `npm run balance -- --original`

## Units

| Unit | State | Rounds run | Score | Lowest of the five | Commit | What ended its loop |
| --- | --- | --- | --- | --- | --- | --- |
| Room: Sculpture court | not started | 0 | | | | |
| Room: Great Hall | not started | 0 | | | | |
| Room: Armour hall | not started | 0 | | | | |
| Room: Antiquities | not started | 0 | | | | |
| Room: Paintings | not started | 0 | | | | |
| Room: Lobby | not started | 0 | | | | |
| Room: Service corridor | not started | 0 | | | | |
| Room: Security office | not started | 0 | | | | |
| Room: Restrooms | not started | 0 | | | | |
| Room: Staff room | not started | 0 | | | | |
| Room: Loading dock | not started | 0 | | | | |
| Room: Storage | not started | 0 | | | | |
| Room: Workshop | not started | 0 | | | | |
| Room: Plant room | not started | 0 | | | | |
| Creature: The Statue (S22) | not started | 0 | | | | |
| Creature: The Lamplighter (M47) | not started | 0 | | | | |
| Creature: The Listener (L7) | not started | 0 | | | | |
| Catch C1 | not started | 0 | | | | |
| Catch C2 | not started | 0 | | | | |
| Catch C3 | not started | 0 | | | | |
| Catch C4 | not started | 0 | | | | |
| Catch C5 | not started | 0 | | | | |
| Catch C6 | not started | 0 | | | | |
| Catch C7 | not started | 0 | | | | |
| Catch C8 | not started | 0 | | | | |
| Catch C9 | not started | 0 | | | | |
| Hands and flashlight | not started | 0 | | | | |
| Tablet | not started | 0 | | | | |
| Title screen | not started | 0 | | | | |
| The film | not started | 0 | | | | |

### Parts

none yet

## Sound

- ElevenLabs budget: 0. Brandon has not given a number (asked Dec 10, 2026; recommended 45,000, lean 33,000)
- Ledger: no calls made, 0 credits spent

## Workspace record

MEASURED Dec 10, 2026:

- 2 processor cores, 7 GB memory, 9.9 GB free disk, no graphics card
- Test browser: Chromium at `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`, driven by `/home/user/workspace/horror-plan/node_modules/playwright-core` (1.59.1) with `executablePath` set. Without `executablePath` it fails
- WebGL2 by software (SwiftShader through ANGLE), largest texture 8,192, floating-point render targets yes. Launch flags: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`
- Balance run: 1,500 nights for each of three scripted players in 41 s
- Frame time per setting, Dec 10, 11:46 PM MT, grey-box museum with one shadowed flashlight and ten small lights, 12 draw calls, 19,592 triangles, software renderer:
  - quest at 1280x720: 387.9 ms a frame (worst 391.4)
  - desktop at 1280x720: 379.3 ms a frame (worst 413.7)
  - desktop at 1920x1080: 793.9 ms a frame (worst 858.7)
  - film at 1920x1080: 871 ms a frame (worst 919.1)
  - film at 3840x2160: 3020.4 ms a frame (worst 3403.4)
  - These are this workspace's software numbers. The Quest and the gaming PC are UNKNOWN until `?mode=probe` runs on them
- Largest picture: asked 7680x4320, drew 7680x4320, no error
- Blender self-test: 256 px bake at 16 samples in 1.63 s; glTF export written
- Path search: 1.264 ms for one node to all 8,069 (slowest 11.3 ms), in Node
- Free disk after Blender and packages: 8.5 GB

## Tool record

MEASURED Dec 10, 2026:

- Helper commands that exist: `npm run balance` (and `-- --original`, `-- --table`), `clock`, `gate`, `still`, `determinism`, `measure`, `nav`, `smoke`, `rules:browser`, `build`, `dev`
- Package registry: three 0.187.0, iwer 2.9.2, @iwsdk/core 1.2.0, three-mesh-bvh 0.10.1, three-gpu-pathtracer 0.0.31, postprocessing 6.39.6, n8ao 2.1.1, @recast-navigation/core 0.44.0, @dimforge/rapier3d-compat 0.21.0, vite 8.4.2
- Blender 4.5.3: `https://mirrors.ocf.berkeley.edu/blender/release/Blender4.5/blender-4.5.3-linux-x64.tar.xz` or `https://mirror.clarkson.edu/blender/release/Blender4.5/blender-4.5.3-linux-x64.tar.xz` (377 MB). `download.blender.org` answers 403. Installed Dec 10 at `/home/user/workspace/tools/blender-4.5.3-linux-x64/` (outside the repo)
- Python: 3.12 and uv; pip has trimesh, pymeshlab, xatlas, fast-simplification
- Reachable: Poly Haven, the Smithsonian 3D collection, ambientCG. Not reachable: the Met address tried (410), SMK (502)
- ElevenLabs: a saved key for `api.elevenlabs.io` exists in Brandon's vault (found by host through the custom-credentials skill; the handle is not written in this repo). Not used
- Tripo: no connector and no key. Route: custom connector at `https://msapi.tripo3d.ai/mcp` (STATED by Tripo)
- Cloud graphics card: `pplx gpu run`, T4 by default. Not used. Ask before anything larger
- three r187 is also in `/home/user/workspace/horror-map/vendor/`

## Pinned versions

- three 0.187.0, vite 8.4.2, playwright-core 1.59.1 (exact versions in `package.json`, lock file committed)
- Node v20.20.2, Chrome for Testing 159.0.8154.6 (build 1255), Blender 4.5.3 LTS, ffmpeg from the workspace
- Not installed yet, added when first used: @dimforge/rapier3d-compat 0.21.0, iwer 2.9.2, three-mesh-bvh 0.10.1, postprocessing 6.39.6

## Render budget

none

## Judged list

none

## Look lock

none

## Decisions made by the Builder

- Dec 10: "This looks great" read as accepting the three Round 15 picks: wakes at 0:30, 4:30 and 8:30; one Balanced night with a hidden tuning panel; three faults a night.
- Dec 10: WebGL2, not WebGPU. Software WebGL2 is MEASURED working here; frame-exact capture matters more than new features.
- Dec 10: the rules engine is the Round 15 simulator itself, shared by browser and Node, so the balance that was approved is the balance that ships.
- Dec 10: the Sculpture court is the look sample.
- Dec 10: every job is one-handed (Round 15), J4 included.
- Dec 10: the Statue's catch plays as the light failing, so "frozen while lit" is never broken.
- Dec 10: a "first night" switch is added to the tuning panel, off by default (see `kit/13-AUDIT.md`).
- Dec 10: sound cap recommended at 45,000 from the cue list in `kit/11-SOUND.md` (an earlier working figure of 50,000 was replaced by the list's own sum).
- Dec 10: wake-up every 15 minutes, the shortest allowed, so gaps between runs stay short.
- Dec 10: working alone until Brandon allows helpers.
- Dec 10: the Phase 0 test room is the whole museum grey-box built from `data/map.json`, so the scaffold is also the start of Phase 2.
- Dec 10: path search uses link lengths worked out from the node positions (`nav.json` stores them rounded). With those, searching on demand gives exactly the Round 15 table, so the rules can run in a browser with no 130 MB file and no change to the balance.
- Dec 10: each setting's drawing numbers live in `config/showcase.json` under `tiers.<name>.draw`.
- Dec 10: tone mapping (ACES), fog and light levels in the scaffold are placeholders; the look is decided in Phase 1.
- Dec 10: creature descriptions in the kit were corrected against the approved pictures (the Statue wears a worn dark suit with a bronze head and hands; the Lamplighter is pale, not black, and has no eye in its mouth). Lesson: look at the pictures before writing or judging anything about a creature; never describe one from memory.

## Notes from Brandon

- Dec 10, 10:38 PM MT: "This looks great, I say let's go ahead and write the master build plan. Make sure you do plenty of auditing and really consider the planet itself. We wanna make sure this is a fun, and balance experience for the user, and it will make an incredibly cinematic and horrifying showcase at the end. Once you finish the bill plan, make sure there's nothing that's gonna make you work really really slow or cause blockers or anything. Everything looks good. You may start build everything start to finish." Heard as: "plan itself", "build plan".
- Dec 10, 11:27 PM MT: "Set the quality clock to 36 hours". Applied: `quality.hours` is 36 in `config/showcase.json` and `kit/CLOCK.json`.

## Probe results

none

## Declined issues

none

## Open items

none

## Review items not done

- Fresh reviewers (quality-bar rules 30 and 41): need helper agents; waiting on Brandon.
- The house comparison sets (`anchors/`): not in `studio-workflow`; scores are the builder's beside the approved pictures.
- One line to Partner when waiting on Brandon (house rule 22): no Partner address recorded for this project.

## For Brandon to decide

Asked Dec 10, 2026, 11:07 PM MT:

1. ElevenLabs credit cap (recommended 45,000; lean 33,000).
2. Creature meshes: connect Tripo Studio (recommended), or use the fallback.
3. Helper agents: allow or not.

Answered: quality hours, 36 (Dec 10, 11:27 PM MT).

Later: a public address for the Quest test, his headset walk test, the game's title, trailer music, final resolution, the render on his gaming PC.

## Running jobs

- Wake-up automation "Horror VR Game - build wake-up", id `0bb89307-7e4d-4b10-95b7-d33c53d4671d`, every 15 minutes (America/Boise), ends Jan 1, 2027, delivers into the planning chat. Pause it at a quality check, the Phase 7 review, BUILD COMPLETE, or when everything left waits on Brandon.

## Running agents

none

## Rounds

none

## Final scores

none

## QA results

- Balance, Dec 10: careless 4.7, average 54.7, careful 71.2 percent wins over 1,500 scripted nights each. Round 15: 4.7, 54.7, 71.2. PASS.
- Approved pictures, Dec 10: 23 of 23 hashes match.
- Careless scripted player, 600 nights: caught in 570; catch time one in ten by 1:12, half by 5:13, nine in ten by 9:36; 131 inside two minutes. Average player: caught in 257; half of those by 7:58; 21 inside two minutes. First meeting at about one minute.

- Determinism, Dec 10, 11:46 PM MT: frames 0, 45, 123, 240, 359 of the test take at 960x540, Film setting, drawn in order, in reverse, and on a fresh page in a mixed order: all match byte for byte, and all five differ from each other. PASS (`out/determinism.json`).
- Path search parity, Dec 10, 11:46 PM MT: 65,108,761 distances compared with the Round 15 table, 0 differ. PASS (`out/nav-parity.json`).
- Blender self-test, Dec 10: bake and glTF export ran headless. PASS.

- Rules against the frozen Round 15 simulator, Dec 10, 11:51 PM MT: 180 of 180 scripted nights give identical results (frozen file with the table; the game's rules with path search and the small caches the browser uses). PASS (`out/balance-original.json`).
- Rules in the browser, Dec 10, 11:51 PM MT: 12 of 12 scripted nights identical between Node and the test browser; a whole scripted night takes 338 ms there. PASS (`out/rules-browser.json`).
- Balance through the game's rules with path search, Dec 10, 11:51 PM MT: careless 4.7, average 54.7, careful 71.2 percent wins over 1,500 nights each (61 s). Round 15: 4.7, 54.7, 71.2. PASS.
- The Round 15 distance table is symmetric (checked Dec 10), so a distance may be read from either end's row.

## Failed QA items

none

## Last report block

- Dec 10, 11:13 PM MT: first status. Plan shared as "Horror VR Game - Master Build Plan" with picture 01. Four decisions asked (quality hours, ElevenLabs cap, Tripo, helpers).
- Dec 10, 11:46 PM MT: second status. Quality clock confirmed at 36 hours; all Phase 0 steps done; Phase 0 finished; pictures 02 and 03 sent. Three decisions still open (ElevenLabs cap, Tripo, helpers). Next status picture number: 04.

## Push log

- Dec 10: first push, `build` at 98177f0 (committed 11:08 PM MT).
- Dec 10: `build` at da8b3b9 (committed 11:12 PM MT).
- Dec 10: `build` at 7a3ad8d (quality clock, clock and gate tools; committed 11:30 PM MT).
- Dec 10: scaffold, frame interface, helpers and measurements (committed 11:46 PM MT; the commit after 7a3ad8d).

## Session log

- Dec 10, 10:38 PM to Dec 10, 2026, 11:07 PM MT: kit written, rules file made and checked, audit done, master plan assembled. Next: repo, wake-up, then the rest of Phase 0.
- Dec 10, 11:07 PM to 11:27 PM MT: repo pushed, wake-up set, first status, creature descriptions corrected against the approved pictures.
- Dec 10, 11:27 PM to 11:46 PM MT: quality clock set to 36 hours (Brandon). Blender installed and self-tested. Scaffold: Vite, three r187, seeded random, fixed steps, the museum grey-box from the map data, flashlight with a shadow, dust, keyboard and mouse walking on the free grid. Frame interface and capture mode. Helpers: still, determinism, measure, nav, smoke. Determinism PASS, path search parity PASS. 
- Dec 10, to 11:51 PM MT: the rules moved to `src/sim/night.js`; identical to the frozen simulator night for night, identical in the browser, balance unchanged. Phase 0 gate met (push succeeded, records written). Next: Phase 1, the Sculpture court look sample: film-quality drawing path first (many samples a frame, soft shadows, beam fog, glow, grain), then stone, oak, brass and glass, then the scanned sculpture, then the still, the Play view and the six second clip. The rules still run a whole night in one call; Phase 2 splits that into steps for a real player, guarded by `npm run balance -- --original`.
