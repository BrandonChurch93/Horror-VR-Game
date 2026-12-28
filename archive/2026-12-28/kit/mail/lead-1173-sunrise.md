# The lock at six

Dec 25, 5:03:54 PM MT, lead 1173. MEASURED in Quest 3 emulation. The VR message at six no longer dims the chain in either eye on the two tested endings. After three repairs the lock fell. After an early release at the window the guard survived behind the curtain, but the doors stayed chained. The earlier sprint still ended in a Listener catch at 5:59 AM. The [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) includes the change. This is a repository revision, not a new deployment.

## Pictures

Read each sheet from top to bottom. Every pair comes from the running game, not a panel pasted onto a background. Both eyes are shown in full at 640 × 640 each. Labels sit outside the views.

- [1485: the first message before and after](../../deliver/Horror%20VR%20Game%20-%201485%20-%20The%20first%206%20AM%20message%20above%20the%20chain%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg). Look along the bottom of the old panel in the upper pair. The new panel in the lower pair leaves the chain visible against the doors at the same instant.
- [1486: following the lock](../../deliver/Horror%20VR%20Game%20-%201486%20-%20Turning%20right%20and%20following%20the%20falling%20lock%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). The guard looks down, turns 18 degrees right and looks back toward the foot of the doors. The middle view combines a turn with a downward glance.
- [1487: the unfinished window](../../deliver/Horror%20VR%20Game%20-%201487%20-%20Letting%20go%20of%20the%20window%20latch%20early%20and%20reaching%20dawn%20behind%20the%20curtain%20in%20emulated%20VR%20-%201280x2100.jpg). The left glove lets go before the latch is fixed. The guard stays behind the Paintings curtain at 5:59 AM. At the same point in the ending as the last pair in 1486, the links are still stretched across the doors.

The [earlier desktop Preview 06](lead-991-night.md#preview-06) is a different night. It is silent, lasts 26 seconds and contains flashes at 13–14.5 seconds. It does not show this VR change.

## What changed

MEASURED: [the earlier layout](lead-1172-daylight.md#the-first-message) dimmed every visible link and lock pixel when the first message appeared. The first solution, raising the entire panel, let its top run out of view when the player looked down. That version is not in the game.

Only [two placement settings and the backing dimensions](../../src/xr/numbers.js) and the [VR text renderer](../../src/xr/words.js) are involved. The closing message now sits 0.125 m above eye level instead of 0.05 m below. The lettering, wrap and distance are unchanged. For these two messages the backing starts 48 texture pixels in from each side and 160 from the top and bottom. Its vertical inset shrinks if more height is needed. The title, menus and prompts do not use this inset.

The game never points the player's head at the chain. The [recorded inputs](../../tools/lib/sunrise-head.mjs) supply the look in these checks. The independent [controller traces](../../tools/lib/breakaway-route.mjs) still start at the title. No actor, repair, result, hiding place, camera or game clock was set by hand.

## Three nights

MEASURED: each start used Night 1, seed 9. The guard fixed the Armour hall motion sensor and the Staff phone, then went to the Paintings window. These are simulation steps, not headset frames.

| Choice | Last moment in play | Result | Input records | Stereo samples |
| --- | --- | --- | ---: | ---: |
| Finish the latch and leave the office locker early | 43,155 at the doors | Listener at 43,156 | 1,449 | 42 |
| Finish the latch and wait another quarter second | 43,185 at the doors | Three repairs at 43,186 | 1,464 | 31 |
| Release the latch early and stay behind the curtain | 43,185 in Paintings | Two repairs at 43,186 | 1,217 | 35 |

The [two sprints](lead-1171-breakaway.md#the-last-sprint) cover the same 11 m. The early catch matched the original inputs, all rule callbacks, exposure records, camera checks, ending and restart. All 157 recorded layers matched. The picture went black at +85 and the title began to return at +180. The report still counted all three jobs and said the Listener caught the guard at 5:59 AM.

The winning recording matched the [control](lead-1172-daylight.md#the-first-message) through the first 1,435 packets, ignoring only draw counters. The eyes and the doors without the panel matched at the first words. The last four views, from the title through the new night, matched the control exactly.

The [missed latch](../../tools/lib/daylight-latch.mjs) releases the left grip during the final five steps to 31,681. The window has 2.75 seconds of work, not the required three. The leaf is shut but the signal stays red. The guard stays hidden at H19 from 33,081 through the last played step. On this run the game produces the longer message and the still chain together. Picture 1484 in the [previous test](lead-1172-daylight.md#pictures) combined them only for a comparison.

The reports read:

- Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.
- Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: a window bangs in the wind. The doors stayed chained.

On both dawn runs the game triggered its dawn event, with chain release only on the win. The report appeared on the title at +390. The trigger was up for another 60 steps, then a new press started Night 2, seed 10. After release, step 15 was in the Security office with the history intact and no current alert, result or tablet. These are checks of events and pictures, not a judgment about sound or comfort.

## Both eyes

MEASURED: the [reader](../../tools/lib/sunrise-check.mjs) checked the transforms of all nine links and the lock, including each link's twist, against the drop in the game. The first link is 1.15 m high at +63 and begins moving by +64 on the win. The words appear at +74. At +147 the first link is 0.05 m high on the win and 1.15 m on the loss. The losing chain kept all 160 transform values unchanged at every sampled dawn instant.

The head turns right as far as 18 degrees, then looks down as far as 22.877716 degrees at the end of the fall. On the loss the same look moves below the stationary lock. The body stays put during the door view.

| Steps after dawn | Right, degrees | Down, degrees | First link on win, m | Chain pixels on win, L / R | Chain pixels on loss, L / R |
| ---: | ---: | ---: | ---: | ---: | ---: |
| +74 | 0 | 12 | 1.131137 | 903 / 898 | 914 / 913 |
| +96 | 4 | 12.709416 | 0.98023 | 896 / 895 | 924 / 920 |
| +120 | 18 | 16.89538 | 0.643495 | 1168 / 1177 | 1048 / 1058 |
| +147 | 0 | 22.877716 | 0.05 | 747 / 755 | 960 / 958 |
| +210 | 0 | 12 | 0.05 | 797 / 793 | 914 / 913 |

The [pixel check](../../tools/lib/daylight-check.mjs) compares the original view, a repeat without advancing time, the doors without the message, the doors without the chain, and the doors with neither. Restoring the scene must give the original pixels back. A chain pixel differs between the last view and the view with only the chain. A shared pixel also changes when the message appears. The signal is the sum of the largest absolute channel differences with and without the chain.

| Ending | Eye views with words | Chain pixels sampled | Shared | Minimum gap to backing, px | Minimum type margin, px | Minimum backing margin, px |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Three repairs | 42 | 38,517 | 0 | 23.07512 | 56.38217 | 36.45162 |
| Two repairs | 42 | 40,007 | 0 | 21.04842 | 64.47252 | 36.45162 |

Each ending has 26 paired dawn samples. Of these, 21 show the message. Of the 84 individual views with words across both endings, 68 were before the fade darkened the view. The measured signal was unchanged across all 78,524 chain pixels counted with the message up. At the first winning message, the previous overlap of 903 left and 898 right fell to zero in each eye. The closest chain pixel was 21.04842 px below the visible backing. The closest lettering and backing margins to the view edge were 56.38217 and 36.45162 px.

The count sums pixels over samples, not distinct physical points. Margins use each eye's projection and the visible backing, not the larger transparent canvas. The loss starts with a black sample as the view leaves hiding. That instant is checked for black, not counted as a visible chain. No claim is made for every intervening frame, every head angle or a physical headset.

## Repeat the check

Use the [play guide](../../FLOWS.md#checking-both-endings-at-the-front-doors), the [older recordings](lead-1172-daylight.md#repeat-the-check) and their dependencies. Preserve the original dictionaries. The [recorder](../../tools/lib/sunrise-run.mjs) uses matching images to reduce storage only after each readback. The [package check](../../tools/lib/sunrise-build.mjs) pins the game and its inputs. All three runs used Chromium, WebGL2 and SwiftShader like the control.

Use one monitored job at a time. These commands read the retained evidence. To record again, use an isolated copy at the stated game revision, with the same dependencies and empty output destinations. Use run instead of read for rush, beat and hold in that order, then write instead of read for the [picture sheets](../../tools/lib/sunrise-stills.mjs). Keep the later check modules available outside the pinned game copy.

```sh
export GAME_ROOT=out/work/trial555 DIORAMA=out/work/diorama532
node tools/lib/sunrise-build.mjs "$GAME_ROOT"
node tools/lib/sunrise-head.mjs
node tools/lib/sunrise-run.mjs read rush
node tools/lib/sunrise-run.mjs read beat
node tools/lib/sunrise-run.mjs read hold
node tools/lib/sunrise-check.mjs all
node tools/lib/sunrise-stills.mjs read out/work/proof465
```

The independent replay checked both dawn routes through step 43,186, including 2,880 rule callbacks each, against the headset inputs, hands and all three pursuers. Every browser visit served the pinned package. The install matched the tested build on all 135 production files and the emulation driver. Against the prior game only the entry script and its index reference changed in the package. The gate, desktop smoke test, five repeat, reverse and fresh-page film comparisons, and local desktop start passed. The desktop result was `night office 12:05 AM 124 replies 1280 720 f63d3a59c81ad8058d0f3f9963a4a0be5d9e259a50b664442650f1f382c58bfd`. This was a local start, not a signed-out hosting test.

| Monitored job | Start, MT | End, MT | Elapsed seconds | Lowest free space, KiB |
| --- | --- | --- | ---: | ---: |
| xrGlanceRush | 04:27:38 PM | 04:37:10 PM | 556 | 2,125,864 |
| xrGlanceBeat | 04:37:11 PM | 04:43:17 PM | 356 | 2,123,804 |
| xrGlanceHold | 04:46:05 PM | 04:52:16 PM | 362 | 2,115,908 |
| film | 04:54:26 PM | 04:56:19 PM | 110 | 2,107,376 |
| smoke | 04:56:19 PM | 04:59:47 PM | 202 | 2,107,116 |
| client | 04:59:47 PM | 05:01:07 PM | 78 | 2,116,044 |

These are monitored task times, not headset performance. No final film was rendered. All eight picture rows were checked against the source views and the three sheets reproduced byte for byte.

| Evidence | SHA-256 |
| --- | --- |
| Production manifest | 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15 |
| Early sprint visit | 45b16e4693695c55882189b90897074892f532a807616bdc7c8576f97e07427c |
| Early sprint archive | 19e46b8650ba5d33cd4f446669df28cfb41e50c229e2f908ea193c16c13c322d |
| Catch check | f283d627e2916e57ce8e9d5a2a5b810ed37cf158a406d4a15d6cbeeb36c985a3 |
| Win visit | 73455a94495628eae97c01732f2786316c9399a5284d408c992296c5936fa34c |
| Win archive | d61d1c4a59b7a3aabff71301e17b047da0af78545926ca63ffdb56963456b2fa |
| Win checks | 704e1c2ede484e1aa2d4aa1170e3fe5775763265eba775921acff64b7f586401 |
| Win lettering texture | 93132668ab91408af03505654b308042c961191e1f36b53617a5584a73f55287 |
| Loss visit | e9925c9f47bbd2e92975f8aea21ccf463b11adb48aebe914537a92f92c782856 |
| Loss archive | 8e0476c4d5b08b4a82449285c33b2f49277192483a90580aa7c745c624f4ff22 |
| Loss checks | 62b069263d51cafb0fa6f1d3cef62ecdd404fb693900681dc3d4bc6a989f7902 |
| Loss lettering texture | 44fe17db9de7dc78d1034c78b23a575db9ee2635331449febf5a7a022395ae6e |
| First matching eye matrices | 858bb6ec0b74a4e03c34526fda6e03d022a7fea6e15f99d0300fc932901dd849 |
| First matching door view without the panel | de92713f8b433d230b8a4edd580685b9f0f53d83b2c0fdfb62acb401807f3969 |
| Combined check | 82cb9ee88b23d884a9d20d164db84ca1fc2f0d843bb1c35ac436f67bd47c7988 |
| Film comparison record | 28b1de2bcb392d0e90085061e6f30d890d7023eb5cb3a11bc38995248db6d8f6 |
| Picture record | 91dc27a1cbfcafd6ee67436c249872bf72dd1aea7492eeb737ce13d15ab126fd |

## The next run

R709: Check whether the guard can actually see the Listener when looking back from the doors on the later sprint. Start with the seven recorded looks and the earlier hunt as a control. Trace both eyes to the moving figure, distinguish an off-screen or blocked view from poor contrast, and show the closest unobstructed comparison if one exists. Keep the route, patrol, darkness, movement, catch and new dawn panel fixed. Do not brighten the room to compensate for a wall.

The [prior comparison](lead-1171-breakaway.md#the-view-back-into-the-lobby) measured no later free-play sample passing the contrast check in both eyes. It did not prove the figure was in view. Start with the [saved eyes](../../tools/lib/breakaway-eyes.mjs) rather than changing the lights.

UNKNOWN: physical headset readability and speed, the revision served online and signed-out access. No new deployment, quality round or film review.
