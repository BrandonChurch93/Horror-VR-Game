# Storage: running or sneaking after the wheel

Dec 21, 1:24:51 PM MT, job 420, lead 1038. R539–541. MEASURED in a compiled copy of 351966c327fef760e57dac79214752362a14ee46. This records a playable encounter and adds regression tests. It does not change the game, art, light level or chase rules.

## The run to cover

The same choice worked against one creature and failed against the other. The question was whether the guard could finish a real repair, get away on the sticks and hide during a natural pursuit. The [prior setup check](lead-1037-plug.md#next-playable-route) did not establish that.

MEASURED: four visits from the title. Each starts with flat controls, changes to an emulated Quest 3 at the Storage wheel, repairs the burst pipe by hand and leaves with the flashlight and tablet off. There are two different nights. Within a pair the history is identical through the repair and turn. The route to the sheeted figures is 13.8 m by the sticks, not the shortest path through the navigation graph. Times here are seconds on the night rules clock, not frame numbers or wall time.

| First creature | Sprint | Sneak |
| --- | --- | --- |
| Lamplighter, seed 2, pipe fixed at 103.75 s | [1020](../../deliver/Horror%20VR%20Game%20-%201020%20-%20Sprinting%20to%20cover%20and%20watching%20the%20Lamplighter%20pass%20in%20emulated%20VR%20-%201280x2100.jpg). Spotted at 108 s. Hidden at 112.25 s. The search ended at 119 s. | [1021](../../deliver/Horror%20VR%20Game%20-%201021%20-%20The%20Lamplighter%20catching%20the%20guard%20on%20the%20quiet%20approach%20in%20emulated%20VR%20-%201280x2100.jpg). Spotted at 109.25 s and caught at 110.25 s, after 3.93 m. |
| Listener, seed 666, pipe fixed at 125.75 s | [1022](../../deliver/Horror%20VR%20Game%20-%201022%20-%20Hiding%20prompt%20and%20the%20Listener%20catch%20during%20a%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg). Heard on all 14 running updates. Caught at 131.75 s, after 13.73 m, before the squeeze. | [1023](../../deliver/Horror%20VR%20Game%20-%201023%20-%20Sneaking%20past%20the%20Listener%20and%20stepping%20back%20out%20of%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). No new hearing on the quiet approach. Patrol at 143 s. Hidden at 144.50 s, then back in Storage by the 150.50 s sample. |

MEASURED: the Lamplighter came closest at 119.75 s, already back on patrol. The game rules put it 0.634 m from the guard. This is not the distance from the camera to the drawn face. At that sample, hiding just the body mesh, not its light, changed 16,257 pixels in the left eye and 17,955 in the right. The guard was still hidden and uncaught at 122.50 s. No claim about the rest of the night.

MEASURED: the Listener was already hunting before the pipe stopped. It registered all 24 repair updates in both visits. The sprint renewed the sound on each running update from 128.50 to 131.75 s. On the quiet route there were 56 sneak updates without a fresh detection. The Listener began searching at 133 s. It gave up before the guard hid. These are game events, not evidence of what a player heard.

## What was visible at contact

MEASURED: the prompt was wholly inside both eyes at body counts 7890, 7904 and 7905. No grip had been pressed. At the catch decision the guard was facing east; the sampled Listener head was behind, not in front of the view. Omitting the creature mesh at that instant changed zero pixels in either eye. At lunge count 4 the head was still behind. At counts 10 and 18 it was in both eyes. The middle row of 1022 is count 10, not the instant the rules called the catch.

That distinction matters. These frames do not show an enemy disappearing in front of the guard. They also do not prove the player can identify the threat by turning. UNKNOWN: visibility while glancing back on this route, recognition on a headset, comfort and warning sound. The stand-ins, green edge frame and flat grip are not final art.

## Keeping the grip closed

MEASURED: the sheeted figures (H4) take a squeeze at the edge. The wardrobe (H3) takes a 200 mm pull. These are different interactions. In 1023 the first H4 pulse was at body count 8592. The guard kept the left grip down through entry, moved the still-closed hand to the way out at 8691 and waited through 8931. No accidental exit. The grip opened at 8946. A fresh squeeze at 8947 produced the second pulse. The body was free at 9016 and the view clear at 9035.

MEASURED separately: rechecking the VR owner's synthetic hand runs gave 56 checks, including 28 held cases, with no failed assertions. The recorded output also counts 666 reclosures. This is not 666 headset visits. Hand report 38b8dbc968b9d806e18dcdb8b9955881c5047beb0e677b3774ef0e39cbd444cc. No reason to change the grip rules. The apparent floating grip still needs the room work in R302.

## The other hiding place

MEASURED from the hand-play archive: seed 111 had the wardrobe available. With no extra wait the wheel was fixed at 81.25 s and the guard was hidden at 91.75 s. With a 45 s wait after the tablet, both visits had a chase at 102.25 s and a return to patrol at 118.75 s, before fixing the wheel at 126.25 s. The faster approach, which slows at the end, reached hiding at 132.50 s. The all-quiet approach did so at 138.50 s. The nearest pass was 7.47 m at 138 s on both. A warning cue is not a new chase.

Keep the three wardrobe visits as controls, not as evidence that the guard escaped an active chase after repair. The archive has 49 entries, including 27 JPEGs, SHA-256 b23918c7190ebec537a801f74708bab052fe2bf9181c687ca6591bc36a2dca10. Independent summary 9c1d1861857cc6599e4d2c259e7a79fb57bb253ed28ec17a09b2c4a92b01b9f8. These are separate from the four visits counted here.

## What the Lamplighter sensed

MEASURED: the [rules replay](../../tools/lib/storage-cover-rules.mjs) found a single disagreement in the tested turn. At 108 s the line between navigation nodes 725 and 74 was clear but the line between the actual pre-move positions crossed the second rack, rack_n2. At 108.25 and 108.50 s both lines were clear. At 108.75 s both were blocked by rack_n3. Checking the creature only after its move at that count gives a different answer.

MEASURED: in the [offline alternative](../../tools/lib/storage-cover-sight.mjs), checking the pre-move line for the unlit guard delayed first detection to 108.25 s and the return to patrol to 119.50 s. The guard still hid at 112.25 s and survived this sample. The quiet catch did not change. This test is too narrow to change sight or balance throughout the museum. Keep the discrepancy open. Variant SHA-256 724150aee9b7e7ba17eaa5a797bd3531e5184197ed5612e32fe1ee1b8a577fe3.

MEASURED: the rules target shifted 1.9734 m at 119.25 s. That is not a 2.15 m jump by the visible actor. Replaying the actual session matched 38 sampled draw positions at the recorded precision. The largest drawn step after departure was 0.05833 m, within the existing speed limit. No visible teleport established in this interval.

## Evidence and limitations

[Reproduction guide](../../FLOWS.md#storage-escape-after-the-pipe-repair). Tree d7c5733a93896f4e1a4e22f95bde148f14ea9ed2. Chromium 159.0.8154.6, SwiftShader, one browser at a time, sound muted. The same game package answered all 484 local requests. Manifest 17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567, script 6484321a682895ac6cf5262aaf7d53d6db266b600fd569c95f7acf451523583d. The Lamplighter pair shared 36 packets and 426 rules updates through body count 6379, digest db55b03bdad481ca02eb0d094c0769059b33e4ace42a41374ab50ab7ba798c0f. The Listener pair shared 36 packets and 514 updates through 7699, digest 51c3b445655f3e1a6cd92f3129e57e9aa034f4df53a57dee71b959e5ed46e9c2.

| Creature | Pace | Rules updates | Stereo moments | SHA-256 of compressed visit |
| --- | --- | ---: | ---: | --- |
| Lamplighter | run | 491 | 20 | be870f7a494be25b83cfe91f15733a4a3a57f72a115321c88be13f386bffad16 |
| Lamplighter | sneak | 442 | 13 | 964a5393689bed76c4c0688c4bbe6c9a297b9e9d0057c0bd67b83ff1b1f04cf3 |
| Listener | run | 528 | 14 | 8801a46c45ae40bfad3041ab1640efba908282f8cd7a02c22bf7147e41b21811 |
| Listener | sneak | 603 | 15 | 36999655b3045631f90fffb17f5e68e0acfd0cf33b9c242667f00e0ed228136a |

MEASURED: 2,064 rules updates replayed, 62 stereo moments with 20 additional mesh-off and 20 restoration draws at unchanged game time, 102 eye pairs in all. No mesh-off draw appears in the pictures. All 12 rows keep the original exposure. Checked the transmitted JPEG decodes against the retained originals. Report 940346eb2865ec1cffc669c7f86a2183affe7be799660845401ee3661a36074f. Picture index 3b7584ab835fdf0acdbb2fbaab6b1acbe2b982aa01768f9a81e9cf1be64a9804. The test for the head behind the guard was added after capture and produced the same report from the preserved recordings.

Earlier checks that stopped are retained. A planning path read a different map copy and the initial wait extended a moving input. The first sprint check sampled a queued hide before the game consumed it; that incomplete visit is excluded. The first quiet-catch comparison counted the body before its increment and expected the wrong rule count. Two wardrobe checks wrongly assumed there had been no music or earlier chase. The preview recheck initially used the wrong lock. Corrected the checks, not the recorded outcomes. No rendering failure or new film render.

## Next playable step

Use the existing forward Listener sprint as the control. Turn the head back naturally while keeping the intended direction of travel with the sticks. Measure whether the guard can see the incoming Listener in both eyes before contact, whether the prompt covers it and whether steering or timing changes. Do not force the creature, teleport the guard, brighten a frame, grant invulnerability or change detection to get a shot. Keep the quiet escape. A physical Quest run and the signed-out playtest are still outstanding.
