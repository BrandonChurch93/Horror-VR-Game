# The Staff locker after the phone repair

Dec 25, 5:44:35 AM MT. Job 540, lead 1158, R693. MEASURED in software Quest 3 emulation on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4a128e21253be3205c42fae4946b4c9348798b98). Leaving as soon as the phone went green got the guard inside the Staff locker at 300 seconds. Checking Camera 1 first ended in a Lamplighter catch at 300.75 seconds, while the guard was still getting in.

## The pull

Start at the title on seed 9. Follow the [route from the campaign tent](../../FLOWS.md#reaching-the-phone-without-stopping-at-every-turn). Both visits matched the [earlier repair](lead-1157-switchback.md#the-last-quarter-second) through all 591 controller packets, the first green picture at step 17806 and ten sampled stereo views. The phone was the second repair. All four seconds counted. Neither attempt used the flashlight on the way to the locker.

MEASURED: the guard let go of the handset, turned right while running back from the wall, then angled in toward H6. Both visits covered 6.467 m in 97 running steps. The [comparison](../../tools/lib/bolt-check.mjs) lines up 26 packets from the first stride through the pull, including the sticks, body position, heading, door and grip state. The [independent replay](../../tools/lib/bolt-play.mjs) also checked each step between packets. The two runs started 106 movement steps apart at 60 steps per second. These are game steps, not a frame-rate claim.

MEASURED: on the first run, the left glove squeezed the edge at step 17905. At 199 mm the latch had not fired. At 202 mm the door stopped at 200 mm and the controller sent one request at 17911. The game accepted it at 17926 (298.75 s). The guard was fully inside at 18001 (300 s). The second run repeated that grip and arc at the same place. See [how to play it](../../FLOWS.md#running-to-the-staff-locker-after-the-phone-repair).

| Departure | Step | Door travel, mm | Leaf angle, degrees | Edge, L / R | Leaf, L / R | Hands, L / R |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| At once | 17904 | 0 | -180.00 | 1,471 / 1,498 | 28,325 / 28,325 | 11,327 / 10,840 |
| At once | 17905 | 0 | -180.00 | 960 / 1,048 | 29,390 / 29,398 | 10,686 / 10,216 |
| At once | 17908 | 120 | -160.53 | 1,315 / 1,457 | 30,488 / 32,247 | 11,779 / 11,365 |
| At once | 17910 | 199 | -146.44 | 1,545 / 1,785 | 28,191 / 31,553 | 12,892 / 12,562 |
| At once | 17911 | 200 | -146.25 | 1,533 / 1,779 | 28,123 / 31,512 | 12,884 / 12,563 |
| Tablet first | 18010 | 0 | -180.00 | 1,471 / 1,498 | 28,325 / 28,325 | 11,327 / 10,842 |
| Tablet first | 18011 | 0 | -180.00 | 960 / 1,048 | 29,390 / 29,398 | 10,682 / 10,215 |
| Tablet first | 18014 | 120 | -160.53 | 1,315 / 1,457 | 30,488 / 32,247 | 11,775 / 11,364 |
| Tablet first | 18016 | 199 | -146.44 | 1,545 / 1,785 | 28,191 / 31,553 | 12,884 / 12,559 |
| Tablet first | 18017 | 200 | -146.25 | 1,533 / 1,779 | 28,123 / 31,512 | 12,877 / 12,561 |

Each count is the number of pixels changed by omitting just that part in a separate draw. The [hinge check](../../tools/lib/bolt-eyes.mjs) reconstructs the free edge and the centre of the door from the fixed pivot. Counts alone cannot show that the hand actually touched the edge.

## The view from inside

MEASURED: the Lamplighter stayed on patrol. There was no search to photograph. Its two closest sampled passes to the centre of H6 were 3.466 m at 302.5 s and 3.469 m at 323.25 s. The guard stayed hidden for the full 30 seconds observed, through 330 s. This is not a win or a claim of safety until dawn.

The [game records a hide under pressure](../../src/sim/night.js#L345) whenever an awake creature is within 20 m by its path measure. That output flag is not an input. The grip, the request, the open locker and the entry interval all had to pass independently. No warp or force-hide call was used.

| Step | Night, s | Model, L / R | Head region, L / R | Model without lining, L / R | Newly exposed, L / R |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 18151 | 302.5 | 7,128 / 7,042 | 497 / 502 | 7,129 / 7,042 | 1 / 0 |
| 18166 | 302.75 | 5,838 / 5,777 | 353 / 339 | 5,838 / 5,777 | 0 / 0 |
| 18226 | 303.75 | 4,300 / 4,317 | 246 / 247 | 4,300 / 4,317 | 0 / 0 |
| 19321 | 322 | 3,580 / 3,626 | 266 / 267 | 3,581 / 3,626 | 1 / 0 |
| 19381 | 323 | 5,437 / 5,444 | 464 / 442 | 5,437 / 5,444 | 0 / 0 |
| 19411 | 323.5 | 5,160 / 5,141 | 604 / 594 | 5,160 / 5,141 | 0 / 0 |

MEASURED: The Lamplighter changed pixels in both eyes at all six sampled views through the locker. Removing the lining exposed just one extra model pixel in the left eye at 302.5 s and one at 322 s, none in the right. The lining did reduce contrast in the head region. UNKNOWN: whether a player could recognise the face through the opening.

Four images at each pose isolate the lining: creature present and absent with the lining, then the same pair without it. Newly exposed counts pixels where the model made no difference with the lining but did without it. A dark face and a partially covered face are different problems.

## The second run

MEASURED: the guard checked Camera 1 at the wall. The tablet read “Nothing broken right now.” The hunt began at 298.5 s. At that same time the other guard was already pulling the locker open. Here the guard lowered the tablet and sprinted at step 17914. The glove squeezed at 18011, asked to hide at 18017 and started entering at 18031 (300.5 s). The Lamplighter caught the guard a quarter second later, before the hide completed.

MEASURED: waiting the same time with the tablet down produced the same hunt at 298.5 s and the same catch during entry at 300.75 s. The recorded Lamplighter state matched on every rules update. On this route the delay alone was enough. To separate the delay from the tablet light, the third test used the [same game rules](../../src/sim/night.js#L278) without graphics. It removed only the two X presses after green. The delayed runs matched at every movement step and every other rules input. The Lamplighter saw the guard on 10 rule updates in the test with the tablet down.

MEASURED: the Lamplighter makes its [sight check before taking its step](../../src/sim/night.js#L758). At 298.25 s the line to the phone passed through 5 obstructed grid cells. A quarter second later the line was clear and the guard was 2.724 m away. That is inside the ordinary 4.5 m detection range even without the tablet. The immediate sprint put the guard 7.933 m away at the same check. The [independent sight test](../../tools/lib/bolt-check.mjs) splits each ray at grid boundaries and tests the interior of each segment. Distances at contact below are after movement.

MEASURED: at contact the direct distance was 1.135 m and the path distance was 1.165 m. The [catch during entry](../../src/sim/night.js#L769) uses the latter and a 1.5 m limit for this hunter. Being in the doorway did not count as being hidden.

MEASURED: none of the 13 sampled pursuit views showed the Lamplighter in either eye. Its bulb was to the left or behind the guard. Omitting the tablet exposed no additional model pixels in the three paired tablet views. At 17914 the text strip had already moved below both eyes, even though the renderer still submitted the strip. All nine camera buttons were still in view. The test now checks the submitted strip separately from the pixels it contributes, including the earlier run where it was not submitted.

| Step | Night, s | Model, L / R | Head region, L / R | Bulb centre, L / R |
| ---: | ---: | ---: | ---: | --- |
| 17911 | 298.5 | 0 / 0 | 0 / 0 | left / left |
| 17912 | 298.5 | 0 / 0 | 0 / 0 | left / left |
| 17914 | 298.5 | 0 / 0 | 0 / 0 | left / left |
| 17943 | 299 | 0 / 0 | 0 / 0 | left / left |
| 17973 | 299.5 | 0 / 0 | 0 / 0 | behind / behind |
| 18000 | 299.75 | 0 / 0 | 0 / 0 | behind / behind |
| 18010 | 300 | 0 / 0 | 0 / 0 | behind / behind |
| 18011 | 300 | 0 / 0 | 0 / 0 | behind / behind |
| 18014 | 300 | 0 / 0 | 0 / 0 | behind / behind |
| 18016 | 300.25 | 0 / 0 | 0 / 0 | behind / behind |
| 18017 | 300.25 | 0 / 0 | 0 / 0 | behind / behind |
| 18031 | 300.5 | 0 / 0 | 0 / 0 | left / left |
| 18045 | 300.5 | 0 / 0 | 0 / 0 | behind / behind |

| Steps after contact | Model, L / R | Head region, L / R |
| ---: | ---: | ---: |
| 0 | 0 / 0 | 0 / 0 |
| 1 | 0 / 0 | 0 / 0 |
| 6 | 0 / 0 | 0 / 0 |
| 12 | 0 / 0 | 0 / 0 |
| 22 | 227,080 / 223,767 | 225,780 / 222,664 |
| 42 | 249,832 / 246,843 | 248,939 / 246,264 |
| 84 | 240,261 / 240,258 | 239,395 / 238,869 |
| 85 | 0 / 0 | 0 / 0 |

MEASURED: 12 steps into the lunge the bulb projected inside both eyes and the head region covered 14,077 and 14,065 pixels. The model changed zero pixels in either eye. At the next sample, step 22, it changed 227,080 and 223,767. UNKNOWN: the first step on which it appeared and what obscured it at 12. Picture 1443 shows the later close-up at 42, not the instant of contact.

The model columns compare the actual moving view with a separate draw at that pose, changing only whether the stand-in is drawn. Counts include any changed pixel. The [head-region check](../../tools/lib/stall-xr-pixels.mjs#L62) counts a summed channel difference above nine inside the projected head. That can include a hand. The bulb can be outside the view while another part still shows. None of these measures proves that a player could recognise the creature or react to it. The game clock stopped at contact. The lunge continued to black.

## Pictures

- [1441: Sprint from the phone, left grip and full pull](../../deliver/Horror%20VR%20Game%20-%201441%20-%20Sprinting%20from%20the%20phone%20and%20pulling%20the%20Staff%20room%20locker%20open%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1442: Inside the locker on the first and return passes](../../deliver/Horror%20VR%20Game%20-%201442%20-%20Two%20Lamplighter%20patrols%20seen%20from%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg)
- [1443: The tablet, the later pull and the Lamplighter catch](../../deliver/Horror%20VR%20Game%20-%201443%20-%20Checking%20the%20tablet%20first%20and%20getting%20caught%20at%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg)

The [picture recipe](../../tools/lib/bolt-stills.mjs) takes the first moving stereo exposure, never the comparison with the lining or model removed. Each eye is 640 by 640. The two eyes sit side by side, at their original scale and brightness. The 60-pixel label sits above them. All nine rows were traced back to the moving exposures. The images show stand-ins, not final creature art. The earlier [Preview 06](lead-991-night.md#preview-06) is a separate desktop night with flashes from 13 to 14.5 seconds.

## Repeat the check

Use the [R692 recordings and prerequisites](lead-1157-switchback.md#repeat-the-check). The new runs start at the title. Existing pictures are only a storage dictionary for exact duplicate exposures, not a save game. Use the disk and job guards and run one job at a time.

```sh
export DIORAMA=out/work/diorama532
base=out/work/switchback539
d=out/work/bolt540
p=out/work/proof450
node tools/lib/switchback-check.mjs "$base" out/work/bellwire538
node tools/lib/bolt-live.mjs
node tools/lib/bolt-play.mjs
# For a new capture choose fresh d and p paths before running once:
# node tools/lib/bolt-run.mjs run "$d" "$base"
node tools/lib/bolt-run.mjs read "$d" "$base"
node tools/lib/bolt-check.mjs "$d" "$base"
node tools/lib/bolt-guards.mjs "$d" "$base"
# Use write only when creating a fresh picture folder.
node tools/lib/bolt-stills.mjs read "$d" "$p"
```

| Departure | Packets | Steps | Rule calls | Stereo samples | Paired layers | Last night time, s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| At once | 667 | 19,801 | 1,321 | 40 | 330 | 330 |
| Tablet first | 643 | 18,046 | 1,204 | 31 | 225 | 300.75 |

MEASURED: 1,310 packets, 37,847 body steps, 2,525 rule callbacks, 71 stereo samples and 555 paired layers. The [negative tests](../../tools/lib/bolt-guards.mjs) rejected 145 changes to copies, including 28 single-eye pixel edits and 8 false signal colours. The earlier route and its three pictures also reproduced. The title-to-office browser check used ordinary mouse input. Prompt samples clipped at steps: 7281. The first route check found different packet lengths on the two sprints. I matched the sample boundaries before recording. The first grip check then compared the open hand before the last stride with the body after it. The corrected check verifies that stride from the stick and the previous position, and checks the tracked hand before the step and the handle after it. The squeeze and pull are stationary. On release, the two handset angles differed by up to 1.024 × 10⁻¹¹ degrees (rounded up). Instead of comparing two rounded angles, the test now checks both against the return over the elapsed steps, allowing one clock increment in the duration. It still checks the angle against the mesh and rejects a stuck spring. The first picture check treated the player's flashlight and the catch lighting as one switch. On the last row of 1443, the player's switch stayed off while the catch supplied a beam at step 42. Both checks now require those states separately. None of these changes affects the game.

- Game tree: 014d371ffd7f83054a36ccfd4a88d6bad980ea3d. Package manifest: b7a332435df82c65d84cf754f213b71690130fa4985157a6ad5ec14f1b000145. Renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- Earlier phone visit: 6ba2e70aa947e9b4ff62dbe9f3ada946df5b621c038941923d71b4342b5cc1b5. New input and observer programs: 860a69d3c24a76f59db4a48d481a2516897341d46296b21037e3f8bf2774a710.
- Recordings: 7034c27273df3d22480f09cc761c0d9d4d9af22cf0042485c5fb97d549d285c0. Additional storage: 12,191,847 bytes. Replay: cff05d8c32e02f87fd2367d249cb0ed81fbe4c0910f4a92e3fdbbbbbaa2d785d.
- Negative tests: 223dfc8c9009c39993a8558820d9677b6aa5a0b43f810a2156ced8243236a40a. Picture index: 29f21536c7f0c135181d0ab48c257022b31b253694a7a1066542fe2221ff1989.

## The next run

R694: Reproduce the late Staff locker catch on seed 9. At 12 steps after contact the bulb projects inside both eyes but the Lamplighter contributes no pixels. Sample every step to 22. Isolate the door, locker lining and entry fade one at a time at the same poses. If an opaque part hides the lunge after it has come into view, test a local fix against the immediate escape and the later catch. Keep the door solid in play, the grip, clocks, lighting and patrols unchanged. Then continue the surviving route: check the tablet from hiding, wait for the next alarm and use the left grip to push out.
