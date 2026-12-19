# Which way the Statue reaches

Dec 19, 2026 · Lead 965 · Rough Phase 5 · [R461](../REQUESTS.md#L836) · [Reproduction](../../FLOWS.md#the-statue-reaches-for-the-guard)

## What counts as a reach

The [previous check](lead-940-creatures.md#r461--the-statue-reaches-backwards) found a direction error, not a framing problem. At contact both hands fitted inside the picture, but the head covered them. Reversing the shoulders alone sent them through the viewer. [S22-D](../../references/approved/creatures/S22-D.png) shows two long hands reaching toward the guard. The test therefore asks three separate questions:

- Do the ends move forward relative to the shoulders, and do they actually get closer to each eye? A growing head or a retreating camera could otherwise give a false impression of movement.
- Do the arms and hands stay beyond the near plane throughout the catch, including the dark instants? A count of visible vertices alone would miss a hand that had crossed the camera.
- Can the player see both at the same time, at the chosen contact step and through the hold? A hand glimpsed earlier on the approach does not count.

## The walk

Use [seed 5](../../tools/lib/catch-routes.mjs) from the Security office. Walk to the Sculpture court by body step 378. Switch the flashlight off at 3240, not at 3630 as in the separate night-report check. The night chooses the creature and triggers the catch. No change of pose, camera, collision, rule, clock rate or light for a screenshot.

The two flat players use ordinary recorded movement commands at the game's input boundary and a half-step display sample. The stereo player uses the emulated sticks and trigger and samples at whole steps. Compare old to new within each mode, not a left eye to a flat camera. Step 53 is the [existing QA photograph](../../tools/lib/catch-review.mjs), not the onset of full extension. The cut and the return are checked separately.

For each rendered pose, read the lens matrices and submitted skin, then rebuild the same pose from that version's checked-out source. Check the head depth and bounds, and all 96 sleeve and hand vertices. For each hand compare the centre of its distal rectangle with the four distinct end corners. Measure forward along the actor's axis separately from distance to the eye. The body grows during this catch.

Use the [actor depth test](../../tools/lib/creature-camera.mjs) at the actual viewport size and verify sample rays against Three. This counts visibility against the rest of the Statue, not against the room. At contact, compare the original lossless RGB under each projected hand with the changed game's RGB at those same coordinates. A colour difference by itself cannot identify a hand. The model diagrams are never substituted for game pixels.

## The old catch

MEASURED: [97e8350](https://github.com/BrandonChurch93/Horror-VR-Game/commit/97e8350f4292b7a5378063f8831a10f7f4d901a0), Chromium 159.0.8154.6, SwiftShader. The loss lands on body step 3376 at 56.25 seconds of night time, after 226 rule updates. The two hands end 1.482155 m behind the shoulders at the original scale, 3.112525 m behind with the catch enlargement. Each end starts about 1.6 m from the eye and finishes more than 4.1 m away. The head hides every projected hand sample at step 53.

| View | Hand 0 covered | Hand 1 covered | Both visible at full reach |
| --- | ---: | ---: | ---: |
| Quest graphics on a flat screen | 1,964 | 1,898 | 0 of 35 |
| Desktop graphics | 1,964 | 1,898 | 0 of 35 |
| Emulated left eye | 935 | 904 | 0 of 35 |
| Emulated right eye | 916 | 925 | 0 of 35 |

The first stereo replay failed a depth cross-check at sample (592, 15). MEASURED: all 174 recorded eye matrices, including the two pre-catch views per eye, had slight scale round-off. The largest difference between the two inverse conventions was 5.28404 × 10⁻⁷. Three r187's ordinary camera removes scale; its WebXR manager inverts the eye matrix directly. The checker now uses the latter convention **only** when replaying an XR eye, with the original tolerance. It then passed with the same three archives. No player camera changed. Original replay digest: `8373288a04800ae4e63f445597e0e1f9367d077a219e53946fc00fc02b8cdd19`.

## What changed in the model

MEASURED in [Night 193](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9e492bd9616638ce1704d097a876b38f23947b68): the only game change is in [standins.js](../../src/creatures/standins.js). No new rig, joints, material, geometry, rule, timing or camera. The model has no elbow. Its shoulders finish closer to the player than the length of an enlarged sleeve. Rotating that rigid sleeve forward would put the hand on the wrong side of the eyes.

The new target is relative to the head, not the screen. Each hand aims 31 cm to the side of the head centre, 22 cm below it and 8 cm towards the guard. The wrist travels from the hanging pose to that target's wrist, the sleeve rotates and shortens to meet it, and the hand turns out and up. The head and body still enlarge. The hand stays its original size. The change in proportions is local to this temporary catch. A final suit needs a bent elbow and actual articulated fingers, not a scaled box.

The test separates direction from distance. The shoulder can turn towards the player while the hand swings outwards. A net approach is not a claim that each intervening sample is closer. Likewise, the arm reset does not establish that every other joint has returned to its sleeping pose.

## Visit records

MEASURED: six runs from the title. Each row has nine lossless screens and its own log. The last screen is a black frame. The return to the title is a game-state check, not a tenth photograph. The two builds came from their respective clean trees, not two switches inside one game. Of 130 compiled files, 128 matched, including all 124 tracked public files. Only the application script and the page pointing to it changed.

| Game | Display | Local replies | SHA-256 of visit.json.gz |
| --- | --- | ---: | --- |
| 97e8350 | Desktop | 128 | `50b568bcbe4d26090c4f80bf1c12dbfcb1233040c80af7f43c29679c8547cbce` |
| 9e492bd | Desktop | 128 | `42c2671738e69345de888c5a326452a0fe4fba38f663c819dff8b967462da6ee` |
| 97e8350 | Quest graphics, flat | 119 | `c97022e3865e1c69e6d484576de1ad95656431e73ace8a2ef693c1d6add319f1` |
| 9e492bd | Quest graphics, flat | 119 | `ee194a8d15555d5544689265759b61dfccd053c181cddbac611a57313f1deda0` |
| 97e8350 | IWER stereo | 121 | `a5e7d566276c66ad516b12f793f7859488ff7500d3bbaed87dac89ee13b12368` |
| 9e492bd | IWER stereo | 121 | `471eb761f69741965e0cc68bde103e94b1c78728378d8f7d96c1f96ec5eaea12` |

The [reader](../../tools/lib/statue-reach-read.mjs) checks the archive and the original decoded RGB, including both eyes against the probes inside the render. The [measurement](../../tools/lib/statue-reach-skin.mjs) tests the actual viewport: full flat photographs at 1280 × 720, intervening flat samples at 320 × 180, and each stereo eye at 640 × 640 throughout. These are not performance measurements.

## What the player sees

MEASURED: in the new game both hands come up beside the head. The [paired walk](../../tools/lib/statue-reach-check.mjs) found both on **35 of 35** fully extended poses in every view, up from zero. Flat: steps 49–83. Emulated stereo: 50–84, requiring both hands in **each** eye on the same step. This is a depth test through the hold, not 35 saved colour photographs. The game images at step 53 show tan blocks at the lower edges, partially cropped. The centre is still a bright blank head. No fingers, hollow sockets, teeth or worn cloth yet.

| Step 53 | Exposed pixels, hand 0 | Exposed pixels, hand 1 | Both visible before → now | Smallest sleeve or hand margin beyond the near plane during the catch |
| --- | ---: | ---: | ---: | ---: |
| Quest graphics, flat | 57,241 | 89,148 | 0/35 → 35/35 | 0.286271 m |
| Desktop | 57,241 | 89,148 | 0/35 → 35/35 | 0.286271 m |
| Emulated left eye | 13,142 | 39,852 | 0/35 → 35/35 | 0.285546 m across the pair |
| Emulated right eye | 38,724 | 14,938 | 0/35 → 35/35 | 0.285546 m across the pair |

Every exposed sample at step 53 also changed in the original lossless game pictures, by more than nine in the absolute difference between RGB sums. The head still covers part of the hands. The depth masks measure what the rest of the Statue covers. They are not a measure of human recognition or comfort.

MEASURED: each hand end now finishes 0.243742 m ahead of its shoulder at original scale, 0.511859 m ahead in the enlarged pose. Net approach to the eye from the first catch pose to first full extension: 1.045599–1.096838 m. It is not a continuous approach. The largest single move away was 16.004 mm. At all 506 new wrist checks, the greatest discrepancy between the hand base and the sleeve end was less than 0.000001 mm. Hand scale stayed 1. The shortened sleeve's measured world scale at full extension was 0.504591–0.509164.

Each game had 338 eye views during the catch: 84 on each flat setting and 170 in stereo. All non-arm joints, the input history, lenses, head position, spill light, result and timing matched in each paired run. Pictures before and at the start of the catch matched exactly. The black frames matched too: step 84 on the flat screens, 85 in stereo. All six visits were back at the title at step 180. Matched report, written and checked again: `4a338c99f2effe859a238edb73a42f0502b0992b6943ad89f0a8519e8a9fa45c`.

## An interrupted catch

MEASURED: the [nine CPU replays](../../tools/lib/statue-reach-reset.mjs) cover seeds 4–12. Only the Statue's four limb transforms changed. The Lamplighter and Listener matched completely. These are nine paths, not nine distinct animations. At each of seven interruption times under each of the two weave settings the test reset the model and compared the next placement with a fresh one. The old arms stayed out of position in 12 of 14 sleeping poses; now zero. Once moving, the arms matched the fresh walk in both builds. Replay digest: `4656b5122beade5dee04e3b97e039697329d7b0713eae23097880fc26663e0ce`.

R474 remains open. In **both** versions the sleeping neck can keep a turn after reset. The centre of the head shifted up to 72.077 mm in the figure's local frame. A lit hold preserved that pose. After the moving control the head matched a fresh start. UNKNOWN whether a player sees that shift on a new night. Test an actual second night before calling it an in-game jump.

## Eye clearance

MEASURED: the [four-height stress test](../../tools/eyeclear.mjs) **failed on both versions**. The [comparison](../../tools/lib/statue-reach-clearance.mjs) checks all 27 parts and event flags. The 23 records outside the four changing blocks match. No Statue part failed. The minimum distances to either eye on the new model were 0.386 m for the arms and 0.398 m for the hands. These are distances, not the projection margins in the table.

R475: with an eye at 1.20 m the Lamplighter's head, neck, upper neck (n3) and body intrude past the 0.050 m drawing limit. Minimum forward depths: 0.010, 0.035, 0.031 and 0.046 m respectively. The worst head sample was flat, centre, step 3, starting 0.40 m away after 911 hunt steps. The upper neck's worst depth was at a 0.70 m start. The lower neck's nearest distance rounds to 0.050 m, but its near-event flag is set. No test put an eye inside the head. UNKNOWN whether those starting conditions arise on a regular route or on hardware.

| Model sweep | Result | SHA-256 |
| --- | --- | --- |
| 97e8350, 1.20 / 1.62 / 1.70 / 1.95 m | FAIL | `6bac362eb27cb56ae258d54dec41d209a8c24203f080ceead559af1aeb8eb80a` |
| 9e492bd, same heights | FAIL | `c998ef342ff0d60f1f8fc425887bee19ac001fe9c430fb87013f09d9800f2c5a` |
| 9e492bd, 1.62 / 1.70 m only | PASS, separate control | `79bb26921ba50ec20d9d2a8ccb2ca0dcc565587e227f71a4988e349c580e52ac` |

## Attached comparisons

- [786](../../deliver/Horror%20VR%20Game%20-%20786%20-%20Statue%20stand-in%20reaching%20for%20the%20player%20on%20desktop%20before%20and%20now%20-%201280x1600.jpg) · Desktop game at the same step before and after. The two hands enter at the lower sides of the head.
- [787](../../deliver/Horror%20VR%20Game%20-%20787%20-%20The%20Statue%20closing%20in%20and%20reaching%20with%20both%20hands%20in%20emulated%20VR%20-%201280x2100.jpg) · Both emulated eyes on approach and at contact. The narrow inner and wider outer patches are parts of the two hands, not a third hand.
- [788](../../deliver/Horror%20VR%20Game%20-%20788%20-%20The%20Statue%20catch%20from%20first%20movement%20to%20black%20on%20Quest%20graphics%20-%201280x2040.jpg) · The catch in the Sculpture court, flat on Quest graphics. The last panel is the saved black frame.
- [789](../../deliver/Horror%20VR%20Game%20-%20789%20-%20Approved%20Statue%20reference%20and%20stand-in%20hand%20positions%20from%20the%20side%20-%201280x2078.jpg) · Approved S22-D, a front study, two side studies and two depth maps. The player is to the right in the side studies. This page is **not gameplay**.

MEASURED: [sheet recipe](../../tools/lib/statue-reach-plates.mjs), record SHA-256 `79dd7a8dd1d3d5761ebd6d02963ae7e73a9d34749ae2ac919227e5ca280d7806`. Two builds of the sheets were byte-identical. An independent check initially shrank the WebP during decoding, giving a different half-size image at step 16. Reproduced that difference, then checked all six half-size panels both from full RGB and with early shrinking disabled. Both now match the original sheet without changing it. Inspected every full-width strip and phone view, then verified the RGB of all four attachments.

## Decision and next check

Take 9e492bd for **R461 motion only**. In the browser smoke test the guard walked 4.03 m. All six checks passed, including ten accelerated nights. Five Film test frames matched across three orders and against the preceding revision. The simulation matched Round 15 over 4,500 nights. No new quality score. The stand-in does not meet the approved look. Physical Quest performance, sound and comfort remain UNKNOWN.

Next: [R447](../REQUESTS.md#L820), the Lamplighter's fixed jaw. Compare the resting opening with M47-A and the scream with C6, controlling for head rotation and enlargement. Retain both R475 failures and the standing-height control as the baseline. Test the whole catch path and real eye matrices, not just an isolated pose. The three different catches per species, Listener ears and final creature models are separate unfinished work.
