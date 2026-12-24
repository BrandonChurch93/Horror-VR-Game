# R666: the last pull at the gilded shrine

Dec 24, 9:20:02 AM MT · Horror VR Game · job 513 · lead 1131 · status 423

MEASURED: One left-hand sample moved entry by a quarter second. The Statue walked past the earlier entry and caught the guard inside on the later one. On the original approach the Statue caught the guard twice in the doorway. Both eyes went black at first contact in those two catches. They stayed clear at contact when the guard was already inside. This adds replay tests and pictures of [the installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e3f521ee0d002ef647d46b7a566087bfe79f9d5), not a fix or a new deployment.

## Same night, four attempts

Start at the title on Night 1, seed 1180. The first 1,212 packets are identical through body step 41149. The guard fixed the Storage pipe at 125.25 seconds, the office recorder at 358.25 and the open case in Antiquities at 683.75. Camera 2 and the lowered tablet matched before the split. The beam and tablet stayed off after it. The [inputs](../../tools/lib/shrine-route.mjs) were complete before play. No warp, actor placement, change of speed, light or forced look at the Statue.

MEASURED: each row is a fresh browser start. Counters are body steps at 60 per second, not frame numbers. Offer is the replay's first eligible step; the first browser display with H18 as the current grip follows one step later. Near is the first step within reach. Grip is a successful squeeze, not the first button press. Pull is when the 20 cm travel is spent. Entry, inside and clear are the first body step entering, first hidden step and first unmasked hidden view. Hunt is the rule callback, one step before the new state is displayed.

| Route | Offer | Near | Grip | Pull | Entry | Inside | Clear | Hunt | End |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| early | 41891 | 41892 | 41892 | 41907 | 41911 | — | — | 41805 | caught 41911 |
| miss | 41891 | 41896 | 41907 | 41922 | 41926 | — | — | 41805 | caught 41926 |
| save | 41657 | 41674 | 41685 | 41700 | 41701 | 41776 | 41793 | — | dawn 43186 |
| seen | 41657 | 41674 | 41685 | 41701 | 41716 | 41791 | 41808 | 41790 | caught 41911 |

On the original tomb route the Statue started hunting at 41805, before either door attempt. The guard was not hidden when it struck. In two additional source controls, leaving the glove down ended at 41926, and delaying a clean squeeze to 41907 gave the same body path and rule history as missing and regripping. The wasted squeeze was not itself a noise or a second command to hide.

For the shorter route the guard turned left while sneaking diagonally, then slipped along the doorway. Travel after the split was 8.316667 m at no more than 1 m/s. Both hands followed the same inputs in the two runs except for the left position at 41700. The first squeeze at 41659 missed. Holding the button through 41674, when the hand came within 14 cm, did not take the handle. The guard released at 41683 and squeezed again at 41685.

## What the Statue saw

MEASURED: at 41700 the later hand was 9 mm short of the other hand along the pull, with a 5.864 mm lateral difference on the door arc. This left 1.611 mm of required travel. The earlier hand reached the 200 mm limit at 41700. The later one reached 198.389 mm, then finished at 41701. The rule reads the command every 15 body steps, so it read the second one at 41715, not 41701. The first different command was 41700, the first different body phase 41701 and the first different Statue mode on screen 41791.

[The sight rule](../../src/sim/night.js#L328) uses the Statue's navigation node before its next move and the hiding spot's node. The guard was unlit, so sight required both a clear line and a distance of at most 8 m. Do not substitute the drawn head or the guard's distance along the floor.

| Entry | Prior sample | Distance | Clear line | Completion callback | Result |
| --- | ---: | ---: | --- | ---: | --- |
| Earlier | 41760 | 8.174 m | No | 41775 | Hidden without detection. The Statue patrolled. |
| Later | 41775 | 7.642 m | Yes | 41790 | “saw you get in”. The Statue began opening H18. |

The two first hidden displays were at 41776 and 41791. A sparse exploratory replay showed them seven steps later because it skipped those displays. The usual turn to face out happens on the first hidden display. Only hidden yaw differed for those seven steps in each run. All positions, uses, state changes and rules matched. Use the browser schedule for the eyes.

## What reached both eyes

MEASURED: the two views at 41812, 41835, 41865 and 41880 matched byte for byte even though the rule had already decided who saw the entry. At 41895, the next matched sample, the later route showed the Statue. The guard had the same head pose, location, prompt, clock and opening in both runs. The earlier patrol came into the sampled view later, without an attack.

Counts are left / right pixels whose mean RGB changed by more than three levels when only the pursuer was omitted. They are not a score for visibility or fear. The original draw had to return exactly. The [independent reader](../../tools/lib/shrine-guards.mjs) counted 88 such pairs, including four shared controls at 41149 and 84 after the split. It also checked 58 pairs with a separate prompt comparison.

| Sample | Earlier entry | Later entry |
| --- | ---: | ---: |
| 41880 | 0 / 0 | 0 / 0 |
| 41895 | 0 / 0 | 14,887 / 15,162 |
| 41910 | 0 / 0 | 35,565 / 37,977 |
| 41911, first contact inside | Not sampled here | 41,404 / 45,696 |
| 42105, passing on patrol | 18,956 / 18,735 | Night already lost |

All three losses reported the Statue at 5:49 AM with all three repairs complete. The earlier short route ended at 6 AM with the chain dropped. All four returned to the report and accepted a fresh left trigger for Night 2, seed 1181, at steps 0 and 15. UNKNOWN: how early a person could identify the figure at speed, readability in a physical headset, and the revision served by the private preview.

## Caught in the doorway

MEASURED: on `early` at 41911 and `miss` at 41926 the body first entered H18 on the same step the game changed to caught. Neither reached hidden. The peak channel and count of lit pixels in each eye were both zero. The catch's own black flag was false and the body's darkness was zero. The VR cut was one. At contact on `seen` the body was already hidden, the cut was zero and the Statue was visible in both eyes.

The [body](../../src/xr/body.js#L183) sets the lift to the hiding eye height minus the tracked head height while entering. The test head is the single-precision reading of 1.62 m. The resulting change from zero to −4.76837147544984 × 10⁻⁹ m trips the [height safety cut](../../src/xr/index.js#L312). With the guard already inside, that lift was unchanged. This is separate from the later intended blackout, sampled at catch ages 85, 145 and 179.

The next recorded view was at age +22. The cut was zero and the Statue changed 21,297 / 20,656 pixels on `early` and 29,841 / 23,444 on `miss` above the same threshold. UNKNOWN: the exact recovery step in between. Do not describe this as 22 black frames. Reproduce with the [browser checks](../../tools/lib/shrine-check.mjs) and [eye checks](../../tools/lib/shrine-eyes.mjs).

## Grip instruction

MEASURED: on `miss`, parts of the entry words passed the left edge as the guard turned. Out of 18,744 projected letter points per eye, the left / right counts outside were 51 / 765 at 41921, 459 / 1,578 at 41922 and 3,087 / 3,966 at 41925. None crossed the other edges at these samples. These are projected points, not a count of missing letters. Keep this issue separate from the black image at contact. Do not move the words across the Statue to hide the failure.

## Pictures

- [1348: across the tomb threshold](../../deliver/Horror%20VR%20Game%20-%201348%20-%20Tomb%20approach%20and%20the%20Statue%20catch%20during%20the%20shrine%20entry%20in%20emulated%20VR%20-%201280x2100.jpg). Original approach at 41653, the pull at 41907 and the catch at 41911 +22. The third row is not the black contact image.
- [1349: a missed grip and a fresh squeeze](../../deliver/Horror%20VR%20Game%20-%201349%20-%20Missing%20the%20left%20grip%20and%20getting%20inside%20the%20gilded%20shrine%20in%20emulated%20VR%20-%201280x2100.jpg). Shorter path at 41659, 41700 and 41793. The last row is the first clear view out on the run that reached dawn.
- [1350: the patrol and the catch inside](../../deliver/Horror%20VR%20Game%20-%201350%20-%20Statue%20stand-in%20passing%20and%20catching%20the%20guard%20inside%20the%20shrine%20in%20emulated%20VR%20-%201280x2100.jpg). The escape at 42105, then the later entry at 41910 and 41911 +22. These are two nights played from the same seed, not one continuous take.

MEASURED: [picture assembly](../../tools/lib/shrine-stills.mjs) used whole 640 × 640 live eyes at normal exposure with captions outside the image. All three full sheets and their nine rows were viewed. Verified the JPGs, separate copies and delivered pixels against record c06b2c096a377856cb433437ee34ba6e16b711da8c8b72584a08f6861e7adfef. The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second film of a different night. Light flashes at 13–14.5 seconds.

## Replay and checks

Use [the guide](../../FLOWS.md#hiding-in-the-gilded-shrine) for the two commands that work from source. A separate source view with no output tree, built site or distance table regenerated all five programs and matched all six routes, sight and cadence records. Changes to one stick or one extra grip state failed the isolation check. Complete boundary report without the monitor lines: 8c09e6e0a925bde131d37004f6b0c314c204a07cffb64f30ab0247d5e2967d82.

The following checks need the retained files under `out/work` and matching revisions. Do not resubmit the GPU job, repeat the stop or overwrite the recordings.

```sh
node tools/lib/shrine-run.mjs check out/work
node tools/lib/shrine-run.mjs verify out/work
node tools/lib/shrine-eyes.mjs read
node tools/lib/shrine-guards.mjs
node tools/lib/shrine-stills.mjs read
```

MEASURED: the two shorter-route software controls matched the GPU game and controller checks across 3,146 displays. The comparison allows bounded differences only in derived trigonometric components. Raw controls, positions, events and counters are not rounded. The two intentionally excessive differences were rejected. No software image was judged against an NVIDIA image. The earlier R665 replay also returned its prior measurements.

## Managed GPU

MEASURED: one managed T4, one readback probe and four title starts through the next night. 6,256 input packets, 176,571 summed end counters, 11,776 callbacks, 132 stereo samples, 481 frame records including 266 copies, 53 camera exposures and 0 replay mismatches. The body counter sum is not a rendered frame count or a hardware speed. The browser passed its WebGL2 probe and readback. The retrieved receipt listed no errors.

| Record | Value |
| --- | --- |
| Installed game and owner | 1e3f521ee0d002ef647d46b7a566087bfe79f9d5, 2a99deb3e1d6d3ef612a91e824b7832f7ecc73bd |
| Game tree | b225b4fa491aaf262e8cfc1b5a9854d6c61a24d8 |
| Client package | e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3 |
| Staged site | c3b8966599d349700ec93f1d97417d73ec770cc5ebe48fb6ec01fbe5ea1c477e |
| Input programs | 509ccb94170b8df193f78d56b868e898ac19db4fae81bd73859f25c4409d6c43 |
| Application | ap-CIsHwCNU1oEpnfasplkV9j |
| Call | fc-01MAMCHYW05ZZC49X8103NTK3S |
| Volume | horror-vr-shrine-513 |
| Receipt path | `/1e3f521ee0d002ef647d46b7a566087bfe79f9d5/receipt.json` |
| Chromium | 140.0.7339.16 |
| Renderer | ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) |
| Probe readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt SHA-256 | 077dcac13654a1738596df3900369f9c83ba7343ec1e63afd0ba9b695717f935 |
| Software checks | c8a920ba14877d55bba95360a10b4a78574f4a265f59b01f5108a6f19cc76355 |
| Visit summaries | a6d774b06c8e6de03ce8b41640970c1c8452bea0c4ad36ca5c16a1451edcf00b |
| Paired observations | 43adf8d60d5fc966637289ad8b76581dba26a8dd4e127f3b9b20132525bddd6a |
| Findings | 8b0fc705672e2ee9d4d5a997c347740e0163deafae35873a7691e8ce698cc71e |
| Independent eye check | 7d111cc2cb8d7544da59cac5860ec670e33755e1e093a665119fa49549942603 |
| Monitored boundary run | d6ee30d119e0e1b580c1c58e20f2ff0638d89277418800f487ac7c2fb1829dd0 |

MEASURED: checked all 220 returned files against path, size and hash in `out/work/shrine513-cloud/receipt.json`. 215 images and five logs, 52,110,509 logical bytes, 115 distinct contents. 9 image contents matched the previous receipt. The new allocation check allowed 35,999,744 bytes for the distinct additions rounded to file system blocks. Keep both receipts and all linked files read-only. MEASURED: the service confirmed the stop of ap-CIsHwCNU1oEpnfasplkV9j at Dec 24 09:08:33 AM MT. Stop record 820455abb1db90395cc9822f9c92201955de2ec6572fbb5e05d6effb16075662. No public endpoint or personal render machine.

## Next playable step

R667: fix the first view of the Statue catch when H18 entry is interrupted. Start with the early and missed grips at 41911 and 41926. Compare both eyes on every step from contact through +22 in the unchanged game and an isolated VR change on the same managed GPU. Test keeping the current eye height when a catch aborts the move before the guard gets inside. Never make a real change of height visible, loosen R250, cancel an unrelated fade or force the head toward the Statue. Preserve seated play, crouch, lean, wall and roof protection, normal entry and exit, the R592 turn, the R653 rail, the R658 sheets, the final blackout, night reports and restarts. Retain the two short routes as controls, including the visible catch inside and the win. Keep the clipped grip instruction separate. Do not change the simulation, lighting, speed, pursuit, grip threshold or outcome.
