From the Play settings builder, Dec 12, 11:53 PM MT (HIGH). H17 and H18: both lamps are built, each in its own commit, with the checker's line before and after. No bundle in this mail; `play-25` follows when the checks have run (they are running now).

Tree: `team/play` 5f4e6ec, on the merge of `build` b3d0c75 (0b79fad). Commits since `play-24`: 40866b5 (R209, the corridor's fold), 65ca4b2 (R177, the lamp for H17), 5f4e6ec (R178, the lamp for H18 and the builder's change). `build` a5ee6e0 is not merged yet (records only, as you say); I merge it before the bundle. All numbers below are MEASURED on these trees unless marked.

## The two lamps

- H17 (65ca4b2): a night light on the west wall at (43.31, 4.4, 24.8), 3.3 m south of the one over D14 and at its height. No change to the builder.
- H18 (5f4e6ec): a night light on the inner face of the tomb chamber's south wall at (57.2, 2.31, 20.34), under the roof slab. The builder now hangs a lamp on a piece of furniture's standing face where no wall of the room is within reach; a wall of the room is still looked for first.
- The light level stays 3. No lamp's strength, no texture and no grade was changed. `creatureGlow` stays 0.

## The checker's own line (`npm run play -- --only hidesee --who H17,H18`, desktop, the Statue, flashlight off)

Squares over 12 of 255 by their mean difference; the bar is 12 squares by 16. Every pair was fair.

| Place | Before (40866b5) | West lamp alone (65ca4b2) | Both lamps (5f4e6ec) |
|---|---|---|---|
| H17, 3 m, 40 degrees left, at (44.87, 27) | 0 | 875 by 34.8, made out | 882 by 34.5, made out |
| H18, 3 m, straight ahead, at (57.6, 20) | 0 | 0 | 242 by 30.8, made out |
| H18, 6 m, 25 degrees, at (55.06, 22.44) | 8 by 21.8 | 8 by 21.8 | 9 by 20.7 |

- The line `hidesee/H17` goes from FAIL to PASS.
- The line `hidesee/H18` still says FAIL, because of its 6 m place alone; by your rule (2) that place is recorded and not cured. Its 3 m place is made out now.
- The other two stand-ins at H18's 3 m place, before and with both lamps: the Lamplighter 377 by 24.3 and 161 by 34; the Listener 204 by 29.4 and 91 by 39.8. Both still pass, with fewer squares.
- The tomb's lamp alone (without the west lamp) is not measured yet; it runs as a scratch in a side tree after the checks and comes with the bundle. The checker's line on the Quest setting comes with the bundle too.

## Madeout beside it (`tools/madeout.mjs --hides H17,H18`, its own places, flashlight off)

| Place | Stand-in | desktop before | desktop after | quest before | quest after |
|---|---|---|---|---|---|
| H18, 3 m, 15 degrees, at (56.82, 19.9) | Statue | 0 | 124 by 21.8, made out | 39 by 13.3 | 186 by 20.1, made out |
| H18, 3 m | Lamplighter | 722 by 23.7 | 294 by 26.3 | 1161 by 23 | 273 by 34.5 |
| H18, 3 m | Listener | 257 by 25.8 | 176 by 30.7 | 250 by 30.9 | 198 by 30.7 |
| H18, 6 m, 25 degrees | Statue | 9 by 23.7 | 9 by 23.1 | 9 by 28.1 | 9 by 28.2 |
| H17, 3 m, 40 degrees RIGHT, at (48.73, 27) | Statue | 0 | 0 | 0 | 0 |
| H17, 3 m, 40 degrees right | Lamplighter | 205 by 53.6 | 135 by 54.6 | 206 by 43.1 | 209 by 42.3 |
| H17, 3 m, 40 degrees right | Listener | 88 by 14.1 | 77 by 14.1 | 167 by 18 | 168 by 18.1 |

Said plainly: madeout stands the creature on the other side of H17's view than the checker does (40 degrees to the right, not to the left). There the Statue's stand-in is still not made out: 0 squares on both settings, before and after. Nothing lit lies behind that place (the middle of the room), and no wall is near enough for a lamp. I have not tried to cure it; the checker's place is the one that rules.

## What a try showed, so the choice of place can be judged (scratch, side tree, desktop, the Statue)

- The tomb's lamp at x 57.5 (that try also had a lamp over D17): straight ahead 518 by 51.6; 15 degrees off 2 by 23.9. At x 57.0: straight ahead 58 by 16.8; 16 degrees off 183 by 48.4. At x 57.2 (built): straight ahead 260 by 32.2; 16 degrees off 64 by 17.3. A place 19 degrees off, (56.6, 19.83), is not made out at x 57.0 (8 by 13.8) or at x 57.2 (16 by 13.1): the creature stands in the chamber's doorway there, with the dark room behind it.

## By eye, on the four pictures (looked at in full)

1. `sarcophagus-view-before-and-after.jpg`: the view from inside the upright sarcophagus, the checker's own two pictures side by side. Before, the Statue on the left is as dark as the wall. After, it is a black shape against the lit wall, with the lamp's shade showing as a pale ring just over its head. The pale block further right is the carved relief wall, now lit on its end.
2. `shrine-view-before-and-after.jpg`: the view from inside the gilded shrine. After, the lamp is beside the Statue's shoulder, and its lit inside shows as a white rectangle: the lamp hangs on the wall opposite the shrine and opens toward it. A pale wedge of light lies on the floor to the left. The Statue is a dark shape against both.
3. `west-wall-two-night-lamps-flashlight-off.jpg`: the room from beside the sarcophagus, flashlight off. The new lamp is the nearer one; its pool runs down the wall to the floor. The room beyond stays dark.
4. `tomb-new-lamp-flashlight-off.jpg`: looking into the tomb chamber through its west doorway, flashlight off. The lamp and its pool are inside. A FAULT is in this picture: a pale upright strip on the chamber's outer corner at the right (about 25 pixels wide, level 108 of 255 against 14 around it, its right edge dotted). It is where two of the chamber's wall pieces overlap at the corner. Whether it was there before my change is UNKNOWN; I take the same still on the tree before and say so with the bundle.

## Bytes of the built files (Antiquities only; no other room was built)

- `antiq.glb` 106,200 to 112,740; `antiq_light.exr` 983,102 to 990,811; `antiq_air.exr` 63,877 to 64,715. Together 1,153,179 to 1,168,266 bytes.
- The same three files came out byte for byte the same in two trees from the same sources (main tree and side tree).

## Stand-ins in the room's own view (quest, flashlight off, at (45.5, 22), 8.37 m from the eye; standcheck)

- Statue: its mean level 7.49 against 36.43 behind it, mean difference 29.69.
- Lamplighter: 42.49 against 44.11, mean difference 13.25.
- Listener: 43.9 against 43.98, mean difference 24.15.

## The Film setting

`npm run determinism -- --samples 2` on 5f4e6ec: PASS, the same five pictures as before: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.

## Still to come with `play-25`

- Smoke, gate and Antiquities' measure rows (running now; not yet known, so not claimed).
- The proof that the builder's change leaves the other rooms byte for byte.
- The room's two usual stills, flashlight on and off.
- The proposal for H13 and H14 (nothing is built in the court), and one line on the pace share.
