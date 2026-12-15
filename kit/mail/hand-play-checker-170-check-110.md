# check-110: R344 (the view from inside H15 after rooms-c-29) on the game of build 60e947a (hand-play checker)

Sent 2:12 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-110.bundle`: `origin/build..team/check`, 8 commits, tip 0672b6b, which holds build 60e947a (merged with the trailer, never rebased; build was 60e947a when I fetched at 2:12 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (8 of 8). The first seven are those of check-109 (four of them those of check-108, which is in chain187 and not on build yet); new here: 0672b6b (the record).
- Files against build 60e947a: `out/play.json`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 710 PASS, 32 FAIL, 20 NOT TESTED (counted by python from the file at the tip). It was 762 lines, 710, 32, 20 in check-109. No count changed: the 14 rows of R344 kept their answers. Failing by kind and setting: buttons desktop: 3; buttons quest: 1; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build 60e947a.
- No picture: no answer changed and nothing new is wrong. The pictures of the runs are kept in my working folder (not committed).
- `players-eye.md` is not sent again: its text did not change.

## R344: H15 (Hollow tree trunk, Great Hall) on the game of build 60e947a

Asked in lead-208 and released in the tip of 1:58 AM MT: rooms-c-29 of room builder C makes the cleft of the trunk shallower, so the view from inside H15 changes; its builder ran its hide rows on the tip of rooms-c-28k and not on its own tip (STATED by it through the lead), so these rows on build are the measure. Build 60e947a merged at 1:59 AM MT (b7c48a8), the game built again. The runs, one at a time, 2:00:22 to 2:11:17 AM MT: the view from inside (kind hidesee) on desktop and on Quest, then the kind hides of H15 on desktop and on Quest.

Result: no answer changed. Rows of the spot not run on this game: none.

What changed in the numbers: nothing in the view from inside on desktop but the mean of three rows by 0.1; on Quest three rows moved by 1 to 2 squares (H15-lamplighter-3m 166 to 164, H15-listener-3m 172 to 171, H15-listener-6m 18 to 16 squares, by 37.5 where it was 34.8). The lit share of the kind hides rose: desktop 13.81 to 14.84 in 100, Quest 11.13 to 12.02 in 100 (bar 5; the before rows are of the games of builds da924fe and 13c5506).

H15-3m, which must hold (lead-196): it holds, with the same margin as before, 13 squares where 12 are asked on both settings (by 22.4 on desktop, by 26.1 on Quest), second answer yes. The row is the same after rooms-c-29 as before it. This agrees with what room builder C wrote before (kit/mail/room-builder-c-106-rooms-c-28f-note-mail.md, STATED there: "The cleft does not cut the Statue at 3 m").

What I saw in the pictures of the kind hides (the view from inside, the room lit, the picture before beside the picture now, also brightened four times; not sent, no answer changed): the opening shows the hall as before, the mammoth skeleton, a pier and the long wall. MEASURED on the lit picture: the lit part of the view begins at column 74 of 960 where it began at column 88, on both settings; its top and bottom rows are the same. So the view is 14 columns wider on the left. In the room the pier in the view has a foot now and the dais under the skeleton has a step: STATED from the pictures. The before pictures are of 6:04 PM MT, Dec 14 (desktop) and 7:55 AM MT, Dec 14 (Quest), by the file times.

Rows where the second answer differs from the line (lead-166/167: such a row counts as made out and is named): none.

### The view from inside, every row, before and now

"Before" is the row the record held until this run, with its game.

- Desktop, hidesee/H15-3m: before PASS (13 squares by 22.4, made out, second answer yes; game of build ccd12a1); now PASS (13 squares by 22.4, made out, second answer yes; game of build 60e947a).
- Desktop, hidesee/H15-6m: before FAIL (4 squares by 19, NOT made out, second answer no; game of build ccd12a1); now FAIL (4 squares by 19, NOT made out, second answer no; game of build 60e947a).
- Desktop, hidesee/H15-lamplighter-3m: before PASS (138 squares by 37.3, made out, second answer yes; game of build ccd12a1); now PASS (138 squares by 37.2, made out, second answer yes; game of build 60e947a).
- Desktop, hidesee/H15-lamplighter-6m: before PASS (27 squares by 36, made out, second answer yes; game of build ccd12a1); now PASS (27 squares by 35.9, made out, second answer yes; game of build 60e947a).
- Desktop, hidesee/H15-listener-3m: before PASS (146 squares by 33.3, made out, second answer yes; game of build ccd12a1); now PASS (146 squares by 33.2, made out, second answer yes; game of build 60e947a).
- Desktop, hidesee/H15-listener-6m: before PASS (14 squares by 37.7, made out, second answer yes; game of build ccd12a1); now PASS (14 squares by 37.7, made out, second answer yes; game of build 60e947a).
- Quest, hidesee/H15-3m: before PASS (13 squares by 26.1, made out, second answer yes; game of build 3eb2020); now PASS (13 squares by 26.1, made out, second answer yes; game of build 60e947a).
- Quest, hidesee/H15-6m: before FAIL (4 squares by 22, NOT made out, second answer no; game of build 3eb2020); now FAIL (4 squares by 22, NOT made out, second answer no; game of build 60e947a).
- Quest, hidesee/H15-lamplighter-3m: before PASS (166 squares by 32.7, made out, second answer yes; game of build 3eb2020); now PASS (164 squares by 32.9, made out, second answer yes; game of build 60e947a).
- Quest, hidesee/H15-lamplighter-6m: before PASS (34 squares by 30.2, made out, second answer yes; game of build 3eb2020); now PASS (34 squares by 30.1, made out, second answer yes; game of build 60e947a).
- Quest, hidesee/H15-listener-3m: before PASS (172 squares by 32.8, made out, second answer yes; game of build 3eb2020); now PASS (171 squares by 32.9, made out, second answer yes; game of build 60e947a).
- Quest, hidesee/H15-listener-6m: before PASS (18 squares by 34.8, made out, second answer yes; game of build 3eb2020); now PASS (16 squares by 37.5, made out, second answer yes; game of build 60e947a).

### The kind hides of H15, before and now

The line (lead-153): the share of the picture over 16 of 255 with the grain averaged away, 5 in 100 or more in the better of two directions; within 0.1 of the bar would be ON THE BAR.

- Desktop, hides/H15: before PASS (lit share with the grain averaged away: as left 13.81 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build da924fe); now PASS (lit share with the grain averaged away: as left 14.84 in 100, turned round 0.01 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build 60e947a).
- Quest, hides/H15: before PASS (lit share with the grain averaged away: as left 11.13 in 100, turned round 0.36 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build 13c5506); now PASS (lit share with the grain averaged away: as left 12.02 in 100, turned round 0.79 in 100; bar 5 in 100 in the better of the two; parts not true: none; game of build 60e947a).

### Failing lines among them, word for word (6 m lines: recorded, not cured in the rough pass)

- FAIL  hidesee/H15-6m  (Desktop)  H15, Hollow tree trunk (Soft cover, hall): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
  MEASURED: FAIL (4 squares by 19, NOT made out, second answer no; game of build 60e947a); tries 1.
- FAIL  hidesee/H15-6m  (Quest)  H15, Hollow tree trunk (Soft cover, hall): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)
  MEASURED: FAIL (4 squares by 22, NOT made out, second answer no; game of build 60e947a); tries 1.

Which it was: a real answer of the game, not a slow machine: the count is taken on a picture of a held night and is the same as in the run before on another game (4 squares on both settings). A 6 m line is recorded, not required (lead-196).

## The parts of J6 and J11 (rooms-b-39): running

The look at the four keys of J6 and the restart button of J11 on desktop runs since 2:11:17 AM MT on the game of build 60e947a. The change of `tools/play-buttons.mjs` is still only in my working tree and NOT in this bundle; it goes in when the look has run clean.



## What runs now

One check at a time on the game of build 60e947a: the look at the parts of J6 and J11 (since 2:11:17 AM MT), the buttons of J1, J5 and J10 on Quest, the tries 2 and 3 of the three failing buttons lines (J1 lever, J10 silence, J10 reset; R348, R349) on both settings, the hiding spots H3, H4, H5, H8, H9, H10, then every other kind. R347 (H17, H23) waits for your word that chain187 has pushed.

## UNKNOWN

- Whether the 14 columns come from the cleft alone: I measured the picture, not the shape; the shape is room builder C's.
- The Quest answers of the buttons on the newest game; whether a longer wait changes the three failing buttons lines; what the game draws of the parts of J6 and J11.
- H10's small margin (open item, lead-199): its row runs again in this list.

## REQUEST

None.
