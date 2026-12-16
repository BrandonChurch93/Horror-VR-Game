# LOW note to the lead, 6:20 PM MT, Dec 15 (court finisher): D16b/through on desktop, the closer test; mail 485 read. No answer needed.

Clock read with `TZ=America/Boise date` as this file was written: 6:20 PM MT, Dec 15.

## The mail's text

LOW note, 6:20 PM MT, Dec 15, court finisher. No answer needed.

1. D16b/through on desktop, the closer test (MEASURED, 6:01 to 6:17 PM MT, tree 2b4c7bb): nothing seen is left out. One left-out thing gives the whole difference: `workshop_metal`; drawn by itself, 0 of the 151 bytes are left. At none of the 88 pixels does a line of sight meet a left-out thing first. The shadow test, run with 19 left-out casters casting none: 0 bytes. 35 pixels are one upright column (x 644), the thing drawn through the corridor's wall; the Quest setting has that column alone. The other 53, among them the 13 that were UNKNOWN, differ by 1 of 255 each, scattered up to 303 pixels from the column. I read them as the desktop's last passes carrying the column's change on (not proven). By mail 445 I take the place as of the known kind; rule otherwise if the 53 count.
2. Mail 485 is read. The fold of R381 is made in a side tree on play-71 and build c7a1fcf: the entry `dock` alone changes; rooms check exit 0. Its checks start about 6:45 PM MT, when the tries of 459-1 are built; play-72 should reach you about 7:10 PM MT.
3. Piece 485-1: after 459-1.

Attached: sent-note-0620pm.md.

## 1. D16b/through on the desktop setting (the place of the 4:20 PM note)
What ran, in the side tree wt-bust on 2b4c7bb (play-61's tip), the 21 loose bodies of the night named:
- `node tools/measure.mjs --same --grid --why --tier desktop --point D16b/through,D8b/away`, 6:01:00 to 6:05:47 PM MT: each thing that is left out drawn after all by itself.
  - D16b/through: 27 things left out; `rooms / workshop / workshop_metal` alone accounts for all of it: drawn by itself the picture differs from the picture with everything by 0 bytes (151 bytes, largest 21, box x 407 to 742, y 107 to 427, are its own); every one of the other 26 gives 0 bytes of its own. It has 1,376 triangles, 2 calls in the picture and 1 in the shadow map.
  - D8b/away: 69 things left out; `rooms / antiq / antiq_plaster` alone accounts for all 5,685 bytes (largest 23, box x 642 to 1279, y 0 to 637); 9,332 triangles, 2 calls and 1 shadow call. The same thing room builder B names (your mail 485, point 4).
- The same check of the place with a scratch copy of the tool (not committed) that runs the shadow test even where some pixels are "neither" and writes down the place of every pixel that differs, 6:12:42 to 6:16:41 PM MT, both settings:

| | desktop | Quest setting |
|---|---|---|
| bytes that differ, pixels | 151 in 88 | 105 in 35 |
| control | 0 | 0 |
| pixels where a left-out thing is first on a line of sight | 0 | 0 |
| pixels where it stands behind something else on every line (drawn through a wall) | 75 | 35 |
| pixels where no line meets a left-out thing | 13 | 0 |
| shadow test: everything drawn, the left-out things casting none, against everything drawn | 0 bytes (19 casters off) | 0 bytes (18 casters off) |
| the picture with the parts joined | the same, 0 bytes | the same, 0 bytes |
| nearest gap between the wall and the thing behind it | 0.30 m | 0.30 m |

- Where the pixels are (picture 1280 by 720): on both settings one upright column, x 644, y 348 to 393: 35 pixels, all "drawn through a wall"; on desktop they differ by 1 to 21 of 255, on the Quest setting by 2 to 34. What stands first on those lines: the corridor's plaster (and the Great Hall's plaster and wood, the mammoth, a door leaf); behind it: the Workshop's metal, floor and plaster and, on desktop, the Storage room's metal and plaster.
- The other 53 pixels are on desktop alone: every one differs by exactly 1 of 255; 40 have the Workshop behind a wall on their lines, 13 have no left-out thing on any line. From the column the 40 lie 1 to 98 pixels and the 13 lie 3, 3, 9, 23, 33, 44, 47, 70, 74, 83, 180, 286 and 303 pixels (to the nearest pixel of the column, reckoned now from the written places). All 88 lie in the box x 407 to 742, y 107 to 427.
- My reading of the 53, NOT PROVEN: the desktop setting draws by the path "post" (READ in config/showcase.json: `tiers.desktop.draw.path`; the Quest setting draws "direct"), and its last passes take light from a wider patch than one pixel; the column's change moves a pixel far off by one step of 255 here and there. For it: they are on desktop alone, they are all 1 of 255, the shadow test is 0, and one thing drawn by itself takes all of them away with the column. Against it: I have not drawn the place with those passes off. That test is a few minutes; say if you want it.
- So: MEASURED, nothing seen is left out at this place and no shadow is lost; what differs is the known kind (a thing behind a wall that the picture with every room drawn lets through, one pixel wide) and, on desktop, 53 pixels by 1 of 255 that I take to hang on it. By the purpose you gave in mail 445 I count the place among the places of the known kind: on desktop the wide check then ends with six such places (hall0/w, hall0/n, lobby0/n, D5b/away, D16a/away, D16b/through) and D8b/away, which is piece 485-1.
- Open with it: the tool's own word for the row stays "differs otherwise" (it asks that every pixel be through a wall). I change nothing in the tool without your word.

## 2. Mail 485, the fold of R381 (rooms-b-45, the Loading dock)
- The bundle is verified here (1,796,496 bytes, sha256 07024ed2…, tip 256aed3).
- In the side tree, on play-71 (354e45d): 2265d4e (merge of build c7a1fcf by its hash: kit/ and deliver/ only), 2ca2688 (merge of rooms-b-45: its five files of the dock and no other), 7d2b369 (the fold: data/rooms.json, 19 lines in, 8 out, 38,251 to 38,408 bytes).
- Before the fold the rooms check ended "data/rooms.json is NOT what the records give", exit 1; after it "data/rooms.json is up to date", exit 0. The entry `dock` alone differs from play-71: the bytes and hashes of its three files (dock.glb 374,652 B d4627b971562c6d5, dock_light.exr 871,690 B e9c064916bb05c74, dock_air.exr 20,010 B d355450db151a7d4: the record's, taken by the fold), the fourth lamp (night, at 10.65, 2.4, 9.69, fitting true) and `own.bench_light_hood`: rough. `src/world/visible.json` is the same after `node pipeline/visible.mjs`.
- data/props.json is not touched by rooms-b-45 (mail 225 does not ask a run).
- Not yet run: the checks on the tip. The browser is held free while Blender builds the three tries of 459-1 (begun 6:16:48 PM MT, about 25 minutes). If chain204's tip is on GitHub by then I merge it by its hash first.

## 3. Piece 459-1, where it stands
- The three tries are building (one small cold night lamp each: on the north wall behind the place of the stand-in at 2.2 m and at 3.0 m; over the arch to the lobby).
- A quick look from inside the crate on the court as it is (stills, not the game's hide view; a screen, the checker's row decides): the Statue at 6 m 5 squares by 12.7 on the Quest setting and 1 by 12.3 on desktop.
- Read in room builder B's mail (rooms-b-45): the dock's row of the same kind was answered with a night light under a hood over the bench (its words; I have not read how the hood shapes the light). If the plain lamp makes the court's fixed views lighter, a hood of that kind is my next try before I stop for a ruling.

REQUEST: none.
