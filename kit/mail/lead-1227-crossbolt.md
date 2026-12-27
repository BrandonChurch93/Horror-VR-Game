# A grip that warns the guard to run

Dec 27, 12:30:49 AM MT, lead 1227, R762. MEASURED: The shut tent gave a false green signal. In a private test the grip turned red and changed shape instead. A board across the tent hid the middle of the warning, leaving a V at the top. With either hand the guard could let go, sprint to the sentry box and survive until dawn. The [playtest guide](../../FLOWS.md#when-the-hiding-place-is-shut) gives the escape route. The trial changes the way the grip looks, not which hiding places open.

## What the guard sees

MEASURED: In the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), the guard closes a hand on the campaign tent. The words say “Campaign tent: laced shut”. The flap moves 0 mm. But the handle turns the same green as the one that opens the sentry box. The [input code](../../src/xr/way.js#L280) marks the squeeze as spent to give one warning. The [drawing code](../../src/xr/way.js#L307) treats that as success.

The [private trial](../../tools/lib/crossbolt-cue.mjs) gives a refused pull a red grip with an X at each end. It uses the existing grip, material and depth test. No symbol floats in front of the glove. A shut grip has to be both spent and still held to show the crosses. Letting go, losing tracking or leaving the interaction restores the straight grip. A successful pull still turns green. A missing curtain or coat has no grip to colour.

MEASURED: The [board across the entrance](../../src/game/things.js#L238) cuts through the warning. Look at the bottom row of [1674](../../deliver/Horror%20VR%20Game%20-%201674%20-%20Right%20grip%20at%20the%20tent%20with%20both%20handles%20the%20same%20grey%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg) after the glove moves aside. The top looks like a V. Only small pieces show under the board. Even four visible corners do not establish that a player sees an X. Keep the words and do not install this version.

## All the hiding places

MEASURED: The [interaction test](../../tools/lib/crossbolt-matrix.mjs) set the starting position once at each hiding place. It used the game's own layouts for seeds 1, 2, 3 and 12, each with both left and right grips. These were not 184 walks from the office. The [chase](#the-chase) was a separate test from the title.

| Condition | Paired checks | Result in both versions |
| --- | ---: | --- |
| Open | 128 | The guard got in and out. A held squeeze did not count twice. |
| Blocked, with a handle | 46 | The grip stayed put. The warning named the place and the reason. The guard stayed outside. |
| Curtain or coats missing | 10 | No handle appeared, no hand took hold and the trigger still gave the warning. |

All 23 places opened on at least one tested layout. Eight always stay open by design. Thirteen had a physical grip on a blocked night. The gallery alcove and cloakroom rail instead lost their covers. All 184 pairs agreed on the logged inputs, positions, warning text and timing, hand actions, haptic requests, rule events and night state over 35,130 steps per version.

MEASURED: A miss 1 mm beyond reach followed by a return with the hand still closed did not take the grip. On 108 moving grips each way, a pull or push 1 mm short did not complete the action. A fresh full motion did. The test also interrupted both the grip pose and the controller itself. On the blocked grips it counted 184 held warning samples and 184 samples with a spent squeeze but no hold. Only the first group showed crosses in the trial.

The upright and sideways warning shapes each used 100 triangles. The farthest corner was 126.219 mm from the grip centre, inside the [unchanged 140 mm reach](../../src/xr/numbers.js#L441). The trial did not add a second hand target or change the 200 mm entry pull or the 150 mm exit push.

## The chase

MEASURED: The [controller replay](../../tools/lib/crossbolt-live.mjs) launched Night 1 from the title, once per route and grip in each version. The guard used the [same recorded sticks and hands](lead-1226-bivouac.md#the-run-back) all the way through. These are separate routes. The time on the report is the museum clock.

| Action | Last change before the report | Report with either grip |
| --- | --- | --- |
| Stay at the tent and look back | No entry | The Statue caught the guard at 4:55 AM with all three repairs done. |
| Let go and sprint back around the cases | Entering at 34636, hidden at 34711 | At 6 AM the chain dropped. |
| Leave the motion sensor broken and go directly to the sentry box | Entering at 33841, hidden at 33916 | At 6 AM the doors stayed chained. |

The six matched pairs covered 243,576 Night 1 movement steps and 90,354 recorded controller updates per version. Each visit to the shut tent gave 20 samples of the refused grip. For the comparison, only the colour field on those samples was set back to the installed value. Movement, rules, prompts, patrols, grip use, screens, chain position and reports then matched. The direct trip to the sentry box matched without that substitution.

In all twelve runs the game returned to the title. A new trigger press started Night 2. The game state after 15 more steps matched across all runs. Calling the VR exit twice left keyboard and mouse in control, the camera back in the scene and the new night unchanged. These are controller checks, not headset measurements.

## Pictures

MEASURED: The [eye test](../../tools/lib/crossbolt-sight.mjs) followed the 40.666667 m route from the keypad via the tent to the sentry box. It compared 27 moments for each hand, two eyes each, at 640 × 640 pixels per eye. This is stereo depth from the recorded views. The colours identify surfaces, not light levels in the museum.

- [1673: left glove at the tent](../../deliver/Horror%20VR%20Game%20-%201673%20-%20Left%20glove%20on%20the%20shut%20tent%20before%20and%20during%20the%20crossed%20grip%20trial%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). Step 33953 just before the squeeze, then the installed and trial grips at 33954. The hand position and cameras match across the two versions.
- [1674: right grip with the colour removed](../../deliver/Horror%20VR%20Game%20-%201674%20-%20Right%20grip%20at%20the%20tent%20with%20both%20handles%20the%20same%20grey%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). The glove closes at 33954. At 33973 the middle and bottom rows show the same pose. Every visible grip pixel has the same grey value in both rows before JPEG encoding. Neither the glove nor the board was removed.
- [1675: release and escape](../../deliver/Horror%20VR%20Game%20-%201675%20-%20Letting%20go%20of%20the%20tent%20and%20sprinting%20to%20the%20sentry%20box%20in%20stereo%20depth%20-%201280x2100.jpg). The straight handle returns at 33974. The middle row shows the full view on the sprint at 34368. The sentry box accepts the pull at 34624. All close views use the same crop for both eyes at each location, enlarged four times.

The test followed every step from 33953 through 33974, then 34143, 34368, 34623, 34624 and 34771. During the 20 steps of refusal, each eye saw 288–390 grip samples in the game and 583–677 in the trial. No changed depth sample covered a creature. The other 28 eye comparisons, including release and the successful entry, matched exactly.

MEASURED: In 73 of 80 refused views the warning reached beyond the old outline in all four regions around the grip. This counts visible surface beyond the original bar, not the corners of a rectangle around the model. A piece of the new shape that projects onto the old bar is not a new silhouette pixel. The seven exceptions all lacked the same region, on the positive side of the grip's local width and the negative side of its length.

| Working hand | Views with all four extensions | Left eye missing one | Right eye missing one |
| --- | ---: | --- | --- |
| Left | 37 of 40 | 33959 | 33958, 33959 |
| Right | 36 of 40 | 33957, 33958 | 33958, 33959 |

UNKNOWN: whether a player recognizes the warning in time to run. This test cannot show contrast in the museum lighting, headset comfort or performance. It does show why judging an X by the number of visible pixels would be misleading.

## Repeat the check

Use Node 20.20.2 with the installed game tree 3935a436e984b335961fce5fde3a03bbc0001aee and these test modules. Run the commands from the repo root, one at a time. Choose an unused directory under out/work for the picture replay. The [private build](../../tools/lib/crossbolt-build.mjs) runs in memory and does not replace the site.

```sh
node tools/lib/crossbolt-matrix.mjs
node tools/lib/crossbolt-live.mjs stock face back
node tools/lib/crossbolt-live.mjs stock halt
node tools/lib/crossbolt-live.mjs trial face back
node tools/lib/crossbolt-live.mjs trial halt
node tools/lib/crossbolt-sight.mjs left
node tools/lib/crossbolt-sight.mjs right
node tools/lib/crossbolt-build.mjs
node tools/lib/crossbolt-build.mjs
node --max-old-space-size=3400 tools/lib/crossbolt-plates.mjs labels
node --max-old-space-size=3400 tools/lib/crossbolt-plates.mjs write out/work/replay519
node --max-old-space-size=3400 tools/lib/crossbolt-plates.mjs read out/work/replay519
```

MEASURED: The first single-process controller run exhausted the JavaScript heap after five complete reports. The split runs reproduced those five exactly and completed the sixth. The first eye test wrongly assumed every visible extension added a new pixel. The revised check separates overlap with the old grip from added pixels. The first failure and the incomplete controller run do not contribute rows.

Both builds returned the same 135-file trial package. Against the original, 133 files stayed identical. Only the entry script and its name in the HTML changed. The [picture replay](../../tools/lib/crossbolt-plates.mjs) matched the nine pairs to their hand positions, camera matrices and steps, then reproduced the three originals byte for byte. The shared copies matched after decoding. Checks below are SHA-256.

| Check | Digest |
| --- | --- |
| 30 room and prop inputs | 70de772d2cc3df146b61e61d932f66fc891ea25db3625b97ade47304d9d04996 |
| Installed grip module | 417b16a44536211a57c03baea7fced065932ba934da1793d31a2bab8506db349 |
| Trial grip module | d0eea224337ae03021f60a66de62fd79b05fa5153badd30bc9c2de8ed7492f9e |
| 184 interaction pairs | cd0540925eb68b13f2b416ccd943c4141fbd38f6b8a2138f2235cd754ed6bc08 |
| Six installed controller runs | aa34ff48485d6b735731a3322bb1c4f1e639e38db916b0c11173b27a6146fbc2 |
| Six trial controller runs | a36419d3d706163cb1793bf2af038b70308bd6664c278badda1493b2ebe76a9e |
| Controller comparisons | d5e9114caab99d029b74aa6c716a6c64b16ca5275a38ceac659645e2b9f22f82 |
| Night 2 after 15 steps | e39177d87361eae4bd174b1dd93894c7f6f1328aafbec687187c03e4df1b73fb |
| Left grip depth comparison | 499ceafb8986aef7fd78499f000655b59d9dec1d4522ceb0d82f3d5b6c18d8f1 |
| Right grip depth comparison | d82377c3f6fa92a53fde27d3d9a8290497468272374f2ac7c07d7b838fdad692 |
| Original package | c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a |
| Trial package | 6fc70079fe41f57ebe671d98c901e630a08c787641615facdcde6639edb9e0fa |
| Unchanged support files | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Trial script | 86bd7cc3e85baa4c843c121b5ad6bb8093ea7ead9c25376b2e5263ab88f2eebd |
| Trial HTML | f4aa26244dd0b3de1275494e8c647dadf5e478cdc02ee0684d4a5fad778953a9 |
| Picture inputs | 021c11c0353371adcd57637302ec2fa8ebb2dd45defba4888f86a2241d95bbd1 |
| Picture record | 5ec56f2ada5f61a05a27c177e36bbdf6151d5b0b87ef762f18eb06967a29a761 |
| Combined check | d077c37d5e92380a4e188a5a855334d9e7e8a8145eb0140b016abfda21f0d181 |

## The next run

R763: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise try one warning shape that clears the board across the tent. Compare it without colour in all 80 views of the refused grip, especially steps 33957–33959. Check for a complete mark in each eye, not just extra pixels. Preserve grip reach, warnings, release, tracking loss, open and missing grips, the chase and the exits. Keep it out of the game until tested in lit VR. If it still reads poorly, log it and move to another unfinished interaction.

STATED: [Use the managed cloud GPU whenever it helps](../addenda/03-cloud-only.md). Do not repeat the earlier refused request, use personal rendering hardware or use Runpod without permission. Keep the [installed grip instruction](lead-1193-sill.md#what-the-player-gets) and the [three sarcophagus outcomes](lead-1192-ledge.md#the-three-routes).
