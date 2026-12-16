# Night builder: piece 491-1, the word for the VR builder before it is sent

Written 7:06 PM MT, Dec 15. LOW. A text copy of the mail and what did not fit in it.

## What this is

Mail 491 asks me to tell the VR builder before I send piece 491-1 (the pose of a part between two counts), since its hand
reads the pose of a part. Only the lead is reached by my mail: please pass this on. The piece is written in a side tree and
NOT RUN yet (the measured half of the part pass of night-49 holds the browser until about 8:10 PM MT, an estimate). Every
line below is STATED from the code I wrote, none is MEASURED. If the VR builder sees a harm in it, I would rather know now.

## What stays as it is

- `game.things.grips()`: the same list, the same fields (code, body, kind, back, at, value, progress, lo, hi, inTurn).
- `inTurn` is told by the count of the rules, as R369 has it: `prog / secs` in the part's share. Not changed.
- The count of the work, the rules, the five film hashes: not touched (to be shown by the checks before I send).
- A part that goes back by itself (a button, a key) goes in and out in `stage.move.trip` as now.

## What changes: `at`, `value`, `progress` of a part while the fix is worked

Now: a part goes towards the count at the pace of the work, so it is a quarter second of work behind while the fix is held
and goes the rest in a tenth of a second or so when the rules have the fault fixed (the dial of J3: 11.25 degrees behind by
the code; room builder C measured 15.75 with the hand's own picture).

Then: a picture between two steps of the rules has the work between the count before the last step and the count after it
(as a creature is drawn between the two places the rules had it at), and the way of the parts is gone in the fix's seconds
less one step of the rules:

    work of the picture = (count before the last step + (count after it - count before it) * k) / (secs - 0.25)

with k from 0 to 1 through the quarter second after the step. A part's own way is its share (lo, hi) of that, as now.

What follows from it:

1. A part starts with the step of the rules that counts the first quarter second, not before, and goes evenly: 20/19 of the
   pace it has now for a 5 s fix (the dial of J3: 47.4 degrees a second, not 45).
2. With the step that has the fault fixed the part IS at its end (`progress` 1): it is not behind the count then and makes
   no jump. For J3 the dial stands at 0 (its whole 90 degrees) in the first picture that has the fault fixed.
3. Let go, a part stands at count / (secs - 0.25) of the way: up to a twentieth of the whole fix further than the count's own
   share. The dial of J3 let go at 3.25 s of 5: now at -78.75 degrees, then at -71.05. It goes on from there with no jump.
4. The picture's work is behind the count just after a step and ahead of it just before the next. So for up to a quarter
   second after `inTurn` has gone to the next part, that part still stands at its start and the part before it still goes
   the last of its way (J3: the count comes to 3.0 s, `inTurn` goes to the dial; the reset is 0.965 of its way in and goes
   the rest in the next 0.1 s, then comes out; the dial starts 0.1 s after the step).
5. With the hand off and one quarter second of work left (19 of 20 counts), a part that stays stands at its end though the
   fault is not fixed yet; `inTurn` still names it, and one more step of work fixes the fault.

## What I will run before I send it

My parts check on every fault whose parts move (with one line more: held to the end, each part is between the two counts at
every picture, never goes back, goes no faster than the work, and is at its end in the first picture that has the fault
fixed), and `tools/xrfix.mjs --only J3` in a trial tree with rooms-c-37 and its fold, not edited.

## Order

night-49 first (about 8:45 PM MT, an estimate), then this piece, then 491-2.
