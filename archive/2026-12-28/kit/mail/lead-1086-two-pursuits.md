# Looking back on the way to the Armour hall

Dec 23, 12:37:11 AM MT, lead 1086. MEASURED in the compiled game with emulated Quest 3 controls. One second before each catch, the pursuer was visible in both eyes when the guard looked back. Neither appeared in the paired view ahead. Looking back changed neither catch time. These are two losses on seed 20, not a change to the game.

## What the player sees

- [1193: Sprint toward the Armour hall](../../deliver/Horror%20VR%20Game%20-%201193%20-%20Looking%20ahead%20and%20back%20on%20the%20sprint%20to%20the%20Armour%20hall%20in%20emulated%20VR%20-%201280x1400.jpg). At step 31,051 the view ahead is through the doorway. Looking back, the low Listener stand-in is to the right of the pedestal, 3.809 m away in plan.
- [1194: Sneak past the cases](../../deliver/Horror%20VR%20Game%20-%201194%20-%20Looking%20ahead%20and%20back%20on%20the%20sneak%20to%20the%20Armour%20hall%20in%20emulated%20VR%20-%201280x1400.jpg). At step 32,131 the tall Statue stand-in is behind the guard, 3.662 m away in plan. The upper view faces the display cases. The lower one looks back toward the court.
- [1195: Last playable step on each turn](../../deliver/Horror%20VR%20Game%20-%201195%20-%20Last%20steps%20before%20the%20two%20catches%20in%20both%20emulated%20eyes%20-%201280x1400.jpg). The Listener meets the lower edge. The Statue's dark body fills much of the view, with only a small part of its head at the top. The label rounds 1/60 s to 0.02 s. This is before contact, not the lunge.

Each row is the unbrightened left and right player view, 640 × 640 per eye. The labels sit outside the images. The one-second views make better references for a reveal than the last steps. Keep the guard in control. No camera assist, aiming from enemy data, teleport, extra light or patrol change.

## Before contact

MEASURED: the Listener started hunting at 512.5 s and caught the guard at step 31,111, 518.5 s. The Statue started chasing at 535 s and caught the guard at step 32,191, 536.5 s. Both night reports showed two of three repairs. The guard had fixed the breaker and recorder but had not reached the keypad. For the winning walk, see [the ringed key](lead-1085-ringed-key.md).

| Route | Look | Chase photos / logged displays | Passing contrast | First passing step (time left) | Last passing step (time left) | Passing in closing selection |
| --- | --- | ---: | ---: | --- | --- | ---: |
| Sprint | Ahead | 36 / 80 | 0 | none | none | 0 / 10 |
| Sprint | Back | 36 / 80 | 26 | 30,981 (2.167 s) | 31,110 (0.017 s) | 10 / 10 |
| Sneak | Ahead | 11 / 11 | 0 | none | none | 0 / 10 |
| Sneak | Back | 11 / 11 | 11 | 32,101 (1.500 s) | 32,190 (0.017 s) | 10 / 10 |

The two looks on each route were sampled at the same steps. The 44 sprint displays without a photograph in each visit are unknown, not misses. All displays where the coarse head grid registered a pursuit hit were photographed. No still or ray proves what was visible continuously between samples. No result includes a black frame, a shot during the lunge or the title.

- Sprint, ahead: 30,752–31,110 no change (36).
- Sprint, back: 30,752–30,969 no change (8); 30,975 no strong head (1); 30,978 one head (1); 30,981–31,110 clear (26).
- Sneak, ahead: 32,101–32,190 no change (11).
- Sneak, back: 32,101–32,190 clear (11).

On the sprint turn, the first changed pixels at 30,975 did not include a strong change at the head. At 30,978 only the right eye registered one. At 30,981 both eyes passed, but both head projections still met the right edge. The first qualifying sample clear of the edges was 30,984, about 2.117 s before contact.

The Statue was on screen earlier than its pursuit. Looking back on the sneak, the first passing sample was 31,748. At 31,922 only the left eye had a strong change at the head. Do not report that earlier sighting as the start of a chase.

| Route | Look | Earlier photos | Earlier passing | Any change, all photos before contact | Strong head in both | Passing contrast in both |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | Ahead | 0 | 0 | 0 | 0 | 0 |
| Sprint | Back | 0 | 0 | 28 | 26 | 26 |
| Sneak | Ahead | 13 | 0 | 0 | 0 | 0 |
| Sneak | Back | 13 | 10 | 22 | 21 | 21 |

## Contrast and framing

For each sample, first match the normal draw to both eye buffers. Omit only the relevant stand-in in a diagnostic redraw, restore it and require the original RGB to return. The test requires a pixel in the projected head with an absolute change in the sum of RGB greater than 9, in each eye. Across the eye, count 4 × 4 blocks whose average luminance changes by more than 12. Require at least 12 changed blocks with a mean difference of at least 16, on all 16 grid offsets in each eye. The [contrast test](../../tools/lib/glance-eyes.mjs) can pass with only part of a head on screen.

The separate [framing test](../../tools/lib/glance-frame.mjs) checks the margin to the nearest of all four edges. The head column requires contrast and a nonempty head projection away from the edges in both eyes. The next column also requires every RGB change to stay off the edges. A changed pixel could be a shadow. Neither column proves a complete silhouette, a recognizable face or human reaction time.

| Looking back | Selection | Photos | Contrast | Head interior | All changes interior | First head interior | Last head interior |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | Pursuit | 36 | 26 | 24 | 21 | 30,984 | 31,109 |
| Sprint | Closing selection | 10 | 10 | 9 | 7 | 31,021 | 31,109 |
| Sneak | Pursuit | 11 | 11 | 7 | 6 | 32,101 | 32,176 |
| Sneak | Closing selection | 10 | 10 | 6 | 5 | 32,101 | 32,176 |

One second before contact the nearest projected head edges were 163 and 170 pixels from the border for the Listener, and 189 pixels in both eyes for the Statue. At step 31,110 the Listener's head extended to row 639 in both eyes. At 32,190 the Statue's projected head pixels occupied only rows 0–24, and the change from omitting the figure extended from top to bottom. The camera did not move to keep either character framed.

| Looking back | Step | Steps left | Head margin, L / R (px) | All changes margin, L / R (px) |
| --- | ---: | ---: | --- | --- |
| Sprint | 31,021 | 90 | 130 / 136 | 118 / 122 |
| Sprint | 31,036 | 75 | 188 / 194 | 168 / 172 |
| Sprint | 31,051 | 60 | 163 / 170 | 137 / 143 |
| Sprint | 31,066 | 45 | 145 / 153 | 117 / 123 |
| Sprint | 31,081 | 30 | 125 / 133 | 104 / 112 |
| Sprint | 31,096 | 15 | 95 / 105 | 75 / 84 |
| Sprint | 31,103 | 8 | 93 / 93 | 26 / 26 |
| Sprint | 31,107 | 4 | 45 / 45 | 0 / 0 |
| Sprint | 31,109 | 2 | 10 / 10 | 0 / 0 |
| Sprint | 31,110 | 1 | 0 / 0 | 0 / 0 |
| Sneak | 32,101 | 90 | 176 / 181 | 174 / 179 |
| Sneak | 32,116 | 75 | 208 / 208 | 188 / 188 |
| Sneak | 32,131 | 60 | 189 / 189 | 170 / 170 |
| Sneak | 32,146 | 45 | 161 / 161 | 136 / 136 |
| Sneak | 32,161 | 30 | 118 / 118 | 71 / 71 |
| Sneak | 32,176 | 15 | 34 / 34 | 0 / 0 |
| Sneak | 32,183 | 8 | 0 / 0 | 0 / 0 |
| Sneak | 32,187 | 4 | 0 / 0 | 0 / 0 |
| Sneak | 32,189 | 2 | 0 / 0 | 0 / 0 |
| Sneak | 32,190 | 1 | 0 / 0 | 0 / 0 |

The closing selection uses matched offsets at 60 movement steps per second. These are ten samples, not ten consecutive frames. The sprint includes stops near the end. The guard was running at the one-second view but still on the last step. The sneak continued moving throughout the selection. The following counts refer to the turned view, in left / right order. Block counts and mean differences use the original grid; the last column counts qualifying grid offsets, not extra pictures.

| Route | Step | Steps left | Ahead | Back | Strong head pixels | Changed blocks | Mean difference | Passing offsets |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| Sprint | 31,021 | 90 | no change | clear | 544 / 539 | 77 / 81 | 32.8 / 31.8 | 16 / 16 |
| Sprint | 31,036 | 75 | no change | clear | 757 / 747 | 188 / 183 | 65 / 65.1 | 16 / 16 |
| Sprint | 31,051 | 60 | no change | clear | 992 / 984 | 254 / 255 | 64.6 / 63.3 | 16 / 16 |
| Sprint | 31,066 | 45 | no change | clear | 1254 / 1248 | 305 / 302 | 56.3 / 56 | 16 / 16 |
| Sprint | 31,081 | 30 | no change | clear | 1606 / 1591 | 285 / 273 | 28.8 / 29 | 16 / 16 |
| Sprint | 31,096 | 15 | no change | clear | 2345 / 2323 | 289 / 285 | 36 / 36.1 | 16 / 16 |
| Sprint | 31,103 | 8 | no change | clear | 3616 / 3585 | 420 / 422 | 39.2 / 38.9 | 16 / 16 |
| Sprint | 31,107 | 4 | no change | clear | 5552 / 5481 | 709 / 698 | 42.2 / 42.4 | 16 / 16 |
| Sprint | 31,109 | 2 | no change | clear | 7273 / 7198 | 1025 / 1016 | 48.2 / 48.6 | 16 / 16 |
| Sprint | 31,110 | 1 | no change | clear | 8118 / 8042 | 1152 / 1128 | 51.8 / 52.6 | 16 / 16 |
| Sneak | 32,101 | 90 | no change | clear | 322 / 315 | 182 / 179 | 21.2 / 21.4 | 16 / 16 |
| Sneak | 32,116 | 75 | no change | clear | 574 / 579 | 337 / 320 | 33.8 / 34.4 | 16 / 16 |
| Sneak | 32,131 | 60 | no change | clear | 790 / 788 | 429 / 434 | 32.5 / 32.8 | 16 / 16 |
| Sneak | 32,146 | 45 | no change | clear | 1168 / 1172 | 680 / 701 | 38.9 / 38.7 | 16 / 16 |
| Sneak | 32,161 | 30 | no change | clear | 1586 / 1621 | 344 / 322 | 30.2 / 30.2 | 16 / 16 |
| Sneak | 32,176 | 15 | no change | clear | 3961 / 3974 | 728 / 677 | 41 / 40.3 | 16 / 16 |
| Sneak | 32,183 | 8 | no change | clear | 4893 / 4895 | 935 / 874 | 51 / 48.5 | 16 / 16 |
| Sneak | 32,187 | 4 | no change | clear | 2717 / 2654 | 1077 / 1033 | 49.6 / 46.4 | 16 / 16 |
| Sneak | 32,189 | 2 | no change | clear | 1138 / 867 | 1141 / 1012 | 50.5 / 47.9 | 16 / 16 |
| Sneak | 32,190 | 1 | no change | clear | 559 / 394 | 1137 / 1024 | 50.9 / 48.4 | 16 / 16 |

## Matching the two routes

The [controller schedules](../../tools/lib/glance-route.mjs) start at the title. Each pair uses the same game build and movement times as its control. The turned view adds a preset headset rotation, reaching 150° on the sprint and 135° on the sneak. Left-stick input compensates for the new heading. No enemy position enters the controller sequence. This is a synthetic test, not advice to twist around while running in a headset. The flashlight was off and the tablet was down for the photographed approaches. The game stayed at the provisional level 3.

MEASURED: independent logic replay and the [paired visit check](../../tools/lib/glance-pair.mjs) agreed on pace, actions, sensing, rule events, sound requests, fault and flash state, contact and night report. Position differences stayed below 0.000001 m including the movement steps between images. Sound playback was off. Changed viewing directions are intentional.

| Route | Look | Logged packets | Rule ticks | Sound requests | Pre-contact photos | Later photos | Unphotographed grid hits in pursuit |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sprint | Ahead | 1104 | 2075 | 8474 | 36 | 7 | 0 |
| Sprint | Back | 1104 | 2075 | 8474 | 36 | 7 | 0 |
| Sneak | Ahead | 1126 | 2147 | 8904 | 24 | 7 | 0 |
| Sneak | Back | 1126 | 2147 | 8904 | 24 | 7 | 0 |

Seven later pictures per visit check the contact display, lunge, black and return to title. The first interrupted display was step 31,114 for the sprint and 32,207 for the sneak, not the step when the rules caught the guard. The two chase comparisons exclude those displays. The normal desktop client also started in Security. UNKNOWN: real Quest visibility, comfort, speed, natural timing of a look back and whether a player could identify either stand-in quickly enough.

## Which instructions lose letters

R614 baseline. The [previous check](lead-1085-ringed-key.md#what-still-needs-a-look) flagged six displays where the rectangle carrying an instruction extended beyond the view. The [new check](../../tools/lib/glance-ink.mjs) follows the nontransparent letters instead. MEASURED: only two of the six lose lettering. On the Service corridor turn the right edge cuts into “Left trigger: light switch (the breaker is out)” in both eyes. At the trolley, the part outside the view is transparent. Keep the two problems separate.

The test replayed the first 121 controller packets of the turned sprint, through movement step 4,802 and 321 rule updates. Eleven stereo views include the two blanks at 4,587 and 4,801. The other nine are here. Counts are source texture samples, not screen pixels. Fill means alpha and all three colours at least 128. Ink means all nontransparent samples including the dark outline. Margins project the centres of the fill samples into each 640 × 640 eye. A negative value means that part ran off the screen.

| Step | Instruction | Fill per eye | Fill lost, L / R | Ink lost, L / R | Fill margin, L / R (px) |
| ---: | --- | ---: | --- | --- | --- |
| 4,544 | Switch | 20,046 | 0 / 0 | 0 / 0 | 202.364 / 202.364 |
| 4,568 | Switch | 20,046 | 3,001 / 1,254 | 10,881 / 4,912 | -64.227 / -39.488 |
| 4,569 | Switch | 20,046 | 3,948 / 2,549 | 14,068 / 9,328 | -84.087 / -58.595 |
| 4,786 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 101.907 / 101.907 |
| 4,791 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 10.915 / 10.915 |
| 4,792 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 10.915 / 10.915 |
| 4,793 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 10.915 / 10.915 |
| 4,794 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 10.915 / 10.915 |
| 4,798 | Trolley | 17,306 | 0 / 0 | 0 / 0 | 60.814 / 60.814 |

Next: Test a narrow fix for the Service corridor light-switch instruction during the turn toward the trolley. Start with the existing earlier-turn option for that switch only. Compare the original and candidate from the title on the same inputs, with close samples before, during and after the turn. Require all the letters in both eyes. Check the hand, the trolley, any creature in view and the return turn for obstruction or extra jumps. Keep the prompt inside the hiding place separate. Do not move the camera, brighten the museum, change the chase or widen the rule to all prompts. Use the compiled game and both gloves before accepting a change.

## Reproduction record

Follow [the four visits](../../FLOWS.md#check-the-two-chases-before-contact-in-vr) and [the short approach](../../FLOWS.md#check-clipped-instructions-on-the-approach-to-the-trolley). The first paired sneak check rejected a last-bit difference in radians conversion. Matching the original operation order passed without increasing tolerance. The original long observer correctly refused extra photographs in a stretch it deliberately skips. The short observer schedules those photographs explicitly. Its first check compared absolute clocks, then required a night on the title. The title waits differed by 60 ticks. The corrected check aligns each recording at the start of the night, verifies every interval and checks that the world fields are absent only on the two title packets. It used the saved visit, not a new run chosen for a matching clock.

- MEASURED: game 0329b06f159e291c17c8ebcc8d8a8c6a845f1753, tree 86ae0cfd0549d55d838b253a58215d46930c0009, unchanged since R612. Package ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701. Script assets/index-D8md7UOa.js, SHA-256 4b3a72a956f7e2de6356d68fbef21beacc4646e66724f20f9933d46da988bad0. HTML 8f89cf2021add4e78502a2a8a40ef15a41582eef3494c8c5e2424f11fe7c3e20. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Desktop check image 0bc761569e553e2dcff7ac6585d243a03f1a1f5dd6c36ac40931ecd358e21ef2.
- Sprint, ahead. Visit 009d0702951343af92446a344833aac2717523a70a70a75a1aa4d4f5bc8b1195. Observations d7da64b685a644e34398e6a6c9daab5afa8730e1cbf8077b00e97bf66e210cf5. Eye report 1d4297ea2cbebd6b9a07f3d89b407151f2e5bbda3c5074ccec18437b507b341d.
- Sprint, back. Visit e0298887931a82d38031fdf51669960af5bc91aebbb5d0cbe4cc6359f236be42. Observations c86efe3134f71ff4c04e8f0be75ae93f3532f7c8627ba0686310405976f0d114. Eye report 0cd070192f9c1897295201093af894ca552119bc600924c58468b2a0fe1ee3ee.
- Sneak, ahead. Visit 06be4d7068239e4b1fb0d82e195e3f8623a0f136fe984a63bd49ca088bc34d0f. Observations e71f3f2dafb97420211c22f1811ff82701ea39bc69bbba689fcb8ed2a7d7428b. Eye report 0c80b01d85ce1074ef9f98d5e4b3953322b33d1197c75f16252514af0991143b.
- Sneak, back. Visit 9fe64cba2446d44274e5254f1c893070b6437ef839baf189d78f6e1bdc34e003. Observations 3b20107a6ebe73c2c3decf3268c30326d6ad3306ec6a2ea470b5edce6799610a. Eye report 841248015b885478c957e9212c57ab7f640fa2d785208538edb4b5a41338df36.
- Sprint. Max separation 2.710875127098214e-7 m. Same first samples: 30,752, 30,784, 30,863. Paired check 3bccfaedb951cc4c6981962d38f9229ba5300edaa69d0ea33a3695b67877a6a2. Sound requests 5751e1a14abec04f2d84c3eac0e0ee9a9549e2dbf6d41fca37ee1382936e0057. Detection and event record 93bba3e797c435115ac812121741dbb3264ee2904d8d04dbfad07b4d4b01dd6a.
- Sneak. Max separation 1.7428272192421016e-7 m. Same first samples: 31,675. Paired check 837f5714809bcd15d70ef21e07ce013e99a0b3d8707fd634cef5ad6678360ab3. Sound requests 5345d1f8d66ea0b624af044bfeedb779ddf8acb3e3a10db084ba32f0931c0eb3. Detection and event record 057c094e55b077a55955aa9e7029a76d4fd28f5754c78691e8d5e89ac4f67730.
- Framing checks in sprint and sneak order: ec2a5f98b38a29675ac4acb9fe38220f3698550a7aff9e03b068ff414c9b45ee and d8ada540ac85449f36630fa4e4b6f3c1c869966c138b282476aef329877a118a. Selected picture record 310852d7727d29c9567ccbb6e19b6de772a90a125c169de9af3b4dc1b37ef3fe. Inspected the three JPGs at full size. All six rows matched the selected original displays and the delivered RGB matched the masters.
- Short visit 1f5ecad1227c0d4033b46841a449b5b26a7c39602145640d188d8354513c024e. Controls e16c3f04b0c672c98bd8c592565f64d5115c41e34ed00e91f25afa05ec5462e9. Lettering result 5aac8dc74436ffbf8653fd38702995cba41b275da2a74d774df2d325554e49c9.
