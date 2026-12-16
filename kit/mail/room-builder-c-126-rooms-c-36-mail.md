# rooms-c-36: the Staff room, the wall phone of J2 and its handset, the loose part the fix moves (your mail 455-1; room builder C to the lead), 4:40 PM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Staff room is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means read
in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

THE FIRST THINGS:
- THE STAFF ROOM HAS A WALL PHONE NOW, at the map's wall point of J2 (42.15, 2.2, the west wall). Its back plate, base and
  rest are part of the room (the room's painted metal, no draw call more). ITS HANDSET IS A LOOSE SHAPE OF THE NIGHT
  (`phone_handset`), in the form of rooms-b-38: while E is held it is lifted off the base, up and out toward the head, and
  it goes back on the base when the hand lets go and when the job is done. One commit of work (d161a22) and two merges of
  `build`: 6a7d364 (740816f; your mail 456) and 624d9f7 (c154e95, the tip; your mail 465).
- WHAT RAN WHERE: the six checks, the night builder's checks and the VR builder's check ran on the tip c154e95. The rows
  before and after (the hide H6, the measure point, the twelve points) and my pictures were measured on 740816f, between
  your two mails; 624d9f7 changes no file of `src/game/`, no room and no prop (section 8), and the measure of the six
  checks on c154e95 is laid beside them (section 7).
- THE MEASURE POINT OF THE STAFF ROOM, FLASHLIGHT OFF: the same before and after on both settings: Quest setting mean 22.03 of 255 and 22.03,
  the share over 16 of 255 41.22 and 41.22 in 100; desktop 17.86 and 17.86, 34.74 and 34.74. The phone is not in that view (section 5, picture 4).
- DRAW CALLS: the handset is one part more to draw. At the twelve points, before to after on the same game, the frame of two
  eyes on the Quest setting rises by 2 calls at three: `corridor` 142 to 144, `workshop` 81 to 83, `plant` 83 to 85; at the Staff
  room's own point it stays 74 (the phone is not in that view); `court-west`, the highest of the check, stays 192 of 200.
  In the measure of the six checks on c154e95 every one of the 46 rows is "under" and the highest frame of two eyes is 192 of
  200, at `court-west` (section 6).
- BUILT TWICE, THE SAME BYTES (R220): the room's three files and the prop. No lamp is added, moved or taken away; no light
  and no glow on the phone or the handset.
- THE NIGHT BUILDER'S CHECKS, on the tip with my fold: `npm run ownthings`: "OWN THINGS PASS"; `npm run parts -- --fault J2`: "PARTS PASS: 16 of 16 checks, seed 6, fault J2, the page's own record" on both settings (section 3).
- THE VR BUILDER'S CHECK OF A FIX BY HAND, J2 alone, on the tip with my fold (its tool, run, not edited): "XRFIX PASS", "2 of 2 lines passed, 0 failed, of the table only J2". THE HAND TAKES THE VR BUILDER'S OWN PLAIN HANDSET, NOT MINE: its handset hangs 12.4 cm before mine and is carried to the ear; mine stays on the wall behind it and is lifted there by the night's count. Two handsets are drawn (REQUEST 2)
  (section 3).
- THE ROWS OF THE HIDE OF THE ROOM (H6, the staff locker): no row falls. `hides`: H6, the view as left, 15.18 in 100 (desktop) and 17.81 (Quest
  setting), PASS, the same before and after. `hidesee`: "PLAY FAIL: 6 pass, 1 fail" on both settings, before and after
  alike; the one FAIL is H6-6m, the Statue at 6 m, 5 squares by 20.5 (desktop) and 6 by 21 (Quest setting), the same before
  and after (your row of mail 455-4; I hold an older ruling of yours on it, section 9); the Statue at 3 m 116 by 22.2 to 116
  by 22.3 and 123 by 25 to 123 by 25.1. No line of the stop rule of mail 260 (section 5).
- BLACK ON DARK, FLASHLIGHT OFF: from the map's place for the job (0.75 m before the map's wall point) the wall beside the phone
  reads 14.1 to 14.6 of 255, the back plate 7.3 to 9.0 and the handset 5.5 to 6.9. The plate is made out as a darker
  rectangle; the handset on it is not made out without brightening the picture. What is seen there is the night's mark. It stands for the rough pass and goes on the list for the quality rounds,
  as you say in mail 455 (section 4, pictures 1 to 3).
No ruling is needed for the bundle to go in. Three things you may want to rule on are in section 9: the handset is lifted
over the whole count and has no stage of listening; what the VR builder's check says of the two handsets in the headset;
the flashlight's beam from the map's place for the job falls beside the phone.
ONE RULING IS ASKED FOR YOUR MAIL 455-4 (it says: "If you hold an older ruling of mine on one of these four rows, say so and
leave that row"): I HOLD ONE ON THREE OF THE FOUR, H4-6m, H5-6m and H6-6m (section 9, the last item but three); none names
H19-6m. I will measure the four rows on the newest `build` by my own count and send the numbers; I leave H4, H5 and H6
unless you lift those rulings, and take H19 as 455-4 says.

## 1. What is sent
- Bundle `rooms-c-36.bundle`: 817,525 bytes, sha256 669582778b8d0139e91f7645bd1053831d55dfb5ff8bbdd135d7bcc30e9c6143; `git bundle verify` says it is okay; it holds `624d9f7..team/rooms-c`, tip c154e95, and needs 624d9f7.
- Commits not on `build` (`build` was fetched at 4:38:54 PM MT and stood at 854d039, one commit past 624d9f7):
  `9b15c15` (on 40297cd and e1fe076): Merge origin/build (e1fe076) into team/rooms-c before rooms-c-35
  `d161a22` (on 9b15c15): Staff room: the wall phone of the fault J2 and its handset, a loose part the fix moves
  `740816f` (on d161a22 and 6a7d364): Merge origin/build (6a7d364) into team/rooms-c before rooms-c-36
  `c154e95` (on 740816f and 624d9f7): Merge origin/build (624d9f7) into team/rooms-c before rooms-c-36
  d161a22 is the work, the one commit that changes a file. 9b15c15 is the merge of `build` e1fe076 that I made before
  rooms-c-35 (a merge alone; rooms-c-35 went without a bundle, so it is not on `build` yet). 740816f is the merge of `build`
  6a7d364 (your mail 456) and c154e95 the merge of `build` 624d9f7 (your mail 465); all three clean, the trailer once in
  each of the four.
- The change of the commit of work (7 files; MEASURED by `git diff --numstat 624d9f7..team/rooms-c`: these 7 and no other):
  `pipeline/blender/rooms/staff.py` (blob a7ce7e81): the numbers of the phone at the head of the file, `OWN_THINGS` (the line
  of J2), `phone_handset`, `LOOSE`, and at the end of `pieces(R)` the three blocks of the phone that stay. 64 lines in, none out.
  `data/rooms/staff.json`: `own_things`, the bytes and hashes of the three files; written by the build. 37 lines in, 8 out.
  `public/rooms/staff.glb`, `staff_light.exr`, `staff_air.exr`: built again.
  `public/props/phone_handset.glb`: new.
  `data/props.json`: the one entry `phone_handset`, written by the build: 47 lines in, none out; no other entry changes.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room staff --bake 512
  --bake-samples 64`, then `-- --room staff --props 1`; Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192, the same blob on
  `build` 624d9f7). The room built four times in all (38.4 s and 38.4 s for the first try, with the mark over the base; 37.7 s and 37.7 s
  for the try that is sent), the props four times (0.6 to 0.7 s):

| file | bytes | sha256, first 16 | second build | before (on `build` 6a7d364 and 624d9f7) |
|---|---|---|---|---|
| public/rooms/staff.glb | 126,996 | 72d2998dbf39aefc | the same bytes | 124,416, 8923de26d8072fa8 |
| public/rooms/staff_light.exr | 791,046 | c3bd3152ae8902e9 | the same bytes | 790,498, 54eddbf117186457 |
| public/rooms/staff_air.exr | 11,284 | 849efde91aaf5d23 | the same bytes | 11,286, bff8bb7beed6a796 |
| public/props/phone_handset.glb | 3,508 | 62d95c75fc3e761f | the same bytes | new (part `handset__metal`) |

The four files in the tip c154e95 have these hashes (MEASURED now by `git show`). The two merges change none of my 7 files.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What is built (READ in `staff.py`; where the night has the handset MEASURED in a night, section 4)
- WHERE: the map names no phone and no furniture for J2, only the fault's point on the west wall (42.15, 2.2), between the
  kitchenette and the door D8, and the place of the body before it (42.9, 2.2). The file asserts both against the map.
- IN THE ROOM'S FILE, never moving, three blocks in `metal`, the last pieces of `pieces(R)` so that every piece before them
  wears its scan where it wore it: a back plate 18 cm wide and 36 cm high (1.08 to 1.44 m over the floor), 1.2 cm thick; on
  it a base 7 cm wide (1.17 to 1.41 m), its front 5 cm off the wall; and a small rest under the ear end of the handset.
- LOOSE, `phone_handset`: one part, `handset__metal`: a bar for the hand (3.2 cm across, 2.3 cm deep) and a block at each
  end (the ear end above, the mouth end below); 5 cm across, 20 cm long, 4.5 cm deep in all, as the VR builder's row has
  its handset (READ in `src/xr/numbers.js`, J2: `size` 0.05, 0.2, 0.045). Hung up, its middle is 1.30 m over the floor (the
  row: `height` 1.3) and 7.6 cm off the wall (the row: `off` 0.2, on the front of the night's box that stood there).
- HOW IT MOVES: a `turn` about a level line along the wall, 25 cm before the handset and 10 cm under its middle (the shape's
  own x through its origin; the place of the shape is 42.476, 1.20 m up, 2.2, turned 90 degrees so that its own z points
  east into the room). From 0 (hung up) to 45 degrees: WORKED OUT, at 45 the middle of the handset is 14.4 cm further from
  the wall and 14.7 cm higher (22.0 cm off the wall, 1.447 m up), and its ear end leans out into the room.
- THE LINE OF J2 in `own_things`: `tell` 42.162, 1.12, 2.2 (the night's red mark, flat on the back plate under the base),
  `face` 1, 0 (the wall faces east, into the room), and `move`, one part: `phone_handset`, `turn` about `x` from 0 to 45,
  `back` true, `grip` 0, 0.1, -0.25 (the middle of the handset).
- WHAT `back` DOES (READ in `src/game/things.js` and `own.js`, the same files on `build` 6a7d364 and 624d9f7): such a part stands at `from` while the
  fault waits, follows the count of the work while the hand is at the work, and goes back to `from` when the hand lets go
  and when the job is done. So the phone is whole and hung up in every state but the one where the key is held.
- WHAT THE FORM CANNOT SHOW (STATED in the file's head): no stage of listening. The map's words are "Lift the handset,
  listen, hang up" in 4 s; the VR builder's row lifts in the first second, holds two and hangs up in the last (READ:
  `lift` 0.25, `back` 0.75). In the form a part has one `turn` between two ends: mine is lifted evenly over the 4 s (22.5
  degrees at 2 s, 33.75 at 3 s; MEASURED, section 4) and is back on the base the moment the job is done. Section 9.
- NOT BUILT: no cord, no dial, no keypad, no bell, no lamp. The ringing is the night's sound. I shaped no noise maker,
  switch plate, lamp fitting or camera body.

## 3. The checks of the parts (MEASURED on the tip c154e95, `data/rooms.json` folded in my clone only)
- `npm run ownthings` (the night builder's): last line "OWN THINGS PASS", exit 0.
- `npm run parts -- --fault J2 --tier <setting>` (the night builder's, `tools/parts.mjs`), exit 0 on both:
  Quest setting: last line "PARTS PASS: 16 of 16 checks, seed 6, fault J2, the page's own record, 1.2 min."; its 16 lines of record all `"ok": true`.
  desktop: last line "PARTS PASS: 16 of 16 checks, seed 6, fault J2, the page's own record, 1.7 min."; its 16 lines of record all `"ok": true`.
  What its lines say of J2 (READ in the two logs, the same on both settings): the room's line is one the night takes, none
  refused; the page leaves J2 to the room and tells of the one grip `phone_handset@J2`; at the title, in the night before the
  fault, and when the fault starts the handset stands at `from`, hung up, its grip at 42.226, 1.3, 2.2 (so the middle of the
  handset is 7.6 cm off the wall's face and 1.30 m over the floor: MEASURED by the check), and the night's box of the fault is
  left out; the words are "E, held: Lift the handset, listen, hang up (4.0 s)"; while the key was held the handset went as far
  as 0.625 of its way on the Quest setting and 0.5 on desktop (`mostIn`); held for 0.625 of the fix (Quest setting) and for
  0.5 (desktop) and let go, it is hung up again; fixed, it is hung up; the page gave no error.
  Its last check but one, "with the record taken off no grip is told of, the part is left out and the night's box stands
  again": ok. That is the game as it is on `build` until the fold (section 9).
- THE SAME THREE on 740816f (my tip before the merge of 624d9f7, with my fold): the same last lines, 16 of 16 on both.

- `node tools/xrfix.mjs --only J2 --width 1600 --height 800 --shot <a file> --tell` (the VR builder's check of a fix done by the hand on
  the emulated Meta Quest 3; run as it is on `build` 624d9f7, not edited; exit 0, 1,096 s, ended 4:03:14 PM MT): last line
  "XRFIX PASS"; the line before it "2 of 2 lines passed, 0 failed, of the table only J2 (iwer 2.9.2, Meta Quest 3; commit c154e95; 1095 s)".
  Its first line of J2 (READ in the log; the numbers are the tool's): PASS; "the left grip takes the handset to the ear,
  holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s
  for this fault"; "the stages in which the hand's doing counted, in their order: lift, listen, back"; "the hand came
  within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its
  hook"; "after the fix the handset is on its hook". Its second line: PASS, "the fix stops when the hand lets go, or does
  not do what the count is at". Its MEASURE line: "the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y),
  1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m".
- WHAT THAT MEANS FOR MY PART. The handset of that check is THE VR BUILDER'S OWN PLAIN ONE, not mine: it hangs at x 42.35,
  0.2 m off the wall (the row's `off`), where mine hangs at x 42.226 (MEASURED by the night builder's check, above): 12.4 cm
  before mine, at the same height and the same place along the wall. READ in `src/xr/fix.js` on 624d9f7: the hand takes the
  night's parts where the row's kinds are a lever or a button, or where the row is "wide"; "A fault whose row has a wheel
  or a handset, and a `slide` longer than that, are not taken this way: the row stays." So in the headset BOTH ARE DRAWN:
  the VR builder's handset goes with the hand to the ear, in three stages (lift, listen, back), and mine stays at the wall
  and is turned up to 45 degrees by the night as the count runs, with no hand on it.
- ITS PICTURE (`out/work/j2/tip/xr/x-J2.jpg`, both eyes side by side, 0.25 s worked; not sent: four pictures a mail). I see:
  the left glove holding a plain yellow block before the wall, larger in the picture than my handset behind it; behind it,
  in the flashlight's disc, my plate with my handset hung on it and the red mark at its foot; the words "Lift the handset,
  listen, hang up (3.8 s)" over it. In the headset's picture the beam lies on the phone. That the yellow block is the VR
  builder's handset: I TAKE IT SO from the tool's line; its colour and size are theirs.
  What this cannot know is said in the tool's head: whether a real hand finds the piece on a Quest 3 is UNKNOWN.

## 4. What I see (pictures 1 to 3; MEASURED: a scratch tool of mine, `out/work/jx/throw.mjs`, not in `tools/` and not committed)
The tool is made after the night builder's `tools/parts.mjs`: a night of the game, seed 6, J2 broken, the body put at the
map's place for the job (42.9, 2.2), the eye turned to the map's wall point at 1.30 m, the key E held with the clock let on
a step at a time, pictures with the fault on, with the key held at 8 and at 12 of the 16 steps (2 s and 3 s of the 4), and
fixed, the flashlight on and off, on both settings: pictures of 960 by 540, no page error. On 740816f (my tip before the merge of 624d9f7) with my fold, 3:27 to 3:37 PM MT.
- FROM THE MAP'S PLACE FOR THE JOB, FLASHLIGHT ON (pictures 1 and 2, left column; the body 0.75 m before the map's wall point). The phone
  is a grey plate, wider at its head than at its foot in the picture (the eye is above it), with the handset a dark upright
  bar on it and the night's mark a red bar across its foot. THE BEAM'S BRIGHT DISC LIES TO THE RIGHT OF THE PHONE AND
  BELOW IT: the plate's right half is lit and its left half is in the beam's edge, so that the handset is a dark shape and
  not a lit one. E held 2 s: the handset stands higher and its head is over the plate's top edge. E held 3 s: higher again,
  its head well over the plate. Fixed: the handset is back where it was in the first, the mark is green. That the handset
  LEANS OUT toward the eye is not told from this place (it comes straight at the eye); what is told is that it rises.
- THE SAME, FLASHLIGHT OFF (right column). A dark upright rectangle on a wall that is a little lighter; the mark red, then
  green; the game's prompt. THE HANDSET IS NOT MADE OUT at the size of the picture. MEASURED in the pictures of 960 by 540,
  the fault on and fixed, both settings: the wall beside the plate 14.1 to 14.6 of 255 (left of it) and 13.7 to 14.2 (right
  of it), the plate beside the handset 7.3 to 7.4 (Quest setting) and 8.1 to 9.0 (desktop), the handset 5.6 (Quest
  setting) and 5.5 to 6.9 (desktop). Brightened four times the handset is a darker bar on the plate, and with E held its
  head is a darker block over the plate's top edge. Not cured: no lamp, no glow (your mail 455).
- THE MARK IS THE NIGHT'S (the room gives its place alone): while the fault is on it is red, a dark red in some pictures and
  a bright red-orange in others (I take it that it blinks; the night's, NOT LOOKED INTO); fixed, a green. With the
  flashlight off the mark and the game's prompt are the brightest things in the view (the brightest pixel of each picture
  210.3 to 211.9 of 255).
- NEARER, IN STILLS, NO FAULT ON (picture 3). From 1.6 m straight before the phone, flashlight on: THE PLATE, THE BASE AND
  THE HANDSET ARE ONE PALE TONE; the handset is told only by thin black lines of shadow at its head and by two small black
  squares lower down; a thin rust streak of the metal's scan runs from the plate's top edge. From 1.8 m from the south-east,
  flashlight on: the phone reads as blocks, a plate with a stepped body before it, the ear end and the rest standing out;
  right of it the corner of the room and a dark low cabinet. Flashlight off, front: a dark rectangle; brightened
  four times the handset is an upright bar with a block at each end, darker than the plate. Flashlight off, side: a dark
  stepped shape. In the stills too the beam's middle lies right of the picture's middle and under it.
- No pixel at 0, 0, 0 in any of the 16 night pictures and the 8 stills the three sheets are made of (MEASURED). Pixels with
  a channel at 255: in the night pictures the mark's and the beam's (none in 4 of the 16), in the two front stills with the
  flashlight on the beam's middle (8,566 and 6,581 of 1,440,000), none in the other six stills.

## 5. The room stays dark (mail 262, d): the measure point and the rows of the hide H6
All of this section on 740816f, with the tools of `build` 6a7d364. 624d9f7 changes `tools/play.mjs` and `tools/play-lib.mjs`
in the count of rows "NOT COUNTED" alone (READ in `git diff 740816f c154e95`); NOT RUN AGAIN on c154e95.
- THE MEASURE POINT (picture 4; MEASURED: `npm run still -- --take spot --eye 42.8,1.62,1.4 --aim 49,1.2,10 --tier <setting>
  --torch 0 --w 1600 --h 900`, before with the files of the Staff room and `data/props.json` of `build` 6a7d364 in the tree
  of 740816f and the handset's file put aside, after on 740816f with `--things phone_handset@J2=1`; my fold both times).
  WORKED OUT: the phone is not in this picture; from the eye it lies 75 degrees off the way the eye looks.
- THE ROWS OF THE HIDE (MEASURED; `npm run play -- --only hides|hidesee --who H6 --shots`, before and after as above, on the
  same merged game; before 2:51 to 3:07 PM MT, after 3:07 to 3:24 PM MT). The row that makes up each count and is not in the
  tables is the check's own row `errors` (the page gave no error): PASS in all eight runs:

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H6, 6 m | 5 by 20.5, FAIL | 5 by 20.5, FAIL |
| desktop H6, 3 m | 116 by 22.2, PASS | 116 by 22.3, PASS |
| desktop H6-lamplighter, 6 m | 22 by 40.1, PASS | 22 by 40.1, PASS |
| desktop H6-lamplighter, 3 m | 81 by 52.4, PASS | 81 by 52.4, PASS |
| desktop H6-listener, 6 m | 13 by 39.3, PASS | 13 by 39.3, PASS |
| desktop H6-listener, 3 m | 180 by 27.2, PASS | 180 by 27.2, PASS |
| desktop last line | `PLAY FAIL: 6 pass, 1 fail` | `PLAY FAIL: 6 pass, 1 fail` |
| quest H6, 6 m | 6 by 21, FAIL | 6 by 21, FAIL |
| quest H6, 3 m | 123 by 25, PASS | 123 by 25.1, PASS |
| quest H6-lamplighter, 6 m | 29 by 32.1, PASS | 29 by 32.1, PASS |
| quest H6-lamplighter, 3 m | 108 by 40.9, PASS | 108 by 40.9, PASS |
| quest H6-listener, 6 m | 21 by 31.1, PASS | 21 by 31.1, PASS |
| quest H6-listener, 3 m | 207 by 27.7, PASS | 207 by 27.7, PASS |
| quest last line | `PLAY FAIL: 6 pass, 1 fail` | `PLAY FAIL: 6 pass, 1 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H6 | 15.18 / 0.01 PASS | 15.18 / 0.01 PASS |
| desktop last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |
| quest H6 | 17.81 / 0.01 PASS | 17.81 / 0.01 PASS |
| quest last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H6, 3 m: before 116 by 22.2, after 116 by 22.3; quest H6, 3 m: before 123 by 25, after 123 by 25.1
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 22.034 -> 22.034 | 41.22 -> 41.22 | 7.80 -> 7.80 | 96.06 -> 96.06 | 0 -> 0 | 224 (187, 37) | 74 -> 75 | 232081 -> 232173 |
| desktop | 17.861 -> 17.861 | 34.74 -> 34.74 | 4.87 -> 4.87 | 75.26 -> 75.26 | 0 -> 0 | 120 (111, 9) | 90 -> 91 | 232097 -> 232189 |

## 6. Draw calls (MEASURED; `npm run measure -- --point <the twelve>`, before and after on the same merged game, 740816f)
Before: the Staff room's five files of `build` 6a7d364 (the room's three, its record and `data/props.json`) and `staff.py` put
into the tree of 740816f, the handset's file put aside, folded; after: the files of the tip; `npm run measure -- --point
<the twelve>`, 24 rows each. The two trees differ in J2's files alone. All 24 rows "under" before and after.

### the twelve points, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 24 rows each)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| court-nw, quest | under -> under | 94 | 26 | 162 | 333488 | 508697 | 48 | 59 | 131 -> 132 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| court-west, quest | under -> under | 110 | 28 | 192 | 348878 | 531893 | 49 | 61 | 136 -> 137 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| hall-corner, quest | under -> under | 61 | 15 | 107 | 127934 | 194510 | 41 | 56 | 122 -> 123 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| corridor, quest | under -> under | 81 -> 82 | 20 | 142 -> 144 | 113862 -> 113954 | 174604 -> 174758 | 43 | 55 -> 56 | 121 -> 122 | trianglesWhole 310501 -> 310593; shadowTriangles 53120 -> 53150; texturesCounted 53 -> 54; texturesWhole 68 -> 69 |
| antiq, quest | under -> under | 49 | 14 | 84 | 81914 | 125140 | 39 | 54 | 123 -> 124 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| paintings, quest | under -> under | 76 | 13 | 139 | 148724 | 233202 | 44 | 61 | 131 -> 132 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| staff, quest | under -> under | 43 | 12 | 74 | 71006 -> 71066 | 108614 -> 108704 | 36 | 53 | 117 -> 118 | trianglesWhole 310501 -> 310593; shadowTriangles 33398 -> 33428; texturesWhole 68 -> 69 |
| storage, quest | under -> under | 56 | 17 | 95 | 79044 | 121006 | 41 | 52 | 117 -> 118 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| workshop, quest | under -> under | 47 -> 48 | 13 | 81 -> 83 | 72204 -> 72296 | 110520 -> 110674 | 38 -> 39 | 52 -> 53 | 117 -> 118 | trianglesWhole 310501 -> 310593; shadowTriangles 33888 -> 33918; texturesCounted 50 -> 51; texturesWhole 68 -> 69 |
| plant, quest | under -> under | 48 -> 49 | 13 | 83 -> 85 | 68300 -> 68392 | 105056 -> 105210 | 41 | 53 -> 54 | 117 -> 118 | trianglesWhole 310501 -> 310593; shadowTriangles 31544 -> 31574; texturesCounted 51 -> 52; texturesWhole 68 -> 69 |
| line-galleries, quest | under -> under | 82 | 16 | 148 | 196923 | 314138 | 51 | 59 | 132 -> 133 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| line-north, quest | under -> under | 63 | 14 | 112 | 112656 | 179756 | 40 | 54 | 120 -> 121 | trianglesWhole 310501 -> 310593; texturesWhole 68 -> 69 |
| court-nw, desktop | under -> under | 110 | 26 | - | 852006 | - | 52 | 76 | 140 -> 141 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| court-west, desktop | under -> under | 126 | 28 | - | 867396 | - | 53 | 78 | 145 -> 146 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| hall-corner, desktop | under -> under | 77 | 15 | - | 190950 | - | 45 | 73 | 124 -> 125 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| corridor, desktop | under -> under | 97 -> 98 | 20 | - | 113878 -> 113970 | - | 47 | 72 -> 73 | 122 -> 123 | trianglesWhole 995498 -> 995590; shadowTriangles 53120 -> 53150; texturesCounted 70 -> 71; texturesWhole 86 -> 87 |
| antiq, desktop | under -> under | 65 | 14 | - | 81930 | - | 43 | 71 | 124 -> 125 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| paintings, desktop | under -> under | 92 | 13 | - | 216740 | - | 48 | 78 | 133 -> 134 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| staff, desktop | under -> under | 59 | 12 | - | 71022 -> 71082 | - | 40 | 70 | 118 -> 119 | trianglesWhole 995498 -> 995590; shadowTriangles 33398 -> 33428; texturesWhole 86 -> 87 |
| storage, desktop | under -> under | 72 | 17 | - | 79060 | - | 45 | 69 | 118 -> 119 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| workshop, desktop | under -> under | 63 -> 64 | 13 | - | 72220 -> 72312 | - | 42 -> 43 | 69 -> 70 | 118 -> 119 | trianglesWhole 995498 -> 995590; shadowTriangles 33888 -> 33918; texturesCounted 67 -> 68; texturesWhole 86 -> 87 |
| plant, desktop | under -> under | 64 -> 65 | 13 | - | 68316 -> 68408 | - | 45 | 70 -> 71 | 118 -> 119 | trianglesWhole 995498 -> 995590; shadowTriangles 31544 -> 31574; texturesCounted 68 -> 69; texturesWhole 86 -> 87 |
| line-galleries, desktop | under -> under | 98 | 16 | - | 463941 | - | 55 | 76 | 137 -> 138 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |
| line-north, desktop | under -> under | 79 | 14 | - | 175672 | - | 44 | 71 | 122 -> 123 | trianglesWhole 995498 -> 995590; texturesWhole 86 -> 87 |

- WHAT IT COSTS: one part (`handset__metal`), READ in the file: one draw call an eye where it is drawn, two in the frame of
  two eyes, no call more in the shadow map; the plate, the base and the rest are in the room's metal and add no call (the room's
  point: 43 calls before and after, 60 triangles more). Why `corridor`, `workshop` and `plant` draw the handset and the
  Staff room's own point does not: NOT LOOKED INTO (I take it that the handset lies in those views behind the walls and is
  drawn for the box it has; the Staff room's point looks away from it).
- `geometries` rises by 1 at every point and `texturesWhole` by 1: the handset's.
- THE HIGHEST FRAME OF TWO EYES on the Quest setting in the 46 rows of the check on c154e95: 192 of 200, at `court-west` (section 7).

## 7. The six checks
ALL SIX RAN ON c154e95, once each, 3:38:58 PM MT to 4:38:43 PM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 58 s, ended 3:39:56 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 3:42:00 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 3:42:01 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; the page then reads the Staff room's line of J2 and shows the handset; without the fold the night's box stands there; the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 645 s, ended 4:13:59 PM MT; 46 rows, EVERY ROW "under".
  `staff`, Quest setting: 43 draw calls, of them 12 in the shadow map, the frame of two eyes 74 calls (budget 200) and 108,704 triangles, 71,066 triangles of one eye, 36 programs, 53 textures: "under".
  `corridor`, Quest setting: 82 draw calls, of them 20 in the shadow map, the frame of two eyes 144 calls (budget 200) and 174,758 triangles, 113,954 triangles of one eye, 43 programs, 56 textures: "under".
  `workshop`, Quest setting: 48 draw calls, of them 13 in the shadow map, the frame of two eyes 83 calls (budget 200) and 110,674 triangles, 72,296 triangles of one eye, 39 programs, 53 textures: "under".
  `staff`, desktop: 59 draw calls, of them 12 in the shadow map, 71,082 triangles of one eye, 40 programs, 70 textures: "under".
  `corridor`, desktop: 98 draw calls, of them 20 in the shadow map, 113,970 triangles of one eye, 47 programs, 73 textures: "under".
  `workshop`, desktop: 64 draw calls, of them 13 in the shadow map, 72,312 triangles of one eye, 43 programs, 70 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 609 s, ended 4:24:08 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 190 and 190, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 54,431 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 200 and 200, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 35,865 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 875 s, ended 4:38:43 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against my measure of the twelve points on 740816f, after (section 6), calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 24 rows that both hold (22 rows of the check have no row there): THE SAME IN EVERY ROW.

## 8. Decisions
- A PHONE ON THE WALL, AT THE MAP'S POINT. The map gives the fault a point on the wall and nothing to stand a phone on; the
  VR builder's row hangs its handset on the front of the night's box there. A wall phone needs no furniture and puts the
  handset at the height of that row (1.30 m).
- THE HANDSET ALONE IS LOOSE. The plate, the base and the rest are the room's metal: no part more to draw for them.
- A TURN, NOT A SLIDE: a lifted handset comes up and out toward the head. The line it turns about (25 cm out, 10 cm down),
  and the 45 degrees, are my choice, tried against no other; the handset then clears the base and the rest at every angle
  between (WORKED OUT from the numbers of the file, and seen in the pictures of the throw).
- `back` TRUE, `from` HUNG UP. A phone that rings hangs on its hook; lifted is the state of the work only. With `from` and
  `to` the other way about the handset would hang beside the phone for as long as the fault waits.
- THE MARK UNDER THE BASE (42.162, 1.12, 2.2). My first try had it over the base (1.445 m): from the map's place for the job
  the lifted handset stood before it. Built again with the mark under the base; the two builds of that try are the ones sent.
- MERGED WITH `build` 6a7d364 (your mail 456), THEN WITH 624d9f7 (your mail 465). Both merges are clean. The rows I had
  begun on d161a22 before mail 456 are void and are not used. Mail 465 came while the long checks ran on 740816f: I ended
  them by my own hand at 3:38:32 PM MT, merged, and ran the six checks, the night builder's checks and the VR builder's
  check on c154e95. The rows before and after were NOT run again: 624d9f7 against 6a7d364 changes `data/rooms.json` (the
  fold of the Paintings gallery, which my local fold held already), `src/xr/fix.js`, `src/xr/numbers.js`, `tools/play.mjs`,
  `tools/play-lib.mjs`, `tools/play-buttons.mjs`, `tools/play-leaves.mjs`, `tools/xrfix.mjs`, `out/play.json`, `kit/` and
  `deliver/` (MEASURED: `git diff --name-only 740816f c154e95`); none of them is a room, a prop, a light or a file of
  `src/game/`.
- `build` MOVED WHILE THE CHECKS RAN: 854d039 (Records rec190, committed 3:39:04 PM MT), one commit past 624d9f7. It changes 28 files, 24 under `kit/` and 4 under `deliver/`, and no other (MEASURED: `git diff --name-only 624d9f7 origin/build`). I send the piece as it is on c154e95 (your mails 436 and 443) and did not merge again: the six checks ran on c154e95. `git merge-tree --write-tree team/rooms-c origin/build` exits 0: the merge is clean.

## 9. Open items
- NEW: NO STAGE OF LISTENING (section 2). The handset rises evenly while E is held and hangs up by itself. Lift, hold and
  hang up as three stages would need a part with more than two ends, or three parts; the form has neither. Not asked for
  in the rough pass; yours to rule whether it goes to the night builder.
- NEW: IN THE HEADSET TWO HANDSETS (READ in `src/xr/fix.js` on 624d9f7: a row with a handset "stays"; section 3 says what the
  VR builder's check did). The VR builder's plain handset hangs 0.2 m off the wall, mine 0.076 m. REQUEST 2.
- NEW: THE BEAM OF THE FLASHLIGHT, from the map's place for the job with the eye on the phone, falls beside the phone
  (pictures 1 and 2): MEASURED in the picture of 960 by 540 with the fault fixed, the pixels over 200 of 255 have
  their middle at 561, 344 (Quest setting) and 559, 344 (desktop), 81 and 79 pixels right of the picture's middle and 74
  under it; the disc over 150 of 255 begins at x 455, and the plate spans about x 438 to 522. So the left part of the phone,
  where the handset hangs, is in the beam's edge: the plate left of the handset reads 30.6 and 33.3 of 255, the plate right
  of it 71.2 and 74.2, the wall right of the phone 165.9 and 163.4. A player who turns the eye a little to the left has the
  phone in the disc; NOT TRIED in a picture. The flashlight is the game's; I ask for nothing.
- NEW: BLACK ON DARK WITH THE FLASHLIGHT OFF (pictures 1 to 3; your mail 455: it stands for the rough pass and goes on the
  list for the quality rounds). Not cured: no lamp, no glow.
- NEW: UNTIL THE FOLD the page does not read the line of J2: the handset is left out and the night's own box stands at the
  fault, over my plate and base (WORKED OUT: the box is 0.34 m wide and 0.44 m high, 1.03 to 1.47 m up, its front 0.17 m
  off the wall; my plate is 0.18 m wide, 1.08 to 1.44 m up, and the base ends 0.05 m off the wall: all of it is inside the
  box). REQUEST 1.
- NEW: A STILL (`npm run still`) leaves the handset out unless it is named: `--things phone_handset@J2=1`.
- NEW: no cord, no dial (section 2). For the quality rounds.
- FOR YOUR MAIL 455-4, THE OLDER RULINGS I HOLD ON ITS FOUR ROWS (READ in your mails as I saved them):
  H5-6m and H4-6m: your mail of 1:29 AM MT, Dec 14: "The Statue at 6 m from H5 and from H4 goes to the quality round, not
  to you now." And mail 322, point 2: "H4-6m and H5-6m (the Statue at 6 m) failed before, stand exactly as before, and stay
  recorded and not cured in the rough pass."
  H6-6m: your mail of 3:27 AM MT, Dec 14, point 2: "The Statue at 6 m from H6 joins the open item on the stand-ins at 6 m:
  recorded, not cured in the rough pass, work for the quality rounds and for the real creatures of Phase 4, as the rows of
  H4 and H18 at 6 m."
  H19-6m: no ruling of yours names it (mail 262, point f, "6 m is recorded and not cured in the rough pass", speaks of the
  rows behind the doors). I take it as not ruled.
  So by the last words of 455-4: after J3 and J4 I measure the four on the newest `build` and send the numbers (H6-6m
  today, on 740816f: 5 squares by 20.5 on desktop, 6 by 21 on the Quest setting, section 5); I leave H4-6m, H5-6m and H6-6m
  as they are and cure H19-6m in the room if it still fails; then 465-1 (the doorway D6 seen from the dock) and 464-1 (the
  row behind the fire door D3). If you lift the three rulings, I cure those rows a room a bundle as 455-4 says.
- Carried, the Paintings gallery: the drinks table (your open list, unchanged); the confessional; the leaf stands and does
  not bang; the window's light on the floor baked without the east leaf; the pull and the latch black in the dark; whether
  the body walks through the open leaf, not tried; a still needs `--things`.
- Carried: the join of the leaf's iron into its wood (your mail 455: kept in my clone, nothing of it sent; `court-west`
  stays at 192 of 200).
- Carried: the Great Hall (the lens one flat white pane; the skirting's bright strip; the pale smear on camera 2; the Listener
  thin at 6 m), the Service corridor (mail 315), the Plant room (the lever black for a part of the throw; the red wash at
  the present strength).

## 10. REQUEST lines
- REQUEST 1: the Play settings builder: the fold of the Staff room's record into `data/rooms.json` (`node pipeline/rooms.mjs`),
  so that the page reads the line of J2 (`own_things`: `tell`, `face`, `move` with the one part `phone_handset`). `npm run
  parts -- --fault J2` on both settings and `npm run ownthings` pass with my local fold (section 3).
- REQUEST 2: the VR builder: J2 in the headset draws two handsets since this piece (section 3; the VR builder's check passes as it is). The
  room's is the loose shape `phone_handset` (the night's body `phone_handset@J2`): one part, 0.05 by 0.20 by 0.045 m as the
  row's `size`; hung up its middle is at 42.226, 1.30, 2.2 (the row: `off` 0.2, so 42.35; `height` 1.3, the same); the
  record moves it by a `turn` about `x` from 0 to 45 degrees, `back` true, `grip` 0, 0.1, -0.25 (the handset's middle, 0.27 m
  from the line it turns about), evenly over the 4 s, where the row has `lift` 0.25 and `back` 0.75. Whether the hand
  carries the room's body in place of the plain one, or the room's body is hidden while the plain one is drawn, is theirs
  to say. I change nothing of mine without your word.

## 11. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-36-1-wall-phone-from-the-place-of-the-job-quest-flashlight-on-and-off.jpg` (1,600 by 1,926): the Quest setting; four
   rows (the fault on; E held 2 s; E held 3 s; fixed), the flashlight on at the left and off at the right. The right
   pictures of rows 2 and 3 are taken one step of the clock later than the left ones (2.25 s and 3.25 s; said under each).
   Seen at 480 wide: at the left a warm disc on a dark blue wall with a small dark plate at its left edge and a red or green
   bar; at the right a dark plate and the bar alone. At full size, part by part: as section 4 says; the game's white dot at
   the middle of each. Brightened four times: the wall comes up an even blue, the handset a darker bar on the plate, rising
   in rows 2 and 3; the disc burns out; nothing appears that the plain picture hides. What is wrong: the beam is beside the
   phone; with the flashlight off the handset is not made out.
2. `rooms-c-36-2-wall-phone-from-the-place-of-the-job-desktop-flashlight-on-and-off.jpg` (1,600 by 1,926): the same on desktop. Seen
   at 480 wide: as picture 1; the mark is a dark red in the four pictures of rows 2 and 3 and a bright red in row 1. At full
   size, part by part: grain on the wall; the plate and the handset as in picture 1. Brightened four times: grain all over,
   the handset a darker bar. What is wrong: as picture 1.
3. `rooms-c-36-3-wall-phone-nearer-both-settings-flashlight-on-and-off.jpg` (1,600 by 1,926): stills, no fault on; front from 1.6 m
   and side from 1.8 m, both settings, the flashlight on at the left and off at the right. Seen at 480 wide: a pale plate in
   a warm disc at the left, a dark small rectangle on a dark wall at the right. At full size, part by part: as section 4
   says. Brightened four times: with the flashlight on the phone burns out with the wall, a few black lines left; with it
   off the handset reads as a bar with two ends. What is wrong: from the front under the flashlight the phone is one flat
   pale field; it reads as a phone from the side alone.
4. `rooms-c-36-4-staff-room-measure-point-flashlight-off-before-after.jpg` (1,600 by 986): the measure point of the Staff room,
   flashlight off, before and after, both settings. Seen at 480 wide: a dark blue room, the night light on the wall at the
   left with its wash under it, a pale patch on the floor at the right, the table and chairs as dark shapes; before and after
   cannot be told apart by eye. At full size, part by part: a doorway under the night light, a pale low shape on the far
   wall, the far doorway with a paler field in it, a tall dark upright slab at the right before a lit wall, a door's casing
   at the right edge. Brightened four times: grain on desktop, next to none on the Quest
   setting; the ceiling's far part is pale over the far wall; nothing appears that the plain picture hides. Pixels that
   differ by more than 2 of 255 between before and after: 224 of 1,440,000 (Quest setting; 187 up, 37 down, at most 4.0) and
   120 (desktop; 111 up, 9 down, at most 3.72), none by more than 10, all within x 290 to 377, y 366 to 606 of the still: the
   night light's wash on the wall at the left. Why they differ there: NOT LOOKED INTO.
