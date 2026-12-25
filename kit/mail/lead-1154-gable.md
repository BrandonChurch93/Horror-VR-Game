# The Statue at the locked box

Dec 25, 2:49:42 AM MT. Job 536, lead 1154, R689. MEASURED in software Quest 3 emulation. The Statue came into view sooner in both eyes, but its head crossed the oak and pulled back before the close-up. I kept the test and left the playable game unchanged. This was a test of the stand-in, not a new creature, release or quality pass.

## The approach

The guard has just pressed Enter on the Armour hall keypad and looked at the tablet again. At 117.5 seconds the Statue arrives from behind. The guard is looking slightly down at the front of the locked sentry box. In the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98) the lunge swings the Statue into position behind that wood. Neither eye sees it at 0.20 seconds. The later close-up still comes through. The player is outside, not hidden.

I kept the guard, tracking, lenses, catch at step 7051, flicker and cut fixed. Only the Statue's presentation moved. I [replayed the walk](../../tools/lib/gable-track.mjs), matched the measured head, feet and neck at seven poses, then [checked the skin](../../tools/lib/gable-shell.mjs) at 337 quarter-tick samples against the 14 nondegenerate triangles of the [actual oak](../../tools/lib/crossing-cover.mjs). A tick here is 1/60 second after contact. The tests check triangle contact at samples, not continuous clearance or the look of a finished sculpt.

| [Path](../../tools/lib/gable-source.mjs) | Largest travel in one tick, head / hands (m) | Result |
| --- | --- | --- |
| Original | 0.433458 / 0.360515 / 0.368442 | The head crosses wood at 10.5–19.25 and 31.5–84. |
| A, outer corner | 0.447823 / 0.451813 / 0.541870 | Faster than the original on all three measures. |
| B, earlier turn | 0.547950 / 0.529136 / 0.577394 | A hand hits wood at 5.5–5.75, an arm at 6.75–7. |
| C, head-led arc | 0.251477 / 0.252382 / 0.311028 | Hands and legs clear. The rear of the head crosses wood at 32, the body at 36 and the arms at 38.5. |

In C, both eyes fit the whole head from 11.5 to 27. At 32 the head runs off the edges, then recedes until the whole head fits again at 37.25–39. The rig has returned to the original pose by 41. The visible pullback and the wood intersection both count against the change. Preserving a late pose that already crosses wood does not fix the collision. I stopped at three paths.

## What each eye saw

MEASURED: at 12 and 22 the box stopped all 36,274 original head rays across both eyes. Removing the Statue changed no pixel there. In C, no wood was in front of the projected head at 12, 15, 22 or 25. The [eye check](../../tools/lib/gable-vision.mjs) matched 12 nonblack browser poses against the separate motion calculation. It compared the live frame with an otherwise identical draw without the Statue. Only the head region that faces the eye ahead of other body parts is counted here.

| Tick | Beam | Head area, left / right (pixels) | Strong difference, left / right | Whole in both eyes |
| --- | --- | ---: | ---: | --- |
| 12 | off | 75,861 / 74,519 | 74,334 / 73,217 | yes |
| 15 | on | 91,605 / 89,208 | 90,958 / 88,226 | yes |
| 22 | off | 143,438 / 137,496 | 139,491 / 134,050 | yes |
| 25 | on | 166,111 / 158,089 | 164,930 / 156,969 | yes |
| 32 | on | 232,253 / 276,865 | 231,392 / 276,318 | no |
| 38 | off | 171,750 / 168,366 | 167,064 / 163,725 | yes |
| 42 | on | 177,994 / 178,957 | 176,704 / 177,832 | no |
| 84 | on | 314,220 / 306,173 | 312,675 / 305,031 | no |

Strong means the absolute change in the sum of the three colour channels exceeded 9. Across the first four rows, 936,321 of 936,327 head pixels changed and 922,175 met that test. A front surface can be visible even when the back intersects the box. Pixel counts do not establish that a player recognizes the face in the dark. The stand-in has none of the final eyes or teeth.

## When the guard looks up

MEASURED geometry, not additional headset recordings. I [varied the tracked view](../../tools/lib/gable-angle.mjs) across seven yaw angles, seven pitches and five depth offsets at ticks 0–41. In 11 of 245 combinations, C brought a skin triangle closer to an eye than 50 mm when the original did not. These were 32 of 10,290 pose comparisons. Distance is a warning, not a count of clipped pixels.

I separately projected the skin with and without the near plane at four selected poses. The table counts lost samples in a 640 × 640 eye image. It is not a projection of the entire grid. The first row matches the recording. The level look at the same instant is enough to reject this path for a player who turns.

| Yaw / pitch (degrees) | Tick | Original lost, left / right | Trial lost, left / right |
| --- | ---: | ---: | ---: |
| 0 / -25 | 32 | 0 / 0 | 0 / 0 |
| 30 / 30 | 10 | 0 / 0 | 5,910 / 123,419 |
| 0 / 0 | 32 | 0 / 0 | 82 / 226,331 |
| 0 / 15 | 32 | 0 / 0 | 30,610 / 275,912 |

## Four visits

MEASURED: the [paired test](../../tools/lib/gable-pair.mjs) used the same four seed 9 routes from the title. It compared the same inputs and state up to contact or the end of the free run. All three catches still cut to black at tick 85. The extra tablet check and the tablet-down run remained different outcomes.

| Route | End | Step | Seconds | Stereo views | Protected views / layers |
| --- | --- | ---: | ---: | ---: | ---: |
| Quiet approach | Statue catch | 5656 | 94.25 | 15 | 15 / 62 |
| First sprint | Statue catch | 6721 | 112 | 18 | 18 / 78 |
| Tablet down | free outside | 7261 | 121 | 22 | 22 / 120 |
| Second look | Statue catch | 7051 | 117.5 | 20 | 11 / 54 |

There were 1,116 trial packets, 1,090 through contact or the free endpoint. Across 75 stereo views and 350 layers, all 314 protected layers in 66 views matched byte for byte. Of 70 matched views, four allowed a changed approach at ticks 1, 6, 12 and 22 of the last catch. The other five trial views sample ticks 9, 15, 25, 32 and 38 of that catch. The main draw counts stayed fixed. The offscreen count at 6 went from 21 to 18. The extra frame at 38 retained 4/60 seconds of stationary hand history at 42, without a velocity or position change. Ticks 42, 84 and 85 retained the original picture.

The [recording code](../../tools/lib/gable-run.mjs) stores a reference only after comparing the complete bytes. It checks the original capture again on read. The [negative tests](../../tools/lib/gable-guards.mjs) rejected 24 altered recordings or observations, including one changed pixel in each comparison eye, a missing frame, moved tracking, an unlocked box, changed pursuit, an altered escape and a late cut.

## Pictures

Both 640 × 640 eye images are shown in full, left then right. No exposure lift or simulated light. Captions are outside the eyes.

- [1429: Facing the box](../../deliver/Horror%20VR%20Game%20-%201429%20-%20Statue%20stand-in%20behind%20the%20oak%20and%20in%20front%20of%20it%20in%20the%20VR%20trial%20-%201280x2100.jpg). Installed at 12, test at 12 and 15. The dark second row is the same instant and tracking as the first.
- [1430: The flicker](../../deliver/Horror%20VR%20Game%20-%201430%20-%20Statue%20stand-in%20approaching%20the%20guard%20through%20the%20flicker%20in%20the%20VR%20trial%20-%201280x2100.jpg). Test at 22, 25 and 32. The pale head grows past the image edges.
- [1431: The last turn](../../deliver/Horror%20VR%20Game%20-%201431%20-%20Statue%20stand-in%20at%20the%20last%20turn%20and%20the%20unchanged%20close-up%20in%20emulated%20VR%20-%201280x2100.jpg). Test at 38, 42 and 84. The head pulls away before the unchanged close-up.

## Repeat the check

Use a full checkout with history and [the four original visits](lead-1153-crossing.md#repeat-the-check) on the same browser and renderer. The test package can be rebuilt from the unchanged game source and the QA modules. The [builder](../../tools/lib/gable-build.mjs) supplies the isolated change to Vite in memory. No checkout of the rejected commit is needed. Use the disk and job guards, one browser at a time. Choose unused output paths before making a new recording or picture set.

```sh
old=out/work/crossing535
d=out/work/gable536
p=out/work/proof446
node tools/lib/gable-build.mjs
node tools/lib/gable-track.mjs "$old"
for path in A B C; do node tools/lib/gable-shell.mjs "$old" "$path"; done
node tools/lib/gable-angle.mjs "$old"
# Only for a fresh recording, with an unused d:
# node tools/lib/gable-run.mjs run "$d" . "$old"
node tools/lib/gable-run.mjs read "$d" . "$old"
node tools/lib/gable-pair.mjs "$d" "$old"
node tools/lib/gable-vision.mjs "$d" "$old"
node tools/lib/gable-guards.mjs "$d" "$old"
# Use write once for a new picture set in an unused p.
node tools/lib/gable-stills.mjs read "$d" "$p" "$old"
```

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Separate Playwright title-to-office start with flashlight on: 12:05 AM 124 replies 1280 720. No headset speed, comfort or performance claim. No deployment. SHA-256 receipts except Git identifiers:

- Installed game 4a128e21253be3205c42fae4946b4c9348798b98, package b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Original recording 69a82a316006e3a24405aeb5692823839d35d140b7359347666d437c1d87f054. Local trial 2147ab34d1d23caf728389d2211121b224ebda68, tree db10ce2be0f10aa968af9ca447c0b113bafcedd2. Isolated build and in-memory reconstruction agreed on all 135 files, including 133 unchanged non-code files. Package c8b14e4dfa69e34ef81add7ea4bf732b66c3ae2251ddfec4d5371f99994f7287.
- [Four visits](../../tools/lib/gable-run.mjs) 0733753c9d14fc36f049ca6dfedca48b08ef45b59e722ad3134bc4093385a981, 2,877,019 stored bytes in addition to the original. Pairs 040e50fc39a5b09f6e5ac682bd8df327e024539b1748eb3a11858d5b019eb0a4. Geometry 883c03e58c86c28217306732f7640996ec7a5298f528a95b46f3020f9fc9dfa6. Angle test 4e42b3e1bb5bfedcf462a144039a843cfd347d0331cb6045f053e18bad11c174. Eye test 7f2c611ff79819294bf558995d2793db31685c692508178243c1c912792ed7ee. Negative tests f610b9c740abde9050c3c3b4447ad4adbb569df1cda9069e8733877e5faae746. [Picture index](../../tools/lib/gable-stills.mjs) 7e5bb08d229701df873a6ccd00c56e2d6634eb91d58b133633f5d430f81fb1b9.

## The next run

R690: Continue the tablet-down escape on seed 9 from step 7261 at 121 s. The motion sensor is fixed and the guard is outside the padlocked sentry box. Use the sticks to reach an available hiding spot and try the grip by hand. Compare a sprint with a quieter approach, keeping a catch if one happens. Verify the original route first, then record what reaches both eyes and the next alert or pursuit. No teleport, unlocked box, free escape or change to the rules.

Keep this catch as a regression case for the full-size character. The [original controls](lead-1153-crossing.md#one-more-look) and [manual route](../../FLOWS.md#facing-the-padlocked-sentry-box) remain in force.
