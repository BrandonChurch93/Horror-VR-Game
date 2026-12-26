# The Statue and the PA plug

Dec 25, 11:04:32 PM MT, job 565, lead 1183. MEASURED on three title starts in emulated VR: The Statue caught the early sprint in the Armour hall at 288.75 s. Waiting 15 s longer under the van let the guard reach the PA cupboard. Pulling the plug cleared the PA at 314.5 s. Holding still left it broken. The Staff room phone stayed on the tablet in both cases.

Kept the playable build unchanged. This checks a route and a repair, not a win or a headset pass. Start with [the play guide](../../FLOWS.md#the-statue-and-the-pa-plug) for the controls. The [installed build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) uses a stand-in for the Statue and temporary hand parts for this repair. This test does not place the player in the room, start a fault by hand or tell a pursuer where to go.

## Pictures

- [1519: Both faults on the tablet, the exit grip and the Statue beginning its chase](../../deliver/Horror%20VR%20Game%20-%201519%20-%20Two%20faults%20under%20the%20van%20and%20the%20start%20of%20the%20Statue%20chase%20in%20emulated%20VR%20-%201280x2100.jpg). The guard is still under the van for the first two views.
- [1520: The early sprint, the Statue lunging and the later sprint](../../deliver/Horror%20VR%20Game%20-%201520%20-%20Statue%20stand-in%20catching%20the%20guard%20and%20the%20same%20run%2015%20seconds%20later%20in%20emulated%20VR%20-%201280x2100.jpg). Compare the top and bottom rows for the same stride. The middle row is 22 steps into the catch, not first contact.
- [1521: The left glove on the handle, the open cupboard and the green signal after pulling the plug](../../deliver/Horror%20VR%20Game%20-%201521%20-%20Opening%20the%20PA%20cupboard%20and%20pulling%20the%20plug%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The glove lets go between the two grips.
- [1522: The same tablet at 2:38 AM after a stationary grip and after a pull](../../deliver/Horror%20VR%20Game%20-%201522%20-%20Tablet%20after%20holding%20still%20or%20pulling%20the%20PA%20plug%20in%20emulated%20VR%20-%201280x1400.jpg). The phone stays on both lists. The PA is gone only in the lower row.

MEASURED: two 640 × 640 views per row, left then right. These are moving frames from the game, not the held redraws used for counting pixels. The separate captions are 60 pixels high. The JPGs preserve framing and exposure. The comparisons use the original RGB, not a decode of the lossy JPG.

## The sprint

MEASURED: all three starts use seed 7. The Staff room phone broke at 48.5 s. The Lamplighter woke at 50 s and gave chase at 55 s. The guard squeezed the left grip at the van, began entering at 57.75 s and was hidden at 59 s. The Lamplighter gave up at 66.25 s. Unlike [the short wait](lead-1182-davit.md#why-the-chase-changed), this time the guard stayed under the van until the Statue woke at 270 s and the PA failed at 278.25 s.

| Action | Early | Later and still |
| --- | ---: | ---: |
| Raise the tablet under the van | 278.25 s | 293.25 s |
| Take the inside edge | 280.25 s | 295.25 s |
| Start leaving | 280.5 s | 295.5 s |
| Clear of the van | 281.25 s | 296.25 s |
| Same stride at the start of the early chase | 288.25 s | 303.25 s |
| Same stride at early contact | 288.75 s | 303.75 s |

The delay comes **before the first tablet lift**. The first 350 packets match, then the two later runs add 16 idle packets totalling 900 movement steps. From that lift through contact the [input check](../../tools/lib/intercom-live.mjs) matches the controller commands again. The [replay check](../../tools/lib/intercom-check.mjs) compares the guard's position, pace, view, torch and tablet at every aligned packet. Six pairs use identical stereo lens matrices. The Statue has had more time to move.

MEASURED: the guard ran through D1 and D10. The two later runs also crossed D15 into the Sculpture court. The following rows are [sight and catch rules](../../src/sim/night.js), **not** the guard's view. Before the Statue moves, the sight test uses straight-line distance, the current sight radius and an unblocked line between navigation nodes. After movement, a free guard is caught if the Statue sees the guard, is not held by light and is within both 1 m straight and 2.2 m by path. Distances in metres, rounded after the tests.

| Run | Night s | Room | Before | Radius | Line clear | Sees guard | After | Path | Catch |
| --- | ---: | --- | ---: | ---: | --- | --- | ---: | ---: | --- |
| early | 288 | armour | 5.22307 | 8 | no | no | 5.297757 | 6.026666 | no |
| early | 288.25 | armour | 4.389239 | 8 | yes | yes | 2.898271 | 3.028267 | no |
| early | 288.5 | armour | 1.945107 | 8 | yes | yes | 1.188587 | 1.228967 | no |
| early | 288.75 | armour | 0.516341 | 8 | yes | yes | 0.367046 | 0.367046 | yes |
| later | 303 | armour | 10.622514 | 8 | no | no | 10.884776 | 11.902533 | no |
| later | 303.25 | armour | 10.77354 | 8 | no | no | 11.049503 | 12.645867 | no |
| later | 303.5 | armour | 11.040115 | 8 | yes | no | 11.326442 | 11.945867 | no |
| later | 303.75 | armour | 11.414146 | 8 | no | no | 11.701547 | 12.115932 | no |

## The two grips

MEASURED: the later guard stopped at the west wall in the Sculpture court. At 311.25 s the game offered “Open the amp cupboard and pull the plug (2.0 s)”. The right trigger turned on the light there, not on the sprint. A fresh left squeeze took the handle, a quarter circle opened the door, then the glove let go and reached for the plug. The next squeeze began at the socket in both later runs. The straight pull travelled 120 mm. In the control the glove stayed at the socket for the same number of steps. Only ten left-hand positions differ, including release and withdrawal. No buttons, head poses, movement commands or timing changed between the two.

The table separates the [controller target](../../tools/lib/intercom-route.mjs) from time the game actually credited. The handle angle and plug travel are relative to the closed and seated positions. Held is the part the game reports in the grip, not the grip button. The last column is the programmed wall colour, checked separately against the image.

| Run | Step | Night s | Part | Target | Earned s | Held | Signal |
| --- | ---: | ---: | --- | ---: | ---: | --- | --- |
| later | 18722 | 312 | door | 0 deg | 0 | door | #ff2a1a |
| later | 18737 | 312.25 | door | 22.5 deg | 0.25 | door | #400000 |
| later | 18752 | 312.5 | door | 45 deg | 0.5 | door | #ff2a1a |
| later | 18767 | 312.75 | door | 67.5 deg | 0.75 | door | #400000 |
| later | 18782 | 313 | door | 90 deg | 1 | door | #ff2a1a |
| later | 18814 | 313.5 | plug | 0 mm | 1 | plug | #ff2a1a |
| later | 18829 | 313.75 | plug | 30 mm | 1.25 | plug | #400000 |
| later | 18844 | 314 | plug | 60 mm | 1.5 | plug | #ff2a1a |
| later | 18859 | 314.25 | plug | 90 mm | 1.75 | plug | #400000 |
| later | 18874 | 314.5 | plug | 120 mm | 2 | none | #30d060 |
| still | 18722 | 312 | door | 0 deg | 0 | door | #ff2a1a |
| still | 18737 | 312.25 | door | 22.5 deg | 0.25 | door | #400000 |
| still | 18752 | 312.5 | door | 45 deg | 0.5 | door | #ff2a1a |
| still | 18767 | 312.75 | door | 67.5 deg | 0.75 | door | #400000 |
| still | 18782 | 313 | door | 90 deg | 1 | door | #ff2a1a |
| still | 18814 | 313.5 | plug | 0 mm | 1 | plug | #ff2a1a |
| still | 18829 | 313.75 | plug | 0 mm | 1 | plug | #400000 |
| still | 18844 | 314 | plug | 0 mm | 1 | plug | #ff2a1a |
| still | 18859 | 314.25 | plug | 0 mm | 1 | plug | #400000 |
| still | 18874 | 314.5 | plug | 0 mm | 1 | plug | #ff2a1a |

MEASURED: the [job ledger](../../tools/lib/intercom-job.mjs) checks every rules callback, not just the last prompt. The door earned four quarter seconds. The stationary plug earned none. The pull earned four more. The PA repair was credited at rule step 18,870. Movement step 18,874 is the end of the pull, **not** the event step. The phone earned no time. Its masking flag remained on even after the PA flag cleared. Audio was disabled.

The [wall signal check](../../tools/lib/intercom-eyes.mjs) projects the front of the fixed J9 mark into each original eye. The centre count includes occluded samples. Red and green count pixels where that channel exceeds both others by more than three levels. Swap counts the same centres going from red in the still run to green in the pull run. Changed counts any RGB difference. These are screen samples, not recognition tests.

| Step | Night s | Eye | Centres | Red when still | Green after pull | Swap | Changed |
| ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 18814 | 313.5 | left | 1029 | 672 | 0 | 0 | 0 |
| 18814 | 313.5 | right | 1050 | 966 | 0 | 0 | 0 |
| 18874 | 314.5 | left | 1029 | 672 | 672 | 672 | 672 |
| 18874 | 314.5 | right | 1050 | 966 | 966 | 966 | 966 |
| 18965 | 316 | left | 1029 | 672 | 672 | 672 | 672 |
| 18965 | 316 | right | 1050 | 966 | 966 | 966 | 966 |
| 18995 | 316.5 | left | 1029 | 672 | 672 | 672 | 672 |
| 18995 | 316.5 | right | 1050 | 966 | 966 | 966 | 966 |

## The tablet

MEASURED: the feed is Camera 1 in the Lobby. It is not the camera nearest the cupboard. The time at left is elapsed simulation time. The clock on the tablet is museum time. The check reconstructs each exposure, the order and content of the job rows, and the motion of the tablet after the second press.

| Run | Step | Night s | Header | Unfinished rows |
| --- | ---: | ---: | --- | --- |
| early | 16756 | 279.25 | 2:19 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |
| later | 17656 | 294.25 | 2:27 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |
| later | 18965 | 316 | 2:38 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room) |
| still | 18965 | 316 | 2:38 AM / Camera 1 of 9: Lobby | Broken: Phone (Staff room); PA (Sculpture court) |

At 316 s the camera geometry and the text of the first two rows match. To separate the PA text from the floating repair prompt, the first comparison omits the prompt if present. The second uses the unaltered pair the player saw. Row 1 is the clock and camera name, row 2 the phone, row 3 the PA if present and row 4 unused. A change in a projected region is not a count of glyphs.

| Eye | Row | Centres | Changed without prompt | Strong without prompt | Changed live | Strong live |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| left | 1 | 2,337 | 0 | 0 | 0 | 0 |
| left | 2 | 2,367 | 16 | 12 | 16 | 12 |
| left | 3 | 2,397 | 590 | 560 | 590 | 560 |
| left | 4 | 2,440 | 4 | 3 | 4 | 3 |
| right | 1 | 2,403 | 0 | 0 | 0 | 0 |
| right | 2 | 2,435 | 16 | 13 | 16 | 13 |
| right | 3 | 2,469 | 614 | 579 | 614 | 579 |
| right | 4 | 2,501 | 3 | 3 | 3 | 3 |

## The view in each eye

MEASURED: each live frame matched a held redraw before and after the diagnostic omissions. In between, the [eye check](../../tools/lib/intercom-eyes.mjs) hides only the Statue for the main comparison. Body counts centres where removal changes the mean of the three RGB channels by more than three levels. Head counts the subset within the projected head region, not an isolated head render. Each cell gives left / right. Sees guard is the reverse sight test. Age counts sixtieths of a second after contact while the night clock is stopped.

| Run | Step | Age | Night s | Room | Statue | Sees guard | Body | Head area |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: |
| early | 16756 | 0 | 279.25 | dock | patrol | no | 0 / 0 | 0 / 0 |
| early | 16817 | 0 | 280.25 | dock | patrol | no | 0 / 0 | 0 / 0 |
| early | 17281 | 0 | 288 | armour | patrol | no | 816 / 1,025 | 172 / 175 |
| early | 17296 | 0 | 288.25 | armour | chase | yes | 2,247 / 3,155 | 394 / 394 |
| early | 17311 | 0 | 288.5 | armour | chase | yes | 23,178 / 23,726 | 1,382 / 1,415 |
| early | 17326 | 0 | 288.75 | armour | chase | yes | 55,378 / 40,693 | 0 / 0 |
| early | 17326 | 1 | 288.75 | armour | chase | yes | 64,352 / 49,709 | 0 / 0 |
| early | 17326 | 6 | 288.75 | armour | chase | yes | 154,133 / 135,037 | 0 / 0 |
| early | 17326 | 22 | 288.75 | armour | chase | yes | 192,358 / 193,573 | 1,234 / 1,233 |
| early | 17326 | 82 | 288.75 | armour | chase | yes | 378,096 / 375,597 | 311,319 / 308,030 |
| early | 17326 | 85 | 288.75 | armour | chase | yes | 0 / 0 | 0 / 0 |
| later | 17656 | 0 | 294.25 | dock | patrol | no | 0 / 0 | 0 / 0 |
| later | 17717 | 0 | 295.25 | dock | patrol | no | 0 / 0 | 0 / 0 |
| later | 18181 | 0 | 303 | armour | patrol | no | 0 / 0 | 0 / 0 |
| later | 18196 | 0 | 303.25 | armour | patrol | no | 0 / 0 | 0 / 0 |
| later | 18211 | 0 | 303.5 | armour | patrol | no | 0 / 0 | 0 / 0 |
| later | 18226 | 0 | 303.75 | armour | patrol | no | 0 / 0 | 0 / 0 |
| later | 18449 | 0 | 307.25 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18690 | 0 | 311.25 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18722 | 0 | 312 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18752 | 0 | 312.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18782 | 0 | 313 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18814 | 0 | 313.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18844 | 0 | 314 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18874 | 0 | 314.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18965 | 0 | 316 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| later | 18995 | 0 | 316.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| still | 18814 | 0 | 313.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| still | 18874 | 0 | 314.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| still | 18965 | 0 | 316 | sculpture | patrol | no | 0 / 0 | 0 / 0 |
| still | 18995 | 0 | 316.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 |

The Statue's body reached the left edge of both eyes at contact. No part of the head region projected into either eye at contact or at ages 1 and 6. A small part returned high in both eyes at age 22, before the close view at 82 and black at 85. Separately, the van entry instruction crossed the left edge of the right eye at movement step 3,436 and of both eyes at 3,441 on all three starts. The exit instruction fit in both eyes at the grip. Neither issue is fixed. UNKNOWN: player recognition, physical Quest legibility, comfort and speed. The emulated displays sample the route. They are not a real-time headset recording or a film.

## Repeat the check

Use the installed inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 and the tools in this record. The [earlier archive](lead-1179-amber.md#repeat-the-check) provides a dictionary of byte-identical RGB layers. It does not provide controller inputs or replace any visit. Use new directories for NEW and PAGES. Run separately under the lead monitor. Only the run command needs the exclusive XR capture slot. For saved runs or pictures skip run or write and use read instead.

```sh
export AMBER=out/work/amber561
node tools/lib/intercom-route.mjs early later:lit still:lit
node tools/lib/intercom-live.mjs
node tools/lib/intercom-run.mjs run out/work/NEW
node tools/lib/intercom-run.mjs read out/work/NEW
node tools/lib/intercom-check.mjs out/work/NEW
node tools/lib/intercom-eyes.mjs out/work/NEW
node tools/lib/intercom-stills.mjs labels
node tools/lib/intercom-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/intercom-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED: each visit used the same installed package on SwiftShader, with 126 local requests for 125 distinct resources. Running distance starts after rising from the van, not in the office. Layers include held redraws and omissions. A movement step is not a rendered frame.

| Run | Packets | Steps | Rules callbacks | Saved stereo pairs | Layers | Running steps | Distance m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| early | 398 | 17,326 | 1,156 | 11 | 51 | 359 | 23.933333 |
| later | 458 | 18,995 | 1,267 | 16 | 85 | 703 | 46.866667 |
| still | 458 | 18,995 | 1,267 | 4 | 27 | 703 | 46.866667 |

MEASURED SHA-256:

- Package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Controller programs bcd4eb0b4d4e26f179d94026fff5432b14223a03c9643bdaafea166b18823103.
- Early 612f55c227edfc7c620dea0d7dc7376a78dec574e8d7d2814aa077bccb1eadfc, later b46e2cc85e00551a5e2979c73629bce218f956b632f4f73376e3c959ccb972b5, stationary grip 3c5647f2830ca4716daa5505c2a9d89c35e25fd575b91d98fab3b0be1868dfba.
- Metadata b3bc5894b870a265686f9d546bd2bcf8d7f633d17a2e41bb4f613b0b42a2db4e, RGB 338c23959614888bd94be47a018b184904869662f4d7b6e20542ecca18016bc5, index 661d63bbe6533e3b6a918cc2feb8de4b4d43042db4310a941178c1b16d802849. 7,508,796 bytes. 51 unique layers, 2 shared with the dictionary.
- Controller and rules 30daa886b9344a6173ea721dc0b18008cd87b0fe0c860dc8fbb8beb8300c69c6, sight and screens 604f866c86abeb51ccaacc580b9a227707d44bfec37ab803308c8f7f5c6207e1, [pictures](../../tools/lib/intercom-stills.mjs) 849a369a8d26649840477d0ea1490523427c42c6c39247c0a8524342fd566338.

## The next run

R719: From the same seed 7 title, keep the first 458 packets through the PA repair and lowered tablet. In both emulated eyes compare the immediate unlit sprint and Statue catch with waiting another 15 seconds at the cupboard before the same sprint. Check the left glove on the Staff room handset, the tilt, the repair event and the tablet against the same motion with the grip open. Keep the installed rules, stick movement and free gaze. Do not start another van pose.

MEASURED in a **controller rehearsal only**: the [four routes](../../tools/lib/intercom-return.mjs) start at the title. All matched the commands, movement and rules through step 18,995 of the successful PA visit. After that point the check measures every movement step, including the waits and turns. The two immediate attempts differ by the right trigger. The longer wait adds 900 idle steps at the PA, **in addition to** the 900 under the van. The delayed pair differs only in the left grip button during the handset action.

| Departure from the cupboard | Statue hunt | Result | Phone credit |
| --- | ---: | --- | ---: |
| Immediate, light switched off | 326.5 s | Caught at 328.25 s | Did not reach phone |
| Immediate, light kept on | 323.5 s | Caught at 330.25 s | Did not reach phone |
| Wait, light switched off on departure, left grip | 341.5 s | Free at 361.75 s | 4 s |
| Same wait and motion, open glove | 341.5 s | Free at 361.75 s | 0 s |

MEASURED: both delayed attempts completed all 14 movement legs. At step 21,276 the guard faced J2. The squeeze at 21,332 and upward tilt earned the repair at rule step 21,570 (359.5 s), visible in game state at movement step 21,571. The Statue gave up at 360.25 s on both delayed runs. Check the raised tablet at 21,676 and the lowered view at 21,707. The open glove left the phone broken and its mask active. UNKNOWN: pictures, prompt framing and tablet contents for this return. Neither delayed run reached dawn in this test.

The initial path finder did not mount the room's handset. Reusing the tent observer then failed because it expected J2 in the second job slot. On seed 7 that slot is J9, already fixed at 314.5 s. The new observer mounts `phone_handset`, checks its adoption and finds both jobs by code. This corrects the test, not the game. Repeat under the single-job monitor with `node tools/lib/intercom-return.mjs`. Two passes matched, SHA-256 901e9c64883907ed475c9e97c06fff1822c649605e83ab2f360c02f1e6863e7d. Use the results to schedule observations, never to inject a catch or repair.
