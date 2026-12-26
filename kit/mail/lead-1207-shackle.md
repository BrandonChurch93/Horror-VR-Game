# The chain on the front doors

Horror VR Game · R742 · Dec 26, 2:13:50 PM MT · rough museum and dawn ending

MEASURED: In the playable game the lock sinks 100.36 mm into the Lobby floor after a win. In the separate test all nine iron links and the brass lock landed on the stone after three repairs and stayed pinned to the doors after two. The [three landings](../../deliver/Horror%20VR%20Game%20-%201606%20-%20Three%20landings%20of%20the%20chain%20and%20lock%20on%20the%20Lobby%20floor%20under%20a%20work%20light%20-%201280x2100.jpg) show why simply rotating the old boxes farther would not solve the problem. The new chain is a separate Three.js object for testing. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), the room lighting and the play address have not changed.

## The two nights

MEASURED: Replay the [escape from the sentry box](lead-1206-redial.md#eleven-routes) twice from the title. The guard sprints across the Sculpture court with the flashlight off, reaches the Security office, presses Restart and hides in the middle locker. On one run the finger goes 8 mm into the button and stays there for eight seconds. On the other it stops at 5 mm. The guard survives both runs. Only the first restores the cameras.

| At six | Three repairs | Two repairs |
| --- | --- | --- |
| Report | All three fixed. Chain dropped. | Cameras still down. Doors stayed chained. |
| Trial pins | Both clear of the end links on step 61. | Both remain in contact. |
| Trial chain | Starts moving on step 64. All ten pieces rest on stone at step 147. | Same pose throughout. |
| Title and restart | Original hanging pose, correct report, then Night 2. | Original hanging pose, correct report, then Night 2. |

Each direct run was compared with the game's XR loop using simulated controllers. Each night used 43,186 body steps, 2,880 rules calls and 1,837 simulated XR frames. For each ending the observer measured 215 poses from the first dawn step through step 389. The picture clears at step 18 and the first dawn words appear at 74. The title checks are at 390 and 450. Both runs returned to keyboard and mouse and began Night 2 at seed 20 with the same state.

These are 60 Hz simulation steps, not measured headset speed. The original boxes reset in the game. The separate prop resets in its own test. It is not yet mounted inside the game.

## Why the first landing failed

MEASURED: Read instances 327–336 from the moving boxes, not the empty chain group. Compare all ten against the actual floor, the door slab, its two opaque window panels and one another. The floor here is six triangles forming three adjoining rectangles. The door surfaces come from the grey-box builder rather than the room file. The Quest and desktop door triangles matched.

- Installed: seven links and the lock cross the floor, first on step 141. The deepest link sinks 48.0196 mm. Six corners of the lock go below ground, the lowest by 100.3596 mm.
- [Flat trial](lead-1206-redial.md#where-the-lock-lands): all ten boxes touch the floor, but four outer links still cut into the door slab. The middle link and lock overlap by 15.0011 mm along the separating axis at rest. The lock covers every one of the middle link's 104 projected samples in each eye at three seconds.
- [New trial](../../deliver/Horror%20VR%20Game%20-%201605%20-%20Door%20blocks%20and%20the%20trial%20iron%20chain%20with%20a%20brass%20lock%20under%20a%20work%20light%20-%201280x2100.jpg): nine shaped links, a bent steel bow through the middle one, a brass case, keyhole and studs, plus two collars and retracting pins. The two end links bear on the pins. The moving pieces start 13.6954 mm clear of the doors and finish 168.8445 mm clear.

The test checks all 45 pairs of moving pieces. The eight neighbouring pairs and the bow through the middle link each cross once with sign. No other pair threads. The smallest conservative clearance between pieces is 8.6723 mm. That is a bound from the rods and case, not a measured air gap at every point.

The pins withdraw over the 12 steps ending at 63. The fall keeps the original time window of 63–147, turns the assembly through 90° and carries it 180 mm away from the doors. Bounds on every vertex show that the whole turn moves down and away. Each link rests on two vertices and the lock on nine. No vertex finishes below the tested plane within the 0.002 mm tolerance.

The trial moves as one rigid assembly. It cannot show individual links going slack, ringing or bouncing. The pins clear before the first motion. Check that brief gap and the weight of the landing in motion before considering it for the trailer. Do not call the work-light images a finished ending.

## Pictures

MEASURED: The first two sheets use a separate work light and close cameras to make contact visible. They use the same packed geometry as the depth test and the existing [wood and stone scans](../../ASSETS.md). The final sheet uses the two fixed cameras returned by the game, 63 mm apart. It shows shaded surface IDs, not game lighting, text, effects or headset output.

- [1605, the hanging chain](../../deliver/Horror%20VR%20Game%20-%201605%20-%20Door%20blocks%20and%20the%20trial%20iron%20chain%20with%20a%20brass%20lock%20under%20a%20work%20light%20-%201280x2100.jpg): the two-repair ending with the original blocks, the nine links, then a closer view of the bow and keyhole.
- [1606, the landing](../../deliver/Horror%20VR%20Game%20-%201606%20-%20Three%20landings%20of%20the%20chain%20and%20lock%20on%20the%20Lobby%20floor%20under%20a%20work%20light%20-%201280x2100.jpg): original, rejected flat trial and new model, all from one camera three seconds into the winning ending.
- [1607, both endings](../../deliver/Horror%20VR%20Game%20-%201607%20-%20Two%20repairs%20keep%20the%20trial%20chain%20up%20and%20three%20release%20it%20in%20stereo%20depth%20at%204x%20-%201280x2100.jpg): the chained loss at three seconds, then the win at two and three seconds. Each eye is the same 160 × 160 region enlarged four times, not a closer camera.

Across 25 paired poses, the three variants produced 150 separate eye maps. Recomputed 66 without culling and checked 912 rays independently. No opaque room triangle hid a projected sample of the new prop in these poses. At three seconds the winning lock covered 104, 182 and 275 samples per eye in the original, flat and new variants. The new lock in the losing ending covered 214. These counts do not prove that the object reads clearly under game lighting.

All three JPGs are 1,280 × 2,100. Inspected each full size. Two repeat builds matched the original files byte for byte, including the final read against the delivery folder. The shared copies decoded to identical RGB. [Preview 06](lead-991-night.md#preview-06) is unchanged, silent for 26 seconds, with flashes from 13 to 14.5 seconds. No new movie or deployment.

## Repeat the check

Run from the project root on Node 20.20.2. Run one command at a time with space for the output. The write directory must not already exist. The read compares every image and the complete index against that directory.

```sh
node tools/lib/shackle-contact.mjs
node tools/lib/shackle-model.mjs
node tools/lib/shackle-run.mjs locker unfixed
node tools/lib/shackle-mesh.mjs
node tools/lib/shackle-depth.mjs locker unfixed
node tools/lib/shackle-stills.mjs labels
node tools/lib/shackle-stills.mjs write out/work/shackle-repeat
node tools/lib/shackle-stills.mjs read out/work/shackle-repeat
```

MEASURED: The two full control replays covered 86,372 body steps, 5,760 rules calls, 3,674 simulated XR frames and 430 landing checks. These totals exclude repeated runs for the pictures and depth tests. The [mesh recipe](../../tools/lib/shackle-mesh.mjs) supplies a [standalone object](../../tools/lib/shackle-object.mjs) with three meshes, 4,193 triangles and one shared material. Checked 842 whole and half steps across both outcomes, 193 distinct transforms on the win, arbitrary seeks, reset and disposal. Maximum difference between packed and study vertices was 0.031609 micrometres.

Seven adverse copies were caught: overlapping rods, an unthreaded bow, late pin release, a pin cutting the link, a door shifted 20 mm toward the guard, a point outside the measured floor and a lock 1 mm below it. The first bow design failed the clearance bound at −5.7735 mm. Bending its return cleared the adjacent link. The first depth pass stopped on the invisible centre block in the flat trial. The repeat drew that block alone and accounted for every missing sample. No test exempts a missing piece of the new chain.

Verification values, SHA-256:

- Lobby file: b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761. Floor: 300e06cf4075822b2163f9d97fd8d78aac9c8f07b5f832c32fb4195ff86f49f0. Doors: 979e2ebdabe0156edfef52473009ac74328d17a7ca257080368f09679a6355b9.
- Winning replay and landing: df3cb10ae384c07ca4b4909273208248e926a3156fe0c1655f3c6665f60b16db. Losing replay and landing: 1b226bd370c992d3fa5958c9f2ee2438717548232ede514805a27b9a42e1c7d9. Night 2: d6582a2b01814ddc22dfb17804fc8d3f6d70fa2e87210b6b17fc652a18e64f56.
- Moving geometry: 69f4f67442ae63c61dbd36f7600151bf5a015b2228c706bbf47b0d9bc6f91e76. Joint checks: 23825d9915ebb764181f84c3319329d818896be87da5c16e93740a33d75d44ec. Mesh payload: 0072fe6990151900098d0fa4029a94ec37946e4ec58d39a48cfa9c208f021ae8. Whole sweep: 8c503fb02517ef852bc61dfb0bbc612df83090ea9f05c589817d62b064bb28d5.
- Stereo cameras: 354b9fed91fbfbc7f38c16b778e3bac76d80ca0840d4c5f5129a06dc12a837c4. Winning depth: 66f9f95b6e08ec85af6f356c74b346bd15ac0d3ddb3407bcd66e82e079cfdef7. Losing depth: ef92ebbefab55a53656e5722f44ff385f3a9856187eed046b2f6ec81fdac8b85. Paired reports: d33cc639f3b33bae6b9ef25781da8fd3daeb93b898e8300e09607da098e2dce1.
- Work lights: a247ea1f33aa9eae539e3de7f020c98d4a66b75f2c24110615408a2d75257eb2. Picture evidence: a8d562978c48eb8e55c50308ec80551142440c9b66dfce3d2404648bf9c60353. Picture index: 4301080d2b6a4ec2da178bf415a93942bc64c03bc37eb0f4f8fc542b051179ef. Cross-check: dc4df45adee85bd8c9252ac18e6631f6016a0c057117051f0f5c3bad46eb3a65.

## The next run

MEASURED: The final picture rebuild began with 2,109,196 KiB free. That is below the threshold for a browser launch. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains first when there is room. UNKNOWN: the new chain in the game light, the feel of the fall, headset performance and the served revision.

R743: check disk first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids in one browser on both fixed grips. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Preserve the lower words, free gaze, three endings, VR exit and Night 2. Otherwise test the new chain in an isolated copy of the game scene. Replace only the ten old instances, not the whole shared draw. Check the mount, fall, title, restart, both endings and cleanup. Compare the same cameras, words, tablet and unrelated objects before and after. No installation from depth alone and no fourth Staff locker variant.
