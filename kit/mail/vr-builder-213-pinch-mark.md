# R425, lead 829: a mark for a cloth pinch at the accepted point (design only)

VR builder, written 7:04 AM Mountain Time, Thursday December 17, 2026. No code, no branch, no run, no suite. READ: `src/xr/way.js` and `src/xr/hands.js` at 978a6995, and `way.js` at 3dc76879 (the squeeze candidate of VR 211). The lead's numbers below are the lead's (MEASURED by the lead on the joined game, mail 829); I have not measured them.

## What is there now (READ)

- The hem is taken where the hand closes within `way.grip` (140 mm) of the hem's point. The stroke starts where that hand is along the hem's way (`from`, set at the take and at no other step). The bar is drawn on the hem, the glove at the real hand, "the gap between them as it was at the squeeze" (way.js, the R425 note).
- So the picture at an accepted close is: the glove in the cloth, the bar 50 to 104 mm away (the lead: 96.800 to 104.419 mm left, 49.997 to 50.106 mm right). Nothing in the picture says "this hand has the cloth here". The bar only changes colour (grey, amber when near or held, green when done).

## What I would mark, and where

One small mark ON THE CLOTH at the accepted point, which then rides with the cloth.

1. Its place at the take: the same point the stroke starts from (the hand at the step; with 3dc76879 the squeeze's place where that one is credited), laid on the cloth's sheet: along the hem's way and up as the hand is, with the part across the sheet dropped. One source for the stroke's start and for the mark, so the two cannot disagree.
2. While the hem is held: the mark moves by exactly what the hem moves (`d` now less `d` at the take). The bar stays on the hem. The gap between mark and bar stays what it was at the take, so the eye reads one piece of cloth held at the mark, with its hem beside it.
3. Let go: the mark goes out. A new hold makes a new mark at the new place; nothing of an earlier one is kept.
4. Its look: the bar's own family (amber while held, green when the one `use` is made), small: a flat upright lozenge or a short tick, between the bar's two sizes (the bar is 35 mm thick and 240 mm long). The size is a first value and a choice, not a measurement. Optional: one thin drawn line from the mark to the bar along the hem's way, the length of the gap, as a fold of the cloth. It is a picture only.

What it is not: the bar is not moved to the hand; the mark is not a grip (nothing is taken at it, `way.step`, the reach, the stroke, `from`, `grips()` and who takes the hem are untouched); the glove is not changed.

## Other ways, and why not first

| Way | Says "taken" | Says "here" | Cost or risk |
|---|---|---|---|
| The mark on the cloth (above) | yes | yes | one small shape in way.js; must not sink into or flicker with the night's cloth (see open points) |
| The bar alone (as now, or a brighter flash at the take) | yes | no: the bar is 50 to 104 mm from the hand | none; does not answer the gap |
| The glove shows a pinch (a fold of cloth between its fingers) | yes | yes, by construction | changes the glove and what xrhands reads of it: a long suite; the lead's 826 said no change to the glove |
| One short buzz in that hand at the step the hem is taken (hands.js already has one buzz, for a thing in reach) | yes | in the hand, not in the picture | nothing drawn; in the emulator only "asked" and "given" can be counted, whether it is felt is UNKNOWN until Brandon plays. Could be added to the mark later, not in its place |

## What a later check could prove without a headset (WORKED OUT, not run)

- At the picture of the take: the mark is at the glove's grip point along the hem's way (0 within the arithmetic) and at the hand's height; across the sheet it is the stated clearance and no more.
- In every picture of the existing runs (xrpull, and xrsqueeze if that candidate is taken) the game, the hem, the bar's place and the requests are told the same as before: all runs "the same", 199, 200 and 201 mm included.
- The gap mark to bar is the same number through the whole stroke; the mark is out when nothing is held, at any spot whose cloth is not the night's, with the way in off, and in capture mode (nothing in `src/xr/` runs there).
- A thing carried (the trigger takes the hem): the mark at the hand at that step.

## Open points for the lead

1. Night's marker clearance: I have not seen its numbers. How far in front of the cloth, on the player's side, may the mark stand? I would put it there, not draw it through the cloth.
2. Only the hem the night draws (H19 from outside), or every edge that is moved? I would start with H19 only.
3. Let go: out at once (my choice), or back with the hem?
4. Off-centre contact stays the separate open question; this mark does not touch reach or geometry.
5. UNKNOWN until a real headset: whether so small a mark is seen in the dark with the flashlight in the other hand, and whether it reads as cloth held.
