# Horror VR Game · Status 573 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

Dec 28, via Partner: aim for Wednesday, Dec 30 for the first whole night on headset. Keep building through repairs, chases, hiding, retry and dawn. This is not approval for public release or a final film.

## Playable night

- STATED scope: one full night, with three repairs, pursuit, hiding, dawn or a catch, a report and a fresh start. The rooms, creatures and sound are still works in progress.
- MEASURED: a fresh browser opened the private preview at `5b72efd`. Controls and Settings opened and closed, mouse speed changed and desktop play started in Security. On seed 666 at 12:13 AM the tablet showed the burst pipe on Camera 8 (Storage), identified the guard’s room as Security and pointed back to the Lobby. Tab lowered it. The [player guide](../README.md#survive-a-chase) covers the three animated creatures, how to escape each one and how to retry.
- MEASURED: a scripted [seed 19 night](../README.md#one-full-night-with-controllers) in a Quest 3 emulator on a managed T4 went from midnight to 6 AM. The guard fixed the Workshop climate panel, Armour hall keypad and Security recorder, hiding in the scaffold, under the trolley, in the sentry box and in the office locker. The tablet gave directions at each alert and cleared them after each repair. The chain dropped at dawn.
- MEASURED: separate runs ended in the Statue and Lamplighter catches at 12:28 AM (seeds 5 and 7). On [seed 666](../README.md#try-the-same-first-alarm-twice) the right hand let go of the Storage valve with three seconds saved, finished the repair and got caught by the Listener at 1:07 AM. Each loss showed the matching tip. All four reports led to Night 2 at midnight in Security with the tablet down, no old tip, work or active route. The GPU run recorded 83 stereo images and no browser errors.
- MEASURED: `node tools/directions-check.mjs` followed the displayed arrow from Security to all 12 repairs and from all 34 repair-room entrances. It checked 96,828 position and repair pairs and both sides of 23 doors. This tests walking clearance, not evasion or time pressure. `node tools/words.mjs --tier quest --dist` passed 10 of 10 checks, including both controller layouts.
- Rebuild the private package with `npm run build && node tools/lib/private-preview.mjs`. The [player checks](../FLOWS.md) cover the controls, steering, catches, retry and dawn.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. Browser emulation is not a headset test.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. No date for the final film yet.

Next: make the default night playable without the walkthrough. With the guard still in Security, the seed 1912 rules simulation picked the Workshop climate alarm first. Follow the in-game directions under pursuit, make Reset and the dial easy to find when the cameras go hazy, and keep playing through the next alarms. [Build order](08-BUILD-ORDER.md).
