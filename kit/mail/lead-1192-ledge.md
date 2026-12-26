# Turning from the Statue to the sarcophagus

Dec 26, 6:01:01 AM MT, job 574, lead 1192, R727. Rough game work with the current stand-ins. This is a recorded emulated VR comparison, not a headset test or a quality round.

MEASURED: The original grip instruction crossed the Statue’s leg in 11 of 40 eye views. The new placement cleared it in all 40. During the same 50 ms of the turn, the words rose 42.38 pixels instead of the earlier trial’s 85.82. Keep this placement for integration, not the earlier trial. The playable game is unchanged.

## Pictures

Read down a single column to follow one eye. The left column is the left eye. All four pictures keep the original exposure, with captions outside the game and no added outlines. The older positions are redraws with the game paused at the very same instant, not additional play attempts.

- [1555, first turn at 2×](../../deliver/Horror%20VR%20Game%20-%201555%20-%20Statue%20and%20grip%20instruction%20at%20the%20start%20of%20the%20turn%20in%20three%20emulated%20VR%20layouts%20at%202x%20-%201280x2100.jpg). At step 38,993, compare the feet to the start of “Left grip”. Top: game height. Middle: the [earlier trial](lead-1191-hem.md#the-turn). Bottom: the new player view. Each eye shows the same 320 × 320 region starting at (132, 174), doubled by repeating pixels before JPG encoding.
- [1556, earlier trial](../../deliver/Horror%20VR%20Game%20-%201556%20-%20Grip%20instruction%20rising%20during%20the%20turn%20in%20the%20earlier%20VR%20test%20-%201280x1400.jpg). Top: 38,999, still 18 cm below the original position. Bottom: 39,002, back to game height. Both rows are test redraws.
- [1557, new trial](../../deliver/Horror%20VR%20Game%20-%201557%20-%20The%20same%20turn%20toward%20the%20sarcophagus%20in%20the%20new%20VR%20test%20-%201280x1400.jpg). Same two instants and same head turn, now from the live player views. Compare the top rows across the two sheets, then the bottom rows.
- [1558, completing the pull](../../deliver/Horror%20VR%20Game%20-%201558%20-%20Taking%20the%20left%20grip%20and%20hiding%20from%20the%20Statue%20in%20the%20new%20VR%20test%20-%201280x2100.jpg). Taking the edge with the left grip at 39,015, pulling it open at 39,028, then looking out from inside at 39,121. These are live player views.

MEASURED: I inspected the four JPGs in full. In 1555, the first letters at game height meet the lower leg just above the rail of the glass case. In the other two rows the leg is clear. In 1556 the instruction rises toward the dark tabletop as the green door edge comes into view. In 1557 it stays lower during that same turn. The print is small against a dark floor. In 1558 the glove covers part of the yellow grip, which turns green at the end of the pull. The words stay above it. From inside, the thin Statue stand-in is faint at the right of the glass case. The pale vertical strip beside the exit instruction is much brighter. These are rough shapes, not finished art.

## Letters on the Statue

MEASURED: the [earlier check](lead-1191-hem.md#the-turn) found a possible crossing at 38,993. It measured the whole rectangle that carries the words, including transparent space. This time the [recorder](../../tools/lib/ledge-live.mjs) saved the actual lettering in both eyes on every one of the 20 existing displays from the first invitation to hide through the pull.

At 38,993 the text changed 93 / 139 leg pixels at game height, 0 / 0 in the earlier trial and 0 / 0 in this trial. Each pair is left / right. At the stop just before that, 38,990, the new gap was 30 / 33 rows. The earlier gap there was 11 / 14.

The first three columns after the step count pixels on either unblocked leg where removing the instruction changes any RGB channel. That includes the dark edge of each letter. The last three are for the new trial: rows below the lowest visible leg pixel, bright pixels anywhere in the text and rows from the bottom of the text to the top of the handle. A negative row count means the vertical ranges overlap. It does not tell whether they cross horizontally. A dash means no such projected pixels in that eye.

| Step | Game, on leg | Earlier, on leg | New, on leg | Below legs | Bright text | Above handle |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 38,970 | 0 / 6 | 0 / 0 | 0 / 0 | 66 / 66 | 1,038 / 1,043 | – / – |
| 38,975 | 45 / 31 | 0 / 0 | 0 / 0 | 57 / 58 | 859 / 881 | – / – |
| 38,980 | 71 / 75 | 0 / 0 | 0 / 0 | 50 / 51 | 785 / 784 | – / – |
| 38,985 | 93 / 79 | 0 / 0 | 0 / 0 | 44 / 44 | 652 / 657 | – / – |
| 38,990 | 154 / 168 | 0 / 0 | 0 / 0 | 30 / 33 | 573 / 590 | – / – |
| 38,993 | 93 / 139 | 0 / 0 | 0 / 0 | 0 / -2 | 526 / 552 | – / – |
| 38,996 | 0 / 0 | 0 / 0 | 0 / 0 | -3 / -2 | 797 / 798 | – / – |
| 38,999 | 0 / 0 | 0 / 0 | 0 / 0 | -34 / -37 | 784 / 779 | – / – |
| 39,002 | 0 / 0 | 0 / 0 | 0 / 0 | -62 / -68 | 690 / 684 | – / – |
| 39,005 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 710 / 730 | – / – |
| 39,008 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 646 / 643 | 173 / 118 |
| 39,011 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 702 / 727 | 60 / 61 |
| 39,014 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 65 / 65 |
| 39,015 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 65 / 65 |
| 39,018 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 82 / 82 |
| 39,021 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 102 / 102 |
| 39,024 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 128 / 128 |
| 39,027 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 160 / 160 |
| 39,028 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 161 / 161 |
| 39,030 | 0 / 0 | 0 / 0 | 0 / 0 | – / – | 585 / 566 | 161 / 161 |

MEASURED: only displays where at least one placement touched a tested part are listed here. A bright pixel needs all three channels at 128 or above. A crossed row has at least four unblocked pixel centres on the same leg and changes at every one of them. These counts add across legs, not eyes.

| Step | Bright on leg, game | Earlier | New | Crossed rows, game | Earlier | New |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 38,970 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 1 | 0 / 0 | 0 / 0 |
| 38,975 | 9 / 8 | 0 / 0 | 0 / 0 | 4 / 3 | 0 / 0 | 0 / 0 |
| 38,980 | 22 / 15 | 0 / 0 | 0 / 0 | 7 / 7 | 0 / 0 | 0 / 0 |
| 38,985 | 21 / 16 | 0 / 0 | 0 / 0 | 1 / 7 | 0 / 0 | 0 / 0 |
| 38,990 | 26 / 33 | 0 / 0 | 0 / 0 | 7 / 10 | 0 / 0 | 0 / 0 |
| 38,993 | 12 / 24 | 0 / 0 | 0 / 0 | 0 / 5 | 0 / 0 | 0 / 0 |

The [part test](../../tools/lib/hem-sight.mjs) compares the actual draw with the same view without text. It also removes the Statue separately, at each height, to distinguish instruction changes from changes caused by the figure. It projects the replayed joints, room, both gloves and flashlight into each 640 × 640 eye. The [depth test](../../tools/lib/parallax-depth.mjs) assigns each pixel centre to the front surface. A change where the wall blocks a leg is not a change on the leg. No visibility or perception threshold is inferred from these counts.

## The turn

The [trial](../../tools/lib/ledge-source.mjs) puts the instruction lower only if both ends of the line face out into the aisle when it first appears. It remembers that choice through the turn and pull. The text, size, angle and points where the line turns to face the player stay the same. The placement never depends on whether an enemy is present or where it stands.

The starting drop is 27 cm. When the game sets a new anchor while looking down, divide that drop by the cosine of the downward pitch, with extra travel capped at half the board height. Do not recalculate it during a tilt at the same anchor. Keep the centre at least 30 cm above the floor. If either eye loses a corner at the 0.99 projection limit, return to the ordinary position for the rest of the offer.

MEASURED: the [scope test](../../tools/lib/ledge-safety.mjs) selected one of 900 dispatch cases and lowered 129 of 377 placement samples. Those are synthetic tests, not 377 player observations.

MEASURED: between 38,999 and 39,002, the projected centre rose 44.13 pixels in the game, 85.82 in the earlier trial and 42.38 in the new trial in the left eye. The interval is 50 ms of simulation. These are changes in the moving eye, not displacements on a stationary wall. The table counts individual eye views with any text touching the Statue, a glove or the flashlight. The last column measures the smallest clearance of the entire plane from an eye boundary in pixels.

| Placement | Contacts out of 40 | Gap at stop | Rise at 39,002 | Peak absolute change | Edge clearance |
| --- | ---: | ---: | ---: | ---: | ---: |
| Game | 11 | -27 / -24 | 44.13 / 44.13 | 47.55 / 47.55 | 80.18 / 59.81 |
| Earlier trial | 0 | 11 / 14 | 85.82 / 85.82 | 85.82 / 85.82 | 80.18 / 59.81 |
| New trial | 0 | 30 / 33 | 42.38 / 42.38 | 42.38 / 42.38 | 126.76 / 109.81 |

Every ordinary change of bearing is listed here. Positive is up. Negative is down. The largest absolute change also includes all the intervening displays, for 19 intervals in each eye. This does not measure human comfort.

| From | To | Simulated ms | Game, px | Earlier, px | New, px |
| --- | ---: | ---: | ---: | ---: | ---: |
| 38,993 | 38,996 | 50 | 11.20 / 11.20 | 4.75 / 4.75 | 0.96 / 0.96 |
| 38,999 | 39,002 | 50 | 44.13 / 44.13 | 85.82 / 85.82 | 42.38 / 42.38 |
| 39,005 | 39,008 | 50 | 47.55 / 47.55 | 47.55 / 47.55 | 39.02 / 39.02 |
| 39,011 | 39,014 | 50 | 38.87 / 38.87 | 38.87 / 38.87 | 26.49 / 26.49 |

## The moving grip

MEASURED: the [check](../../tools/lib/ledge-check.mjs) projects the moving H17 handle box, even the area behind the glove. It compares the whole rectangle containing the letters, not just their brightest pixels, with the handle bounds. At least one empty row or column must separate them when the handle projects into an eye. During the grip the handle must project into both eyes. The last column gives vertical spacing only.

| Step | Pull, mm | Cumulative pulses | Use requested | Rows above handle |
| --- | ---: | ---: | --- | ---: |
| 39,015 | 0.000 | 4 | No | 65 / 65 |
| 39,018 | 49.546 | 4 | No | 82 / 82 |
| 39,021 | 99.546 | 4 | No | 102 / 102 |
| 39,024 | 149.546 | 4 | No | 128 / 128 |
| 39,027 | 198.546 | 4 | No | 160 / 160 |
| 39,028 | 200.000 | 5 | Yes | 161 / 161 |
| 39,030 | 200.000 | 5 | No | 161 / 161 |

The right hand kept the flashlight on during the pull. The left grip issued a single use request at 39,028, not at the preceding 199 mm sample or again on the following hold. Entry began at 39,031. The body became hidden at 39,106. The first recorded display from inside remained 39,121 with the flashlight off.

MEASURED: Pass on the recorded retreat. The entire instruction stayed inside both eyes. No letters crossed the Statue, either glove or the flashlight. At least 65 clear rows separated the text and the handle on every held display in both eyes. All four changes of bearing moved the text less vertically than the game did. The four tests are whole plane in both eyes, no larger rise or fall at an ordinary change of bearing and no larger peak, no ink on any tested part, and handle clearance. Results: `{"intact":true,"noExtra":true,"clear":true,"pullClear":true}`.

## The three routes

MEASURED: the [route comparison](../../tools/lib/ledge-route.mjs) used the same seed 7 controller programs and SwiftShader renderer as the [installed control recording](lead-1190-taper.md#repeat-the-check). There were 3,325 displays and 105 photographed views, including 14 additional photographs on existing displays. The simulation gained no steps. The first number in each comparison counts matches against the control, the second counts the original samples.

| Approach | Displays | Last body step | Photos now | Paired photos | Matched image reads | Night report |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Sprint | 1,022 | 38,461 | 25 | 25 / 25 | 85 / 85 | Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed. |
| Sneak | 1,067 | 39,046 | 31 | 31 / 31 | 110 / 110 | Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed. |
| Flashlight retreat | 1,236 | 43,186 | 49 | 29 / 35 | 88 / 112 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

Of 91 original photos, 85 were unchanged. All 6 changed views were the sarcophagus offer. At these six common poses the two stopped positions reproduced the old live images byte for byte. With the instruction removed the three versions were identical. The other 14 poses had earlier position logs but no earlier photos to match. Across all routes 283 of 307 corresponding image reads matched, including diagnostic redraws. The new recording had 433 reads, including 56 extra height checks. The live image matched the held and restored draws at all 20 offers.

All three visits finished with three repairs. A fresh trigger press after each report started Night 2 on seed 8 and reached step 15. No input changes, camera adjustment, lighting change or change to the rules for seeing an enemy.

## Repeat the check

The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/cf8d2e7ff7d00685bfd979702fcfe903b1bec036) is unchanged. The [trial build](../../tools/lib/ledge-build.mjs) verifies that package before substituting the three prompt modules in memory. The other 133 package files match. No deployment. Use the retained local dictionaries and the build monitor. Run one job at a time. NEW and PAGES must be new directories when capturing. Use read instead of run to inspect an existing recording. The scripts expect the installed revision, not a later game.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571
export TAPER=out/work/taper572 HEM=out/work/hem573
node tools/lib/ledge-safety.mjs
node tools/lib/ledge-build.mjs
node tools/lib/ledge-run.mjs programs
node tools/lib/ledge-run.mjs run out/work/NEW
node tools/lib/ledge-stills.mjs labels
node tools/lib/ledge-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/ledge-stills.mjs read out/work/NEW out/work/PAGES
```

The [picture check](../../tools/lib/ledge-stills.mjs) reconstructs the three routes, eye views, placement checks and JPGs from the retained data. For the archived status use delivered with ledge574 and plates484 in place of NEW and PAGES. The [recording](../../tools/lib/ledge-run.mjs) stores 186 distinct stereo images in 7,673,594 bytes including metadata, excluding the dictionaries. Replay camera reconstruction differed from the recorded matrices by at most 7.261e-8 per element to the precision shown.

| Input or result | SHA-256 |
| --- | --- |
| Installed package | 39477041ddfe9673bcdfbc076b09f2df64457115ec7ff34f3a30ae4f4b3d234b |
| In-memory modules | aed7cc0564e7cfd9f6ee36459be8b3170f4e007d3c9d5a7943e8e5c63873db5c |
| Trial package | b9be1eb184f3d799f0aa506ffdbad16542dea375979680c6e9f1f1a3f1c390b9 |
| Other package files | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Scope test | 8a1a34722821ac82ba750d18af3996f2c6a9fa2989b0342de0aacd11159f925e |
| Capture | 78175a3c084416898a2b8f37a993d37c0ede89ed4ea900d3bd096ed02cf00a16 |
| Routes | cabfafb31358c34422eca53ed02c87a2cb7285957e87327e23b81648d219554f |
| Eye measurements | 263df29cd1f156975811cb115e0d280bb997c5a4c3a86c8c38345dfefa590f60 |
| Motion | 4dbb10b62d3d7ef5384db63dbb53545342cc25c07689966f564eb9f2cb8aa215 |
| Combined tests | a2bfdb7eedf3f9f3759848a7a62aeb88464be003b90fb3bdfb313aa50526fee3 |
| Picture index | 0932e75b59a4ce082891dde95b95aa4b7498928688246789408c58616a6f74d4 |

## The next run

The installed game still puts words over the leg. The earlier trial also cleared the leg but added a jump. The new placement passed this recording only. UNKNOWN: readability and comfort in a physical headset.

R728: integrate only the three tested VR prompt modules from R727 over the R725 game. Verify the source and the rebuilt package against the trial before accepting it. Run the game and film smoke checks, map checks and determinism checks. Keep the installed interrupted-entry fix, the three endings, the 200 mm left pull and the first recorded view from inside at 39,121. If the package differs, isolate the difference before calling it the tested game. No deployment.
