# What a player can see through the crate

Dec 22, 2026 · 5:38:09 PM MT · Lead 1077 · Job 459 · [R601](../REQUESTS.md#L1202) · Rough game, not a quality round

MEASURED in both eyes of an emulated Quest 3: the thinner slat helped when leaning, but not enough when standing. At the nearest sampled pass the Statue stand-in was 2.669 m from the hiding spot. Lowering the head 190 mm and moving 185 mm forward changed the trial from zero qualifying contrast blocks to 40 in each eye. The original crate had zero in both poses. The standing player should not have to know to lean. Keep the original room installed.

## What the player sees

Each row contains the first drawing at the marked instant, left eye then right, 640 × 640 each. The captions sit outside the eyes. There is no gain, crop, actor removal or enlargement in the pictures. The middle rows are trials, not an update to the live game.

- [1158 · Standing](../../deliver/Horror%20VR%20Game%20-%201158%20-%20Standing%20in%20the%20Sculpture%20court%20crate%20before%20and%20during%20the%20slat%20trial%20in%20emulated%20VR%20-%201280x2100.jpg). The original crate and the thin slat at 180 s, then the slat at 181 s. A stronger view a second later does not fix the closest pass.
- [1159 · Leaning](../../deliver/Horror%20VR%20Game%20-%201159%20-%20Leaning%20down%20as%20the%20Statue%20stand-in%20passes%20the%20crate%20in%20emulated%20VR%20-%201280x2100.jpg). The same times with the head and both hands lower and forward. At 180 s the slat opens a line to the patrol that the original wood blocked.
- [1160 · The front of the crate](../../deliver/Horror%20VR%20Game%20-%201160%20-%20The%20crate%20from%20outside%20with%20the%20original%20boards%20and%20the%20thin%20slat%20in%20emulated%20VR%20-%201280x2100.jpg). The same stance and aim with the flashlight on, first original then trial. The last row is the trial at that stance with the light off, earlier in the walk.
- [1161 · Behind the scaffold sheet](../../deliver/Horror%20VR%20Game%20-%201161%20-%20Looking%20straight%20ahead%20and%20turning%20left%20inside%20the%20scaffold%20in%20emulated%20VR%20-%201280x2100.jpg). Straight and turned at 57 s, then still turned at 63.5 s. The fixed tear in the sheet does not turn with the head.

## Comparing the two walks

MEASURED: the two [original crate visits](lead-1076-sightlines.md#the-walks-and-the-two-grips) and their replays used the same seed, stick inputs, hands, poses, grip timing and patrol. The trial changed only the local response for the Sculpture court model. Each replay kept every rule callback and projection. The startup clock was 119 on the originals and 179 on the copies. Only the first title drawing had block hands on the originals. Checks allow that difference and a constant time origin, not a change in elapsed game time. A control that substituted the wrong room, moved the player 1 mm or replaced a callback failed as intended.

The [comparison](../../tools/lib/slat-check.mjs) uses three drawings at a stopped instant: normal, Statue omitted, restored. The first and third must match byte for byte. The [existing meter](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 blocks whose mean luminance changes by more than 12. Each eye needs at least 12 qualifying blocks with an average change of at least 16. Both eyes must meet that test at the same time. The 16 grid origins check sensitivity, not 16 extra samples.

Head pixels are different: the change in the sum of the three colour channels exceeds 9 inside the projected head. Shadows and other surfaces can change too. They do not count as confirmed views of a face. The table reports left / right pairs. Distance is horizontal, between the hiding spot and the Statue's rules position. Mean is the trial mean over qualifying blocks, or zero when there are none.

| Pose | Time (s) | Metres | Original blocks | Trial blocks | Mean | Original head pixels | Trial head pixels | Trial origins passing | Both pass in trial |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- |
| Standing | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 179 | 2.984 | 29 / 30 | 48 / 51 | 25.5 / 25.1 | 0 / 0 | 221 / 235 | 16 / 16 | yes |
| Standing | 179.75 | 2.725 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 395 / 299 | 0 / 0 | no |
| Standing | 180 | 2.669 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 543 / 522 | 0 / 0 | no |
| Standing | 181 | 3.077 | 191 / 208 | 257 / 277 | 20.9 / 20.6 | 18 / 18 | 654 / 652 | 16 / 16 | yes |
| Standing | 182 | 3.833 | 198 / 203 | 217 / 221 | 26.8 / 26.5 | 78 / 86 | 145 / 149 | 16 / 16 | yes |
| Standing | 183 | 4.524 | 128 / 115 | 163 / 137 | 23.1 / 24.7 | 165 / 185 | 69 / 69 | 16 / 16 | yes |
| Standing | 184 | 5.598 | 0 / 18 | 0 / 24 | 0 / 19.5 | 0 / 37 | 5 / 182 | 0 / 16 | no |
| Standing | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Leaning | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Leaning | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Leaning | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Leaning | 179 | 2.984 | 47 / 57 | 73 / 86 | 17.6 / 18.7 | 0 / 0 | 1111 / 1138 | 16 / 16 | yes |
| Leaning | 179.75 | 2.725 | 0 / 0 | 44 / 44 | 28.6 / 28.3 | 0 / 0 | 1698 / 1696 | 16 / 16 | yes |
| Leaning | 180 | 2.669 | 0 / 0 | 40 / 40 | 28.8 / 28.6 | 0 / 0 | 1636 / 1620 | 16 / 16 | yes |
| Leaning | 181 | 3.077 | 209 / 215 | 237 / 242 | 20 / 19.9 | 128 / 128 | 607 / 606 | 16 / 16 | yes |
| Leaning | 182 | 3.833 | 136 / 149 | 136 / 149 | 20.4 / 19.7 | 646 / 638 | 646 / 638 | 16 / 16 | yes |
| Leaning | 183 | 4.524 | 53 / 107 | 53 / 107 | 21.6 / 27.5 | 617 / 629 | 617 / 629 | 16 / 16 | yes |
| Leaning | 184 | 5.598 | 56 / 34 | 56 / 34 | 22 / 22.7 | 458 / 376 | 458 / 376 | 16 / 16 | yes |
| Leaning | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Leaning | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |

MEASURED: no standing sample changed from failing to passing. At 184 s only the right eye passed. Leaning added 179.75 and 180 s without losing the other five passing samples. At 183 s, standing, the head-region count actually decreased even as the number of qualifying blocks went up. Neither test should substitute for watching a final creature on a headset.

## The top of the opening

MEASURED: at 180 s the standing projection extended from 211.7187 to 289.8437 mm above the centre of the fixed opening. Its clear region ends at 230.1981 mm and it fades to black by 276.2377 mm. Clear means normal dimming, not full daylight. The [opening check](../../tools/lib/slat-pane.mjs) compares the real shell's interpolated opacity to an independent intersection with the front plane. The [light check](../../tools/lib/slat-light.mjs) tests every possible 4 × 4 position in each full eye. Neither reader changes the pictures.

| Pose | Time (s) | Clear pixels | Soft edge | Black | Strong in clear | Strong in edge | Peak clear pixel change | Best 4 × 4 anywhere |
| --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| Standing | 179.75 | 191 / 191 | 1098 / 1091 | 302 / 301 | 34 / 12 | 361 / 287 | 4.004 / 3.7192 | 9.4118 / 9.3134 |
| Standing | 180 | 268 / 264 | 1050 / 1049 | 180 / 179 | 95 / 83 | 448 / 439 | 4.9318 / 4.7192 | 9.4978 / 9.927 |
| Standing | 181 | 821 / 821 | 205 / 205 | 0 / 0 | 449 / 447 | 205 / 205 | 37.6458 / 35.5736 | 50.999 / 52.0219 |
| Leaning | 179.75 | 1902 / 1889 | 0 / 0 | 0 / 0 | 1698 / 1696 | 0 / 0 | 64.73 / 64.4452 | 61.6698 / 60.9821 |
| Leaning | 180 | 1781 / 1767 | 0 / 0 | 0 / 0 | 1636 / 1620 | 0 / 0 | 61.8704 / 62.5134 | 60.1861 / 59.5293 |
| Leaning | 181 | 1182 / 1183 | 0 / 0 | 0 / 0 | 607 / 606 | 0 / 0 | 58.9386 / 59.9346 | 56.7417 / 56.9336 |

At 180 s the thin slat brought back 543 / 522 strong head-region pixels standing. Even the best patch anywhere measured only 9.4978 / 9.927. The clear part of the head projection had a peak per-pixel luminance change of just 4.9318 / 4.7192. Leaning placed the whole head projection in the clear region. The strongest patches then measured 60.1861 / 59.5293. UNKNOWN: whether shifting the top edge alone can recover the standing view. Nothing here justifies moving the camera, following the actor or raising the light across the museum.

MEASURED from the model alone: the actual bevels of the trial boards leave a gap from 203.6788 to 295.1098 mm on the front plane, above the resting eye. The same limits held for a straight vertical section through each eye and the midpoint, with a nominal 63 mm eye separation. Rays 0.1 mm to either side of each boundary confirmed which side hits wood. The clear part of the VR view stops 64.9117 mm below the upper board. The model check reads no patrol positions or creature projections. These are central sections, not a guarantee across the width or through a moving lean.

## The grip and the room model

MEASURED: the [grip check](../../tools/lib/slat-grip.mjs) compared the same hand, moving edge and actual RGB from the two standing visits. The first offer at step 206 had the grip behind the camera, not a visible grip with zero changes. At 295 the glove had pulled 199 mm and there was no use. The 201 mm command at 296 generated one use. Displayed travel stops at 200 mm. No RGB changed inside the projected grip rectangles at these three held samples.

| Body step | Use pulses | Grip pixels tested | Changed inside | Changed in full eye |
| ---: | ---: | --- | --- | --- |
| 285 | 0 | 3182 / 3784 | 0 / 0 | 28761 / 28845 |
| 295 | 0 | 3480 / 4437 | 0 / 0 | 28761 / 28845 |
| 296 | 1 | 3440 / 4386 | 0 / 0 | 28761 / 28845 |

The [room copy](../../tools/lib/slat-live.mjs) omits north board 10 and replaces board 9 and its batten with raised strips 48 and 34 mm high. The [separate source proposal](../../tools/lib/slat-source.py) reproduces those boxes without modifying the generator. Its dry check gives H14 117 plank calls instead of 118 and keeps the numbering of the remaining wood. Nine other crate runs were unchanged. This is neither a bake nor an installation.

## The outside and the floor

MEASURED: the [exterior walk](../../tools/lib/slat-outside.mjs) stops at three views with the flashlight off, turns the light on, then returns to the same views in reverse order. The hands, commands, positions and state match across room versions. The paired light settings share eye poses, not game times. No entry, patrol change or hand action is used to stage the comparison.

The [floor check](../../tools/lib/slat-floor.mjs) counts any RGB change between room versions at each time. Board counts refer to the projected front at heights 1.59–1.92 m. The floor strip spans z 37.75–38.08 m and the strip nearest the wood spans 38.08–38.195 m. Both use x 15.49–16.91 m. They are projected regions, not a surface identification buffer. A dash is outside the view, not a measured zero. Peak is the largest absolute single-channel difference anywhere in an eye.

| Step | Light | Pitch (°) | Front changed | Board zone changed | Floor tested | Floor changed | At foot tested | At foot changed | Peak |
| ---: | --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| 551 | Off | -12.0 | 6398 / 6396 | 6395 / 6395 | 4615 / 4615 | 0 / 0 | 1303 / 1303 | 0 / 0 | 18 / 16 |
| 671 | Off | -50.0 | 0 / 0 | — / — | 8798 / 8798 | 0 / 0 | 2462 / 2464 | 0 / 0 | 0 / 0 |
| 791 | Off | -60.0 | 0 / 0 | — / — | 21215 / 21214 | 0 / 0 | 6028 / 6029 | 0 / 0 | 0 / 0 |
| 822 | On | -60.0 | 0 / 0 | — / — | 21215 / 21214 | 0 / 0 | 6028 / 6029 | 0 / 0 | 0 / 0 |
| 942 | On | -50.0 | 0 / 0 | — / — | 8798 / 8798 | 0 / 0 | 2462 / 2464 | 0 / 0 | 0 / 0 |
| 1062 | On | -12.0 | 6633 / 6625 | 6500 / 6498 | 4615 / 4615 | 0 / 0 | 1303 / 1303 | 0 / 0 | 101 / 101 |

MEASURED: 0 of 138,510 floor samples and 0 of 39,178 samples at the foot of the crate changed across the six stereo pairs. Looking down at either distance gave identical pictures between models. At the widest lit view, 31 / 20 changed pixels were outside the projected front. The flashlight affected the front in both eyes at every pose in both versions. Both models use the original baked light. UNKNOWN: the shadow after a new bake. Do not use this comparison to approve a new shadow.

## Turning inside the scaffold

MEASURED: on seed 24 the player walked in from the office and slid the sheet with the left hand. The [tracked turn](../../tools/lib/scaffold-scan.mjs) sampled the 120-step turn at 12 poses. Both recordings agree at 109 common packets on the patrol, hiding state, rule time and controls other than the tracked look. Head yaw changed by 61 degrees left. The opening stayed fixed. This tests a view, not the speed or comfort of the turn.

The [local geometry check](../../tools/lib/scaffold-field.mjs) considers front faces below the lower bound of the walking head. It measures the VR opening separately from the nearest local cloth, board or steel hit. A ray can hit both the black shell and cloth. Do not add those columns. The remaining local hits not shown in the cloth and steel columns are boards.

| Time (s) | Head pixels projected | Clear | Edge | Black | Cloth | Steel | Contrast blocks | Origins passing | Both pass |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 57 | 451 / 448 | 451 / 448 | 0 / 0 | 0 / 0 | 451 / 448 | 0 / 0 | 5 / 0 | 0 / 0 | no |
| 58 | 348 / 343 | 348 / 343 | 0 / 0 | 0 / 0 | 348 / 343 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| 59 | 286 / 290 | 286 / 290 | 0 / 0 | 0 / 0 | 286 / 290 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| 60 | 324 / 326 | 181 / 326 | 143 / 0 | 0 / 0 | 319 / 326 | 5 / 0 | 0 / 0 | 0 / 0 | no |
| 61 | 413 / 408 | 0 / 0 | 0 / 0 | 413 / 408 | 66 / 91 | 204 / 213 | 0 / 0 | 0 / 0 | no |
| 62 | 627 / 628 | 0 / 0 | 0 / 0 | 627 / 628 | 249 / 175 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| 63 | 1133 / 1148 | 0 / 0 | 0 / 0 | 1133 / 1148 | 771 / 637 | 13 / 0 | 0 / 0 | 0 / 0 | no |
| 63.5 | 1662 / 1675 | 0 / 0 | 0 / 0 | 1662 / 1675 | 1259 / 1160 | 152 / 45 | 0 / 0 | 0 / 0 | no |
| 64 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| 65 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| 66 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |

MEASURED: simultaneous passes at these sampled times: none. At 57–59 s all projected head rays crossed the clear part of the shell but met cloth. At 63.5 s, the closest sample, the original forward view had no head in frame. Turning put 1,662 / 1,675 projected positions in frame, all in the opaque part of the shell. Turning alone does not solve either obstruction. This is not the other scaffold patrol on seed 21.

## Reproduction record

[Replay instructions](../../FLOWS.md#replay-the-crate-slat-and-the-scaffold-turn). MEASURED in Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), with two 640 × 640 emulated eyes. No physical Quest timing or signed-out loading result. Sound output off. The following counts cover the five new visits only, not the saved controls or the separate movement check.

| Visit | Seed | Packets | Body steps | Rule calls | Stereo samples | Requests | Room |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Crate | 29 | 219 | 11205 | 747 | 18 | 123 | Thin slat |
| Lean | 29 | 224 | 11205 | 747 | 12 | 123 | Thin slat |
| Look | 24 | 119 | 3975 | 265 | 14 | 123 | Original |
| Outside | 29 | 30 | 1062 | 71 | 6 | 123 | Original |
| Outside trial | 29 | 30 | 1062 | 71 | 6 | 123 | Thin slat |

MEASURED: 622 packets, 28,509 body steps, 1,901 callbacks, 56 stereo samples, 615 requests. No page errors, failed or blocked requests, interruption or stop. The separate game client moved from the office to x 13.672, z 37.997 in sculpture. Image e86402f7aff95f4ed9d4963ee94df968eb112c5546e382ce1a0690a4a1aa2e33. That walk is not a fixed-step comparison.

| Visit | Controller input hash | Compressed visit hash |
| --- | --- | --- |
| Crate | 7fef0dd0c4f589c35247c0f63a7adf4af57f9840b19407fa3bd0f1132b4e1659 | 25a7e767421e8e88971841417beaf0eda04ea6c39e7c5abd98dea9e8aea6d4fd |
| Lean | eedf8406fda9da5b298519d3dd666c83358345f902e58d1ed81b25efd2eebadc | 8dce63e025f7f11822dd712ecfeb51d59ec6edf1cc7738e5df9856ca71d68680 |
| Look | 9958464c3a1d91e14a8dd1b8f97f19afb7a81642f54d5fc2196af8343387021a | 0ccf7837399011b17d1cdd0c8e9c85f252e7dcbbd78cfdb3110033d643a8988b |
| Outside | fdeb03f40b4e5cb87050df84960101776965a34f17c4a3463dfa5bd6a3d754f2 | fd5c9f3d0b940884c00c553a195e863403295d4f4ab5bbe5b3ab21e9fe7987b1 |
| Outside trial | fdeb03f40b4e5cb87050df84960101776965a34f17c4a3463dfa5bd6a3d754f2 | a6991af6af0273782b997cda654385ffdbd12735f1407523e320e86fdd0cbc1b |

- Game 5f2dfc410eb895698785cab0af681222b18d7a36, tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86, previous records af6e7736ab09158b82b7ff49d04d5538bfbabbba. Compiled script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212.
- Original package 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20, trial package 2f2c22a059eb03ea42d63840ceb4ec349f4047d4d360415e1b226daa98ad8cf6. Original model c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837, copy 55bcfe6bc341b2dbabb6f3859715bc76a1fdc6a7d9e68d68c88029f9129bb56c. Source proposal script daeda7ded180b5c6502e0cd4d3c3431222609e1d0b47fe652574bc0be92d27a0.
- Paired drawings b20e4ab3b80f095f56a9976149ad3d5202dae356d80f4944d2dd4a3063c79801. Luminance beb8ee4a99623026ecfdb3cd7b3a3cb80ab2a3e9ebd2a25da847e1d2fed391b4. Shell 7d06c5fa4e786c52d25c1516b8c5eeab61231948647a3824eabdcd9c184d071d. Exterior 917e4c7dbda76d2dfe28ce40ba2d402b2a1d7fe512212f30b83c38e24631d1e0. Turn b0e32317c80bae5d2ff12c04697772a650bd5b259b47f8296ea3415fcdeb06ae.
- [Picture recipe](../../tools/lib/slat-stills.mjs). Record for the twelve rows and four JPGs 90a57903055198e33eb42c2420525e7d19fb864e6805a3c35435b14fa9e6bb76. All checks run on native game drawings before JPEG compression.

## Next playable step

[R602](../REQUESTS.md#L1203). In one isolated H14 trial only, align the top of the clear VR opening with the underside of the board above the thin slat. Use the fixed height from the wood section (295.1098 mm above the resting eye on the front plane), not the position of the creature. Keep the soft edge and the original dimming. No head-following mask, actor detection, added glow or global light change. First repeat the standing seed 29 walk at 179.75 and 180 s. If it still fails, retain the result and move to a different unfinished gameplay item instead of cycling through heights. If it helps, check the lean, the whole approach and departure, grip, prompts, permitted movement, other hiding places and desktop before considering installation. Keep the scaffold independent. Do not bake or install this room from the experiment.
