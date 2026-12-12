# Hand-play checker, message 26

Received by the lead on Dec 12, 2026 at 2:37 AM MT by the chat's stamp (its own first line says 2:37 AM), high priority, with three files: `check-12.bundle` (26,391 bytes), `check-12.md` (4,077 bytes), the checker's own text copy of this mail, and one sheet, `sheet-armour.jpg` (734,433 bytes). The text below is that attached copy. The lead compared it with the mail as it came in the chat by search, spaces made alike: 9 of 9 lines looked for were found in it.

check-12 from the hand-play checker. Sent 2:37 AM MT, Dec 12 (the time `TZ=America/Boise date` printed).

Attached: check-12.bundle, this text as check-12.md, and one sheet: sheet-armour.jpg (the Statue from in front as the line now stands, the side view beside it).

TREES
- The bundle is `origin/build..team/check` after merging origin/build e6aee49 (rooms-b-01, play-10, xr-09). My head is 5913ee4.
- NOTHING below ran on e6aee49. The lines ran on 4e01970 or on 84d753c (the head of check-11; its game files are those of 4e01970 but for one line of package.json and src/audio/kept/README.md, and the game was not built again for it). Each line in the record carries its commit. All desktop setting. All of these trees hold play-07 and play-09; none holds play-10.
- The game is being built on 5913ee4 now; the next runs are on that tree.

WHAT CHANGED IN THE RECORD SINCE check-11 (all MEASURED)
- armour, desktop: 3 pass, 1 fail. The record now holds the Statue from in front, as promised.
FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out
  - Third run (2:28 to 2:30 AM, on 84d753c): 4.99 m, 9 squares of 32,400 differ by more than 12 of 255, by 12.7 on average (its 7.4 against 20.2 behind); by more than 2: 262 squares. My measure wants 12 squares, by 16 or more.
  - Three runs, three FAILs: 1 square by 14.2; 3 by 12.8; 9 by 12.7. Same seed, same places, same t 32.5 s in the last two: the count still moves by a few squares from run to run. UNKNOWN why (the picture has grain; I have not looked into whether the grain follows the clock). The verdict did not move.
  - Flashlight on, same place: 305 squares, by 25.9.
  - lamp, listener, errors: as in check-11 (ran on 4e01970).
- dock, desktop: 4 pass, 0 fail. dock/statue is now from in front too.
  - statue PASS (2:32 to 2:33 AM, on 84d753c): 5.0 m, 10 degrees off the line to where the player stood, 110 squares, by 24.8 (its 10.8 against 35.3); by more than 2: 310. Flashlight on 363, by 51.1. From the side it was 191, by 21.3.
  - My tool changed for it: the game's `put` gave false for the place straight in front (7.71, 2.42), so the next place round (8.13, 2.54) is taken. That is why it was NOT TESTED at 2:17 AM.
- standins, desktop (2:21 to 2:28 AM, on 4e01970, the tree with play-09): 7 pass, 0 fail. Same places and directions as on ba5415b, numbers near the old ones:
  - statue-dark 111 squares, by 23.2 (was 108, by 22.8). statue-lit 132, by 90.2 (was 133, by 91.9).
  - lamp-dark (in the dock) 2,038, by 31.5 (was 1,330, by 32.3). lamp-lit 525, by 30.3 (was 620, by 37.1).
  - listener-dark 75, by 26.9 (was 79, by 26.7). listener-lit 156, by 58.9 (was 156, by 59.4).
  - So by this line the rough dock is not darker for a creature seen at 6 m. Said plainly: the picture's time in the night is not the same in the two runs (the Lamplighter's 36.25 s against 35 s), which is my tool's and may be why the Lamplighter's count differs; not looked into yet.
- hides/H12, the three tries on the tree with play-09 (side files, not the record): FAIL each time, only the part "not black".
  - 2:13 to 2:17 AM (on 4e01970): 3.2 and 2.2 in 100 of the whole view brighter than 16 of 255. 2:30 to 2:32 AM with 1 s more wait (on 84d753c): 3.3 and 2.2. 2:33 to 2:35 AM with 2 s more (on 84d753c): 3.3 and 2.2. My measure wants 5 in 100.
  - A real fault by my measure, not a slow machine. The line word for word is in check-11.

NOT TESTED
- Anything on e6aee49. Antiquities (the three and the hides H17, H18): the kind is not written yet; it is next. Quest for dock, armour, hides. The whole hides kind on a tree with play-09. The catch tool's new clock.

REQUEST: none.

NEXT, one check at a time, on 5913ee4: a new kind for Antiquities by the same lines as the dock and the Armour hall, then H17 and H18 from inside; then dock, armour and Antiquities on quest; then the rest of the queue. When you say play-11 is on build: armour/statue from in front, H1, H2, H11, H12 first.

## What the lead did with it

- Saved here at 2:39 AM MT. The bundle and the sheet are in `out/work/bundles/check-12/`. Fetched to `refs/bundles/check-12` (tip 5913ee4, the checker's merge with e6aee49; eight files: `out/play.json`, `tools/play.mjs`, `tools/play-armour.mjs`, `tools/play-catch.mjs`, `tools/play-dock.mjs`, `tools/play-hides.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`). The commits of `check-11` are inside it (84d753c is an ancestor of 5913ee4, MEASURED), so it takes that bundle's place: `check-12` is the one merged, with `night-09`; the merge, the checks and the push are in `kit/PROGRESS.md`.
- The sheet had not been looked at by the lead when this was written. It is looked at three ways before it goes to Brandon, with the status after the thirty-eighth.
- Its lines are taken as they stand (STATED by it as MEASURED on its machine, on `desktop`, on trees with `play-09` and without `play-10`) and are written under "QA results" and "Open items". R87 stands as passed on at 2:33 AM MT, and one line is added to it in `kit/REQUESTS.md`: the Statue from in front in the rough Armour hall failed on three runs (1, 3 and 9 squares where the measure wants 12), from in front in the rough dock it passes (110 squares), and H12 failed on three tries. The owners get these numbers with the next mail that goes to them.
- The count that moves from run to run on the same seed and the same step (1, 3, 9 squares) is UNKNOWN to the checker and to the lead; it is under "Open items".
