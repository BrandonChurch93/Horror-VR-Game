# The cleaning cart throw

Dec 26, 4:15:26 PM MT, lead 1211, R746. MEASURED: The guard threw the cleaning cart bottles and drew the Listener to the landing spot. Sprinting after them led to a catch. Waiting let the guard pick them up again. A low grab still pushes the glove and the load into the cart with both the box and the trial carrier. The [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the box. Nothing from the carrier test is loaded by the game.

## Pictures

These are close views of the meshes at fixed steps in the controller runs, not recordings from a headset. The [work lights](../../tools/lib/caddy-light.mjs) replace the game lighting. The floor and the upright or fallen cart are the only scenery. The fourth sheet keeps the failure.

- [1614: one item, two bottles](../../deliver/Horror%20VR%20Game%20-%201614%20-%20Original%20box%20and%20trial%20spray%20bottles%20on%20the%20cleaning%20cart%20under%20a%20work%20light%20-%201280x2100.jpg). The upper two views show the box and the new carrier at step 886 from the same angle. The last shows the left glove taking the handle at 3160. The teal bottle has a water drop. The amber one has a shine mark. They move together.
- [1615: the sideways grip](../../deliver/Horror%20VR%20Game%20-%201615%20-%20Right%20glove%20lifting%20the%20bottles%20from%20the%20fallen%20cart%20under%20a%20work%20light%20-%201280x2100.jpg). After a bump the load lies along the cart, not upright in the air. The right glove takes the horizontal handle at 3160. As the wrist rises, the base swings underneath it. The last view is at 3177.
- [1616: throw and recovery](../../deliver/Horror%20VR%20Game%20-%201616%20-%20Throwing%20the%20carrier%20and%20picking%20it%20up%20again%20under%20a%20work%20light%20-%201280x2100.jpg). Release at 3369, first floor contact at 3410 and the next left grip at 4682. The lower two views share a camera. The same load stays intact. The waiting time between them matters.
- [1617: the faulty grip](../../deliver/Horror%20VR%20Game%20-%201617%20-%20Low%20grip%20sinking%20the%20bottles%20into%20the%20cart%20and%20the%20same%20instant%20in%20cutaway%20-%201280x1400.jpg). Both rows are step 967 of the older low pickup. The upper view shows what little is left above the cart. The lower view takes the cart away and marks the submerged part in red. It is not a later drop or an alternate route.

## Throw, wait or run

MEASURED: The [controller sequence](../../tools/lib/caddy-input.mjs) starts at the title, seed 1. It uses the same approach for each hand with the flashlight in the other. A walking step brushes the cart on the fallen route. The clatter from that bump at step 885 is separate from the later throw. On the other route the cart stays up. Each route includes an out-of-reach squeeze, opening the glove and approaching the grip. No guard, object or enemy is moved into place by the test.

The clock here counts 60 movement steps per second. The rules check the preceding actions every 15 steps. The three choices below worked with both hands on both cart positions.

| Choice | What the guard does | What the Listener does |
| --- | --- | --- |
| Throw and wait | Take at 3160, carry east, let go at 3369, then stay still. Sneak to the floor and grip again at 4682. | Hunts the landing at 57 s, searches from 58 s until it gives up at 68 s. The guard is still free at step 4729, the end of the test. |
| Throw and sprint | The same swing, release and landing. Change the left stick only after the throw has landed. | Switches from the landing to the guard at 57.25 s. Catches the guard at 58 s. The replay stops at contact, not a staged attack. |
| Keep hold | Do the same swing but keep the grip closed. | No landing noise. Stays on patrol for every awake check on the path. |

MEASURED: The release speed was 6.26418 m/s, rounded. The load first touched the floor at 3410. The rules heard N12 at 3420. Both the unrounded landing and the sound location rounded to centimetres mapped to movement node 2219, the Listener’s actual target. This checks the noise event, not the loudness or quality of a sound recording.

## What changed in the hand

The [carrier](../../tools/lib/caddy-object.mjs) replaces only the box that stands for the spray bottles, not the cart. One mesh supplies the foot, rails, stem, ribbed handle and two pump bottles, including trigger levers and raised labels. It has 12,478 vertices and 9,136 nonzero triangles. Held and free copies do not draw on top of one another. The handle follows the existing grip. On the fallen pickup the carrier rolls upright as the hand rises. The [glove fit](../../tools/lib/caddy-grip.mjs) changes the drawn palm and fingers, not the controller, grip acceptance, throw point or flashlight.

MEASURED: [Six new routes per hand](../../tools/lib/caddy-check.mjs) gave 12 original and trial pairs. The trial sides totalled 50,380 movement steps, 3,368 rule updates and 8,236 drawing samples, including 3,456 held and 328 airborne. Draws are sampled more sparsely than movement during waits. The [replay](../../tools/lib/caddy-route.mjs) compared inputs, body paths, object state, offers, rule events, Listener responses and end state. The other scene transforms, other items and flashlight hand stayed the same. Neither taking the handle nor picking it up again changed the carrier transform beyond the test tolerance.

The [contact check](../../tools/lib/caddy-contact.mjs) found no glove surface crossings, cart penetration or floor penetration on those trial samples. On each new fallen route, 12 vertices of the original box were inside the cart on ten draws. With the glove fit deliberately switched off, the new handle and bottles intersected 32 glove faces at pickup, 32 one step before release and 311 at release. A clear sample does not prove clearance between samples.

MEASURED: In [the removal test](../../tools/lib/caddy-interrupt.mjs), the carrier came out at 3177 while the wrist was still turning. Calling removal twice freed its geometry and material once each. From that same draw through the throw and second pickup, 736 drawings per hand matched the original. This includes the glove and the held box.

## Where the low grab fails

MEASURED: Two [older recordings](../../tools/lib/floor-inputs.json), one drop and one held squeeze, ran with each hand as four more pairs. The older grip comes in low. The game accepts it at 958. On the preceding sample, 957, the carrier base already intersected 79 glove faces. The cart contained 803 glove vertices at 957 and 861 at 967 and 977 in both versions.

At 967 and 977 all 24 vertices of the original box were inside the cart. The trial put 11,520 carrier vertices inside. Counts include seam duplicates, not percentages of solid volume. At 967 the cart hid 249,894 of 274,411 projected samples in the diagnostic view. The cutaway marks those same 249,894 in red. The older drop still released at zero speed at 990, touched down at 1018 and sent a clatter at 1020.

Do not remove these inputs or count this as a successful grip fit. The original box has the problem too. Keep the game unchanged until the approach, grip, drop and recovery all work together. UNKNOWN: clearance on untested paths, readability in the actual corridor light, stereo appearance, performance and physical headset comfort.

## Repeat the check

Use Node 20.20.2 at the project root with dependencies and map data present. Run one command at a time under the disk guard. Give the [picture builder](../../tools/lib/caddy-stills.mjs) a new directory under out/work. The two single-hand outputs in order should exactly match the combined output. The low-grip assertions preserve the fault as a control.

```sh
node tools/lib/caddy-check.mjs left
node tools/lib/caddy-check.mjs right
node tools/lib/caddy-check.mjs
node tools/lib/caddy-check.mjs deck
node tools/lib/caddy-interrupt.mjs
node tools/lib/caddy-stills.mjs labels
node tools/lib/caddy-stills.mjs write out/work/compare-caddy
node tools/lib/caddy-stills.mjs read out/work/compare-caddy
```

MEASURED: Both rebuilds matched all eleven views and four JPGs. Every decoded RGB sample matched after sharing. These checks use SHA-256 apart from the Git tree.

- Game tree 3935a436e984b335961fce5fde3a03bbc0001aee. Carrier buffers 1cef51f3e967df4b91dc03d52bb5cb979c66d7fcf2bbe84b33729f96f8f85d5c. Left c7c1679a66c5f1789eab298ad1a1ca82e07d83ccf034fa81fc1ff965d7453bb7. Right 3250baaa8953e88aa1a622eb404b292c92f2196ff84f931b6b739c702defc5cb.
- Sixteen pairs 1da0f53d87e25866d81e78c78464b3cc757f82de9e9d1aea17fbbdffbf9d4414. Cart comparison d6a05438fdd476bc5d35086f2317631f046877a9fa856d6a1459f212045aaaac. Removal 7db71abff46b82f01115647235988cc56637b7a12e90bea225f5893352bf8a45. Picture sessions dda410d877c6fa834ba6ca0925a5b4c2c5fce1dd331fb36940c9eb724805170f.
- Picture evidence a9c38dc529de6b14f71b65230c7089b7c7024410058cefeb038171e188e084bf. Picture index dcf4a7d865efd5980bc32a2fb762842b26c1a44e518b400c9a2ceefaa0e24c79. Combined check 9ca45d8a09b6b20f4d28a653fdd97644785ef7bb260976914b9f72db62c74ed8.

## The next run

MEASURED: The last picture rebuild began with 2,110,232 KiB free, below the browser and XR thresholds. Keep the [paired lid recording](lead-1196-crosshand.md#what-changed-hands), the [cupboard](lead-1210-wicket.md#where-the-beam-falls) and [dawn](lead-1208-crosspin.md#what-moves) separate. No installation on the strength of isolated models.

R747: check free space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise fix the low pickup on N12 in a separate test. Keep the old inputs, reach, throw, clatter and hunt. Check both hands on the original and tipped cart, the floor pickup and a release near the cart. No new cupboard or Staff locker motion. Do not install from work-light or depth tests alone.
