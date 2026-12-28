# The Lamplighter over the van sill

Dec 25, 9:51:03 PM MT, job 563, lead 1181. MEASURED in emulated VR: The Lamplighter caught the guard at 57.75 s without pulling the view down under the van. At 1.40 s after contact, both eyes still showed the bulb and open mouth. All 25 flashlight-off stereo views matched the installed game.

Rejected attempt two of three. In the movement model, a 6 cm forward lean put the neck through the van. Even in the recorded crouch, the modeled stalk crossed the jaw. The playable build is unchanged. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still has the original drop. This was a test of a stand-in, not a finished creature or a change to the live page.

## Pictures

Read each row as a left and right pair, 640 × 640 per eye. These are the moving game views, not the diagnostic redraws. The labels sit outside each pair. The two trials have identical lens matrices at each comparison. The installed version puts the player lower.

- [1511. First glimpse at 0.10 s](../../deliver/Horror%20VR%20Game%20-%201511%20-%20First%20glimpse%20of%20the%20Lamplighter%20at%20the%20van%20in%20three%20emulated%20VR%20runs%20-%201280x2100.jpg). Compare the installed view, the first trial holding the crouch and the second trial bending the neck. The entry fade is still active in the installed game.
- [1512. Over the sill at 0.20 s](../../deliver/Horror%20VR%20Game%20-%201512%20-%20Lamplighter%20at%20the%20van%20sill%20with%20two%20neck%20poses%20in%20emulated%20VR%20-%201280x1400.jpg). The first trial is on top. Compare the head with the metal behind it in each eye.
- [1513. Moving in](../../deliver/Horror%20VR%20Game%20-%201513%20-%20The%20jaw%20opening%20and%20the%20bulb%20swinging%20toward%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg). Three views of the second trial, at steps +17, +22 and +42. Follow the glass and stalk separately from the dark opening of the mouth.
- [1514. Last light at 1.40 s](../../deliver/Horror%20VR%20Game%20-%201514%20-%20Last%20lit%20view%20at%20the%20van%20with%20the%20bulb%20hidden%20and%20in%20view%20in%20emulated%20VR%20-%201280x1400.jpg). The top row is the first trial, the bottom row the second. The next step cuts to black in both.

MEASURED by looking at all four full-size JPGs: every time label sits outside the two eye views. In 1511 the installed game shows the glove under the green frame while the trials show the panel above it. Only a sliver of the second trial’s head has entered at the upper right. In 1512 the bulb moves to the side, leaving the white head easier to follow. In 1513 the dark mouth opens as the bulb swings down. The bottom edge cuts into the bulb in both eyes by the last row, and again in 1514. Those are the edges of the recorded views.

The second trial loses the threat of the close-up. In 1514 the first mouth almost fills the centre of each eye. The second leaves a wide band of bare metal around a small, blank face. The pale block of the jaw, straight neck and flat yellow bulb do not resemble the wet skin, ridged neck, teeth or amber light of [M47](../../references/approved/creatures/M47-C.png). In [C4](../../references/approved/catches/C4.png) and [C5](../../references/approved/catches/C5.png) the light swings past the face. By [C6](../../references/approved/catches/C6.png) the mouth fills the frame and the bulb is still visible at the edge. Keep that close finish as the target, not the second trial’s smaller head.

See [the route](../../FLOWS.md#following-the-lamp-past-the-sill) and [the earlier height-only comparison](lead-1180-quay.md#pictures). [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, 26 seconds with flashes at 13–14.5 seconds. It does not show this trial.

## The two runs

MEASURED: the [two controller recordings](../../tools/lib/amber-route.mjs) start on seed 7 in the Security office. A single right trigger at step 3301, the start of the sprint, separates them through contact. The left grip starts the pull at 3452 and requests hiding at 3465. On the lit run the Lamplighter catches the guard at 3466, as entry begins. The guard is still outside. There is no successful hide in that run.

| MEASURED | Flashlight off | Flashlight on |
| --- | ---: | ---: |
| Input packets | 138 | 126 |
| Night rule callbacks | 271 | 232 |
| Stereo observations | 25 | 25 |
| Saved stereo layers including diagnostic redraws | 166 | 140 |
| Required identical layers, all matched byte for byte | 166 | 100 |
| Lamplighter wakes / hunts | 50 s / 55 s | 50 s / 55 s |
| Outcome | Hidden at 59 s, hunter gave up at 66.25 s | Caught at 57.75 s |

The [replay test](../../tools/lib/outrigger-check.mjs) compares both new visits with the [installed recording](lead-1179-amber.md#repeat-the-check) and with a separate simulation. After aligning clocks and frame numbers, full packet matches were 138 of 138 in the dark and 117 of 117 before contact in the light. Initial title model changes (packet, from, to): dark none, lit none. There is no exception for any packet in play. All 25 dark views and 16 lit views before contact matched. The lit cut matched at +85. The dark recording ends at 67.5 s, not dawn.

The visits ran on SwiftShader in the Quest 3 emulator. The [game client](../../tools/lib/private-preview.mjs) hooks were also used for a separate flat Quest-graphics startup on the trial package. The general Playwright client reached the Security office with the flashlight on, clock 12:05 AM, 1280 × 720. All 124 local responses matched the served files. UNKNOWN: headset speed, comfort, signed-out access and hosted revision. No deployment or new film render.

## What moved

The [first trial](../../tools/lib/quay-source.mjs) keeps the 1 m crouch only on the interrupted first step into H2. It avoids the installed fall to 0.30 m and skips the entry fade, not the final cut. The [second trial](../../tools/lib/outrigger-source.mjs) uses that same condition. It sets the feet on the approach side, bends two neck segments to the head and limits head growth to the available space. The stalk points to the glass and the light stays attached. Every temporary transform is restored before the next frame or when leaving VR. The player keeps head control. No new camera path, altered timing, hidden van or brightened exposure.

MEASURED: the [entry checks](../../tools/lib/quay-scope.mjs) changed one first-step combination, preserving 206 others and 207 already-started combinations. The ordinary under-van floor and roof guards still blacked out at 0.069 m and 0.431 m, with 0.30 m open. On interruption outside the van, 1,848 synthetic two-eye probes produced 840 black, 504 partial and 504 clear results. The closest horizontal lens gap to the van on the recorded comparison was 0.445602 m. These probes test the protective fade, not the creature.

## Where the light falls

MEASURED: before recording, [the geometry check](../../tools/lib/outrigger-arc.mjs) tested 688 triangles at each of 85 integer poses, from contact through +84. It checks both neck joints, the ends of the stalk and the shared light position, then restores the pose and repeats the draw. Eight stored stereo pairs tie the reconstruction back to the moving run by their lenses, head outlines, light and root. All modeled samples on the near side of the stand-in cleared the solid dock on this particular path. That result says nothing about one part of the creature hiding another.

The closest approach to the outside plane of the van was 0.011493 m at the upper neck on step +12. The head itself stayed at least 0.045652 m clear. The lowest point on the glass was 0.711374 m above the floor, at +69. The closest creature surfaces to the midpoint / left eye / right eye were 0.135702 / 0.138197 / 0.124938 m. The [0.11 m rule](../../config/rules.json) measures from the [midpoint](../../src/creatures/standins.js#L447). These are minima across the sampled poses, not guarantees between frames.

The [face test](../../tools/lib/outrigger-mask.mjs) first separates the lamp from the actor, then checks the nearest triangle against the room, stalk and glass. The first two columns after the step count projected head samples behind the van. The next three count strong RGB responses inside the second trial’s exposed masks. A strong response means more than three levels of change in mean RGB in a paused comparison. Head and mouth also have to remain unchanged when only the glass is removed. These counts are not a recognition score. Left / right pairs, original 640 × 640 sample grid. Distances in metres. Each step is 1/60 s after contact.

| Step | Head behind van, first | Head behind van, second | Head response | Mouth response | Glass response | Lowest glass | Sill gap |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1.121127 | 0.180964 |
| 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 1.113331 | 0.180924 |
| 6 | 0 / 0 | 0 / 0 | 1,654 / 6,417 | 0 / 0 | 0 / 0 | 1.096306 | 0.054991 |
| 12 | 1,361 / 1,164 | 0 / 0 | 69,096 / 67,858 | 0 / 0 | 9,622 / 8,863 | 0.909509 | 0.011493 |
| 17 | 0 / 0 | 0 / 0 | 76,215 / 76,015 | 6,344 / 5,837 | 10,768 / 10,046 | 0.819109 | 0.013643 |
| 22 | 0 / 0 | 0 / 0 | 71,020 / 72,134 | 9,974 / 9,790 | 11,175 / 10,613 | 0.744372 | 0.018388 |
| 42 | 0 / 0 | 0 / 0 | 68,207 / 69,415 | 10,930 / 11,077 | 11,459 / 10,863 | 0.72196 | 0.016404 |
| 84 | 0 / 0 | 0 / 0 | 70,176 / 69,663 | 10,397 / 10,188 | 11,463 / 10,753 | 0.713893 | 0.016288 |

The first trial had 1,361 left and 1,164 right head samples behind the van at +12 in this test, versus zero in the second. These are totals with the lamp separated first. The earlier 1,035 / 846 were **new losses** relative to the installed height, using the foremost surface of the complete figure. Those are different counts.

In the second trial the model projects some head in both eyes from +6, glass from +7 and open mouth from +15 through +84. Only the eight rows in the table have recorded comparisons. At +84 the strong mouth response fell from 63,936 / 62,150 in the first trial to 10,397 / 10,188. The strong glass response rose from zero in both eyes to 11,463 / 10,753. The smaller face costs much of the impact of the last view.

The stalk did not cover the exposed jaw or mouth in either modeled eye of the second trial. That does not rule out a collision inside the head. A separate triangle test found the stalk crossing the jaw at 22 of 85 poses (+32 to +47 and +60 to +65), down from 67 in the first trial. The first new-trial witness was (3.81447, 0.946073, 6.273035) m. No glass crossing of the skull, jaw or mouth was found. The stalk is meant to join the skull, so that attachment is excluded.

## When the player moves

MEASURED in the movement model: the Lamplighter crossed the van in 365 of 2,352 poses across eight of 28 inputs, including a 15° downward change in pitch. The 4 cm forward offset cleared it. At 6 cm the first crossing was the upper neck at +9. At 10 cm it was the head at +5, and at 20 cm an arm at +1. No tested input crossed a lens plane or the floor, fell short of the midpoint rule or triggered the protective fade.

MEASURED model tests, not additional playthroughs: [the movement check](../../tools/lib/outrigger-room.mjs) holds the night and starting contact fixed. It applies 28 separate head inputs to each of the following 84 poses, 2,352 poses in total. The first row is the unchanged control. The remaining rows apply one fixed offset per run, not a recording of someone moving through them. Angles are in degrees and translations in metres. Forward is toward the van along negative world Z. Back, dip, left and right each move 0.10 m. The last two rows combine a turn with a change of height or a sideways lean. The simulated eyes are 0.063 m apart and each near plane is 0.05 m from the eye.

Negative sill gap alone does not prove a collision. The last four columns count poses with a strict edge crossing of a solid van or floor triangle or one of the two lens near rectangles. The middle columns give the lowest glass height, closest surface to the midpoint, strongest protective fade (1 is black) and number of poses inside the midpoint limit. The fixed row must reproduce the first geometry check.

| Input | Sill gap | Glass | Midpoint | Fade | Inside limit | Van | Floor | Left lens | Right lens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| fixed | 0.011493 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw -45 | 0.102287 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw -25 | 0.039023 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw -10 | 0.015942 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw 10 | 0.012445 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw 25 | 0.014121 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| yaw 45 | 0.016158 | 0.711374 | 0.117004 | 0 | 0 | 0 | 0 | 0 | 0 |
| pitch -30 | -0.008074 | 0.579862 | 0.135764 | 0 | 0 | 75 | 0 | 0 | 0 |
| pitch -15 | -0.001659 | 0.656963 | 0.135734 | 0 | 0 | 6 | 0 | 0 | 0 |
| pitch -5 | 0.006403 | 0.693797 | 0.135713 | 0 | 0 | 0 | 0 | 0 | 0 |
| pitch 5 | 0.017244 | 0.728801 | 0.13466 | 0 | 0 | 0 | 0 | 0 | 0 |
| pitch 15 | 0.029602 | 0.765486 | 0.132266 | 0 | 0 | 0 | 0 | 0 | 0 |
| pitch 30 | 0.046285 | 0.832303 | 0.135631 | 0 | 0 | 0 | 0 | 0 | 0 |
| pitch 45 | 0.044104 | 0.922585 | 0.135592 | 0 | 0 | 0 | 0 | 0 | 0 |
| forward 0.01 | 0.010976 | 0.719424 | 0.135756 | 0 | 0 | 0 | 0 | 0 | 0 |
| forward 0.02 | 0.010468 | 0.727474 | 0.135809 | 0 | 0 | 0 | 0 | 0 | 0 |
| forward 0.04 | 0.007463 | 0.743573 | 0.132894 | 0 | 0 | 0 | 0 | 0 | 0 |
| forward 0.06 | -0.006777 | 0.759673 | 0.131558 | 0 | 0 | 9 | 0 | 0 | 0 |
| forward 0.08 | -0.023791 | 0.775773 | 0.130225 | 0 | 0 | 26 | 0 | 0 | 0 |
| forward 0.1 | -0.040804 | 0.791873 | 0.128893 | 0 | 0 | 80 | 0 | 0 | 0 |
| forward 0.15 | -0.08578 | 0.832123 | 0.125439 | 0 | 0 | 81 | 0 | 0 | 0 |
| forward 0.2 | -0.133752 | 0.855952 | 0.123395 | 0 | 0 | 84 | 0 | 0 | 0 |
| back | 0.017126 | 0.630874 | 0.135165 | 0 | 0 | 0 | 0 | 0 | 0 |
| dip | 0.010826 | 0.611374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| left | 0.011493 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| right | 0.011493 | 0.711374 | 0.135702 | 0 | 0 | 0 | 0 | 0 | 0 |
| turn and dip | -0.008274 | 0.650374 | 0.135045 | 0 | 0 | 4 | 0 | 0 | 0 |
| turn and lean | 0.042299 | 0.801902 | 0.128705 | 0 | 0 | 0 | 0 | 0 | 0 |

- Van crossings: pitch -30, pitch -15, forward 0.06, forward 0.08, forward 0.1, forward 0.15, forward 0.2, turn and dip. Floor crossings: none.
- Near plane crossings: none. Midpoint shortfalls: none.
- Protective fade active: none.

First strict crossing for each affected input and surface, in world metres:

- pitch -30, +10: upper neck crosses van at (3.913424, 1.078921, 6) m.
- pitch -15, +11: upper neck crosses van at (3.855192, 1.131987, 6) m.
- forward 0.06, +9: upper neck crosses van at (3.94154, 1.25821, 6) m.
- forward 0.08, +7: upper neck crosses van at (4.06375, 1.3201, 6) m.
- forward 0.1, +5: head crosses van at (4.128084, 1.263632, 6) m.
- forward 0.15, +4: upper neck crosses van at (4.248318, 1.435947, 6) m.
- forward 0.2, +1: arm 1 crosses van at (4.846325, 1.242034, 6) m.
- turn and dip, +8: upper neck crosses van at (3.888527, 1.151159, 6) m.

## Repeat the check

Use the game inputs at 856034ec4579f9cd9f31c101ff161e378db49e87 with the test tools in this record. The [trial builder](../../tools/lib/outrigger-build.mjs) replaces only the XR module in memory. It verifies the other 133 resources against the installed package. Do not edit the installed module or the approved references.

The [recorder](../../tools/lib/outrigger-run.mjs) uses the exact [installed stereo archive](lead-1179-amber.md#repeat-the-check) as a verified RGB dictionary. The bend and mask checks also require the pinned [height-only archive](lead-1180-quay.md#repeat-the-check). Keep both pairs of files. Scratch recordings are not committed. A fresh visit can differ in asynchronous title draws and is not automatically interchangeable.

Run separately under the lead’s monitor from the project root. Use a fresh directory for NEW and PAGES. Only the run command requires the exclusive xrGlance renderer slot. For an existing visit or plate directory skip run or write, respectively. The other checks do not open a browser.

```sh
export AMBER=out/work/amber561
export QUAY=out/work/quay562
node tools/lib/quay-check.mjs "$QUAY"
node tools/lib/quay-eyes.mjs "$QUAY"
node tools/lib/outrigger-check.mjs guards
node tools/lib/outrigger-arc.mjs
node tools/lib/outrigger-build.mjs
node tools/lib/outrigger-run.mjs run out/work/NEW
node tools/lib/outrigger-run.mjs read out/work/NEW
node tools/lib/outrigger-check.mjs replay out/work/NEW
node tools/lib/outrigger-eyes.mjs out/work/NEW
node tools/lib/outrigger-room.mjs
node tools/lib/outrigger-arc.mjs out/work/NEW
node tools/lib/outrigger-mask.mjs out/work/NEW
node tools/lib/outrigger-stills.mjs labels
node tools/lib/outrigger-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/outrigger-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED SHA-256:

- Installed, first and second packages: 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15, 5e9856754d5130fdc2093e223f6669c157600171c7ced139fe9e18eecec534b7, 02cea9ed832209889c07a3f49921c0380c8f59d9754fe4933696c7f48de8b3ef.
- Installed and second trial XR text: 2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3, 05df7a76004875e0b1687c5b66b5fe399cf0bf47436e8250e6ad72135dad8803.
- Loading dock: d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123. Entry guard check: 1bd43ac33e925ba42c57b812c354999739a6abccb960516e3d6af95eaa929b3c.
- Dark and lit visits: 7965f7c0bdbc4de6c9993b761334bd09280c1962bde8f18ec477ffd498d2e946, f297995b73c9d76e1d219a71e411acf39b66ed89b7104ffad9437ff871a39f79.
- Trial metadata and stereo data: c94a830ce2bb9c306e558bdc1704b7ce8145beef75c129fe413ec1d6b292c789, 676cb4473cfdcd427f74f60aafd008569dea2a934432e109aeaa4ed80460fc0e.
- Replay and eye checks: 3617b03638958584fd3c77ba68c19b9e79ab960e8a8238880f08c889dd71c544, 96b7aa45bdcf0133f47b086221af5b86ad22081eb158f36e6b92e801bfaac24a.
- Fixed geometry, face, movement: 45c09f08eb33594973db03a3132136fdd862961dd586563ff82545a4fc41c136, a6d7780743007105d7ab8dfac0bd38698d7a71d1e80661f71526d74c7c036139, ad39cc37f8bcb8d4624411dad024eb49cd6524fca7057f9bfdf299253ac894c9.
- Picture record: af862af76e94771a317a8f2a4cfe31d89460b610176c38c4c96c650a5054bb42.

## The next run

R717: Make the third and final isolated attempt at the interrupted H2 catch. Keep the body on the approach side when the player leans. Fit the whole neck, head and arms outside the van, and the stalk clear of the jaw. Before rendering, test the fixed path and all 28 head inputs, both near planes, floor, face and bulb. Preserve free head control, the van, both eye guards, the dark escape, other entries and catches, and rule timings. Reject clipping or new obstruction. If it fails, log the open issue and continue the rough night from the successful hide.
