rooms-c-42-ask (HIGH), room builder C, 5:05 AM MT, Dec 16. Piece 472-1 (latch of J8 in the dark, Paintings): TRY 1 PASSES ON BOTH SETTINGS. NOT COMMITTED: I said I touch Paintings no more until your word. Tip still 4167976; no bundle, no six checks.

The change (your first way, the bar before the pane): the pin moves 1 cm east on the west leaf's stile (x 57.975 -> 57.985) and the latch is lifted 25 degrees over level, not 75, while the fault is on, so it leans out over the opening. Same shape and metal; no light, nothing paler. The room's three files and both loose shapes keep their bytes.

MEASURED, row J8-latch-dark-1m (wanted with your spare: 109 pixels), both halves of the blink:
- desktop: 1 of 186 FAIL -> 129 of 206 by 92.7 PASS
- Quest setting: 1 of 186 FAIL -> 129 of 206 by 91.4 PASS
- both: `PLAY FAIL: 3 pass, 1 fail` -> `PLAY PASS: 4 pass, 0 fail`; `PARTS PASS: 16 of 16 checks`

THE HAND'S PLACE MOVES (VR and night builders), fault on: 57.989, 1.893, 39.889 (WORKED OUT) -> 58.035, 1.863, 39.889 (MEASURED); dropped: x 58.030 -> 58.040.

Not cured: pin, boss and the bar's foot stay dark on dark wood (77 of 206 pixels).

NEEDS A RULING: commit try 1 as rooms-c-42; or try 2 (shorter bar, no tab past the stile when dropped); or leave it.

REQUEST: none. Attached: the whole ask, four pictures.

---

# The whole ask (everything below is detail; nothing in it is work beyond the text above)

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a
Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED = from a mail or a file.
READ = read by me in a file or in my own log, not measured again. WORKED OUT = reckoned by me from measured numbers.
UNKNOWN = not known to me. Times are Mountain Time.

## 1. Where the tree stands

- Branch `team/rooms-c`, tip 4167976 (rooms-c-40, sent 2:17 AM MT, Dec 16). `build` 507d42a as fetched at 2:16 AM MT; not
  fetched again for this ask, because nothing is cut. STATED (git).
- NOTHING of this piece is committed and no bundle is attached. Why: in rooms-c-39, rooms-c-40 and the ask of 4:29 AM I
  wrote that I touch Paintings no more until your word on rooms-c-39. Try 1 lay in my working tree only; the tree is back
  at the tip now (MEASURED: `git status` shows no tracked change but my local fold of `data/rooms.json`, never committed;
  `paintings.py` has the tip's blob a7f4d402 again).
- The try is kept as a patch of 7,014 bytes (`out/work/j8l/t1/try1.patch` in my clone; MEASURED: `git apply --check` takes
  it on the tip). Its text is at the end of this file.
- No file outside my brief was edited. The checker's tools (`npm run play -- --only buttons --who J8`, `npm run parts --
  --fault J8`) were run, not edited. `pipeline/blender/room.py` is build's blob 06fe7808. STATED (git).
- The six checks were NOT run: there is no commit to run them on. With your word the piece comes as rooms-c-42 with its
  bundle and the six checks.
- No paid credit was spent, nothing was pushed or published, and I wrote to nobody but you. STATED.
- Tries used for the row: 1 of 3.

## 2. What held the row (MEASURED on the pictures of the check, before any change)

- The checker stands 1 m straight north of the latch's pin and looks south, so EAST IS LEFT in its picture.
- Lifted 75 degrees, the bar stood nearly upright and lay wholly before the west leaf's meeting stile: a dark painted
  bar on dark wood. Desktop: the latch read 18.1, what is behind it 14.9; Quest setting: 10.5 on 7.1 (the tool's own
  numbers, as in your mail 472).
- East of the stile's edge stands the opening the east leaf has left, with the night sky in it: where the bar of try 1
  now stands the tool reads 110.3 behind it (desktop) and 96.8 (Quest setting). The upright bar did not reach it.
- So the one way that needs no paler metal, no plate and no mark was the first of yours: let the bar stand before the
  bright opening.

## 3. Try 1: what changes and what does not

Changes (two lines of `paintings.py` that count, the rest are words):

- `LATCH_AT`: the pin stands 1.5 cm west of the middle of the window instead of 2.5 cm: x 57.975 -> 57.985. It is still on
  the west leaf's meeting stile (57.958 to 57.998), 1.3 cm from its east edge; the boss (radius 1.1 cm) stays on the wood
  (57.974 to 57.996). WORKED OUT from the file's numbers.
- `RAISE`: the latch is lifted 25 degrees over level while the fault is on, instead of 75. So the bar leans out to the
  east over the opening the east leaf has left, a dark tab before the sky.
- The words at the head of the file and in the latch's docstring say this, with the reason (your mail 472).
- A stale pair of lines at the head of the file (lines 16 and 17) is set right in the same try: they said the mouth of
  the hung shade stands above what H19's view shows. Since 932bbc5 (rooms-c-39) the lit inside of the shade DOES show in
  the upper part of that view (MEASURED then: a bright block reading 178 to 189 at about 450, 150 of 960 by 540 in the
  check's picture of H19). Words only.

Does not change:

- The latch's shape: same bar (6.5 cm from the pin, 1.8 cm wide, 8 mm thick), same boss, same knob, same painted metal.
  MEASURED: `public/props/window_latch.glb` keeps its 5,048 bytes and its hash (0c241c301ec9b114).
- No lamp, no light, no glow, no paler surface, no plate, no mark. The light level and `look.bake.level` are untouched.
- The room itself: `paintings.glb`, `paintings_light.exr` and `paintings_air.exr` keep their bytes and hashes (section 6).
- The east leaf, its pull, the keep on it, the red mark of the fault, the fix's words and shares (leaf 2, latch 1).

What follows from the move, WORKED OUT from the file's numbers (not measured by a tool):

- Dropped, the bar's end stands at x 58.050, 8 mm past the east leaf's meeting stile (58.002 to 58.042); before, it ended
  2 mm inside it. It shows as a short tab before the pane (picture 4, right). I let it stand as a tab for the thumb; a bar
  5.7 cm long would end on the stile again (see section 9).
- Dropped, the bar still lies in the keep on the east leaf (the keep stands at x 58.004 to 58.020).
- Lifted 25 degrees, the bar's under side over the keep stands at 1.840 to 1.847 m; the keep's rest is at 1.831 m and its
  lip 16 to 20 mm before the leaf, where the bar is 6 to 14 mm before it. So the leaf shuts under the lifted bar without
  the two shapes passing through each other. The parts check's picture of the half-done fix (leaf three quarters shut,
  latch still lifted) shows no clash at its size (MEASURED by eye, 960 by 540).

## 4. The rows of J8, before and after (MEASURED)

Before: run at 10:31 to 10:46 PM MT, Dec 15, with rooms-c-39's Paintings in the tree, committed as 932bbc5 at 10:43 PM
(the tool's record says 1862ba2, the tip when the run began; READ in my log). Paintings' five files and the two loose
shapes are the same at 932bbc5 and at 4167976 (STATED, git: no difference). After: the tip 4167976 with try 1 in the working tree (the tool writes "commit 4167976" into its record;
the try is not in that commit). Bar of the row: half of the part's own pixels or more differ by more than 12 of 255 from
the same picture without it, by 16 or more in the mean, in both halves of the blink of the red mark. The part's own
pixels are counted by the tool with the flashlight on.

| row, setting | before | after |
|---|---|---|
| J8-leaf-dark-1m, desktop | PASS: 20389 pixels over 12 of 255, differing by 86.4 in the mean of 30992 own pixels (the bright half; the dim half: 20393 pixels over 12 of 255, differing by 86.4 in the mean of 30977) | PASS: 20389 pixels over 12 of 255, differing by 86.4 in the mean of 30991 own pixels (the bright half; the dim half: 20393 pixels over 12 of 255, differing by 86.4 in the mean of 30976) |
| J8-leaf-lit-1m, desktop | PASS: 23468 pixels over 12 of 255, differing by 82.8 in the mean of 30992 own pixels (the bright half; the dim half: 23482 pixels over 12 of 255, differing by 82.8 in the mean of 30977) | PASS: 23468 pixels over 12 of 255, differing by 82.8 in the mean of 30991 own pixels (the bright half; the dim half: 23482 pixels over 12 of 255, differing by 82.8 in the mean of 30976) |
| J8-latch-dark-1m, desktop | FAIL: 1 pixels over 12 of 255, differing by 32.3 in the mean of 186 own pixels (the dim half; the bright half: 1 pixels over 12 of 255, differing by 33.4 in the mean of 186) | PASS: 129 pixels over 12 of 255, differing by 92.7 in the mean of 206 own pixels (the dim half; the bright half: 129 pixels over 12 of 255, differing by 92.7 in the mean of 205) |
| J8-latch-lit-1m, desktop | PASS: 179 pixels over 12 of 255, differing by 35.6 in the mean of 186 own pixels (the bright half; the dim half: 179 pixels over 12 of 255, differing by 35.6 in the mean of 186) | PASS: 200 pixels over 12 of 255, differing by 53.3 in the mean of 205 own pixels (the bright half; the dim half: 201 pixels over 12 of 255, differing by 52.9 in the mean of 206) |
| last line, desktop | `PLAY FAIL: 3 pass, 1 fail` | `PLAY PASS: 4 pass, 0 fail` |
| J8-leaf-dark-1m, quest | PASS: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654 own pixels (the bright half; the dim half: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654) | PASS: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654 own pixels (the bright half; the dim half: 20708 pixels over 12 of 255, differing by 99.3 in the mean of 30654) |
| J8-leaf-lit-1m, quest | PASS: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654 own pixels (the bright half; the dim half: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654) | PASS: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654 own pixels (the bright half; the dim half: 23741 pixels over 12 of 255, differing by 96.3 in the mean of 30654) |
| J8-latch-dark-1m, quest | FAIL: 1 pixels over 12 of 255, differing by 26.6 in the mean of 186 own pixels (the bright half; the dim half: 1 pixels over 12 of 255, differing by 26.6 in the mean of 186) | PASS: 129 pixels over 12 of 255, differing by 91.4 in the mean of 206 own pixels (the bright half; the dim half: 129 pixels over 12 of 255, differing by 91.4 in the mean of 206) |
| J8-latch-lit-1m, quest | PASS: 182 pixels over 12 of 255, differing by 39.3 in the mean of 186 own pixels (the bright half; the dim half: 182 pixels over 12 of 255, differing by 39.3 in the mean of 186) | PASS: 201 pixels over 12 of 255, differing by 59.1 in the mean of 206 own pixels (the bright half; the dim half: 201 pixels over 12 of 255, differing by 59.1 in the mean of 206) |
| last line, quest | `PLAY FAIL: 3 pass, 1 fail` | `PLAY PASS: 4 pass, 0 fail` |

The failing row, closer:

| J8-latch-dark-1m | desktop before | desktop try 1 | Quest before | Quest try 1 |
|---|---|---|---|---|
| own pixels | 186 | 206 (dim half), 205 (bright half) | 186 | 206, 206 |
| wanted (half) | 93 | 103 | 93 | 103 |
| wanted with 5 in 100 of it to spare (WORKED OUT: 103 x 1.05 = 108.15) | 98 | 109 | 98 | 109 |
| got, over 12 of 255 | 1 | 129 and 129 | 1 | 129 and 129 |
| share of own pixels (WORKED OUT) | 0.5 in 100 | 62.6 in 100 | 0.5 in 100 | 62.6 in 100 |
| mean difference of those | 32.3 | 92.7 | 26.6 | 91.4 |
| the latch reads / behind it | 18.1 / 14.9 | 30.1 / 110.3 (other half 30.5 / 110.8) | 10.5 / 7.1 | 19.4 / 96.8 |
| second count beside the aiming dot (mail 420) | 1 of 170, 85 wanted | 129 of 190, 95 wanted | 1 of 170 | 129 of 190 |
| from the fault's own stand (58, 39.2; 0.74 m), over 12 | 3 | 238 | 3 | 238 |
| result | FAIL | PASS | FAIL | PASS |

- Spare: 129 against 109 wanted with your 5 in 100; 20 pixels over that, 26 over the bare half.
- "The latch reads" rises (18.1 -> 30.1 desktop, 10.5 -> 19.4 Quest setting). The metal is not paler: the shape's file
  has the same bytes. How the tool takes that number I have not read (UNKNOWN); my reading is that the pixels at the
  bar's edge now mix with the sky behind.
- No light of the hand counts: the row is the one with the flashlight off. The lit row (J8-latch-lit-1m) passes as before:
  179 -> 200 of 205 (desktop), 182 -> 201 of 206 (Quest setting).
- The leaf's two rows are as before to the pixel count over 12 (20,389 and 23,468 desktop; 20,708 and 23,741 Quest); the
  leaf's own pixels are 30,991 instead of 30,992 on the desktop.
- The stand of the checker at 1 m moved with the pin: 57.975, 38.91 -> 57.985, 38.91.
- The whole picture of the check is not lighter: its mean, flashlight off, is 46.51 -> 46.43 (desktop) and 45.88 -> 45.82
  (Quest setting); with the flashlight on 50.62 -> 50.57 and 50.46 -> 50.44. MEASURED by me on the tool's pictures.
- Run times here: 592 s (desktop, with the game's build) and 310 s (Quest setting). MEASURED.

## 5. The parts check and the place of the hand (MEASURED unless marked)

- `npm run parts -- --fault J8`, desktop and Quest setting, try 1 in the tree: `PARTS PASS: 16 of 16 checks, seed 3, fault
  J8, the page's own record` on both (80 s and 54 s).
- The room's record changes in the latch's entry of `move` only: `from` -75 -> -25; `grip` [-0.0142, 0.0531, 0.021] ->
  [-0.0498, 0.0232, 0.021] (the knob with the body at `from`, in the body's own space, as the README asks). `to`, `axis`,
  `kind`, `share` are as before. The leaf's entry is untouched.
- `data/props.json` changes in one number: the latch's place x 57.975 -> 57.985 (y 1.84, z 39.91, rot 180 as before).

Where the hand takes the latch, in map metres (x, up, z):

| | before | try 1 |
|---|---|---|
| fault on (the latch lifted) | 57.989, 1.893, 39.889 (WORKED OUT from the record and the place) | 58.035, 1.863, 39.889 (MEASURED: the parts check's own grip, 58.0348, 1.8632, 39.889) |
| fixed (the latch dropped) | 58.030, 1.840, 39.889 (WORKED OUT) | 58.040, 1.840, 39.889 (MEASURED: 58.0399, 1.84, 39.889) |

So with the fault on the hand's place moves 4.6 cm east and 3.0 cm down; it now stands over the opening, 3.7 cm east of
the west leaf's edge, not before the stile. The leaf's grip does not move (58.304, 1.7, 39.323 open; 58.022, 1.7, 39.88
shut). This is the line for the VR builder and the night builder.

## 6. Built files, bytes, second build (MEASURED)

| file | bytes | sha256 (first 16) | against the tip |
|---|---|---|---|
| `public/rooms/paintings.glb` | 382,316 | 1d1b4e8bfe161b5e | the same |
| `public/rooms/paintings_light.exr` | 929,777 | ac7133aa7edb1680 | the same |
| `public/rooms/paintings_air.exr` | 43,959 | d5682392b56e3170 | the same |
| `public/props/window_leaf.glb` | 11,248 | da5e2a72ec873ee1 | the same |
| `public/props/window_latch.glb` | 5,048 | 0c241c301ec9b114 | the same |
| `data/props.json` | 33,822 | 817bcb60a42b6962 | one number (x of the latch) |
| `data/rooms/paintings.json` | 2,913 | 3ad73841826affd3 | `from` and `grip` of the latch |
| `pipeline/blender/rooms/paintings.py` | 51,307 (tip: 50,263) | git blob b9c3aec0 | the try |

- Built twice (room: 155 s and 155 s; the loose shapes three times, the two timed ones 1 s or less): the same bytes each
  time for all seven built files (R220).
- Between the two room builds I tidied words of the try only (a long comment line, "1 cm" set right to "8 mm" in the
  docstring); the rows of section 4 were measured on the first build, whose built files have the same bytes as the second.
- `room.py` blob 06fe7808, build's (R192). Stand-in rows: none (both shapes have `stand_ins: []`).
- Draw calls and the measure rows: NOT MEASURED for this ask (no commit, no six checks). The room's three files and both
  shapes are the same bytes as at the tip, where rooms-c-40's checks ran.

## 7. What I see in the pictures (each looked at three ways: 480 wide, full size part by part, brightened four times)

- Flashlight off, from 1 m (picture 1): before, the latch cannot be told from the stile but for one pixel; with try 1 a
  dark slanted tab stands out to the east of the stile before the sky, on both settings. It reads as a small lever, not
  as a thing of its own kind until one is close or lights it. The white dot at its foot is the game's aiming dot, not
  the pin.
- Flashlight on (picture 2): the same bar, its painted metal lit; as before but leaning.
- The whole picture (picture 3): the tab is small (about 27 by 17 pixels of 960 by 540) but it is the only thing that
  breaks the straight edge of the stile. Nothing else in the picture changes that I can see; brightened four times the
  wall and the frame look the same before and after.
- Parts check (picture 4): from the fault's own stand the lifted latch shows as a tab; fixed, it lies across the two
  stiles and its end shows as a nub 8 mm past the east stile.
- FLAWS I see, none hidden: (a) the pin, the boss and the foot of the bar (77 of 206 pixels, 37 in 100) are still dark
  on dark wood with the flashlight off; the row passes on the part before the sky alone. (b) The row leans on the sky
  behind the opening being bright: where the view has the dark wall behind the bar (from far to one side) the tab will
  not show; NOT MEASURED from other places than the check's two. (c) A lifted bar at 25 degrees looks less "undone" than
  an upright one; it is the least lift my reckoning gave with the spare (section 9).
- Rough: Paintings stays a rough room, 4 of 10 at most by my own eye; not finished.

## 8. Not measured for this ask

- The six checks (no commit). The hide rows of Paintings (H19, H20) and its measure point: not run. The room's three
  files are the same bytes, so what the room itself draws is the same (WORKED OUT). Whether the measure check draws the
  loose shapes I have not read (UNKNOWN); the still tool (`npm run still -- --take spot`) does not (MEASURED today on one
  still of the window: neither the east leaf nor the latch is in it).
- Any view of the latch other than the check's (1 m north of the pin, and the fault's stand).
- Anything on a Quest 3 or a gaming PC.

## 9. Ways not built (WORKED OUT with a small drawing model of my own, not measured by the check)

The model draws the bar as the check sees it (365 pixels a metre at 1 m) and counts the share of the latch east of the
stile's edge. For the state before it gives 189 pixels and 0.9 in 100 (the check: 186 and 1 pixel); for try 1 it gave
64.2 in 100 (the check: 62.6). So in this one case it ran 1.6 in 100 high. By it:

| way | share before the sky | against 52.5 wanted (half and the spare) |
|---|---|---|
| lift 25 degrees alone, pin not moved | 50.2 in 100 | short |
| try 1: pin 1 cm east, lift 25 degrees | 64.2 (MEASURED 62.6) | over |
| pin 1 cm east, lift 35 degrees | 58 | over, less spare |
| try 1 with the bar 5.7 cm long (no tab past the east stile when dropped) | 60.2 | over |
| try 1 with the bar 7.5 cm long | 68.3 | over, longer tab |

None of these but try 1 was built. If you want the bar to end on the stile when dropped, the fourth line is the one;
it would be try 2.

## 10. Decisions, open items, ruling asked

Decisions of mine in the try:
- The bar before the opening, not a paler metal, a plate or the red mark: it adds no brightness and keeps the latch an
  old painted latch.
- The pin moved 1 cm and the lift lowered to 25 degrees together, because the lift alone fell short by my reckoning.
- Not committed (see section 1).

Open items of mine (unchanged by this ask):
- rooms-c-38, rooms-c-39, rooms-c-40 and the ask of 4:29 AM (464-1) wait for your rulings.
- Words in `storage.py` lines 40 to 58 and the hood's seams there; the bright three-cornered spot at the climate box
  (your mail 489), to ride with a Workshop piece.

NEEDS A RULING: commit try 1 and send it as rooms-c-42 (Paintings: `paintings.py`, `data/rooms/paintings.json`, one line of
`data/props.json`; six checks, build twice), or try 2 with the shorter bar, or leave the latch as it is (the row stays FAIL).

REQUEST: none.

## 11. Pictures (JPG, quality 88; nothing brightened)

1. `rooms-c-42a-1-latch-dark-1m.jpg` (1,410 by 1,086): the latch from 1 m, flashlight off, before and try 1, desktop and
   Quest setting; 130 by 90 pixels of the check's picture, enlarged 5.3 times.
2. `rooms-c-42a-2-latch-lit-1m.jpg` (1,410 by 1,086): the same with the flashlight on.
3. `rooms-c-42a-3-whole-dark-1m.jpg` (1,590 by 1,008): the whole picture of the check, flashlight off, before and try 1,
   both settings (960 by 540 each, shown 780 wide).
4. `rooms-c-42a-4-parts-from-to.jpg` (1,590 by 1,154): the parts check's own pictures on the desktop, fault on and fixed,
   with the latch enlarged 6.5 times.

## 12. The try as a patch (against 4167976; lines cut at 400 characters)

```
--- a/data/props.json
+++ b/data/props.json
@@ -1929,7 +1929,7 @@
     "code": "J8",
     "room": "paintings",
     "rot": 180.0,
-    "x": 57.975,
+    "x": 57.985,
     "y": 1.84,
     "z": 39.91
    }
--- a/data/rooms/paintings.json
+++ b/data/rooms/paintings.json
@@ -121,10 +121,10 @@
     {
      "axis": "z",
      "body": "window_latch",
-     "from": -75.0,
+     "from": -25.0,
      "grip": [
-      -0.0142,
-      0.0531,
+      -0.0498,
+      0.0232,
       0.021
      ],
      "kind": "turn",
--- a/pipeline/blender/rooms/paintings.py
+++ b/pipeline/blender/rooms/paintings.py
@@ -13,8 +13,10 @@ ROUGH = True
 # a spot, where the view the game leaves looks; cold, never even).
 # The curtained drawings alcove (H19) looks north down the aisle between the west partition and the west end of the
 # middle one. Both are this file's own pieces, on which the builder hangs no fitting, so the light hangs from the
-# ceiling over the aisle in a shade of this file's own (hung_light below), as in the Loading dock. Its mouth stands
-# above what the view shows. A wall light on the room's north or south wall was not built for this view.
+# ceiling over the aisle in a shade of this file's own (hung_light below), as in the Loading dock. Where it hung
+# until Dec 15 (2.0 m before the alcove) its mouth stood above what the view shows; where it hangs now (see below,
+# 5.3 m before the alcove) the lit inside of the shade shows in the upper part of that view, a small bright patch.
+# A wall light on the room's north or south wall was not built for this view.
 # The confessional (H20) looks west at the east face of the east partition: a wall light of the builder's on the east
 # wall, over the confessional (its roof stands at 2.5 m), lights the lower part of that face and the floor before it.
 # MEASURED, Dec 13, software drawing, the share of the view over 16 of 255 by this builder's reading of the lead's
@@ -52,8 +54,14 @@ LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}, {'kind': 'night', 'at': HU
 # THE WEST LEAF is part of the room and does not move. THE EAST LEAF is a loose shape (`window_leaf`, LOOSE below),
 # hung on the east side of the frame: it stands open into the room while the fault is on and the hand pulls it
 # shut. On the west leaf's meeting stile hangs the latch (`window_latch`, a loose shape too): a short iron bar on a
-# pin, standing up while the fault is on; dropped, it lies level across the two meeting stiles in the keep on the
-# east leaf. The fix is the map's: "Reach up, pull it shut, drop the latch". The night shows the two shapes and
+# pin, lifted out of its keep while the fault is on; dropped, it lies level across the two meeting stiles in the keep
+# on the east leaf. Lifted, it leans out past the edge of the west leaf, over the opening the east leaf has left: the
+# lead's mail 472 of Dec 15 (the row J8-latch-dark-1m of the hand-play check). Standing upright on its stile (75
+# degrees over level, the pin 2.5 cm from the middle of the window) it was a dark piece on dark wood, and with the
+# flashlight off 1 of its 186 pixels could be told from 1 m. Now the pin stands 1.5 cm from the middle and the bar
+# lies 25 degrees over level, so that most of it stands as a dark shape before the bright pane. Nothing was made
+# paler and no light was added. Its pin, its boss and the part of the bar before the stile are dark on dark wood as
+# before. The fix is the map's: "Reach up, pull it shut, drop the latch". The night shows the two shapes and
 # poses them (OWN_THINGS, `move`), leaves its own box out and keeps its red tell-tale as a flat mark on the front
 # of the board under the window. The bolt, its keep and its lever that stood on the meeting stiles are gone: the
 # latch is what holds the window. What the night cannot show in this form: the leaf does not swing in the wind,
@@ -150,7 +158,7 @@ FRAME = 0.04                       # the fixed frame's width, and the width of a
 WIN_Z = (round(WIN_FACE + 0.06, 4), round(WIN_FACE + 0.10, 4))   # the casement's front and back in the wall
 PIN, PLAY = 0.006, 0.002           # the hinge line stands this far before the leaf's front; the leaf's play in the frame, all round
 SWING = 50.0                       # how far the east leaf stands open while the fault is on, in degrees
-RAISE = 75.0                       # how far over level the latch stands while the fault is on, in degrees
+RAISE = 25.0                       # how far over level the latch stands while the fault is on, in degrees (75 until Dec 16: see the head of this file)
 HINGE = (round(WIN[1] - FRAME, 4), round(WIN_UP[0] + FRAME + PLAY, 4), round(WIN_Z[0] - PIN, 4))   # the foot of the line the east leaf turns about: at the frame's east side
 LEAF_W = round((WIN[1] - WIN[0]) / 2 - FRAME - 2 * PLAY, 4)                   # the east leaf, from 2 mm off that line to 2 mm off the middle of the window
 LEAF_H = round(WIN_UP[1] - WIN_UP[0] - 2 * FRAME - 2 * PLAY, 4)
@@ -158,7 +166,7 @@ LEAF_T = round(WIN_Z[1] - WIN_Z[0], 4)
 HANDLE_UP = 1.70                   # the middle of the pull on the east leaf's meeting stile, over the floor ("Reach up")
 LATCH_UP = 1.84                    # the latch's pin, over the floor
 LATCH_L = 0.065                    # the latch from its pin to its end
-LATCH_AT = (round((WIN[0] + WIN[1]) / 2 - 0.025, 4), LATCH_UP, WIN_Z[0])       # the pin: on the west leaf's meeting stile, at the leaf's front
+LATCH_AT = (round((WIN[0] + WIN[1]) / 2 - 0.015, 4), LATCH_UP, WIN_Z[0])       # the pin: on the west leaf's meeting stile, 1.3 cm from its edge, at the leaf's front
 TELL = (round((WIN[0] + WIN[1]) / 2, 4), 1.18, round(WIN_FACE - 0.03, 4))               # the night's red tell-tale: a flat mark on the front of the board under the window, at its middle
 # The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J8. `tell` and `face`:
 # where the tell-tale goes and the way the wall faces there (north, into the room). `move`: the two parts the hand
@@ -210,7 +218,7 @@ def window_latch(R):
     the pin, out of the west leaf's meeting stile into the room), built dropped: a round boss on the pin, a flat bar
     1.8 cm wide and 8 mm thick from 1.2 cm behind the pin to 6.5 cm along -x (east, across the meeting stiles), 6 mm
     off the leaf's front, and a knob for the fingers near its end. One part, the rough rooms' painted metal. It
-    carries no light."""
+    carries no light. Dropped, its end stands 8 mm past the east leaf's meeting stile, a tab for the thumb."""
     m = 'latch__metal'
     R['tube'](m, (0.0, 0.0, 0.0), (0.0, 0.0, 0.018), 0.011, 10, 'b')
     R['S'].box(m, -LATCH_L, -0.009, 0.006, 0.012, 0.009, 0.014)
```
