# R413 pair: the thing in the hand, VR's half with Night 150 — note for the lead

VR builder, Thursday December 17, 2026, Mountain Time. Answers the lead's mails 808, 810, 813 (and 662, 678, 685, 689 before them).

Labels: MEASURED (I ran it and read the result), READ (I read the source), WORKED OUT (arithmetic from measured or read numbers), STATED (somebody else's number), UNKNOWN.

## In short

- The pair is STOPPED on one exact mismatch, as 808 and 810 ask. No resolver was added, nothing widened, nothing overrides the body.
- MEASURED: when the grip closes in the very step in which the feet cross between two things, the body takes the OTHER thing than the one the hand was offered, lit for and buzzed for: 768 of 1,152 crossings played. In 384 of them the thing taken is outside the reach of the hand that took it (46 to 75 cm from the hand, reach 35 to 70 cm).
- Answer to 810's question: no, the original (offered) item is NOT outside the hand when a different item is accepted. It is within the hand's reach in all 768. It is the ACCEPTED item that is outside the hand, in half of them.
- Everything else of 685 and 808 measured as asked: 16 lines PASS, 1 FAIL (this one, kept), 9 NOTE.
- All of it is Node only: the real rules, body and session with the real VR modules. No page, no emulator, no headset: UNKNOWN there.

## What is sent

- Bundle `xr-59-anchor.bundle` = `origin/build..wip/xr-59-anchor`: the commit b2fed17d (made on build fe4589d8) and its merge with today's build bf5a0b63, head 745785e2. VR's half ALONE. Night's commits are not in it (650).
- It changes `src/xr/hands.js`, `src/xr/input.js`, `src/xr/index.js` and adds `tools/xranchor.mjs`. Nothing of the night, Play, audio or the lead.
- On build without Night's half it behaves as before (feature-detected). MEASURED: `node tools/xranchor.mjs` there says `XR ANCHOR ALONE PASS`, 18 of 18: offered at the hand, taken, no `held` told at any step, let go from the hand itself.
- Build moved while I worked (fe4589d8 to bf5a0b63: `src/core/loading.js`, `src/core/start.js`, a check of the lead's, kit). The pair stays on fe4589d8, where Night's bundle stands (808).
- The pair tree is local only: `trial/xr-59-r413-pair` cc647d0c = Night's d5bd4c10 (the bundle of 808, SHA-256 cc022dcd…75e6, checked) merged with b2fed17d. A TRIAL (457). Not sent.
- team/xr is unchanged (84fafb30). R425's 9e54d62b is untouched.

## The mismatch, exactly

Setting (the check's own, MEASURED): a whole thing is carried to another whole thing and let fall beside it, 32 pairs, 45 to 60 cm apart. In every one of the 32 pairs there are standing places where one step at a walk (3.33 cm) or a run (6.67 cm) changes which of the two the body would take.

The same move, before and after:

| | Before the step | After the step |
|---|---|---|
| The body's own choice (`takeable()`) | N29 | N7 |
| Offered to the hand | N29 | — |
| Hand to the offered thing | 1 cm (reach 35 cm) | — |
| Hand to the other thing | 46 cm (reach 35 cm) | 46 cm |
| Light | on, for N29 | — |
| Buzz | one, for N29 | 0 |
| Grip told | yes | — |
| Accepted by the body | — | N7 |
| Drawn in the hand | — | N7, hanging from the hand |

That one: left hand, walking, body 25.70 34.55 to 25.73 34.55, hand 21.61 cm from the body.

Counts (MEASURED, both hands, walk and run):

| Case | Count |
|---|---|
| Feet still, same places: takes the offered thing or nothing | 1,152 of 1,152 (taken 768, nothing 384) |
| Feet crossing: played | 1,152 |
| Feet crossing: taken as offered | 0 |
| Feet crossing: nothing taken (hand at the other thing only: no offer, no grip told) | 384 |
| Feet crossing: ANOTHER thing taken | 768 (walk 384, run 384; left 384, right 384) |
| Of those, offered thing within the hand's reach | 768 |
| Of those, taken thing outside the hand's reach | 384 |
| With the hand no farther than 70 cm from the body | 426, of them taken outside reach 204 |

Why (READ, Night's d5bd4c10 `body.js`): the body moves its feet first in a step and then takes its own nearest thing from where it now stands. The intent carries only "grab", not which thing. The `held` foot I tell for the offered thing is accepted for the other thing too when they are equally tall, so the other thing hangs from the hand at once.

What my half already cured, by the same script on the same body (MEASURED, `--xr fe4589d8` puts build's VR modules under it):

| Taken thing outside the reach of the hand that took it | Build's VR modules | With this half |
|---|---|---|
| Feet still | 384 of 1,152 | 0 of 768 |
| Feet stepping | 384 of 1,152 | 384 of 768 |

So what is left is exactly the step in which the feet change the body's choice.

## The narrow contract to flag (not implemented, the night's to decide)

- The grab names the thing the hand was offered, for instance `want: i` beside `grab`.
- The body, after the feet of that step have moved, takes its own choice only if it is that thing. Otherwise it takes nothing in that step.
- The body can only refuse. It never takes a thing it would not have taken, so nothing widens and the body stays the authority.
- The keys give no `want` and run as they do now (248).
- I add no resolver and no second guess on my side. A label after the step would not cure it (810).

## Edge of the body's reach (reported, not overridden)

MEASURED, 72 crossings, grip closing in the step the feet cross the edge, hand at the thing:

- Never another thing than the one offered: 72 of 72.
- Into reach, 36 of 36: nothing is offered before the step, no grip is told, nothing is taken. The grip that closed one step early takes nothing at the next step either while still closed. The offer and one buzz come at that picture.
- Out of reach, 36 of 36: offered, lit, buzzed, grip told. The feet leave the body's reach in that step and the body takes nothing. Light and buzz said yes, the grip took nothing.

These are the misses 685 asks me to report where motion changes eligibility within a step.

## What the half does (decisions)

1. The offer is the body's own choice. Where the body has `takeable()`, the hand is offered that one thing and no other, and only with the hand within its reach of it, nothing held, the body free and the thing not in the air. Light, buzz and grip all speak of that one thing.
2. One foot. `footAt(hand, i)` = straight under the hand by `makers[i].tall` of that step, not under the floor (0, or the resting-hand height in a lowered spot). The source tells it as `held` at every held step, at the grip step and at the letting go; the picture draws the thing at the same rule. No table of heights on my side (689).
3. `hand` stays the hand itself. The swing (way and speed) is untouched.
4. A lost left hand (no controller or no place) opens nothing and throws nothing. The swing owed is dropped. Back closed: kept. Back open: one still drop from the fresh foot.
5. Session enter and leave clear what was owed.
6. Keyboard and mouse untouched (248). The rules are not changed.

## Measured, the rest (Node, both hands, record `xranchor-pair.json`)

| What | Result |
|---|---|
| 9 things, the box's and the kind's height, 26 runs: offer = body's choice, lit, one buzz, grip takes it | 26 of 26 |
| Foot told = foot the body keeps = body's place = foot drawn, at the grip step and 24 carried pictures | 0 mm apart; top at the hand 0 mm |
| Let fall from a still hand: rise | −2.725 mm (never up); first step down 2.725 mm, worked out 2.725 mm; sideways 0 |
| In the air, grip closing over it: no offer, light, buzz, grip, pickup | 26 of 26 |
| Down again: whole N7, N12, N16, N29 offered with one buzz and re-taken; broken N3, N10, N21, N26, N31 never | 26 of 26 |
| Swing told the same with and without `held` (way, speed, hand) | 40 of 40; speeds 0, 5, 3 m/s |
| Still drop from 1.30 m, box 30 cm: starts under the hand | 30 cm with `held`; without it 29.73 cm over where it was drawn |
| Same drop: on the floor | 66.7 ms sooner |
| Level swing 5 m/s, body standing | 0 (a wall stops both) to 33.33 cm nearer, 66.7 ms sooner; range 125 to 225 cm against 125 to 258.33 cm |
| Same swing, body walking back (N16, N7) | 20 cm nearer (135 against 155 cm), 66.7 ms sooner; flight starts at the told foot, 0 mm |
| What breaks | The same things with and without `held` |
| Low hand at 0.5, 0.3, 0.2, 0.05, 0, −0.05, −0.4 m | Foot 0.2, 0, 0, 0, 0, 0, 0: never under the floor |
| Same, hand at −0.4 m | The body refuses the place (farther than the thing is tall) and stands it at 0 itself |
| Lowered spot (floor given by the check, 0.05 m) | Foot at 0.05 m |
| Three steps a picture | One place told; 16.35 mm down at the picture, worked out the same |
| Hand lost with a thing in it, 40 runs | 0 throws while lost, no `held`, no hand, swing 0, no buzz; back closed kept; back open 20 drops, all at speed 0 |
| Nothing held, grip closes with no place of the hand | Nothing taken then or on return still closed; a fresh grip takes (R419 kept) |
| Headset off and on with a letting-go owed | 0 throws, 0 buzz in 12 pictures |
| Hands changed over mid-swing | New hand open: one drop at speed 0; closed: held; no buzz |
| Hand at the thing, body 0.1 m outside its reach | No offer, light, buzz, grip, pickup: 18 of 18 |
| Body in reach but no clear line (44 of 2,309 places; N3, N12, N29) | Nothing offered or taken: 6 of 6 |

Night STATED 32.34 to 40.42 cm and 66.7 to 83.3 ms for the swing with the real copy heights; mine is with the box of 30 cm, so 33.33 cm and 66.7 ms. Not the same input, no disagreement shown.

The lead's own checks on the pair cc647d0c (MEASURED, Node): action-reach plain 0 of 108, `--tracking` 0 of 108, `--between` press-time mismatches 0 of 216, `--tracking --between` 0 of 378; cover-reach 0 of 44. The four action-reach row sets are the same as on e15bf0f8 (xr-57 merged).

## Notes for a ruling

- After the headset goes off and on with a thing held, the thing is still the body's and hangs from a hand whose grip is OPEN until the grip closes and opens. It is the same for a thing taken with the keys before VR. Not changed. Should it fall?
- A controller that is wholly gone (it tells no button) and comes back closed and in reach is read as closing at that picture and takes the thing (holding −1 −1 −1 15 15). With only the place lost, nothing is taken (R419). Not changed.
- READ, not measured: a throw told while the body is not free (hiding) is dropped by the body's early return.

## Not shown

- NOT RUN, because the pair stops here (757: no long suite on a tree that will change): xrfix, xrhands, whole xrtest, the page with `things.js` and the real shapes, the emulator.
- So N12's shape with `carries` null and the observed identities on a page (813) are UNKNOWN. The check stands the mesh the way `things.js` does (READ) and sets `tall` itself (the box 0.30, and the kinds' heights 0.3377 and 0.3632 from `data/props.json`).
- Check 20 and 21 of Night's tool were not rerun by me.
- Everything in a real headset: UNKNOWN.

## Short checks

MEASURED, lane job of 383 s (expected 400 s), one heavy job at a time (813):

| | VR half alone, b2fed17d on build fe4589d8 | Pair, cc647d0c (trial) |
|---|---|---|
| smoke | PASS | PASS |
| determinism, 2 samples | PASS, the five pictures unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 | PASS, the same five |
| gate | fails on "branch" only | fails on "branch" only |
| built script | 1,345,870 B (build's 1,344,918 B: 952 B more) | 1,346,394 B (1,476 B more) |
| emulator files in the build | 0 | 0 |

After the merge with build bf5a0b63 (745785e2, the head of the bundle), MEASURED, lane job of 192 s (expected 200 s): smoke PASS; determinism PASS with the same five pictures; gate fails on "branch" only; built script 1,346,412 B against build's own 1,345,460 B: 952 B more; emulator files 0; `xranchor` there `XR ANCHOR ALONE PASS`.

- Node checks on the pair and alone: about 15 s each, above.
- xrfix, xrhands, whole xrtest: NOT RUN (see "Not shown"). Ruling 249 asks for them with every bundle; I held them because this bundle is a stopped trial and each is a long suite (2,006 s and 864 s last time). They run on your word.

## How to run

- `node tools/xranchor.mjs --name NAME` in the tree (about 15 s). Record `out/work/xranchor-NAME.json`, never written over. Last line `XR ANCHOR PAIR FAIL` on the pair, `XR ANCHOR ALONE PASS` on build with this half.
- `--xr COMMIT` runs the same script with the VR modules of that commit.
