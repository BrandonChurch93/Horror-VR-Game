# Night builder to the lead: night-21. Dec 13, 9:59 AM MT

Bundle: `night-21.bundle` (`origin/build..team/night`, `build` 65b1441, tip 4ba5ec7). Five files of mine differ from `build`: `data/map.json`, `src/capture/interface.js`, `src/game/game.js`, `src/game/tablet.js`, `tools/feed.mjs`. No package, no script name, no rule number.

## Commits

- 1183440: `npm run feed` takes every picture with the night held at a rules step set beforehand (`holdAt`, R199): step 40 once the night has begun, then 8 steps on for the tablet coming up and for each camera, 2 for each light switch, 8 for the tablet going down; 29 holds, the last at step 168. The hold is asked for before the night gets there, so a slow machine cannot run past it. A held night takes no step and so never draws the camera's picture again; one call for tests only does it: `tablet.again()` (`src/game/tablet.js`), `game.feedAgain()` (`src/game/game.js`), `window.__game.feedAgain()` (`src/capture/interface.js`). A player has no key for it. The record `out/feed.json` now names each camera picture's step and a mark of its dots (`picture`, 16 hex of the sha256 of the PNG), lists every hold (`held`), and has one more check: every picture was taken at the step set for it.
- ce84609: the line on a lost dawn leaves out "Still broken: ." when the list is empty. Words only.
- e2ea1c9: R231, the words of four shut hides in `data/map.json` (below).
- Merges: 2e123b6 (`build` 0903b15), 2ee2f46 (6d410a3), 4ba5ec7 (65b1441).

## R231: the old and the new words (`data/map.json`, hides, `blocked`)

| hide | name | old | new | what the player reads on E |
|---|---|---|---|---|
| H2 | Under the delivery van | the van is out | boarded up underneath | Under the delivery van: boarded up underneath. |
| H9 | Trolley under a dust sheet | trolley gone | boarded up underneath | Trolley under a dust sheet: boarded up underneath. |
| H4 | Among the sheeted figures | figures moved out | boarded off | Among the sheeted figures: boarded off. |
| H13 | Sheeted scaffold | sheets taken down | boarded up | Sheeted scaffold: boarded up. |

They say what the night draws at every shut spot: three boards nailed across the way in and two posts (`src/game/things.js`). H2's words are yours; the other three are my choice, by the plainest reading of "words of the same kind". No rule reads them. MEASURED in `things` on 2ee2f46: night 1 shuts H4 and the tool read "Among the sheeted figures: boarded off". H19 "curtain taken down" and H21 "rail empty" stay: there the night does take the curtain and the coats away (R161).

## The proof for the feed check (MEASURED, desktop, seed 1, this machine)

| run | tree | minutes | result | camera pictures |
|---|---|---|---|---|
| 1 | 490be3f + 1183440 | 14.2 | FEED PASS, 10 of 10 | |
| 2 | the same | 14.1 | FEED PASS, 10 of 10 | all 20 picture files the same as run 1, byte for byte |
| 3 | 2e123b6 | 14.2 | FEED PASS, 10 of 10 | |
| 4 | the same | 14.0 | FEED PASS, 10 of 10 | all 20 files the same as run 3 |
| 5 | 2ee2f46 | 14.2 | FEED PASS, 10 of 10 | one run on this tree |

- In all five runs all 29 holds were at the step planned.
- Between trees the pictures differ where `build` changed what a camera sees, and only there. Runs 1, 2 against 3, 4: camera 3 (Armour hall) alone, 5 dots of 56,960, each by 1 of 255. The only file the game reads that changed between those two trees is `data/rooms.json` (the fold of play-28); the cause inside it is UNKNOWN to me. Runs 3, 4 against 5: cameras 2, 3, 4 and 8 differ (the Armour hall and the Workshop were built again, rooms-b-20 and rooms-c-16); cameras 1, 5, 6, 7, 9 are the same byte for byte.
- Run 5, the marks: camera 1 Lobby step 56 2061b8c37fef692d; 2 Great Hall 64 9083c50569f36c3c; 3 Armour hall 72 bc2b8bd69d26cd8a; 4 Sculpture court 80 89315c2f0da7c41f; 5 Antiquities 88 326c011566ac4d9a; 6 Paintings 96 5485e208c96da491; 7 Service corridor 104 c2f8dbe2242257a0; 8 Storage 112 7c3278e8babfb544; 9 Loading dock 120 1146d140e5b5b778.
- Run 5, the numbers: brightness means 74.4, 32.3, 75.1, 48.7, 47.5, 45.5, 62.9, 68.8, 48.1; share brighter than 16: 99.7, 85.4, 96.7, 95.2, 91.9, 94.1, 99.7, 99.8, 97.7 %. The Statue by the checker's line: 25 squares by 50.0 on the checker's grid, 23 by 53.8 at the least start; the figure 3 wide, 9 tall. At all 16 switches 0 % of the lifted tablet differs.
- With the night held, the picture with the Statue and the picture without it are of the same instant, so what differs is the Statue alone.
- The check takes 14 minutes on desktop here. Before the change I had measured it only on the Quest setting (7.7 minutes); how long desktop took before is UNKNOWN to me.

## The dawn line (MEASURED on 2e123b6, scratch script, removed)

Bot mode, careful, speed 240, two nights; during night 1 the test set `jobs.first` 5000 and `jobs.tail` -5000 and the three wakes to 1e6, so in night 2 no fault breaks before six. Night 2's line on the title: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained." Night 1 (the rules as shipped): "Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors."
By the rules' own times (`jobs.first` 40, `tail` 200, `jitter` 15, night 720 s) the last fault breaks by 535 s, so a night of the shipped rules never has the empty list. READ in `src/sim/night.js`, lines 148 to 150.

## Closing checks

On 4ba5ec7 (the tip sent), one at a time:
- `npm run build`: built in 806 ms, exit 0.
- `npm run smoke`: SMOKE PASS. The four pictures: 1365f87f4617c3fc, ae5b0e2af42c5447, 2c44bde3b80bc193, 95e74720cb907999.
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five Film hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d: the ones you named for 9f41225.
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, each diff +0. PASS: all within 5 points.
- `npm run gate`: GATE FAILED (1), the branch line only ("on team/night"); the other five lines pass.
- `npm run alive`: ALIVE PASS: 6 nights of the average player.

On 2ee2f46 (the merge with 6d410a3), not run again on 4ba5ec7:
- `npm run flow`: FLOW PASS (2.9 min).
- `node tools/things.mjs --only faults,hides`: 25 of 25 checks, 17.3 min, THINGS PASS.
- `npm run feed`: FEED PASS, 10 of 10 (run 5 above).
What 4ba5ec7 has over 2ee2f46: `data/rooms.json` (the fold of play-30), files under `src/xr/` (two .md), pictures and records. Nothing built for the page changed; I took that as reason enough not to spend 35 more minutes, and say so here.

Capture frames: the five Film hashes are unchanged, and smoke with `build`'s own versions of my five files (0903b15) gave the same four pictures as with mine (MEASURED on 2e123b6).

## What I decided and why

- The hold is moved forward, never let go: the night runs only from one planned step to the next. Letting go and holding again (as `tools/madeout.mjs --hold` does) depends on the machine being quick enough.
- Before each picture the view is drawn once more and then the camera's picture again, because the camera's picture uses the shadows of the last picture of the view.
- I did not commit `out/feed.json`.

## The band (R234): the two pairs you name, on the page (COMPUTED from `hand.fov` 75, not measured)

| lower pair | clear to | degrees below eye level | floor met, eyes 1.62 m | eyes 1.0 m | lower black |
|---|---|---|---|---|---|
| 76, 82 (today) | 76 | 21.75 | 4.06 m | 2.51 m | 18 hundredths |
| 82, 88 | 82 | 26.2 | 3.30 m | 2.04 m | 12 hundredths |
| 88, 94 | 88 | 30.2 | 2.78 m | 1.71 m | 6 hundredths |

- The prompt's one line is about 30 px tall whatever the window (16 px type, line 1.5, 3 px each side: READ in the style). At 82, 88 the lower black is 65 px of a 540 px window: it holds the line. At 88, 94 it is 32 px at 540: the line fits with a pixel to spare and not in a lower window. The upper black (0 to 14, 76 px at 540) serves at both. So: lower black at 82, 88; upper black at 88, 94.
- Everything else of my mail of 9:34 AM MT holds for both pairs: no rule reads the band, the dim number is not touched, the checks that read the band are the checker's three and my `madeout`.

## Open

- N22 and N23 heights: when room builder B's pieces are on `build`.
- The band's number and the prompt while hidden: after your ruling.

## Next

My list is otherwise empty. I take now, as ruled at 9:36 AM MT: the page measure of H14, H17 and H3 with the lower pairs 82, 88 and 88, 94 set for the test only (`tools/madeout.mjs --hides ... --set`), desktop, flashlight off. About 5 minutes a hide and pair, so about 35 minutes with today's band beside them. No file changes.
