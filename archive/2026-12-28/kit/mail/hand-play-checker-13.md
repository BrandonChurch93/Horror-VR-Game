# Hand-play checker, message 13

Received by the lead on Dec 11, 2026 at 8:55 PM MT (the chat's stamp; its own text says 8:55 PM, clock read 8:55:18 PM), high priority, with three files: `check-05.bundle` (12,650 bytes), `sheet-switches.jpg` (481,165 bytes) and `sheet-switches-back.jpg` (360,982 bytes), kept in `out/work/bundles/` (the sheets in `out/work/bundles/check05-sheets/`; not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox. The chat showed each arrow of the text as `-&gt;`; it is written here as `->`.

The message, word for word:

```text
Hand-play checker, Dec 11, 8:55 PM MT (clock read 8:55:18 PM). check-05: the 16 light switches. Bundle attached: `check-05.bundle`, origin/build abb20ac .. team/check 1f6d7f3 (verified okay). Two pictures attached.

LINES (MEASURED), `node tools/play.mjs --only switches --nobuild [--tier quest]`, seed 5:
- desktop: 17 pass, 0 fail (16 switches and "no page errors"). Commit of each line: S2 to S6 and S9 to S16 on 8652506 (merge with sound-07); S1, S7, S8 and the errors line again on cbb398f (merge with play-06 and xr-06). Before that the whole of it on 1e51f24: 17 pass, 0 fail.
- quest: 17 pass, 0 fail, the whole of it on cbb398f. Before that the whole of it on 1e51f24 and on 8652506: 17 pass, 0 fail each time.
- Failing lines: none. No line needed a second try in any run (tries 1 everywhere), so nothing to tell a slow machine from a fault.
- The tip 1f6d7f3 holds abb20ac; MEASURED: no file under src, data, config or public differs between cbb398f and 1f6d7f3 (abb20ac is records only), so the lines were not run again on it.

WHAT EACH LINE HOLDS (MEASURED, the same at all 16 switches on both settings): stood at the switch the game's words are "E: light on"; E; the step's list has `light on` with the room and the state has the room lit; it goes dark 25 s later (config: 25) with `breaker pops` in the list; E pressed while it rests: the words are "E: light switch (the breaker is resting)", the list has `dead switch` with why `resting`, the room stays dark, 0 steps lit while resting; it can be lit again 45 s after it went dark (config: 45), and E lights it. Three nights a run: one switch a room (14), then corridor switch 7, then corridor switch 8. No night was cut by a creature; the first fault (J7, 52.75 s) is not one that takes the lights.
- Picture part (the measure is MINE, not the kit's: from the picture before E to the picture after, the whole view's mean rises by 10 of 255 or more and a quarter of the view or more changes by more than 12): seen at all 16 on both settings. Desktop before -> after, of 255: lowest rise S5 22.2 -> 115; S6 33.4 -> 245; S15 16.2 -> 127.8.
- One line of mine changed after the first run, as you asked me to say: the picture of each switch is now taken in a night of its own with no other room lit. Before that S14 read 116.3 and S15 88.8 before E; in a night of their own 31.1 and 16.2. MEASURED cause: the lights of the rooms beside them, lit seconds earlier in the same night. No PASS or FAIL changed.
- play-06 (the dither on quest): MEASURED, the quest pictures' means moved by at most 0.3 of 255 between 8652506 and cbb398f (S10 38.7 -> 39.0, S13 25.0 -> 25.3); no line changed.
- The second at which a switch is pressed in a night differs by fractions of a second from run to run (a key reaches the page between two pictures); the 25 s and the 45 s were the same in every run.

THE PLAYER'S EYE (findings, no fix; pictures attached):
1. No switch is missing (your question of 5:32 PM): a look, not a line, on cbb398f desktop, each room lit and the player stood 1.6 m back (0.9 m at switch 9): a plate is drawn on the wall at all 16. MEASURED by eye from `sheet-switches-back.jpg`. Against 68cb8d1 it is NOT compared yet; that is in the play-04 look.
2. Stood at the game's own place for a switch and facing it (`sheet-switches.jpg`): the plate, with a small green lamp in the dark, is in the view at 1, 2, 3, 4, 5, 7, 14, 15 (the game's place is 0.43 or 0.51 m from the switch). At 6, 8, 9, 10, 11, 16 (0.25 to 0.29 m) the plate is below the view: the player sees a bare wall and the words. At 12 and 13 I cannot tell from the picture. The words "E: light on" still tell the player what to do.
3. Switch 6 after E: the view is a wall at mean 245 of 255 (quest 247.2): close to white all over. The words "E: light off" on it are pale on cream at every switch whose view is the lit wall (6, 8, 9, 10, 11, 16): this is R54 (a) again, seen at more places.
4. With the room lit the plate is nearly the wall's colour (switch 6 in the back sheet); in the dark its green lamp shows.

NOT TESTED: E on a lit switch ("E: light off") and whether a light put out by hand rests; what the creatures do about a lit room; the lamp fittings; the switches against 68cb8d1. UNKNOWN: why the picture of S12 needed two goes in the first desktop run on 1e51f24 (the reason was not kept; one go in every run since).

No REQUEST lines. `package.json` not touched. The quest sheet (`sheet-switches-quest.jpg`) is made and looked at three ways; it shows the same as the desktop one and is kept here unless you want it.

NOW: the 33 noise makers and the nine throws, desktop, started 8:54:53 PM MT on 1f6d7f3; then quest; then the catch and dawn.
```

What the lead did with it: kept the three files at 8:56 PM MT. MEASURED by the lead: the bundle verifies ("is okay"), its one head is `refs/heads/team/check` 1f6d7f3 on top of abb20ac, and against `build` it changes 4 files, 2,649 lines added and 4 taken out (`out/play.json`, `tools/play-makers.mjs`, `tools/play-sheets.py`, `tools/play-switches.mjs`). Merged at 8:59:13 PM MT (60428db) together with `sound-08` (85f0e53) and `night-07` (865cce3) for one run of the push checks (`out/work/checks40.sh`); pushed only if every push check passes. Not done in the run it came in: the lead has not yet looked at the two sheets (three ways, then a picture for Brandon with a later status), and findings 2 to 4 (at six switches the plate is below the view from the game's own place for the switch; the pale words on the lit wall, R54 (a), at more places; the plate nearly the wall's colour with the room lit) are not yet in `kit/REQUESTS.md`. Both are for the next run. The quest sheet stays with the helper. The thirty-first status names the bundle in one line.
