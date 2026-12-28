# The sentry box escape

Horror VR Game · R795 · Dec 27, 9:55:16 PM MT · Armour hall

MEASURED: The guard has two repairs behind him and the Lamplighter behind him too. In both runs he switches the flashlight off, reaches the sentry box and pulls the door open. The view of the glove at the handle is identical. In one run the guard gets inside and watches the search through the opening. In the other the Lamplighter catches him on the way in.

Only the timing of the second trigger press changed. It landed one simulation step later, just across a sight check. This is one tested encounter, not a universal deadline for switching off the light. Leaving the flashlight off from the start also worked.

## From the keypad to cover

MEASURED: The controller replay starts at the title on seed 19. It uses the [earlier walk and tablet-down turn](lead-1259-warder.md#the-turn), preserving 10,512 input records through step 20,860. The Workshop climate alarm was fixed at 7,485, the guard was hidden in the Riser cupboard at 9,781 and the Armour hall motion sensor was fixed at 20,535. At the end of the turn the sentry box is available and the campaign tent is not.

From the keypad, move east into the aisle, north past the suits of armour and west to the box. The three legs take 18, 124 and 18 movement steps at a sprint. The guard travels 10.666667 m, stops, turns left a quarter turn and takes the handle. This table keeps the flashlight off on the way to the box.

| Approach | Movement steps | Door input | First hidden step |
| --- | ---: | ---: | ---: |
| Sprint immediately | 160 | 21,134 | 21,211 |
| Walk immediately | 320 | 21,294 | 21,376 |
| Sneak immediately | 640 | 21,614 | 21,691 |
| Sprint after the separate later keypad route | 160 | 23,849 | 23,926 |

The last run uses the [later sneak to the keypad](lead-1259-warder.md#the-turn), including the camera check. It leaves the panel at 23,575, not 20,860. The Listener heard no movement or entry on these approaches. That is a hearing-rule result, not an audio judgement.

## Taking the handle

MEASURED: The right glove reaches the edge at 21,114 and squeezes at 21,115. A 199 mm pull at 21,133 falls short of the 200 mm threshold. A 201 mm pull at 21,134 reaches the limit and sends one entry request. The game accepts the request at the next rule update, 21,135. If the guard survives, entry starts at 21,136 and finishes at 21,211.

- Keep the grip closed but stop at 199 mm: no request. Move 201 mm with the hand open: no request. In these two unlit controls the guard is still outside at 32,105.
- Open the glove after the short pull and take the handle again: the request arrives at 21,215. The guard is hidden at 21,301.
- Change the free hand in the installed settings: the two readings just short of entry are 198.999943 mm for the right glove and 199.000003 mm for the left. Both grips fire on the next step. Each escapes in the dark and gets caught with the light held on.
- Keep the [in-night hand switch](lead-1257-torchpass.md#changing-hands-in-cover) separate. The two switched-hand trials reproduce the right-glove results after changing hands in the stall. The trial is not installed.

## One step between escape and catch

MEASURED: Both runs light the flashlight at 20,861 and start a hunt at 20,865. The only input difference is the second trigger pulse at 20,940 or 20,941. All 277 common guard positions match before rounding. So do the gaze records, the grip readings and the entry request. The game advances at 60 steps per second and checks sight every 15 steps.

| Rule step | Off at 20,940 | Off at 20,941 |
| ---: | --- | --- |
| 20,940 | Loses sight and heads to the last known spot | Still sees the light and chases |
| 20,955 | Heads to the last known spot | Loses sight and heads to a different spot |
| 21,075 | Starts searching | Still moving to the last known spot |
| 21,090 | Searches, 5.135848 m away | Sees the guard again at 4.349199 m, inside the ordinary 4.5 m range |
| 21,135 | Searches as the guard enters | Catches the guard as he gets in |
| 21,210 | Guard hidden | Night over |
| 21,675 | Gives up and returns to patrol | Night over |

Distances for sight are measured before the creature moves. Contact is checked afterwards. The losing run ends with a path distance of 1.406 m, within the 1.5 m entry rule. The displayed creature is interpolated between rule updates. At the handle at 21,134 it is 6.42209 m from the guard in the escape and 2.100621 m away in the catch. It is behind the guard in both, so the two pairs of eye images are byte-identical. The second pair is retained as a comparison in the picture record rather than shown twice.

Leaving the flashlight on, or switching off at 20,955, 20,956 or 21,021, also ended in a catch during entry at 21,135. A lit 199 mm attempt never began entry. The guard was caught outside at 21,150.

## Looking back during the sprint

MEASURED: A separate pair starts with 12 steps on planted feet so the head can move without losing a small stick component to the dead zone. In one the guard looks ahead. In the other he looks back over the right shoulder, countersteers with the left stick and turns toward the door again. The biggest position difference across 292 steps was 9.394772336936023 × 10⁻⁸ m at 20,973. Both runs kept the flashlight on, sent the pull at 21,146 and ended in a catch at 21,150.

At 20,950 the Lamplighter stand-in is 6.919918 m away. Looking ahead, neither eye contains a sample of its head. Turning brings 1,294 samples of the creature into each eye, including 109 head samples on the left and 112 on the right. This pair shows what the guard can look back at. It does not establish the one-step escape.

STATED: For a trailer take, follow the glance back with the hand pulling hard at the door. For the escape, hold on the narrow opening while the hunt continues. For the catch, stay with the glove until the lunge interrupts it. Use separate takes and preserve their real timings. Do not sell the glance as the cause of the catch.

## Camera 3 goes dark

MEASURED: On the earlier cutoff the guard stays hidden. The Statue wakes at 30,600. The tablet opens on Camera 1 at 31,765, changes to 2 at 31,825 and to 3 at 31,840. At 31,935 the tablet still shows 4:26 AM and “Nothing broken right now.” The recorder fails on that rule step. The next view, 31,936, shows “Broken: Cameras (Security office)”, “No picture.” and “The camera server is down.” The guard lowers the tablet at 32,021 and is still hidden at 32,105. This route has not yet repaired the recorder or reached dawn.

## Pictures

- [1768. Looking ahead and back, 1280 × 1400](../../deliver/Horror%20VR%20Game%20-%201768%20-%20Looking%20ahead%20and%20back%20at%20the%20Lamplighter%20on%20the%20same%20sprint%20in%20stereo%20depth%20-%201280x1400.jpg). Two views of the delayed sprint at 20,950 with the flashlight held on.
- [1769. Taking cover, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201769%20-%20Right%20glove%20on%20the%20sentry%20box%20and%20the%20escape%20after%20the%20early%20switch%20in%20stereo%20depth%20-%201280x2100.jpg). The grip, the pull and the opening of the box while the Lamplighter searches at 21,235.
- [1770. Caught during entry, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201770%20-%20One%20step%20later%20on%20the%20flashlight%20and%20the%20Lamplighter%20catch%20in%20stereo%20depth%20-%201280x2100.jpg). The first step after the Lamplighter sees the guard again, then 0.30 and 1.40 seconds into the catch on the later cutoff.
- [1771. Camera 3, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201771%20-%20Camera%203%20at%20the%20outage%20and%20the%20view%20from%20the%20sentry%20box%20in%20stereo%20depth%20-%201280x2100.jpg). The active feed area, the outage card in its place and the view after lowering the tablet. The words are checked against the game, not read from these solid surfaces.

MEASURED: The [stereo check](../../tools/lib/bastion-plates.mjs) takes eleven distinct pairs from four fresh starts of the installed game, plus the duplicate pull for comparison. Each eye samples 640 × 640 points. The colours show depth and which surfaces are in front. The catch at 0.30 s has 50,591 and 50,757 head samples. At 1.40 s there are 133,333 and 136,497, but no bulb samples in either eye. Black starts on the next step.

UNKNOWN: visibility under actual museum lighting, headset legibility and comfort, physical Quest speed and signed-out access. These pictures are not browser screenshots, finished creature art or a new film. No playable file changed.

## Repeat the test

MEASURED: Node 20.20.2 with the project dependencies. Use a new output directory in the repository. The [controller inputs](../../tools/lib/bastion-input.mjs) extend the existing night with two sticks, a head turn, flashlight trigger, grip and tablet buttons. The [scene loader](../../tools/lib/warder-room.mjs) checks 33 asset records across the seven rooms and their props. The [replay checks](../../tools/lib/bastion-check.mjs) read actual controls, body positions, hearing, sight, contacts, jobs, camera words and game events. No teleporting, clock jump, forced alert or enemy steering.

```bash
set -euo pipefail
for group in routes grips chase turn timing hands switch; do
  node tools/lib/bastion-check.mjs "$group"
done
node tools/lib/torchpass-build.mjs
node tools/lib/torchpass-build.mjs
node tools/lib/bastion-plates.mjs labels
node tools/lib/bastion-plates.mjs write out/work/replay-bastion-pictures
node tools/lib/bastion-plates.mjs read out/work/replay-bastion-pictures
```

The seven checks run 25 title starts including four repeats. Twelve end in catches and 13 are still running at the end of the check. Across 21 distinct inputs there are ten catches and eleven nights still running. These are deliberately selected comparisons, not odds of survival. Two inputs use the separate hand-switch trial. The other inputs use the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The [package comparison](../../tools/lib/torchpass-build.mjs) ran twice. Only the script and the page naming it changed, with 133 of 135 outputs identical.

| Result | SHA-256 unless noted |
| --- | --- |
| Game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Installed right-hand inputs through 20,860 | `c50c685485e994835d2c000319d4fe81933b666963ee4501dfa67e993295c8de` |
| Room and prop list | `223db8ed5bff012af52c41132b08a8a8fa3765fad0b92b276213782f451d81d0` |
| Four unlit approaches | `3380504b5266360700b1b1fc06b2d9552c469369456c53bc5eeff1cdc2c70f67` |
| Four grip and tablet controls | `24ff1233cdf7d6e181dd0d122b09d4f6637f291d8433608ab216a9a21809a23b` |
| Three lit approaches | `5f0a723b3e0d97d3b1e99c931b3fc424d801fb65bd3bb2d1cc802f7200109476` |
| Forward and over the shoulder | `64d49c6f39c6eef12c4be40865d411dfbc2ab2e91269392a4e789f4c72141884` |
| Four flashlight timings | `e5a1594a58699c58e6d86bd945d3c38b54cb4e492bca38a3a7663b1511f46395` |
| Four installed hand checks | `fed0cb360b6e70f2c27dd0bc81754401fb1b55525cf465bbbb69d2db49585474` |
| Four hand-switch comparisons | `3bbe063ef71c74c7aac33be3d5ec340bb3d99a167d2e57a1cb66e0e44b342e9a` |
| Picture inputs | `5b4627afa1e9a50ebacf5f370246ae29e7825069b0ba6b9ddd7cf5a256e37c01` |
| Picture sessions | `0d3c807b0e99c660a55f3a83ff341eea81f7d514293afe9ea8b13c4bce3a584a` |
| Picture evidence | `699fdceca44920db765786eaaeca48fd9697348c24595f261e905e7dced11289` |
| Picture record | `6a7a0cf58819aa72bdaf38ab6c821d14e2249e8dafdcd9e3740b703b1eec3c0c` |
| Cross-check against the controller runs | `e376f2774fd1df348182b05aec6b42eb10ad5f0cdf277d64165276d316f2bbad` |
| Installed package | `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a` |
| Hand-switch trial modules | `270b4079a6bd05041b35cc7afe838190396bb14a8513e5c70d2fe6f813c72fc9` |
| Trial package | `6d436a8fb377028468c1742542de0bba3c7be0d03e9546b2dea47a48455b144e` |

## The next run

R796: verify approvals, kit, addenda, GitHub, locks, disk and previous records. Prioritise Phase 2 step 17, the signed-out HTTPS game-only Quest test. A private address is not proof. Continue seed 19 from the title, retaining the two repairs and H11 escape. Start with the early flashlight cutoff and Camera 3 outage, tablet down in the sentry box at 32,105. Use the actual exit grip and sticks to reach the Security office recorder. Compare an immediate run with a quieter or later exit. Look back if chased and keep the catches. If the recorder is reached, compare a shallow press with a full hold on Restart and check the restored camera through the real tablet. Keep the unlit route, hand-switch test, stall controls and both sarcophagus paths. No teleport, enemy steering, forced clock, storage maintenance, new deployment on a wake or retry of the refused GPU job.
