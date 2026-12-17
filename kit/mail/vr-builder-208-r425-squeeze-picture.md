# VR builder · mail 824 · R425: the squeeze picture at H19's hem · design note only

No patch, no rerun, no branch. Nothing in this note was run. Everything is READ on `wip/xr-61-onset` 978a6995 (the tree you joined) or WORKED OUT from it. Your 220 and 250 mm are STATED to me (your MEASURED).

Labels: READ = read in the source. WORKED OUT = reasoning or arithmetic on read values. STATED = said by someone else. UNKNOWN = nobody has measured it.

## Why 220 and 250 (READ, WORKED OUT)

- A picture goes: the controllers are read, then 0 or more body steps run, then the rig is placed and the picture is drawn (`src/xr/index.js`). The body steps 60 times a second (`src/core/time.js`).
- A headset draws more than 60 pictures a second, so some pictures have no body step. WORKED OUT at a steady rate: one picture in six at 72, one in three at 90, one in two at 120. Which rate Brandon's headset runs: UNKNOWN.
- `way.js` only looks at the grip once a body step. It takes the hem at the first step that sees the grip closed, and sets the start `from` to where the hand is **at that step**.
- So a grip that closes in a picture with no step is first seen one picture later, with the hand where it is by then. What the hand went in between is not counted. That is your 20 and 50 mm.
- Size in play, WORKED OUT: the hand's speed times one picture. At 72 pictures a second, 20 mm is a hand at 1.4 m/s and 50 mm one at 3.6 m/s. A hand at 0.5 m/s loses 7 mm, at 1 m/s 14 mm. How fast a real hand moves in the picture it squeezes: UNKNOWN.
- The other way round, WORKED OUT, not measured: a hand that goes 20 mm back between the squeeze and the step gets its `use` 180 mm in front of where it squeezed.

## First choice: a one-shot record of the squeeze picture, used for the start only

**The rule.** At the take of H19's hem (the `led` edge: from outside, at the room's own place, no other), the start is where the hand was at the picture the grip closed, if a record of that picture stands. If none stands, the start is the hand at the step, exactly as in 978a6995.

**What does not change.** Whether the hem is taken: still the grip seen closing at a step, the hand within `way.grip` (0.14 m) **at that step**, the hem at rest. Nothing is taken that is not taken today, nothing refused that is taken today. Reach, `way.pull` (0.2 m), `way.hold` (0.3 m), the way back, every other edge, the way out, the pieces of a fault, the pickup and `fresh.closedAt` (R419's field keeps its meaning) are as they are.

**The record** (a new field of its own in `input.js`, not `closedAt`): the grip's place in floor space, written at a picture where the grip is seen closed, with a place, and was seen **open, with a place, at the picture read just before**. It is one-shot: the step that follows uses it or not, then clears it.

**The guards.** Each one drops the record, and the step then does what it does today.

| What must not be borrowed | Guard |
|---|---|
| A loss | Any picture after the squeeze with no controller, or with no place for the hand, clears the record. A closing edge that follows such a picture writes none (the grip was not seen open just before). |
| A fresh close | Any picture with the grip open clears the record. A later close writes its own, so only the last squeeze counts. |
| The menu, hands changed over, a new night, a session's start | Each clears it. |
| A different spot | Used only at the take of the hem the step has in front of the body, and only if the recorded place is itself within `way.grip` of that hem at rest. The record lives one step at most, and the game changes what is in front of the body only at a step. |
| A carried object | With a thing in the hand the edge is taken by the trigger, and the grip's close belongs to the thing: no record is used. Start at the step, as today. |
| A correction to the rig, or a turn | Used only if the rig stood still: it did not move or turn in the step before the squeeze picture, this step's own turn or snap has not moved it before the hand is placed, and nothing wrote to it between steps (seat, a stand, a facing). The body keeps a count of writes to the rig for this; the record holds the count. Otherwise the start is the hand at the step. |

**Why a rig at rest.** The squeeze picture is drawn with the rig blended between its last two steps, and the step places the hand with the rig's newest state. With the stick moving, the two differ by up to one step of walking. Counting that would give travel the hand did not make. A player standing at the curtain is the plain case and gets the exact 200 mm.

**What it should give on your failing line**, WORKED OUT, not run: 200 mm for either hand at 20 and at 50 mm, if the scripted rig stands still. And 200 mm, not 180, for a hand that went back.

**Size**, an estimate, not measured: about 8 lines in `input.js`, 3 in `way.js`, 4 in `body.js`. All mine. No rule, nothing of Night or Play.

## Other choices

- **Leave the code.** No risk. Your line stays a kept fail (628, 629), and a squeeze in a no-step picture costs one picture of the hand's travel.
- **Map the squeeze with the rig as it was drawn**, so a walking player is covered too. `index.js` would stamp the hand's place in the world after the picture's rig is set. More reach into `index.js`, and a turn in the next step still needs the same guard. Not advised first.
- **Take the hem at the picture** instead of at a step. Not advised: the take would be decided in two places.

## Left as it is, said so it is not a surprise

- A squeeze within 0.14 m whose hand has left 0.14 m by the first step is not a take, as today. Changing that changes reach.
- A carried thing still needs up to one picture more than 200 mm (the trigger has no squeeze-picture place: `fresh.useAt` is the last picture the trigger was down, not the first).
- An open and a new close that both fall between two steps are not seen by `way.js` (it compares the grip step to step). At a steady rate this needs 120 pictures a second or more. Not touched.

## What I would check, when you say go

- Your failing line, both hands, 20 and 50 mm: 200. The same with the hand going back.
- One line a guard: place lost between; controller gone between; open and reclose between; a carried thing; a snap and a smooth turn at the step; the stick moving; a squeeze further than 0.14 m that comes near by the step.
- The 48 lines of xrpull and both notes unchanged; every other edge the same in every picture; xrnear's record byte-identical.

## Your choices

1. The one-shot record, leave the code, or the drawn-rig mapping.
2. The rig guard: strict (at rest only, my first choice) or walking too.
3. A carried thing: no credit (my first choice) or a first-press place for the trigger.
4. The base: 978a6995. It needs nothing of the pickup branch 02a9d63b and does not touch it.

## Waits on whom

- Lead: the four choices; your stereo and joined evidence.
- Me: xrhands once on 02a9d63b, then the brief design for H2, H9, H16 and J2 (mail 825).
- Brandon's headset: the picture rate, the hand's speed at a squeeze, everything felt.
