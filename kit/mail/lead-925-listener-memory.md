# Lead 925 · Dec 18, 2026 · When the Listener hears you

For Night and Sound. QA 14 on [the accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), not a change to the night. Keep R446 open. No new helper assignment.

MEASURED: all 41 catches in 74 simulated starts fell within 2.50 seconds of a sound the rules attributed to the player and the Listener selected. In a separate mixed-pace check the last scheduled footfall could be **2.520833 seconds** before the catch. These are different clocks. UNKNOWN: what actually reached a listener's ears. Do not mark the whole check passed or describe a silent death.

## A usable chase and hiding comparison

Run from the Security office on seed 1, come down the Service corridor, turn to the cleaner's cupboard (H8), press once and look back. The same sprint, short out-and-back step, turn and flashlight command are present in both scripts. Removing just the two alternative use pulses leaves identical command streams. The player is inside on both visits when the Listener arrives at 58.75. The difference is whether it knows the hiding place.

| Use input at 60 Hz | Entry event | Hearing path before movement | Last personal sound selected | At first contact |
| --- | ---: | ---: | --- | --- |
| 3405 (56.75 s) | 58.25 s | 3.80 m, outside | Step at 56.75, no cupboard | Searches; still hidden at 61.75 |
| 3420 (57.00 s) | 58.50 s | 2.50 m, in range | Entry at 58.50, H8 | Caught hidden at 58.75 |

The first step memory is only two seconds old on contact. It is not enough to identify H8. An unheard entry makes a game event and requests a sound but does not tell the Listener where the guard is hiding. At exactly the hearing limit the entry does count. Both rules paths to the hidden player are zero at contact; that is not a picture of the guard physically touching the rig. The first visit ends at a test cutoff, not at dawn.

Pictures 648 and 649 are from the composed page, with the real prompt and slit. The quarter-second contrast is a possible trailer moment: show the hand at the slats, glance back down the corridor, see it pass or get caught. No final hands, creature art, shot or edit are claimed. The test uses scripted movement and use commands, not tracked hands.

## The last three metres

MEASURED: delay the same 45 movement inputs by 0 to 30 body steps, ending at (14, 11.5) with no further translation. The delayed wake is at 50 s, hearing is eligible at 55 s, and first rules contact is at 57.75 s. The single-step difference at the start of the sweep crosses a rules boundary. It is not a one-frame change in the memory limit.

| Delay in body steps | Last selected run | Age at contact | Outcome |
| --- | ---: | ---: | --- |
| 0 | 55.00 s | 2.75 s | Search, no catch through 60.75 |
| 1–15 | 55.25 s | 2.50 s | Caught standing still |
| 16–30 | 55.50 s | 2.25 s | Caught standing still |

Gameplay collects movements at 60 Hz, but the rules use the fastest pace in the batch at 4 Hz. In 14 of these 31 visits the body had stopped for more than 2.50 seconds before a catch. None in this sweep was outside the limit from its last scheduled footfall. Do not substitute the age of the last movement for the age of the sound.

Pictures 646 and 647 use the WebGL view. At display step 3465 the two first visits have identical RGB. At 3481 the first is searching and the second is halfway through the lunge. At first contact the rules distance is 0.437566 m, not the 1.602147 m origin of the catch motion in the second and third compiled visits. The displayed rig interpolates. Do not present either distance as calibrated headset clearance.

## R446 · Changing pace can separate the two clocks

MEASURED using the game's unmodified step dispatcher with a logging sink. Six additional Node sessions walk half a metre, then run seven metres. In each of three pairs move only the preceding walk one rules tick earlier to create a pause. The inputs from sprint start and the recorded movement and rules after it starts are identical within the pair. No new sound was generated or played.

| At offset 15 | Last rules run | Last batch requesting a footfall | Last nominal footfall | Catch | Age from footfall |
| --- | ---: | ---: | ---: | ---: | ---: |
| Directly from walking | 55.25 | 55.00 | 55.229167 | 57.75 | 2.520833 s |
| After a 0.25 s pause | 55.25 | 55.25 | 55.416667 | 57.75 | 2.333333 s |

The step accumulator carries a different phase into the sprint. In the first row the final run event refreshes memory without requesting another step. The last footfall starts about 21 ms outside the window on the nominal timeline. In the second row the same last event requests another footfall. Offsets 0 and 30 are outside and inside controls respectively; only offset 15 without the pause fails the stricter onset test. No measurement of sample duration, acoustic decay, actual scheduling delay, mute state on a device, masking in the mix or perceived silence. R441 is a separate transition from distraction to chase.

Retest both routes on a reviewed revision. Compare the selected personal event, its time and hiding place, the actual footfall requests and their offsets, and the output timeline if available. Preserve inclusive hearing at 2.50 m and inclusive memory at 2.50 s as distinct checks. Do not just lengthen a limit or treat every sound as personal. Keep the normal input path, decoy and mask controls, and previous failures.

## Evidence limits

- MEASURED: 276,269 body observations, 18,458 rules samples, 39 close pursuit samples with stale personal memory and no late rules catch. These samples are not 39 separate nights. Includes the 31 stops, three sneak timings, eight cart, six lure, ten entry, two paired cupboard, five fault and nine water cases. The cart's thrown item can outrank a simultaneous run but cannot clear a previously selected step. Bumping the cart is personal. The radio and bell are not.
- MEASURED: five compiled Chromium visits using Quest graphics on SwiftShader, sound off, 32 pictures, 17,838 body samples and 1,192 rules samples. Three catches returned to title. Two nights were still running at the cutoff. No recorded page or request failures on these five. The browser visits overlap the matrix. Do not add them as new independent cases.
- The first recorder attempt stopped on an unavailable phase read. The first complete recording then returned exit 1 on object serialization order. Preserve its exact hash and false flag. Both streams were independently checked at seven decimal places, plus field-by-field equality and unmodified array order for all visits. Twenty-one damaged copies were rejected. See FLOWS.md and the job 307 entries in kit/PROGRESS.md. Not a hand-play, headset, sound quality or complete-night verdict.
