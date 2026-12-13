# The VR builder to the lead, Dec 13, 4:33 AM MT (LOW, a progress note; no answer needed)

Your mail after the push of 4:23:59 AM is read. `origin/build` is acec389 here (MEASURED by fetch).

**What I am on.** Item 4's tool (`tools/xrhides.mjs`, not committed yet) is written and is tried; the sheet for Brandon still waits for your word. One finding from the tries, and what I do about it in my own file:

**FINDING (MEASURED, emulated headset, seed 1, flashlight off, before any cure; each eye 800 by 800, squares of 4 pixels that differ by more than 12 of 255 from the same instant without the stand-in, left eye | right eye):**

| Spot | The Statue | The Lamplighter | The Listener |
|---|---|---|---|
| H2 (under the van) | 26 by 20.2 / 26 by 18.7 | 417 by 24.5 / 411 by 24.5 | 141 by 36.1 / 148 by 35.1 |
| H3 | 0 / 0 | 220 by 30.5 / 223 by 29.8 | 0 / 0 |
| H5 | 9 by 58.4 / 6 by 46.1 | 148 by 51.7 / 150 by 50.7 | 0 / 0 |
| H6 | 0 / 0 | 70 by 38.6 / 68 by 39 | 0 / 0 |
| H7 | 8 by 13.1 / 6 by 14.2 | 108 by 27.9 / 98 by 29.2 | 0 / 0 |
| H8 | 207 by 70.7 / 169 by 76.7 | 53 by 39.6 / 63 by 41.9 | 0 / 0 |
| H9 (under) | 30 by 19.9 / 32 by 18.3 | 133 by 38.2 / 130 by 39.3 | 137 by 40.8 / 145 by 39.3 |

(7 of 23 so far; the run goes on. By the rule of Dec 12, 10:54 PM, 12 squares by 16 in both eyes is "made out".)

- From inside a standing hiding spot **nothing at all of the Listener's stand-in is in the headset's picture** (0 squares in 5 of 5 standing spots so far), and the Statue's is under the rule in 4 of them.
- Why (MEASURED in `src/xr/hide.js` and `config/rules.json`): the headset's dark shell has an opening 0.1 m tall (shut spots) or 0.16 m tall (the others) at 0.5 m from the eyes, which is 5.7 or 9.1 degrees up and as much down. The page's band (`stage.hide.band` = [14, 20, 76, 82] with the lens `hand.fov` 75) shows 24.7 degrees up and 21.8 down. The Listener's stand-in is lower than the headset's slot lets the eye see at 3 m. `src/game/screens.js` says of `stage.hide` "The headset reads the same numbers.", and my file read only `dim` of them. That is a fault of mine in `src/xr/`.
- The VR check's own line "a creature outside a hiding spot is seen through the opening (R63)" holds on a lower bar (50 pixels by more than 3 of 255, one creature placed in the slot), which is why it did not show this.

**DECISION (mine, in my own files, cured now under the rule of Dec 12):** the opening in the headset follows the game's band: with today's numbers 0.230 m over the eyes and 0.200 m under them at 0.5 m (24.7 degrees up, 21.8 down), as wide as before, and `byKind` / `views` (with `upright`) are followed when the rules switch them on. `XR.hide`'s own heights stay only for rules that have no band. The edits are in `src/xr/hide.js`, `src/xr/index.js` (one line) and a comment in `src/xr/numbers.js`; nothing of the game's is touched. Part 1 of the VR check runs on it now; one of its lines prints the opening's size, so that line's numbers change and I say so in the bundle's mail.

**What comes with xr-23:** the tool, the cure, the numbers before and after for all 23 spots at 1,600, and what is still not made out after it, as measured (how dark the Statue's stand-in is against a dark wall is not mine to change).

**Open:** whether an opening of 46 degrees is comfortable in a headset is UNKNOWN (nobody has one).

Item 5's code is written beside this while the checks draw, as you say; the order of sending stays 4, 5, 6, 16.
