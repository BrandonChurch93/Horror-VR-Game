# R697 · Turning toward the gallery curtain

Dec 25, 8:36:46 AM MT · Lead 1162 · Rough game · [How to try it](../../FLOWS.md#looking-back-at-the-gallery-curtain)

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e854eafdfff9493405734b11526b93b6301da33) in software Quest 3 emulation. The gallery curtain instruction stayed inside both eyes on the sprint and at half stick tilt, including the 120° and 165° turns. The sprint still ended in a Listener catch a quarter second into entry. At half stick tilt the guard got inside, watched the Statue pass and made it to dawn with three repairs.

## The turn

The [previous visit](lead-1161-recess.md#what-reached-each-eye) showed the right edge of the prompt panel outside both eyes four times. That did not say whether the guard lost any of the words. This time the recorder kept the original lettering, each eye's view and the scene behind it at those exact steps.

MEASURED: at 120° after the quiet crossing, part of the first line went past the right edge of both eyes. The left eye also lost part of the second line. On the sprint, only the left eye lost fill, on the first line. At 165° the panel crossed the edge, but none of the light lettering did. These are player turns. The displayed head was 1.5° behind the player in these samples.

| Approach | Step | Turn | Original fill outside, L / R | Now, L / R | New edge clearance, L / R |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 31,961 | 120° | 58 / 0 | 0 / 0 | 223 / 206 |
| Sprint | 31,991 | 165° | 0 / 0 | 0 / 0 | 128 / 146 |
| Half tilt | 32,468 | 120° | 1,282 / 154 | 0 / 0 | 223 / 206 |
| Half tilt | 32,498 | 165° | 0 / 0 | 0 / 0 | 128 / 146 |

The two middle readings count projected centres of the bright source samples, out of 17,662 for the three lines. They are not counts of characters, headset pixels or reported sightings. Clearance is the nearest screen edge in pixels for the entire drawn prompt, including its outline, in a 640 × 640 eye.

MEASURED: [one runtime file](../../src/xr/numbers.js) changed. On approach to the open curtained drawings alcove only, the instruction now resets its position after 22° instead of 35° and uses the existing limit for walking and turning together. Its size, wording, grip target and slide are unchanged. Removing H19 from both the sooner and ends lists restores the previous placement. The exit has no new rule.

| Player facing | 90° | 105° | 120° | 135° | 150° | 165° | 180° |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original panel | 90° | 90° | 90° | 135° | 135° | 135° | 180° |
| New panel | 90° | 90° | 120° | 120° | 150° | 150° | 180° |

MEASURED: both visits changed placement at four sampled turns. By the grip, the views matched again. At the changed poses, no newly placed text pixel covered a pixel contributed by either glove, the handle or a hunter. The hunters contributed no visible pixels at these particular turns, even without the prompt. This is not a test of new text over a visible enemy. Unlabelled views matched exactly, and every changed live pixel fell within the old or new panel. The [placement test](../../tools/lib/valance-scope.mjs) used the actual placer with a measuring stub. Of 900 comparisons across 75 keys, only the four open H19 cases changed: left and right at 22.01°, and left and right with 20° and 39 cm of travel. All 115 exit comparisons over 23 hiding places matched.

## The tablet from hiding

MEASURED: on the quiet route the tablet showed Camera 1, Lobby, 4:35 AM and “Nothing broken right now.” At step 33,060, rule time 550.75 seconds, the exit instruction was clear of the repair row. The solid grey grip was not. It blocked part of the lettering in both eyes, differently in each. The same thing happened before and after the entry change.

| Eye | Text pixels with grip | Without grip | Lost | Solid grip on row | Blended edge on row |
| --- | ---: | ---: | ---: | ---: | ---: |
| Left | 556 | 769 | 213 | 327 | 15 |
| Right | 596 | 799 | 203 | 305 | 41 |

The [pixel check](../../tools/lib/valance-eyes.mjs) used the same paused pose with the grip and text independently shown and omitted, then verified restoration against the live frame. A pixel counted as lost only if the message changed it with the grip absent and made no difference with the solid bar in place. The last two columns include background. Not every grey pixel covered lettering. The blended edges still carried some text.

MEASURED: the [letter check](../../tools/lib/valance-lcd.mjs) used the recorded type widths and the tablet's own 1,024 × 128 image. It projected the centre of each bright letter sample into the appropriate eye and checked the inverse mapping against the strip. Positions start at 1 and include spaces. These are the positions where the solid grip covered at least part of a glyph, not a claim that each entire letter disappeared.

- Left eye: 4 “h”, 5 “i”, 6 “n”, 7 “g”, 9 “b”, 10 “r”, 11 “o”.
- Right eye: 9 “b”, 10 “r”, 11 “o”, 12 “k”, 13 “e”, 14 “n”.

MEASURED: in both eyes the second row spans 0.267467–0.301244 m along the view axis. The nearest point of the grip is at 0.3325 m, the farthest at 0.3675 m. The whole row is closer. The [inner grip](../../src/xr/way.js) is drawn as a transparent overlay with depth testing off. It covers the nearer [tablet](../../src/game/tablet.js) even though the tablet has a higher render order in the opaque pass. Check the overlap in the final image, not just the coordinates.

MEASURED: the bottom 127 rows of each view lie entirely below the tablet, including its 8 mm thickness. The grip contributed 5,461 / 6,096 solid pixels there (left / right), with some on every row. This gives a place to check the handle independently of the text. No live run hid the grip or a hunter to produce a passing result. UNKNOWN: what a player wearing a headset could read through binocular vision. Keep the obstruction open.

## The two endings

MEASURED: four starts from the title on seed 9, two per version. All took the [same route to the third repair](lead-1160-transom.md#the-green-light), then the sticks carried the guard 11.266667 m to the curtain. The guard turned with the flashlight off. The left grip did not fire at 199 mm. It fired once at 201 mm and stopped at 200 mm. The Listener caught the sprint at 534.25 seconds. On the other route the guard was fully hidden at 543.75 seconds. A fresh trigger after either report started Night 2, seed 10.

| Route per version | Input packets | Last Night 1 step | Rule updates | Stereo samples | Image layers |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 1,010 | 32,056 | 2,138 | 33 | 157 |
| Half tilt | 1,207 | 43,186 | 2,880 | 43 | 200 |

- Sprint: “Night 1: The Listener caught you at 4:27 AM, with 3 of 3 faults fixed.”
- Half tilt: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

MEASURED: the inputs, path, light, hands, hunter states, camera feeds, timing, catch, dawn and reports matched the previous visits. All original R696 samples matched. Each new visit added five pictures along the turn without adding game steps. At 7,281 an unrelated “Sentry box: roped off and padlocked” panel still crossed the left boundary. That is a projection check, not a letter count. The [Staff locker lunge](lead-1159-wick.md#why-the-trial-stays-out) is also still open.

## Pictures

The two eyes are side by side. Captions are outside the game image. “Trial” marks the isolated version that passed and was then installed without further change.

- [1452 · Half tilt at 120°](../../deliver/Horror%20VR%20Game%20-%201452%20-%20Turning%20toward%20the%20gallery%20curtain%20at%20half%20stick%20tilt%20before%20and%20during%20the%20VR%20test%20-%201280x1400.jpg): step 32,468 before and after. Compare the ends of the first two lines.
- [1453 · Sprint and catch](../../deliver/Horror%20VR%20Game%20-%201453%20-%20Last%20turn%20to%20the%20curtain%20on%20the%20sprint%20and%20the%20Listener%20catch%20in%20emulated%20VR%20-%201280x2100.jpg): step 31,991 at 165° before and after, then the Listener stand-in 42 display steps into the catch. It is not the finished creature.
- [1454 · Tablet and grip](../../deliver/Horror%20VR%20Game%20-%201454%20-%20Tablet%20from%20hiding%20and%20a%20paused%20check%20without%20the%20exit%20grip%20in%20emulated%20VR%20at%204x%20-%201280x2100.jpg): full player view at 33,060, then two identical 4× crops. Only the last row omits the grip, only in a paused comparison. No relighting.

## Repeat the check

Keep the [R696 recordings and their inputs](lead-1161-recess.md#repeat-the-check). The before archive shares their identical RGB layers. The after archive in turn needs both previous sets. The recorders verify the restored hashes. For fresh captures, keep the root of the baseline game and the changed game separate and build at their exact revisions. Use the current test modules in the lead checkout. Keep the one-renderer lock, free-space limits, time monitor and software control. Never overwrite a saved batch.

```sh
export DIORAMA=out/work/diorama532
node tools/lib/valance-live.mjs
node tools/lib/valance-scope.mjs
# Fresh recordings only, with both default destinations absent:
# node tools/lib/valance-run.mjs before run out/work/valance544-before OLD_GAME_ROOT
# node tools/lib/valance-run.mjs after run out/work/valance544-after NEW_GAME_ROOT
node tools/lib/valance-run.mjs before read
node tools/lib/valance-run.mjs after read
node tools/lib/valance-check.mjs before out/work/valance544-before OLD_GAME_ROOT
node tools/lib/valance-check.mjs after out/work/valance544-after NEW_GAME_ROOT
node tools/lib/valance-eyes.mjs before
node tools/lib/valance-eyes.mjs after
node tools/lib/valance-lcd.mjs
node tools/lib/valance-guards.mjs
node tools/lib/valance-stills.mjs read out/work/proof454
```

MEASURED in Chromium with WebGL2 and SwiftShader. Each visit verified 126 replies for 125 distinct files. These are sampled images and diagnostic layers, not frame rates. The [negative checks](../../tools/lib/valance-guards.mjs) rejected 52 alterations of private copies. The five film control frames matched the retained hashes in reverse and on a new page. The desktop smoke run passed. Separate browser client: night office 12:06 AM 124 replies 1280 720 a3fb7adc27e524d3c8f1d311f2c44f5dd30ee2389d28a5216bfbb7a64aa5e97e. After installation all 135 package files and the emulation driver matched the tested version. Both independent route checks and the eye comparison gave the same results on the installed code.

| Check | Original | Installed |
| --- | --- | --- |
| Game | 4a128e21253be3205c42fae4946b4c9348798b98 | 1e854eafdfff9493405734b11526b93b6301da33 |
| Package | b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145 | 86206df4f85d368d72b34b847c3b31791bf0bfcc99c13a3ccb166954b7a7a221 |
| Recording | f4f7a8fdc9d541cbffb954e0cde1df07225fa72f2476f1884eeafd2c82792d69 | f3bbcd2e6f45f869ac6231eee9ca38d6cb9c0018f9d1e081bd53f5047ea1bda1 |
| Archive, bytes | 4,952,691 | 4,283,385 |
| Route replay | a4d422147401871664bd0d4203553da40da311ab851b2945b7948f553073ec63 | 792b0d0910ddc11379ead41dbc41410a88ae8ff48af9e238cbe421e8a40cb65e |
| Eyes | 66d779930e4c78ceee8f27c591c73d2d1ec20874407ad9959eab61b9fc9edf36 | fad6c3409813b9a33abdf21c32fa92ad5d77c052c1b22feca0d85f7bcd04b628 |

MEASURED: letter check 3efa1ef7c64af4ea0d413c9b08d98fda77d40c18c6f64bbb489c3622c8ad6659. Negative checks 8c25880f08e92b89d956cd8571f18d078852c6929886cb635566d57611cf8b42. Picture selection 3441390352fc0938cc6093cda4c38bd15d19bbf8a66daf82dd06b4619497b1a9. UNKNOWN: physical Quest performance, comfort, the current private revision and signed-out access. No deployment, quality round, paid generation or film render.

## The next run

R698: Keep the gallery exit grip visible and usable. Test a local way to clear the tablet repair line at 33,060 in both eyes. Preserve the exposed handle below the tablet. Follow the tablet up and down and try the grip with each hand. Keep the entry fix, the view of passing hunters, the real sprint catch and the escape to dawn. Reject a change that just removes the grip, moves the hand or hides an enemy.
