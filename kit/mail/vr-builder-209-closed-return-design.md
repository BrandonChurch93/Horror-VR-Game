# VR builder · mail 825 · no hide and no repair from a grip that comes back closed · brief design only

No patch, no branch, no run. Independent of the pickup branch (02a9d63b) and of the curtain (978a6995): it needs neither and changes neither.

Labels: MEASURED = printed by a check I ran (xrgone on 02a9d63b, VR 207; the same with build's modules). READ = read in the source of build 8a5dd916. WORKED OUT = reasoning on those. UNKNOWN = nobody has measured it.

## What happens today

- MEASURED: the hand at a hiding edge, the controller wholly gone for 5 pictures, back with its grip closed. The edge is taken in 42 of 46 runs. The body starts getting in, with no new squeeze, in 6: H2, H9 and H16, both hands.
- MEASURED: the hand at the handset of J2, same script: the handset is taken (takes 0 to 1, held), both hands. Whether the repair then goes on to its end by itself was not measured.
- J7: no result. In my setup the hand was 45 mm from the handle and a plain open and close did not take it either, so that run says nothing about J7 in either direction.
- Why, READ: with no controller the source tells `way.js` and `fix.js` an open grip. The closed return then looks like a squeeze to both: `way.js` compares the grip step to step, and `input.js` sets `fresh.closed`, which `fix.js` takes a piece on. H2, H9 and H16 are open edges with no way to draw, so being taken is the whole `use`.

## The rule

A grip that has not been **seen open since its controller was last wholly gone** starts no new hold: it takes no hiding edge and no piece of a fault. Seen open once, at one picture, it is an ordinary grip again, and its next close takes as today.

"Wholly gone" is what was measured: no gamepad for that hand at a picture, after it had been read since the last reset. A lost place with the buttons still told is not a loss, as now.

## Where (all in my files)

- `src/xr/input.js`: one fact a hand, kept at every picture: seen open since last gone. About 8 lines.
- The source's step in `input.js`, two places only: the `closed` it gives `fix.step` is withheld while the fact is false, and `way.step` is told "no new take" by one more flag.
- `src/xr/way.js`: one line, at the take.
- `src/xr/fix.js`: not touched. No rule, nothing of Night or Play, no key.

The sizes are estimates, not measured.

## What is preserved, and how (WORKED OUT from READ lines, to be shown by a compare)

- **Ordinary holds.** With no loss the fact is true at every picture and the source passes exactly what it passes today. Only new takes are blocked, never the grip's level, so a hold that is running is not ended by this rule.
- **A hold when the controller goes.** A step that sees no hand ends the hold today (`way.js` and every kind in `fix.js`: no hand, let go). That stays. A loss and return that fall between two steps are not seen by a step, and the hold runs on, as today.
- **One deliberate open and reclose.** One picture with the grip open sets the fact; the close after it is a plain fresh close. Nothing more is asked of the player.
- **Keyboard and mouse.** Their source is `src/game/input.js`. `way.js` and `fix.js` run only in a headset.
- **The trigger, a carried thing, the pickup, reach, rates.** Not read by this rule.

## The one thing that changes besides the fault

Today a controller that drops out for a step in the middle of a hold and comes back closed can take the edge or the piece again by itself (WORKED OUT, not measured). Under the rule it does not: the player opens and closes once. If you want such a drop-out healed, the hold would have to be resumed (same edge or piece, hand still within its hold distance, back within a number of pictures you name) rather than taken anew. I advise against it first: a hide moves the body, and how often a real headset drops a controller for a moment is UNKNOWN.

## Not covered, as you said or because not measured

- Cold and session entry, the menu, hands changed over: not extended. A first appearance closed still acts. At an edge or a piece this was not measured.
- A controller that comes back with its **trigger** down: not measured, not in this design.
- The other hand's grip at a two-hand piece: the same fact a hand would cover it. Not measured.

## What I would check, when you say go

- H2, H9, H16, both hands: closed return, no `use`, body free; then open and close: gets in.
- Every spot: the edge not taken by a closed return; taken by the open and close after it.
- J2 handset, both hands: takes stay 0 on the closed return; 1 after an open and close.
- J7 and every other kind of piece: only after a control in which a plain close does take it.
- Controls, the same in every picture before and after: a plain take and hold at each kind of edge and piece; a place lost in a hold; a loss and return between two steps in a hold.
- xrnear and xrgone records unchanged; smoke, determinism, gate. xrfix and xrhands only on your word.

## If both this and the pickup branch are taken

They would keep the same fact in the same lines of `input.js`, so git will want them joined by hand there. In what they do they do not meet: the pickup reads `fresh.take`, this reads the take at an edge or a piece.

## Waits on whom

- Lead: go or no; a drop-out in a hold (not healed, my first choice, or resumed); whether the other hand and the trigger are in.
- Brandon's headset: whether a controller ever drops out in play, and for how long.
