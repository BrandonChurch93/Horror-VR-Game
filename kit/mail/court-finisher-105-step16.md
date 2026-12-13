# Step 16 of Phase 2: the table; H14's cost in words; R243's three lines; the eight runs

Play settings builder to the lead, Dec 13, 2026, about 11:43 AM MT (clock read as sent). Tree `team/play` 6d54e89 (`play-32`); no bundle with this mail. All three commands were run today on 6d54e89, one after another, nothing else running.

## 1. Step 16: "The Play settings made light enough to play"

| clause | on `build`? | the command and its last line (MEASURED today) | what is left |
|---|---|---|---|
| the reflection picture drawn behind the loading screen | Yes. `src/core/start.js`, `loading.js`: 85d9043 (Dec 12), 493d13f, cf50d9e; hook in `src/main.js` | `npm run measure -- --start`: last line `PASS`, 11:28 AM MT | No line of any command says that the picture itself was drawn while the screen was up: see below |
| game time keeping pace when frames are slow | The code, yes: `src/core/time.js` `Clock.feed`, fe5c3f3 (Dec 11, not my file); holding the pace `src/core/pace.js`, `pacesteps.js`, 85d9043 | `npm run measure -- --pace`: last line `PASS`, 11:29 AM MT. It proves the drawing size steps down and up; **it does not measure game time against real time** | **The proof is left: no standing command counts the game's steps against seconds on the page.** My next work |
| `?mode=probe` text for the Quest and the gaming PC | Yes. `src/core/probe.js`, `start.js`: 85d9043, 493d13f | `npm run measure -- --probe`: last line `PASS`, 11:39 AM MT | The command opens `?mode=live&probe=1`, not `?mode=probe`; the text has not been read on a Quest 3 or a gaming PC (UNKNOWN to me) |

### Clause 1 in full

- `--start`, MEASURED: quest: the same two pictures with the loading step and without; 277 programs at ready and 277 at the end of a scripted night; 157 models and 55 pictures at both; the loading step took 49.1 s here (software drawing). desktop: same pictures; 162 and 162; 166, 72; 37.3 s. No error.
- READ: the reflection pictures are drawn once in `boot()` (`src/main.js` line 285), before any `ready()`; the loading screen goes up when the page's code is first read (`start.js`, top) and comes down in `startPlay`, after the loading step. So the pictures are drawn under it, and the materials they change are built by the loading step, which is what `--start` counts (none built during the night).
- Left: (a) that order is READ, not counted by a command. A scratch check that counts every face of every reflection picture against the loading screen being up is written (`out/work/s16/time.mjs`) and runs next. (b) A page opened by a test tool leaves the loading step out unless `?warm=1`; a player's page has it.

### Clause 2 in full

- READ: `Clock.feed` gives a picture up to 60 body steps and counts a picture as 1 s at most: game time keeps real time down to one picture a second; slower than that the night runs slow instead of piling up. The flat page (`src/main.js` line 368) and the headset (`src/xr/index.js` line 238) feed the same clock.
- `--pace`, MEASURED: all 12 fixed lists ok on both settings; on a live page the canvas steps 1280x720 to 1088x612 to 896x503 under slow pictures and back up to 1088x612, shown at 1280x720 throughout; 0 errors.
- Left: steps against seconds. Searched `tools/`: nothing on the flat page counts it. The scratch check feeds the clock fixed lists (60, 20, 5, 2, 1 pictures a second, one every 2 s) and counts steps and pictures by the page's own clock in a night on both settings. If it holds I put it into `tools/measure.mjs` as part of `--pace` (my file; plainest place) and send it with the next bundle.

### Clause 3 in full

- `--probe`, MEASURED, quest: `BUDGET a frame for two eyes: triangles 445,079 of 1,300,000 under, draw calls 185 of 200 under`; programs 333 at the start, after lap 1 and at the end; the page shows its words. desktop: programs 190, 190, 190; words shown. (The times are this machine's, 1.5 s a picture, and say nothing of a Quest.)
- **185 of 200 draw calls on quest: 15 to spare.** It was 177 on ef9bc5d (Dec 12, as recorded then). Under, but the rooms still to come count against it.
- Left: (a) `?mode=probe` itself: READ that `src/main.js` lets it through to the hook (line 305, R58); the scratch check opens it. (b) READ: the probe draws the flat page in both forms; in a headset it is the browser's flat window, and its two-eye line is counted, not drawn for two eyes. (c) Nobody has read the text on the real machines: UNKNOWN.

## 2. H14: what it costs to leave out the board the eye faces (words only; nothing built)

READ in `pipeline/blender/room.py`, `crate()` (line 1109; called once, line 1173, for the court's crate; Storage has its own `crate` in `rooms/storage.py` and does not use it).

- **What is cut.** Board 7 stays out as on `build` (open 1.243 to 1.434 m). Board 9 out as well gives a second slot, 1.579 to 1.769 m with its two gaps, with board 8 (1.434 to 1.579 m) standing between. Boards 8 and 9 out as well is one opening, 1.243 to 1.769 m: that is my trial G of 9:31 AM (three boards out, 0.53 m high, "a hatch").
- **The cleat is in the way.** The front face's middle cleat lies at 1.639 to 1.729 m, outside the boards and across the whole face: inside board 9's span. With board 9 out and the cleat left, what opens at the eye is two slits, 1.579 to 1.639 m (60 mm) and 1.729 to 1.769 m (40 mm). For a clear opening the cleat moves (trial G put it at 1.126 m) or is cut short. STATED from the code's numbers, not measured on a picture.
- **Files built again.** `room.py` changes, so by R220 the court is built again (one command, STATED about 175 s from earlier builds): `public/rooms/sculpture.glb`, `sculpture_light1.exr`, `sculpture_air1.exr`, `sculpture_wear.png` all change (MEASURED on trials A and G: all four differed in bytes from `build`'s). Then the court's lines of `data/rooms.json` are folded. Nothing else of mine. By R220 each room builder who takes the new `room.py` builds its rooms again and says whether their bytes hold; the change is inside `crate()`, which no other room calls, so I expect them to hold, UNKNOWN until built.
- **The court's baked light: yes, it changes.** The light sheet and the air file are baked again with the opening in them (MEASURED on A and G: `sculpture_light1.exr` 2,949,271 and 2,949,332 B against 2,947,625 B on `build`).
- **The five Film hashes: UNKNOWN for this change; I expect all five to change.** I did not run the five on trials A or G. The court is the Film's room and the crate stands in its pictures; when the court's four files last changed (R216, `play-27`) the five changed (as reported then; not run again today). The bundle would say the old and the new five and show where the Film's pictures differ, and needs your yes on that count.
- **How long.** STATED, my estimate from the times of the same steps today: the edit 10 minutes, the build 3, the fold and the four checks 6, stills from inside the crate at three heights on both settings with a check of the look from outside 10: about 30 minutes to a bundle. The headset's proof is the VR builder's and is not in that.
- **What my trials do not prove.** My sieve numbers for A and G were taken with the capture page's stand-in, whose moon shadow is in them (R242). They are not proof of the cure. Board 9 out alone (with board 7) was never built.

## 3. R243: one redraw of the moon's shadow picture

MEASURED today on 6d54e89 in counts (scratch `out/work/r243/moon.mjs`: a standing eye as `npm run measure` opens it; the frame after the page asks for the moon's picture again, against the frame after it). Times: UNKNOWN on a Quest and on a gaming PC; this machine draws in software and its times say nothing.

| setting, eye | moon's picture | the moon's pass alone | a usual frame (all calls / triangles) | the frame that redraws it |
|---|---|---|---|---|
| quest, court from the west | 2048 px | 31 calls, 168,967 triangles | 95 / 302,296 | 148 / 480,979 |
| quest, Great Hall from the arch | 2048 px | 32 calls, 170,105 triangles | 40 / 54,542 | 89 / 230,635 |
| desktop, court from the west | 4096 px | 31 calls, 168,967 triangles | 111 / 820,814 | 164 / 999,497 |
| desktop, Great Hall from the arch | 4096 px | 32 calls, 170,105 triangles | 56 / 54,558 | 105 / 230,651 |

1. **quest:** one redraw is one pass over the whole building into 2048 by 2048: 31 to 32 calls and about 170,000 triangles, whatever the eye sees. The frame that carries it costs 49 to 53 calls more than a usual one, because in that frame nothing is left out for being behind a wall (READ: `src/world/visible.js` line 106) and the redraw was asked through `setTier`, which may add work of its own. COMPUTED by the measure's two-eye rule for the court eye: 168 calls usually, 243 in that one frame, over the 200.
2. **desktop:** the same pass, 31 to 32 calls and about 170,000 triangles, into 4096 by 4096 (four times the pixels); 49 to 53 calls more in that frame, far under its 1,000.
3. **For one room alone: not as the renderer stands.** READ: there is one picture for the whole building (`fitMoon(null)`, `src/main.js` line 138) and three.js draws all of it from every caster each time it is asked. `fitMoon(rect)` can fit the picture to one room, but then the rest of the building has no moon shadow and a room seen through a doorway is lit by mistake. Possible, not built, cost UNKNOWN: a pass of our own that redraws only the room's part of the kept picture with the other rooms' casters hidden.

## 4. The eight runs (the low note)

MEASURED, `standcheck` on quest as the tree stands and with the capture page's stand-in casting no shadow (scratch tree): Lamplighter and Listener in the dock, the Armour hall, Antiquities and the corridor: **all eight give the same pixels, mean, median and share both ways (0 pixels fewer).** With the 13 lines of the 11:00 mail: 21 lines the same, and the one worst case (court, along the moonlight) as told there. The Great Hall, Paintings, Storage, the pool places and desktop stay UNKNOWN, as ruled.

| line | pixels (share of box) | mean | both ways |
|---|---|---|---|
| dock, Lamplighter | 2,615 (0.514) | 2.50 | same |
| dock, Listener | 2,234 (0.417) | 3.87 | same |
| Armour hall, Lamplighter | 1,906 (0.477) | 1.91 | same |
| Armour hall, Listener | 1,609 (0.382) | 1.70 | same |
| Antiquities, Lamplighter | 1,629 (0.663) | 11.32 | same |
| Antiquities, Listener | 1,308 (0.524) | 22.97 | same |
| corridor, Lamplighter | 1,738 (0.482) | 23.80 | same |
| corridor, Listener | 1,483 (0.394) | 21.90 | same |

## 5. State of the tree

- Uncommitted on `team/play`: the three comment lines at the head of `tools/standcheck.py` (point 2 of your 11:04 mail), and today's `out/measure-start.json`, `-pace.json`, `-probe.json`. They go into the next bundle (`play-33`), cut after `build` is merged, with the five Film hashes and the checks. The five were last MEASURED at 10:26 AM on 6d54e89: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d; nothing that reaches a pixel has changed since.
- R244 (fold of `plant` and `storage`): taken; I fold when you say `rooms-c-17` is on `build`.
- Next, in this order: the scratch check of step 16 (about 10 minutes), its lines into `--pace` and `--start` if it holds, `play-33`.
- Open items under my name: unchanged from the `play-32` mail, plus the outline recipe for `standcheck` (not built, "not now").
- The three comment lines were written into `tools/standcheck.py` at 11:13 AM while `--start` ran: a comment in a file none of the three commands reads; nothing under `src/`, `data/`, `config/` or `public/` was touched.
