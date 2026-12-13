# H14: where the page's eye stands, and why my stills and the headset differ

Play settings builder, 10:24 AM MT, Dec 13. Tree `team/play` 06e3884 (= `build` 8d36e09 merged; nothing of mine changed, nothing built, no bundle with this mail). `play-31` stays held; no crate change.

## The page's eye inside H14 (READ, `src/game/body.js` lines 128 to 137, `data/map.json` hide `scuB`)

- Place: the hiding spot's own place, (16.2, 39.0), the middle of the crate (15.4 to 17.0 by 38.2 to 39.8). The north boards' inner face is at z 38.242, so 0.758 m in front of the eye.
- Height: `hand.eye`, 1.62 m (posture "stand"); the eye eases to it and stays.
- Turned: to the way out, (16.2, 37.65), due north, level.
- Lens: `hand.fov` 75 degrees top to bottom (three.js), which is 107.5 degrees across at 16:9 (COMPUTED).
- My stills: same place, level, 75 degrees, 960 by 540, heights 1.50, 1.62, 1.70, 1.80 m, flashlight off, the capture page (`mode=capture`, take `spot`) with `stand=statue@16.2,36,180` against `creatures=0`; the band laid over afterwards by `out/work/h14/band.py`. The 9:31 AM table was on the setting `desktop`.

## The headset's eye (READ, `src/xr/hide.js`, `index.js`, `body.js`)

The shell stands at the spot's place at the head's own height (`s.eye = s.head.y + s.ry`), the opening 0.5 m in front (`XR.hide.far`) with the band's degrees. So the place is the same and the height is the head's. **Place, height and lens do not explain the difference.**

## What does explain it

1. **The setting explains the "band as now" line.** MEASURED on `quest` (new stills, `out/work/h14/nowq/`), Statue at 3 m: 1.62 m 12 by 22.4; 1.70 m **7 by 20.7** (not made out); 1.80 m 10 by 15.9 (not made out). The headset's 7 squares at 1.70 m is the same count (STATED by the VR builder: 7 by 16.8). My 9:31 AM figures (30, 20, 22 squares) were `desktop`. All of these squares come through the two thin 23 mm gaps above the opening; none through the opening (0 squares below row 100 of 135).
2. **With 88, 94 my stills count something the night does not draw.** MEASURED on `quest`: 1.62 m 43 by 22.2; 1.70 m 81 by 20.4; 1.80 m 88 by 20.0. Of these, 31, 74 and 78 squares lie in the opening, rows 107 to 116, columns 99 to 114 of 240: a dark patch on the moonlit floor 0.2 to 0.8 m west, 3.0 to 3.6 m from the eye of the Statue's place (COMPUTED from the columns), not on the figure. Take them away and 12, 7 and 10 squares are left; the headset has 8 at 1.70 m.
   - MEASURED on the checker's own game pictures (R216 run, `quest`, 1.62 m, with and without the Statue at 3 m): in those same 31 squares the two pictures are equal (16.0 and 16.0, greatest difference 0.00), where my still has 22.0 against 51.6. So the night's picture has no such patch.
   - READ (`src/main.js` line 341): "standIns.visible = false; // the game has its own, which move". The capture page's `stand=` figure is not the figure the night draws.
   - READ (`src/main.js` lines 126 to 153, `src/core/loading.js`, `src/world/mirror.js`): the moon's shadow picture is drawn when the page loads, when the setting or the take is set and after the mirror, not each frame.
   - UNKNOWN what the patch is. It looks like the stand-in's moon shadow (LOOKED AT, picture attached), but a trial in a scratch tree with `castShadow` off on all three stand-in meshes (`src/creatures/standins.js` lines 12, 23, 99) gave the same still byte for byte (sha256 dca58f23eab2d787… both), so that is not proven. Scratch tree removed; nothing committed.

## Correction

My 9:31 AM line "the band alone cures H14 to 1.80 m by the sieve" **does not stand**. It rested on the patch. For the figure itself my stills agree with the headset: not made out at 1.70 m with either band. At 1.80 m with 88, 94 the headset says made out (STATED); my still cannot confirm it (10 squares by 15.9 without the patch). The same doubt lies on the crate trials A and G of 9:31 AM: their counts hold the patch too wherever the opening is wider, so they are not proof either. The VR builder's numbers are the ones to go by for H14.

The Lamplighter and Listener lines were not looked at again for this.

## Files

- `out/work/h14/nowq/` (quest stills), `out/work/h14/noshadow/`, `noshadow2/` (the trial), `out/work/h14/game-page-quest-x4.png` (the checker's two pictures side by side, four times brighter).
- Picture attached: `crate-opening-with-and-without-statue.jpg`: the crate's opening from 1.80 m, Statue at 3 m on the left, nobody on the right, three times brighter and enlarged, so that the dark patch on the floor can be seen. 1,600 by 480.

## Next

R236 (your 10:23 AM mail): merging `build` 9b43fd6 and folding Antiquities, the Lobby and the Armour hall now, with the urn's before above after.
