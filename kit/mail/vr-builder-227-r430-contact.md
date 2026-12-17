# VR builder: R430, the glove on the case key and the window latch (the lead's mail 844)

December 17, Mountain Time. A reading and a proposal only. No patch, no run, no trial, no change of any tolerance, nothing of R399a or J9. Labels: READ (read in the code or in a file), WORKED OUT (arithmetic on what was read), STATED (somebody's choice, not measured), UNKNOWN. The lead's stereo result is the lead's MEASURED; nothing here repeats it.

`src/xr` is the same on ac43bfc2 and 2a7f302e (READ: `git diff --stat` between them over `src/xr` is empty), so one reading holds for both.

## What was read

### The two parts and their axes (READ: `data/rooms.json` at ac43bfc2; the two models' own bounds)

| | J7 key, `case_key` | J8 latch, `window_latch` |
|---|---|---|
| Record, `move` | a `turn` about the part's own z, 0 to 90 degrees | a `turn` about the part's own z, −75 to 0 degrees |
| Grip in the record (part at `from`) | [0, 0, 0.0312] m | [−0.0142, 0.0531, 0.021] m |
| Grip from the axis | 0 m: on the axis | 0.0550 m (WORKED OUT) |
| The model's box in its own frame | x ±9 mm, y ±15 mm, z −26 to 42.5 mm | x −65 to 12 mm, y ±10.5 mm, z 0 to 28 mm |
| What that is | a flat key 68.5 mm long; the grip is 11 mm inside its outer end | an arm 65 mm long from the axis; the grip is on the arm, 55.0 mm out, 21 mm off the back |
| Way of the grip point over the whole turn | none: it turns in place | an arc of 72 mm, 67 mm straight (WORKED OUT) |
| How `fix.js` takes it | grip nearer the axis than `fix.wrist` 0.12 m: turned by the wrist, as a knob | the same: turned by the wrist |

Both are "a knob" to `fix.js` (READ, `adopt`): the hand takes hold when its grip closes within `fix.grip` 0.12 m of the grip point, keeps hold within `fix.hold` 0.2 m, and `use` is true while the wrist has rolled about the part's own axis at least as far as the part has turned, less `fix.behind` 8 degrees. The axis is the body's own as it stands in the room; `n` is that axis turned to point at the one who turns.

### The glove (READ: `src/xr/hands.js`, `src/world/hands.js`, `public/hands/left.glb`, `src/xr/numbers.js`)

- Its frame: the palm's middle at the origin, fingers along −z, y up; the left palm faces +x. With the hands changed over the shape is its mirror picture (`scale.x = −1`).
- Where it is drawn: at the controller's grip place with the pointing ray's turn (`left.position.set(L.grip…)`, `left.quaternion.set(L.turn…)`). Nothing moves it to a part: no snapping exists now.
- Which place the game judges: the same grip place (the palm's middle). So "the hand is at the key" means the palm's middle is at the key.
- The open glove's box in its own file: x −24.7 to 43.4 mm, y −43.2 to 72.0 mm, z −123 to 116 mm. (How `src/world/hands.js` stands the file in the group was not measured again here.)
- Its fingers: the first finger follows the trigger, the other three the grip button. With a thing in the hand the three are held at 0.6 at least. With a part of a fault held there is no such limit: the grip button is down, so the three fingers close fully.
- The end of the open first finger is at [0.021, 0.032, −0.110] m (`fix.tipGlove`), that is 116.5 mm from the palm's middle (WORKED OUT).

### The 30 mm (READ: `tools/xrfix.mjs` at ac43bfc2)

The check stands its hand for every knob at `outFrom(p, t.at, 0.03)`: the palm's middle 30 mm out from the part's grip point, along the wall's way out, level. That is the check's choice of place; the product has no such number. Separately the key's own grip is 31.2 mm along its axis from the key's own origin, which is the record's, not mine.

## What follows from the reading (WORKED OUT, no run)

1. In the check's pose the key cannot be outside the glove. The whole key lies within 30 + 60 = 90 mm of the palm's middle, and the open glove reaches 123 mm forward, 116 mm back, 43 to 72 mm up and down and 25 to 43 mm sideways from it. Closed, the three fingers fold through that same space. This agrees with the lead's result at all four moments, and with the glove being met first by every centre ray. The latch's grip is 30 mm from the palm's middle in the same way, and its arm is 77 mm long in all.
2. So the result says where the check stands the hand. It does not yet say what a player's hand does. A person holds a key in the fingers, not in the middle of the palm.
3. A hand that holds the key at the end of its open first finger has its palm's middle 116.5 mm from the key. `fix.grip` is 120 mm. That takes hold with 3.5 mm to spare. A hold between the thumb and the side of the first finger is nearer the palm and has more room; how much is UNKNOWN until it is measured on the glove's own shape.
4. The turn is judged by the roll of the wrist about the part's axis, wherever the palm is within `fix.hold`. A hand whose fingers point along the key's axis rolls in place. A hand that goes with the latch's arm moves 67 mm at most, inside 0.2 m.
5. Handedness: with the hands changed over the glove is mirrored and the using hand is the right one; the part's turn is the same way round. So one hand turns the key by rolling outward and the other by rolling inward. Which is easy for 90 degrees in one go is UNKNOWN; `fix.js` already lets a wrist let go and take again (READ).

## The proposal: one separate, scoped check (not built, not run)

Name: `tools/xrgrasp.mjs`. Scope: J7 `case_key` and J8 `window_latch` only, both hand settings. It changes nothing in the product and loosens nothing. It measures and reports; it has no pass line of its own until the lead rules one.

Where it runs: in Node, on the two models, the glove's file and the product's own posing code, all expressed in the part's own frame (the hand's place and turn relative to the grip point, the axis and the wall's way out). Whether skin meets a part, and what an eye sees, depend only on those relative places, so no room, no browser and no rig are needed, and the rig is never moved. One picture pair by the lead's own stereo path can confirm it afterwards.

The hand placements it compares. Each is a place a controller could be; none is a snap:

- A, the check's pose of today: the palm's middle 30 mm out from the grip point.
- B, held in the fingers: the glove stood so that the place between the pad of its thumb and the side of its first finger lies on the grip point, the fingers pointing at the wall along the part's axis. That place is measured from the glove's own shape with the fingers as the game closes them, as `tools/xrglove.mjs` measured the fingertip.
- C, the latch only: the fingers laid over the arm from above, as one pushes a latch down.

The moments, as the lead's: taking hold again, the middle of the turn (45 and 37.5 degrees), the end (90 and 75), and the first opening after.

What it reports at each:

1. The game's own judgement, unchanged: the distance of the palm's middle from the grip point against `fix.grip` and `fix.hold`, `held`, `turned`, `wanted`, `use`. If a natural placement is further than 0.12 m, that is a finding to rule on, not a number to widen.
2. Skin against part: how many points of the posed glove lie inside the part, and how deep the deepest is, in mm. And the other way round.
3. What the player can see: from each eye (the head where the lead's stance had it), lines to points all over the part; the share of them that meet the glove first, per eye.
4. The opening: at the first opening the part stays where the count has it, no `use` is told, `lets` goes up by one and `takes` does not; and the same skin measure with the fingers open. "Free of pressure" is then: the open hand is not inside the part and the part did not move.
5. Handedness: all of it again with the hands changed over, and which way each wrist rolls.

## What the outcomes would mean (for a later ruling, nothing chosen now)

- B takes hold, turns, and leaves the part clear and in sight: the product is as it should be and the meeting of skin and part is the check's pose. Then the only change worth asking is a second placement in `tools/xrfix.mjs`, with the 30 mm kept as it is.
- B is further than 0.12 m from the grip point, or loses hold in the turn: a player who holds the key as a person does cannot take it. That would be a real fault. Its mend would touch where the hand is judged for these two parts, which needs your ruling and is not proposed here.
- Skin meets part in every placement: a change of the drawing only could follow, in `src/xr/hands.js`: the three fingers close no further on a held part than its size lets them, as they already stop at 0.6 on a held thing. That moves no hand, snaps nothing and changes no rule.

## What is not proposed

No snapping of the glove to a part. No move of the rig. No change of `fix.grip`, `fix.hold`, `fix.behind`, `fix.wrist`, the J3 bar or the tool hand's lead (mail 490). No change of the 30 mm in `tools/xrfix.mjs`. Nothing for J9. No R399a.

## UNKNOWN

- Where a real hand holds a controller when the player means "I hold the key": nobody here has a headset.
- Whether the first finger's end or a thumb-and-finger hold is what a player will try first.
- Whether 90 degrees in one roll is comfortable for either wrist.
