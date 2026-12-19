# Lead 952 · Dec 19, 2026 · One strike at the Lobby ticket desk

MEASURED: **One press of E now starts one bell sound at the desk.** The Listener still takes the bait. On seed 4 it started hunting at 58.50 seconds and began searching behind the counter at 61.00. The recorded route, the Listener's movements and all five captured frames of that walk were identical before and after the audio change.

## Why the bell rang twice

The [earlier check](lead-935-noise.md#two-faults-for-the-owners) found two starts of the same buffer, not two button presses. The [game](../../src/game/session.js) first lists a noise at the nearest walkable point, then an explicit strike at the bell. The first entry is enough to make a fallback sound if no strike is available. Previously it started that sound before seeing the second entry. Both voices started at exactly the same audio time.

The [sound core](../../src/audio/core.js) now gives the [cue table](../../src/audio/table.js) the current update's whole list. A matching strike takes precedence over the fallback in either order. No distance test, wider silence period or change to the rules. The radio has its own loop and does not take this branch.

MEASURED in Chromium, using the [spatial test](../../tools/lib/ring-check.mjs) on each game. Positions are X and Z in metres. These are actual calls to position a sound, not estimates from the picture.

| Entries in one update | Original starts | Corrected starts |
| --- | --- | --- |
| Walking point, then strike | (24.25, 30.55) and (24.50, 31.40) | (24.50, 31.40) |
| Strike, then walking point | (24.50, 31.40) | (24.50, 31.40) |
| Strike alone | At the bell | At the bell |
| Walking point alone | At the walking point | At the walking point |
| No entry | None | None |

The two points are 0.886 m apart. The other six tests mix the radio and bell, send a lone pulse 12 or 13 updates later, and try the last refused press and the next accepted press. A radio start never suppresses a lone bell. A lone pulse 12 updates after a bell is still suppressed, one at 13 still works. This is separate from the guard's wait between presses.

## What changed across the museum

MEASURED: replayed the original 42 pairs of noise and quiet walks in each checkout. Each set had 386,904 body commands and 25,872 rules callbacks. Both sets matched the earlier patrol records. For each build the [schedule test](../../tools/lib/noise-speakers.mjs) checked 84 schedules in suspended Web Audio contexts, identifying sounds by buffer content. It did not render a mix.

- Original game `fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd`: 44 starts of the 43 named object sounds. Only the ticket bell started twice.
- Sound 32 `74c8f2e67c3cc9c91c602ac287be085a415629a6`: 43 starts, each once. The same 42 quiet controls started none of those sounds. The radio still starts a switch sound and a loop.

Only `src/audio/core.js`, `src/audio/table.js` and [the sound regression cases](../../tools/sound-cases.js) changed in the game commit. The parent was records 274, `4a71a9d05ffc72b4007f731e9927231231788cba`. The original game inputs were unchanged between the original checkout and that parent. Each production package has 130 files. The entry page and game script changed. All 128 other files, including the sound worker, matched.

## The failed radio control

MEASURED: the first no-press Workshop visit on the original game had zero drops through the comparison at 59.50 seconds and four by 70.50. The driver was advancing 11 seconds of night without waiting for the real-time audio clock. Keep that failed visit and its three pictures under `out/work/live334-burst-old`. The failed receipt has SHA-256 `d7ff893df398ab9a1934797e5f75b7a6d00fa70d8ec6fe30c6693f97c8e3e593`.

The [driver](../../tools/lib/noise-live.mjs) now paces the low-resolution batches in the long wait. The original inputs, rules, events, ten non-audio frame states, PNG hashes and three JPEG files matched on the retry. The drop count stayed at zero through 70.75 seconds. The accepted retry has SHA-256 `7365306efa870fe05615d1ccbd39dc6178cb4ef280610410eb70154834f490f0`. The game, step count, voice limit and rejection rule did not change. The first radio-on run had already passed without a drop and was retained.

## What happened after pressing E

MEASURED: five visits per build in the local compiled game, with the browser using flat Quest graphics. Every run started in the office. The [comparison](../../tools/lib/ring-witness.mjs) matched the movement, button events, rules, camera, actor states and saved PNG hashes across versions. Each build returned 600 successful local responses, recorded 17,870 movement commands and ran 1,196 rules updates. The 18 paired pictures all matched. These are controlled browser visits, not a manual playthrough or a headset run.

| Visit | Original sound starts | New sound starts | What the Listener did in both games |
| --- | ---: | ---: | --- |
| Lobby, seed 4, E at 58.50 s | 2 | 1 | Hunted the bell, then searched 0.886 m from it at 61.00 s |
| Same walk without E | 0 | 0 | Still patrolling, 5.002 m from the bell at 61.00 s |
| Workshop, seed 1, E at 55.75 s | 2 | 2 | Hunted the radio, then searched 0.934 m from it at 59.50 s |
| Same walk without E | 0 | 0 | Still patrolling, 14.339 m from the radio at 59.50 s |
| Lobby, seed 2, three presses | 4 | 2 | Not awake yet. This checks when the guard can ring again. |

Distances are horizontal distances from the object, not from the player. The two starts in the Workshop are different sounds. The switch and loop began together at update 224. Only the loop repeated, stopping at update 284, 15 seconds later. At the desk, pressing at 4.00 seconds started the bell. At 34.00 seconds there was no pulse or strike. At 34.25 seconds the next press produced one of each on the new version.

The original failed the strict check in three places: walking point first, interleaved with the radio before both explicit starts, and a fresh press after the wait. The repaired game passed all eleven. The first strict run stopped before grading because the receipt hash changed. On the two reruns, permuting only the network response list back into its recorded order recovered the original SHA-256 on each side. The checker requires an exact match of the complete response records, including repeats. No change to the order of inputs, sounds, coordinates or times. [Steps to replay](../../FLOWS.md#one-press-at-the-ticket-desk-lead-952).

## Read the pictures

Both sheets use the corrected game, flashlight on. At each time the left view follows a press and the right view omits it. Each pair uses an identical camera and crop, not a comparison of the old and new artwork.

- [749 · Ticket desk](../../deliver/Horror%20VR%20Game%20-%20749%20-%20Ticket%20bell%20and%20the%20Listener%20moving%20behind%20the%20desk%20after%20one%20strike%20-%201280x1978.jpg): look just over the far edge of the counter. The small pink blocks moving left are the ears of the Listener stand-in. The desk hides most of it.
- [750 · Workshop bench](../../deliver/Horror%20VR%20Game%20-%20750%20-%20Workshop%20radio%20and%20the%20Listener%20approaching%20with%20the%20radio%20on%20and%20off%20-%201280x2088.jpg): the stand-in crosses the flashlight beam on the left. The same patch of floor stays empty on the right. The model is still a placeholder.

MEASURED: reconstructed both files from 14 source images and checked the crops against decoded pixels. Inspected the entire sheets at native width and at phone size. Both delivered copies matched the retained RGB values. Local comparison `out/work/witness334.json`, SHA-256 `a8a785810010c6a4aa3aaee139f6f11445f34c2d0f1711f5eba83b7ee994a049`. Sheet record `out/work/proof244-a/record.json`, SHA-256 `589b082c5cf05f82b8361a591d8a51bd5db5be11cbe6ffaf8e19ec115d6202ae`.

## Limits of the sound check

MEASURED: no additional dropped voices from the ready position to the last update in any of the ten accepted visits. The accelerated approaches already had 42 drops in total on the original game and 57 on the new one. The new radio-on visit recorded one late audio update. The worker loaded in all ten visits with no failed request, missing sound or unknown sound. This is not a real-time performance pass.

STATED by Sound 33: 85 of 85 audio checks passed on the submitted commit. In the six groups repeated against the parent, all 18 checks and their measurements matched apart from runtime. The two renders with both radio and bell in one update in opposite orders had the same starts but differed by at most 2.38 × 10⁻⁷ in sample value. Cause UNKNOWN. No such difference was measured here against the parent.

UNKNOWN: audible results, physical Quest timing, real player response and the live site's behaviour. No new mix, recording, paid sound, deployment or film cut. ElevenLabs 0 of 0. This fixes the duplicate strike, not the throw failures in QA 8.

## Build checks and decision

MEASURED: accepted Sound 32 on the local build branch. Both standard clients opened the office with 119 local responses each. The candidate passed the room and game checks. All five Film samples matched in reverse order, on a fresh page and against the previous control. The three simulated player profiles matched Round 15 over 4,500 nights.

The first smoke run printed a pass but failed the separate clean-tree check. A QA sheet script shared an inode with older checkouts. Restored the script in seven scratch trees from their own original Git objects on separate inodes and rechecked the game packages. The complete rerun passed live play, autopilot, capture, creature controls and the twelve-fault sequence on ten seeds. All temporary Film texture links were removed and the 130-file package matched again. The lead checked 713 tracked inputs before taking the change.

Next: [the office power warning](lead-931-breaker.md). The earlier throw trials remain rejected. The private preview has not changed.
