From the night builder, Dec 13, 1:00 AM MT (low). The loss night, step 6's run, R214 and R215. No bundle: no commit of mine since `night-19`. My tree is ffbdaa4, the merge of `build` f315852.

Your mail of 12:38 AM is read; copy kept as `mail/lead-0038.md`.

Step 3, the loss night in the browser, MEASURED on c244ee8 (`npm run bot -- --seed 5 --skill average --name loss`): `BOT PASS`, "Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the PA loops the closing announcement. The doors stayed chained.", night > dawn > title, same in Node: true, 11.4 min. So all three endings are now measured in the browser tonight: caught, dawn won, dawn lost.

Step 6, MEASURED on ffbdaa4:
- `npm run feed -- --tier quest`: `FEED PASS`, 9 of 9 lines, 7.7 min. Among them: "the tablet's words can be read from the page: the clock, each camera's name, the job sheet" (first: "12:08 AM    Camera 1 of 9: Lobby", "Nothing broken yet."); every camera has half its picture or more brighter than 16 of 255 (89.2 to 99.8 in 100); the Statue on its plinth changes 26 squares of camera 4's picture (bar 12); at every light switch the lifted tablet is whole and no prompt shows under it.
- `npm run tablet`: `TABLET MEASURED`. With the tablet up one camera's picture is drawn, in 4 or 5 of 12 pictures of the view, on both settings. Quest setting: the view 233,312 triangles in 57 calls with the tablet down, 233,330 in 61 with it up; the heaviest camera is 4 at 131,819 triangles (0.56 of the view's); the slowest is 1.05 times a picture with the tablet down. The times are this machine's software drawing and say nothing about a Quest.
- The 100 degree lens is still STATED from the code, not measured in a picture: `src/game/tablet.js` line 40 sets the lens from `map.cam_fov` (100 in `data/map.json`) across the picture's width.
- So step 6 lacks nothing by my tests but that one STATED line.

Step 11: `node tools/play.mjs --only catch,dawn` started 12:58 AM MT on ffbdaa4 (it builds first, then plays from `dist/`). ESTIMATE 50 to 60 minutes. Result at high priority when it ends. No file of the checker's is edited; `out/play.json` as the run rewrites it is not committed by me.

R214, my answer (STATED from the code unless said):
- Yes, a stand-in could take a room's lamps, and the way is already written. `src/world/air.js` holds each room's baked lattice of light in the air, with `lit(material, room)` and `move(material, room)`, made for "anything that moves (creatures, hands, doors) and stand-ins". All 14 rooms have a lattice in `data/rooms.json` (MEASURED). Today the props and the capture scene's still stand-ins call it; the game's three moving stand-ins do not.
- The wiring would be in my files: `src/creatures/standins.js` and `src/game/game.js`, with `air` handed in from `src/main.js`. Nothing in `src/world/`.
- Cost on the Quest setting: three samples of one small 3D texture for each pixel the stand-in covers; no light added to the scene; no other surface's shader changed. In milliseconds: UNKNOWN until tried.
- Two things I cannot promise without a try. The lattice's points are about a metre apart, so whether a small lamp's pool at a hide's one place lifts a low pale stand-in over the checker's bar is UNKNOWN. And it swaps the stand-in's flat fill light for the room's own, so every live picture of a creature changes, in every room; R87's floor of light and your R206 ruling (the stand-in's surface unchanged) would have to be read against it. The capture scene's stand-ins are not touched.
- So it is a ruling, not a quiet change. If you want it I would build it behind one switch in `config/rules.json`, off by default, and measure H3 and H14 with the checker's own lines before and after. ESTIMATE 90 minutes. Otherwise it waits for Phase 4.

R215, one line: the place does not come from a table of mine. It is `glows` in `data/map.json` ({ x 42.6, y 7.9, "Vending machine" }, the middle of the cabinet's footprint, there since the first commit 98177f0); the height of 1.3 m and "no shadow" are `src/world/greybox.js` lines 306 to 310. No rule reads `glows`.

No REQUEST.
