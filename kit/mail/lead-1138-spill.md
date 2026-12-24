# R673: getting the cameras back after the boiler escape

Dec 24, 2:51:35 PM MT. Lead 1138, job 520, status 430. Rough Phase 5 with the existing Phase 4 Listener stand-in. [Play the route](../../FLOWS.md#from-the-boiler-gap-to-the-camera-recorder).

MEASURED in emulated VR: The Listener caught both sprints in the Great Hall, at 313.75 s and 319.5 s. Walking restored the recorder at 343.5 s and sneaking at 370.25 s. The walk is the quicker of the two successful returns. On this particular night it also avoids a hunt. This is a controller and camera test on the [existing game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985), not a change to enemy behavior or a claim about other nights.

## Five attempts

All five visits began at the title on Night 1, seed 12. Each repeated the [run past the chiller](lead-1137-chiller.md#five-outcomes), including the first display in cover, the breaker clearing at 116.75 s, hiding at 122.75 s and the search ending at 129.5 s. The guards share the same first 434 packets through step 7964 (74107f0060905df8aa41bef345390af03aec89f12a2a3c67d0f5227d0e0d0728) and the first 531 rule callbacks. The [route](../../tools/lib/spill-route.mjs) uses fixed points, smooth turns and stick movement. It never reads the hunter to steer or moves a player to a saved position. The [replay](../../tools/lib/spill-replay.mjs) starts again from the beginning, with the actual hand and recorder pieces.

The Listener woke at 270 s. The camera server failed at 291.25 s, on rule step 17475. The guard was still between the boilers. X at 17477 brought up the outage card, the line “Broken: Cameras (Security office)” and no new camera exposure. X at 17538 put the tablet away.

At 17584 an open left hand swept 151 mm along the inside edge without a use request. Starting a fresh grip at 17604 and sliding 149 mm by 17610 still gave no request. At 17611 the 151 mm hand motion took the edge to its 150 mm limit and sent one request. The next eligible rule step took it at 17625. The body was exiting at 17626 and free in the Plant room at 17671, at 294.5 s. In the delayed run each of those hand and exit events was 600 steps later. The first display of the free body can be later than the first free step. The sprint and walk show 17690, the paired sneak displays include 17671.

| Attempt | After the alert | Hunt | Result in night seconds | Camera 2 at the end |
| --- | --- | ---: | --- | --- |
| sprint | Click to run | 311 | Listener catch at 313.75 | Not reached |
| later | Wait another ten seconds, then the same run | 316.5 | Listener catch at 319.5 | Not reached |
| shallow | Sneak, touch 5 mm | None on return | Still broken at 373.25 | No picture |
| restore | Sneak, press 8 mm | None on return | Repaired at 370.25 | Great Hall |
| walk | Full tilt without clicking, press 8 mm | None on return | Repaired at 343.5 | Great Hall |

MEASURED: the [paired test](../../tools/lib/spill-check.mjs) matches the first 101 movement and hand packets after the extra wait, including position, heading and pace. Both sprints end in the Great Hall before the Lobby arch. One catch is at step 18826, the other at 19171. Each ends with one repair and two hiding places used. Later is a real shift in the patrol, not a delayed replay of the same contact.

The columns give the step of each doorway crossing, not the end of a display packet. D5 is the Plant door, D12 the entrance to Antiquities, D14 the Great Hall, D16 the Lobby and D21 Security. The last column is distance walked or run after becoming free, in metres. A dash means that the guard never got there. The check tests the actual segment against the clear width and limits every free movement step to the configured speed.

| Attempt | D5 | D12 | D14 | D16 | D21 | Metres |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| sprint | 17888 | 18052 | 18491 | — | — | 41.87 |
| later | 18488 | 18652 | 19091 | — | — | 29.27 |
| shallow | 18191 | 18581 | 19678 | 20778 | 21524 | 53.13 |
| restore | 18191 | 18581 | 19678 | 20778 | 21524 | 53.13 |
| walk | 17989 | 18229 | 18888 | 19504 | 19967 | 53.10 |

## A touch and a press

MEASURED: both sneaks have identical body positions, yaw and pace. The first 1,450 rule callbacks are identical. The controller streams differ only in the left-hand reach along the button normal, on 49 packets between 21706 and 22286. Both fingertips reach the centre of the same button. Depth here is measured past its resting face, not the visible travel of the cap.

- With a 5 mm reach at 21741, less than the configured 6 mm, the recorder did not move or credit time. The timer stayed at eight seconds. After release the camera selector still worked but the outage card persisted. No camera was sampled after the outage.
- At 8 mm the left index finger began pressing at 21741. The player earned four seconds by 21981. All 32 quarter-second updates were required. The repair landed on 22215 and the green signal and cleared prompt appeared at 22216. On the walk the corresponding steps were 20143, 20610 and 20611.
- On the successful sneak, Camera 1 refreshed at 22312 and 22356. Switching to Camera 2 gave exposures at 22358 and 22403. The corresponding steps on the walk were 20714, 20758, 20760 and 20805. Both tablets read “Nothing broken right now.” Camera 2 was the Great Hall. None of the four new views in either visit was a pre-outage exposure.

## What reached the eyes

MEASURED: in the moving sprint at 312 s the stand-in is at the right edge. Removing it changes 729 / 718 pixels strongly in the left / right eye, including 199 / 195 in the projected head. At 312.75 s the forward view has no such pixels. At contact on that run the figure is out of frame. At lunge age 22 both eyes show a large, pale head, not a finished face. A positive hunt or draw flag is not proof of visibility. UNKNOWN: whether a player would recognize the first glimpse in time. No hidden enemy was made visible through a wall.

On the delayed run at 317.75 s the Listener is barely visible to the left of the mammoth, with only 82 / 86 strong head pixels. Neither eye clears the contrast grid. One second later the figure at the lower right clears it in both eyes. Neither eye gets a strong pixel at contact or six steps later. At ages 22 and 42 both get a large bright head. At age 85 both are black. The first glimpse and the blank face are open issues. Neither counts as approved creature art.

The [eye check](../../tools/lib/spill-eyes.mjs) compares a moving display with the same view held, the Listener alone removed and the view restored. The night clock freezes at contact. Age is the number of subsequent catch steps. The projected part count is geometric. Strong counts require the absolute difference of RGB sums to exceed nine. Head counts apply the same test inside the projected head. Grid asks for at least 12 four-by-four cells changing by more than 12 luma units with a mean difference of at least 16. Results are left / right. A geometric projection can still be black at the end of a catch.

| Attempt | Step | Age | Night s | Pace | Parts | Strong | Head | Grid |
| --- | ---: | ---: | ---: | --- | --- | --- | --- | --- |
| sprint | 18390 | 0 | 306.25 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18661 | 0 | 311 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18735 | 0 | 312 | run | 9 / 9 | 729 / 718 | 199 / 195 | yes / yes |
| sprint | 18780 | 0 | 312.75 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18810 | 0 | 313.25 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18820 | 0 | 313.5 | still | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18825 | 0 | 313.5 | still | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18826 | 0 | 313.75 | still | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18826 | 6 | 313.75 | still | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sprint | 18826 | 22 | 313.75 | still | 9 / 9 | 323,056 / 318,164 | 252,591 / 252,322 | yes / yes |
| sprint | 18826 | 42 | 313.75 | still | 9 / 9 | 352,385 / 342,680 | 267,842 / 266,659 | yes / yes |
| sprint | 18826 | 85 | 313.75 | still | 2 / 2 | 0 / 0 | 0 / 0 | no / no |
| later | 18991 | 0 | 316.5 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| later | 19080 | 0 | 317.75 | still | 9 / 9 | 365 / 368 | 82 / 86 | no / no |
| later | 19140 | 0 | 318.75 | run | 7 / 7 | 4,835 / 5,093 | 859 / 1,143 | yes / yes |
| later | 19155 | 0 | 319 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| later | 19170 | 0 | 319.25 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| later | 19171 | 0 | 319.5 | run | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| later | 19171 | 6 | 319.5 | run | 1 / 1 | 0 / 0 | 0 / 0 | no / no |
| later | 19171 | 22 | 319.5 | run | 9 / 9 | 328,907 / 324,794 | 260,370 / 258,999 | yes / yes |
| later | 19171 | 42 | 319.5 | run | 9 / 9 | 347,792 / 339,303 | 261,967 / 259,672 | yes / yes |
| later | 19171 | 85 | 319.5 | run | 2 / 2 | 0 / 0 | 0 / 0 | no / no |

The separate tablet comparison removes the words, the tablet and both, checks for a restored moving view and counts the projected surfaces per eye. Exposure is the zero-based index of the latest actual camera capture. It can still point to an old capture while the visible face is the outage card. Face counts changed pixels. Tiles count buttons with a changed pixel reaching at least 128 in a channel. Status counts such pixels on the second line. Lost counts pixels hidden entirely by another prompt across the measured surfaces. These are not user reading scores.

| Visit and step | Camera | Face | Exposure | Face pixels | Tiles | Status | Lost |
| --- | ---: | --- | ---: | --- | --- | --- | --- |
| shallow 22356 | 1 | card | 2 | 37,158 / 38,239 | 9 / 9 | 424 / 438 | 0 / 0 |
| shallow 22403 | 2 | card | 2 | 37,161 / 38,238 | 9 / 9 | 424 / 438 | 0 / 0 |
| restore 17477 | 1 | card | 2 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| restore 17537 | 1 | card | 2 | 37,160 / 38,237 | 9 / 9 | 234 / 241 | 0 / 0 |
| restore 22312 | 1 | picture | 3 | 24,720 / 25,107 | 9 / 9 | 0 / 0 | 0 / 0 |
| restore 22356 | 1 | picture | 4 | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 0 / 0 |
| restore 22357 | 1 | picture | 4 | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 0 / 0 |
| restore 22403 | 2 | picture | 6 | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 0 / 0 |
| walk 20758 | 1 | picture | 4 | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 0 / 0 |
| walk 20805 | 2 | picture | 6 | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 0 / 0 |

## Software capture

MEASURED: the recorder test reached the final camera switch on the walk, but the first recording hit its time limit before the walk was safely stored. The probe and four other visits were complete. I verified the saved hashes of those five and ran just the walk again from the title. Both partial images at 20103 matched the new ones byte for byte. The table counts only complete visits, not the interrupted copy.

MEASURED: 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Quest 3 emulation, not a physical Quest, real-time movie or hardware benchmark. [Input programs](../../tools/lib/spill-live.mjs) 8483a20ef8a88ece7f3eaf39c33db6d3d04a5bdd6740819c592cc4eddc1c6615. Original game tree 05adbe3bb7e1c59ea2122dc3a985e2ff09909e04, owner 53c3de7ab10a03b5ff1d40bde5e90026c4b7ebea, package c76d76af5b79322fc1aa34ef33075bc4b546c472a200dcee99268623543c8a62, stage a9aac71ada3feefd33df2002d9f5ee47ad4c3a9af3747b7089b5f321f86d0e53. No game file changed. The record uses gameplay and camera evidence from the same installed package.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Layers | Exposures | End night s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4,384 | 293 | 1 | 6 | 0 | 73 |
| sprint | 727 | 18,826 | 1,256 | 12 | 48 | 3 | 313.75 |
| later | 713 | 19,171 | 1,279 | 10 | 40 | 3 | 319.5 |
| shallow | 842 | 22,403 | 1,494 | 5 | 24 | 3 | 373.25 |
| restore | 842 | 22,403 | 1,494 | 25 | 98 | 7 | 373.25 |
| walk | 805 | 20,805 | 1,387 | 5 | 19 | 7 | 346.5 |

- Five 144 px per-eye controls compared to the independent rules and motion replay: eaefcee6f096c3ac529f4a0e6a7e7c2b61ae7ea48d2848a6a7ac6fb43825c497. The first control pass stopped on a held comparison at 22403. A refresh could arrive within that comparison. Two ordinary release displays after each button press isolate the live shutter without changing elapsed game steps or forcing an image update. The two earlier sprint recordings were unchanged.
- The [full-size software recording](../../tools/lib/spill-software.mjs) has a separate index e0180bc89c42037694a291dae3ea259de30206c25a98e61c97a4c6554f9d05e1. It uses one probe and the five attempts at 640 px per eye. Each loaded 126 requests for 125 distinct resources, with no failed or blocked requests or page errors. 4,023 packets, 7,203 rule callbacks, 58 stereo samples, 235 layer records, 133 exact copies, 23 exposures and 0 moving-versus-held mismatches. The 108 evidence files comprise 102 lossless images or differences and six compressed logs, 29,891,762 logical bytes.
- Recomputed summaries d07fdd472484d7b2feaf352eb1ea42770a8f75e2bbf9eb1223924b8fb4cedcda, eye record 00305ceaf9a5fc30f7e1cede70182412fc70dd7d1bccb57117f674823e8511d4, findings b8ade8c768312e7c6fe21d71962a5b503ed2ca82cf80c71a6a10896f720675ab. A [separate reader](../../tools/lib/spill-guards.mjs) checks both resolutions, splits and recounts both eyes without using the first eye meter, checks matched button views without the prompt and rejects swapped eyes. Independent result 82b6b0263268feecf0a73cac9a2a162be6793178e168bb1390636d07dd66ec8d. Reassembling the extracted reader reproduced the previous module exactly. The earlier trolley return and open-hand-only checks also ran.
- At 2:26:47 PM MT a single managed T4 request was refused: “Managed GPU unavailable: bootstrap returned \"brokered_sandbox_required\". Tell the user and start no GPU work.” No app, call ID, volume, GPU render or receipt. Reported once to Partner. Inspected the new sandbox command help only. No retry, alternate provider or personal computer. UNKNOWN: hardware result.
- Local QA reproduction from the records checkout with dependencies and the staged game: use [the read-only commands](../../FLOWS.md#reproduce-the-recorder-test). The writer uses the local game package, not a live preview. For a new recording use a fresh output directory under the project job lock, not an overwrite. The software check does not satisfy the managed GPU or signed-out Quest test.

## Pictures

MEASURED: four [1280 × 2100 sheets](../../tools/lib/spill-stills.mjs), three full-size stereo rows each. No crop, relighting or substitution of held frames. Viewed all four in full and checked all twelve rows against the recorded live frames. Record 6e3036873de169f87645e2f62b4396564b94361f3b345b18f3e9e4fd80b18796.

- [1372](../../deliver/Horror%20VR%20Game%20-%201372%20-%20Camera%20outage%20and%20the%20left%20grip%20exit%20from%20the%20boiler%20gap%20in%20emulated%20VR%20-%201280x2100.jpg): the outage card from between the boilers, the successful left grip and the first free step.
- [1373](../../deliver/Horror%20VR%20Game%20-%201373%20-%20Listener%20stand-in%20closing%20in%20beside%20the%20mammoth%20on%20the%20delayed%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): the delayed sprint, from the faint glimpse by the mammoth to the right edge and the lunge.
- [1374](../../deliver/Horror%20VR%20Game%20-%201374%20-%20Quiet%20approach%20and%20the%20recorder%20repair%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg): the quiet way through the Great Hall, four seconds of work and the green signal.
- [1375](../../deliver/Horror%20VR%20Game%20-%201375%20-%20Camera%202%20after%20a%20shallow%20press%20and%20both%20restored%20feeds%20in%20emulated%20VR%20-%201280x2100.jpg): Camera 2 still offline after the shallow touch, then the restored Lobby and Great Hall feeds after the deeper press.

## Next playable step

R674: take this same guard beyond the recorder. From the title replay the R673 walk with the successful left finger press through the fresh Great Hall feed at step 20805. Lower the tablet, try for cover with ordinary sticks and a real grip, and compare a quick getaway with a quieter one. Follow the surviving route to the third actual alert and try to fix it. Retain any pursuit, catch or failed grip and show what reaches both eyes. No skipped time, save, moved enemy or teleport. Check current managed GPU instructions first and use a time-limited managed T4 for changed views if available. Do not repeat job 520 or its refused submission.

UNKNOWN: human recognition, grip comfort, physical Quest performance, full-night balance, signed-out access today and the current private preview revision. The Listener is still a stand-in. No score, quality round, phase gate or deployment.
