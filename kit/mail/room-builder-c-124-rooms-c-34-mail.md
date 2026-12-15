# rooms-c-34: the Paintings gallery, the window's leaf and its latch are the parts the fix of J8 moves (your mail 328; room builder C to the lead), 1:52 PM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Paintings gallery is
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means
read in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

EIGHT THINGS FIRST:
- THE MEASURE POINT OF THE GALLERY, FLASHLIGHT OFF: the mean is the same before and after on both settings (Quest setting 13.73 of 255, desktop
  11.77); THE SHARE OVER 16 OF 255 RISES by 0.18 in 100 on the Quest setting (12.05 to 12.23) and by 0.12 on desktop (15.53 to
  15.65). It is the window's light on the floor, which lies otherwise; no lamp is touched (section 5, picture 4).
- THE EAST LEAF OF THE WINDOW THAT BANGS AND ITS LATCH ARE LOOSE SHAPES OF THE NIGHT NOW (`window_leaf`, `window_latch`), in
  the form of rooms-b-38. While J8 is broken the leaf stands open 50 degrees into the room and the latch stands up. The fix
  pulls the leaf shut in the first 2 s of the map's 3 and drops the latch in the last. Two commits of work (0fcf4dd, 40297cd)
  and one merge of `build` 6ada3e8 (3115c56).
- DRAW CALLS: the leaf and the latch are three parts more to draw. By J8 alone (`build`'s own files of the gallery against mine on the same game) the frame of two eyes at `court-west`, the highest of the check, goes from 186 to 192 of 200; `court-nw` 156 to 162, `paintings` 135 to 139. Every row of the check is "under" (section 6). If the two calls a frame of the leaf's iron are wanted back, the pull and the keep can
  join the leaf's wood: one part, one call an eye less; I have not done it, the pull would then be brown wood.
- `build` MOVED TO e1fe076 WHILE THE CHECKS RAN. Sent as it is on 40297cd (your mails 436 and 443); the six checks ran on
  40297cd, which holds `build` 6ada3e8. The merge of the two is clean, and on a trial merge J8's parts pass (section 8).
- BUILT TWICE, THE SAME BYTES (R220): the room's three files and the two props. No lamp is added, moved or taken away.
- THE NIGHT BUILDER'S CHECK OF THE PARTS, on the tip with my fold: "PARTS PASS: 15 of 15 checks, seed 3, fault J8, the page's own record" on both settings, and `npm run ownthings`: "OWN THINGS PASS" (section 3).
- THE VR BUILDER'S CHECK OF A FIX BY HAND, J8 alone, on the tip with my fold (its tool, run, not edited): "XRFIX PASS", "2 of 2 lines passed, 0 failed, of the table only J8": the emulated hand takes the leaf of the room by its pull and swings it shut, then turns the latch of the room, 3 s beside the rules' 3 s
  (section 3).
- THE ROWS OF THE TWO HIDES (H19, H20): no row goes from PASS to FAIL; the one FAIL row (H19, the Statue at 6 m, 7 squares,
  the recorded row) is the same to the figure; nothing stops me by mails 260, 319 and 322 (section 5).
No ruling is needed for the bundle to go in. Four things you may want to rule on: the draw calls above; and in section 9 the
leaf that stands and does not bang, the window's light on the floor baked without the east leaf, and the east half of the
window, which is empty on `build` until the fold.

## 1. What is sent
- Bundle `rooms-c-34.bundle`: 1,003,680 bytes, sha256 376dec2cb214f3556235de576bb52c6ccdf7634564f102599f0886df1d28baf5; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c`, tip 40297cd.
- Commits not on `build` (fetched 1:48:26 PM MT: `build` is e1fe076, past the 6ada3e8 my tip holds; section 8):
`0fcf4dd` (on 9c389f2): Paintings gallery: the window's east leaf and its latch are the parts the fix of J8 moves (mail 328)
  `3115c56` (on 0fcf4dd and 6ada3e8): Merge origin/build (6ada3e8) into team/rooms-c before rooms-c-34
  `40297cd` (on 3115c56): Paintings gallery: the window's loose leaf carries no glass of its own
  3115c56 is the merge of `build` 6ada3e8 (clean). The bundle needs 9c389f2 (rooms-c-33) and 6ada3e8, both on `build` e1fe076.
- The change of the two commits of work together (8 files; MEASURED by `git diff --numstat` of 9c389f2 against 0fcf4dd and of
  3115c56 against 40297cd; and my tip merged with `build` e1fe076 on trial differs from e1fe076 in these 8 and no other):
  `pipeline/blender/rooms/paintings.py` (blob b41f9dc1): the numbers of the window at the head of the file, `OWN_THINGS` (the
  line of J8), `window_leaf`, `window_latch`, `LOOSE`, and the casement that stays in the room (the fixed frame and the west
  leaf). The bolt, its keep and its lever are gone. 116 lines in, 22 out.
  `data/rooms/paintings.json`: `own_things`, the bytes and hashes of the three files; written by the build. 50 lines in, 8 out.
  `public/rooms/paintings.glb`, `paintings_light.exr`, `paintings_air.exr`: built again.
  `public/props/window_leaf.glb`, `public/props/window_latch.glb`: new.
  `data/props.json`: the two entries `window_latch` and `window_leaf`, written by the build: 96 lines in, none out; no other
  entry changes.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room paintings --bake 512
  --bake-samples 64`, then `-- --room paintings --props 1`; Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192, the same blob on
  `build` 6ada3e8). The room built four times in all (156.2 s, 156.4 s for 0fcf4dd; 154.6 s, 153.3 s for 40297cd), the props
  four times (0.6 to 0.8 s):

| file | bytes | sha256, first 16 | second build | before (on `build` 6ada3e8) |
|---|---|---|---|---|
| public/rooms/paintings.glb | 382,316 | 5fd2aacb3496a08a | the same bytes | 385,588, 23ac76d9b54f583f |
| public/rooms/paintings_light.exr | 939,765 | ff1d82e09e83d07d | the same bytes | 943,200, d672efb4891cc96b |
| public/rooms/paintings_air.exr | 44,040 | aab55aacab3368e7 | the same bytes | 44,068, 664b1fe34ab48348 |
| public/props/window_leaf.glb | 11,248 | da5e2a72ec873ee1 | the same bytes | new (64 quads; parts `frame__wood`, `iron__metal`) |
| public/props/window_latch.glb | 5,048 | 0c241c301ec9b114 | the same bytes | new (27 quads; part `latch__metal`) |

  The three files of the room are the same bytes in 0fcf4dd and in 40297cd: taking the glass out of the leaf changes the
  leaf alone (it was 12,548 bytes, f22b4d76001f63f6, 66 quads, with a third part `pane__glass`).
- OUTSIDE THE WINDOW THE ROOM'S SHAPES ARE WHERE THEY WERE (MEASURED; a scratch tool of mine, `out/work/j8/same.py`, which reads
  the two .glb files): every triangle outside a box round the window has the same place, the same normal and the same first
  texture place in every part. The places on the light sheet differ for 448 triangles of the metal, 330 of the plaster and 112
  of the wood: the sheet is packed anew, as at every change of a room. Triangles: metal 514 to 470, wood 1,256 to 1,262.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What is built (READ in `paintings.py`; the places of the grips MEASURED in a night)
- THE OPENING is the shared builder's: 57.2 to 58.8 along the south wall, 1.22 to 2.58 m up, with its pane and its two
  boards. The casement stands 6 to 10 cm behind the wall's face (39.85), before that pane, in the room's wood.
- IN THE ROOM'S FILE, never moving: a fixed frame 4 cm wide round the opening, and the WEST leaf, shut (two stiles, two rails
  4 cm wide, one glazing bar). Nine blocks, as many as stood there before, so that every later piece of the room keeps its
  place on the scan; the one tube that is gone (the bolt) is counted on in the file for the same reason (asserted).
- LOOSE, `window_leaf`: the EAST leaf, 0.756 m wide, 1.276 m high, 4 cm thick, with its glazing bar; on the front of its
  meeting stile a pull (an upright bar 14 cm long, 3 cm before the stile, its middle 1.70 m over the floor: "Reach up") and
  over it the keep the latch drops into. It turns about its own upright at the east side of the frame (58.76, 39.904). Built
  shut (0); while the fault is on it stands at -50 degrees: open INTO the room. No glass of its own (section 8).
- LOOSE, `window_latch`: a flat iron bar 6.5 cm long on a pin in the west leaf's meeting stile, 1.84 m over the floor, with a
  knob for the fingers at its end. Built dropped (0): level across the two meeting stiles, in the keep. While the fault is on
  it stands 75 degrees over level. It carries no light. I shaped no noise maker, switch plate, lamp fitting or camera body.
- THE LINE OF J8 in `own_things` (the form of J5 and J10): `tell` 58.0, 1.18, 39.82 (the red mark, flat on the front of the
  board under the window, at its middle), `face` 0, -1 (the wall faces north, into the room), and `move`, two parts in the
  order of the job:
  `window_leaf`: `turn` about `y` from -50 to 0, `share` 2, `grip` 0.456, 0.438, 0.5808 (the middle of the pull);
  `window_latch`: `turn` about `z` from -75 to 0, `share` 1, `grip` -0.0142, 0.0531, 0.021 (the knob).
- WHERE THE GAME HAS THE GRIPS (MEASURED: `window.__game.things.grips()` in a night of seed 3, by my scratch tool, section 4):

| state | the pull of the leaf | the knob of the latch |
|---|---|---|
| the fault on, nothing done | 58.304, 1.7, 39.323 | 57.989, 1.893, 39.889 |
| E held 1 s of 3 | 58.101, 1.7, 39.57 | 57.989, 1.893, 39.889 |
| E held 2 s of 3 | 58.022, 1.7, 39.88 | 57.989, 1.893, 39.889 |
| E held 2.5 s of 3 | 58.022, 1.7, 39.88 | 58.019, 1.873, 39.889 |
| fixed | 58.022, 1.7, 39.88 | 58.03, 1.84, 39.889 |

- WORKED OUT from those numbers and the numbers of the file: the pull goes 0.64 m along an arc of 0.74 m about the hinge;
  the knob goes 7.2 cm along an arc of 5.5 cm about the pin. Open, the leaf's wood reaches west to 58.24 and north to 39.33,
  which is 0.52 m before the wall's face (its pull to 39.30), between 1.26 and 2.54 m up. The map stands the body for this
  job at 58.0, 39.2: the leaf's nearest wood is then 0.28 m from the middle of the body and the middle of the pull 0.33 m,
  both to the east of it (its left, as it faces the window).
- WHAT THE FORM CANNOT SHOW (STATED in the file's head): the leaf does not swing in the wind, it stands open (a part has a
  `turn` or a `slide` between two ends and nothing else); the shared builder's pane stays in the wall behind both leaves,
  whichever is open.

## 3. The checks of the parts (MEASURED on the tip 40297cd, `data/rooms.json` folded in my clone only)
- `npm run ownthings` (the night builder's): last line "OWN THINGS PASS", exit 0.
- `npm run parts -- --fault J8 --tier <setting>` (the night builder's, `tools/parts.mjs`), exit 0 on both:
  Quest setting: last line "PARTS PASS: 15 of 15 checks, seed 3, fault J8, the page's own record, 0.9 min."; its 15 lines of record all `"ok": true`.
  desktop: last line "PARTS PASS: 15 of 15 checks, seed 3, fault J8, the page's own record, 1.3 min."; its 15 lines of record all `"ok": true`.
  What its lines say of J8 (READ in the two logs, the same on both settings): the room's line is one the night takes, none
  refused; the page leaves J8 to the room and tells of the two grips `window_leaf@J8` and `window_latch@J8`; before the
  fault both stand at `to`; when the fault starts both fall to `from` (the leaf -50, the latch -75); the words are "E, held:
  Reach up, pull it shut, drop the latch (3.0 s)"; held for 0.583 of the fix and let go, the leaf stands at 0.875 of its
  way (-6.25 degrees) and the latch has not moved, and both stay; fixed, both stand at `to`; the page gave no error.
  Its last check but one, "with the record taken off no grip is told of, the part is left out and the night's box stands
  again": ok. That is the game as it is on `build` until the fold (section 9); its picture is
  `out/work/j8/t3/parts-quest/5 J8 with the record taken off, the night's box.jpg` (not sent: four pictures a mail).

- `node tools/xrfix.mjs --only J8 --width 1600 --height 800 --shot <a file> --tell` (the VR builder's check of a fix done by the hand on
  the emulated Meta Quest 3; run as it is on `build` 6ada3e8, xr-41; exit 0, 551 s, ended 1:42:15 PM MT): last line "XRFIX PASS";
  the line before it "2 of 2 lines passed, 0 failed, of the table only J8 (iwer 2.9.2, Meta Quest 3; commit 40297cd; 550 s)".
  Its first line of J8 (READ in the log; the numbers are the tool's): PASS; "3 s of the night from the first grip to fixed,
  beside the rules' 3 s for this fault"; "the window turned 50 degrees about its own hinge, its handle 64.4 cm along its way
  (62.4 cm straight across, 73.8 cm from the hinge)"; "then the latch turned 75 degrees"; "the hand took the latch when 2 s
  were worked". Its second line: PASS, "the fix stops when the hand lets go". Its MEASURE line: "the window is taken at
  58.304, 1.7, 39.323; the latch is taken at 57.989, 1.893, 39.859 (map x, m over the floor, map y) when the fault is broken;
  the body stood at 58.25, 39.05; the head at 1.7 m".
  So in the headset the hand works my two shapes themselves (READ in `src/xr/fix.js`, xr-41: the night's parts are taken
  when the room's line has as many as the VR builder's row; a turn whose grip is 0.12 m or more from its line is a handle,
  nearer a knob turned by the wrist: my leaf is a handle, 0.738 m, my latch a knob, 0.055 m). The latch is taken 3 cm north of
  where the night has its knob (39.859 beside 39.889): the tool's hand takes a knob 3 cm out from it (READ in `tools/xrfix.mjs`).
  Its picture (`out/work/j8/t3/xr/x-J8.jpg`, both eyes, 1.5 s worked; not sent: four pictures a mail): the hand on the pull of
  the leaf, which is partly shut; the words "Reach up, pull it shut, drop the latch (1.5 s)" before the window; the red mark
  on the board; I see no rail and no other stand-in before the window.
  What this cannot know is said in the tool's head: whether a real hand finds the piece on a Quest 3 is UNKNOWN.

## 4. What I see (pictures 1 to 3; MEASURED: a scratch tool of mine, `out/work/j8/throw.mjs`, not in `tools/` and not committed)
The tool is made after the night builder's `tools/parts.mjs`: a night of the game, seed 3, J8 broken, the body put at a
place (`window.__game.put`), the key E held with the clock let on a step at a time, a picture at 0, 4, 8 and 10 of the 12
steps and when fixed, the flashlight on and off, from three places, on both settings: 60 pictures of 960 by 540, no page
error. On the tip 40297cd with my fold.
- FLASHLIGHT ON, FROM THE WEST SIDE ALONG THE WALL (picture 1, Quest setting). The fault on: the east leaf stands open into
  the room, its frame and its glazing bar whole before the lit wall; the mark on the board is red. E held 1 s: the leaf is
  half shut and seen edge on, its pull a small bracket on its edge. E held 2 s: the leaf is shut. Fixed: the mark is green.
  From this place the latch is a pale speck on the meeting stile and the pull a short pale line: that the latch has dropped
  cannot be told from here, between the third and the fourth of the four; it is told from near (picture 2).
- FROM 0.7 m, LOOKING UP (picture 2, Quest setting). Flashlight on: the latch stands up on the west leaf's stile while the
  fault is on; with the leaf shut the pull is a pale upright bar on the east leaf's stile and the latch still stands up;
  fixed, the latch lies level across both stiles. FLASHLIGHT OFF: THE STILES, THE PULL AND THE LATCH ARE BLACK ON BLACK. The
  latch standing up is told by its end against the sky, the pull by a faint outline, the dropped latch by a small dark
  shape at the stiles' edges; a player who does not know where they are does not find them by eye. Not cured: no lamp, no
  glow. The white dot at the middle of each cut is the game's own (READ in `src/game/screens.js`).
- STRAIGHT ON FROM 1.5 m, FLASHLIGHT OFF (picture 3, both settings). The fault on: the open leaf is a black frame against the
  sky, slanted, reaching over the window's head and under its board in the picture (it is nearer the eye), its pull an
  outline against the sky; the mark is a dark red. Fixed: two shut leaves that match, the mark a bright green. The yard's
  lantern is seen through the head of the window, grey on the Quest setting and white on desktop. While the leaf is open a
  grey strip shows under the head of the east half (what it is: NOT LOOKED INTO). The wall round the window is nearly
  black: mean of the whole view 28.75 and 29.04 of 255 (Quest setting, the fault on and fixed), 28.30 and 28.61 (desktop).
- No pixel at 0, 0, 0 and none at 255 in a channel in any of the 14 night pictures the three sheets are made of (MEASURED).

## 5. The room stays dark (mail 262, d): the measure point and the rows of the hides H19 and H20
- THE MEASURE POINT (picture 4; MEASURED: `npm run still -- --take spot --eye 59.5,1.62,39.5 --aim 49.1,1.5,30.1 --tier <setting>
  --torch 0 --w 1600 --h 900`, before on 9c389f2, after on 9c389f2 with the room's three files as sent in the tree; no fault
  is on in a still and a still draws no loose shape of the night; the window is beside the eye, and its west end is a strip
  at the picture's left edge, the first 15 columns of the 1,600): Quest setting mean 13.73 before and 13.73
  after, the share over 16 of 255 12.05 to 12.23 in 100; desktop 11.77 and 11.77, 15.53 to 15.65. The darkest 5 in 100 at 5.73
  (Quest setting) and 4.08 (desktop), the same before and after; no pixel at 0, 0, 0 in any of the four. Pixels that differ by
  more than 2 of 255: Quest setting 24,348 of 1,440,000 (11,176 up, 13,172 down; by more than 10: none up, 7 down), desktop
  18,845 (7,792 up, 11,053 down; none by more than 10). The same view with the flashlight on: Quest setting 18.80 and 18.80,
  over 16: 24.97 to 25.15; desktop 21.03 to 21.04, 32.86 to 33.00. The still's draw calls: 129 and 129 (Quest setting), 145 and
  145 (desktop), flashlight off.
- WHERE THE CHANGE IS (MEASURED: the picture cut into 8 by 4 fields): in the lowest row of fields, the floor before the eye,
  where the window's light falls. On the Quest setting the third field from the left falls by 0.47 of 255 on average and the
  fifth and sixth rise by 0.89 and 0.41 (the second -0.12); desktop -0.35, +0.64, +0.29 (-0.08). The only other fields that
  move by more than 0.02 are the three at the picture's left edge over that row (Quest setting -0.18, -0.35, -0.25; desktop
  -0.11, -0.25, -0.17): the strip of the window itself, where the casement's wood stands otherwise now (at most 8.9 of 255
  darker in a pixel on the Quest setting, 5.9 on desktop). Of the floor, WORKED OUT, not measured apart: the east leaf is no longer in the bake, so its stiles and its bar throw no shadow into the window's light,
  and the west leaf has stiles of its own now, which throw one. The light that comes in is the yard's, as it was.
- THE ROWS OF THE HIDES (MEASURED; `npm run play -- --only hides|hidesee --who H19,H20 --shots`, before on 9c389f2 with the fold,
  after on 9c389f2 with the fold and the files of 0fcf4dd in the tree; before 11:07 to 11:38 AM MT, after 11:56 AM to 12:27 PM MT; the room's three files are the
  same bytes in the tip; the leaf was the one with glass then, and it is in neither view: H19 looks north from the alcove,
  H20 west from the confessional):

### hidesee: a creature stood in the view from inside the spots H19 (alcove) and H20 (confessional), flashlight off (squares by strength, the check's word; MEASURED)

| row | before: 9c389f2 with the fold, Dec 15 | after: 9c389f2 with the files of J8 in the tree (the same files as the commit) and the fold, Dec 15 |
|---|---|---|
| desktop H19 Statue, 6 m | 7 by 24.4, FAIL | 7 by 24.4, FAIL |
| desktop H19 Statue, 3 m | 155 by 21.9, PASS | 155 by 21.9, PASS |
| desktop H19 Lamplighter, 6 m | 24 by 39.5, PASS | 24 by 39.5, PASS |
| desktop H19 Lamplighter, 3 m | 100 by 49.9, PASS | 100 by 49.9, PASS |
| desktop H19 Listener, 6 m | 17 by 40.4, PASS | 17 by 40.4, PASS |
| desktop H19 Listener, 3 m | 142 by 31.9, PASS | 142 by 31.9, PASS |
| desktop H20 Statue, 3 m | 35 by 21, PASS | 35 by 21, PASS |
| desktop H20 Lamplighter, 3 m | 149 by 49.9, PASS | 149 by 49.9, PASS |
| desktop H20 Listener, 3 m | 177 by 39.9, PASS | 177 by 39.9, PASS |
| desktop last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |
| quest H19 Statue, 6 m | 7 by 27.4, FAIL | 7 by 27.4, FAIL |
| quest H19 Statue, 3 m | 168 by 24.2, PASS | 168 by 24.2, PASS |
| quest H19 Lamplighter, 6 m | 31 by 32.1, PASS | 31 by 32.1, PASS |
| quest H19 Lamplighter, 3 m | 105 by 46.8, PASS | 105 by 46.8, PASS |
| quest H19 Listener, 6 m | 28 by 31.6, PASS | 28 by 31.6, PASS |
| quest H19 Listener, 3 m | 171 by 31.2, PASS | 171 by 31.2, PASS |
| quest H20 Statue, 3 m | 39 by 24.5, PASS | 39 by 24.5, PASS |
| quest H20 Lamplighter, 3 m | 190 by 44.2, PASS | 174 by 44.9, PASS |
| quest H20 Listener, 3 m | 189 by 43.6, PASS | 200 by 42.1, PASS |
| quest last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |

### hides: the view from inside H19 and H20 as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before: 9c389f2 with the fold, Dec 15 | after: 9c389f2 with the files of J8 in the tree (the same files as the commit) and the fold, Dec 15 |
|---|---|---|
| desktop H19 | 15.74 / 0.01 PASS | 15.73 / 0.01 PASS |
| desktop H20 | 12.62 / 0.01 PASS | 12.81 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H19 | 17.12 / 0.01 PASS | 17.12 / 0.01 PASS |
| quest H20 | 19.35 / 0.01 PASS | 19.22 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: quest H20 Lamplighter, 3 m: before 190 by 44.2, after 174 by 44.9; quest H20 Listener, 3 m: before 189 by 43.6, after 200 by 42.1; desktop hides H19 as left: before 15.74, after 15.73; desktop hides H20 as left: before 12.62, after 12.81; quest hides H20 as left: before 19.35, after 19.22
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, the one FAIL row (H19 Statue at 6 m, the recorded row) is not worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

- THE TWO ROWS OF THE CREATURES THAT MOVE (Quest setting, H20, the Lamplighter 190 to 174 squares, the Listener 189 to 200):
  MEASURED in the pictures of the check (960 by 540), before beside after: the Statue's picture from H20 differs by at
  most 5 of 255 in a channel (one pixel by more than 4) and its row is the same to the figure; the Lamplighter and the
  Listener stand otherwise in their own movement (the pixels that differ by more than 6 from the same view without the
  creature: the Lamplighter 10,858, from 608 to 715 across, before, and 10,544, from 608 to 706, after; the Listener 7,011
  and 6,921). The view without a creature differs by at most 5 of 255 in a channel in the Statue's and the Listener's pair
  and by at most 11 in the Lamplighter's (2,550 pixels by more than 4). On desktop all nine rows are the same to the figure.
  Why the two stand otherwise, and whether the same files give other rows from run to run on the Quest setting: NOT MEASURED.
  Both rows stand far over twice the bar (24) and neither falls by a quarter.
- STANDCHECK, the three creatures from the measure point (MEASURED; `node tools/standcheck.mjs --unit room:paintings --tier
  <setting> --eye 59.5,1.62,39.5 --aim 49.1,1.5,30.1 --kind <creature>`, before and after as above; the mean difference of
  the figure from what is behind it, of 255):

| creature | Quest setting before | after | desktop before | after |
|---|---|---|---|---|
| Statue | 1.81 | 1.81 | 1.14 | 1.14 |
| Lamplighter | 6.24 | 6.36 | 3.6 | 3.66 |
| Listener | 6.9 | 7.02 | 3.9 | 3.96 |

  The figure's pixels: Statue 8,763 and 8,817 (the same before and after), Lamplighter 4,696 and 4,778 to 4,777, Listener
  3,723 and 3,842 to 3,847. No frame has a pixel under 2 of 255, with the figure or without it.

## 6. Draw calls (MEASURED; `npm run measure`, twelve points before and after on the same merged game)
Before: `build`'s own five files of the Paintings gallery (the room's three, its record and `data/props.json`) put into the tree of
40297cd and folded, `npm run measure -- --point <points>`, 1:42:15 to 1:43:47 PM MT for three points and 1:43:48 to 1:48:19 PM MT for nine, for the twelve points whose rows differ from
the measure of rooms-c-33. After: the measure of the six checks on 40297cd (section 7). The two trees differ in J8's files alone.
Where only the triangles differ, by a few tens (`rest`, `office`, `lobby`, `line-court`, `line-north`): whether that is the run's or
J8's is NOT LOOKED INTO. Rows that differ (before to after; one number where it is the same):

| point, setting | draw calls | of them in the shadow map | the frame of two eyes | triangles of one eye | of the frame | programs | textures | megabytes on the card | budget |
|---|---|---|---|---|---|---|---|---|---|
| `court-nw`, Quest setting | 91 to 94 | 26 | 156 to 162 | 333,382 to 333,488 | 508,447 to 508,697 | 47 to 48 | 58 to 59 | 236.6 to 236.7 | under |
| `court-west`, Quest setting | 107 to 110 | 28 | 186 to 192 | 348,772 to 348,878 | 531,643 to 531,893 | 49 | 60 to 61 | 236.7 to 236.8 | under |
| `antiq`, Quest setting | 44 to 49 | 12 to 14 | 76 to 84 | 81,626 to 81,914 | 124,708 to 125,140 | 38 to 39 | 53 to 54 | 220.6 to 220.7 | under |
| `rest`, Quest setting | 56 | 9 | 103 | 101,050 to 101,018 | 176,886 to 176,860 | 40 | 54 | 220.6 | under |
| `paintings`, Quest setting | 74 to 76 | 13 | 135 to 139 | 148,672 to 148,724 | 233,060 to 233,202 | 44 | 60 to 61 | 236.7 to 236.8 | under |
| `office`, Quest setting | 48 | 9 | 87 | 88,724 to 88,686 | 132,322 to 132,246 | 35 | 53 | 220.6 | under |
| `lobby`, Quest setting | 81 | 22 | 140 | 239,266 to 239,228 | 360,383 to 360,345 | 47 | 59 | 236.6 | under |
| `line-court`, Quest setting | 81 | 16 | 146 | 184,638 to 184,562 | 302,120 to 302,006 | 46 | 59 | 236.6 | under |
| `line-north`, Quest setting | 63 | 14 | 112 | 112,650 to 112,656 | 179,744 to 179,756 | 40 | 54 | 220.8 | under |
| `court-nw`, desktop | 107 to 110 | 26 | - | 851,900 to 852,006 | - | 51 to 52 | 75 to 76 | 428.1 to 428.2 | under |
| `court-west`, desktop | 123 to 126 | 28 | - | 867,290 to 867,396 | - | 53 | 77 to 78 | 428.2 to 428.3 | under |
| `antiq`, desktop | 60 to 65 | 12 to 14 | - | 81,642 to 81,930 | - | 42 to 43 | 70 to 71 | 412.1 | under |
| `rest`, desktop | 72 | 9 | - | 237,066 to 237,034 | - | 44 | 71 | 412.1 | under |
| `paintings`, desktop | 90 to 92 | 13 | - | 216,688 to 216,740 | - | 48 | 77 to 78 | 428.2 to 428.3 | under |
| `office`, desktop | 64 | 9 | - | 88,740 to 88,702 | - | 39 | 70 | 412 | under |
| `lobby`, desktop | 97 | 22 | - | 511,284 to 511,246 | - | 51 | 76 | 428.1 | under |
| `line-court`, desktop | 97 | 16 | - | 388,654 to 388,578 | - | 50 | 76 | 428.1 | under |
| `line-north`, desktop | 79 | 14 | - | 175,666 to 175,672 | - | 44 | 71 | 412.3 | under |

- The rows that do not differ in these eight numbers: `hall-corner`, Quest setting; `corridor`, Quest setting; `line-galleries`, Quest setting; `hall-corner`, desktop; `corridor`, desktop; `line-galleries`, desktop.
- WHAT IT COSTS: the leaf is two parts (`frame__wood`, `iron__metal`) and the latch one (`latch__metal`), READ in the two
  files. The rows do not rise by three calls an eye everywhere: by the table, `court-nw` +3 calls an eye, +0 in the shadow map, +6 in the frame of two eyes; `court-west` +3 calls an eye, +0 in the shadow map, +6 in the frame of two eyes; `antiq` +5 calls an eye, +2 in the shadow map, +8 in the frame of two eyes; `paintings` +2 calls an eye, +0 in the shadow map, +4 in the frame of two eyes (Quest setting).
  Why a point rises by more or by fewer than three: NOT LOOKED INTO (the shadow map's calls rise at some points; the
  room's own file no longer holds the east leaf).
- THE HIGHEST FRAME OF TWO EYES on the Quest setting in the 46 rows of the check: 192 of 200, at `court-west`.
- The megabytes on the card are the tool's `textureMB`.

## 7. The six checks
ALL SIX RAN ON 40297cd, once each, 12:41:46 PM MT to 1:21:10 PM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 58 s, ended 12:42:44 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 125 s, ended 12:44:49 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 12:44:51 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed, so that the game reads the records of the Paintings gallery with the line of J8 and of the Plant room with the field `light`; beside it one tracked file stood changed, `out/determinism.json`, the record the first check had just written, which I did not put back between the two halves this time; no tool but `tools/determinism.mjs` names that file, READ by a search of the tree):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 667 s, ended 12:55:58 PM MT; 46 rows, EVERY ROW "under".
  `paintings`, Quest setting: 76 draw calls, of them 13 in the shadow map, the frame of two eyes 139 calls (budget 200) and 233,202 triangles, 148,724 triangles of one eye, 44 programs, 61 textures: "under".
  `line-court`, Quest setting: 81 draw calls, of them 16 in the shadow map, the frame of two eyes 146 calls (budget 200) and 302,006 triangles, 184,562 triangles of one eye, 46 programs, 59 textures: "under".
  `antiq`, Quest setting: 49 draw calls, of them 14 in the shadow map, the frame of two eyes 84 calls (budget 200) and 125,140 triangles, 81,914 triangles of one eye, 39 programs, 54 textures: "under".
  `paintings`, desktop: 92 draw calls, of them 13 in the shadow map, 216,740 triangles of one eye, 48 programs, 78 textures: "under".
  `line-court`, desktop: 97 draw calls, of them 16 in the shadow map, 388,578 triangles of one eye, 50 programs, 76 textures: "under".
  `antiq`, desktop: 65 draw calls, of them 14 in the shadow map, 81,930 triangles of one eye, 43 programs, 71 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 628 s, ended 1:06:26 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 189 and 189, textures 66, the same pictures with and without the loading step: yes, errors 0, the loading step 55,881 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 199 and 199, textures 83, the same pictures with and without the loading step: yes, errors 0, the loading step 38,498 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 884 s, ended 1:21:10 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-33 (on 9c389f2, the same machine, before the merge of build 6ada3e8), calls, shadow calls, triangles, programs, textures and the frame of two eyes in all 46 rows: these rows differ: `court-nw` Quest setting: calls 91 -> 94, triangles 333382 -> 333488, programs 47 -> 48, textures 58 -> 59, frameCalls 156 -> 162, frameTriangles 508447 -> 508697; `court-west` Quest setting: calls 107 -> 110, shadowCalls 29 -> 28, triangles 348740 -> 348878, textures 60 -> 61, frameCalls 185 -> 192, frameTriangles 531587 -> 531893; `hall-corner` Quest setting: calls 62 -> 61, shadowCalls 17 -> 15, triangles 127924 -> 127934, programs 40 -> 41, frameTriangles 194476 -> 194510; `corridor` Quest setting: calls 80 -> 81, triangles 113874 -> 113862, programs 42 -> 43, frameCalls 140 -> 142, frameTriangles 174628 -> 174604; `antiq` Quest setting: calls 44 -> 49, shadowCalls 13 -> 14, triangles 81660 -> 81914, programs 38 -> 39, textures 53 -> 54, frameCalls 75 -> 84, frameTriangles 124754 -> 125140; `rest` Quest setting: triangles 100978 -> 101018, frameTriangles 176778 -> 176860; `paintings` Quest setting: calls 73 -> 76, triangles 148612 -> 148724, textures 60 -> 61, frameCalls 133 -> 139, frameTriangles 232976 -> 233202; `office` Quest setting: triangles 88688 -> 88686, frameTriangles 132250 -> 132246; `lobby` Quest setting: triangles 239194 -> 239228, frameTriangles 360275 -> 360345; `line-galleries` Quest setting: calls 81 -> 82, triangles 196935 -> 196923, programs 52 -> 51, frameCalls 146 -> 148, frameTriangles 314162 -> 314138; `line-court` Quest setting: calls 82 -> 81, shadowCalls 17 -> 16, triangles 184594 -> 184562, frameCalls 147 -> 146, frameTriangles 302040 -> 302006; `line-north` Quest setting: triangles 112614 -> 112656, frameTriangles 179672 -> 179756; `court-nw` desktop: calls 107 -> 110, triangles 851900 -> 852006, programs 51 -> 52, textures 75 -> 76; `court-west` desktop: calls 123 -> 126, shadowCalls 29 -> 28, triangles 867258 -> 867396, textures 77 -> 78; `hall-corner` desktop: calls 78 -> 77, shadowCalls 17 -> 15, triangles 190940 -> 190950, programs 44 -> 45; `corridor` desktop: calls 96 -> 97, triangles 113890 -> 113878, programs 46 -> 47; `antiq` desktop: calls 60 -> 65, shadowCalls 13 -> 14, triangles 81676 -> 81930, programs 42 -> 43, textures 70 -> 71; `rest` desktop: triangles 236994 -> 237034; `paintings` desktop: calls 89 -> 92, triangles 216628 -> 216740, textures 77 -> 78; `office` desktop: triangles 88704 -> 88702; `lobby` desktop: triangles 511212 -> 511246; `line-galleries` desktop: calls 97 -> 98, triangles 463953 -> 463941, programs 56 -> 55; `line-court` desktop: calls 98 -> 97, shadowCalls 17 -> 16, triangles 388610 -> 388578; `line-north` desktop: triangles 175630 -> 175672.

## 8. Decisions
- THE EAST LEAF MOVES, THE WEST STAYS. One leaf and one latch are the two parts the map's words name ("pull it shut, drop
  the latch"); the west leaf is part of the room and costs no draw call.
- OPEN INTO THE ROOM, 50 DEGREES. The builder's pane stands in the wall behind the casement: a leaf that opened outwards
  would go through it. 50 degrees is my choice and is tried against no other angle: the leaf then stands 0.52 m before the
  wall and 0.28 m from the middle of the body where the map stands it (WORKED OUT, section 2).
- THE PULL AT 1.70 m AND THE LATCH AT 1.84 m: over the eye (1.62 m), as the map's words say ("Reach up"). The VR builder's
  own stand-in had its rail at 1.78 m (READ in `src/xr/numbers.js`); my latch's knob is at 1.84 m dropped and 1.89 m up.
  Whether a seated player reaches it: UNKNOWN.
- THE SHARES 2 AND 1, as the VR builder's stand-in has them (READ there: the window ends at 2 of 3, the latch at 3 of 3).
- THE MARK ON THE BOARD UNDER THE WINDOW, at its middle (58.0, 1.18, 39.82): 4 cm under the window's glass, clear of both
  leaves in every state, and not behind the open leaf from the place the map stands the body.
- NO GLASS IN THE LOOSE LEAF (40297cd). My first leaf had a pane. Shut, its half of the window was darker than the west
  half, which has none: on the Quest setting, flashlight off, 101.7 beside 113.7 of 255 (the lower panes, in a picture of the
  night); on desktop 113.5 beside 121.3. Without it: the two halves are 113.7 beside 113.7 (Quest setting) and 121.8 beside 121.3
  (desktop), MEASURED in the same cut of the same view on the tip. The builder's pane stands behind both, so the window has
  glass in every state. I ended my own first run of the six checks for this (during smoke, 12:35 PM MT, by my own hand: it is
  not the end from outside of your mail 415).
- THE BOLT, ITS KEEP AND ITS LEVER ARE GONE: the latch holds the window now, and a second fastening would say otherwise.
- MERGED WITH `build` 6ada3e8 BEFORE THE CHECKS (the brief). The merge is clean. With xr-41 in the tree the headset's check
  could be run.
- `build` MOVED TO e1fe076 WHILE THE CHECKS RAN (fetched 1:48:26 PM MT; it holds rooms-c-33, play-69, night-46, check-130).
  SENT AS IT IS ON 40297cd, by your mails 436 and 443: I have not merged e1fe076 into my branch, since the six checks ran on
  40297cd. `git merge-tree` of the two is clean (exit 0, no file of both sides but the two of the Plant room, which are
  the same). ON TRIAL, in a second work tree and not on my branch (commit a6fa243, thrown away): with the room list folded there,
  `npm run ownthings` says "OWN THINGS PASS" and `npm run parts -- --fault J8` says "PARTS PASS: 16 of 16 checks, seed 3, fault
  J8, the page's own record" on the Quest setting (53 s) and on desktop (80 s), exit 0 each, 1:49 to 1:51 PM MT (MEASURED; the
  check of `build` e1fe076 has one line more than that of 6ada3e8). The six checks are NOT run on that merge.

## 9. Open items
- NEW: THE FRAME OF TWO EYES AT `court-west` IS 192 OF 200 on the Quest setting, 6 of them J8's (section 6): 8 calls are
  left there for whoever comes next. Joining the pull and the keep to the leaf's wood would give back 2 (WORKED OUT, not
  done, not tried); yours to rule.
- NEW: THE LEAF STANDS OPEN, IT DOES NOT BANG (section 2). The map says "A window bangs in the wind". A swing while the fault
  waits needs a field the form does not have; I ask for nothing in the rough pass.
- NEW: THE WINDOW'S LIGHT ON THE FLOOR IS BAKED WITHOUT THE EAST LEAF (section 5): shut, the leaf throws no shadow of its bar
  and stiles into it; open, the light does not change. A cure would be a piece that stands in the bake and not in the file,
  which `room.py` does not have. Not asked for.
- NEW: UNTIL THE FOLD the page does not read the line of J8: the leaf and the latch are left out, the east half of the window
  is empty and the night's own box stands at the fault (the night builder's check shows it, its picture 5: the east half without leaf or bar, a dark box with a green band on the board). REQUEST 1.
- NEW: IN THE DARK THE PULL AND THE LATCH ARE BLACK ON A BLACK STILE (picture 2, lower row): the leaf itself reads against the
  sky, the two small parts only where they stand before the sky. Not cured: no lamp, no glow.
- NEW: A STILL (`npm run still`) leaves a thing of the night out unless it is named: `--things window_leaf@J8=1,window_latch@J8=1`
  (READ in `tools/still.mjs`). Whoever takes a still or a film frame of this window without it sees the east half empty.
- NEW: whether the body can walk through the open leaf: NOT TRIED. READ: `src/game/own.js` names no walking grid and no solid, so I take it that the leaf
  stops nobody; the grid keeps the body 0.3 m off a wall by the rules' note, and the open leaf reaches 0.52 m off it.
- The game's prompt strip lies across the two meeting stiles under the pull from 0.7 m (picture 2); it covers neither the
  pull nor the latch there. From the places of pictures 1 and 3 no prompt is shown (MEASURED: empty in the tool's record;
  WORKED OUT: they are 1.54 m and 1.45 m from the map's wall point of J8, the place of picture 2 0.65 m; the rules' `use` is
  1.3 m, READ in `config/rules.json`).
- Carried, the Paintings gallery: the drinks table (your open list, unchanged); the confessional.
- Carried: the Great Hall (the lens one flat white pane; the skirting's bright strip; the pale smear on camera 2; the Listener
  thin at 6 m), the Service corridor (mail 315; the study of the hanger strokes went with rooms-c-33), the Plant room (the
  lever black for a part of the throw; the red wash at the present strength).

## 10. REQUEST lines
- REQUEST: the Play settings builder, the fold of the Paintings gallery's record into `data/rooms.json` (`node pipeline/rooms.mjs`),
  so that the page reads the line of J8. `npm run parts -- --fault J8` on both settings passes with my local fold (section 3).
  The fold of the Plant room's record (rooms-c-33) is on `build` e1fe076 (READ: its commit ec10508); that ask is closed.
- REQUEST: the VR builder: the note at J8 in `src/xr/numbers.js` (fix.jobs) is out of date: it says the room draws the two leaves "shut and still, with
  their bolt and its lever at 1.61 m" and describes a rail at 1.78 m and a latch that slides. The room now has a leaf that
  turns 50 degrees and a latch that turns 75, and no bolt. Its own check passes on them as they are (section 3); whether the
  row's two slides are still wanted as a fall-back is the VR builder's to say.

## 11. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-34-1-window-leaf-fault-on-half-shut-fixed-quest-flashlight-on.jpg`: the window from the west side along the wall,
   the flashlight on, the Quest setting: the fault on, half shut, shut with the latch up, fixed. Seen at 480 wide: a window with a
   warm round patch of the flashlight on the wall beside it, the leaf open in the first, shut in the last two. At full
   size, part by part: as section 4 says; the picture frame on the left wall is a dark outline; through the window the
   yard's lantern, upper right. Brightened four times: the wall and the skirting come up blue and even, a lighter upright
   field lies on the wall left of the window in all four, the sky is burnt out; nothing appears that the plain picture
   hides. What is wrong: the third and the fourth differ only by the mark's colour to the eye; the latch is too small to
   read from here.
2. `rooms-c-34-2-pull-and-latch-from-0-7-m-quest-flashlight-on-and-off.jpg`: the pull and the latch from 0.7 m, the Quest
   setting, the flashlight on and off: the fault on, the leaf shut with the latch up, fixed. Seen at 480 wide: six cuts of sky behind black bars,
   the game's prompt strip in four of them; the latch and the pull cannot be made out at this size. At full size, part by
   part: as section 4 says; with the flashlight on, its pale round sheen lies on the pane and the stiles are brown wood.
   Brightened four times: with the flashlight off the pull and the latch are still dark blue on dark blue, the pull an
   outline; with it on they are pale. What is wrong: the lower row.
3. `rooms-c-34-3-window-from-1-5-m-flashlight-off-both-settings.jpg`: the window straight on from 1.5 m, the flashlight off,
   both settings: the fault on and fixed. Seen at 480 wide: a pale blue window in a nearly black wall, the leaf open at
   the left in the left pair, the mark red and green. At full size, part by part: as section 4 says; a dark slanted shape
   at the right edge of each (a thing on the wall west of the window; not mine in this piece, NOT LOOKED INTO). Brightened
   four times: the wall is an even blue with grain on desktop and next to none on the Quest setting, the window's two
   shut halves match, the reveal at either side is pale.
4. `rooms-c-34-4-paintings-measure-point-flashlight-off-before-after.jpg`: the measure point, flashlight off, before and
   after, both settings. Seen at 480 wide: a dark blue room, one pale patch of wall in the middle and a
   fainter one on the floor; before and after cannot be told apart by eye. At full size, part by part (each setting cut in
   four): the picture frames are dark outlines on walls a little lighter, the bench and the hung shade are made out, the
   confessional at the right is one flat dark block, over it on the east wall a small shape with a white lower edge and a
   pale upright strip under it (the same before and after), the window's west end a pale strip at the left edge.
   Brightened four times: grain on desktop, next to none on the Quest setting; the window's light lies on the floor as a
   slanted pale field at the foot; nothing appears that the plain picture hides. Most of each frame is dark and none of it
   is black.
