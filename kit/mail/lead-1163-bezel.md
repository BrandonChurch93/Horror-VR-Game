# R698 · Why the gallery grip trial stays out

Dec 25, 9:26:36 AM MT · Lead 1163 · Rough game · [How to try it](../../FLOWS.md#reading-the-tablet-behind-the-gallery-curtain)

MEASURED in software Quest 3 emulation against the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e854eafdfff9493405734b11526b93b6301da33). The trial cleared the repair line in both eyes, but it cut off the exit grip before the tablet appeared. Rejected. The playable game is unchanged. The Listener caught the sprint during the curtain pull. At half stick tilt the guard got inside, checked Camera 1, watched the Statue pass and survived until dawn.

## The repair line

The [previous test](lead-1162-valance.md#the-tablet-from-hiding) showed that the grey handle covered different letters in each eye. In an isolated copy of [way.js](../../src/xr/way.js), the trial turned on depth testing for the interior grip while the tablet group was visible in the curtained drawings alcove, H19. It left the handle and both hands in place. Group visibility alone did not tell us which tablet pixels the player could see.

MEASURED at step 33,060, 550.75 seconds into Night 1. Camera 1 showed the Lobby at 4:35 AM. The full second row sits 0.267467 to 0.301244 m along the view axis. The grip sits 0.3325 to 0.3675 m away on the same axis. Pixels in the table refer to each 640 × 640 eye, not the enlarged pictures.

| Eye | Row area | Letter pixels in game | Trial | Recovered | Still hidden | Solid grip below |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | 2,471 | 556 | 769 | 213 | 0 | 5,461 |
| Right | 2,536 | 596 | 799 | 203 | 0 | 6,096 |

MEASURED: the [eye check](../../tools/lib/bezel-eyes.mjs) compared the game and trial views with four stopped draws at the same pose: removing the row, the grip, both or the entire tablet. A letter pixel counts when printing that row changes its colour. With and without the grip, every pixel in the trial repair row has the same value, both with the sentence printed and with the sentence removed. All nine camera buttons still contribute pixels in both eyes.

The [letter check](../../tools/lib/valance-lcd.mjs) separately projected the bright samples from the actual strip. These are the original positions with at least some samples behind solid grey, counting spaces from 1. No such samples remain covered in the tested pose.

- Left eye: 4 “h”, 5 “i”, 6 “n”, 7 “g”, 9 “b”, 10 “r”, 11 “o”.
- Right eye: 9 “b”, 10 “r”, 11 “o”, 12 “k”, 13 “e”, 14 “n”.

## Raising and lowering the tablet

MEASURED: seven consecutive input packets on the quiet route. Changes are relative to a stopped redraw with the old grip order, not a different moment in time. “No tablet colour” counts the subset where drawing the tablet without the grip contributed no visible colour. Grip pixels are the difference with and without the handle, including blended edges.

| Game step | Rule time (s) | Tablet | Changed, L / R | No tablet colour, L / R | Grip still visible, L / R |
| ---: | ---: | --- | ---: | ---: | ---: |
| 33,000 | 549.75 | Down | 0 / 0 | 0 / 0 | 6,945 / 8,035 |
| 33,001 | 550 | Rising | 4,159 / 4,859 | 4,159 / 4,859 | 2,817 / 3,212 |
| 33,021 | 550.25 | Raised | 1,357 / 1,471 | 174 / 136 | 5,619 / 6,599 |
| 33,041 | 550.5 | Raised | 1,316 / 1,423 | 133 / 91 | 5,662 / 6,647 |
| 33,060 | 550.75 | Raised | 1,316 / 1,423 | 133 / 91 | 5,662 / 6,647 |
| 33,061 | 551 | Lowering | 6,432 / 7,265 | 5,250 / 5,932 | 545 / 805 |
| 33,081 | 551.25 | Down | 0 / 0 | 0 / 0 | 6,945 / 8,035 |

MEASURED: on the first lift at 33,001 the tablet contributed no visible colour to either eye. The trial still changed 4,159 grip pixels on the left and 4,859 on the right. At 33,061 the grip shrank to a tip: 545 pixels on the left and 805 on the right. Removing the tablet made the old and new grip orders agree again. At rest at 33,081 both eyes had the full grip back.

At 33,060 the lower 127 rows were below the projected tablet, including its thickness. They still contained 5,461 / 6,096 solid grip pixels. The restored and held draws matched the trial's live view. The recovered text and exposed end at that single pose were not enough to pass the motion check. The check compares colour, not the cause of black pixels.

## Leaving by hand

MEASURED in a [separate input test](../../tools/lib/bezel-grip.mjs), not a headset playthrough. The test used synthetic controller readings with the game's input, action and grip code. It assigned the flashlight to the other hand for each test. The left hand slid the grip left and the right hand slid it right. At 149 mm the guard stayed put. At 150 mm the game sent one request to leave H19. Holding on, moving past the stop and releasing did not send another.

MEASURED: both hands, tablet down, raised or lowering, with and without a lost grip pose at 75 mm. After tracking returned, keeping the hand closed and moving straight to 150 mm did nothing. The player had to release and take the grip again. Across 12 paired sequences and 156 frames per version the travel, transforms, target, colour and requests matched. Another 144 comparisons reused the grip across all 23 hiding places. Only H19 with the tablet visible changed its depth test. Neither night used that request to leave the gallery.

## The two endings

MEASURED: two new starts from the title on seed 9, checked against the two recorded [R697 visits](lead-1162-valance.md#the-two-endings). The routes matched through the first 950 packets and all three repairs. From the [window](lead-1160-transom.md#the-green-light) each covered 11.266667 m by stick. The left grip did not trigger entry at 199 mm. At 201 mm it stopped at 200 mm and fired once. The Listener caught the sprint at 534.25 s. At half tilt the guard was hidden at 543.75 s and stayed in cover through the Statue's closest pass at 632.25 s. A fresh trigger after either report started Night 2 on seed 10.

| Route | Packets | Last night step | Rule updates | Stereo samples | Image layers | Samples with a hunter in both eyes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | 1,010 | 32,056 | 2,138 | 33 | 157 | 6 |
| Half tilt | 1,207 | 43,186 | 2,880 | 48 | 252 | 6 |

- Sprint: “Night 1: The Listener caught you at 4:27 AM, with 3 of 3 faults fixed.”
- Half tilt: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

MEASURED: the [route check](../../tools/lib/bezel-check.mjs) matched the inputs, poses, turn, hunters, repairs and endings. The entry words fit at every sampled turn. All 33 original sprint views matched. Of 43 original quiet views, only step 33,060 differed, in seven layers including two drawn without the grip. Restoring the old grip order failed to restore that frame.

MEASURED: the five extra views used existing packets, not extra game steps. Extra paused draws made Camera 1 refresh at 33,021 and 33,041. Its last lit-pixel count changed from 128,438 to 128,437. With the old grip order, five pixels in the left eye and four on the right differed inside the Lobby feed. None was on the grip or the printed row. UNKNOWN: what caused that feed difference. Repeat with the same capture schedule on both versions before drawing a conclusion.

The earlier sentry warning panel still extends past the view at 7,281. That is a panel check, not a letter count. The [Staff locker intersection](lead-1159-wick.md#why-the-trial-stays-out) is also open. UNKNOWN: physical headset reading, handling, comfort and performance.

## Pictures

Each row shows the live left and right eyes side by side. Captions are outside the image. The hunters are still stand-ins. No relighting, test omissions or substituted camera feeds appear in the pictures.

- [1455 · Repair line](../../deliver/Horror%20VR%20Game%20-%201455%20-%20Gallery%20repair%20line%20in%20the%20game%20and%20rejected%20grip%20trial%20in%20emulated%20VR%20at%204x%20-%201280x1400.jpg): identical 4× crops of step 33,060 in the game and rejected trial. Compare the grey bar with the lettering.
- [1456 · Camera 1](../../deliver/Horror%20VR%20Game%20-%201456%20-%20Exit%20grip%20cut%20short%20as%20the%20tablet%20rises%20and%20falls%20in%20the%20rejected%20VR%20trial%20-%201280x2100.jpg): first press, tablet raised, then the first step down after the second press.
- [1457 · The two routes](../../deliver/Horror%20VR%20Game%20-%201457%20-%20Statue%20passing%20the%20alcove%20and%20the%20Listener%20catch%20on%20a%20separate%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): tablet down at 33,081, the Statue at 37,936, then the Listener 27 display steps into a separate sprint catch.

## Repeat the check

Keep the [R697 recordings and their inputs](lead-1162-valance.md#repeat-the-check) and the local rejected package. The new capture shares byte-identical layers with those recordings. Check the original hashes before use. These commands use the lead workspace and the isolated tree in `out/work/trial545`, not the playable checkout. The local proposal is not on the build branch. The only proposed behaviour, just inside the exit branch of `makeWay`, was `inner.material.depthTest = c.code === 'H19' && !!game.tablet?.group.visible;` before showing the handle.

Use the one-renderer lock, time monitor, free-space guard and the original SwiftShader control. A new capture requires an absent destination. The diagnostic commands require the known failures to reproduce. A successful diagnostic is not a pass for installation.

```sh
export DIORAMA=out/work/diorama532
node tools/lib/bezel-live.mjs
node tools/lib/bezel-grip.mjs
# For a fresh capture only, not when the recorded batch already exists:
# node tools/lib/bezel-run.mjs run out/work/bezel545 out/work/trial545
node tools/lib/bezel-run.mjs read
node tools/lib/bezel-check.mjs out/work/bezel545 out/work/trial545
node tools/lib/bezel-eyes.mjs
node tools/lib/bezel-guards.mjs
# With no existing picture folder, use write instead of read:
node tools/lib/bezel-stills.mjs read out/work/proof455
```

MEASURED: each new visit verified 126 replies for 125 distinct files in Chromium WebGL2. The [negative checks](../../tools/lib/bezel-guards.mjs) rejected 57 alterations to private copies, including a moved hand, a missing hunter, a different feed, an erased row and a missing handle. Five film control frames matched in reverse order and on a fresh page. The desktop smoke run passed. Separate desktop client: night office 12:05 AM 124 replies 1280 720 219a82719c773d7b5e05478605d0f83268d897955bf7b132ca7fcf48f6596612. These are sampled images, not headset frame rates. No installation.

| Check | Game | Rejected trial |
| --- | --- | --- |
| Game | 1e854eafdfff9493405734b11526b93b6301da33 | f22a8c97032a9b23359aed21efa91df485a43527 |
| Package | 86206df4f85d368d72b34b847c3b31791bf0bfcc99c13a3ccb166954b7a7a221 | 6ac97f6a29ddf319d02deda9c02f21fe3f63eceddea70d25f11ed3ae6b40c4ac |
| Recording | f3bbcd2e6f45f869ac6231eee9ca38d6cb9c0018f9d1e081bd53f5047ea1bda1 | 54b1bfbfbcaf490770b2c56d1d3d5debbd983187213803acbfa4c30685864cd0 |
| Archive, bytes | 4,283,385 | 3,112,417 |
| Route replay | 792b0d0910ddc11379ead41dbc41410a88ae8ff48af9e238cbe421e8a40cb65e | c912ccf32cf1ad8bfb18c475e61f13e9cb2f4e357d73f56458992f617d7ca4f7 |
| Eyes | fad6c3409813b9a33abdf21c32fa92ad5d77c052c1b22feca0d85f7bcd04b628 | 31fd1161e234b3ca6981419fc21543202e41f9910be7053729939b56dcb4d21d |

MEASURED: letter check 68eb97aadb8593ab92548ed257cfe7917df23224e2df2e1f8cf32d10ec020356. Negative checks 7094ee885c93a97a44d5ea2349377dbf60762a851d0dcff8f38934ced1898ff3. Picture selection 74d71256bbd5cfb565d80d059c2e5dfcdcf844ae833894a40c2c0eb4227290af. No new public deployment, quality round, paid generation or film render. UNKNOWN: current hosted revision and signed-out Quest access.

## The next run

R699: Repeat the gallery test with identical draws and camera refreshes on both sides. Mask the grip only where the tablet is visible, not wherever its geometry writes depth. Test the first lift at 33,001 and the drop at 33,061 as well as the raised tablet. Keep the hand controls, entry prompt, hunters and both endings. Check the draw order in src/xr/hands.js and src/xr/way.js. If it still fails, retain the original and continue the escape route.
