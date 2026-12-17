# R413: the hand says which thing it was offered (`want`). Isolated trial and temporary pair (lead mail 852)

VR builder, Dec 17, 2026, Mountain Time. Node only, scripted controllers, no browser picture, no headset. Labels: MEASURED, READ, WORKED OUT, STATED, UNKNOWN, TRIAL.

## What was made

- Branch `wip/xr-69-want` on the anchor line 745785e2 alone (TRIAL, isolated, not for build):
  - 779dc5f6121c28402c7a4d6b2afed279a544e038: `src/xr/input.js`, 8 lines (one of code). At the step the source tells a grab it also says `want`: the number of the thing the hand was offered where it closed (`hands.offered(closedAt)`, the same question the grab itself is asked). With no grab the intent has no `want` field at all. Nothing picks a thing, nothing changes the body's choice.
  - d23a5bc35d7695cb8b78a0123bef49eaae22e627: `tools/xrwant.mjs`, the check (tools only). `tools/xranchor.mjs` is left as sent.
- Bundle `xr-69-want.bundle`: 745785e2..wip/xr-69-want, 14,834 B, sha256 146c136f4dcd627df6bbb04eba7310e28bc231a57120a0fb667edeb4ac63886d, verifies, needs 745785e2.
- Temporary pair, local only, never sent as a merge: `trial/xr-69-r413-pair` b3b05142a07ff41e76355738fed9104925c74870 = Night 156 (20a73a5e on a4428c60) with `wip/xr-69-want` merged in. MEASURED with `git diff`: the night's files (src/game, src/sim, src/creatures, config, src/main.js) and Play's are exactly as Night sent; src/xr and the two tools are exactly as on the trial tip. No dependency was missing; nothing was spliced from another trial.

To make the pair again: fetch the bundle, check out 20a73a5e, `git merge wip/xr-69-want`, then
`node tools/xrwant.mjs --name A` and `node tools/xrwant.mjs --name B --xr=745785e27e8212d7623779eff04f4f34eebd5f27` (the omitted path).

## What the check plays

Every crossing is its own night: one thing is carried to another and let fall beside it anew, and no foot is put back (lead mail 848). MEASURED: 5,376 nights, 32 pairs, 45 to 60 cm apart, the two things lying in the same places every time (5,376 of 5,376).

- Places: for each pair, the 3 nearest places at a walk and at a run where one step of the feet (3.33 cm, 6.67 cm) changes the body's choice from one thing to the other. Both ways occur: the offered thing was the one carried there in 452 refusals, the one that lay there in 316. STATED: this is how I read "both movement orders"; with the grip closing in the step itself and at a picture before it (queued).
- Hands: left and right. Hand at the offered thing only, in reach of both, at the other thing only (decoy).
- After the crossing step: 5 steps closed, 2 open, a fresh grip, 1 closed.
- Also: a grip closed between two steps (queued), the hand with no place at the step (lost), a grip closed away from both and carried there closed (stale), the feet stepping back with the grip kept closed.

## MEASURED on the pair b3b05142 (ordinary path): 16 PASS, 0 FAIL, 2 NOTE

| Question | Result |
| --- | --- |
| A thing's number is its place in the body's list, from 0 | 33 of 33 makers |
| Feet still at each of the 9 things, both hands: grab once, `want` = the number offered, that thing taken | 18 of 18 (N3 2, N7 6, N10 9, N12 11, N16 15, N21 20, N26 25, N29 28, N31 30) |
| What the source sends, all 47,616 steps | a grab at 4,216 steps, a `want` at those 4,216 and no other; always the number offered before the step; faults 0 |
| Feet still at the crossing places (1,152) | taken as offered 768, nothing 384 (decoy), another 0 |
| Grip closing in the crossing step (1,152) | another thing taken 0; refused 768; no grab told 384 (decoy) |
| Refused, by hand and pace | left 384, right 384; walk 384, run 384; hand at the offered thing only 384, in reach of both 384 |
| Every refusal is the body's | 768 of 768: number sent = thing offered, body's choice after its feet = the other thing, both things lie where they lay |
| After a refusal, grip kept closed 5 steps | no grab, no `want`, nothing taken: 768 of 768; buzzes 0 |
| Then opened, 2 steps | no throw told, nothing held: 768 of 768 |
| Then a fresh grip, feet where they came to | takes what it is offered then, with that number, or nothing: 768 of 768 (the other thing 336, nothing 336, the first thing 96) |
| Queued grip (768) | number sent = thing offered where it closed; refused 768, another 0, nothing later |
| Hand lost at the step (768) | no grab, no `want`, nothing; nothing when seen again closed |
| Stale grip carried closed (768) | no grab, no `want`, nothing |
| Feet step back, grip kept closed (768) | nothing taken after: 768 of 768 (no late retry) |
| Decoy: hand at the other thing only (768) | nothing offered, no grab, no `want`, nothing taken |
| Buzzes | 3,664, every one at a picture where the hand newly came within reach; none at or after a refused step. 360 of the 768 refusals had a buzz before the step (the same count as in lead mail 847) |

Feet still and a thing taken (768): held through the 5 closed steps 768; on opening one throw told and nothing held 768.

### The N29/N7 witness (body 25.70, 34.55; hand 25.490194, 0.6, 34.498039: 1 cm from N29, 46 cm from N7, reach 35 cm)

| Hand | Feet | Body after | Offered | Sent | Body's choice after feet | Taken | Later (5 closed, 2 open, fresh, closed) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| left, right | still | 25.70, 34.55 | N29 | grab, want 28 | N29 | N29 | held 5, let go on opening, then nothing |
| left, right | walk east | 25.733333, 34.55 | N29 | grab, want 28 | N7 | nothing | nothing at all 9; no grab again |
| left, right | run east | 25.766667, 34.55 | N29 | grab, want 28 | N7 | nothing | nothing at all 9 |
| left, right | run, diagonal | 25.74714, 34.50286 | N29 | grab, want 28 | N7 | nothing | nothing at all 9 |

Buzzes in every witness row: 0 before, at and after. After the refused step the hand is not lit (N7 is out of its reach).

## MEASURED, the omitted path (same pair, src/xr of 745785e2: no `want`): 11 PASS, 5 FAIL

- `want` left out at all 4,376 grabs.
- Crossing step: another thing than the one offered taken in 768 of 1,152 (as before). Queued: another in 768 of 768.
- Witness, walk and run, both hands: offered N29, took N7.
- The five fails are the control: the first asks for a number, which this path never sends; the others are the substitution itself.

## MEASURED, the earlier check as sent (`tools/xranchor.mjs`)

- On the pair: 17 PASS, 0 FAIL, 9 NOTE. Crossings: 1,152 of 1,152.
- Omitted: 16 PASS, 1 FAIL: 768 of 1,152 take the other thing.
- On the trial tip alone (no night's half): PASS, 18 of 18. `xrwant` there stops with exit 2 and says it needs the night's half.

## The other checks (lane n21, 383 s)

- Trial tip alone: smoke PASS, determinism PASS (the five pictures unchanged), gate fails on "branch" only. Script 1,346,431 B against 1,346,412 B on 745785e2: the bundle adds 19 B.
- The pair: smoke PASS, determinism PASS (the same five), gate "branch" only. Script 1,346,986 B; Night's tip alone 1,346,015 B.

## Two things found on the way

1. READ and MEASURED, the night's own rule, nothing of the hand's: in a body step the bump comes after the grab (`src/game/body.js`, lines 213 and 253). In 96 of the 768 refusals the feet of that same step knock the other thing over and it breaks (N21, or N3: kinds that shatter). The step refuses first, correctly; after it the body says the first thing again, and a fresh grip takes it (the 96 above). In another 96 it is the offered thing that breaks at the refused step.
2. MEASURED, harness only: the first run died for memory at 2 GB. Each night stayed in memory (0.58 MB) because the buzz's answer is a promise (`src/xr/hands.js`, line 177) and a loop that never gives way never hears it. The check now gives way between two nights; memory is flat (129 to 168 MB). `tools/xranchor.mjs` as sent has the same habit and stayed under the limit. A page hears its promises every picture, so this is not the game.

## What this does not show

- UNKNOWN: anything felt. A refusal means the hand closed on a lit thing and took nothing; the player must open and close again. How often a real hand meets that is UNKNOWN: these are controlled steps, not headset frequency.
- Not played: a crossing made by a real step of the head instead of the stick; a snap or smooth turn in the crossing step; things on tables; more than two things in reach.
- Not run: whole xrtest, xrfix, xrhands (standing ruling 249). Night's own wantgiven, grabwant and handanchor were not run on the pair: they write records Night keeps in git, and the lead has verified them.
- Keys and mouse: READ, they send no `want` field, so Night's body treats them as before.
- The 4c260d1e start and loss check is not in this line (lead mail 859).

## Records

Sent as .gz (lead mail 833); originals kept uncompressed in `out/work/wt10/out/work/`.

| File | Original bytes | Original sha256 |
| --- | --- | --- |
| xrwant-m852-pair.json | 15,966,616 | f6511f57f07770e9873b0ecfd686d9ded61e193bb90644e0912104617f489a8d |
| xrwant-m852-omitted.json (the control) | 16,270,667 | 2b2726d81732230976d8746c924da9055540b70c1fa24d0d99a84ec579fcd009 |
| xranchor-m852-pair.json | 2,026,096 | 1c9787936f839fd88b9dd88d86521b218e9a2017af11510e441976063558298e |
| xranchor-m852-omitted.json | 2,058,071 | 1af301fbc419ace0a6ce1e8a85feb5c2c74d2e6f820e6c682c0b3f58d9500488 |

The four texts are the printed lines of each run.

Housekeeping: free disk had fallen to 2,054 MB (the gate wants more than 2 GiB). I removed my own scratch of Dec 13, five bare repos in /tmp (1.3 GB; every ref in them is in the main repo). Free now about 3.3 GB.

## What waits on whom

- Lead: whether this `want` line goes forward with Night 156, and when; the trial stays isolated until then.
- Night: nothing new from this. The bump-after-grab order is told above for information only.
- Me: 844, then 855, 857 with 858, 859, in that order, as proposals only.
- Brandon's headset: everything felt.
