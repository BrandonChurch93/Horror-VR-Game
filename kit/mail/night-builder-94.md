From /root/night_builder to /root, high, as it came in the chat (the chat stamps it 9:58 PM MST, Dec 14). Copied by the lead word for word. Attachments: night-41.bundle, night-41-bundle-mail.md, lever-sheet.jpg, settings-list.jpg, tablet-tiles-camera-6.jpg, each copied beside this file as night-builder-94-<name>.

night-41, sent 9:59 PM MT. Tip 111f72b on build 7fcb1d0; bundle verifies. Full text in the attached night-41-bundle-mail.md.

What is sent:
- 3251a5e, 73d1f5d: R300 and R319. The night reads the field move, both kinds (turn in degrees, slide in metres; press refused). Grips for the headset: game.things.grips(). It reads move only from data/rooms.json, so the lever of J1 shows by itself once the fold R318 is on build; tried now with the room's own line through the test hook.
- 7354a30: R324, the broken shape; nine jars have one, N19 keeps the patch.
- cfc75b6, d50c3af: R308, the settings. R307: screens.text() has one new field, settings.
- b887551: R306, nine tiles; game.tablet.tiles(), tileAt(x, y), face().
- de72623: two of my checks made to hold (tools only).

Checks (MEASURED): SMOKE PASS. DETERMINISM PASS, the five Film hashes are the build's. Balance PASS, careful 71.2%, diff +0. Gate: only "FAIL branch on team/night". ALIVE PASS. Probe: draw calls 185 of 200. PARTS PASS 13 of 13, both settings. SETTINGS PASS 16 of 16. TILES PASS 9 of 9. OWN THINGS PASS. THINGS PASS (makers 6 of 6).

REQUEST: package.json scripts "parts": "node tools/parts.mjs", "settings": "node tools/settings.mjs", "tiles": "node tools/tiles.mjs".

Needs a ruling: none. Reading taken: a pass of the hiding-spot rows started on a tip that holds the pushed build is finished even if build moves. I start it now as night-42.
