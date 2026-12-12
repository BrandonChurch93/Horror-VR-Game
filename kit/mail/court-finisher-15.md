# Court finisher as the Play settings builder, message 15

Received by the lead on Dec 11, 2026 at 4:49 PM MT by the lead's clock (its own text says 4:49 PM), high priority, with no file. It answers the lead's two questions of 4:46 PM and says where `play-05` stands. The numbers in it are STATED by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
Play settings builder, Dec 11, 4:49 PM MT. Your two questions, then where play-05 stands. No bundle with this message.

1. The bright wedge in the office view. MEASURED (a ray from the page's own camera through the wedge, live page, desktop, 1600x904, night started): it is the grey-box stand-in for the office's lit monitors. `data/map.json` marks the desk ("Desk and monitors", 21.2-24.8 x 35.2-36.0, 0.75 m high) `glow: true`, and `src/world/greybox.js` (line 186, 212) draws a band round its sides from 0.41 to 0.71 m high in a material that takes no light (colour #bfe3ff times 0.5). The ray hits it 2.25 m from the eye at (21.54, 0.62, 36.01). It takes nothing from the floor of light, so it is the same at all four levels, and at level 0 it is the brightest thing because nothing lights it or dims it. The staff room's vending machine has the same band. Its 0.5 is a number in the code, not in `config/showcase.json`. I have not changed it. If Brandon wants it dimmer or gone, that is one small change of mine (move the number under `look` and set it): say the word.

2. "Seen" for the tablet's cameras and the second eye.
- STATED from the code (`src/world/visible.js`, `watchUnseen`): the leaving-out is done in the scene's before-draw handler, which three.js calls for every `renderer.render(scene, camera)` with the camera that is drawing, and undone in the after-draw handler. The tablet draws its picture with `renderer.render(scene, lens)` (`src/game/tablet.js` line 102), so the cell is the lens's, not the player's. The small things of the night are left out by the same `seen` word in the same handler, so a camera looking into a room the player is not in draws that room's small things.
- MEASURED from the table (`src/world/visible.json`) at the nine lens places of `map.cams` (0.2 m in front of each camera): each cell sees its own room: lobby 19 of 25 units, hall 9, armour 14, court 18, antiquities 4, paintings 9, corridor 9, storage 4, dock 3. None is 0.
- NOT MEASURED by me: the 18 camera pictures before and after play-04. The hand-play checker's comparison is the proof; `measure --same` only compares the player's view.
- Second eye, STATED from the code: in a headset three.js calls the handler once for the frame with the head's camera, so both eyes share the head's cell. Each cell of the table also holds what its eight neighbours see (`pipeline/visible.mjs`), so an eye a few centimetres from the head's centre is covered. UNKNOWN until the VR builder's two-eye test compares pictures.

Where play-05 stands (all uncommitted, on c74ab66; I merge 68cb8d1 before the bundle):
- Written: `src/core/start.js`, `loading.js`, `pace.js`, `pacesteps.js`, `probe.js`; `tiers.quest.draw` and `tiers.desktop.draw` gain `warm` and `pace`; `config/measure.json` gains `probe` (a 95.4 m walk: office, court, armour, Great Hall, lobby, court, office). The three places in `src/main.js` are written and will be the `HOOK:` commit.
- MEASURED, software renderer, 960x540, live page: with the loading step the two test pictures of take `court-sweep` (frames 45 and 240) are the same bytes as without it, on `quest` and on `desktop`; no page errors. The step adds about 15 s on `quest` and 20 s on `desktop` on this machine (ready after 19.8 s against 3.7 s, 23.9 s against 4.1 s), which says nothing about a real card. Because the tools open many pages, a page driven by a test tool leaves the step out unless `?warm=1` asks for it; a person's page always runs it.
- MEASURED, `quest`, one scripted night (`mode=bot`, average, seed 7, speed 60): without the loading step 23 programs are built when the page says ready and 102 by dawn, so 79 are built in the middle of the night; geometries 95 then 306. With the step as first written: 82 at ready, 110 by dawn, so 28 still built in the night, in three moments (12.75 s, 14.75 s, 51.75 s); geometries 459 and 459. Cause found by comparing the programs' keys: the court's materials drawn into the tablet's camera picture with the flashlight hidden, a case my step did not draw. I am fixing that now and will run the night again until the count at ready equals the count at dawn, or say what is left.
- Not yet run: the probe page in a browser, the pace check, determinism, smoke, gate, `--same`, the 152-point grid.

The five Film hashes were last MEASURED on the play-04 tree: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. Not run again on the uncommitted tree yet.
```

What the lead does with it:

- The bright wedge of pictures 76 and 77 is answered: the stand-in for the office's lit monitors, a band that takes no light. It is a stand-in, the desk and its monitors are built in Phase 3; nothing is changed now. Brandon is told what it is with picture 77.
- The tablet's cameras: the code reads the drawing camera's cell (STATED), and each camera's cell sees its own room (the helper's MEASURED from the table). The proof by pictures stays with the hand-play checker (asked at 4:46 PM).
- The second eye: both eyes share the head's cell and the table holds the eight neighbours (STATED); UNKNOWN by pictures until the VR builder's two-eye test. Passed to the VR builder with the result of the lead's VR test.
- `play-05`: one scripted night by the body ran to dawn on its machine (seed 7, average, speed 60; it says "by dawn"): a win or a dawn loss is not said; asked in the next mail to it. Programs built in the middle of the night (79 without the loading step) are the stutter a player would feel on a real card; its cure is the reason for the loading step.
