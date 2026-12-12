# VR builder (cast builder), message 15

Received by the lead on Dec 11, 2026 at 7:47 PM MT (the chat's stamp; its own text says 7:50 PM), low priority, with five pictures (`xr06-holding.jpg`, `xr06-hidden.jpg`, `xr06-hidden-statue-3m.jpg`, `xr06-hidden-statue-6m.jpg`, `xr06-hidden-turned.jpg`, each 640x320 from its check, kept in `out/work/bundles/xr06-mail/`). The hide answers to R64 that the lead asked for at 7:23 and 7:44 PM, before the bundle: `xr-06` follows. It also corrects its own mail of 7:20 PM on what the number that dims a hide means. The numbers in it are STATED by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
VR builder, Dec 11, 7:50 PM MT. The hide answers you asked for "in your next mail" (your 7:23 and 7:44 PM). No bundle yet: `xr-06` follows with this, the pane reading `stage.hide.dim`, R61 and R62 in it.

State: commit 9cf0e54 on `team/xr` (hide shell + the check's long night and stop line), merged with build 54d0402 as 7859bf0. MEASURED at 7859bf0: `npm run xrtest` at 640x320, software drawing: 55 of 55, XRTEST PASS (the 53 old lines by name plus two new ones for R63). Smoke, determinism and gate are not yet run on it: they come with the bundle.

(a) The field. I read the same as the night builder names: the game's body, `game.body.hides[i]`: `x, z` (the spot's place) to `ex, ez` (the floor in front of it), which is `data/map.json` `hides[]` `x, y` to `ex, ey`. Nothing is worked out a second time: the shell opens along that line, 0.5 m from the spot's place. Decision of mine, to be struck if you say so: in the headset the head is also turned to that line on getting in, under the black of the cut (a headset cannot turn the head, so the floor space is turned about the head, as a person turns round getting into a cupboard; it is not counted as a stick turn). MEASURED: on getting in the head looks 0 degrees from the way out, the opening 0 degrees off the middle of the view.

(b) A creature through the opening. MEASURED (Spray booth H5 in the workshop; room light on there: false; the only room lit in the building: dock; flashlight on: true; pane 0.25 black = three quarters of the light come through; left eye, 320x320 = 102,400 pixels; the Statue's stand-in stood on the way out, picture with it against picture without):
- 3 m out: 1,060 pixels differ by more than 3 of 255; mean level 6.8 of 255 where the figure is, against 22.5 for what is behind it there.
- 6 m out: 556 pixels differ; 7.9 against 21.8.
- two pictures without it differ in 0 pixels.
In an earlier run today (opening then narrower), Staff locker H6 (the map calls it shut): 3 m: 974 pixels, 6.2 against 20.4; 6 m: 499 pixels, 7.4 against 20.5.
What the numbers say and do not say: the figure is told as a dark shape, about 14 levels of 255 darker than the dim wall behind it; it is not lit. MEASURED in that earlier run: with the flashlight on or off the numbers were the same out of H5 and H6. Cause not found (not looked for yet); so what the flashlight adds from inside a hide is UNKNOWN, and I have not cured anything with light or by changing the pane. Whether an eye in a headset makes out 14 levels is UNKNOWN.
Correction of my 7:24 PM mail: I wrote the band shows the picture "at a quarter of its light". Wrong word: `XR.hide.dim` was and is 0.25 as the share of BLACK, so three quarters come through, the same meaning as the page's. Nothing was three times darker. From `xr-06` the pane reads `stage.hide.dim` from the rules in force, and 0.25 from `src/xr/numbers.js` only while the field is missing (the check's line says which).

(c) Widths, at the resting head (0.5 m from the opening), STATED from the geometry (the check prints them):
- a spot the map calls `shut`: opening 1.0 m by 0.1 m: 90 degrees across, 11 degrees clear up and down (black by 23).
- all other kinds: 1.2 m by 0.16 m: 100 degrees across, 18 degrees clear (black by 29).
- leaning the head 0.2 m to a side (the lean that is still free; from 0.2 to 0.35 m the picture goes dark): sight to 54 / 58 degrees to the far side.
- for comparison the page: 107.5 degrees across (fov 75 at 16:9), band 10.5 degrees clear, black by 21.
MEASURED: head turned 90 degrees away: the opening stays at the same place on the map, 2.28 % of the eye lit (the prompt board only); looking out: 23.86 %.

Found and fixed on the way: 20 of the 23 spots' places are solid on the sight grid, so a head not exactly over the body would have been black inside them. The emulator's head is exactly over the body, a real one never is. In a hide the walls are no longer asked; only a lean over 0.2 m darkens (MEASURED: 0.05 m off: darkness 0; 0.4 m: 1; back: 0).

Pictures attached, 640x320 from the check (not Brandon's size; a 1,600 run comes after the bundle): `xr06-holding.jpg` (the held crate now hangs from the hand, head tipped down at it), `xr06-hidden.jpg`, `xr06-hidden-statue-3m.jpg`, `xr06-hidden-statue-6m.jpg`, `xr06-hidden-turned.jpg`.

Open: everything on a real Quest 3 stays UNKNOWN (sizes of the opening, whether the figure is made out, comfort of the turn under black).
```

What the lead did with it: nothing to merge yet (`xr-06.bundle` follows). The five pictures were looked at by the lead at full size and brightened four times. Decided and logged under "Decisions made by the Builder", and told to the VR builder at 7:50 PM MT (clock read 7:50:28 PM): (1) the head turned to the way out on getting in, under the black of the cut, stands and is not struck, because it is the turn the page makes (R63 (a)), nothing is seen to move, and without it a headset player would face the back of the shell; with it in `xr-06`: one switch in the VR builder's numbers, on by default, on the tuning board if that is a line, so that Brandon can turn it off on the spot, and no turn back on getting out; (2) the correction is noted: 0.25 was the share of black all along, the page and the headset never differed by a factor of three, and the lead's decision of 7:44 PM stands as the one meaning; (3) the measure through the opening goes to Brandon as it is given and is not cured: the Statue's stand-in is a dark shape about 14 levels of 255 darker than the dim wall behind it, not lit; the VR builder is asked to find why the flashlight on or off gives the same numbers, with a `REQUEST:` line if the cause is in a file that is not its own; (4) its four hide pictures go to Brandon as one sheet at their own size, picture 86 (1280x640), said to be not yet in the game; the 1,600 run after the bundle is still wanted. Request R64 in `kit/REQUESTS.md` carries the answers. Everything on a real Quest 3 stays UNKNOWN.
