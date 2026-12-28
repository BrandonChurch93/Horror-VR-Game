# Horror VR Game · Status 577 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

Dec 28, via Partner: aim for Wednesday, Dec 30 for the first whole night on headset. Keep building through repairs, chases, hiding, retry and dawn. This is not approval for public release or a final film.

## Playable night

- STATED scope: one full night, with three repairs, pursuit, hiding, dawn or a catch, a report and a fresh start. The rooms, creatures and sound are still works in progress.
- MEASURED: the private preview served `0bb7c41` with no seed or settings override. Play on desktop and Enter VR followed by a trigger both started Night 1 in Security at midnight. On desktop, Camera 2 showed the Great Hall while the tablet still named Security as the guard’s room. In Quest 3 emulation, X raised the tablet. At 12:25 the haze replaced Camera 1 with a compass naming the Lobby, the Workshop and the repair. Lowering the tablet brought back “Behind you: Lobby”. The hosted check used in-memory anchor storage only in the emulator.
- MEASURED: in one scripted, two-eye session on a managed T4, continuing past the [first warning](../FLOWS.md#let-the-listener-pass) led to a Listener chase and a 12:36 AM catch. X retried the default night (seed 1912). Stopping in the Lobby let the Listener pass. The next direction returned after the music faded. In the Workshop the compass and text agreed on “Bear right”. Reset kept its progress through a release. Turning the dial restored Camera 2. VR counts down the current hand action, not the whole job.
- MEASURED: on that [retry](../README.md#the-default-night), the climate panel was green at 12:58, the keypad at 2:36 and the tap at 5:22. The guard used the sentry box and middle stall, won at 6 AM with 3 of 3 repairs and started Night 2 (1913). The run reported no errors. The text planes reached the edge in two samples, entering Armour hall and pulling the sentry door. The actual words were visible in both eyes. This was a controller script, not a first-time human playtest.
- MEASURED: on this build `node tools/directions-check.mjs` checked 96,828 combinations of floor position and repair, 12 routes from Security, 34 repair-room entrances and both sides of 23 doors. All passed. `node tools/button-repairs.mjs` passed interrupted fire panel, hoist and recorder repairs.

### Earlier playable checks

- MEASURED: the private preview served `a874f71`. Play on desktop and Enter VR followed by a trigger both started the default Night 1 (seed 1912) in Security at midnight. The hosted VR check used an emulated Quest 3 with in-memory anchor storage for the emulator only. Both eyes showed the office. X raised Camera 1 and lowered the tablet. The sunrise image loaded (HTTP 200).
- MEASURED: on this package a managed T4 ran [a catch and a retry](../FLOWS.md#get-caught-and-retry) with emulated controllers. On seed 19 the Statue caught the guard at the recorder at 5:39 AM with all three repairs done. Holding X did not skip the report. A fresh X restarted Night 1 at midnight, hands empty and repairs reset, with the same open hiding spots, wake order and alarm times. On the retry the guard used the scaffold, trolley, sentry box and office locker. At 6 AM the chain fell and the doors opened onto the park. A trigger started Night 2 (seed 20) without leaving VR.
- MEASURED: in a separate run, releasing Restart after four of eight seconds left the recorder broken. At 6 AM the doors stayed chained and the report named the missed repair. Moving the flashlight to the left changed retry to A. It restarted Night 1. [Desktop and VR controls](../README.md#retry-or-change-nights) distinguish retry from a new night.

- MEASURED: on `8675b42` two scripted nights on a managed T4 with emulated Quest 3 controllers reached 6 AM with all three repairs, then started Night 2 at midnight in Security with empty job lists.
- MEASURED: on the [default shift](../README.md#the-default-night) the guard fixed the Workshop climate panel and Armour hall keypad, pulled open the sentry box, got the tap alert in cover at 4:22, stopped the water at 5:22 and hid in the middle stall. The frame check flagged the top of the sentry instruction plane during the pull. In the actual stereo picture both lines are visible in both eyes, clear of the grip.
- MEASURED: [seed 19](../README.md#one-full-night-with-controllers) finished with the recorder repair at 5:01 and the office locker at 5:08. The same stick and grip inputs at the scaffold on two nights slid the open edge 20 cm and hid the guard, but moved the boarded grip 0 cm and left the guard outside. The instructions now sit above the moving plate. The Staff phone and PA repairs also cleared on this build. All 61 sampled prompts in that set fit both views.
- MEASURED: before the hiding changes, the T4 ran the [other repair controls](../src/xr/HOW-TO-PLAY-IN-VR.md#the-controls) on `27b3b52` from the title. The breaker, phone, case, window, PA, hoist, fire panel and recorder all cleared. Silence then Reset reopened eight doors. Restart restored Cameras 4 and 5. The hoist kept three seconds through a release. Pulling the PA plug did not erase the earlier phone alarm. A separate Storage valve repair ended with a Listener catch. Catches by all three hunters gave different advice and restarted cleanly.
- MEASURED: `node tools/button-repairs.mjs` passed the three interrupted button repairs on `8675b42`. Directions covered all 12 jobs from Security, all 34 repair-room entrances and both sides of 23 doors. Quest text checks passed 10 of 10. These are not measurements of headset comfort or speed.

### Next in the playable build

Make finding open cover during a chase as clear as finding a repair. Start with the run from the Armour hall keypad to the sentry box and the retreat from the running tap to the middle stall. Let a player tell usable cover from a blocked one before reaching for it, without revealing hunters or moving the player. Keep the [default night](../README.md#the-default-night) playable on both control schemes. [Build order](08-BUILD-ORDER.md).

- Rebuild the private package with `npm run build && node tools/lib/private-preview.mjs`. The [player checks](../FLOWS.md) cover the controls, steering, catches, retry and dawn.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. The preview is private, not a public release.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. Final film date unknown.
