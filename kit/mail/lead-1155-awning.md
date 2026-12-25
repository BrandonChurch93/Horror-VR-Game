# From the padlocked box to the campaign tent

Dec 25, 3:24:11 AM MT. Job 537, lead 1155, R690. MEASURED in software Quest 3 emulation. The sprint and the quiet approach both got the guard inside the campaign tent. Stopping the hand 2 mm earlier left the guard outside. The Statue caught that guard at 303.75 s. These are three fresh starts of the [same installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98). The creature is a stand-in.

## Two millimetres

The clue is the verb, not the glove. At the end of the slide even the successful sprint still says “hide in here”. Wait for the view to face back out into the Armour hall and the words to change to “get out”. On the shorter slide the guard never turned round. The Statue arrived from behind while the guard stood there.

The test starts at the title, not at the tent. On night 1, seed 9, take the [route out of the wolf diorama](lead-1153-crossing.md#one-more-look), finish the motion sensor at 111.75 s and leave the tablet down. The sentry box is padlocked. At step 7261, 121 s, turn right using the stick. Move forward, strafe past the armour and move forward again along the cases. Stop at the campaign tent and look down. Reach the edge with the left glove, squeeze, draw it to the left and release. The flashlight stays off.

| Approach | Stick speed | Moving steps | Distance | At the tent | Entering | Hidden |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | 4 m/s | 368 | 24.533 m | 128 s | 129 s | 130.25 s |
| Sneak | 1 m/s | 1473 | 24.550 m | 146.5 s | 147.25 s | 148.5 s |
| Short slide after sprint | 4 m/s | 368 | 24.533 m | 128 s | No | No |

The quiet route reached cover 18.25 s later. Both stops were within 1 cm of the same entrance. The distances exclude the game's entry motion. No teleport, saved position, forced camera turn, unlocked sentry box or extra protection. The two successful runs had identical live images at all 11 common samples after both were inside, including the phone alert and the Statue on patrol. The quiet visit also has a sample at 8971 with no corresponding sprint frame.

The [controller comparison](../../tools/lib/awning-route.mjs) checks every packet up to contact. The sprint and the short slide differ only in the left controller's horizontal coordinate at eight packets: the last 2 mm, release and the return to rest. This is not a 2 mm precision requirement. The game asks for 200 mm of travel. The successful runs cross it and the model stops at 200 mm. A 199 mm slide never generates the entry request. The guard does not try again.

| Approach | Step | Hand mm | Edge mm | Edge pixels L / R | Glove pixels L / R | Hidden step |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | 7726 | 201 | 200 | 838 / 952 | 9,295 / 8,576 | 7816 |
| Sneak | 8831 | 201 | 200 | 864 / 982 | 9,357 / 8,636 | 8911 |
| Short slide | 7726 | 199 | 199 | 821 / 938 | 9,293 / 8,573 | outside |

The edge and glove columns compare a held image with the same draw minus only that part. They do not measure how far it moved. For that comparison, here are the two live views at the same step, no parts removed. At 7726 the two images differ at 2,046 / 2,215 pixels with a largest channel difference of 248 / 224 levels. Before the last movement the two visits agree for 338 input packets and 9 stereo views. The rules agree through 516 callbacks.

| Step | Game seconds | Full slide | Short slide | Different pixels L / R |
| ---: | ---: | --- | --- | ---: |
| 7725 | 128.5 | free | free | 0 / 0 |
| 7726 | 128.75 | free | free | 2,046 / 2,215 |
| 7741 | 129 | entering | free | 409,600 / 409,600 |
| 7816 | 130.25 | hidden | free | 409,600 / 409,600 |
| 7876 | 131.25 | hidden | free | 409,585 / 409,584 |
| 16275 | 271 | hidden | free | 409,584 / 409,584 |
| 18211 | 303.5 | hidden | free | 409,585 / 409,584 |

## The ringing phone

The Staff room phone broke at 269.5 s in all three runs. The Lamplighter woke at 270 s. X at step 16216 raised the tablet. At 16275, 271 s, all three showed “Broken: Phone (Staff room)” under the Lobby camera. X again at 16276 lowered it. By 16306, 271.75 s, it was down. The sensor stayed fixed and the phone stayed unfixed. This checks the fault and the tablet, not sound.

| Approach | Row samples L / R | Tablet changes | Green samples | Prompt changes on row | Buttons with pixels |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 2,367 / 2,435 | 2,367 / 2,435 | 479 / 492 | 0 / 0 | 9 / 9 |
| Sneak | 2,367 / 2,435 | 2,367 / 2,435 | 479 / 492 | 0 / 0 | 9 / 9 |
| Short slide | 2,367 / 2,435 | 2,367 / 2,435 | 525 / 549 | 0 / 0 | 9 / 9 |

MEASURED: [project the LCD](../../tools/lib/awning-eyes.mjs) through each lens, count the samples in row two, then compare the view with a redraw without the tablet and a separate redraw without the prompt. Green means a changed pixel with green at least 64 and greater than red. The last column counts numbered regions with at least one changed sample, not legible digits. At step 7281 the earlier padlock warning extends outside both eye rectangles as the guard turns away. This was a corner check, not a claim that the entire warning vanished.

## What the guard could see

At step 18211, 303.5 s, the hidden guard faced out. Removing the Statue changed 5,106 / 5,143 pixels in the left and right images. Its head was 4.74429 m forward along the eye axis. The guard outside faced the fabric. The corresponding depth was -1.78834 m, behind the eye, and the Statue changed 0 / 0 pixels. The guard's view and the Statue's line of sight are different tests. The Statue saw the exposed guard at 303.25, 303.5 and 303.75 s. It did not see either hidden guard during this interval.

At that instant, the “get out” prompt covered no part of the Statue in either eye. To test this, compare the same pose with and without the prompt, then repeat both draws without the Statue. Each column gives left / right counts. The first counts all pixels the prompt changed. The others count pixels where removing it revealed the Statue, lost it or changed its colour while it still contributed. These comparisons do not change the player's view.

| Approach | Prompt ending | Prompt pixels | Statue revealed | Statue lost | Statue recoloured |
| --- | --- | ---: | ---: | ---: | ---: |
| Sprint | get out | 3,665 / 3,657 | 0 / 0 | 0 / 0 | 0 / 0 |
| Sneak | get out | 3,665 / 3,657 | 0 / 0 | 0 / 0 | 0 / 0 |
| Short slide | hide in here (Campaign tent) | 3,758 / 3,774 | 0 / 0 | 0 / 0 | 0 / 0 |

The next table follows the sprint route from inside the tent. Both eyes use the same forward axis. Depth is signed, not distance along the floor. “Strong” counts changes of more than three levels in mean RGB. Projected head samples are where the model's head would land, not a visibility score. The last column counts strong changes inside that projection. The same rule time can cover more than one body step.

| Step | Game seconds | Head depth m | Statue pixels L / R | Strong | Projected head | Strong in head area |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 18196 | 303.25 | 4.88821 | 4,989 / 5,031 | 4,145 / 4,202 | 392 / 391 | 326 / 317 |
| 18211 | 303.5 | 4.74429 | 5,106 / 5,143 | 4,186 / 4,190 | 414 / 413 | 245 / 250 |
| 18225 | 303.5 | 4.56387 | 5,509 / 5,518 | 4,760 / 4,758 | 446 / 448 | 244 / 248 |
| 18226 | 303.75 | 4.55035 | 5,490 / 5,506 | 4,719 / 4,738 | 447 / 446 | 247 / 249 |
| 18316 | 305.25 | 3.75186 | 8,061 / 8,073 | 6,611 / 6,572 | 714 / 712 | 418 / 420 |
| 18346 | 305.75 | 3.51716 | 6,250 / 6,295 | 5,344 / 5,360 | 852 / 850 | 530 / 536 |
| 18421 | 307 | 2.94256 | 11,514 / 11,397 | 7,534 / 7,484 | 1,529 / 1,529 | 1,044 / 1,038 |

The short slide left the guard idle in the aisle. The hunt lasted half a second before contact at step 18226. The game clock stopped there, but the lunge continued at 60 ticks per second. At ticks 12 and 22 the head projected into both views, yet removing the entire Statue changed zero pixels. The first positive sample was tick 42, with 187,326 / 188,547 pixels changed. At tick 85 both eyes were black. The exact first visible tick and the cause of the gap are UNKNOWN. No frames between ticks 22 and 42 were sampled.

| Game seconds | Step | Tick | Light | Statue pixels L / R | Projected head | Strong in head area | Region L / R |
| ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 303.25 | 18196 | 0 | off | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.5 | 18211 | 0 | off | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.5 | 18225 | 0 | off | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.75 | 18226 | 0 | on | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.75 | 18226 | 1 | on | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.75 | 18226 | 6 | on | 0 / 0 | 0 / 0 | 0 / 0 | none / none |
| 303.75 | 18226 | 12 | off | 0 / 0 | 5,314 / 5,317 | 0 / 0 | none / none |
| 303.75 | 18226 | 22 | off | 0 / 0 | 13,966 / 13,972 | 0 / 0 | none / none |
| 303.75 | 18226 | 42 | on | 187,326 / 188,547 | 192,379 / 192,887 | 170,646 / 170,891 | head region / head region |
| 303.75 | 18226 | 84 | on | 382,365 / 375,646 | 342,646 / 335,086 | 328,185 / 319,907 | head region / head region |
| 303.75 | 18226 | 85 | cut | 0 / 0 | 0 / 0 | 0 / 0 | cut / cut |

UNKNOWN: whether a player will recognize the figure, notice the missed entry or read the warning in motion. These are samples of what reached each eye, not a physical headset test. The earlier [lunge through the oak](lead-1154-gable.md#the-approach) is still unresolved. No rejected trial was installed here.

## Pictures

Each row is the moving game view, left and right at 640 × 640 each, with the caption outside it. No crops, brightness changes, diagnostic layers or shots from another build. The last row of 1434 is 42 ticks after contact. Its time label is the stopped game clock.

- [1432: Sprint, grip and 201 mm slide](../../deliver/Horror%20VR%20Game%20-%201432%20-%20Sprint%20past%20the%20cases%20and%20a%20left%20hand%20slide%20at%20the%20campaign%20tent%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1433: Quiet approach, phone alert and the Statue from inside](../../deliver/Horror%20VR%20Game%20-%201433%20-%20Sneaking%20to%20the%20tent%2C%20the%20phone%20alert%20and%20the%20Statue%20passing%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1434: 199 mm slide, facing the tent and the catch outside](../../deliver/Horror%20VR%20Game%20-%201434%20-%20Short%20slide%20at%20the%20tent%20and%20the%20Statue%20stand-in%20catching%20the%20guard%20outside%20in%20emulated%20VR%20-%201280x2100.jpg)

## Repeat the check

Follow the [play guide](../../FLOWS.md#from-the-padlocked-box-to-the-campaign-tent). For the recording test use a checkout with history, the [R688 recordings and prerequisites](lead-1153-crossing.md#repeat-the-check), the same renderer and the disk and job guards. Run one renderer at a time. Keep both earlier and new data: exact duplicate frames can refer to the earlier escape or to the sprint. Each visit produced its own pictures before storage.

```sh
export DIORAMA=out/work/diorama532
base=out/work/crossing535
d=out/work/awning537
p=out/work/proof447
node tools/lib/crossing-check.mjs "$base" out/work/sill534 out/work/skylip533
node tools/lib/awning-live.mjs
node tools/lib/awning-play.mjs
# For a new set, first choose unused d and p. Record once:
# node tools/lib/awning-run.mjs run "$d" "$base"
node tools/lib/awning-run.mjs read "$d" "$base"
node tools/lib/awning-check.mjs "$d" "$base"
node tools/lib/awning-guards.mjs "$d" "$base"
# Use write once instead of read for a new set of JPGs.
node tools/lib/awning-stills.mjs read "$d" "$p"
```

MEASURED: the [original visit](../../tools/lib/awning-check.mjs) matched for all 305 packets, 485 rule calls and three common moving views through 121 s on each of the three starts. The [separate body replay](../../tools/lib/awning-play.mjs) steps through the museum with collisions on. It checks each free step, each change of state and the actual encounter, not just the final location. All four R688 routes also passed again.

| Approach | Packets | Body steps | Rules | Stereo samples | Paired layers | End time s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | 540 | 18,421 | 1,229 | 24 | 149 | 307 |
| Sneak | 538 | 18,421 | 1,229 | 24 | 149 | 307 |
| Short slide | 542 | 18,226 | 1,216 | 28 | 159 | 303.75 |

Totals: 1,620 packets, 55,068 body steps, 3,674 rule calls, 76 stereo samples, 457 paired layers including diagnostic redraws, 12 camera updates and 378 successful requests. [Negative tests](../../tools/lib/awning-guards.mjs) rejected 51 separate changes to copies, including a reversed entry instruction in each visit and one changed pixel per eye in each of six layers. The [picture builder](../../tools/lib/awning-stills.mjs) reproduced the three JPGs byte for byte.

- Installed tree: 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package manifest: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- R688 control: 959d846aedb19014a05c30bc1a07fbfc93e93cb7b4ab443b512a9e25b45a11c5. Controller and observer programs: 509f5953651909b7ed3b842a43d42c3b350493db182f6454c16d52eb9148cd90.
- Recordings: bb52a469d8c729dffbf557da593267575d77483ef9d554e9f3a2c933b18ead73. Additional storage: 7,556,244 bytes. Replay: 84291dee1c04c2bf7eab00800d799ac7520fb568d6929fd369be6d25f9fdc36c.
- Negative tests: 46fc705b91cd844c4e6c83c387e69fdca6e4bf1259def0d0548b476f010bb458. Picture index: ea080f3af8c314e6c3476f1b8a53fb191c16fe966f1b2fe868651ac0c8886bf6.

## The next run

R691: Follow the Staff room phone alert on seed 9. Replay the successful sprint to the campaign tent through step 16306 at 271.75 s, when the tablet is down again. Use the left grip to leave. Compare going now with waiting for the Statue to pass. Use the sticks, try the phone by hand if reached and keep any catch. Record both eyes, the alert and the outcome. No teleport, extra protection, forced turn or change to the rules.
