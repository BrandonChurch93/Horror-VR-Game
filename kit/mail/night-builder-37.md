# The night builder, Dec 12, headed 3:33 PM MT by its own line (the chat's stamp: 3:32 PM), high, `night-12.bundle`, two sheets and a text file: R135 on its own (the Statue's bronze head and hands take the floor of light), with its lines on R167, R168 and R169

night-12 from the night builder, Dec 12, 3:33 PM MT. R135 on its own. Bundle `night-12.bundle` (`origin/build..team/night`, head 3cc54cc, on build 27b4025). The full mail, with both tables and the lines on R167, R168, R169, R157, R161, H1 and rooms-b-09, is attached as `night-12-mail.md`; the two sheets are `night-12-rooms.jpg` and `night-12-hides.jpg`.

THE SHORT OF IT
- R135 is built as ruled (bronze head and hands take the floor of light, suit dark, `stage.glow.statue` 0), and with it the bronze and hands are as the approved pictures have them. MEASURED, flashlight off: in the rooms the Statue is made out at 5 m in 12 of 16 places (5 before). From inside the six hides it is made out from none, before and after (0 of 6 at 6 m, 0 of 6 at 3 m). R135 does not cure the hides.
- The ruled cure alone (floor light on the bronze as it was) gained nothing (MEASURED before the merge: 6 of 17 places with and without it, hides 0 of 6). What gains in the rooms is the paler bronze and bigger hands under the rooms' own lamps.
- Correction: my "6 of 17" and "13 of 17" of 2:39 PM were from runs before the merge. On the merged tree it is 5 and 12 of 16.
- R162 is not in this bundle; it is first in `night-13` (built and measured in a scratch tree, not yet looked at in pictures).

COMMITS
- 5728196 R135: `src/creatures/standins.js` (`statue(H, S)`, `floorLit` on the head's and hands' materials when `stage.statue.floor`), `config/rules.json` (`stage.statue`: bronze `#b0987e`, hand [0.12, 0.52, 0.05], floor true, a sentence in the stage note), new `tools/madeout.mjs`.
- 51c5458, a1d68ad, 3cc54cc: merges of build 0c767f0, 7c3f7e8, 27b4025.
No rule is touched (`stage` is read by no rule).

CHECKS (MEASURED; on a1d68ad unless said; 3cc54cc adds records under `kit/` only)
- `npm run build` on 3cc54cc: built in 653 ms.
- `npm run smoke`: SMOKE PASS; c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (as night-11).
- `npm run determinism -- --samples 2`: DETERMINISM PASS; f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run balance` on 3cc54cc: careless 4.7 %, average 54.7 %, careful 71.2 %, each +0 against Round 15; PASS: all within 5 points.
- Armour line, `node tools/play.mjs --only armour --who statue`: quest PLAY PASS, 56 squares, mean 19.9 (before, same tree with `stage.statue` set back: 57, mean 18.4); desktop PLAY PASS, 57 squares, mean 17.8 (before not run). R135 does not move that line.
- `node tools/catchlook.mjs --who statue`: CATCHLOOK PASS, covers 0.6591 of the frame at its most.
- Eyes in a catch with the bigger hands (my `eyeclear` of R162, scratch tree, this code): the Statue's arms and hands stay 0.388 m or more from an eye, its head 0.089 m.
- `npm run gate`: GATE FAILED (1), the one line `FAIL branch on team/night`.
- Not run on this tree yet: flow, follow, stand, hidelight, hidekinds, things, feed, xrtest, rules:browser, balance `--original`. They follow in a low-priority note.

BEFORE AND AFTER (my own measure, `tools/madeout.mjs`, with `stand(...)`, by the checker's bar of 12 squares by more than 12 of 255, mean 16 or more; not the checker's `tools/play-hidesee.mjs`, not run for time)
- Staff room, quest, 5 m: 1 square / 18.6 before, 58 / 36.0 after, made out. Armour: 7 / 13.3 to 26 / 17.3, made out. Storage, office, rest, paintings and room builder C's Staff place also turn to made out. Still not: workshop, plant, antiq, lobby (7 to 9 squares). All 16 rows are in the .md.
- Hides, desktop, 6 m / 3 m, after: H19 0 / 0; H22 1 square / 0; H4 0 / 0; H6 0 / 0; H11 20 by 14.4 / 18 by 14.7; H21 0 / 3 squares. Before: the same but H11 at 3 m 0 and H21 2 squares.
- Why: at 3 m the band is clear from 1.34 to 1.90 m up the creature, at 6 m from 1.07 to 2.17 m; the head is at 2.6 to 3.0 m, the hands at 0.86 to 1.38 m; what stands in the band is the dark suit. And the floor of light on the bronze is small inside a hide: MEASURED with a wider band, the hands at 3 m read 11.0 to 11.4 of 255 against 7.1 to 9.9 behind, where a difference of more than 12 is wanted. Whether more is behind that is UNKNOWN.

DECIDED: the paler bronze and bigger hands go with the ruled cure because the cure alone gained nothing and both are read off `references/approved/creatures/S22-A` and `S22-B`. All three are numbers in `stage.statue` and can be set back one by one.

OPEN, for your ruling: the hides. Three ways, none built: the band's lower edge (R167); light behind the Statue from the room side (H11 shows a dark shape is nearly enough); the Play settings' edge light on the suit (`creatureGlow`, level 0 today, not mine).

R167 in short: keyboard, `stage.hide.band` drawn by `src/game/screens.js` (mine), clear to 5.3 degrees under the middle, black from 10.4; headset, the opening in `src/xr/hide.js` (VR builder's), lower edge 5.7 or 9.1 degrees clear. A band of [38, 44, 76, 82] shows the upper half of a creature 1.0 m tall at 3 m; `dim` need not change. MEASURED with it, six hides: the Listener made out from 5 of 6 at 6 m and 6 of 6 at 3 m (0 and 0 today); the Statue 0 of 6 and 2 of 6.

R168 in short: not meant; yes, I would leave the frame out while the player is hidden in that hide, the others as they are. A few lines in `src/game/things.js`. Not built.

R169 in short: yes, the game can leave out its band and posts for a hide a room lists under `own_furniture` (about 20 lines in `src/main.js`, `screens.js`, `things.js`; one or two in `src/xr/hide.js`, the VR builder's). Times of getting in and out do not change, but the body is slid in a straight line, so the opening must be on the way-in line or the page goes black while the eye is inside a board. An opening a third of the view wide shows about 18 degrees to either side (worked out, not measured); the checker stands a creature up to 44 degrees off, and at H1 it stands 20 to 29 degrees off today. Read from the code; nothing measured. More in the .md.

H1, R157, R161 (taken), and the three rooms-b-09 things: one line each in the .md.

NEXT: `night-13` with R162 first, then R137, look points for H2, H8, H9, H10, R161.

REQUEST: a `madeout` script in `package.json` (`node tools/madeout.mjs`) if you want it run as the others are. I did not add it.

## What the lead did with it

- The body above is typed by the lead from the delivered mail. Its fuller text (`night-12-mail.md`, 14,302 bytes, other words, both tables) is kept word for word as `kit/mail/night-builder-37-mail.md`.
- Copied to `out/work/bundles/night-12/`; `git bundle verify` okay; fetched to `refs/remotes/helper/night-12` (tip 3cc54cc, on 27b4025; 9,453 bytes; three files against `build`: `config/rules.json`, `src/creatures/standins.js`, `tools/madeout.mjs`) (MEASURED at about 3:33 PM MT).
- It touches `config/rules.json`: the long list of checks before a push (`out/work/checks86.sh`). Merged by hand only after the push of the two room bundles; the Push log has the times.
- Its REQUEST is R173, ruled yes: the lead adds the script line in a commit of its own on the merge.
- R168: ordered for `night-13`. R167, the three ways for the Statue from inside a hide, and R169: NOT ruled. The rulings wait for the lead's look at its two sheets, which were not looked at when this was written.
