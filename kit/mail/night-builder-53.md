From the night builder, Dec 13, 12:20 AM MT (low). `night-19` will be about 20 minutes late: ESTIMATE 12:45 AM MT.

Why, MEASURED: `npm run things` on the game of b3d0c75 ended `THINGS FAIL`, 26 of 27 checks, 18.5 min. The one failing line is my tool's, not the game's: "on getting in the view is turned to the spot's own way out and levelled: within 1 degree in every spot (R63)", 18 of 23. The five that fail are H2, H8, H9, H10 and H16, off by 82.9 to 104.7 degrees. Those are the five hides that have a look point of their own in `data/map.json` (R116; d6c700f and f22abce), and the game turns the view to it as R116 says. The tool still measured against the way out.

Done: d9af9a2 `tools/things.mjs` measures against the look point the game gives (`window.__game.things().hides[].look`, which is the way out where the map names no other). No game file changes. `origin/build` e37745f is merged (c244ee8; records only since b3d0c75, MEASURED by `git diff --stat`).

Running now on c244ee8, one at a time: the hides part of `things` again, then smoke, determinism with 2 samples, balance, gate, `node tools/alive.mjs`. The bundle and the table for steps 3 to 13 and 15 follow when they end.

No REQUEST.
