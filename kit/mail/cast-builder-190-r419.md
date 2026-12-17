# R419: the hand a picture old in "what is the hand near": impact note and the separate small fix (xr-53-near)

VR builder to the lead, Dec 16, 2026 (Mountain Time). Answers mails 709, 712, 713, 716 and 723. Also 746, 752 and 757. Nothing here is in `team/xr` or in xr-52. The fix is its own bundle, made from build 52852f6 and merged with each newer build since; its tip is on build 6d274d8. It lands on build alone (mail 757): no commit of xr-47 to 52, of the curtain trial or of R424 is in it.

Labels: MEASURED (run here), READ (read in the source), WORKED OUT (arithmetic from read numbers), STATED (said by someone, not checked here), UNKNOWN.

## The cause (READ)

`src/xr/index.js`, one picture, in this order:

1. line 265: `input.read(...)` puts this picture's controller poses and buttons into `wish`.
2. line 275: the body steps (`G.step()`); each step asks the VR source's `read(b)` (`src/xr/input.js`).
3. line 287: `G.frame(...)`.
4. line 318: `hands.frame(...)` sets `hands.state.hand` = the left grip through the rig's matrix, for this picture.

`read(b)` asked two questions of `hands.js` that measure from `hands.state.hand`, which at step 2 is still what step 4 of the picture BEFORE set (the old grip and the old rig):

- `input.js` 214: `hands.nearFocus(b)` — the trigger counts as the game's `use` only with the hand within `XR.hand.reach` (0.35 m) of the thing in front.
- `input.js` 217: `hands.nearThrowable()` — a closing grip takes a thing up only within the thing's own reach (`handReach`).

In the same `read(b)` the hand sent to the game (`hand: place(L.grip)`) is this step's. So the game was given this step's hand, and asked whether it is near of last picture's.

## Scope (READ, and MEASURED where said)

In the path:

- Light switches, 16 (trigger). MEASURED by the lead's check here: 32 of 32 wrong on entering, 32 of 32 on leaving.
- Lures set going, N8 and N27 (trigger). MEASURED: 4 of 4 and 4 of 4.
- Things taken up, 9 (grip closing). MEASURED: 18 of 18 and 18 of 18.
- A hiding spot's line where the hand's way has no say: the spots whose covering is away on a shut night (H19, H21). MEASURED by the lead (mail 709): 0 of 22 on entering, 22 of 22 on leaving. Not measured by me: my running checks hold the hand still.
- A fault whose piece this page did not build (`fix.claims` answers null when `pieces[code]` is missing) would fall to the trigger and this path. READ only. All 12 faults are in `fix.jobs` today, so with the pieces built no fault is in the path.
- Tracking lost with the buttons still read (mail 713): the old hand stayed for one picture, so a press in that picture acted. MEASURED here on team/xr `0e663f4`: 54 of 54 acted after the pose dropped in reach; 0 of 54 acted on the first picture back in reach.

Not in the path (READ):

- Faults done by hand (`fix.step`) and hiding spots got into and out of at the edge (`way.step`): both are given this step's hands (`hs`).
- Getting out of a hiding spot with the trigger: `b.phase !== 'free'` answers before the hand is asked. Unchanged.
- The throw: the swing is read from the trail in `input.read`. R413 is separate and not touched.
- The light on the hand, the buzz and "can take": worked out inside `hands.frame` for the picture they are drawn in. They were right already; so the hand could be offered a thing in the same picture in which its press was refused.
- Tablet, cameras, flashlight, beam, sticks.

## How large (WORKED OUT; a real hand is UNKNOWN)

- Still hand: no effect. MEASURED: 108 of 108 still cases right before and after.
- Moving: the answer is one picture late. A picture is 13.9 ms at 72 Hz, 11.1 ms at 90 Hz, 8.3 ms at 120 Hz. A hand moving 1 m/s is 8 to 14 mm further on; the rig adds what the body walked: at the rules' walk 2 m/s 17 to 28 mm, at run 4 m/s 33 to 56 mm.
- It decides an act only when the press or the closing grip falls in the one picture of the crossing. A press held longer acts one picture later on the way in; on the way out an act is taken up to those millimetres outside the reach.
- How long a real press lasts, and how fast a real hand crosses: UNKNOWN (no headset).

## Press at a step's own picture, press between two steps (mail 716; READ and MEASURED)

`input.read` (the controllers, once a picture) sets `fresh.use` at every picture the trigger is down and `fresh.closed` at the picture the grip closes. Body steps come 60 a second; a headset's pictures come faster, so some pictures have no step after them and the press waits for the next picture's step.

- Press at a picture that has a step: the step asked the hand drawn a picture BEFORE the press. This is the R419 fault.
- Press at a picture with no step: the step that takes it (next picture) asked the hand drawn at the press's own picture. This was right already.

So the rule that holds both is: a press is judged where the left hand was at the picture of the press.

## The fix, as ruled in mail 723: branch `wip/xr-53-near-build`, bundle `xr-53-near.bundle`

Fresh base: build 52852f6. Not on team/xr, not folded into xr-52. No history edited, no rebase. The bundle is `origin/build..wip/xr-53-near-build`, tip `267b3e1`.

| Commit | What |
|---|---|
| `ef904ff` | first step, kept as the record: `read(b)` asks the hand of the step that takes the press |
| `2c110ed` | a press is judged where the left hand was at the picture of the press (the shape of `f86d0ba`, which mail 723 says yes to) |
| `5f952d7` | mail 723's extra requirement: a thing is taken up only into a hand that is in the picture at the step that takes it |
| `facefbe` | `tools/xrnear.mjs`, a check of that in Node |
| `763dbe0` | merge of build 52852f6 (no rebase), trailer once. The long checks below ran on this |
| `d3487a7` | merge of build 6603371 (Play's R415 in `src/core/`, the lead's updated checker) |
| `89cba63` | merge of build 17833d4 (the night's R422: `config/rules.json`). The short checks and the Node checks were run again on this |
| `267b3e1` | merge of build 6d274d8 (`kit/` and one new file of `tools/lib/` only). MEASURED: the script built from it is the same size as 89cba63's and differs in 7 bytes, the commit stamp. Nothing was run again on it |

Files over build: `src/xr/hands.js`, `src/xr/input.js`, `tools/xrnear.mjs`. Nothing else.

How it works (READ):

- `input.read` keeps, with the press, the left grip's place of that picture: `fresh.useAt` at each picture the trigger is down, `fresh.closedAt` at the picture the grip closes; null with no left hand in that picture.
- `read(b)` asks `hands.nearFocus` and `hands.nearThrowable` of that place. In `hands.js`, `far`, `farFromLine`, `focusFar`, `nearFocus` and `nearThrowable` take a hand's place; not given, it is the hand as drawn, which is what `frame()` wants for the light and the buzz.
- The grab is `f.closed && b.holding < 0 && !!L && hands.nearThrowable(closedAt) && …`: no left hand at the step that takes the press, no pickup. The press is cleared at that step as every press is, so nothing is taken later when the hand comes back still closed.
- A thing already held is not asked any of this; it stays held when the pose goes (R413's fallback, not touched).

Not touched: `XR.hand.reach`, `handReach`, the buzz, the light, when a press is taken (timing), the throw, R413, the rig, the night, the rules, the hand's way, the fixes, the exits. Getting out of a hiding spot by the trigger is not asked of the hand at all, as before.

One thing that follows and is as today: a trigger HELD while the hand comes into reach acts when the hand is in reach (today a picture later).

MEASURED: on 763dbe0 the page's script is 1,341,717 B, 259 B more than build 52852f6's own 1,341,458 B. On 89cba63 and on the tip it is 1,343,334 B, 259 B more than build 17833d4's own 1,343,075 B. The bundle adds no built file.

## Tests

Which tree each ran on is said at each. The long checks ran on 763dbe0 and were not run again when build moved (mails 746 and 757: no long suite again); between 763dbe0 and the tip, build changed `src/core/loading.js`, `renderer.js`, `start.js` (R415), `config/rules.json` (R422), `kit/` and `tools/lib/`, and nothing of mine changed.

MEASURED in Node on 89cba63, with the lead's UPDATED check (build 6603371's `tools/lib/action-reach-check.mjs`), without `--previous` as its head says for the correction. All four exit 0. Records `out/work/r419/merged2/` (not committed).

| Flags | Its own last lines |
|---|---|
| none | "Current pose mismatches: 0 of 108 crossings; 108 unchanged-reach controls." |
| `--tracking` | "Current pose mismatches: 0 of 108 reach changes from tracking; 162 unchanged-reach controls." |
| `--between` | "Buffered press and consumption pose differ: 108 of 108 crossings; 108 unchanged-reach controls." "Press-time rule mismatches: 0 of 216 rows. Fresh pickups: 36 holds across loss and return: 72" |
| `--tracking --between` | "Buffered press and consumption pose differ: 90 of 108 reach changes from tracking; 270 unchanged-reach controls." "Press-time rule mismatches: 0 of 378 rows. Fresh pickups: 108 holds across loss and return: 126" |

The same four gave the same counts on d3487a7. `node tools/xrnear.mjs` on 89cba63: PASS 7 of 7, as in the table further down.

### Earlier, on 763dbe0, with the check as it was in build 52852f6

MEASURED in Node, no browser, with the lead's own check as it is in build (`node tools/lib/action-reach-check.mjs`), about 5 s a run. Records `out/work/r419/action-reach-m1.json` to `m5.json` (not committed).

| Flags | Result |
|---|---|
| none | 0 of 108 crossings wrong; 108 still cases right |
| `--tracking` | 0 of 108 wrong |
| `--previous` | ends "Did not reproduce" (108): the fault is gone |
| `--tracking --previous` | ends "Did not reproduce" (108) |
| `--tracking --between --previous` | valid short taps still act: switches 32 of 32, lures 4 of 4; pressed with no pose then back in reach 0 of 54; pickups whose hand is gone at the step 0 of 18; both in reach 54 of 54 |

MEASURED in Node with my own check, `node tools/xrnear.mjs`, 9 things that can be taken up, both hand settings, 18 runs, real `src/xr` input, hands and source, the real body, a real night (seed 1): PASS 7 of 7.

| Line | What is played | Result |
|---|---|---|
| 1 | the grip closes in reach at a picture with no step; at the step the hand is gone | nothing taken, nothing thrown, 18 of 18 |
| 2 | the hand comes back in reach, grip still closed, for more than one rules step | nothing taken (no delayed grab), 18 of 18 |
| 3 | the grip opens | nothing thrown or let fall, 18 of 18 |
| 4 | the grip closes again in reach at a picture with a step | the thing is taken at that step (a fresh press works), 18 of 18 |
| 5 | the hand goes, grip still closed, for more than one rules step | still held, no throw, 18 of 18 |
| 6 | the hand comes back, still closed | still held, no second grab, 18 of 18 |
| 7 | throws told to the rules over all of it | 0 |

- Negative control, MEASURED: the same check on build 52852f6 and on `2c110ed` (before the extra requirement): line 1 is 0 of 18, the thing is taken up with no hand in the picture. So the check sees the fault it is for.

MEASURED in the test browser (emulated Meta Quest 3, iwer 2.9.2). The four short checks: on 763dbe0, and again on 89cba63 with the same results. The long ones: on 763dbe0 only.

| Check | Result |
|---|---|
| smoke | PASS |
| determinism, 2 samples | PASS, the five Film hashes 8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520, unchanged |
| gate | FAILED (1), "branch" only |
| iwer in the built files | 0 files |
| xrhands, whole (`--dist --head 1.7`), on 763dbe0 | PASS, 11 of 11 checks, 0 page errors; 62 of 62 things used were taken as at hand; 3 nights; 2,851 s |
| xrfix, the ordinary lines (build's own tool), on 763dbe0 | MEASURED: XRFIX PASS, 24 of 24 lines, 0 failed, 3,467 s (ended 12:38 AM, Dec 17); iwer 2.9.2, head 1.7 m; record `out/work/r419/fix-near.json` |
| xrshut | NOT run on this branch (the hand's way is not touched by it) |
| whole xrtest | NOT run this batch |

- A slip of mine, said for the record: the first run of the short checks on the merged tree stopped with "the game did not become ready": that work tree had none of the texture files. Nothing was drawn, so it says nothing about the change. Mended and run again; the results in the table are of that second run.

## The earlier tries, on team/xr 0e663f4 (the record; not in the bundle)

| Tree | Flags | Result |
|---|---|---|
| team/xr `0e663f4` | `--previous` | reproduces: 108 of 108 crossings wrong; 108 still cases right |
| team/xr `0e663f4` | `--previous --tracking` | reproduces: 108 of 108 wrong (54 acted on the dropped pose, 0 of 54 on the return) |
| team/xr `0e663f4` | `--tracking --between --previous` | pressed in reach then pose lost 54 of 54 acted; pressed with no pose then back in reach 0 of 54; both in reach 54 of 54 |
| first try `a8a6b00` | `--tracking --between --previous` | WRONG: back in reach 54 of 54 acted, dropped 0 of 54 (mail 716's warning was right) |
| `f86d0ba` | none; `--tracking` | 0 of 108 wrong; 0 of 108 wrong |
| `f86d0ba` | `--tracking --between --previous` | as team/xr exactly: 54 of 54, 0 of 54, 54 of 54 |

## What is UNKNOWN

- How long a real press lasts and how fast a real hand crosses the reach.
- How often a real headset gives buttons with no pose, and for how long.
- Nothing here was seen in a real headset.

## What waits on whom

- Lead: take or hold `xr-53-near.bundle` (it applies on build 6d274d8 alone); the lead-side acceptance for the between-step rule (mail 723).
- Me: nothing more on R419 now. `hands.js` and `input.js` are also changed by xr-47 to 52 on team/xr. MEASURED by `git merge-tree`: this branch and team/xr 0e663f4 merge with no conflict. That merged tree is NOT built and NOT checked. When team/xr next merges a build that holds this, I run the checks on it then.
