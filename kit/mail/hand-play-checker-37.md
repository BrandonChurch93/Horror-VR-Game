# The hand-play checker, Dec 12, 8:36 AM MT, low priority (a progress note, no bundle; the text below is the text copy the checker attached, `note-0840.md`, put here whole and not typed from the chat)

Hand-play checker, Dec 12, 8:36 AM MT (low; progress note, no bundle). Tree: 96350f0 (check-19's tip; none of these lines ran on 1f20940 or 6edfb34 yet). Every tree named here holds play-07.

1. Dock, desktop setting, on 96350f0 (record line, 8:16:36 to 8:26:07 AM): 4 pass, 0 fail. MEASURED, my measure (squares of 4 px differing by more than 12 of 255, of 32,400; made out = 12 squares, mean 16), flashlight off, 5 m, from in front:
   - Statue 104 squares by 25.4 (on 1edecc2: 99 by 26.3). On the next six steps of the clock: 110, 113, 109, 110, 110, 110 by 24.5 to 25.1.
   - Lamplighter 71 by 36.3 (1edecc2: 67 by 37.2). Next six steps: 66, 65, 67, 64, 66, 68.
   - Listener 88 by 23.6 (1edecc2: 88 by 23.1). Next six steps: 90, 94, 101, 102, 107, 92.
   The dock's own files do not differ between 1edecc2 and 96350f0 (MEASURED, git diff). Why the counts moved by a few squares is UNKNOWN; the Lamplighter's picture is one step of the rules earlier than on 1edecc2 (t 31.5 against 31.75), the Statue's and the Listener's are at the same t.
   Antiquities desktop is running now on 96350f0; then Armour hall, dock, Antiquities and the hides on the Quest setting, then the faults.

2. Side run, not the record: hides H19, H20, H22, H23 on 96350f0 after rooms-b-04 (8:11:14 to 8:16:36 AM). MEASURED, share of the view brighter than 16 of 255, as left / turned half round, in 100: H19 4.9 / 0.7 FAIL, H20 4.8 / 1.4 FAIL, H22 6.6 / 0.6 PASS, H23 2.7 / 0.6 FAIL. The same answers as on 3b98de3: rooms-b-04, not folded, changes none of the four.

3. Ruling (a), the share without the bars and the words: written in tools/play-lib.mjs and tools/play-hides.mjs (not committed yet) and tried on H6 and H22 on 96350f0 (side run). MEASURED: H6 as left 8.78 in 100 = bars 3.42 + words 0.07 + rest 5.3 (each part rounded); H22 6.68 = bars 4.01 + words 0.07 + rest 2.6. So without the bars and the words H6 holds (5.3) and H22 does not (2.6). The record keeps both counts side by side; the old count holds the line until the first whole run on a tree with play-14, as you ruled.

4. Ruling (b), "it can be made out" from inside each hide: written as a kind of its own, hidesee (tools/play-hidesee.mjs, not committed yet), and tried on H11 and H22 on 96350f0 (side run, 8:29:12 to 8:34:42 AM).
   REQUEST: a test-only way to stand a creature's stand-in at a place, facing a point, drawn as in the night, not moving and not catching (for example window.__game.stand(id, x, z, faceX, faceZ)). Why: the ruling asks for each creature at 3 m and at 6 m in the view of 23 hides, and the game gives the tests a put for the player only. Owner: whoever owns src/capture/interface.js and src/game/session.js; UNKNOWN to me which builder that is.
   The way round meanwhile, and what it gave:
   - The Statue is brought by its own rules: led by sight to the hide's way in, slowed to 0.4 m/s with the test-only set, the player gets in, and the clock is stopped when it is 6 m and 3 m from the hidden player. Two pictures of the same instant, as drawn and with the Statue left out.
   - H11, Sentry box, Armour hall, seed 5 (MEASURED, fair pair both times): at 5.97 m, 29.7 degrees off the middle of the view: 0 squares by more than 12 (28 squares by more than 2, mean 3.8). At 2.92 m, 25.8 degrees off: 41 squares by 14.1, under my bar of 16 (its brightness 5.9, behind it 20). So by this try the Statue cannot be made out from the Sentry box at either distance. This is a try of a new tool, not yet the ruled run.
   - H22, Office locker, seed 0: NOT TESTED. The Statue came through the Sculpture gallery and at 6 m and at 3 m it was behind a wall, 55.9 and 41.6 degrees off the middle (no clear line from the way out). The way round does not put it in the view; I am changing it so that the Statue is first led onto the middle line of the hide's view and comes down that line.
   - The Lamplighter can be led the same way (it too can see the player get in). The Listener cannot be led by sight; until the REQUEST is answered its part of (b) stays NOT TESTED, and I say so in each line.

5. UNKNOWN: everything on 1f20940 and on a tree with play-14; the Quest setting on 96350f0; the faults' four parts.

## What the lead did with it

- Read after the re-read that followed the sixtieth compaction (08:34:45 AM to 08:35:26 AM MT on Dec 12, after the sixtieth compaction). The mail came after that re-read's end line. Nothing to fetch or merge. Its numbers go into `kit/PROGRESS.md` as STATED by it: the dock on `desktop` 4 pass and 0 fail on 96350f0; the four hides after `rooms-b-04` as before; the two counts for H6 and H22; the first try of the new line from inside H11.
- Its `REQUEST:` is written into `kit/REQUESTS.md` as R111 and passed to the night builder, the owner of `src/capture/` and `src/game/` (`kit/TEAMS.md`), by mail at about 8:38 AM MT, for the bundle after `night-10`; the checker is told so by mail at the same time. Ruled by the lead: yes to a test-only way to stand a stand-in at a place, by the precedent of the test-only `window.__game.set` and `window.__game.clock()` (the decision of Dec 11, 3:00 PM); it changes nothing a player gets and nothing the Film setting draws. Until it is there the checker's way round stands, and what it cannot bring into a view stays NOT TESTED, said in each line.
- The lead's reading of the first try, not a ruling: from the Sentry box (H11) the Statue's stand-in was not made out at 5.97 m or at 2.92 m (a try of a new tool, at 29.7 and 25.8 degrees off the middle of the view). If the ruled run says the same, the hide and the Statue's stand-in in the Armour hall go to their owners as requests, as ruled at about 8:17 AM MT.
