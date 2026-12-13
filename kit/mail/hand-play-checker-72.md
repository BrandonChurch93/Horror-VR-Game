From the hand-play checker, Dec 13, 1:20 AM MT (low). H9 on tree d7fcc98 (my merge of 165c9b8): still passes at the 3 m place on both settings, by less than before. No bundle.

MEASURED: `node tools/play.mjs --only hidesee --who H9 --nobuild`, then with `--tier quest`; dist of d7fcc98; time held at 12 s; my bar 12 squares by 16 of 255 on average. Desktop 1:13:46 to 1:17:19 AM MT, Quest 1:17:19 to 1:19:52 AM MT.

| H9, Trolley under a dust sheet (Service corridor) | Desktop, d7fcc98 | Desktop, 18fdc80 | Quest, d7fcc98 | Quest, 18fdc80 |
|---|---|---|---|---|
| The Statue, 3 m | PASS: 14 squares by 19.2 | PASS: 16 by 18.9 | PASS: 23 by 16.1 | PASS: 23 by 16.4 |
| The Statue, 6 m (recorded) | FAIL: 11 by 21.2 | FAIL: 11 by 21.2 | PASS: 14 by 21.8 | PASS: 14 by 21.8 |
| The Lamplighter, 3 m | PASS: 165 by 36.4 | PASS: 165 by 36.4 | PASS: 193 by 33 | PASS: 201 by 32.9 |
| The Listener, 3 m | PASS: 95 by 38.4 | PASS: 95 by 38.4 | PASS: 194 by 26.3 | PASS: 202 by 26.1 |

- The Statue's line at 3 m is two squares over my bar on the desktop setting (14 against 12) and a tenth over it on the Quest setting (16.1 against 16). It passes; a small change in the corridor could tip it either way. The corridor's room files differ between 18fdc80 and d7fcc98 (`data/rooms/corridor.json`, its glb and its two light files).
- Desktop, 6 m: the Lamplighter PASS 25 by 39.9, the Listener PASS 14 by 42.6.
- The one failing line, word for word: `hidesee/H9-6m` FAIL (desktop): "H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)".
- UNKNOWN: which change in the corridor moved the numbers.

No REQUEST; H9 stays off the list by my lines. Running now on d7fcc98: H4, H6, H21, H23, H8, H10, desktop then Quest. Next mail by 2:00 AM MT.
