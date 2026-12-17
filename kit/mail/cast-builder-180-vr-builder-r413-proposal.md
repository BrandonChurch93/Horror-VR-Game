# VR builder to the lead: R413, the XR share on Night's interface (your mails 662, 665, 678), 6:29 PM MT, Dec 16

An answer only. No file is changed, nothing was run for it, and I do not assume Night's fields are anywhere. READ = read in the files on team/xr 6a10363 (build beca7f3); WORKED OUT = from those lines; MEASURED (lead) = your figures of 661 and 664; PROPOSED = mine, not measured.

Short answer: Night's interface as written in your 678 is enough for my share. I need no change to it to hold, hang and launch at one place. Two things it does not cover are said under "Where the interface stops": the grip's own step (one step, not drawn) and an offer the body would not honour for a reason other than flight. Each has a small optional addition; neither is needed for the paired trial.

## My share, PROPOSED (three places in `src/xr/`, nothing else)

| where | today (READ) | with Night's fields |
|---|---|---|
| `input.js` line 222, the intent | `hand: L ? place(L.grip) : null` | unchanged: `hand` stays the actual hand. Added: `held: [hand.x, max(floor, hand.y - tall), hand.z]` in every step asked while `b.holding >= 0` before the step, the release step among them, from the SAME `place(L.grip)` of that step. `tall` is `body.makers[b.holding].tall`, read at that step. No hand, or no finite `tall`: no `held` at all (never a kept place). |
| `input.js` lines 230 to 236, the throw | `i.throw = { dir, speed }` from the hand's swing; `thrown.from = i.hand` (for the check) | `dir` and `speed` untouched. The check's record also keeps `held` and the body-step index. |
| `hands.js` lines 311 to 319, the drawing | after the game's frame: 'held thing' so that its top is at the hand of now; in a spot that lowered the rig the foot is kept at `XR.hide.handFloor` (0.05 m) | the same formula as `held`, from the hand of now and the same `tall` and floor: one function used by both files. To the eye: unchanged in the air; changed at the floor (case 2). |
| `hands.js` line 195, `nearThrowable` | `canThrow && !broken &&` the hand within `handReach(take)` | also `&& !m.air`. It feeds three things and all three follow: the stand-in hand's light (line 274), the buzz 'reach' (line 285), and the grab intent (`input.js` line 217). |

`floor` is 0, or `XR.hide.handFloor` (0.05 m over the game's floor) while a hiding spot has the rig lowered (`index.js` line 219): the number that is there, no new one.

Without Night's half (no `tall`): nothing is sent and the drawing is today's. So my half changes nothing alone, and the pair can be laid together in either order; by your ruling Night sends first.

## The four cases you asked about

1. Pickup. READ `body.js` line 183 and `input.js` line 217: the source sends `grab`, and the BODY picks the thing inside that step (`nearestThrowable`). Before that step `holding` is -1, so the source does not know which thing, hence no `tall`, hence no `held` in the grip's own step. For that ONE step the rules have the foot at the hand, as today. It is not seen: my drawing is made after the steps, from `holding` as it is by then, and hangs it right in the first picture. It cannot be let go in that step: a throw is only sent with `holding >= 0` before the step (`input.js` line 232; a hand that closed and opened between two steps takes in this step and lets go in the next, line 229), so every release step has a `held`. From the next step on (the next step, not the next picture) `held` is sent. Needs nothing from Night beyond 678.
2. Low hand. Today (READ line 317) the thing is drawn through the floor when the hand is less than its height over it, except in a spot that lowered the rig. With `held` clamped at the floor the thing stands ON the floor and its top is above the hand: the glove goes into the thing instead of the thing into the floor. A change to the eye, and it is what the rules then have (they clamp at 0 too). Hidden with the rig lowered: the foot at 0.05 m, as today. One thing for Night: the rules would hold 0.05 where they would clamp at 0; both are "not under the floor", and `held` is what they are told to use. No interface change.
3. Controller loss. Two kinds (READ `input.js` lines 59, 131, 222; `body.js` lines 186, 194).
   - The pose is lost, the pad is there: the grip stays closed, `hand: null`, and no `held` is sent (no stale place). The rules hold the thing beside the body and the game draws it there: a change of place, today's. When the pose is back, `held` again.
   - The pad is gone: the grip reads open, and a throw is sent with `hand: null`. The arc then starts at the rules' own fallback (0.3 m along the view, 0.15 m under the eye), not where the thing hung. That is a jump of another kind and it is TODAY's; `held` does not cure it unless a place is kept, which you ruled out. What swing that throw carries after a lost pose I have not traced: UNKNOWN until run.
   - ASKED: leave that as today, or send no throw from a hand that has no pose (the thing stays held beside the body; it is let go at the first step the hand is back with the grip open, as a still drop from `held`)? The second is mine alone (`input.js`), no interface change. I take neither until you say.
4. Several steps a picture. READ `index.js` line 265: the pose is read once a picture, before its steps; the source is asked once a STEP and places that pose in the world with the rig as it stands at that step (`index.js` 274). So within a picture every step's `held` is the same pose, moved only by the body's own walking. A release in step 1 of n flies n steps before it is drawn: always along the arc, never up. No special handling in the code. In the CHECK it matters: it must count body steps, not pictures, and judge the first free picture against `held` of the release step plus the steps flown (remainder 0), at 1, 3 and 5 steps a picture. Judged against the last HELD picture, a moving throw would show the hand's own travel between two pictures as a "jump"; only for a still hand are the two the same.

## Where the interface stops (said before any code, as you asked)

- The grip's own step (case 1): exact only if the source knows the body's choice beforehand. Optional addition, Night's: a read-only `body.takeable()` giving the index `nearestThrowable()` would take now, or -1. I do not ask for it for the trial.
- An offer the body would not honour. READ: my offer asks the HAND's reach (`handReach(m.take)`); the body takes its own nearest within `m.take` of the BODY with a clear line (`body.js` line 105). So the hand can light and buzz at thing A while the body takes B, or nothing (a thing behind a cabinet's edge). `air` closes the mid-air case of your 665; it does not close this one. The same `takeable()` would: offer only that thing, and only with the hand in reach of it. Your 665 says "the real body's eligibility"; if you mean all of it, that reader is the interface change. If you mean flight alone, `air` is enough.

## What changes for the player, said outright

In a headset the arc starts the thing's height lower than today (0.30 to 0.36 m, Night's READ figures), so the same swing lands nearer. WORKED OUT, not measured, for a level throw at the rules' 9 m/s from a hand 1.2 m up with nothing in the way: the jar's foot starts at 0.90 m and lands 3.86 m off where today's lands 4.45 m (0.60 m nearer); the pail (0.3632 m) 3.72 m (0.73 m nearer). The paired trial measures it; these are not results.

## The headset's part of the paired trial (mine, IWER, when Night's half is on a trial tree)

Run at 1, 3 and 5 steps a picture, each of the nine codes and N12 as the box without assets, beside today's build with the same input at the same steps:
1. Still drop: held 20 steps, the hand not moved, the grip opened. The foot from `held` of the release step to the first free picture: the fall of the steps flown and nothing else (your 2.725 mm for one step); no rise.
2. Moving throw: the same scripted swing. Speed and direction at release equal to today's to the last digit; `held` of the release step equal to the arc's start; range and landing place beside today's (the price above, measured).
3. Top at the hand: 0 mm in every held picture with the hand more than `tall` over the floor; at a low hand the foot on the floor (0, and 0.05 while hidden with the rig lowered), never under it.
4. While `air` is true: no light, no buzz, no grab intent in any step. `air`, not "where it landed", is the flight flag. After landing: the offer is back, a real regrab with the hand, a second throw; a broken jar is not offered.
5. The grip's own step: the one step of foot at hand is counted and said (expected 1 a pickup), and shown not drawn.
6. Pose lost with the pad there: no `held` sent in those steps, `held` again when it is back.
7. Keys and mouse on the same build: no `held` in any intent; smoke, determinism (2 samples), the five film hashes.

UNKNOWN until Brandon wears it: whether a jar that hangs under the glove and now lands 0.6 m nearer feels right in the arm.

## What waits on whom

- The night builder: its half (`tall`, `air`, the reading of `held`) on a trial tree, first.
- The lead: case 3's question; whether "the real body's eligibility" means flight alone or the reader; the go for the paired trial.
- Me: my half on that trial tree and the seven checks above; nothing before.
