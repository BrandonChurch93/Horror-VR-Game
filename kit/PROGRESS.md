# Horror VR Game · Status 572 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

## Playable night

- STATED scope: one full night, with three repairs, pursuit, hiding, dawn or a catch, a report and a fresh start. The rooms, creatures and sound are still works in progress.
- MEASURED: the private desktop preview at `125a105` started in the Security office at midnight with no browser errors. [Try the first alarm](../README.md#try-the-same-first-alarm-twice) on seed 666. The tablet now points around the Storage racks to the valve aisle, then the wheel. The amber signs go out once the leak is fixed.
- MEASURED: in both emulated views on a managed T4, the striped wheel turned clockwise, the spray eased and the grip prompt named the free hand. The left grip finished at 131.75 seconds into the night. The signal turned green and the message read “1 of 3 fixed”. The Listener searched nearby.
- MEASURED: releasing the right grip halfway kept three seconds of work. That run finished the repair at 133.25 seconds. The Listener caught the guard at 134.75 seconds. The report showed 1:07 AM and one repair. A fresh trigger started Night 2 in the office with the tablet down, no active route and no work carried over.
- MEASURED: `node tools/directions-check.mjs` passed 96,828 position and repair pairs and both sides of 23 doors. A separate scripted night, `node --max-old-space-size=3900 tools/pendulum-check.mjs escape`, passed with each simulated hand through three repairs, dawn, the report and restart. Neither test measures headset performance.
- Rebuild the private package with `npm run build && node tools/lib/private-preview.mjs`. The [player checks](../FLOWS.md#shut-off-the-burst-pipe) cover the Storage route, repair and restart.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. Browser emulation is not a headset test.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. No date for the final film yet.

Next: replace the Listener’s box body and round head with the [approved L7 design](../references/approved/creatures/L7-A.png) in the playable night. Keep it visible on approach, bring its ears, jaw and claws into the [catch](../references/approved/catches/C8.png), and preserve its movement and reset on restart. [Build order](08-BUILD-ORDER.md).
