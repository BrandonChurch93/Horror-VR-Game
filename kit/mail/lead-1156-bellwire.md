# Leaving cover for the broken phone

Dec 25, 4:09:48 AM MT. Job 538, lead 1156, R691. MEASURED in software Quest 3 emulation on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98). Only the immediate exit got the guard to the Staff room phone. The Lamplighter caught the guard with 2.25 of 4 seconds credited. After the two longer waits, the Statue caught the guard outside the tent and in the Great Hall. All three ended with the motion sensor fixed and the phone still broken. The creatures are stand-ins.

## The exits

On night 1, seed 9, replay the [sprint to the campaign tent](lead-1155-awning.md#two-millimetres) from the title. The phone breaks at 269.5 s, the Lamplighter wakes at 270 s and the tablet shows “Broken: Phone (Staff room)” at 271 s. The guard lowers it. At step 16306, 271.75 s, all three runs are still inside the tent with the flashlight off.

The guard can reach the phone by leaving now. Waiting until 307 s gets the guard caught in the Armour hall at 309 s, before the first running step. Waiting to 337 s buys enough room to cross the arch. The Statue starts a chase at 345.25 s and catches the guard at 348.75 s on the run by the mammoth. That last wait did not make the route safe.

| Start of reach | Grip step | Exit request | Exiting | Free | Running steps | Stick travel m | Doors crossed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Leave now | 16337 | 16356 | 16366 | 16411 | 919 | 62.333 | D13 → D11 → D4 |
| Wait to 307 s | 18452 | 18471 | 18481 | 18526 | 0 | 0.000 | none |
| Wait to 337 s | 20252 | 20271 | 20281 | 20326 | 390 | 26.000 | D13 |

Only the time in cover changes. The extra waits are 35.25 and 65.25 seconds. Both use [the same controls](../../tools/lib/bellwire-route.mjs) at every step after the wait up to their own interruption. The [independent movement check](../../tools/lib/bellwire-play.mjs) accounts for the 45 steps of the exit separately from walking and running. No teleport, forced turn, extra cover or creature change.

The left glove starts very close to the edge, not precisely at its rest point. The [exit rule](../../src/xr/way.js#L223) measures the grip along the slide from that rest point. At step 16355 the edge has moved 142.2020 mm. At 16356 the glove has moved 151.1111 mm from the first squeeze and the displayed edge stops at 150.0000 mm. A single request follows. The exit motion starts at 16366. The glove has let go by then.

| Immediate run | Time s | Bar Z m | Bar pixels L / R | Both gloves | Words |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 16336 | 272.25 | 28.15000 | 6,945 / 8,035 | 681 / 698 | 3,665 / 3,657 |
| 16337 | 272.25 | 28.15000 | 6,945 / 8,035 | 330 / 431 | 3,665 / 3,657 |
| 16355 | 272.5 | 28.29220 | 9,123 / 8,707 | 515 / 566 | 3,665 / 3,657 |
| 16356 | 272.5 | 28.30000 | 9,273 / 7,636 | 520 / 577 | 3,665 / 3,657 |

Here and in the handset table, each pixel count compares the same draw with and without that part, not two times. The glove column removes both gloves. The two numbers in a cell are for the left and right eyes. They do not measure how far a hand has moved.

## The last quarter second

The immediate run covers 62.333 m in 919 running steps and 32 walking steps. Run past the mammoth, take the Service corridor, then turn into the Staff room. The guard bumps the chair at 293.75 s. The Lamplighter starts hunting at 298.5 s. That order does not establish that the bump caused the hunt.

At 296.75 s the left glove closes on the mounted receiver. The red signal is still set at 298.75 s, with the handset up 23.800 degrees and “Tilt the handset up until green (2.0 s)” in the last live view. The repair has earned eight quarter-seconds. At 299 s the next update credits the ninth quarter-second and registers the catch. That is 2.25 s of work and 1.75 s still needed, not a successful repair. No picture of a 1.75 s countdown was shown.

| Body step | Time s | Held | Repair ticks | Handset | Time shown | Receiver pixels L / R | Both gloves |
| ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 17,752 | 295.75 | no | 0/16 | 0.00° | 4.0 s | 2,039 / 2,038 | 182 / 129 |
| 17,806 | 296.75 | no | 0/16 | 0.00° | 4.0 s | 774 / 802 | 9,471 / 11,592 |
| 17,807 | 296.75 | yes | 0/16 | 0.00° | 4.0 s | 798 / 818 | 9,665 / 11,820 |
| 17,866 | 297.75 | yes | 4/16 | 9.00° | 3.0 s | 973 / 987 | 10,515 / 12,601 |
| 17,911 | 298.5 | yes | 7/16 | 18.00° | 2.3 s | 1,042 / 1,038 | 10,618 / 12,747 |
| 17,926 | 298.75 | yes | 8/16 | 21.00° | 2.0 s | 1,104 / 1,095 | 10,663 / 12,797 |
| 17,940 | 298.75 | yes | 8/16 | 23.80° | 2.0 s | 1,140 / 1,132 | 10,701 / 12,860 |

The [handset check](../../tools/lib/bellwire-check.mjs) follows one physical receiver, not a second one in the glove. It checks the hook, the grip path, the [distance and hold rules](../../src/xr/fix.js#L476), the red signal, the tilt and the repair clock independently. At steps 17926 and 17940 the rule time is the same, but the spring animation has moved. The displayed tilt is not a substitute for work credited by the rules.

## What reached each eye

The tablet alert was the same on the three runs. These are samples of the second row of the LCD, using the two real projection matrices from the emulation. Green counts changed pixels with green at least 64 and greater than red. The last column counts numbered camera regions that contributed pixels. It is not a test of readable digits. The prompt did not change the alert row.

| Exit | Row samples L / R | Tablet changes | Green | Prompt changes | Buttons |
| --- | ---: | ---: | ---: | ---: | ---: |
| Leave now | 2,367 / 2,435 | 2,367 / 2,435 | 479 / 492 | 0 / 0 | 9 / 9 |
| Wait to 307 s | 2,367 / 2,435 | 2,367 / 2,435 | 479 / 492 | 0 / 0 | 9 / 9 |
| Wait to 337 s | 2,367 / 2,435 | 2,367 / 2,435 | 479 / 492 | 0 / 0 | 9 / 9 |

The longer wait gives a view of the Statue from cover. In the following table, the reference point for direction is the centre of its head. A point behind the eye or past the side is different from a model hidden by the scenery. The [pixel test](../../tools/lib/bellwire-eyes.mjs) compares the moving view to a stopped redraw without the model. Strong means more than three levels of mean RGB difference. A strong pixel inside the projected head area can also be a hand in front of the face.

| Step | Time s | Head centre L / R | Statue pixels L / R | Strong | Strong in head area |
| ---: | ---: | --- | ---: | ---: | ---: |
| 18211 | 303.5 | inside / inside | 5,106 / 5,143 | 4,186 / 4,190 | 245 / 250 |
| 18346 | 305.75 | inside / inside | 6,250 / 6,295 | 5,344 / 5,360 | 530 / 536 |
| 18421 | 307 | inside / inside | 11,514 / 11,397 | 7,534 / 7,484 | 1,044 / 1,038 |
| 18721 | 312 | right / right | 0 / 0 | 0 / 0 | 0 / 0 |
| 20221 | 337 | behind / behind | 0 / 0 | 0 / 0 | 0 / 0 |

For the Lamplighter the reference point is the lantern bulb, not the face. The diagnostic removes the creature meshes including the bulb but leaves the light on. The direction and changed pixel columns therefore answer different questions. “Sees” is the creature's view of the guard. “Revealed” is how many extra creature pixels appeared when the prompt was removed in a separate pair of redraws. “n/a” means no prompt comparison at that step.

| Exit | Step | Time s | Sees | Reference L / R | Model pixels L / R | Strong | Strong in head area | Revealed |
| --- | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: |
| Leave now | 17752 | 295.75 | no | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17806 | 296.75 | no | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17807 | 296.75 | no | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17866 | 297.75 | no | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17911 | 298.5 | yes | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17926 | 298.75 | yes | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Leave now | 17940 | 298.75 | yes | left / left | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wait to 307 s | 18526 | 308.75 | yes | right / right | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wait to 307 s | 18540 | 308.75 | yes | behind / behind | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wait to 337 s | 20716 | 345.25 | yes | inside / inside | 327 / 329 | 255 / 251 | 5 / 3 | n/a / n/a |
| Wait to 337 s | 20776 | 346.25 | yes | inside / inside | 22 / 173 | 16 / 151 | 0 / 15 | n/a / n/a |
| Wait to 337 s | 20836 | 347.25 | yes | right / right | 0 / 0 | 0 / 0 | 0 / 0 | n/a / n/a |
| Wait to 337 s | 20888 | 348 | yes | behind / behind | 0 / 0 | 0 / 0 | 0 / 0 | n/a / n/a |
| Wait to 337 s | 20911 | 348.5 | yes | behind / behind | 0 / 0 | 0 / 0 | 0 / 0 | n/a / n/a |
| Wait to 337 s | 20925 | 348.5 | yes | behind / behind | 0 / 0 | 0 / 0 | 0 / 0 | n/a / n/a |

At the phone, the Lamplighter could see the guard, but its bulb and feet were to the left of both images at step 17940. At the tent the Statue's head went from the right edge of the field to just behind the guard. Removing the text from those last two views revealed no part of either pursuer. In the Great Hall the Statue did appear in both eyes early in the chase. As the guard turned, its head moved out to the right and then behind. There was no prompt to remove there.

| Exit | First sight s | Caught s | Last reference L / R | Bearing ° L / R | Model pixels L / R | Projected head area | Strong in head area |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| Leave now | 298.5 | 299 | left / left | -69.852 / -71.532 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wait to 307 s | 308.75 | 309 | behind / behind | 91.533 / 91.56 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wait to 337 s | 345.25 | 348.75 | behind / behind | 104.467 / 105.87 | 0 / 0 | 0 / 0 | 0 / 0 |

The first sight and contact columns use the rules after the exit. The other columns use the last sampled live step before contact. Positive bearings are toward the right of the eye.

The next table counts samples while the pursuer saw the guard during the chase. “With model” counts how many of those views contained any part of that pursuer. “Without text” is the number of creature pixels in the last pre-contact view with the prompt removed. The last three columns give the first sampled animation tick at or after contact with each kind of evidence. Tick 0 is contact. “n/a” means no comparison or no qualifying sample, not zero.

| Exit | Sight samples | With model L / R | Without text L / R | First model tick | First strong tick | First strong in head area |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Leave now | 3 | 0 / 0 | 0 / 0 | 6 / 6 | 6 / 6 | 6 / 6 |
| Wait to 307 s | 2 | 0 / 0 | 0 / 0 | 6 / 6 | 6 / 6 | 6 / 6 |
| Wait to 337 s | 6 | 2 / 2 | n/a / n/a | 6 / 6 | 6 / 6 | 42 / 42 |

During the lunge the game clock stops. Each tick is a sixtieth of a second of animation. In all three catches the pursuer was absent from both images at contact and one tick later. The first positive sample was tick 6, a tenth of a second after contact. In the Great Hall the Statue's head was still above both images at ticks 12 and 22. Only at tick 42 did the sample show strong changes in its projected head area. The table counts changed pixels for the whole model, not visible face pixels. All three sampled views at tick 85 were black.

| Tick after contact | Lamplighter at the phone L / R | Statue at the tent | Statue in the Great Hall |
| ---: | ---: | ---: | ---: |
| 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 1 | 0 / 0 | 0 / 0 | 0 / 0 |
| 6 | 47,839 / 36,561 | 15,932 / 17,940 | 87,993 / 112,257 |
| 12 | 47,296 / 43,311 | 11,066 / 10,979 | 218,207 / 216,183 |
| 22 | 241,193 / 237,829 | 21,146 / 21,041 | 247,231 / 247,212 |
| 42 | 260,708 / 257,055 | 178,088 / 170,171 | 324,721 / 324,119 |
| 84 | 259,294 / 257,846 | 378,900 / 394,016 | 380,880 / 381,907 |
| 85 | 0 / 0 | 0 / 0 | 0 / 0 |

UNKNOWN: whether the player would recognize the threat in time to act, the exact transition between samples, and comfort or performance on a physical headset. These tests are silent. They do not assess whether the phone or a creature can be heard.

## Pictures

Each row is one live stereo view, 640 × 640 per eye. The caption sits outside the image. No crop, increased brightness, missing-part diagnostic or substitute angle. The three catch rows are 42 ticks after contact, with the stopped game clock on the right.

- [1435: Reading the alert, sliding out and running past the mammoth](../../deliver/Horror%20VR%20Game%20-%201435%20-%20Phone%20alert%2C%20left%20grip%20exit%20from%20the%20tent%20and%20a%20run%20past%20the%20mammoth%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1436: Left grip, halfway through the repair and the Lamplighter catch](../../deliver/Horror%20VR%20Game%20-%201436%20-%20Handset%20in%20the%20left%20glove%20and%20the%20Lamplighter%20interrupting%20the%20repair%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1437: Statue catch after each longer wait and the run into the Great Hall](../../deliver/Horror%20VR%20Game%20-%201437%20-%20Two%20longer%20waits%20and%20the%20Statue%20catching%20the%20guard%20at%20the%20tent%20and%20in%20the%20Great%20Hall%20in%20emulated%20VR%20-%201280x2100.jpg)

## Repeat the check

Use the [player guide](../../FLOWS.md#leaving-the-campaign-tent-for-the-staff-room-phone), the [R690 sprint and its dependencies](lead-1155-awning.md#repeat-the-check) and a checkout with history. Keep the original renderer for the pixel comparison. Each visit was recorded independently before identical stereo layers were stored by reference. Keep the earlier recordings. Work through the disk and job guards with a single renderer.

```sh
export DIORAMA=out/work/diorama532
base=out/work/awning537
d=out/work/bellwire538
p=out/work/proof448
node tools/lib/awning-check.mjs "$base" out/work/crossing535
node tools/lib/bellwire-live.mjs
node tools/lib/bellwire-play.mjs
# To record a fresh set, use new d and p paths. Run this once:
# node tools/lib/bellwire-run.mjs run "$d" "$base"
node tools/lib/bellwire-run.mjs read "$d" "$base"
node tools/lib/bellwire-check.mjs "$d" "$base"
node tools/lib/bellwire-guards.mjs "$d" "$base"
# Use write once instead of read for new pictures.
node tools/lib/bellwire-stills.mjs read "$d" "$p"
```

MEASURED: all three starts reproduced the original 500 input packets and 1,088 rule callbacks through step 16306. All three shared live images through that step matched the earlier sprint. The two longer waits also reproduced three more of its pictures and matched each other for 1,229 callbacks through 307 s. After aligning the starts of the reaches, 36 / 50 common packet ends in the two delayed visits agreed with the immediate visit on position, facing, pace, phase and exit count. The movement comparison checks each step even where the photographs fall at different times.

| Exit | Packets | Body steps | Rules | Stereo samples | Paired layers | End time s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Leave now | 599 | 17,941 | 1,197 | 33 | 215 | 299 |
| Wait to 307 s | 582 | 18,541 | 1,237 | 21 | 119 | 309 |
| Wait to 337 s | 630 | 20,926 | 1,396 | 30 | 159 | 348.75 |

Totals: 1,811 packets, 57,408 body steps, 3,830 rule calls, 84 stereo samples, 493 paired image layers including diagnostics, 12 camera refreshes and 378 successful game requests. The [challenge suite](../../tools/lib/bellwire-guards.mjs) rejected 73 distinct errors in copies, including lost line of sight at each contact, a false green signal and a single changed pixel in each eye of nine layers. Reopening the [three pictures](../../tools/lib/bellwire-stills.mjs) reproduced them byte for byte.

- Game tree: 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package manifest: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- Original sprint: f227074cae9cae361d343273effa8715981c700e966318f0db058989a30e016b. Controller and observer programs: 2f207677502d0f6b23d7872eadbe8d7d591abc7d452eebc2cff502aef5f85202.
- Recordings: 7690824d349e07bc6512b91fe3bd253c6b4f6f1342f257dbab1a2996871e384e. Additional storage: 19,026,018 bytes. Replay: d9c9d7e0231ad4dafc8bb57b6a74cdc2595fafd127b79aa4f65278eea6c81493.
- Negative tests: c1587f24751c4db289460ee9655d245c476fa39a7f70cb8d2df1439311b52771. Picture index: a49b428fe7132e73ce99e1b074afe3c1607d0c89812794219edcfd7e4b259973.

## The next run

R692: Use the immediate left-hand exit on seed 9. Try a shorter stick route to the Staff room, using strafes instead of stopping to turn. Keep the same handset motion and the original run for comparison. Check for a full four seconds, green signal and cleared phone alert on the tablet. Keep the actual chases and both eye views, including any catch. No teleport, changed clocks, patrol edits or free repair.
