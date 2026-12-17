# R413 · the grip already closed at the start of a session · a TRIAL (the lead's mail 839)

VR builder, Dec 17, written 9:09 AM Mountain Time. Work from about 8:53 AM to 9:09 AM (expected 75 minutes).
Labels: MEASURED (run here), READ (in the code), WORKED OUT, UNKNOWN. Everything is Node: scripted controllers, no browser, no picture, no sound, no headset, no title, no long run. Nothing is merged; team/xr is unchanged at 84fafb30.

## What is sent

- Branch `wip/xr-67-session-start`, one commit, 4c260d1ebfa9ee24834cb19a3a30d9c37a54795b, on be5bfd53 alone (not on R405, not on R425).
- Bundle `xr-67-session-start.bundle`: 13,894 B, SHA-256 ee360986428ee65dfd83cf9dcbb9f054b2b323a9dd4892c52a2ae19a678a971d, `be5bfd53..wip/xr-67-session-start`, verified ("is okay"; it needs be5bfd53).
- Built script: +0 B (1,345,641 B at be5bfd53 and at 4c260d1e; the two files differ, the length does not). MEASURED.
- Two files changed: `src/xr/input.js` (+10 −3 lines, of which two are code) and the new `tools/xrenter.mjs` (299 lines).

## The change (READ)

One start value, written at two places in `src/xr/input.js`: `armed` starts false at its declaration and in `reset()`.
`reset()` has one caller, `src/xr/index.js` line 121, the session's 'enter'. Nothing else is changed: the line that reads the grip is as it was
(`if (!L) { if (there) { armed = false; … } } else { there = true; if (!grab) armed = true; }`; L is the gamepad of the hand that uses).

What follows from it, by the code that be5bfd53 already has: a closing edge takes a thing only with `fresh.take` (= `armed` at that picture), a piece only with `closed && take`, an edge of a hiding spot only with `fresh: full || armed`. So a grip that is closed at the session's first picture, or when its controller is first there, takes nothing until it has been seen open from a controller that is there, and has closed after that. A grip open at the first picture is armed at that picture: no delay.

## The check: tools/xrenter.mjs

It plays pictures of the controllers into the real `src/xr` input, hands, fix, way and source, the real body and a real night, as xrgone and xrback do. 2,110 runs, about 9 seconds.

- Targets: every thing that can be taken up (9, seed 1), every hiding spot (23; H19 in seed 3, H21 in seed 2), the pieces J2, J4, J7 (seeds 5, 1, 4). Each with both hand settings (the hand that uses is the left, then the right): 18, 46 and 6 runs a line.
- Three ways a session begins: **cold** (nothing read before; the body has had 3 steps); **again, open** (a session before, left, entered again; way.js's own memory of the grip LOW); **again, closed** (the session before ended with the grip closed in the air: that memory HIGH).
- Limits: no step of the flat game is made between the two sessions; a cold entry with a thing taken up on the keys before is not run.

## Controls first (MEASURED; the same with the modules before and after: 14 of 14 control lines pass in both)

| control | things | edges | pieces |
|---|---|---|---|
| grip open at the first picture, closed at the second: taken at that step (cold; again, open; again, closed) | 18 of 18 each | 46 of 46 each | 6 of 6 each |
| no controller for 5 pictures, then there open, then closed: taken at that step (the three entries) | 18 of 18 each | 46 of 46 each | 6 of 6 each |
| one session, the controller there all the time, an ordinary close at the piece | | | 6 of 6 |

## The old squeeze (MEASURED)

"Old squeeze quiet": nothing taken and the game told nothing while the grip stays closed for more than one rules step. "Opening quiet": nothing at its opening (2 pictures). "New close": the next close takes, at that step.

| run (each for cold; again, open; again, closed) | before, be5bfd53 | after, 4c260d1e |
|---|---|---|
| thing, closed at the first picture | taken by the old squeeze at its first picture, 18 of 18 | quiet 18 of 18, opening quiet 18 of 18, new close takes 18 of 18 |
| thing, no controller for 5 pictures (level closed), then there closed | taken 18 of 18 | 18, 18, 18 of 18 |
| thing, no controller for 5 pictures (level OPEN: not an open sample), then there closed | taken 18 of 18 | 18, 18, 18 of 18 |
| thing, closed 3 pictures, ONE open picture, closed | taken by the old one 18 of 18 | quiet 18 of 18, new close takes 18 of 18 |
| thing, old squeeze and its opening both before the first body step | taken at that step with the grip already open, let go at the next, 18 of 18 | nothing, 18 of 18 |
| edge and piece, the same two pictures before the first body step | nothing, 46 of 46 and 6 of 6 | the same |
| edge, closed at the first picture | taken 46 of 46 (cold; again, open); 0 of 46 (again, closed, see "told" 2) | quiet 46, opening quiet 46, new close takes 46 of 46 |
| edge, no controller for 5 pictures (level closed or open), then there closed | taken 46 of 46; after it the opening quiet in 30 of 46 and the new close takes in 40 of 46 | 46, 46, 46 of 46 |
| edge, closed, one open picture, closed | taken by the old one 46 of 46 (cold; again, open) | quiet 46 of 46, new close takes 46 of 46 |
| piece, closed at the first picture; no controller then closed (both levels) | taken 6 of 6 | 6, 6, 6 of 6 |
| piece, closed, one open picture, closed | taken by the old one 6 of 6 | quiet 6 of 6, new close takes 6 of 6 |

The whole report: before 22 of 59 lines fail (all of them the old squeeze taken; no control fails); after 59 of 59 pass. Picture by picture, 1,272 runs tell the game the same before and after and 838 differ; every run that differs has the grip closed at the first picture or first there closed.

## A thing really in the hand (MEASURED; the same before and after, picture by picture)

The thing is taken by an ordinary close in the first session, then the session is left and entered again.

- Still held, not let go, not taken a second time, and let go at the explicit opening (mail 817), 18 of 18 in each of: the new pad closed, then opened; closed for one picture, then opened; open, then closed, then opened; no controller, then there closed, then opened; no controller, then there open, then closed, then opened.
- No stale swing: the hand swung at 3.6 m/s in the session before and is still in this one: the thing let go falls with speed 0, 18 of 18 in each of the five.
- A swing made in this session is used: 3.60 m/s, 18 of 18.
- A thing carried into the second session with the grip never seen open, the trigger at the edge: the edge is taken, 46 of 46.

READ, not run: with an initially open new pad the body still holds the thing (the body's own state; the level alone lets nothing go, only an opening edge after a close seen in this session). The five runs above include that case and it held.

## Not changed (MEASURED where a run exists)

- The older checks, with the modules before and after: xrgone 12 of 12 both, xrback 22 of 22 both, xrnear 7 of 7 both (its record is byte-identical; each of its runs begins with two open pictures). What differs is only what those tools already told as notes about the session start: xrgone's four notes go from taken in 18 of 18 to 0 of 18 (72 runs), xrback's one note from the edge taken in 46 of 46 to 0 of 46 (46 runs).
- The headset's own menu, the hands changed over, the wheel's other hand, the trigger, the keys, the curtain: no line of theirs is edited (READ: the diff is two values).
- Hands changed over to a pad that is already closed, after a first picture open: taken at the change-over in 18 of 18, before and after alike (told, not asked: it is the change-over's own closing edge).
- The wheel's other hand closed on the rim at the session's first picture: it takes the rim, 6 of 6, before and after alike (told, not asked).
- Keys and mouse: `src/game/input.js` is not mine and is not touched.

## Told, kept for your ruling: no extra fix made

1. **Old squeeze, an opening and a new close, all three at pictures before one body step** (things): nothing before the step; at the step the thing is taken (rightly: the grip was seen open); at the NEXT step it is let go, with the grip still closed. 18 of 18, cold and both re-entries, before and after alike. WORKED OUT: the opening and the closing are both remembered until the step and their order is lost. It needs two pictures in a row with no body step. UNKNOWN whether a headset gives that at the start of a session; not measured in a browser.
2. **way.js keeps its own memory of the grip across sessions** (`was`, not cleared by `hide()`; READ). After a session that ended with the grip closed: a NEW squeeze made at pictures before the first body step is not seen as a closing by the edge, 0 of 46, before and after alike. Once a step has seen the grip open, the next close takes (46 of 46). The same memory is why, before this trial, the old squeeze took no edge in "again, closed" (0 of 46) while it took things and pieces.
3. Closed at the first picture, then the headset's menu for 5 pictures, then read again closed: before, the thing was taken at the first picture (18 of 18); after, nothing (18 of 18). The menu's own lines are not edited; the difference is the first picture.
4. Closed at the first picture, then hands changed over to a pad that is also closed: after, nothing is taken at the change-over (0 of 18: the level never fell, so there is no closing edge). Before, the old squeeze had taken the thing already.
5. READ, not run: a gamepad that is there but gives no pose, its grip open, counts as an open sample ("wholly gone" means no gamepad, as in mail 817).
6. The declaration's value is used only where `reset()` was never called (the tools' "cold" runs); in the game `reset()` runs at 'enter' (READ).

## Ordinary short bundle checks on 4c260d1e (MEASURED, lane job n19, 190 s)

- smoke PASS; determinism PASS with 2 samples, the five pictures unchanged (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520).
- gate: one line fails, "branch". Free disk passed at 2.0 GB, which is the line's edge.
- build: script 1,345,641 B, no emulator file in it.
- Not run: xrtest, xrfix, xrhands, any title or browser run.

## Records

Kept uncompressed in `out/work/wt11/out/work/`: `xrenter-before-be5bfd53.json`, `xrenter-after-4c260d1e.json`, `xrgone-m839-*.json`, `xrback-m839-*.json`, and the texts in `m839/`.

| attached | bytes | SHA-256 |
|---|---|---|
| xrenter-before-be5bfd53.txt (the Node before report, uncompressed) | 34,564 | 9fdbbf96cb97f66e9c7b97525f5ab9c30a5eab8b2e6db1e450f56da359cfd0fd |
| xrenter-after-4c260d1e.txt | 27,293 | 38ff8c299fab1204dad23623b5e641d683f16703d6a1bd0b59fabd5849b9e1f4 |
| xrenter-compare.txt | 15,429 | 78e2ae057cd6f5e33634b3ff45139aedcfc2dc523c07ca4ef22bb282dc9b0865 |
| older-checks-before-after.txt (xrgone, xrback, xrnear) | 35,027 | 4cc7a8de65d00a345103abb7838958fa1f19b10e9c32b9d6c7826ae140fe2ea2 |
| xrenter-before-be5bfd53.json.gz (mail 833: gzip, lossless; checked by unpacking) | 111,446 | 16ceae6149446bfb4f417cb66319d4f77ae49fc7f7b7f36b39e2476bd1825b14 |
| its original, xrenter-before-be5bfd53.json | 8,779,443 | 3de649a40d47fe34abf29f28cdff6fe3e368af6a53ae3cded37d3db5408149e5 |
| xrenter-after-4c260d1e.json.gz | 111,476 | 09b992414d939c440e2657b73c69d4e33abbb250992863e3dddf93c272aed27f |
| its original, xrenter-after-4c260d1e.json | 8,811,408 | 7206f67234146eded24aa26867d85e8c3fff1d89235eb82f6edf35cd86a57f02 |

## UNKNOWN

Everything felt in a real headset: whether a player notices that a hand closed at the start takes nothing until it opens; how many pictures a headset gives before the first body step.
