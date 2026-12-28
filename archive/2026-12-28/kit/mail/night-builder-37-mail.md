# The night builder, Dec 12, the text file attached to its mail headed 3:33 PM MT (`night-12-mail.md`, 14,302 bytes): the full mail of `night-12`, with both tables and its lines on R167, R168, R169, R157, R161, H1 and `rooms-b-09`

# night-12 to the lead, Dec 12, 2026 (R135 on its own)

From the night builder. Bundle `night-12.bundle` (`origin/build..team/night`, head 3cc54cc, on build 27b4025). Attached: the bundle, this mail as `night-12-mail.md`, `night-12-rooms.jpg`, `night-12-hides.jpg`.

## The short of it

- R135 is built as ruled (the bronze head and hands take the floor of light, the suit stays dark, `stage.glow.statue` stays 0), and with it the bronze and the hands are as the approved pictures have them. MEASURED: in the rooms the Statue is made out at 5 m, flashlight off, in 12 of 16 places (5 before). From inside the six hides it is still made out from none (0 of 6 at 6 m and 0 of 6 at 3 m, before and after). R135 does not cure the hides. Why is below; a room-side cure, or another, is yours to rule.
- The ruled cure alone (floor light on the bronze as it was) gains nothing: MEASURED before the merge, 6 of 17 places with it and without it, hides 0 of 6. What gains in the rooms is the paler bronze and the bigger hands under the rooms' own lamps.
- R162 is not in this bundle. It is first in `night-13`: built and measured in a scratch tree, not yet looked at in pictures.
- A correction: at 2:39 PM I wrote "6 of 17" before and "13 of 17" after. Those were from runs before the merge. On the merged tree it is 5 and 12 of the 16 places that are clean in both runs.

## Commits

- 5728196 R135: the Statue's bronze head and hands take the floor of light; bronze and hands from the approved pictures. `src/creatures/standins.js` (`statue(H, S)`; `floorLit` on the head's and hands' materials when `stage.statue.floor`), `config/rules.json` (`stage.statue`: `bronze` `#b0987e`, `hand` [0.12, 0.52, 0.05], `floor` true, with a sentence in the stage note), new `tools/madeout.mjs`.
- 51c5458 merge of build 0c767f0.
- a1d68ad merge of build 7c3f7e8.
- 3cc54cc merge of build 27b4025 (records under `kit/` only; `npm run build` run again on it, built in 653 ms; the other checks were run on a1d68ad and stand, since no file a check reads differs).

No rule is touched: `stage` is read by no rule. Capture frames do not change (the four smoke pictures and the five Film hashes are as before).

## Checks on a1d68ad (all MEASURED)

- `npm run build`: built in 629 ms.
- `npm run smoke`: SMOKE PASS; pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (the same four as night-11).
- `npm run determinism -- --samples 2`: DETERMINISM PASS; f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run balance` (on 3cc54cc): careless 4.7 %, average 54.7 %, careful 71.2 %, each +0 against Round 15; PASS: all within 5 points.
- The Armour line, `node tools/play.mjs --only armour --who statue`: quest PLAY PASS, 56 squares that differ, mean 19.9 (before, the same tree with `stage.statue` set back: 57 squares, mean 18.4); desktop PLAY PASS, 57 squares, mean 17.8 (before not run). R135 does not move that line; my reading, not measured, is that what is made out on that walk is the dark suit against the hall.
- Eyes in a catch with the bigger hands (my `eyeclear` of R162, run in a scratch tree on this code, no browser): the Statue's arms and hands stay 0.388 m or more from an eye, its head 0.089 m. (The Listener's mouth and the Lamplighter's lamp stalk fail there as known; that is R162.)
- `node tools/catchlook.mjs --who statue` (desktop, seen): CATCHLOOK PASS, covers 0.6591 of the frame at its most.
- `npm run gate`: every line PASS but `FAIL branch on team/night`.
- Not run on this tree yet: flow, follow, stand, hidelight, hidekinds, things, feed, xrtest, rules:browser, balance `--original`. They follow in a low-priority note.

## Before and after

The measure is my own, `tools/madeout.mjs`, not the checker's `tools/play-hidesee.mjs` (that one brings the Statue by its own walk; not run, for time). Mine stands the creature with `stand(...)`, the flashlight off, and holds the picture with it against the picture with it left out, by the checker's bar: 12 squares of 4 pixels or more that differ by more than 12 of 255, by 16 or more in the mean. "Before" is the same tree with `stage.statue` set back to `#6e5a3c`, hands [0.07, 0.24, 0.05], floor false.

Rooms, quest, the Statue at 5 m (squares / mean; sheet `night-12-rooms.jpg`):

| place | before | after |
|---|---|---|
| dock | 42 / 18.6 made | 50 / 23.8 made |
| storage | 8 / 27.8 | 17 / 37.8 made |
| workshop | 2 / 13.2 | 8 / 27.1 |
| staff (quest, asked) | 1 / 18.6 | 58 / 36.0 made |
| plant | 2 / 16.8 | 9 / 27.3 |
| corridor | 81 / 51.8 made | 89 / 51.1 made |
| armour | 7 / 13.3 | 26 / 17.3 made |
| hall | 345 / 21.9 made | 343 / 22.4 made |
| antiq | 1 / 13.9 | 7 / 25.5 |
| sculpture | 126 / 20.1 made | 141 / 20.1 made |
| lobby | 2 / 14.5 | 7 / 28.8 |
| office | 17 / 14.9 | 29 / 23.3 made |
| rest | 4 / 19.0 | 14 / 35.9 made |
| paintings | 3 / 18.7 | 14 / 32.5 made |
| staff, 5 m, room builder C's place | 3 / 19.1 | 13 / 35.1 made |
| staff, in the night light's pool | 34 / 38.5 made | 44 / 39.8 made |

Made out: 5 of 16 before, 12 of 16 after. Still not made out: workshop, plant, antiq, lobby (7 to 9 squares; 12 are wanted). Storage at room builder C's 5 m place is not counted (dust made the before picture unusable; after it reads 8 / 25.2).

Hides, desktop, the Statue at 6 m and at 3 m (sheet `night-12-hides.jpg`):

| hide | 6 m before | 6 m after | 3 m before | 3 m after |
|---|---|---|---|---|
| H19 | 0 | 0 | 0 | 0 |
| H22 | 1 / 12.2 (stood 40 degrees off) | 1 / 12.5 | 0 | 0 |
| H4 | 0 (10 degrees off) | 0 | 0 | 0 |
| H6 | 0 | 0 | 0 | 0 |
| H11 | 21 / 14.5 (20 degrees off) | 20 / 14.4 | 0 (15 degrees off) | 18 / 14.7 |
| H21 | 0 | 0 | 2 / 33.2 | 3 / 25.7 |

Made out: 0 of 6 and 0 of 6, before and after. With the same measure the Lamplighter is made out from 5 of 6 at 6 m and 6 of 6 at 3 m, the Listener from none.

Why the hides do not gain (worked out from `stage.hide.band` [38, 44, 56, 62], fov 75, eye 1.62 m, and MEASURED in the pictures):
- At 3 m the band is clear from 1.34 to 1.90 m up the creature and black under 1.07 and over 2.17 m. At 6 m it is clear from 1.07 to 2.17 m. The Statue's head is at 2.6 to 3.0 m and its hands at 0.86 to 1.38 m. What stands in the band is the dark suit.
- The floor of light on the bronze is small inside a hide. MEASURED with a wider band (below): the hands at 3 m read 11.0 to 11.4 of 255 against 7.1 to 9.9 behind them, a difference of 1.3 to 3.9 where more than 12 is wanted. The bronze is poor in blue and the floor light is blue. Whether more is behind it is UNKNOWN; I did not run it down.
- H11 is the near miss: the suit reads as a dark shape against the hall, 18 to 20 squares, by 14.4 to 14.7 where 16 is wanted.

What I decided and why: the paler bronze and the bigger hands are in this bundle because the ruled cure alone gained nothing and these two are read off `references/approved/creatures/S22-A` and `S22-B` (the crown's middle colour `#987b65` and `#b0987e`; hands about 0.12 by 0.53 m). All three are numbers in `stage.statue`; set `floor` false, `bronze` `#6e5a3c`, `hand` [0.07, 0.24, 0.05] and the stand-in is as it was.

Open, for your ruling: the hides. Three ways I can see, none built: the band's lower edge (R167, below: it brings the Listener in, the Statue only at 2 of 6); light behind the Statue from the room side (H11 shows a dark shape is nearly enough); the Play settings' edge light on the suit (`creatureGlow`, level 0 today, not mine).

## R167: the band's lower edge

- Keyboard: `stage.hide.band` in `config/rules.json`, drawn by `src/game/screens.js` (mine) as a mask that rides on the view: clear to 5.3 degrees under the middle, black from 10.4. The mouse still tips the view inside a hide, so a player who looks down 12 degrees sees the Listener; the checks hold the view level.
- Headset: `src/xr/hide.js` and `hide` in `src/xr/numbers.js` (the VR builder's): an opening in a shell 0.5 m off at eye height, 0.1 m tall for shut spots and 0.16 m for the others, black coming in over 0.05 m. Its lower edge is 5.7 or 9.1 degrees under the eye line (clear), 11.3 or 14.6 (black). It reads `stage.hide.dim`, not the band.
- A creature 1.0 m tall at 3 m: its top is 11.7 degrees under the eye line, its middle 20.5, its feet 28.4. A band of [38, 44, 76, 82] shows its upper half (clear to 21.7 degrees, black from 26.1). In the headset that is an opening whose lower edge is 0.19 m under the eye line at 0.5 m. `dim` need not change; the open part of the view grows from 12 hundredths (24 with the soft edges) to 32 (44).
- MEASURED with that band, six hides, desktop, my measure: the Listener is made out from 5 of 6 at 6 m and 6 of 6 at 3 m (0 and 0 with the band as it is); the miss is H22 at 6 m, stood 40 degrees off. The Statue: 0 of 6 at 6 m, 2 of 6 at 3 m (H22, where it covers a bright thing, and H11).
- H2 and H9 are crouch spots (eye 1.0 m) and already have the Listener at the eye line; the other 21 hides are stand.

## R168: the frame of the hide the player is in

Not meant. The frame (two posts 0.06 m wide at 0.4 m to either side, a bar across, dull green) marks the way in and stands up to 0.5 m from the way in toward the spot, so from inside it stands in the view. Yes, I would leave it out while the player is hidden in that hide, and leave the other hides' frames as they are: a few lines in `src/game/things.js`. Not built before your ruling.

## R169: a hide whose furniture the room shapes

Yes, the game can leave out its own frame for such a hide. Nothing is built; no room on build lists `own_furniture` yet, so what follows is read from the code, not measured.
- In `src/game/`: `src/main.js` already reads `data/rooms.json`; a hide a room lists under `own_furniture` gets a mark. For a marked hide `screens.js` puts on no band (the `among` view of `stage.hide.views` is already "no slot"; whether any dim stays over the whole view is a number for you), and `things.js` draws no posts on nights it is open. About 20 lines. The boards the night nails across on nights it is shut stay the night's, and must fit the room's opening: I need its place and size from the room's record.
- What the room must then give: the player's eye is at the spot's x, y in `data/map.json`, 1.62 m up (1.0 m in a crouch spot), turned to the look point. The furniture must be hollow there, its opening on the line to the look point, its inside faces drawn, and nothing of it nearer than a hand's width to the eye. The mouse still turns the view inside; the player then looks at the inside of the boards.
- Headset: `src/xr/hide.js` would not show its shell for a marked hide (the VR builder's; a line or two). A real head leans, and can lean through a board 0.3 m off; what stops that is the VR builder's to say. UNKNOWN to me.
- Getting in (1.2 s) and out (0.8 s): the rules and the times do not change. The body is slid in a straight line from where it stood to the spot, and out to the way out. With real boards the eye passes through whatever stands on that line, so either the opening is on the way-in line, or the page goes black for the pictures in which the eye is inside a board (a few lines in `screens.js`, mine).
- The checker's `hidesee`: it measures the picture as drawn, so with no band the whole height counts and a low creature is in the picture. But an opening a third of the view wide shows about 18 degrees to either side of the look point (worked out from fov 75 at 16:9, not measured), and the check stands a creature up to 44 degrees off. At H1 the creature today stands 20 to 29 degrees off: it would be behind the crate's boards unless the opening and the look point face where it comes from.
- The flashlight inside (R99, `lightPast`) works as it does now: it is drawn past the furniture's face on the line to the look point.

## H1, in one line

The band is as wide as the view, so the creature 20 to 29 degrees off is in view; what covers it is the frame's right post (26 to 30 degrees off). A look point alone would bring a post nearer the middle. Cure by R168, no look point.

## R157: which of the five the night draws

- H4 figures and H9 trolley: the night draws only the frame or the boards at the way in. The sheeted figures and the trolley are the room's and stay when the hide is shut. Each needs a named shape from the room builder that the night can leave out.
- The Listener's crate (storage, 24.8, 2.6): the night draws nothing. Needs a shape.
- The cleaning cart N12 (15.6, 10.55) and the stacked chairs N13 (25.8, 10.55): drawn by the night already, each as a brown block 0.26 by 0.3 by 0.26 m, and as a flat patch 0.5 by 0.03 by 0.5 m once used. A real shape would need both states.

## R161

Taken: coats on the rail at H21 and the curtain at H19 as night things, shown when the hide is open and left out when shut. After R162 and R137.

## rooms-b-09, where the game draws or moves a thing

- H16 (wolves): the game draws the hide's frame at about (40.7, 14.0), 0.86 m wide and 1.9 m tall, stands the player at (38.6, 14.0) looking toward (37.6, 17.8), with the way in at (41.2, 14.0). The wolves must leave those and the line between them clear. Where they stand is UNKNOWN to me.
- J10 (cabinet at 26.15, 39.0): the game draws a box 0.34 by 0.44 by 0.34 m at (26.15, 1.25, 39.0) with a tell-tale 0.1 by 0.1 by 0.36 m at 1.37 m (red, blinking while broken); the hand works it from (26.9, 39.0). A cabinet must not cover them.
- N25 (ropes, 51.2, 33.6): the game draws a block 0.26 by 0.3 by 0.26 m there, a flat patch once knocked. The body walks by `data/free.u8`, not by the room's shapes, so ropes should run only where the floor is already shut.

## Findings for others

- Room builder C's R135 numbers were from the world's stand-ins (`buildStandIns` in `src/world/greybox.js`), not the night's.
- `tools/madeout.mjs` in hides mode also prints `figure` and `behind`: there they are means over 1,500 to 2,300 squares, most of them picture noise, not the figure's own. Do not read them; I will drop them in `night-13`.

## What is next

`night-13`: R162 first, then R137, the look points for H2, H8, H9 and H10, R161. R167, R168 and R169 after your rulings.

REQUEST: a `madeout` script in `package.json` (`node tools/madeout.mjs`) if you want it run as the others are. I did not add it.

## What the lead did with it

- Word for word as attached. What the lead did is in `kit/mail/night-builder-37.md`.
