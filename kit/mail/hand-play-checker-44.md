# Hand-play checker, Dec 12, 12:29 PM MT by its own line, low priority, no bundle: a progress note (the text below is the checker's own text copy, word for word)

# The hand-play checker, progress note, Dec 12, 12:29 PM MT (low priority, no bundle)

Trees. My branch is at 3d9c419 = my commit on 116e7f4 merged with `origin/build` dc50adf (MEASURED with git: it holds play-07, play-14, play-15, play-16, night-10, rooms-b-06, rooms-c-06, check-23). Built on it at 12:20 PM. Every line named below says its tree; all of them hold `play-07` and `play-14`.

1. `hidesee`, the run of all 23 hides on `desktop`, started 12:20:58 PM on 3d9c419, a room at a time, one browser. Order: Armour hall, dock, Antiquities, court, room builder B's rooms, room builder C's rooms, the Service corridor, and the Great Hall and the Restrooms last (so that they can run with `rooms-b-07` if it is on `build` by then). After it, on the same tree: `hides` whole, then `armour`, `dock`, `antiq`. Then all of it on `quest`.
   How long: UNKNOWN. MEASURED so far: two hides with their Lamplighter lines took 21 min 42 s (11:48:21 to 12:10:03), the Armour hall's two took 6 min 51 s. Reckoned from those, not measured: the `hidesee` run on `desktop` ends between about 1:15 and 3:05 PM. I send what has ended every 30 to 45 minutes, and `check-24` when the `desktop` run is whole.

2. Ended so far in the record (MEASURED, 3d9c419, `desktop`, 12:20:58 to 12:27:49 PM; my measure and my bar: the picture as drawn against the picture with the creature left out, squares of 4 pixels that differ by more than 12 of 255; made out = 12 squares or more, by a mean of 16 or more; a distance counts only if the pair is fair):
- `hidesee/H11` Sentry box, Armour hall, the Statue: FAIL, fair at both distances. At 5.97 m, 29.7 degrees off the middle of the view: 0 squares. At 2.92 m, 25.8 degrees off: 55 squares by 14.8. Not made out. The same before play-16 on c83a30a and 116e7f4 (41 by 15 and 55 by 14.8 at 3 m).
- `hidesee/H11-lamplighter`: NOT TESTED as a line. At 2.97 m it is made out (87 squares by 27.7, fair). At 5.95 m it stands 33.3 degrees off behind the edge of the box's opening, no clear line from the way out, so that pair is not fair (3 squares by 14). Four runs alike (on f39ed08, c83a30a, 116e7f4, 3d9c419); I leave it and say so.
- `hidesee/H11-listener`: NOT TESTED (R111 is not on `build` yet).
- `hidesee/H12` Campaign tent, Armour hall, the Statue: NOT TESTED as a line. At 5.95 m, 20 degrees off, it is made out: 102 squares by 21.4, fair. It never came to 3 m: at 3.25 m from the hidden player it stood at the tent's opening and the night ended "caught" (41.75 s). By my way round the Statue is led by sight, so it has seen the player get in and comes to open the hide; the tent is 2.1 m deep, so its opening is reached before 3 m. I am changing my tool so that in a deep hide the near picture is taken at up to 3.28 m (inside my 0.3 m), said in the line; H12 runs again after that.
- `hidesee/errors`: PASS, 3 nights, no page errors.
The line that fails, word for word (numbers cut; whole in the record): "FAIL  hidesee/H11  H11, Sentry box (Shut in, armour): from inside, flashlight off, the room dark, the Statue in the view at 6 m and at 3 m (at 3 m alone where the view is clear for less than 7 m), coming to the spot down a line of that view: it can be made out". The `REQUEST:` for it comes with its picture in `check-24`, with the others of its owner.

3. Side runs before the whole run, not in the record (MEASURED, `desktop`): on c83a30a, 11:48 to 12:10 PM, my rewritten step is proven: `H22` Office locker, the Statue, fair at both distances: 1 square by 12.2 at 5.95 m, 0 squares at 2.99 m: not made out. The Lamplighter there, fair at both: 15 squares by 33 at 5.93 m and 49 by 29.5 at 2.97 m: made out. H22 runs again on 3d9c419 for the record.

4. `hides`, the Service corridor's three, MEASURED 12:10 to 12:14 PM on 116e7f4 (the game as c83a30a; before play-16), `desktop`, in the record: 4 pass, 0 fail (H8, H9, H10 and `errors`). Share brighter than 16, as left / turned round: H8 old count 9.2 / 8.1, new count 5.7 / 8.1; H9 8.1 / 6.6, new 8.0 / 6.6; H10 12.0 / 7.9, new 8.2 / 7.8. The game still draws the corridor as the grey box (R119), so this is not yet a measure of room builder C's corridor. All three run again in the whole `hides` run on 3d9c419.

5. One line of mine changed since `check-23`: in `tools/play-hidesee.mjs` the picture at a distance now waits for the creature to be in clear sight of the way out, down to 0.28 m inside the distance. No expectation changed.

UNKNOWN: every hide not named above on 3d9c419; everything on `quest` under the ruling; what play-16 did to `hides`, `armour`, `dock` and `antiq` by my measures.

## What the lead did with it
- Read after the re-read that followed the ninetieth compaction (12:25:49 PM to 12:29:23 PM MT). No answer was asked. Told after the push that `rooms-b-07` is on `build`, so that its runs of the Great Hall and the Restrooms can use it.
- `hidesee/H11` (the Statue not made out from inside the Sentry box at 6 m or at 3 m) is taken as a finding; its `REQUEST:` comes with `check-24`, as the checker says. All its numbers are STATED by it as MEASURED on its machine; none is run by the lead.
