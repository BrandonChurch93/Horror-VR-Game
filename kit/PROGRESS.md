# Progress

The Builder's memory. Read it at the start of every run and after every compaction. Keep every section. Write `none` where there is nothing.

Finished history lives in `kit/HISTORY.md` (first moved there word for word on Dec 11, 2026): the pictures of statuses one to fourteen, the ticked Phase 0 list, the full notes of the Phase 1 steps, the decisions on how finished pieces of the court were made, earlier QA results, statuses, pushes and runs. It is not read at the start of a run. Open it before changing a piece it describes, or when a number from an earlier run is needed. New entries are written here first; when this file passes about 90,000 bytes, finished history is moved there the same way, word for word, as build work.

## Status

- Build: running since Dec 10, 2026 (Brandon: "You may start build everything start to finish")
- Phase: 1, The look sample (Phase 0 finished Dec 10, 11:51 PM MT). Step now: raise the court's score. Round 1 (Dec 11, 7:38 to 8:04 AM MT) gave the Sculpture court its first score: 5 of 10, the builder's own, made beside the room picture and `kit/04-LOOK.md` from the four fixed stills and a reduced clip (`config/judge.json`, `npm run judge`, `npm run clip`): detail up close 5, materials 5, light 6, the whole picture 6, motion 6 (from frames in a row at reduced quality; the clip was not watched). Two severe faults are open in `kit/FAULTS.md` (F1: clean, new-looking surfaces; F2: the casts read as wax and John the Baptist's hair shirt as melted), so the unit is held at 6 or less whatever else improves. Next, the lowest things first: (1) wear for the room's own surfaces: a wear sheet baked on the light sheet's UVs (dirt in the corners, along the skirting and under the dado rail, rubbed and chipped edges, drips and stains, hand marks at the door surrounds) that the surface shader reads to darken, tint and roughen, and softened edges on the panel frames, surrounds and pedestals; (2) the casts: a normal map baked from the full scan onto the thinned model, and the wear moved from the points into a texture (chips, mould seams, drips, dust); (3) the small lamps (a dim one for the south-east corner by the Lobby arch) and the switchable room lights; then a new bake with the scans standing in, light through the dust sheets, contact shadows and the film's true floor mirror. Each round ends with `npm run judge` on the same four views. The Phase 1 steps below hold what is left.
- Review: not reached
- Quality check: not reached
- Extensions: 0
- Shared rules: `kit/shared/` copied from `studio-workflow` at commit 165d26fc1d74
- Review page: none
- Live address: none
- Repo: public, branch `build`
- Wake-up: see "Running jobs"

## Latest pictures

- Pictures 01 to 45 (statuses one to fourteen): listed in `kit/HISTORY.md`; the files are in `deliver/`.
- `deliver/Horror VR Game - 46 - Sculpture court room picture above the built court from the same camera - 1600x1808.jpg` (fifteenth status, Dec 11; the fixed still `match` of round 1 under the Round 14 room picture; the left third is close to black)
- `deliver/Horror VR Game - 47 - Sculpture court John the Baptist cast under the softer flashlight in the view of picture 40 - 1600x900.jpg` (fifteenth status, Dec 11; the fixed still `close` of round 1: no longer bleached, but the cast reads as wax and the wall is clean and flat, the two severe faults)
- `deliver/Horror VR Game - 48 - Sculpture court at eye level with the flashlight off and the scanned casts in the view of picture 41 - 1600x900.jpg` (fifteenth status, Dec 11; the fixed still `dark` of round 1)
- `deliver/Horror VR Game - Preview 01 - Sculpture court flashlight sweep at reduced quality - 960x540.mp4` (fifteenth status, Dec 11; the round's judging clip: every fourth frame of the six second sweep, so 15 pictures a second, 6 samples a frame where the film uses 16)

## Clock

36 hours, picked by Brandon on Dec 10, 2026 at 11:27 PM MT ("Set the quality clock to 36 hours"). Started Dec 11, 2026 at 7:06 AM MT, when the Sculpture court had no stand-in left. Used 0.6 (12 minutes, 7:06 to 7:18 AM: the flashlight's fall-off, five stills drawn and judged; then 7:38 to 8:04 AM: round 1, the four fixed stills and the reduced clip drawn and judged), left 35.4. Not running now. At most 18 hours may be used before the build work is finished (17.4 of those are left); the look sample gets at most 9 of them before the quality work spreads to every scene that exists (rule 50). `kit/CLOCK.json` is the record and `npm run clock` prints it; see the decisions of Dec 11 on how the hours are counted by one builder.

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

All 14 steps are done (Phase 0 finished Dec 10, 11:51 PM MT). The ticked list is in `kit/HISTORY.md`.

## Phase 1 steps

What is built and what is left. The full notes of each step, with the measurements, are in `kit/HISTORY.md`.

- [x] Film drawing path (`src/core/pipeline.js`, `src/core/look.js`): many samples a frame, light in the air, glow, one grade, grain
- [x] The moon is one real light through real openings; ceilings are slabs that cast shadows
- [x] Look numbers in `config/showcase.json` under `look`; `?look.<path>=<n>` and `npm run still -- --look.<path> <n>` try a value
- [x] Free scanned materials fetched (Poly Haven) and listed in `ASSETS.md`
- [ ] Blender room builder `pipeline/blender/room.py`. Built: the shell with mouldings, skylight glazing, surrounds, wall panels, eight pedestals, the bench, the tall crate, the scaffold with its dust sheets, the wall fittings, and the loose props as models of their own (`--props 1`). Still to do: eased edges on the mouldings, surrounds and pedestals (with fault F1); pilasters only if the finished walls read flat; the split of `room.py` into shared primitives and one file a room (start of Phase 3)
- [ ] Baked light for the room (`--bake N`). Done: a clean 1,024 sheet (moon bounce and night sky) and the lattice of light in the room's air. Still to do: bake again with the seven scans standing in (the sheet still holds the block figures' shadows; `room.py` keeps the blocks only as blockers for the bake); a 2,048 bake for Film if the 1,024 sheet shows its texels; the small lamps (set one) and the switchable room lights (set two); wear and dirt (fault F1); settle `look.bake.level`
- [x] Game loader: a finished room replaces its grey-box part (`src/world/rooms.js`), loose props and statues stand in it (`src/world/props.js`)
- [ ] Materials on the room. Done: scanned stone, plaster, marble, oak, old boards, cloth, painted steel; brass and galvanised steel as true metals. Still to do: a scanned brass or a wear map for it, enamel on the horn and the camera, old glass, wear and dirt (fault F1)
- [x] Scanned sculptures on the plinths: seven figures and a bust from SMK's public-domain cast scans, listed in `ASSETS.md` (their wear and detail are fault F2)
- [ ] Bounce light where the beam lands; polished-floor reflections; depth of field and motion blur by sample jitter. Done: the room's reflection picture (`src/world/mirror.js`). Still to do: the film's true floor mirror (creatures, props and the flashlight's pool seen in the polished floor), bounce light where the beam lands, depth of field and motion blur
- [ ] Play setting: soft beam cone, same grade
- [ ] Deliver: one 1,600 px still beside the room picture, the same view in the Play setting, a six second flashlight-sweep clip. First versions (round 1): picture 46 and Preview 01 (reduced). Still to do: the same view in the Play setting, and the clip at full quality (see the open items for what it costs on this machine)
- [ ] Score the unit; write "Look lock". First score Dec 11, 8:04 AM MT (round 1): 5 of 10 by the builder beside the room picture, two severe faults open (`kit/FAULTS.md`). Not ticked until the court is at 7 or more and "Look lock" is written

## Units

| Unit | State | Rounds run | Score | Lowest of the five | Commit | What ended its loop |
| --- | --- | --- | --- | --- | --- | --- |
| Room: Sculpture court | built; no stand-in left since Dec 11, 7:06 AM MT; scored by the builder beside the room picture | 1 | 5 | detail up close 5 and materials 5 (light 6, whole picture 6, motion 6 from frames in a row) | 3d881cf (the game the round was drawn from) | |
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

MEASURED Dec 11, 2026, software renderer, the new film drawing path on the grey-box court (take `court-sweep`):

- 960x540: 4 samples a frame 3.66 s; 8 samples 6.4 to 6.9 s (140 draw calls and 184,406 triangles counted across all samples and passes)
- 640x360, 1 sample, no air pass: 0.92 s
- 1600x900, 16 samples a frame: 28.4 s and 29.1 s (two stills, 12:55 AM MT)
- Tool start-up (server and browser): 1.3 to 1.5 s. `npm run still` end to end at 960x540, 8 samples: 9.0 s
- 15 Poly Haven materials at 2k (colour, normal, packed occlusion-roughness-metal, height): 99 MB in `assets/src/` (not committed)
- The Quest's and the gaming PC's speed on this path: UNKNOWN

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
- Dec 11: `npm run still` takes `--samples N`, `--look.<path> <n>`, `--air 0`; `npm run determinism` takes `--samples N`. The test server's close is capped at 1.5 s in `tools/lib/harness.mjs` (it used to hold a tool open for about 90 s)
- Dec 11: `node pipeline/assets/polyhaven.mjs --res 2k --ids a,b` fetches Poly Haven materials into `assets/src/materials/` and records sizes and hashes in `pipeline/assets/polyhaven.lock.json`. Poly Haven's list of materials: `https://api.polyhaven.com/assets?t=textures` (875 on Dec 11)
- Dec 11: room builder: `/home/user/workspace/tools/blender-4.5.3-linux-x64/blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture [--out public/rooms] [--preview out.png --eye x,y,z --aim x,y,z --fov 80 --samples 24]`. MEASURED: build and export 0.9 s; with a 960x540 preview at 24 samples 34.7 s. The start-up scene's cube, lamp and camera must be removed first (the script does)
- three r187 facts met on Dec 11: shadow maps are depth textures with a compare function (read as `sampler2DShadow`); `PCFSoftShadowMap` is gone; tone mapping is not applied when drawing into a render target; `SpotLight.map` needs `castShadow`
- Dec 11: `npm run still -- --mirror 0` and `?mirror=0` leave the rooms' reflection pictures out. `look.mirror.level` is the strength of the mirror light (1.0 is the picture's true strength), `look.mirror.height` the height the picture is drawn from (1.6 m), `tiers.<name>.draw.mirror` the size of one face of the cube picture (256 px). `window.__game.info().mirror` and the still tool's output give the size, the rooms and the time the pictures took. `solid: true` on a room part in `data/materials.json` makes its `metal` number stand alone (as it already did for prop surfaces)
- three r187 facts met on Dec 11 (read in its source, then used): a filtered cube picture (PMREM) is a cube texture with one blurred copy for each level of roughness, and a standard material takes it when `envMap.isPMREMTexture`; its soft light enters the shader only at `iblIrradiance += getIBLIrradiance( geometryNormal )` and its mirror light through `getIBLRadiance`; both live in the chunk `envmap_physical_pars_fragment`
- Dec 11: `node pipeline/assets/commons.mjs [--ids a,b]` fetches the scans listed in `pipeline/assets/statues.json` into `assets/src/statues/` (not committed) and checks each against the size and SHA-1 its Commons page gave; it pauses 20 s after each download (`--pause N`), sits out a wait of up to 120 s, and ends at once (exit 2, with the time to try again) when Commons asks for a longer one. `blender --background --factory-startup --python pipeline/blender/statue.py -- [--ids a,b]` makes `public/statues/<id>.glb` and `data/statues.json`; `--index-only 1` writes the index again (a new place or turn) without building. The table `STAND` in `statue.py` holds each figure's height, pedestal and the point it faces. A place in `data/statues.json` carries `y`, the height it stands on. A prop surface with `vcol` in `data/materials.json` is multiplied by the model's vertex colours.
- The facts met while fetching the SMK scans from Wikimedia Commons (the file form, the units, the refusals and the User-Agent) are in `kit/HISTORY.md`. Read them before another fetch; in short: one file at a time with 20 s pauses.
- Dec 11: `look.torch.soft` (metres) softens the flashlight close by: strength = candela / (d² + soft²) in place of candela / d². Try a value with `npm run still -- --look.torch.soft N` or `?look.torch.soft=N`. The number travels in the spot light's `decay` (2 + soft², made by `lampDecay()`), and `installLampFalloff()` in `src/core/look.js` patches three's light code to read it; it refuses to start if r187's line is not found. A spot light with `decay` 2 is untouched (MEASURED: at soft 0 the Venus view has the same 36.2 % clipped as before the patch). The beam drawn in the air does not use it.
- Dec 11: `node tools/clock.cjs count <minutes> <from ISO time> <unit>` logs quality work that was done before the tool was told, with its true start (at most 50 minutes a call, never from the future). Used once, for the clock's start.
- Dec 11: `npm run judge -- --unit room:sculpture --round N [--only match,dark]` draws a unit's fixed stills from `config/judge.json` (1600x900, Film setting, 16 samples) into `out/judge/<unit>/rNN/<view>.png` and writes `record.json` beside them (time, draw calls, triangles, errors). The record is committed; the pictures are not. MEASURED: the court's four stills took 4 min 43 s.
- Dec 11: `npm run clip -- --take court-sweep --from 0 --to 359 --step 4 --tier film --w 960 --h 540 --samples 6 --out out/clip/<name> [--dist] [--mp4 <file>]` draws a take frame by frame into `fNNNNN.png`. It can be stopped and started again (frames that exist are skipped); `meta.json` in the folder refuses frames drawn with other settings; `--dist` draws from the built copy in `dist/` (run `npm run build` first), so the sources can be edited while it draws; `--mp4` joins the frames with ffmpeg at the step's true speed (every fourth frame of a 60-a-second take plays at 15 a second). MEASURED: 90 frames of the court's sweep at 960x540 and 6 samples in 15 min 52 s of drawing (8.6 to 18.8 s a frame, middle 10.5 s).
- Dec 11: the cameras of the Round 14 room pictures are in `/home/user/workspace/horror-round14/qa/shots_rooms.json` (outside the repo; the planning chat's files). The court's is copied into `config/judge.json` as the view `match`: x 18.7, z 30.7, eye 1.6 m, turned 135 degrees, 3 degrees down, a 64 degree lens. Copy each room's camera the same way when the room is built.
- Dec 11: `python3 tools/clipsheet.py <clip folder> [prefix]` makes two sheets of frames in a row from a clip (16 across the whole clip, 12 in a row from its middle) and prints how much each frame differs from the one before and from the mean of its two neighbours. `python3 tools/flicker.py <clip folder>` does the same measure with the grain averaged out over blocks of 20 px and names the worst frame and block, to find flicker and pops without watching.
- Dec 11: `python3 pipeline/assets/grime.py [--out file] [--sheet file]` is a first draft for the wear step (F1), written while the clip was drawing: one tiling 1,024 px picture with a kind of dirt in each channel (blotches, specks and tide lines, streaks that run down, hairline cracks), seeded, so the same command gives the same file (MEASURED: two runs, the same 2,149,058 bytes, sha256 a31c42faf2890269..., 8 s). Not used by the game yet and not judged in the room; its picture is not committed until it is. Looked at as a sheet of its four channels: the blotches and specks are usable; the cracks read as closed cells with blobs where three meet, the tide lines hardly show and the streaks are heavier on one half of the tile. Put those right before it is used.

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

- How the finished pieces of the court were made is in `kit/HISTORY.md`: the wall panels and surrounds, the pedestals, the bench, the crate, the scaffold and its dust sheets, the wall fittings, the loose props, the reflection picture as built and its known limits, the statues (source, choice, heights, colour, fit). Open it before changing one of those pieces. The decisions below are the ones that still steer the work.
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
- Dec 11: the film drawing path is our own small pipeline (`src/core/pipeline.js`), not a post-processing package: scene, air, add-up over samples, glow, final grade. Three paths by setting: `direct` (Quest), `post` (desktop), `post` with many samples (film).
- Dec 11: soft shadows, smooth edges and later depth of field and motion blur all come from adding up many slightly different samples of the same frame. Sample offsets come from fixed sequences turned by the frame number, so a frame is the same every time it is drawn.
- Dec 11: the moon is one real light coming through real openings, with one shadow map for the whole building. A map fitted to one room lit the next room through the doorway.
- Dec 11: rooms will be made by Blender scripts from the map data and lit there (baked), then loaded by the game in place of their grey-box part.
- Dec 11: every look number lives in `config/showcase.json` under `look` (exposure 2.6, air density 0.014, moon direction and strength, flashlight strength and cone). They are first values on the grey-box, to be settled on the finished room and then written under "Look lock".
- Dec 11: the Quest path applies the same grade inside the materials, so all three settings share one grade.
- Dec 11: the moon's direction was chosen so the Statue's home plinth stands inside the middle skylight's shaft.
- Dec 11: the moon's direct light stays live (so a creature crossing a moon patch casts a shadow and the shafts in the air line up). The bake holds what does not move: the moon's bounce and sky light and the small lamps in set one, the switchable room lights in set two.
- Dec 11: an "arch" in the map is an open doorway with no door leaf. It is built square-headed at the map's height (3.5 m) with a stone surround, so the finished half and the grey-box half of a doorway always meet cleanly and the walkable shape never differs from the rules' map.
- Dec 11: the room builder writes geometry as its own lists of quads per material (every quad with its own corners), then hands them to Blender for UVs, the bake and the export. One command rebuilds a room.
- Dec 11: `data/rooms.json` is the list of finished rooms (file, size, sha256, parts), written by the room builder. The game reads it at build time; a room not in the list stays grey-box.
- Dec 11: a wall between a finished room and a grey-box room is split down its middle: the finished room's file owns its own face and half of each door reveal, the grey-box draws the far half. A grey-box wall that runs into a finished room stops at that room's edge.
- Dec 11: each finished room carries one sky sheet above its skylight wells (wider than the room by 14 m), so the sky shows from any angle below.
- Dec 11: the grey-box stand-in lights (a plain light under each window and at each glowing thing) shine through walls. Any that would reach a finished room is left out; a finished room gets those lights from its bake. With the court built this drops the office monitors' glow and the lobby front-door light until those are baked.
- Dec 11: `npm run still -- --take spot --eye x,y,z --aim x,y,z --lift 1.2 --torch 0 --air 0` draws any spot under a plain work light, for checking joins. Never used in the film.
- Dec 11: `data/materials.json` says which scanned surface each part of each finished room wears (texture, tint, gain, roughness, relief). Texture files are made by `npm run textures`: 1k for the Play settings (kept in the repo), 2k for the Film setting (not in the repo; remade from the pinned Poly Haven sources by the same command). The Film setting refuses to start without its 2k files rather than quietly using smaller ones.
- Dec 11: the Sculpture court wears `large_floor_tiles_02` (floor), `plastered_wall_04` (walls, mouldings, ceiling, wells), `marble_01` (door reveals) and `green_metal_rust` (skylight iron), all Poly Haven, CC0. The plaster scan is mid grey, so the walls use a gain of 2.0 with a warm tint to read as pale plaster.
- Dec 11: the second UV set is packed by the builder itself: pieces sorted by height and placed along a skyline, 2 texels of padding, the same scale everywhere (31.9 texels a metre on a 1,024 sheet for the court; 99 pieces; 84 percent of the sheet filled). A check refuses any overlap.
- Dec 11: the bake has two passes added together: the moon's bounce (its direct light left out, because the game draws that live) and the night sky (direct and bounced). The room's surfaces carry their scanned colour in the bake, so bounced light is tinted by the stone and plaster. Every other room stands round it as bare faces, the room's furniture as plain blocks at true size until the built pieces replace them.
- Dec 11: the baked sheet holds light arriving divided by pi, as a half-float EXR. MEASURED in Blender 4.5.3: a sun of strength 1 straight down bakes to 0.3183, at 60 degrees to 0.1592, a white sky of strength 1 to 1.0. So the game multiplies the sheet by pi, and Blender's sun strength equals the game's moon strength: the two agree without a fudge number.
- Dec 11: the night sky's brightness is one number in the config (`look.sky.radiance`), used by the bake and by the sky sheet seen through the glass.
- Dec 11: floors and ceilings stop at the wall faces (the floor carries on only through doorways). The first bake showed why: the strip of floor inside a wall's thickness baked either pitch dark or as bright as open sky, and that would bleed out along the foot of every wall.
- Dec 11: a surface with baked light takes its soft light from the bake alone. The flat fill light that stands in for bounce on unfinished rooms is switched off for it in the material, or it would be counted twice. The fill stays for stand-in props and creatures until they get light from the bake too.
- Dec 11: `look.bake.level` is 6 as a first value: physically the night sky alone leaves the walls at about 13 of 255 on screen (MEASURED from the bake's median), too dark to read a silhouette against. 6 puts the walls where a dark figure stands out. To be settled with the cleaned bake and the props lit.
- Dec 11: the bake marks each roof opening of the room as a sky opening for Blender (a light portal), so sky rays aim at the glass. MEASURED at 256 texels square and 64 samples: the grain of the sky pass falls from 0.112 to 0.053 (median distance of a raw texel from the smoothed light, as a share of it) and the pass takes 7.8 s instead of 3.3 s.
- Dec 11: a third, short bake pass finds the texels that lie inside solid things (under a plinth, behind a moulding): every surface glows on its back only, so a texel that sees a back is shut in. Those texels get no say, and each texel's light is divided by its open share. Without this the dark under every plinth spread across the floor when the sheet was smoothed.
- Dec 11: the baked light is smoothed inside each piece of the sheet only, counting open texels only, with a width per pass (moon bounce 0.15 m, night sky 0.06 m; the bounce is the grainier and the softer of the two). Each piece is then filled to its edges and spread a little past them, so no dark seam shows where pieces meet. Blender's denoiser and adaptive sampling stay off for the bake.
- Dec 11: the floor and the ceiling are each one piece of the sheet for the whole room (they were one piece a grid cell), so the smoothing runs across them without seams.
- Dec 11: anything with no place on the sheet (stand-in props now; creatures, hands, doors and loose things later) takes its soft light from a lattice baked in the room's air: points about a metre apart, each holding the light that arrives from six sides, baked by the same two passes as the sheet, saved as one small EXR a room and read in the game as a 3D texture. A surface mixes the three sides its normal faces. Points inside solid things take the mean of their open neighbours.
- Dec 11: each finished room has its own lattice and each lit thing is pointed at one room's lattice (a creature will be pointed at the next room's as it goes through a door). A room without a bake uses a flat lattice equal to the fill light. The grey-box furniture of a finished room is a mesh of its own for this.
- Dec 11: the room builder writes a normal for every corner of every face itself (Blender's own smoothing is not used). A run of moulding names the points of its profile where the shading runs smooth (`strip(..., smooth=...)`); everything else stays hard edged.
- Dec 11: furniture that never moves is built by the room builder as a lit part of the room and takes the baked light and its shadows (the pedestals now, part `plinth`; bench, crate, scaffold and cupboard to follow). Its ids are listed in `data/rooms.json` under `built`; the grey-box and the bake's stand-in blocks leave those out, but keep the stand-in figure on each statue pedestal until the scanned sculptures arrive. Things that can be knocked over, carried or broken stay separate models lit from the air lattice.
- Dec 11: a face may name its own place on the light sheet, apart from its place on the texture (`Shell.quad(..., lay=)`). So the grain of a board can run round its edges while every face still has its own piece of the sheet, and a face too thin for the sheet can take its light from the rim of a neighbour.
- Dec 11: all timber is built from one primitive, `plank()`: a block with eased edges (a chamfer 2.5 to 4 mm wide, shaded round by a normal for each corner), the grain of the scan along its length and wrapped round its four long faces, and a start on the scan of its own (a fixed mix of the plank's number, so the file comes out the same on every build). An edge is eased only where both its faces are built, so a rail runs square into the leg it meets. On the light sheet every face is its own piece and an eased edge takes the light at the rim of the larger face beside it.
- Dec 11: a new material option, `wear` (0 to 1): how much of the scan's marks show over the plain tint (a small change to the surface shader; `air.lit()` now keeps a material's own shader change when it adds the room's air). Used on the steel and the yellow paint.
- Dec 11: materials are given albedos true to the thing (pale steel, yellow plastic, pale cotton) and are not darkened to suit the flashlight, which is still too strong up close (open item). The flashlight is settled once, on the finished room.
- Dec 11: lesson: a still was lost at 5:09 AM because a source file was edited while it was being drawn (the test server reloads the page). Nothing under `src/`, `data/`, `config/` or `public/` is edited while a still or a check runs.
- Dec 11: how a surface uses the picture. Every material of the room except the glass, the room's stand-ins and the loose props get three's own mirror-light code with two changes: the picture's soft light gives nothing (soft light stays with the light sheet and the air lattice, so nothing is counted twice), and the mirrored direction is corrected for the room's box (wall face to wall face, floor to ceiling), so what a surface mirrors lines up with the real walls and skylights. The change is made inside three's own shader text and refuses to start if that text is not what r187 has. A material keeps the shader changes it already carries (baked light, the room's air, a prop's wear). `look.mirror.level` is 1.0, the picture's true strength: no fudge number.
- Dec 11: a new `solid` option for room parts. MEASURED: the metal channel of every scan in use averages 0.001 to 0.008, and a room part's `metal` number multiplied it, so the room's brass (set to 0.4) and painted steel (set to 1.0) were in fact not metal at all. With `solid` the number stands alone, as it already did for the loose props.
- Dec 11: the flashlight keeps its 60 candela and gets a softer fall-off close by: `look.torch.soft` 3.2, strength = candela / (d² + 3.2²). By the formula the light is 62 % less at 2.5 m, 29 % less at 5 m, 14 % less at 8 m and 7 % less at 12 m than before. Why not a lower strength: half the candela would halve the far walls as well. MEASURED on quick looks (960 px, 6 samples): the share of the Venus figure at 250 of 255 or more falls from 36.2 % to 0.3 %, and the east wall from 7.5 m keeps 94 % of its brightness in the picture (mean 126.3 to 118.2 of 255, after the grade). 2.6 was tried and left 5.6 % clipped. The beam in the air keeps its own fall-off. To be settled again with the grade on the finished room.
- Dec 11: the quality clock started at 7:06 AM MT. MEASURED then: all 11 furniture entries of the court are built, all seven pedestals carry a scan, and `stand_ins` is empty in `data/props.json` and `data/statues.json`. The Statue's stand-in on its home plinth belongs to the creature's unit, not the room's. One builder is both teams of rules 46 to 50, so the hours are counted like this: look work (materials, light, wear, the grade, drawing and judging stills, scoring) runs between `node tools/clock.cjs begin <unit>` and `end`; build work (new rooms and things, game rules, tools, records, statuses) is not counted. The first 12 minutes (7:06 to 7:18 AM: the flashlight's fall-off, five stills drawn and judged) were logged afterwards with `count`. The look sample gets at most 9 hours (a quarter) before the build moves on to Phase 2 whatever the score is, and never more than 18 are used before the build work is finished.
- Dec 11, 8:08 AM: this file is 145,000 bytes and is read in full after every context reset (MEASURED: twice in the run of 7:35 AM, five reads each), which now costs more than much of the work between two resets. Brandon asked that nothing make the build slow (Dec 10). So the next run's first step, as build work off the quality clock: move the finished history word for word into `kit/HISTORY.md` (the pictures before the newest status, statuses 1 to 14, the push log, the session log, the QA results, the long "Done" notes of the Phase 1 steps, and the decisions on how finished pieces of the court are made), keep every section here with the state, the open items, the tool record and the decisions that still steer the work, and say at the top of this file when `kit/HISTORY.md` must be opened (before changing a piece it describes). Nothing is deleted.
- Dec 11, 8:24 AM: the split decided at 8:08 AM is made (`kit/HISTORY.md`). MEASURED: this file went from 153,744 to 70,529 bytes and the history holds 89,399; a check found every line of the old file word for word in one of the two (212 lines moved, none lost); all 30 sections are still here. The Phase 1 steps were written again in short form here and their full text moved. From now on, when this file passes about 90,000 bytes, finished history is moved the same way at the start of a run.
- Dec 11: the court's fixed judging views (rule 29: four stills and one clip a unit), written in `config/judge.json` and not changed between rounds, so one round can be compared with the last. `match`: the room picture's own camera with the flashlight on; it is the eye-height flashlight view `kit/07` asks for and the still that goes beside the room picture. `wide`: take `court-wide`, frame 200 (the view of pictures 22, 35 and 42); `kit/07`'s wide view. `dark`: eye height from the east end with the flashlight off (the view of pictures 11 and 41), because the look is dark first and never fully black, and because Brandon does not want an enemy he cannot see. `close`: John the Baptist from 2.5 m (the view of picture 40), because detail up close is one of the five things a score is made of. The clip: take `court-sweep`, 360 frames at 60 a second.
- Dec 11: how the builder makes a score alone, until the comparison sets and fresh reviewers exist (`kit/07`). Each fixed still gets a number for detail up close, materials, light and the whole picture, made beside the room picture and `kit/04-LOOK.md`; each of the four takes its weakest still; motion comes from the clip; the unit's score is the lowest of the five, and rule 35 caps it (a stand-in at 4, an open severe fault at 6). The fault pass is made first on one sheet of the four stills at phone size (each about 400 px wide), then on each still in full. With one judge there is no "both reviewers find it", so the stricter reading is used: a fault the builder sees at phone size is severe, one seen only in full is major. `kit/07`'s named faults are checked one by one before the first score. Motion is judged from sheets of frames in a row and a measure of frame-to-frame change, and the status says the clip was not watched (rule 32).
- Dec 11: a round's clip is drawn reduced on this machine: every fourth frame, 960x540, 6 samples. MEASURED: a full still (1600x900, 16 samples) takes 51 to 76 s here, so the 360 frames of the six second clip at full quality would hold this machine's one drawing slot for 5 to 8 hours (arithmetic from the measured times). So grain, edge shimmer and motion blur are not judged from a round's clip; flicker, pops, stutter and things passing through each other are.
- Dec 11: the clock while something is drawing. The quality clock runs while the builder does look work and also while a look job (a round's stills or clip, a bake made for the look) holds the machine's one drawing slot, even if the builder is writing records meanwhile; the two are never added together. This is the stricter reading of rule 7 (the clock runs while the quality team is working): a drawing slot held by look work is not free for build work. Round 1 ran 7:38 to 8:04 AM on the clock.
- Dec 11: preview videos are named as house rule 15 says, with a number and a plain description (`Horror VR Game - Preview 01 - Sculpture court flashlight sweep at reduced quality - 960x540.mp4`). `export.preview` in `config/showcase.json` had no place for the description and is changed to match; the house rule wins over the kit.
- Dec 11: every fault of a unit is kept in `kit/FAULTS.md` with a number (F for severe, M for major), carried from round to round (rule 38); a cropped picture of each severe fault is kept in `kit/faults/`. The open items below keep the working notes; the fault list is what a round is checked against.
- Dec 11: plan for the wear on the room's own surfaces, fault F1 (the next step; nothing of it is built yet). (1) The room builder bakes a wear sheet on the light sheet's layout at 2,048 (about 58 texels a metre) with three channels: how shut-in a place is at short range (Blender's ambient occlusion with a reach of about 0.3 m: dirt gathers in corners, along mouldings and under rails); marks the builder places from the map (hand marks round the door surrounds and the switch between 0.9 and 1.5 m, scuffs and mop splashes along the foot of the walls, pale ghosts where pictures once hung, drip lines under the cornice and the dado rail); and how proud an edge stands (rubbed and chipped edges on frames, surrounds and pedestals). (2) The game's surface shader reads the sheet and breaks it up with two sizes of a tiling grime picture made here by a script (no fetched file) and with the height above the floor: it darkens and warms the colour, makes dust rougher and rubbed places glossier. (3) The panel frames, surrounds and pedestals get eased edges shaded round, as `plank()` already gives timber. (4) The plaster scan's own marks are brought back: a lower gain under a paler tint, so its stains are not washed out. Each part is judged on quick looks, then all four fixed views are drawn again with `npm run judge`. The bake's time at 2,048 is UNKNOWN until it is run. Then the casts, fault F2: a real UV layout for each thinned model (xatlas), a normal map and a short-range shut-in map baked in Blender from the full scan, and the wear moved from the points' colours into a texture.
- Dec 10: creature descriptions in the kit were corrected against the approved pictures (the Statue wears a worn dark suit with a bronze head and hands; the Lamplighter is pale, not black, and has no eye in its mouth). Lesson: look at the pictures before writing or judging anything about a creature; never describe one from memory.

## Notes from Brandon

- Dec 10, 10:38 PM MT: "This looks great, I say let's go ahead and write the master build plan. Make sure you do plenty of auditing and really consider the planet itself. We wanna make sure this is a fun, and balance experience for the user, and it will make an incredibly cinematic and horrifying showcase at the end. Once you finish the bill plan, make sure there's nothing that's gonna make you work really really slow or cause blockers or anything. Everything looks good. You may start build everything start to finish." Heard as: "plan itself", "build plan".
- Dec 10, 11:27 PM MT: "Set the quality clock to 36 hours". Applied: `quality.hours` is 36 in `config/showcase.json` and `kit/CLOCK.json`.

## Probe results

none

## Declined issues

none

## Open items

- The flashlight beam is faint when seen from the side (take `court-wide`). Settle the air's density and forward lean on the finished room, not on the grey-box.
- Brandon does not want an enemy he cannot see. Checked once with the flashlight off: from near the east door the Statue stand-in reads as a dark figure against the lit west wall (picture 11, level 6). Still to check: from the other doors, in the darkest corner (south-east, by the tall crate), and for the two pale creatures; then settle `look.bake.level`.
- The heavy ribs of the skylight glazing cast thin dark streaks through the lit air (picture 11). Decide on the finished room whether they stay or the ribs get thinner.
- The built crate with the flashlight off (picture 21, from 4.5 m, in the room's dimmest corner): its boards, gaps and corner cleats read in the room's own light, dim but not a black cut-out; it is paler wood than the bench. From the high corner of the wide view it is a dark slatted block cut by the left edge of the frame (picture 22). Under the flashlight at 2 m its boards bleach toward white at the beam's centre (picture 20); see the close-range item below.
- The air lattice has a point every metre, so a thing against a thin partition could take a little light from the far side. Not seen in the court; look for it in rooms with thin walls or cases.
- The plaster's stains repeat every 3.2 m along the long walls. Break the repeat with wear and dirt in the bake step.
- All seven statues and the plaster bust are scans (pictures 42 to 45). MEASURED on the built files: the angel and the girl runner are the palest and smoothest casts (colour mean 0.77, grime 0.19 to 0.22, against grime 0.50 to 0.58 on the Niobid and Polyhymnia), so they read cleaner than the others, and under the beam the angel reads as wax or soap more than plaster (picture 44; fault kind: flat or plastic material). The wear step must bring all eight level. The angel's wing hardly shows from the front. The girl runner, Francis, the Niobid and Polyhymnia have not been drawn from close by yet. For later fetches from Commons: one file at a time with 20 s pauses went through eight times in a row at 6:52 to 7:00 AM.
- The flashlight's blow-out on the pale casts is settled for now with `look.torch.soft` 3.2 (see the decisions). MEASURED on quick looks: 0.3 % of the Venus figure is clipped where 36 % was, and 0.02 to 0.03 % of the frame in the Venus, John the Baptist and angel views (1.5 to 2.7 % before). Seen on the full stills (pictures 43 to 45): folds, faces and the grime in the hollows read under the beam; the Venus's chest and the bust's shoulder are still the brightest and flattest places. Still open: the beam in the air keeps its old fall-off, so close to the lamp it may now look strong beside the surfaces it lights (not looked at yet); the close views of pictures 14, 20, 24 and 40 have not been drawn again; the number is settled again with the grade on the finished room.
- The casts' wear is written per point of the thinned model (points about half a centimetre apart), so grime, dust, stains and flecks are soft and broad. Not there yet: chips, cracks, mould seams, pencilled numbers, old repairs, a label on the pedestal. Thinning from 2.0 million to 80,000 triangles also softens the finest carving: John the Baptist's hair shirt reads as melted in the close view (picture 40). Try 150,000 triangles, or a normal map baked from the full scan, for the Film setting.
- The statues are not in the room's baked light: the bake was made with the grey block figures on the pedestals (`room.py`), so the sheet still holds their soft shadows, the scans cast no soft shadow of their own in the moon's bounce, and nothing darkens the pedestal top under a figure in the room's own light. Bake again with the scans standing in once all seven are in.
- Each statue is 80,000 triangles (the bust 50,000), drawn again for every shadow and sample. MEASURED on the full stills (1600x900, 16 samples) with all eight in: the wide view (picture 42) is 17.9 million triangles a frame and took 70.5 s; the Venus view (picture 43) 20.1 million and 74.0 s (6.6 million with two statues, picture 39); the angel view 5.6 million and 67.1 s; the bust view 4.1 million and 61.0 s. A still's time is start to finish, loading included; how much of it is drawing is not measured, and the gaming PC's speed is UNKNOWN. Fine for stills. Before the film: coarser copies of the statues for the shadow passes if the frames are slow, and the Play settings need a coarser copy of each (Phase 2).
- With the flashlight off the Venus reads at once as a pale figure in the moonlight from the east door, and John the Baptist as a small pale figure 12 m away (picture 41): the casts are the brightest things in the room's own light. Check when all seven are in that the Statue (dark suit, bronze head) still reads against them and the walls, and that seven pale figures do not flatten the room. Dec 11, 7:17 AM, with all seven in (flashlight off, from the east end; first drawn at 7:17 AM and not sent; the same picture is the fixed still `dark` of round 1, sent as picture 48): the Statue's stand-in reads at once as the one dark, thin, tall shape among the pale figures, and the room is not flattened: the casts step back in brightness with distance. MEASURED on that still: median 26.5 of 255, 1.5 % of the frame under 2. In the wide view (picture 42) the angel is seen from behind with its wing in shadow and reads as a second dark, hooded shape near the Statue's plinth: judge when the Statue is built whether that helps the film or muddles it. The stand-in is a black block; the real Statue (dark suit, bronze head) is checked the same way in Phase 4.
- Nothing darkens the floor under the loose props in the room's own light (picture 34): the sign and the bucket have no soft contact shadow, because the baked sheet does not know them, and the polished floor now mirrors the skylights under them as well. Candidate: a soft dark patch on the floor under each loose prop and creature, drawn live. Not decided in the reflection step; decide with the film's floor mirror.
- The galvanised steel is now a true metal lit by the room's reflection picture: under the flashlight from 2 m the bucket reads as a grey steel pail with its ribs and rolled rim catching the light (picture 36; it read as pale stoneware in picture 32). It is one even satin grey: no zinc spangle, dents, rust or water line (wear step). The yellow sign is unchanged.
- The sign, the bucket, the mop and the bust's pedestal are clean and new: no scuffs, dents, rust, drips or wet darkening on the cords; some cords pass through each other; the water is a flat dark disc. Against the look rule (no clean, new surface anywhere) until the wear step.
- The loose props do not move, fall or break until Phase 5, and the bump rule still uses the map's noise point, not the prop's shape.
- MEASURED mean colours of the scans in use (linear; red, green, blue): `concrete_wall_006` 0.107, 0.083, 0.061 (its shadowing map averages 0.711); `wood_table_worn` 0.088, 0.029, 0.008; `old_planks_02` 0.123, 0.092, 0.064; `terlenka` 0.559, 0.429, 0.315; `large_floor_tiles_02` 0.184, 0.188, 0.175. The dark oak has almost no blue in it, so under the blue room light the bench and the cupboard go black (pictures 18 and 30); a reflection picture alone will not cure that. Weigh a cooler, lighter oak tint or a little more fill when the room's light is settled.
- With the flashlight off the yellow sign is the brightest thing near it and the bucket is a dark shape against the pale skirting (picture 34): both can be seen, which matters because both make noise when bumped. Check again when `look.bake.level` is settled.
- Through the arch beside the bust's pedestal the Lobby's ticket desk shows as a brown grey-box block (picture 33). The Lobby is built in Phase 3.
- The brass is now a true metal lit by the room's reflection picture: under the flashlight the cupboard's knob is a shaded brass ball with a highlight, and the keyhole plate and hinges read as metal (picture 37; flat pale yellow in picture 28). It is still one clean, even, new-looking gold: no tarnish, finger wear or dull lacquer. It needs a darker, worn finish from a scan or a wear map (wear step). At full size the knob shows a dark curved band with a stepped edge between the ball and its collar (picture 37; smooth in picture 28). Cause not found yet: the flashlight's shadow map on a 4 cm part, or the collar mirroring a dark part of the room. The switch's dome was not drawn again.
- The polished floor carries a soft sheen and no clear mirrored shapes (picture 35), and nothing that stands on it is mirrored: no pedestal, statue, prop or creature, and not the flashlight's pool of light. Brandon's look asks for polished floors that carry the light: the film's true floor mirror is the step that brings those, and the floor's final gloss is settled there.
- The reflection picture is 256 px a face on every setting. If the floor is made glossier, try 512 on the Film setting. Its cost on the Quest and on the gaming PC is UNKNOWN (here, by software: 1.4 to 2.0 s to draw it, and about 3 s of the first 4 s of live mode in all; see the QA results).
- With the flashlight off the amp cupboard is a black cut-out against the wall, like the bench: its door, knob and hinges do not read (picture 30). The horn and the conduit read as dark shapes against the plaster. Not drawn again after the reflection picture (UNKNOWN); the bench, in the same oak, is still a dark shape (picture 38), so the same is expected here.
- The amp cupboard hangs across the edge of a wall panel frame, because the map puts job J9 at (0.15, 36.9). It reads as a fitting added later. If it looks careless on the finished room, move the job point (0.33 m north onto the plain strip, or 1.23 m south to the middle of the panel) and the cupboard with it.
- The wall fittings are clean and new: no dust on the cupboard's cap, no finger marks round the knob, no screws, labels, paint runs or cable tags; the horn, the conduits and the camera are one plain grey steel, and the camera's housing has no maker's detail. Old loudspeakers and cameras were usually enamelled cream or grey: settle the finish with the wear step.
- The amp cupboard is built shut and empty: the amplifier, its lamp and the plug to pull belong to job J9 in Phase 5, where the door becomes a moving piece. The switch's lever does not move yet.
- From the floor the camera's red lamp is about two pixels wide in a 1600 px frame at a normal lens, and under the flashlight it reads as a pale orange dot (picture 29). Check it with the flashlight off and in the tablet's view; make it larger or brighter if it does not read.
- The switch view (drawn, not sent: `out/work/p_switch.png`) shows the known close-range fault again: from 1.9 m the flashlight's centre washes the plaster beside the switch to near white (brightest twentieth of the picture from 243 of 255).
- The dust sheets are clean, evenly pale and smooth: no stains, dust, paint spatters, creases or frayed edges, and the weave is too fine to see, so close up the cloth reads as a smooth plastic sheet (picture 24; fault kind: flat or plastic material). The tear is a clean lens with no frayed threads. They need a wear pass: a creased-cloth relief, stains toward the hem, a frayed tear.
- The sheets are solid to light. A real dust sheet glows when it is lit from behind: here the inside of the hide is close to black (picture 26: 24 % of the picture is black, against the look rule "never fully black"), and a creature's lamp or the flashlight behind a sheet does not show through. Let the cloth pass light, in the game and in the bake, and judge the hide's view again.
- Nothing shows how the sheets are held (no ties, cords or clips at the top rail), and the folds are faint in the top third. Only the top rail and the tops of the standards show above the sheets; the rest of the frame is seen through the seam and from inside. What the frame looks like on a night with the sheets down is settled in Phase 5 (the bake is made with the sheets up).
- The seam on the east face is built parted (2.4 cm at the rail, 12.4 cm at the hem) and does not move; hide H13 needs it to part and fall shut in Phase 5. The tubes are plain with block couplers: real couplers, a ladder, tools on the deck and paint drips come with the small props and the wear.
- With the sheets the film capture frame draws 1,007,364 triangles, up from 532,956 (MEASURED in the smoke check): the cloth is drawn again for every shadow and every sample. Fine for the film; the Play settings will want a coarser sheet. With the wall fittings it is 1,074,354 triangles and 770 draw calls (MEASURED Dec 11, 4:46 AM MT).
- The crate's boards are clean sawn and all alike: no nails, stencil marks, straps, split ends or packing straw yet (with the wear step and the small props). Its front panel is built shut; hide H14 needs it as a separate moving piece in Phase 5. The inside faces of the boards may show a scanned joint line, and end grain wears the face scan.
- In the room's own light the oak bench is still close to a black cut-out after the reflection picture (picture 38, the view of picture 18): its outline reads against the wall and the floor, and the seat carries only a faint sheen, because from eye height the seat mirrors the dim foot of the wall behind it. The reflection picture was not the cure. Dark oak in a dim blue room gives back very little (its scan has almost no blue; see the mean colours above). Candidates, weighed when the room's light level is settled: a lighter, cooler oak; a small lamp or a moon patch near the bench; or leave it a silhouette, which is true to a dark room and still shows where the bench is.
- The bench is one scan with a tint and clean eased edges. Seat wear, scuffed legs and dust come with the wear step. Its tint and gloss were changed after the 3:09 AM bake, so the little light the bench bounces is baked with the first tint; the next bake picks the new one up.
- The only marble fetched (`marble_01`) is a pale yellow block stone. On the pedestals it is cooled to grey with a tint, and its block joints fall where they fall on a 0.9 m pedestal (picture 14). Look for a plainer veined stone among the free scans when the materials get their wear.
- Held close (under about 2 m) the flashlight's centre is near white on pale stone (picture 14), on the crate's pale boards (picture 20) and on the dust sheets, where it also washes the folds out (picture 24; in picture 23, from 5 m, the centre is already close to white). Settle the beam's close-range strength when the look numbers are settled. Dec 11, 7:10 AM: `look.torch.soft` 3.2 cuts the light by 62 % at 2.5 m and by 86 % at 1.3 m (by the formula); these views have not been drawn again yet.
- Picture 45 (the bust, flashlight on, from 2.1 m): MEASURED 4.0 % of the frame is under 2 of 255. The black is the Lobby seen through the arch: it is still a grey-box room with no baked light. The look says never fully black, so check this view again when the Lobby is built (Phase 3).
- The panel frames, surrounds and pedestals are clean and sharp edged. They get bevelled edges, wear and dirt with the rest of the room.
- The moon's shadow edges are stepped when seen close (one map for the whole building). Soften by moving the moon a little per sample or by a wider filter; check on the finished room.
- Live mode ran 61 steps in 4 s in the test browser (software renderer) before the reflection picture; with it the first 4 s give 16 steps, because the picture is drawn and the changed materials are built after the page reports ready, and the next 4 s give 83 (MEASURED Dec 11). In Phase 2: draw the picture behind the loading screen before the night starts, and check that game time keeps pace when frames are slow.
- Round 1's faults that are not severe (`kit/FAULTS.md`, M1 to M13). New in this round: with the flashlight on, the left third of the room picture's view (the south-east corner: the bust, the crate, the bench) is close to black: MEASURED 2.86 % of the frame under 2 of 255 in `match`, against 0.05 to 1.5 % in the other three stills. That corner is the room's dimmest in its own light (see the item on the crate above), and beside the flashlight's pool it reads as black. It needs a small lamp of its own (set one), and the Lobby's light through the arch once the Lobby is built. The beam in the air reads as a soft glow with no clear edge to its cone (`match`, `wide`).
- The six second clip at full quality (360 frames at 1600x900 or more, 16 samples) would take 5 to 8 hours of this machine's one drawing slot (arithmetic from MEASURED stills of 51 to 76 s). Weigh, when the court nears 7: drawing it in pieces between other jobs, coarser copies of the statues for the shadow passes (each cast is drawn again for every shadow and sample), or the cloud graphics card (T4; its speed on this drawing path is UNKNOWN).
- A round's clip is 15 pictures a second at 6 samples, so it is grainier and choppier than the film will be. Brandon should judge it for the sweep of the light and the room, not for grain or smoothness.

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

- Round 1, Room: Sculpture court: started Dec 11, 7:38 AM MT, ended 8:04 AM MT. The first score, by the builder alone beside the room picture and `kit/04-LOOK.md` (no fresh reviewers and no comparison sets: see "Review items not done"). Stills (weakest of the four for each thing): detail up close 5 (`close`: the cast's finest carving is lost and the wall behind it is flat), materials 5 (`close` and `match`: the casts read as wax, the plaster and the mouldings as new paint), light 6 (`match`: a good pool of warm light, moon patches and shafts, but the left third is close to black and there is no small lamp anywhere), the whole picture 6 (`dark` and `wide` are the strongest: the room reads as an old sculpture court at night and the Statue's stand-in stands out; `match` is weaker for its black third). Motion 6: the walk and the flashlight's sweep move evenly from frame to frame and nothing flickers, pops or jumps in the 90 frames (two sheets of frames in a row and two frames at full size looked at); the casts leave the frame cleanly as the camera passes them. Nothing but the camera and the flashlight moves: no dust can be seen drifting in the beam at this size (M13). Not judged, because the clip is every fourth frame at 6 samples: smoothness at 60 a second, grain from frame to frame, motion blur. Motion was judged from frames in a row, not watched (rule 32). Score: 5 (the lowest of the five; two severe faults open would hold it at 6 in any case). Faults: F1 and F2 severe, M1 to M13 major (`kit/FAULTS.md`). `kit/07`'s named faults, checked one by one: even lighting no (the light is uneven by design, too dark in one corner); clean or new-looking surfaces yes (F1); flat or plastic material yes (F2, and the dust sheets, M7); the creature faults do not apply to a room (the Statue's stand-in belongs to the creature's unit; it can be seen in all four stills); flicker or popping in the fog light: none seen on the sheets and none measured (with the grain averaged out over blocks of 20 px, the whole frame's level never lies more than 0.14 of 255 from the mean of its two neighbours; the largest single block, 14.1 at frame 60, was looked at and is the edge of a cast crossing the right edge of the frame); blurry texture where the flashlight lands: not seen in `match` or `close` at full size (the plaster is flat rather than blurred; the floor's stone is sharp). No gain to compare yet: this is the first round.
- Round 2, Room: Sculpture court: started Dec 11, 8:24 AM MT. Aim: fault F1 (clean, new-looking surfaces) on the room's own surfaces, by the plan of Dec 11 under the decisions: the dirt picture put right, the surface shader made to read it with the height above the floor, a wear sheet baked on the light sheet's layout, eased edges on frames, surrounds and pedestals, the plaster scan's own marks brought back. Ends with `npm run judge -- --unit room:sculpture --round 2` on the same four views. Not ended yet.

## Final scores

none

## QA results

- Results from Dec 10 to Dec 11, 7:17 AM MT are in `kit/HISTORY.md`. From them, MEASURED Dec 11 on this machine (2 cores): the court builds and bakes at 1,024 texels and 64 samples in 253 to 266 s (three runs: moon bounce 72 to 75 s, night sky 124 to 129 s, shut-in pass 9 to 10 s, air lattice 44 to 47 s).
- Balance, Dec 10: careless 4.7, average 54.7, careful 71.2 percent wins over 1,500 scripted nights each. Round 15: 4.7, 54.7, 71.2. PASS.
- Approved pictures, Dec 10: 23 of 23 hashes match.

- Checks at 7:17 to 7:20 AM MT: `npm run determinism -- --samples 2` PASS (frames 0, 45, 123, 240 and 359 the same in order, in reverse and on a fresh page, with all eight scans in the room), `npm run smoke` PASS (live, autopilot, capture, no page errors; the film capture frame draws 1,072 draw calls and 17,114,625 triangles), `npm run gate` PASS (23 of 23 approved-picture hashes, 7.2 GB free). 221 tracked files with this run's.

- Round 1 of the Sculpture court, Dec 11, 7:38 to 8:04 AM MT. MEASURED fixed stills (1600x900, 16 samples; time, draw calls, triangles): `match` 76.3 s, 1,120, 19,014,401; `wide` 71.1 s, 1,120, 17,916,609; `dark` 50.9 s, 736, 11,039,457; `close` 56.9 s, 784, 6,316,977. No page errors. `wide` and `dark` are pixel for pixel the same as picture 42's still and the 7:17 AM flashlight-off still (largest difference 0), so the game draws the same picture hours apart. Of 255, the median, the 5th and the 95th percentile, and the share of the frame under 2: `match` 24.8, 4.1, 114.2, 2.86 %; `wide` 26.2, 6.9, 68.8, 1.36 %; `dark` 26.5, 7.1, 61.9, 1.47 %; `close` 50.3, 17.3, 160.4, 0.05 % (0.04 % of `close` is at 250 or more; none of `match`). The reduced clip (take `court-sweep`, every fourth frame, 960x540, 6 samples, from `dist/` at 3d881cf): 90 frames, 8.6 to 18.8 s a frame (middle 10.5 s), 3,719,330 to 7,305,929 triangles a frame, no page errors, 9,570,843 bytes as an mp4 at 15 a second. Flicker, MEASURED on the 90 frames (`tools/clipsheet.py`, `tools/flicker.py`): single pixels change by 5.57 of 255 from one drawn frame to the next in the middle case and 6.29 at most, which is the grain of 6 samples; with the grain averaged out over blocks of 20 px a block changes by 1.35 on average (99th percentile 7.57) and lies 0.49 on average from the mean of its two neighbours (99th percentile 3.22; largest 14.08 at frame 60 at the right edge, where a cast's edge crosses); the whole frame's level runs from 40.4 to 46.2 and never lies more than 0.137 from the mean of its neighbours.
- Checks at 8:05 AM MT: `npm run gate` PASS (23 of 23 approved-picture hashes, 233 tracked files with this run's, 7.0 GB free, on `build`). `npm run determinism` and `npm run smoke` were not run again: nothing under `src/`, `data/`, `public/` or `pipeline/` changed in this run (`git diff --stat 3d881cf` lists only `config/judge.json`, the preview name in `config/showcase.json`, `package.json`, the two new tools and the records), and the two stills that came out pixel for pixel the same as run 14's are a check of their own.

## Failed QA items

none

## Last report block

- Statuses one to fourteen (Dec 10, 11:13 PM to Dec 11, 7:27 AM MT): in `kit/HISTORY.md`.
- Dec 11, 8:08 AM MT: fifteenth status (wake-up run, notification held back: no phase finished, no new decision). The court's first score: 5 of 10 by the builder beside the room picture (detail 5, materials 5, light 6, whole picture 6, motion 6 from frames in a row), two severe faults open (clean surfaces; casts reading as wax); the fixed judging views and the judge and clip tools exist; quality clock 0.6 of 36 hours used; pictures 46 to 48 and Preview 01 sent. The same three decisions open. Next status picture number: 49; next preview number: 02.

## Push log

- Pushes before e4b6375: in `kit/HISTORY.md`.

- Dec 11: `build` at e4b6375 (round 1 started: fixed judging views, judge and clip tools; committed 7:47 AM MT).
- Dec 11: `build` at 382b9c5 (the court's first score, round 1's records, the fault list, the clip tools, pictures 46 to 48; committed 8:05 AM MT).
- Dec 11: the commit after 382b9c5 (record of the push above, the fifteenth status time set to its delivery time, 8:08 AM, and the plan to split this file; committed 8:08 AM MT).

## Session log

- Runs before Dec 11, 7:35 AM MT: in `kit/HISTORY.md`.
- Dec 11, 7:35 AM to 8:08 AM MT (wake-up run): gate PASS at the start; the rule files were unchanged since 7:20 AM (checked by git) and were re-read in full after a context reset at about 7:47 AM; the Round 14 room picture of the court looked at and its camera found; `config/judge.json`, `tools/judge.mjs` and `tools/clip.mjs` written; round 1 logged and pushed (e4b6375); the four fixed stills drawn and looked at in full and at phone size; the reduced clip drawn in the background from `dist/` while the records were written; two sheets of its frames looked at; the first score made; `kit/FAULTS.md` and `kit/SCORES.json` filled; a slip put right: `node tools/clock.cjs status` was run at 7:47 AM, before any status, and stamped a status time, which was set back to the fourteenth status's time by hand; the rule files and this file re-read in full once more after a second context reset at about 7:56 AM; a first draft of the dirt picture's script written while the clip drew (`pipeline/assets/grime.py`); the clip ended at 8:02 AM with no page error; a flicker measure with the grain averaged out added, and both clip tools moved to `tools/`; the clock ended at 8:04 AM; pictures 46 to 48 and the preview's first, middle and last frames looked at again before sending; pictures 46 to 48 and Preview 01 sent; fifteenth status.
