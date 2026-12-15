# check-107: the six fire door rows on the game of build 7c2a331, both settings: all six cured (hand-play checker)

Sent 1:08 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-107.bundle`: `origin/build..team/check`, 9 commits, tip 0fa464c, which holds build 7c2a331 (merge 661610f, with the trailer, never rebased; build was still 7c2a331 when I fetched at 1:05 AM MT). `git bundle verify` gave exit status 0. Each of the 9 commits carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once. The first seven are those of check-106; the two new ones are b4c5c88 (the desktop rows) and 0fa464c (the Quest rows).
- Files against build 7c2a331: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 706 PASS, 30 FAIL, 26 NOT TESTED (counted by python from the file at the tip). It was 694, 42, 26 in check-106: 12 lines went from FAIL to PASS, six a setting. No other answer changed.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build 7c2a331.
- Four pictures (a result changed): `sheet-leaves-lights-desktop-A.jpg`, `sheet-leaves-lights-desktop-B.jpg`, `sheet-leaves-lights-quest-A.jpg`, `sheet-leaves-lights-quest-B.jpg`, each 1,600 by 1,904, JPG quality 88; the words under each picture say PASS or FAIL and name the game; nothing is drawn over a picture. Each sheet shows the place before and now, as drawn and brightened four times. Looked at: every sheet whole, reduced to 480 wide and brightened four times; at full size all parts of desktop A, parts 1 to 4 of desktop B, and parts 2 and 4 (the "now" pictures) of Quest A and of Quest B. The other full-size parts of desktop B and of the two Quest sheets I did not open at full size.
- `players-eye.md`, the whole text, for `kit/reviews/players-eye.md`: finding 36 (a creature behind a shut glazed fire door) and sheet line G changed; the head count is 762 lines (706, 30, 26). Finding 37 and sheet line H are as sent in check-106.

## The six rows (ruling lead-193: 3 m lines of room builder C)

The leaves of the five fire doors on the Service corridor (D2, D3, D4, D5, D12), with pictures, on the game of build 7c2a331, built 12:32 AM MT from merge 661610f.

- Desktop: run 12:32:30 AM to 12:51:06 AM MT; the tool's last line `PLAY FAIL: 38 pass, 2 fail, 6 not tested` (46 lines).
- Quest: run 12:51:06 AM to 1:04:47 AM MT; the tool's last line `PLAY FAIL: 38 pass, 2 fail, 6 not tested` (46 lines).
- Tries 1 for every line. The seed is 193, the place and the instant of the night the same as before.

- Desktop, leaves/D2-corridor-3m: FAIL (0 squares, strongest twelve 9; game of build c2de70e) -> PASS (115 squares by 19.8, strongest twelve 28.5; second answer PASS; game of build 7c2a331).
- Desktop, leaves/D3-corridor-3m: FAIL (0 squares, strongest twelve 9.2; game of build c2de70e) -> PASS (100 squares by 16.5, strongest twelve 22.3; second answer PASS; game of build 7c2a331).
- Desktop, leaves/D3-room-3m: FAIL (0 squares, strongest twelve 8.9; game of build c2de70e) -> PASS (421 squares by 22.7, strongest twelve 41.5; second answer PASS; game of build 7c2a331).
- Desktop, leaves/D4-room-3m: FAIL (0 squares, strongest twelve 10; game of build c2de70e) -> PASS (376 squares by 22.7, strongest twelve 41.5; second answer PASS; game of build 7c2a331).
- Desktop, leaves/D5-room-3m: FAIL (0 squares, strongest twelve 8.9; game of build c2de70e) -> PASS (474 squares by 23.4, strongest twelve 45.3; second answer PASS; game of build 7c2a331).
- Desktop, leaves/D12-room-3m: FAIL (0 squares, strongest twelve 9.3; game of build c2de70e) -> PASS (432 squares by 22.6, strongest twelve 42.4; second answer PASS; game of build 7c2a331).
- Quest, leaves/D2-corridor-3m: FAIL (0 squares, strongest twelve 9.1; game of build 3eb2020) -> PASS (124 squares by 22.6, strongest twelve 33.8; second answer PASS; game of build 7c2a331).
- Quest, leaves/D3-corridor-3m: FAIL (0 squares, strongest twelve 10.3; game of build 3eb2020) -> PASS (108 squares by 19, strongest twelve 26.5; second answer PASS; game of build 7c2a331).
- Quest, leaves/D3-room-3m: FAIL (0 squares, strongest twelve 10.3; game of build 3eb2020) -> PASS (441 squares by 24.5, strongest twelve 46.1; second answer PASS; game of build 7c2a331).
- Quest, leaves/D4-room-3m: FAIL (0 squares, strongest twelve 11; game of build 3eb2020) -> PASS (394 squares by 24.7, strongest twelve 46.4; second answer PASS; game of build 7c2a331).
- Quest, leaves/D5-room-3m: FAIL (0 squares, strongest twelve 10.2; game of build 1bbcb54) -> PASS (494 squares by 25.3, strongest twelve 50.6; second answer PASS; game of build 7c2a331).
- Quest, leaves/D12-room-3m: FAIL (0 squares, strongest twelve 10.4; game of build 1bbcb54) -> PASS (448 squares by 24.8, strongest twelve 47.7; second answer PASS; game of build 7c2a331).

All six pass on both settings, by the line's bar and by the second answer alike; the two answers differ in no row. The Statue 3 m off behind a shut glazed fire door is now made out in all 16 pairs on both settings (the rows of D1, D10 and D11 are still those of the game of build c2de70e on the desktop and of 3eb2020 on Quest; they run again when the whole kind runs).

What a player sees, MEASURED by looking at the pictures at full size: the floor and the foot of the wall behind the Statue are faintly lit now, and its legs stand dark against them; its body, against the dark upper part of the wall, is still faint as drawn and plain only when the picture is brightened four times. It passes the bar; it is not a bright sight.

## The leaves now, a setting

- Desktop: 73 lines: 64 PASS, 3 FAIL, 6 NOT TESTED. 46 rows on the game of build 7c2a331, 27 (D1, D10, D11) on c2de70e.
- Quest: 73 lines: 64 PASS, 3 FAIL, 6 NOT TESTED. 46 rows on the game of build 7c2a331, 27 on 3eb2020.

### Every failing line of the leaves, word for word (all 6 m lines: recorded, not required)

- FAIL  leaves/D10-corridor-6m  (desktop)  D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 4 squares differ by more than 12 of 255 (12 are asked), by 16.3 in the mean; the strongest twelve squares 13 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D2-corridor-6m  (desktop)  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build 7c2a331, seed 193, tries 1): 10 squares differ by more than 12 of 255 (12 are asked), by 27.2 in the mean; the strongest twelve squares 24.1 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D12-corridor-6m  (desktop)  D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build 7c2a331, seed 193, tries 1): 1 squares differ by more than 12 of 255 (12 are asked), by 14.5 in the mean; the strongest twelve squares 9.1 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D10-corridor-6m  (Quest)  D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (Quest, game of build 3eb2020, seed 193, tries 1): 13 squares differ by more than 12 of 255 (12 are asked), by 15.5 in the mean; the strongest twelve squares 15.7 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D2-corridor-6m  (Quest)  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (Quest, game of build 7c2a331, seed 193, tries 1): 10 squares differ by more than 12 of 255 (12 are asked), by 30.6 in the mean; the strongest twelve squares 27 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D12-corridor-6m  (Quest)  D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (Quest, game of build 7c2a331, seed 193, tries 1): 3 squares differ by more than 12 of 255 (12 are asked), by 13.9 in the mean; the strongest twelve squares 10.4 (16 asked); second answer FAIL, the same as the line.

### NOT TESTED (6 a setting, as before)

D3-corridor-6m, D3-corridor-lamplighter-6m, D3-corridor-listener-6m, D4-corridor-6m, D4-corridor-lamplighter-6m, D4-corridor-listener-6m: by the map there is no place 6 m off behind D3 and D4.

## Other numbers that moved with the new game (no answer changed)

Rows of the five doors whose count of squares moved by 20 or more against the rows before; all were PASS and are PASS:

- Desktop, leaves/D2-corridor-lamplighter-3m: PASS 398 squares -> PASS 316 squares.
- Desktop, leaves/D2-corridor-listener-3m: PASS 291 squares -> PASS 216 squares.
- Desktop, leaves/D3-corridor-lamplighter-3m: PASS 366 squares -> PASS 305 squares.
- Desktop, leaves/D3-corridor-listener-3m: PASS 314 squares -> PASS 191 squares.
- Desktop, leaves/D3-room-lamplighter-3m: PASS 237 squares -> PASS 396 squares.
- Desktop, leaves/D4-room-lamplighter-3m: PASS 547 squares -> PASS 265 squares.
- Desktop, leaves/D4-room-listener-3m: PASS 384 squares -> PASS 217 squares.
- Desktop, leaves/D5-room-lamplighter-3m: PASS 250 squares -> PASS 435 squares.
- Desktop, leaves/D12-room-lamplighter-3m: PASS 255 squares -> PASS 408 squares.
- Desktop, leaves/D12-room-listener-3m: PASS 259 squares -> PASS 237 squares.
- Quest, leaves/D2-corridor-lamplighter-3m: PASS 475 squares -> PASS 394 squares.
- Quest, leaves/D2-corridor-listener-3m: PASS 341 squares -> PASS 241 squares.
- Quest, leaves/D3-corridor-lamplighter-3m: PASS 398 squares -> PASS 341 squares.
- Quest, leaves/D3-corridor-listener-3m: PASS 344 squares -> PASS 200 squares.
- Quest, leaves/D3-room-lamplighter-3m: PASS 232 squares -> PASS 423 squares.
- Quest, leaves/D4-room-lamplighter-3m: PASS 552 squares -> PASS 288 squares.
- Quest, leaves/D4-room-listener-3m: PASS 394 squares -> PASS 252 squares.
- Quest, leaves/D5-room-lamplighter-3m: PASS 250 squares -> PASS 443 squares.
- Quest, leaves/D5-room-listener-3m: PASS 280 squares -> PASS 258 squares.
- Quest, leaves/D12-room-lamplighter-3m: PASS 258 squares -> PASS 435 squares.
- Quest, leaves/D12-room-listener-3m: PASS 284 squares -> PASS 263 squares.

My reading of the pictures, not proven by a run with the lights switched off: where the room behind the creature is lit now, less of the picture differs when the creature is taken out, so the count falls; where the Lamplighter's lamp was the only light, the count rises. None is near the bar of 12 squares.

## All 30 failing lines of the record, by kind

- hidesee: 22 (11 a setting), all 6 m lines, as in check-106.
- leaves: 6 (3 a setting): D2-corridor-6m, D10-corridor-6m, D12-corridor-6m.
- buttons: 2 (1 a setting): J1-lever-dark-1m, rows of the game of build c2de70e; the kind runs again now.

## What runs now

One check at a time on the game of build 7c2a331: the buttons on desktop since 1:04:47 AM MT (the first run of the changed `tools/play-buttons.mjs`; about 22 minutes), then the buttons on Quest, the lever's tries 2 and 3 on both settings, the view from the hiding spots of the Storage, the Workshop and the Service corridor (H3, H4, H5, H8, H9, H10: the night lights may have moved them), then every other kind again. R340 (H11, H12, H22) waits for the lead's tip that chain185 is pushed.

## UNKNOWN

- Whether the changed buttons tool runs clean: known when the run ends.
- What moved the three D10 numbers named in check-106.
- H10's small margin (open item, lead-199): its row runs again in this list; I say what I find.

## REQUEST

None.
