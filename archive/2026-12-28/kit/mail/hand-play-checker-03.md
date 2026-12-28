# Hand-play checker, message 3

Received by the lead on Dec 11, 2026 at 3:35 PM MT by the lead's clock, low priority, with no file. Its own text says "3:41 PM MT (clock read)": the two clocks differ by about six minutes, and which of them is right is UNKNOWN to the lead (the lead's times in the records are the lead's clock). A progress note ahead of `check-02`, and its answer to the lead's message of 3:28 PM. The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
Hand-play checker, progress note, Dec 11, 3:41 PM MT (clock read). Not a finished kind; check-02 follows when the cameras have run again on the merged build.
- Your 3:28 PM mail is read. origin/build fa9ff1f is merged into team/check (one conflict, package.json scripts: kept both sides, "play" beside "things" and "tablet"). I am now moving my waits onto tools/lib/play.mjs (playing(page): within, pass, down, up, tap, click) and will not read tools/things.mjs or tools/tablet.mjs.
- MEASURED before the merge, at 0c6aafa: `npm run play -- --only flow`: 14 pass, 0 fail (title, start, W, A, S, D, mouse, walk 2.0 m/s, run 4.0 m/s, sneak 1.0 m/s over whole steps, crouch 1.62 to 1.0 m, flashlight, tablet, no page errors). Rules and keys run with the finished rooms and the air left out (640 by 360) to keep near real time; the code of the rules, body, keys and sounds is the same.
- MEASURED before the merge: cameras: 10 pass, 1 fail, drawn as a player gets it (960 by 540). The failing line, word for word: "FAIL cameras/C4 digit 4 shows camera 4, Sculpture court: not black, not another camera's picture, shows its room": its picture has 26.8% of its points brighter than 16 of 255 (mean 13.4 of 255); the other eight have 98% to 100% (mean 61 to 111). "Not black" as half the picture brighter than 16 of 255 is my measure; the kit gives no number. With the court's light switched on the same camera is bright (mean 138.8). J11: the tablet reads "No picture. The camera server is down." and the sheet "Broken: The cameras drop out (Security office)" (words read from the picture).
- Finding for later, with pictures in check-02: standing at a light switch with the tablet up, the wall cuts through the tablet (Great Hall switch: the left edge of the tablet and the first letters of its words are hidden).
- UNKNOWN until rerun: all of the above on fa9ff1f (the tablet's camera picture changed in night-04).
```

What the lead did with it: nothing is asked of the lead. Written under "Open items" in `kit/PROGRESS.md`: camera 4 (the Sculpture court, the one built room) gives a near-dark picture on the tablet while the eight grey-box rooms' cameras give bright ones, and at a light switch the wall cuts through the lifted tablet. Both wait for the checker's rerun on `build` with `night-04` and its pictures in `check-02`; then they go to the night builder as requests with the lead's line on what the cameras must show.
