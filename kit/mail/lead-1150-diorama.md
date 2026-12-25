# Hiding behind the wolf diorama glass

Dec 24, 11:53:28 PM MT. R685, job 532, lead 1150. MEASURED in software Quest 3 emulation: The Statue caught the guard inside the wolf diorama when the sprint started a quarter second later, and outside when the guard left ten seconds early. Holding the stick forward or leaning did not give away an unseen entry. In the three escapes the guard waited for the Statue to pass a second time, then walked two metres into the Great Hall. This tests the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179), not a new version of the hunt.

## Two ways to get caught

[Try the route](../../FLOWS.md#hiding-behind-the-wolf-diorama-glass) with the sticks and left grip. On seed 9 the Statue wakes at 30 s. Sprint past the displays after step 3750, turn off the flashlight on step 4085 and take the keeper door pull on 4189. Release the grip. The game starts the entry on 4201 and puts the guard inside on 4276. The tablet stays down. The game turns the guard toward the hall, not the recorder.

MEASURED: the change that decided the first catch happened before the guard hid. The [entry rule](../../src/sim/night.js#L349) checks the awake Statue's previous navigation node against the hiding node, 2742. Both distances were within the unlit limit of 8 m. Only the later sprint left an unobstructed line between the nodes. Neither the creature's drawn feet nor the player's tracked eyes set this distance.

| Input on this route | Entry on the rule clock | Statue node | Distance | Sight on entry | Result |
| --- | ---: | ---: | ---: | --- | --- |
| Wait inside | 71.25 s | 3245 | 7.749195 m | No | The Statue gives up at 82.25 s. Free at 89 s. |
| Hold forward inside | 71.25 s | 3245 | 7.749195 m | No | Same exit. No movement across the floor while hidden. |
| Lean inside | 71.25 s | 3245 | 7.749195 m | No | Same exit. A different view, then a safety fade. |
| Start the sprint 15 steps later | 71.5 s | 3252 | 3.701352 m | Yes | The Statue opens the hide and catches the guard inside at 72 s. |
| Start leaving 600 steps earlier | 71.25 s | 3245 | 7.749195 m | No | Free at 79 s. Chased at 79.5 s and caught outside at 80 s. |

MEASURED: the [input comparison](../../tools/lib/diorama-route.mjs) removed the extra wait from the later sprint, and separately removed ten seconds of waiting from the control to match the early exit. In each pair the remaining inputs matched through contact. The early exit shared the first 4,662 steps with the control, including the unseen entry. A new chase began in the hall. The guard walked 1.2 m before the catch. After the longer wait a second squeeze on 5281 led to free movement on 5341 and the walk on 5366. The guard was still free on 5425. This is not a full night or a guarantee on another route.

STATED: [H16](../../data/map.json#L2641) says “Works while you hold still”. MEASURED: on the forward-stick test only the left stick axis changed, on 29 input packets spanning steps 4591–5100. All six shared stereo pictures matched the control. On the lean test only the tracked head offset changed. The view moved forward 18 cm, the fade reached half at 27.5 cm and both eyes went black at 36 cm. After returning to rest, the views matched on steps 5250 and 5425. The three runs had identical movement across the floor, rule events and Statue motion. Neither test triggered a second discovery check for movement. Do not infer that somebody must freeze their head to play.

## What the guard can see

MEASURED: the search view at 78.75 s showed the Statue from head to foot between the pillars. After the search it returned closer to the case. At 84 s the guard could see the body, but not a clear head. Moving the head forward brought more of the body into view without recovering the head at that instant. A later sample at 84.5 s recovered some head contrast while leaning. That is why a single distant check outside the case would miss this fault.

The [eye check](../../tools/lib/diorama-eyes.mjs) counts changes when the Statue alone is left out of the same view. Strong means a difference greater than three levels in the arithmetic mean of the original eight-bit RGB channels. Projected is the number of eye rays through the head ellipsoid, whether or not the head shows. The last two columns count strong changes inside that projection. The last column repeats the pair without the VR hiding shell. The glass, light, viewpoint and pose stay in place. Counts are left / right, before JPEG compression. A change in this area can be another part of the Statue in front of its head. This test cannot measure what a person noticed.

| Step | Seconds | Guard | Strong, whole figure | Projected | Strong in head area | Same without shell |
| ---: | ---: | --- | ---: | ---: | ---: | ---: |
| 4726 | 78.75 | still | 7,343 / 7,360 | 695 / 689 | 596 / 592 | 642 / 636 |
| 4726 | 78.75 | lean | 8,122 / 8,115 | 760 / 768 | 642 / 626 | 686 / 669 |
| 4801 | 80 | still | 28,082 / 28,231 | 5,202 / 5,307 | 0 / 0 | 1,249 / 1,267 |
| 4801 | 80 | lean | 41,997 / 41,547 | 6,481 / 6,630 | 488 / 481 | 1,171 / 1,215 |
| 5041 | 84 | still | 25,031 / 26,280 | 5,916 / 5,997 | 0 / 0 | 2,530 / 2,064 |
| 5041 | 84 | lean | 48,798 / 51,257 | 3,621 / 3,686 | 0 / 0 | 2,104 / 1,699 |
| 5071 | 84.5 | still | 23,911 / 24,463 | 5,399 / 5,416 | 0 / 0 | 2,999 / 2,549 |
| 5071 | 84.5 | lean | 40,747 / 40,424 | 4,928 / 4,947 | 132 / 102 | 3,904 / 3,579 |

MEASURED: on step 5041, standing still, none of the projected head pixels changed at all. Leaning, 221 / 219 changed but none met the strong threshold. Removing only the instruction did not improve the strong head count in any of the eight comparisons. The line from each eye to the head centre crossed the actual finite pane. Removing the whole shell was a diagnostic, not a playable solution. The exit words dropped below the bottom edge in the lean. The entry prompt also failed its full-board bounds check at the grip. A failed board bound is not proof that every word disappeared.

STATED: [T3, Hold still](../../data/map.json#L3777) calls for the Statue to come up to the glass and look along the row. MEASURED: the [independent motion replay](../../tools/lib/diorama-motion.mjs) found 584 search steps and 330 patrol steps in front of the pane while the guard was hidden. On the return the head pointed within 0.029112 degrees of parallel to the row at step 5041. The nearest root to the stationary guard was 1.450034 m away on step 5063, 0.67 m in front of the glass. The smallest gap to the pane itself was 0.362308 m on step 4966. Those are different steps and distances. The modelled forward ray from the head did not intersect the pane during either pass. This is a walk along the row, not evidence of a deliberate look into the case. The head has no finished eyes. Recognition at speed is UNKNOWN.

MEASURED: at the catch inside the diorama the room was still visible but removing the Statue made no difference on contact or the next tick. At the catch out in the hall a dark body was already present. Both catches showed strong changes in the projected head area by tick 6 and cut to black at 85. The night clock stops at contact while the catch advances. These are sampled game ticks at 1/60 s each, not a measured headset rate.

| Catch tick | Inside, changed | Inside, strong in head area | Outside, changed | Outside, strong in head area |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 0 / 0 | 0 / 0 | 84,409 / 100,011 | 0 / 0 |
| 1 | 0 / 0 | 0 / 0 | 95,743 / 110,812 | 0 / 0 |
| 6 | 40,055 / 40,318 | 2,422 / 2,447 | 118,218 / 112,437 | 242 / 240 |
| 12 | 27,651 / 27,894 | 1,824 / 1,656 | 105,208 / 105,086 | 1,441 / 1,384 |
| 22 | 49,898 / 49,780 | 5,250 / 5,306 | 155,946 / 154,003 | 3,225 / 3,848 |
| 42 | 240,247 / 228,582 | 141,585 / 140,949 | 325,158 / 322,608 | 224,982 / 223,596 |
| 84 | 378,435 / 373,486 | 313,416 / 306,014 | 395,751 / 387,816 | 338,916 / 328,509 |
| 85 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## Pictures

- [1417: Sprint to the keeper door and left grip at the wolf diorama in emulated VR](../../deliver/Horror%20VR%20Game%20-%201417%20-%20Sprint%20to%20the%20keeper%20door%20and%20left%20grip%20at%20the%20wolf%20diorama%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1418: Statue stand-in passing the glass with the guard still and leaning forward in emulated VR](../../deliver/Horror%20VR%20Game%20-%201418%20-%20Statue%20stand-in%20passing%20the%20glass%20with%20the%20guard%20still%20and%20leaning%20forward%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1419: Two Statue catches and the return to the Great Hall after waiting in emulated VR](../../deliver/Horror%20VR%20Game%20-%201419%20-%20Two%20Statue%20catches%20and%20the%20return%20to%20the%20Great%20Hall%20after%20waiting%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: 1417 shows the run, left grip and search. In 1418 the dark body is on the left of each eye, its head above the opening. The lost exit prompt at the bottom of the lean is in the game itself. In 1419 the first row is 42 ticks into the catch in the diorama and the second is 12 ticks into the catch in the hall. The times label contact, not the age of the flash. The last row shows the later walk, with the aisle empty. The bright blank head, the block hands and the wolves are unfinished.

MEASURED: checked three complete JPEGs and all eight full-size rows. Each row uses both original 640 × 640 moving views without crop, scaling or brightening. Its caption occupies a separate 60 px strip. The [picture recipe](../../tools/lib/diorama-stills.mjs) does not substitute the diagnostic redraws. The attachment copies decoded to the same pixels as the delivery files. The attached [Preview 06](lead-991-night.md#preview-06) is an earlier silent desktop cut, not footage of this test. It flashes at 13–14.5 s.

## Repeat the check

Use the repo with Git history, the normal dependencies and the [R682 browser prerequisites](lead-1147-dusk.md#repeat-the-check). Keep the fixed game and the same software renderer. Start with the route, programme and motion checks. The input stream starts at the title, not from a saved room. Run one monitored job at a time.

```sh
node tools/lib/keyway-build.mjs rebuild
node tools/lib/diorama-route.mjs
node tools/lib/diorama-live.mjs
node tools/lib/diorama-motion.mjs model
```

Use the retained five visits if present. For a fresh capture only, use a new empty destination name directly under out/work, the live xrGlance job lock and the disk checks. Do not replace an earlier observation. The [recorder](../../tools/lib/diorama-run.mjs) can read either one self-contained run or ordered groups. A fresh single archive can differ in compression and dictionary layout from these three groups. Compare visit results and decoded pixels rather than expecting the containers to match.

```sh
node tools/lib/diorama-run.mjs run out/work/diorama-repeat
```

For a new recording set d to its directory. Set p to a new destination and use write rather than read on the last line only when making new sheets. The retained raw groups and timed logs are local, not part of the browser download.

```sh
d=out/work/diorama532
p=out/work/proof442
node tools/lib/diorama-run.mjs read "$d"
node tools/lib/diorama-check.mjs "$d"
node tools/lib/diorama-eyes.mjs "$d"
node tools/lib/diorama-motion.mjs check "$d"
node tools/lib/diorama-guards.mjs "$d"
node tools/lib/diorama-stills.mjs read "$d" "$p"
```

MEASURED: the [game replay](../../tools/lib/diorama-check.mjs) checked the stick and grip inputs, tracked position, three creatures, navigation sight, events and exits. The Statue and Lamplighter have separate state histories. Each visit had 126 requests for 125 distinct resources. Moving, held and restored RGB matched at each sample. The 366 layers include repeat views and diagnostics, not 366 separate moments. The 51 pre-catch poses include all night samples and exclude the separate catch animation. The 2,448 checked values are the root, neck and head matrices.

| Route | Packets | Rule callbacks | Stereo samples | Image layers | Night poses | Matrix values |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| still | 194 | 362 | 26 | 154 | 26 | 1,248 |
| stick | 194 | 362 | 6 | 34 | 6 | 288 |
| lean | 194 | 362 | 10 | 66 | 10 | 480 |
| seen | 119 | 289 | 13 | 60 | 5 | 240 |
| early | 153 | 321 | 12 | 52 | 4 | 192 |
| Total | 854 | 1,696 | 67 | 366 | 51 | 2,448 |

MEASURED: the first recorder stopped on the last visit because step 4801 was a hidden search in the control but already a catch in the hall in the early exit. It had tried to remove a shell that was no longer present. Kept the guard against that mistake, restricted the omission to the two applicable routes and reran only the early exit. Checked the four retained observer scripts against the corrected plan. [Twelve deliberate corruptions](../../tools/lib/diorama-guards.mjs) were rejected, including a missing eye, a shifted grip, a different catcher and a missing discovery event.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). A separate browser startup reached the Security office with the flashlight on. Client log (time, replies, width, height): 12:05 AM 124 replies 1280 720. SHA-256 except Git IDs:

- Game 4ca9dac5f450dde3999952107202d1bb26536179, tree 9d1df4b9f7939dcd2d9ae6357dbb0a197896ab2c, package 8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783. Browser startup picture 7dbc16dac3016ec37c4d674189f3faac04099f813345b0a5b1806c7eecaa9d50.
- Programmes b632b2d07c1cfc1ca87a14103097003639ddb6eb8968aac76b94d9d0de861378. Retained archive c6375240364b4dc8a2f10ec9de218174753058190314a3e3c0706f9dbeffcbc3, 113 unique stereo images in 16,404,399 bytes.
- still: inputs e7831e6657e11f354734186c5d28267b9c33e6649f6ab7d730de9a8269b87085, observer 1ae839af23ece2c39edfe3b98765fcf8e4253ece33b71ac6177ef197e152dc8c, visit adf9c68d1af6d1e3bad42bff2a2645dd3e2bbeca3739b9ede6acb32c58bbd8ff.
- stick: inputs 345ef8a8dddaddd1d2ea221ccd95e151d2e399813dfd6961de19b3375a900019, observer a1ee95a220f7a45ec024a8e22df2e8f75c0e8d5ecdb0da760db7f88003ffca56, visit aae468759bdf61a59d9e5db8a977431d7591d25f2071bb52c6e2851914583d85.
- lean: inputs e61bf89a9130d7f93a7bb512fd5b8cab28f0f239ca8ce5626bbfc4b0cc59f626, observer 381d0a2f8e0744a349956b39c08001a4cb55bb53a0c5c36d07bd747e793cf2b4, visit aa4efaffa9651c7c5707b562bc1d000030c348b37d987b91a3e8026c5a0a54c6.
- seen: inputs dce32ae399d659dd1a0df104ada8d68e13f812c408aa523ffbdb30f4c3e487cd, observer c9408023a2518b935852ffbfccda151f041ac749ce7663b49993b366f8acd884, visit 973015eb56a0dd4f7fc1c9c04a2b1265a890e33fa49336c2cbca49bdd5d0f360.
- early: inputs 387e6eea93331b095d143145272d7e8d038b2f10b3d2ab00a3a5ac8f0f6fd130, observer 5000ed463001f4ca5b0954d0ee1d8dc5471247926e9fa8a9998f48997a07291e, visit 8728f59d709bd217eef8326cebb9fb110c3643f6930f77ab2b35cbf69a63a0cc.
- Replay 9d81cb61e5c01342c5d05f975c9dc9552b2d7a8f5c115c28f357c4e90ef071a1. Stereo c8e56cde5cbc302a6306461694cc10abb2b6651aaa1b8c9b0d6b729865fb28d3. Motion a90ced29adf32859197fb34ba0cd67aafb43a6a354a0fcefa811557cbdcb4645. Negative tests b614a871406da9df80c2fdfac4ab3c6c97085273ba011168341b7fb59398f9c1. Picture index ff61cc96093c4bf062850fc6d026aad4ca164040fb72160569d4f51122d88ac6.
- Preview 06 original da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e, attachment 1a8d814f9f590f89f3c1e8d1d02967a62e81e2aff47154b342f29c58eaf5db43. H.264 payload and timing unchanged.

## Next playable step

R686: Try raising just the upper edge of the VR opening inside the wolf diorama. Compare the same search and return pass in both eyes, standing still and leaning. Check the real glass, the view up and to each side, the grip instructions, safety fade, both catches and the return to the hall. Keep the other hiding places, desktop view, guard height, camera, lighting and hunt unchanged. Do not remove the whole lining or turn the guard for the shot.

Use [the existing VR shell](../../src/xr/hide.js) and keep [the three earlier catch attempts](lead-1149-wrist.md#next-playable-step) closed for this stand-in. Check the return pass before changing illumination or designing a new movement penalty. UNKNOWN: a player's reaction, physical Quest comfort, performance and which revision the private preview serves. No game change, sound generation, publication, quality score or film take.
