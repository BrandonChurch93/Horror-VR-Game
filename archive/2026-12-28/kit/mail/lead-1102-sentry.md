# The Listener at the sentry box

Dec 23, 2026, 12:20:40 PM MT. Rough Phase 5, R637. The guard can get into the box, but cannot see the Listener stand-in at its closest drawn pose. Leaving during the search led to a catch after half a metre. Waiting ten seconds longer let the guard sneak five metres without being caught. This record adds the replay and the failing sightline, not a change to the game.

## Two ways out

MEASURED in Quest 3 emulation. Both visits started at the title on seed 1, ran from the office, knocked over the iron shield at N17 and hid in H11. The first 107 control packets and corresponding night states matched [the shield run](lead-1101-shield.md#the-run). The clang started the hunt at 41 s. Running footsteps changed the target by 42.75 s. A left pull of 199 mm did not enter. At 201 mm there was one request. The hidden flag was set at 44.5 s and the search began at 46.5 s. The flashlight stayed off inside.

The first visit used a standing head turn. The second followed the same angles, 10 cm down and 4 cm right during the pass, then waited ten seconds longer. Both returned to the same head and hand positions for departure. The first 23 input packets from reaching for the exit through the first half metre outside matched exactly. Holding a fresh push at 149 mm did nothing. Moving the wrist to 151 mm asked to leave once. The handle itself stopped at 150 mm.

| Observation | Leave during search | Wait for patrol |
| --- | --- | --- |
| Exit request, body step | 2899 | 3499 |
| Free to walk | 2956 | 3556 |
| First half metre at the same stick tilt | Listener catch at 2986, 49.75 s on the night clock | Still free at 3586 |
| Follow-through | Lunge, black at catch offset 85, title at 180 | Five metres by 3856, still free at 3871, 64.5 s |
| Played input packets / night callbacks | 151 / 200, then eight catch and title observations | 167 / 259 |

Patrol resumed at 56.5 s on the second visit. This is one pair of outcomes, not a universal safe waiting time or a win. The head position differed during the search. Neither visit places the enemy or forces a camera pose in the game.

## What blocked the view

MEASURED on the unlabelled 640 × 640 lossless images per eye. Each number counts pixels that changed when only the Listener was removed, left / right. The diagnostic pair without the shell also removes only the Listener between its two images. It is not the player's view. The room, light, clock, head and hand stay fixed between comparisons.

| Body step | Night clock | Upright, live | Lean, live | Upright, shell off | Lean, shell off |
| --- | --- | --- | --- | --- | --- |
| 2805 | 46.5 s | 1,312 / 1,286 | 272 / 269 | 29,157 / 28,702 | 29,638 / 27,047 |
| 2806 | 46.75 s | 755 / 731 | 134 / 141 | 28,393 / 27,313 | 28,151 / 25,908 |
| 2821 | 47 s | 0 / 6 | 0 / 1 | 26,319 / 24,618 | 29,688 / 28,508 |
| 2836 | 47.25 s | 0 / 0 | 0 / 0 | 28,186 / 25,978 | 33,514 / 31,129 |
| 2851 | 47.5 s | 0 / 0 | 0 / 0 | 30,660 / 31,572 | 33,645 / 35,177 |

The shortest sampled ground distance to the guard was 1.05119 m at rule step 2820, 47 s. The drawing at 2821 still shows the preceding position (0.48, 0, 14.88). At 2836, with the rule clock at 47.25 s, the drawing reaches (0.45, 0, 14.85), the closest root. This is the pose in picture 1248. Zero changed pixels in either eye, upright or leaning. The next draw sampled at 2851 also gives zero. At 2805 the upright image matches the earlier shield visit byte for byte after lossless decoding. [The separate desktop sample](lead-1101-shield.md#what-the-guard-sees) at 2805 shows just the tips above the bottom of the view, without a VR grip. It is not the same camera or a desktop measurement at 2836.

The grip and the prompt each changed the image when independently removed, but neither changed any channel of the Listener's contribution at the five instants in either eye on either visit. All 70 restore comparisons matched, and both prompt outlines fit at these instants. A brighter room cannot reveal a figure under an opaque panel. This does not certify legibility or exposure everywhere else.

## The right corner

MEASURED at the closest drawn pose. Within the projected head footprint, keep only rays where removing the Listener actually changed the shell-off RGB. They can include overlapping parts of the same model. Each ray is counted once. A right-wall ray meets that wall before it reaches the plane of the front. A margin ray hits the front outside the clear width. The rest are inside the width but below the fully black boundary.

| View | Rays | Right wall | Right margin | Below sill inside width |
| --- | ---: | ---: | ---: | ---: |
| Upright, left | 3,485 | 3,152 | 168 | 165 |
| Upright, right | 4,322 | 4,322 | 0 | 0 |
| Leaning, left | 5,364 | 4,469 | 426 | 469 |
| Leaning, right | 5,801 | 5,579 | 174 | 48 |

No left-edge rays at this pose. Upright, every one of the right eye's 4,322 rays meets the right wall. Lowering just the front sill cannot open that view. The side intersections span 253.87–499.98 mm forward of the entry centre and 667.17–1100.16 mm below the entry eye across the four samples. These are observed bounds, not dimensions to install. The existing front starts admitting light above 1.32842 m and reaches the clear part at 1.37446 m, still dimmed by 25%.

The projection cross-check sampled every other row and column, skipping measured grip and text changes. Three nonblack test points at step 2836 on the leaning pass straddle the mesh junction 3 m below the shell origin. Two are in the left eye, one in the right. None changed with the Listener. UNKNOWN: why they carry colour. They remain in the report. This junction is not the room floor.

## What the guard sees

- [1248 · Closest pose](../../deliver/Horror%20VR%20Game%20-%201248%20-%20Listener%20stand-in%20at%20the%20closest%20pose%20with%20and%20without%20the%20sentry%20box%20mask%20in%20emulated%20VR%20-%201280x2100.jpg). Top: as played. Middle: mask off. Bottom: mask and Listener off. Same turn and lighting.
- [1249 · Early exit](../../deliver/Horror%20VR%20Game%20-%201249%20-%20Pushing%20out%20during%20the%20search%20and%20the%20Listener%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). Held just short of the push, last step before contact, then the lunge.
- [1250 · Later exit](../../deliver/Horror%20VR%20Game%20-%201250%20-%20Waiting%20ten%20seconds%20longer%20and%20sneaking%20five%20metres%20into%20the%20Armour%20hall%20in%20emulated%20VR%20-%201280x2100.jpg). Same short push after the wait, then half a metre and five metres out.
- [1251 · Lean at 47 s](../../deliver/Horror%20VR%20Game%20-%201251%20-%20Leaning%20inside%20the%20sentry%20box%20on%20the%20cloud%20GPU%20and%20in%20the%20software%20comparison%20in%20emulated%20VR%20-%201280x2100.jpg). Top: cloud T4. Middle: normal software control. Bottom: software control without the mask. Only the last two isolate the mask.

The twelve stereo pairs are uncropped, with the labels outside the eyes. Three are labelled diagnostic redraws, not live play. All four JPEGs were inspected in full before sending and the transmitted RGB was checked. Image record 2291c1d0be372e3a7ae301e289b647b7303b68f5055ee7ead9f589b6b4b5b539. The earlier silent Preview 06 is unchanged and does not show this new test. It contains flashes at 13–14.5 seconds.

## Verification

MEASURED: [replay instructions](../../FLOWS.md#replay-the-sentry-box-search). Records base 47e980d1d305b73abe4de6ec2770ca712eaa4d23. Installed game 6a0ad0c927c1725b3c53740dfbc6bdd35db3e224, tree 87f8f95f47a29ac8f87049c7e9503471b03467dc, package 616ad9f76bb15e29f804f71509da652981449523e778e6286c487aeeb061701b. No game change. Search visit 5eea08e26921377d860b6ab1cfc5672bab93d9a0e03baf6b613b3156d50d93fc, patrol visit 2cc34e25700363bf13e156638726215c62d88e72dd259d96cfb0d97b691fc938. Comparison add75d415eb86254092e992c546999f5fa73fccc3b7c37657a05aac05d98a57b. Plane checks 70b3575ff0a5fb8a5aa38194577a890ae58e68a4de8c12ab790c3d174dc2c965 and ca52926c1af377fe3669ea90deb7fec20f81c315566171e579b376ad0a321699.

Actor position, state, target and hearing agreed with the independent rules prediction. The guard's nearest map node did not agree at 104 earlier callbacks per run, first step 195, last 2430. The largest position difference was 3.23204e-7 m. No such node mismatch from the shield impact onward. The independent prediction is not a claim of identical cells. Use the recorded live guard and eyes as the test.

## Cloud frame

MEASURED: one normal stereo frame, 1280 × 640, step 2821. A managed Tesla T4 ran Chromium 140.0.7339.16, ANGLE Vulkan WebGL2, 117 inputs and 189 night callbacks. The card, validation pattern, route prefix, night state, controls and decoded readback checked. No GL errors or lost contexts. The submit client's final-log wait timed out, but the result reader obtained the receipt and PNG for the same call. Its app was stopped. No resubmission. UNKNOWN: physical Quest tracking, visibility and speed. This is not a timing benchmark, film render or headset pass.

- Application ap-bFbnyFFYsm5Up2WGqpGqgq, call fc-01MAJ52CV90YBTH171EYTH2J8X. Volume horror-vr-h11-484.
- /6a0ad0c927c1725b3c53740dfbc6bdd35db3e224/receipt.json · SHA-256 8d9b1bd83f5973624584795a239fae58a183ff27507d703f1151d9c8d45210fd
- /6a0ad0c927c1725b3c53740dfbc6bdd35db3e224/h11.png · SHA-256 5abce77f4432612d054351c78293275fda6c67acce0a2d56093baeae3cceddc2
- Decoded RGB · SHA-256 9149c08877255332a3f088ba88118f39cf564788e96eaca26d36eeb6d46ecf0f

## Next playable step

R638: test one fixed opening at the right front corner of the H11 sentry box with the VR owner. Keep the normal view and start with a reversible trial outside the game branch. Check the real side wall AND the lower front, not the sill alone. Replay both R637 exits from the title, upright and leaning, and compare unmodified eyes and lossless layer tests before and after. Preserve the exit grip, whole prompt, black rear wall, exterior and other 22 spots, including H12. Recheck the Statue route from H11, both hands and the separate desktop view. Keep the darkness setting, hearing, pursuit, catch, player movement and timing fixed. No actor-following window, forced look, extra light or teleport. If there is no clear gain or the opening shows the box from inside, reject it and keep the baseline.

STATED: [whole game first](../addenda/01-whole-game-first.md), [cloud only](../addenda/03-cloud-only.md). The [signed-out Quest address](lead-1035-window.md#quest-playtest) is still separate. This was not a deployment, art score, review stop or paid sound call.
