# The catch at the van edge

Dec 25, 9:04:41 PM MT, job 562, lead 1180. MEASURED in emulated Quest 3 play against the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87): Keeping the crouched view at 1 m removed the 0.70 m drop and the entry blackout. The Lamplighter still caught the guard at 57.75 s. With the flashlight off, all 25 saved stereo views matched the installed game.

Rejected the height change. The van hid part of the Lamplighter’s head in both eyes, and the bulb still dipped through the floor. This test changed only the trial package in memory. The original drop is still in the game.

## Pictures

Each row is the submitted game view at that instant, left eye then right eye, 640 × 640 each. The labels are outside the views. The installed game is above the trial in each comparison. No added exposure, changed head pose, substitute camera or removed scenery. The Lamplighter is a stand-in.

- [1507. Last free step and first contact](../../deliver/Horror%20VR%20Game%20-%201507%20-%20Last%20free%20step%20and%20both%20views%20at%20the%20van%20grip%20in%20emulated%20VR%20-%201280x2100.jpg). The first row is common to both runs. The solid black middle row is the installed entry fade, not an omitted picture. The trial keeps the lane in view. The hunter is still out of frame.
- [1508. The first tenth of a second](../../deliver/Horror%20VR%20Game%20-%201508%20-%20Lamplighter%20entering%20both%20eyes%20during%20the%20van%20catch%20in%20emulated%20VR%20-%201280x1400.jpg). The bulb enters at the edge in both eyes before its centre is in frame. The original entry fade is still two-thirds black.
- [1509. The turn at 0.20 s](../../deliver/Horror%20VR%20Game%20-%201509%20-%20Lamplighter%20stand-in%20in%20front%20of%20the%20van%20at%20both%20heights%20in%20emulated%20VR%20-%201280x1400.jpg). Compare the edge of the van against the head, not just the bright bulb. The face is not completely lost. This is where the trial failed.
- [1510. Last lit view at 1.40 s](../../deliver/Horror%20VR%20Game%20-%201510%20-%20Last%20lit%20view%20of%20the%20Lamplighter%20before%20the%20cut%20in%20emulated%20VR%20-%201280x1400.jpg). The face fills much of both views. The bulb has disappeared in both versions, for different reasons. Both cut to black on the next step.

The [play guide](../../FLOWS.md#catch-at-the-van-edge) gives the route. [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26 s desktop night, with flashes at 13–14.5 s. It does not include the trial.

## The first step

MEASURED: the [two controller recordings](../../tools/lib/amber-route.mjs) start in the Security office on seed 7. The only input difference through contact is one right trigger at step 3301, when the guard starts sprinting at 55 s. Left grip at step 3452 starts the gesture. The hide request is recorded at step 3465. Entry begins on the next step. On the lit run that is also the catch, at 57.75 s. The body still stands outside the van and the night records no successful hide.

The installed view moves from 1 m to the 0.30 m hiding height behind a black entry fade. The [trial](../../tools/lib/quay-source.mjs) remembers a transition from free play straight to a Lamplighter catch while entering H2 outside the van. Only then does it skip the hiding lift and entry fade. It does not cancel the catch, turn the player, advance the guard into cover or remove the van. The final cut is independent of the entry fade.

The [replay check](../../tools/lib/quay-check.mjs) first rechecks the original recording against its saved result. It compares the trial with the installed game and with a separate simulation of the same inputs. These are two visits to the trial, not two new recordings of the installed version.

| MEASURED | Flashlight off | Flashlight on |
| --- | ---: | ---: |
| Input packets | 138 | 126 |
| Night rule callbacks | 271 | 232 |
| Stereo observations | 25 | 25 |
| Saved stereo layers including diagnostic redraws | 166 | 140 |
| Required identical layers, all matched byte for byte | 166 | 100 |
| Lamplighter wakes / hunts | 50 s / 55 s | 50 s / 55 s |
| Outcome | Hidden at 59 s, hunter gave up at 66.25 s | Caught at 57.75 s |

The dark recording ran to 67.5 s. All 138 packets matched after aligning the clock and draw counter. On the lit recording, 116 of 117 pre-contact packets matched in full after alignment. The initial check failed on the other packet: the first title draw used the loaded gloves instead of fallback blocks. The revised check verifies the glove pose against the next installed title draw, pins the two draw counts and permits that difference only at title packet zero. No night packet gets that exception. The 16 pre-contact stereo observations and the final black cut matched. All eight live catch views before the final cut differed, starting with the black entry frame in the installed game.

## Head control and clearance

MEASURED: in the lit recording, look direction, horizontal position, lens projections, chase decisions and catch aim matched. The view stayed at the actual crouch height from the last free step through the cut. The trial did not move the head to keep it clear. The closest sampled horizontal gap between either lens and the van footprint was 0.445602 m.

The [isolated step and guard checks](../../tools/lib/quay-scope.mjs) exercised the installed and trial code across all 23 hiding places, three hunters and three outcomes. Only one first-step combination changed. The other 206 matched, as did 207 cases with entry, hiding or exit already under way. At the van boundary, inside the footprint and 0.069 m outside it, the normal hiding response remained. Separate standing, crouched, seat-offset and stick-crouch tests followed changing head height, yaw and pitch. Returning to the title reset the exception.

The [ordinary roof and floor guards](../../src/xr/numbers.js#L395) still blacked out at tested eye heights of 0.069 and 0.431 m under the van. The 0.30 m view stayed open. For interrupted entry outdoors, the nearer eye controls the fade against the floor and all sides of the footprint, starting at 0.16 m and reaching black at 0.07 m. The 1,848 synthetic checks included four rig rotations, both eye orders, a corner and multiple heights: 840 black, 504 partial and 504 clear. They are not additional live playthroughs.

The nearest trial creature surfaces across the reconstructed poses were 0.110259 / 0.111924 / 0.105331 m from the midpoint / left eye / right eye. The [0.11 m catch rule](../../config/rules.json) applies to the [midpoint](../../src/creatures/standins.js#L447), not each eye. The shortest midpoint distance was to the stalk at +12. The right eye came closer than 0.11 m to the bulb at +9. UNKNOWN: comfort, motion between these poses and clearance on physical hardware.

## What the van hides

MEASURED: the [eye check](../../tools/lib/quay-eyes.mjs) uses submitted views and paused comparisons at matching times. With the room and light held fixed, a strong response is a change of more than three levels in mean RGB when a part is omitted. The [body count](../../tools/lib/lattice-eyes.mjs) excludes pixels changed by removing the bulb. These counts measure image differences, not recognition. A centre ray may be out of frame while the edge of the bulb is visible.

Each cell reads installed → trial. Paired numbers are left / right. Steps after contact are in sixtieths of a second. A fade value of 1 is full black. The first black view is an entry fade, not the end of the catch.

| Step | Eye height (m) | Fade | Strong body pixels | Strong bulb pixels | First solid surface on the bulb centre ray |
| --- | --- | --- | --- | --- | --- |
| last free | 1 → 1 | 0 → 0 | 0 / 0 → 0 / 0 | 0 / 0 → 0 / 0 | outside / outside → outside / outside |
| contact | 0.3 → 1 | 1 → 0 | 0 / 0 → 0 / 0 | 0 / 0 → 0 / 0 | outside / outside → outside / outside |
| +1 | 0.3 → 1 | 0.944444 → 0 | 0 / 0 → 0 / 0 | 0 / 0 → 0 / 0 | outside / outside → outside / outside |
| +6 | 0.3 → 1 | 0.666667 → 0 | 5,714 / 11,963 → 3,662 / 6,473 | 3,947 / 7,954 → 3,948 / 8,021 | outside / outside → outside / outside |
| +12 | 0.3 → 1 | 0.333333 → 0 | 59,469 / 59,013 → 53,250 / 55,439 | 41,135 / 41,066 → 41,140 / 41,068 | clear / clear → clear / clear |
| +17 | 0.3 → 1 | 0.055556 → 0 | 142,873 / 141,908 → 138,539 / 143,128 | 0 / 0 → 0 / 0 | outside / outside → outside / outside |
| +22 | 0.3 → 1 | 0 → 0 | 229,040 / 225,594 → 231,059 / 226,455 | 0 / 0 → 2,314 / 1,085 | outside / outside → outside / outside |
| +42 | 0.3 → 1 | 0 → 0 | 267,556 / 265,736 → 271,802 / 270,719 | 0 / 0 → 1,415 / 0 | dock_floor / dock_floor → clear / clear |
| +84 | 0.3 → 1 | 0 → 0 | 272,439 / 271,548 → 277,676 / 278,309 | 0 / 0 → 0 / 0 | dock_floor / dock_floor → van / van |
| +85 | 0.3 → 1 | 1 → 1 | 0 / 0 → 0 / 0 | 0 / 0 → 0 / 0 | cut |

The [geometry check](../../tools/lib/quay-arc.mjs) reconstructs all 85 integer poses from contact through +84. Eight of these poses were also saved by the renderer. The reconstruction checks the lens transforms, head, root, bulb and aim against both recordings at those eight poses. It tests the nearest front-facing part of the creature at each pixel centre against the [solid dock mesh](../../tools/lib/amber-eyes.mjs) at each height. It does not claim 85 new rendered frames. Hands, movable objects and shading are not part of this depth comparison.

At 0.20 s the van newly covered 1,035 left and 846 right head samples in the depth model. Of those, 598 and 646 also lost a strong response when the figure was removed in the saved comparisons. The modeled head loss spanned +10 to +14 on the left and +10 to +13 on the right. The response test is independent evidence, not a renderer-supplied object ID. A clear bulb ray and a brighter picture did not mean the head was clear.

The installed bulb lay wholly below the floor from +15 to +84. In the trial its centre remained above the floor, but the mesh crossed it from +25 to +28. The lowest vertex reached -0.014217 m. At +84 the installed centre ray hit the floor; the trial ray hit the van. Both eyes showed zero strong bulb pixels. Raising the view alone did not keep the bulb visible.

Only the eight poses with recorded stereo comparisons are tabulated. New losses count the previously exposed part now behind the van. Newly visible bulb samples were previously behind solid room geometry. Distances are in metres.

| Step | Bulb low | Bulb high | Head newly behind van L / R | Jaw newly behind van L / R | Bulb newly behind van L / R | Bulb newly visible L / R | Nearest surface, midpoint / L / R |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 0 | 1.121135 | 1.240793 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.141482 / 0.155847 / 0.132635 |
| 1 | 1.112756 | 1.232349 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.13439 / 0.149931 / 0.123543 |
| 6 | 1.072562 | 1.19153 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.159852 / 0.175351 / 0.146266 |
| 12 | 0.840505 | 0.971955 | 1,035 / 846 | 0 / 0 | 0 / 0 | 0 / 0 | 0.110259 / 0.114685 / 0.112161 |
| 17 | 0.284767 | 0.537403 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.187981 / 0.193496 / 0.18719 |
| 22 | 0.018279 | 0.332776 | 0 / 0 | 0 / 0 | 0 / 0 | 2,256 / 1,062 | 0.141059 / 0.140023 / 0.140012 |
| 42 | 0.08402 | 0.403938 | 0 / 0 | 0 / 0 | 0 / 0 | 1,367 / 0 | 0.122165 / 0.122333 / 0.122591 |
| 84 | 0.136037 | 0.457821 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0.116982 / 0.117947 / 0.116491 |

## Repeat the check

Use the game files at 856034ec4579f9cd9f31c101ff161e378db49e87 and the test tools in this record. The [in-memory build](../../tools/lib/quay-build.mjs) checks all 133 unchanged resources. Only the JavaScript bundle and its reference in the HTML differ. The desktop client reached the Security office at 12:05 AM game time with 124 replies checked. Each emulated Quest 3 visit checked 126 requests for 125 distinct resources. The renderer was SwiftShader, matching the installed comparison, not a measure of headset or cloud GPU performance.

The [recorder](../../tools/lib/quay-run.mjs) requires the exact [R714 baseline](lead-1179-amber.md#repeat-the-check) as a verified RGB dictionary. Preserve both original files. A fresh capture can differ in asynchronous title draws and is not automatically interchangeable. The commands assume that pinned recording is present; scratch recordings are not committed to the public repository.

Run separately from the project root under the lead’s job monitor. Only the run command needs the exclusive xrGlance renderer slot and a fresh recording directory directly under out/work. For existing visits omit run and replace NEW with the saved directory. For existing pictures omit write and use their directory in place of PAGES. Write only into a fresh destination. No read command plays another night.

```sh
export AMBER=out/work/amber561
node tools/lib/quay-build.mjs
node tools/lib/quay-scope.mjs
node tools/lib/quay-run.mjs run out/work/NEW
node tools/lib/quay-run.mjs read out/work/NEW
node tools/lib/quay-check.mjs out/work/NEW
node tools/lib/quay-eyes.mjs out/work/NEW
node tools/lib/quay-arc.mjs out/work/NEW
node tools/lib/quay-stills.mjs labels
node tools/lib/quay-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/quay-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED: the trial archive held 102 distinct stereo layers, 84 shared with the installed dictionary, in 7,104,101 bytes including metadata. The four JPGs rebuilt byte for byte. Their decoded RGB matched the copies sent to the chat.

SHA-256 receipts:

- Installed and trial packages: 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15 and 5e9856754d5130fdc2093e223f6669c157600171c7ced139fe9e18eecec534b7.
- Installed and trial XR module text: 2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3 and 59852efe49dcb186d1cce8a4ad1190197b60732b645813b332041fb9b97d1a9b.
- Loading dock: d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123.
- Dark and lit visits: df6edc231d6b9c2a1e6b44310d2556e4b711abe2dffc8287cb128961780ca2f4 and e253f9ebdd7e4aa63cf6946c25d241b872b78a90db4a7489f7117e0d1a88c2a5.
- Trial metadata and stereo data: b9e7ca219968503477e17e96622722915704a96f7fc2ffd6056e04d2076fc1ca and 62f10b4510d9cc85fa4781f99ed55ed357f012b1ace351b4f25d5552291f6676.
- Controls and eye measurements: 4299cae8e0cd2efd148346460142e59c6384fee7a9622c10a30a175967d01cba and 1eba800da81ca113385daa4afee3f11d57c26d1c455b3f800b3a26c3613012ab.
- Guard tests and surface reconstruction: 1bd43ac33e925ba42c57b812c354999739a6abccb960516e3d6af95eaa929b3c and c3d078e129422b1296ecdac4625a794197e6de5730d9083d777c59ff9bbf7cdc.
- Picture record: 6aa36ccbefb3cf5ab1dc5af14952140523dbca62f336166518d4932c44320a90.

## The next run

R716: Test the Lamplighter’s lunge at the interrupted H2 entry in isolation. Keep the guard at the existing crouch with head control. Check the path of the head and neck against the van sill and the whole bulb against the floor before rendering. Preserve both eye guards, the van, the dark escape, other entries and catches, and all rule timings. No camera steering, teleport or erased scenery. Reject new obstruction or clipping. Count the height-only trial as the first attempt against the three-try limit.

Start with the head loss at +12, the bulb sweep at +25 through +28 and the two different obstructions at +84. Keep the original and the rejected trial as separate controls. If the geometry cannot clear the sill and floor within the limit, leave the issue open and continue the rough game.
