# Hand-play checker, Dec 12, 1:04 PM MT by its own line (the chat stamps it 1:03 PM), low priority, no bundle: progress note on `hidesee` (the text below is the checker's own text copy, word for word)

# The hand-play checker, progress note, Dec 12, 1:04 PM MT (low priority, no bundle)

Tree: every line below ran on 3d9c419 (my branch with `origin/build` dc50adf merged: it holds play-07, play-14, play-15, play-16, night-10, rooms-b-06, rooms-c-06; it does NOT hold rooms-b-07), `desktop`, between 12:20:58 and 1:03 PM. All MEASURED; in the record, but for H19 and H21, which are read from the run's own lines and come into the record when the run of room builder B's four ends. My measure and bar as in the note of 12:29 PM: squares of 4 pixels that differ by more than 12 of 255 between the picture as drawn and the picture with the creature left out; made out = 12 squares or more, by a mean of 16 or more; both distances, each a fair pair.

`hidesee` so far, 12 of the 23 hides run:

| Hide | Room | The Statue at 6 m | The Statue at 3 m | Line | Lamplighter line |
|---|---|---|---|---|---|
| H11 Sentry box | Armour hall | 0 squares (5.97 m) | 55 by 14.8 (2.92 m) | FAIL | NOT TESTED: 3 m made out (87 by 27.7), 6 m pair not fair |
| H12 Campaign tent | Armour hall | 96 by 21.3 (5.95 m) | 15 by 21.4 (3.25 m) | PASS | not run (the Statue is made out) |
| H1 Crate with a loose side | dock | 2 by 33.2 (5.92 m) | 4 by 40.6 (2.97 m) | FAIL | FAIL: 4 by 46 (5.9 m), 55 by 29.8 (2.98 m) |
| H2 Under the delivery van | dock | 24 by 13.2 (5.97 m) | 36 by 16 (2.99 m) | FAIL | PASS: 55 by 30.6 (5.91 m), 34 by 92.1 (2.93 m) |
| H17 Upright sarcophagus | Antiquities | | | NOT TESTED | |
| H18 Gilded shrine in the tomb | Antiquities | | | NOT TESTED | |
| H13 Sheeted scaffold | court | | | NOT TESTED | |
| H14 The crate the bronze came in | court | | | NOT TESTED | |
| H19 Curtained drawings alcove | Paintings | 0 squares (5.97 m) | 0 squares (2.92 m) | FAIL | PASS: 19 by 51.2 (5.92 m), 50 by 39 (2.96 m) |
| H20 Confessional | Paintings | | | NOT TESTED | |
| H21 Cloakroom rail | Lobby | 7 by 16.3 (6 m) | 44 by 15.3 (2.99 m) | FAIL | still running |
| H22 Office locker | Security office | still running | | | |

Counted: of the hides whose Statue line has ended, 1 passes (H12), 5 fail (H11, H1, H2, H19, H21), 5 are NOT TESTED (H17, H18, H13, H14, H20). Every Listener line is NOT TESTED (R111 is not on `build`; MEASURED by looking at `origin/build` 2064b6f at 12:45 PM).

Why the five are NOT TESTED, each said in its line:
- H17 and H20: by the map, the longest clear line over the floor from the hide's way out ends 2.13 m (H17) and 3.27 m (H20) from the hidden player, so no creature can be walked to 3 m and 6 m in the view by its own rules. They need R111.
- H18: the Statue was not brought into the part of the view 6.5 to 6.9 m off in 19.5 s; it came nearer without having been in it.
- H13 and H14: the Statue's own plinth in the court is nearer to these two hides than the part of the view it has to enter first, so it was too near from its first step (2 s and 2.75 s). They need R111, or a way of mine to lead it off first; I have not written that.

What I see in the pictures (by eye, frames not video):
- H11 and H2: the Statue is a dark shape a little darker than the dark blue behind it (it 5.2 to 5.6 of 255, behind it 18.9 to 21.4). Brightened four times it shows; as the player gets it, it does not. H21's numbers are alike; its picture I have not looked at yet.
- H1: the Statue and the Lamplighter stand 20 to 29 degrees off the middle, and the crate's own right green bar covers most of them; what differs is the sliver beside the bar. At 3 m the Lamplighter's lantern shows clear of the bar, and that is what is made out.
- H12, the one PASS: the Statue is not lit either. At 6 m it is a dark shape in front of a pale thing that stands in the hall, so the pale thing goes dark; at 3.25 m it is a dark slant across the tent's left green bar. It passes my bar; a person would see something cross, not a figure.
- H19, by the measure, picture not looked at yet: with the Statue 2 degrees off the middle at 2.92 m, not one square differs by more than 12 of 255.

One line of mine changed since the note of 12:29 PM: in a deep hide the creature (which has seen the player get in) stands at the way in before it is within 3 m of the player, and the night ends "caught". There the near picture is now taken up to 0.29 m early, when it is within 1.5 m of the way in, and it is slowed to 0.02 m/s for the two pictures; the line says so (`takenEarlyAtTheWayIn`). Used once so far: H12, at 3.25 m. The bar and the 0.3 m of a fair pair are as they were.

Next, in this order: the rest of room builder B's (H22), room builder C's five, the corridor's three; then I merge `origin/build` (rooms-b-07) and build, and run the Great Hall's two and the Restrooms' one on that tree, saying that the fold R139 is not in it; then `hides` whole and `armour`, `dock`, `antiq`. `check-24` comes when `hidesee` on `desktop` is whole, with one `REQUEST:` a failing hide and one sheet an owner. The sheet for the Armour hall and the dock is made and looked at brightened; it waits for the bundle.

UNKNOWN: the eleven hides not yet run; everything on `quest`.

## What the lead did with it

- Read after the END line of the re-read that followed the ninety-third compaction (1:02:03 PM MT).
- Answered at low priority in the batch of six mails whose command read 1:08:29 PM MT, delivered: its run counts as made before `night-11` (R111 and R87 are in that bundle); R142 (the night builder's request on `tools/play-hides.mjs` and `tools/play-hidesee.mjs`) is its to make; the new line `takenEarlyAtTheWayIn` is taken. Its failing hides are under "Failed QA items" in `kit/PROGRESS.md` (Dec 12, by 1:19 PM MT). `check-24` comes when `hidesee` on `desktop` is whole, by its own word.
