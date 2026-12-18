# Lead 933 · Dec 18, 2026 · Hiding and the light from the tablet

MEASURED: [QA 6](../09-QA-GAUNTLET.md) passed locally on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) for the scripted approaches, concealment and exits tested. The guard can hide in all 23 places. Using the tablet can give away an otherwise good hiding place. This is an observation about the existing game, not a change to the rules, the look or the hosted preview. [Reproduction commands](../../FLOWS.md#entering-and-leaving-cover-lead-933).

## One input in Storage

Picture 678 compares two [browser replays](../../tools/lib/shelter-watch.mjs) at the sheeted figures (H4). Seed 2 gave the shortest gap between discovery and a catch in the paired trials. Both guards started at the desk, walked into Storage, hid at 17 seconds, turned toward the opening and raised the tablet. The flashlight stayed off in hiding.

- Left: lower the tablet on body input 3015. The Lamplighter passed the opening. The guard remained hidden at the end of this comparison, 51.75 seconds into the night.
- Right: lower it on input 3016. The rules had already sampled the glow. The Lamplighter detected the guard at 50.25 seconds from 4.5864 m before moving. It caught the guard inside at 51.25 seconds, even though the tablet was down by then.

Only input 3015 differed in the shared command sequence. The rules read the previous body input four times per second. The two releases straddle one of those reads. This is not a general one-frame reaction window. The last photographs are at the same display step, 3106. On the right the night stopped at step 3076 and the catch continued on screen. The left run is not a win.

At discovery the projected head centre fell inside the picture, but I could not distinguish the head in the unbrightened frame. At the next sample, 50.50 seconds, the bulb was visible. The final close-up is a pale block, not a finished creature face. Projection alone does not establish a clear line of sight through the opening. Do not treat this as a pass for creature visibility, art or the catch.

## Getting in, staying in and getting out

The [walker](../../tools/lib/shelter-walk.mjs) took 23 continuous routes from the office desk on each of four seeds. No placement or forced closure. On each night 16 places let the guard in and seven refused. Eight places are always available. Each of the 15 others was tested both ways.

| Seed | Shut places |
| --- | --- |
| 1 | H1, H4, H12, H14, H18, H19, H21 |
| 2 | H2, H3, H5, H11, H13, H17, H19 |
| 3 | H1, H4, H12, H13, H17, H20, H21 |
| 12 | H2, H4, H9, H11, H14, H18, H19 |

All 64 entries produced one entry event. A second of run input did not move the hidden guard. Each exit returned the guard to free movement and the guard walked out of reach. All 28 refusals gave the reason without an entry or its sound event. The 92 walks used 80,470 body steps, 5,415 rules updates and 135,830 free-movement floor checks. Every short walk finished before a creature woke.

The body runs at 60 Hz. The input could wait 1–15 steps for acceptance. The hidden flag changed 75 steps after acceptance, 76–90 after the press. The body reached the hiding position four steps before that flag changed. No other rules update fell in that interval. Leaving took 46–60 steps from the exit press to free movement. These are simulation steps, not measured hardware latency.

In a separate [46-night check](../../tools/lib/shelter-risk.mjs), the guard entered each place unnoticed before the first wake. The two runs for each place shared the seed, approach, entry and all inputs except the tablet. The check matched patrols up to and including the positions just before the first opportunity for detection. With the tablet down the guard lived to dawn in all 23 runs but lost every night with three repairs still outstanding. With the tablet up the Lamplighter found and caught the guard in seven. In the other 16 no eligible sighting occurred. These are selected routes, not an estimate of the odds in normal play.

## What the player can see

Pictures 679–681 show all 15 variable places, open on the left, shut on the right. The green frame changes to three brown boards. The comparisons use the player's camera, outside use range, before a hiding prompt. At the campaign tent the same nearby gauntlet prompt appears on both sides. Walking closer gave the tent prompt or its closure reason. The prompt was not erased for the picture.

The [reader](../../tools/lib/shelter-read.mjs) matched nine Chromium visits, 9,594 inputs, 648 rules callbacks and 76 screenshots, including the court crate in use. It checked all 23 marker states per photograph and the actual curtain and coat positions. The 38 open/shut comparisons matched time, light, camera, player and prompt. All 1,208 sampled 3 × 3 patches along the expected boards changed. In eight same-state comparisons the four dark pairs were identical but 127 lit patches also changed. Minimum mean absolute RGB change per board with different states was 9.7508 lit and 11.6519 dark, versus maxima of 5.6835 and 0 for the sampled controls. Those measurements support the visual comparison. They are not a player readability threshold. The reader rejected 26 altered records.

The nine visits made 1,089 local requests, with the known missing sound module R449 once per visit. The two Storage replays ran with sound disabled and made 119 requests each. All of these are scripted, flat Quest graphics in Chromium. UNKNOWN: physical headset readability, grip comfort, human timing, actual sound and sight at other angles. No new owner request. Next: separate QA 7 tests of all twelve repairs, including one-handed completion.
