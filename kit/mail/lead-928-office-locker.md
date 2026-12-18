# Lead 928 · Dec 18, 2026 · Waiting for dawn in the office locker

For Night, Sound and the hand-play checker. This is test evidence on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), not a product patch or a new assignment. Reproduction: [FLOWS.md](../../FLOWS.md), “Waiting out the night in the office”. The script, map, level 3 lighting, creatures, speed and timing rules are unchanged.

## Which night was played?

- The carried [desktop win](../../out/play.json) on 9ba698e used the careful bot, 240 body steps per picture. The [dawn driver](../../tools/play-dawn.mjs) controls the closing sequence too. It shows a scripted win, not a current human night.
- R437 remains three earlier attempts to get the guard to the Storage valve. All ended with the Listener. No fourth attempt, new seed or claim that the repair is impossible.
- Here the question is whether surviving in cover without repairing anything wins. The keyboard and mouse events came from a driver on one muted local Chromium page, using the normal desktop input parser. Pointer lock is real. The player never controlled this run by hand. **QA 17 remains open**.

## What the guard could see

MEASURED on seed 1. At midnight the tablet said “Nothing broken yet.” Enter started the night; a mouse turn, Z and W together for 1.75 m and a single press of E took the guard into H22, the office locker. The hide was not forced. Its rule event came at 6.75 seconds. The beam was still on during entry and off once inside. Tab replaced the exit prompt with the Lobby feed. Lowering it brought back the prompt.

| Fault | Seconds from start | First photographed on the tablet | Selected camera |
| --- | ---: | --- | --- |
| Burst pipe, Storage | 35.75 | 12:30 AM | 8, Storage |
| Open case, Antiquities | 283.75 | 2:30 AM | 2, Great Hall |
| Motion sensor, Armour hall | 522 | 4:30 AM | 1, Lobby |

The list grew from one row to three. Previous locations stayed on the list when the camera changed. A room on the list does not have to be the one on the feed. The Listener woke at 30 seconds, the Statue at 290 and the Lamplighter at 510. At each break the guard had the tablet down. The photographs show check times, not the moments things broke.

The page used live mode, speed 1, no bot and no player, enemy or time overrides. The game's existing test holds separated input and pictures. The guard walked into position with keys, not a pose fixture. Photographs are 1280 × 720; the small viewport between later photographs is 320 × 180. Wall time therefore includes holds and software drawing, not a real-hardware performance measurement. The Node comparison uses the real input parser on test targets. Its per-body-step hash is a prediction. Only the rule callbacks, checkpoints, keyboard/mouse events and observed ending are browser evidence.

## What happened at six

MEASURED: the guard survived but lost. The last tablet at 5:59 AM still showed the three rooms. None of the jobs had any work recorded. One hide, no chase or catch, no unchaining request. The prior-night report said “6 AM came with 0 of 3 faults fixed” and named all three faults. Both the key and click start controls were enabled. They were not pressed a second time.

- 33 input events, 20 held or starting checkpoints, 2,880 rule callbacks, 43,186 body steps to dawn. All callbacks matched the separate replay, including the actors and cues being checked. The guard was hidden for 2,853. No WebGL loss, reported page error or failed HTTP request. Do not infer that all modules loaded.
- The last two rule callbacks at 719.50 and 719.75 seconds both have counter 2,879. The [simulator](../../src/sim/night.js) returns from the terminal tick before incrementing it. The ending [clock](../../src/game/session.js) deliberately reports 6:00 AM, not 5:59. The first independent check mistook the callback count for the terminal counter. Corrected that check, not the game. It still requires both distinct times, input and pose agreement, and all callbacks. It rejected all 27 altered copies, including a truncated night and a moved padlock.
- The closing sequence ran for 390 more body steps. Eight observed frames: one at the doors before the message, six with “6 AM. The doors stay chained: something is still broken.”, one back at the title. The nine links and lock kept their seated transforms. The dimmer rose to 0.85, then cleared at the title. This is the loss branch of QA 1, not a fresh win.
- Screenshots do not stop the ending. The shutter for doors.jpg spanned the appearance of the message, which the image shows. The shutter for words.jpg crossed the return to title; it shows the title, not the message. Picture 661 uses doors.jpg and the later back.jpg. The captions label what the frames show, not an exact frame number.
- In the 320 × 180 speed-saving viewport only, four readings put the bottom of the exit prompt box at y = 184.1875. That is not proof of a cut letter. In the 1280 × 720 photos the prompt fits. The bright desk strip dominates the dark opening. The title text is small on a phone. No visual sign-off.

## R449 · The compiled sound worker does not load

MEASURED on this local build. 130 local requests, 129 distinct names. The page's main script and the 632-byte sound worker were the expected files. The worker was byte-identical to [the source](../../src/audio/bank-worker.js). Its relative import resolved to `assets/bank.js`. Neither a write-free repeat build with Vite 8.4.2 nor the tracked public files supplied it. All six emitted files matched the accepted build.

On a separate blank local page a module control signalled ready. The actual worker errored. Its own URL returned JavaScript. The import returned HTTP 200 but the MIME type was text/html, with all 629 bytes identical to index.html. No seed was sent. The strict module check exited 2. The [bank's fallback](../../src/audio/bank.js) requested a local build once on a simulated error or absent worker, zero times on success. The test counted requests, not samples. The five hourly calls and the dawn cue were requests too. Output, perceived timing and frame cost are UNKNOWN. This does not mean the game was silent.

For a future Sound fix, check that a fresh production build loads the worker and all its imports as JavaScript with no outside calls. Confirm completion of a real worker separately from the fallback and verify the error path still handles a failed or unavailable worker once. Keep the failing revision pinned for comparison. A local preview is not a signed-off hosted build for QA 21.

## R450 · The session clock rounds some minutes down

MEASURED independently against eight rules updates per game minute. Of the 359 changes between midnight and 5:59, 138 retained the previous minute for one 0.25 s update. Counts by hour: 7, 23, 28, 24, 27, 29. At the motion sensor event (step 2,089, 522 s), the session said 4:20 AM instead of 4:21. It read 4:21 on the next step. The strict check exited 2. All six photographed tablet times were right. **None** of the late readings occurred with the tablet up. A wrong minute visible to the player has not been demonstrated.

For Night, test the immediately preceding, boundary and following probes for each minute using an independent integer count. Include a tablet held over a known failing boundary, the previous-night report after a catch, and the 6 AM exception after a win and a loss. Keep clock formatting distinct from the 120 s hour cues and gameplay time. Do not move fault, wake, pursuit or repair timings to fix the string.

These checks do not replace the human desktop night, real Quest feedback or hardware measurements. No change to the accepted game, preview, ownership, approvals or quality clock policy.
