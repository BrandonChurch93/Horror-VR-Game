# The Lamplighter starts the next night with its head straight

Dec 19, 2026 · Lead 973 · Rough Phase 5 · [R474](../REQUESTS.md#L939) · [How to repeat the checks](../../FLOWS.md#confirming-the-lamplighter-change)

## Decision

MEASURED: accepted the [two neck resets](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ceff8245f9ae6f742ca51ae2826178b2b4c02ca8). After a loss, the Lamplighter used to carry the last twist of its head into the next patrol. In the Loading dock that tilted the bulb and moved its light across the floor. The second night now matches a fresh start with the same seed. The catch itself plays as before.

The [one-line change](../../src/creatures/standins.js#L414) clears Z on the middle neck joint and Y on the last one. The lunge writes those two angles but the walk does not. No change to the lens, lighting settings, jaw, stalking motion, player controls, simulated rules, sound or timing. The two-parent merge has tree `897623650a54bc4a68905a2ae4477658084ea189`. Its first parent is [records 295](https://github.com/BrandonChurch93/Horror-VR-Game/commit/fc626e0c5c29cb4ebd71b50dc3007e944ec0e3c1), its second the isolated Night 202 commit. Both descend directly from `e1db57be943109a29bb7d0a9dcb4b63ab73f2580`. Only the tested line differs from the first parent. Both project gates passed.

## Reading the pictures

- [811 · The same second night before and after the fix](../../deliver/Horror%20VR%20Game%20-%20811%20-%20Lamplighter%20on%20the%20second%20night%20before%20and%20after%20the%20neck%20reset%20-%201280x1984.jpg). The top is the new full view, with the guard's flashlight off. In both pairs, left is the old release and right is the new one. Compare the stalk against the chest in the bottom pair. The same part of the original frame is enlarged twice on each side. Both guards have already lost one night. Neither column is the fresh-start control used in [808 and 809](lead-972-lamp.md#what-the-guard-sees).
- [812 · Two runs in emulated VR](../../deliver/Horror%20VR%20Game%20-%20812%20-%20Standing%20approach%20and%20a%20separate%20crouching%20catch%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). The top pair is a standing walk, 15 body steps before the loss. The other pairs are a different run with a sprint, stop and crouch. They show the lunge two steps into the catch and full reach at +27. Left and right are the two eyes, not two builds. The bright oval head, rectangular mouth and block limbs are placeholders. This is not final creature art or a trailer shot.

MEASURED: the [picture recipe](../../tools/lib/lamp-reset-pictures.mjs) produced the same two JPGs on a second pass. An independent check read all eight panels from the lossless browser records, including their location, eye, step, crop and scale. The labels are outside the pictures. I reviewed the complete JPGs, four full-width sections per picture and each at 390 pixels wide. The attached copies decode to the same RGB as the originals in `deliver/`. The compressed file bytes differ after sharing.

## A real second start

MEASURED: I re-read the four [recorded visits](lead-972-lamp.md#two-losses-and-one-fresh-start) on the two independently compiled games. On each, the guard walked from the Security office, lost to the Lamplighter on seed 11, returned to the title and pressed Enter again. The game started seed 12. A fresh page on seed 12 took the same route at the same display times. The inputs, camera, flashlight state and reports agree. I did not override either wake or put the guard in the dock for the pictures.

The old game passed 2 of 9 conditions. Its strict test failed with `Lamplighter restart differs from clean night`, not a read error. The new game passed all 9. The old turns were present in 7 hidden, 9 patrol and 90 chase samples. None carried over after the reset. The 87 catch samples agreed on both releases. All 14 pictures of the fresh game were unchanged. On the two-night page the first loss and the second lunge through black were unchanged.

| Flashlight off, step on Night 2 | Original bulb offset, pixels | Corrected offset, pixels | Changed pixels against a fresh page, before | After |
| --- | ---: | ---: | ---: | ---: |
| 3,000 · before waking | Not drawn | Not drawn | 0 | 0 |
| 3,001 · wake | 2.928084 | 0 | 65,295 | 0 |
| 3,061 · one second later | 6.090154 | 0 | 135,785 | 0 |
| 3,346 · approach in 811 | 13.432586 | 0 | 123,009 | 0 |
| 3,361 · chase | 20.273058 | 0 | 51,780 | 0 |
| 3,375 · close in 811 | 34.350093 | 0 | 16,893 | 0 |

At the last sample the skull centre had moved only 1.186807 pixels. The old bulb was 75.997383 mm out of place and the light direction differed by 3.470863 degrees. All three differences are zero in the corrected game. A changed pixel count includes changes on the floor and walls. It is not a measure of how much of the enemy is visible. Beam texture and dust depend on the page's opening seed, so only compare lit screens between releases with matching opening seeds.

## Standing and crouching

MEASURED: six new seed 7 plays of Night 202, against six Night 201 controls. The browser received 736 successful local replies in the new plays. All 25 pairs of full-size pictures matched exactly, as did the input, submitted pose and outcome records. Each run ended in a Lamplighter loss at 56.5 seconds. The same report appeared at the title at +180: “Night 1: The Lamplighter caught you at 12:28 AM, with 0 of 3 faults fixed.” The flat runs sampled black at +84 and stereo at +85. These are the sampled steps, not proof that the cut moved.

| View | Standing pictures | Full extensions with an opening | Central gap at contact | Crouching pictures | Closest sampled head depth during catch |
| --- | ---: | ---: | ---: | ---: | ---: |
| Flat Quest graphics | 6 | 11 of 11 | 42.431 mm | 1 | 52.600 mm |
| Desktop | 6 | 11 of 11 | 42.431 mm | 3 | 52.600 mm |
| Emulated Quest 3, both eyes | 6 pairs | 12 of 12 | 42.141 mm | 3 pairs | 77.737 mm |

The [standing test](../../tools/lib/lamp-jaw-live.mjs) checks both interior and lip, not just an open joint. At contact, 422 columns in each flat view and 280 left and 273 right in stereo showed the bounded opening. The [crouch test](../../tools/lib/lamp-clear-live.mjs) found no head pixels lost to the near plane at the 6 flat Quest, 10 desktop and 20 per-eye samples during the catch. The first hit at pixel (452, 16) was still the same head triangle with and without near clipping.

**R476 stays open.** At −8 the desktop and both emulated eyes show part of the head. At −4 and −1 no head is submitted in those views. The sparse flat Quest record does not sample that approach. A camera cannot clip a surface it did not draw. This reset does not fix that gap or the retreat. No fourth approach or jaw trial. Keep the [early-opening test](lead-969-onset.md#the-first-opening) for the final rig.

## Other controls

MEASURED: all 84 visible steps of each of nine model catches matched the earlier game. This still gives one distinct motion per creature, not three. The model retained a Lamplighter turn in 12 of 14 interrupted starts before, none after. Both 28-part eye-height sweeps matched. The [Statue](lead-971-reset.md#decision) kept its corrected restart, hand reach and all 23 original screens. The current check re-read the saved sweeps, Statue visits, 4,500 simulated outcomes and five Film frames, rather than recording them again. At frames 0, 45, 123, 240 and 359 the 960 × 540 court sweep matched across render order, fresh page and releases.

I ran the production smoke test on Night 202. Live desktop play started and covered 3.97 m, the scripted player opened and Film captured a test frame. No browser errors appeared. Four different stand-in checks returned four different pictures. All ten simulator runs requesting the twelve faults finished. These were Chromium 159.0.8154.6 with SwiftShader and simulated controls. No physical headset, performance claim, sound audition, new hosted version or film render.

## Reproduction record

MEASURED: the [release guard](../../tools/lib/comfort-release.mjs) checked 130 served files per build. The table identifies the saved visits, not a requirement to reproduce the same compressed archive hash in a new browser session. Compare recorded inputs, poses and pixels for a new session.

| Input or result | Identifier |
| --- | --- |
| Night 201 | `5937b417e4769abcd874ab5172afaf8dadc2c922` |
| Night 201 served manifest | `14165de840b517131c2a48c35e746b72ca90ae973239f739d56c6f21815514e3` |
| Night 202 | `0cf0e573647b6b3b2fb67d141708b6f7a016b5af` |
| Night 202 served manifest | `ce282e7051338a0036165b38f8371af15a2b173c443376d676ac9d29c35b727a` |
| Seed 11 then 12, before | `72cb072d21d93d437e984927967014861a6213bc01b909f7c9272c4d1151d30c` |
| Seed 11 then 12, after | `c4a21cbe9a11d39375287b8868f8c61d2f970c7a356f5caa0584fe24e2a5429c` |
| Fresh 12, before | `b5964899c64f0ce8a6a9683ee86f1ae3e0b7029f759c26149ffa8884b2a412c7` |
| Fresh 12, after | `8544f1454c55c9e9205792704a227bef54197ed2ebd09685d77a0e5f5bf30dfb` |
| Original replay | `24e1cbbe6dae026f27321f1422d9c15d1663fb9234940b883a3887ba3182fab6` |
| Corrected replay | `54b79c1252006ec64677b240b63c1e43db91f5b77fb21678680e1fb16c1f89b7` |
| Individual joint reconstruction | `c4cdfc61b83b31a9ec330fac1f7a14d800cb20662bc70a9e176c070bdfb91ddc` |
| Four-visit comparison | `bbefe98af55409673ff29b2e09c90d56890f02a63e069b43113c73752ec84837` |
| Standing flat | `73d277ff2f265fb4ad9e167c0d89f670e5460ea34ed7fd0192247ec572958063` |
| Standing desktop | `2a1c9255c00a954122b7840f8a352005cfad5f771d1e19c726a5152563476d1a` |
| Standing stereo | `b0f1c80208c9f5353eb4ca4ecc7ed8650abb21001026828e21b0f0ae6e8bdd8e` |
| Crouching flat | `d164f8fab024047b9afb35c09d793a53db61a6e8d1e035be65336c2acdee881f` |
| Crouching desktop | `cdfc15cdac90519f2c88c9d9fb0f388f5fcd324d0377fd318948bcb9eeddf1b0` |
| Crouching stereo | `7a5be7d8cd9bda339b22c00ff887e97afff996d528cd70038cdbb5d98f72cd2f` |
| Picture record, 811 and 812 | `caf6d47a9e438db01a6359f94b8aa2f8d40c367bbf112036ac317d548bcd81fb` |

## Next check

STATED by Night: in its interrupted model test the Listener's neck kept a Z rotation of 0.0441 radians through 180 steps after a cut at 0.8 seconds. UNKNOWN whether a real loss carries that angle or changes a visible frame. The [walk](../../src/creatures/standins.js#L232) writes X and Y and the [lunge](../../src/creatures/standins.js#L294) also writes Z. That makes this worth testing, not grounds to edit the game.

1. Start on Night 202. The [game](../../src/game/game.js#L69) advances the seed by one. The known Listener-first seeds 4, 6 and 10 are not consecutive. Select a consecutive pair using the unchanged wake order in `sim.openNight`. Check ordinary inputs with the [Listener route](../../tools/lib/catch-routes.mjs) and [walk helper](../../tools/lib/listener-walk.mjs). Copy the plan from `script(4).plan` and change the starting seed only. Do not expand the fixed nine-catch comparison or force a wake.
2. Run through the first loss and title, release and press Enter deliberately, then compare the second night to a clean page on its seed. Match the camera, player, screen sizes, flashlight and time. Check the neck before the first rendered pose and during actual draws. Separate local ear movement from the motion of the whole head. Compare the skull, ears, jaw and actual unlit pixels.
3. Require visible evidence before asking Night for a reset. Keep the Statue and Lamplighter fixes, catch timing, reports, ordinary inputs and darkness 3. Treat the hidden ears at contact and the missing Lamplighter approach as separate issues. Physical Quest behaviour and comfort remain UNKNOWN.
