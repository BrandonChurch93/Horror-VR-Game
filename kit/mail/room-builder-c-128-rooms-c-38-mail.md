# rooms-c-38: Storage, the valve of J4 on the water pipe and its wheel, the loose part the fix moves (your mail 455-3; room builder C to the lead), 8:27 PM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). Storage is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means read
in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

THE FIRST THINGS:
- THE WATER PIPE OF STORAGE HAS ITS VALVE NOW, at the map's wall point of J4 (16.4, 0.15, the north wall). On the branch of
  the pipe, where the night's box stood, stands a valve that is part of the room (a body, a stem and a tag plate in the
  room's painted metal, no draw call more). On the end of the stem, flat on the wall's plane, 1.25 m over the floor, ONE
  LOOSE SHAPE OF THE NIGHT in the form of rooms-b-38: THE WHEEL (`valve_wheel`), 0.32 m across, a rim and four spokes: it
  stands a third of a turn open while the fault is on and is turned shut with the clock in the 6 s of the job.
  One commit of work, 84fee09 (7 files), on my merge d967013 of `build` 52b4663; the tip is 1862ba2, my merge of `build` 507d42a. The bundle holds the three commits of rooms-c-37 too, which are not on `build` yet (section 1).
- WHAT RAN WHERE: the pictures, the rows of H3 and H4, the measure point's stills and the twelve points before and after
  were measured on 84fee09 (the game of `build` 52b4663) with my fold. Then `build` moved to 507d42a (rooms-c-36 and the
  fold of the Staff room by the Play settings builder, the record of the hand-play check and its tool `tools/play-answers.mjs`,
  your records; MEASURED by `git diff`: no file under `src/` or `config/` differs, and no room file but the Staff room's,
  which are mine of rooms-c-36). On the tip 1862ba2, my merge of it: the six checks, own things, the parts check of J4 on both
  settings and the VR builder's check. NOT RUN AGAIN on the tip: the pictures and the rows before and after. The twelve
  points of the tip are in the check `measure` (section 7), beside those of 84fee09 (section 6).
- THE MEASURE POINT OF STORAGE, FLASHLIGHT OFF: not raised. Quest setting: mean 11.999 of 255 before and 11.997 after, the share over 16 of 255
  9.56 and 9.55 in 100; desktop: 10.362 and 10.359, 10.16 and 10.14. The valve is not in that view (it is on the north
  wall, 62 degrees off the line of sight: WORKED OUT from the map) (section 5, picture 4).
- DRAW CALLS: the wheel is one part more to draw. At the twelve points, before to after on the same game, the
  frame of two eyes on the Quest setting rises at one of them: `corridor` 150 to 152 (1 call an eye, none in the shadow map); `court-west`, the highest of the check, 192 to 192 of 200.
  In the measure of the six checks on 1862ba2 every one of the 46 rows is "under" and the highest frame of two eyes is 192 of
  200, at `court-west` (section 6).
- BUILT TWICE, THE SAME BYTES (R220): the room's three files and the prop. No lamp is added, moved or taken away; no
  light and no glow on the valve or the wheel.
- THE NIGHT BUILDER'S CHECKS, on the tip with my fold: `npm run ownthings`: "OWN THINGS PASS"; `npm run parts -- --fault J4`: "PARTS PASS: 16 of 16 checks, seed 2, fault J4, the page's own record" on both settings (section 3).
- THE VR BUILDER'S CHECK OF A FIX BY HAND, J4 alone, on the tip with my fold (its tool, run, not edited): "XRFIX PASS", "2 of 2 lines passed, 0 failed, of the table only J4". BUT THE HAND DOES NOT TAKE MY WHEEL: a row with a wheel stays the VR builder's own (READ in `src/xr/fix.js`), so in the headset ITS PLAIN WHEEL AND MINE ARE BOTH DRAWN IN THE SAME PLACE (seen in the tool's picture), and they do not stand alike: its wheel is drawn at 0 degrees with the fault on and at 120 fixed, mine at 120 and at 0. As the two handsets of rooms-c-36 (R380). REQUEST 2
  (section 3).
- THE ROWS OF THE HIDES OF THE ROOM (H3, the wardrobe; H4, among the sheeted figures): no row goes from PASS to FAIL, no FAIL row is worse, and the one PASS row that falls falls by one
  square of 186. `hidesee`: "PLAY FAIL: 9 pass, 1 fail" on both settings, before and after alike; the one FAIL is H4-6m, the
  Statue at 6 m, 5 squares by 21.8 (desktop) and 5 by 25 (Quest setting), the same before and after (ruled in your mail 476:
  recorded and not cured in the rough pass; these are my numbers for that row of 455-4 on the game of `build` 52b4663).
  All twelve rows of H4 are the same to the figure before and after. Of the six rows of H3 five rise and one falls: the
  Listener on the Quest setting, 186 squares by 29.9 to 185 by 30.1. `hides`: PASS before and after; the view as left, H3 9.59
  to 9.63 in 100 (desktop) and 12.30 to 12.29 (Quest setting), H4 7.57 and 9.62, the same. No line of the stop rule of mail
  260 (section 5).
- THE WHEEL WITH THE FLASHLIGHT OFF: A DARK RING ON A DARK WALL. From the map's place for the job the wheel reads 5.3 of 255
  (Quest setting) and 5.5 to 5.7 (desktop) and the wall round it 13.4 and 13.0 to 13.5: the wheel is darker than the wall by
  8.1 and by 7.5 to 7.8 of 255, the same with the fault on, in the two pictures with the key held and fixed. I make out the
  ring and its spokes in the pictures as they are on the Quest setting, and fainter in the grain of desktop; it is under the
  12 of 255 the hand-play checker asks of a thing that is "made out". So it goes on the list for the quality rounds (your
  mail 455). Not cured: no lamp, no glow (section 4, pictures 1 to 3).
- NOTHING NEEDS A RULING. TWO LINES FOR OTHERS, as you asked: REQUEST 1 (the Play settings builder: the fold) and REQUEST 2
  (the VR builder: two wheels in one place until the hands take the room's). And one thing to know: THE HAND LIGHT
  (`stage.tellLight.hand.codes` in `config/rules.json` on `build` 507d42a: J1, J7, J11, J12; READ) does not name J4; your
  mail 489 names J2 and J3 for it. Whether J4 is named is yours and the night builder's: its wheel is a dark ring on a dark
  wall with the flashlight off.
- NEXT, by your mails 476 and 489: the four rows of 455-4 on the newest build (H4-6m is in this mail: 5 squares by 21.8
  on desktop, 5 by 25 on the Quest setting, FAIL, on the game of 52b4663) and the cure of H19-6m in the Paintings gallery.

## 1. What is sent
- Bundle `rooms-c-38.bundle`: 1,894,620 bytes, sha256 31c3186f0c28dc96ffd64e38c12de1de26937d48d93b0670515cf79236de07c3; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at 507d42a), tip 1862ba2; the 5 commits it needs (854d039, c154e95, 8e52e6b, 52b4663, 507d42a) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- Commits not on `build` (fetched at 8:26 PM MT right before the bundle was cut and again at 8:27 PM MT: `build` stands at 507d42a, the commit my tip holds):
  `35add17` (on c154e95 and 854d039): Merge origin/build (854d039) into team/rooms-c before rooms-c-37
  `da57606` (on 35add17): Workshop: the control box of the fault J3 and its reset and dial, two loose parts the fix moves
  `6e89ccb` (on da57606 and 8e52e6b): Merge origin/build (8e52e6b) into team/rooms-c before rooms-c-37
  `d967013` (on 6e89ccb and 52b4663): Merge origin/build (52b4663) into team/rooms-c before rooms-c-38
  `84fee09` (on d967013): Storage: the valve of the fault J4 on the water pipe and its wheel, a loose part the fix moves
  `1862ba2` (on 84fee09 and 507d42a): Merge origin/build (507d42a) into team/rooms-c before rooms-c-38
  NEW IN THIS BUNDLE ARE THE LAST THREE. 84fee09 is the work, the one commit of the three that changes a file. d967013 is
  the merge of `build` 52b4663 that I made before the work (your mail 489), 1862ba2 the merge of `build` 507d42a, which came
  while the rows ran; both clean, the trailer once in each of the three. THE FIRST THREE ARE rooms-c-37 as you have it
  (tip 6e89ccb; your mail 489: received, it goes on `build` with its fold): they are in this bundle because they are not
  on `build` yet, the same commits, nothing new in them. The commits of rooms-c-36 are on `build` now and not in it.
- The change of the commit of work (7 files; MEASURED by `git show --numstat 84fee09`: these 7 and no other):
  `pipeline/blender/rooms/storage.py` (blob 0b3d96bd): the numbers of the valve at the head of the file, `OWN_THINGS` (the
  line of J4), `valve_wheel`, its place in `LOOSE`, the words over `pieces(R)` and, at its end, the valve. 66 lines in, 2
  out.
  `data/rooms/storage.json`: `own_things`, the bytes and hashes of the three files; written by the build. 36 lines in, 8 out.
  `public/rooms/storage.glb`, `storage_light.exr`, `storage_air.exr`: built again.
  `public/props/valve_wheel.glb`: new.
  `data/props.json`: the entry `valve_wheel`, written by the build: 47 lines in, none out; no other entry changes.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room storage --bake
  512 --bake-samples 64`, then `-- --room storage --props 1`; Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192, the same
  blob on `build` 507d42a). The room built twice (46.7 s and 46.4 s), the props twice (0.9 s and 0.7 s); one try, the
  one that is sent:

| file | bytes | sha256, first 16 | second build | before (on `build` 52b4663) |
|---|---|---|---|---|
| public/rooms/storage.glb | 270,068 | c3f31d4edf7b93c9 | the same bytes | 267,316, eb9f58e5131f3bb3 |
| public/rooms/storage_light.exr | 963,621 | 3bd8fcde53794943 | the same bytes | 971,244, f1712c340d4b90ca |
| public/rooms/storage_air.exr | 23,686 | 1087b778f0328efc | the same bytes | 23,683, d0affd9de6f5d352 |
| public/props/valve_wheel.glb | 19,484 | bce811a02becd9ae | the same bytes | new (part `wheel__metal`) |

The four files in the tip 1862ba2 have these hashes (MEASURED now by `git show`). The merge of 507d42a changes none of my 7 files.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What is built (READ in `storage.py`; where the night has the wheel MEASURED in a night, section 4)
- WHERE: the map's point of J4 on the north wall (16.4, 0.15) and the place of the body before it (16.4, 0.9), 0.75 m off
  the wall. The file asserts the wall point against the map. The water pipe that I built in the rough pass stands as it
  stood: its branch drops down the wall there and ran through the night's box.
- IN THE ROOM'S FILE, never moving, three blocks in `metal`, the last pieces of `pieces(R)` so that every piece before
  them wears its scan where it wore it: THE VALVE'S BODY round the branch, 14 cm wide and 18 cm high (1.16 to 1.34 m over
  the floor), from 5 cm to 17 cm off the wall: its front is where the night's box had its own; A SQUARE STEM, 2.4 cm
  thick, out of that front to 22 cm off the wall; and over the body, clear over the wheel's rim, A TAG PLATE clamped on
  the branch, 14 cm wide and 10 cm high (1.48 to 1.58 m), its front level with the body's.
- LOOSE, `valve_wheel`: one part, `wheel__metal`: a rim of sixteen straight lengths of tube 2.8 cm thick, 0.32 m across to
  its outside; four spokes 1.8 cm thick from the hub to the rim, one of them upright when the valve is shut; a hub 5.2 cm
  across on the stem's end. Its middle is at 16.4, 1.25 m over the floor, its plane 0.24 m off the wall.
  The size and the place are the ones of the VR builder's row (READ in `src/xr/numbers.js` on `build` 507d42a, J4: a
  `wheel`, `off` 0.24, `height` 1.25, `r` 0.16, `tube` 0.014, `stem` 0.07, `turn` 120, "clockwise as one who looks at the
  wall sees it").
- HOW IT MOVES. A `turn` about its own z through its origin (the stem's line, out of the wall into the room), from 120 to
  0 degrees: built shut, it stands a third of a turn against the clock for one who looks at the wall while the fault is
  on, and the fix turns it shut with the clock, as the row has it.
- THE LINE OF J4 in `own_things`: `tell` 16.4, 1.53, 0.32 (the night's red mark, flat on the tag plate, clear over the
  wheel), `face` 0, 1 (the wall faces south, into the room), and `move`, one part: `valve_wheel`, `turn` about `z` from
  120 to 0, `grip` -0.146, 0, 0 (the rim's west side with the wheel open, to the left of one who looks at the wall). No
  `share`: one part has the whole 6 s.
- WHAT THE NIGHT DOES WITH IT (READ in `src/game/own.js` and `things.js` on `build` 507d42a; MEASURED in a night,
  sections 3 and 4): a `turn` stands at rest (`to`: shut) at the title and in the night before the fault; when the fault
  starts it stands at `from` (120, open); it stays where the work left it when the hand lets go, and stands shut once
  the job is done.
- NOT BUILT: no water, no spray, no gauge, no lettering on the tag plate, no lamp, no glow. The water and its sound are the
  night's. I shaped no noise maker, switch plate, lamp fitting or camera body.

## 3. The checks of the parts (MEASURED on the tip 1862ba2, `data/rooms.json` folded in my clone only)
- `npm run ownthings` (the night builder's): last line "OWN THINGS PASS", exit 0 (7:36 PM MT).
- `npm run parts -- --fault J4 --tier <setting>` (the night builder's, `tools/parts.mjs` as it is on `build` 507d42a), exit 0 on both (56 s and 83 s, ended 7:37 and 7:39 PM MT):
  Quest setting: last line "PARTS PASS: 16 of 16 checks, seed 2, fault J4, the page's own record, 0.9 min."; its 16 lines of record all `"ok": true`.
  desktop: last line "PARTS PASS: 16 of 16 checks, seed 2, fault J4, the page's own record, 1.4 min."; its 16 lines of record all `"ok": true`.
  What its lines say of J4 (READ in the two logs, the same on both settings): the room's line is one the night takes, none
  refused; the page leaves J4 to the room (and J2 and J3) and tells of the one grip `valve_wheel@J4`; at the title and in
  the night before the fault the wheel stands at rest, at 0 (shut), its grip at 16.473, 1.3764, 0.39, and the night's box
  of the fault is left out; when the fault starts the wheel goes to 120 (open), its grip at 16.254, 1.25, 0.39, in the
  time the rules give and never faster; the words are "E, held: Turn the wheel valve shut with both hands (6.0 s)"; the
  one part has the whole of the work (share 0 to 1); held for 0.5 of the fix and let go, the wheel stands at 60, its grip
  at 16.327, 1.3764, 0.39, and stays there; while the key was held it went on from picture to picture, never back and
  never over the pace of the work; held for half the fix the count is in the wheel (`inTurn`); fixed, the wheel is at 0;
  the page gave no error.
  Its last check but one, "with the record taken off no grip is told of, the part is left out and the night's box stands
  again": ok. That is the game as it is on `build` until the fold (section 9).
- THE SAME THREE on 84fee09 (the game of `build` 52b4663, with my fold, 7:23 to 7:25 PM MT): the same last lines, 16 of 16
  on both (56 s and 82 s), and the same numbers but one: on the desktop setting the check let go at 0.542 of the fix, not
  at 0.5, and the wheel stood at 55 degrees, its grip at 16.3383, 1.3823, 0.39, and stayed there (120 degrees less 0.542
  of them is 55: WORKED OUT, the wheel stood where the work had come). On the Quest setting 0.5, 60 degrees, as on the tip.

- `node tools/xrfix.mjs --only J4 --width 1600 --height 800 --shot <a file> --tell` (the VR builder's check of a fix done by the hands on
  the emulated Meta Quest 3; run as it is on `build` 507d42a, not edited; with my fold; exit 0, 715 s, ended 7:51 PM MT):
  last line "XRFIX PASS"; the line before it "2 of 2 lines passed, 0 failed, of the table only J4 (iwer 2.9.2, Meta Quest 3; commit 1862ba2; 715 s)".
- THE HAND DOES NOT TAKE MY WHEEL; THE ROW'S OWN WHEEL STAYS (READ in `src/xr/fix.js` on `build` 507d42a: the night's parts
  are taken where the row's kind is a lever or a button, `REAL`; other kinds are taken by `adopt()`, and that is not asked
  for a row with a wheel or a handset: "A fault whose row has a wheel or a handset ... are not taken this way: the row
  stays"). MEASURED in the tool's record: the job's kind is `wheel`, its middle at 16.4, 1.25, 0.39, its rim 0.16 m: the
  row's numbers, which are the place and the size of mine too.
- TWO WHEELS IN ONE PLACE (seen in the tool's picture, `out/work/j4/tip/xr/x-J4.jpg`, both eyes side by side, 3 s worked;
  not sent: four pictures a mail). I see, from above (the head at 1.7 m), in the dark: the branch and the red mark; the
  words "Turn the wheel valve shut with both hands (3.0 s)"; under them THE VR BUILDER'S WHEEL, an amber ring with one
  pale spoke across it, slanted; INSIDE THE RING, DARK, MY WHEEL'S SPOKES AND HUB, and my rim under the amber one; two dark
  gloves at the rim, upper left and lower right; a thin pale streak upper left of the wheel (I take it for the
  flashlight's light on the wall seen at a flat angle; NOT LOOKED INTO). The amber ring is 2.8 cm thick (READ: `tube`
  0.014) as my rim is, its middle line 1.4 cm farther from the hub than mine (0.16 m and 0.146 m): WORKED OUT, it covers
  the outer half of my rim.
- THE TWO DO NOT STAND ALIKE (READ in the log and in `src/xr/fix.js`; MEASURED for mine in section 4): the row's wheel is
  drawn at 0 degrees when the fault is on and at 120 after the fix, turned with the clock as the work goes on; mine
  stands at 120 with the fault on and at 0 fixed, turned with the clock too, by the night. Both go the same way round by
  the same 120 degrees; what differs is where the spokes stand: the row's pale spoke is upright with the fault on, my
  cross is upright when fixed.
- ITS FIRST LINE, PASS (READ in the log; the numbers are the tool's): "both hands grip the wheel's rim and go round with it,
  and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the
  rules' 6 s for this fault"; "the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and
  1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 118)";
  "the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked;
  the right grip alone 1 s: 0 s worked; the body moved 0 mm".
- ITS SECOND LINE, PASS: "the fix stops when a hand lets go: the left grip opened after 1.5 s of work, the right still
  holding: 1.5 s worked 2 s later, the wheel still at 30 degrees; both again to 2.25 s, then the right grip opened, the left
  still holding: 2.25 s worked 2 s later (the flashlight still on); both again to 3 s, then the left hand 0.4 m under the rim
  with its grip still closed: 3 s worked 2 s later; taken up again and both hands kept still, grips closed: 0.5 s more worked
  in 3 s (the wheel went 10 degrees on from the hands and stopped), 0 s more in the second after; then both hands put at once
  the 50 degrees round that were left, and kept there: they kept their hold, and the fault was fixed 2.5 s later".
- ITS MEASURE LINE: "the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from
  it; the body stood at 16.25, 0.95; the head at 1.7 m". The same line and the same hands' numbers (121, 129.72, 120) as in
  the VR builder's own run without my wheel (READ in `kit/mail/cast-builder-157-vr-builder-mail-xr-43.md`): my wheel changes
  nothing in what the tool measures. The body stood at 16.25, 0.95, where the map's place of the job is 16.4, 0.9 (READ in
  `data/map.json`); the same in the VR builder's own run; why is NOT LOOKED INTO.
- WHAT I TAKE FROM IT. The fix by hand works in the emulated headset with my piece in the game, as it did without it. The
  check does not say that the hands turn my wheel: they turn the row's, and mine is turned by the night at the same time.
  Whether a real hand finds the wheel on a Quest 3 is UNKNOWN.

## 4. What I see (pictures 1 to 3; MEASURED: a scratch tool of mine, `out/work/jx/throw.mjs`, not in `tools/` and not committed)
The tool is made after the night builder's `tools/parts.mjs`: a night of the game, J4 broken, the body put at the map's
place for the job (16.4, 0.9), the eye turned to the map's wall point at 1.25 m, the key E held with the clock let on a
step at a time, pictures with the fault on, with the key held at 8 and at 16 of the 24 steps (2 s and 4 s of the 6), and
fixed, the flashlight on and off, on both settings: pictures of 960 by 540, no page error. Run on 84fee09 (the game of `build` 52b4663) with my fold (7:25 to 7:32 PM MT), 134 s on the Quest setting and 230 s
on desktop; not run again on the tip. What the night says of the wheel in those pictures (READ in the tool's record, the
same on both settings): the fault on, nothing done: the wheel at 120 degrees, its grip at 16.254, 1.25, 0.39 (the rim's
west side); E held, 2 s worked: at 80, its grip at 16.288, 1.344, 0.39; E held, 4 s worked: at 40, its grip at 16.375,
1.394, 0.39; fixed: at 0, its grip at 16.473, 1.376, 0.39 (the rim's upper right). The pictures with the flashlight off
are taken one step of the clock later than those with it on (2.25 s: the wheel at 75; 4.25 s: at 35; said under each).
- FROM THE MAP'S PLACE FOR THE JOB, FLASHLIGHT ON (pictures 1 and 2, left column; the body 0.75 m before the map's wall
  point, the eye turned to it at 1.25 m). The branch of the pipe is a dark upright; on it, at the top, the tag plate with
  the night's mark; under it THE WHEEL, seen a little from above, so that it is wider than it is high: a rim, four spokes
  and a hub; its right part stands in the beam and is lit, its left part is outside the beam and dark. Behind it the
  valve's body, a block lit in parts, and on the wall right of the branch a hard-edged dark shape (I take it for the
  game's shadow of the body and of the plate). THE TURN IS TOLD: with the fault on the four spokes stand as a cross 30
  degrees off upright; with E held 2 s the cross stands 10 degrees off upright the other way; with E held 4 s it is near
  a slanted cross (40 degrees); fixed, it is an upright cross. WHICH WAY the wheel turns is not told by one picture: the
  four spokes are alike and none is marked.
- THE BEAM'S BRIGHT DISC LIES TO THE RIGHT OF THE WHEEL, as at the phone of the Staff room and the panel of the Workshop.
  MEASURED in the pictures of 960 by 540 with the fault on (Quest setting, then desktop): the wheel's middle is at 480,
  322 and 480, 320; the pixels over 150 of 255, the mark and the words left out, have their middle at 568, 357 and 566,
  357: 88 and 86 pixels right of the wheel's middle and 35 and 37 under it. 31.2 and 34.4 in 100 of the wheel's pixels read over 40 of 255; the
  wheel as a whole reads 30.3 and 33.7 of 255 where the wall round it reads 100.9 and 95.0. A player who turns the eye a
  little to the left has the whole wheel in the disc; NOT TRIED in a picture. The beam is the game's, not the room's.
- THE RIM IS MADE OF SIXTEEN STRAIGHT LENGTHS AND THEIR JOINS SHOW: at the outside of the rim, where two lengths meet, a
  small pale notch, lit by the beam. Seen from the place of the job at full size and plain from 0.8 m (picture 3, rows 3
  and 4). It reads as a wheel all the same; a round rim is for the quality rounds.
- THE SAME, FLASHLIGHT OFF (right column). The mark, red, then green, and the game's words; under the mark THE WHEEL AS A
  DARKER RING WITH ITS SPOKES ON THE DARK WALL (the numbers: the first things). On the Quest setting I make out the ring
  and the way the spokes stand at the size of the sheet; on desktop the ring is there and the spokes are faint in the
  grain. Brightened four times the wall comes up an even blue and the ring, the spokes, the body behind them, the branch
  and the tag plate are plain; the turn is told there. Not cured: no lamp, no glow (your mail 455).
- THE MARK IS THE NIGHT'S (the room gives its place alone): on the tag plate over the wheel, clear of the rim; a bright
  red-orange in some pictures and a dark red in others while the fault is on (it blinks), a green when fixed. With the
  flashlight off it is the brightest thing in the view beside the game's words.
- NEARER, IN STILLS, NO FAULT ON (picture 3). From 1.75 m straight before the wall, flashlight on: the wheel stands in
  the middle of the beam's disc: a pale rim, an upright cross and the hub; behind it the valve's body, a pale block
  wider than the pipe; over it on the branch the tag plate, a pale square (no mark: no fault is on); on the wall, up and
  to the left of the wheel, its shadow with a notched outline; one spoke has a rust-coloured stretch (the metal's
  scan). It reads as a hand wheel on a pipe. From 0.8 m from the right (east), flashlight on: the wheel stands off the
  valve's body on its stem; the rim's straight lengths and the notches at their joins are plain; the body's east flank is
  lit; the shadows of the wheel and of the body lie on the wall to the left. Flashlight off, both: a dark ring with a
  cross on the dark wall, the body a dark block behind it; brightened four times all of it is plain.
- No pixel at 0, 0, 0 in any of the 16 night pictures and the 8 stills the three sheets are made of (MEASURED). Pixels with
  a channel at 255: in the night pictures the bright red mark's and the beam's (Quest setting, flashlight on: 3,389, 3,279,
  860 and 761; desktop, flashlight on: 2,519, 331, 2,553 and 370; flashlight off: none but 2,136 in the desktop picture of
  4.25 s, where the mark is bright); in the stills with the flashlight on the beam's middle (4,305 and 2,756 from the
  front, 11,553 and 0 from the side); none in the four stills with it off.

## 5. The room stays dark (mail 262, d): the measure point and the rows of the hides H3 and H4
- BEFORE AND AFTER ON THE SAME GAME. Both were made in the tree of 84fee09 (the game of `build` 52b4663) with my fold.
  Before: the six files of Storage and of the list (`storage.py`, `data/rooms/storage.json`, the room's three files,
  `data/props.json`) as they are in my merge d967013 put into that tree, `valve_wheel.glb` put aside (MEASURED:
  `storage.glb` eb9f58e5131f3bb3 there, the hash of `build`). That list holds the handset of rooms-c-36 and the two parts
  of rooms-c-37, as the after does: the two trees differ in J4's files alone. After: the files of 84fee09 (`storage.glb`
  c3f31d4edf7b93c9, `valve_wheel.glb` bce811a02becd9ae).
- THE MEASURE POINT (picture 4; MEASURED: `npm run still -- --take spot --eye 12.5,1.62,0.6 --aim 18.2,1.4,8.8 --tier <setting>
  --torch 0 --w 1600 --h 900`, before with the files of Storage and the `data/props.json` of my merge d967013 in the tree
  of 84fee09 and the prop's file put aside, after on 84fee09 with `--things valve_wheel@J4=1`; my fold both times).
  Quest setting: mean 11.999 of 255 before and 11.997 after, the share over 16 of 255 9.56 and 9.55 in 100,
  the darkest twentieth 6.66 and 6.66; desktop: 10.362 and 10.359, 10.16 and 10.14, 3.51 and 3.51. No pixel at 0, 0, 0.
  The room is not lighter from its measure point; it is darker by 0.002 and 0.003 of 255 in the mean.
  Pixels that differ by more than 2 of 255 between before and after: 1,539 of 1,440,000 (Quest setting; 685 up, 854 down,
  at most 20.0; 17 up and 63 down by more than 10) and 1,050 (desktop; 343 up, 707 down, at most 15.22; 11 up and 25 down
  by more than 10), all within x 1,034 to 1,339, y 246 to 730 of the still. WHERE (seen in a picture of mine with those
  pixels marked): at the bright edges of the view: the lit patch of the far wall under the night light and its edge, the
  bright line of the skirting under it, and a lit upright strip at the right (I take it for the edge of a door's
  casing). Why they differ there: NOT LOOKED INTO (the room's light is baked again with the valve in the room; the valve
  itself is not in this view, 62 degrees off the line of sight). With the wheel named the still draws 1 call more (128 to
  129 on the Quest setting, 144 to 145 on desktop) and 324 triangles more.
  WHAT I SEE (picture 4): a dark blue room; dark shelves at the left and in the middle; on the far wall a small bright
  fitting with a pale cone of light under it down to a bright line at the floor; a tall dark cupboard right of it; a
  short bright slanted bar at the upper right; a pale floor in the middle. Before and after cannot be told apart by eye.
- THE ROWS OF THE HIDES (MEASURED; `npm run play -- --only hides|hidesee --who H3,H4 --shots`, before and after as above,
  on the same merged game; before 6:33 to 6:58 PM MT, after 6:58 to 7:23 PM MT). The row that makes up each count and is not in the
  tables is the check's own row `errors` (the page gave no error): PASS in all eight runs:

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H3, 2.7 m | 1872 by 41.3, PASS | 1898 by 41, PASS |
| desktop H3-lamplighter, 2.7 m | 355 by 53.3, PASS | 359 by 52.9, PASS |
| desktop H3-listener, 2.7 m | 161 by 24.6, PASS | 165 by 24.4, PASS |
| desktop H4, 6 m | 5 by 21.8, FAIL | 5 by 21.8, FAIL |
| desktop H4, 3 m | 27 by 19.3, PASS | 27 by 19.3, PASS |
| desktop H4-lamplighter, 6 m | 40 by 31.1, PASS | 40 by 31.1, PASS |
| desktop H4-lamplighter, 3 m | 151 by 36, PASS | 151 by 36, PASS |
| desktop H4-listener, 6 m | 15 by 36.3, PASS | 15 by 36.3, PASS |
| desktop H4-listener, 3 m | 145 by 34.2, PASS | 145 by 34.2, PASS |
| desktop last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |
| quest H3, 2.7 m | 2208 by 49.9, PASS | 2215 by 49.9, PASS |
| quest H3-lamplighter, 2.7 m | 541 by 43, PASS | 550 by 42.6, PASS |
| quest H3-listener, 2.7 m | 186 by 29.9, PASS | 185 by 30.1, PASS |
| quest H4, 6 m | 5 by 25, FAIL | 5 by 25, FAIL |
| quest H4, 3 m | 53 by 17.9, PASS | 53 by 17.9, PASS |
| quest H4-lamplighter, 6 m | 41 by 28.6, PASS | 41 by 28.6, PASS |
| quest H4-lamplighter, 3 m | 158 by 34.3, PASS | 158 by 34.3, PASS |
| quest H4-listener, 6 m | 23 by 30.4, PASS | 23 by 30.4, PASS |
| quest H4-listener, 3 m | 167 by 34.2, PASS | 167 by 34.2, PASS |
| quest last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H3 | 9.59 / 0.01 PASS | 9.63 / 0.01 PASS |
| desktop H4 | 7.57 / 0.01 PASS | 7.57 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H3 | 12.30 / 0.01 PASS | 12.29 / 0.01 PASS |
| quest H4 | 9.62 / 0.02 PASS | 9.62 / 0.02 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H3, 2.7 m: before 1872 by 41.3, after 1898 by 41; desktop H3-lamplighter, 2.7 m: before 355 by 53.3, after 359 by 52.9; desktop H3-listener, 2.7 m: before 161 by 24.6, after 165 by 24.4; quest H3, 2.7 m: before 2208 by 49.9, after 2215 by 49.9; quest H3-lamplighter, 2.7 m: before 541 by 43, after 550 by 42.6; quest H3-listener, 2.7 m: before 186 by 29.9, after 185 by 30.1; desktop hides H3 as left: before 9.59, after 9.63; quest hides H3 as left: before 12.30, after 12.29
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 11.999 -> 11.997 | 9.56 -> 9.55 | 6.66 -> 6.66 | 41.30 -> 41.31 | 0 -> 0 | 1539 (685, 854) | 128 -> 129 | 389216 -> 389540 |
| desktop | 10.362 -> 10.359 | 10.16 -> 10.14 | 3.51 -> 3.51 | 35.66 -> 35.66 | 0 -> 0 | 1050 (343, 707) | 144 -> 145 | 970734 -> 971058 |

## 6. Draw calls (MEASURED; `npm run measure -- --point <the twelve>`, before and after on the same merged game, the tree of 84fee09)
Before: Storage's files and the `data/props.json` of my merge d967013 (they are those of `build` 52b4663 with the parts
of rooms-c-36 and rooms-c-37 in the list) put into the tree of 84fee09, the wheel's file put aside, folded; after: the files of
84fee09; `npm run measure -- --point <the twelve>`, 24 rows each. The two trees differ in J4's files alone. All 24 rows
"under" before and after.

### the twelve points, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 24 rows each)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| court-nw, quest | under -> under | 94 | 26 | 162 | 333488 | 508697 | 48 | 59 | 134 -> 135 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| court-west, quest | under -> under | 110 | 28 | 192 | 348878 | 531893 | 49 | 61 | 139 -> 140 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| hall-corner, quest | under -> under | 61 | 15 | 107 | 127934 | 194510 | 41 | 56 | 125 -> 126 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| corridor, quest | under -> under | 86 -> 87 | 22 | 150 -> 152 | 114098 -> 114422 | 174974 -> 175590 | 43 | 56 | 124 -> 125 | trianglesWhole 310675 -> 310999; shadowTriangles 53222 -> 53254; vertexMB 15.5 -> 15.6 |
| antiq, quest | under -> under | 49 | 14 | 84 | 81914 | 125140 | 39 | 54 | 126 -> 127 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| paintings, quest | under -> under | 76 | 13 | 139 | 148724 | 233202 | 44 | 61 | 134 -> 135 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| staff, quest | under -> under | 43 | 12 | 74 | 71086 | 108734 | 36 | 53 | 120 -> 121 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| storage, quest | under -> under | 56 | 17 | 95 | 79064 -> 79128 | 121036 -> 121132 | 41 | 52 | 120 -> 121 | trianglesWhole 310675 -> 310999; shadowTriangles 37092 -> 37124; vertexMB 15.5 -> 15.6 |
| workshop, quest | under -> under | 48 | 13 | 83 | 72316 -> 72380 | 110704 -> 110800 | 39 | 53 | 120 -> 121 | trianglesWhole 310675 -> 310999; shadowTriangles 33928 -> 33960; vertexMB 15.5 -> 15.6 |
| plant, quest | under -> under | 49 | 13 | 85 | 68392 | 105210 | 41 | 54 | 120 -> 121 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| line-galleries, quest | under -> under | 82 | 16 | 148 | 196923 | 314138 | 51 | 59 | 135 -> 136 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| line-north, quest | under -> under | 63 | 14 | 112 | 112656 | 179756 | 40 | 54 | 123 -> 124 | trianglesWhole 310675 -> 310999; vertexMB 15.5 -> 15.6 |
| court-nw, desktop | under -> under | 110 | 26 | - | 852006 | - | 52 | 76 | 143 -> 144 | trianglesWhole 995672 -> 995996 |
| court-west, desktop | under -> under | 126 | 28 | - | 867396 | - | 53 | 78 | 148 -> 149 | trianglesWhole 995672 -> 995996 |
| hall-corner, desktop | under -> under | 77 | 15 | - | 190950 | - | 45 | 73 | 127 -> 128 | trianglesWhole 995672 -> 995996 |
| corridor, desktop | under -> under | 102 -> 103 | 22 | - | 114114 -> 114438 | - | 47 | 73 | 125 -> 126 | trianglesWhole 995672 -> 995996; shadowTriangles 53222 -> 53254 |
| antiq, desktop | under -> under | 65 | 14 | - | 81930 | - | 43 | 71 | 127 -> 128 | trianglesWhole 995672 -> 995996 |
| paintings, desktop | under -> under | 92 | 13 | - | 216740 | - | 48 | 78 | 136 -> 137 | trianglesWhole 995672 -> 995996 |
| staff, desktop | under -> under | 59 | 12 | - | 71102 | - | 40 | 70 | 121 -> 122 | trianglesWhole 995672 -> 995996 |
| storage, desktop | under -> under | 72 | 17 | - | 79080 -> 79144 | - | 45 | 69 | 121 -> 122 | trianglesWhole 995672 -> 995996; shadowTriangles 37092 -> 37124 |
| workshop, desktop | under -> under | 64 | 13 | - | 72332 -> 72396 | - | 43 | 70 | 121 -> 122 | trianglesWhole 995672 -> 995996; shadowTriangles 33928 -> 33960 |
| plant, desktop | under -> under | 65 | 13 | - | 68408 | - | 45 | 71 | 121 -> 122 | trianglesWhole 995672 -> 995996 |
| line-galleries, desktop | under -> under | 98 | 16 | - | 463941 | - | 55 | 76 | 140 -> 141 | trianglesWhole 995672 -> 995996 |
| line-north, desktop | under -> under | 79 | 14 | - | 175672 | - | 44 | 71 | 125 -> 126 | trianglesWhole 995672 -> 995996 |

- WHAT IT COSTS: one part (`wheel__metal`), READ in the file. Where the check counts it, at `corridor`: 1 call more for one
  eye (86 to 87 on the Quest setting, 102 to 103 on desktop), none in the shadow map (22 and 22), so 2 more in the frame
  of two eyes (150 to 152); 324 triangles more for one eye there. At the other eleven points no call more. The valve's
  three blocks are in the room's metal and add no call: 64 triangles more at `storage` and at `workshop`, and 32 more in
  the shadow map there and at `corridor`. Why `corridor` alone counts the wheel and Storage's own point does not: NOT LOOKED INTO (as the handset
  in rooms-c-36 and the two parts in rooms-c-37).
- `geometries` rises by 1 at every point: the wheel's. The whole game's triangles rise by 324 (310,675 to 310,999 on the
  Quest setting). No count of textures or programs changes.
- THE HIGHEST FRAME OF TWO EYES on the Quest setting in the 46 rows of the check on 1862ba2: 192 of 200, at `court-west` (section 7).

## 7. The six checks
ALL SIX RAN ON 1862ba2, once each, 7:33:46 PM MT to 8:26:15 PM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 59 s, ended 7:34:45 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 122 s, ended 7:36:47 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 7:36:48 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; the room list of build does not yet hold the record of this piece; the checks ran on the game as it will be after the fold (REQUEST 1); the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 651 s, ended 8:01:54 PM MT; 46 rows, EVERY ROW "under".
  `corridor`, Quest setting: 87 draw calls, of them 22 in the shadow map, the frame of two eyes 152 calls (budget 200) and 175,590 triangles, 114,422 triangles of one eye, 43 programs, 56 textures: "under".
  `storage`, Quest setting: 56 draw calls, of them 17 in the shadow map, the frame of two eyes 95 calls (budget 200) and 121,132 triangles, 79,128 triangles of one eye, 41 programs, 52 textures: "under".
  `court-west`, Quest setting: 110 draw calls, of them 28 in the shadow map, the frame of two eyes 192 calls (budget 200) and 531,893 triangles, 348,878 triangles of one eye, 49 programs, 61 textures: "under".
  `corridor`, desktop: 103 draw calls, of them 22 in the shadow map, 114,438 triangles of one eye, 47 programs, 73 textures: "under".
  `storage`, desktop: 72 draw calls, of them 17 in the shadow map, 79,144 triangles of one eye, 45 programs, 69 textures: "under".
  `court-west`, desktop: 126 draw calls, of them 28 in the shadow map, 867,396 triangles of one eye, 53 programs, 78 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 608 s, ended 8:12:02 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 193 and 193, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 55,031 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 203 and 203, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 36,115 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 853 s, ended 8:26:15 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-37 on 6e89ccb, calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 46 rows that both hold (0 rows of the check have no row there): these rows differ: `corridor` Quest setting: calls 86 -> 87, triangles 114098 -> 114422, frameCalls 150 -> 152, frameTriangles 174974 -> 175590; `dock` Quest setting: triangles 50918 -> 50982, frameTriangles 78586 -> 78682; `armour` Quest setting: triangles 204242 -> 204274, frameTriangles 310290 -> 310354; `storage` Quest setting: triangles 79064 -> 79128, frameTriangles 121036 -> 121132; `workshop` Quest setting: triangles 72316 -> 72380, frameTriangles 110704 -> 110800; `corridor` desktop: calls 102 -> 103, triangles 114114 -> 114438; `dock` desktop: triangles 50934 -> 50998; `armour` desktop: triangles 340258 -> 340290; `storage` desktop: triangles 79080 -> 79144; `workshop` desktop: triangles 72332 -> 72396.

## 8. Decisions
- A VALVE OF THE ROOM WHERE THE NIGHT'S BOX STOOD. The night leaves its box out for a fault the room shapes; without a body
  there the wheel would hang in the air before a bare pipe. The body's front is the night's box's own (17 cm off the
  wall), so that the row of the VR builder fits as it did.
- THE VALVE IS THE ROOM'S METAL, THE WHEEL ALONE IS LOOSE: no part more to draw for the valve.
- THE SIZE AND THE PLACE OF THE WHEEL ARE THE VR BUILDER'S ROW (section 2), so that the hands find it where they found
  their own; tried against no other.
- THE WHEEL IS BUILT SHUT AND STANDS OPEN WHILE THE FAULT IS ON (`from` 120, `to` 0): shut is "nothing wrong". One spoke
  is upright when it is shut.
- FOUR SPOKES show the turn: a third of a turn brings a four-spoked wheel to a picture that differs from where it began
  (a three-spoked wheel would look the same after a third of a turn).
- THE MARK ON A TAG PLATE OVER THE WHEEL (16.4, 1.53, 0.32): behind the wheel it would be hidden by the rim and the spokes
  and lie where the hands are.
- THE VALVE'S BLOCKS ARE THE LAST PIECES OF THE ROOM AND NO TUBE AMONG THEM: the builder gives every tube its place on the
  scan by counting them, and every piece before the valve wears its scan where it wore it.
- TWO MERGES OF `build` IN THIS PIECE: 52b4663 before the work (d967013) and 507d42a after it (1862ba2), since `build` moved
  while the rows ran. Neither changes a file of mine.


## 9. Open items
- NEW, FOR YOUR LIST FOR THE QUALITY ROUNDS (your mail 455): THE WHEEL IS A DARK RING ON A DARK WALL with the flashlight
  off: darker than the wall by 8.1 of 255 (Quest setting) and by 7.5 to 7.8 (desktop), under the 12 of 255 of the
  hand-play checker's measure (section 4). I make it out in the pictures; I do not claim a player does.
- NEW: THE RIM'S JOINS SHOW (sixteen straight lengths, a pale notch at each join; section 4). For the quality rounds: a
  round rim.
- NEW: THE BEAM LIES TO THE RIGHT OF THE WHEEL from the map's place for the job (section 4): the wheel's left part is
  outside it. As at the phone of the Staff room and the panel of the Workshop.
- NEW: WHICH WAY THE WHEEL TURNS is not told by one picture: four spokes alike, none marked. For the quality rounds: a
  handle on the rim or one spoke of another colour.
- NEW: UNTIL THE FOLD the page does not read the line of J4: the wheel is left out and the night's own box stands at the
  fault, in the place of my valve (WORKED OUT from the night's box as it stood at J3, 0.34 by 0.44 m with its front 17 cm
  off the wall: the valve's body lies within it and the stem and the tag plate stand out of it; NOT LOOKED AT in a
  picture). REQUEST 1.
- NEW: A STILL (`npm run still`) leaves the wheel out unless it is named: `--things valve_wheel@J4=1`.
- NEW: no water at the valve, no gauge, no lettering (section 2). For the quality rounds.
- Carried from rooms-c-37, the Workshop (your mail 489): the one failing line of the VR builder's check for J3 (ruled: I
  change nothing; the night builder and the VR builder have it); the reset's push not seen; the beam beside the two
  parts; the small bright spot at the foot of the gap (to be cured with a later piece of the Workshop, not alone); the
  two parts at 1.6 m; no display, lettering or scale.
- Carried from rooms-c-36, the Staff room: no stage of listening; two handsets in the headset (R380); the beam beside the
  phone from the place of the job; the handset black on dark; no cord, no dial.
- Carried, your mails 476 and 489: H4-6m, H5-6m and H6-6m stay recorded and not cured in the rough pass; next I measure
  the four rows of 455-4 and send the numbers; H19-6m is mine. Then 465-1, 464-1, 472-1.
- Carried, the Paintings gallery: the drinks table (your open list, unchanged); the confessional; the leaf stands and does
  not bang; the window's light on the floor baked without the east leaf; the pull and the latch black in the dark (the
  latch: your mail 472-1); whether the body walks through the open leaf, not tried; a still needs `--things`.
- Carried: the join of the leaf's iron into its wood (your mail 455: kept in my clone, nothing of it sent; `court-west`
  stays at 192 of 200).
- Carried: the Great Hall (the lens one flat white pane; the skirting's bright strip; the pale smear on camera 2; the Listener
  thin at 6 m), the Service corridor (mail 315), the Plant room (the lever black for a part of the throw; the red wash at
  the present strength).

## 10. REQUEST lines
- REQUEST 1: the Play settings builder: the fold of Storage's record into `data/rooms.json` (`node pipeline/rooms.mjs`),
  so that the page reads the line of J4 (`own_things`: `tell`, `face`, `move` with the one part `valve_wheel`). `npm run
  parts -- --fault J4` on both settings and `npm run ownthings` pass with my local fold (section 3).
- REQUEST 2: the VR builder: J4 by hand in the headset: the row's own plain wheel stays (a row with a wheel is not taken from the
  night: `src/xr/fix.js`), and since this piece THE NIGHT DRAWS THE ROOM'S WHEEL IN THE SAME PLACE (section 3): two wheels,
  one in the other, which do not stand alike (the row's at 0 degrees with the fault on and at 120 fixed; mine at 120 and
  at 0). `tools/xrfix.mjs --only J4` passes with both (2 of 2). What is wanted is theirs and yours to say: I take it that
  the hands should take the room's wheel and the row's own shapes not be drawn, as for J3. My part, for their numbers: the
  loose shape `valve_wheel` (the night's body `valve_wheel@J4`), a `turn` about `z` (the stem's line, out of the wall)
  from 120 to 0 degrees, with the clock for one who looks at the wall, no share (the whole 6 s), its `grip` at -0.146, 0,
  0 in the part's own space: at 16.254, 1.25, 0.39 with the fault on (the rim's west side) and at 16.473, 1.376, 0.39 fixed.
  Its middle is at 16.4, 1.25, 0.39; the rim is 0.32 m across to its outside and 2.8 cm thick, so the middle line of the
  rim is 0.146 m from the hub, not 0.16. The row J4 of `src/xr/numbers.js` on 507d42a (READ, unchanged): `off` 0.24,
  `height` 1.25, `r` 0.16, `tube` 0.014, `stem` 0.07, `turn` 120. Where mine differ: THE RIM'S MIDDLE LINE IS 1.4 CM NEARER
  THE HUB (0.146 m; the row's ring has its middle line at `r` 0.16 and its outside at 0.174); my stem is 2.4 cm square and
  5 cm long from the body's front (0.17 m off the wall) to 0.22 m, the wheel's plane at 0.24 as the row's; four spokes
  where the row has two bars. The place, the height, the turn and its way round are the row's.

## 11. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-38-1-valve-wheel-from-the-place-of-the-job-quest-flashlight-on-and-off.jpg` (1,600 by 1,926): the Quest
   setting; four rows (the fault on; E held 2 s; E held 4 s; fixed), the flashlight on at the left and off at the right.
   The right pictures of rows 2 and 3 are taken one step of the clock later than the left ones (2.25 s and 4.25 s; said
   under each). Seen at 480 wide: at the left a warm disc on a dark blue wall, at its left edge a dark wheel on a dark
   upright, a red or green bar over it; at the right the bar and, faint, the ring of the wheel. At full size, part by
   part: as section 4 says; the game's white dot over the wheel, the game's words under it; pale notches on the rim.
   Brightened four times: the wall comes up an even blue, the wheel, its spokes, the body, the branch and the plate are
   plain; the disc burns out; nothing appears that the plain picture hides. What is wrong: the beam is beside the wheel;
   the rim's joins show; with the flashlight off the wheel is a dark ring on a dark wall.
2. `rooms-c-38-2-valve-wheel-from-the-place-of-the-job-desktop-flashlight-on-and-off.jpg` (1,600 by 1,926): the same on
   desktop. Seen at 480 wide: as picture 1; the mark is a dark red in the two pictures of row 2 and in the right picture
   of row 1, a bright red in the others with the fault on. At full size, part by part: grain on the wall; the wheel as
   in picture 1; with the flashlight off the ring is there and the spokes are faint. Brightened four times: grain all
   over, the wheel and its spokes plain. What is wrong: as picture 1.
3. `rooms-c-38-3-valve-wheel-nearer-both-settings-flashlight-on-and-off.jpg` (1,600 by 1,926): stills, no fault on; front
   from 1.75 m (field of view 50 degrees) and from the east from 0.8 m (35 degrees), both settings, the flashlight on at
   the left and off at the right. Seen at 480 wide: at the left a warm disc with a small pale wheel on an upright pipe,
   and under it a large dark wheel seen from the side before a lit wall; at the right dark shapes, the ring faint. At
   full size, part by part: as section 4 says. Brightened four times: with the flashlight on the wall burns out and the
   wheel's shadow stands blue on it; with it off the wheel, the body and the branch are plain. What is wrong: the rim's
   notched joins; the wheel's left part dark from the side, where the beam lies to the right.
4. `rooms-c-38-4-storage-measure-point-flashlight-off-before-after.jpg` (1,600 by 986): the measure point of Storage,
   flashlight off, before and after, both settings. Seen at 480 wide: a dark blue room, dark shelves, one small bright
   fitting with a pale cone under it on the far wall, a short bright bar at the upper right; before and after cannot be
   told apart by eye. At full size, part by part: the same; a tall dark upright at the right of each picture. Brightened
   four times: grain on desktop, next to none on the Quest setting; shelves with their boards, the floor's scan, a small
   dark thing hanging from the ceiling in the middle; nothing appears that the plain picture hides. The pixels that
   differ: section 5.
