# Hand-play checker, message 6

Received by the lead on Dec 11, 2026 at 5:17 PM MT by the lead's clock (its own text says 5:17 PM, clock read 17:17:25), high priority, with five files: `check-02.bundle` (kept as `out/work/bundles/check-02.bundle`), `sheet-camera-4.jpg` (504,390 bytes), `sheet-tablet.jpg` (196,393 bytes), `sheet-standins.jpg` (866,842 bytes) and `sheet-standins-quest.jpg` (525,262 bytes), the four pictures kept in `out/work/bundles/check-02-files/`. The numbers in it are STATED by the helper as MEASURED in its sandbox; what the lead ran itself is written in `kit/PROGRESS.md`.

The message, word for word:

```text
Hand-play checker: `check-02`, Dec 11, 5:17 PM MT (clock read 17:17:25). Bundle `check-02.bundle` = `origin/build..team/check`, made against `origin/build` c22ce97 after a merge (my head 7dae198). It touches only `tools/play*.mjs`, `tools/play*.py`, `out/play.json` and `package.json` (the script `"play": "node tools/play.mjs"`, kept beside the others). The waits are the night builder's `tools/lib/play.mjs`.

WHICH COMMIT: every line below ran on my merge ba5415b, whose game files are those of `origin/build` 5742153 (`night-05`, `play-03`). Nothing below ran on 68cb8d1 yet; that run started at 5:16 PM. Each line in `out/play.json` now carries its commit and its setting. `npm run play -- --tier quest` runs the lines on the Quest setting.

LINES, all MEASURED in the test browser (software drawing, 4 cores):
- flow, `desktop`: 16 pass, 0 fail. flow, `quest`: 16 pass, 0 fail.
- cameras, `desktop`: 10 pass, 3 fail (one of the brief's lines, two extra lines).
- stand-ins with the flashlight off (new kind `standins`), `desktop`: 7 pass, 0 fail. `quest`: 7 pass, 0 fail.
- NOT RUN on 5742153: cameras on `quest`. It runs on 68cb8d1 next. NOT RUN at all yet: switches, hiding spots, noise makers, faults, the catch, dawn, and my doorway look for `play-03` (kind `seen`, too slow as first written).

FAILING LINES, word for word:
1. `FAIL  cameras/C4  digit 4 shows camera 4, Sculpture court: not black, not another camera's picture, shows its room` MEASURED seed 1, room dark: mean 12.7 of 255, 23.7% of the picture brighter than 16; the other eight 98% to 100%, means 61.5 to 111.4. Lit with E: mean 107. "Not black" as half the picture brighter than 16 is my measure. Same on bc02250 and 5742153, so slow machine is ruled out: a real finding. Picture: `sheet-camera-4.jpg`, top row (as given, brightened four times, lit). The room is there in the dark when brightened; as given it is lost.
2. `FAIL  cameras/C4-statue  extra, asked by the lead: in camera 4's picture, room dark, the Statue on its plinth can be told from the room` MEASURED seed 5, player at the desk, no test setting: Statue there at 10 s, gone at 64.5 s (in the Armour hall), nothing else changed; 2 squares of 4 pixels out of 3,354 differ, by 18.4 of 255 on average. At bc02250 it was 3 squares by 25.3: it got dimmer with `night-05`. My measure wants twelve squares. By eye: one yellow dot (its head). Picture: same sheet, bottom row.
3. `FAIL  cameras/tablet-whole  extra, from a finding: the tablet is whole (no wall in front of a part of it) when held up at each light switch and each fault` MEASURED 28 places (16 switches, 12 faults), tablet there against the tablet at the desk the same night: cut at 5, all light switches: 9 armour 11.4%, 10 hall 11.3%, 11 antiq 11.3%, 12 sculpture 10.9%, 16 paintings 11.4% of the tablet differs; the other 23 places 1.2% or less. Picture: `sheet-tablet.jpg`.

NEW SINCE `check-01`, as you asked:
- Stand-ins' own light turned down. All three can still be seen with the flashlight off, room dark and room lit, on both settings; none cannot. MEASURED from about 6 m, player's own view, 960 by 540, squares of 4 pixels out of 32,400 that differ from the same view without the creature (average difference of 255): Statue, seed 0, nothing set: dark 108 (22.8) `desktop`, 67 (20.8) `quest`; lit 133 (91.9), 154 (88.7). Lamplighter, seed 2: dark 1,330 (32.3), 1,626 (27.8); lit 620 (37.1), 516 (40.1). Listener, seed 1: dark 79 (26.7), 95 (26.4); lit 156 (59.4), 158 (58.7). My measure: twelve squares or more, by 16 or more. By eye: the Statue in the dark is a dark upright shape against the moonlit floor, with no light of its own; the Listener is a low shape with a pale head.
- STATED, to weigh those: for the Lamplighter and the Listener the creature's speeds were set to a centimetre a second through `window.__game.set`, so that it stands where it woke; without that it was on the player 2 s after waking or out of the room 5 s after, before a picture could be taken on this machine. The player was stood far off for the wake itself (the config's `wakeClear`), then put back. The Statue's night sets nothing.
- The Lamplighter's hooded lamp, by eye in `sheet-standins.jpg`, middle row: the lamp lights the floor ahead of it and the crate beside it, not its own body; in the dark the body is dim, and the lamp's point and the pool on the floor are what give it away. Not measured apart from the numbers above.
- Sounds, in the steps' lists: `cloth` came with `crouch` and with `stand`. In hiding spot H2 every step inside (10 of 10 on `desktop`, 8 of 8 on `quest`) had `heartbeat` with hiding true and `breath` held; `cloth` came on the way in and on the way out; out again with nothing awake, neither was in the list. UNKNOWN: `hour` (needs 120 s of a night; it goes with the dawn lines), `heartbeat` with a creature near, `breath` fast, `catch hit`. Not by ear.
- `play-03`: the 18 camera pictures (9 dark, 9 lit) at 042d540, bc02250 and 5742153 on `desktop`: 0 squares of 3,432 differ, but one in camera 4 dark at the Statue's head (the turned-down light). Nothing missing in the tablet's pictures on `desktop`. UNKNOWN on `quest`, and through doorways on both.

REQUEST: (night builder) camera 4's picture with the room dark is near black; the other eight read. And a creature in a camera's view should be told from the room: the Statue on its plinth is one dot.
REQUEST: (night builder) the wall cuts through the lifted tablet at light switches 9, 10, 11, 12 and 16; the prompt "E: light on" also shows under the raised tablet there.
REQUEST: (night builder) the tablet's words (clock, camera name, job sheet) in `window.__game.screen()`. Way round now: the picture read by tesseract, which misreads at this size.
REQUEST: (night builder) R30 is still open: the pull of J5 and J7 stays UNKNOWN.
Note for the night builder, no request: `window.__game.set` answers false when the address has `tune=0`, since no tuning panel is made; my way round is another value for `tune`.

A fault of mine, fixed in this bundle: my helpers read the step's list of sounds by name and it is a list. No line's answer changed.

Next, on 68cb8d1: the 18 camera pictures before and after `play-04`, then the walk through a doorway to a noise maker (N6), a hiding spot (H9) and a light switch (6). A short note as each comes.
```
