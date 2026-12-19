# Lead 945 · Dec 18, 2026 · What the guard sees after a night

MEASURED: on [the rough game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), a Statue catch at exactly 62 seconds leaves **12:30 AM** on the title and in the night's history. The correct time is 12:31 AM. Desktop and emulated Quest 3 agree on the wrong minute. The report stays wrong even when the guard waits. The [R450](../REQUESTS.md) clock check failed. The two dawn outcomes and the deliberate restart checks worked. No change to the game or the private preview.

## Three catches a quarter second apart

MEASURED: the guard started at the Security office on seed 5, walked to the Sculpture court, faced the Statue under the skylight and stood still. The same route took 378 movement steps in each visit. Only the choice of start control and the instant the flashlight went off changed on desktop. The controls used browser input, not a jump to a position, a forced outcome or a replacement game clock.

| Start and restart | Flashlight off | Caught | Whole minutes elapsed | Report and history |
| --- | ---: | ---: | ---: | --- |
| Enter | 60.25 s | 61.75 s | 30 | 12:30 AM |
| Space | 60.50 s | 62.00 s | 31 | 12:30 AM, wrong |
| Mouse click | 60.75 s | 62.25 s | 31 | 12:31 AM |
| Right trigger, emulated VR | 60.50 s | 62.00 s | 31 | 12:30 AM, wrong |

- [725 · The light goes out](../../deliver/Horror%20VR%20Game%20-%20725%20-%20The%20Statue%20stand-in%20closing%20in%20after%20the%20flashlight%20goes%20out%20-%201280x2078.jpg). The Statue moves toward the guard in the same view. The bright blank shape at impact is the stand-in, not an accepted creature face.
- [726 · The missing minute](../../deliver/Horror%20VR%20Game%20-%20726%20-%20Three%20Statue%20catches%20a%20quarter%20second%20apart%20and%20a%20late%20minute%20on%20the%20title%20-%201280x1996.jpg). The clean title has no previous result. The three report crops show what remained five seconds after the return. The first two say the same thing. All three correctly name the Statue, Night 1 and zero repairs.
- [727 · Chained or open at dawn](../../deliver/Horror%20VR%20Game%20-%20727%20-%20Front%20doors%20and%20night%20reports%20with%20zero%20or%20three%20repairs%20at%20dawn%20-%201280x2088.jpg). With no repairs the doors stay chained. With three repairs the chain falls. The matching messages are from the same run as each doorway.
- [728 · A fresh trigger pull](../../deliver/Horror%20VR%20Game%20-%20728%20-%20Statue%20catch%20report%20and%20a%20fresh%20trigger%20pull%20for%20Night%202%20in%20emulated%20VR%20-%201280x2074.jpg). The right trigger extinguished the beam and stayed down through the catch and five seconds on the report. Neither the hold nor the release started the next night. A new pull brought the guard back to the Security office on Night 2.

## What worked, and what still needs checking

MEASURED: the desktop test pressed Enter, Space or the mouse button during black, held it through the return and released it one movement step later. Key repeats and the mouse release did not start another night. A fresh press after five seconds did. Early key presses and an early trigger hold also left the opening title waiting. These are scripted results at normal rules speed with a stepped display, not a human playthrough or an estimate of live speed.

MEASURED: the second stereo visit matched the first through the catch. At exactly step 84 after impact the two submitted images still show the face. Both 640 × 640 eyes were entirely black at 85 and 179. The game returned to the title at 180. Desktop samples at 84 **and a half** steps were already black. The different sampling instants matter. The test did not assume that a file named `black` was black.

MEASURED: both full desktop nights lasted 2,880 rules updates plus the closing sequence. The [office locker loss](lead-928-office-locker.md) named the burst pipe, open case and motion sensor. The [win](lead-938-sunrise.md) counted all three repairs. The last rule time in both was 719.75 s and the recorded result was 6:00 AM, as intended. The door and title pictures used here stayed within their respective scenes. The intervening photograph crossed the return and is not evidence of the final caption frame. The [nine earlier catches](lead-926-catch-sequence.md) also gave the right previous-night lines. Those nine used the flat Quest graphics setting, not stereo.

MEASURED: on a clean title with Settings shut, the empty report and eleven saved reports were checked at 1280 × 720, 960 × 400, 390 × 844 and 375 × 520. All text was visible without scrolling in all 48 layouts. Eleven used the short scrolling layout. Only the longest loss at 375 × 520 had any actual scroll range, two pixels. These were layout controls, not 48 nights.

MEASURED: the emulated headset fitted its report inside the board, but “fixed.” occupies a line by itself. The bright portions of the two lines span just eight and six pixel rows in each sampled eye. The twofold enlargement in 728 is for inspection. UNKNOWN: reading comfort on a physical Quest, sustained frame rate and audibility. The five catch visits requested the Statue scream with playback disabled. This does not clear the creature, audio or headset checks.

## R450 · Check the clock at its source

MEASURED: the [session clock](../../src/game/session.js) splits fractional hours into hours and minutes before flooring. In the 720-second night one museum minute elapses every eight rule ticks. At 138 of 359 minute changes, the old minute persisted for one additional 0.25-second tick. The first was at 26 seconds, as seen on [the tablet](lead-930-tablet-watch.md). At 62 seconds the game ends before the next correction, which is why the wrong time survives in history.

Run `node tools/lib/report-books.mjs --clock` against a candidate before recording any pictures. Across all 2,880 normal ticks, rounding instead of flooring disagreed 1,440 times. Dividing first and then multiplying by 360 disagreed 20 times. Multiplying by 360 before division and flooring agreed with the integer count throughout. These were arithmetic controls, not an installed fix. The separate 12-second test clock had no mismatches with the game. Preserve 5:59 AM for a last-tick catch and 6:00 AM for either non-catch ending.

For Night: fix the shared clock, not just the displayed report. Retest the tablet, both reports at the boundary, their stored history and the two adjacent controls. Preserve the timed rules, cues, blackout and deliberate starts. See [reproduction commands](../../FLOWS.md#what-the-title-says-after-a-night-lead-945). The reader rejected 70 deliberately altered records in memory. Matching the saved evidence does not pass the clock test.
