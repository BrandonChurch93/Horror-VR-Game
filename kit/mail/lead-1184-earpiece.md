# The Great Hall chase and the Staff phone

Dec 25, 11:52:15 PM MT, job 566, lead 1184. MEASURED on three title starts in emulated VR: Leaving the repaired PA at once led to a Statue catch in the Great Hall at 328.25 s. Waiting 15 s longer let the guard outrun it and fix the Staff room phone at 359.5 s. The same wrist movement without squeezing left the phone broken.

Keep the two departures as a timing comparison, not a safe route for every night. No change to the installed game. [Play the route](../../FLOWS.md#the-great-hall-chase-and-the-staff-phone) with the sticks, right trigger, left grip and X. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still has a stand-in for the Statue. No placement in a room, forced alarm, directed pursuer, teleport or saved night.

## Pictures

- [1523: The Statue closes in](../../deliver/Horror%20VR%20Game%20-%201523%20-%20Great%20Hall%20sprint%20and%20Statue%20stand-in%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). On the immediate sprint it crosses the right of both views at 327.75 and 328 s. The last row jumps to the close-up 1.37 s after the catch, before the cut to black. The head is a bright, featureless stand-in.
- [1524: The same stride after a 15 s wait](../../deliver/Horror%20VR%20Game%20-%201524%20-%20Waiting%2015%20seconds%20and%20running%20past%20the%20Statue%20to%20the%20Staff%20room%20in%20emulated%20VR%20-%201280x2100.jpg). Compare the first row here to the middle row of 1523. The Statue is now behind the guard. The next two rows show the turn into the Service corridor and the approach to the red phone light.
- [1525: The left hand takes the phone](../../deliver/Horror%20VR%20Game%20-%201525%20-%20Left%20glove%20lifting%20the%20Staff%20room%20handset%20and%20finishing%20the%20repair%20in%20emulated%20VR%20-%201280x2100.jpg). Watch the red light, the tilt with two seconds left and the green light at completion. The lettering runs across the raised handset.
- [1526: The same wrist movement without a squeeze](../../deliver/Horror%20VR%20Game%20-%201526%20-%20Open%20glove%20at%20the%20phone%20and%20the%20two%20tablet%20results%20in%20emulated%20VR%20-%201280x2100.jpg). The red warning stays on. At 361.25 s the middle row still lists the phone. The bottom row is the matching tablet frame after the repair.

MEASURED: two 640 × 640 views per row, left then right. These are moving frames from the game, not the held redraws used for counting pixels. The separate captions are 60 pixels high. The JPGs preserve framing and exposure. The comparisons use the original RGB, not a decode of the lossy JPG.

## The chase

MEASURED: the first 458 controller packets in each visit repeated [the successful PA repair](lead-1183-intercom.md#the-two-grips) on seed 7. The phone broke at 48.5 s. The guard hid under the van at 59 s, waited through the PA fault at 278.25 s and left cover at 296.25 s. The PA cleared at 314.5 s. The tablet was down again at step 18,995. Only the phone was left on the list.

The **second wait** comes here. Both delayed runs add 900 idle steps in 15 packets at the cupboard. The flashlight stays on until departure. The right trigger then switches it off on the same turn as in the immediate run. The movement trace matches through the first catch after subtracting the wait. Six emulated eye poses match across the two times, including the moment of contact.

| Event | Leave now | Wait or open glove |
| --- | ---: | ---: |
| Bump N15 on the way north | 323.25 s | 338.25 s |
| Statue starts hunting | 326.5 s | 341.5 s |
| Same stride just before contact | 328 s | 343 s |
| Caught in the Great Hall | 328.25 s | No contact |
| First missed sight test | — | 346.25 s |
| Search starts | — | 348.25 s |
| Back on patrol | — | 360.25 s |

MEASURED: the guard went north through D15 into the Armour hall, then east through D13 into the Great Hall. The delayed runs continued through D11 to the Service corridor and D4 to the Staff room. The [route check](../../tools/lib/earpiece-check.mjs) tests each crossing against the door width and each stride against the chosen speed. It also checks moonlight separately from the guard's light. The following rows are [sight and catch rules](../../src/sim/night.js), **not** the guard's view. Before the Statue moves, the sight test uses straight-line distance, the current sight radius and an unblocked line between navigation nodes. After movement, a free guard is caught if the Statue sees the guard, is not held by light and is within both 1 m straight and 2.2 m by path. Distances in metres, rounded after the tests.

| Run | Night s | Room | Before | Radius | Line clear | Moon | Sees guard | After | Path | Catch |
| --- | ---: | --- | ---: | ---: | --- | --- | --- | ---: | ---: | --- |
| now | 326.25 | hall | 13.079482 | 8 | yes | no | no | 13.289516 | 13.745647 | no |
| now | 326.5 | hall | 12.345492 | 30 | yes | yes | yes | 10.301955 | 10.520091 | no |
| now | 327.25 | hall | 6.080006 | 30 | yes | yes | yes | 5.268023 | 5.527138 | no |
| now | 327.75 | hall | 3.224355 | 30 | yes | yes | yes | 2.61092 | 2.922866 | no |
| now | 328 | hall | 1.725919 | 30 | yes | yes | yes | 1.035507 | 1.119966 | no |
| now | 328.25 | hall | 0.33167 | 30 | yes | yes | yes | 0.389088 | 0.389088 | yes |
| wait | 326.25 | sculpture | 37.246621 | 30 | no | no | no | 37.403248 | 39.327333 | no |
| wait | 341.25 | hall | 28.92912 | 8 | yes | no | no | 29.213009 | 30.297847 | no |
| wait | 341.5 | hall | 28.215348 | 30 | yes | yes | yes | 25.247072 | 26.42101 | no |
| wait | 342.25 | hall | 20.726242 | 30 | yes | yes | yes | 19.927277 | 21.314738 | no |
| wait | 342.75 | hall | 17.344373 | 30 | yes | yes | yes | 16.583646 | 19.217066 | no |
| wait | 343 | hall | 16.667346 | 30 | yes | yes | yes | 15.901139 | 17.415066 | no |
| wait | 343.25 | hall | 16.031783 | 30 | yes | yes | yes | 15.269276 | 16.053478 | no |
| wait | 346 | corridor | 7.217048 | 8 | yes | no | yes | 6.425976 | 6.509635 | no |
| wait | 346.25 | corridor | 7.111742 | 8 | no | no | no | 6.341648 | 6.529799 | no |
| wait | 348.25 | corridor | 8.134926 | 8 | yes | no | no | 8.10091 | 8.158962 | no |
| wait | 359.5 | staff | 15.763715 | 8 | no | no | no | 16.183466 | 17.367696 | no |
| wait | 360.25 | staff | 16.908488 | 8 | no | no | no | 16.908488 | 18.263696 | no |

## The handset

MEASURED: the two delayed runs match on position, look direction, movement, flashlight and tablet. The only input change is the left grip button over 255 movement steps. Both hands follow the same tracked paths. The open glove is a control for motion without a squeeze, not a test of holding still.

The [job check](../../tools/lib/earpiece-job.mjs) reads J2 by its code. The left glove takes the receiver at 21,332. The game credits sixteen quarter seconds from rules step 21,345 through 21,570. The first picture reflecting the last credit is movement step 21,571. The receiver is still marked held as it starts to swing back from 44.8° to 41.8°. At step 21,586 it is back at 0° and no longer held even though the grip button is still down. The open hand earns no time.

Target is the commanded hand position expressed as degrees along the arc. Tilt is the game's handset angle, checked against the mounted mesh at six steps. Held means the handset is in hand, not that the controller button is pressed. Whole refers to the instruction rectangle in the left and right eyes, not to the letters.

| Run | Step | Night s | Target ° | Tilt ° | Earned s | Held | Signal | Instruction | Whole L / R |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- | --- |
| wait | 21276 | 354.5 | — | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| wait | 21331 | 355.5 | 0 | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| wait | 21332 | 355.5 | 0 | 0 | 0 | yes | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| wait | 21451 | 357.5 | 22.5 | 21 | 2 | yes | #ff2a1a | Tilt the handset up until green (2.0 s) | yes / yes |
| wait | 21570 | 359.25 | 45 | 44.8 | 3.75 | yes | #400000 | Tilt the handset up until green (0.3 s) | yes / yes |
| wait | 21571 | 359.5 | 45 | 41.8 | 4 | yes | #30d060 | none | — |
| wait | 21586 | 359.75 | 45 | 0 | 4 | no | #30d060 | none | — |
| wait | 21616 | 360.25 | — | 0 | 4 | no | #30d060 | none | — |
| wait | 21676 | 361.25 | — | 0 | 4 | no | #30d060 | none | — |
| wait | 21707 | 361.75 | — | 0 | 4 | no | #30d060 | none | — |
| open | 21276 | 354.5 | — | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21331 | 355.5 | 0 | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21332 | 355.5 | 0 | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21451 | 357.5 | 22.5 | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21570 | 359.25 | 45 | 0 | 0 | no | #400000 | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21571 | 359.5 | 45 | 0 | 0 | no | #ff2a1a | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21586 | 359.75 | 45 | 0 | 0 | no | #400000 | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21616 | 360.25 | — | 0 | 0 | no | #400000 | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21676 | 361.25 | — | 0 | 0 | no | #400000 | Tilt the handset up until green (4.0 s) | yes / yes |
| open | 21707 | 361.75 | — | 0 | 0 | no | #400000 | Tilt the handset up until green (4.0 s) | yes / yes |

To see what the handset, hands and instruction contribute, a separate draw leaves each out in turn. Each cell counts pixel centres whose mean RGB changes by more than three levels in the left / right eye. A dash means no instruction draw was available. The delivered JPGs never use these diagnostic frames.

| Run | Step | Night s | Handset | Hands | Instruction |
| --- | ---: | ---: | ---: | ---: | ---: |
| wait | 21331 | 355.5 | 92 / 128 | 8,277 / 10,317 | 2,718 / 2,720 |
| wait | 21332 | 355.5 | 123 / 152 | 8,264 / 10,307 | 2,721 / 2,721 |
| wait | 21451 | 357.5 | 905 / 1,036 | 9,946 / 11,894 | 3,444 / 3,471 |
| wait | 21570 | 359.25 | 835 / 1,066 | 10,533 / 12,662 | 3,461 / 3,475 |
| wait | 21571 | 359.5 | 610 / 607 | 8,347 / 10,471 | — / — |
| wait | 21616 | 360.25 | 487 / 507 | 177 / 125 | — / — |
| open | 21331 | 355.5 | 92 / 128 | 8,277 / 10,317 | 2,718 / 2,720 |
| open | 21332 | 355.5 | 92 / 128 | 8,277 / 10,317 | 2,718 / 2,720 |
| open | 21451 | 357.5 | 177 / 189 | 8,263 / 10,316 | 2,718 / 2,713 |
| open | 21570 | 359.25 | 183 / 221 | 8,650 / 10,729 | 2,718 / 2,716 |
| open | 21571 | 359.5 | 183 / 221 | 8,650 / 10,729 | 2,718 / 2,716 |
| open | 21616 | 360.25 | 487 / 507 | 177 / 125 | 3,044 / 3,052 |

MEASURED: the instruction fits inside both views but crosses the raised phone. For each pixel centre inside the instruction rectangle, compare the moving frame to each omission separately. Count the centres where removing the instruction changes mean RGB by more than three levels and removing the handset also changes it by more than three. Repeat with the hands instead of the handset.

| Grip run | Step | Text and handset L / R | Text and hands L / R |
| --- | ---: | ---: | ---: |
| First squeeze | 21,332 | 0 / 0 | 0 / 0 |
| 357.5 s | 21,451 | 288 / 280 | 165 / 154 |
| 359.25 s | 21,570 | 205 / 225 | 362 / 400 |

The open glove gives zero for both comparisons at all three steps. Fully opaque lettering can hide a surface in both draws. These counts show a shared region, not the fraction of an object covered or the legibility of the words.

The [wall signal check](../../tools/lib/earpiece-eyes.mjs) projects the front of the fixed J2 mark into each original eye. The centre count includes occluded samples. Red and green count pixels where that channel exceeds both others by more than three levels. Swap counts the same centres going from red in the open run to green in the grip run. Changed counts any RGB difference. These are screen samples, not recognition tests.

| Step | Night s | Eye | Centres | Red with open glove | Green with grip | Swap | Changed |
| ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 21331 | 355.5 | left | 671 | 671 | 0 | 0 | 0 |
| 21331 | 355.5 | right | 660 | 660 | 0 | 0 | 0 |
| 21332 | 355.5 | left | 671 | 671 | 0 | 0 | 0 |
| 21332 | 355.5 | right | 660 | 660 | 0 | 0 | 0 |
| 21451 | 357.5 | left | 671 | 671 | 0 | 0 | 671 |
| 21451 | 357.5 | right | 660 | 660 | 0 | 0 | 660 |
| 21570 | 359.25 | left | 671 | 671 | 0 | 0 | 671 |
| 21570 | 359.25 | right | 660 | 660 | 0 | 0 | 660 |
| 21571 | 359.5 | left | 671 | 671 | 671 | 671 | 671 |
| 21571 | 359.5 | right | 660 | 660 | 660 | 660 | 660 |
| 21616 | 360.25 | left | 1166 | 1166 | 1166 | 1166 | 1166 |
| 21616 | 360.25 | right | 1166 | 1166 | 1166 | 1166 | 1166 |
| 21676 | 361.25 | left | 1166 | 1166 | 1166 | 1166 | 1166 |
| 21676 | 361.25 | right | 1166 | 1166 | 1166 | 1166 | 1166 |
| 21707 | 361.75 | left | 1166 | 1166 | 1166 | 1166 | 1166 |
| 21707 | 361.75 | right | 1166 | 1166 | 1166 | 1166 | 1166 |

At 359.5 s every sampled centre on the mark changed from red in the open-hand run to green in the grip run: 671 on the left and 660 on the right. The tablet is a separate check of the repair.

## The tablet

MEASURED: the feed is Camera 1 in the Lobby. It is not the camera nearest the phone. The time at left is elapsed simulation time. The clock on the tablet is museum time. The check reconstructs each exposure, the order and content of the job rows, and the motion of the tablet after the second press.

| Run | Step | Night s | Header | Unfinished rows |
| --- | ---: | ---: | --- | --- |
| now | 17656 | 294.25 | 2:27 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |
| now | 18965 | 316 | 2:38 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room) |
| wait | 17656 | 294.25 | 2:27 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |
| wait | 18965 | 316 | 2:38 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room) |
| wait | 21676 | 361.25 | 3:00 AM / Camera 1 of 9: Lobby | Nothing broken right now. |
| open | 17656 | 294.25 | 2:27 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |
| open | 18965 | 316 | 2:38 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room) |
| open | 21676 | 361.25 | 3:00 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room) |

At 361.25 s the clock, camera and tablet position match. The second line reads “Nothing broken right now.” after the repair and “Broken: Phone (Staff room)” after the open glove. Compare the same projected strip both without any separate prompt and in the moving frame. The four equal bands measure changed pixels in the region, not individual letters. Both visits end at 361.75 s with the tablet down and the guard free. That is not a win.

| Eye | Row | Centres | Changed without prompt | Strong without prompt | Changed live | Strong live |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| left | 1 | 2,337 | 21 | 17 | 21 | 17 |
| left | 2 | 2,367 | 764 | 678 | 764 | 678 |
| left | 3 | 2,397 | 5 | 5 | 5 | 5 |
| left | 4 | 2,440 | 0 | 0 | 0 | 0 |
| right | 1 | 2,403 | 21 | 16 | 21 | 16 |
| right | 2 | 2,435 | 785 | 702 | 785 | 702 |
| right | 3 | 2,469 | 4 | 4 | 4 | 4 |
| right | 4 | 2,501 | 0 | 0 | 0 | 0 |

## The view in each eye

MEASURED: each live frame matched a held redraw before and after the diagnostic omissions. In between, the [eye check](../../tools/lib/earpiece-eyes.mjs) hides only the Statue for the main comparison. Body counts centres where removal changes the mean of the three RGB channels by more than three levels. Head counts the subset within the projected head region, not an isolated head render. Each cell gives left / right. Sees guard is the reverse sight test. Age counts sixtieths of a second after contact while the night clock is stopped.

| Run | Step | Age | Night s | Room | Statue | Sees guard | Body | Head area |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: |
| now | 19591 | 0 | 326.5 | hall | chase | yes | 0 / 0 | 0 / 0 |
| now | 19636 | 0 | 327.25 | hall | chase | yes | 0 / 0 | 0 / 0 |
| now | 19666 | 0 | 327.75 | hall | chase | yes | 16,911 / 16,983 | 1,503 / 1,475 |
| now | 19681 | 0 | 328 | hall | chase | yes | 61,730 / 63,758 | 5,927 / 5,879 |
| now | 19695 | 0 | 328 | hall | chase | yes | 0 / 2,162 | 0 / 0 |
| now | 19696 | 0 | 328.25 | hall | chase | yes | 25,768 / 61,405 | 0 / 0 |
| now | 19696 | 1 | 328.25 | hall | chase | yes | 31,009 / 67,916 | 0 / 0 |
| now | 19696 | 6 | 328.25 | hall | chase | yes | 180,892 / 220,575 | 0 / 0 |
| now | 19696 | 22 | 328.25 | hall | chase | yes | 235,128 / 234,958 | 0 / 0 |
| now | 19696 | 82 | 328.25 | hall | chase | yes | 382,514 / 379,183 | 310,159 / 306,906 |
| now | 19696 | 85 | 328.25 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20491 | 0 | 341.5 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20536 | 0 | 342.25 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20566 | 0 | 342.75 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20581 | 0 | 343 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20595 | 0 | 343 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20596 | 0 | 343.25 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20676 | 0 | 344.5 | hall | chase | yes | 0 / 0 | 0 / 0 |
| wait | 20776 | 0 | 346.25 | corridor | goto | no | 0 / 0 | 0 / 0 |
| wait | 21013 | 0 | 350 | corridor | search | no | 0 / 0 | 0 / 0 |
| wait | 21276 | 0 | 354.5 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21331 | 0 | 355.5 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21332 | 0 | 355.5 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21451 | 0 | 357.5 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21570 | 0 | 359.25 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21571 | 0 | 359.5 | staff | search | no | 0 / 0 | 0 / 0 |
| wait | 21616 | 0 | 360.25 | staff | patrol | no | 0 / 0 | 0 / 0 |
| wait | 21676 | 0 | 361.25 | staff | patrol | no | 0 / 0 | 0 / 0 |
| wait | 21707 | 0 | 361.75 | staff | patrol | no | 0 / 0 | 0 / 0 |
| open | 21331 | 0 | 355.5 | staff | search | no | 0 / 0 | 0 / 0 |
| open | 21332 | 0 | 355.5 | staff | search | no | 0 / 0 | 0 / 0 |
| open | 21451 | 0 | 357.5 | staff | search | no | 0 / 0 | 0 / 0 |
| open | 21570 | 0 | 359.25 | staff | search | no | 0 / 0 | 0 / 0 |
| open | 21571 | 0 | 359.5 | staff | search | no | 0 / 0 | 0 / 0 |
| open | 21616 | 0 | 360.25 | staff | patrol | no | 0 / 0 | 0 / 0 |
| open | 21676 | 0 | 361.25 | staff | patrol | no | 0 / 0 | 0 / 0 |
| open | 21707 | 0 | 361.75 | staff | patrol | no | 0 / 0 | 0 / 0 |

MEASURED: at step 19,681 the Statue's head centre is 32.90° right of the left eye's forward direction and 30.99° right of the right eye's. Both see it. On the same stride after the wait, step 20,581, those bearings are 96.66° and 96.69°, behind the guard. Removing the Statue changes no pixels strongly there even though it can see the guard.

The last free step on the immediate sprint is 19,695. The head centre has moved past the right edge in both eyes at 76.30° and 74.89°. Removal changes 0 / 2,162 pixels strongly. At contact that rises to 25,768 / 61,405, but the projected head area contributes none at contact or at the sampled ages 1, 6 and 22. It contributes in both eyes at age 82. The exact first frame of its return between those samples is UNKNOWN. Do not force the player's view toward it.

On the last free step the Statue's head leaves both views to the right. Part of the body remains in the right eye only. The catch ends on a bright blank head. The phone instruction crosses the handset during the lift in both eyes. UNKNOWN: player recognition, physical Quest legibility, comfort and speed. The emulated displays sample the route. They are not a real-time headset recording or a film.

## Repeat the check

Use the installed inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 and the tools in this record. The [earlier archive](lead-1179-amber.md#repeat-the-check) provides a dictionary of byte-identical RGB layers. It does not provide controller inputs or replace any visit. Use new directories for NEW and PAGES. Run separately under the lead monitor. Use one heavy job at a time. For saved runs or pictures skip run or write and use read instead.

```sh
export AMBER=out/work/amber561
node tools/lib/intercom-return.mjs
node tools/lib/earpiece-live.mjs
node tools/lib/earpiece-run.mjs run out/work/NEW
node tools/lib/earpiece-run.mjs read out/work/NEW
node tools/lib/earpiece-check.mjs out/work/NEW
node tools/lib/earpiece-eyes.mjs out/work/NEW
node tools/lib/earpiece-eyes.mjs out/work/NEW --detail
node tools/lib/earpiece-stills.mjs labels
node tools/lib/earpiece-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/earpiece-stills.mjs read out/work/NEW out/work/PAGES
node tools/lib/earpiece-cover.mjs
```

MEASURED: each visit used the same installed package on SwiftShader, with 126 local requests for 125 distinct resources. Distance starts at the repaired PA. The first packet count includes five draws during the catch. Layers include held redraws and omissions. A movement step is not a rendered frame.

| Run | Packets | Steps | Rules callbacks | Saved stereo pairs | Layers | Running steps | Walking steps | Distance m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| now | 485 | 19,696 | 1,314 | 11 | 44 | 641 | 0 | 42.733333 |
| wait | 553 | 21,707 | 1,448 | 18 | 96 | 1228 | 33 | 82.966667 |
| open | 553 | 21,707 | 1,448 | 8 | 63 | 1228 | 33 | 82.966667 |

MEASURED SHA-256:

- Package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Controller programs 0ec97b49fce37fbb911068bacabb1827f4216445b290f3f85f38b0be793e6807.
- Leave now 34e41002061872ead6fd34a8cb62a5200e3b5366bf734a4affab671f13c948c5, wait 5da4dcf2708ba6510f9385ae8f81efe7e83608b125307e603f4a81a2db3a2379, open grip e27f4b76366c0d87fa17ebf9ef2f1fd21454a8d46dab358bc871f739a881a75f.
- Metadata 549fd2f8856e6971a1ece8dd383d7551e10ecbd6be4d713e5dd8f91c8a05661a, RGB 72374b49f9fd54f7ebdbf3df47d08f2f76b86a0eede96e67795153771f07abaf, index f1fec62108d96639f09ab4f34fbe1d5ce230f7da896f59e45bc11f8cf757e0b6. 11,236,018 bytes. 63 unique layers, 1 shared with the dictionary.
- Controller and rules 76ec84080082789d191b4badd3c22a437e866e47392f3ff9ae687ab1d34a0d87, sight and screens 5050e2a5e0e77156d1875123226f44ffc1ea546bb2b2b85a6ced4732822f08c4, [pictures](../../tools/lib/earpiece-stills.mjs) 2fbb197054dc6bfe69182de3225a116b2e61bd28ebbefa2f3a4cd0e39205e0a3.
- Head bearings and shared instruction pixels 796865e3b73b86e0d0b16504d97e94d93fe4969809b72b70ed853f1f60d105d0.
- Earlier four controller routes 901e9c64883907ed475c9e97c06fff1822c649605e83ab2f360c02f1e6863e7d. Next controller rehearsal ead89a6820d122d7178acaf9423379de237a354ea6ecc5da222677db5596e692.

## The next run

R720: Start from the seed 7 title and repeat the first 553 packets through the repaired phone and lowered tablet at step 21,707. In both emulated eyes compare left-hand pulls of 202 and 199 mm at the Staff locker H6. Check the handle, entry, view of the Lamplighter, short-pull catch and the Antiquities case alert from cover. Preserve the stick route, free gaze, timing and installed rules.

Controller replay only, not eye evidence: both left grips took H6 at step 21,898. A 202 mm pull registered at 21,904. Entry began at 365.25 s and the guard was hidden at 366.5 s. The Antiquities case opened at 528.25 s. The guard was still hidden after lowering the tablet at 537.5 s. A 199 mm pull left the guard outside. The Lamplighter hunted at 400.25 s and caught the guard at 401.25 s.
