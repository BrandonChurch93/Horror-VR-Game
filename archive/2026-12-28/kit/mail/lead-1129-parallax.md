# R664: looking back at the Statue in Antiquities

Dec 24, 7:52:57 AM MT. MEASURED in the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/d97697293451c16bdeada28d222782673ca4d8fb) with an emulated Quest 3 on one managed T4. Facing away, neither eye showed a change from the Statue in any of 26 chase samples. After a player turn on the same path, the Statue changed pixels in both eyes in all 26. Looking in the right direction does not solve everything. The Statue walks through part of the tomb roof, hiding most of its head.

This is a test of the rough playable night. No changes to the client, controls, art, chase, light, sound, difficulty or deployment. UNKNOWN: recognition, comfort and speed in a physical headset. There is no new score or phase approval.

## Same chase, different direction

Run the [four controller programs](../../tools/lib/parallax-live.mjs) from the first title. The input through the repaired case is byte-for-byte the same as in the [earlier night](lead-1127-daybreak.md). The player stays still and turns, or uses the other stick to keep walking the same path while looking across it. Never turn the game camera toward the enemy automatically. All 12 corresponding opening pictures and lens records at 41073, 41103 and 41149 matched.

MEASURED: the table counts pairs of 640 × 640 eyes, strictly after the hunt event and before contact, not seconds of warning. For each count the condition must hold in both eyes. The first and last samples are the first step after the hunt and the final free step. There was no advance change from removing the Statue in either eye in any of the original 26 chase pairs. Its displayed position at eye height lay outside both horizontal views. The turned tests put it inside both horizontal views on all 26.

| Controller choice | Hunt step | Last free step | Pairs | Original change | Turned change above 3 | Head projected | Head change above 3 | Night report |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Turn at the case | 41985 | 42090 | 8 | 0 | 8 | 8 | 5 | 5:50 AM |
| Sneak past the head | 41730 | 41775 | 4 | 0 | 4 | 4 | 4 | 5:48 AM |
| Cross the tomb | 41805 | 41925 | 5 | 0 | 5 | 4 | 4 | 5:49 AM |
| Stop short | 42840 | 42960 | 9 | 0 | 9 | 8 | 8 | 5:58 AM |

A change above 3 means that at least one pixel changed by more than three levels in the mean of its RGB channels when removing the actor. The head region uses the projected ellipsoid; the mesh counts below use real skin triangles. No part of this counting rule is a threshold for noticing a monster. The final free samples of the tomb and short-stop runs contain a large part of the body but the head projection has already left both eye images.

MEASURED: [path check](../../tools/lib/parallax-check.mjs) and the two browser logs agree on the order and timing of the hunts and catches. The greatest guard position difference was 8.764550329942722e-8 m on the diagonal sneak, zero on the other three paths. No difference in the Statue's displayed root at the paired images. Each visit ended with the Statue catching the guard after three of three fixes and a fresh trigger starting Night 2, seed 1181, checked at 0 and 15. The [previous controls](lead-1127-daybreak.md) still show above-three changes on 7/8 aisle-turn and 6/10 Listener sprint pairs. The winged-bull route still shows dawn at 43186. These are rechecked recordings, not three additional new visits.

## What the roof hides

MEASURED: at each of 36 stopped poses we compared the live frame with the actor removed, then compared two more frames with the scenery omitted, first retaining the actor, then removing it. The live frame returned unchanged. Removing scenery changes the background as well as obstruction. To isolate the blocker, [separately project the room](../../tools/lib/parallax-depth.mjs) and compare depths at each pixel centre using 6,536 room triangles. This model excludes transparent glass and dynamic objects. It is not the GPU depth buffer.

| Position | Step | Projected head mesh L / R | Clear of fixed surfaces L / R | Live change above 3 within head mesh L / R |
| --- | ---: | ---: | ---: | ---: |
| Turn at the case | 42016 | 349 / 354 | 14 / 14 | 0 / 0 |
| Turn at the case | 42061 | 1317 / 1323 | 1317 / 1323 | 1051 / 983 |
| Sneak past the head | 41731 | 587 / 587 | 504 / 137 | 388 / 147 |
| Cross the tomb | 41911 | 3887 / 3915 | 304 / 305 | 116 / 118 |
| Stop short | 42946 | 3827 / 3827 | 3827 / 3827 | 2061 / 2013 |

At 42016 only 14 head pixels per eye cleared the roof in the depth model. The actual game had 16 changed pixels within the head mesh per eye, including two per eye the model classified as blocked. None exceeded three levels. The silhouette of the rest of the figure still changed thousands of pixels. At 42061, three quarters of a second later, the whole projected head mesh cleared the roof. At 41911 the model and live images differ by 15 and 17 pixels where the roof overlaps the head. Keep those discrepancies. On the quiet approach the colossal head occludes the body, and the tomb wall labelled tomb5 initially blocks the other entrance. Do not brighten the whole room to try to see through a wall.

## Where the head crosses the roof

MEASURED: [the geometry replay](../../tools/lib/parallax-clearance.mjs) reconstructed the installed animated mesh at 60 steps per second. It checked all 389 vertices against the skinning calculation and rebuilt 436 triangles at each of 645 free steps. Bone poses, head centres and height ranges matched the 36 recorded samples. Head edges must strictly cross a triangle interior, with the intersection confirmed by a ray from each end. An edge touching the plane is not such a witness.

| Route | Steps checked | Any head edge crossing | Through bottom and top | Chase steps through both | Highest excess over underside | Least torso clearance |
| --- | ---: | --- | --- | ---: | ---: | ---: |
| Turn at the case | 150 | 41973–42052 | 41981–42049 | 64 | 39.6 cm | 5.6 cm |
| Sneak past the head | 117 | None | None | 0 | Outside | Outside |
| Cross the tomb | 228 | 41866–41925 | 41868–41925 | 58 | 37.5 cm | 5.7 cm |
| Stop short | 150 | None | None | 0 | Outside | Outside |

For a second test, clip every skin triangle to each downward-facing roof triangle in plan, retaining height at boundary crossings. Use the actual lower course at 2.60 m and lip at 2.72 m. The roof top is 2.88 m. All eight body pieces are included. Only the head violates the clearance bound. The highest excess was 39.6 cm at step 41985 and 37.5 cm at 41881. This measures the crown above the underside, not a prescribed amount of joint movement. No part passed under this roof on the other two sampled approaches. There is no result here for unsampled routes, intervals between steps, the catch motion or the future final mesh.

## Pictures

- [1342: facing the glass case, then looking right](../../deliver/Horror%20VR%20Game%20-%201342%20-%20Statue%20stand-in%20on%20the%20same%20step%20looking%20ahead%20and%20right%20in%20emulated%20VR%20-%201280x1400.jpg). Two live views at 42946. The first is the original R662 recording. The second is the R663 client with the changed inputs. R663 changed the VR title, not the night. At the same step the turned Statue image changes 22,674 and 22,011 pixels above three in the two eyes.
- [1343: under the tomb roof and emerging into the aisle](../../deliver/Horror%20VR%20Game%20-%201343%20-%20Statue%20stand-in%20under%20the%20tomb%20roof%20and%20emerging%20into%20the%20aisle%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 42016, 42061 and 42076. The head is almost lost in the first row. The last row is one second later.
- [1344: around the colossal head](../../deliver/Horror%20VR%20Game%20-%201344%20-%20Statue%20stand-in%20rounding%20the%20colossal%20head%20after%20the%20quiet%20approach%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 41731, 41746 and 41775. The initial glimpse is narrow. The last row is the last stride before the catch.

MEASURED: [picture utility](../../tools/lib/parallax-stills.mjs), normal exposure, whole live eye images, 1:1 with a separate caption strip. Reconstructed and checked eight source pairs, all three JPGs and the detached transport copies. The first draft of 1342 named the nearby hiding prompt instead of the glass case. Only the corrected caption was delivered. Picture record 920649d468a3c02057745e8d9cc7c5733e950d53bfb098dcf9809bce65cf77d6. Preview 06 is the same older silent 26-second night, not these visits. It has flashes at 13–14.5 s.

## Replay and checks

Use the [player guide](../../FLOWS.md#watching-the-statue-after-the-case-repair) for the no-recording commands. The source-only view with no output tree or built site returned the same four crossing reports, sample identities and 645-step clearance result. The acceptance command correctly rejects the current animation at the hold head. Changing any one of the four path hashes or the room identity is also rejected. A failure here means the game needs the pose fix, not that a missing recording prevented the test.

The following additional commands require the existing local evidence under `out/work`. Use the recorded revisions and packages. Do not repeat the cloud submission or stop. The two original program documents still match their seals.

```sh
node tools/lib/parallax-live.mjs
node tools/lib/parallax-run.mjs check out/work
node tools/lib/parallax-run.mjs verify out/work
node tools/lib/parallax-eyes.mjs read
node tools/lib/parallax-depth.mjs read
node tools/lib/parallax-clearance.mjs read
node tools/lib/parallax-clearance.mjs bound
node tools/lib/parallax-guards.mjs
node tools/lib/parallax-stills.mjs read
```

MEASURED: the separate software tomb run checked 1,273 game records through contact, caught the Statue position shifted by 1 cm in a negative test, and covered the report and fresh start. The independent software state comparison is not a comparison of its images against NVIDIA images.

## Managed GPU

MEASURED: one probe and four visits, 5,539 input packets, 176,391 summed end counters, 11,764 callbacks, 89 sampled pairs, 357 frame records including 130 copies, 53 camera exposures. The counter sum is not a rendered-frame count. 0 replay mismatches, no reported GL error or context loss. 232 returned files, 39,138,155 logical bytes, 196 unique payloads. Reused 11 byte-identical earlier images. The probe verified WebGL2 and readback inside Chromium before the longer runs.

| Record | Value |
| --- | --- |
| Game and owner | d97697293451c16bdeada28d222782673ca4d8fb, 4dbfbebb8a2a133ca26136e0f92028242acda434 |
| Installed tree | 89e4839c5564bc7eb57c906081a4616e589b96b1 |
| Client manifest | 5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9 |
| Stage | b46ce139b790c6b7912552d9fad31c4b10866be3c0572d21a7f27fbcdcf612ad |
| Programs | ef076cc974ccccbc44b6025203049b747872da5eeeb6c4d73adf0a115daad24f |
| Application | ap-m4eq0pPw6NVNQy7xO53b3U |
| Call | fc-01MAM7F1E8W4VP5RN51D40QFYF |
| Volume | horror-vr-parallax-511 |
| Receipt path | /d97697293451c16bdeada28d222782673ca4d8fb/receipt.json |
| Browser | 140.0.7339.16 |
| Renderer | ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) |
| GL probe | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | adef82e1993b495cdb4e55e966aca0374f4de031003bcb8e78792be254a1719d |
| Software verification | 9e48fc08a602d6273433581c914a52717ab43b9cec09c7227f47af2eb0720ce7 |
| Paired observations | 9b44ae8d514919ee8c8d67efc969f90639268b91592096c3ca98c8c895333af8 |
| Depth replay | c221f4fcd56600c54711272fc5b199cf9e8bd654af5f44280807d0da8874e3d3 |
| Roof crossings | 7a99f0eacfe47e92acaabc2db41dcba8d733d7d9fedd0fe72ffc2655589f851d |
| Signed clearance line | 50836679130e67e5f85a84b2763f26cd273dd5b13057f023906214f081ba5df6 |
| Independent eye recount | 2dc48de7e711e278f0460dfa479531bba21479995930360979e067a586578082 |

The volume receipt names each file relative to its folder, with byte count and SHA-256. Local copy: `out/work/parallax511-cloud/receipt.json`. MEASURED: the service confirmed the stop of ap-m4eq0pPw6NVNQy7xO53b3U at Dec 24 07:39:45 AM MT. No public endpoint or new release. No personal machine used.

## Keeping the evidence

MEASURED: read back all 62 packed objects, all 20 inactive split indexes and 50 detached image copies. The storage records in `out/work` are `packdocs511.json` (1f87400b7c2222661f5745230699904804d445c18b947d7277975ab18792504c), `split511/list.json` (f980153720eb1392235299e425cc4d2746a3df60ac4dabd358ccf701dc735589) and `proofpack511.json.gz` (4c50fe23e4a852c63f31d9d0ef43ea430046b22e71a4c3840a87d745096c542c). Keep the recovery tools and every historical receipt. Never edit a shared inode. Recover a separate file first. This did not change an earlier delivery or a Git ref.

## Next playable step

R665: make the Statue duck under the low tomb roof in Antiquities and uncurl as it emerges. Change the animated pose, not where its feet travel, its size, the roof, the light or the rules. Start before the leading edge and clear the lip on the way out. Use a smooth, threatening bend from the hips, shoulders and neck rather than a scale change or a snap. Run the free-standing clearance test on all four approaches, with an unchanged approach outside the tomb. Check turning, both directions, standing still, freezing in the beam, release, the transition into the catch and a fresh night. Compare the same player views in both eyes on the managed GPU, including the weak approach, not just the lunge. Keep player gaze free and stick travel intact.
