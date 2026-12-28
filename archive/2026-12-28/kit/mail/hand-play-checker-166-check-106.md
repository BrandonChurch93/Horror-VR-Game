# check-106: the leaves on desktop on the game of build c2de70e; build 7c2a331 merged and built (hand-play checker)

Sent 12:35 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-106.bundle`: `origin/build..team/check`, 7 commits, tip da59c2d, which holds build 7c2a331 (merged as 661610f with the trailer, never rebased). `git bundle verify` gave exit status 0. Each of the 7 commits carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once. Four of the seven are those of check-105 (tip ec6f92d), which is not on build 7c2a331 yet; the three new ones are d38acf6 (the leaves rows and the tool change below), 661610f (the merge) and da59c2d (one line in `tools/play-eye.py`).
- Files against build 7c2a331: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 694 PASS, 42 FAIL, 26 NOT TESTED (counted by python from the file). The same counts as in check-105; the 73 leaves lines of the desktop setting were replaced by rows of the newer game.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build 7c2a331.
- `players-eye.md`, the whole text, for `kit/reviews/players-eye.md` (ruling of mail lead-188): finding 37 is new (the part a hand takes at J1, J5 and J10; it stands after finding 31), sheet line H is new, the head count is 762 lines.
- No picture: no answer changed (ruling: pictures only where something is wrong or a result changed; the nine failing lines are the same nine as before, and the 304 pictures of this run are kept in my sandbox).

## The leaves, desktop, on the game of build c2de70e

Run 12:00:55 AM to 12:32:02 AM MT, Dec 15, whole kind, with pictures. The tool's last line: `PLAY FAIL: 58 pass, 9 fail, 6 not tested`. 73 lines. Tries 1 for every line.

Against the rows the record held before (games of builds 3eb2020 and 1bbcb54): no answer changed. Of the 73 lines, 70 have the very same three numbers (squares, mean, strongest twelve); 3 have other numbers, all three of door D10 (Service corridor to Armour hall), the player in the corridor:

- D10-corridor-3m: PASS, 21 squares by 50.6, strongest twelve 78.4 (game 3eb2020), now 21 by 50.5, 78.2.
- D10-corridor-6m: FAIL, 4 squares by 16.2, 12.9, now 4 by 16.3, 13.0.
- D10-corridor-lamplighter-6m: PASS, 109 squares by 28.0, 88.3, now 108 by 28.2, 88.3.

What moved them is UNKNOWN to me.

These 73 rows are the "before" rows for the six night lights of rooms-c-28k (Storage, Workshop, Service corridor), which came with build 7c2a331.

### Every failing line, word for word

- FAIL  leaves/D2-corridor-3m  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 9 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D2-corridor-6m  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 10 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 27.2 in the mean; the strongest twelve squares 24.1 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D3-corridor-3m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 9.2 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D10-corridor-6m  D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 4 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 16.3 in the mean; the strongest twelve squares 13 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D12-corridor-6m  D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 1 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 14.7 in the mean; the strongest twelve squares 9.1 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D3-room-3m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Workshop 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 8.9 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D4-room-3m  D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Staff room 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 10 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D5-room-3m  D5, the fire door between the Service corridor and the Plant room, shut by the fire panel fault (J10): the player in the Plant room 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 8.9 (16 asked); second answer FAIL, the same as the line.
- FAIL  leaves/D12-room-3m  D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Antiquities 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out
  MEASURED (desktop, game of build c2de70e, seed 193, tries 1): 0 squares differ by more than 12 of 255 from the same picture without the Statue (12 are asked), by 0 in the mean; the strongest twelve squares 9.3 (16 asked); second answer FAIL, the same as the line.

Six of the nine are 3 m lines, which must hold (ruling lead-193: they belong to the builder of the room the Statue stands in): D2-corridor-3m (Storage), D3-corridor-3m (Workshop), D3-room-3m, D4-room-3m, D5-room-3m and D12-room-3m (Service corridor). All room builder C's. The three 6 m lines are recorded, not required.

### Every line NOT TESTED

- NOT TESTED  leaves/D3-corridor-6m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
- NOT TESTED  leaves/D3-corridor-lamplighter-6m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Lamplighter stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
- NOT TESTED  leaves/D3-corridor-listener-6m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Listener stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
- NOT TESTED  leaves/D4-corridor-6m  D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
- NOT TESTED  leaves/D4-corridor-lamplighter-6m  D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Lamplighter stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)
- NOT TESTED  leaves/D4-corridor-listener-6m  D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Listener stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)

## All 42 failing lines of the record, by id

- hidesee/H22-6m (Quest; game of build dd7fb4c)
- hidesee/H22-listener-6m (Quest; game of build dd7fb4c)
- hidesee/H14-6m (Quest; game of build 557bf1e)
- hidesee/H5-6m (Quest; game of build 0f85955)
- hidesee/H4-6m (Quest; game of build 0f85955)
- hidesee/H19-6m (Quest; game of build 394bc3a)
- hidesee/H6-6m (Quest; game of build 9bf7b37)
- hidesee/H1-6m (Quest; game of build 5d5c694)
- hidesee/H2-6m (Quest; game of build 5d5c694)
- hidesee/H2-6m (desktop; game of build 88e4839)
- hidesee/H4-6m (desktop; game of build 88e4839)
- hidesee/H14-6m (desktop; game of build 88e4839)
- hidesee/H5-6m (desktop; game of build 88e4839)
- hidesee/H1-6m (desktop; game of build 88e4839)
- hidesee/H6-6m (desktop; game of build 88e4839)
- hidesee/H15-6m (desktop; game of build ccd12a1)
- hidesee/H19-6m (desktop; game of build ccd12a1)
- hidesee/H22-6m (desktop; game of build da924fe)
- hidesee/H22-listener-6m (desktop; game of build da924fe)
- hidesee/H15-6m (Quest; game of build 3eb2020)
- leaves/D2-corridor-3m (Quest; game of build 3eb2020)
- leaves/D2-corridor-6m (Quest; game of build 3eb2020)
- leaves/D3-corridor-3m (Quest; game of build 3eb2020)
- leaves/D10-corridor-6m (Quest; game of build 3eb2020)
- leaves/D3-room-3m (Quest; game of build 3eb2020)
- leaves/D4-room-3m (Quest; game of build 3eb2020)
- leaves/D12-corridor-6m (Quest; game of build 1bbcb54)
- leaves/D5-room-3m (Quest; game of build 1bbcb54)
- leaves/D12-room-3m (Quest; game of build 1bbcb54)
- hidesee/H21-6m (desktop; game of build 1526af8)
- hidesee/H21-6m (Quest; game of build 1526af8)
- buttons/J1-lever-dark-1m (Quest; game of build c2de70e)
- buttons/J1-lever-dark-1m (desktop; game of build c2de70e)
- leaves/D2-corridor-3m (desktop; game of build c2de70e)
- leaves/D2-corridor-6m (desktop; game of build c2de70e)
- leaves/D3-corridor-3m (desktop; game of build c2de70e)
- leaves/D10-corridor-6m (desktop; game of build c2de70e)
- leaves/D12-corridor-6m (desktop; game of build c2de70e)
- leaves/D3-room-3m (desktop; game of build c2de70e)
- leaves/D4-room-3m (desktop; game of build c2de70e)
- leaves/D5-room-3m (desktop; game of build c2de70e)
- leaves/D12-room-3m (desktop; game of build c2de70e)

The 9 leaves lines on the Quest setting have the same ids as the 9 on desktop. The 22 hidesee lines are 6 m lines (recorded, not cured in the rough pass). The 2 buttons lines are the lever of J1 with the flashlight off, one a setting (check-105).

## Build 7c2a331 and what runs now

- Merged at 12:32 AM MT (661610f); the game built at 12:32 AM MT from that merge. Build 7c2a331 changes 30 game files against ff48d18 (MEASURED: `git diff --stat` over src, data, config, public, index.html), so every row from here on is named "game of build 7c2a331".
- The list, one check at a time, started 12:32:30 AM MT, in this order: the leaves of the five doors on the Service corridor (D2, D3, D4, D5, D12) on desktop, then on Quest, with pictures (these hold the six 3 m rows the night lights are meant to cure); the buttons on desktop, then Quest (the fold R327 is on this build, so the hoist button and the fire panel's buttons may be drawn now); the lever line of J1 with the wait doubled and then four times as long, both settings (the brief's tries 2 and 3, promised in check-105); the view from the hiding spots of the three rooms (H3, H4, H5, H8, H9, H10), both settings; then every other kind again.
- The reading I took, as the plainest: the six rows first, then the buttons that were promised first in check-105, because the lead's mail 207 names the six rows.
- R340 (H11, H12, H22 again) waits for the lead's tip that chain185 is pushed; I build the game again between two runs then.

## One of my tools changed, and it has not run yet

`tools/play-buttons.mjs` (commit d38acf6). No line's words and no line's bar changed. Two things were added:

- `--wait N`: the pictures waited before each picture are multiplied by N (for the three tries with the wait lengthened); the row says how many were waited.
- The reader of what the night draws at the fault now reads the copies of the night's box meshes within 0.7 m of the fault's wall point and says which stands between the eyes and the part. This is the mend promised in check-105.

MEASURED: `node --check` passes. NOT yet run in a check: its first run is the buttons on desktop on the game of build 7c2a331, third in the list. If it fails there I say so in check-107 and mend it. `tools/play-eye.py` (da59c2d): the game of build 7c2a331 added to the map of games, nothing else.

## UNKNOWN

- Whether the six night lights cure the six 3 m rows: not measured yet (running).
- What moved the three D10 numbers.
- H10's small margin (open item, lead-199): nothing new.

## REQUEST

None.
