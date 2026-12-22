# Office locker entry in both eyes

MEASURED · Dec 22, 3:57:48 AM MT · Lead 1059 · R583 · b810b1dfedf69a58e569bda02010f95368753e95

When you turn away from the recorder toward the middle locker, the instruction now moves back in front of you sooner. The entire instruction panel stayed in both emulated eye views for all 31 recorded moments when the game offered entry. The door, the guard’s movement and the outcome of both nights stayed the same. This tests placement on one route, not legibility on a physical Quest.

## What the player sees

- [1098 · Halfway through the turn](../../deliver/Horror%20VR%20Game%20-%201098%20-%20Office%20locker%20instruction%20halfway%20through%20the%20turn%20before%20and%20now%20in%20emulated%20VR%20-%201280x2100.jpg). The original view, the new one at the same instant, then another 15° of turn. Watch the right end of the sentence in the left eye.
- [1099 · Facing the lockers](../../deliver/Horror%20VR%20Game%20-%201099%20-%20Office%20locker%20instruction%20at%20the%20end%20of%20the%20turn%20and%20a%20step%20closer%20in%20emulated%20VR%20-%201280x2100.jpg). The old and new placements a second time, then the first half metre forward. The prompt is attached to a place in the room between changes, not fixed to the player's face.
- [1100 · Reaching for cover](../../deliver/Horror%20VR%20Game%20-%201100%20-%20Missing%20the%20grip%2C%20opening%20the%20locker%20and%20looking%20out%20in%20emulated%20VR%20-%201280x2100.jpg). A missed squeeze, a new grip and 100 mm of travel, then the view through the slat. The hand is dark against the locker.

MEASURED: these nine rows use the original player views, not the diagnostic layers. Each eye is 640 × 640 without rescaling, brightening or cropping. Captions occupy their own 60 px strips. Three 1280 × 2100 JPGs were inspected at full size, then decoded against the saved rows after sharing. Picture record b897e04a6f31b41bcd67bd93788ee1c183e5bc33fec602cbeccbfa3dc8c100fe.

[Preview 06](lead-991-night.md#preview-06) remains the earlier desktop night, not a recording of this change. It is silent and includes flashing lights at 13–14.5 s.

## The turn

The earlier [office route](lead-1058-vigil.md#the-edge-of-the-instruction) exposed a defect that was easy to miss in a straight-on view. At movement steps 36782 and 36812 the old plane straddled the edge of both eyes. The rightmost warm lettering touched x=639 on seven rows in the left eye, but stopped at x=620 in the right. This establishes edge contact, not a missing word.

The [VR adapter](../../src/xr/index.js#L330) identifies the current object only for an available hiding place, outside, in free movement, empty-handed, with the game's own instruction visible and no timed notice or settings panel. This lets the [turn limits](../../src/xr/numbers.js#L435) select H22 without parsing English. The threshold is **more than 22°** instead of more than 35° for this entry only. The recorder keeps its own 22° rule. The [world placement](../../src/xr/words.js#L133), type, text, distance, 0.4 m movement threshold and inside wall logic are unchanged.

MEASURED: maximum lag on this approach fell from 30° to 15°. The two new turn anchors occur at 495° and 525° on the continuous heading scale. The earlier placement used 510° between them. After the player advances, both runs agree. Only the four recorded board positions from 36782 to 36812 differ.

| Packet | Step | Look ° | Old ° | Old lag ° | Now ° | New lag ° | Old margin L / R | New margin L / R |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| 1081 | 36762 | 465 | 465 | 0 | 465 | 0 | 0.315 / 0.289 | 0.315 / 0.289 |
| 1082 | 36772 | 480 | 465 | 15 | 465 | 15 | 0.156 / 0.185 | 0.156 / 0.185 |
| 1083 | 36782 | 495 | 465 | 30 | 495 | 0 | -0.075 / -0.039 | 0.315 / 0.289 |
| 1084 | 36792 | 510 | 510 | 0 | 495 | 15 | 0.315 / 0.289 | 0.156 / 0.185 |
| 1085 | 36802 | 525 | 510 | 15 | 525 | 0 | 0.156 / 0.185 | 0.315 / 0.289 |
| 1086 | 36812 | 540 | 510 | 30 | 525 | 15 | -0.075 / -0.039 | 0.156 / 0.185 |
| 1087 | 36842 | 540 | 540 | 0 | 540 | 0 | 0.306 / 0.306 | 0.306 / 0.306 |
| 1088 | 36872 | 540 | 540 | 0 | 540 | 0 | 0.299 / 0.299 | 0.299 / 0.299 |

The margin is the smallest distance from the projected board corners to any eye border, as a fraction of that eye's width or height. Negative means part of the plane lies outside. Worst before: -0.075 / -0.039. Now: 0.117 / 0.117. The projection includes clear padding, so the following checks use pixels too.

## Checking what the words cover

MEASURED: where the original letters reached the left eye’s border, the two revised views left 225 and 128 px to their right in that eye. The matching right-eye margins were 241 and 146 px. Across all four turn poses, including two new intermediate samples, the minimum right margins were 128 and 146 px respectively. Even counting the faint edges of the type, the closest any changed text pixel came to any border was 126 px.

The [recorder](../../tools/lib/locker-cue-live.mjs) held the simulation clock at eight player poses. It made eight additional drawings at each: without text, without text and hands, without hands, without text and handle, without handle, without text and actors, without actors, then fully restored. All restored images had to match the ordinary frame exactly. The counter checks include these 64 draws before the [input comparison](../../tools/lib/locker-cue-check.mjs) removes their cost.

The [pixel comparison](../../tools/lib/locker-cue-pixels.mjs) uses any change in RGB for coverage and requires the same object masks with and without text during the changed turn. The warm subset uses red ≥ 120 and red ≥ green > blue ≥ 60. This tests the original edge report, not recognition of words. The [separate reader](../../tools/lib/locker-cue-clearance.mjs) works on saved images without running the game or the input replay. It measures the shortest distance between pixel centres in square rings, with a separate grid for each eye. A dash means the object contributed no pixels, not that it passed.

| Step | Eye | Text box x0, y0, x1, y1 | Warm px | Right px | Hands px | Gap px | Grip px | Gap px | Actor px | Overlap hands / grip / actors |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 36782 | L | 221, 356, 416, 391 | 1216 | 225 | 12686 | 115 | 0 | – | 0 | 0 / 0 / 0 |
| 36782 | R | 205, 356, 400, 391 | 1208 | 241 | 12445 | 113 | 0 | – | 0 | 0 / 0 / 0 |
| 36792 | L | 305, 355, 513, 401 | 1348 | 128 | 12642 | 99 | 766 | 199 | 0 | 0 / 0 / 0 |
| 36792 | R | 290, 355, 495, 401 | 1332 | 146 | 12478 | 100 | 797 | 200 | 0 | 0 / 0 / 0 |
| 36802 | L | 221, 356, 416, 392 | 1195 | 225 | 12837 | 115 | 512 | 16 | 0 | 0 / 0 / 0 |
| 36802 | R | 205, 356, 400, 392 | 1171 | 241 | 12582 | 113 | 531 | 14 | 0 | 0 / 0 / 0 |
| 36812 | L | 305, 355, 513, 401 | 1328 | 128 | 12834 | 99 | 421 | 15 | 0 | 0 / 0 / 0 |
| 36812 | R | 290, 355, 495, 401 | 1304 | 146 | 12558 | 100 | 435 | 13 | 0 | 0 / 0 / 0 |
| 36842 | L | 233, 300, 422, 332 | 1129 | 219 | 20346 | 102 | 741 | 37 | 0 | 0 / 0 / 0 |
| 36842 | R | 217, 300, 406, 332 | 1115 | 235 | 22814 | 102 | 752 | 37 | 0 | 0 / 0 / 0 |
| 36898 | L | 217, 92, 441, 138 | 1825 | 200 | 13048 | 112 | 1160 | 169 | 0 | 0 / 0 / 0 |
| 36898 | R | 199, 92, 422, 138 | 1843 | 219 | 12089 | 112 | 1190 | 169 | 0 | 0 / 0 / 0 |
| 36929 | L | 217, 92, 441, 138 | 1825 | 200 | 12973 | 112 | 811 | 203 | 0 | 0 / 0 / 0 |
| 36929 | R | 199, 92, 422, 138 | 1843 | 219 | 11980 | 112 | 896 | 203 | 0 | 0 / 0 / 0 |
| 36949 | L | 217, 92, 441, 138 | 1825 | 200 | 13486 | 112 | 829 | 252 | 0 | 0 / 0 / 0 |
| 36949 | R | 199, 92, 422, 138 | 1843 | 219 | 12510 | 112 | 965 | 252 | 0 | 0 / 0 / 0 |

MEASURED: nearest hand during the changed turn: 99 px. Nearest grip when visible: 13 px. No overlap with the grip, hands or actors in these samples. No actor pixels in the eight locker checks. This cannot show that a threat in view would stay visible. The approach, missed grip and pulls in the table matched the original images exactly.

The separate loss at the recorder shows that the pixel test can detect the Statue stand-in. The table counts pixels that changed when the stand-in was removed from each eye after contact. This does not show whether the guard could see it approaching. [The warning problem](lead-1058-vigil.md#both-eyes) remains open.

| Catch step | Statue L | Statue R | Border L | Border R |
| ---: | ---: | ---: | ---: | ---: |
| 12 | 4466 | 4467 | 0 | 0 |
| 18 | 6463 | 6454 | 0 | 1 |
| 36 | 71651 | 70635 | 241 | 241 |
| 72 | 364362 | 361751 | 1594 | 1583 |
| 84 | 364362 | 361751 | 1594 | 1583 |

MEASURED: the scaffold and trolley instructions had projected corners outside the image at earlier packets 240, 241, 242, 427, 430, before the recorder choice. Their placements did not change. UNKNOWN: human legibility, headset comfort, peripheral vision in a physical Quest, visibility between samples and recognition in motion. No general visibility or quality pass.

## The same two nights

MEASURED: [Night 1, seed 19](../../README.md) ran from the title through the Workshop, Armour hall and Security office with the same stick and controller inputs, not a checkpoint. Both visits matched the 1069 packets and 2,426 callbacks through movement step 36388 at 606.25 s. Repairs finished at 222.75, 343.5 and 602.5 s. Every patrol, callback, hand action and report was compared against the corresponding original night. Sound requests were compared, but audio output was off.

- Locker: back away from the recorder, sneak across the office, turn to the middle locker and take the door by hand. The first squeeze was 141 mm from the handle, 1 mm beyond reach. Moving the closed hand onto the handle did not latch it. Releasing and squeezing again did. The 199 mm hold crossed a rules callback without a hide request. A pull to 201 mm gave one use at movement step 36949. The request was consumed at 616 s after release. The guard was hidden at 617.25 s and reached the winning report with four hides.
- Short pull: change only the left grip at 36949, 36951 and 36952. Stop at 199 mm. The guard stayed outside with three hides and still won against identical patrols. This is an input-only control with no stereo capture. Hiding alone does not explain the win.
- Recorder: do not move. The Statue began pursuit at 677.25 s, caught the guard at 679.25 s and triggered the losing report at 5:39 AM. The five sampled lunge views, two blackout views, title and report were unchanged.

| Hand action | Step | Input mm | Door mm | Offset mm | Swing ° | Held | New uses |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| outside-grip | 36897 | 0 | 0.000 | 141.000 | 0.000 | no | 0 |
| miss-locker | 36898 | 0 | 0.000 | 141.000 | 0.000 | no | 0 |
| arrive-closed | 36910 | 0 | 0.000 | 0.000 | 0.000 | no | 0 |
| open-again | 36916 | 0 | 0.000 | 0.000 | 0.000 | no | 0 |
| take-locker | 36917 | 0 | 0.000 | 0.000 | 0.000 | yes | 0 |
| pull-50 | 36923 | 50 | 50.000 | 0.000 | 7.984 | yes | 0 |
| pull-100 | 36929 | 100 | 100.000 | 0.000 | 16.128 | yes | 0 |
| pull-150 | 36935 | 150 | 150.000 | 0.000 | 24.624 | yes | 0 |
| pull-199 | 36941 | 199 | 199.000 | 0.000 | 33.558 | yes | 0 |
| wait-short | 36948 | 199 | 199.000 | 0.000 | 33.558 | yes | 0 |
| pull-last | 36949 | 201 | 200.000 | 1.204 | 33.749 | yes | 1 |
| keep-last | 36951 | 201 | 200.000 | 1.204 | 33.749 | yes | 1 |
| release-locker | 36952 | 201 | 191.667 | 11.136 | 32.168 | no | 1 |
| before-entry | 36960 | 199 | 125.000 | 83.006 | 20.318 | no | 1 |

Win: Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.

Loss: Night 1: The Statue caught you at 5:39 AM, with 3 of 3 faults fixed.

## Reproduction record

See [replay instructions](../../FLOWS.md#office-locker-turn-in-both-eyes) and [the original recordings](lead-1058-vigil.md#reproduction-record). The previous game remained unchanged until both new recordings and the comparisons passed. The VR change was accepted by fast-forward to the exact tested tree. The installed check reproduced the same report as the isolated one.

| Visit | Packets incl. tail | Tail | Body steps | Callbacks | Photo groups | Regular draws | Diagnostic draws | Matching draws | Changed draws | Reused files | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| locker | 1245 | 10 | 43186 | 2880 | 42 | 104 | 64 | 92 | 6 | 38 | 17 |
| stay | 1150 | 8 | 40756 | 2718 | 16 | 40 | 0 | 40 | 0 | 21 | 4 |

MEASURED: 2,395 packets, 83,942 body steps, 5,598 callbacks and 242 local replies. No page error or failed or blocked request. At 58 ordinary groups there were 144 ordinary drawings, including the masked controls. Of the original draws, 132 were identical and 6 differed at the two former edge views. Steps 36792 and 36802 add two new groups. The 64 extra diagnostic drawings are separate. 21 intentionally altered copies were rejected, including one-channel changes that simulate an obscured object and a failed restoration.

MEASURED: [board cases](../../tools/lib/locker-cue-board.mjs) passed in isolation and on the accepted game. 148 turns in both directions including wraparound, 15 excluded contexts and the existing 18/18 board checks. Five Film frame tests matched in forward, reverse and fresh-page order, and matched ten earlier reports apart from build ID. The local smoke test passed. A separate automated desktop client started a night with a mouse click and found the guard in the Security office with the flashlight on. Client result: night office 12:05 AM 119 replies 1280 720. These are deterministic comparisons and a startup check, not frame-rate measurements or a final render.

- Base c447a16a3767e8916bdb0799aca05971a7f8085a. Game b810b1dfedf69a58e569bda02010f95368753e95, tree f25b27124fe08b0b337d6a2a73395a494eeafec6. Compiled 130 files. Manifest 40a425aa74e2edca447cbddfe5d49343c07f12edf8c604c1bdf74c0d83e85e6a, application script 7844a08741756d0a5168ffd80a34f8c80d293b1e000462a1aafc5f7c29e7426e.
- Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Both VR nights used the established comparison renderer. No new deployment. Use the [managed GPU](../addenda/02-cloud-gpu.md) for failed rendering or work needing hardware.
- locker: ac052e5e2f9d34a937fa73bb90a4c01338be3cc64d4a63b1c7088c8a96cd030c (visit), a6bb5a66fe91d4a10061da3092005b954088276f772945b58776a2183cfd7100 (observations), 5b5c20ecd8e66a38daa6c267ad15808553f50cf7f49f63edf1c776f64f973359 (original visit), 9800c4e0c4954701a313a4d182896d001002b1dcdfaaaf3064a3019f94a920a4 (inputs), b7f1d2255373f4bf639a0af8629b7c60cab88235941e4f4f44041082859ff49a (recorder), d023caa738185edfa7fc02cb926c0f207139a437c4adefd3ea7f361b7278a97c (movement), f0d29b06e0dc95d8e81a7a9632d83cd74735e3720a10a0dc797dbceb94a70703 (patrols), 1a188617ba0c8c785b479a211dbe6ca2ff81fab08397d048ca4d37f7a89a4af3 (rules).
- stay: 51abca32d46d8d6ca03eb3021f79af16f0e2fe67aa8d5491e807e35f2a2b9106 (visit), 8dbd2db952bfa10d629e75180ddd58ddea51a801ac59169ac7b4fd4289a0cdd9 (observations), b900b69aab3e378afbcd221db3ce978910fede90eca976e4ea3d2c9870c75b68 (original visit), a42a5c8c832a01cb62d6ab14fa5f7532a59b4740ac846fb27c79d08976bb61dd (inputs), 8ea8ad8c3ff1e65d48aa90e1e020a8147736e31dfa7911faafbbd3bee7690507 (recorder), 4489a492e3b6598a2b06dee98d2126979322a01323fd803c284c65a2f57cb5fe (movement), 8211f05d1e556c7e55575e1739a0af64b198684a1b96eb48660198700fdd756b (patrols), 6f666b90b620c861a3014fe4de52bcceececd004f3951ec9b8f1da472e98522f (rules).
- Input-only short pull 3bc9f8022c27e3240ffe9d78d3c842cb8d2d442405a13b46b42bbf7c64a8010a, movement af8b44ecbdb0c34d724bd114b9f9f11ed0ed559c4542409bcb5f021a58d86d0e.
- Comparison dc952104f9360dfc9e7a5c5008a02e5cb028bb5d890eaa87cf14005e6e82ecfa. Independent clearance ea2a86ee7911fabb647794d65b64105f423320be9a309e1a99eef0496f9971a4. Film checks 8cf588649c7565e7a9dda44ebb136a75c90ce0d56bb18e988f26ae35ce3447f5. Client image ca30e6677dd27216fb4299273cd328e3f5a6087cb18b7de8472939cda3101ec0. Game acceptance 8a6626bfe670e733adb569c1973d2fceed1ef0c1cbb79d65ebe829949cffdaf9.
- 59 image files from the two originals were referenced only after exact byte comparison. Keep both sets of originals. Separately verified exact restoration of 35 older WebPs (16,847,546 bytes) and 70 older WebPs (35,678,314 bytes) from lossless differences. Their store passes measured net gains of 12,390,400 and 19,922,944 bytes respectively. Catalogs 775e69d088ff558b06878ae5cb450e3ade5acff3a45c22f771026ad906044d3e and 8825d8991db084dc694496254620d8a8b7974e9a460757344a83491ad5db819b.
- Timed jobs through status: 35. Lowest sampled free 2,109,356 KiB. Nonzero exits: none. Evidence seal d70d596e777f6ebfe72d15ae06440815cc45eb38bb3e118a96b48526dbc1b90b.

## Next playable step

R584. In [picture 1091](lead-1057-return.md#what-the-player-sees) the exit instruction appears to cross the sentry box grip at 149 mm in both eyes. Use both H11 departures. The release has a controller record but no saved picture. Do not substitute the preceding frame for it.

| Departure | First grip | Held at 149 mm | Pushed to 151 mm | Release |
| --- | ---: | ---: | ---: | ---: |
| Immediate | 32546 | 32568 | 32569 | 32571 |
| After 36 s | 34706 | 34728 | 34729 | 34731 |

MEASURED: a colour check on the original six [R581 views](lead-1057-return.md#leaving-the-sentry-box) gave the same result on both departures. On the first grip the smallest horizontal distance from the last amber pixel to the first pale pixel on the same row was 20 px in the left eye and 32 px in the right. At 149 mm that fell to 2 px in both eyes, with 16 of 23 shared rows at 3 px or less. The amber filter found nothing at 151 mm. That does not mean the handle disappeared.

For this locator only, take the first unmodified RGB pair for each step in the first three columns after Departure. For each 640 × 640 eye scan x 125–470, y 242–429 inclusive. Amber: R ≥ 165, G ≥ 85, B < 100, G − B > 55. Pale: R ≥ 150, G ≥ 135, B ≥ 117, R ≥ G ≥ B, R − B < 84. Compare only rows with both colours. This measures visible colour, not the underlying overlap. Dark outlines and covered pixels need a layer check.

Next, separate the [inside grip and text draws](lead-981-escape.md#checking-the-view-and-the-action-separately) from the glove. If they overlap, limit the change to this exit. Test a single stable line placement on the [wall below the opening](../../src/xr/words.js#L109), preserving letter size and leaving room for the moving hand. Do not repeat the [side-switching](lead-982-glance.md) or [duplicate text](lead-983-repeat.md) layouts. Check both hands, small head turns and leaning. Do not narrow the slit or move the player to clear the lettering.

Preserve the 149 mm hold, 151 mm push, single exit, release, slide and fade. Do not trade the grip for a hidden threat. Preserve both the immediate Statue catch and the delayed escape to restart the recorder. Keep the R583 locker turn as a regression test, and do not repeat intact captures.
