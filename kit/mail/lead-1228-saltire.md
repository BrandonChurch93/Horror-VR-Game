# The warning on the campaign tent

Dec 27, 12:58:30 AM MT, lead 1228, R763. MEASURED: The board and glove left the entire X uncovered in all 80 depth views of the shut tent, even with colour removed. Staying there ended in a Statue catch at 4:55 AM. Letting go and sprinting to the sentry box got the guard through to dawn with either hand. The [playtest guide](../../FLOWS.md#what-the-x-at-the-tent-means) explains how to reach cover. The warning is a test, not a change to the live game.

## The warning

MEASURED: At the [shut tent](lead-1226-bivouac.md#the-run-back), the flap moves 0 mm and the game says “Campaign tent: laced shut”. The handle still turns green. The [input code](../../src/xr/way.js#L280) marks the squeeze as used so the warning plays once. The [drawing code](../../src/xr/way.js#L307) treats that flag as success, even when the player is still outside.

In the [first test](lead-1227-crossbolt.md#what-the-guard-sees) the board across the tent hid the middle of the crosses on the handle. The [new test](../../tools/lib/saltire-cue.mjs) puts one X on the face of that board, on the side away from the moving glove. It stands 5 mm above the 50 mm board. The X and handle share a material and take the same depth test as the other objects. The X is not drawn on top of the picture.

Only a closed entrance with a refused grip still held shows the red X. Release or tracking loss clears it. The player still has to move the correct distance at an open entrance, where a successful pull turns the straight handle green. The test makes no change to which places open, what the player hears, how far the hand can reach or where a creature goes.

## Pictures

MEASURED: These are [stereo depth comparisons](../../tools/lib/saltire-sight.mjs) from the recorded guard positions. Each eye is 640 × 640 pixels before enlargement. The first two sheets make the grip and X the same grey. The last uses colour to label surfaces. None shows the light in the museum.

- [1676: the same left grip three ways](../../deliver/Horror%20VR%20Game%20-%201676%20-%20Shut%20tent%20with%20the%20original%20grip%20and%20two%20warning%20shapes%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). At step 33958 the installed handle is at the top. The old X is cut by the board in the middle row. The new X sits beside the glove in the bottom row. The hand, eyes and crop match.
- [1677: the moving right glove](../../deliver/Horror%20VR%20Game%20-%201677%20-%20Right%20glove%20at%20the%20shut%20tent%20on%20three%20consecutive%20steps%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). Steps 33957, 33958 and 33959, in order. These are the three consecutive steps where the earlier shape lost an extension in one eye or both.
- [1678: refused at the tent, accepted at the box](../../deliver/Horror%20VR%20Game%20-%201678%20-%20Red%20warning%20at%20the%20tent%20and%20a%20green%20pull%20at%20the%20sentry%20box%20in%20stereo%20depth%20-%201280x2100.jpg). The first squeeze at 33954, the last held step at 33973, then the straight green handle at 34624 after the sprint. The first row shows the full frame. All detail views on the sheets enlarge a 160 × 160 crop four times.

The test followed the 40.666667 m route from the keypad via the tent to the sentry box with each hand. It checked 33953 through 33974 inclusive, then 34143, 34368, 34623, 34624 and 34771. That gives 27 moments per hand and two eyes per moment. The 20 held steps from 33954 through 33973 account for 80 eye views. The other 28 matched the original exactly, including release, the turn, the sprint, the accepted pull and the view inside the sentry box.

| Working hand | Earlier shape: four extensions visible | New shape: complete X | Projected samples retained | Perimeter retained |
| --- | ---: | ---: | ---: | ---: |
| Left | 37/40 | 40/40 | 13,260/13,260 | 3,140/3,140 |
| Right | 36/40 | 40/40 | 13,220/13,220 | 3,200/3,200 |

The two columns measure different things. Four extensions did not prove that the earlier X was whole. For the new X, the test projected the mark alone, then checked every sample against the nearest surface in the scene with the hand and boards in place. It required a continuous shape, a centre, all four tips, four clear gaps between the arms and no contact with the outline of the handle. All 26,480 samples, including 6,340 on the perimeter, survived. All 320 gap tests passed. The X took up 26–28 pixels across and 20 high. No changed depth sample covered a creature.

The seven earlier misses remained in the comparison. With the left glove they were the right eye at 33958 and both eyes at 33959. With the right glove they were the left eye at 33957, both eyes at 33958 and the right eye at 33959. The new X passed each one. Both complete eye reports and the board measurements matched on a second run.

MEASURED: To check the test itself, I altered one measurement at a time on copies of the recorded rows, not the pictures. At each of the 80 views I removed a sample, covered an edge, erased the centre, broke continuity, joined the handle, set the edge margin to zero, removed each of four arms in turn and filled each of four gaps in turn. The check rejected all 1,120 damaged copies at the correct hand, eye and step. It also rejected swapping an old miss and a pass for each hand while keeping the totals unchanged. The unaltered rows passed again.

UNKNOWN: whether a player can recognize that small mark fast enough in the museum lighting, and what it looks like on a Quest. Keep the words. Do not install the warning on this evidence alone.

## Where it fits

MEASURED: The [board check](../../tools/lib/saltire-seat.mjs) took all twelve corners of the back face of the X into the local coordinates of each of the three [boards at the entrance](../../src/game/things.js#L245). A fit requires contact with the front face within 0.01 mm and no overhang. A frame post, furniture or another surface behind the X cannot qualify.

| Entrance | Left hand: smallest edge margin | Right hand: smallest edge margin | Stereo check |
| --- | ---: | ---: | --- |
| Campaign tent, H12 | 16.426 mm | 6.588 mm | Both eyes, both hands |
| Upright sarcophagus, H17 | 16.426 mm | 6.587 mm | Not tested |
| Gilded shrine, H18 | 16.426 mm | 6.588 mm | Not tested |

Only these three of thirteen entrances supported the mark with either hand. Counting each hand and layout separately, 12 of 46 blocked pulls had support. The 46 pulls cover 26 distinct hand and entrance combinations. A repeated layout did not change the fit. At the sentry box the mark would sit 50 mm behind the front face. At the spray booth it would sit 50 mm in front and extend past an edge. Do not copy the tent offset across the museum.

## The interactions

MEASURED: The [interaction test](../../tools/lib/saltire-check.mjs) set the starting position once at each hiding place. It used the game's own layouts for seeds 1, 2, 3 and 12, each with both left and right grips. These were not 184 walks from the office. The [chase](#the-chase) was a separate test from the title.

| Condition | Paired checks | Result in both versions |
| --- | ---: | --- |
| Open | 128 | The guard got in and out. A held squeeze did not count twice. |
| Blocked, with a handle | 46 | The grip stayed put. The warning named the place and the reason. The guard stayed outside. |
| Curtain or coats missing | 10 | No handle appeared, no hand took hold and the trigger still gave the warning. |

All 23 places opened on at least one tested layout. Eight always stay open by design. Thirteen had a physical grip on a blocked night. The gallery alcove and cloakroom rail instead lost their covers. All 184 pairs agreed on the logged inputs, positions, warning text and timing, hand actions, haptic requests, rule events and night state over 35,130 steps per version.

MEASURED: A miss 1 mm beyond reach followed by a return with the hand still closed did not take the grip. On 108 moving grips each way, a pull or push 1 mm short did not complete the action. A fresh full motion did. The test also interrupted both the grip pose and the controller itself. On the blocked grips it counted 184 held warning samples and 184 samples with a spent squeeze but no hold. Only the first group showed the raised X in the trial.

MEASURED: The original grip uses 12 triangles. The X adds 44. The farthest vertex was 133.243 mm from the grab point with the X beside a vertical grip, or 135.955 mm with the X above a horizontal grip. Both fit inside the [140 mm reach](../../src/xr/numbers.js#L441). The X is not a second grab point. The 200 mm entry pull and 150 mm exit push are unchanged.

## The chase

MEASURED: The [controller replay](../../tools/lib/saltire-check.mjs) launched Night 1 from the title, once per route and grip in each version. The guard used the [same recorded sticks and hands](lead-1226-bivouac.md#the-run-back) all the way through. These are separate routes. The time on the report is the museum clock.

| Action | Last change before the report | Report with either grip |
| --- | --- | --- |
| Stay at the tent and look back | No entry | The Statue caught the guard at 4:55 AM with all three repairs done. |
| Let go and sprint back around the cases | Entering at 34636, hidden at 34711 | At 6 AM the chain dropped. |
| Leave the motion sensor broken and go directly to the sentry box | Entering at 33841, hidden at 33916 | At 6 AM the doors stayed chained. |

The six matched pairs covered 243,576 Night 1 movement steps and 90,354 recorded controller updates per version. Each visit to the shut tent gave 20 samples of the refused grip. For the comparison, only the colour field on those samples was set back to the installed value. Movement, rules, prompts, patrols, grip use, screens, chain position and reports then matched. The direct trip to the sentry box matched without that substitution.

In all twelve runs the game returned to the title. A new trigger press started Night 2. The game state after 15 more steps matched across all runs. Calling the VR exit twice left keyboard and mouse in control, the camera back in the scene and the new night unchanged. These are controller checks, not headset measurements.

## Repeat the check

Use Node 20.20.2 at the repo root with the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), tree 3935a436e984b335961fce5fde3a03bbc0001aee, and the five saltire test modules. The [test driver](../../tools/lib/saltire-check.mjs) verifies the earlier controls before reusing their actions. Run one command at a time. Choose an unused directory under out/work for the pictures. The two builds run in memory.

```sh
node tools/lib/saltire-check.mjs matrix
node tools/lib/saltire-check.mjs live stock face back
node tools/lib/saltire-check.mjs live stock halt
node tools/lib/saltire-check.mjs live trial face back
node tools/lib/saltire-check.mjs live trial halt
node tools/lib/saltire-check.mjs build
node tools/lib/saltire-check.mjs build
node tools/lib/saltire-seat.mjs
node tools/lib/saltire-sight.mjs left
node tools/lib/saltire-sight.mjs right
node --max-old-space-size=3400 tools/lib/saltire-plates.mjs labels
node --max-old-space-size=3400 tools/lib/saltire-plates.mjs write out/work/replay520
node --max-old-space-size=3400 tools/lib/saltire-plates.mjs read out/work/replay520
```

To repeat the damage checks, use the JSON on the Sight line for each hand. Pass its hand and rows to the exported checkTent function. For every held step and eye, use a fresh copy of the rows for each change to its mark: reduce kept by one, increment coveredRim, clear middle, set whole false, set adjacent to one, clear marginMm, set a single arms entry to zero or a single notches entry to false. Separately exchange the prior arrays on a passing and failing eye of that hand. Require rejection, then rerun on the originals.

MEASURED: Both builds produced the same 135-file package. The entry script grew from 1,409,752 to 1,438,984 bytes. Its name in the HTML changed. The other 133 files matched the control. The [picture replay](../../tools/lib/saltire-plates.mjs) matched all nine pairs to the recorded hand, step and eye matrices. It reproduced the originals byte for byte. The shared copies matched after decoding. Checks below are SHA-256.

| Check | Digest |
| --- | --- |
| 30 room and prop inputs | 70de772d2cc3df146b61e61d932f66fc891ea25db3625b97ade47304d9d04996 |
| Installed grip module | 417b16a44536211a57c03baea7fced065932ba934da1793d31a2bab8506db349 |
| Trial grip module | 0cab3b9f2ec091126f0daeaf169915e977f9b017d915336e10ef2b0c146bdcbd |
| 184 interaction pairs | cef88c50a4b5fdbb2ddff6e68719786cbb4be4a3a530d9006ff6ef0ddacf0878 |
| Board fit, 46 blocked samples | 03e54bb4cf1472c40736b87d4029647d3161ea2f02f3014130255339b567622d |
| Six installed controller runs | aa34ff48485d6b735731a3322bb1c4f1e639e38db916b0c11173b27a6146fbc2 |
| Six trial controller runs | a36419d3d706163cb1793bf2af038b70308bd6664c278badda1493b2ebe76a9e |
| Controller comparisons | d5e9114caab99d029b74aa6c716a6c64b16ca5275a38ceac659645e2b9f22f82 |
| Night 2 after 15 steps | e39177d87361eae4bd174b1dd93894c7f6f1328aafbec687187c03e4df1b73fb |
| Left grip depth comparison | 04f9383923a8d16f9edcd7bbf6ac20560bd02ed935c906986b3aa44e63ef4901 |
| Right grip depth comparison | 731db484a4b8daeefb28d9fe023ef1109ee8dc0d77067dde16c18305be65497a |
| Original package | c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a |
| Trial package | e79e326852a30e945393286edb648ce598462e7731265b852bdb0d470c95e693 |
| Unchanged support files | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Trial script | 0500f4ea10beec9a0574ccea94e88dc51ac2976b62456d994898737e8b85666d |
| Trial HTML | dbedf33bbf89a72ea3bf7c978af061228e80b28465714d6117dec724ef14985a |
| Picture inputs | 43a49eff35f585326781eeb9db8d7ad837eea95bf4914d48fedd7c6e09567473 |
| Picture record | 24836be67721958bf344fd266df6f523bf63f6cef7b9def49bbb25060983ff85 |
| Combined check | d3135b515f24967c17fbb7c0fad8d5ddc274a0f5e7bd96a3cc1491489d526a53 |

## The next run

R764: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise move to the Lobby donation box. Build a removable coin tray for N29 and compare it with the stand-in at pickup, release, landing and re-grip. Use both hands. Keep the mouse throw at the sloping wall as a separate control. Test throwing to distract the Listener against carrying the tray on the same run to cover. Do not change reach, noise, physics, patrols or the public build. Leave the tent warning for lit VR, not another unlit variation.

STATED: [Use the managed cloud GPU whenever it helps](../addenda/03-cloud-only.md). Do not repeat the earlier refused request, use personal rendering hardware or use Runpod without permission. Keep the [installed grip instruction](lead-1193-sill.md#what-the-player-gets) and the [three sarcophagus outcomes](lead-1192-ledge.md#the-three-routes).
