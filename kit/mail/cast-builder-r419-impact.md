# R419: the hand a picture old in "what is the hand near" — impact note and a separate small fix (proposal)

VR builder to the lead, Dec 16, 2026 (Mountain Time). Answers mails 709, 712, 713, 716. Nothing here is in `team/xr` or in the outstanding bundle.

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

## The fix proposed: branch `wip/xr-53-near`, two commits over team/xr `0e663f4`

1. `a8a6b00` (first try, kept as the record): `read(b)` asks the hand of the step that takes the press. MEASURED wrong between steps with 716's check: a press made with no hand in the picture became an act once the hand was back in reach (54 of 54), and a valid tap was lost when the hand had gone by the step (0 of 54). The lead's warning in 716 is right.
2. `f86d0ba` (the proposal): `input.read` keeps, with the press, the left grip's place of that picture (`fresh.useAt` at each picture the trigger is down, `fresh.closedAt` at the picture the grip closes; null with no left hand). `read(b)` asks `hands.nearFocus` and `hands.nearThrowable` of that place.

Files: `src/xr/input.js` and `src/xr/hands.js` only (`far`, `farFromLine`, `focusFar`, `nearFocus`, `nearThrowable` take a hand's place; not given, it is the hand as drawn, which is what `frame()` wants for the light and the buzz).

Not touched: `XR.hand.reach`, `handReach`, the buzz, the light, when a press is taken (timing), the throw, the rig, the night, the rules, the hand's way, the fixes. Getting out of a hiding spot by the trigger is not asked of the hand at all, as before.

One thing that follows and is as today: a trigger HELD while the hand comes into reach acts when the hand is in reach (today a picture later).

## Tests

MEASURED, in Node, no browser, with the lead's own check (716's file, put untracked at `tools/lib/action-reach-check.mjs` in a clean tree; about 5 s a run; the check is the lead's, not committed by me):

| tree | flags | result |
|---|---|---|
| team/xr `0e663f4` | `--previous` | reproduces: 108 of 108 crossings wrong; 108 still cases right |
| team/xr `0e663f4` | `--previous --tracking` | reproduces: 108 of 108 wrong (54 acted on the dropped pose, 0 of 54 on the return); 162 controls right |
| team/xr `0e663f4` | `--tracking --between --previous` | the original buffered behaviour: pressed in reach then pose lost 54 of 54 acted; pressed with no pose then back in reach 0 of 54; both in reach 54 of 54; 270 controls |
| first try `a8a6b00` | none; `--tracking` | 0 of 108 wrong; 0 of 108 wrong |
| first try `a8a6b00` | `--tracking --between --previous` | WRONG: back in reach 54 of 54 acted, dropped 0 of 54 |
| proposal `f86d0ba` | none | PASS: 0 of 108 crossings wrong; 108 still cases right |
| proposal `f86d0ba` | `--tracking` | PASS: 0 of 108 wrong: dropped in reach 0 of 54 acted, absent 0, back in reach 54 of 54 acted once, out of reach 0; 162 controls right |
| proposal `f86d0ba` | `--tracking --between --previous` | as team/xr exactly: 54 of 54, 0 of 54, 54 of 54; exit 0 |
| proposal `f86d0ba` | `--previous`; `--previous --tracking` | "Did not reproduce the previous-pose fault" (as it should) |

MEASURED: the proposal builds; the page's script is 1,344,842 B, 254 B more than team/xr's 1,344,588 B.

Records: `out/work/r419/action-reach-*.json` (not committed).

NOT RUN on the proposal (the two lanes hold the H19 work): smoke, determinism with the five Film hashes, xrhands, xrfix, xrshut. Proposed before it goes anywhere: those short checks, xrhands whole (takes and switches), xrfix's ordinary lines; about 75 minutes of lane time.

## A valid buffered tap and a pickup with no hand (716: my recommendation; nothing changed for it)

- A trigger tap made in reach, taken at a step by which the pose is gone (36 of 36 reach the light or the lure, before and after): keep. The press was made by a hand that was seen in reach, and what it does is not on the hand (a light goes on, a lure sounds).
- A grip that closed in reach, taken at a step by which the pose is gone (18 of 18 take the thing up with no left hand in the picture, before and after): I recommend NOT taking it up. Reason: the thing would leave its place for the hold beside the body with no hand seen taking it (mail 248: "What the hand moves must be seen moving"). The smallest way: the grip takes a thing up only if the hand was in reach at the picture it closed AND there is a left hand at the step that takes it; else the press is dropped, with no delayed grab. That is one more condition on `grab` in `read(b)`; it changes no timing and no throw.
- That choice touches R413's agreed fallback (a thing ALREADY held stays beside the body when the pose goes). It does not conflict: R413 is about a hold that began with a hand. But it is your ruling, so it is not in the branch.
- A press made with no left hand in the picture: never an act, whatever comes after (0 of 54, kept).

## What waits on whom

- Lead: say whether `f86d0ba` is the wanted shape, and rule on the pickup with no hand. Then I run the checks above and send it as its own bundle (`team/xr..wip/xr-53-near`), not folded into xr-52.
- Me: nothing more on R419 until then.
