# VR builder · mail 887 (R432): the drop after off and on, test only

Written 12:59 PM MT, Thursday 17 December 2026. For the lead. One test commit, no game file. Nothing merged, nothing pushed.

Labels: MEASURED = from a run or a record here. READ = read in the code. STATED = said by someone else. UNKNOWN = not known.

## In short

| the same pictures, the pair with Night 156 | the old line (records of 875, not run again) | the revised line (run now) |
|---|---|---|
| headset modules of 8dc784b9 | 17 PASS, 0 FAIL, 9 NOTE | **16 PASS, 1 FAIL**, 9 NOTE |
| headset modules of the trial 2ddb2f6b | 16 PASS, 1 FAIL, 9 NOTE | **17 PASS, 0 FAIL**, 9 NOTE |

All MEASURED. The one line that differs is the one replaced. The old verdict stands as it was recorded; it is not rewritten. The revised line fails on 8dc784b9 on all four starts and that is a FAIL, not a note.

## What was changed

- Branch `wip/xr-75-c5-drop`, one commit 87365eadf043c0b2da81e3041deeb68406e1207b on 2ddb2f6b. `tools/xranchor.mjs` only, +51 −12.
- The pictures of the section "the headset goes off and on with a letting-go owed" are the same, in the same order. Their answers are now kept (before they were thrown away).
- Replaced: that section's one judged line and its one note. Also two lines of the comment at the top of the file, which said "nothing is owed across the headset going off" (told here because 887 said "only").
- Not touched: the other 16 judged lines, the other 8 notes, every other section, xredge, every other test, every game file.
- The expectation is one and the same for any modules (`--xr`). There is no branch by revision in it.

## What the revised line asks

Of each of the four starts (left and right hand; "opened with a swing at a picture between two steps"; "taken and let go between two steps"):

1. Before off and on: the thing is in the body's hand; the grip was closed and is open; the opening picture had no step of its own. For the swing start: the swing at the opening is more than 0. For the other: the grip also closed with no step, and the one step after told one grab and took the thing.
2. Across off and on: the body's own count of steps is the same, and the thing is still the body's.
3. All 12 pictures after are there, each with one step and with the thing in it; if not, FAIL "a sample is missing". The 12 pictures are also 12 steps by the body's own count.
4. First step back: a throw at speed 0; the place told and the place the body keeps are the foot under the fresh hand; the body holds nothing after it.
5. No swing from before: the swing is 0 in all 12 pictures, and at every one of the 12 samples the thing is in the air, not broken, not moved sideways, and exactly where a fall from rest puts it (READ in `src/game/body.js`: each step vy −= g·dt, y += vy·dt).
6. One throw in the 12, no more. No grip told, nothing held in any step or picture. No buzz.
7. Nothing left hanging: nothing drawn at the hand, no top or foot of a held thing in any of the 12 pictures, no held place told after the first step.

## What was measured

Node only, scripted controller pictures, 16 s a run, nothing else running. Tree: `trial/xr-75-c5-pair` d3b20c51 = the 875 pair 1cbb35d3 + the test commit (local, for this test only, not sent; it differs from 1cbb35d3 in that one file). "8dc784b9" is the same script on that tree with `--xr` 8dc784b9: the seven headset modules read from git (of them only `input.js` and `way.js` differ between 8dc784b9 and 2ddb2f6b). Not a separate checkout of 8dc784b9.

| per start, the same for both hands | 8dc784b9 | trial 2ddb2f6b |
|---|---|---|
| before: the body holds (thing 15), grip closed then open, opening without a step | yes | yes |
| swing at the opening, m/s (swing start / take-and-let-go start) | 3.333333 / 1.5 | 3.333333 / 1.5 |
| body's steps before and after off and on | 11 and 11 / 3 and 3 | 11 and 11 / 3 and 3 |
| samples there (pictures, steps, of the thing) | 12, 12, 12 | 12, 12, 12 |
| first step back | **no throw**; still held | throw, speed 0, way [0, −1, 0] |
| place told = kept = foot under the fresh hand [10.75, 0.8, 28.55] | yes (it is carried there) | yes (it is let go from there) |
| swing in the 12 pictures | 0 in all | 0 in all |
| the thing's height after 1 and after 12 steps, m | **0.8 and 0.8** | 0.797275 and 0.58745 |
| a fall from rest would be | 0.797275 and 0.58745 | 0.797275 and 0.58745 |
| sideways, mm; steps in the air | 0; **0 of 12** | 0; 12 of 12 |
| throws in the 12 | **0** | 1 |
| grips told; steps holding | 0; **12** | 0; 0 |
| buzz | 0 | 0 |
| pictures with a thing drawn at the hand; held place told after the first step | **12; 11** | 0; 0 |
| the revised line | FAIL, 4 of 4 starts | PASS, 4 of 4 starts |

On 8dc784b9 each start fails five parts of the line (4, 5, 6 twice, 7). The words "a grip told or the thing held again" there mean it was never let go: held in all 12 steps, no grip told.

The old line's own numbers are still in the record and are the same as in the old records: 8dc784b9 throws 0, buzz 0, holding 15, drawn 15, held told 12; trial throws 1, buzz 0, holding −1, drawn −1, held told 1.

## The other 16 lines and the old result

- Old records (875, not run again): `xranchor-m875-pair-before.json` 2,026,243 B, sha256 52b8d1813d551e900910c4ea0229eb6c15e5f843796010bc3a9571fa4e3d72c6: 17 PASS, 0 FAIL, 9 NOTE. `xranchor-m875-pair-after.json` 2,026,093 B, sha256 dbc393c18d2f5ee8610d6b6519db649e6d30d330e6dda988fb9f2637c049c7ef: 16 PASS, 1 FAIL, 9 NOTE.
- MEASURED, old record against new, for both: of 26 lines, 24 are the same word for word and value for value; lines 14 and 15 are the two replaced. All 10 other groups of cases and the numbers are identical.

## Checks on the test commit alone (lane n27, 185 s, exit 0)

- Smoke PASS. Determinism PASS, the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Gate fails on "branch" only.
- Built script 1,347,957 B, the same number as 2ddb2f6b: +0 B. Its hash differs because the build writes the short commit into it (READ in `vite.config`; MEASURED: "87365ead" is in it once).

## Files

| file | bytes | sha256 |
|---|---|---|
| `xr-75-c5-drop.bundle` (2ddb2f6b..wip/xr-75-c5-drop, verified) | 3,856 | 0dae99a0c9c66701566b2d52f3f151502a722f7dceb7ee14892e47a40dc3a4b5 |
| `xranchor-m887-pair-before.json.gz` | 43,623 | original 2,032,857 B, 9a01369111bd96ce272825d7f0076368eda8971121114e772f13b8e755a6eac1 |
| `xranchor-m887-pair-after.json.gz` | 43,310 | original 2,031,073 B, a3f939a3b422f3e46f2682185cbf927b1b80a2a21cf048eb975f981e334437a9 |
| the two console outputs | 10,661 and 9,680 | |

The measured values of this section are in each record under `cases.exit` (before, across, samples, release, swings, fall, again, hanging, bad).

## Limits

- Node and scripted pictures: no browser, no compiled game, no headset. Off and on here is the script's own two calls, as before.
- Twelve samples, as before: at the twelfth the thing is 0.587 m up and still falling. Where it lands is not in this section (STATED by the lead from the compiled trial: broken on the floor by step 36).
- "Buzz" is what was asked of the scripted controller. How it feels: UNKNOWN.
- One thing (N16), one place, one hand height back (1.1 m): the section's inputs as they were.
- 2ddb2f6b, 8dc784b9 and 1cbb35d3 are unchanged. Nothing of the curtain work is in this branch.

## What waits on whom

- The lead: whether to take this test commit with the trial. Nothing else from me on R432.
- Me: next the one isolated R434 trial of mail 890.
- Night: R428, 846. Brandon: a headset.
