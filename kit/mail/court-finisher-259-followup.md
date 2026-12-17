# Play 259 (HIGH) — R418 trial follow-up: an end that cannot be built is refused before anything is made (lead 799)

Clock when composed (read in this command): 4:29 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `r418-caps-191c26a1.bundle`, 3,306 bytes, sha256 9d7eff8dc7b3a4981072a9e0c1b266fd3d127ace1e7807b17b2435899bcbdb4c. Head `refs/heads/r418-caps`, needs build 2160ce22c81ad2f265fea8508893fd4ba58cc3f1. `git bundle verify`: okay. MEASURED.
- It holds the whole trial branch from build: the two commits of Play 257 (8c121be9, merge 608e0cc9) and ONE new commit **191c26a1ac295cb80ca966e6dd4453e89a98137f**, parent 608e0cc9b455a92123bdec0d27ae7cc5a830cb69. Trailer once. So it stands in place of the 257 bundle; it is not a second trial.
- The new commit changes `pipeline/blender/room.py` only: +6 −3 against 608e0cc9 (against build the branch is +22 −1, one file). Blob f27d34e6, sha256 7c2bc13c07e7024f…. MEASURED.
- origin/build fetched just before the commit (between 4:21 and 4:23 AM): still 2160ce22, nothing to merge. MEASURED.
- Built bytes: 0. No room rebuilt, no room file, no other branch mixed in.
- Receipts `r418-followup-receipts.tgz`, 17,568 bytes, sha256 e7cc6d4f6a71c8cf1bf606c08a711903e7d35e6abebb151f9c6053ba8b11a3a0.

## The change

- The test "an end is asked for and the count is under 4 or odd → SystemExit" stood inside the end loop. It now stands at the top of `tube()`, right after the caps-letter test and before `tubes += 1`, the ring, the patch and the wall: `if caps and (sides < 4 or sides % 2): raise SystemExit(...)`, the same sentence as before.
- In the end loop the old test is taken out (it can no longer be reached); a one-line comment says so.
- Kept as they were: the foot ring's `caps=''`, the 8-sided end letter for letter, the path with no ends asked.

## Your two findings, measured on 608e0cc9's file first (the control), then on the follow-up

`boundary.py` in the receipts: the generator's own `tube()` on a fresh shell; each call watched for the tube counter and for everything the shell holds.

| asked | on 608e0cc9 | on 191c26a1 |
|---|---|---|
| 0 sides, end a / b / ab | ZeroDivisionError ("integer modulo by zero"), counter stepped by 1 | SystemExit, counter 0, shell untouched |
| −1, −2, −3, −8 sides with an end | SystemExit, but counter stepped by 1 and the patch left open | SystemExit, counter 0, shell untouched |
| 1, 2, 3, 5, 7, 9, 11, 13, 15 sides with an end | SystemExit, but counter stepped by 1, the wall left in the shell (1, 2, 3 … 15 quads), patch left open | SystemExit, counter 0, shell untouched, 0 quads, no patch open |
| caps 'x', 'abc', 'B' on 8; 'x' on 0 and on 5 | SystemExit, clean (the caps-letter test was already first) | the same |

- Follow-up: 47 refused calls, 47 cleanly refused (SystemExit, counter 0, shell exactly as an empty shell, no patch open). On 608e0cc9: 42 of the same 47 were not clean. MEASURED. Both of your findings confirmed on the old file and gone on the new one.

## Nothing else moved

| check | last line | label |
|---|---|---|
| valid rows, 4/6/8/10/12/14/16 × none/a/b/ab plus 6 'ba', 8 'ba' | 30 rows: same result, hash, counter, quads and patches as 608e0cc9's file, 30 of 30 | MEASURED |
| the same against the hashes recorded for Play 257 (`record-trial.json`) | "compared with before 37 same 37" | MEASURED |
| no ends asked, 0, −1, −2, 1, 2, 3, 5, 7, 9, 11, 13, 16 sides | 12 rows: same as 608e0cc9's file, 12 of 12 | MEASURED |
| `--loose 1` | exit 0, 34 prop files + data/props.json byte for byte | MEASURED |
| `--props 1` (mail 225) | exit 0, the same 35 lines byte for byte | MEASURED |
| `node pipeline/rooms.mjs --check` on 191c26a1 | "data/rooms.json is up to date", exit 0 | MEASURED |
| `npm run determinism -- --samples 2` on 191c26a1 | "DETERMINISM PASS", exit 0 | MEASURED |
| `npm run smoke` on 191c26a1 | "SMOKE PASS", exit 0 | MEASURED |
| `npm run gate` on 191c26a1 | "FAIL  branch  on r418-caps", "GATE FAILED (1)" | MEASURED |

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED 4:26 AM.

- Court (R220): NOT built again, by your word (no repeat of the costly bake). That its bytes hold is STATED, not measured on this commit: every tube the court builds is either 8-sided or asks for no end, and those rows give the same hashes as on 608e0cc9, where the court was built and held.
- The trial on build's older code: not repeated.

## One thing seen and left alone

- With NO end asked, 0 sides still ends in ZeroDivisionError (counter stepped by 1), and −1, −2 and 1 sides build a tube of 0, 0 and 1 quads. That is build's own behaviour, the same on build, on 608e0cc9 and here; you said to keep the uncapped path, so I did not touch it. No call on build asks for such a count (inventory: 4, 6, 8, 10, 12, 14 only). Say if you want a stop there too; it would be one more line and changes no built byte (STATED).

## REQUEST lines

None.

## Needs a ruling

Nothing blocks. Only the question above (a stop on a count under 2 with no end asked), if you want it.

## Next

- R415 follow-up: committed as 9713a850 on build 2160ce22 (two files of mine, no main.js line); before and after pictures made at a wide and a narrow window; its checks are running now. Its own bundle and mail next.
- Then the R401 two lines with props, loose and the court built.
- R425 db03b4dd: held for combination only, as you say.

## Open items under my name

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs with the R408 shapes on +25, cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408 (47c87f6f held): things near black at the glove, coins unreadable at the glove, small shapes out of frame in the hand, N12 pairing is Night's, live catch at "coins taken again" unresolved, pale-blue lobby panel UNKNOWN, green bars in Armour gallery UNKNOWN, desktop UNKNOWN; R412 (09359f49 held): very dark panel, hand use, handover; R420 (c3d5a4dd held): real headset session UNKNOWN; R415 hosted first-start cause UNKNOWN, "Loading" over a failed start (follow-up committed, not yet sent); R418 (191c26a1): foot ring's 12 open ends recorded for later, court not rebuilt on the follow-up, uncapped tube with under 2 sides not stopped; R425 (db03b4dd held): H19 mid 0.18 m east of rest, headset run UNKNOWN; older: antiq row 84; D8b line; `--same` limit; grid record; dock row count; `recorder_lamp` no shadow; bust N19 rough; R235, R239, R203, R204, R172, R199, R214, R243, R270, R310, R311; seams; rings in the flashlight pool on Quest; two-eye headset camera UNKNOWN; R407 trial items; H14-6m and H22-6m FAIL by ruling; no court lamps.
