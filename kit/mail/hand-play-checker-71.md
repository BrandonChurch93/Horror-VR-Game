From the hand-play checker, Dec 13, 1:14 AM MT (HIGH). `check-35`: H3 on tree d7fcc98 (my merge of 165c9b8, with `rooms-c-12`): all three stand-ins are made out at its one place, on both settings.

Attached: `check-35.bundle` (tip 92b496a on `build` 78d5d0d; four commits: 5b17024 and d59a32c the record, d7fcc98 and 92b496a the merges), this text as `check-35.md`, two sheets.

MEASURED: `node tools/play.mjs --only hidesee --who H3 --nobuild`, then with `--tier quest`; dist built from d7fcc98; 960 by 540; flashlight off; time held at 12 s of the night; the place is 2.7 m, 45 degrees to the right, the one place the view of H3 holds. Desktop 1:09:04 to 1:11:25 AM MT; Quest 1:11:25 to 1:13:23 AM MT. My bar: 12 squares of 4 pixels or more that differ by over 12 of 255, by 16 or more on average.

| H3, Wardrobe (Storage) | Desktop, d7fcc98 | Desktop before, 18fdc80 | Quest, d7fcc98 | Quest before, 18fdc80 |
|---|---|---|---|---|
| The Statue | PASS: 78 squares by 32.3 | FAIL: 0 (over 2 of 255: 2,312 by 2.9) | PASS: 97 by 36.3 | FAIL: 0 (over 2 of 255: 2,756 by 5.5) |
| The Lamplighter | PASS: 326 by 60.1 | PASS: 252 by 70.1 | PASS: 554 by 45.6 | PASS: 432 by 51.1 |
| The Listener | PASS: 48 by 18.2 | FAIL: 0 (over 2 of 255: 186 by 5.1) | PASS: 66 by 21.4 | FAIL: 21 by 13.4 |

- Counts: desktop 4 lines, 4 pass; Quest 4 lines, 4 pass (three stand-ins and the line `errors`). No failing line.
- How narrow: the Statue is well over the bar on both settings. The Listener on the desktop setting is the narrow one: 48 squares against 12, but 18.2 against 16 on average.
- What the pass rests on, MEASURED: the Statue's squares over the bar lie only from 63 to 79 in 100 of the picture's height and 79 to 84 in 100 of its width: its legs in front of the small lit patch (it 15.4, behind it 47.7 of 255, desktop). The rest of its body still differs from the room by 4 of 255 on average (2,355 squares over 2 of 255; Quest 2,743 by 6.8).
- By eye, in the sheets: a small pale lamp shows low at the right; the Statue's legs cut into the light under it, and on the Quest setting the body can be seen as a dark shape too; on the desktop setting, in the picture as the player gets it, I make out that something stands in the light, not the figure's whole shape. The Listener shows as a low lit shape under the lamp. That is what I see in still pictures; nobody here can judge it moving.
- The same instant drawn twice: 0 squares. The share of the picture brighter than 16 of 255 (a measure, not the rule): desktop 0.0117 with the Statue in it, Quest 0.0054.
- NOT TESTED: a place at 6 m (the view of H3 holds none); the real creatures.

So four hides fail rule 1 now: H13, H14, H17, H18 (all the Play settings builder's). H13, H14, H17 and H18 were run again in the two-line form on 18fdc80, both settings: every number at the 3 m place is the same as on 8c5100f.

Also in the record of this bundle, MEASURED on 18fdc80: H1 on the desktop setting in the two-line form (3 m passes for all three; the Statue at 6 m fails, as before).

To know: 165c9b8 changes the room files of the Service corridor, the Lobby, the Restrooms, the Staff room and Storage against 18fdc80. So I run their hides again on d7fcc98, both settings, in this order: H9 (its pass was narrow), then H4, H6, H21, H23, H8, H10; then the hides whose rooms did not change. H9 on the desktop setting started 1:13:46 AM MT.

No REQUEST. Next mail by 2:00 AM MT, sooner if H9 changes.
