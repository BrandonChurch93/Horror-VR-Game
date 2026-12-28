# The trolley in the Service corridor

Dec 23, 3:03:13 AM MT, Mountain Time. Job 471, lead 1089. Rough museum and hand work, not a quality round.

MEASURED: the revised trolley cleared both gloves in 44 sampled poses, but two left-eye pixels on the Lamplighter fell below the visibility cutoff during its patrol. I kept the original block in the playable game. Both rooms produced the same escape and catch on the two recorded walks. The catch still starts behind the guard.

## What the player sees

- [1202 · The same squeeze, installed and trial](../../deliver/Horror%20VR%20Game%20-%201202%20-%20Original%20trolley%20and%20trial%20sheet%20under%20the%20flashlight%20in%20emulated%20VR%20-%201280x1400.jpg). The installed pale block and the trial wheeled trolley under the flashlight. The new sheet is gathered where the player takes the edge. The model is still stiff. The hand clears it rather than wrapping around it.
- [1203 · Find the edge](../../deliver/Horror%20VR%20Game%20-%201203%20-%20Missing%20the%20edge%20in%20the%20beam%20and%20taking%20it%20in%20the%20dark%20in%20the%20trolley%20trial%20-%201280x2100.jpg). Approach and missed squeeze in the beam, then the successful squeeze in a separate visit with the light off. The right hand reaches the same place in both visits. The bottom row is not a switch-off after the miss.
- [1204 · Two different departures](../../deliver/Horror%20VR%20Game%20-%201204%20-%20Lamplighter%20patrol%20and%20catch%20from%20behind%20in%20the%20trolley%20trial%20-%201280x2100.jpg). In the first walk the guard can watch the Lamplighter pass. In the second walk the guard is caught from behind. The middle and bottom rows are contact and twelve steps later on that second walk.

MEASURED: the eight original stereo draws were kept at 640 × 640 per eye, with a label outside the game. No brightness increase, crop, eye swap, replacement figure or test removal. The files are JPEGs. Their pixel comparisons were made on the original captures before JPEG conversion. The label and both eye regions were independently reassembled and compared with the saved plate, then the decoded pixels were checked again after attachment. Picture record acae4b81a9c628550e352b94e56234b2936cf3a5f84268d8cf6178bd9f7da3cd.

## Room for the hands

The original hand target is at [32.3, 0.8, 10.95]. It has not moved. The player still takes the edge within 140 mm of that point. Neither a centre distance nor an empty controller ray says where the fingers end.

MEASURED: reconstructed the skinned gloves at eleven positions on each of the four recorded approaches. The left uses the [earlier left-handed walks](lead-1079-trolley.md) and the right uses the [retries](lead-1088-right-trolley.md). The two waits repeat some poses. There are 44 observations and 18 distinct glove meshes. Checked the reconstructed index fingertip against the one drawn by the game. The fit test includes deliberate contacts and separations, then keeps the original block as a positive control.

| Shape | Trolley triangles | Observations with contact or intersection | Floor |
| --- | ---: | ---: | --- |
| Original block | 10 | 24 / 44 | On floor |
| First proposal, not installed | 402 | 20 / 44 | 3.806 mm too high |
| Revised trolley, not installed | 662 | 0 / 44 | All four wheel regions at floor level |

MEASURED: the narrowest observed glove-to-model gap was 3.856 mm. At the squeeze it was 13.246 mm on the left and 12.942 mm on the right. The sheet has a rolled edge and the wood and wheels fit inside the old bounds. The seven other meshes matched, including material names, attributes, indices and transformed vertices. These are sampled poses, not a sweep of every possible wrist angle. Touch, real-controller registration and the feel of the reach are UNKNOWN.

The piece still uses the existing plaster material. The angular folds and daylight between hand and sheet need work. The large green frame in front of the sheet is still the [temporary sign for an open hiding spot](../../src/game/things.js#L238), not a painted rail. It disappears inside. The bright grip and frame dominate the edge in the beam. Keep open and boarded nights distinguishable when replacing those markers. Do not close the gap by moving the H9 target, widening the reach or moving the player. This is a rough change, not approval of the look.

## Switching the flashlight

MEASURED: four separate title starts with the same path to H9. Only the left trigger at step 4,715 differs between lighting states. The head and right grip followed the same path. A hidden-trolley redraw matched across builds byte for byte at all eight comparisons. Restoring the trolley matched the corresponding live display. Here are the changed pixels per eye between rooms with each trolley shown.

| Step | Off, left | Off, right | On, left | On, right |
| ---: | ---: | ---: | ---: | ---: |
| 4718 | 1499 | 1171 | 11372 | 11754 |
| 4760 | 4434 | 4284 | 39210 | 39850 |
| 4781 | 48082 | 47858 | 93375 | 94472 |
| 4792 | 41560 | 41328 | 119949 | 121063 |

MEASURED: in both rooms the Lamplighter saw the lit guard at every rule check from 78.75 through 79.75 s. With the flashlight off it did not see the guard through 79.75 s. The short visits stop after the grip. They say nothing about survival after that. The two longer walks below keep the light off and the original wrist track.

## Two seconds at the start

Seed 20. Start at the title with the flashlight in the left hand. Leave the Security office at 55 or 57 s. Close the right grip 194 mm from the edge, keep holding as it comes into reach, open and take it again. The held miss never becomes a fresh squeeze. The middle of the entry is black on purpose. The hiding rule and the first displayed view are different instants.

| Run | Take | Entry begins | First hidden rule | First hidden display | Seen (s) | Hiding place known (s) | Observed through (s) |
| --- | ---: | ---: | ---: | ---: | --- | --- | ---: |
| early-retry | 4792 | 4801 | 4876 | 4878 | none | none | 100 |
| late-retry | 4912 | 4921 | 4996 | 4998 | 82.75, 83 | 83.25 | 83.75 |

MEASURED: the early guard remained unseen to the end of this sample, not necessarily to dawn. The later guard was seen during entry. The Lamplighter identified H9 at 83.25 s and caught the guard there at 83.75 s. The revised trolley changed neither result. Sound requests and the complete night updates matched the corresponding walks.

The next table counts stereo displays, then displays that have a figure-removed comparison. The final columns count pixel observations across both eyes. At a fixed time, subtract each colour channel of the picture without the Lamplighter from the same channel with it. Add those three signed differences, then take the absolute value. A value greater than nine counts as a strong pixel. Compare the same pixel before and after, not just the total. A new background can alter the signed difference even if the figure is still there. A lost strong pixel, a reduced head signal or a lost contrast pass fails the check.

| Run | Displays | Different RGB | With figure check | Lost strong | Gained strong | Signed differences changed | Strong locations with different RGB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| early-retry | 18 | 16 | 18 | 2 | 0 | 64 | 56 |
| late-retry | 28 | 20 | 23 | 0 | 6 | 407 | 1 |

## Patrol visibility

MEASURED: the strict walk test stopped with exit 1 on the early route. At 87.25 s, step 5,238, the left eye had 12,204 strong pixels in the installed game and 12,202 in the trial. The right eye stayed at 12,290. The left head still projected to 577 pixels, 557 strong. Both versions passed the same left-eye grid check with 560 blocks and a mean of 30.5. The loss is low in the figure and outside the head. The separate late test passed with no losses. All 18 early and 28 late live displays matched their own restored redraws, not necessarily the other room.

| Left pixel (x, y) | Installed with / without figure | Trial with / without figure | Absolute signed sum |
| --- | --- | --- | --- |
| 164, 481 | 10 17 33 / 25 21 26 | 9 15 30 / 20 18 25 | 12 to 9 |
| 164, 482 | 10 16 32 / 23 20 25 | 9 15 29 / 19 18 23 | 10 to 7 |

Both the background and the player view changed at those locations. Some contrast remains in both pixels. This is not evidence that the whole enemy disappeared or that a human noticed the change. It does fail the unchanged cut of more than nine. Keep the test and the original geometry. Check the changed strip at x 162–164, y 357–500 before any further room revision. Do not move the camera or brighten the image to get a pass.

## When the head enters the view

MEASURED at the late catch: the head itself is out of the field of view at the first four samples. The hiding cover is off, the fade is zero and the game is not drawing a black frame. Compare the actual drawn head with the player's yaw, not just the enemy's position on the map. The yaw column is the fixed view. The bearing column measures the horizontal direction of the drawn head relative to it. Projected area is a geometric measurement, not a recognition score.

| Steps after contact | View yaw | Head bearing | Horizontal distance, m | Projected left, px | Projected right, px |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 96.772° | 142.372° | 0.874 | 0 | 0 |
| 1 | 96.772° | 130.503° | 0.874 | 0 | 0 |
| 3 | 96.772° | 106.764° | 0.874 | 0 | 0 |
| 6 | 96.772° | 71.156° | 0.874 | 0 | 0 |
| 12 | 96.772° | -0.634° | 0.766 | 16091 | 16064 |

At +12 the head has signal in both eyes. That is the first positive sample, not proof that it took 0.20 s to appear. UNKNOWN: what shows at +2, +4, +5 and +7 through +11, or how quickly a player recognizes it. The creature swings toward the view. The test did not turn the camera for the player.

MEASURED: the R617 follow-up adds just those eight instants to the post-contact sampling schedule, keeping the same player commands. Its planned program SHA-256 is 06f3ed8befe3b984b5541d63aed07986705a81cbbbb8000760430ec55b1671f3. STATED by the separate checker: its machine did not have space for a fresh checkout. No extra recording is included in the results. Run this on the installed game rather than overwriting a saved checkout. R617 stays open.

## Separate Staff room trial

MEASURED: [N10 on the map](../../data/map.json) says “Mugs on the table”. The [object list](../../data/props.json) uses a jar and its broken shape at [46, 0.75, 5], turned 110°. N31 already uses mugs on the Security office shelf. The Staff table has its own reach allowance. Test both hands on the existing approach and check where the pieces land after a throw, not just whether a standing replacement looks right.

MEASURED: Play 317 and VR 520 returned two separate, unpushed proposals based on 061e4027. Verified both bundles, parents, trailers and file lists. The proposed object list matches the existing list after moving exactly N10 and N10/broken to the two mug models. All 82 placements, the other seven jars and all four model files remain unchanged. The proposed glove adjustment checks the actual model name before applying the mug grip to N10. It leaves the present N10 jar alone. Neither proposal is in the game.

- Play 317: 371489d3f5e9b5f2f5bd17aa423602cd80b31cb5, local refs/incoming/lead-471-play618. Recipe and object list only. Bundle bbe70837b3d5ef40407894ba9bebff70f3961d122bf9e8113ec55949ff7bfef6.
- VR 520: 3c9320c2f2e710954223e24fc560433f2638dda8, local refs/incoming/lead-471-hand618. Hand drawing and grip constants only. Bundle b3b259d7ef1afeb2e21b7e56645a907b46b84f5f536b4f9a66a9bdfb9ddd31bf.
- Local receipt: out/work/mugs471.qa e3abaaaf9d8670c020e40fc247e08d478d1a502abe0747d8ef5536f7bee0e490. Preserve both bundles in out/work/r618-incoming471. Recheck against the installed game. Do not loosen the archived office-only checks to make a different object list pass.

STATED by Play: the proposed stack meets the table and a static set of pieces fits on it. STATED by VR: twelve selection checks passed in memory. UNKNOWN: either reach in play, the transition from the original turn to a carried pose, intersections, release, flight, sound and the actual break. Test the pair together in isolation before accepting either half.

## Reproduction record

[Rebuild and replay the check](../../FLOWS.md#verify-the-wheeled-trolley-against-the-two-walks). MEASURED in Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), emulated Quest 3, seed 20. No physical headset or performance claim. Each title start used 123 requests for 122 distinct resources, one game script and one corridor response. Sound output was off. The requested cues count below is not heard audio.

| Game and visit | Player packets including tail | Night callbacks | Stereo samples | Readbacks | Last night time, s |
| --- | ---: | ---: | ---: | ---: | ---: |
| R614 lit | 118 | 320 | 4 | 12 | 79.75 |
| R614 unlit | 118 | 320 | 4 | 12 | 79.75 |
| R616 lit | 118 | 320 | 4 | 12 | 79.75 |
| R616 unlit | 118 | 320 | 4 | 12 | 79.75 |
| R616 early-retry | 150 | 401 | 18 | 59 | 100 |
| R616 late-retry | 147 | 336 | 28 | 79 | 83.75 |

| Game and visit | Sound requests | SHA-256 of ordered requests |
| --- | ---: | --- |
| R614 lit | 780 | a121c82ccadee91213530b8b9768e605606823d4a20b76f711125af235fc4c3d |
| R614 unlit | 773 | 46d764e10af557f5751dc4748bf9271199a34aecef9d7fa3e6944d27c4f6ece3 |
| R616 lit | 780 | a121c82ccadee91213530b8b9768e605606823d4a20b76f711125af235fc4c3d |
| R616 unlit | 773 | 46d764e10af557f5751dc4748bf9271199a34aecef9d7fa3e6944d27c4f6ece3 |
| R616 early-retry | 1175 | 869c140c98853d999d7c3a04e2ad2285fed1e7ee667395305912d648b890ae2c |
| R616 late-retry | 844 | 55db29ddba8f5b3d50a9795c63444d83c824dbf870f008cfb8c15c717cb166bf |

| Game and visit | Full recording SHA-256 | Observation record SHA-256 |
| --- | --- | --- |
| R614 lit | 3db770e8ab948d568d80d8890d996273407445cf7a7f6c80afa16e3bd27b74b8 | 89387f0cceef9726635ffad3a853047f0743739a6739781c0cd9c81267590f8a |
| R614 unlit | 304b10a23bee5d399c25622860b07fb2713f18fbb8633479b264d0077345235f | b8289d0e6b2a7fac5ea570343cb6c0eee573849383c2c05539f269378d8193bd |
| R616 lit | 2c6008ba5b44a6c3136efbda6883e59013d4607f059d3716ec2516ab24e9ce7d | 38b0ea37f1b786e35c02c2f48f4836264b78bd65d91bccb607ec1a97c069382d |
| R616 unlit | 032604a89f40c3eeb193eaf3b0b3ae448b5a4a75ae4e4ab6382caf180dc4584a | a5becd0437d383b660642ce9125ffe6bf57a7cace32aeedba23a0ebcd2c3ad49 |
| R616 early-retry | 0d99686dcb5e7413d3185717d4d0215cc75ca09f0ebe643027a2db6a08fccc68 | 1824025164b2874e943aec9e4e75093f1502485cbad44f8c7a5ef3a0a773d944 |
| R616 late-retry | 812e045716fc39ddfa08ef2cf8fbdc486cb4d7a96d4c51536bd38974b95ac136 | ecb926a7191bc2e0ec5866cecbad1cc98fd44c19bc7f1876aa974a16c9d1467d |

| Walk | Archived R615 control | Night callbacks | Matched player track relative to start |
| --- | --- | --- | --- |
| early-retry | 36350a01f7060ca94efbcf1fc903f452b7a6c35de2fe4b179123ef260545976b | bf6e75bd42efbed81fba6a48941e01df474322cceb89662d3eb5449d1f901a7d | 529d9579fe91ebd2ff7371ffc8a5a17f4733a8ffb5bb229104f15c63b6671835 |
| late-retry | 434e34c214e1e12ba9156b3e696a69431676f353283a64d5716e9eaadc8d42e9 | 3a219a28e794e229c9f1731625842fa8f89ac0f87c715cba672e6330a9730612 | 14eb683609f227da42a441b45e466d2987c72dd6cb60315d1489f69fa8a9a85d |

- MEASURED: previous records 061e4027fb6b58d355dcbe23e3dbb503758225c4. Rooms C owner 35c8d502d08e90c61316c60d15c9bd8930cb9b69. Play room index 6065a4dabcb1589c5edb1a88ceaac93ef404f3b2678f918d4f49dda5efa38e8a. Local trial only e048edc417c427d5b483aed01a56dd34f7afd2b6, tree 8c7c35e700b2ede5e4a7344f7d9b85151f7632a9. Only the corridor recipe, GLB, room record and combined room index changed. The GLB is 388,776 bytes, SHA-256 eaee623716fd6928f831b328b6ae035e0dd4beae011491a62b39c000b1b745c1. No new runtime dependency, additional material or draw primitive.
- MEASURED: manifest 14195c4f536ca2d9710b5fff2d9ed1944f2b436fd8892e40d5dec742d1400e31, assets/index-BKgxQSbB.js, JavaScript 982ce875649424ce288be114422db445de2764f9ba2170d8398b9456c5a50c95, HTML d9ddfb06dcdb185c53995cbe306a45933b5a8bb001b0c4ebe0d35e2da9742285. The corridor, entry script and its reference in the page changed. All 129 other files matched. The script matched after allowing only the commit stamp, corridor byte count and room hashes. Verified the trial package against all four revised-room recordings. The game remains 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, manifest b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536.
- MEASURED: approved 23/23, gate, own-things, 18 XR lines, 339 hand checks, 12 identical browser and Node nights, five repeatable Film samples, desktop smoke and office client. Client picture f5d5fe3083dfdcbd4be7edfd636abd0e54bc6942376d34066f15842f7d185fe1. Paired hand-path record dd776732ac130476b47080c1235c26a5d34655a91cf2e3a25ab65e6c67314454, walk comparison 4e5a77c4a80e0185c99d96878cbfba27fd8cd1eb9c30c1f97c88c993517cd47a, local rejection evidence d290244e421c81b01b2bdd15bb91a88ad0a3cf6e9fdf7b3e57651b788ee049b9. No rule or simulator changes. No deployment.

## Rebuild the trial without installing it

The local parent and trial IDs above are not published commits. In an isolated copy of 061e4027fb6b58d355dcbe23e3dbb503758225c4, save the following diff as a plain patch and check it with `git apply --check --unidiff-zero` before applying it there with the same option. STATED by the room owner: Blender 4.5.3 LTS produced the same file twice with `blender --background --factory-startup --python pipeline/blender/room.py -- --room corridor --bake 512 --bake-samples 64`. Run `node pipeline/rooms.mjs --only corridor` and `node pipeline/rooms.mjs --check`. Verify the four blobs pinned in the [package checker](../../tools/lib/trolley-sheet-build.mjs) and the GLB digest above. This recovers the source and geometry, not the original Git identities or browser recordings.

<details>
<summary>Isolated room recipe against the original block</summary>

```diff
diff --git a/pipeline/blender/rooms/corridor.py b/pipeline/blender/rooms/corridor.py
index 5ee403feccd36354e7fe53dbe65f51740961a5fd..79136d3527f3bbf3bb676f1c6ea6da2644ed1e98 100644
--- a/pipeline/blender/rooms/corridor.py
+++ b/pipeline/blender/rooms/corridor.py
@@ -248 +248,4 @@ def pieces(R):
-    for fid in ('cart', 'chairs', 'trolley'):
+    # R616 (trial, the lead's mail 1088 and job 471 of Dec 23, 2026): the trolley is no longer the plain block. It
+    # is a wheeled museum trolley under a hanging dust sheet (trolley_under_sheet below), still the one part
+    # trolley__plaster, inside the map's outline and height. The cart and the chairs stay the plain blocks they were.
+    for fid in ('cart', 'chairs'):
@@ -249,0 +253 @@ def pieces(R):
+    trolley_under_sheet(R)
@@ -261,0 +266,148 @@ def plain_block(R, shape, fid):
+def trolley_under_sheet(R):
+    """The hiding spot H9 (request R616, a rough trial, revised by the lead's job 471 of Dec 23, 2026): a wheeled
+    trolley under a dust sheet, all of it the one part of the piece `trolley` (one mesh, one draw call, as the
+    plain block was), inside the map's outline (x 31.6 to 33.0, z 10.2 to 10.9) and under the map's height
+    (1.4 m); nothing stands past z 10.9. The sheet: a flat top, a shoulder and a hanging skirt in pleats (its
+    lower edge goes in and out and up and down, lower at the corners). Behind the game's hand point
+    (32.3, 0.8, 10.95), which is not moved, the south skirt is gathered up and pulled in: within 0.13 m of the
+    hand's x it stands at z 10.812 and ends at 0.835 m in a rolled hem, a closed roll whose front is at
+    z 10.8275 from 0.78 to 0.85 m, so that the gloves' fingers (measured by the lead: to z 10.831, y 0.759 to
+    0.864, x 32.251 to 32.350) close in open air in front of the roll, with air under it and behind it. Under
+    the skirt: four legs, a low rail round them and four casters (a wheel in a fork each); each wheel stands
+    on the floor, its lowest corners at y 0 exactly. The player's eyes stand inside this outline in the hide
+    (32.3, 1.0, 10.55): every face whose front would look toward that point is left out, but for the roll,
+    which is whole (the part is drawn from both sides, as the block was). The top is the one block of the
+    piece (the builder counts blocks to place each on the scan; the count stays what it was); all else is laid
+    straight on the shell."""
+    import math
+    S = R['S']
+    f = R['furn']('trolley')
+    part = 'trolley__%s' % R['KIND_PART'].get(f['kind'], 'plaster')
+    x0, x1, z0, z1, h = f['x0'], f['x1'], f['y0'], f['y1'], f['h']
+    cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
+    eye = (cx, 1.0, cz)
+    IN = 0.04
+    R['obox'](part, (cx, h - 0.01, cz), R['AX'], R['AY'], R['AZ'], (x1 - x0) / 2 - IN, 0.01, (z1 - z0) / 2 - IN, 'xXzZy')
+
+    def face(pts, uo=0.0, keep=False):
+        u, v = [pts[1][k] - pts[0][k] for k in range(3)], [pts[3][k] - pts[0][k] for k in range(3)]
+        n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
+        L = math.sqrt(sum(q * q for q in n))
+        if L < 1e-9:
+            return
+        n = tuple(q / L for q in n)
+        mid = [sum(p[k] for p in pts) / 4 for k in range(3)]
+        if not keep and sum(n[k] * (mid[k] - eye[k]) for k in range(3)) <= 0.0:
+            return                                          # it would look at the eyes in the hide
+        w, t = math.dist(pts[0], pts[1]), math.dist(pts[0], pts[3])
+        lay = [(0.0, 0.0), (w, 0.0), (w, t), (0.0, t)]
+        S.quad(part, [tuple(p) for p in pts], [(a + uo, b + pts[0][1]) for a, b in lay], n, lay=lay)
+
+    def box(xa, ya, za, xb, yb, zb):
+        face([(xa, ya, zb), (xb, ya, zb), (xb, yb, zb), (xa, yb, zb)])
+        face([(xb, ya, za), (xa, ya, za), (xa, yb, za), (xb, yb, za)])
+        face([(xb, ya, zb), (xb, ya, za), (xb, yb, za), (xb, yb, zb)])
+        face([(xa, ya, za), (xa, ya, zb), (xa, yb, zb), (xa, yb, za)])
+        face([(xa, yb, zb), (xb, yb, zb), (xb, yb, za), (xa, yb, za)])
+        face([(xa, ya, za), (xb, ya, za), (xb, ya, zb), (xa, ya, zb)])
+
+    gx = cx                                                 # the hand point's x: the middle of the south side
+    SHEET_Z, LIP_Z = 10.812, 10.8275                        # the pulled-in sheet and the front of its rolled hem
+    ROLL_Y, ROLL_RY, ROLL_RZ, ROLL_X = 0.815, 0.035, 0.016, 0.16
+    HEM_C = 0.835                                           # the sheet's edge behind the hand: it ends inside the roll
+
+    def ease(q):
+        q = min(1.0, max(0.0, q))
+        return q * q * (3.0 - 2.0 * q)
+
+    def hem(px, corner, run, south):
+        y = 0.40 + 0.04 * math.sin(7.3 * run) + 0.03 * math.sin(2.1 * run + 1.0) - (0.10 if corner else 0.0)
+        if south and not corner:                            # gathered up behind the hand point, a round arch
+            y += (HEM_C - y) * (1.0 - ease((abs(px - gx) - ROLL_X) / 0.28))
+        return y
+
+    # ---- the sheet: round the outline, south, east, north, west. The south side has more columns and more rows:
+    # within 0.13 m of the hand's x it is pulled in to z 10.812 from its hem up to 0.96 m, and eases back out
+    # to the pleats by 0.30 m to each side and by 1.20 m up.
+    south_q = [(o + 0.70) / 1.40 for o in (-0.70, -0.60, -0.50, -0.44, -0.37, -0.30, -0.25, -0.20, -0.16, -0.13, 0.0,
+                                           0.13, 0.16, 0.20, 0.25, 0.30, 0.37, 0.44, 0.50, 0.60)]
+    sides = (((x0, z1), (x1, z1), (0.0, 1.0), south_q), ((x1, z1), (x1, z0), (1.0, 0.0), [i / 7 for i in range(7)]),
+             ((x1, z0), (x0, z0), (0.0, -1.0), [i / 14 for i in range(14)]), ((x0, z0), (x0, z1), (-1.0, 0.0), [i / 7 for i in range(7)]))
+    ring, run0 = [], 0.0
+    for k, (a, b, n, qs) in enumerate(sides):
+        pn = sides[k - 1][2]
+        for i, q in enumerate(qs):
+            px, pz = a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q
+            nn = (n[0] + pn[0], n[1] + pn[1]) if i == 0 else n
+            ring.append((px, pz, nn, i == 0, run0 + math.dist(a, b) * q, k))
+        run0 += math.dist(a, b)
+    LEVELS = (1.20, 1.08, 0.96)
+    cols = []
+    for j, (px, pz, nn, corner, s, k) in enumerate(ring):
+        south = k == 0
+        d_low = 0.0 if j % 2 == 0 else 0.04
+        d_mid = 0.006 if j % 2 == 0 else 0.022
+        if nn[1] < 0.0:                                     # the north side stands clear of the wall
+            d_low, d_mid = d_low + 0.012, d_mid + 0.012
+        ys, yh = h - 0.05, hem(px, corner, s, south)
+        at = lambda d, y: (px - nn[0] * d, y, pz - nn[1] * d)
+        pts = [at(IN, h), at(d_mid, ys)]
+        if south or (k == 1 and corner):                    # the south columns, and the corner that ends them
+            w0 = 0.0 if corner else 1.0 - ease((abs(px - gx) - 0.13) / 0.17)
+            for y in LEVELS + (yh,):
+                d = d_mid + (d_low - d_mid) * (ys - y) / (ys - yh)
+                w = w0 * (1.0 - ease((y - 0.96) / 0.24))
+                pts.append(at(d + ((z1 - SHEET_Z) - d) * w, y))
+        else:
+            pts.append(at(d_low, yh))
+        cols.append((pts, s, south))
+    for j in range(len(cols)):
+        (a, s, south), b = cols[j], cols[(j + 1) % len(cols)][0]
+        if south:
+            for i in range(5):
+                face([a[i + 1], b[i + 1], b[i], a[i]], s)
+        else:
+            face([a[1], b[1], b[0], a[0]], s)               # the shoulder
+            face([a[-1], b[-1], b[1], a[1]], s)             # the skirt
+
+    # ---- the rolled hem behind the hand point: the sheet's gathered edge rolled into a closed roll along x, 7 cm
+    # high (0.78 to 0.85 m) and 3.2 cm deep, its front at z 10.8275, a few millimetres behind the fingertips of
+    # the game's gloves at the hand point; open air under it and behind it. It is whole all round (no face of it
+    # is left out). Its two ends thin out behind the gathered sheet.
+    NS, rcz = 12, LIP_Z - ROLL_RZ
+    stations = [(-0.19, 0.012, 0.006), (-ROLL_X, ROLL_RY, ROLL_RZ), (-0.08, ROLL_RY, ROLL_RZ), (0.0, ROLL_RY, ROLL_RZ),
+                (0.08, ROLL_RY, ROLL_RZ), (ROLL_X, ROLL_RY, ROLL_RZ), (0.19, 0.012, 0.006)]
+    rp = lambda st, i: (gx + st[0], ROLL_Y + st[1] * math.sin(2 * math.pi * (i % NS) / NS), rcz + st[2] * math.cos(2 * math.pi * (i % NS) / NS))
+    for sa, sb in zip(stations, stations[1:]):
+        for i in range(NS):
+            face([rp(sa, i), rp(sb, i), rp(sb, i + 1), rp(sa, i + 1)], sa[0], keep=True)
+    for i0 in ((0, 1, 2, 3), (0, 3, 4, 5), (0, 5, 6, 7), (0, 7, 8, 9), (0, 9, 10, 11)):
+        face([rp(stations[0], i) for i in i0], keep=True)
+        face([rp(stations[-1], i) for i in reversed(i0)], keep=True)
+
+    # ---- the trolley under it: four legs, a low rail round them, four casters
+    LEG, OFF = 0.036, 0.09
+    lx = (x0 + OFF, x1 - OFF)
+    lz = (z0 + OFF, z1 - OFF)
+    for ax in lx:
+        for az in lz:
+            box(ax - LEG / 2, 0.135, az - LEG / 2, ax + LEG / 2, 0.62, az + LEG / 2)             # the leg
+            box(ax - 0.04, 0.115, az - 0.04, ax + 0.04, 0.135, az + 0.04)                        # the swivel plate
+            for sz in (-1, 1):                                                                    # the fork
+                box(ax - 0.022, 0.035, az + sz * 0.024 - 0.004, ax + 0.022, 0.115, az + sz * 0.024 + 0.004)
+            r, wa, wb = 0.05, az - 0.016, az + 0.016                                             # the wheel
+            wy = r * math.cos(math.pi / 8)                  # its middle: the flat it stands on lies on the floor
+            rim = [(ax + r * math.cos(math.pi * (2 * i + 1) / 8), wy + r * math.sin(math.pi * (2 * i + 1) / 8)) for i in range(8)]
+            rim = [(px, 0.0 if abs(py) < 1e-9 else py) for px, py in rim]                        # exactly y 0
+            for i in range(8):
+                p, q = rim[i], rim[(i + 1) % 8]
+                face([(p[0], p[1], wa), (q[0], q[1], wa), (q[0], q[1], wb), (p[0], p[1], wb)])
+            for i0 in ((0, 1, 2, 3), (0, 3, 4, 7), (4, 5, 6, 7)):
+                face([(rim[i][0], rim[i][1], wb) for i in i0])
+                face([(rim[i][0], rim[i][1], wa) for i in reversed(i0)])
+    for az in lz:                                                                                 # the long rails
+        box(lx[0] + LEG / 2, 0.20, az - 0.015, lx[1] - LEG / 2, 0.25, az + 0.015)
+    for ax in lx:                                                                                 # the end rails
+        box(ax - 0.015, 0.20, lz[0] + LEG / 2, ax + 0.015, 0.25, lz[1] - LEG / 2)
+
+
```

</details>

## Next playable step

On lead, replay the late H9 walk on the installed trolley, from the title at seed 20, leaving at 57 s. Keep the left flashlight off and the same missed and fresh right grip. Add only catch steps +2, +4, +5 and +7 through +11. Check every step from contact through +12 in both eyes. Compare the live player view, the projected head and the figure omitted and restored. Identify the first body and head signals separately. Match all shared samples, including the first hidden view, rules, head, camera, sound requests and fade. Check whether a threat in front of the player is ever hidden. Do not turn the player's view, force a catch, add a marker or change the rules to make it pass. Then test the paired Staff room mug proposals in isolation, from pickup to throw and break.
