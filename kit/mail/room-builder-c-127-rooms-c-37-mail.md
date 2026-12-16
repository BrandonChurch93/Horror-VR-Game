# rooms-c-37: the Workshop, the control box of J3 with its reset and its dial, the two loose parts the fix moves (your mail 455-2; room builder C to the lead), 6:30 PM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Workshop is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means read
in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

THE FIRST THINGS:
- THE CLIMATE PANEL OF THE WORKSHOP HAS ITS CONTROLS NOW, at the map's wall point of J3 (40.2, 0.15, the north wall). In the
  panel's opening, where the night's box stood, stands a control box that is part of the room (the room's painted metal, no
  draw call more). On its front, side by side 1.22 m over the floor, TWO LOOSE SHAPES OF THE NIGHT in the form of
  rooms-b-38: THE RESET (`climate_reset`), a round button that goes 1 cm in while E is held in the first 3 of the 5 s and
  comes out again by itself, and THE DIAL (`climate_dial`), a round knob with a ridge that points: a quarter turn with the
  clock while the fault is on, turned back against the clock in the last 2 s, and it stays upright when the job is done.
  One commit of work, da57606 (8 files), on my merge 35add17 of `build` 854d039; the tip is 6e89ccb, my merge of `build` 8e52e6b. The bundle holds the four commits of rooms-c-36 too, which are not on `build` yet (section 1).
- WHAT RAN WHERE: the pictures, the rows of H5, the measure point's stills and the twelve points before and after were
  measured on da57606 (the game of `build` 854d039) with my fold. Then `build` moved to 8e52e6b (your mail 479: the game of
  854d039 with the tell light at the part in turn, the culling cure, words on J8 and a record; no room file). On the tip
  6e89ccb, my merge of it: the six checks, own things, the parts check of J3 on both settings and the VR builder's check.
  NOT RUN AGAIN on the tip: the pictures and the rows before and after. The twelve points of the tip are in the check
  `measure` (section 7), beside those of da57606 (section 6).
- THE MEASURE POINT OF THE WORKSHOP, FLASHLIGHT OFF: the same before and after on both settings: Quest setting mean 15.65 of 255 and 15.65,
  the share over 16 of 255 18.79 and 18.78 in 100; desktop 13.34 and 13.34, 22.00 and 21.99. The panel is not in that
  view (it is on the north wall, 63 degrees off the line of sight: WORKED OUT from the map) (section 5, picture 4).
- DRAW CALLS: the reset and the dial are two parts more to draw. At the twelve points, before to after on the same game, the
  frame of two eyes on the Quest setting rises at 1: `corridor` 144 to 150 (2 calls an eye and 2 in the shadow map); `court-west`, the highest of the check, 192 to 192 of 200.
  In the measure of the six checks on 6e89ccb every one of the 46 rows is "under" and the highest frame of two eyes is 192 of
  200, at `court-west` (section 6).
- BUILT TWICE, THE SAME BYTES (R220): the room's three files and the two props. No lamp is added, moved or taken away; no
  light and no glow on the box, the reset or the dial.
- THE NIGHT BUILDER'S CHECKS, on the tip with my fold: `npm run ownthings`: "OWN THINGS PASS"; `npm run parts -- --fault J3`: "PARTS PASS: 16 of 16 checks, seed 10, fault J3, the page's own record" on both settings (section 3).
- THE VR BUILDER'S CHECK OF A FIX BY HAND, J3 alone, on the tip with my fold (its tool, run, not edited): "XRFIX FAIL", "1 of 2 lines passed, 1 failed, of the table only J3". ONE LINE OF THE VR BUILDER'S CHECK FAILS WITH MY PARTS, BY 0.75 OF A DEGREE: the hand takes my two parts (no shape of the VR builder's is drawn), the fault is fixed by hand in 5 s of the rules' 5, in the right order, but the emulated hand has turned 80.25 degrees when it is fixed, where the tool wants 81 (the dial's 90, less `fix.behind` 8, less 1); with the VR builder's own knob it read 83.62 (READ in its mail xr-43). The second line, the fix stops when the hand lets go, passes. I change nothing for it: REQUEST 2
  (section 3).
- THE ROWS OF THE HIDE OF THE ROOM (H5, the spray booth): no row falls by more than a hundredth. `hides`: H5, the view as left, 12.82 in 100 (desktop)
  before and after, 14.71 to 14.70 (Quest setting), PASS. `hidesee`: "PLAY FAIL: 6 pass, 1 fail" on both settings, before
  and after alike; the one FAIL is H5-6m, the Statue at 6 m, 7 squares by 24.1 (desktop) and 7 by 27.2 (Quest setting), the
  same before and after (ruled in your mail 476: recorded and not cured in the rough pass); the Statue at 3 m 162 by 25.3
  and 165 by 28.7, the same before and after. No line of the stop rule of mail 260 (section 5).
- BLACK ON DARK, FLASHLIGHT OFF: from the map's place for the job (0.8 m before the map's wall point) the box's front
  round the reset reads 7.4 of 255 (Quest setting) and 7.3 to 8.7 (desktop) and the reset 6.5 and 6.4 to 7.5; the box's front round the dial
  6.8 to 7.0 and 6.9 to 8.3 and the dial 6.5 and 6.6 to 7.8: no part differs from what is round it by more than 1.2 of 255. THE TWO PARTS ARE NOT
  MADE OUT without brightening the picture. What is seen there is the night's mark and the game's words. It stands for the rough pass and goes on the list for the quality rounds,
  as you say in mail 455 (section 4, pictures 1 to 3).
- ONE THING NEEDS YOUR WORD OR THE VR BUILDER'S: the failing line of `xrfix --only J3` above (REQUEST 2). If your chain
  runs that tool on the merged tree it will say FAIL for J3 until the bar of the line, the lead of the tool's hand or the pace of the night's parts is moved. I send the piece as it is,
  since the game's own fix (E held) and the fix by hand both work, and the six checks, the parts check and own things pass.
- TWO LINES FOR OTHERS, as you asked: REQUEST 1 (the Play settings builder: the fold) and REQUEST 2 (the VR builder). And one
  thing to know: THE HAND LIGHT OF R368 (on `build` 8e52e6b, `stage.tellLight.hand.codes` in `config/rules.json`: J1, J7,
  J11, J12; READ) does not name J3 or J2, whose parts are black on dark with the flashlight off: whether they are named is
  yours and the night builder's.
- YOUR MAIL 479 lists my pieces as "464-1, 465-1, 472-1, then J3" and says nothing new is asked: I TAKE IT that the order
  of mail 476 stands (J3, J4, the four rows of 455-4 with H19-6m, 465-1, 464-1, 472-1) and go on with J4.

## 1. What is sent
- Bundle `rooms-c-37.bundle`: 1,711,139 bytes, sha256 6fe25c1b7e06f6bfac5f0ab2f3f1c0062662fad49161a7fed3a8c3db32c12689; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at 52b4663), tip 6e89ccb; the six commits it needs (e1fe076, 40297cd, 6a7d364, 854d039, 624d9f7, 8e52e6b) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- Commits not on `build` (`build` was fetched at 6:27 PM MT and stood at 52b4663, 17 commits past 8e52e6b, which my tip holds):
  `9b15c15` (on 40297cd and e1fe076): Merge origin/build (e1fe076) into team/rooms-c before rooms-c-35
  `d161a22` (on 9b15c15): Staff room: the wall phone of the fault J2 and its handset, a loose part the fix moves
  `740816f` (on d161a22 and 6a7d364): Merge origin/build (6a7d364) into team/rooms-c before rooms-c-36
  `c154e95` (on 740816f and 624d9f7): Merge origin/build (624d9f7) into team/rooms-c before rooms-c-36
  `35add17` (on c154e95 and 854d039): Merge origin/build (854d039) into team/rooms-c before rooms-c-37
  `da57606` (on 35add17): Workshop: the control box of the fault J3 and its reset and dial, two loose parts the fix moves
  `6e89ccb` (on da57606 and 8e52e6b): Merge origin/build (8e52e6b) into team/rooms-c before rooms-c-37
  NEW IN THIS BUNDLE ARE THE LAST THREE. da57606 is the work, the one commit of the three that changes a file. 35add17 is
  the merge of `build` 854d039 that I made before the work, 6e89ccb the merge of `build` 8e52e6b (your mail 479); both
  clean, the trailer once in each of the three. THE FIRST FOUR ARE rooms-c-36 as you have it (tip c154e95; your mail 476:
  it is in and goes on `build` with the fold): they are in this bundle because they are not on `build` yet, the same
  commits, nothing new in them.
- The change of the commit of work (8 files; MEASURED by `git show --numstat da57606`: these 8 and no other):
  `pipeline/blender/rooms/workshop.py` (blob cad2833c): the numbers of the controls at the head of the file, `OWN_THINGS`
  (the line of J3), `climate_reset`, `climate_dial`, `LOOSE`, three lines of the words over `pieces(R)` and, at its end,
  the control box. 65 lines in, 3 out.
  `data/rooms/workshop.json`: `own_things`, the bytes and hashes of the three files; written by the build. 50 lines in, 8 out.
  `public/rooms/workshop.glb`, `workshop_light.exr`, `workshop_air.exr`: built again.
  `public/props/climate_reset.glb`, `public/props/climate_dial.glb`: new.
  `data/props.json`: the two entries `climate_reset` and `climate_dial`, written by the build: 94 lines in, none out; no
  other entry changes.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room workshop --bake
  512 --bake-samples 64`, then `-- --room workshop --props 1`; Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192, the same
  blob on `build` 8e52e6b). The room built twice (43.4 s and 43.2 s), the props twice (0.7 s and 0.6 s); one try, the
  one that is sent:

| file | bytes | sha256, first 16 | second build | before (on `build` 854d039) |
|---|---|---|---|---|
| public/rooms/workshop.glb | 168,636 | 6dbf544c5ac81090 | the same bytes | 167,776, e49874488d23eadc |
| public/rooms/workshop_light.exr | 865,785 | 1474fb5689bc47a8 | the same bytes | 863,647, 6b357df0d3f1631c |
| public/rooms/workshop_air.exr | 16,160 | 445faee2265145dd | the same bytes | 16,157, dc774b40f4ebb268 |
| public/props/climate_reset.glb | 2,948 | fc276fbbc5c89b9f | the same bytes | new (part `reset__metal`) |
| public/props/climate_dial.glb | 3,916 | 89f45ab7d28b194f | the same bytes | new (part `dial__metal`) |

The five files in the tip 6e89ccb have these hashes (MEASURED now by `git show`). The merge of 8e52e6b changes none of my 8 files.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What is built (READ in `workshop.py`; where the night has the two parts MEASURED in a night, section 4)
- WHERE: the map's point of J3 on the north wall (40.2, 0.15) and the place of the body before it (40.2, 0.95), 0.8 m off
  the wall. The file asserts the wall point against the map. The climate panel that I built round the night's box in the
  rough pass stands as it stood: a steel panel 8 cm off the wall, open round the box, the plate of its display over the
  opening, one conduit to the ceiling.
- IN THE ROOM'S FILE, never moving, one block in `metal`, the last piece of `pieces(R)` so that every piece before it wears
  its scan where it wore it: THE CONTROL BOX, 0.34 m wide and 0.44 m high (1.03 to 1.47 m over the floor), from the wall to
  17 cm off it: the size and the front of the night's fault box, which the night leaves out now. The panel's opening is
  3 cm wider than it all round, as it was round the night's box.
- LOOSE, `climate_reset`: one part, `reset__metal`: a round button of 12 sides, 3 cm in radius, standing 3 cm out of the
  box's front, closed at its face. Its middle is 7 cm west of the panel's middle, 1.22 m over the floor.
- LOOSE, `climate_dial`: one part, `dial__metal`: a round knob of 14 sides, 3.5 cm in radius, standing 3 cm out of the box's
  front, closed at its face, and on the face a ridge 1.2 cm wide and 0.8 cm high from the middle to the rim, which shows the
  turn. Its middle is 7 cm east of the panel's middle, 1.22 m over the floor.
  The sizes and the places are the ones of the VR builder's row (READ in `src/xr/numbers.js` on `build` 8e52e6b, J3: `off`
  0.2, `height` 1.22; a `button`, `side` -0.07, `r` 0.03, `deep` 0.03, `to` 0.6; a `knob` named dial, `side` 0.07, `r`
  0.035, `deep` 0.03, `turn` -90, `start` 90, `to` 1): the faces of my two parts are 0.20 m off the wall, as its `off`.
- HOW THEY MOVE. The reset: a `slide` along its own z (out of the wall), from 0 to -0.01 m: 1 cm in. The dial: a `turn`
  about its own z through its origin, from -90 to 0 degrees: built with its ridge upright, it stands a quarter turn with
  the clock (the ridge points east, to the right of one who looks at the wall) while the fault is on, and the fix turns it
  back against the clock, as the row has it (`start` 90, `turn` -90, clockwise for one who looks at the wall).
- THE LINE OF J3 in `own_things`: `tell` 40.2, 1.37, 0.32 (the night's red mark, flat on the box's front over the two
  parts), `face` 0, 1 (the wall faces south, into the room), and `move`, two parts in the order of the job:
  `climate_reset`, `slide` along `z` from 0 to -0.01, `share` 3, `grip` 0, 0, 0.03 (the middle of its face);
  `climate_dial`, `turn` about `z` from -90 to 0, `share` 2, `grip` 0, 0, 0.03 (the middle of its face).
  `share` 3 and 2: the reset has the first 3 s of the map's 5 s and the dial the last 2, as the row has them (`to` 0.6).
- WHAT THE NIGHT DOES WITH THEM (READ in `src/game/own.js` and `things.js` on `build` 8e52e6b; MEASURED in a night,
  section 4): a `slide` goes back by itself where `back` is left out (mine is), so the reset is out while the fault waits,
  goes in as the count of its share runs while the key is held, and is out again when its share is over, when the hand
  lets go and when the job is done. A `turn` stands at rest (`to`: upright) at the title and in the night before the
  fault; when the fault starts it stands at `from` (-90, the ridge to the right); it stays where the work left it when
  the hand lets go, and stands upright again once the job is done.
- NOT BUILT: no display, no lettering, no scale round the dial, no lamp, no glow. The alarm is the night's sound. I shaped no
  noise maker, switch plate, lamp fitting or camera body.

## 3. The checks of the parts (MEASURED on the tip 6e89ccb, `data/rooms.json` folded in my clone only)
- `npm run ownthings` (the night builder's): last line "OWN THINGS PASS", exit 0 (5:37 PM MT).
- `npm run parts -- --fault J3 --tier <setting>` (the night builder's, `tools/parts.mjs` as it is on `build` 8e52e6b), exit 0 on both (67 s and 101 s, ended 5:38 and 5:40 PM MT):
  Quest setting: last line "PARTS PASS: 16 of 16 checks, seed 10, fault J3, the page's own record, 1.1 min."; its 16 lines of record all `"ok": true`.
  desktop: last line "PARTS PASS: 16 of 16 checks, seed 10, fault J3, the page's own record, 1.7 min."; its 16 lines of record all `"ok": true`.
  What its lines say of J3 (READ in the two logs, the same on both settings): the room's line is one the night takes, none
  refused; the page leaves J3 to the room (and J2, the Staff room's) and tells of the two grips `climate_reset@J3` and
  `climate_dial@J3`; at the title and in the night before the fault both stand at rest: the reset at 0 (out), its grip at
  40.13, 1.22, 0.35, the dial at 0 (upright), its grip at 40.27, 1.22, 0.35, and the night's box of the fault is left
  out; when the fault starts the dial stands at -90 and the reset has not moved; the words are "E, held: Hold the reset,
  then turn the dial back (5.0 s)"; the shares are 0 to 0.6 of the work for the reset and 0.6 to 1 for the dial; while
  the key was held the reset was in at every picture that fell in its share and went as far as 0.833 of its way in
  (`mostIn`), no two parts in at once; held for 0.5 of the fix and let go, the reset is out again and the dial still at
  -90 (its share had not come); held for half the fix the count is in the reset alone (`inTurn`); fixed, the reset is at
  0 and the dial at 0, upright; the page gave no error.
  Its last check but one, "with the record taken off no grip is told of, the part is left out and the night's box stands
  again": ok. That is the game as it is on `build` until the fold (section 9).
- THE SAME THREE on da57606 (the game of `build` 854d039, with my fold, 5:17 to 5:19 PM MT): the same last lines, 16 of 16
  on both (58 s and 81 s). There the check let go at 0.55 of the fix on the Quest setting and at 0.65 on desktop, where the
  dial had come to -78.75 (0.125 of its way) and stayed there: a `turn` stays where the work left it (MEASURED).

- `node tools/xrfix.mjs --only J3 --width 1600 --height 800 --shot <a file> --tell` (the VR builder's check of a fix done by the hand on
  the emulated Meta Quest 3; run as it is on `build` 8e52e6b, not edited; with my fold; exit 1, 670 s, ended 5:51:30 PM MT):
  last line "XRFIX FAIL"; the line before it "1 of 2 lines passed, 1 failed, of the table only J3 (iwer 2.9.2, Meta Quest 3; commit 6e89ccb; 669 s)".
- THE HAND TAKES MY PARTS (MEASURED: the tool's record has the parts as a button and a knob, the face of the button at
  40.13, 1.22, 0.35 and the dial at 40.27, 1.22, 0.35, which are the grips of my record; READ in `src/xr/fix.js`: `adopt()`
  takes a `slide` of no more than `fix.slack` 0.03 m as a button and a `turn` gripped nearer its axis than `fix.wrist` as a
  knob turned by the wrist, and the row's own shapes are not drawn then). In its picture no plain shape of the VR
  builder's stands before the box.
- ITS FIRST LINE, FAIL (READ in the log; the numbers are the tool's): "the left hand's first finger holds the button in,
  then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules'
  5 s for this fault"; "the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned
  80.25 degrees against the clock, the dial 90"; "before the push, the left trigger held 1 s with the finger in front of the
  button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the
  dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again".
- WHICH PART OF THE LINE FAILS (MEASURED from the tool's record `out/work/xrfix.json` set against the line's test in
  `tools/xrfix.mjs`, READ): every part of the test holds (fixed in 5 s where 5 to 6 are let; the trigger and the early grip
  count nothing; the order 1, 2; the body still; nothing carried; the prompt; the cap out; the pointer at 0) but one: the
  hand's turn, 80.25 degrees, where the test wants the dial's 90 less `fix.behind` (8) less 1 = 81 or more. It misses by 0.75
  of a degree.
- WHY, AS FAR AS I SEE IT (WORKED OUT from the code, READ; not checked by a run). The tool's hand turns as far as the dial
  has come since it took it, and 6 degrees more (`LEAD` in `tools/xrfixdo.mjs`). So 80.25 says the dial stood 74.25 degrees
  on when the rules had the fault fixed: 15.75 degrees, 0.35 s of its 2 s, behind the count. My dial is posed by the night
  (`src/game/things.js`, `moveParts`): it follows the count, which goes on in quarter seconds, "at the pace of the work
  itself", so it is always behind by a quarter second and what the picture adds. The VR builder's own knob followed at up to
  1.5 times that pace (`fix.lead` 1.5 in `src/xr/numbers.js`) and read 83.62 in the same line (READ in
  `kit/mail/cast-builder-157-vr-builder-mail-xr-43.md`, a run on c5d3881: PASS there). The same is MEASURED in the second
  line: with 3.5 s worked and the grip opened the pointer stood at 76.5 degrees and 2 s later at 67.5, where 3.5 s of the
  count are. NOT RUN by me: the same check on `build` 8e52e6b without my parts.
- WHAT I TAKE FROM IT. The fix by hand works with my parts in the emulated headset, and the tool's bar for the turn of
  the hand is missed by 0.75 of a degree because the night's dial comes on a little later than the VR builder's. The bar,
  the hand of the tool and the pace of the night's parts are not mine. One way that is mine, NOT TRIED and not my wish: the
  shares of my record. At 3 and 2 (the row's `to` 0.6) the dial has 2 s; WORKED OUT, with 2.5 s for each part (shares 1 and
  1) the same 0.35 s behind would be 12.6 degrees and the hand's turn 83.4. It would part my record from the row's `to` 0.6
  and from the button's 3 s. I change nothing without your word.
- ITS SECOND LINE, PASS: "the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s
  later, the cap out again (it was 0.3 cm in under the finger); pushed again to the end of the button's part (3 s), the hand
  to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 67.5
  degrees; the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and
  turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)". The cap went 0.3 cm in under the finger where
  the night has it 1 cm in at the end of its part: READ, `fix.in` 0.006 m is where the push counts.
- ITS MEASURE LINES: "the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22
  m up; the body stood at 40.25, 0.95; the head at 1.7 m"; "the middle of the dial is at 40.27, 1.22, 0.35". The body
  stood at 40.25, where the map's place of the job is 40.2 (READ in `data/map.json`); the same in the VR builder's own run
  (READ in xr-43); why is NOT LOOKED INTO.
- ITS PICTURE (`out/work/j3/tip/xr/x-J3.jpg`, both eyes side by side, 4 s worked; not sent: four pictures a mail). I see,
  from above (the head at 1.7 m): the box in the flashlight's disc; the red mark; under it the reset as a dark ring and,
  right of it, the pale left glove closed on the dial, which it hides; the words "Hold the reset, then turn the dial back
  (1.0 s)" over them; no other shape before the box.
  What this cannot know is said in the tool's head: whether a real hand finds the parts on a Quest 3 is UNKNOWN.

## 4. What I see (pictures 1 to 3; MEASURED: a scratch tool of mine, `out/work/jx/throw.mjs`, not in `tools/` and not committed)
The tool is made after the night builder's `tools/parts.mjs`: a night of the game, seed 10, J3 broken, the body put at the
map's place for the job (40.2, 0.95), the eye turned to the map's wall point at 1.22 m, the key E held with the clock let on
a step at a time, pictures with the fault on, with the key held at 6 and at 16 of the 20 steps (1.5 s and 4 s of the 5), and
fixed, the flashlight on and off, on both settings: pictures of 960 by 540, no page error. Run on da57606 with my fold (5:19 to 5:26 PM MT), 140 s on the Quest setting and 226 s on
desktop; not run again on the tip. What the night says of the two parts in those pictures (READ in the tool's record, the
same on both settings): the fault on, nothing done: the reset at 0, its grip at 40.13, 1.22, 0.35, the dial at -90, its
grip at 40.27, 1.22, 0.35; E held, 1.5 s worked: the reset at -0.005 (half its way in), its grip at 40.13, 1.22, 0.345, the
dial at -90; E held, 4 s worked: the reset at 0 (out again), the dial at -45; fixed: the reset at 0, the dial at 0. The
pictures with the flashlight off are taken one step of the clock later than those with it on (1.75 s: the reset at
-0.0058; 4.25 s: the dial at -33.75; said under each).
- FROM THE MAP'S PLACE FOR THE JOB, FLASHLIGHT ON (pictures 1 and 2, left column; the body 0.8 m before the map's wall
  point). The panel is a dark upright slab; in it the box's front, lit in its right part by the beam; over the two parts
  the night's mark, a red bar; under it, side by side, the two parts. THE DIAL (right) is a round shape with a ridge
  that POINTS TO THE RIGHT while the fault is on, HALF WAY UP (to the upper right) with E held 4 s, and UPRIGHT when
  fixed: the turn is told. THE RESET (left) is a round shape in the beam's edge, darker than the dial; that it goes in
  (half a centimetre in the picture of 1.5 s, one centimetre at its end) IS NOT TOLD in the pictures: the three look alike
  there. Right of the box a thin black upright line: the gap between the box and the panel's opening, 3 cm wide, seen
  from the side (WORKED OUT from the numbers of the file: from that place 6 mm of it shows).
- THE BEAM'S BRIGHT DISC LIES TO THE RIGHT OF THE TWO PARTS AND BELOW THEM, as at the phone of the Staff room. MEASURED
  in the pictures of 960 by 540 with the fault on (Quest setting, then desktop): the reset reads 10.8 and 11.3 of 255, the
  dial 44.3 and 45.1, the box's front under them 56.7 and 56.1, the panel right of the box 114.6 and 112.9; the pixels over
  150 of 255, the mark left out, have their middle at 580, 347 and 579, 346: 100 and 99 pixels right of the picture's
  middle and 77 and 76 under it. A player who turns the eye a little to the left and up has both parts in the disc; NOT
  TRIED in a picture. The beam is the game's, not the room's.
- THE SAME, FLASHLIGHT OFF (right column). The mark, red, then green, and the game's words; a dark slab round them. THE
  TWO PARTS ARE NOT MADE OUT at the size of the picture (the numbers: the first things, BLACK ON DARK). Brightened four
  times the panel, the box's edge and the two parts come up as faint darker arcs on the box's front; the dial's ridge is
  not told there. Not cured: no lamp, no glow (your mail 455).
- THE MARK IS THE NIGHT'S (the room gives its place alone): a bright red-orange in some pictures and a dark red in others
  while the fault is on (it blinks), a green when fixed. With the flashlight off it is the brightest thing in the view
  beside the game's words.
- NEARER, IN STILLS, NO FAULT ON (picture 3). From 1.6 m straight before the panel, flashlight on: the panel is a pale
  slab with rust streaks of the metal's scan; the box in it is told by dark lines at its left, its top and its right (the
  opening round it, in the box's shadow); THE TWO PARTS ARE TWO SMALL DARK ARCS, side by side: from there they do not read
  as a button and a dial. From 0.8 m from the right (east), flashlight on: the box stands out of the panel as a block;
  on its front the reset, a plain round stub, and the dial, a round stub with a small upright block on its face (the
  ridge, upright: no fault is on); the box's east flank lit, the dark gap of the opening beside it; A SMALL BRIGHT
  THREE-CORNERED SPOT at the foot of that gap (what it is: NOT LOOKED INTO; I take it for the lit wall seen through the
  gap under the box); at the left edge the flashlight's shadow of the box has a saw-toothed edge (the game's shadow).
  Flashlight off, both: dark shapes; brightened four times the box and the two round stubs are told, and the opening
  round the box is a paler line.
- No pixel at 0, 0, 0 in any of the 16 night pictures and the 8 stills the three sheets are made of (MEASURED). Pixels with
  a channel at 255: in the night pictures the bright red mark's (1,585 in each of five pictures of the Quest setting,
  1,394 and 1,416 in two of desktop, none in the other nine); in the stills with the flashlight on the beam's middle (295
  and 199 from the front, 24 and 0 from the side); none in the four stills with it off.

## 5. The room stays dark (mail 262, d): the measure point and the rows of the hide H5
- WHAT THE BEFORE LACKS (a flaw of my run, found after it). The "before" of the rows of H5 and of the measure point's
  stills was made with `data/props.json` of `build` 854d039, which does not hold the Staff room's handset of rooms-c-36 yet
  (rooms-c-36 is not on `build`); the "after" holds it. So before and after differ in the handset too, not in J3's files
  alone. The stills name J3's two parts alone, so the handset is in neither. In the nights of the rows of H5 the handset
  hangs in the after and not in the before: it hangs in the Staff room, behind walls from the spray booth (WORKED OUT
  from the map, not looked at in a picture). The rows are the same before and after but for one hundredth, so nothing
  hangs on it; NOT RUN AGAIN. The twelve points I did measure again, with the list of 35add17 that holds the handset
  (section 6).
- THE MEASURE POINT (picture 4; MEASURED: `npm run still -- --take spot --eye 30.4,1.62,1.4 --aim 36,1.4,9.7 --tier <setting>
  --torch 0 --w 1600 --h 900`, before with the files of the Workshop and `data/props.json` of `build` 854d039 in the tree
  of da57606 and the two props' files put aside, after on da57606 with `--things climate_reset@J3=1,climate_dial@J3=1`; my
  fold both times; see "what the before lacks" above). Quest setting: mean 15.65 of 255 before and after, the share over 16 of 255 18.79 and 18.78 in 100,
  the darkest twentieth 7.59 and 7.59; desktop: 13.34 and 13.34, 22.00 and 21.99, 4.30 and 4.30. No pixel at 0, 0, 0.
  Pixels that differ by more than 2 of 255 between before and after: 177 of 1,440,000 (Quest setting; 47 up, 130 down, at
  most 10.07, two of them down by more than 10) and 168 (desktop; 42 up, 126 down, at most 8.86), all within x 766 to
  1,295, y 511 to 804 of the still: the lit floor in the middle and right of the view. Why they differ there: NOT LOOKED
  INTO (the room's light is baked again with the box in the room; the box itself is not in this view). With the two parts
  named the still draws 2 calls more (93 to 95 on the Quest setting, 109 to 111 on desktop) and 82 triangles more.
- THE ROWS OF THE HIDE (MEASURED; `npm run play -- --only hides|hidesee --who H5 --shots`, before and after as above, on the
  same merged game; before 4:46 to 5:01 PM MT, after 5:01 to 5:17 PM MT). The row that makes up each count and is not in the
  tables is the check's own row `errors` (the page gave no error): PASS in all eight runs:

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H5, 6 m | 7 by 24.1, FAIL | 7 by 24.1, FAIL |
| desktop H5, 3 m | 162 by 25.3, PASS | 162 by 25.3, PASS |
| desktop H5-lamplighter, 6 m | 29 by 36.4, PASS | 29 by 36.4, PASS |
| desktop H5-lamplighter, 3 m | 144 by 40.2, PASS | 144 by 40.2, PASS |
| desktop H5-listener, 6 m | 23 by 34.8, PASS | 23 by 34.8, PASS |
| desktop H5-listener, 3 m | 204 by 27.5, PASS | 204 by 27.5, PASS |
| desktop last line | `PLAY FAIL: 6 pass, 1 fail` | `PLAY FAIL: 6 pass, 1 fail` |
| quest H5, 6 m | 7 by 27.2, FAIL | 7 by 27.2, FAIL |
| quest H5, 3 m | 165 by 28.7, PASS | 165 by 28.7, PASS |
| quest H5-lamplighter, 6 m | 40 by 29.2, PASS | 40 by 29.2, PASS |
| quest H5-lamplighter, 3 m | 154 by 37.9, PASS | 154 by 37.9, PASS |
| quest H5-listener, 6 m | 34 by 29.8, PASS | 34 by 29.8, PASS |
| quest H5-listener, 3 m | 238 by 28, PASS | 238 by 28, PASS |
| quest last line | `PLAY FAIL: 6 pass, 1 fail` | `PLAY FAIL: 6 pass, 1 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H5 | 12.82 / 0.01 PASS | 12.82 / 0.01 PASS |
| desktop last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |
| quest H5 | 14.71 / 0.01 PASS | 14.70 / 0.01 PASS |
| quest last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: quest hides H5 as left: before 14.71, after 14.70
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 15.654 -> 15.655 | 18.79 -> 18.78 | 7.59 -> 7.59 | 54.66 -> 54.66 | 0 -> 0 | 177 (47, 130) | 93 -> 95 | 255931 -> 256013 |
| desktop | 13.336 -> 13.336 | 22.00 -> 21.99 | 4.30 -> 4.30 | 47.24 -> 47.23 | 0 -> 0 | 168 (42, 126) | 109 -> 111 | 318947 -> 319029 |

## 6. Draw calls (MEASURED; `npm run measure -- --point <the twelve>`, before and after on the same merged game, the tree of da57606)
Before: the Workshop's files of my merge 35add17 (the room's three, its record and `workshop.py`; they are those of `build`
854d039, MEASURED by `git diff`) and the `data/props.json` of 35add17 (it holds the handset of rooms-c-36) put into the tree of
da57606, the two props' files put aside, folded; after: the files of da57606; `npm run measure -- --point <the twelve>`, 24
rows each. The two trees differ in J3's files alone. All 24 rows "under" before and after. A first run of the before with the
`data/props.json` of 854d039 (without the handset) read 2 calls lower at three points (`corridor` 142, `workshop` 81, `plant`
83) and is not the before of the table: the file is kept beside it as `measure-with-the-props-list-of-854d039.json`.

### the twelve points, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 24 rows each)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| court-nw, quest | under -> under | 94 | 26 | 162 | 333488 | 508697 | 48 | 59 | 132 -> 134 | trianglesWhole 310593 -> 310675 |
| court-west, quest | under -> under | 110 | 28 | 192 | 348878 | 531893 | 49 | 61 | 137 -> 139 | trianglesWhole 310593 -> 310675 |
| hall-corner, quest | under -> under | 61 | 15 | 107 | 127934 | 194510 | 41 | 56 | 123 -> 125 | trianglesWhole 310593 -> 310675 |
| corridor, quest | under -> under | 82 -> 86 | 20 -> 22 | 144 -> 150 | 113954 -> 114098 | 174758 -> 174974 | 43 | 56 | 122 -> 124 | trianglesWhole 310593 -> 310675; shadowTriangles 53150 -> 53222 |
| antiq, quest | under -> under | 49 | 14 | 84 | 81914 | 125140 | 39 | 54 | 124 -> 126 | trianglesWhole 310593 -> 310675 |
| paintings, quest | under -> under | 76 | 13 | 139 | 148724 | 233202 | 44 | 61 | 132 -> 134 | trianglesWhole 310593 -> 310675 |
| staff, quest | under -> under | 43 | 12 | 74 | 71066 -> 71086 | 108704 -> 108734 | 36 | 53 | 118 -> 120 | trianglesWhole 310593 -> 310675; shadowTriangles 33428 -> 33438 |
| storage, quest | under -> under | 56 | 17 | 95 | 79044 -> 79064 | 121006 -> 121036 | 41 | 52 | 118 -> 120 | trianglesWhole 310593 -> 310675; shadowTriangles 37082 -> 37092 |
| workshop, quest | under -> under | 48 | 13 | 83 | 72296 -> 72316 | 110674 -> 110704 | 39 | 53 | 118 -> 120 | trianglesWhole 310593 -> 310675; shadowTriangles 33918 -> 33928 |
| plant, quest | under -> under | 49 | 13 | 85 | 68392 | 105210 | 41 | 54 | 118 -> 120 | trianglesWhole 310593 -> 310675 |
| line-galleries, quest | under -> under | 82 | 16 | 148 | 196923 | 314138 | 51 | 59 | 133 -> 135 | trianglesWhole 310593 -> 310675 |
| line-north, quest | under -> under | 63 | 14 | 112 | 112656 | 179756 | 40 | 54 | 121 -> 123 | trianglesWhole 310593 -> 310675 |
| court-nw, desktop | under -> under | 110 | 26 | - | 852006 | - | 52 | 76 | 141 -> 143 | trianglesWhole 995590 -> 995672 |
| court-west, desktop | under -> under | 126 | 28 | - | 867396 | - | 53 | 78 | 146 -> 148 | trianglesWhole 995590 -> 995672 |
| hall-corner, desktop | under -> under | 77 | 15 | - | 190950 | - | 45 | 73 | 125 -> 127 | trianglesWhole 995590 -> 995672 |
| corridor, desktop | under -> under | 98 -> 102 | 20 -> 22 | - | 113970 -> 114114 | - | 47 | 73 | 123 -> 125 | trianglesWhole 995590 -> 995672; shadowTriangles 53150 -> 53222 |
| antiq, desktop | under -> under | 65 | 14 | - | 81930 | - | 43 | 71 | 125 -> 127 | trianglesWhole 995590 -> 995672 |
| paintings, desktop | under -> under | 92 | 13 | - | 216740 | - | 48 | 78 | 134 -> 136 | trianglesWhole 995590 -> 995672 |
| staff, desktop | under -> under | 59 | 12 | - | 71082 -> 71102 | - | 40 | 70 | 119 -> 121 | trianglesWhole 995590 -> 995672; shadowTriangles 33428 -> 33438 |
| storage, desktop | under -> under | 72 | 17 | - | 79060 -> 79080 | - | 45 | 69 | 119 -> 121 | trianglesWhole 995590 -> 995672; shadowTriangles 37082 -> 37092 |
| workshop, desktop | under -> under | 64 | 13 | - | 72312 -> 72332 | - | 43 | 70 | 119 -> 121 | trianglesWhole 995590 -> 995672; shadowTriangles 33918 -> 33928 |
| plant, desktop | under -> under | 65 | 13 | - | 68408 | - | 45 | 71 | 119 -> 121 | trianglesWhole 995590 -> 995672 |
| line-galleries, desktop | under -> under | 98 | 16 | - | 463941 | - | 55 | 76 | 138 -> 140 | trianglesWhole 995590 -> 995672 |
| line-north, desktop | under -> under | 79 | 14 | - | 175672 | - | 44 | 71 | 123 -> 125 | trianglesWhole 995590 -> 995672 |

- WHAT IT COSTS: two parts (`reset__metal`, `dial__metal`), READ in the file. Where the check counts them, at `corridor`:
  4 calls more for one eye (82 to 86 on the Quest setting, 98 to 102 on desktop), 2 of them in the shadow map (20 to 22),
  so 6 more in the frame of two eyes (144 to 150); 144 triangles more for one eye. At the other eleven points no call more.
  The box is in the room's metal and adds no call: 20 triangles more at `staff`, `storage` and `workshop`. Why `corridor`
  alone counts the two parts and the Workshop's own point does not: NOT LOOKED INTO (as the handset in rooms-c-36).
- `geometries` rises by 2 at every point: the two parts'. No count of textures or programs changes.
- THE FIRST BEFORE, WHICH IS NOT IN THE TABLE: with `data/props.json` of `build` 854d039 (no handset in it) the same twelve
  points gave `corridor` 142, `workshop` 81 and `plant` 83 for the frame of two eyes: 2 less each than the table's before:
  the handset's 2 of rooms-c-36 (its mail, section 6). The table's before holds the handset, as the after does.
- THE HIGHEST FRAME OF TWO EYES on the Quest setting in the 46 rows of the check on 6e89ccb: 192 of 200, at `court-west` (section 7).

## 7. The six checks
ALL SIX RAN ON 6e89ccb, once each, 5:34:32 PM MT to 6:27:14 PM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 59 s, ended 5:35:31 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 118 s, ended 5:37:29 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 5:37:30 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; so that the page reads the Workshop's new record and the Staff room's of rooms-c-36; the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 658 s, ended 6:02:28 PM MT; 46 rows, EVERY ROW "under".
  `corridor`, Quest setting: 86 draw calls, of them 22 in the shadow map, the frame of two eyes 150 calls (budget 200) and 174,974 triangles, 114,098 triangles of one eye, 43 programs, 56 textures: "under".
  `workshop`, Quest setting: 48 draw calls, of them 13 in the shadow map, the frame of two eyes 83 calls (budget 200) and 110,704 triangles, 72,316 triangles of one eye, 39 programs, 53 textures: "under".
  `court-west`, Quest setting: 110 draw calls, of them 28 in the shadow map, the frame of two eyes 192 calls (budget 200) and 531,893 triangles, 348,878 triangles of one eye, 49 programs, 61 textures: "under".
  `corridor`, desktop: 102 draw calls, of them 22 in the shadow map, 114,114 triangles of one eye, 47 programs, 73 textures: "under".
  `workshop`, desktop: 64 draw calls, of them 13 in the shadow map, 72,332 triangles of one eye, 43 programs, 70 textures: "under".
  `court-west`, desktop: 126 draw calls, of them 28 in the shadow map, 867,396 triangles of one eye, 53 programs, 78 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 619 s, ended 6:12:47 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 192 and 192, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 54,598 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 202 and 202, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 36,815 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 867 s, ended 6:27:14 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-36 (the same machine, on c154e95, which held `build` 624d9f7), calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 46 rows that both hold (0 rows of the check have no row there): these rows differ: `court-se` Quest setting: calls 76 -> 75, shadowCalls 20 -> 19, triangles 312968 -> 310968, frameCalls 132 -> 131, frameTriangles 479125 -> 477125; `corridor` Quest setting: calls 82 -> 86, shadowCalls 20 -> 22, triangles 113954 -> 114098, frameCalls 144 -> 150, frameTriangles 174758 -> 174974; `dock` Quest setting: calls 36 -> 34, shadowCalls 10 -> 9, triangles 54918 -> 50918, frameCalls 62 -> 59, frameTriangles 84586 -> 78586; `staff` Quest setting: triangles 71066 -> 71086, frameTriangles 108704 -> 108734; `storage` Quest setting: triangles 79044 -> 79064, frameTriangles 121006 -> 121036; `workshop` Quest setting: triangles 72296 -> 72316, frameTriangles 110674 -> 110704; `court-se` desktop: calls 92 -> 91, shadowCalls 20 -> 19, triangles 831486 -> 829486; `corridor` desktop: calls 98 -> 102, shadowCalls 20 -> 22, triangles 113970 -> 114114; `dock` desktop: calls 52 -> 50, shadowCalls 10 -> 9, triangles 54934 -> 50934; `staff` desktop: triangles 71082 -> 71102; `storage` desktop: triangles 79060 -> 79080; `workshop` desktop: triangles 72312 -> 72332.

## 8. Decisions
- A CONTROL BOX OF THE ROOM WHERE THE NIGHT'S BOX STOOD. The night leaves its box out for a fault the room shapes; without a
  body there the panel's opening would be a hole to the wall and the two parts would hang in the air. The box has the
  night's size and front, so that the mark, the row of the VR builder and the panel's opening all fit as they did.
- THE BOX IS THE ROOM'S METAL, THE TWO PARTS ALONE ARE LOOSE: no part more to draw for the box.
- THE SIZES AND THE PLACES OF THE TWO PARTS ARE THE VR BUILDER'S ROW (section 2), so that the hand finds them where it
  found its own; tried against no other.
- THE RESET GOES 1 cm IN. My choice: a third of its 3 cm, and inside the 3 cm of `fix.slack` in `src/xr/numbers.js`, under
  which the hand code takes a `slide` as a button (READ in `src/xr/fix.js`).
- THE DIAL IS BUILT UPRIGHT AND STANDS TURNED WHILE THE FAULT IS ON (`from` -90, `to` 0): upright is "nothing wrong". The
  night has it upright before the fault, turned when the fault starts and upright again when the job is done (MEASURED by
  the night builder's check, section 3): so the dial itself shows the fault to one who lights it, beside the mark.
- THE RIDGE on the dial's face is what shows the turn: without it a round knob turned is the same picture.
- THE MARK OVER THE TWO PARTS (40.2, 1.37, 0.32), flat on the box's front: under the two it would lie where the hand is.
- TWO MERGES OF `build` IN THIS PIECE: 854d039 before the work (35add17) and 8e52e6b after it (6e89ccb), since `build` moved
  while the rows ran. Neither changes a file of mine.
- `build` MOVED WHILE THE CHECKS RAN: 52b4663 ("Merge check-141"; it holds rec191, night-48b and check-141), 17 commits past 8e52e6b. It changes 64 files: 52 under `kit/`, 8 under `deliver/`, `out/play.json`, `tools/play-eye.py`, `tools/telllight.mjs` and 1 line of `config/rules.json` (the tell light), and no file of a room or of a prop (MEASURED: `git diff --name-only 8e52e6b origin/build`). I send the piece as it is on 6e89ccb (your mails 436 and 443) and did not merge again: the six checks, the parts check and the VR builder's check ran on 6e89ccb. `git merge-tree --write-tree team/rooms-c origin/build` exits 0: the merge is clean.

## 9. Open items
- NEW, FIRST: the VR builder's check of the fix by hand fails one line for J3 by 0.75 of a degree of the hand's turn
  (section 3, REQUEST 2). Not cured: the bar, the tool's hand and the pace of the night's parts are not mine.
- NEW: THE RESET'S PUSH IS NOT TOLD IN A PICTURE (1 cm in, seen from the front; section 4). The night's count and the
  mark tell it. For the quality rounds: a longer way in, or a collar round the button that shows how far it is in.
- NEW: THE BEAM LIES BESIDE THE TWO PARTS from the map's place for the job (section 4), as at the phone of the Staff room.
- NEW: A SMALL BRIGHT THREE-CORNERED SPOT at the foot of the gap between the box and the panel, seen from the east from
  0.8 m (picture 3, rows 3 and 4); NOT LOOKED INTO.
- NEW: FROM 1.6 m THE TWO PARTS DO NOT READ AS A BUTTON AND A DIAL (two dark arcs; picture 3, rows 1 and 2).
- NEW: BLACK ON DARK WITH THE FLASHLIGHT OFF (pictures 1 to 3; your mail 455: it stands for the rough pass and goes on the
  list for the quality rounds). Not cured: no lamp, no glow.
- NEW: UNTIL THE FOLD the page does not read the line of J3: the two parts are left out and the night's own box stands at
  the fault, in the place of my control box (the same size, the same front: WORKED OUT, the two lie face in face there
  until the fold). REQUEST 1.
- NEW: A STILL (`npm run still`) leaves the two parts out unless they are named: `--things climate_reset@J3=1,climate_dial@J3=1`.
- NEW: no display, no lettering, no scale (section 2). For the quality rounds.
- Carried from rooms-c-36, the Staff room: no stage of listening; two handsets in the headset (R380); the beam beside the
  phone from the place of the job; the handset black on dark; no cord, no dial.
- Carried, your mail 476: H4-6m, H5-6m and H6-6m stay recorded and not cured in the rough pass; I measure the four rows of
  455-4 after J4 and send the numbers; H19-6m is mine. Then 465-1, 464-1, 472-1.
- Carried, the Paintings gallery: the drinks table (your open list, unchanged); the confessional; the leaf stands and does
  not bang; the window's light on the floor baked without the east leaf; the pull and the latch black in the dark (the
  latch: your mail 472-1); whether the body walks through the open leaf, not tried; a still needs `--things`.
- Carried: the join of the leaf's iron into its wood (your mail 455: kept in my clone, nothing of it sent; `court-west`
  stays at 192 of 200).
- Carried: the Great Hall (the lens one flat white pane; the skirting's bright strip; the pale smear on camera 2; the Listener
  thin at 6 m), the Service corridor (mail 315), the Plant room (the lever black for a part of the throw; the red wash at
  the present strength).

## 10. REQUEST lines
- REQUEST 1: the Play settings builder: the fold of the Workshop's record into `data/rooms.json` (`node pipeline/rooms.mjs`),
  so that the page reads the line of J3 (`own_things`: `tell`, `face`, `move` with the two parts `climate_reset` and
  `climate_dial`). `npm run parts -- --fault J3` on both settings and `npm run ownthings` pass with my local fold (section 3).
- REQUEST 2: the VR builder: J3 by hand in the headset takes the room's two parts since this piece, and ONE LINE OF `tools/xrfix.mjs --only J3`
  FAILS BY 0.75 OF A DEGREE (section 3): the hand's turn of the dial reads 80.25 degrees where the line wants 81 (90 less
  `fix.behind` 8 less 1); the fault is fixed in 5 s, every other part of the line holds, the second line passes. The night
  poses the dial behind the count by about 0.35 s (15.75 degrees), the row's own knob stood 12.4 behind. Whether the bar
  of the line, the lead of the tool's hand (6 degrees) or the pace of the night's parts is the one to move is theirs and
  yours to say. My parts, for their numbers: the reset is the loose shape `climate_reset` (the night's body
  `climate_reset@J3`), a `slide` along `z` from 0 to -0.01 m (1 cm in), `back` true, share 3, its grip at 40.13, 1.22, 0.35;
  the dial is `climate_dial` (`climate_dial@J3`), a `turn` about `z` from -90 to 0 degrees, share 2, its grip at 40.27,
  1.22, 0.35, on its own axis. The row J3 of `src/xr/numbers.js` on 8e52e6b (READ, unchanged): `off` 0.2, `height` 1.22, the
  button `side` -0.07, `r` 0.03, `deep` 0.03, `to` 0.6; the knob `side` 0.07, `r` 0.035, `deep` 0.03, `turn` -90, `start`
  90, `to` 1. Where mine differ (the row's own places READ in the MEASURE lines of its mail xr-43: the button's face at 40.13,
  1.22, 0.35, the dial at 40.27, 1.22, 0.38): the button's face is at the same place; THE DIAL'S GRIP IS 3 CM NEARER THE
  WALL (0.35, not 0.38: my dial stands 3 cm out of the box's front, which is at 0.32, and the grip is on its face); the
  button goes 1 cm in where the row has no travel of its own (`fix.travel` 0.015 m); the sides, the height, the radii, the
  turn and the shares are the row's.

## 11. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-37-1-climate-controls-from-the-place-of-the-job-quest-flashlight-on-and-off.jpg` (1,600 by 1,926): the Quest
   setting; four rows (the fault on; E held 1.5 s; E held 4 s; fixed), the flashlight on at the left and off at the right.
   The right pictures of rows 2 and 3 are taken one step of the clock later than the left ones (1.75 s and 4.25 s; said
   under each). Seen at 480 wide: at the left a warm disc on a dark blue wall, in its upper left part a dark slab with a
   red or green bar and two small round marks under it; at the right the slab and the bar alone. At full size, part by
   part: as section 4 says; the game's white dot under the mark, the game's words under the panel. Brightened four times:
   the wall comes up an even blue, the panel a darker slab, the box's edge and the two parts faint arcs; the disc burns
   out; nothing appears that the plain picture hides. What is wrong: the beam is beside the two parts; the reset's push is
   not told; with the flashlight off the two parts are not made out.
2. `rooms-c-37-2-climate-controls-from-the-place-of-the-job-desktop-flashlight-on-and-off.jpg` (1,600 by 1,926): the same on
   desktop. Seen at 480 wide: as picture 1; the mark is a dark red in the four pictures of rows 1 and 2 and a bright red
   in row 3. At full size, part by part: grain on the wall; the parts as in picture 1. Brightened four times: grain all
   over, the two parts two darker arcs under the mark. What is wrong: as picture 1.
3. `rooms-c-37-3-climate-controls-nearer-both-settings-flashlight-on-and-off.jpg` (1,600 by 1,926): stills, no fault on;
   front from 1.6 m (field of view 50 degrees) and from the east from 0.8 m (35 degrees), both settings, the flashlight on
   at the left and off at the right. Seen at 480 wide: at the left a pale slab in a warm disc with a dark frame in it, and
   under it a lit block with two round stubs; at the right dark shapes. At full size, part by part: as section 4 says.
   Brightened four times: with the flashlight on the panel burns out; with it off the box and the two stubs are told and
   the opening round the box is a paler line at its left, its top and its right. What
   is wrong: from the front the two parts are two arcs; the bright spot at the foot of the gap; the saw-toothed shadow edge.
   The first two pictures from the side (from 1.7 m, from the south-east) showed a dark slab and no part: the eye stood
   behind a thing of the room; I made them again from 0.8 m and sent these; the first two are kept in my clone.
4. `rooms-c-37-4-workshop-measure-point-flashlight-off-before-after.jpg` (1,600 by 986): the measure point of the Workshop,
   flashlight off, before and after, both settings. Seen at 480 wide: a dark blue room, a table as a dark shape at the
   left, a pale patch on the floor, a small bright fitting over a doorway in the middle, a lit grey slab right of it,
   bright slits at the upper right; before and after cannot be told apart by eye.
   At full size, part by part: the same; a tall dark upright edge at the right. Brightened four times: grain on desktop,
   next to none on the Quest setting; a pale hood over the table, a door's casing at the far left; nothing appears that the
   plain picture hides. The pixels that differ: section 5.
