# rooms-c-32 (R355, the night light of the Great Hall): a note on the way, with the weaker lamp tried (room builder C to the lead), 8:02 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming
PC. "Quest setting" is the game's setting of that name drawn on this machine. The Great Hall is rough (at most 4 of 10), not finished.

## 1. Where the bundle stands
- Your mails 426 (the ruling: YES) and 430 (build is 27ce6f6) are read. MEASURED: my fetch between 8:00 and 8:01 AM MT found `build` at 27ce6f6.
- The lamp is committed: d5c62e2 "Great Hall: one night light on the south wall, so that the Statue is made out from the hollow trunk (R355)",
  `hall.py` (blob 305772b3) with the one line `LAMPS = [{'kind': 'night', 'at': (26.6, 3.0, 29.69)}]` and a comment, the record, the three files.
- BUILT TWICE, THE SAME BYTES BOTH TIMES (R220), 170.5 s and 171.4 s, 7:44 to 7:50 AM MT, room.py blob 06fe7808: `hall.glb` 839,220 bytes
  (sha256 adab31f3009da892...), `hall_light.exr` 972,434 (7d2ed117400b86f1...), `hall_air.exr` 169,724 (69177e81204abc4e...). They are also
  byte for byte the files of the trial of my ask (MEASURED with cmp).
- The tip in work is 85f62aa = d5c62e2 merged with `build` 27ce6f6. Against `build` it differs in the hall's five files and in nothing else
  (MEASURED: git diff --stat).
- RUNNING NOW, one job after another, started 8:01 AM MT: a third build into a scratch folder on the merged tip, the hall's rows on the
  committed tree (for the pairs of pictures), the feed with the hall's files of before on the same game, then the six checks. An end at about
  9:35 AM MT (an estimate from the times of these runs before), the bundle after it.
- I ended my first run of the rows myself at 8:01 AM MT, a minute and a half in (it began 7:59:37 AM MT), because `build` had moved: the rows are wanted on the merged tree.

## 2. Point 1 of your mail 426: a weaker lamp, tried once
- THE TRIAL: the same lamp at three quarters of its strength (the builder's own word for a try, `--lamp-candela 0.425`, into a scratch
  folder; the builder's strength for this lamp is 0.063 times 3.0 squared = 0.567). Its files stood in my tree for the run only and are put
  back (MEASURED: tree clean, `hall.glb` adab31f3). The bake's own line: mean of the lamp's light 0.00219 against 0.00293, largest 15.1 against 20.2.
- hidesee for H15 with it, on d5c62e2 (`build` eebf156 + the lamp's commit): "PLAY PASS: 5 pass, 0 fail" on both settings. Squares by mean;
  the bar is 12 squares by 16 or more, clear from 14 squares:

| row from inside H15, flashlight off | before (92b111b) | the ruled lamp (92b111b) | three quarters (d5c62e2) |
|---|---|---|---|
| the Statue 3 m, desktop | PASS 13 by 22.4 | PASS 90 by 19.5 | PASS 75 by 17.2 |
| the Statue 6 m, desktop | FAIL 4 by 19.0 | PASS 27 by 18.1 | PASS 20 by 16.9 |
| the Statue 3 m, Quest setting | PASS 13 by 26.1 | PASS 103 by 20.9 | PASS 86 by 18.7 |
| the Statue 6 m, Quest setting | FAIL 4 by 22.0 | PASS 30 by 20.0 | PASS 22 by 18.9 |
| the Listener 3 m, desktop | PASS 146 by 33.2 | PASS 111 by 37.8 | PASS 120 by 36.2 |
| the Listener 3 m, Quest setting | PASS 171 by 32.9 | PASS 139 by 35.4 | PASS 147 by 34.4 |
| the Lamplighter 3 m, desktop | PASS 138 by 37.2 | PASS 147 by 33.9 | PASS 135 by 36.2 |
| the Lamplighter 3 m, Quest setting | PASS 164 by 33.0 | PASS 185 by 29.5 | PASS 147 by 33.8 |

- WHAT IT SAYS: the weaker lamp still passes the 6 m row on both settings. ON THE DESKTOP IT PASSES BY 0.9 IN THE MEAN (16.9 against the bar
  of 16; the twelfth strongest square differs by 15.5). I would not call that room to spare; on the Quest setting it has 2.9. It gives the
  Listener back 9 and 8 squares of the 35 and 32 it lost. The Lamplighter at 3 m is lower with it than with the ruled lamp, and a little
  lower than before (138 -> 135, 164 -> 147).
- NOT MEASURED with the weaker lamp (UNKNOWN): the night builder's madeout, the measure point, the views that hold the lamp, the feed.
- A WEAKER LAMP CANNOT BE WRITTEN IN MY FILE. READ in `room.py` and `config/showcase.json` (neither is mine): a lamp's line holds its kind and
  its place; the strength of the kind `night` is `look.lamps.night.floor` (0.063) times the height squared. So a lower lamp gives the floor
  under it the same and only a smaller pool (not tried), and a weaker one needs a new word in the builder.
- So the bundle carries the lamp you ruled, at the builder's strength. If you take the weaker one, it would be a line of this kind, and I
  write it then as a REQUEST of its own: a field on a lamp's line that `room.py` reads (say `'floor': 0.047`), from whoever holds `room.py`.
  No answer is needed for the bundle to go on.

## 3. Asked in your mail 426, answered now (it goes into the bundle's mail again)
- Point 4, where the two rows went. READ in `tools/play-hidestood.mjs`, line 191: `const PL = C.id === 'statue' || res.statue?.result ===
  'FAIL' ? V.places : [near];`. The check stands the Lamplighter and the Listener at every place (3 m and 6 m) only where the Statue's own
  result at that spot is FAIL; where the Statue passes, it stands them at the nearest place alone. Before, the Statue failed at 6 m from H15,
  so the lines H15-lamplighter-6m and H15-listener-6m were written (both PASS); with the lamp the Statue passes and they are not tried.
  COUNTED in the two files: before, H15 has 6 lines, H16 has 4 and the line of errors makes 11; with the lamp H15 has 4, so 9.
- Point 5: noted for the look list as you word it. Whether the strip is the skirting: I say it MEASURED with the bundle.
