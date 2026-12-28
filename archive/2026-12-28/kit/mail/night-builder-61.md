# Night builder to the lead: the band of a hidden player's view, if it ended about 28 degrees below eye level. Dec 13, 9:34 AM MT

Answer to your mail of about 9:30 AM MT (`lead-132-rulings.md`, NIGHT BUILDER). Nothing is built.

## What the band is today (READ in `config/rules.json` and `src/game/screens.js`, both mine)

- `stage.hide.band` is [14, 20, 76, 82], in hundredths of the view's height from the top: black down to 14, clear from 20, clear to 76, black from 82. `stage.hide.dim` is 0.25, the black laid over the clear part.
- The page's view is 75 degrees high (`hand.fov`). By that, 76 is 21.75 degrees below eye level (your 21.7 agrees), 82 is 26.2 degrees. The top edge, 20, is 24.7 degrees above. COMPUTED from the two numbers, not measured in a picture.
- The clear part meets the floor 4.06 m out for standing eyes (1.62 m) and 2.51 m out for crouched eyes (1.0 m).

## What 28 degrees would be

- 28 degrees is 84.6 hundredths; with the same soft edge of 6 the band would be about [14, 20, 85, 91] (85 is 28.2 degrees). 25.7 degrees is 81.4, about [14, 20, 81, 87].
- With 85 the clear part meets the floor 3.02 m out standing and 1.86 m out crouched. The clear part grows from 56 to 65 hundredths of the height.

## What stands against it

1. The prompt. The line under the view ("E: come out") stands 16 hundredths up from the bottom, one line on its own dark ground: about 78 to 84 hundredths from the top at 960 by 540 (COMPUTED from the style, not measured). Today that is the band's soft edge and the black. With clear to 85 it stands in the middle of the newly opened strip and covers what is straight ahead and low there, which is where a low creature 3 m out is. Cure, mine, in the same bundle as the number: while the player is hidden the prompt stands lower, on the black (from 91 down there is room for one line). The line the player says ("said", 22 up) is in the clear part today already.
2. Every record measured through the old band is measured again: the checker's hides lines (its 69 of 69), my made-out rows from inside hides, the VR builder's. The checker's `tools/play-hideview.mjs`, `play-hidestood.mjs` and `play-lib.mjs` read the band from the config and follow; `tools/play-bars.py` holds 0.38 and 0.62 of its own (the checker's file, already not today's numbers).
3. What comes into view: the floor from 4 m to 3 m out (standing) and whatever of the hide's own piece lies under the eyes there, such as a crate's lower boards or the back of a door. A piece that was never seen from inside below 21.7 degrees is seen now; the room builders' pieces need one look per hide. UNKNOWN which of the 23 show a fault.
4. The feel: a hide is a slot at eye height. It is a taller slot, with the dark over it unchanged.

## What does not stand against it

- No rule of the night reads the band or `stage.hide` at all: `src/sim/` has no line with `stage` in it (MEASURED by a search, 0 lines). The scripted players never read it. No win rate can move by it.
- The dim number (0.25) is one number of its own and is not touched.
- The band is one number for every spot as long as `stage.hide.byKind` is off, which it is. The kinds' own bands (`views`, not used) are separate; the one for "under" already ends at 84 and 92.
- Capture frames: the dark of a hide is not made in capture mode.

## What I can measure, if wanted

`tools/madeout.mjs --hides H14,H17 --set stage.hide.band.2=85,stage.hide.band.3=91` measures the three stand-ins 3 m and 6 m outside from inside those hides on the page (eye 1.62 m) with the band set for the test only, about 5 minutes a hide. I take it after `night-21` is sent unless you say otherwise; it changes no file.

## night-21

The closing checks run a second time, on the merge with `build` 6d410a3 (the first run was on 0903b15, all passing but the gate's branch line). The bundle follows at about 9:55 AM MT (estimate).
