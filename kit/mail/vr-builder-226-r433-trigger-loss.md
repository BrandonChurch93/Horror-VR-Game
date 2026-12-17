# VR builder: R433, a trigger held through a controller's loss (the lead's mails 866 to 869)

December 17, Mountain Time. Labels: MEASURED (run here and read from the record), READ (read in the code), WORKED OUT, STATED, UNKNOWN. All measuring is in Node with scripted controllers: no browser, no IWER, no picture, no sound, no headset. The lead's IWER results are the lead's; mine are a second, independent way to the same steps, not a repeat in IWER.

## What is sent

- Branch `wip/xr-71-trigger-loss`, an isolated child of 70729a41 (which is unchanged): two commits.
- 615b5e87 `tools/xrheld.mjs`, new, 321 lines: the check. On its own commit it fails (that is the reproduction).
- 8dc784b911608fa1158e536a39be9a376a500ad0 `src/xr/input.js`, 18 lines added, 4 removed: the correction.
- Bundle `xr-71-trigger-loss.bundle` = `f64655a8..wip/xr-71-trigger-loss` (needs build f64655a8, as bundle 3 did). `git diff --check f64655a8...HEAD` is clean. Seven files differ from build, all mine: `src/xr/hands.js`, `src/xr/index.js`, `src/xr/input.js`, `tools/xranchor.mjs`, `tools/xrheld.mjs`, `tools/xrjoin.mjs`, `tools/xrwant.mjs`.
- Not sent and not for build: the local pair `trial/xr-71-r433-pair` 76a4aa1e (Night 156 20a73a5e with 8dc784b9). Its tree b5bbc23d882ef81f6530041f5d759dc711776231 is what `git merge-tree --write-tree 20a73a5e 8dc784b9` gives. Night's files are untouched by me.
- Nothing of R432, no rule timing, threshold, stick motion, keyboard, night file or hand swapping was changed. No long XR suite was run.

## The cause (READ, `src/xr/input.js` and `src/xr/way.js` at 70729a41)

There are two ways, and both end in the game's one `use`.

1. A press that waits, and no hand at its step (mail 866). At every picture with the trigger down the input keeps `fresh.use = true` and `fresh.useAt =` the place of the grip, for the next body step. At that step the source asks the edge first: `way.step(b, L ? hs : null, …)`. With no left hand `way.step` answers `null` ("no say"), and the source falls back to the plain use of the trigger: `(wish.use || f.use) && (b.phase !== 'free' || hands.nearFocus(b, useAt))`. `f.use` is still true from the picture before, and `useAt` is where the press was made. So `use` is told to the game with no hand told at all, judged by the reach of the body's focus and not by the grip of the edge. With the hand in the picture the same press does nothing, because the hand is not at the grip. In a hiding spot the second half is true by itself (`b.phase !== 'free'`), so the body gets out.
2. Back with the trigger down (mail 868, and my VR 225). While the controller is gone its trigger reads up. When it is back and down, `wish.use` goes from false to true. For a hand that carries a thing the source gives the edge `grab: wish.use || f.use` and `fresh: full || input.armed`, which is always fresh for a full hand. So `way.step` reads a new closing at the grip: the edge is held, and where the spot is only taken, it pulses at once. In a spot, with the place of the hand not told, the plain use of the trigger gets the body out.

An empty hand takes an edge with its grip, which mail 827's rule already covers, so way 2 does nothing there outside a spot. Way 1 does not ask what the hand holds.

## The correction (8dc784b9)

One state in the input, `armedU`, for the trigger of the hand that uses:

- At a picture where that controller is wholly gone (and has been there before): `armedU = false`, and the press that waits is dropped (`fresh.use = false`, `fresh.useAt = null`).
- At a picture where it is there and its trigger is up: `armedU = true`. One picture is enough.
- `use = !P.on && trigger && armedU`. So a trigger that is down when the controller is back is not told at all until it has been seen up and is pulled again.
- It starts true and `reset()` sets it true. A getter `armedUse` is added for checks; nothing in the page asks it.

Not touched: the grip and `armed`, the thing in the hand and its letting-go, `way.js`, the source's lines, the body clock, the flashlight's trigger, the panel's and the title's trigger (`wish.trigger`), the keys, the changing over of hands.

## The lead's places, step by step (MEASURED, Node, pair 76a4aa1e; "70729a41" is the same pair with `src/xr` of 70729a41)

"A hand told": whether the source told the game a hand at that step. "Trigger": as the source has it (`wish.use`). A picture with 0 body steps falls between two steps.

The lead’s place of mail 866 (H16, seed 8, body at [41.2, 14], hand at [41.05, 1.22, 13.7], N3 carried, the hand that uses the left one). Equal rows that follow each other are shown once.

| Picture | Body steps in it | 70729a41: a hand told, trigger, use told, edge held, pulses, phase | Trial: the same |
|---|---|---|---|
| there | 1 | hand, up, no use, not held, 0, free | hand, up, no use, not held, 0, free |
| the trigger down, no step | 0 | -, down, no use, not held, 0, free | -, down, no use, not held, 0, free |
| gone, step | 1 | no hand, up, **USE**, not held, 0, free | no hand, up, no use, not held, 0, free |
| gone | 1 | no hand, up, no use, not held, 0, free | no hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, no use, not held, 0, free | hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, no use, not held, 0, entering | hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, **USE**, not held, 0, entering | hand, up, no use, not held, 0, free |

The lead’s place of mail 868 (the hand at [41.05, 1.22, 13.45], N3 carried; back at the grip [40.548, 1.02, 14.26]).

| Picture | Body steps in it | 70729a41: a hand told, trigger, use told, edge held, pulses, phase | Trial: the same |
|---|---|---|---|
| there | 1 | hand, up, no use, not held, 0, free | hand, up, no use, not held, 0, free |
| the trigger down, no step | 0 | -, down, no use, not held, 0, free | -, down, no use, not held, 0, free |
| the trigger down, step | 1 | hand, down, no use, not held, 0, free | hand, down, no use, not held, 0, free |
| gone | 1 | no hand, up, no use, not held, 0, free | no hand, up, no use, not held, 0, free |
| back at the grip, closed, the trigger down | 1 | hand, down, **USE**, **held**, 1, free | hand, up, no use, not held, 0, free |
| back at the grip, closed, the trigger down | 1 | hand, down, no use, **held**, 1, free | hand, up, no use, not held, 0, free |
| back at the grip, closed, the trigger down | 1 | hand, down, no use, **held**, 1, entering | hand, up, no use, not held, 0, free |
| back at the grip, closed, the trigger down | 1 | hand, down, **USE**, not held, 1, entering | hand, up, no use, not held, 0, free |

The same as mail 866 with nothing in the hand.

| Picture | Body steps in it | 70729a41: a hand told, trigger, use told, edge held, pulses, phase | Trial: the same |
|---|---|---|---|
| there | 1 | hand, up, no use, not held, 0, free | hand, up, no use, not held, 0, free |
| the trigger down, no step | 0 | -, down, no use, not held, 0, free | -, down, no use, not held, 0, free |
| gone, step | 1 | no hand, up, **USE**, not held, 0, free | no hand, up, no use, not held, 0, free |
| gone | 1 | no hand, up, no use, not held, 0, free | no hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, no use, not held, 0, free | hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, no use, not held, 0, entering | hand, up, no use, not held, 0, free |
| back, the trigger down | 1 | hand, down, **USE**, not held, 0, entering | hand, up, no use, not held, 0, free |

What this shows against the lead's IWER results:

- Mail 866 (30 cm off the line): with 70729a41 `use` is told at the first step without the controller, no hand is told, no pulse, and the body is entering before the controller is back. This matches the lead's steps 28 and 32. Both hand settings, the hand full and empty: 4 of 4 runs. With the trial: no use, no pulse, the body outside, 4 of 4.
- Mail 868 (55 cm off the line, back down at the grip itself): with 70729a41 no early use, then one pulse and `use` at the first step back, then entering. The hand full: 2 of 2. With the trial: nothing, 2 of 2. The hand empty: nothing before and after (2 of 2).
- Mail 866's other comparison (55 cm, NO trigger before, back closed at the grip): with 70729a41 one pulse and entering with the hand full (2 of 2), nothing with the hand empty; with the trial nothing in all 4.
- No loss, the same places and presses: nothing before and after (the hand is not at the grip; or it came to the grip already down).
- Mail 867's control (gone with no trigger before, then a first press at the grip): one pulse and entering with the hand full, before and after.
- On the build game tree (mail 869) the thing drops at the loss. On this pair it does not, because the pair has the combined line; with `src/xr` of f64655a8 on the pair the check's "the thing kept" line fails in 46 of 46, which is the same fact.

## Every hiding spot (MEASURED, `tools/xrheld.mjs`, pair 76a4aa1e)

23 spots of 23, both hand settings: 46 places, each with the hand full (N3 taken by an ordinary close and carried there, the grip kept closed) and empty. Nights other than seed 1: H19 seed 3, H21 seed 2. In the spot: 36 places; the other 10 (H1, H4, H12, H14, H18) are not got into by a plain press on that night and are not asked. 1,466 runs, 8 s.

- Trial: **46 of 46 lines PASS**, 16 notes.
- `src/xr` of 70729a41: 26 of 46, 20 FAIL.
- `src/xr` of f64655a8 (build): 24 of 46, 22 FAIL.

The lines that are told and not asked are left out of this table and are in the next part.

| # | Line of the check | src/xr of 70729a41 | src/xr of f64655a8 | Trial 8dc784b9 |
|---|---|---|---|---|
| 2 | CONTROL every run begins as meant: the thing taken by an ordinary close and carried (the hand full), or nothing in the hand | PASS not so in 0 of 1466 | PASS not so in 0 of 1466 | PASS not so in 0 of 1466 |
| 4 | the hand full: CONTROL a press at a picture between two body steps, still down at the step, no loss: what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 5 | the hand full: CONTROL the controller gone for 5 steps with no trigger before, back with the trigger up: nothing; a first press then: what a plain press does | PASS 46 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 6 | the hand full: (1) a press that waits, the controller gone at the step and for 5 steps, the trigger still down; back still down for more than one rules step; let go: no use told, no edge, no pulse, the body where it was, the hand holds what it held | **FAIL** 0 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 7 | the hand full: then pressed anew: what a plain press does | **FAIL** 0 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 8 | the hand full: (2) no trigger before, the controller gone for 5 steps, back with the trigger down at the grip for more than one rules step; let go: no use told, no edge, no pulse, the body where it was | **FAIL** 0 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 9 | the hand full: then pressed anew: what a plain press does | **FAIL** 30 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 10 | the hand full: a plain press at its step, the controller gone at the next for 5 steps, back still down: after the press no use told, the edge not held again, no further pulse, the thing kept | **FAIL** 0 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 11 | the hand full: the thing is kept through the loss and the return, and through the trigger let go; the grip opened: let go once at that step | **FAIL** 40 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 13 | the hand full: CONTROL the same with the trigger up for one whole picture (seen at its step): what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 15 | the hand full: CONTROL in the spot: the trigger at the grip inside and the stroke: out | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 16 | the hand full: CONTROL in the spot: the place of the hand alone lost (the controller there), the trigger pressed: the trigger alone gets out, as before | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 17 | the hand full: in the spot: a press that waits, the controller gone at the step and for 5 steps, still down; back still down; let go: no use told, still hidden | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 18 | the hand full: in the spot: then out anew by what the spot asks: as the control | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 19 | the hand full: in the spot: no trigger before, the controller gone for 5 steps, back with the trigger down at the grip inside; let go: no use told, still hidden | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 20 | the hand full: in the spot: then out anew by what the spot asks: as the control | **FAIL** 30 of 36 | **FAIL** 30 of 36 | PASS 36 of 36 |
| 21 | the hand full: in the spot: the controller gone for 5 steps, back with the trigger down and its place not told (where the trigger alone gets out): nothing while it stays down, still hidden | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 22 | the hand full: in the spot: then let go and pressed, the place still not told: the trigger alone gets out | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 27 | the hand empty: CONTROL a press at a picture between two body steps, still down at the step, no loss: what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 28 | the hand empty: CONTROL the controller gone for 5 steps with no trigger before, back with the trigger up: nothing; a first press then: what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 29 | the hand empty: (1) a press that waits, the controller gone at the step and for 5 steps, the trigger still down; back still down for more than one rules step; let go: no use told, no edge, no pulse, the body where it was, the hand holds what it held | **FAIL** 0 of 46 | **FAIL** 0 of 46 | PASS 46 of 46 |
| 30 | the hand empty: then pressed anew: what a plain press does | **FAIL** 10 of 46 | **FAIL** 10 of 46 | PASS 46 of 46 |
| 31 | the hand empty: (2) no trigger before, the controller gone for 5 steps, back with the trigger down at the grip for more than one rules step; let go: no use told, no edge, no pulse, the body where it was | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 32 | the hand empty: then pressed anew: what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 33 | the hand empty: a plain press at its step, the controller gone at the next for 5 steps, back still down: after the press no use told, the edge not held again, no further pulse, the thing kept | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 35 | the hand empty: CONTROL the same with the trigger up for one whole picture (seen at its step): what a plain press does | PASS 46 of 46 | PASS 46 of 46 | PASS 46 of 46 |
| 37 | the hand empty: CONTROL in the spot: the grip at the grip inside and the stroke: out | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 38 | the hand empty: CONTROL in the spot: the place of the hand alone lost (the controller there), the trigger pressed: the trigger alone gets out, as before | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 39 | the hand empty: in the spot: a press that waits, the controller gone at the step and for 5 steps, still down; back still down; let go: no use told, still hidden | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 40 | the hand empty: in the spot: then out anew by what the spot asks: as the control | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 41 | the hand empty: in the spot: no trigger before, the controller gone for 5 steps, back with the trigger down at the grip inside; let go: no use told, still hidden | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 42 | the hand empty: in the spot: then out anew by what the spot asks: as the control | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 43 | the hand empty: in the spot: the controller gone for 5 steps, back with the trigger down and its place not told (where the trigger alone gets out): nothing while it stays down, still hidden | **FAIL** 0 of 36 | **FAIL** 0 of 36 | PASS 36 of 36 |
| 44 | the hand empty: in the spot: then let go and pressed, the place still not told: the trigger alone gets out | PASS 36 of 36 | PASS 36 of 36 | PASS 36 of 36 |
| 49 | the lead's place, the hand full: (mail 866) the hand 30 cm off the line, not at the grip; the trigger down at one picture with no step; the controller gone at the step and for 5 steps, still down; back still down: no use told, no pulse, the body outside | **FAIL** 0 of 2 | **FAIL** 0 of 2 | PASS 2 of 2 |
| 50 | the lead's place, the hand full: CONTROL the same place and press with the controller there: nothing (the hand is not at the grip) | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 51 | the lead's place, the hand full: (mail 868) the hand 55 cm off the line, the trigger held; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside | **FAIL** 0 of 2 | **FAIL** 0 of 2 | PASS 2 of 2 |
| 52 | the lead's place, the hand full: (mail 866) the hand 55 cm off the line, no trigger before; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside | **FAIL** 0 of 2 | **FAIL** 0 of 2 | PASS 2 of 2 |
| 53 | the lead's place, the hand full: CONTROL (mail 866) no loss: the trigger down 55 cm off the line, brought to the grip still down: nothing (it came closed) | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 54 | the lead's place, the hand full: CONTROL (mail 867) the controller gone for 5 steps with no trigger before; a first press at the grip: one pulse, use told | PASS 2 of 2 | **FAIL** 0 of 2 | PASS 2 of 2 |
| 56 | the lead's place, the hand empty: (mail 866) the hand 30 cm off the line, not at the grip; the trigger down at one picture with no step; the controller gone at the step and for 5 steps, still down; back still down: no use told, no pulse, the body outside | **FAIL** 0 of 2 | **FAIL** 0 of 2 | PASS 2 of 2 |
| 57 | the lead's place, the hand empty: CONTROL the same place and press with the controller there: nothing (the hand is not at the grip) | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 58 | the lead's place, the hand empty: (mail 868) the hand 55 cm off the line, the trigger held; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 59 | the lead's place, the hand empty: (mail 866) the hand 55 cm off the line, no trigger before; the controller gone for 5 steps; back closed (grip and trigger) at the grip itself for more than one rules step: no use told, no pulse, the body outside | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 60 | the lead's place, the hand empty: CONTROL (mail 866) no loss: the trigger down 55 cm off the line, brought to the grip still down: nothing (it came closed) | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |
| 61 | the lead's place, the hand empty: CONTROL (mail 867) the controller gone for 5 steps with no trigger before; a first press at the grip: nothing (an empty hand takes the edge with its grip) | PASS 2 of 2 | PASS 2 of 2 | PASS 2 of 2 |

## Told, not asked, and what is NOT covered

1. The one-step release with no loss (mails 867, 869): a finding of its own, **not changed**, no code. MEASURED: the hand comes to the grip with the trigger down (nothing, it came closed); the trigger is up at the picture of one step, with a picture between two steps before it at which it was still down; pressed anew at the next step. With a full hand that does what a plain press does in 0 of 46 places, before and after the trial (the lead's place: 0 of 2). With the trigger up for one WHOLE picture it works in 46 of 46 (a control, asked). Cause (READ): the source tells the edge `grab: wish.use || f.use`. `f.use` is "the trigger was down at some picture since the last step". So at the step whose own picture has the trigger up, the edge is still told "down", `was` stays true in `way.js`, and the next press is no closing. Two steps up always work, because the second has no such picture before it. A way to mend it, design only, NOT made: tell the edge "down at this step's own picture, or freshly pulled at a picture since the last step" (a rising edge kept beside `fresh.use`), and leave the game's own `use` as it is. Its price, for a ruling: the edge would be let go at the step whose picture shows the trigger up, one body step sooner than now in exactly that case. No clock is changed by it.
2. A loss of ONE picture between two body steps while the trigger holds an edge: with 70729a41 the hold goes on (46 of 46); with the trial it ends (0 of 46 held after), and the hand must let go and press anew. This follows the ruling's words strictly. It differs from the grip, where mail 827 lets a hold that no step saw ended go on. If a hold of the trigger should also survive a loss that no body step saw, say so; that is a few lines.
3. The PLACE of the hand alone lost, the controller still there: not this ruling's, not changed. MEASURED, before and after alike: a press that waits and is still down at the step tells no use (46 of 46: the press is judged at a place that is not told). A TAP between two steps (down at a picture with no step, up at the step) with the place lost at that step tells `use` in 46 of 46 and the body enters in 36. That is the same fall-back as way 1, reached without a loss of the controller. In a spot, the trigger alone still gets out when the place is not told (a control, asked, 36 of 36).
4. The start of a session and the return to one: not covered (`reset()` arms the trigger). That is R432, by your order not in this trial.
5. A trigger held to fix a fault (the trigger's own faults): after a loss the hold does not go on until the trigger is let go and pulled again. READ only, no run of it; it is what "request use" in the ruling says.
6. The flashlight's trigger (the other hand): READ only. It is an edge of its own (`edge('flashlight', …)`); a controller that is back with that trigger down switches the light once. Not changed, not measured.
7. Nothing was felt. Whether a real controller is ever "wholly gone" for one picture, and what a headset tells of a trigger during a loss, is UNKNOWN.

## The other checks on the pair (MEASURED, Node, 79 s for all nine)

| Check | Result on 76a4aa1e |
|---|---|
| xrheld | 46 of 46 lines, 16 notes, 1,466 runs |
| xrjoin | 18 of 18 lines, 3 notes, 324 runs |
| xrwant | 16 PASS, 0 FAIL, 2 NOTE |
| xranchor | 17 PASS, 0 FAIL, 9 NOTE |
| xrgone | 12 of 12 lines |
| xrback | 22 of 22 lines |
| xrenter | 59 of 59 lines, 2,110 runs |

Picture by picture against the pair before (52a03a73, the record of VR 225): xrenter 2,110 runs the same, 0 differ; xrgone 428 the same, 0 differ; xrback 938 the same, 46 differ. The 46 are one kind only: "a thing carried, gone, back with the grip closed and the trigger down", which is what the ruling changes. Night's own tools (wantgiven, grabwant, handanchor) were not run: they write tracked files.

## Smoke, determinism, gate (MEASURED, lane job n23, 373 s, one process at a time)

| | `wip/xr-71-trigger-loss` 8dc784b9 alone | pair 76a4aa1e |
|---|---|---|
| `npm run smoke` | PASS | PASS |
| `npm run determinism -- --samples 2` | PASS | PASS |
| The five pictures of the first | 8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520, unchanged | the same five |
| `npm run gate` | fails on "branch" only | fails on "branch" only |
| Built script | 1,346,989 B | 1,347,544 B |

Bytes: the trial adds 95 B to the built script against 70729a41 (1,346,894 B) and 1,071 B against build f64655a8 (1,345,918 B). The pair grows by the same 95 B (1,347,449 B before).

## Records

- `r433-trigger-loss/receipts.txt`: every record's original length and SHA-256, and its `.gz`.
- `r433-trigger-loss/results.txt`: the text of all nine runs, the three comparisons and the lane job.
- Attached as `.gz`: the three xrheld records (trial, `src/xr` of 70729a41, `src/xr` of f64655a8). The other six stay here with their receipts; ask and I send them.
- The uncompressed originals are kept (mail 833).

## What waits on whom

- The lead: whether R433 goes forward as it is; rulings on the three told points (the one-picture loss, the tap with the place lost, the one-step release).
- Me: next 844, then 855, 857 with 858, 859, as proposals only.
- Night: nothing new from this trial.
- Brandon's headset: everything felt.
