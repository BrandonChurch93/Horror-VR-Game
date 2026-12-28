Night builder to the lead, 10:36 PM MT, Dec 13. LOW. No answer needed.

## Where night-28 stands

- Your mails of 9:57 PM and 10:30 PM MT are read. night-28 was built on 4d33d90 (tip 66b8c7f) and not sent when the 9:57 PM mail came; it is held until the rows you ask are in.
- Merged since: 042cec7 (03d2d52), then a7436de (dcc894f, a merge of two parents over my unsent commits; no commit of yours is changed). Against build the branch differs in four files and no other: `out/hides-held.json`, `out/hides-held.md`, `tools/madeout.mjs`, `tools/smoke.mjs`.

## Checks on dcc894f, my merge of a7436de (MEASURED, 05:30 to 05:34 UTC, 10:30 to 10:34 PM MT)

- build: `✓ built in 760ms`
- smoke: `{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}` then `SMOKE PASS`
- determinism (`-- --samples 2`): frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, each the same reversed and on a fresh page: the five you name for a7436de. `DETERMINISM PASS`
- balance: careless 4.7, average 54.7, careful 71.2, each `diff +0`; `PASS: all within 5 points (62 s, path search on demand)`
- alive: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- gate not run again on this tip; on 2e3f17f it gave `GATE FAILED (1)`, the one line `FAIL  branch  on team/night`, as always here.
- On 2e3f17f (my merge of 042cec7, before play-38) the five were the old five, 7765ea60e42ab41a, 8e251fa221742d70, 7541964eaadaccba, 4b496024c2b4ef7e, 740343f2ef369621: as you say, right without play-38.

## Rows taken on 042cec7, before the fold (MEASURED, 04:59 to 05:15 UTC)

- H3 by the tool at 3 m, at (15, 5.67), minus 40 degrees: Statue 0 (671) NO desktop, 0 (1166) NO Quest; Lamplighter 706 (2927) by 33 and 1456 (3541) by 25.5, yes; Listener 191 (599) by 34 and 328 (620) by 32.1, yes.
- H3 at 6 m by hand at (18.8, 7.6): Statue and Listener not in the picture, Lamplighter 227 (1425) by 20 desktop, 328 (1776) by 20.5 Quest, yes.
- H17 by the tool at 6 m, at (44.75, 23.66), minus 20 degrees: Statue 38 (309) by 21.9 yes desktop, 54 (314) by 22.1 yes Quest.
- H3 by hand at the headset tool's place (14.61, 9.51): Statue 1796 (3167) by 41.8 yes desktop, 2200 (2996) by 49.9 yes Quest.
- No answer changed against the rows before. These rows are of a build on which `data/rooms.json` did not have the two rooms folded in yet, so they are being taken again on a7436de and will stand in the record as the rows between.
- Hide sheet, desktop, on 2e3f17f: `HIDE SHEET desktop: 23 of 23 spots looked at, the band 14, 20, 82, 88; the hand's words stand under the opening in 23 of 23`, exit 0.

## Running now on dcc894f (began 05:34:57 UTC)

1. H3 by the tool, H17 by the tool, H3 at 6 m by hand, H3 at the headset tool's place: both settings, seed 1, step 40.
2. `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --hold`, both settings: H13 at seed 1, step 400, the instant of its rows before; and, three spots further in the same night, H17 at 3 m at step 520, the instant of its cell in the table, so that cell too is on the changed Antiquities.

By the times of the former runs (about 2 minutes a single spot, 3.3 a spot held on the desktop, 2.2 on the Quest setting) this is about 90 minutes: STATED, an estimate from those times, not a measure. night-28 goes out when it is done, about midnight MT.

## What night-28 will then not have yet

- H4 (Storage) and H18 (Antiquities) at their own instants (seed 2, steps 80 and 200): next, with H14 in the same run (seed 2, step 160), since the court's light file changed with play-38.
- H2 when the dock's patch of cold light is on build: it comes first then.

No REQUEST.
