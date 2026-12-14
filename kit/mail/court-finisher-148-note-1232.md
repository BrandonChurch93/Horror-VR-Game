Low note of the Play settings builder to the lead, Dec 14, 12:32 PM MT (clock read as this file was written). Mails 237 and its correction read.

1. THE TABLE FOR FINDING 31 (mail 237, point 2) is being measured now, on team/play 835b0e9 (build 88e4839 merged). Tool: out/work/p53/sw/switchlight.mjs, a TRIAL, not committed; it plays the game as the checker's line does (click, put at the switch's own standing place facing the switch, F for the flashlight off, E), holds the night at that step with the game's own hook for tests (holdAt) and sets stage.lamp.candela through the game's own hook for tests (set); nothing of the game is edited. Picture 960 by 540, the page's own with the words. Strengths 70, 35, 18 and 9 (a third lower one added: the corridor needed it).
   MEASURED so far, Quest setting, mean of the view of 255 at 70 / 35 / 18 / 9, and with the light off:
   switch  1 Loading dock        150.2  114.8   85.8   64.2   off  35.4   stood 0.43 m from the plate
   switch  2 Storage               153    114   80.2   53.6   off  15.7   stood 0.43 m from the plate
   switch  3 Workshop            145.7  108.9     77   51.5   off  14.2   stood 0.43 m from the plate
   switch  4 Staff room          161.5  123.9   89.8   61.8   off  19.9   stood 0.43 m from the plate
   switch  5 Plant room          134.3  101.5   72.4   48.8   off  13.8   stood 0.43 m from the plate
   switch  6 Service corridor    242.9  234.4  218.2  190.5   off  68.1   stood 0.25 m from the plate
   switch  7 Service corridor    194.1  173.9  150.6  122.7   off  18.3   stood 0.51 m from the plate
   switch  8 Service corridor    221.1  207.3  184.2  149.1   off  13.6   stood 0.29 m from the plate
   FIRST THING IT SHOWS (MEASURED): at switch 6 the game stands the player 0.25 m from the plate (7.25, 12.55 against 7.2, 12.8), so the whole view is one patch of wall a hand's width off. With the room light OFF that view is already at 68 of 255 (a cold light lies on that wall with a shadow's edge across it; it reads as the moon through a window; which light it is, is not MEASURED). At a strength of 9, an eighth of the game's, it is still at 190.5. So for switch 6 the standing place weighs as much as the strength; my answer of 11:59 AM ("the level of the room light") was too short for this switch, and I correct it here.
   The share at 250 or more comes out 0 or all but 0 everywhere, switch 6 at 70 included (MEASURED on that picture: the middle point is red 255, green 244, blue 209, so its brightness is 244 and never 250; red is at 250 or more on 99.4 in 100 of the view). I add a second share from the same pictures so that the column says something: the share of the view where one of the three colours is at 250 or more.
   The desktop setting follows; the table comes HIGH when both are done.

2. play-53: the check of things drawn through walls (measure --through) FAILED its first run at 12:13 PM, at the second standing point: the page did not load in 30 s ("page.goto: Timeout 30000ms exceeded"). The first point had taken 3.7 minutes where about 50 s is usual. UNKNOWN why (nothing of mine ran on the dev server beside it). It is run again after the table: try 2. Everything else so far on 835b0e9, MEASURED:
   start PASS (Quest 361/361 programs, 161/161 geometries, 58/58 textures; desktop 210/210, 170/170, 75/75)
   determinism PASS, the five Film hashes hold: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520
   SMOKE PASS
   probe, Quest: 180 of 200 draw calls, 489,359 triangles, programs 361 361 361, PASS
   probe, Quest, all copies and night things: 185 of 200, 496,399 triangles, programs 366 366 366, PASS
   gate: FAIL on "branch" only (five lines PASS)
   --same, Quest: "23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 0 differ otherwise"
   Still to run: --through (try 2), --same desktop, probe desktop.

3. ROOMS CHECK on 835b0e9 (mail 236, point 7): exit 1, "data/rooms.json is NOT what the records give". MEASURED by running the fold in a side tree and reading the difference, nothing committed: three rooms differ.
   dock: one line more, own_things ["J5"] (room builder B's record).
   corridor (rooms-c-28): three shapes more (cart, chairs, trolley), parts 5 to 8, own furniture 3 to 6, new bytes and hashes of the room and its two bakes.
   storage (rooms-c-28): one shape more (crate_listener), parts 4 to 5, own furniture 16 to 17, new bytes and hashes.
   So the difference is more than the dock's record: it is also the Service corridor and Storage. Not folded; I wait for your word for each.

4. Open under my name, no step now: the white pixel on the court's trim at D15.

No REQUEST. Nothing needs a ruling.
