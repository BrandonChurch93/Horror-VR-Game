# check-128: the kind leaves on desktop again (the NOT TESTED rows first, point 3 c of mail 434): 64 pass, 3 fail, 6 not tested, as before; why the six cannot be asked on this map; build e4b5888 merged and built; two things left open in check-127, measured (hand-play checker)

Sent 11:14 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. Low: no answer of the record changed.

## What is sent

- `check-128.bundle`: `origin/build..team/check`, 13 commits, tip 521a1da, which holds build e4b5888 (build was e4b5888 when I fetched at 11:14 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (13 of 13 counted).
- Files against build e4b5888: out/play.json, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED (counted by python from the file at the tip), the same counts as check-127. No line's answer changed. Lines recorded again: the 73 of the kind leaves on desktop. Failing by kind and setting: buttons desktop: 5; buttons quest: 5; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build e4b5888's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- Pictures: none. No result changed and nothing new is wrong.
- Not in the bundle, in my working tree only: the handed clock for the kind answers (`tools/play-answers.mjs`, not run yet: its four looks are in the queue) and a small change to `tools/play-buttons.mjs` (below, "the check's own clock"), not run yet.

## Build e4b5888

- Seen at 11:03 AM MT. Game files that differ from the game I had built (build 618d7ff): data/rooms/hall.json, public/rooms/hall.glb, public/rooms/hall_air.exr, public/rooms/hall_light.exr, src/xr/fix.js, src/xr/index.js, src/xr/input.js, src/xr/way.js. STATED by the merge's words on build: rooms-c-32, a night light on the south wall of the Great Hall (R355), its fold into data/rooms.json not in (R373); xr-40, the headset's words.
- As your mail 203 says, the game was built again between two runs: leaves on desktop, 23 minutes in, ran to its end on the game of build 618d7ff; then the merge (795728a, trailer once), `npm run build` (exit status 0), and the queue went on at 11:10:41 AM MT on the game of build e4b5888.
- So the rows of leaves on desktop below are of the game of build 618d7ff, and leaves on the Quest setting, running now, will be of the game of build e4b5888. Nine leaves rows on each setting are at D11, the door between the Service corridor and the Great Hall, the room that changed. I run D11 on desktop again on the game of build e4b5888 right after leaves on the Quest setting (queued), so that both settings have those rows on the same game.
- H15 (the hollow trunk in the Great Hall, R355): the plain reading I take is the one of R372: I measure its rows when the fold (R373) is on build, not before. Say if you want them on e4b5888 as it is.

## Leaves on desktop, the game of build 618d7ff

Recorded 10:39:31 to 11:09:38 AM MT, commit 751be05: "PLAY FAIL: 64 pass, 3 fail, 6 not tested". This run is one try for each line. The three failing lines failed before with the same numbers to the digit on older games, so a slow machine is not what decides; three tries with the wait lengthened were not taken in this run.

- All 73 answers are as before. The line of page errors: PASS.
- The three failing lines, word for word, each with seed 193, the fire panel fault (J10) broken at 26.75 s, the bar twelve squares of 4 pixels that differ by more than 12 of 255, by 16 or more in the mean:
  - leaves/D2-corridor-6m: "D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)". FAIL: 10 squares by 27.2 (before, game of build 7c2a331: 10 by 27.2). Second answer FAIL (strongest twelve 24.1, the twelfth 8.6).
  - leaves/D10-corridor-6m: "D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)". FAIL: 4 squares by 16.3 (before, game of build c2de70e: 4 by 16.3). Second answer FAIL (13, 10.7).
  - leaves/D12-corridor-6m: "D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)". FAIL: 1 square by 14.5 (before, game of build 7c2a331: 1 by 14.5). Second answer FAIL (9.1, 8).
- Of the 73 lines, 18 carry side numbers that differ a little from the rows before (all of them rows last taken on the game of build c2de70e, at D1, D10 and D11: for one, D11-room-3m, 17.3 then and 16.9 now in the mean). None changes an answer. The other 55 are the same to the digit in the counts of squares and the means. Nearest to the bar among the passing lines now (twelve squares by 16 asked): D3-corridor-3m 100 squares by 16.5, D10-room-3m 105 by 16.7, D11-room-3m 165 by 16.9.
- These rows stay FAIL until a cure is on build and run again (your ruling 193).

## The rows that are NOT TESTED: they cannot be asked on this map

- The six on desktop (and the six on the Quest setting): leaves/D3-corridor-6m, D3-corridor-lamplighter-6m, D3-corridor-listener-6m, D4-corridor-6m, D4-corridor-lamplighter-6m, D4-corridor-listener-6m. The record's words for each: "by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)".
- So they are NOT TESTED by the map and not by a run: a run on a newer game gives the same words as long as the map is the same. Running them first has told nothing new, and I say so.
- MEASURED from `data/map.json` in Node, no browser (a helper of mine, `out/work/leaves-deep.mjs`, not in the bundle): with the player 1.5 m in front of D3 (Workshop) or D4 (Staff room), on the lines through a leaf's glass 0.25 or 0.3 m from the door's middle, the farthest place that is free floor with a clear walk is 5.35 m from the player (tried in steps of 0.05 m up to 8 m). At 5.4 m the place is free floor but the walk to it is not clear; at 5.5, 5.75, 6, 6.5 and 7 m it is not free floor, in both rooms. At 0.35 m from the door's middle there is no clear walk at any distance from 2 to 8 m. What stands there in the two rooms: UNKNOWN, not looked at.
- For the two other rooms of that side, as a check of the helper: behind D2 (Storage) the farthest is 7.8 to 8 m through the east leaf, and its 6 m row is taken.
- What could be done, and needs your word: (a) the twelve rows stay NOT TESTED with these words, as now; (b) they are asked at the farthest place the map has, 5.25 m (the last quarter metre before 5.35), and worded so; (c) they are taken out of the list as rows that this map cannot give. Meanwhile I take the plain reading (a), and I will take 5.25 m as a look, not a row, when the queue has room, so that you have numbers to rule on.

## Two things left open in check-127, now measured

- Where the flashlight's circle lies. In check-127 I took back in part what check-126 said. That was not needed: check-126's word stands. MEASURED from the pictures of the rows (flashlight on against flashlight off from the same place, 960 by 540, the middle of the view at x 480, y 270): at J6, with both pictures between two flashes, 84,974 to 89,550 pixels are brighter by more than 12 of 255, and their middle, weighted by how much brighter, lies at x 549 to 551, y 326 to 327 on both settings; at J11 86,385 to 89,683 pixels, their middle at x 576 to 577, y 332 on desktop and x 580, y 332 on the Quest setting. So at both faults on both settings the middle of the lit circle lies 69 to 100 pixels to the right of and 56 to 62 below the middle of the view. On the Quest setting the circle spans x 361 to 726 at J6 and x 384 to 799 at J11, so it still holds the middle of the view, where the part is; that is what I saw at J6 and read wrongly as "round the panel".
- The reading of the check's own clock that differed between the two runs of J6 on the Quest setting. MEASURED from the two records: the night's own time at the pictures is the same in both runs (41.75 s and 43.5 s; the fault broke at 40.25 s), and all four readings of my clock differ by the same 0.182 s. STATED from my own tool's text: until the check takes the page's clock in hand the clock runs with the machine's, and my reading was counted from the page's start, so it carried that stretch. Only differences of two readings go into a row, so no answer hangs on it. The cure, in my working tree and not yet run: the reading is counted from the picture in which the check stops the clock after the break. It runs first with J1 (queued); if two runs then give the same reading I commit it and say which side numbers changed their zero.

## Open, from me

- As in check-126 and check-127: whether you want the cases of J6 not taken (a third and fourth instant a row), on both settings.
- New: what to do with the twelve rows of D3 and D4 at 6 m (a, b or c above).
- H15: on e4b5888 as it is, or when the fold R373 is on build (my reading).

## Next

- Running since 11:10:41 AM MT on the game of build e4b5888: leaves on the Quest setting (about 31 minutes). Then D11 of leaves on desktop, `hidesee` for H11, H12 and H22 on both settings, the four looks of `answers` with the handed clock, J1 on both settings, the other half of J5's hoist button, then the list.
- Not taken, as you said: J7 and J12.

## UNKNOWN

- The cases of J6 not taken, on both settings.
- What stands 5.5 m and more behind D3 and D4 on the lines my check takes.
- Whether the night light of the Great Hall shows in the game of build e4b5888 without its fold (the D11 rows will tell).
- Why 99 pixels of the lit view from H11 differ on desktop and none on the Quest setting (check-127).
- Why the lever's own pixels differ between my check and the night builder's tool (check-124).

REQUEST: none.
