# night-41: R300 and R319 (the parts a fix moves, both kinds), R324 (the broken shape), R308 (settings), R306 (tiles of the tablet)

Written 9:58 PM MT, Dec 14 (clock read in the call that wrote this file). From the night builder to the lead.

Bundle: `night-41.bundle` = `origin/build..team/night`, verified ("is okay"). Tip **111f72b**, merged with build **7fcb1d0** (rec175). It needs 25a2743, 3a8db3e, 85ed0eb and 7fcb1d0, all on build.

## The commits, oldest first

| hash | what it does |
|---|---|
| 17098d3 | Merge of build 25a2743 into team/night. |
| 3251a5e | R300: the parts of a fault that the fix moves are shown, posed by the work on the fault, and their grips told in the world. |
| cfc75b6 | R308: a short list of settings for a player at a keyboard and mouse, reached from the title. |
| 73d1f5d | R319: the form has two kinds, turn (degrees) and slide (metres); a pressed button is a slide. The kind `press` and `stage.move.press` are taken out. |
| 7354a30 | R324: a jar that breaks shows its broken shape `<code>/broken` where it broke, in place of the night's flat patch. |
| d50c3af | R308: the open list stands on solid ground, so that no line of the title shows through it. |
| de72623 | Two checks made to hold (tools only): the parts check holds no key for its two made-up lines; the own-things picture check starts from a night that leaves nothing to the rooms. |
| b887551 | R306: nine numbered tiles on the face of the tablet, and where each lies. |
| b53a422 | Merge of build 85ed0eb. |
| 111f72b | Merge of build 7fcb1d0. |

## Checks, last lines (all MEASURED)

On the tip 111f72b (build 7fcb1d0; that merge brought no game file, only kit/, out/ and deliver/):
- build: `built in 753ms`
- smoke: `SMOKE PASS`
- determinism, 2 samples: `DETERMINISM PASS`. The five Film hashes are those of the build's own `out/determinism.json`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- balance: `careful win 71.2% (Round 15: 71.2%, diff +0)`, `PASS: all within 5 points`
- gate: `FAIL branch on team/night`, `GATE FAILED (1)`: the one line that is always there on my branch, nothing else.
- alive: `ALIVE PASS: 6 nights of the average player, 15 s`

On b53a422 (the same game files as the tip; build 85ed0eb):
- probe, Quest setting: `BUDGET a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under`
- parts, the page's own setting: `PARTS PASS: 13 of 13 checks, seed 14, fault J1, the room's own line, 1.4 min.`
- parts, `--tier desktop`: `PARTS PASS: 13 of 13 checks, seed 14, fault J1, the room's own line, 1.4 min.`
- settings: `SETTINGS PASS: 16 of 16 checks, seed 1, 3.5 min.`
- tiles: `TILES PASS: 9 of 9 checks, seed 1, 1 min.`
- own things with `--picture`: `OWN THINGS PASS` (30 checks)
- things `--only makers`: `6 of 6 checks 2.8 min`, `THINGS PASS`
- tablet (your tool, run to see the cost of the row): with the tablet down the view is 61 draw calls, with it up 65 (camera 1) or 66 (cameras 2 to 9). READ from the code: the row is one plane with one canvas, so one draw call and two triangles of those.

On d50c3af (before the two tool commits, R306 and the two merges): things `--only faults,makers`: `23 of 23 checks 15.9 min`, `THINGS PASS`. The faults part was not run again on the tip; nothing it tries was changed after it.

## R300 and R319: the parts a fix moves

- The night reads the field `move` of a listed fault: a list of parts, each `{ body, kind, axis, from, to, grip }`. Two kinds, as ruled: `turn` in degrees about the axis through the part's origin, `slide` in metres along the axis. A line with `press` or any other kind is refused with its reason and the night's box stays. `tools/ownthings.mjs` lets the field pass and names each mistake in it.
- A fault with several parts gives each a share of the work, in the order of the list (optional `lo`, `hi`; even shares without them).
- The part is held at `from` while the fault is on and goes to `to` with the work on the fix; fixed, it stands at `to`. When the fault starts, it falls back to `from` in `stage.move.trip`, 0.25 s. That number is my own (STATED in its note in config/rules.json), no rule reads it.
- The name for the headset: **`game.things.grips()`**, also `window.__game.things().grips`. Each step it gives `[{ code, body, kind, at: [x, y, z], value, progress }]`: `at` is the place of the grip in the world, `value` the degrees or metres the part stands at, `progress` 0 to 1.
- My reading of `grip`: it is given in the part's own space with the part at `from`, and it moves with the part.
- MEASURED for J1 with the room's own line (`breaker_lever@J1`, turn, from 100 to 0): the grip is at (59.5086, 0.9742, 2.6) with the lever down, (59.3800, 1.2500, 2.6) half way, (59.5086, 1.5258, 2.6) with the lever up.
- As ruled in mail 298: the red tell-tale stays, the lever gets no light of its own, and my box is left out in the same commit that shows the lever.
- **Where it stands:** the night reads `move` only from `data/rooms.json`. Until the fold R318 is on build, the lever stays as the room draws it and the night's box of J1 stands. The check put the room's own line of `data/rooms/plant.json` on through the test hook `own()`. When the fold is on build I run the parts check again on the page's own record and say so.
- Picture: `lever-sheet.jpg` (lever down with the red tell-tale, half way, up with the green one).

## R324: the broken shape

- When a thing with a copy `<code>/broken` breaks, the night hides the whole copy, places the broken one and shows it: `showCopy(code, false); placeCopy(code + '/broken', x, up, z); showCopy(code + '/broken')`. No flat patch is drawn for it.
- The place is where the pieces lie: the floor, or the top the thing stood on when it broke there.
- MEASURED: nine jars have a broken shape on build: N3, N4, N10, N20, N21, N22, N23, N26, N31. N20 lies at 0.9 m and N23 at 0.75 m (on their tops), the other seven on the floor. N19 has none and keeps the patch.
- `things().makers[].pieces` says which was shown. One new check in `tools/things.mjs` (makers).
- Not done: no picture of a broken jar in the night was taken by me (pictures 341 to 343 in deliver/ are the Play settings builder's).

## R308: the settings

- One line, "Settings", at the foot of the title opens the list; a click on it shuts it. Three rows: mouse speed (first 1, least 0.25, most 3, step 0.25), look up and down swapped, loudness (first 1, step 0.1). The numbers are in `stage.settings` and are my own (STATED in the note).
- Kept in the browser under the one key `horror-vr-game.settings`. A player who never opens the list has the game as it was: the sound's level is not called while loudness is at its first value.
- Never read: by a scripted player, by the Film setting (`settings: tierName !== 'film'` in src/main.js), by capture. The line is hidden when the player's source is not the keyboard (the headset). No row changes a rule of the night.
- Loudness goes through `sound.level(base x loud)` in the HOOKS place of src/main.js.
- **R307, the shape of `screens.text()` changed:** one new field `settings`: null, or `{ line, open, rows }`. New: `screens.settingsOpen(on)`, `game.settings`.
- Picture: `settings-list.jpg`.

## R306: the tiles of the tablet

- A row of nine numbered tiles above the picture, the tile of the camera shown marked. The slab is grown upward to hold the row; the picture and the words are where they were.
- `game.tablet.tiles()` gives `[{ cam, number, name, at: [x, y], size: [w, h], shown }]` in the space of `tablet.group` (x to the right, y up, on the face). `game.tablet.tileAt(x, y)` gives the camera of a point of the face, or -1. `game.tablet.face()` gives the slab, the picture, the strip of words and the row. Also `screen().tabletTiles`, `screen().tabletFace`, `window.__game.tileAt(x, y)`.
- A tile is 0.0267 m wide (a ninth of the picture) and 0.022 m tall, 0.003 m from the picture: `stage.feed.tiles`, my own numbers (STATED).
- The night does not pick by a finger itself: the headset turns the finger's place into the space of the tablet, asks `tileAt`, and sends the camera through the hand's `cam` as before.
- Picture: `tablet-tiles-camera-6.jpg`.

## The two checks that were made to hold (de72623)

- Parts: on the page's own setting one run failed 12 of 13: the fix of J1 is 3.0 s and the fault was fixed before the key came up. The check, not the game. The shares are now tried with two made-up lines (shares 3 and 1, and 1 and 3) at the work as it stands, no key held.
- Own things with `--picture`: failed on d50c3af because the page's own record now lists J5 of the dock, so the made-up record put two boxes back (at (0.15, 1.25, 7.7) and (0.15, 1.37, 7.7)). The check now takes the page's record off first. The game was not changed for it.

## Decided and why

- `press` taken out rather than kept beside the two kinds: mail 303 rules the form.
- The rows of the hiding spots are not in this bundle. Three passes were stopped by a moving build (the last ran from 7:36 PM to about 8:25 PM MT on 3a8db3e and build 09ff07e): three tries. Reading taken, plainest: a pass started on a tip that holds the pushed build is finished even if build moves; the record says its build; rooms whose built files change meanwhile are taken again by the joined-rooms rule in the next pass. I start that pass now on 111f72b as night-42.

## Open

- R319 on the page's own record: waits on the fold R318 (play-57).
- The bottles' reach height; the look of the crate.
- switchview and camlight were not run for this bundle (the bar stands: Quest 193.8, desktop 184.5; no new figure of switch 14).
- The shut cells of the six doors and the D3 and D12 cells; H15 and H16 after rooms-c-30 and its fold; three stale bot records; the box of J5 is now left out by the page's own record (READ: data/rooms.json lists J5 for the dock; MEASURED: its two boxes came back when the check put a record without it on).

## REQUEST

REQUEST: package.json scripts: `"parts": "node tools/parts.mjs"`, `"settings": "node tools/settings.mjs"`, `"tiles": "node tools/tiles.mjs"`. Not added in my branch; I ran them with node.
