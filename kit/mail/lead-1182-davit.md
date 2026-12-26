# A quarter second under the van

Dec 25, 10:33:19 PM MT, job 564, lead 1182. MEASURED on two runs from the title in emulated VR: The Lamplighter caught the guard on the Service corridor turn at 68 s. An extra quarter second under the van put the same sprint outside its detection range. The guard reached the Sculpture court PA cupboard at 79.5 s. No repair or win on either run.

The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) drew every picture here. The [van entry experiment](#what-hid-the-bulb) was a separate model test. Rejected the third and last isolated van catch pose before rendering. The body cleared the van in the sampled poses, but the bulb disappeared on turns and leans. Leave the interrupted entry open and continue the night. The playable code is unchanged.

## Pictures

Read each row as left eye and right eye, 640 × 640 each. The captions sit above the views. These are the moving game frames with the original exposure and stand-in, not the diagnostic redraws.

- [1515: Under the van and out onto the dock](../../deliver/Horror%20VR%20Game%20-%201515%20-%20Taking%20the%20van%20edge%20and%20leaving%20cover%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The amber patch on the floor leads to the legs. The exit marker changes from yellow to green. It is a flat bar, not a finished grip, and the hand is hard to see. On the sprint the figure is left of the doorway.
- [1516: The same look back](../../deliver/Horror%20VR%20Game%20-%201516%20-%20Looking%20back%20at%20the%20Lamplighter%20stand-in%20after%20two%20exits%20a%20quarter%20second%20apart%20in%20emulated%20VR%20-%201280x1400.jpg). On the early exit the bulb hangs over a broad pool of light. The wall-switch instruction crosses the figure. On the later exit the stand-in has turned away by the far rack. Its light still falls on the wall.
- [1517: The corridor catch](../../deliver/Horror%20VR%20Game%20-%201517%20-%20Lamplighter%20stand-in%20catching%20the%20guard%20on%20the%20corridor%20turn%20in%20emulated%20VR%20-%201280x2100.jpg). At 0.10 s the doorway catches the light but neither eye shows the attacker. At 0.37 s and 1.37 s the bright angular head and square mouth fill most of both eyes. They are placeholders, not the approved face.
- [1518: The longer run](../../deliver/Horror%20VR%20Game%20-%201518%20-%20Escaping%20through%20the%20Armour%20hall%20to%20the%20Sculpture%20court%20in%20emulated%20VR%20-%201280x2100.jpg). The door light and red camera point are easier to see than the cases in the Armour hall. The court skylights pick out the plinth and the floor. At the cupboard the pull is hard to distinguish against the wood.

Try [the route](../../FLOWS.md#running-out-from-under-the-van) or compare [the earlier interrupted entry](lead-1179-amber.md#the-interrupted-entry). [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, 26 seconds with flashes at 13–14.5 seconds. It does not show this sprint.

## Why the chase changed

MEASURED: both runs began on seed 7 in the Security office. The Staff room phone (J2) broke at 48.5 s. The Lamplighter woke at 50 s and began hunting at 55 s. The guard reached the outside grip with the flashlight off, started entering at 57.75 s and hid under the delivery van (H2) at 59 s. The phone was still broken. The PA was not the first alert.

One [controller packet](../../tools/lib/gunwale-live.mjs) differed through the first 173 packets. At zero-based index 131, the second recording held still for 30 movement steps rather than 15. The difference is one rule update, 0.25 s. The next reach, squeeze, release, rise and sprint matched. The [recorded stick inputs](../../tools/lib/gunwale-route.mjs) compensate for the scripted head turn so the feet keep moving down the corridor. The game does not aim the camera at the hunter.

| MEASURED | Early exit (rush) | Later exit (slip) |
| --- | ---: | ---: |
| Left grip on inside edge | 63.25 s | 63.5 s |
| Start exiting | 63.5 s | 63.75 s |
| Free of cover | 64.25 s | 64.5 s |
| Same stride on the dock | 65.25 s | 65.5 s |
| Distance before the Lamplighter moved | 4.431034 m | 4.818051 m |
| Solid wall on that sightline | 0 m | 0 m |
| Lamplighter action | Chases again | Keeps searching |
| Same 68-degree look back | 66.25 s | 66.5 s |
| Distance on foot after rising | 9.8 m | 46.866667 m |
| Last night event sampled | Caught, 68 s | Still free, 79.5 s |

The [unlit detection rule](../../config/rules.json) reaches 4.5 m with an open line. The tablet was down and the flashlight stayed off. The two distances above are from the [rule replay](../../tools/lib/gunwale-check.mjs) before the hunter moved, not from a later picture. On the early exit the hunter lost sight briefly at 67 and 67.25 s, saw the guard again at 67.5 s, then caught up. At contact the post-move direct distance was 0.530203 m and the walking distance was 0.731821 m. On the later exit the search ended at 66.25 s and the Lamplighter went back on patrol.

The guard crossed D1 on each sprint, then D10 and D15 only on the second. The largest movement step after rising was 0.066667 m to six decimals. There was no teleport. The later run ended within 0.1 m of the PA job point. It did not test grabbing the door, repairing the fault or winning the night. These two outcomes do not establish a safe wait on other routes.

## What each eye received

MEASURED: seven pairs of steps matched in both lens matrices, head position, body state and room. The two views at steps 3452 and 3571 also matched pixel for pixel. At 3976 and 3991 the head was at the same position, but one hunter was chasing and the other was on patrol. The wall prompt “Left trigger: light on” crosses the stand-in. It describes an available action, not the flashlight state.

The [image test](../../tools/lib/gunwale-eyes.mjs) compares each frame with redraws of the same pose without the actor and without the glass, retaining the light cast on the room. It checks the moving frame against identical redraws on each side of the test. A strong pixel differs by more than three levels in mean RGB. [Body](../../tools/lib/lattice-eyes.mjs) excludes every pixel changed by removal of the glass. Head is the strong body count inside the projected head area, not proof of a visible face. The last three columns give left / right counts. Sees refers to the hunter’s rule, not the guard’s view. Ages are catch steps at 60 per second, not a measured display rate.

| Run | Step | Age | Night s | Room | Hunter | Sees guard | Body | Head area | Glass |
| --- | ---: | ---: | ---: | --- | --- | --- | ---: | ---: | ---: |
| rush | 3452 | 0 | 57.5 | dock | search | no | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 3571 | 0 | 59.5 | dock | search | no | 1,143 / 1,179 | 0 / 0 | 0 / 0 |
| rush | 3797 | 0 | 63.25 | dock | search | no | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 3916 | 0 | 65.25 | dock | chase | yes | 3,430 / 3,423 | 219 / 223 | 0 / 0 |
| rush | 3946 | 0 | 65.75 | dock | chase | yes | 4,760 / 4,793 | 688 / 680 | 193 / 194 |
| rush | 3976 | 0 | 66.25 | corridor | chase | yes | 5,303 / 5,366 | 613 / 614 | 176 / 175 |
| rush | 4081 | 0 | 68 | corridor | chase | yes | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 4081 | 6 | 68 | corridor | chase | yes | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 4081 | 22 | 68 | corridor | chase | yes | 257,143 / 253,363 | 257,108 / 253,359 | 0 / 0 |
| rush | 4081 | 82 | 68 | corridor | chase | yes | 266,251 / 267,729 | 266,248 / 266,090 | 0 / 11 |
| rush | 4081 | 85 | 68 | corridor | chase | yes | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 3452 | 0 | 57.5 | dock | search | no | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 3571 | 0 | 59.5 | dock | search | no | 1,143 / 1,179 | 0 / 0 | 0 / 0 |
| slip | 3812 | 0 | 63.5 | dock | search | no | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 3931 | 0 | 65.5 | dock | search | no | 3,390 / 3,400 | 199 / 201 | 15 / 19 |
| slip | 3961 | 0 | 66 | dock | search | no | 1,565 / 1,600 | 73 / 75 | 22 / 21 |
| slip | 3991 | 0 | 66.5 | corridor | patrol | no | 899 / 885 | 55 / 55 | 0 / 0 |
| slip | 4096 | 0 | 68.25 | corridor | patrol | no | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 4260 | 0 | 70.75 | armour | patrol | no | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 4470 | 0 | 74.25 | sculpture | patrol | no | 0 / 0 | 0 / 0 | 0 / 0 |
| slip | 4785 | 0 | 79.5 | sculpture | patrol | no | 0 / 0 | 0 / 0 | 0 / 0 |

At 68 s the guard was looking into the turn. At contact and six steps later (0.10 s), removing the attacker changed no pixels in either eye. At +22 and +82 the lunge occupied most of each eye. At +85 both eyes were black. The game clock stayed at 68 s throughout the catch. These samples do not fix the exact first visible step. The approach prompt also clipped at 3436 and 3441 in both visits.

| MEASURED | Rush | Slip |
| --- | ---: | ---: |
| Input packets | 177 | 193 |
| Movement steps | 4,081 | 4,785 |
| Rule callbacks | 273 | 319 |
| Sight decisions checked from hunt start | 53 | 99 |
| Stereo observations | 11 | 10 |
| Stereo layers including diagnostic redraws | 59 | 54 |
| Local requests / distinct | 126 / 125 | 126 / 125 |

Both visits used the same installed package and SwiftShader in the Quest 3 emulator. The separate flat Quest-graphics client reached the office at 12:05 AM with the flashlight on, 1280 × 720. All 124 local responses matched. UNKNOWN: physical headset speed, comfort and legibility, current hosted build and signed-out access. No new deployment or film render.

## What hid the bulb

This is a separate **model test**, not footage. The original problem is a catch at 57.75 s on the lit sprint as the guard starts to enter the van. The [height-only trial](lead-1180-quay.md#the-first-step) held the crouch. The [second trial](lead-1181-outrigger.md#when-the-player-moves) bent the neck but failed when the player leaned. In the [third and last trial](../../tools/lib/davit-source.mjs) the back foot stays in the lane, the neck reaches out to the crouch and the stalk swings over the forehead rather than through the mouth. No change to the van, player gaze or timing.

MEASURED: the [entry test](../../tools/lib/davit-check.mjs) selected one first-step case. It preserved 206 other first-step combinations and 207 later ones. Of 1,848 synthetic two-eye guard checks, 840 were dark, 504 partial and 504 clear. The [fixed geometry test](../../tools/lib/davit-arc.mjs) checked 85 poses of 688 triangles each. Minimum separation from the van plane was 0.014974 m, from the floor 0.001 m. The lowest glass was 1.004661 m above the floor. The [face check](../../tools/lib/davit-mask.mjs) found glass at +10 to +18 and +20 to +84 in both views. At +19, even the isolated glass missed the pixel centres. That one gap was not an obstruction by the van.

The [head movement test](../../tools/lib/davit-room.mjs) checked 28 inputs at 84 poses each, 2,352 samples, with 0.063 m between the eyes and near planes at 0.05 m. The minima for floor, van plane, glass height and eye distance to the van plane were 0.001, 0.006011, 0.867964 and 0.245602 m respectively. No tested floor, van, eye-plane or [face intersections](../../tools/lib/davit-contact.mjs). These are sampled poses, not continuous collision guarantees.

The 96 × 96 check still lost the bulb on 12 inputs during steps +25 to +84. The [640 × 640 depth check](../../tools/lib/davit-edge.mjs) examined every flagged eye view again, first with the glass alone and then with the whole actor. Across 173 input-and-step pairs, 266 of the 286 flagged eyes lost the glass behind another part of the stand-in, four were entirely outside the right edge, and 16 recovered at the finer resolution. The visual check failed even after setting aside those 16. Angles are degrees, distances are metres. The table counts flagged views, not playthroughs.

| Head input | Poses | Eyes checked | Hidden by actor | Off screen | Recovered |
| --- | ---: | ---: | ---: | ---: | ---: |
| yaw -45 | 5 | 5 | 0 | 4 | 1 |
| yaw 10 | 9 | 18 | 18 | 0 | 0 |
| yaw 25 | 31 | 55 | 51 | 0 | 4 |
| yaw 45 | 33 | 59 | 57 | 0 | 2 |
| pitch -30 | 15 | 22 | 21 | 0 | 1 |
| pitch -15 | 5 | 9 | 8 | 0 | 1 |
| forward 0.06 | 3 | 5 | 4 | 0 | 1 |
| forward 0.08 | 4 | 6 | 5 | 0 | 1 |
| forward 0.1 | 4 | 6 | 5 | 0 | 1 |
| forward 0.15 | 6 | 9 | 8 | 0 | 1 |
| forward 0.2 | 10 | 17 | 16 | 0 | 1 |
| turn and dip | 48 | 75 | 73 | 0 | 2 |

Do not install the pose. The interrupted lit entry remains open. The two sprints on this page follow the successful unlit hide instead.

## Repeat the check

Use the game inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 with the test tools in this record. Keep the [installed stereo archive](lead-1179-amber.md#repeat-the-check) for the RGB dictionary and the [height-only archive](lead-1180-quay.md#repeat-the-check) for the model poses. Scratch archives are not committed. Keep the recorded pairs together. Do not change the approved references.

Run each command separately under the lead’s monitor from the project root. The first group is model-only. The final command in that group must report the 12 inputs and exit 1 with the assertion “obscured”. That is the recorded rejection, not a passing test. The depth diagnosis reads the same proposal and does not relax the check.

```sh
export AMBER=out/work/amber561
export QUAY=out/work/quay562
node tools/lib/davit-check.mjs
node tools/lib/davit-arc.mjs
node tools/lib/davit-mask.mjs
node tools/lib/davit-edge.mjs
node tools/lib/davit-room.mjs
```

The following group uses the **unchanged installed game**. Only the run command needs the exclusive xrGlance renderer slot. Use fresh directories for NEW and PAGES. If checking saved visits or pictures, skip run or write respectively. A fresh capture can differ at the asynchronous title and is not a substitute for the saved visits.

```sh
export AMBER=out/work/amber561
node tools/lib/gunwale-live.mjs
node tools/lib/gunwale-run.mjs run out/work/NEW
node tools/lib/gunwale-run.mjs read out/work/NEW
node tools/lib/gunwale-check.mjs out/work/NEW
node tools/lib/gunwale-eyes.mjs out/work/NEW
node tools/lib/gunwale-stills.mjs labels
node tools/lib/gunwale-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/gunwale-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED SHA-256:

- Installed package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15, dock geometry d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123.
- Isolated text c5cad482f8e71a9b14f736bc6e3867eb1d3de6b960a7ae58d5afb71d9b423071, guard check 1bd43ac33e925ba42c57b812c354999739a6abccb960516e3d6af95eaa929b3c, fixed geometry e505c89a6230621bafccf99e9d74567c24c5ec6f04b11ae7de48cb3c2aeaa42b, face 588d39fc5bb1693f6c2b3163cdecd3151c562b27c86548d972c123e03dd2b1b4.
- Head movement 1ce10ceeace7caaef58eb37e886c55f1955c34c1657321b58b296f0b5bc0e65e, depth diagnosis e26e9df29e7889a7e918fe5e196d0d3143a0e3c5319ae075d459318e781fe87f.
- Input programs 0b59781601495fbf986640b44df57f519cd234ef3a6eed353ab855f62b46c1b4, archive record c63a4b6e580a449934a04fea13ce746c699e7471a77b89bdf06c851428999852.
- Rush visit d23ab0d58b37da9559496f8f666503b9f85c7bd563ef5271fcd485ccb120a864, slip visit 225a677dc3af42af905c3939cda3e7ae37072c0f9411ccb8e794177f6ff994ec.
- Metadata cbf5ff954ace2140d348e452c7630597c707b6208fab3ec2d5652fe478507a4c, eye data 40ee2a7608efd324ae175331470bc998319a99076f468358159b96f71d961ed7. 39 unique layers, 6 shared with the prior dictionary, 7,570,906 bytes in this archive.
- Controller verification 51c1bc11dc47f73c8b53ca0dcbf6212f9bb2b760bb2399e3678c77d32cf7f344, image verification 0a002c09454981f136cb032c7a6994542eb08b4521a2eb91389e58db5c3cd85e, picture record a63c9e32f1baa033d4e4f8053766eef661fa777eb62d93c58919111085ddaead.

## The next run

MEASURED in the controller simulation only: keeping the guard under the van brings the later PA fault J9 at 278.25 s. Checking the tablet and going at once leads to a Statue catch at 288.75 s. Waiting 15 s longer before the same sequence reaches the cupboard at 311.25 s. Neither result is verified in stereo yet.

```sh
node tools/lib/gunwale-route.mjs 16696:screen 17596:screen
```

R718: Stay under the van for the later PA alert, not the first Staff phone fault. Test the tablet, exit grip and sprint against the Statue. At the cupboard try the left-hand door swing and plug pull. Verify the repair event and the remaining jobs on the tablet, including J2. Compare the early catch with the later run in both eyes. Keep the sticks, free gaze, rule timings and installed game as the control. Do not start another van pose.
