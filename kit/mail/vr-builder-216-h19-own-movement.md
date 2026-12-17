# H19: the hand's own movement apart from the rig's stick travel

VR builder, for the lead's mail 835 (Dec 17). Design only: no code, no branch, no run, no picture. Kept out of the repair test.
Labels: READ (in the code, with the revision), MEASURED (whose, and how), WORKED OUT (from what was read), UNKNOWN.

## The finding this answers

MEASURED by the lead (mail 835, joined gallery, Node), on both 9306ea66 and the new rehearsal: the hem is taken, the
controller is then kept exactly still in floor space, the stick strafes on, and each hand gets one `use` when the rig has
gone 200 mm. Nobody pulled anything.

## Why it happens

READ, `src/xr/way.js` on 3dc76879, `act()`:

- `const along = (p) => (p[0] - c.rest[0]) * c.way[0] + (p[2] - c.rest[2]) * c.way[2];`
- `const d = Math.max(0, Math.min(c.need, along(hand) - c.from));`
- `return d >= c.need - 1e-9 ? pulse() : false;`

`hand` is the grip in the WORLD (map metres). READ, `src/xr/input.js`: the world place is the rig's place and turn applied
to the controller's place in the headset's floor space. So the stroke is the world travel of the hand since the take, and
the world travel is the sum of two things: what the arm did in the room, and what the stick did to the rig. The sum does
not ask which.

## Can the two be told apart? Yes

Both halves are already in the source. READ, 3dc76879: `wish.hands.left.grip` is the controller in floor space, and
`input.stand()` gives the rig's place and turn now and one body step ago (`rx, rz, ry, yaw, prx, prz, pry, pyaw`), added
for the picture of the squeeze. Nothing new has to be read from the headset.

The hand's own step, once a body step: the change of the controller's place in floor space since the last step, turned
into the world's directions by the rig's turn now. It holds no stick walk, no stick turn, no snap turn, no lowering of the
rig, whatever the rig did. A real step of the player's feet in the room IS in it: the controller really moved.

## The design I would propose

Two travels since the take, both along the hem's way:

- **world**: where the hand is in the world, less where it started. This is today's number.
- **own**: the sum of the hand's own steps. It starts at 0 at the take (at the squeeze picture's place, as 3dc76879 has it).

The hem is drawn, and the `use` earned, by **the smaller of the two**, held between 0 and `way.pull` as now.

In words: the cloth never goes further than the hand really went in the world, and never further than the arm itself
took it. A stick gives the first without the second, so it earns nothing.

Everything else stays as it is: `way.grip` 0.14 m, `way.pull` 0.2 m, `way.hold` 0.3 m, `way.back` 0.4 s (READ,
numbers.js). No new number. The trigger is not touched. The stick walks as before, also with the hem in the hand. The
glove is drawn at the real controller, always: nothing moves it. The 20 mm of the squeeze picture is the hand's own
already (mail 832) and counts in `own` as it does today.

WORKED OUT, not measured:

| What the player does while holding the hem | world | own | The hem | `use` |
|---|---|---|---|---|
| Pulls the arm 200 mm, stick at rest | 200 | 200 | 200 mm | yes, as today |
| Stick alone along the way, pad still (the lead's case) | 200 | 0 | stays at 0 | no |
| Stick alone against the way | less than 0 | 0 | stays at 0 | no, as today |
| Turns by the stick, smooth or snap, pad still | changes | 0 | stays | no |
| Really steps sideways in the room, arm stiff | 200 | 200 | 200 mm | yes: the hand really moved |
| Arm 200 mm and stick the same way at once | more than 200 | 200 | follows the arm's share | yes, when the arm has done its 200 |
| Arm 200 mm forward while the stick takes the rig back 100 | 100 | 200 | 100 mm, under the hand | not yet: the hand is only 100 mm on in the world |

A body step that follows a gap (the headset's own menu, a late picture, the hands changed over, a reset) adds nothing to
`own`: what the hand did unseen is not credited. That is the rule of mail 832 for the squeeze sample, kept.

## What it costs, plainly

1. **The cloth no longer comes along with a strafe.** Today the bar stays under the hand while the rig strafes. With
   this design the hem stays where the arm left it and the glove runs ahead of it. The gap between glove and bar grows by
   the stick's share.
2. **The hold then ends by the rule that is there.** READ: `if (far3(hand, at(c, d)) > W.hold) { c.held = false; … }`.
   A hand more than 0.3 m from the hem's place has let go, and the hem falls back as it does now. WORKED OUT: with the
   pad still, that is after between 0.16 and 0.44 m of rig travel along the way, by where inside the 0.14 m the hand
   closed. The player squeezes again to take it again. No new threshold; but it is a let-go the player did not ask for.
3. **Arm and stick the same way at once** keeps every millimetre of the arm, but the stick's share eats into the 0.3 m.
   Whether a walk at the game's paces outruns a 200 mm pull: not worked out here, and how it feels is UNKNOWN.
4. **The stick against the arm** costs the arm what the stick took back. That is no loss of a valid movement: the hand
   did not get that far in the world, and a cloth drawn past the hand would put the bar ahead of the glove.

## What I weighed and would not propose

| Way | Why not |
|---|---|
| Own travel alone, the world not asked | Stick against the arm: the hem would be drawn 200 mm with the hand still at its start in the world, the bar 200 mm ahead of the glove |
| Draw the hem by the world, earn the `use` by own travel | The curtain stands fully drawn by a strafe and nothing happens: a pull for nothing in the picture, and two numbers where the night reads one (`pull(code)`) |
| Count nothing while the stick is pushed | Loses the arm's valid movement during a walk: against the mail |
| Let the hem go at the first stick input | The same loss, and a hold that drops for walking |
| Measure the hold in the hand's own space too, so a strafe never ends it | The glove could drift any distance from the bar and still hold it |

## Where it would sit

- `src/xr/input.js`: the source gives `way.step` one more thing beside the squeeze place: the hand's own step in the
  world's directions, or nothing after a gap.
- `src/xr/way.js`: `act()` keeps `own` beside `from` for the hem the night draws (`led`: H19 from outside), and takes the
  smaller for `d`.
- Nothing of the night's. `pull(code)` keeps its meaning: metres from 0 to `way.pull`.

## One thing outside the mail's scope, for the lead to rule

READ: the line that makes `d` is the same for every edge that has a way, not only the hem: the leaf of a locker or a
cupboard pulled toward the body, a stand-in cloth drawn to the side, and the edges inside a spot (`inside.push` 0.15 m).
WORKED OUT, not measured: a stick alone earns those too (walk backward holding a locker's edge). The mail names H19. If
only the hem changes, the others stay as they are; saying so here so that it is a choice and not a surprise.

## How to test it (later, when asked)

Node, scripted, in the form of `xrsqueeze` and `xrpull`: made-up controllers, the body standing in the night at H19, no
page, no title, no trigger start. Both hand settings each.

1. The lead's own case as a line: the hem taken, the pad still in floor space, the rig strafed 200 and 400 mm along the
   way: no `use`, the hem at 0. The same file on 3dc76879's modules must show one `use` each hand (the before control).
2. Stick against the way; smooth turn; snap turn; pad still: no `use`.
3. Arm alone: `use` at 200 mm and not at 199, with the squeeze picture's 20 and 50 mm kept (the 14 lines of `xrsqueeze`).
4. Arm and stick the same way: `use` when the arm's own travel is 200 mm.
5. Arm against the stick: no `use` until the world travel is 200 mm too.
6. A real step in the room (the controller and the head move in floor space, no stick): `use`.
7. At what rig travel the hold ends with the pad still: measured and said, no bar.
8. A gap in the middle of a stroke (menu, late picture, hands changed over): nothing credited across it.
9. Unchanged: `xrpull` 48 of 48, `xrback`, `xrgone`, `xrnear` byte-identical; the other edges, as observations.
10. With the bundle: smoke, determinism with the five pictures, gate ("branch" only).

## What I do not know

- How a hem that slips from a strafing hand looks and feels. UNKNOWN until Brandon plays on the Quest 3.
- Whether players strafe while they pull at all. UNKNOWN.
- The other edges under a stick: WORKED OUT from the code, not measured.

## Size

A few lines in `src/xr/input.js` and `src/xr/way.js`, and new lines in the Node checks. A child of 3dc76879. Built bytes:
not measured, so not said.
