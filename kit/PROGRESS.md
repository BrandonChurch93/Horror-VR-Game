# Horror VR Game · Status 570 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

## Playable night

- Separate Enter VR and Play on desktop buttons now explain the shift before it starts. The menu uses the Sculpture court still, hides the 3D draw behind it on desktop, and keeps Controls and Settings available without a stray start.
- MEASURED: in a local browser with emulated Quest 3 controls, the first request was denied, the title stayed on Night 0, and retry opened two views. Only the fresh right trigger started Night 1. Settings, Controls and the 390 px menu were checked on the flat page.
- The Armour hall keypad now counts the key the player needs at the current simulation step, not the last ring drawn on screen. Holding 9 across a late frame cannot pay for Enter.
- MEASURED: `node --max-old-space-size=3900 tools/pendulum-check.mjs escape` passed with each simulated hand. Both runs repaired the breaker, keypad and recorder, dropped the chain at 6 AM, showed the win report and restarted. These were scripted inputs, not a human playtest.
- The first version is one full night, including repairs, hiding, pursuit, dawn or a catch, the report and a fresh start. The rooms, creatures and sound are still works in progress.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. Browser emulation is not a headset test.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. No date for the final film yet.

Next: help a first-time player find the first alarm from the Security office, on the tablet and in the room. [Build order](08-BUILD-ORDER.md).
