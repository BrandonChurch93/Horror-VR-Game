# Horror VR Game · Status 574 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

Dec 28, via Partner: aim for Wednesday, Dec 30 for the first whole night on headset. Keep building through repairs, chases, hiding, retry and dawn. This is not approval for public release or a final film.

## Playable night

- STATED scope: one full night, with three repairs, pursuit, hiding, dawn or a catch, a report and a fresh start. The rooms, creatures and sound are still works in progress.
- MEASURED: the private preview served `efa689a`. A fresh desktop browser opened Controls and Settings, changed mouse speed and started the default night. With Camera 4 on the Sculpture court, the first climate alarm named the Workshop. The tablet showed Security as the guard's room and pointed back to the Lobby. Tab lowered it.
- MEASURED: the [default night](../README.md#the-default-night) ran from midnight to 6 AM with scripted Quest 3 controllers on a managed T4. The guard followed the tablet to the Workshop, kept 1.5 seconds of Reset progress through a pause and finished the dial at 12:41. The direct Service corridor door led to the Armour hall keypad. After 1, 5, 9 and Enter the second repair cleared at 2:36.
- MEASURED: at 4:22 the sentry box showed “Tap in Restrooms” and the exit grip together. The guard pushed out, sprinted through the Great Hall and Lobby, crouched and held the turned handle until green at 5:22. The middle stall provided cover through dawn. The report showed three repairs and the chain down. All 45 sampled prompts fit in both emulated eyes.
- MEASURED: the same package reached dawn on [seed 19](../README.md#one-full-night-with-controllers) via the scaffold, trolley, sentry box and office locker. Separate catches by the Statue (5), Lamplighter (7) and Listener (666) showed the [matching escape tips](../README.md#survive-a-chase). All five runs restarted at midnight in Security with no active fault or route. Neither GPU session reported browser errors.
- MEASURED: `node tools/directions-check.mjs` followed the displayed arrow from Security to all 12 repairs and from all 34 repair-room entrances. It checked 96,828 position and repair pairs and both sides of 23 doors. This tests walking clearance, not evasion or time pressure. `node tools/words.mjs --tier quest --dist` passed 10 of 10 checks, including both controller layouts.
- Rebuild the private package with `npm run build && node tools/lib/private-preview.mjs`. The [player checks](../FLOWS.md) cover the controls, steering, catches, retry and dawn.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. Browser emulation is not a headset test.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. No date for the final film yet.

Next: make the other shifts as readable as the default. Start with the Security recorder when the cameras go dark, the Lobby fire panel and the Loading dock hoist. Use the existing moving buttons and repair counts. Keep the next chase, escape to cover and restart playable in the same private build. [Build order](08-BUILD-ORDER.md).
