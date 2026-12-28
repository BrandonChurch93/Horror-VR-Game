# Horror VR Game · Status 575 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

Dec 28, via Partner: aim for Wednesday, Dec 30 for the first whole night on headset. Keep building through repairs, chases, hiding, retry and dawn. This is not approval for public release or a final film.

## Playable night

- STATED scope: one full night, with three repairs, pursuit, hiding, dawn or a catch, a report and a fresh start. The rooms, creatures and sound are still works in progress.
- MEASURED: the private preview served `8675b42` and started a fresh desktop shift in Security. In the same package, two scripted nights on a managed T4 with emulated Quest 3 controllers reached 6 AM with all three repairs, then started Night 2 at midnight in Security with empty job lists.
- MEASURED: on the [default shift](../README.md#the-default-night) the guard fixed the Workshop climate panel and Armour hall keypad, pulled open the sentry box, got the tap alert in cover at 4:22, stopped the water at 5:22 and hid in the middle stall. The frame check flagged the top of the sentry instruction plane during the pull. In the actual stereo picture both lines are visible in both eyes, clear of the grip.
- MEASURED: [seed 19](../README.md#one-full-night-with-controllers) finished with the recorder repair at 5:01 and the office locker at 5:08. The same stick and grip inputs at the scaffold on two nights slid the open edge 20 cm and hid the guard, but moved the boarded grip 0 cm and left the guard outside. The instructions now sit above the moving plate. The Staff phone and PA repairs also cleared on this build. All 61 sampled prompts in that set fit both views.
- MEASURED: before the hiding changes, the T4 ran the [other repair controls](../src/xr/HOW-TO-PLAY-IN-VR.md#the-controls) on `27b3b52` from the title. The breaker, phone, case, window, PA, hoist, fire panel and recorder all cleared. Silence then Reset reopened eight doors. Restart restored Cameras 4 and 5. The hoist kept three seconds through a release. Pulling the PA plug did not erase the earlier phone alarm. A separate Storage valve repair ended with a Listener catch. Catches by all three hunters gave different advice and restarted cleanly.
- MEASURED: `node tools/button-repairs.mjs` passed the three interrupted button repairs on `8675b42`. Directions covered all 12 jobs from Security, all 34 repair-room entrances and both sides of 23 doors. Quest text checks passed 10 of 10. These are not measurements of headset comfort or speed.
- Rebuild the private package with `npm run build && node tools/lib/private-preview.mjs`. The [player checks](../FLOWS.md) cover the controls, steering, catches, retry and dawn.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. The preview is private, not a public release.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. Final film date unknown.

Next: make retrying the same night possible from the report without reloading or leaving VR. Keep the fresh-night option. Make the choice clear after a catch or an unfinished shift, then play through the next chase and escape from that restart. [Build order](08-BUILD-ORDER.md).
