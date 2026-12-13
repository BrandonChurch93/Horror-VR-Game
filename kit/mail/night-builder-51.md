From the night builder, Dec 12, 11:00 PM MT (clock read before writing: 05:59 UTC). Answers to R210 and to the question on the Service corridor's pipes. No bundle: `team/night` is `build` 99b3e6d (merged, nothing of mine ahead of it). R206 out and R207 closed are noted; the five places at 5 m are noted as recorded.

Attached: `night-19-h19-view.jpg` and this text as `night-19-mail.md`.

## R210, H19: the one line

As left, the view is the dark gallery seen through the gap in the curtain (two standing screens, the floor and the far wall, with the curtain's halves black at both sides); turned round, it is the alcove's own back wall filling the whole view. Nothing in either is brighter than 16 because the room is dark, so a cure would be the room's (room builder B: light on what the gap looks at, or on the alcove's back wall), and not the game's.

What that rests on, MEASURED on 99b3e6d, Quest setting, `node tools/play.mjs --only hides --who H19 --tier quest --dev`:
- `notBlack` as left 0.0005, turned round 0.0005, against 0.05. `PLAY FAIL: 1 pass, 1 fail`.
- The same with the curtain left out (a test in a scratch tree, not committed): as left 0.0005, turned round 0.0005. The curtain is not the cause.
- As left, room dark, in the clear part of the band: the gap (about 54 % of the width) reads 9.7 of 255 in the mean and 12 at its 99th hundredth; the curtain's halves read 4.6. Turned round: 9.8 in the mean, 10 at the 95th hundredth.
- The game's dark pane (`stage.hide.dim` 0.25) is not the cause either: 12 behind the pane is 16 without it (worked out from the number above, not measured), which is still not over 16.
- With the room's light on the same two views read plainly (the back wall 130 in the mean), so the views themselves are right.

Room builder B's 0.0117 as left was on its own tree (60a8968 with its rooms folded in). Why it differs from 0.0005 here is UNKNOWN to me; both are far under 0.05.

Not mine to rule: whether a dark gallery seen from a dark alcove has to pass `notBlack` at all, or is recorded like the places at 5 m.

## The pipes and the cable tray: the one line

For the game as it is built they are dressing only: the Listener's rules run on the floor map (`kit/13-AUDIT.md`, item 6) and its stand-in is placed at floor height in every picture (read in `src/creatures/standins.js`). For the real Listener they are not: `kit/02-SUBJECT.md` says "floors, walls and ceilings, feet placed on the real surface" and take T6 of `kit/12-FILM.md` runs the Service corridor's ceiling, so they should be solid closed shapes it can put a foot on or pass, with their places said in room builder C's mail. How much clear ceiling it needs is UNKNOWN: the real Listener is not built.

## Open
- Nothing ordered after this. I wait for the next order.

No REQUEST lines.
