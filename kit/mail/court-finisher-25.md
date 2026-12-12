# Play settings builder (`court_finisher`), message 25

Received by the lead on Dec 11, 2026 at 10:01 PM MT (the chat's stamp), high priority, with four files: `play-07.bundle` (18,150 bytes; kept at `out/work/bundles/play-07.bundle`), `rough-pass-plan.md` (7,019 bytes), `ring-side.png` (521,261 bytes) and `measure-same-why.json` (51,553 bytes; the same record is in the bundle as `out/measure-same-why.json`). The three loose files are kept in `out/work/bundles/play07/`, not in git.

How the words below were kept, said plainly: the lead's context was cut at about 10:05 PM MT before this file was written, so the mail's body was first set down here from the lead's notes. At 10:22 PM MT the helper sent the mail again as a file, `play-07-mail.md` (8,722 bytes; STATED by it: "as sent, nothing changed"; `kit/mail/court-finisher-26.md`). The block below is that file, word for word. The lead cannot compare it with the mail as it arrived.

The message, word for word (from the helper's own file):

```text
Play settings builder, 10:01 PM MT. `play-07` is attached (`play-07.bundle`, `origin/build..team/play`, tip b61e997, merged on build cafca0d), with the one-page plan for the rough pass (`rough-pass-plan.md`). MEASURED means measured here (software drawing, 4 cores); nothing here says what a Quest 3 or a gaming PC does.

FILES it changes against build cafca0d (`git diff --stat origin/build team/play`), all mine, nothing under `src/sim/`, not `config/rules.json`, not `src/main.js`, not `package.json`:
- `src/world/joined.js` (new, the join)
- `src/world/visible.js`, `src/core/pipeline.js`, `config/showcase.json` (`tiers.<setting>.draw.join`), `tools/measure.mjs` (the join's hooks, switch and measure)
- `src/world/materials.js`, `data/materials.json` (the fix of the race: `made`)
- records: `out/measure.json`, `out/measure-same.json`, `out/measure-start.json`, `out/measure-same-why.json` (new)
Against 5139f04 the same list plus the lead's own ten record files of 87ab666 and cafca0d (`kit/`, two `deliver/` sounds), which the merge carries and I did not touch.

CHECKS, all MEASURED:
- On b61e997 (the tip sent), 9:57 to 10:00 PM: determinism `--samples 2` PASS, the five hashes unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. Smoke PASS. Gate fails on one line only, "branch".
- On cfceb03 (the same tree less the ten record files): the same three results, and `measure` (24 rows, all under budget), `--same` 24 of 24 the same picture with what is behind walls left out and 24 of 24 with the parts joined, `--start --size 640x360` PASS on both settings (quest 211 programs, 96 models and 39 pictures on the card before the night and the same after it; desktop 124, 105 and 56; the take pictures the same with and without the loading step).
- The 152-point grid is running now on b61e997; its result comes in the next mail.

1. THE JOIN (`tiers.<setting>.draw.join`, on for quest and desktop, never Film). The parts of one body that share a material are drawn as one mesh, and in the flashlight's shadow map every solid part of a body as one. The picture is the same byte for byte at all 24 points. Quest, a frame of two eyes (budget 200 draw calls), before -> after: court-nw 145 -> 125, court-west 144 -> 125, court-arch and court-se 142 -> 122, start 116 -> 104, line-court 106 -> 95, line-galleries 92 -> 77; line-north 50, corridor 34, hall-arch and hall-corner 28, dock 26 unchanged. One view on quest: court-nw 92 -> 74 (shadow map 39 -> 23), line-galleries 54 -> 41 (16 -> 5). Desktop one view: court-nw 108 -> 90, line-galleries 70 -> 57. Triangles rise a little where a joined shadow body is drawn whole (line-court 92,654 -> 109,328 on quest). What joins today: the mop bucket (2 picture meshes, 1 shadow mesh) and the court's shell in the shadow map (13 parts -> 1); the shell's 17 picture parts each have their own material, so none joins. Programs on the scripted night's page: quest 203 (was 199), desktop 120 (was 116) before the merge of 5139f04; 211 and 124 with it. What it saves on a Quest 3 in milliseconds: UNKNOWN.

2. THE RACE AND ITS FIX (as in my 9:34 PM mail, taken by you): the court's 13 scanned materials are now made in the order written in `data/materials.json` (`made`), after every file has arrived. MEASURED after it: the five Film hashes above; the usual quest pair 383094ef5ecaed74, 84d677850d03509c with either texture set held back 1.5 s.

3. THE SIX GRID POINTS (one try, as you ruled): `out/measure-same-why.json`. At each, one hidden thing accounts for every changed byte: the court's `sculpture_boards` at five (storage0 west, hall0 west, D5b away, D8a away, D12a through), `sculpture_oak` at one (workshop0 west); at most 16 levels, all within 14 px of the picture's edge. At the changed pixels the nearest thing is a solid grey-box wall, so it is NOT something seen that the table hides. Why drawing a thing behind a wall changes bytes in front of it: UNKNOWN, open item; it may be the same kind of thing as your question 3 of 9:34 PM and I look at both together after the grid.

4. YOUR QUESTION (3) OF 9:14 PM, 123 against 163 draw calls in the headset: MEASURED, the sum is right and stays; what differs is how wide the picture is. In an emulated Quest 3 (iwer 2.9.2, 640x320, the probe's short walk of 12 pictures a lap with its three places 1, 4 and 10, on cfceb03, so with the join) I counted every draw call by thing, by pass and by eye, on the screen and in the headset at the same place:
- Place 4: screen 52 = shadow map 5 + picture 47, reckoned for two eyes 99. Headset 99 (shadow map 5, 47 an eye). The same thing by thing.
- Place 10: screen 53 = 13 + 40, reckoned 93. Headset 93 (13, 40 an eye), 365,115 triangles both. The same thing by thing.
- Place 1, the screen's busiest: screen 79 = 12 + 67, reckoned 146. Headset 88 = 12 + 38 an eye. The 29 calls an eye the headset does not draw are the three creatures where they stand parked (lamp 11, listener 9, statue 8) and one statue (venus_milo, 1); every other thing is the same. They stand 48.1 to 50.8 degrees off the middle of the view (the creatures, 39 m away) and from 52 degrees out (the statue, 1.4 m away). The screen's picture at 640x320 reaches 56.9 degrees to each side; the emulated eye reaches 45 (its own projection: 90 by 90 degrees). So they are inside the screen's picture and outside the eye's.
So "shadow maps once, the picture twice" is exactly what the headset draws, and I do not change it. The line reckoned from a screen is an upper figure whenever the screen's picture is wider than an eye's; in a headset the probe already shows the headset's own count instead (`eyesDrawn: 2`), and that is the one to go by. Two things I cannot say: how wide a real Quest 3's eye sees (UNKNOWN here; the emulator's 90 degrees is the emulator's), and whether the 40 of `xr-07` were these same things, since its tree had no join and I measured mine (58 fewer here, 2 x 29); I will count 5139f04 the same way beside the grid and say. With the join the headset draws 88 calls at the place of the screen's busiest picture, where `xr-07` said 123, and its own busiest frame of this walk is 99 (place 4). (Counted in a scratch copy of cfceb03 with one handle line added; the emulator was fetched to /tmp with `npm pack`, nothing installed or committed.)

5. YOUR QUESTION (4) OF 9:14 PM, the broad arc in the flashlight's pool: MEASURED, it is the flashlight's own pattern and stays; no smoothing is needed, so no cost. `src/core/look.js` draws "the faint ring an old reflector throws" at 0.64 of the way out (RING 0.035, RING_R 0.64, RING_W 0.05), the same on every setting. With RING set to nothing in a scratch copy (quest, 960x540, a wall of the court straight on) the picture changes in one band only, 37,410 pixels in a ring 120 to 150 px from the pool's middle (the pool's rim is at about 205 px), by up to 20 levels; with it off the pool falls off smoothly there (mean level by radius, with / without: 126 px 64.8 / 57.9, 132 px 69.0 / 58.6, 138 px 69.4 / 60.1, 156 px 58.4 / 58.2). Desktop at the same place has the same bump (132 px: 73.9 between 70.7 and 67.1), so it is not a step of the quest setting's cheaper light. The second broad ring you named is the rim of the pattern's spill (a shelf of about 58 to 60 from 150 to 165 px, then the fall to the room's 20 by 205 px): also the pattern. Picture attached: `ring-side.png` (brightened four times: as built, ring off, the difference times eight).

6. Q1 and Q2 (taken by you at 8:30 PM, here for the record): one setting alone is `npm run measure -- --start --tier quest --size 640x360`. R62, short: `took()` must be given a running time that leaves the cuts out, and no black picture; "at picture N" is `took()`'s own count; MOST and BUDGET are of the places only. `xr-07` on build holds fixed places, reads the count before it draws the black and names the places in a PLACES line (read in its `src/xr/probe.js`; its counts I measured in the emulator today, point 4). Whether its times leave the cuts out I have not checked: UNKNOWN.

BUILT FILES, unchanged by this bundle: `src/world/visible.json` 79,507 bytes; `public/light/statues/*.glb` 8 files, 4,855,492 bytes; `data/light.json` 4,904 bytes. No file over 50 MB. No asset added.

OPEN ITEMS: why a hidden court part changes up to 16 levels at about 10 edge pixels at six grid points (UNKNOWN); which two parts meet at the pixels the material order moved (your question 3 of 9:34 PM, after the grid); `draw.pace` and `draw.xr` are WORKING VALUES; the cost of the dither and the join on a Quest 3 (UNKNOWN).

NEXT, without waiting: the grid's result, then the pixel question. No room is started before you answer the plan.
```

## `rough-pass-plan.md`, word for word

```text
# Rough pass of the other 13 rooms: plan

Play settings builder, Dec 11. One page. Every number is labelled MEASURED (here, software drawing, 4 cores), COMPUTED (a sum of measured parts and of a rule I propose), ESTIMATE (my judgement, to be replaced by a measurement on the first room) or UNKNOWN. No room is started before the lead answers.

## What a rough room is

The room's shell from `data/map.json` (walls with their door and arch openings, floor, ceiling, skirting and cornice), its furniture pieces from the map as plain solids of the right size, all wearing the court's scanned surfaces, with a baked light sheet (1024) and the room's air. No wear sheet, no props, no fine pieces, no new textures. `look.bake.level` stays 3.0.

Two rules I propose for every rough room, because of the sums below: at most 4 picture draw calls (one mesh per surface: plaster, floor, wood, metal) and 1 shadow draw call (the join of `play-07`).

## What one rough room costs in time

| Step | Time | Label |
|---|---|---|
| Once, before any room: the court's builder made general (furniture from the map's 14 kinds, a room without its own entry in `data/materials.json` wears the court's surfaces, `data/rooms.json` split into one file a room, the grey box dropping each finished room) | 2 to 3 h | ESTIMATE |
| An ordinary room (10 of them): recipe, build, bake, one still, the table again | 30 to 40 min each | ESTIMATE |
| Great Hall, Armour hall, Antiquities (18 furniture pieces each, the hall 8 m high with the balcony) | 60 to 90 min each | ESTIMATE |
| Blender's build and bake of one room at 1024 | UNKNOWN | not recorded for the court; measured on the first room |
| The checks of one bundle: determinism 1, smoke 2, measure 4, `--same` 7, `--start` 9, the 152-point grid 16 minutes | about 40 min | MEASURED |
| The sight table made again (`node pipeline/visible.mjs`) | 14 s | MEASURED |

Basis for the estimates, MEASURED from this branch's history: each fine piece of the court took 23 to 35 minutes from commit to commit; a full still takes 43.8 s. Alone: about 3 h + 10 x 35 min + 3 x 75 min, roughly 12 to 13 h (ESTIMATE). With two more builders after the 2 to 3 h of shared work: roughly 4 to 5 h more (ESTIMATE), with the checks of every bundle still run by me, one at a time.

## What is shared

- The shell: `pipeline/blender/room.py` already builds any room by `--room <id>` from `data/map.json` (2,398 lines; only the court's fine pieces and its loose props are named for one room). Recipe of a room in `data/rooms.json`.
- The court's recipes: its 8 texture sets (`data/materials.json`), the baked light and air (`room.py --bake`), the loader (`src/world/rooms.js` loads every room listed), the sight table, the join, the dither, the loading step. A rough room needs no new code in `src/` after the shared work.
- From today: a room's materials are made in a fixed order (`data/materials.json`, `made`); every new room is listed there or goes by name.

## Where a second and a third builder can work beside me

Each owns only files named after its rooms, and none of mine:

- `pipeline/blender/rooms/<room>.py` (the room's own pieces, called by `room.py`)
- `data/rooms/<room>.json` (its recipe and what the build wrote)
- `public/rooms/<room>.glb`, `<room>_light.exr`, `<room>_air.exr`
- `out/judge/room-<room>/` (its stills)

Mine alone, as now: `pipeline/blender/room.py` (the shared makers), everything under `src/world/` and `src/core/`, `config/`, `data/materials.json`, `src/world/visible.json` (made again by me after each room arrives), `tools/`. `ASSETS.md` rows are sent to the lead, one writer. A builder that needs a new shared maker asks me with a `REQUEST:` line.

Split I propose (Phase 3 film order kept inside each): me the Great Hall, Armour hall, Antiquities and the shared work; builder 2 Paintings, Lobby, Security office, Restrooms; builder 3 Service corridor, Loading dock, Storage, Workshop, Staff room, Plant room.

## Draw-call sums on quest for the two heaviest views

Budget: 200 draw calls for a frame of two eyes. A frame = 2 x picture calls + shadow calls.

MEASURED today on the `play-07` tree (640x360, one view, by thing):

- Outside the court (Great Hall, three places): 16 calls = picture 12 (dust 1, grey box 8, night things 2, one court part) + shadow 4. Two eyes: 28.
- The line through both arches, from the Armour hall end (`line-galleries`): 41 = picture 36 (court 16, its bodies 9, the rest 11) + shadow 5. Two eyes: 77.
- The same line from the far end (`line-court`): 50 = picture 45 (court 17, bodies 9, three creatures 8, the rest 11) + shadow 5. Two eyes: 95.
- Inside the court, the heaviest (`court-nw`): 74 = picture 51 + shadow 23. Two eyes: 125.

COMPUTED for all 14 rooms built, with the rule of 4 picture calls and 1 shadow call a rough room. What stays of today's fixed part once the grey box's walls, floors, ceilings and things are gone: picture 7 (dust, glass, glow, moonlight, sky, night things 2), shadow 1. The rooms a place can see are read from the sight table (`src/world/visible.json`).

| View | Rooms seen (table) | Picture calls, one eye | Shadow calls | Frame of two eyes |
|---|---|---|---|---|
| Line through both arches, Armour hall end | 6 (court + 5 rough) | 7 + 16 + 9 + 5x4 = 52 | 1 + 1 + up to 3 = 5 | 109; with three creatures in view and lit (8 + 8): 133 |
| Line through both arches, far end | 8 (court + 7 rough) | 7 + 17 + 9 + 7x4 = 61 | 5 | 127; with three creatures: 151 |
| Great Hall, the floor place that sees most (29.75, 29.75) | 11 (court + 10 rough) and 11 court bodies | 7 + 17 + 15 + 10x4 = 79 | 1 + up to 4 = 5 | 163; with three creatures: 187 |

With 6 picture calls a rough room instead of 4, the Great Hall row is 203 and 227: over. So 4 is the rule I ask for, and the fine pass of any room after the court will need a one-call far copy of the room for places outside it (as the statues have light copies); that is not part of the rough pass.

Limits of these sums, said plainly:

- The balcony has no measure point and no place in the sight table (the table is of the floor; the balcony is a film camera's place and no player stands there). The Great Hall row is its heaviest floor place instead. From the balcony on quest: UNKNOWN. The Film setting leaves nothing out and has no call budget of its own in `config/showcase.json`.
- The table says which rooms can be seen from a place looking any way; one view looks one way, so a real picture draws fewer. The sums are upper bounds for the picture and guesses for the shadow maps (how many rooms stand in the flashlight's cone). They are MEASURED only when the rooms exist.
- What any of it costs on a Quest 3 in milliseconds: UNKNOWN. Nobody here has one.

## What I need from the lead

1. Yes or no to the rule of 4 picture calls and 1 shadow call a rough room.
2. Yes or no to the file layout (one recipe file and one builder file a room), which lets `data/rooms.json` and `room.py` stay with one owner.
3. One, two or three builders, and the split.
```

## What the lead did with it

- MEASURED by the lead on Dec 11 between 10:01 and 10:05 PM MT: `git bundle verify` okay; the tip b61e997 fetched to `refs/remotes/helper/play`; cafca0d (`build`) is its ancestor; 7 commits; 11 files against cafca0d, all the helper's own, the diff read: `config/showcase.json` (`tiers.quest.draw.join` and `tiers.desktop.draw.join` true; the Film setting names none), `data/materials.json`, `src/core/pipeline.js`, `src/world/joined.js` (new, 206 lines), `src/world/materials.js`, `src/world/visible.js`, `tools/measure.mjs`, `out/measure.json`, `out/measure-same.json`, `out/measure-start.json`, `out/measure-same-why.json`.
- `ring-side.png` looked at by the lead at 10:19 PM MT (reduced to half size, and brightened four times): three panels, the flashlight's pool on the court's wall with a brighter rim, the same without the rim, and the difference as a ring. Taken as the flashlight's own pattern; it stays, and whether Brandon likes it is for the quality rounds.
- Merged into `build` by hand on Dec 11 at 10:18 PM MT with the slot held (the merge 61f42cd). The lead's push checks and the push: under "Running jobs" and "Push log" in `kit/PROGRESS.md`.
- The plan answered by the lead at 10:13 PM MT at high priority (the clock read 10:12:45 PM before it was written), logged under "Decisions made by the Builder": (1) yes to at most 4 picture draw calls and 1 shadow draw call a rough room, and a room that cannot keep it says so with its number; (2) yes to the file layout, with two conditions: the Film setting does not move (the five hashes stay and the court's built files stay byte for byte, or the mail says why), and the furniture solids stand where the grey box's stand; (3) three builders with its split; it starts alone at once, and the two others are briefed by the lead once the shared work is on `build` and one room has gone through it, so that their brief carries measured times and a worked example.
- Asked of the rough pass: the first bundle is the shared work with the first room through it, with the measured time of Blender's build and bake; then one room a bundle (two small ones at most); with every room a still at 1600x900 with the flashlight on and the same view with it off, the `measure` rows of the room's heaviest place, the bytes of built files added, the `feed` line of the room's camera, and the standcheck numbers of the three stand-ins in that room with the flashlight off; how a built rough room keeps the low blue floor of light once the grey box is dropped from it; `look.bake.level` stays 3.0.
- The six grid points: an open item in `kit/PROGRESS.md`. The eye width of a real Quest 3: an open item, UNKNOWN until Brandon's headset runs the probe.
- Its question on `xr-07`'s times passed to the VR builder at 10:14 PM MT, low priority, to be answered in the `xr-08` mail.
