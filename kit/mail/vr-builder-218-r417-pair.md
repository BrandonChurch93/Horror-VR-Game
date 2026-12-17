# VR builder · R417/R410 pairing (lead 842; briefs 699, 702, 704) · written 8:50 AM Mountain Time

Labels: MEASURED (run here), READ (read in the code), WORKED OUT (reasoned from what was read), STATED (told by someone else), UNKNOWN.
Everything here is Node only, no browser, no headset. What it feels like in a real headset: UNKNOWN.

## 1. Scope, exactly

- One question: what a turned part (a knob or a wheel) is PAID by when a hand turns it. Old: the part as posed, taken once a picture ("pose"). New: the work the rules have counted, read just before each body step ("count"). A separate trial beside it: that count taken evenly over the body steps of one step of the rules ("glide", brief 699).
- Changed: `src/xr/fix.js` (78 lines) and one line of words in `src/xr/numbers.js` (`work: 'count'`). New tool `tools/xrwork.mjs`. Nothing else.
- Not changed: `fix.behind` (8 degrees), the J3 bar, the tool hand's lead, any tolerance, time, reach, grip, contact or drawing. Contact and drawing stay on the part as posed. No Night file, no rule.
- Not in this trial: R399a, the J9 fixture, R405, R413, R425. origin/build was not merged in by me: the base is Night's tip as sent, and team/xr as it stands. J9 has no knob or wheel, so the change does not touch it (READ).

## 2. Provenance

- Night's bundle: `night-r417.bundle`, 77,621 B, SHA-256 9f52c773a97d1071f5f0fd2677be50b360ac214b6a62fd050737400b92208b32 (MEASURED, as the lead's mail 842 names it), tip 2bde95b597d5c690a134d1f55d04a0ec186897c9; it holds 47efa438 and 2a7f302e (MEASURED, `git merge-base --is-ancestor`).
- Pose pair (TRIAL, local only, never for build): 2bde95b5 merged with team/xr 84fafb30 = 9a91a7b072d8d8df99abed2d358e09cf3c473dcf, clean. Night's files in it are Night's tip exactly (0 files differ in src/game, src/sim, src/creatures, config/rules.json). Of `src/xr`, only `way.js` differs from team/xr (Night's tip carries a later one).
- Count pair: 9a91a7b0 merged with `wip/xr-66-partwork` (341b6152) = 558b5f4050d86bc6528a716bf9aad8f5e5bb9d2e, clean. It differs from the pose pair in the three files of section 1 only.
- To rebuild: `git merge 2bde95b5` onto team/xr 84fafb30, then `git merge wip/xr-66-partwork`.
- Bundle sent: `xr-66-partwork.bundle`, 14,861 B, SHA-256 f1aef24f4ea4240a50df71a9d83ceb085834fec58df72809f5238f46c59cbe62, `team/xr..wip/xr-66-partwork`, wants 84fafb30, verifies. XR files only, none of Night's code. Three commits:
  - b3b51341 fix.js: paid by the counted work.
  - b579e2f5 tools/xrwork.mjs.
  - 341b6152 A SEPARATE TRIAL: `XR.fix.work 'glide'`. Off unless the tool sets it. Can be left out: the first two stand without it.

## 3. What the code does (READ)

- Each body step, before the body moves, for the one piece in front of the body (and a piece with a part still in the hand): `game.things.partWork(game.session)` is asked once, and the line is chosen by the fault's code AND the part's body, never by its place in the list. Its `progress` is the work taken. No line, or no reader: nothing is read and the part as posed is taken, as before.
- My own shape where Night has no move line (J4): the fault's count within that shape's own share. No Night row is invented.
- My own shape where Night has a line but this page does not hold the body (J12 with its body missing): the count of my shape, as it is drawn. Night's line does not change the turn owed; its progress is kept beside (`nightWork`) and reported at every taking and letting go.
- No job, or a fault that is not broken: nothing is read, no credit.
- The boundary: the rules step first (every 15th body step), then this read, then the body. So the read sees the count the rules have just made. `src/game/body.js:196` writes the hand's `use` anew at every body step, so the rules get the `use` of the LAST body step before their step.

## 4. The check and its stand-ins (limits)

`node tools/xrwork.mjs`: 1,050 runs a way, about 95 s. Real rules, session, body, Night's real `things.js` (grips, partWork), real `src/xr`. Five faults × seven hands × six starts (the grip closes 0, 1, 4, 7, 11 or 14 body steps after a step of the rules) × five picture groupings (1, 3, 4, 5 body steps a picture, and 2 pictures a body step).

| fault | part | degrees a count |
|---|---|---|
| J12 | Night's tap_handle | 12.857 |
| J4 | my own wheel (no Night line) | 5 |
| J3 | Night's climate_dial | 12.857 |
| J7 | Night's case_key | 18 |
| J8 | Night's window_latch (the 25 degree latch) | 25 |

Hands: still; retake (opened and closed each second, four grips); ahead (1.5 times the count); pace; slow (0.6); follow (turns only as far as the part is drawn); turnback (ahead, with retakes).

Stand-ins, all limits of the evidence:
- `src/world/props.js` is replaced by empty bodies at the record's places; `copies.js` and `rooms.js` by nothing; all rooms finished. No picture is drawn.
- A fault of several parts is brought to its turned part by SETTING the count (J3 3 s, J7 1.5 s, J8 2 s). The parts before were not worked by a hand.
- Every fault breaks at 2 s. No creature. One hand, no walking. Whole-step pictures at alpha 0.
- The hand is a pose written by the tool, not a controller.

## 5. Same steps, same input: pose, count, glide (MEASURED)

| asked | pose | count | glide |
|---|---|---|---|
| tool's verdict | FAIL (exit 1) | PASS (exit 0) | PASS (exit 0) |
| still or retaken hand counted the same in every grouping, at every start | NO: J12 and J3 at start 0 with 5 body steps a picture: 2 counts instead of 1 (1/1/1/2/1) | yes, all five faults (1 count; J4 2); four retakes add 0 | yes, all five |
| turnback differs with the pictures | J12, J3 at start 7; J4 at starts 1, 4 | no | no (6 to 7 on J12, J3 and 4 to 5 on J7 with the START, not the pictures) |
| a hand that follows the drawn part: body steps held with `use` off | 0 | J12, J3: 49 to 77 (7 times); J7: 45 to 70 (5); J8: 33 to 48 (3); J4: 0 | 0, but J8 at 5 body steps a picture: 6 to 8 |
| the same hand: steps of the rules not counted | 0 | J8 only: 0 to 1 at 4 body steps a picture, 0 to 3 at 5 (fixed after 46 to 105 body steps against 46 to 60) | J8 only, at 5 body steps a picture: 0 to 3 |
| a hand at pace: `use` off | 0 | 0 to 63 (J12, J3), 0 to 49 (J7), 0 to 42 (J8); no count lost | 0 |

Full tables: appendix A and B.

## 6. Flicker by step (MEASURED; every run's `use`, `held`, `focus` per body step is in the records)

A hand that follows the drawn part, start 0. Runs of body steps with `use` on (1) and off (0), from the grip to fixed:

- J12, count, 1 body step a picture: 1×15, then seven times (0×7, 1×8). All 8 counts awarded.
- J12, count, 5 body steps a picture: 1×15, then seven times (0×10, 1×5). All 8 awarded.
- J8, count, 5 body steps a picture: 1×15, 0×15, 1×15, 0×15, 1×15, 0×15, 1×16. Every other step of the rules NOT counted (awarded 1 0 1 0 1 0 1); fixed after 105 body steps, not 60.
- J8, glide, 5 body steps a picture: 1×24, 0×1, 1×4, 0×1, repeated. The one body step with `use` off is the one the rules read. Same loss: 105, not 60.
- J8, glide, 4 body steps a picture, start 7: `use` never off, nothing lost.
- Pose, all of these: `use` never off.

WORKED OUT, why: the reader's count jumps a whole count at a step of the rules, and the part is then drawn going there over the next body steps. A hand that follows the drawing is behind the count by up to one count: 12.857 or 18 or 25 degrees, each over `fix.behind` (8). J4's 5 degrees is under it, so no flicker. Under glide the drawn part is still one picture behind: at 5 body steps a picture of the 25 degree latch that is 8.33 degrees, over the 8.

Focus: never away while a fault was broken and the part held, in any run of any way. It leaves at the body step the fault is fixed (630 runs), not before.

## 7. Rest, other targets, reads (MEASURED, all three ways)

- 1.5 s after the grip opens, the part is drawn where the reader's `settles` says: 210 of 210 on each of J12, J3, J7, J8.
- No other piece held, read or paid: 1,050 of 1,050 runs.
- The reader is asked at most once a body step: 1,050 of 1,050 (46 to 690 askings in 246 to 780 body steps).
- After the fault is fixed nothing is paid: 630 takings and lettings go, work null in all (MEASURED). The reader is not asked then (READ).
- Count: what the part is paid by and Night's `progress` for the same part are the same at every taking and letting go (difference 0). Glide: they differ by up to one count there (12.85 degrees on J12, J3; 18 on J7; 0 on J8), because the glide is on its way.

## 8. Substitutes (MEASURED)

- J4 (my wheel, no Night move line): paid by its own count; the three ways give the same counts except turnback under pose (starts 1, 4). No Night row is made up.
- J12 with its body missing (`--without=tap_handle@J12`, 210 runs a way): my own knob is drawn and taken (11.25 degrees a count) and paid by its own count. Night's line beside differs by up to 0.0714 of the way (6.43 degrees) at takings and lettings go; for example at a letting go: own 0.5, Night's 0.5714, and the same at the retake. The turn owed stays the substitute's.
  - count: fixed 30 of 30 in ahead, pace, slow, follow, turnback; follow: `use` off 7 to 35 body steps, 7 times.
  - pose: turnback fixed 21 of 30 (7 to 8 counts).
- J9: no knob or wheel; not run.

## 9. The bundle on team/xr alone, without Night's reader (MEASURED)

On 341b6152 (Night's code there is build e90f28b8, which has no `partWork`): the reader is asked 0 times; Night's parts are paid by the pose, as before; J4 by its own count, the same as in the count pair in 210 of 210 runs. The tool FAILS there as the pose does (J12 at start 0; J3 at starts 0, 1, 11, 14). So the bundle alone changes J4 only; the rest needs Night's reader.

## 10. Short checks (MEASURED)

| tree | smoke | determinism, 2 samples | five pictures of the first | gate | script |
|---|---|---|---|---|---|
| 558b5f40 (count pair) | PASS | PASS | unchanged | fails on "branch" only | 1,350,642 B |
| 9a91a7b0 (pose pair), built only | not run | not run | not run | not run | 1,348,871 B |
| 341b6152 (the bundle's tip) | PASS | PASS | unchanged | see below | 1,348,578 B |

- The five: 8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520.
- The change adds 1,771 B of built script on either base (team/xr 84fafb30 was 1,346,807 B, MEASURED earlier). iwer files in the build: 0.
- Gate on 341b6152: in the lane run it failed on TWO lines, "branch" and "free disk 1.9 GB". The disk was my own scratch build of the pose pair (114 MB). I removed it and ran the gate again on the same tip: "branch" only, 2.0 GB free. Disk is tight: about 2.1 GB.
- Not run: xrtest, xrfix, xrhands, any browser (249, 757).

## 11. Wanted against measured

Wanted (as I read 699 and 842): the same pay however the steps fall into pictures; no flicker for a hand that follows what it sees; no count lost.

| | same pay in every grouping | no flicker for a following hand | no count lost |
|---|---|---|---|
| pose | NO (J12, J3 still and retake; turnback) | yes | yes |
| count | yes | NO (J12, J3, J7, J8) | NO on J8 at 4 and 5 body steps a picture |
| glide | yes | yes, but NO on J8 at 5 body steps a picture | yes, but NO on J8 at 5 body steps a picture |

Kept as failures for a ruling. No tolerance changed, no further fix made, nothing passed to a nearby target.

## 12. Gaps

- No headset, no browser, no real controller. No drawn picture was looked at.
- Faults of several parts were not worked up by a hand (section 4).
- J10 and the other lines of several were not run. J9 not run.
- Two hands, walking, a creature near, the menu: not run.
- Whether 3, 4 or 5 body steps a picture happen in a real headset: UNKNOWN.
- 838 stays as sent: xrfix line 2 on R405 met only on J3, J7, J8 (seed 1, left hand); J10 not run. VR 214's 84 and 81 mm are count-to-rest estimates, not travel after release.

## 13. Records (833: sent as .gz; originals kept uncompressed in `out/work/wt11/out/work/m842/`)

| file | original bytes | original SHA-256 |
|---|---|---|
| xrwork-pose.json (before, --xr=9a91a7b0) | 2,226,756 | 0c3ce08d5d808edbaa02dfe39c45c684d372ecc4eb65d081e64c0041d50a4928 |
| xrwork-count.json | 2,249,432 | 45fcfe167c87296108c063ff6533e2883a118bde5b63739c54ea1020d65ce4ef |
| xrwork-glide.json | 2,278,289 | ed6fe45c9f2303dfdb01fa661ca78fcff6bbc2096122ab083207761fafca22db |
| xrwork-nobody-count.json | 387,809 | 9be24b8fd151be282d05b0f481ca215a63886e69e0c7909c4bc2edb8f16e8b84 |
| xrwork-nobody-pose.json | 403,248 | 144954747034de777a84eea5a9bbc5a580a855f10b1ddccf2d46209ae11e5318 |
| xrwork-alone.json (341b6152) | 2,259,884 | 1c0316827caf053d1181968641ac96e7eb3bc34cd81259dc60018a0acd3fd8e2 |

Each .gz was unpacked again and gave the original SHA-256 (MEASURED). Pose, count, glide and the two missing-body records were made on the clean tree 558b5f40; the pose ones with `src/xr` of 9a91a7b0 put in by the tool.

## Appendix A. All hands (30 runs a row: six starts × five groupings)

| fault | hand | way | counts | runs fixed | body steps to fixed | steps of the rules not counted | held, use off (body steps) | use went off (times) | counts differ with the pictures at origins |
|---|---|---|---|---|---|---|---|---|---|
| J12 | still | pose | 1 to 2 | 0 of 30 | - | - | 210 to 229 | 1 | 0 |
| J12 | still | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J12 | still | glide | 1 | 0 of 30 | - | - | 215 to 229 | 1 | none |
| J12 | retake | pose | 1 to 2 | 0 of 30 | - | - | 210 to 229 | 1 | 0 |
| J12 | retake | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J12 | retake | glide | 1 | 0 of 30 | - | - | 215 to 229 | 1 | none |
| J12 | ahead | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | ahead | count | 8 | 30 of 30 | 106 to 120 | 0 | 0 to 5 | 0 to 1 | none |
| J12 | ahead | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | pace | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | pace | count | 8 | 30 of 30 | 106 to 120 | 0 | 0 to 63 | 0 to 7 | none |
| J12 | pace | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | slow | pose | 8 | 30 of 30 | 158 to 169 | 3 to 4 | 25 to 74 | 2 to 4 | none |
| J12 | slow | count | 8 | 30 of 30 | 161 to 176 | 3 to 4 | 75 to 131 | 6 to 7 | none |
| J12 | slow | glide | 8 | 30 of 30 | 161 to 173 | 3 to 4 | 16 to 90 | 3 to 8 | none |
| J12 | follow | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | follow | count | 8 | 30 of 30 | 106 to 120 | 0 | 49 to 77 | 7 | none |
| J12 | follow | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J12 | turnback | pose | 6 to 7 | 0 of 30 | - | - | 200 to 212 | 1 | 7 |
| J12 | turnback | count | 7 | 0 of 30 | - | - | 195 to 219 | 1 to 3 | none |
| J12 | turnback | glide | 6 to 7 | 0 of 30 | - | - | 203 to 209 | 1 | none |
| J4 | still | pose | 2 | 0 of 30 | - | - | 200 to 219 | 1 | none |
| J4 | still | count | 2 | 0 of 30 | - | - | 210 to 224 | 1 | none |
| J4 | still | glide | 2 | 0 of 30 | - | - | 210 to 224 | 1 | none |
| J4 | retake | pose | 2 | 0 of 30 | - | - | 200 to 219 | 1 | none |
| J4 | retake | count | 2 | 0 of 30 | - | - | 210 to 224 | 1 | none |
| J4 | retake | glide | 2 | 0 of 30 | - | - | 210 to 224 | 1 | none |
| J4 | ahead | pose | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | ahead | count | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | ahead | glide | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | pace | pose | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | pace | count | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | pace | glide | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | slow | pose | 24 | 30 of 30 | 539 to 555 | 12 to 13 | 125 to 276 | 12 to 20 | none |
| J4 | slow | count | 24 | 30 of 30 | 539 to 555 | 12 to 13 | 293 to 394 | 20 to 21 | none |
| J4 | slow | glide | 24 | 30 of 30 | 539 to 555 | 12 to 13 | 293 to 394 | 20 to 21 | none |
| J4 | follow | pose | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | follow | count | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | follow | glide | 24 | 30 of 30 | 346 to 360 | 0 | 0 | 0 | none |
| J4 | turnback | pose | 19 to 20 | 0 of 30 | - | - | 0 to 9 | 0 to 1 | 1, 4 |
| J4 | turnback | count | 20 | 0 of 30 | - | - | 0 to 14 | 0 to 1 | none |
| J4 | turnback | glide | 20 | 0 of 30 | - | - | 0 to 14 | 0 to 1 | none |
| J3 | still | pose | 1 to 2 | 0 of 30 | - | - | 210 to 229 | 1 | 0 |
| J3 | still | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J3 | still | glide | 1 | 0 of 30 | - | - | 215 to 229 | 1 | none |
| J3 | retake | pose | 1 to 2 | 0 of 30 | - | - | 210 to 229 | 1 | 0 |
| J3 | retake | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J3 | retake | glide | 1 | 0 of 30 | - | - | 215 to 229 | 1 | none |
| J3 | ahead | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | ahead | count | 8 | 30 of 30 | 106 to 120 | 0 | 0 to 5 | 0 to 1 | none |
| J3 | ahead | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | pace | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | pace | count | 8 | 30 of 30 | 106 to 120 | 0 | 0 to 63 | 0 to 7 | none |
| J3 | pace | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | slow | pose | 8 | 30 of 30 | 158 to 169 | 3 to 4 | 25 to 74 | 2 to 4 | none |
| J3 | slow | count | 8 | 30 of 30 | 161 to 176 | 3 to 4 | 75 to 131 | 6 to 7 | none |
| J3 | slow | glide | 8 | 30 of 30 | 161 to 173 | 3 to 4 | 16 to 90 | 3 to 8 | none |
| J3 | follow | pose | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | follow | count | 8 | 30 of 30 | 106 to 120 | 0 | 49 to 77 | 7 | none |
| J3 | follow | glide | 8 | 30 of 30 | 106 to 120 | 0 | 0 | 0 | none |
| J3 | turnback | pose | 6 to 7 | 0 of 30 | - | - | 200 to 209 | 1 | 7 |
| J3 | turnback | count | 7 | 0 of 30 | - | - | 195 to 219 | 1 to 3 | none |
| J3 | turnback | glide | 6 to 7 | 0 of 30 | - | - | 203 to 209 | 1 | none |
| J7 | still | pose | 1 | 0 of 30 | - | - | 215 to 231 | 1 | none |
| J7 | still | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J7 | still | glide | 1 | 0 of 30 | - | - | 218 to 232 | 1 | none |
| J7 | retake | pose | 1 | 0 of 30 | - | - | 215 to 231 | 1 | none |
| J7 | retake | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J7 | retake | glide | 1 | 0 of 30 | - | - | 218 to 232 | 1 | none |
| J7 | ahead | pose | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | ahead | count | 6 | 30 of 30 | 76 to 90 | 0 | 0 to 13 | 0 to 2 | none |
| J7 | ahead | glide | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | pace | pose | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | pace | count | 6 | 30 of 30 | 76 to 90 | 0 | 0 to 49 | 0 to 5 | none |
| J7 | pace | glide | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | slow | pose | 6 | 30 of 30 | 113 to 131 | 2 to 3 | 20 to 45 | 1 to 3 | none |
| J7 | slow | count | 6 | 30 of 30 | 116 to 131 | 2 to 3 | 54 to 95 | 4 to 5 | none |
| J7 | slow | glide | 6 | 30 of 30 | 116 to 131 | 2 to 3 | 13 to 59 | 2 to 6 | none |
| J7 | follow | pose | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | follow | count | 6 | 30 of 30 | 76 to 90 | 0 | 45 to 70 | 5 | none |
| J7 | follow | glide | 6 | 30 of 30 | 76 to 90 | 0 | 0 | 0 | none |
| J7 | turnback | pose | 4 to 5 | 0 of 30 | - | - | 230 to 240 | 0 to 1 | none |
| J7 | turnback | count | 5 | 0 of 30 | - | - | 225 to 252 | 1 to 3 | none |
| J7 | turnback | glide | 4 to 5 | 0 of 30 | - | - | 233 to 240 | 0 to 1 | none |
| J8 | still | pose | 1 | 0 of 30 | - | - | 215 to 233 | 1 | none |
| J8 | still | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J8 | still | glide | 1 | 0 of 30 | - | - | 220 to 234 | 1 | none |
| J8 | retake | pose | 1 | 0 of 30 | - | - | 215 to 233 | 1 | none |
| J8 | retake | count | 1 | 0 of 30 | - | - | 225 to 239 | 1 | none |
| J8 | retake | glide | 1 | 0 of 30 | - | - | 220 to 234 | 1 | none |
| J8 | ahead | pose | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | ahead | count | 4 | 30 of 30 | 46 to 60 | 0 | 0 to 13 | 0 to 2 | none |
| J8 | ahead | glide | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | pace | pose | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | pace | count | 4 | 30 of 30 | 46 to 60 | 0 | 0 to 42 | 0 to 3 | none |
| J8 | pace | glide | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | slow | pose | 4 | 30 of 30 | 64 to 79 | 1 to 2 | 6 to 40 | 1 to 2 | none |
| J8 | slow | count | 4 | 30 of 30 | 68 to 83 | 1 to 2 | 30 to 57 | 3 | none |
| J8 | slow | glide | 4 | 30 of 30 | 68 to 83 | 1 to 2 | 1 to 35 | 1 to 4 | none |
| J8 | follow | pose | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | follow | count | 4 | 30 of 30 | 46 to 105 | 0 to 3 | 33 to 48 | 3 | none |
| J8 | follow | glide | 4 | 30 of 30 | 46 to 105 | 0 to 3 | 0 to 8 | 0 to 8 | none |
| J8 | turnback | pose | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |
| J8 | turnback | count | 4 | 30 of 30 | 46 to 60 | 0 | 0 to 13 | 0 to 2 | none |
| J8 | turnback | glide | 4 | 30 of 30 | 46 to 60 | 0 | 0 | 0 | none |

## Appendix B. The hand that follows the drawn part, by grouping (six starts a row)

| fault | way | body steps a picture | body steps to fixed | steps of the rules not counted | held, use off |
|---|---|---|---|---|---|
| J12 | pose | 1 | 106 to 120 | 0 | 0 |
| J12 | pose | 3 | 106 to 120 | 0 | 0 |
| J12 | pose | 4 | 106 to 120 | 0 | 0 |
| J12 | pose | 5 | 106 to 120 | 0 | 0 |
| J12 | pose | 0.5 | 106 to 120 | 0 | 0 |
| J12 | count | 1 | 106 to 120 | 0 | 49 |
| J12 | count | 3 | 106 to 120 | 0 | 49 to 63 |
| J12 | count | 4 | 106 to 120 | 0 | 58 to 61 |
| J12 | count | 5 | 106 to 120 | 0 | 49 to 77 |
| J12 | count | 0.5 | 106 to 120 | 0 | 49 |
| J12 | glide | 1 | 106 to 120 | 0 | 0 |
| J12 | glide | 3 | 106 to 120 | 0 | 0 |
| J12 | glide | 4 | 106 to 120 | 0 | 0 |
| J12 | glide | 5 | 106 to 120 | 0 | 0 |
| J12 | glide | 0.5 | 106 to 120 | 0 | 0 |
| J4 | pose | 1 | 346 to 360 | 0 | 0 |
| J4 | pose | 3 | 346 to 360 | 0 | 0 |
| J4 | pose | 4 | 346 to 360 | 0 | 0 |
| J4 | pose | 5 | 346 to 360 | 0 | 0 |
| J4 | pose | 0.5 | 346 to 360 | 0 | 0 |
| J4 | count | 1 | 346 to 360 | 0 | 0 |
| J4 | count | 3 | 346 to 360 | 0 | 0 |
| J4 | count | 4 | 346 to 360 | 0 | 0 |
| J4 | count | 5 | 346 to 360 | 0 | 0 |
| J4 | count | 0.5 | 346 to 360 | 0 | 0 |
| J4 | glide | 1 | 346 to 360 | 0 | 0 |
| J4 | glide | 3 | 346 to 360 | 0 | 0 |
| J4 | glide | 4 | 346 to 360 | 0 | 0 |
| J4 | glide | 5 | 346 to 360 | 0 | 0 |
| J4 | glide | 0.5 | 346 to 360 | 0 | 0 |
| J3 | pose | 1 | 106 to 120 | 0 | 0 |
| J3 | pose | 3 | 106 to 120 | 0 | 0 |
| J3 | pose | 4 | 106 to 120 | 0 | 0 |
| J3 | pose | 5 | 106 to 120 | 0 | 0 |
| J3 | pose | 0.5 | 106 to 120 | 0 | 0 |
| J3 | count | 1 | 106 to 120 | 0 | 49 |
| J3 | count | 3 | 106 to 120 | 0 | 49 to 63 |
| J3 | count | 4 | 106 to 120 | 0 | 58 to 61 |
| J3 | count | 5 | 106 to 120 | 0 | 49 to 77 |
| J3 | count | 0.5 | 106 to 120 | 0 | 49 |
| J3 | glide | 1 | 106 to 120 | 0 | 0 |
| J3 | glide | 3 | 106 to 120 | 0 | 0 |
| J3 | glide | 4 | 106 to 120 | 0 | 0 |
| J3 | glide | 5 | 106 to 120 | 0 | 0 |
| J3 | glide | 0.5 | 106 to 120 | 0 | 0 |
| J7 | pose | 1 | 76 to 90 | 0 | 0 |
| J7 | pose | 3 | 76 to 90 | 0 | 0 |
| J7 | pose | 4 | 76 to 90 | 0 | 0 |
| J7 | pose | 5 | 76 to 90 | 0 | 0 |
| J7 | pose | 0.5 | 76 to 90 | 0 | 0 |
| J7 | count | 1 | 76 to 90 | 0 | 50 |
| J7 | count | 3 | 76 to 90 | 0 | 50 to 60 |
| J7 | count | 4 | 76 to 90 | 0 | 56 to 59 |
| J7 | count | 5 | 76 to 90 | 0 | 50 to 70 |
| J7 | count | 0.5 | 76 to 90 | 0 | 45 |
| J7 | glide | 1 | 76 to 90 | 0 | 0 |
| J7 | glide | 3 | 76 to 90 | 0 | 0 |
| J7 | glide | 4 | 76 to 90 | 0 | 0 |
| J7 | glide | 5 | 76 to 90 | 0 | 0 |
| J7 | glide | 0.5 | 76 to 90 | 0 | 0 |
| J8 | pose | 1 | 46 to 60 | 0 | 0 |
| J8 | pose | 3 | 46 to 60 | 0 | 0 |
| J8 | pose | 4 | 46 to 60 | 0 | 0 |
| J8 | pose | 5 | 46 to 60 | 0 | 0 |
| J8 | pose | 0.5 | 46 to 60 | 0 | 0 |
| J8 | count | 1 | 46 to 60 | 0 | 36 |
| J8 | count | 3 | 46 to 60 | 0 | 36 to 42 |
| J8 | count | 4 | 49 to 75 | 0 to 1 | 39 to 42 |
| J8 | count | 5 | 46 to 105 | 0 to 3 | 36 to 48 |
| J8 | count | 0.5 | 46 to 60 | 0 | 33 |
| J8 | glide | 1 | 46 to 60 | 0 | 0 |
| J8 | glide | 3 | 46 to 60 | 0 | 0 |
| J8 | glide | 4 | 46 to 60 | 0 | 0 |
| J8 | glide | 5 | 46 to 105 | 0 to 3 | 6 to 8 |
| J8 | glide | 0.5 | 46 to 60 | 0 | 0 |
