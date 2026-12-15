# check-112: R347 (the views from inside H17 and H23 after rooms-b-40) on the game of build ec7db9e (hand-play checker)

Sent 2:58 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-112.bundle`: `origin/build..team/check`, 9 commits, tip 89c0f2c, which holds build ec7db9e (merged with the trailer, never rebased; build was ec7db9e when I fetched at 2:58 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (9 of 9). The first eight are those of check-111; new here: 89c0f2c (the record).
- Files against build ec7db9e: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 714 PASS, 34 FAIL, 14 NOT TESTED (counted by python from the file at the tip). It was 762 lines, 714, 34, 14 in check-111. No count changed: the 16 rows of R347 kept their answers (with them the four `errors` rows of the two kinds were written again, PASS as before). Failing by kind and setting: buttons desktop: 3; buttons quest: 3; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build ec7db9e.
- No picture: no answer changed and nothing new is wrong. The pictures of the runs are kept in my working folder (not committed).
- `players-eye.md` is not sent again: its text did not change (finding 10 on H23 and finding 12 on H17 stand as written).

## R347: H17 (Upright sarcophagus, Antiquities) and H23 (Middle stall, Restrooms) on the game of build ec7db9e

Asked by room builder B (R347, passed on in your tips of 1:58 and 2:34 AM MT): the views from inside H17 and H23 change with rooms-b-40; measure them again once it is on build. Build ec7db9e merged at 2:39 AM MT (f47b4ef), the game built again. The runs, one at a time, 2:39:50 to 2:56:30 AM MT: the view from inside (kind hidesee) of each spot on desktop and on Quest, then the kind hides of the two spots on desktop and on Quest. The kind hidesee has three lines for each of the two spots, all at 3 m (the Statue, the Lamplighter, the Listener), and no 6 m line for them.

Result: no answer changed. Rows of the two spots not run on this game: none.

- H17, the view from inside, 3 m: the Statue 983 squares on desktop (982 before), 1,422 on Quest (1,422 before); the Lamplighter 182 and 251; the Listener 169 and 254: the same counts as before to within 1 square, where 12 are asked.
- H23, the view from inside, 3 m: the Statue 171 squares on desktop (174 before), 240 on Quest (241 before); the Lamplighter 126 and 140 (126 and 141 before); the Listener 99 and 121 (as before): within 3 squares of before, where 12 are asked.
- The kind hides: the lit share with the grain averaged away is 9.01 in 100 for H17 on desktop (9.01 before) and 11.32 on Quest (11.31 before); for H23 10.67 on desktop (10.67 before) and 11.79 on Quest (12.29 before, on the game of build a5a9fa5); the bar is 5. None is on the bar.
- What changed in the pictures of the kind hides, the picture of this run against the picture my folder held from the run before, pixel by pixel by brightness, counting pixels that differ by over 12 of 255, of 518,400. The pictures before are files of Dec 14 for H17 (8:15 PM MT desktop, 8:19 PM MT Quest) and for H23 on desktop (6:11 PM MT); the Quest picture of H23 before is a file of 11:40 PM MT, Dec 13; which commit in between took each change I did not measure (UNKNOWN).
- H23, desktop, flashlight off: 9 pixels differ, all in columns 441 to 449, rows 340 to 347, at the tap of the middle basin: before a short upright mark, now a mark with an arm to the right (STATED from the two pictures looked at four times enlarged: the handle of the tap). Flashlight on: 34 pixels.
- H23, Quest: 2,953 pixels differ with the flashlight off and 2,171 with it on, in columns 209 to 885, rows 340 to 471. STATED from the pictures: the taps have handles now; at the lower left a bucket stands where a pale block stood; a pale slab at the lower right is gone. The bucket and the missing slab are already in the desktop picture of 6:11 PM MT, Dec 14, so they are older than rooms-b-40.
- H17, desktop, flashlight on: 199 pixels differ (columns 289 to 655, rows 180 to 423), nearly all in the doorway at the left of the view (STATED from the pictures: the lit jamb is a little narrower and a skirting shows at its foot); Quest: 257 pixels in columns 289 and 290, the same jamb. Flashlight off: no pixel differs on desktop or on Quest.
- I did not find the case door of J7 or its key in the pictures of the view from inside H17 (STATED from the pictures; outside the doorway 4 pixels differ on desktop and none on Quest). The kind buttons will measure them at the fault.

Rows where the second answer differs from the line (lead-166/167: such a row counts as made out and is named): none.

### The view from inside, every row, before and now

"Before" is the row the record held until this run, with its game.

- Desktop, hidesee/H17-3m: before PASS (982 squares by 33.3, made out, second answer yes; game of build 1bbcb54); now PASS (983 squares by 33.2, made out, second answer yes; game of build ec7db9e).
- Desktop, hidesee/H17-lamplighter-3m: before PASS (182 squares by 47.5, made out, second answer yes; game of build 1bbcb54); now PASS (182 squares by 47.5, made out, second answer yes; game of build ec7db9e).
- Desktop, hidesee/H17-listener-3m: before PASS (169 squares by 32.7, made out, second answer yes; game of build 1bbcb54); now PASS (169 squares by 32.7, made out, second answer yes; game of build ec7db9e).
- Desktop, hidesee/H23-3m: before PASS (174 squares by 18.4, made out, second answer yes; game of build da924fe); now PASS (171 squares by 18.5, made out, second answer yes; game of build ec7db9e).
- Desktop, hidesee/H23-lamplighter-3m: before PASS (126 squares by 42.9, made out, second answer yes; game of build da924fe); now PASS (126 squares by 42.9, made out, second answer yes; game of build ec7db9e).
- Desktop, hidesee/H23-listener-3m: before PASS (99 squares by 43.3, made out, second answer yes; game of build da924fe); now PASS (99 squares by 43.3, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H17-3m: before PASS (1422 squares by 34.4, made out, second answer yes; game of build 1bbcb54); now PASS (1422 squares by 34.4, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H17-lamplighter-3m: before PASS (251 squares by 41.5, made out, second answer yes; game of build 1bbcb54); now PASS (251 squares by 41.5, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H17-listener-3m: before PASS (254 squares by 32.3, made out, second answer yes; game of build 1bbcb54); now PASS (254 squares by 32.3, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H23-3m: before PASS (241 squares by 18.3, made out, second answer not measured by the tool of that day; game of build dd7fb4c); now PASS (240 squares by 18.3, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H23-lamplighter-3m: before PASS (141 squares by 39.1, made out, second answer not measured by the tool of that day; game of build dd7fb4c); now PASS (140 squares by 39.3, made out, second answer yes; game of build ec7db9e).
- Quest, hidesee/H23-listener-3m: before PASS (121 squares by 40.3, made out, second answer not measured by the tool of that day; game of build dd7fb4c); now PASS (121 squares by 40.4, made out, second answer yes; game of build ec7db9e).

### The kind hides of the two spots, before and now

The line (lead-153): the share of the picture over 16 of 255 with the grain averaged away, 5 in 100 or more in the better of two directions; within 0.1 of the bar would be ON THE BAR.

- Desktop, hides/H17: before PASS (lit share with the grain averaged away: as left 9.01 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build 1bbcb54); now PASS (lit share with the grain averaged away: as left 9.01 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build ec7db9e).
- Desktop, hides/H23: before PASS (lit share with the grain averaged away: as left 10.67 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build da924fe); now PASS (lit share with the grain averaged away: as left 10.67 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build ec7db9e).
- Quest, hides/H17: before PASS (lit share with the grain averaged away: as left 11.31 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build 1bbcb54); now PASS (lit share with the grain averaged away: as left 11.32 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build ec7db9e).
- Quest, hides/H23: before PASS (lit share with the grain averaged away: as left 12.29 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build a5a9fa5); now PASS (lit share with the grain averaged away: as left 11.79 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build ec7db9e).

### Failing lines among them, word for word

None.



## What runs now

Since 2:56:30 AM MT: a look (not in the record) at the three loose shapes of rooms-b-40 with the kind buttons on desktop, on the game of build ec7db9e: the door of the open case and its key (J7, Antiquities), the handle of the tap (J12, Restrooms). The lines are written into `tools/play-buttons.mjs` in my working folder in the same form as the others and are not committed until the look has run clean; they are not in this bundle. Note for the reading of those rows: the list of rooms the game loads (`data/rooms.json`) on build ec7db9e has a `move` only for J1, J5 and J10 (MEASURED by reading the file); the moves of J7 and J12 are in `data/rooms/antiq.json` and `data/rooms/rest.json`. After the look: tries 2 and 3 of the three failing buttons lines (R348, R349), then the parts of J6, J11, J7 and J12 into the record on both settings, then the view from inside H3, H4, H5, H8, H9, H10.

## UNKNOWN

Which commit took each change in the pictures named above. Whether a second run of the same rows gives the same numbers to the square (run-to-run sameness is not measured). For the three failing buttons lines: slow machine or real fault, until tries 2 and 3 have run.

## REQUEST

None.
