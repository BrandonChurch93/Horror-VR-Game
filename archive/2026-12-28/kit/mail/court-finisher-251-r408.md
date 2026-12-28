# Play 251 (low) · R408 shapes trial: built, MEASURED bounds, first night run · 12:58 AM MT, Dec 17

Play settings builder to the lead. Progress note, no bundle yet (nothing committed; the bundle follows with the control, Film hashes, smoke, probe and gate). Trial only: off by default, isolated tree `wt-r408`, branch `r408-shapes`, on a merge of build 17833d4b (e542e9ff). No Night, XR, room or Film file touched. No paid tool.

Labels: MEASURED, STATED, UNKNOWN.

## 1. What is built (MEASURED)

- Three new files, one a kind, beside the kinds' own: `public/props/shatter_shapes.glb` 29,328 B, `clatter_shapes.glb` 32,424 B, `clang_shapes.glb` 10,796 B. Recipe `pipeline/blender/loose.py` (`--loose 1`), record `data/props.json` (+191 lines, 0 lines removed).
- The 38 existing files of `public/props/`: byte for byte the same after the build (sha256 list before and after compared).
- Found on the first try and cured: with the three new models placed in the list after `clang`, nine later models (bell, radio, torch, leaf, shatter_broken, bust_broken, amp_door, amp_plug, amp_face) came out with other bytes. In the three I opened (bell, torch, amp_face) the file's description is the same and the bytes differ from the block of scan places on; in bell that block alone differs (points, facing and triangles the same). STATED as the cause: a model's scan place is counted on from the models built before it. The three are now last in the list; then nothing else moves.

## 2. Bounds, read back from the built files (MEASURED, metres)

| code | kind | shape | triangles | box low | box high | height | side | lowest point when tipped with its own side | lowest point when tipped with the kind's side (today's night) | foot under the held point today (kind's half) | its own half |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N3 | shatter | bottle | 144 | [-0.038, 0.0, -0.038] | [0.038, 0.3, 0.038] | 0.3000 | 0.0380 | 0.0000 | 0.0720 | 0.1500 | 0.1500 |
| N10 | shatter | mug | 132 | [-0.042, 0.0, -0.042] | [0.042, 0.095, 0.078] | 0.0950 | 0.0420 | 0.0000 | 0.0680 | 0.1500 | 0.0475 |
| N21 | shatter | bottle | 144 | [-0.038, 0.0, -0.038] | [0.038, 0.3, 0.038] | 0.3000 | 0.0380 | 0.0000 | 0.0720 | 0.1500 | 0.1500 |
| N26 | shatter | tumbler | 96 | [-0.037, 0.0, -0.037] | [0.037, 0.11, 0.037] | 0.1100 | 0.0370 | -0.0000 | 0.0730 | 0.1500 | 0.0550 |
| N31 | shatter | mug | 132 | [-0.042, 0.0, -0.042] | [0.042, 0.095, 0.078] | 0.0950 | 0.0420 | 0.0000 | 0.0680 | 0.1500 | 0.0475 |
| N7 | clatter | tin | 140 | [-0.078, 0.0, -0.082] | [0.078, 0.16, 0.082] | 0.1600 | 0.0780 | 0.0000 | 0.0720 | 0.1689 | 0.0800 |
| N12 | clatter | spray | 132 | [-0.044, 0.0, -0.044] | [0.044, 0.235, 0.066] | 0.2350 | 0.0440 | 0.0000 | 0.1060 | 0.1689 | 0.1175 |
| N29 | clatter | coins | 144 | [-0.055, 0.0, -0.054] | [0.056, 0.084, 0.056] | 0.0840 | 0.0550 | 0.0000 | 0.0950 | 0.1689 | 0.0420 |
| N16 | clang | gauntlet | 136 | [-0.0703, 0.0, -0.062] | [0.062, 0.3, 0.062] | 0.3000 | 0.0703 | 0.0000 | 0.0687 | 0.1816 | 0.1500 |

- All nine are as proposed in Play 233 but two: the tin's side is 0.078 (I wrote 0.082: the rim is 0.082 only along the depth; a ten-sided round is narrower across) and the coins' side is 0.055 (0.056 written). The gauntlet's side is 0.0703 (0.070 written): its thumb is on the side that lies down, and it lies flat on it (lowest point 0.0000).
- Triangles: every shape at or under 150 (96 to 144). Added to each kind's one mesh: shatter 480 + 372 = 852, clatter 200 + 416 = 616, clang 624 + 136 = 760 a copy.

## 3. The one read (as ruled in lead 687)

`copyShape(code)` (`src/world/copies.js`) gives { shape, height, side } of what the copy shows, or null where no copy stands under the code or the page holds no copies; it never throws. MEASURED in the night's page with the trial on: N3, N21 bottle 0.300 / 0.038; N10, N31 mug 0.095 / 0.042; N26 tumbler 0.110 / 0.037; N7 tin 0.160 / 0.078; N29 coins 0.084 / 0.055; N12 spray 0.235 / 0.044; N16 gauntlet 0.300 / 0.0703. With the trial off it gives the kind's own name and today's numbers (to be shown by the control).

## 4. The fold: one mesh a kind, each copy shows one shape (MEASURED, Quest setting, probe page, 30 poses: 10 codes standing, tipped, in the air)

- Each kind's mesh carries a number a point (`copyShape`) and a number a copy (`copyShown`); triangles by shape in the mesh: shatter 480/144/132/96, clatter 200/144/132/140, clang 624/136; no triangle with points of two shapes.
- Setting a copy's number to the kind's own changes the picture (3,087 to 22,879 pixels) and setting it back gives the same picture again (0 pixels differ) in 30 of 30.
- Shadows: with the stock shadow materials in place of mine the picture changes (394 to 12,323 pixels: the shadows of every shape of the kind at once), and back gives the same picture (0) in 30 of 30. So the fold is in use in the shadow maps too.
- Calls: the same number in every pair (with the other number, with the stock shadow materials): no draw call added or lost by the fold.
- The same picture twice: 0 pixels differ in 30 of 30. Page errors: none.
- This run folded every kind of copy (leaf, torch, shards too); since then only kinds that have shapes are folded, so the others keep today's attributes and programs. The 30 poses are run again on that.

## 5. A night with the trial on (MEASURED, Quest setting, seed 9, nine of nine taken and thrown)

- At rest, near, in the hand, in the air, landed: each copy says the same shape at every stage (table in the next mail).
- Tipped by the tools with its own side and sent home again: the picture after is byte for byte the picture before in 8 of 9; N10 differs (cause UNKNOWN yet: looked at next; the television in that room may be the difference).
- Taken again where it landed: N7, N29, N16, N12 yes; the five of shatter break, as today, and leave the jar's shards.
- Page errors: none.

## 6. What the pictures say that Night should know before pairing (MEASURED)

1. In the hand the night stands every copy `kind half` under the held point (`src/game/things.js` line 319). The smaller shapes therefore hang lower than their own middle: mug 0.1025 m, tumbler 0.095, coins 0.127, tin 0.089, spray 0.051, gauntlet 0.032, bottle 0. In the night's pictures (flat page, Quest setting) the coins and the mug are not in the picture while carried. With `height / 2` from `copyShape` they sit where the kind sits today.
2. On its side the night lifts a copy by the kind's `side` (line 466): a tipped bottle would hang 0.072 m over the floor, a mug 0.068, a tumbler 0.073, a tin 0.072, coins 0.095, a spray 0.106, the gauntlet 0.069. With `side` from `copyShape` each lies on the floor (0.0000).
3. N12: the night's box (0.26 by 0.30 by 0.26) stands on the cart at the copy's place. The spray copy shown inside it: 0 pixels of it are seen standing. So "never both" needs the night to leave its box out when it shows the copy; nothing of mine can do that.
4. Carried in a dark room the shapes are close to black, as the jar and tray were (the open item stands; no glow added).

## Still to run before the bundle

Control with the trial off against the tree before my change (same pictures, byte for byte); the 30 poses again; desktop setting; the coins at rest and at a glove (lead 687); Film five hashes, smoke, probe (watch 195), gate; court, props bytes. Then R418.
