# Night builder to the lead: night-23 (R245, R251, the words on H2's way in, R248's words)

Dec 13, 1:27 PM MT. Bundle `night-23.bundle`, `origin/build..team/night`, tip 1e7b00c, on `build` 85cc76b (`check-52`).

`build` went to 038be3f (`play-34`) while the last checks ran. It is not merged in: it changes `tools/measure.mjs` and records only, and merges clean with my tip (MEASURED by `git merge-tree`). I stopped at two merges so as not to chase the branch; the bundle applies on 038be3f as it is.

## 1. What is sent

| commit | what it does |
| --- | --- |
| d2a916b | Hides: a spot's own eye height in the data (R251); H2 under the van lies at 0.30 m (R245) |
| aaca3a4 | Merge of `origin/build` 0dc9b7d into `team/night` (two parents) |
| 1e7b00c | Merge of `origin/build` 85cc76b into `team/night` (two parents; it brought the checker's tools and records only) |

Files changed by d2a916b: `data/map.json` (H2 only), `config/rules.json` (one sentence in the hand's `_note`, no number), `src/game/body.js`, `src/game/game.js`, `src/game/session.js`, `src/game/things.js`, `tools/things.mjs`, `tools/hidesheet.mjs`. No file of another owner is touched. No package, no script added.

## 2. R251: the field

- `data/map.json`, hides: a spot may carry `eye` (metres over the floor). H2 has `"posture": "lie", "eye": 0.3`. No other spot has the field. Nothing is built for H14.
- The game's own hides (`src/game/body.js`, the list the headset already reads as `gb.hides`) carry `posture` (the map's word) and `eye` (m): the map's `eye` where the spot has one, else `hand.eye` for a spot whose posture is stand and `hand.crouch` for any other. No height is written in code.
- The page's eye in a spot reads that `eye`. On the way out the eye stays at the spot's height until the body is out of the outline of the piece it hides in (the map's furniture of the spot, where it is a rectangle), then rises: a head does not rise through the van. This holds for H9 (the trolley, crouch) too; for a standing spot nothing changes.
- Shown to tests: `window.__game.things().hides[i].posture`, `.eye`; `window.__game.night().player.eye`; `window.__game.set('hide.H2.eye', 0.25)` (tests only; `null` gives the data's back). The rules do not read any of it.
- The way-in mark of a `lie` spot is 0.45 m high (a stand-in's size, as 0.9 for crouch and 1.9 for stand were).
- Reading I took: the hides of `data/map.json` are among "the rules tables in `data/`" that are mine. `data/nav.json` is left as it was (one line, unchanged since Round 15; its H2 still says `crouch`); the body reads the posture from the map, as it already reads the map's `look`. Say if `nav.json` should say `lie` too.

## 3. R245

### (1) The lying posture

H2: posture `lie`, eye 0.30 m, on both settings of the page (desktop and quest tiers read the same body). MEASURED by `tools/hidesheet.mjs --hides H2,H9,H1`: eye in H2 0.3 m, in H9 1 m, in H1 1.62 m; the words "E: get out" at 91.2 to 96.8 hundredths in all three; 3 of 3 looked at.

### (2) The trial: 0.25, 0.30, 0.35 m, the checker's own line

`node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --set hide.H2.eye=0.25` and so on; `--place 9.8,4.95` for 6 m. Desktop, flashlight off, the van as built on `build` (rooms-b-22), the tree of d2a916b before it was committed and before the merges. The spot is at (3.8, 4.95); the stand-ins stood at (6.8, 4.95), 3 m east, and (9.8, 4.95), 6 m east; both places are free floor; `clearLineFromTheWayIn` false at both (the way in is on the south side). The checker's line: 12 squares or more, and by 16 or more. All MEASURED. Each cell: squares, by, made out.

| eye | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- |
| 0.25 m | 0, 0, no | 6381, 23.0, yes | 137, 15.6, no | 0, 0, no | 556, 24.7, yes | 41, 19.8, yes |
| 0.30 m | 5, 14.2, no | 6793, 26.3, yes | 133, 15.6, no | 2, 14.5, no | 479, 26.7, yes | 35, 17.0, yes |
| 0.35 m | 3, 12.5, no | 5804, 27.4, yes | 143, 15.6, no | 2, 12.7, no | 458, 25.0, yes | 25, 16.1, yes |

- The height changes no cell's yes or no.
- The Lamplighter is made out at every height and both distances (its lamp lights the floor and the sides of the space under the van).
- The Listener is made out at 6 m and not at 3 m: 133 to 143 squares at 3 m, but 15.6 where the line asks 16, the same at all three heights. At 6 m it falls with the height: 19.8, 17.0, 16.1.
- The Statue is not made out at any height or distance: 0 to 5 squares. This is not the van's: with the flashlight off it measured 0 squares from H1 and H4 too in my earlier record `out/madeout-hides-ship-desktop.json` (MEASURED then). It belongs to the hold of the night in `tools/madeout.mjs` that is next on my list.
- A note on the records: the tool writes `metres: 3` and names the pictures `-3m-` from `--at`; with `--place` the true distance is the place's (3 m and 6 m).
- Stills: `N24-h2-eye-trial-as-drawn.jpg`, `N24-h2-eye-trial-times-4.jpg` (the same, four times as bright; three rows for the heights, six columns). LOOKED AT: the view is the dark underside of the van above and the floor under it below; the opening at the east end stands in the middle, its upper edge at 43.7, 45.0 and 46.3 hundredths of the height for 0.25, 0.30 and 0.35 m (MEASURED on the stills); the Listener's legs and the Lamplighter's legs and lamp stand in it; the Statue's legs are a dark upright in front of the lighter wall behind. "E: get out" stands on the lower black.
- Records: `out/madeout-hides-h2-e025-p6.8-desktop.json` and the five like it (not committed).

### (3) Which height I would keep: 0.30 m

- No height wins or loses a cell, so the trial alone does not choose.
- 0.30 m is the one height at which every creature measured more than nothing at both distances (the Statue 5 and 2 squares; at 0.25 m it measured 0), and the Lamplighter's figures are highest or near it (26.3, 26.7).
- At 0.35 m the eye is 0.15 m under the 0.50 m sill and the Listener at 6 m is at 16.1, on the line. At 0.25 m the Listener at 6 m is best (19.8) and the eye sees highest (room builder B STATED 0.82 m at 6 m), but nothing of the Statue was measured.
- It is the middle of B's range, and the eye stands 0.20 m under the sill and 0.30 m over the floor.
- The data holds 0.3 now. It is one number in `data/map.json`; another ruling is a one-word change.

### (4) The band and the prompt with a real slot 0.50 m high

- MEASURED on the stills: the band's black (0 to 14 and 88 to 100, fading to 20 and from 82) covers nothing of the opening. The opening's upper edge is at 44 to 46 hundredths; every creature stood between there and the lower fade. What the band covers is the van's underside near the eye above and the floor near the eye below.
- So H2 does not need the band to make a slot: the van makes it. It does not harm it either.
- I would keep the band at H2 as at every spot, for one reason: the hand's words. Inside a spot they stand on the lower black, under the opening (R234; xr-27 has the same on the headset; `tools/things.mjs` asks it of 23 of 23). Without the band at H2 the words would stand on the floor's picture there and H2 would need its own rule. Nothing is built for that.

## 4. H2's way in: what moving it to the east end changes (words only; nothing moved)

Now: the way in is (3.8, 6.45) in `data/map.json` and `data/nav.json` (`ex`, `ey`), south of the van; the rules' place for the spot is node 1051 at (3.75, 6.45). On E the body slides 1.5 m north to (3.8, 4.95) in `player.hideEnter` (1.2 s), through the van's closed side at z 6.0, and back out the same way in `player.hideExit` (0.8 s). COMPUTED: the eye is down to 0.31 m when the body meets the side.

What the rules read of a hiding spot (`src/sim/night.js`, line 104): `code`, `node`, `kind`, `entry`, `group`, `room` of `data/nav.json`. Not `x`, `y`, `ex`, `ey`, posture or eye. The node is where the rules hold a hidden player: the creatures' distance to the player, the Lamplighter's line to a light in a spot, the Statue's finding of a soft spot by its distance to the node, where a creature walks to open a spot, the scripted players' choice of a spot to run to, and the place a real player's E is accepted from (`hand.reach`, 3 m).

Moved to the east end, these change:

- `data/map.json` H2 `ex`, `ey`: to about (6.9, 4.95). MEASURED in `data/free.u8`: at z 4.95 the free floor east of the van begins at x 6.8.
- `data/nav.json` H2 `ex`, `ey` and `node`: the nearest nodes are 785 at (6.95, 4.75) and 872 at (6.95, 5.25), 4.56 m and 4.06 m by path from node 1051. Which of the two the map's maker would take is UNKNOWN (it is not in the repo).
- The slide becomes 3.1 m, along the space and through the real opening, in the same 1.2 s in and 0.8 s out (the times are rules numbers).
- The player gets out east of the van, where the spot looks (9.8, 4.95).
- MEASURED in a scratch copy outside the repo, only the node changed, 1,500 nights each: careless 4.7 to 4.5, average 54.7 to 55.0, careful 71.2 to 71.3, the same for node 785 and node 872 (caught by: statue 428, lamp 403, listener 590 for the careless). Inside the band of 5, but not +0: it is a rules change that moves a win rate and would have to be shown as one. `balance --original 200` still says 600 of 600 (it compares two simulators on the same data and cannot see a change of data).

A way that moves no win rate is not known to me: the body's way in and the rules' node cannot be 3.5 m apart (E is accepted within 3 m of the node, and the rules would hold the hidden player on the wrong side of the van).

## 5. R248: the cloakroom rail, H21 (words only; nothing built)

All MEASURED by my own reading of room builder B's method, since B's script is not in my clone: seeded lines below 1.75 m from one standing side of the outline (map furniture `coats`, x 32.9 to 33.85, z 35.2 to 36.5) to another side or to the level plane at 1.75 m; a line passes if it meets no triangle; the floor is not counted as a face; depth is the greatest distance in plan inside the outline. Seed 1, 15,630 lines cast.

| case | lines passing more than 3 cm inside |
| --- | --- |
| the room's files alone | 6,609 of 15,630, deepest 475.0 mm (B: 7,134 of 16,130, deepest 475 mm) |
| open night, the player outside (two coats and the way-in mark) | 4,607 |
| open night, the player inside (the mark left out) | 5,349 |
| shut night (no coat, boards across) | 4,827 |

Seeds 1 to 3 together, of 46,797: 19,940; 13,839; 16,058; 14,518.

- So with the game's coats on, about three in ten lines still pass, open or shut.
- Why: the game's coats are two boxes 0.12 by 1.15 by 0.15 m at x 33.04 to 33.16, y 0.57 to 1.72, z 35.285 to 35.595, south of the 0.5 m gap; none on the window side (your Dec 12 ruling). Lines pass through the gap, the bare window side, under the coats and through the standing space behind the rail. No line passes through the east side: the Lobby's wall is there.
- The cures, computed only. First number: lines still passing on an open night with the player inside. Second: how many of the 12,864 lines of the look-out (the clear part of the view from inside, 20 to 82 hundredths) newly end on the cure.

| cure | still passing | look-out lost |
| --- | --- | --- |
| 1. coats down to the floor | 5,077 | 0 |
| 2. things standing under the two coats | 4,828 | 0 |
| 3. coats on the window side too, to the floor | 3,564 | 2,832 |
| 4. coats 0.45 m across, to the floor | 3,309 | 2,222 |
| 5. the two ends closed from the wall to x 32.93, floor to 1.75 m | 592 (shut night 447) | 165 (1.3 in a hundred) |
| 5b. the ends to x 32.96 | 714 (496) | 0 |
| 5c. the ends to x 32.90 | 566 (407) | 488 |
| 5d. the ends to the rail only, x 33.08 | 1,312 (823) | 0 |
| 6. the ends and a shelf at 1.71 to 1.75 m from the wall to the rail | 126 (52) | 1,791 |
| 7. the ends and a shelf over the whole piece | 0 (0); deepest left 28.6 mm | 3,270 (25 in a hundred) |

- The two cures you named hardly help (5,077 and 4,828 against 5,349): the lines do not pass where the coats hang.
- I would take "another": cure 5b, the two ends closed up to x 32.96, with the coats and the look-out as they are: it is the tightest cure that costs the look-out nothing, as you asked. It leaves 714 lines (496 on a shut night): 579 from the open front up through the 1.75 m plane, 28 from an end up through it, and 107 from side to side through the 6 cm left open at each end (north to west 45, south to west 56, north to south 6). Cure 5 (to x 32.93) closes those 107 and costs 165 lines of the look-out; what it leaves, 592, all go up through the 1.75 m plane. Only a shelf closes those, at the cost of up to a quarter of the look-out. The front is the open side the look-out needs.
- The ends never change with the night, so they are the room's: a REQUEST to room builder B if you rule so. If you would rather have them the game's, I can build two boxes on both kinds of night.

## 6. Checks on the tip (MEASURED)

On the tip 1e7b00c:

- `npm run build`: `built in 705ms`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- `npm run balance`: careless 4.7 (+0), average 54.7 (+0), careful 71.2 (+0); `PASS: all within 5 points (58 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/night`, as on every bundle of mine
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- `node tools/things.mjs --only hides`: `11 of 11 checks   5 min`, `THINGS PASS`. The new check: "in a hiding spot the eye stands at the spot's own height, the map's where it gives one, and at the hand's again once out: every spot (R245, R251)", 23 of 23, heights 0.3, 1, 1.62; not standing: H2 0.3, H9 1.

On aaca3a4, one merge earlier (the merge after it changed no file the game or these checks read):

- `node tools/hidesheet.mjs`: `HIDE SHEET desktop: 23 of 23 spots looked at, the band 14, 20, 82, 88; the hand's words stand under the opening in 23 of 23` (sheet attached, `N24-hide-sheet-desktop.jpg`; H2's pair LOOKED AT on the three-spot sheet)
- `npm run flow`: `FLOW PASS`
- `node tools/things.mjs --only makers`: `4 of 4 checks   2.2 min`, `THINGS PASS`

The records the checks wrote under `out/` are put back and not committed.

## 7. What I decided and why

- The field is the map's `eye`, read through the body's hides: one place for the page and the headset (R251).
- `hand.lie` is not added to the rules: a spot's height is the spot's, in the data.
- The eye on the way out stays low until out of the piece: without it the eye rose through the van's floor in the 0.8 s of getting out.
- The way in is not moved (your word).
- 0.30 m is in the data until you rule.

## 8. Open, and REQUEST lines

- REQUEST (VR builder, `src/xr/index.js` line 193): `lowered()` asks `posture === 'crouch'`. H2's posture is now `lie`, so until R250 is built the headset's rig is not lowered in H2 (before, it went to the crouch share, about 1.0 m, also over the 0.50 m sill). The height is at `gb.hides[i].eye` (m), the word at `gb.hides[i].posture`.
- REQUEST (room builder B, only if you rule cure 5b for R248): the two ends of the cloakroom rail closed from the wall to x 32.96, floor to 1.75 m.
- For a ruling: the height for H2 (I say 0.30); the band at H2 (I say keep); the way in (moving it east moves the win rates by -0.2, +0.3, +0.1); the cure for H21.
- Open: the Statue from inside H2 with the flashlight off is not made out (as from H1 and H4); the Listener 3 m east is at 15.6 against 16.

## 9. Next

The hold of the night in `tools/madeout.mjs` for the hides (written, not yet run; my tool only), then H14's eye once you rule its number. R253 and R254 are noted for later (your 1:17 PM mail).
