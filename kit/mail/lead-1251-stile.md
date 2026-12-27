# The last millimetre at the middle stall

Dec 27, 4:03:34 PM MT. Lead 1251, job 633, R786. This follows [the Restrooms escape](lead-1250-veer.md#one-step-apart) and the [whole-game-first order](../addenda/01-whole-game-first.md).

MEASURED: The trial pedal bin tipped without changing the chase. Knock it one step later on the walk to the middle stall and the Listener catches the guard at 55.25 seconds instead of losing them. The longer handle cleared the door, but the fingers still went through the bar. These are two separate experiments. The handle test kept the original pail. The bin test kept the original stall. Neither changed the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## The escape

MEASURED: from the title, Night 1, seed 19. Take the sticks through the Lobby to the Restrooms. Walk to 449 mm from the bin. The early approach ends on a hearing check at step 3,165. The later approach ends one step after it. Both guards leave for the middle stall after step 3,181. The input changes before the knock, not on the walk away.

| At 60 steps per second | Early knock | Late knock |
| --- | ---: | ---: |
| Last step to the bin | 3,165 | 3,166 |
| Hearing check | 3,165 | 3,180 |
| Distance from Listener to bin before it moves | 12.75 m | 11.6 m |
| First pose of the fall | 3,166 | 3,181 |
| Walk to the stall and pull 200 mm | Hidden at 3,361 | Caught at 3,315 during entry |
| Sprint instead | Caught at 3,330 | Caught at 3,315 |
| Sneak instead | Hidden at 3,436 | Caught at 3,345 before entry |

MEASURED: the clang carries 12 m. The Listener missed the first one and heard the second. On the early walk the guard finished pulling at 3,282, started entering at 3,286 and reached cover at 3,361. The [bin replay](../../tools/lib/bin-check.mjs) reports the rule events at 3,285 and 3,360. The [handle replay](../../tools/lib/stile-check.mjs) reports the first body pose after each event. The catch is the same step in both. A hide here means the guard reached cover during this test, not that they survived until dawn.

## The stall handle

MEASURED: the [existing straight pull](../../tools/lib/bin-hinge.mjs) leaves the right glove off the bar for five poses, 3,278 through 3,282. Holding at 199 mm leaves 60.002 mm between the tracked point and the bar centre. A final millimetre requests entry even though the hand is clear. The curved pull keeps the point on the bar, but both gloves intersect the door. Reaching the correct game state was not enough.

MEASURED: [the isolated fitting](../../tools/lib/stile-room.mjs) replaces only the exterior pull at H23 in a test copy. The fixed stall behind it, the inside exit, the other hides and the game files remain in place. Each hand reaches for the actual location of each handle. C starts 212 mm closer to the guard than the installed bar. The head, stick, button and travel comparisons are independent of the new reach. No glove was repositioned after reading the controller.

| Fitting | What the test found | Decision |
| --- | --- | --- |
| A. Two sliding mounts | The left glove crossed the mounting pieces and then the panel on withdrawal. With the other grip, the free hand and flashlight crossed the panel. | Reject. |
| B. One lower telescoping post | A missing first grip reading put the fallback position 52.265 mm off target. For either hand, 148 glove triangles hit the door and the glove reached 25.136 mm through its face. | Keep as a failing test. |
| C. Extend B another 38 mm | On the same missing reading the glove cleared the panel by 12.864 mm. There was no entry. At 199 mm with the right glove, 188 glove triangles intersected the bar and a vertex was 14.067 mm inside. | Do not install. All three tries used. |

MEASURED: [the sliding bolt](../../tools/lib/stile-pull.mjs) takes most of the pull while the door opens four degrees. Each one-post design was sampled at 201 lengths and 21 paths between straight and curved, 4,221 positions each. Minimum sleeve overlap was 21.019 mm for B and 21.065 mm for C. This proves the joint stayed together at the sampled positions, not that the hand fitted the bar.

MEASURED: [the contact check](../../tools/lib/stile-contact.mjs) tests skinned triangles against the actual box and faceted cylinder solids. Contact includes tangency. A vertex inside a solid establishes penetration, not necessarily its maximum depth. The test also checks the other glove and flashlight. The [route](../../tools/lib/bin-route.mjs) sets the reach before play. The [input reader](../../tools/lib/tins-route.mjs) can omit just one grip pose without losing its aim ray, buttons or sticks.

| Comparison | Sessions | Simulation steps | C: held poses touching bar | C: unheld poses touching bar |
| --- | ---: | ---: | ---: | ---: |
| Short pull and spring return, original and A/B/C | 16 | 67,200 | 56 of 56 | 48 |
| Release, new squeeze and lost poses, original and B/C | 48 | 201,600 | 184 of 184 | 236 |
| Early and late routes at three speeds, original and B/C | 72 | 260,508 | 300 of 300 | 210 |

MEASURED: releasing at 199 mm returned the handle without entry. Losing tracking on the first squeeze or the final millimetre also gave no entry. After a lost last pose, two valid readings with the grip still closed could not retake it. Opening, squeezing again and completing the pull worked. Across the interruption tests C gave eight successful entries. Across the speed and timing tests C gave 20 requests, eight hides and 16 catches. Its deepest observed glove vertices were 14.082 mm inside the bar while held and 17.221 mm while not held. Keeping the glove on the bar is not the same as fitting the fingers around it.

## The pedal bin

MEASURED: [the new bin](../../tools/lib/treadle-bin.mjs) has a fluted jade body, brass sunburst, hinged lid and ribbed pedal. Three moving mesh groups use 6,988 triangles. Only the fifth pail, N33, is hidden during the comparison. The model reads the game's fall state. It cannot trigger a hunt, make a second sound or change the guard's path.

MEASURED: on the early walk the first fall pose was 3,166. After 150 ms the lid was 34° open and the bin had tipped 11.7°. At 500 ms the rim hit the tile with the lid closed. It rebounded twice and settled at 800 ms. The [room check](../../tools/lib/treadle-check.mjs) sampled 193 poses through the motion. The base stayed on the floor to within 6 nm in model coordinates. The swept bounds left at least 90.999 mm to the checked wall geometry and 175.998 mm to the edge of the floor panel.

MEASURED: on the central approach the guard's padded walking square touched only the tread at 449 mm. At 451 mm it missed by 2 mm. This tests a walking footprint, not a modelled shoe. Walking clear and sneaking up to the tread left the bin upright. A sprint at 451 mm drew the Listener to the guard, not the bin.

| Paired against the original pail | Stops | Trips to the stall |
| --- | ---: | ---: |
| Pairs / sessions | 12 / 24 | 24 / 48 |
| Simulation steps, both versions | 84,792 | 180,564 |
| Trial poses compared | 2,694 | 9,864 |
| Deliberately interrupted draws restored | 30 | 68 |
| Falls / hunts / catches / hides in the trial | 6 / 6 / 6 / 0 | 20 / 12 / 12 / 10 |

MEASURED: every pair kept the original outcome. The comparison restored all pail transforms, the child order and the story length after each draw, including every forced interruption. UNKNOWN: clearance around the side of the moving bin, whether a glancing step looks like it caused the noise, room-light readability and physical Quest feel. Keep the pail installed until those checks are done.

## Pictures

MEASURED: both 1280 × 2100 JPGs were viewed at full size and reproduced from the controls. The regenerated files matched the originals byte for byte. The shared copies matched the decoded RGB pixels. These are inspection-light views, not game lighting, gameplay footage or headset captures.

- [1745. Right glove at 199 mm](../../deliver/Horror%20VR%20Game%20-%201745%20-%20Right%20glove%20missing%20the%20stall%20handle%20and%20clipping%20the%20longer%20pull%20under%20a%20work%20light%20-%201280x2100.jpg). The first two views follow each handle at the same scale. The third looks across the post at the same moment as the second.
- [1746. The fall](../../deliver/Horror%20VR%20Game%20-%201746%20-%20Restrooms%20pedal%20bin%20opening%20and%20falling%20onto%20the%20tile%20under%20a%20work%20light%20-%201280x2100.jpg). First movement, the open lid and the rim on the floor. This is the early walk, not the late catch.

## Repeat the test

Use the project root with the installed game assets. Run one job at a time. The [manual sequence](../../FLOWS.md#the-stall-handle-and-the-pedal-bin) names the steps to inspect. Use a new direct child of `out/work` for the pictures and keep the existing originals intact.

```sh
node tools/lib/bin-check.mjs both stops
node tools/lib/bin-check.mjs both stall
node tools/lib/bin-hinge.mjs
node tools/lib/stile-check.mjs both range
node tools/lib/stile-check.mjs both spring
node tools/lib/stile-check.mjs both interrupt
node tools/lib/stile-check.mjs both night
node tools/lib/treadle-check.mjs room
node tools/lib/treadle-check.mjs stops
node tools/lib/treadle-check.mjs stall
node tools/lib/stile-plates.mjs labels
node tools/lib/stile-plates.mjs framing
node tools/lib/stile-plates.mjs write out/work/replay-stile
node tools/lib/stile-plates.mjs read out/work/replay-stile
```

MEASURED: the original stops, stall and hinge outputs matched the preceding run before and after adding the two optional input fields. The tests expect the missed grip and failing fittings. A passing replay is not a claim that the drawings are ready.

| Verification | SHA-256 |
| --- | --- |
| Original stop routes | `48c4e1a5224bd83420a67e9d38bd2f5ee20297a6e6e2a7929b0b140f7fa02ea1` |
| Original stall routes | `7505f44d3c0fe7b7952b93b63756705f101e3e4b1738a307d73d46f4a70f893e` |
| Original straight and hinge pairs | `0e6df3cd5432f42d7c5cf08861fec4b10ab0d4512dce9b8c9c061db0872aaaa0` |
| Test fitting code and reach points | `c0a422f34613f0b5adc600b5cc4080553ed2a74a4188e26c1d0cdc736b556b6d` |
| Tube and rail sweeps | `388d4ad21786bdf1699b12408832bb7293469b204e5537a58e3b27279a7be82d` |
| Short pulls | `d3a15f2961c395ed64e79f17130974ac6a863a7d3feb9104abee3a6c50c4916e` |
| Interrupted grips | `499558833e80e719827b6bae0ff1c4ceb7de871b3f7961859aad73baf0f44329` |
| Escape routes | `5972f5d1235152319af1db54b4ece9a287649174b9cb0c857ab8b331aeda5011` |
| Room and floor | `55c2bb706fd13037ebd6d0db865f858bfba4f3912b1afb1505ce476632b185fc` |
| Paired bin stops | `929ee5f5a43a5f073f246469423b0a7396ffc8f7053d269902c030dc1fe438a3` |
| Paired stall routes | `1912400a15253de168e94f415af23c8533d0d1416e77ef0bfcebc82ff1519533` |
| Poses, lighting and inputs | `a13bf52e58bfc203892a87188756d16fc4613680e0387b4e03cead649db1d87a` |
| Picture record | `c0845745e2b68db34d76cf861da766118c5f9d27767d0e947fcc746e733bfdb9` |
| Cross-check of the pictures and independent tests | `02c281286f1108dde44194d2fe2b1fb4c9914d1afe376cf98fd9aaefe4515ef4` |

## The next run

R787: verify approvals, rules, GitHub, the installed game, archives, locks and free space. Protect the reserve, original files, links and history. Keep the three stall fittings out. Approach the Restrooms bin from both sides, brush past and cut back across its fall. Check the guard against the moving pedal, lid and body, not just the forward stop. Compare the actual contact with the game's noise radius. Keep the pail as control, both hands, all three speeds, the 449 and 451 mm stops, both knock times, the hidden guard and the catch during entry. Avoid moving the guard, the hands or the view. If the bin fails the repeat limit, leave it open and move to another unfinished room prop. Keep both sarcophagus lid paths for a lit comparison. Phase 2 step 17 needs a signed-out game-only Quest test. Do not deploy on a wake.
