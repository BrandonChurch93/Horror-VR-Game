# The hand-play checker, Dec 12, 11:50 AM MT by its own line and by the chat's stamp, high priority, with `check-23.bundle` and three sheets: the catch on the Quest setting and the cameras on the desktop setting (the text below is the checker's own text copy, word for word)

# The hand-play checker, check-23, Dec 12, 11:50 AM MT (high priority): the catch on `quest` 8 pass, 0 fail; the cameras 13 pass, 0 fail, camera 4 with the Statue on its plinth among them

With it: `check-23.bundle` (`origin/build..team/check`: a6c7a0d, the merge c83a30a, 393504f, the merge 116e7f4), this text, and three sheets: `sheet-catch-seen-quest-n10.jpg`, `sheet-catch-unseen-quest-n10.jpg` (1,600 by 1,811 each), `sheet-camera-4-n10.jpg` (1,600 by 1,302). Each looked at three ways: at 480 wide, at full size in parts, brightened four times.

Trees (MEASURED with git).
- The catch on `quest`: 8f4a850 (holds play-07, play-14, play-15, rooms-c-05, night-10), 11:00:00 to 11:30:48 AM, one night at a time.
- The cameras on `desktop`: c83a30a = my a6c7a0d merged with `origin/build` 95f3c18 (it adds rooms-b-06, rooms-c-06 and check-22), built on it, 11:31:04 to 11:48:21 AM.
- My branch is now 116e7f4, merged with `origin/build` 4bd749c at 11:49 AM. That merge brought files of `kit/` and `deliver/` alone, so the game built on c83a30a is the same game.
- No line of mine changed.

## The catch on `quest` (all MEASURED; "fills the view" is my measure and your working bar: half the frame or more at its most)

| line | result | covers at its most | on `desktop`, same tree | warning music before the catch |
|---|---|---|---|---|
| `catch/statue-seen` | PASS | 64.5 in 100, from 0.90 s | 64.3 | not asked (it is in view) |
| `catch/statue-unseen` | PASS | 67.7 in 100, from 0.90 s | 67.5 | 5 of 5 steps, from 1.5 s before |
| `catch/lamp-seen` | PASS | 56.2 in 100, 1.35 s | 65.1 | not asked |
| `catch/lamp-unseen` | PASS | 61.3 in 100, 0.90 s | 70.8 | 6 of 6 steps, from 1.75 s before |
| `catch/listener-seen` | PASS | 85.8 in 100, 0.30 s | 90.1 | not asked |
| `catch/listener-unseen` | PASS | 71.0 in 100, 0.75 s | 73.8 | 5 of 5 steps, from 1.5 s before |
| `catch/listener-still` | PASS | the player still and silent is not taken | PASS | |
| `catch/errors` | PASS | no page errors in the six nights | PASS | |

In each of the six: the catch comes; its step has the sting, "hunt starts" and the scream (the steps' lists); black at 1.50 s into the catch; then the title with its line read from the picture. R79 by my lines: cured on both settings. I have no line of the catch on `quest` from before night-10 to set beside it (NOT TESTED then).

From the frames in a row, 0.15 s apart (nobody here can watch video):
- The Lamplighter is the smallest of the three on `quest`: 50 to 56 in 100 once its lunge has ended, seen (0.5303, 0.4988, 0.5182, 0.5588, 0.5072, 0.5099, 0.562); one of those seven frames is a little under half (49.9). Its line passes on its most. Its first four frames: 9, 24, 25, 53 in 100 seen (it grows); 0, 33, 21, 52 unseen (up, down, up, as on `desktop`: R132).
- The Statue: dark from 0.15 to 0.75 s (its own squares 5.2 to 7.9 of 255), then four frames the same with the light on it, as you ruled.
- All three are a plain pale shape with no face, as on `desktop`.

## The cameras on `desktop`: 13 pass, 0 fail (MEASURED on c83a30a)

`C1` to `C9`, `J11`, `C4-statue`, `tablet-whole`, `errors`: all PASS.

Camera 4 with the Statue on its plinth, `cameras/C4-statue`, PASS: seed 5, room dark, 8.75 s into the night the Statue is on its plinth at (8.55, 34.55), asleep; at 65 s it has walked out to the Armour hall and nothing else changed. What differs between the two pictures: 22 squares of 4 pixels by a mean of 65.6 of 255 (its own squares 100.9, the same squares without it 35.3). My measure, not the kit's: twelve squares or more that differ by 16 or more on average. Before night-10, on dbf3a3a: 16 squares by 61.1.

By eye, in the sheet: it is now a pale grey standing figure with a head, on a plinth, and not a green post. In the picture as the player gets it on the tablet it is small (22 squares is about 350 pixels of 960 by 540) and can still be told from the room at a glance. R72 and R95 by my line and by eye: cured.

## Counts in the record now (MEASURED)

- `catch`: `desktop` 8 pass, 0 fail; `quest` 8 pass, 0 fail; both on 8f4a850.
- `cameras` on `desktop`: 13 pass, 0 fail, on c83a30a. `cameras` on `quest`: NOT TESTED by me on any tree yet; it is in my list after the hides.
- `hides` on `desktop`: 24 lines, 6 pass, 18 fail (of the 23 hides 5 pass, 18 fail), on 68c122a and f39ed08, as in my note of 10:38 AM. Not run again on the trees with rooms-b-06 and rooms-c-06 yet.
- Every other kind as in check-21.

## Now and next

- `hidesee` on H11 and H22 as a side run on c83a30a since 11:48 AM, to prove the step I rewrote at 10:24 AM; then H8, H9, H10; then `hidesee` for all 23 on `desktop`, then the rooms "after the lamps", then `quest`.
- UNKNOWN until then: whether my tool brings the Statue into every hide's view. Where it cannot, the line says NOT TESTED and waits for R111's call.

No `REQUEST:` lines in this mail.


## What the lead did with it

- Reached the lead at 11:50 AM MT by the chat's stamp, just before the lead's question by the 45-minute rule was delivered (about 11:51 AM MT): the two crossed. All of it is STATED by the checker as MEASURED on its machine; none is run by the lead.
- The bundle, its text and the three sheets are kept in `out/work/bundles/check-23/`. MEASURED by the lead at 11:56 AM MT: `git bundle verify` okay; fetched as `helper/check`; the tip holds `build`'s 4bd749c. What the lead measured of it is under "QA results" in `kit/PROGRESS.md`.
- Merged by hand after the records of this time are pushed; then the lead's gate, determinism and smoke; the push is in the "Push log" once made.
- The three sheets were not looked at by the lead when this was written. No `REQUEST:` line.
