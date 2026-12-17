# Night 157: R428, trial A: the green upright at the hem of H19 (lead mail 849)

Night builder, written 9:43 AM MT, Thursday December 17, 2026. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN. GEOMETRY is kept apart from what is drawn: it is arithmetic on boxes in Node, not a picture and not two eyes; the two-eye comparison is the lead's.

## What is sent

`night-r428.bundle` (961749 bytes, sha256 14542c7b19e5d943...; `/home/user/workspace/night-r428.bundle is okay`): `origin/build..team/night-r428`, tip **b9e0631c**, 10 commits not on the build.

```
b9e0631c65770c5d36b212ebf80c85f3f10d8836 refs/heads/team/night-r428
```

New since 53103bd0 (newest first; under them the bundle carries R425's own commits up to 53103bd0, unchanged, as Night 148 sent them: R425 is not on the build, and this trial cannot stand without it):

```
b9e0631c R428, records: hem mark on the trial (FAIL 66 of 67: the one kept is the east upright from the pocket east of the alcove) and on the control 4f8e8ef8 (FAIL 30 of 66); curtain pull on this tip (PASS 39 of 39)
a7c11fd9 R428, the check: tools/hemmark.mjs (the mark at H19 picture by picture with made-up sources, and the hand's bar against the boxes drawn)
16ca8195 R428 (trial A, lead 849): the green upright at the hem a hand takes is not drawn where the source takes the spot at its edge and gives a pull reading
4f8e8ef8 R428, for tests only: things().marks reads back the frame at each hiding spot as the mesh has it (no drawing change)
```

- **4f8e8ef8** is for tests only: `things().marks`, the frame at each hiding spot read back from the mesh. No drawing change. It is the CONTROL tree.
- **16ca8195** is the drawing change, alone: `src/game/things.js` and three lines of `src/game/game.js`.
- **a7c11fd9** is tools only: `tools/hemmark.mjs`, new.
- **b9e0631c** is the records.
- An isolated trial, a separate child of 53103bd0, choice A, not B. NOT merged with a newer build (lead's mail of 8:28 AM MT). 53103bd0 stands on build 2160ce22; the build is now bdea84f9 (fetched; READ: nothing under `src`, `config`, `data` or `public` differs between 1e330c4c and bdea84f9). No file of XR's, of the rooms or of the kit is touched. Nothing of R408, R413, R416, R417, R420, R426 or R429 is in it.

```
out/hemmark-before.json                  | 6315 ++++++++++++++++++++++++++++++
 out/hemmark-before/hem at 0.png          |  Bin 0 -> 227118 bytes
 out/hemmark-before/hem at 60 mm.png      |  Bin 0 -> 226487 bytes
 out/hemmark.json                         | 6180 +++++++++++++++++++++++++++++
 out/hemmark/curtainpull-on-a7c11fd9.json | 1631 ++++++++
 out/hemmark/hem at 0.png                 |  Bin 0 -> 226420 bytes
 out/hemmark/hem at 60 mm.png             |  Bin 0 -> 226539 bytes
 src/game/game.js                         |    6 +-
 src/game/things.js                       |   35 +-
 tools/hemmark.mjs                        |  441 +++
 10 files changed, 14601 insertions(+), 7 deletions(-)
```

## The rule, as built

In a picture, the green upright that stands at a hem a hand takes is NOT drawn when ALL of this holds in that picture:

1. the spot is open this night;
2. the player is not inside it;
3. its curtain has a half that pulls (only H19 has one: the code that hangs the cloth says so, not the spot's name);
4. the source's `pull(code)` gave a finite number for this picture (0 counts);
5. the source's `atEdge(code)` says yes.

Otherwise all three boxes are drawn as before. The other upright and the top bar are never touched. Nothing is measured: no distance, no gaze, no squeeze, no colour, no number to pass. No new word of a source.

Which upright: the one of the two nearer the pulling half's moving end on the floor. At H19 that is the west one (MEASURED: `hemPost` 0 at H19, null at the 22 others).

The lines of code that differ between the control and the change (words after `//` left aside):

```
+  let edges = atEdgeOf(filler);                              // R428: the source's own word on the spots its hand takes at their edge; read in frame(), for the picture only
+    edges = atEdgeOf(filler);                                // R428: null for a source that carries no `atEdge` (the keyboard and mouse)
-    things.show(session, nt, drop, [{ id: 'player', x: v.pos[0], z: v.pos[2] }, ...hands, ...drawn.map((c, i) => ({ id: i, x: c.x, z: c.z, awake: c.awake })).filter((c) => c.awake)], t, phase === 'night' ? alpha : undefined, phase === 'night' ? pulls : null);   // R425: the source's pull of a curtain, asked for this picture onl
+    things.show(session, nt, drop, [{ id: 'player', x: v.pos[0], z: v.pos[2] }, ...hands, ...drawn.map((c, i) => ({ id: i, x: c.x, z: c.z, awake: c.awake })).filter((c) => c.awake)], t, phase === 'night' ? alpha : undefined, phase === 'night' ? pulls : null, phase === 'night' ? edges : null);   // R425: the source's pull of a c
-    const set = (isOpen, inside = false, pulled = 0) => {
-      for (const p of open) B.place(p.k, ...p.at, { frame, rz: p.rz, shown: isOpen && !inside }); for (const p of shut) B.place(p.k, ...p.at, { frame, rz: p.rz, shown: !isOpen });
+    const hem = half ? new THREE.Vector3(half.at[0] + half.size[0] / 2, 0, half.at[2]).applyMatrix4(dress[i].frame) : null;
+    const far = (p) => new THREE.Vector3(p.at[0], 0, p.at[2]).applyMatrix4(frame).distanceTo(hem);
+    const hemPost = hem ? (far(open[0]) <= far(open[1]) ? open[0] : open[1]) : null;
+    const set = (isOpen, inside = false, pulled = 0, clear = false) => {
+      for (const p of open) B.place(p.k, ...p.at, { frame, rz: p.rz, shown: isOpen && !inside && !(clear && p === hemPost) }); for (const p of shut) B.place(p.k, ...p.at, { frame, rz: p.rz, shown: !isOpen });
-    return { set, open: true, inside: false, pulled: 0, most, worn, mark: open, boards: shut };
+    return { set, open: true, inside: false, pulled: 0, clear: false, most, worn, mark: open, boards: shut, hemPost };
-  function show(s, t, drop = 0, walkers = [], now = undefined, alpha = undefined, pull = null) {
+  function show(s, t, drop = 0, walkers = [], now = undefined, alpha = undefined, pull = null, edge = null) {
-      if (h.open !== open || h.inside !== inside || h.pulled !== pulled) { h.open = open; h.inside = inside; h.pulled = pulled; h.set(open, inside, pulled); }
+      const clear = open && !inside && h.most > 0 && typeof asked === 'number' && Number.isFinite(asked) && !!edge && edge(body.hides[i].code) === true;       // R428
+      if (h.open !== open || h.inside !== inside || h.pulled !== pulled || h.clear !== clear) { h.open = open; h.inside = inside; h.pulled = pulled; h.clear = clear; h.set(open, inside, pulled, clear); }
-  const marksNow = () => body.hides.map((h, i) => ({ code: h.code, green: hides[i].mark.map((p) => B.drawnAt(p.k)), boards: hides[i].boards.filter((p) => B.drawnAt(p.k)).length }));
+  const marksNow = () => body.hides.map((h, i) => ({ code: h.code, green: hides[i].mark.map((p) => B.drawnAt(p.k)), boards: hides[i].boards.filter((p) => B.drawnAt(p.k)).length, hemPost: hides[i].hemPost ? hides[i].mark.indexOf(hides[i].hemPost) : null }));
```

Three things to know:

- The proposal said "one line in `game.js`". It is three: the source's `atEdge` is kept beside its `pull`, set again when the source changes, and handed to `show` in a night only.
- A NEGATIVE number counts as a reading (the reader of R425 hands on any finite number; the cloth is then drawn at rest). MEASURED with -1: the upright is out, the hem at 47.24. If only 0 and more should count, that is one comparison more; I did not add a threshold the mail forbids.
- `atEdge` is asked only after the four other conditions hold, so it is asked for H19 alone (1,186 times on the first page, codes H19; on the control 983, the prompt's own asking).

## Checks (MEASURED)

- `node tools/hemmark.mjs` on 16ca8195 with the tool of a7c11fd9: `HEM MARK FAIL: 66 of 67` (608 s). The ONE that fails is kept, not cut: check 66, "no line to the bar meets ANY green box": the EAST upright, which the mail keeps, stands before the handle from the pocket east of the alcove (below). The west upright and the top bar stop no line.
- `node tools/hemmark.mjs --before` on the control 4f8e8ef8, the same tool: `HEM MARK FAIL: 30 of 66` (36 fail). It must fail, and does, on the real thing.
- `node tools/curtainpull.mjs` (R425's own, unchanged) on a7c11fd9: `CURTAIN PULL PASS: 39 of 39`. The pull is still asked exactly once a picture, for H19 alone.

The short checks, on b9e0631c (the records commit; the code is that of a7c11fd9):

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the build's record (the same file on 2160ce22 and bdea84f9): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (59 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (branch on team/night-r428)
- the gate's first run on this tip said `GATE FAILED (2)`: the branch line and `FAIL  free disk  1.8 GB free` (my sandbox's disk, not the tree). I freed old build outputs and one old worktree, ran it again on the same tip: the line above (2.7 GB free).
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

| | Check | Trial | Control |
|---|---|---|---|
| 1 | data/map.json, config/rules.json, data/nav.json, config/showcase.json and data/free.u8 are, byte for byte, the files of origin/build | yes | yes |
| 2 | the mesh tells where the three boxes of each spot's mark are drawn (things().marks: 23 spots, green, boards, hemPost) | yes | yes |
| 3 | night of seed 3 begins with H19 open; with the keyboard and mouse (the flat game) the mark at H19 is whole: the west upright at 47.2 0.95 38.8, the east at 48 0.95 38.8, the top bar at 47.6 1.9 38.8, no board; three pictures the same | yes | yes |
| 4 | the upright at a hem a hand takes is the west one of H19 (hemPost 0), and no other spot has one (null at the 22 others) | yes | NO |
| 5 | a source that says atEdge of every hiding spot and carries no pull (as the headset's did before R425): the mark is whole in every picture, all 23 spots number for number the flat game's | yes | yes |
| 6 | the made-up hands say atEdge yes and their pull says nothing for H19: the mark is whole, all 23 spots as the flat game | yes | yes |
| 7 | the pull says 0 (the hem at rest): from the very next picture the west upright is not drawn; the east upright and the top bar stand where they stood; the 22 other spots are number for number the flat game's; the cloth hangs as built (hem at 47.24) | yes | NO |
| 8 | the hand closes (grab in the intent), the pull still 0: nothing of the mark changes | yes | NO |
| 9 | the pull says 0 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.24, the 22 other spots unchanged | yes | NO |
| 10 | the pull says 30 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.21, the 22 other spots unchanged | yes | NO |
| 11 | the pull says 40 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.2, the 22 other spots unchanged | yes | NO |
| 12 | the pull says 50 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.19, the 22 other spots unchanged | yes | NO |
| 13 | the pull says 60 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.18, the 22 other spots unchanged | yes | NO |
| 14 | the pull says 61 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.179, the 22 other spots unchanged | yes | NO |
| 15 | the pull says 62 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.178, the 22 other spots unchanged | yes | NO |
| 16 | the pull says 80 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.16, the 22 other spots unchanged | yes | NO |
| 17 | the pull says 199 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.041, the 22 other spots unchanged | yes | NO |
| 18 | the pull says 200 mm: the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.04, the 22 other spots unchanged | yes | NO |
| 19 | the pull says 199 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.041, the 22 other spots unchanged | yes | NO |
| 20 | the pull says 80 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.16, the 22 other spots unchanged | yes | NO |
| 21 | the pull says 62 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.178, the 22 other spots unchanged | yes | NO |
| 22 | the pull says 61 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.179, the 22 other spots unchanged | yes | NO |
| 23 | the pull says 60 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.18, the 22 other spots unchanged | yes | NO |
| 24 | the pull says 50 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.19, the 22 other spots unchanged | yes | NO |
| 25 | the pull says 40 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.2, the 22 other spots unchanged | yes | NO |
| 26 | the pull says 30 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.21, the 22 other spots unchanged | yes | NO |
| 27 | the pull says 0 mm (coming back): the west upright is not drawn, the east upright and the top bar stand where they stood, the hem is at 47.24, the 22 other spots unchanged | yes | NO |
| 28 | from the squeeze through the whole pull to 200 mm, back to 0 and the release, every picture drawn: the mark at H19 is in one state only (west upright not drawn, east and top where they were): nothing comes or goes | yes | NO |
| 29 | after 60 mm the pull says null (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 30 | after 60 mm the pull says NaN (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 31 | after 60 mm the pull says Infinity (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 32 | after 60 mm the pull says the text '0.1' (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 33 | after 60 mm the pull says a list (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 34 | after 60 mm the pull says an object worth 0.1 (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 35 | after 60 mm the pull says true (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 36 | after 60 mm the pull says undefined (no reading): the very next picture has the mark whole and the cloth as built, all 23 spots as the flat game, and so the two after | yes | yes |
| 37 | the pull says -1 (a number: the reader hands it on, the cloth is drawn at rest): it counts as a reading, the west upright is not drawn | yes | NO |
| 38 | atEdge says no for every spot (hiding by hand switched off), the pull at 60 mm: the mark at H19 is whole, the 22 others as they were; the cloth is still drawn 60 mm aside (R425, not this change) | yes | yes |
| 39 | atEdge says yes for H1 alone, the pull at 60 mm: the mark at H19 is whole, the 22 others as they were; the cloth is still drawn 60 mm aside (R425, not this change) | yes | yes |
| 40 | atEdge says yes for H21 alone (the coats), the pull at 60 mm: the mark at H19 is whole, the 22 others as they were; the cloth is still drawn 60 mm aside (R425, not this change) | yes | yes |
| 41 | atEdge says yes for H19 alone, the pull at 60 mm: the west upright is not drawn, the rest as it was | yes | NO |
| 42 | atEdge yes everywhere and the pull gives a number for H21 (the coats), H1, H20 and a name that is no spot as well: only H19 loses its west upright; the 22 others are number for number the flat game's | yes | NO |
| 43 | a source with a pull at 60 mm and no atEdge: the mark is whole in the very next picture and after | yes | yes |
| 44 | a source with neither atEdge nor pull: the mark is whole in the very next picture and after | yes | yes |
| 45 | the made-up hands at 60 mm, then the keyboard and mouse are given the game (a headset taken off), then the hands again: with the hands every picture has the west upright out; with the keys every picture has the mark whole and the cloth as built, from the first; back with the hands it is out again from the first. One change at each handing over, none between | yes | NO |
| 46 | walking up to the alcove from 2.7 m before its way in, then turning the view right and left there, the pull 0 all the while: in every picture the west upright is not drawn and the two others stand where they stood | yes | NO |
| 47 | the made-up hands get into H19 (the game's own use at its way in), atEdge yes, the pull 0 and then 60 mm: inside, no box of the green mark is drawn at all, with either reading (as before the change, R168) | yes | yes |
| 48 | they get out again, the pull 0: outside once more, the west upright is not drawn and the two others stand where they stood | yes | NO |
| 49 | that page gave no error | yes | yes |
| 50 | at the title, before a night, the made-up hands given and saying 0: the mark is whole and the source is not asked (it is asked in a night only) | yes | yes |
| 51 | a source that has its reading (0) from the start: the very first picture of the night already has the west upright out, and so every picture after it | yes | NO |
| 52 | caught, really (the three woken at once; the hands stood still, the pull 0): to the last picture of the night the west upright is out | yes | NO |
| 53 | from the first picture of the catch to the title the source is not asked (as R425 has it for the cloth), so the mark is whole again in those pictures: said here, it is the one place the upright comes back while the source still says 0 | yes | yes |
| 54 | the next night of that page (H19 is shut on it), the source still saying 0: nothing green is drawn at H19 in any picture: a shut spot gets no green from a reading | yes | yes |
| 55 | that page gave no error | yes | yes |
| 56 | a source whose first answer of the night is nothing and 0 from its second: the first picture has the mark whole, and the west upright is out from the second on. Where the reading is one picture late the upright is drawn for that one picture: it is decided from what the source says in each picture, and nothing is kept from before | yes | NO |
| 57 | that page gave no error | yes | yes |
| 58 | night of seed 2 begins with H19 shut and H21 open: at H19 nothing green is drawn and its five boards and brown uprights are; at H21 the green mark is whole (three boxes) | yes | yes |
| 59 | the made-up hands, atEdge yes everywhere, the pull 0 and then 60 mm for H19 and for H21: all 23 spots are number for number the flat game's in every picture (the shut spot keeps its boards and gets no green; the coats' mark is whole), and the pull is not asked | yes | yes |
| 60 | that page gave no error | yes | yes |
| 61 | with the keyboard and mouse, the marks of all 23 spots on both nights (curtain hung, curtain taken away) are number for number those of the control tree (its record) | yes | not in it |
| 62 | GEOMETRY, boxes: the hand's bar (35 x 240 x 35 mm, its middle at the hem, 1.05 m up) meets no green box the page drew, at 0, 30, 40, 50, 60, 61, 62, 80, 199 and 200 mm | yes | NO |
| 63 | GEOMETRY, boxes: along the whole stroke the cloth allows, 0 to 680 mm in 10 mm steps, the bar at 1.05 m meets no green box of the mark as drawn | yes | NO |
| 64 | GEOMETRY, said and not claimed clear: the top bar is kept, and a bar whose middle stood higher than 1.75 m (its top over 1.87 m) would be in it at 0 to 80 mm; at its real height (1.05 m, its top at 1.17 m) it is 0.70 m under it. No claim is made for other heights | yes | yes |
| 65 | GEOMETRY, lines: no line from an eye to the bar (its centre, and apart from it the middles of its faces and edges and its corners) meets the west upright or the top bar before the bar, at any of the ten distances, from any place a body can stand before the alcove, at any of the seven eye heights, head straight or turned | yes | NO |
| 66 | GEOMETRY, lines: no line to the bar meets ANY green box before the bar (the east upright counted too) | NO | NO |
| 67 | GEOMETRY, by hand, whatever the page drew: with all three boxes drawn every line to the bar's centre is stopped at 30 to 62 mm, and with the west upright left out the only lines stopped are those the east upright stops, the same number as with all three (the change adds none and takes none of those away) | yes | yes |

Check 4 says NO on the control only because the control's readback has no `hemPost` word; the control draws what the build draws. The control's other NOs are the upright standing where the trial leaves it out.

## Lead 849, point by point (MEASURED on a flat page with made-up sources; no headset here)

- "the outside, open, actually supported pulling curtain": the five conditions above, each taken away in turn in the checks below.
- "A valid pull reading at zero counts": at 0 the west upright is out from the very next picture, the cloth as built (hem 47.24).
- "not proximity, gaze, squeeze, colour or d>0": the walk up from 2.7 m off (50 pictures, 27 of them at different places on the way, z 35.895 to 38.265), the turn right and left, the closed hand, and every distance: one state of the mark throughout.
- "missing support ... unchanged": a source with `atEdge` yes for every spot and no `pull` (the headset's source before R425); `pull` saying undefined, null, NaN, Infinity, a text, a list, an object, true; `atEdge` absent; `atEdge` saying no; `atEdge` yes for another spot only; neither. In each the mark is whole and all 23 spots are, number for number, the flat game's.
- "flat": the keyboard and mouse carry neither word. All 23 marks on both nights are, number for number, the control's (check 61).
- "shut": seed 2, H19 shut: its five boards, no green, with atEdge yes and a reading of 0 and of 60 mm; the pull is not asked. H21's mark (the coats, no half that pulls) whole.
- "inside": no box of the green mark at all, with either reading (R168, as before). While getting in and getting out the mark is as outside: outside: west not drawn; east 48 0.95 38.8; top 47.6 1.9 38.8; getting in: west not drawn; east 48 0.95 38.8; top 47.6 1.9 38.8; inside: west not drawn; east not drawn; top not drawn; getting out: west not drawn; east 48 0.95 38.8; top 47.6 1.9 38.8.
- "another spot": with a number given for H21, H1, H20 and a name that is no spot, only H19 changes.
- "no pop while walking up, squeezing, pulling, releasing, turning": from the squeeze through 0, 30, 40, 50, 60, 61, 62, 80, 199, 200 mm and back to 0 and the release: 41 pictures, one state: west not drawn; east 48 0.95 38.8; top 47.6 1.9 38.8.
- "changing source and coming back": every picture across the two handings over (picture: mark, hem): 120: west out, hem 47.18; 121: west out, hem 47.18; 122: west out, hem 47.18; 123: whole, hem 47.24; 124: whole, hem 47.24; 125: whole, hem 47.24; 126: west out, hem 47.18; 127: west out, hem 47.18; 128: west out, hem 47.18; The upright comes back with the keyboard in the first picture and goes with the hands in the first picture: one change at each handing over, by design (the keyboard has no hem to take).
- "report if the very first picture doesn't yet have the reading": it is decided for each picture from that picture's answer; nothing is kept. A source that answers 0 from the start: the first picture of the night (picture 10) already has the upright out. A source whose first answer is nothing: the first picture has the mark whole, the second has the upright out (6 pictures read). So a headset whose reading is one picture late shows the upright for that one picture. Whether VR's `pull` has its number in the first picture of a night is UNKNOWN to me (978a6995 not seen; STATED in VR's note of mail 771: it answers null at "a new night or a reset").
- One more place the upright comes back, said plainly: the catch. From the first picture of the catch to the title the source is not asked (R425 has it so for the cloth), so the mark is whole in those pictures (8 pictures, screens: caught, title), after 224 night pictures with it out. Caught by the statue, really.
- "Keep the east and top cue": in every picture where the west upright is out, the east upright is at 48, 0.95, 38.8 and the top bar at 47.6, 1.9, 38.8, where they were.

## GEOMETRY (WORKED OUT in Node from the boxes the page drew; not eyes)

The bar: 35 x 240 x 35 mm, upright, its middle at the hem (47.24 less the pull), 1.05 m up, z 38.81. That place is STATED by the VR builder (the note with mail 771); it is not in this tree. The boxes: uprights 0.06 x 1.90 x 0.06 m, top bar 0.86 x 0.06 x 0.06 m (by hand), their middles as the page drew them.

Boxes: does the bar meet a green box that is drawn?

| Pull, mm | Bar, x | Trial: meets | Control: meets |
|---|---|---|---|
| 0 | 47.2225 to 47.2575 | none | west upright |
| 30 | 47.1925 to 47.2275 | none | west upright (wholly inside it) |
| 40 | 47.1825 to 47.2175 | none | west upright (wholly inside it) |
| 50 | 47.1725 to 47.2075 | none | west upright (wholly inside it) |
| 60 | 47.1625 to 47.1975 | none | west upright |
| 61 | 47.1615 to 47.1965 | none | west upright |
| 62 | 47.1605 to 47.1955 | none | west upright |
| 80 | 47.1425 to 47.1775 | none | west upright |
| 199 | 47.0235 to 47.0585 | none | none |
| 200 | 47.0225 to 47.0575 | none | none |

Along the whole stroke the cloth allows, 0 to 680 mm in 10 mm steps, at 1.05 m: the trial meets nothing (0); the control meets the west upright at 9 of the steps.

Not claimed (lead 849): the bar is clear of the top bar at its real height only (its top at 1.17 m, the top bar from 1.87 m). A bar whose middle stood at 1.76 m or higher would be in the top bar at 0, 30, 40, 50, 60, 61, 62, 80 mm. No claim for other heights.

Lines: from each of 720 places a body can stand (every free 10 cm square, x 45.65 to 49.55, z 36.85 to 38.75, by the game's own test of standing), eye heights 0.1, 0.4, 1, 1.2, 1.4, 1.62, 1.8 m, the head straight to the alcove and turned to the bar, two eyes 64 mm apart, to 27 points of the bar: its centre, and apart from it the 6 middles of faces, 12 middles of edges and 8 corners. A line is stopped when it enters a green box before it reaches its point. (My reading of "foot/head angles": eyes from foot height to over a head, and the head straight and turned. The hand is not a number here: the bar is at the hem for either hand.)

Trial (lines stopped):

| Pull, mm | Centre | Middles of faces | Middles of edges | Corners | Stopped by |
|---|---|---|---|---|---|
| 0 | 168 of 20,160 | 1,022 of 120,960 | 2,058 of 241,920 | 1,372 of 161,280 | east upright 4,620 |
| 30 | 168 of 20,160 | 1,008 of 120,960 | 2,002 of 241,920 | 1,316 of 161,280 | east upright 4,494 |
| 40 | 168 of 20,160 | 1,008 of 120,960 | 2,002 of 241,920 | 1,316 of 161,280 | east upright 4,494 |
| 50 | 168 of 20,160 | 994 of 120,960 | 1,974 of 241,920 | 1,316 of 161,280 | east upright 4,452 |
| 60 | 168 of 20,160 | 994 of 120,960 | 1,960 of 241,920 | 1,288 of 161,280 | east upright 4,410 |
| 61 | 168 of 20,160 | 994 of 120,960 | 1,960 of 241,920 | 1,288 of 161,280 | east upright 4,410 |
| 62 | 168 of 20,160 | 994 of 120,960 | 1,960 of 241,920 | 1,288 of 161,280 | east upright 4,410 |
| 80 | 168 of 20,160 | 994 of 120,960 | 1,960 of 241,920 | 1,288 of 161,280 | east upright 4,410 |
| 199 | 154 of 20,160 | 924 of 120,960 | 1,848 of 241,920 | 1,232 of 161,280 | east upright 4,158 |
| 200 | 154 of 20,160 | 924 of 120,960 | 1,848 of 241,920 | 1,232 of 161,280 | east upright 4,158 |

Control:

| Pull, mm | Centre | Middles of faces | Middles of edges | Corners | Stopped by |
|---|---|---|---|---|---|
| 0 | 7,154 of 20,160 | 52,983 of 120,960 | 126,287 of 241,920 | 97,874 of 161,280 | west upright 279,678, east upright 4,620 |
| 30 | 20,160 of 20,160 | 120,960 of 120,960 | 241,920 of 241,920 | 161,280 of 161,280 | west upright 539,826, east upright 4,494 |
| 40 | 20,160 of 20,160 | 120,960 of 120,960 | 241,920 of 241,920 | 161,280 of 161,280 | west upright 539,826, east upright 4,494 |
| 50 | 20,160 of 20,160 | 120,960 of 120,960 | 241,920 of 241,920 | 161,280 of 161,280 | west upright 539,868, east upright 4,452 |
| 60 | 20,160 of 20,160 | 111,923 of 120,960 | 205,366 of 241,920 | 124,320 of 161,280 | west upright 457,359, east upright 4,410 |
| 61 | 20,160 of 20,160 | 111,804 of 120,960 | 204,743 of 241,920 | 123,550 of 161,280 | west upright 455,847, east upright 4,410 |
| 62 | 20,160 of 20,160 | 111,657 of 120,960 | 204,099 of 241,920 | 122,850 of 161,280 | west upright 454,356, east upright 4,410 |
| 80 | 10,794 of 20,160 | 71,169 of 120,960 | 154,672 of 241,920 | 111,020 of 161,280 | west upright 343,245, east upright 4,410 |
| 199 | 1,610 of 20,160 | 9,919 of 120,960 | 20,370 of 241,920 | 13,944 of 161,280 | west upright 41,685, east upright 4,158 |
| 200 | 1,596 of 20,160 | 9,821 of 120,960 | 20,181 of 241,920 | 13,846 of 161,280 | west upright 41,286, east upright 4,158 |

- In the control every line to the centre is stopped at 30 to 62 mm (the lead's 60, 61, 62), and at 30, 40 and 50 mm every line to every point. At 60 to 62 mm some lines to faces, edges and corners get through: the bar stands 7.5 to 9.5 mm out of the upright on its west side. The centre is hidden, the west edge is not, in arithmetic.
- In the trial the west upright and the top bar stop NO line, at any distance, height or gaze.

KEPT, NOT CLEAR: the east upright. It stops the same lines in the trial as in the control (the change adds none and takes none away):

| Pull, mm | Places | x | z | Nearest to the bar, m | Head straight | Head turned |
|---|---|---|---|---|---|---|
| 0 | 11 | 49.05 to 49.55 | 38.65 to 38.75 | 1.81 | 2,394 of 272,160 | 2,226 of 272,160 |
| 30 | 11 | 49.05 to 49.55 | 38.65 to 38.75 | 1.84 | 2,310 of 272,160 | 2,184 of 272,160 |
| 40 | 11 | 49.05 to 49.55 | 38.65 to 38.75 | 1.85 | 2,310 of 272,160 | 2,184 of 272,160 |
| 50 | 11 | 49.05 to 49.55 | 38.65 to 38.75 | 1.86 | 2,289 of 272,160 | 2,163 of 272,160 |
| 60 | 10 | 49.05 to 49.55 | 38.65 to 38.75 | 1.87 | 2,268 of 272,160 | 2,142 of 272,160 |
| 61 | 10 | 49.05 to 49.55 | 38.65 to 38.75 | 1.87 | 2,268 of 272,160 | 2,142 of 272,160 |
| 62 | 10 | 49.05 to 49.55 | 38.65 to 38.75 | 1.87 | 2,268 of 272,160 | 2,142 of 272,160 |
| 80 | 10 | 49.05 to 49.55 | 38.65 to 38.75 | 1.89 | 2,268 of 272,160 | 2,142 of 272,160 |
| 199 | 8 | 49.05 to 49.55 | 38.65 to 38.75 | 2.01 | 2,268 of 272,160 | 1,890 of 272,160 |
| 200 | 8 | 49.05 to 49.55 | 38.65 to 38.75 | 2.01 | 2,268 of 272,160 | 1,890 of 272,160 |

All from the pocket east of the alcove, against the wall beside the east half, 1.81 m or more from the bar (WORKED OUT), the eye looking west along the cloth. I did not cut the check to make it pass and did not move the east upright (the mail keeps it). Whether that matters is the lead's.

## Pictures (a flat page, one eye, a made-up source: NOT the headset; the hand's bar is not in them)

`out/hemmark/hem at 0.png`, `out/hemmark/hem at 60 mm.png` (trial) and the same two under `out/hemmark-before/` (control). Stood at 47.6, 37.2, facing 47.1, 1.05, 38.84, one held step. West is on the right of the picture. In the trial the top bar ends in the air where the west upright stood: the lead should look at that.

## What is not shown

- A headset, two eyes, the real bar, either real hand: UNKNOWN here. The lead's two-eye comparison is the proof.
- VR's own `pull` (978a6995): not seen. If it answers null while the hand is away and a number only while it is near, the upright would come and go with it: that would be a pop made by the source's answers, not by this rule. VR's note says it answers a number whenever the headset is on and the curtain hangs (STATED).
- Whether the bar and one upright still read as "open" to a player: UNKNOWN.

## What I decided, and why

- The readback first, as its own commit: so that the control is the same tree less the drawing change, and the same tool runs on both.
- The check that fails stays failed in the result line (66 of 67), as R399a's did: a pass there would say more than was found.
- `curtainpull.mjs` run again and its record kept beside mine, not over R425's.
- The short checks run, because a line that draws changed.

## Open

- A ruling: the east upright from the east pocket (kept as it is, or not a case); a negative number as a reading; the top bar's free end in the picture.
- Next: R408 (still blocked: no `copyShape` on build bdea84f9, READ), R416, R426 plan, R429, then the R431 proposal (lead 850, 854, 856).
