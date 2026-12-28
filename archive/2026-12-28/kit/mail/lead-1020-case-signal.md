# How to tell when the Antiquities case is locked

Dec 21, 2026, 1:01:57 AM MT. Lead 1020, rough Phase 5, [R504](../REQUESTS.md#L1044). MEASURED in two compiled Quest 3 emulator visits. The game awarded the last quarter second only when the guard turned the key while gripping it. The key model reached the same final angle either way. The light and the tablet distinguished the outcomes.

## The last turn

MEASURED: the guard took the same route on seed 1 from the title through the jar throw, the cupboard escape and the quiet approach to the open case. The guard stood still for the repair, with the flashlight in the right hand. From step 7,112 through 7,125 the left grip was open in one run and closed in the other. All other controls matched, including the hand orientations. Neither run placed the player, forced a job or removed an enemy.

| Body step | Rules time (s) | Key model (°) | Early: credited, light | Early: prompt time | Full: credited, light | Full: prompt time |
| --- | --- | --- | --- | --- | --- | --- |
| 7,111 | 118.5 | 72 | 2.75 s, red | 0.3 s | 2.75 s, red | 0.3 s |
| 7,125 | 118.5 | 88.8 | 2.75 s, red | 0.3 s | 2.75 s, red | 0.3 s |
| 7,126 | 118.75 | 90 | 2.75 s, dim red | 0.3 s | 3 s, green | clear |
| 7,141 | 119 | 90 | 2.75 s, red | 0.3 s | 3 s, green | clear |
| 7,203 | 120 | 90 | 2.75 s, red | 0.3 s | 3 s, green | clear |
| 7,261 | 121 | 90 | 2.75 s, red | 0.3 s | 3 s, green | clear |
| 7,306 | 121.75 | 90 | 2.75 s, dim red | 0.3 s | 3 s, green | clear |
| 7,320 | 121.75 | 90 | 2.75 s, dim red | 0.3 s | 3 s, green | clear |
| 7,321 | 122 | 90 | 3 s, green | clear | 3 s, green | clear |
| 7,398 | 123.25 | 90 | 3 s, green | clear | 3 s, green | clear |

The rule clock advances every 15 body steps, at 60 steps a second. Times in the table are the last rules decision, not headset latency. The first six counts pay for the door and the next six for the key. The fifth key count brings the running total to 2.75 of 3 s. The game prints 0.25 s remaining to one decimal place as 0.3 s. This is work owed, not an instruction to wait 0.3 seconds.

MEASURED: at the fifth key count the left wrist had turned 76° while the key model showed 72°. The wrist followed through to 90° in both runs, but the guard had already let go in one. The key model completed its travel either way. After the early release, returning to the same grip pose at 121 s, taking hold and waiting 0.75 s earned no more progress. Turning the wrist a further 14° with the grip closed finished the job. The later finish was 3.25 s after the uninterrupted finish, including the time spent checking the tablet. That difference is specific to the recorded route, not a required wait or penalty.

## The light in each eye

MEASURED: the repair event, a single request for the completion sound and the green case lens agreed on each completion step. Sound output was off. The small working light near the hand had already gone out when the player stopped doing work, even while the red lens kept blinking. That working light is not the lock signal.

| Path | Stereo samples | Bright red | Dim red | Green | First green step | First green RGB, L / R |
| --- | --- | --- | --- | --- | --- | --- |
| Early release | 13 | 6 | 4 | 3 | 7,321 | 78, 253, 160 / 78, 253, 160 |
| Full turn | 13 | 3 | 0 | 10 | 7,126 | 78, 253, 160 / 78, 253, 160 |

The [fixed image samples](../../tools/lib/case-finish-signal.mjs) use nine pixels per lens, at predetermined positions for each head pose. They compare the model state with the original left and right images. They do not count the red light on the hand or a reflection as the signal. Neither a pixel measurement nor the annotated JPEG proves a player will notice the small mark.

## The tablet

MEASURED: in each run the guard raised the tablet at the same instant, with the same pose and Camera 1 selected. The tablet's second line at 120 s was “Broken: Open case (Antiquities)” on the early release and “Nothing broken right now.” on the full turn. The alert describes the incomplete lock even with the door already shut. At 123.25 s both lists were clear.

| Eye | Inset x, y (inclusive) | Cream pixels, early | Green type, full | Same positions | Cream pixels, full | Cream on next check, either route |
| --- | --- | --- | --- | --- | --- | --- |
| left | 94–176, 165–168 | 82 | 85 | 39 | 0 | 0 |
| right | 66–148, 165–168 | 87 | 85 | 28 | 0 | 0 |

This comparison identifies where prompt-coloured pixels fall on the shared strip of tablet text. The job rows differ, so do not count all differences in the tablet as an overlap. This is not a reading test or a claim that every letter of the footer is unreadable.

## Instructions for the key

STATED request to the owners: after the door work is paid, change only the by-hand headset instruction to “Turn the key until the light is green”. Keep the remaining time. The guide should tell the player to use the hand without the flashlight, grip again if needed and turn farther. Keep the original map words before the key, and the keyboard and trigger fallbacks throughout.

MEASURED: checked the night proposal in two files against its parent and the VR guide proposal in one file against the same parent. Both are separate from build. The guide and the implementation must be evaluated together. Neither is in pictures 961–963.

In the controller replay, the proposed instruction starts at the last count for the door, step 7,021. It changes only the text before the countdown. At step 7,111 it reads “Turn the key until the light is green (0.3 s)”. The countdown and the first step with no prompt matched the original on each route.

| Controller path | Steps observed | Current game checkpoints | First changed step | Last changed step | Steps with new words | Prompt clears |
| --- | --- | --- | --- | --- | --- | --- |
| Early release | 7,351 | 498 | 7,021 | 7,320 | 300 | 7,321 |
| Full turn | 7,351 | 498 | 7,021 | 7,125 | 105 | 7,126 |

MEASURED: compared the original prompt, progress and completion against the compiled recording at each checkpoint. In the separate proposal, the same replay retained the recorded motion fields, payment schedule, hand states and rule inputs of its parent replay. This did not render the new words. Whether they fit the board or avoid the tablet is UNKNOWN. Keep [R506](../REQUESTS.md#L1049) separate.

MEASURED from the test sources and the two sets of recorded prompt strings: the [XR repair check](../../tools/xrfix.mjs#L941) takes its prompt before the first repair action. Keep that door check. The [historical key check](../../tools/lib/case-key-read.mjs#L150) looks for lowercase “turn the key”, which the new capitalized instruction does not contain. The [breaker matrix](../../tools/lib/lever-prompt-cases.mjs#L47) compares two specific earlier builds and expects unchanged J7 wording even in the final quarter second. Preserve those tests and their original evidence. The paired R505 test needs exact, stage-specific strings and countdowns, not a looser substring test.

## What the pictures show

- [961](../../deliver/Horror%20VR%20Game%20-%20961%20-%20Antiquities%20key%20at%20the%20same%20angle%20after%20an%20early%20release%20and%20a%20full%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): the glove before release, then the same key angle with red and green signals. 1280 × 2100.
- [962](../../deliver/Horror%20VR%20Game%20-%20962%20-%20Taking%20the%20key%20again%2C%20holding%20still%20and%20turning%20the%20wrist%20to%20finish%20in%20emulated%20VR%20-%201280x2100.jpg): the second grip, the pause and the turn that completes the interrupted repair. 1280 × 2100.
- [963](../../deliver/Horror%20VR%20Game%20-%20963%20-%20Repair%20words%20across%20the%20camera%20tablet%20and%20the%20clear%20view%20after%20locking%20the%20case%20in%20emulated%20VR%20-%201280x2100.jpg): Camera 1 at the first check on each path, then after the recovery turn on the early path. 1280 × 2100.

MEASURED: all nine pairs are first views from the actual compiled game. No brightening, masks, crop, contrast change or added in-world marks. Two times nearest neighbour, headings outside both eyes. In 961 the red light washes over the glove before release. The two later views are almost black except for the marks on the case. In 962 the key and glove are hard to separate and the red light dims while the hand is still. In 963 the first prompt visibly crosses the bottom strip of the tablet in both eyes. Even when the prompt clears, the footer is very small.

## Next playable check

Verify [R505](../REQUESTS.md#L1045) in isolation on both compiled paths. Compare to the unchanged [R504 recordings](../../FLOWS.md#the-last-turn-of-the-antiquities-key). Check the real board, countdown, first and last prompt, proximity light, event, camera list and both lenses. Do not use a controller-only result to claim the new words are on the headset. Keep the overlap separate. A new layout must not cover a creature to clear some text. Keep [the late display](lead-1015-key.md#one-late-picture) and [the warning on the turn](lead-1019-stall-dash.md#what-the-guard-could-see) open.

UNKNOWN: a person's ability to spot the completion and read the instruction in motion, real Quest comfort and speed, hosted revision and finish date. No new model, quality round, release, paid sound, freeze or film render. No change to darkness 3 or the single-player plan.

## Verification and recovery

MEASURED: two local launches of the same 130-file build, Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2 and a Quest 3 profile at 320 × 320 per eye. Each logged 121 responses for 120 distinct resources. No failed or blocked requests. The 52 black displays in each recording were the expected cuts, not missing eyes. All 13 saved pairs per run matched the same-step redraw. These tests do not clear the late frame in R499.

| Visit | Packets | Body steps | Rule decisions | Expected black displays | Saved pairs | Through (s) |
| --- | --- | --- | --- | --- | --- | --- |
| Early release | 516 | 7,444 | 497 | 52 | 13 | 124 |
| Full turn | 516 | 7,444 | 497 | 52 | 13 | 124 |

MEASURED: both visits matched the [earlier sneak](lead-1014-egress.md) through step 7,111 on the interrupted route and 7,156 on the full route. Between these two new visits the first 475 rule decisions and the first 450 display records matched. The first title readout had gloves in one and fallback blocks in the other. Both had gloves on the next readout. The left squeeze differed in three packets, over 14 steps, without a change of pose. The repair input changed at two rule decisions: the final turn and the recovery. No actor overrides.

The [controller comparison](../../tools/lib/case-finish-match.mjs) uses the original geometry and rules. Discrete controls, repair credit and the fixed event matched. Floating-point positions and orientations were compared numerically, not by claiming byte identity. The jar is the one thrown earlier on the way to cover. Only its recorded landing at rule index 131 has a separate component and vector bound.

| Controller replay | Through step | Key samples | Rules checked | Byte-identical rule inputs | Jar landing error (m) | Max grip coordinate error (m) | Max wrist error (°) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Early release | 7,351 | 67 | 491 | 0 | 1.619717433898579e-7 | 7.015535956611529e-7 | 0.000005971175141894491 |
| Full turn | 7,351 | 67 | 491 | 0 | 1.619717433898579e-7 | 7.015535956611529e-7 | 0.000005971175141894491 |

MEASURED: 77 altered cases rejected. early: 36; full: 33; pair: 8. These included duplicate eyes, false green, an early completion and a missing sound request. The deliberate mutations affected only test copies. Four separate unsuccessful development checks remain in the [tool record](../PROGRESS.md#tool-record). The automatic image check also flagged the overlap in 963. Retained it as direct evidence rather than changing the game image.

Use [the replay instructions](../../FLOWS.md#the-last-turn-of-the-antiquities-key) from the repo root. Check the local files in `out/work/ready402.qa` before reuse. Keep the two recordings and the separate R505 bundles and QA lists under `out/work/owner505-402-night` and `out/work/owner505-402-vr`. The two local refs are `refs/incoming/lead-402-night` and `refs/incoming/lead-402-vr`. Do not promote either by itself.

Storage: `node out/work/prints402.mjs check 8de0dc1eeea52d75a6272bcd90ebda28fe2658c47124a62e913f38f38b702c39` verifies twelve local copies from the earlier deliveries. Use `restore` in place of `check` and give one exact missing path from its index to reconstruct it. Never overwrite an existing copy. For the earlier sprint WebPs use `node out/work/share402b.mjs check dbc19ab6caf8c2233fabf087d5f655dab217813dccf2cd46905c116c1c68f498` inside the logged slot. Use `split` there only if independent files are required and the reserve allows it. Do not write through links. Preserve the two Git storage inventories and the verification receipts. Git object identities, not pack placement, are authoritative.

Keep R410, R499, R501, R448, R495, R503 and QA 14, QA 16 and QA 17 open where already open. No changes to the build, the motion rules, camera words, lighting or environment. No hardware speed or quality score is inferred.

| Local visit | Encoded visit | Pre-encoding observations |
| --- | --- | --- |
| key402-early | `53e91891a3e9b8be38d0888e85dea38f0ce961b2c0d619a29042ee4b0475b52c` | `31e9cc79d639440a2c74c38b488252feb64554e9cab88d84b58ecc0d6f0126d9` |
| key402-full | `69af20ce37b84f102c32346e6e20cc48f3b4195f48618f0bd76bad92a9879bcc` | `0dc128f7c5270cb26106018e777eb44659fc7970f8da1005fc37b6c0798445a6` |

| Item | Identifier |
| --- | --- |
| Previous records | `69f450cf7de924c4b02e6fea7e49b4a15c00d0fd` |
| Previous records tree | `9713e794e4874a052660b47351067f1807d918f7` |
| Game | `7a089a16c0e757d29a39eb2f8df902109ee341c2` |
| Game tree | `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb` |
| Package | `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c` |
| Script | `10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196` |
| Page | `872be3ee04ecfeeb6bde2ebcaddfa1f4fb3f278634e751ad9bb46657e1ab9d14` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Shared asset checks | `f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02` |
| Pose path | `da523e83dd349b18ec6ee2df613e44a73f7e214d863b3324fdd0ac6a9170d5ef` |
| Night prompt | `b6fad0d611135fbf919bd44a519ff3181f1271d3` |
| Night prompt tree | `e244db1f2b4b8eab828811616de5fec79daf43e9` |
| VR guide | `b7d89daf323940c7c7cfaf6c443af747410e4b86` |
| VR guide tree | `d17781cb95fcfac11f61f138e18b2c4eecfe5c8f` |
| Early release: Program | `66f4f19c153ff37b8bf175f02f56c68aa9a0e6ad4d66cfd54bbed50b598e6757` |
| Early release: Commands | `a4d98fd262c1a0e7313b4e2c4358b9257ccf9f5b07d67e3e2ed998a913181e51` |
| Early release: Body inputs | `e7e6355e80a272ec30c97a498ffb47e33f9805f2d63ea8f76238167d0829ff49` |
| Early release: Decisions | `ebc0673bb9ad826b857210a00ab80f2538c415c44ea3b335b4ad3d5889a4b10e` |
| Early release: Displays | `36f12d9e5626fee9200ea3b8ae8948e1d102239ff9048d45dd3add33592a5725` |
| Early release: Images | `bef15491eeb1207d2a956bf582d1fdf4946c7ee216efd425851e84877836b56a` |
| Early release: Replayed inputs | `e258725f70cc200e4b668fda6b951eeb33e7bdfcab077131b1b2b44871b900d8` |
| Early release: Browser inputs | `d6c04276a8dc3b7462ba17b9176b9b86c1858c2c981db5db10282b605ed6a522` |
| Early release: Original prompts | `d64bf48f1db5daa3a98f357247703399b5261792949693ac03a7b98421475508` |
| Early release: Trial prompts | `07e6523e286a96d9bed0b325fb6cac829b03c17652cc966a868688483f9c2c53` |
| Full turn: Program | `09d8a2a87808365568489a27c38a5f0a3665789e1c20a1f791526bf9c94fa3d7` |
| Full turn: Commands | `d70c915ab6f6eb7008f2a4641ab06c468130797875d9bc7275422d9abb5fdc0b` |
| Full turn: Body inputs | `4d972836564fa2d581934bafa3eebebd4fca627a9cfb3793ab4e903610e95dac` |
| Full turn: Decisions | `7371cb1765008b4aa6a990f1f88803efe32b816bdddd406997f84305b317ecc0` |
| Full turn: Displays | `d76ca2e74a8b1ab54adc3aff0ec4534afcb9916b5b23678c0f5b05faf2cb7c1b` |
| Full turn: Images | `e2547985df2c8e9d9ce2e87c04ecb0d0723e285027b6b6d647aa3925b0e61d2c` |
| Full turn: Replayed inputs | `586acc2ed741adf308a3fc8d633fe1612ace9db21eaa359dcf19467f594e3b9c` |
| Full turn: Browser inputs | `ce6d57b643778d14d2a35aa9ae9a51bc3be5cde138de228d5309bc503fd26040` |
| Full turn: Original prompts | `b23717626781d966785fc84f93e3e7bd78f02d27b404a7e7e21a51f777e3fabe` |
| Full turn: Trial prompts | `7f12a4cf5bdcd1ffe9c98930b0f39e34b0d3bb3891fe22c07690b46cc52938a1` |
| 402prior | `a57b071454cb280b818e5790d102ee8136b491fe4f28d21b8878c0cdd5e67707` |
| 402recordsCheck | `fb50b585df66af6145ef0625fb330c18655440b012a6953d0aa9dea6100b7c14` |
| 402framesShare | `6619740b67050e97597f37aa27db1f99c874cf8b4ce64d712f422b17b11f1332` |
| 402framesCheck | `09b92c555bcb7612946ee10dd9b051b017db698f7e4f01e8c565b03288e96257` |
| 402printsCheck | `48e7025f2c5cadcbabc24d3b72a42738eeb7a922f780956bc8f29373e320798e` |
| 402groupProof | `617f227656572bb99867ebc70b2d837238fef199809828f39ea69f4e88428def` |
| 402previewProof | `04b27491ece856043715138929cc26f1c47dd5f96dfa1b259680fd461adca347` |
| 402plans | `bf20e1834343c5ba9accc7f9ee325462eb650be8220929d805a5fe96fb54bf66` |
| 402programs | `c7761413d8bcd9fe4aad8fa6977f7dd03e57ffbf2b28ad50e95e8df436e75d23` |
| 402vrGuide | `50c101668f8136865ff80de0f6e2497898f329b58bea2db0fe4cd40372bb5926` |
| 402nightWords | `0df3ca82f2f5f71866ad3690ff8853953cc28be5cba2467752a67d47043cd9cd` |
| 402xrEarly | `6c4a57964a7658c768cd52910f0bc17808b84a1a0d8fd4a2b36d8b4a0066671e` |
| 402xrFull | `a5bacbba1580048851ae0e9ca6ce4f73d174ecca21514d6feeb54ce7ba7e93db` |
| 402checked | `cb3e87c6f8cd169a94dfc6757b2974999955577f6fc50ff85c1a2bb9f9ef9b95` |
| 402paired | `a9d8671bc1c4f8fa0d71720508e38e176ad9390a6eb9294f9b05306e97991852` |
| 402aligned | `7b102c7219e5908b0f61eb341c9ae98e95afdb8f72185edfa98f39ea754e8524` |
| 402lightCheck | `99858bbbc156f4616d5ed65883fde6de03f333e02ec0733f18f8c7f0b1b0401b` |
| 402denied | `5cd82b0a5e26aa5a82c95c325cf4f968cbb20fbf10cebc0246864d391c82a605` |
| 402earlyMatch | `3ab79443a9b91fc4b6bf9fb9e45d27caf8bab7af5e341fcd1240688f876c6a1b` |
| 402earlyReplay | `8656f105311eeb94853adca1fc4997c7324844b1f9502d25c56a416e97392569` |
| 402vectorCheck | `e5009b1091c4949e1e4054e18f88a371ebd83cc285c1befd22ee4eac18977efb` |
| 402earlyInputs | `fe8846df22b491448e0c94f81f8cdd6c0e0e357c1bdcdecc2d72d0e14f424392` |
| 402fullMatch | `8bd30bbb99ea77ae5270fe61c31b1a342d3e445062b38e1a8df8d32d2d9fd306` |
| 402cueParentEarly | `1e70d669ee87cda65e9c05343c3a3fbc907cb41283d583c526ef8c9ddc84e453` |
| 402cueTrialEarly | `0d78ba8dd79be8e0143c013f9f051f27de61ca104613829893fda0bcdd78dca5` |
| 402cueParentFull | `570dfdd53bf70d744aedadeedb190f5e74e0cc366b9f91dd9a741694d00bcd29` |
| 402cueTrialFull | `c1347ab2e728a3ad55c1ca60ec1117cefe5e7f0e1914a8e091e1f2db06e87655` |
| 402sheets | `9be26528367c914c594fe4f7b0b4b24e1e1244191c6bef48d195031c1a219aff` |
| 402rebuild | `d274f49f4a2de4efc0a0fd2d463b59945e40ab6d4f5737aa0006d2ff869b717a` |
| 402copyChecked | `3ef0e0c49fc1c2dc7058c2229b25f7c3cf093753fb76fa1ab919589e258f4d56` |
| 402sent | `4ceeebf647d66c73fecf608dae4aebb6bc1eb61dfcb46e86135999d476c4aea0` |
| 402delivered | `4126c437bda9a61c2c4f62b825d30951c20031141846fd1ae14ecc61f20cbad3` |
| 402sameOrigin | `b04f30b5c7396a73411eac9c9bc0db9aa773b46a090581682e0d1b1cdddf905b` |
| egress396-sneak/visit.json.gz | `a23d5f44bab42e4dc50600a5bbc47a3054f9a644a8a5445316c7a498de751c97` |
| owner505-402-night.qa | `c2bb23082e2c5dab93f2609d628138dd68f25c6d9c82e2d0c7108813cc225e9e` |
| owner505-402-vr.qa | `f06e01cc5b7637aae4aeaa7a7eec8ef8f11144b1901f8b22b05ca3d4d6d86a3e` |
| packdocs402.json | `c88b51e2e0e19b70f5f6de7665b3d47935d47ae7997c40b2b1a7133b3def7b7c` |
| docseries402.json | `1774b237ff151ec7bf95b97df8fa9a77f5d9abaf64bcc9bbe3a333330ddf940e` |
| share402.json | `dbc19ab6caf8c2233fabf087d5f655dab217813dccf2cd46905c116c1c68f498` |
| prints402.json.gz | `8de0dc1eeea52d75a6272bcd90ebda28fe2658c47124a62e913f38f38b702c39` |
| Picture 961 | `9030e084e60d83a4b0f8a0c264970bbf5e972d45150dbe5d6a11b7a8e8747886` |
| Picture 961 RGB | `365bafb12e02c2ce5af4ba4e532a6ac52051d7dac74ccb531ca1e33a53d26271` |
| Sent 961 | `f3c26cb877c17e4f40a70a889275a52d0a059a515557c04dca709bea3f74d6ad` |
| Picture 962 | `785bfa97a0e8e34a9b361522414850a01c3892e77932faaf19c298894dfd2791` |
| Picture 962 RGB | `d34ac759f99451f85c446468f2803e47af0857eb45668f5f27bd4787abe57fda` |
| Sent 962 | `73e794bc4641074b7964d3294d6908f977c752e81763081a549e4c3f50f3d38b` |
| Picture 963 | `d28725209733540ef03eeeae60cf615a0a9d681591105a23b25ba395e548b350` |
| Picture 963 RGB | `0de2d5576ab7091815cb3d9027c86bc74bbb3c362ebd386bfa6f216c972773b9` |
| Sent 963 | `eea7d4e7bf2630ca3972c73ecd38f458827df93ba1286fca4323663c65d26826` |
| Preceding list | `6be24e8a47bf854c883330d1a5cef4608928a79f2cbd69d4ea25043b9513521f` |
| Picture record | `025118ad4e71636c2de5078a6476daf0dea6d5f8f73e884ad4a9dd56910c7f60` |
| Preview record | `21bcd6c5b872da5210a95ce73e6318dccfc314a7547d1ef00422ee7fdcca763a` |
| Sent Preview 06 | `9e4fe30144363b75c3b65f3fb5fe6bc46ff533adb28eb4e01eed2b84d475298d` |
| Verification list | `11e29018623aed72c87b52b6ea0ee0f80b6376cedff0b45ea85f0f28245209a9` |
