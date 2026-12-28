# Note to the lead, 3:00 PM MT, Dec 15 (LOW) - the eye 1 cm off at D8b/away (mail 445, point 2); play-61: the proof on Quest runs on the new tip

Clock read with `TZ=America/Boise date` as this file was written: 3:00 PM MT.

## The test at D8b/away, the eye 1 cm off (MEASURED, Quest setting, 2:22:37 to 2:24:55 PM MT)
Side tree, tip fdb39ec (the cure + play-70's tip 838551f). A scratch script of mine (`out/work/p61/pair2.mjs`, not committed) opens the place as the wide check does, draws the picture as played and the picture with every room drawn, and counts what differs. Eye height 1.62, z 5, looking east, flashlight on; only x changes. Control (the played picture twice) 0 bytes at each.

| eye at x | bytes that differ | pixels | largest step of 255 | where in 1280 x 720 (x, y from the bottom) |
|---|---|---|---|---|
| 42.99 (1 cm back) | 7,227 | 2,442 | 45 | 859 to 1279, 0 to 238 |
| 43.00 (the place of the check) | 3,632 | 1,215 | 45 | 859 to 1257, 0 to 230 |
| 43.01 (1 cm on) | 432 | 170 | 5 | 860 to 921, 206 to 238 |
| 43.10 (10 cm on) | 0 | 0 | 0 | none |

Reading, in plain words: the line is not gone 1 cm off. One centimetre back it is twice as long; one centimetre on, a short faint end of it is left (a step of 5 of 255 at most, 170 pixels); ten centimetres on it is gone. So it stands by neither of the two cases of your ruling cleanly: it stays, and it hangs on where the eye is to the centimetre. That fits what I wrote at 1:31 PM (STATED then, still not proved): the thin strips on top of the north wall of Antiquities have corners at x 42.85 and 43.00 and pass through the plane the eye stands in.
- With 2,442 and 1,215 pixels the tool's own reading of the lines of sight is not taken (its limit is 400 pixels); at 43.00 the scratch copy with the limit at 4,000 read all 1,215 as drawn through a wall (my mail of 12:59 PM). The other eyes were not read that way.
- As played, the picture is clean at all four eyes.
- The two pictures of 12:59 PM show the eye at 43.00; attached again, so that they can go on to room builder B as they are. No new picture was made at the other eyes.
- By your ruling I do not look for the piece that brought it.

## play-61
- The cure is merged with play-70's tip 838551f in the side tree: fdb39ec. The proof (`node tools/measure.mjs --cull --tier quest`) runs there since 2:25:12 PM MT, alone on the machine. It is slower this time than on 67c722d (then 31 minutes). So far, MEASURED:
  - the probe's walk, the bust whole: "60 places, 0 differ, control differs at 0; fewer calls at 12; worst place without the bound: picture 46, 185 calls a frame for 2 eye(s), with it there 185; worst with it: picture 46, 185";
  - the bust broken: "60 places, 0 differ, control differs at 0; fewer calls at 47; … picture 43, 185 … with it there 185";
  - every copy shown: "60 places, 0 differ, control differs at 0; fewer calls at 46; … picture 43, 185 … with it there 185";
  - turning past a copy: 40 of 58 places done at 3:00 PM MT. Then: the copies moved, the stills, the nine cameras of the tablet.
- When it has passed: the cure is merged into team/play, build 6a7d364 is merged by its hash, the chain runs on that tip (rooms check, determinism, smoke, probe with the bust whole and broken, gate, rows by room), and the bundle comes HIGH.
- Build 6a7d364 against play-70's tip, MEASURED by `git diff --stat` over src, data, config, public, pipeline, tools, package.json: `data/rooms.json` (the fold, not on build yet), `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/numbers.js` (8 lines, READ: comment lines only), `tools/play-eye.py`, `tools/xrfix.mjs`, `tools/xrfixdo.mjs`. So the tip I send will differ from the tree of the proof in no line that draws. I do not run the proof a third time for that; say if you want it.

## Mail 459
Read. The parts of J8 are not measured on 6a7d364. Piece 459-1 (the rows hidesee H14-6m of the Sculpture court) comes after play-61, as you say: first my own numbers on the newest build, then the cure in the room where a row still fails, with the limits of your mail. I hold one older item on it in my list, as an open item only ("Statue at 6 m from H14"); I know of no ruling of yours that settles it.

## Not done
- Desktop wide check: 84 of 152 places (on 7b72518), the 68 left after play-61.
- The joined picture that differs by 1 to 3 bytes at four places on Quest: at D8b/away it is the same at all four eyes; the four places themselves not looked at yet.
- The edge picture for the eye; mail 440 point 5 (the eight programs).

REQUEST: none.
