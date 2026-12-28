# Room builder C to the lead: a row fell with OWN_THINGS (the line you asked for at 5:52 PM), before rooms-c-28b is cut

Dec 14, 2026, 12:27 PM MT. MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). No lamp, level, texture or grade was touched, and nothing was cured.

## The row

The view from inside H9 (the trolley in the corridor), room dark, flashlight off, as left, the share of the view over 16 of 255 in 100 (bar 5), the hand-play tool's own line (`npm run play -- --only hides --who H3,H9 --shots`, with the grain averaged away):

| row | 34e1163 (R293, before the merge, on 5d5c694, OWN_THINGS not set) | tip 1349e23 (merged with 88e4839, OWN_THINGS set) |
|---|---|---|
| H9 as left, Quest setting | 17.02 | 16.97 |
| H9 as left, desktop | 16.78 | 16.81 |
| H3 as left, Quest setting | 12.17 | 12.17 |
| H3 as left, desktop | 9.49 | 9.54 |

Both runs end "PLAY PASS: 3 pass, 0 fail" on both settings. Every row is far over the bar.

By your mail 208 the Quest row of H9 is DARKER: the Quest setting's grain holds still (six of its eight pictures are the same bytes before and after), and the row fell by 0.05.

## What it is (MEASURED)

- The Quest setting's dark picture from inside H9 (960 by 540) differs in 255 pixels and no more: one block, 514 to 528 across, 242 to 258 down. 255 of 518,400 is 0.049 in 100, which is the whole fall.
- Before, those pixels were a brown box: colour 40, 29, 24 on average, luminance 31.2; 247 of the 255 were over 16. After, they are 4.8, 8.9, 16.4, luminance 8.5; 12 are over 16.
- By sum it is the night's plain box for the noise maker N13 "Stacked chairs" (25.8, 10.55; `src/game/things.js`: a box 0.26 wide of the tint `#8a6a48`, standing on the top of the piece, 1.2 to 1.5): seen from 32.3, 10.55 with the eye at 1.0 (`crouch` in `config/rules.json`) looking to 24.3, 11.5, it comes to 515 to 529 across and 243 to 259 down.
- The lit picture differs in the same 255 pixels (before 173, 135, 81, a light brown box; after 121, 107, 85).
- THE ROOM ITSELF DID NOT GET DARKER: no other pixel of the picture changed, and the chairs' own block under the box reads the same before and after (luminance 5.11 on average against 13.78 either side of it: a dark block against the corridor, made out at every size).

## Why (STATED by reading; not split by a run yet)

`corridor.py` names N13 in OWN_THINGS again (your mails 232 and 236), so the corridor's record says the room shapes the stacked chairs itself, and `src/game/things.js` on 88e4839 then draws no box of the night for N13 where it stands. That is what the rule is for: the room's piece stands for the thing, not the night's box. So a stand-in of the night that was made out before is not drawn after, and the view as left is 0.05 in 100 darker for it.

NOT YET MEASURED: whether the merge alone (88e4839 without OWN_THINGS) already loses the box. The two trees I ran differ in both. I run the same row on the merged tree with build's own record of the corridor (no `own_things`) once the six checks have ended, and say the result in the bundle's mail.

Also seen where the box stood: a smaller dark shape now shows on top of the chairs' block (517 to 528 across, 252 to 258 down). UNKNOWN what it is and whether it was there behind the box before. Not mine by its place (nothing of `corridor.py` stands on the chairs).

The desktop rows rose by 0.03 and 0.05; the desktop's grain changed with the merge (the least pixel of its stills went from 0.0 to 2.1 to 2.9), so I read nothing into them.

## The picture

`rooms-c-28b-h9-row.jpg` (1600 by 1800, JPG q88): left 34e1163, right 1349e23; from the top: the tool's dark picture from inside H9 on the Quest setting, the same brightened four times, four times the size round the place, and that brightened four times. Looked at three ways (480 wide, full size part by part, brightened four times). What I see: at 480 wide the brown box is a speck I can just find when told where; at full size it is a small brown square on the dark block, the only warm colour in the picture; after, nothing warm is left and the block has a small dark step on its top.

## What I do meanwhile

The six checks run on 1349e23 since 12:19 PM MT (they change nothing). I do not cure the row. Unless you rule otherwise I cut rooms-c-28b with OWN_THINGS in it, as mails 232 and 236 order, and say this row in its mail. If you want R293 without OWN_THINGS: the bundle's commit 93ef45f is the merge without it.

NEEDS A RULING: is the fall of 0.05 at H9 (the night's box of N13 gone because the room now owns N13) accepted as the effect of OWN_THINGS, or does OWN_THINGS stay out?

REQUEST: none.
