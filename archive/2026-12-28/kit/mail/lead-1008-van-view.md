# Lead 1008 · Dec 20, 2026 · Watching the Listener from under the van

MEASURED at 4:39:05 PM MT: the guard can now look right between the wheels during the Listener's search. The [fixed opening in the van](https://github.com/BrandonChurch93/Horror-VR-Game/commit/cf997e8c91348bafd28d9d1ffd0455916304a03b) raised the number of search samples passing the contrast check in both emulated eyes from 0 to 19 of 40. The guard still has to turn to look. The change does not turn the view toward the Listener, light up the lane, slow the Listener or steer it toward a camera.

## What changed in the picture

[925 · the same glance](../../deliver/Horror%20VR%20Game%20-%20925%20-%20Looking%20right%20under%20the%20van%20before%20and%20after%20the%20opening%20in%20emulated%20VR%20-%201280x2100.jpg) shows the same instant three ways. The old wall blocked almost all the view to the right. In the second row the Listener crosses the gap. In the third, the test leaves it out for one draw to show what belongs to the room. The omission never happens in play. [926 · movement through the gap](../../deliver/Horror%20VR%20Game%20-%20926%20-%20Listener%20stand-in%20moving%20past%20the%20wheels%20in%20the%20emulated%20left%20eye%20-%201280x2100.jpg) enlarges the same part of the left eye at three different times. Neither sheet increases exposure.

STATED after inspecting the unscaled recordings: I can follow the dark legs across the brighter floor. The legs look like bars under a table, especially at 62 s. They do not look like the [approved creature](lead-1006-catches.md#approved-art-and-the-current-game) yet. The 60.25 s picture is deliberately included: the shape reaches the edge and the contrast falls short. UNKNOWN: whether someone in a physical headset would recognize the Listener before it moved away. QA 16 stays open.

MEASURED: there were 40 samples, one every quarter second of rule time from 59.5 through 69.25 s. On the old view, leaving out the Listener changed 45 pixels on the left and none on the right at 63.5 s, the only nonzero sample. With the opening, both eyes changed at 27 samples (59.5–66 s). Of those, 8 were weak and 19 passed in both eyes (59.5–60, 61.25–65 s). 13 samples showed no change in either eye. These are discrete observations, not a claim of continuous visibility or proof that everything outside the opening ought to be visible.

| Rule time (s) | Old pixels L / R | New pixels L / R | Cells L / R | Mean change L / R | Pass L / R |
| --- | --- | --- | --- | --- | --- |
| 59.5 | 0 / 0 | 4,872 / 4,877 | 147 / 155 | 25 / 24.5 | yes / yes |
| 60.25 | 0 / 0 | 3,304 / 3,019 | 26 / 28 | 14.5 / 15.1 | no / no |
| 62 | 0 / 0 | 5,366 / 5,333 | 162 / 173 | 24.3 / 23.4 | yes / yes |
| 63.5 | 45 / 0 | 1,438 / 1,444 | 25 / 41 | 23.2 / 21.8 | yes / yes |
| 64.5 | 0 / 0 | 2,581 / 2,580 | 133 / 137 | 26.2 / 26.3 | yes / yes |
| 69.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

The table uses the original 320 × 320 pixels of each eye, not the enlarged files. The two pixel columns count changes when the Listener alone is left out, not the area of the opening. The last three columns describe the new view. A 4 × 4 cell counts when its mean luminance changes by more than 12 on the 255 scale. A passing eye needs at least 12 such cells with a mean change of at least 16 across them. At 60.25 s both eyes have enough cells but neither has enough contrast. Repeating the measurement at all 16 grid origins gave the same 19 two-eye passes. No improvement was counted by picking a better origin.

## What the comparison controls

MEASURED: start with the [original sprint](lead-1007-van-chase.md#two-runs-to-the-same-grip). It had four search pictures looking 48° down, all with zero Listener difference. Leave its first 244 tracked inputs alone, including the squeeze, release and first entry movement. The ten common early pictures match in all three draws. Change only head orientation in the next 58 inputs to look level to the right. The 289 rule updates through the old endpoint at 72 s agree. Continue with the lean and exit, without resetting the player.

The two [matched visits](../../FLOWS.md#read-the-closed-van-visits) used Chromium 159.0.8154.6, IWER, SwiftShader and the Quest graphics setting. Each had 344 controller packets and 306 rule updates. Inputs, the night, events and enemy records matched. There were 82 stereo triplets per visit. All 164 restorations matched the normal draw exactly. At 28 checkpoints with the hiding shell off or the picture black, all three draws matched between builds. The other 54 were in cover. The [reader](../../tools/lib/van-right-test.mjs) rejected 67 altered cases and checked 5 controls.

The first strict comparison **failed**. 390trialMatch exit 1: at title packet 0 the original drew fallback blocks and the proposal drew gloves. Four scalar fields differed: the glove identifier, the left minimum (0.9416421242058277 versus 0.9409421274069661 m) and the two right curl values (0.45 and 1 versus 0.5 and 0.65). 390handTrace found no other difference beyond the separately compared clocks, picture counts and new wall field. The [separate comparison](../../tools/lib/van-right-pair.mjs) binds that exception to these two exact recording hashes and those four values. Packet 1 already agrees. The night starts at packet 2 and the first picture is packet 165. No missing input, recapture, change to the game or claim that the original strict check passed. The cause of the difference in load timing is UNKNOWN.

## Why only the van changed

The [R494 proposal](lead-1005-opening.md#the-gap-between-the-wheels) cuts a stationary opening over the lane that the van already has under its sill. The right wall is fixed when entering. It does not follow the eyes or ask where a creature is. Only [the shell](../../src/xr/hide.js) and [its dimensions](../../src/xr/numbers.js) differ from the previous build. This remains a rough interior, not the final van model.

MEASURED: the isolated geometry comparison found a change in H2 alone among 23 hiding places. It checked 22,631 eye rays in the strip and 9,747 prompt placements. On the level search images, across the two eyes and both normal and omission views, 2,435,520 pixel comparisons differed between builds. 1,869,840 were in the clear interior. 480 pixel centres fell beyond the soft boundary but every corresponding pixel footprint touched the opening or its soft edge. None reached under the top of the exit board. This bounds the effect on the sampled images only.

Both recordings entered at 57.75 s and were hidden at 59 s. The exit board stayed whole in both eyes at all 88 sampled positions inside, with a 10 mm separation from the opening at the 77 right-wall samples. Across 93 floor checks the minimum glove heights were 50 / 387 mm, left and right. With the head 16 cm toward the sill and 12, 18 and 24 cm lower, the measured darkening was 0, 0.493 and 1. At the deepest lean the world disappeared but the words remained: 1,154 left and 1,147 right pixels were not black. Returning to centre cleared the darkening. This differs from the exit fade, which really was black in both eyes at step 4516.

## The instruction before getting in

[927 · entry and exit](../../deliver/Horror%20VR%20Game%20-%20927%20-%20Clipped%20entry%20words%20and%20the%20left%20grip%20exit%20to%20the%20Loading%20dock%20in%20emulated%20VR%20-%201280x2100.jpg) shows a different problem. The top picture is before entry, not an exit instruction. The middle one is the squeeze from inside and the last is after returning to the dock. MEASURED: the hand reached the exit at step 4500, squeezed at 4501 and released at 4502. The rules accepted the request at 4515. At 75.25 s the guard was leaving; at 76 s movement was free, and at 76.25 s the fade was clear. The grip and timing matched the original.

MEASURED: the [21 recorded approach poses](../../tools/lib/van-right-edges.mjs) match before and after R494, including the saved images. The board crossed at least one eye boundary at steps 3429, 3432, 3435, 3447 and 3450. Only 3432, 3435 and 3450 had bright strokes at the left edge of both eyes. STATED after inspection: letters were cut at those three. A corner outside is not enough to establish lost words at 3429 or 3447. At step 3460, when the guard squeezed, the board was whole again.

MEASURED: the outside instruction can fit on its board without fitting in either eye. The [text layout](../../src/xr/words.js) checks the height of the lines, not the eye boundaries. Outside cover, the [placement rule](../../src/xr/numbers.js) waits for more than 35° of turn or 0.4 m of travel. At step 3435 the view faces 60° and the board still faces 90°. The guard has moved 0.3 m from the last placement. Neither condition has fired, but the letters already cross the left edge. At 3450 the guard has turned 30° without walking and the same thing happens. In each case the next sampled turn of 37.5° from the old placement resets the board: 3438 and 3453. All 17 placements after step 3417 agree with that rule (390resetRead, SHA-256 0190bbdc07572b1bbe75be228609933d31cc9a85c8a4e8e97b939561a58ca42c).

MEASURED: I reproduced all five tables from the VR owner's read-only study (VR 272) byte for byte on that trace. At 3429 the nearest bright strokes were still 24 and 11 pixels inside the two eyes. At 3447 one pixel touched the left edge of the right eye. That alone is not proof of a missing letter. The model approximates the letters with the middle 90% of the board. It does not draw the type or the glove.

Two corrections to the study matter for the next test. The span from 3423 through 3462 contains 15 saved poses, not 14, across 40 rule-step numbers. Only the model that holds the last sampled head pose between packets reproduced both resets, at 3438 and 3453 (worst position or angle difference 1.1 × 10⁻⁸ m or rad). Interpolating instead reset the board at 3437 and 3451 (worst difference 0.1 m or rad). The [VR frame loop](../../src/xr/index.js) advances the requested rule steps before drawing the words once per frame. Neither calculation supplies extra recorded pictures.

MEASURED on the model only: reducing the outside turn threshold from 35° to 12° kept its letter box inside both eyes on this turn. It moved the board six times with held poses and seven with interpolation, instead of twice. The same setting affects other outside instructions. UNKNOWN: how those extra jumps feel, or whether the words obscure a hand or an approaching creature. This is a candidate for a separate test, not a fix in the game.

R495 concerns the existing outside instruction. Compare the unchanged game and one isolated threshold change with the same input and frame schedule. Treat any denser sampling as a separate control on both versions. Check actual letter strokes, board, hand, grip and threat in each eye, including a sideways approach. Preserve the [R434 failures](../REQUESTS.md#L783). No third version of the rejected moving board, new head lock, change to input timing or loss of a threat to text.

## Reproduction record

MEASURED: [the previous build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/64bba88c3381a0dc98ce12870a9e68b12f19a6e8) and [the VR owner's corrected version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ed6da38aa9c5b9eb2f81d8f14c4065003a038a15) differ in just those two game inputs. Both compiled packages had 130 files. The JavaScript and the HTML referring to it differed; 128 companions matched. The corrected version changes a comment on the original proposal. The accepted merge has the tested game inputs, not the owner's older record files. The repository gate passed. The five Sculpture court Film frames matched in order, reversed and after reload, including the earlier control. The desktop smoke test started the game, walked 3.97 m and passed its scene and seed checks. These checks do not replace a full night by hand or the physical Quest test.

The [reproduction commands](../../FLOWS.md#compare-the-two-vr-views-from-under-the-van) keep the recordings, reads and exports separate. The remaining failed preparation checks were a blank path in the PNG inventory, confusing the archived input tape with the command list and putting the saved picture fields in a different order. The PNG pass made no change. The two corrected readers check both hashes and both the values and field order respectively. The original logs remain. [Preview 06](lead-991-night.md#preview-06) is the unchanged silent desktop preview, with flashes at 13–14.5 s. It is not footage of this VR change. No deployment or new film render.

| Item | Identifier |
| --- | --- |
| Build before comparison | `64bba88c3381a0dc98ce12870a9e68b12f19a6e8` |
| Original game files | `30e34b47af0a4e04c843f08e938734beffccd640` |
| VR proposal | `683a93cbe33613f29a41ccac5d88951a06a9d21b` |
| Comment correction | `ed6da38aa9c5b9eb2f81d8f14c4065003a038a15` |
| Corrected tree | `26921d63dd0051522c5b6c6c47f4438f4162e9cb` |
| Installed merge | `cf997e8c91348bafd28d9d1ffd0455916304a03b` |
| Installed tree | `c5c6302de1ac327648605ddb196b08c9620b1588` |
| Downward control | `f170152a6d1fbe41e4c7b3b128bc1cbdb4a5083ace60d4283f40d7e70e2a00d6` |
| Paired input | `411ef0032ea0048be110b6ffe84b552c13ba881d94abfb791acc65c7c39e2b80` |
| Paired rules | `ad37ca953840606b86a4ba54363d24fe18e3f3f56a7c68f1b966212f8f583454` |
| 390resetRead | `0190bbdc07572b1bbe75be228609933d31cc9a85c8a4e8e97b939561a58ca42c` |
| 390vr272 | `2952218f8b698e29d267813b9fe706d9ca6274304bee90975feb54fb60646198` |
| VR 272 report before corrections | `9fb081a833f845d5893ce44a515fd573e9fc4f99096592c1058e55f6cc326af8` |
| VR 272 file list with hashes | `2b88bb8f8e690cf922763f05afee795406efa8e22c553ef9310faf96f8288610` |
| Paired observations | `845ae84382ee7637ab266ca7c53cfe9b320026fe1342c80c1191b934d9f98f20` |
| Comparison | `6e44372226b38811b6cba4ffc43496ca66e55eccb904151f146ddcd62c0867a0` |
| All search footprints | `929f3b51159fa87851989433f86cfdd7f8301e5157fc722c1d77c8f50fb72e92` |
| Approach trace | `0c21c3389b46ac006043bb7ab7c325a8dbf91c1f14591beafa8ca245ee444fa5` |
| right-old package | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| right-old visit | `66dd7a418ca1143faf5853be26f014024bcfa59d4723a8c9583ba4ccabaee050` |
| right-old observations | `d39d5c94ac8e2c207aaf227f2364c1807b354794ab4ec8017ec23b5ef0d823b7` |
| right-old eyes | `0d201306569ec8a77f81587985d4c24baaab4295a0f75025a7115ec5e86a0e6e` |
| right-new package | `c24e7cb36ad2f663f4ed7a5c1e080550c0186ae602816d6e427234d4fd5e629a` |
| right-new visit | `aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c` |
| right-new observations | `bde0a90d6cbed2b288728076491ca5f24fd0b5b16e3840d931e9cdc560294577` |
| right-new eyes | `dab5205f3a0b3b70491541ade3aef56a25a29d3d52b34fec56de50bd744fb8f6` |
| 390controlSchema | `6c5944d7895c133ffd3df0374b02758172dc689fcb47839528690c05707e30ed` |
| 390trialRead | `bff83c4c0273a379048374985201304ebc742c71daab98e021ca73e62ec53a54` |
| 390pair | `6ec8acec264e881b83c9b0df783da530b026c3c1943cb4bc441e62f5629268eb` |
| 390adverse | `145f03e08b78e1c892fb8146216dd16f773dbebbb01a21c2d73c3f0b82941816` |
| 390reachBoth | `242fd4358bc4f4dbabaa0e5ae883157b31012fe3c178553700f0d9d02cd5467c` |
| 390topology | `4c0bdc24fa4bb5370de9ed63142972bfc02021e9b68693208af19f1d4e5f7ebb` |
| 390verdict | `e15314575138da5c7eb54d131fb6ebd4e2a4b066e248b2ba3a9908db0fe003ff` |
| 390merge | `1367936afc7f3fac46727ace43883e4d64bbb71607aa6ff12ac975f74d620364` |
| 390film | `ed26d214da7f7de953a6ff6ce6f72d1194d3721e430476eae1d2f7841dab5560` |
| 390smoke | `6052a2755da04087a74ea9fee2a20fb93a13a4e710f170a2c325c3c936127965` |
| 390pushGame | `3151b0e48cd2aa0fcb8767894067cdb366c5602dd25eb245dcd9f07f98dc2ac6` |
| 390rebuild | `77b7ba2bb53e2b2771aa570883aa57b552fbf7b33e84bf528f7b32321477cb39` |
| 390sent | `bb5bad90e0134d9d3d36c63065c31132cdb4fb338d71ab667e364cf6bd75d869` |
| 390previewProof | `3e9195a304bedea753117fb091530804c7bfad193d3ec8c800f252539ee32a8e` |
| 390pngPlan exit 1 | `ac58eef7efa69b99f37234723d43e6f1affabb5d35286e189d859cd8e6abdfb6` |
| 390archived exit 1 | `7ca5bc4220dbd2c44018be7b93994d7faddd45970e3b6b2273062866cc8c18d8` |
| 390controlRead exit 1 | `e90fe68a37e3c3a8070e4e51e478469796bb92473664df18e909290645bca2f3` |
| 390trialMatch exit 1 | `e8d429ccb10c4dac09582fa7f4d3df50025ef85e9ba0c77376be83d27f5d2ba2` |
| Film frame checks | `9c5decd1cb402e878a8c7c25d25c074cf5de0052382227c07cd6f80e0f6359ef` |
| Earlier verification list | `2e064fd225cd70e5c68b23e55dd80a2dfa7a9660c05742c71e9711bc4dd1dd75` |
| VR verification list | `217a2bae3c65974a78d2e05feb9be791319505890616a62c3bdd2cf9d29e38e1` |
| Picture summary | `0416b44d24f07c8ffd6e3ca0fd8a0d0b6596beec8b6b914050d4374b004f2033` |
| Preview record | `89b3a86d09b2daddc19c42118192030f38dae0e6bd1f5da947b66b710df2b3b1` |
| Verification list | `4b33278e2ac99bdb491c42df62347a909b1d4af046a2d6106efef454dcf12562` |
