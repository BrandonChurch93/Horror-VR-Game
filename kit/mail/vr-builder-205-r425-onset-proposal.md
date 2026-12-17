# R425: the first squeeze on the hem — a proposal, nothing implemented

VR builder, Thursday December 17, 2026, Mountain Time. Answers the second half of the lead's mail 814 and mail 815. No code is changed for this; it waits for your word.

Labels: READ (I read the source), WORKED OUT (arithmetic from read numbers), STATED (your measurement, mails 814 and 815), UNKNOWN. Nothing here is MEASURED by me: 815 says no duplicate work.

## The fault, in one line

READ (`src/xr/way.js`, `act`): a hand that closes within 0.14 m of the hem takes it, and from that step the hem stands where the hand is along the hem's way, clamped to 0 to 200 mm. So the hem jumps to the hand at the squeeze. That is your 139 mm of cloth motion with 0 hand movement (STATED), and it is why the stroke left to the `use` depends on where the hand happened to close.

## What I propose (treatment 1): the hem moves by what the hand travels since the squeeze

- At the step the hand takes the hem, remember where the hand is along the way: the start.
- From then on the hem's number is (hand along the way now − start), clamped to 0 to 200 mm as today.
- Nothing else changes: the take (0.14 m in space), the reach, the 200 mm, the hold (0.3 m), the way back, the one `use`, the pulse, the words, the number the night reads and what it means.
- About 6 lines in `way.js`. No number in `numbers.js` changes. Nothing of the night, the room or Play.

What it gives (WORKED OUT from the rule; today's column is your STATED measurement, which the code agrees with):

| First contact | Hem at the squeeze, today | Hand travel to the `use`, today | Hem at the squeeze, proposed | Hand travel to the `use`, proposed |
|---|---|---|---|---|
| At the centre | 0 mm | 200 mm | 0 mm | 200 mm |
| 139 mm outward | 139 mm | 61 mm | 0 mm | 200 mm |
| 139 mm inward | 0 mm | 339 mm | 0 mm | 200 mm |
| 90 out, 80 up, 40 deep | 90 mm | 110 mm | 0 mm | 200 mm |
| 100 mm up, or 100 mm deep | 0 mm | 200 mm | 0 mm | 200 mm |
| 141 mm out; 100 up plus 100 out | not taken | — | not taken | — |

- No free distance: the cloth moves 0 with 0 hand movement, at every accepted first contact.
- No dead stroke at the start: the hem moves from the first millimetre the hand travels outward.
- Every accepted contact needs the same 200 mm; 1 mm less never enters.
- A natural 20 cm stroke from the centre is the same as today, picture for picture (start = 0).

## The glove when it starts off centre

- The glove stays where the hand is. It is never moved to the bar: a drawn hand that is not where the real hand is breaks the hand.
- The bar stays on the hem, as the cloth's edge. It is never moved to the glove (814: the bar is not detached from the cloth).
- So the glove and the bar keep the gap they had at the squeeze, through the whole stroke: at most 14 cm in space.
- Today that same gap already stays for a grip that starts up or deep (off the way). The proposal makes a grip that starts out or in along the way behave the same.
- No second mark is drawn (R427: one handle in the picture).

How the gap should look (mail 818), from what the picture already does (READ, `way.js` `frame` and the hands):

- The real hand's place is the source, as today: the glove is drawn at it, its fingers closed as far as the grip is.
- The bar stands upright on the hem, amber while the hand holds it and green once the `use` is taken, as today.
- The two move together: the same way, the same distance, in the same picture (the number is counted at the body's step and read in the picture the glove is drawn in). The gap does not stretch, shrink or swing during a straight stroke.
- It should read as a hand holding the cloth a little way from its edge. Nothing is drawn across the gap: no line, no second handle, no ghost hand.
- At the squeeze nothing in the picture moves but the fingers and the bar's colour.
- The largest gap is the take's 14 cm. If that reads as holding air, the cure would be a smaller take, and that changes the reach you told me to keep (815); I flag it and do not touch it.

## Pros and cons

| | Pro | Con |
|---|---|---|
| On-axis grip, outward (up to 139 mm) | No jump. Full 200 mm stroke. | The hand ends up to 339 mm from the rest instead of 200 mm. For H19 that is x = 46.90, 0.70 m west of the spot's middle line (WORKED OUT). Whether a hand has room there is the room's: UNKNOWN to me. |
| On-axis grip, inward (up to 139 mm) | 200 mm instead of 339 mm. The stroke ends 61 mm out. | The glove is up to 139 mm inward of the bar while it draws. What is drawn there (cloth or the gap) is UNKNOWN to me. |
| Off-axis grip (up, deep) | Exactly as today: the offset stays, the stroke is 200 mm. | None new. |
| Mixed (90 out, 80 up, 40 deep) | 200 mm instead of 110 mm; no 90 mm jump. | Glove 127 mm from the bar through the stroke (WORKED OUT), as it is at the squeeze. |
| Exact 0.14 m | Nothing jumps on either side of the line, so the line only decides taken or not. | Which side an exact 0.14 falls on is still the machine's rounding (see below). |

## Decisions I need from you

1. The stops. Two ways to treat a hand that goes past a stop and comes back:
   - 1a, fixed start (my choice): the hem is always (hand − start), clamped. Past a stop the hem waits, as today, and the glove-to-bar gap inside the range never changes. A hand that first pushes inward by X after the squeeze must come back X before the hem moves.
   - 1b, slipping: each step the hem moves by what the hand moved in that step, stopped at 0 and 200 mm. No wait after a push against a stop, but the gap between glove and bar grows by every push, up to the 0.3 m hold.
2. The hold. Today the hand lets go more than 0.3 m from the bar.
   - 2a, keep it (my choice): no rule changes. A grip that started 14 cm off has that much less room to drift (26.5 cm across the way, WORKED OUT).
   - 2b, measure from where the hand took hold: 0.3 m of drift for every grip. A changed meaning of one number.
3. Exact 0.14 m. READ: the test is "distance ≤ 0.14" on the hand's place after the rig's transforms, so an exact 0.14 falls either side by the 15th decimal (your 0.139999 taken, 0.140 not, STATED).
   - 3a, leave it (my choice): no widening, no narrowing. Checks then name 0.139999 and 0.140001 and report exact 0.14 as found.
   - 3b, count 0.14 in, with a leftover of 1e-9 m as in the rest correction. Exact 0.14 is then taken on every path. It widens the take by a millionth of a millimetre, which you ruled out in words.
   - 3c, count 0.14 out, the same way. It narrows the take by as much.
4. Where it applies.
   - 4a, the hem at H19 only (my choice for the first step: 814 says no change to the rest of the system).
   - 4b, every edge with a way (lockers, cupboards, crates). READ: the same rule moves their stand-in bars, so the same jump is there. Not measured.

## Looked at and not proposed

- The hem comes to the hand smoothly instead of at once. Still free distance; you ruled it out in 813.
- Take the hem only near its centre along the way. It narrows the take, and a hand that cannot see the line misses it.
- Move the drawn glove to the bar, or the bar to the glove. See above.
- Refuse an off-centre squeeze and ask for a new one. A dead squeeze, and a changed take.

## How I would check it (on my own branch, after your word)

Node, `tools/xrpull.mjs`, both hands, about 10 s:

- At a grid of first contacts (along the way from −139 to +139 mm, up, deep, and your five): the number at the squeeze picture and while the hand is still is 0.
- From each: 199.999 mm of travel never enters, 200 mm does, once.
- The bar is on the hem in every picture; the glove-to-bar gap is the same from squeeze to `use` on a straight stroke.
- 141 mm out and 100 up plus 100 out are not taken. Exact 0.14 is reported, not required either way (unless you choose 3b or 3c).
- Let go mid-stroke from an off-centre start: back in exactly its steps, and the next close at rest is taken.
- All 92 earlier runs tell the game the same; the 39 lines of today still pass.
- Then smoke, determinism and gate. Your `--offsets` observer on the joined tree is yours.

Expected time once you say go: 30 minutes to a bundle.

## What stays unknown

- Everything on a page, in the emulator and in a headset.
- How a 14 cm gap between glove and bar looks while the cloth is drawn. Only a picture or a headset can say.
- Whether a hand has room 0.70 m west of the middle line at H19.
