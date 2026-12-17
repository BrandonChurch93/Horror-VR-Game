# Night 156: R413, `want`: there and undefined refuses (lead mail 846)

Night builder, written 8:48 AM MT, Thursday December 17, 2026. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN.

## What is sent

`night-r413-undef.bundle` (100529 bytes, sha256 93cf147ccd700b65...; `/home/user/workspace/night-r413-undef.bundle is okay`): `origin/build..team/night-r413-undef`, tip **20a73a5e**.

```
20a73a5e512ac001797df24b02a80f3b3d2403b3 refs/heads/team/night-r413-undef
```

New since a4428c60 (newest first; under them the bundle carries Night 153's commits up to a4428c60, unchanged):

```
20a73a5e Records: want given (PASS 13 of 13; control on the body of a4428c60 FAIL 8 of 13), and grab want again on this tip (PASS 20 of 20)
acc68bfc tools: wantgiven.mjs, the check of a want left out against a want that is there and undefined (tools only)
6db81d32 R413 (lead mail 846): a want that is there and holds undefined refuses; only an intent with no want field is as before
```

- **6db81d32** is the change: the one line of `src/game/body.js` that takes a thing up, and words in `src/game/input.js`. A child of a4428c60.
- **acc68bfc** is tools only: `tools/wantgiven.mjs`, new. The newest commit is the records.
- Not in it: the QA-only work of lead 812 (Night 154, its own child of d5bd4c10), R405 B, R417, R425, R420 and the rest. No file of XR's.

The build it stands on: a4428c60 is merged with build 6d15be6a. The build is now 1e330c4c (fetched; it brings R405 B). It is NOT merged in, by the lead's mail of 8:28 AM MT ("no merge into an isolated trial"). The bundle is cut against 1e330c4c. The five film hashes are held against the build's own record, `out/determinism.json` of `origin/build` as fetched when the checks began (1e330c4c); READ: that file is the same on 47efa438, 6d15be6a and 1e330c4c. So the five are MEASURED the same as the record of all three.

The whole change of code (words after `//` left aside; MEASURED by the check, which reads both files):

```
- if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m && (i.want === undefined || i.want === m.i)) { s.holding = m.i; m.moved = true; } }
+ if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m && (!('want' in i) || i.want === m.i)) { s.holding = m.i; m.moved = true; } }
```

```
out/grabwant.json          |    2 +-
 out/wantgiven-control.json | 1959 ++++++++++++++++++++++++++++++++++++++++++++
 out/wantgiven.json         | 1746 +++++++++++++++++++++++++++++++++++++++
 src/game/body.js           |    5 +-
 src/game/input.js          |    2 +
 tools/wantgiven.mjs        |  263 ++++++
 6 files changed, 3974 insertions(+), 3 deletions(-)
```

## The contract, as it is now

- The intent has NO `want` field: the grab is as before. That is the keys and mouse, the scripted player, the film (READ by the check: 10 files, 0 lines that write one; the empty intent has none).
- The intent HAS a `want` field: the body takes its own choice after its feet only if `want` is exactly that choice's number. A field that holds undefined is a field that holds no number: nothing is taken, nothing is held, no foot is kept, no thing is moved. As null, NaN, a text.
- The question asked is `'want' in i`. So a `want` written and then taken out again with `delete` is left out; a `want` written as undefined in any way is there (with the intent, after it, by `defineProperty`, from a missing place of a list).
- No grab: nothing, whatever `want` is.
- Nothing else is changed: no resolver, no key, no reach, no speed, no time, no rule.

One thing to know (WORKED OUT, not run): `in` also sees a `want` that an intent only inherits. The session hands the source's own record to the body as it is (READ, `src/game/session.js` line 142), so a source that builds its intent on another record with a `want` in it is "there". No source does that today. `Object.hasOwn` would read such a one as left out; I took `in` because it refuses in the doubtful case. Say if you want the other.

For VR (not mine to change): a source that writes `want: cond ? number : undefined` is refused whenever it writes undefined. To take the body's choice with no say, the field must not be there.

## Checks (MEASURED)

The checks of the change, on acc68bfc (Node: the real rules, body and session; no browser, no headset). Every row is its own new night, led the same way from the start; no night is used twice and no feet are put back (lead 848).

- `node tools/wantgiven.mjs`: `WANT GIVEN PASS: 13 of 13 checks, the real rules, body and session in Node (no browser, no headset), 46.6 s. Record: out/wantgiven.json.`
- `node tools/wantgiven.mjs --control` (the same checks on the body of a4428c60; it must fail): `WANT GIVEN FAIL: 8 of 13 checks, the real rules, body and session in Node (no browser, no headset), CONTROL: the body as it was at a4428c60, 44.9 s. Record: out/wantgiven-control.json.` It fails checks 4, 6, 7, 8, 12.
- `node tools/grabwant.mjs` (Night 153's own, unchanged): `GRAB WANT PASS: 20 of 20 checks, the real rules, body and session in Node (no browser, no headset), 102.9 s. Record: out/grabwant.json.`
- `node tools/grabwant.mjs --control` (the body of d5bd4c10; must fail): `GRAB WANT FAIL: 14 of 20 checks, the real rules, body and session in Node (no browser, no headset), CONTROL: the body as it was at d5bd4c10, 99.5 s. Record: out/grabwant-control.json.`
- `node tools/handanchor.mjs` (R413's own, unchanged): `HAND ANCHOR PASS: 24 of 24 checks, 9 things, 13 pieces, 22.3 s. Record: out/handanchor.json.`

The short checks, on acc68bfc (run because a line of the body changed):

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the build's record (the same file on 47efa438, 6d15be6a and 1e330c4c): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (59 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (branch on team/night-r413-undef)
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

| | Check | Now | Control (a4428c60) |
|---|---|---|---|
| 1 | the body as it was before the change is read from git (a4428c60) and is another file than the one now | yes | yes |
| 2 | the two bodies differ in ONE line of code (words after // left aside): the line that takes a thing up | yes | yes |
| 3 | feet still at each of the 9 things that can be thrown: with NO want in the intent the thing is taken as before (left out; and written, then taken out again with delete) | yes | yes |
| 4 | the same places, the grab with a want that IS THERE and holds undefined (4 ways of writing it: with the intent, after it, as a field that is not listed, from a number that was not there): nothing is taken, nothing is held, no foot is kept, and the body and every thing stand as after the same step with no grab (36 rows) | yes | NO |
| 5 | the same places: want equal to the body's choice takes it, all as with no want; a wrong number and null take nothing; with no grab nothing is taken whether want is left out, undefined or the number (12 rows at each thing) | yes | yes |
| 6 | MADE-UP ORDER, N3 has the number 0: want 0 takes it (holding is 0), as with no want; a want that is there and undefined takes nothing, though 0 is the body's choice; 1 and null take nothing; no grab takes nothing with want left out, undefined or 0 | yes | NO |
| 7 | MADE-UP PLACE, N29 and N7 as in VR 203's crossing (body at 25.7, 34.55, N29 named before the step): feet still the body's choice is N29, at a walk and at a run it is N7 after the feet. In all three: no want takes that choice; want undefined (there) takes NOTHING and N7 and N29 lie where they lay; the number of the choice takes it; the other number (28 while moving) takes nothing; no grab takes nothing | yes | NO |
| 8 | the feet moving in the grab's own step (still, and 8 ways at a walk and at a run) from places round the nine things, 4505 trials, the body with a choice after its feet in 2040: a want that is there and undefined takes nothing in every one of 18020 rows (8160 of them where the body had a choice), each as the same step with no grab | yes | NO |
| 9 | the same 4505 trials, every other row (31110): no want takes the body's choice; the number of that choice takes it; a wrong number and null take nothing; no grab takes nothing | yes | yes |
| 10 | nothing else is changed: the body now and the body as it was (a4428c60) given the same intents end in the same whole state in every one of 31535 steps (no want; written and taken out; the number read before the step; a wrong number; null; no grab) | yes | yes |
| 11 | the one thing that is changed: with a want that is there and undefined the two bodies differ in exactly the trials where the body had a choice (2040 of 4505; the body had a choice in 2040) | yes | yes |
| 12 | after a grab refused for a want that is there and undefined, at each of the nine things: the grab kept given with undefined takes nothing at any of 30 steps; with no grab given nothing is taken in 30 steps; a fresh grab with no want then takes the thing, and so does a fresh grab with the number read then | yes | NO |
| 13 | READ by the check: the empty intent has no want field, and no line of the night's own sources (10 files: the keys and mouse, the scripted player, the game, the session, the film, the rules, the capture, main.js) writes one into an intent: the keys and mouse, the players of the balance and the film are "left out" | yes | yes |

## The figures (MEASURED, `out/wantgiven.json`)

- Feet still, 9 things, 12 rows at each: left out and written-then-deleted take the thing; the 4 ways of an undefined that is there take nothing (36 rows); the number takes; a wrong number and null take nothing; no grab takes nothing with `want` left out, undefined or the number.
- Feet moving in the grab's own step: 4505 trials (still, 8 ways at a walk and at a run, from a 0.45 m net round each thing), the body with a choice after its feet in 2040, with none in 2465. 18020 rows with an undefined that is there, 8160 of them where the body had a choice: nothing taken in any. 31110 other rows: as the contract.
- The two bodies (now, and a4428c60) given the same intents: the same whole state after the step in 31535 of 31535 steps with no `want`, written and deleted, the number read before the step, a wrong number, null, and no grab (0 differ). With an undefined that is there they differ in 2040 of 4505: exactly the 2040 where the body had a choice.
- After a refusal for undefined, at each of the 9 things: the grab kept given with undefined takes nothing at any of 30 steps; a fresh grab with no `want` takes the thing; a fresh grab with the number read then takes it.

The number 0 (MADE-UP order of the list, N3 first; in the map as it is number 0 is N1, which cannot be thrown):

| Intent | Took | Should take |
|---|---|---|
| grab, want left out | N3 | N3 |
| grab, want written and taken out again | N3 | N3 |
| grab, want undefined, written with the intent | nothing | nothing |
| grab, want undefined, written after (i.want = undefined) | nothing | nothing |
| grab, want undefined, as a field that is not listed (defineProperty) | nothing | nothing |
| grab, want undefined, from a number that was not there (list[99]) | nothing | nothing |
| grab, want equal to the body's choice (0) | N3 | N3 |
| grab, want wrong (another thing) (1) | nothing | nothing |
| grab, want null | nothing | nothing |
| no grab, want left out | nothing | nothing |
| no grab, want undefined | nothing | nothing |
| no grab, want equal to the body's choice (0) | nothing | nothing |

`want: -0` took number 0.

## The small case of N29 and N7 (MADE-UP place: N7 laid by hand at the printed place of VR 203's crossing, as in the lead's `tools/lib/grab-choice-check.mjs`; the drop before it is not led)

Body at 25.7, 34.55 facing east; N29 at 25.5, 34.5; N7 at 25.941261, 34.588252; hand 25.490194, 0.6, 34.498039; foot told 25.490194, 0.3, 34.498039.

**still**: feet [25.7, 34.55] to [25.7, 34.55] (0 cm); `takeable()` before the step: N29; the body's choice after its feet: N29. After the refusal for undefined: took nothing, no foot kept, N7 at [25.941261, 34.588252], N29 at [25.5, 34.5]. On the control (the body of a4428c60) the first undefined row took N29.

| Intent | Took | Should take |
|---|---|---|
| grab, want left out | N29 | N29 |
| grab, want written and taken out again | N29 | N29 |
| grab, want undefined, written with the intent | nothing | nothing |
| grab, want undefined, written after (i.want = undefined) | nothing | nothing |
| grab, want undefined, as a field that is not listed (defineProperty) | nothing | nothing |
| grab, want undefined, from a number that was not there (list[99]) | nothing | nothing |
| grab, want equal to the body's choice (28) | N29 | N29 |
| grab, want wrong (another thing) (6) | nothing | nothing |
| grab, want null | nothing | nothing |
| no grab, want left out | nothing | nothing |
| no grab, want undefined | nothing | nothing |
| no grab, want equal to the body's choice (28) | nothing | nothing |

**walk**: feet [25.7, 34.55] to [25.7333, 34.55] (3.3333 cm); `takeable()` before the step: N29; the body's choice after its feet: N7. After the refusal for undefined: took nothing, no foot kept, N7 at [25.941261, 34.588252], N29 at [25.5, 34.5]. On the control (the body of a4428c60) the first undefined row took N7.

| Intent | Took | Should take |
|---|---|---|
| grab, want left out | N7 | N7 |
| grab, want written and taken out again | N7 | N7 |
| grab, want undefined, written with the intent | nothing | nothing |
| grab, want undefined, written after (i.want = undefined) | nothing | nothing |
| grab, want undefined, as a field that is not listed (defineProperty) | nothing | nothing |
| grab, want undefined, from a number that was not there (list[99]) | nothing | nothing |
| grab, want equal to the body's choice (6) | N7 | N7 |
| grab, want wrong (another thing) (28) | nothing | nothing |
| grab, want null | nothing | nothing |
| no grab, want left out | nothing | nothing |
| no grab, want undefined | nothing | nothing |
| no grab, want equal to the body's choice (6) | nothing | nothing |

**run**: feet [25.7, 34.55] to [25.7667, 34.55] (6.6667 cm); `takeable()` before the step: N29; the body's choice after its feet: N7. After the refusal for undefined: took nothing, no foot kept, N7 at [25.941261, 34.588252], N29 at [25.5, 34.5]. On the control (the body of a4428c60) the first undefined row took N7.

| Intent | Took | Should take |
|---|---|---|
| grab, want left out | N7 | N7 |
| grab, want written and taken out again | N7 | N7 |
| grab, want undefined, written with the intent | nothing | nothing |
| grab, want undefined, written after (i.want = undefined) | nothing | nothing |
| grab, want undefined, as a field that is not listed (defineProperty) | nothing | nothing |
| grab, want undefined, from a number that was not there (list[99]) | nothing | nothing |
| grab, want equal to the body's choice (6) | N7 | N7 |
| grab, want wrong (another thing) (28) | nothing | nothing |
| grab, want null | nothing | nothing |
| no grab, want left out | nothing | nothing |
| no grab, want undefined | nothing | nothing |
| no grab, want equal to the body's choice (6) | nothing | nothing |

## What is not shown

- A headset and its source: UNKNOWN. No file of VR's is touched.
- The 2,304 places of the lead's replay: not mine to have; the lead's observer holds them.
- An inherited `want`: WORKED OUT above, not run.

## What I decided, and why

- `'want' in i`, not a list of bad values: one question, "is there a `want`", and then the same strict equality as before. Undefined then falls with null and NaN without a word of its own.
- A new small tool, not more rows in `grabwant.mjs`: Night 153's check and record stay as they were sent, and still pass on this tip.
- The short checks were run, though the lead asks for no new long suite: a line of the body changed, and the brief asks smoke and determinism of every change. No long suite was run.

## Open

- VR's side, as before: to write `want` from what the hand is offered, and to leave the field out where it has nothing to say.
- Next: R408 (still blocked: no `copyShape` on build 1e330c4c, READ), R416, R426, R429.
