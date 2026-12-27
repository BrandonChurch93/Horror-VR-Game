# The run back from the campaign tent

Dec 26, 11:52:17 PM MT, lead 1226, R761. MEASURED: On Night 1 the tent grip turned green even though the flap was laced shut. Staying there let the Statue catch the guard at 4:55 AM, even after all three repairs. Turning back and sprinting to the sentry box instead got the guard through to dawn with either hand. The [playtest guide](../../FLOWS.md#from-the-keypad-to-dawn) has directions for both routes. The times on the night reports are the guard’s clock, not real elapsed time.

This is a repeatable test of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). It does not install a change, update a site, move a patrol or turn the player’s head for them. The red grip is a separate test, not the game.

## The run back

MEASURED: Night 1, seed 1. The [stick recording](../../tools/lib/bivouac-input.mjs) continues the [successful sprint](lead-1225-sally.md#a-quarter-second-in-cover) out of the Storage wardrobe. The earlier throw in the Workshop, the three previous hiding places, the window repair and the valve repair stay in the recording. The alarm is the third repair. The flashlight stays off on this run from the alarm. There are 60 movement steps per second and four checks of the night rules per second.

The 10 mm press on Enter cleared the motion sensor at step 33420. The guard could leave at 33445, or look at Camera 3 and leave at 33556. For each destination the [test](../../tools/lib/bivouac-route.mjs) also kept the same 111-step delay with no camera press. The camera and the wait gave the same path, patrol and ending. A 5 mm press left the strobe and warning on. With the tablet up the last line read “Broken: Motion sensor (Armour hall)” instead of “Nothing broken right now.”

| Route after the last key | Without a tablet check | With Camera 3 |
| --- | --- | --- |
| Sentry box, 201 mm pull | Hidden at 33796, won | Hidden at 33916, won |
| Same pull after the shallow key press | Hidden at 33796, doors chained | Hidden at 33916, doors chained |
| Campaign tent, stayed there | Refused at 33843, caught at 35415 | Refused at 33954, caught at 35415 |
| Campaign tent, turned back after a quarter second | Hidden at 34591, won | Hidden at 34711, won |

MEASURED: Times for hiding are the first movement step inside, one step after the night rule accepted the hide. The direct run to the sentry box covered 10.67 m. A 199 mm pull or moving the hand while open left the guard outside. Both led to the Statue catch at 35985. Letting go, waiting a second after withdrawing the hand, then pulling again got the guard inside at 33946.

The turn back from the tent retraced both corners around the cases without cutting through them. The run from the keypad via the tent to the box covered 40.67 m. The successful turn began 15 steps after withdrawing the hand. Waiting 900 steps (15 seconds) or 1,080 steps (18 seconds) instead ended in a catch on the way back at 35190 or 35370. These are separate attempts, not a single safe deadline.

## The wrong colour

MEASURED: The campaign tent stayed shut. Its flap moved 0 mm. The prompt said “Campaign tent: laced shut”. The [grip reader](../../src/xr/way.js#L281) spends the squeeze so the game can issue the warning once. The [drawing code](../../src/xr/way.js#L307) takes any spent squeeze as success and shows green, just as it does at the open sentry box.

The [trial](../../tools/lib/bivouac-room.mjs) in memory used red (ed583d) instead of green (58c070) when the spent grip was shut. The material and glow agreed. In each of four controller runs the change covered exactly 20 samples: 33843–33862 on the catch or 33954–33973 on the return. Releasing the grip ended the colour. The sentry box still showed green at 34624. The warning, hand movement, patrol events, reports and next night were the same. The [paired depth check](../../tools/lib/bivouac-sight.mjs) counted every changed pixel at the sampled instants. All belonged to the grip, none to the glove or the room.

UNKNOWN: how quickly a player can read that cue under the game lighting. Keep the words. Try a cue that does not depend on distinguishing red from green and test all the hiding places before changing the game.

## Three reports

MEASURED: The [controller fixture](../../tools/lib/bivouac-room.mjs) drove the game's XR input and screen changes with each hand. It ran four visits per hand in the installed code: stay at the tent and look back, go directly to the box after checking Camera 3, repeat with an unfinished repair, and run back from the tent. It repeated the catch and the retreat with each hand in the red trial. The game produced these three titles:

- “Night 1: The Statue caught you at 4:55 AM, with 3 of 3 faults fixed.”
- “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”
- “Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the motion sensor keeps tripping. The doors stayed chained.”

The catch cut to black 85 steps into the ending and returned to the title at 180. Both dawns started on movement step 43186 and returned to the title 390 steps later. The game dropped the chain only on a win. All twelve tests used a fresh trigger pull to start Night 2 and reached the same state after 15 steps. Calling the VR exit twice left the camera in the scene, the keyboard and mouse in control, and the night unchanged. This is a controller replay, not a physical headset test.

## The Workshop control

MEASURED: The earlier spray booth has a sideways slide. The route reader uses a common grip offset. The Touch Plus fixture uses a different offset for each hand. At step 4574 the nominal 144.828 mm exit slide measured 144.827995 mm on the left and 152.787634 mm on the right. Only the right hand had crossed 150 mm. Keeping the requested grip position instead of the ray origin for the right exit alone restored the left exit timing.

| Control | Entry signal | First step inside | Exit signal | Leaving | Free |
| --- | ---: | ---: | ---: | ---: | ---: |
| Left | 4206 | 4291 | 4576 | 4591 | 4636 |
| Right | 4205 | 4291 | 4574 | 4576 | 4621 |
| Right, exit alignment test only | 4205 | 4291 | 4576 | 4591 | 4636 |

The entry difference is one input step, not one rule update. Both hands started entering at 4216. No alignment was applied to the full runs. The two controllers reached the same reports on the same steps.

## Pictures

MEASURED: [Stereo depth](../../tools/lib/bivouac-depth.mjs) at the guard's recorded eye positions with a 90° field of view and 63 mm separation. The colours label surfaces, not room brightness. The two views of the hunt start use the same position, creature pose and instant. The player turns with the stick. No catch animation is used to make a creature visible before contact.

- [1669: the grip at fourfold size](../../deliver/Horror%20VR%20Game%20-%201669%20-%20Shut%20tent%20in%20the%20game%20and%20the%20red%20grip%20test%20then%20the%20working%20sentry%20box%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg). The blocked tent grip at 33973, first green and then red in a separate run. A crossbar hides its middle in both eyes. The third row is the successful right-hand pull on the sentry box at 34624.
- [1670: the Statue behind the guard](../../deliver/Horror%20VR%20Game%20-%201670%20-%20Facing%20the%20tent%20or%20turning%20back%20as%20the%20Statue%20stand-in%20closes%20in%20on%20the%20guard%20in%20stereo%20depth%20-%201280x2100.jpg). At 35340 facing the tent neither eye had a Statue sample. Look at the left doorway after the turn. Plaster still hid 268 of 677 projected head samples on the left and 151 of 681 on the right. Some part of the head reached both eyes on all 76 checks through 35415. At that last step the 640-pixel test counted 1,826 and 1,851 head samples, but the top of the frame cuts off much of the head. This is not a clear view of a face.
- [1671: the run back](../../deliver/Horror%20VR%20Game%20-%201671%20-%20Turning%20from%20the%20shut%20tent%20and%20sprinting%20to%20the%20sentry%20box%20in%20stereo%20depth%20-%201280x2100.jpg). Turn away from the tent at 34143, sprint across the Armour hall at 34368 and look out of the sentry box at 34771. A different ending from 1670.
- [1672: the Lamplighter on patrol](../../deliver/Horror%20VR%20Game%20-%201672%20-%20Lamplighter%20stand-in%20passing%20the%20sentry%20box%20with%20one%20repair%20left%20in%20stereo%20depth%20-%201280x2100.jpg). With the motion sensor still broken, the Lamplighter came within 1.058041 m at 38551. Its head reached both eyes from 38490 through 38570, and the bulb through 38557. By 38595 only part of the body was in view. After the full repair, the same guard path led to a closest pass of 3.070016 m at 40426. Neither eye had a Lamplighter sample at any of the seven full-size checks from 38490 to 38610 on that run.

MEASURED: A separate turn after a short pull at the sentry box lost the Statue head before contact. Both eyes had head samples through 35980. At 35985 neither did, even though part of the body was still in view. UNKNOWN: contrast in the lit game, comfort and frame rate on a headset. Keep this open.

## Repeat the check

Use Node 20.20.2 and the installed game tree 3935a436e984b335961fce5fde3a03bbc0001aee, with these test modules and a fresh output directory. Run one command at a time. The red trial must be a separate process from the original controller runs.

```sh
node tools/lib/sally-route.mjs both late halt
node tools/lib/bivouac-route.mjs both all
node tools/lib/bivouac-room.mjs booth
node tools/lib/bivouac-room.mjs stock left face read halt back
node tools/lib/bivouac-room.mjs stock right face read halt back
node tools/lib/bivouac-room.mjs trial both face back
node tools/lib/bivouac-sight.mjs left
node tools/lib/bivouac-sight.mjs right
node tools/lib/bivouac-plates.mjs labels
node tools/lib/bivouac-plates.mjs write out/work/plates518
node tools/lib/bivouac-plates.mjs read out/work/plates518
```

MEASURED: 36 visits, 1,402,986 movement steps, 525,584 display updates. Twenty catches, twelve wins, four chained dawns. Checked the scream and hit events or the dawn event and chain flag, not sound quality. The twelve additional controller visits covered 487,152 movement steps on Night 1 and 180,708 recorded updates. The input reader and controller counts are separate.

MEASURED: 14 stereo tests, 1,118 pairs at 160 × 160 pixels per eye and 130 at 640 × 640. The [picture maker](../../tools/lib/bivouac-plates.mjs) checked five visits, twelve different stereo pairs and four JPEGs. Both the pixel checks and the rebuilt originals matched. The checks below are SHA-256.

| Check | Digest |
| --- | --- |
| 30 room and prop inputs | 70de772d2cc3df146b61e61d932f66fc891ea25db3625b97ade47304d9d04996 |
| Four previous keypad visits | a19847574c388be0e8b832fad8c3395c6ca334aac26e4383ff50a359678e5bd5 |
| 36 routes to a catch or dawn | 85cf14c22c77a29d9f670301cfa42762f70bd802cf9123afd760d94ab97eddb9 |
| Workshop controls | 16f825c498fdda0084409fa1aad9ff6f4ba2c8159486d13e035a898837e7f36e |
| Eight controller visits | 4564e062220749957a4d0ac2c5224e2c819a897175a91447a9c5677d3aa2c0df |
| Four red trial visits | e807e81953777da482de2309e0270802f59920203cc00930c79f794ed5809080 |
| Trial module | 41ab0271c0f639cd22deb739ccd85b97151a3a950b137ffd1c62986bb4cc3eab |
| Changed controller samples | f92557812d6ee6dfe8b3fcda01d81ce229128af95384233b9dfdf9651889a25c |
| Night 2 after 15 steps | e39177d87361eae4bd174b1dd93894c7f6f1328aafbec687187c03e4df1b73fb |
| Both sets of depth checks | 5acc25000ac6f1120d74be7a10c4a49f40f7464532cd37bc7d5368c429a445a9 |
| Changed grip pixels | 43b4983492531f5bef2ca3ba24906782f2531240651366336b4c4a03ee4a1a5e |
| Five picture visits | 0e3501607a59d596b3f63e37aec271212a2eda870742d9e669b3e978a1a97173 |
| Picture inputs | c5f872e74f63930f31fa19c46e487294aeae86aab1d02b090e855f896cc4bd70 |
| Picture record | 0685b76134161068a503196659c7fb33f5f42675523a75c1c58b9fba620003c6 |
| Combined check | c6b9b71d1d8de9a7f46d196ee35cad2d97cf183bb835995700b33dbd05ca5343 |

## The next run

R762: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise develop the blocked-grip fix across all hiding places, not just the tent. Check open, blocked and missing edges on real night layouts, both hands, short and successful pulls, fresh release, exit, loss of tracking and restart. Keep a non-colour cue and the real warnings. Make a trial that can be tested in lit VR before any installation. No changes to what is open or to a patrol.

STATED: [Managed cloud GPU whenever beneficial](../addenda/03-cloud-only.md). The earlier refusal was reported. No repeat, personal render or Runpod without permission. Preserve the [installed instruction](lead-1193-sill.md#what-the-player-gets) and the [three outcomes](lead-1192-ledge.md#the-three-routes).
