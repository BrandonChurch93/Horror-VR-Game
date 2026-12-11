# Horror VR Game: Round 12 working log (quality pass on Round 11)

Started Thursday, December 10, 2026, 11:08 AM MST.

## The request (verbatim, message 20, 11:08 AM MST)

"Not bad, but these don't actually meet the quality bar. I think they all could probably use a bit more work to them. I cut you up to Max so you could spend the next few hours or however, long you need to keep iterating them until they're done, let me know once you finished"

Read as: every Round 11 picture (S22-A..D, M47-B..D, C1..C9) gets redrawn and iterated until it stands beside the Listener's four studies (L7-A..D, Round 3, which he called "really good"). Judging and retakes ARE authorised for this round (named exception to the derby one-take rule). L7-A..D and M47-A (the picked study) stay unchanged. Report once at the end.

## The bar (what the L7 set does)

- Reads as a real physical creature photographed in a studio: wet translucent skin, veins, pores, drool strands, gum lines on every tooth.
- Monstrous in neutral light; nothing costume-like.
- Soft key from above, rim light on the silhouette, mid-grey seamless, shallow depth of field on close-ups.
- Each of the four views shows something the others do not.

## Audit of Round 11 (my honest read)

- S22-A: a man in a mask and an ordinary suit. Human proportions. Not 3 m, not impossibly thin. Weakest picture.
- S22-B: clean mask look; teeth regular; little material detail.
- S22-C: reads flat and graphic; suit clean.
- S22-D: fingernails (off-design), table edge.
- M47-B and M47-C: good rendering but nearly the same picture (B's mouth is as open as C's).
- M47-D: goofy, long-necked-dinosaur read; body soft.
- C1..C3: painted, sepia, soft; hands look like gloves; C2/C3 missed the framing asked for.
- C4: body small and weak in the doorway, neck loops oddly. C5 decent. C6 flashlight covers the teeth.
- C7 good idea, low detail. C8 does not read as falling. C9 strong, claws oddly placed.

## Rubric (0-10 each; target 9, minimum 7)

1. Design: matches the locked design.
2. Brief: view/composition/action exactly as specified; zero slips.
3. Rendering: at or above the L7 set; real materials; clean anatomy; no painted or posterised look.
4. Fear.
5. Set fit: same studio look within a set; continuity between catch beats.

## Decisions and progress

### 11:20 AM MST - model test (12 calls, 0 failed)

Same brief and references on four models for S22-A, C3, C9. Contact sheets: `review/bake-*.jpg`.

- GPT Image 2.6 Sunburst: clearly the most real materials and the most frightening frames (bronze pits and tarnish, wet strings, tight framing). 1086x1448. DECISION: Sunburst is the model for every Round 12 picture.
- Nano Banana Pro: good 2K compositions, softer materials, shows studio stands. Fallback for wide scene shots.
- Nano Banana 2.1 (made Round 11): flatter. Seedream 5: darker, drifts off-design, slow.
- Slips to brief against: fingernail outlines on the Statue's fingers; Listener's nostrils drawn as brow slits that read as closed eyes; backdrop drifting warm brown instead of neutral grey.
- All new pictures portrait 3:4 (Statue and M47 sets become 2x2 like the Listener's).
- Every image call is logged in `calls.json` (batch, code, take, model, prompt file, refs, ok, verdict).

### 11:34 AM MST - stage 1 (studio sets) settled: 19 calls (14 first pass + 5 fixes), 0 failed

Winners copied to `final/` (all Sunburst, 1086x1448, portrait):

| Picture | Take | Notes | My score |
| --- | --- | --- | --- |
| S22-A whole body | t3 | edit of the model-test take: nail outlines removed, backdrop matched to the set; chair for scale | 9 |
| S22-B head, grin | t1 | first pass | 9.5 |
| S22-C head, screaming | t2 | first pass; cracks at mouth corners | 9.5 |
| S22-D the hands | t4 | redrawn: first pass t1 had seven fingers on one hand; t3 edit still wrong | 9 |
| M47-B head, searching | t1 | side view, slot mouth, pupils looking away (tiny) | 9 |
| M47-C head, screaming | t1 | front, throat visible | 9 |
| M47-D the reach | t1 | head at the lens, body behind; no more dinosaur read | 8.5 |
| M47-E from behind | t1 | NEW view (was an alternative for D); skin colour matched to M47-A by edit | 9 |

Rejected: S22-A t1 (dark blue backdrop, hard outline), t2 (nails); S22-B t2, S22-C t1, M47-B t2, M47-C t2 (fine, second best); S22-D t1 (7 fingers), t2 (club fingertips), t3, t5; M47-D t2 (became M47-E after skin edit).
M47 set is now five views: A (locked study, unchanged), B, C, D, E.

### 11:48 AM MST - stage 2 (catch frames) settled: 21 calls (18 first pass + 3 fixes), 0 failed

First pass: two takes of each of the nine frames (18 calls). Each frame was made from that creature's new studio pictures (and, for C1-C6, the museum look of Round 11's frames). Both takes of every frame were judged at full size: finger and claw counts, nostrils, cracks, suit, continuity from beat to beat.

| Frame | Take | What it shows | My score |
| --- | --- | --- | --- |
| C1 The light comes back | t2 | Statue frozen, bent over you, both hands spread at the lens, shadow up the vault, flashlight at the bottom edge | 9 |
| C2 The light dies | t1 | dim orange light, head coming down tilted, grin half open, blurred fingers at the frame edges | 9 |
| C3 The scream | t2 | point-blank: screaming face fills the frame, black strings between the needle teeth, black behind | 9.5 |
| C4 It finds your light | t1 | head stopped in front of you, neck across the room, body in the doorway with a hand on the frame | 9.5 |
| C5 Over you | t1 | looking up: head straight above, jaw dropping, bulb huge at the left, body in the room, arms spread, flashlight on the floor | 9 |
| C6 The mouth | t2 | mouth fills the frame, teeth all round, eyes in the top corners, nothing in front of the teeth | 9.5 |
| C7 Above you | t2 | upside down on the vault, three scythe claws per forelimb in the joints, tongue dripping (t1 rejected: four to five claws per forelimb) | 9 |
| C8 It drops | t3 | in the air, shadow left behind on the vault, claw scratches, grit, blurred claws past the lens | 9 |
| C9 The jaws | t1 | three-way mouth round the lens, tongue at the lens, claws at both edges | 9.5 |

Second pass (s2b, 3 calls):

- C8 t3: edit of t1. The two nostrils had come out as brow slits that read as closed eyes; changed to two tiny holes, with C9 as the reference, so C7, C8 and C9 agree.
- M47-D t3: sharpened edit of the stage 1 take. M47-D t4: fresh take of the reach, whole creature sharp, narrow slot mouth, eyes on the camera. t4 CHOSEN; the stage 1 take is kept as `cand/M47-D-t1-prev-final.png`.
- One runner cell for s2b was aborted before it saved anything: no files, nothing in `calls.json`. Whether those calls were billed is UNKNOWN. The batch was then re-run and completed.

MEASURED totals (`calls.json`): 52 image calls, 0 failed = model test 12 + stage 1 19 + stage 2 21. By model: GPT Image 2.6 Sunburst 43, Nano Banana 2.1 3, Nano Banana Pro 3, Seedream 5 3. 17 pictures kept; every file in `final/` is byte-identical to its winning take (`winners.json`, md5). Sum of call durations: 38 minutes.

Remaining slips (stated on the page): C1's hand on the right shows four digits, the fifth is cut by the frame edge. C4, C5 and C6 all have the mouth wide open, so the mouth shape changes little across M47's three beats. C5's face is tinted amber by its own bulb. The L7 studio set is from the older model and is softer than the two new sets.

Note on times: the three headings above carry the time of the last picture file written in that step (file times, MEASURED), not a guess.

### 12:00 PM MST - a fifth Statue view (S22-E), 2 calls, 0 failed

Why: while laying out the gallery it showed that M47 has five views including one from behind, and the Statue's four are all from the front. A side view gives the build the Statue's profile and the pose that matters most in play: what you see when your light catches it in the middle of a step. Made from the three new studio pictures (S22-A, S22-B, S22-D), same studio.

- S22-E t2 KEPT (my score 9): whole body from the side, frozen mid-stride, both arms reaching forward, head turned to the lens; five digits on each hand, plain fingertips, crack into the socket on the right.
- S22-E t1 rejected: equal otherwise, but the lower hand shows only four digits.

MEASURED totals now: 54 image calls, 0 failed (model test 12 + studio pictures 21 + catch frames 21). 18 pictures kept. Sunburst 45 calls.

### 12:15 PM MST - gallery, sheets, and a correction to the counts

Correction: the totals two entries up split the calls by the batch they ran in. Two retakes of M47-D (a studio picture) ran in the stage 2 fix batch, so counted by the picture each call was for, the split is model test 12 + studio pictures 23 + catch frames 19 = 54 (MEASURED, `calls.json`). `build12.py` now counts by picture code and the page footer uses those numbers. Sum of call durations: 2,368 s (39.5 minutes).

Takes per kept picture (MEASURED): S22-A 3, S22-B 2, S22-C 2, S22-D 5, S22-E 2, M47-B 2, M47-C 2, M47-D 4, M47-E 1, C1 to C7 2 each, C8 3, C9 2. M47-E's single call is an edit (skin colour matched to M47-A) of M47-D take 2, a from-behind take that did not fit the brief for D. The footer says exactly that.

Gallery (`/home/user/workspace/horror-gallery-r12`, built by `build12.py`): 23 pictures (18 new, M47-A, four L7), three sections, a label card with a star and "Not there yet" per reference set, three catch frames with stars and "Not scary enough" per creature.

- Local checks (`test12.js`, 375 / 820 / 1280 px wide): 23 pictures in the right order, no sideways scroll, no clipped text, every button at least 44 px, copy string correct, picture viewer steps through all 23. Fixed while checking: the Listener's four pictures were 32 px narrower than the rest of the page at 1280 px (old max-width); now the full column.
- Live check after publishing (`livecheck12.js`, 1280 and 375 px): 23 of 23 pictures loaded, no failed requests, star + "Not scary enough" + copy give "Horror VR Game, Round 12 picks: S22, C9, Statue catch: not scary enough", viewer opens C6 as 16 of 23 at 1086x1448.
- Sheets (`sheets12.js`): Statue 3600x3168, M47 3600x3215, Listener 3600x2868; all pictures loaded, every font face in use loaded (`fontcheck12.js`), no clipped text; read at full size.
- The gallery folder is a local git repository; there is no remote, so nothing was pushed.

### 12:21 PM MST - stage 2, third pass (s2c): C4 with the mouth at rest, 2 calls, 0 failed

Why: C4, C5 and C6 all had the mouth wide open, so M47's catch did not build the way the Statue's (grin, opening, scream) and the Listener's (hanging still, dropping, jaws) do. That was the last slip on my list that a retake could fix.

- One edit of C4 take 1, two takes (t3, t4), with M47-B as the reference for the mouth at rest: close the mouth to the narrow slot, change nothing else.
- Both takes did exactly that. Outside the lower face the picture is unchanged (MEASURED: mean difference from take 1 under 4 levels of 255; under 1.5% of those pixels changed by more than 25 levels).
- C4 t4 KEPT (my score 9.5): the teeth are easier to read and the skin round the slot has finer detail. t3 rejected: equal edit, finer teeth, smoother cheeks. The earlier C4 is kept as `cand/C4-t1-prev-final.png`.
- M47's catch now reads: C4 silent stare with the slot mouth, C5 the jaw drops above you, C6 the mouth.
- Caption and alt text of C4 rewritten to match; the footer's note about M47's mouth removed. Gallery re-tested at 375 / 820 / 1280 px and the M47 sheet re-rendered.

MEASURED totals now (`calls.json`): 56 image calls, 0 failed = model test 12 + studio pictures 23 + catch frames 21. By model: GPT Image 2.6 Sunburst 47, Nano Banana 2.1 3, Nano Banana Pro 3, Seedream 5 3. 18 pictures kept, each byte-identical to its winning take (`winners.json`).
