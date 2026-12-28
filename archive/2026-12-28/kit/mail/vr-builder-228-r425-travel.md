# VR builder: R425, telling a cancelled reach from a pull made in a walk (the lead's mail 859)

December 17, Mountain Time. A proposal only. Nothing was run, nothing was built, `wip/xr-68-h19-own` (41808666) is as it was sent and stays isolated. No threshold, no motion, no reach, no hold and nothing of the real hand is changed or proposed to be changed. READ is the trial's code (41808666 against 3dc76879); MEASURED is what VR 221 reported from `tools/xrown.mjs` (Node, scripted controllers); the rest is WORKED OUT and says so. Scope as before: the outside hem of H19 only.

## Why the trial cannot tell the two apart

The trial keeps two totals since the take (READ, `way.js`): the hand's travel in the world along the hem's way, and `c.own`, the sum of the controller's own steps along that way. The hem is drawn, and the `use` earned, by the smaller total.

A total forgets WHEN. In your counterexample the arm goes 200 mm while the stick takes the rig 200 mm the other way: own 200, world 0, smaller 0. Then the pad is still and the stick brings the rig back: own still 200, world 200, smaller 200. The arm's old travel is paid on steps in which only the stick moved. MEASURED, VR 221: 12 stick-only steps raise the hem 200 mm and the 13th earns the use; the menu gap, the late picture and the small smooth turn do the same.

The other half of 859, MEASURED in VR 221 as a cost: a slow arm in a walk and an arm in a smooth turn lose the hem. WORKED OUT why: the hem is drawn at the smaller total, the hand goes on with the rig, and the hold rule (0.3 m from the hem as drawn) lets go.

So one fault is "a total is paid late", the other "the cloth is drawn where the hand is not".

## The proposal: judge each body step by itself

Three numbers for each body step k while the hem is held, all of them already in the trial (no new reading, no new number):

- a: the controller's own step along the hem's way (floor space, turned by the rig's turn now). A real step of the feet in the room is in it. Unknown where the hand was not seen all the while or was not there at the step before.
- w: the hand's step in the world along the same way.
- r = w − a: what the rig did to the hand in that step: stick walk, stick turn, snap, seat.

Each step is named by what it was, and paid by that alone:

| step | a | w | earned in this step |
|---|---|---|---|
| pull | over 0 | over 0 | the smaller of a and w |
| cancelled | over 0 | 0 or less | nothing, and nothing is kept for later |
| rig only | 0 | any | nothing |
| reversal | under 0 | any | a (the arm going back takes back what it earned; not below nothing) |
| gap | unknown | any | nothing, and nothing is kept for later |

Two lengths in place of one:

- earned: the sum of the column above, never under 0, never over the hem's need, never over the drawn length. The `use` is asked when earned reaches the need: the same 200 mm, the same comparison.
- drawn: the hand's travel in the world since the take, as on 3dc76879 before the trial. The cloth stays at the glove; the hold rule is asked against it as it always was.

That is the whole of it. What was cancelled is written off in the step it was cancelled in, so no later step can be paid for it. What the arm does in a walk is paid in the step it does it in, so the walk does not take it away.

## The named cases (WORKED OUT, not run)

| case | earned | drawn | use |
|---|---|---|---|
| arm alone, rig still: 199, 200, 201 mm | 199, 200, 201 | the same | no, yes, yes: as today |
| a real step in the room with the hand closed | all of it | the same | at 200 mm |
| stick alone, stick first, a grip closed in a walk | 0 | follows the hand | no |
| arm 200 against stick 200, then pad still, stick returns (yours) | 0 | 0, then up to 200 | no |
| the same with a menu gap, a late picture, a small smooth turn in the return | 0 | as the hand | no |
| arm 200 against stick 100, then the stick returns | 100 | 100, then 200 | no: the arm has 100 to go |
| arm 120, back 60, on 140 (a reversal by the arm) | 120, 60, 200 | the same | at the end |
| regaining reach after a written-off reach: arm back to the hem, then a pull of 200 | 0, then 200 | 0, then 200 | yes |
| regaining reach after the hold was lost: open, close on the hem, pull | from the new take | from the new take | at 200 mm of the new pull |
| arm pulls while the stick walks the same way | the arm's own share | arm and stick together | when the arm's own share is 200 |
| arm pulls while the stick walks across the way | the arm's own share | the arm's own share | at 200 |
| arm pulls faster than the stick walks against it | what the hand really gained | the same | at 200 gained |
| arm pulls in a smooth turn | the arm's share, less where the turn took the hand back | as the hand | when earned is 200 |
| a gap in the middle of a pull | what was earned before and after; the unseen step is nothing | jumps to the hand | when earned is 200 |

The one row that will look odd to a player: after a cancelled reach and a stick return the cloth stands drawn by 200 mm and nothing happens, until the arm goes back and pulls. If you would rather the cloth never moved on a stick-only step, drawn can be the earned length (one length again). Then the walking player's hand leaves the cloth and the 0.3 m rule lets go: the cost VR 221 measured. I cannot have both with the numbers as they are; the choice is yours. I would take two lengths.

## The evidence, per step (when you allow a run; none now)

`tools/xrown.mjs` exists on the isolated branch (25 lines, 160 runs). For each body step of each run one row:

- the step's number; the hand seen all the while or not; the controller in floor space; the rig's place and turn;
- a, w, r; r split into walk and turn where both are there;
- the step's name from the table (pull, cancelled, rig only, reversal, gap);
- earned in the step, earned so far, drawn, the hem as drawn, held, the hold distance, `use`.

Lines: the fourteen cases above, both hands; your counterexample and its four variants as they stand in the tool; a snap turn in a pull; the carried thing (trigger) control; a non-hem edge untouched; xrsqueeze, xrpull and xrnear as before. Before and after on the same inputs, the before kept; failures kept for your ruling.

What the rows prove that totals cannot: for every step with `use` or with the hem moving, whether the arm moved in THAT step.

## Not proposed

Any change of 200 mm, 0.14 m, 0.3 m, the walking speeds, the turn, the glove. Any other edge. Any credit for the trigger of a carried thing. Anything on 41808666 now.

## UNKNOWN

- How a person pulls a curtain while walking in a headset, and whether a drawn cloth that does not let the player in reads as a fault.
- How often the hand is unseen for a step in a real session.
