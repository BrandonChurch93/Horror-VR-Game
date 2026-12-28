# The Listener in the cupboard doorway

Dec 26, 3:38:33 PM MT, lead 1210, R745. MEASURED: The Listener still caught the sprinting guard. Waiting let the guard escape. In the cupboard trial, the visible part of the Listener’s head stayed inside the flashlight cone in both eyes from the first clear view until the cut to black. The last lunge was smaller. The two pictures show a stand-in in a separate test scene. The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the original attack. The test changes neither the camera nor where the flashlight points.

## Pictures

Read left and right as the guard’s two eyes. The numbers after a plus sign count simulated steps from the moment the Listener catches the guard, at 60 steps per second. The entry fade clears at +17 and black begins at +85. These are depth diagrams, not lit frames from the game or a headset. They show a scripted view, not what the guard would see after turning away.

- [1612: take the test out or keep it](../../deliver/Horror%20VR%20Game%20-%201612%20-%20Removing%20the%20cupboard%20trial%20or%20leaving%20the%20doors%20open%20at%20the%20same%20step%20in%20stereo%20depth%20-%201280x2100.jpg). In the first row the blue head has just come through the opening. The other rows show the very next step twice. Remove the trial and the old doors hide all but a sliver of the head. Keep it and both ears are still visible.
- [1613: the beam on the head](../../deliver/Horror%20VR%20Game%20-%201613%20-%20How%20much%20of%20the%20Listener%20head%20falls%20inside%20the%20flashlight%20cone%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Green is the core, amber the edge and red outside. The same flashlight points at the original attack in the first row and the trial in the second. The last pair is the trial just before black. Only the head is coloured. A grey jaw or ear is not a measurement of how dark it looks.

## The guard and the Listener

MEASURED: The [ten controller recordings](lead-1203-riser.md#ten-approaches) each ran from the title twice in new scenes, first with the installed meshes and then with the test available. A third run on the interrupted entry deliberately stopped the test. All 21 used the same game and the simulated VR input path. The scene observer sees drawing requests, not WebGL pixels.

| What the guard did | What happened in both versions | Did the test switch on? |
| --- | --- | --- |
| Sprint and let go at 199 mm | Caught outside at 267.75 s | No |
| Same sprint, finish the pull at 201 mm | Entry accepted on body step 16,044, entering at 16,051, caught at 16,066 at 267.75 s | Yes, on this entry only |
| Stop and let the Listener pass, take a fresh grip and leave cover | The guard got out at 289 s | No |
| Take one more 16.667 mm step during the search | Caught at 270 s | No |

The [earlier pull measurements](lead-1209-scuttle.md#the-two-pulls) are rounded to the nearest millimetre. They are not arbitrary safe distances or a promise that the same timing works on a different night. All ten sets of body steps, night events, uses, outcomes and VR session records matched the original controls. Across these runs there were 13,313 main requests, 26,626 eye views, 27 tablet requests and 4,585 sampled VR state comparisons. Fifteen runs included a fresh Night 2. The numbers are counts, not a frame rate.

## Taking the trial out

The [test mount](../../tools/lib/wicket-mount.mjs) selects the recorded entry by the night, cupboard, last stride, pose, catch origin and actor. It uses [the existing C motion](lead-1209-scuttle.md#where-the-head-crossed-the-steel), not a fourth motion. It waits for the game to aim the flashlight, then replaces the metal and actor only during the main view request. It leaves the tablet feed alone. A finally block puts the original meshes back in the original order, even on an exception.

MEASURED: Each of the three runs of this pull had 16,066 body steps, 1,072 night updates and 607 main requests. The [observer](../../tools/lib/wicket-observe.mjs) read the submitted triangles before restoring the room. It compared all 1,474 metal and 472 actor triangles to the separate calculation of the door swing and pose. The greatest vertex difference was less than 1.44 × 10⁻¹⁴ m. The five new metal geometries include eight reversed faces for the lining. The test borrows the actor meshes’ geometry and original materials. It released only the five it owned.

- Left running, the test replaced 85 requests, +0 through +84. It released the test pieces at black. The title returned at +180 and the next night began on seed 20.
- Stopped deliberately at +17, the test replaced 18 requests. The interruption came after the observer read the first unfaded pair. The following step was entirely original: 1,334 / 1,299 head samples behind the shut doors, instead of 22,980 / 23,831 with the trial still running. Every pair from +18 through +84 matched the original.
- The other nine routes never switched. The [paired replays](../../tools/lib/wicket-replay.mjs) compared both eye transforms, light poses, tablet views, state and scene after each main request. The original geometry buffers were checked separately. No extra actor or missing door persisted. The recorded run exited VR back to keyboard and mouse.

## Where the beam falls

The [angle test](../../tools/lib/wicket-cone.mjs) starts with the nearest opaque surface at each of 640 by 640 sample centres in each eye. It reconstructs a point from depth and measures the angle at the flashlight, not at the eye. The full-strength core ends at 0.39 radians and the cone at 0.52 radians. The percentage is the fraction of visible head samples in either zone. It excludes the jaw, ears, hidden surfaces and background. A head hidden completely has no percentage.

| Step | Original, left / right | Trial, left / right |
| --- | --- | --- |
| +17, fade over | No head in either eye | 21,080 / 20,335 head samples, all inside |
| +64, least coverage in the original left eye | 29,797 of 183,144 / 32,363 of 182,042 inside, rounded to 16% / 18% | 40,614 / 40,642, all inside |
| +84, just before black | 80,006 of 225,125 / 82,157 of 225,264 inside | 37,504 / 37,445, all inside |

MEASURED: Two runs matched, each with 510 depth maps, 2,193 ray checks and 3,540 independent angle checks. Across the 68 unfaded steps both trial eyes had some head, jaw and both ears in view. All 136 head views fit inside the cone: 4,931,019 samples in the core, 365,292 at the edge and none outside. Parts of the jaw and both ears fell outside the cone. These counts do not mean that the whole face was illuminated.

The original had more head in the cone at +84 in absolute samples, even though the trial had the better percentage. The [whole stand-in](lead-1209-scuttle.md#what-reached-each-eye) covered 28.88% / 28.85% of the trial eyes versus 80.69% / 81.78% in the original. The extra space above the ears may weaken the scare. UNKNOWN: the actual brightness, shadows, contrast, impact of the lunge, foot sliding, neck overlap in motion and headset comfort. Keep the trial separate until a lit comparison can settle those questions.

## Repeat the check

Use Node 20.20.2 in the project root. Run one command at a time under the disk guard. Use an unused directory for the [picture rebuild](../../tools/lib/wicket-stills.mjs). The two cone runs must agree before comparing the picture record and both JPG files.

```sh
node tools/lib/wicket-replay.mjs clean
node tools/lib/wicket-replay.mjs chase hold twitch wait release quiet sprint rush brake
node tools/lib/wicket-cone.mjs
node tools/lib/wicket-cone.mjs
node tools/lib/wicket-stills.mjs labels
node tools/lib/wicket-stills.mjs write out/work/compare-wicket
node tools/lib/wicket-stills.mjs read out/work/compare-wicket
```

MEASURED: Both picture rebuilds matched the originals. The two sent files matched every decoded RGB sample. The checks below use SHA-256 apart from the game tree.

- Game tree 3935a436e984b335961fce5fde3a03bbc0001aee. Previous recordings 05c8431264a6d8665d4b1c28b86b1ed135163ef7f94f403d6f85e7b395b19860. Retained motion 44c2a8d8ef89e54dafce5c349110e5ab5d9e3e1d83448a2e1ba2cdc8ba0e319c. Previous depth check eefb829c3c0df1649239ae60d3f891c3ea52928c74d16dac8bd004c2a4c6b406.
- Ten cases d835cdb387d67fb7bd13290c93225f1e5f175a6b8a10aa99c61e9aa8ba7eb4a2. Interrupted entry bc0a98b5c7bb519deec2d7710f91f57a7b16bcd6764931424238c0f4941909c5. Full trial poses 9ea24c3bc020e68084f5eccee09cfdbc30fc3aa2f4caa5185d3829745a6e9a60. Trial removed 0914318cede43905b943ba343d7395275d2363d44fff6c8121ac22e500300fc6.
- Beam check b9870bde31b5305036952cdcfc8f4adeee713c12420eba4383889f16caf60a2e. Picture evidence 07be8a6ae9b628b2946e96519b2f07c730a9c9a3410dcb8629b5fdc151e1616b. Picture index 9a3590fd532cfe24ebc89586a940edb5aade006e45a4a2516045718b831d7bba. Combined check 113c3d7e54df056aa4caef948b895d5a2a005933b4b4123b9f1785afa0b175a8.

## The next run

MEASURED: The final picture rebuild started with 2,105,400 KiB free, below the thresholds for a browser or XR recording. The [paired sarcophagus recording](lead-1196-crosshand.md#what-changed-hands) stays first once there is room. The [cleaning cart](../../src/game/things.js#L564) still uses a plain block for the spray bottles the guard can throw.

R746: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise build the throwable spray bottles for the Service corridor cleaning cart (N12) in place of the plain block. Keep the cart distinct. Follow the same item from the upright and fallen cart through pickup, carry, throw, landing and a second grip. Preserve the noise and the Listener’s response. Keep the cupboard and dawn trials separate for recording. No fourth cupboard or Staff locker motion, and no installation based on depth alone.
