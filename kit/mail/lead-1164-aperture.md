# R699 · The gallery exit grip and the repair message

Dec 25, 10:24:54 AM MT · Lead 1164 · Rough game · [How to try it](../../FLOWS.md#checking-the-gallery-grip-as-the-tablet-moves)

MEASURED in software Quest 3 emulation on the [tested build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/933167144a3909b6841ef2a3b845c1bd70e465ed). The gallery exit handle no longer crosses the repair message in the two tested eyes. The full handle stays in view on the first lift and returns when the tablet is down. On the sprint the Listener caught the guard while the curtain was still closing. At half stick tilt the guard slipped inside, watched the Statue pass and survived until dawn.

## What changed

In [the last trial](lead-1163-bezel.md#raising-and-lowering-the-tablet), the tablet could hide the grip even where the player saw only the dark curtain. Comparing depth across the entire screen cut short the handle that tells the player where to put a hand.

The [headset setup](../../src/xr/index.js) now gives [the grip](../../src/xr/way.js) the live shape of the opening. In the curtained drawings alcove (H19), a ray from each eye to the handle must pass through both the opening and the tablet face before the scene can cover the handle. The opening includes three quarters of the soft lower edge so it includes the lettering but stays clear of the opaque lining. The hand target, screen position, and distance needed to slide the curtain are unchanged. No extra draw or camera refresh is required by the change.

## The repair line

MEASURED at step 33,060, 550.75 s into Night 1, seed 9. Camera 1 showed the Lobby at 4:35 AM. The line “Nothing broken right now.” was nearer than the handle in both eyes: 0.267467–0.301244 m versus 0.3325–0.3675 m along the view axis. The numbers below are pixels in each original 640 × 640 view, not the enlargement.

| Eye | Row area | Letter pixels before | After | Recovered | Still hidden | Solid grip below |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Left | 2,471 | 556 | 769 | 213 | 0 | 5,461 |
| Right | 2,536 | 596 | 799 | 203 | 0 | 6,096 |

The [eye check](../../tools/lib/aperture-eyes.mjs) used stopped redraws with the grip removed, the row removed and both removed. A letter pixel counts only if drawing the row changes its colour. With the grip or without it, the pixels in the second row now match, with the sentence present and with it removed. All nine camera buttons contributed pixels in both eyes. Those checks do not measure how easily a person can read the type.

The [letter check](../../tools/lib/valance-lcd.mjs) also projected bright samples from the printed strip. Positions start at 1 and include spaces. The old grip covered samples in these letters. No projected samples were covered in the new view.

- Left eye: 4 “h”, 5 “i”, 6 “n”, 7 “g”, 9 “b”, 10 “r”, 11 “o”.
- Right eye: 9 “b”, 10 “r”, 11 “o”, 12 “k”, 13 “e”, 14 “n”.

## Raising and lowering the tablet

MEASURED: seven consecutive controller packets from the quiet route. “Changed” compares the current grip with a redraw of the old one at that exact pose. “No tablet colour” counts changes where an independent redraw without the grip found no visible contribution from the tablet. Grip pixels include blended edges.

| Game step | Rule time (s) | Tablet | Changed, L / R | No tablet colour, L / R | Grip still visible, L / R |
| ---: | ---: | --- | ---: | ---: | ---: |
| 33,000 | 549.75 | Down | 0 / 0 | 0 / 0 | 6,945 / 8,035 |
| 33,001 | 550 | Rising | 0 / 0 | 0 / 0 | 6,945 / 8,035 |
| 33,021 | 550.25 | Raised | 882 / 985 | 0 / 0 | 6,063 / 7,050 |
| 33,041 | 550.5 | Raised | 882 / 985 | 0 / 0 | 6,063 / 7,050 |
| 33,060 | 550.75 | Raised | 882 / 985 | 0 / 0 | 6,063 / 7,050 |
| 33,061 | 551 | Lowering | 882 / 985 | 0 / 0 | 6,063 / 7,050 |
| 33,081 | 551.25 | Down | 0 / 0 | 0 / 0 | 6,945 / 8,035 |

The first X press at 33,001 set the tablet in motion. It contributed no visible colour at that instant, and the complete grip stayed visible. At 33,060 the 127 rows below the projected tablet still contained 5,461 / 6,096 solid grip pixels. At 33,061 the second X press began lowering it. The visible portion changed only where the screen itself contributed colour. The grip at 33,081 matched its original footprint at 33,000. These are sampled poses, not a guarantee for every lean or wrist angle.

## Matched cameras

MEASURED: the [recording program](../../tools/lib/bezel-live.mjs) used the same packets, stopped redraws and camera refreshes on both builds. In the alcove Camera 1 refreshed at 33,001, 33,021, 33,041 and 33,060. The complete camera logs matched. Restoring the old grip for one draw reproduced the earlier view byte for byte, including the camera feed. Only steps 33,021, 33,041, 33,060 and 33,061 changed. Every changed pixel was on the grip and had a visible tablet contribution. UNKNOWN: the cause of the [small feed mismatch](lead-1163-bezel.md#the-two-endings) under the different recording schedules in R698.

## Leaving by hand

MEASURED in a [separate controller test](../../tools/lib/aperture-grip.mjs). Each hand slid the grip towards its own side while the other held the flashlight. At 149 mm it sent no request. At 150 mm it sent exactly one. Continuing the slide, holding and releasing did not send another. After loss of tracking at 75 mm, a closed hand alone could not resume the slide. Releasing and squeezing again worked.

The test compared 12 paired sequences of 156 frames in total per version, with the tablet down, raised and lowering. Another 144 comparisons covered all 23 hiding places. The new depth behaviour applied only inside H19 with the tablet drawn. Neither recorded browser night used the exit grip to leave this alcove.

## The two endings

MEASURED: two starts from the title on the new version. The control was a new quiet run on the installed version plus the [unchanged sprint recording](lead-1162-valance.md#the-two-endings), whose entire recording program and inputs matched. The two routes shared 950 input packets through all three repairs. After [the window repair](lead-1160-transom.md#the-green-light) the player covered 11.266667 m by stick on each route. The 199 mm pull did not trigger entry. At 201 mm the grip stopped at 200 mm and triggered once.

| Route | Packets | Last night step | Rule updates | Stereo samples | Image layers | Samples with a hunter in both eyes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | 1,010 | 32,056 | 2,138 | 33 | 157 | 6 |
| Half tilt | 1,207 | 43,186 | 2,880 | 48 | 252 | 6 |

- Sprint: “Night 1: The Listener caught you at 4:27 AM, with 3 of 3 faults fixed.”
- Half tilt: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

MEASURED: on the first title draw only, the quiet control showed temporary hands (64 canvas draws) and the test showed the loaded gloves (62). The first comparison stopped there. The [gloves load asynchronously](../../src/xr/hands.js#L268). We checked both full title records against the [existing startup rule](../../tools/lib/skylip-check.mjs) and derived the ready hands from the original second title packet. All 1,206 subsequent quiet packets and all 1,010 sprint packets matched. Neither recording was edited. Tests on both routes rejected altered title hands, draw counts, the original control and a changed first night draw.

The [route check](../../tools/lib/aperture-check.mjs) matched the input stream, movement, in-game hands and draws, rules, hunters, reports and fresh trigger into Night 2 on seed 10. The gallery entry words fit in both eyes at the checked turns. The sprint ended in a Listener catch at 534.25 s. At half stick tilt the guard was hidden at 543.75 s. The Statue passed closest at 632.25 s. The quiet route reached dawn at 719.75 s.

The earlier Armour hall sentry panel still extends past the edge at step 7,281. That check concerns panel bounds, not a letter count. The [Staff locker intersection](lead-1159-wick.md#why-the-trial-stays-out) and [raised gaze at the window](lead-1160-transom.md#the-green-light) remain open. Hunters here are stand-ins.

## Pictures

MEASURED: the [picture recipe](../../tools/lib/aperture-stills.mjs) uses untouched live views only, with the left eye on the left. Each strip has a separate caption band. No brightening, object removal or replacement of the camera picture.

- [1458](../../deliver/Horror%20VR%20Game%20-%201458%20-%20Gallery%20repair%20message%20before%20and%20after%20the%20exit%20grip%20fix%20in%20emulated%20VR%20at%204x%20-%201280x1400.jpg): same repair line at 33,060 before and after. Each 160 × 160 crop is enlarged four times with no smoothing.
- [1459](../../deliver/Horror%20VR%20Game%20-%201459%20-%20Gallery%20exit%20handle%20as%20the%20tablet%20rises%20and%20lowers%20in%20emulated%20VR%20-%201280x2100.jpg): whole eyes on the first X press, with Camera 1 raised, and on the first lowering step.
- [1460](../../deliver/Horror%20VR%20Game%20-%201460%20-%20Statue%20approaching%20the%20gallery%20curtain%20and%20the%20separate%20Listener%20catch%20in%20emulated%20VR%20-%201280x2100.jpg): the Statue entering view at 631.5 s and passing the opening at 632.25 s with the tablet down, then the Listener catch from the separate sprint. The catch is 27 steps into the animation.

The earlier silent desktop Preview 06 is a different night, not a recording of this change. It contains flashes at 13–14.5 seconds.

## Repeat the check

Use the [R697 archives](lead-1162-valance.md#repeat-the-check) and a clean build at each named commit, not a later checkout with a different embedded revision. The [recording reader](../../tools/lib/aperture-run.mjs) reuses only matching RGB layers. The commands use the lead workspace. Use the time and disk guards, one renderer at a time and the same SwiftShader control. Run a new capture only into absent destinations.

```sh
export DIORAMA=out/work/diorama532
node tools/lib/aperture-grip.mjs
# For replacement recordings only:
# node tools/lib/aperture-run.mjs run before out/work/aperture546-before "$CONTROL"
# node tools/lib/aperture-run.mjs run after out/work/aperture546-after "$GAME"
node tools/lib/aperture-run.mjs read before
node tools/lib/aperture-run.mjs read after
node tools/lib/aperture-check.mjs out/work/trial546
node tools/lib/aperture-eyes.mjs
node tools/lib/aperture-guards.mjs
# Use write only when the picture folder does not exist.
node tools/lib/aperture-stills.mjs read out/work/proof456
```

MEASURED: [the production package](../../tools/lib/aperture-build.mjs) matched after installation, including all 135 files and the emulated headset driver. Each browser visit checked 126 requests for 125 distinct files. The [negative tests](../../tools/lib/aperture-guards.mjs) rejected 75 altered copies, including a missing hunter, an altered feed, additional draws, lost lettering and a gap in the grip where the tablet was invisible. Five film control frames matched when reversed and on a fresh page. The smoke test passed. Stock desktop client: night office 12:05 AM 124 replies 1280 720 7dbc16dac3016ec37c4d674189f3faac04099f813345b0a5b1806c7eecaa9d50.

| Check | Before | After |
| --- | --- | --- |
| Playable revision | 1e854eafdfff9493405734b11526b93b6301da33 | 933167144a3909b6841ef2a3b845c1bd70e465ed |
| Package | 86206df4f85d368d72b34b847c3b31791bf0bfcc99c13a3ccb166954b7a7a221 | 3235c4decff7e424156b48365a5aef6228927da85a4e60ba4d56330464e81df5 |
| New recording | 1188066765fa4967e6b21125b7531f403ddb07f8f820da7159e26376bd27ba59 | 65f4ac56c33846075d59016222be73663ed2bc12d6d63363d45d08899312f6f3 |
| New archive, bytes | 1,842,170 | 3,099,419 |

MEASURED: route comparison ec322c7ad6ff2d14afd0a54bc9c69176c734459c0f6617e15ff50c2ae581a2e2, eyes d4d92f11b62b200ed726f0bee356fc8bef7ebfe0649d288b054130c929085ef8, letter source 68eb97aadb8593ab92548ed257cfe7917df23224e2df2e1f8cf32d10ec020356, negative tests 28cf2303ad693b7c45d1552b808701eab3aa56d3eefd71fcd9b3c0e59b5f6bf3, picture selection 7b4b09090e8bf2171122bad3919f0fb75cf4ead58d06b016df1802df66ea0c6c. No new public deployment or final film render. UNKNOWN: actual headset performance, comfort, current hosted revision and signed-out access.

## The next run

R700: Continue the quiet gallery night after the tablet drops. Try leaving the curtain by hand with the Statue still approaching and again after it passes. Keep the slide, stick route and player view matched. Check what both eyes see at the grip, the first free steps and the closest approach. Keep the real controls and report any catch, including one during the fade. Do not move the guard or the Statue to stage a result.

MEASURED: out/work/exit546.mjs prepared controller inputs only. The paired attempts start at 631 and 635 seconds. The short slide and open hand are controls. UNKNOWN: whether any of these attempts gets the guard safely outside.
