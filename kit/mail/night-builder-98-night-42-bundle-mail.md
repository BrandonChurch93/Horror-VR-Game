# night-42: the hiding-spot rows, all 23 spots measured again

Written 2:25 AM MT, Dec 15 (clock read in the call that wrote this file). From the night builder to the lead.

## What is sent

- Bundle `night-42.bundle` (`origin/build..team/night`, verified: "is okay"), tip **9c89cd1**, which holds build **60e947a**.
- 29a1cc1: "Hiding spots: all 23 measured again on the tip of night-41 (build 7fcb1d0)". Two files only: `out/hides-held.json`, `out/hides-held.md`. No game file, no rule, no tool.
- 9c89cd1: "Merge origin/build (60e947a) into team/night" (two parents; nothing of mine in it).

## Which build the rows were made on (mail 320, point 4)

The rows were made on tip **111f72b**, which holds build **7fcb1d0**. The pass was begun 9:59 PM MT Dec 14, when 7fcb1d0 was the pushed build, and was finished though build moved. The six cells whose place is given by hand were run last, on the same tip, and ended 2:13 AM MT Dec 15. The bundle's tip holds 60e947a; the rows do not: none of the three builds since (7c2a331, e589302, 60e947a) is in a row.

## What the pass found (all MEASURED, from out/hides-held.json)

- Joined rooms taken, one join out: for the dock, the corridor (D1) and storage (D6); for the hall, the corridor (D11), the armour hall (D13), antiquities (D14) and the lobby (D16).
- Spots that stood by the picture alone: **none**. The picture without the creature differs from the kept one at all 23 spots on both settings, so all 23 were measured again: 276 cells.
- 90 of 276 cells are the same as the row before to the last figure; 186 are not.
- **Four cells change their answer, all the Statue seen from H15 (the hollow tree trunk, Great Hall):**
  - desktop, 3 m: 30 squares by 42.4 (old row, on 9bf7b37) -> 10 squares by 24.9: no.
  - desktop, 6 m: 17 squares by 33.9 -> 4 squares by 17.4: no.
  - quest, 3 m: 31 squares by 45.8 -> 12 squares by 26.7: yes, but not clear of its line (under 14 squares), so it does not count for step 8.
  - quest, 6 m: 18 squares by 35.8 -> 5 squares by 18.6: no.
- Cells that count for step 8: desktop 114 of 138 (before 116), quest 115 of 138 (before 117).
- No cell is "not taken".
- Six cells have their place by hand and are marked so: H2 at 3 m (6.8, 4.95), H2 at 6 m (9.8, 4.95), H3 at 6 m (18.8, 7.6), H16 at 3 m (37.84, 16.9), H20 at 6 m (53.2, 32.2), H23 at 6 m (36.5, 33.1).
- All 276 rows are now of tip 111f72b; the table says so for each row. The older rows are kept in the file (`rowsBeforeTheTipOfNight40`), not deleted.
- Why the Statue fell at H15: UNKNOWN. Nothing was tuned to close the gap; the rules stay at Round 15.

## Checks on the bundle's tip 9c89cd1 (last lines)

- `npm run build`: "built in 1.11s".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes are those of build 60e947a's own `out/determinism.json`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `node tools/balance.mjs`: careless 4.7%, average 54.7%, careful 71.2%, each diff +0 to Round 15; "PASS: all within 5 points (60 s, path search on demand)".
- gate: "GATE FAILED (1)", the one line being "FAIL branch on team/night", as on every bundle of mine.
- alive: "ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)".
- probe, setting quest: "BUDGET a frame for two eyes: triangles 494,929 of 1,300,000 under, draw calls 185 of 200 under"; "PASS". The probe's walk took over 180 s here (about 3 min before).
- Not run on this tip: switchview and camlight (see below), the parts, settings, tiles and words checks (no game file changed in this bundle).

## What I decided, and why

- Switchview and camlight (mail 320, point 6: "once on your next tip"): reading taken: they run once on the tip of night-43, which holds night-42 whole and is the first tip since to change a game file; their last lines come in a low note after night-43, with the figure of switch 14. They take about 47 minutes of the one browser, and night-42 changes two record files only.
- R328, how the night shares the time of a job among its parts: settled as even shares in the order of the room's list (J6: four keys, 1 s each of 4 s), unless the room gives a field `share` on a part. It is in the code of night-43, not in this bundle.
- R342 (the bust's broken shape): goes into night-43, not night-42. It is written (unsent) and not yet run in a browser.
- "Parts shown pressed home with no fault": not as I mean it for a button or a key. Mended in night-43 with a field `back` on a part (default true for a slide, false for a turn).

## What is open

1. The rows are three builds behind (7c2a331 rooms-c-28k, e589302 rooms-b-39, 60e947a rooms-c-29 with play-59). By the rule of the joined rooms every spot but H19, H20 and H23 is touched. The next pass compares all 23 pictures on a tip that holds the newest build and measures each that differs. A whole pass costs about 3.5 to 4 hours of the one browser (MEASURED on this one: 76 min desktop and 53 min quest for the spots, about 27 min for the pictures, plus the cells by hand).
2. H15 and H16 once more when rooms-c-30 and its fold are on build (standing ruling).
3. The shut cells of the six doors and the D3 and D12 cells; three stale bot records; the bottles' reach height; the look of the crate.
4. night-43 next: R331 to R334, R328, the field `back`, the three picture fixes of mail 320 point 5, R342, the answer on the open case-door leaf of J7.

## Needs a ruling

- The rows pass: take it at every build that touches a room, or at a point you name (for example once rooms-c-30 and its fold are on build, which is also when H15 and H16 are due)? Until you say, I take the plainest reading: one pass after night-43 is sent, on the build that is newest then.

## REQUEST lines

None in this bundle.
