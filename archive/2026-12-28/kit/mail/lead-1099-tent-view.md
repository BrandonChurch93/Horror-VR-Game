# The Listener outside the campaign tent

Dec 23, 10:12:07 AM MT · Job 481 · Lead 1099 · R633–635

MEASURED: The tent edge hid most of the Listener when the guard leaned down. Lowering it exposed more of the stand-in but cut off the exit instruction in both eyes when looking up 3°. Trial A stays out of the game. No change to the game on build. The recording checks now separate a creature hidden by the tent from one covered by the words, and verify both the projected letters and the pixels at the bottom of each eye.

## What obscured the Listener

MEASURED: [1236, lean](../../deliver/Horror%20VR%20Game%20-%201236%20-%20Leaning%20toward%20the%20Listener%20in%20the%20current%20tent%20and%20trial%20in%20emulated%20VR%20-%201280x1400.jpg) compares the game on top with trial A underneath at the same instant. The player looked 42° right, pitched down 22° and lowered the head from 1.62 m to 1.47 m, with a small forward and lateral lean. The game still had the guard hidden in H12. The flashlight and tablet were off. No creature was placed for the picture.

For each view we kept the normal display. Then, at the same callback, we drew separate comparisons with the writing, the Listener or the shell omitted, restoring the pixels after each test. The table counts changes to the normal display when the Listener alone is omitted. “Strong” means an absolute change greater than 90 in the sum of three 8-bit channels. It is not a human visibility score. Values are left / right, 640 × 640 per eye, step 40201.

| Head pose at the search | Game pixels | Trial A pixels | Game strong | Trial A strong |
| --- | ---: | ---: | ---: | ---: |
| Turn and look down 12° | 4,448 / 3,708 | 6,696 / 6,086 | 449 / 451 | 449 / 451 |
| Turn and look down 22° | 4,342 / 3,641 | 6,449 / 5,871 | 440 / 437 | 440 / 437 |
| Same 22° and lean | 1,195 / 915 | 5,071 / 4,163 | 15 / 0 | 495 / 496 |

MEASURED: at the lean, removing the text exposed zero extra Listener pixels in either eye. Looking behind the shell with the words absent exposed 6,806 / 7,057 extra pixels in the game and 2,930 / 3,809 in A. The unobstructed room and actor matched between versions. Changing the aim alone was not the same as lowering the head. At steps 40186 and 40216 the game had 926 / 712 and 1,123 / 819 affected pixels respectively, against 3,671 / 3,090 and 5,047 / 4,252 in A. UNKNOWN: how readily a person can recognize a final creature in those conditions.

## Why trial A stays out

MEASURED: in [1237, three degrees up](../../deliver/Horror%20VR%20Game%20-%201237%20-%20Looking%20up%20three%20degrees%20at%20the%20tent%20exit%20instruction%20in%20emulated%20VR%20-%201280x1400.jpg) the original words fit, but the line telling the player how to get out runs off the bottom of both trial views. The test uses the same night as the forward control, changing only the headset pitch. The panel reported a fit in both versions. That flag alone missed this failure.

- Game: bottom margin to the outline 46.472 px in each eye, last changed row 592, zero changed pixels on row 639.
- A: outline extends 12.916 px past the 640 px image. The letter fill itself reaches 651.097 px. Removing and restoring the prompt changed 137 pixels on row 639 per eye. Not just a cut border.
- Only H12 changed out of 23 locations. Twelve vertex Y values, indices 6–17, moved. The clear opening extended from 0.24554463615326727 to 0.33 m below the entry eye. The 0.046039619278737676 m soft edge stayed as deep. The board, still below it, moved down by the same amount. Other spots and alternate view profiles matched.

The VR owner changed only src/xr/hide.js and src/xr/numbers.js. The writing, creature, light and timing were not adjusted. Keep the known obstruction open. Do not merge A or treat a green run of the broad checks as acceptance of this view.

## The two exits

MEASURED: seed 32, from title. The player completed the breaker at 46 s, the tap at 376 s and the motion sensor at 618.75 s. N16 was in the left hand from step 39315 through 39337 and released at 39338. Entering the tent at 39406, the guard was hidden at 39481. A 47 cm difference in landing position separated the two recorded outcomes.

| Throw at 656.5 s | Listener during the test | Leave at 660.75 s | Leave at 673.75 s | Stay hidden |
| --- | --- | --- | --- | --- |
| Short (12.83, 24.43) | Patrol | Dawn | Dawn | Dawn |
| Reach (13.30, 24.43) | Hunt 656.5, search 661.25, patrol 671.25 s | Statue catch | Statue catch | Dawn |

MEASURED: both exits began with a fresh left squeeze. At 142.2 mm the game had not added a use pulse. At 150 mm it added one. The hand opened, then the game returned control. At the two measured grips the exit text crossed neither the edge nor the glove. In [1238, the later exit](../../deliver/Horror%20VR%20Game%20-%201238%20-%20Leaving%20the%20tent%20and%20getting%20caught%20by%20the%20Statue%20in%20emulated%20VR%20-%201280x2100.jpg) the game shows the grip, the first free step and the Statue catch. The last image is an autonomous catch frame, not a player input.

The Listener was 2.20 m from the still-hidden guard by the rule distance at 670 s on the long throw. The Statue hunted at 689 s and caught the exposed guard at 689.25 s on both long-throw exits. Dawn was 719.75 s. This is a comparison of these runs, not a hearing radius, an invisible scripted catch, a claim that throwing was necessary, or a recommendation to leave at a particular second.

## Verification

MEASURED: [replay instructions](../../FLOWS.md#replay-the-view-out-of-the-campaign-tent). Installed game 0fe7027ddb402b59319026cbae620dfb37071670, tree 971b0986904cd1b6d5fbed6a83d98ce07eac9cfa. Records parent c1bdc660d43e254b3914de455ebad6a40e8e8d7d. Local owner 58052195a44c04088380eaac8d6049a037739f96, rejected test join 47a18b3d4558f28f502bf1c8028e979dbad38b3a, tree 0b1d8c9f78de06fdd50d211f3ad7b0550c6c7971. Both packages had 133 entries. The script and the HTML referring to it changed. The other 131 files matched byte for byte, including the gauntlet.

- Game manifest 135db8ab3ed7c05e6953733c73dde417098fecb91f81295b285ec75fa9768fe2, script a588c6245421cd8fbfda411efcffc1757b5c338d5d392e1838afdfc409203d82.
- Trial manifest c20b7fa96d41aefaad2b56d503812736460aa99d70c2e8cf05f898ff00ba3088, script 3edba5618076feb4745b17a0d559adeacb1388da2caa3d4c70324b3f85e7c92c.
- Ten pairs per version: 13,710 observed packets, 28,556 rule callbacks and 330 live stereo samples. All 178 exterior samples matched, 152 samples in cover differed. No different rule callbacks, creature tracks, requested sounds, jobs or endings within any pair. An additional 30 diagnostic groups per version are not ordinary live pictures.
- The eleventh pair was the pitch check. Each had 1,387 observations and 21 live stereo samples. All 13 exterior samples matched. The full rule timeline also matched the forward control. No inference about unsampled frames.
- In isolation the gate, 18 XR boards, 339 hand checks, five Film frame comparisons in three orders, keyboard smoke and the compiled loopback client passed. The simulator gave 4.7%, 54.7% and 71.2% wins on 1,500 nights per style. All 600 frozen nights matched. These checks do not score the art or measure the headset.

| Route | Packets | Rule callbacks | Changed / stereo | Game visit SHA-256 | Trial A visit SHA-256 |
| --- | ---: | ---: | ---: | --- | --- |
| brief | 1,387 | 2,880 | 20 / 35 | f0b501dc50c05e0eea11965591a0bf6ce65e8c083340b605bd53aa16530c6b22 | f8e4c148510716044b67beb7f8583339718b14619d6970dbff54894425a88e72 |
| down | 1,387 | 2,880 | 20 / 35 | 5c5d53d1c1cad0e8f33a96ca56cc96451f51412c4101328dfbb20d7f8e940216 | 7b58f0e1971c275539f9fb0b4cff333d5e9936daebf5659e28c1eabfecf8eab7 |
| lean | 1,387 | 2,880 | 20 / 35 | d56189e4aa8a8d27a24df34cbb319c6274e774f11a213eb9e71b4f3f9634d193 | 1bf1d3b808f3f2e11fcf50eb1a8abaae46ef10605a6668937619caf1f988d8e7 |
| ahead | 1,387 | 2,880 | 20 / 35 | f71e5c9cb72642281da7d9fb2aff10faea498a7e1139bf0574236b78345c859e | 16ee5cb557be446702339774445489a39b7827df1e047a48daa619c877c974e7 |
| short | 1,387 | 2,880 | 20 / 35 | c405976c0f4034fd662ced505b8b89247fc403237ea7bff5aa5e8df3686d8a59 | 16a751fedd0ff905eb95b1fa87f0cf8e15afe90bd01434fdb1cc3f134ef2d73b |
| quiet | 1,387 | 2,880 | 20 / 35 | 0d49449f1b6eb39278645d277cc1e89f6856bf40b0767e87189dba6a1b34f7c6 | 484a61f6468f16a7efe134882dc9550f7c95d6b72ce322a3462447971c8beaf8 |
| before | 1,330 | 2,758 | 8 / 31 | b60b352e246e2a5479b7d3dea44a9aaba895f0f0e9d845fcd7e99c291aef5b75 | 349df299c73d0cc16c36cbd695f44402852d05ee66b8a268c294d5e5efabb15a |
| after | 1,330 | 2,758 | 8 / 31 | db392dd9668aa430d3ef3acd9285a5284630502a8c64af75e61ecc3c3c969321 | 91a45d62d552df09de968638b610e2f580abb17a2b944699e5e5765d764ee4ce |
| soon | 1,364 | 2,880 | 8 / 29 | e12461bf22031b731162847fcd8cfef67e2a2497d68cbe07b148d318ab11a801 | 9bd1a2543567e5941e19abff30bd5717882550e1d356b9755e775a5f5d7a4e23 |
| late | 1,364 | 2,880 | 8 / 29 | 6fa65445728a786f103b062c9b790eda96681dc223aed58b6ba608079bbe4c85 | e327c1c7071c699c2493270d294b4be93f069ed6d649cf9ae4d60071020f6bd8 |

MEASURED: ten-pair receipt 239355b41ed6e1b1d14f1d5402e9a283e05b74665337b61aaa8f6209f4bdf61a. Pitch receipt cec220af26320229601873fe80e4327673f0232230a782c7b5b01c7f610b37e2. Pitch visits stock efa96f44efd791b0679e2bfffc48dd62c64e04edcb1ddaa1ccb09564084845b6, trial e0721b62694fa9765a091bfe6dfc5fabd3ee038e16cf79c0e5a7e5d50eafe992. Original picture record 1b6b6c587d2fc41522adf061d65136b12d0a30ef4f5988f44d4c12d58b705200. All selected rows were checked against the recorded images, the four full-size JPEGs inspected and the sent pixels compared. Preview 06 is the existing silent 26 s desktop cut, not footage of this test. Flashes at 13–14.5 s.

## Cloud frame

MEASURED: [1239, the gauntlet under the flashlight](../../deliver/Horror%20VR%20Game%20-%201239%20-%20Armour%20hall%20gauntlet%20under%20the%20flashlight%20on%20the%20cloud%20GPU%20-%201280x720.jpg) is a separate flat picture of the installed game on its Quest graphics setting. After [the earlier failed context](lead-1098-gauntlet.md#cloud-frame), Chromium 140.0.7339.16 with ANGLE Vulkan passed the two-colour WebGL2 readback before opening the game. Both contexts reported NVIDIA Tesla T4. Frame 0 was 1,280 × 720, 88 draw calls, 294,919 triangles, no reported graphics error or context loss. Decoding the PNG and reversing the row order reproduced the raw readback. The app was stopped.

- App ap-LF66J5S5PQ112MzVXaulL8, call fc-01MAHWD643M7BCW9BHMQ4VGH51. Volume horror-vr-tent-481.
- /0fe7027ddb402b59319026cbae620dfb37071670/receipt.json · SHA-256 3a626ec56f39e12ee746023f87c2229823cff6caf8e557dc41b4f14fee42ad81
- /0fe7027ddb402b59319026cbae620dfb37071670/armour.png · SHA-256 42eb94fb78ffe10855d93a9e39ceae369d356596d129fc9dd652190f8a9e4759
- Raw RGBA · SHA-256 2c48817dbfcc6ea8e67b292099613c631aff450ba8a27f56d5042763c3e4b40b

This was one game frame, not a software-versus-hardware pixel comparison, a frame-rate test, a Quest session, a 4K measurement or a film render. UNKNOWN: headset legibility, performance, comfort and signed-out play. Follow [cloud only](../addenda/03-cloud-only.md). No public upload or personal render host.

## Next playable step

R635: test the VR owner’s second and last local H12 proposal in isolation. Start from the installed game, not A. Try the clear edge 0.30 m below the entry eye and a 0.025 m lower soft edge, same gap to the instruction, in hide.js and numbers.js only. These are proposed values, not a result. Check the actual outline and letters in each eye at level, looking 3° up, turned and leaning, with a fresh left pull before and after search on both throws. Keep the other 22 spots and exterior views fixed. No forced look, text rewrite, teleport, glow, hearing or pursuit change. If B fails, leave H12 open, keep the existing tent and move on to the next playable task. Keep R506 separate. Keep the other rough rooms, action prompts, creature models and catches in the work list. No quality restart, score change or review stop.
