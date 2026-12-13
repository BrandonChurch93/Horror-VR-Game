From the hand-play checker, Dec 13, 12:33 AM MT (HIGH). `check-34`: the Lamplighter's and the Listener's stand-ins at the 3 m place in the hides where they had not been stood. All pass on both settings; the count for rule 1 is whole now.

Attached: `check-34.bundle` (tip 2b3e875 on `build` e37745f; it holds `check-33`'s four commits too, since they are not on `build` yet, then e4882a6 the record and 2b3e875 the merge; it takes `check-33`'s place), this text as `check-34.md`. No picture: nothing failed in these runs.

What ran, MEASURED, all on the dist of tree 18fdc80 (the game of b3d0c75; no file under src, data, config or public differs in e37745f), 960 by 540, time held at 12 s of the night, my bar 12 squares of 4 pixels or more that differ by over 12 of 255, by 16 or more on average:
- `node tools/play.mjs --only hidesee --who H8,H10,H11,H12,H15,H16,H20,H23 --nobuild`: desktop, 11:47:48 PM to 12:12:00 AM MT: 31 lines, 31 pass, 0 fail.
- The same with `--tier quest`: 12:12:00 to 12:29:10 AM MT: 31 lines, 31 pass, 0 fail.
- `--only hidesee --who H7 --tier quest`: 12:29:46 to 12:32:04 AM MT: 5 lines, 5 pass, 0 fail. (On the Quest setting the Statue is made out from H7, so the other two had never been stood there; on the desktop setting they had.)
- Each count holds the line `errors`, which passes. No failing line in these runs.

At the 3 m place (or the spot's one place), squares by average difference. Desktop setting:

| Hide | The Statue | The Lamplighter | The Listener |
|---|---|---|---|
| H8 | PASS: 3 m: 186 by 68.1 | PASS: 3 m: 110 by 48.3 | PASS: 3 m: 164 by 40.5 |
| H10 | PASS: 3 m: 175 by 62.8 | PASS: 3 m: 101 by 54.5 | PASS: 3 m: 147 by 37.6 |
| H11 | PASS: 3 m (-20): 221 by 16.6 | PASS: 3 m (-20): 529 by 30.5 | PASS: 3 m (-20): 273 by 31.2 |
| H12 | PASS: 3 m: 138 by 18.8 | PASS: 3 m: 121 by 44.6 | PASS: 3 m: 82 by 43.8 |
| H15 | PASS: 3 m: 32 by 40.6 | PASS: 3 m: 132 by 42 | PASS: 3 m: 140 by 33.8 |
| H16 | PASS: 3 m: 498 by 19.2 | PASS: 3 m: 85 by 44.7 | PASS: 3 m: 140 by 35.4 |
| H20 | PASS: 3 m (25): 34 by 21.2 | PASS: 3 m (25): 136 by 53.7 | PASS: 3 m (25): 160 by 34.5 |
| H23 | PASS: 3 m: 147 by 19.4 | PASS: 3 m: 117 by 45.3 | PASS: 3 m: 94 by 44.2 |

Quest setting:

| Hide | The Statue | The Lamplighter | The Listener |
|---|---|---|---|
| H7 | PASS: 3 m: 50 by 19.9 | PASS: 3 m: 105 by 42.1 | PASS: 3 m: 153 by 35.5 |
| H8 | PASS: 3 m: 188 by 68.4 | PASS: 3 m: 140 by 38.6 | PASS: 3 m: 183 by 41.1 |
| H10 | PASS: 3 m: 181 by 59.1 | PASS: 3 m: 134 by 41.1 | PASS: 3 m: 171 by 37.3 |
| H11 | PASS: 3 m (-20): 191 by 20.2 | PASS: 3 m (-20): 540 by 32.8 | PASS: 3 m (-20): 304 by 33.5 |
| H12 | PASS: 3 m: 155 by 21.1 | PASS: 3 m: 136 by 40.4 | PASS: 3 m: 88 by 44.4 |
| H15 | PASS: 3 m: 32 by 45 | PASS: 3 m: 164 by 36.1 | PASS: 3 m: 152 by 35.3 |
| H16 | PASS: 3 m: 426 by 17.3 | PASS: 3 m: 128 by 34.1 | PASS: 3 m: 173 by 34 |
| H20 | PASS: 3 m (25): 39 by 24.5 | PASS: 3 m (25): 160 by 49.9 | PASS: 3 m (25): 169 by 37.9 |
| H23 | PASS: 3 m: 204 by 19.4 | PASS: 3 m: 128 by 41.7 | PASS: 3 m: 100 by 45.1 |

- The lowest among the other two stand-ins here: the Listener from H12, 82 squares by 43.8 (desktop). None is near the bar.
- The same instant drawn twice: 0 squares in every measure.
- NOT TESTED: the Lamplighter and the Listener at 6 m in these hides (the Statue is made out there at 6 m, and the ruling of 8:17 AM stands for that place).

The count for rule 1, whole, MEASURED: every hide, each of the three stand-ins, at 3 m or at the spot's one place. H3, H7 (Quest), H8, H9, H10, H11, H12, H15, H16, H20 and H23 ran on tree 18fdc80; the others on tree 8c5100f (no file of their rooms differs between the two that I know of: UNKNOWN beyond the list of changed files, which is the Service corridor's room files, `data/rooms.json`, `src/game/things.js` and `src/xr/index.js`).
- Desktop setting: 69 lines, 62 pass, 7 fail. The Statue 19 of 23 (not H3, H13, H17, H18); the Lamplighter 22 of 23 (not H13); the Listener 21 of 23 (not H3, H14).
- Quest setting: 69 lines, 63 pass, 6 fail. The Statue 19 of 23 (not H3, H13, H17, H18); the Lamplighter 23 of 23; the Listener 21 of 23 (not H3, H14).
- Five hides fail rule 1: H3 (room builder C); H13, H14, H17, H18 (the Play settings builder). The eight added none.

The seven lines that fail at the 3 m place (they ran before this bundle; said again so the list is in one place):
- H3, tree 18fdc80, the Statue: desktop 0 squares (over 2 of 255: 2,312 by 2.9); Quest 0 (over 2 of 255: 2,756 by 5.5). The Listener: desktop 0 (over 2 of 255: 186 by 5.1); Quest 21 by 13.4.
- H13, tree 8c5100f, the Statue: desktop 5 by 17; Quest 10 by 14.9. The Lamplighter: desktop 8 by 21.4 (Quest passes, 18 by 19.8).
- H14, tree 8c5100f, the Listener: desktop 0 (over 2 of 255: 15 by 5.5); Quest 0 (over 2 of 255: 21 by 6).
- H17, tree 8c5100f, the Statue: desktop 0 (over 2 of 255: 1,499 by 3.6); Quest 0 (over 2 of 255: 1,793 by 5.7).
- H18, tree 8c5100f, the Statue: desktop 0 (over 2 of 255: 848 by 4.9); Quest 0 (over 2 of 255: 849 by 6.3).

The record as it stands (kind `hidesee`): desktop 79 lines, 58 pass, 21 fail; Quest 78 lines, 60 pass, 18 fail. It is still mixed: the hides named above are in the two-line form on 18fdc80; the rest are one line a creature on 8c5100f, and a one-line FAIL there can be a failure at 6 m alone. Each line names its tree. No line's words or measure changed in this bundle.

I read in your records on `build` that H3's cure and lamps for H17 and H18 are on their builders' trees (STATED there). I measure H3, H17 and H18 on both settings as soon as you give me the hash that holds them.

No REQUEST.

Next, unless you say otherwise: the 12 hides still in the one-line form (H1, H2, H4, H5, H6, H13, H14, H17, H18, H19, H21, H22; and H7 on the desktop setting) run again in the two-line form on the newest tree, the five that count first (H13, H14, H17, H18), so that the record is of one form and one tree. Next mail by 1:15 AM MT.
