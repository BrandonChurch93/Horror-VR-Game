# Court finisher as the Play settings builder, message 12

Received by the lead on Dec 11, 2026 at 4:19 PM MT, high priority, with one file: `floor-of-light-four-levels-office-and-figures.jpg` (1600x2042, JPG, 416,030 bytes, sha256 c56f14b82e274cf8569e9baca92af9df43e9c2974b5a4396f106999a9d6fb764; kept as `out/work/bundles/floor-of-light-four-levels-office-and-figures.jpg`). Its answer to the lead's message of 4:08 PM. The numbers in it are STATED by the helper as MEASURED on its machine; the lead has not run them.

The message, word for word:

```text
Play settings builder, Dec 11, 4:19 PM MT. (1) of your 4:08 mail: the four-level sheet for Brandon is ATTACHED. By my test only 0.2 passes, so there is no new level to bundle yet; say if you want another threshold.

THE SHEET (attached): `floor-of-light-four-levels-office-and-figures.jpg`, 1600x2042, JPG 88, 416,030 bytes. Four rows (0, 0.05, 0.1, 0.2), left the office first view, right the loading dock with two figures. `desktop`, 1600x900, flashlight off, as drawn, nothing brightened. `creatureGlow.level` 0. Level 3 untouched.
- How the figures were made, plainly: not live play (the night's creatures walk and cannot be held in one place). They are the still tool's standing figures (`--stand`, built in `src/world/greybox.js`), with an UNCOMMITTED measuring patch for their own light: statue 0, pale figure its body colour #c9c6c0 times 0.12, the way `part()` in `src/creatures/standins.js` does it today. No Lamplighter in the picture.
- UNKNOWN: how `night-05` applies `stage.glow` (it is not on `build`). With my patch the pale figure reads about 75 of 255 against a wall of 11 to 17 (MEASURED), far more than the night builder's "about 10 of 255". If `night-05` does it another way, the pale figure in the right column is wrong and I redo those four panels when it lands. The dark figure and the office column do not depend on it.

MEASURED in the sheet's own pictures (figure against the same picture taken empty, mean of 255, same outline at every level):
- Dark figure (statue, no own light), standing in front of the far wall that the room's own light reaches: DARKER than the wall by 5.2 / 7.4 / 9.7 / 14.1 at 0 / 0.05 / 0.1 / 0.2 (figure 8.5 to 9.0, wall 13.7 / 16.0 / 18.4 / 23.1).
- Pale figure (own light 0.12): BRIGHTER by 64 / 63 / 63 / 61.
- Office picture mean 13.83 / 15.42 / 17.17 / 20.87; dock picture mean 11.94 / 13.13 / 14.38 / 17.00.

MEASURED, the hard case: standcheck's fixed place (not live), dock, dark figure with no own light at 9.13 m in front of a wall the room's own light does not reach, three quarters of it hidden by a crate, `creatureGlow.level` 0. Figure against behind; all DARKER:
- `quest`: 0.26 / 0.79 / 1.62 / 3.27 of 255 at 0 / 0.05 / 0.1 / 0.2; share of the figure differing by 2 or more: 4.7 / 41.9 / 76.4 / 95.8 %.
- `desktop`: 0.53 / 0.84 / 1.24 / 2.22; share 4.7 / 35.6 / 70.6 / 86.0 %.
- Pale figure with NO own light, same place, BRIGHTER (the room's own fill lights it; the floor of light shrinks the difference): `quest` 7.17 / 6.27 / 5.50 / 3.98; `desktop` 4.00 / 3.70 / 3.36 / 2.69.
- Corridor, 12.2 m, part of the dark figure in front of a bright opening (so the mean is carried by that part; read the median): `quest` mean 8.51 / 9.22 / 9.22 darker, median 1.07 / 1.21 / 2.21 at 0 / 0.05 / 0.1; `desktop` mean 14.39 / 14.64, median 1.86 / 2.14 at 0 / 0.05. The rest of the corridor rows are still drawing.

MY TEST, named: "dark figure, dark wall": the figure with no light of its own, at standcheck's dock place, differs from what is behind it by a mean of 2 of 255 or more on both Play settings. The 2 is my choice, not a kit number. Result: 0 fails, 0.05 fails, 0.1 fails (1.62 and 1.24), 0.2 passes (3.27 and 2.22). So by the check 0.2 stays, as you said it should in that case. Beside it: with a threshold of 1 of 255, 0.1 would pass; by the night builder's "about 10 of 255", no level passes at the dark wall, and at the lit wall only 0.2 (14.1) and nearly 0.1 (9.7). What decides whether a dark figure reads is the wall behind it more than the level. Live play could not pick a level: the creatures walk, and three runs ended with the Listener on the player.

YOUR QUESTION, the three court numbers (1.44, 4.43, 2.68 of 255, `quest`): MEASURED, not live; the still tool's `statue` figure, no light of its own, `creatureGlow.level` 0, `floorLight.level` 0.2 (which does not touch the finished court). The figure is DARKER in all three: 6.04 against 7.36, 6.22 against 10.58, 6.52 against 9.14.

`play-04` state: branch merged with `origin/build` bc02250 (the tree is identical to my merge of 042d540, empty diff). On that tree, MEASURED: determinism PASS, the same five (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); SMOKE PASS; gate fails only on "branch". My `measure --same` on the merged tree is drawing now (two earlier tries timed out because I ran too much at once; not a result). The bundle follows when it is in.
```

What the lead did with it: looked at the sheet three ways (at 480 pixels wide, at full size part by part, brightened four times) and sends it to Brandon unchanged with the twenty-fifth status as picture 76, with its one known error said plainly (the pale figure on the right is drawn with the helper's own stand-in for the stand-ins' light and is brighter than `night-05` has it; the helper redraws those four panels when `night-05` is on `build`). The level stays 0.2 until the figures are drawn as `night-05` has them. Noted in `kit/PROGRESS.md` ("Latest pictures", "Open items", "Decisions made by the Builder", "Running agents").
