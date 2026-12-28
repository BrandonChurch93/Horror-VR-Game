# R663: the VR title after a catch or dawn

Dec 24, 7:12:22 AM MT. Job 510, lead 1128, status 420. MEASURED in emulated Quest 3 views on one managed T4: The report grew from 7–9 to 16–20 bright pixel rows per line in the two emulated eyes. All 40 sampled views outside the title matched the previous game pixel for pixel. That includes the catch, the front doors at dawn and the first steps back in the office. No change to the keyboard title, game rules, night length or difficulty.

The [game change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/d97697293451c16bdeada28d222782673ca4d8fb) puts the result in bold gold between the heading and the start instruction. It balances long reports across lines rather than leaving a few words on the last line. The help is brighter and left aligned. The board grows by 1.8× in width and height about its original centre. Its depth, placement and recentering rules stay the same. The closing words still use the unscaled board.

## What reaches each eye

These are counts from the live, moving views after the fade, not text sizes from a design file. Each eye has 640 × 640 pixels. The nearest edge of the enlarged board was 68.83 px from the picture boundary across the six settled result eyes. The start instruction occupied 16–17 bright rows and the lines of help 9–11. UNKNOWN: what a person can comfortably read through a physical headset, or at a different head angle.

| Ending | Eye | Old rows per line | New rows per line | Old bright pixels | New bright pixels | Start rows now | Help rows now | Edge now, px |
| --- | --- | --- | --- | ---: | ---: | ---: | --- | ---: |
| Listener | Left | 9, 7 | 19, 18 | 754 | 4,491 | 16 | 9–11 | 68.83 |
| Listener | Right | 8, 7 | 19, 18 | 740 | 4,452 | 16 | 9–11 | 68.83 |
| Statue | Left | 8, 7 | 19, 18 | 728 | 4,416 | 16 | 9–11 | 68.83 |
| Statue | Right | 8, 7 | 19, 18 | 755 | 4,415 | 16 | 9–11 | 68.83 |
| Dawn | Left | 8, 8 | 20, 16, 19 | 1,043 | 6,159 | 17 | 9–11 | 68.83 |
| Dawn | Right | 8, 8 | 20, 16, 19 | 1,032 | 6,176 | 17 | 9–11 | 68.83 |

The [counter](../../tools/lib/folio-eyes.mjs) projects the board into each recorded eye. It ignores the outside 2% on every side to avoid counting the frame, then counts pixels whose three channels each exceed 90. Consecutive occupied rows form one band. Old reports are the two bands following the heading. The new ones are the consecutive warm bands in the same position: red above green above blue, with red exceeding blue by more than 45. This colour test locates the report, not the bright-pixel threshold. The [second reader](../../tools/lib/folio-guards.mjs) splits each image, intersects rays with the actual board and checks the row extents, ink counts, colours and eye-specific hashes separately.

## What the game reported

Each pair used a fresh session and the same controller inputs for the two clients. The guard repaired the Storage pipe, restarted the office recorder and locked the Antiquities case. Then the guard either sprinted back, stopped short near the sarcophagus, or followed the quiet aisle another 2.4 m. These are three results from one seed, not a win-rate estimate.

| Outcome | Clock | Body step | Inputs per client | Unchanged non-title pairs | Actual game text |
| --- | --- | ---: | ---: | ---: | --- |
| Listener | 5:45 AM | 41476 | 1256 | 12 | Night 1: The Listener caught you at 5:45 AM, with 3 of 3 faults fixed. |
| Statue | 5:58 AM | 42961 | 1366 | 12 | Night 1: The Statue caught you at 5:58 AM, with 3 of 3 faults fixed. |
| Dawn | 6:00 AM | 43186 | 1381 | 16 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

MEASURED: the [paired check](../../tools/lib/folio-check.mjs) matched the controls, step and rule history, hand actions, head poses, camera exposures, enemies, screen strings and result data. The board transforms also matched after dividing out the new title scale. The guard did not move while reading the report. The end counter stopped at the catch or dawn while the presentation clock continued. A settled title was recorded at 240 presentation steps after a catch or 450 after dawn, 61 title steps in either case. The unscaled win message still reads “6 AM. The chain drops from the front doors.”

The first title of each dawn run was also captured at title step 60 with no previous night. In both original stereo images the brief, controller directions, Settings and stand-in notice were present. Neither showed an old result. In the new view the instructions start at a common left edge and the trigger prompt stays above them.

A fresh left trigger pull on each of the six result screens started Night 2, seed 1181, at step 0. Releasing the trigger gave step 15 in the Security office at 12:00 AM. The prior report stayed in history but the result was cleared and there was no active repair. This measures the start, not a complete second night.

## Long reports and both hands

The [layout test](../../tools/lib/folio-layout.mjs) used the game's formatter and title drawing functions on a 1,024 × 576 canvas. For each hand assignment it tested 1,478 distinct cases: no report, the win, three creatures with four possible repair counts, and every ordered list of one, two or three distinct outstanding faults. The three-fault lists cover all 220 unordered triples. This includes unrepaired dawn losses not played in the six managed routes. These are layout cases, not additional nights.

MEASURED: every word remained, with minimum outer padding 27.358 canvas pixels and minimum separation 3.14 canvas pixels between glyph rows. The tight case included the motion sensor, the open case and the looping PA. These values are not projected eye pixels. The separate Settings replay passed 15/15 including swapping flashlight hands, pressing Done without starting a night, a held trigger, seated crouch, reloading and temporary overrides. The isolated game passed 339 hand checks, 18 VR board checks, smoke and the desktop client start. Five film determinism comparisons matched; no film was rendered for release. The software control reached dawn and began Night 2. Software and hardware pixels are not compared with each other.

## Pictures

Each sheet shows the event, then the previous and the new report at the same pose and time. Left and right eyes are side by side. Only the labels above each row are added. No brightness lift, crop, hidden actor or redrawn title appears in these pictures.

- [1339 · The Listener on the sprint](../../deliver/Horror%20VR%20Game%20-%201339%20-%20Listener%20catch%20and%20the%20night%20report%20before%20and%20after%20in%20emulated%20VR%20-%201280x2100.jpg). Body step plus presentation age: 41476 + 22, 41476 + 240, 41476 + 240.
- [1340 · The Statue near the sarcophagus](../../deliver/Horror%20VR%20Game%20-%201340%20-%20Statue%20catch%20and%20the%20night%20report%20before%20and%20after%20in%20emulated%20VR%20-%201280x2100.jpg). Body step plus presentation age: 42961 + 22, 42961 + 240, 42961 + 240.
- [1341 · The front doors at dawn](../../deliver/Horror%20VR%20Game%20-%201341%20-%20Front%20doors%20at%20dawn%20and%20the%20night%20report%20before%20and%20after%20in%20emulated%20VR%20-%201280x2100.jpg). Body step plus presentation age: 43186 + 180, 43186 + 450, 43186 + 450.

At normal exposure the cause, time and repair count are distinct from the trigger instruction. The control help is smaller and denser. Both catches remain unfinished: the Listener fills the view as a featureless pale shape in 1339 and the Statue is a near-black silhouette in 1340. In 1341 the centre of the chain lies on the floor beneath the closing message. The larger report appears only on return to the title.

MEASURED: all nine rows were checked against decoded live pictures before JPEG encoding. All three 1,280 × 2,100 JPGs were inspected at full size. Delivery copies matched the decoded originals. The [existing silent Preview 06](lead-991-night.md#preview-06) is another night, not footage of this change. It contains flashes at 13–14.5 s.

## Where the Statue was

A separate read of [R662](lead-1127-daybreak.md#before-contact) narrows the visibility question. On four losses the Statue's drawn position was outside both eyes horizontally in all 26 sampled pairs after the hunt began and before contact. None of those pairs had a projected head or a pixel change when the pursuer alone was removed. That does not tell us whether a player turning in time would have seen the Statue. It does not justify making the room brighter.

| Previous route | Pairs | Nearest bearing, degrees | Eyes with anchor inside | Eyes with head area | Eyes with any change | Pairs with strong change in both |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Face case | 8 | 150.48 | 0 | 0 | 0 | 0 |
| Face aisle | 8 | 32.60 | 7 | 6 | 14 | 7 |
| Sprint | 10 | 1.91 | 12 | 10 | 12 | 6 |
| Sneak | 4 | 65.80 | 0 | 0 | 0 | 0 |
| Enter tomb | 5 | 90.78 | 0 | 0 | 0 | 0 |
| Stop short | 9 | 64.15 | 0 | 0 | 0 | 0 |

The two stationary routes already give one useful comparison. In the previous recording, the guard's position, flashlight state, tablet state and each actor and figure record matched at all 15 logged steps between the hunt and contact. The Statue caught both guards at step 42,091. Facing the case, removing it changed no pixels in either eye at any of the eight sampled steps. After the player turned toward the aisle, it made a measurable difference in both eyes in seven of those eight samples. This is a test of what reached the display, not what a person recognised.

Check the gap before claiming continuous warning. At step 42,001 the aisle view had only 44 and 95 pixels above the change threshold at the right edge. At 42,016 there were none. At 42,031 the counts were 1,158 and 2,375. Use those three steps to check a voluntary turn farther toward the approach, keeping the guard and pursuer on the same paths.

For each recorded shot strictly between the hunt event and the end step on Night 1, use the drawn figure's horizontal coordinates at eye height. Transform that point by the inverse of the recorded eye pose. The bearing is the absolute angle between the forward axis and that point in the eye's horizontal plane. Here both frusta are symmetric with 45° to each side. A figure can extend into view even when its anchor is outside. Count the projected head and [actual image differences](../../tools/lib/stall-xr-pixels.mjs) separately. Compare the live image with the held and restored images, allowing the separate no-prompt image only when a prompt is up. Do not count a catch animation as advance warning.

## Replaying the test

Use the [controller guide](../../FLOWS.md#the-vr-title-after-a-catch-or-dawn). These commands check the sealed local evidence and matching installed game, without a new cloud submission. The local visit logs, software control and staged packages are not part of a clean clone.

```sh
node tools/lib/folio-live.mjs
node tools/lib/folio-layout.mjs .
node tools/lib/folio-run.mjs check out/work
node tools/lib/folio-run.mjs verify out/work
node tools/lib/folio-eyes.mjs read
node tools/lib/folio-guards.mjs
node tools/lib/folio-stills.mjs read
```

## Cloud check

MEASURED: one private submission, application ap-TKamsoSp6VVsWePLuxCIC8, call fc-01MAM5HNCVPMTDYZC8EB759HDZ, volume horror-vr-folio-510, receipt /d97697293451c16bdeada28d222782673ca4d8fb/receipt.json. Host Tesla T4, Chromium 140.0.7339.16, graphics device ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The job first checked the renderer and a representative draw and readback. MEASURED: the service confirmed the stop of ap-TKamsoSp6VVsWePLuxCIC8 at Dec 24 07:06:29 AM MT. This does not confirm a stop for the earlier, separate application.

One calibration and six visits used 8,325 controller samples, 262,883 summed body end counters, 17,532 Night 1 callbacks, 93 sampled stereo pairs, 206 frame records including 86 copies, and 77 camera exposures. Two additional initial-title readbacks are stored in the dawn visit logs. Moving versus held mismatches: 0. These counters are not a frame rate.

| Record | Commit, tree or SHA-256 |
| --- | --- |
| Previous record | c27c1fe6137f32cfb97e729c3b8bd58a9f4583f2 |
| Previous game | da3dbcd4b1168befa57a5d65c0e06099e1c55837 |
| Previous package | ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca |
| VR owner | 4dbfbebb8a2a133ca26136e0f92028242acda434 |
| Game | d97697293451c16bdeada28d222782673ca4d8fb |
| Tree | 89e4839c5564bc7eb57c906081a4616e589b96b1 |
| Package | 5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9 |
| Staged clients | c69c8ebb8e96c6ee38fdf8a8829b73ac981e7caca2beacb16e5176003a33c00e |
| Controller programs | 1c0c204821cc52bf03bbeca32407d441de213976ed4bfc557c467c91a8ce3bfa |
| Hardware readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | 64cb7027329c9b6df3707455e1f196b2a4fb531ab3ded83a21e85e6f09a86d13 |
| Stop response log | c92063f2818537099de03b3b13600951e8c0c5ae1a82bd6fb9cb8282f6dc1b01 |
| Software control | 64e9140e3901cae0b4d2ec185752f7c02dd7ce2d2c814e810e903c1213f94321 |
| Visit totals | e14ababa1e88677c2b362c764179efc5f06b17d7167d97770606c17b4ed6febd |
| Matched routes | 2b9ad1444cdcb75f71793d83b5ce7eafcb2553f87b3986e115c3005500ea2e55 |
| Decoded evidence | d1f61c1612e8320be468550c0abeed26b8fc06b69583c2adb3717b5cb079d9cb |
| Reports and covers | b5966a163a564bedecbe794619954fb3ef007c08134cfb14a12027e23e4ec1f8 |
| First titles, old and new | 36cfc331f4221a718bea46e72ea435b3ecb2b579c5f7f65f4743ab2f69fdd611 / 202e42c8f0bf9ce05efc28b31d6fb1526a382287ba290747f9c847e9977139a8 |
| Independent recount | 0165c708255a51db28c5b8dd4a7b986844532063266fb876ebe297b933654358 |
| Previous approach samples | da564706ba42801c6af0e9adb2327f954e7f9aad6c57b075fdf98735e94f6baa |
| Picture record | 39f678ccf17c13593613d0072d2208903486f2a892e4753fdfb4b72feebd52a7 |

## Keeping the recordings

The checked receipt names 127 files including 120 images, 37,422,317 logical bytes and 53 distinct contents. Reused 40 exact image matches to the prior recording. The remaining unique entries needed 7,323,648 bytes rounded to 4,096 per file. Never change a shared copy in place. The lead preserved 107 tracked pictures in Git across 51 sparse checkouts and verified 80 archived inspection and transport copies against their tracked originals. Keep the retrieval and recovery records with the local evidence.

## Next playable step

R664: replay the four unwarned Statue approaches after the case repair, with matched views toward the threat using ordinary controller or headset input. Keep the two visible approaches and the winged-bull win as controls. Use both recorded eye matrices, the drawn figure rather than just the simulation position, projected head area and actual actor-removal differences. Separate an off-axis approach from scenery blocking the view, low contrast and movement that changes the encounter. Hold the route, timing and enemy behaviour fixed where possible. Show the approach, not just the lunge. Never turn a player's head for them, move an enemy, change the lighting or tune the rules for the comparison.

Phase 5 remains a rough pass. The three creatures still use stand-ins. No new deployment or public address, paid sound, final render, completed phase or quality review. Physical Quest play and the version served by the private address remain UNKNOWN.
