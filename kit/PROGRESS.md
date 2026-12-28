# Horror VR Game · Status 571 · Dec 28, 2026 MT

In progress. Phase 0 is done. The current work is the playable night (Phases 2–5), not a review. Nothing is waiting on Brandon.

## Notes from Brandon

Dec 28, via Partner: retire the builder-written rules and waits. Put a whole headset night in the player's hands within days. Apply working fixes to the playable version, not isolated demonstrations. The old kit, clock and checks are [archived](../archive/2026-12-28/); [Brandon’s decisions](../AGENTS.md) are current.

## Playable night

- Follow the amber doorway with double arrows to the oldest unresolved fault. The tablet shows your room and next turn separately from the camera you’re watching. It updates after detours and points to the red light in the destination room. A brief confirmation counts each repair, then reminds you to survive until dawn. Nearby threats, hiding and interaction prompts take priority over announcements.
- MEASURED: on the managed T4, seed 666, the first Storage pipe alert pointed behind the guard, then ahead to the Lobby after turning. Crossing into the Lobby changed the next door to Great Hall. Taking the Sculpture court exit instead changed it to Armour hall. Tested the packaged build on screen and in two emulated views, with X or A for the tablet. The switch hint sits above the tablet in VR.
- MEASURED: `node tools/directions-check.mjs` checked 96,828 walkable position and repair combinations, covering both sides of 23 openings. It also checked alarm order, prompt priority and confirmation expiry. This is a routing check, not a claim that every sign was seen in a headset.
- MEASURED: `node --max-old-space-size=3900 tools/pendulum-check.mjs escape` passed with each simulated hand. Both runs repaired the breaker, keypad and recorder, showed the new second and final repair messages, dropped the chain at 6 AM, showed the win report and restarted. These were scripted inputs, not a human playtest.
- The preview now loads independent assets together, groups related files and reports rooms received. The title still offers Enter VR and Play on desktop separately. To rebuild the private package from committed source: `npm run build && node tools/lib/private-preview.mjs`.
- The first version is one full night, including repairs, hiding, pursuit, dawn or a catch, the report and a fresh start. The rooms, creatures and sound are still works in progress.
- UNKNOWN: signed-out access on Quest, headset comfort and actual device performance. Browser emulation is not a headset test.
- ElevenLabs: 0 of 0 credits. First playable headset candidate estimate: Dec 30, 2026 MT. No date for the final film yet.

Next: follow the first alarm into Storage. Make the valve easy to find and the grip and turn clear enough to use before the Listener arrives. [Build order](08-BUILD-ORDER.md).
