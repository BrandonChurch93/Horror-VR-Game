# HIGH to the lead, 8:48 PM MT, Dec 15 (court finisher): the note of piece 485-1 (the thin dark line at D8b/away). No build.

Clock read with `TZ=America/Boise date` as this file was written: 8:48 PM MT, Dec 15.

## The mail's text

HIGH, 8:48 PM MT, Dec 15, court finisher. Piece 485-1, the note you asked for; nothing built.

**Can a picture shown to the player carry the line?** Yes, in one case only, READ in the code on 353f09f, not measured in play:
- the one frame after the setting changes: entering VR when the page was not on the Quest setting, and leaving VR again (src/xr/index.js 115 and 128 call setTier, which asks for the moon's shadow map again; that frame draws every room);
- and only if the eye then stands within about 1 cm of x 43.0 in the doorway D8b, looking east (MEASURED, my note of 3:00 PM MT: 10 cm on, nothing).
Every other such frame is under the loading screen, in the film or in a test. Room builder B's reading holds.

**Cheapest cures, by cost:**
1. None: record D8b/away as a known kind. Costs nothing.
2. In src/world/visible.js, mine, about ten lines: on such a frame draw the moon's map first into a one-pixel picture with every room, then leave out as on any frame. No room built, Film untouched; costs the proof of the leaving-out again (31 to 40 minutes on Quest) and the chain.
3. In room.py, the roof strips cut at the doorway: every rough room built and folded again. Dear.

I would take 1; 2 if you want it closed.

Needs a ruling: which.

REQUEST: none.

Next: point 5 of mail 440 (the eight programs).

Attached: sent-note-485-1.md.

## What I read (first at 6:22 to 6:30 PM MT on 354e45d, again 8:46 to 8:48 PM MT on 353f09f; no build, no browser)
- src/world/visible.js, line 210: before a picture is drawn, the leaving-out is skipped when a directional light that casts a shadow has its map asked for again (`o.shadow.autoUpdate || o.shadow.needsUpdate`). The reason is three's order of work: `scene.onBeforeRender` (node_modules/three/src/renderers/WebGLRenderer.js, line 1682) runs before the shadow maps are drawn (line 1750), and a thing hidden there casts no shadow; the moon's map covers every room, so that frame must hold every room.
- `moon.shadow.autoUpdate = false` (src/main.js 120). `moon.shadow.needsUpdate = true` stands in: src/main.js 136 (fitMoon, at boot), 153 (setTier), 245 (loadTake: the film's takes); src/world/mirror.js 114 (after the reflection pictures, at boot); src/core/loading.js 93 and 110 (the warm-up; its last picture is drawn "under the loading screen", line 113). No file under src/game, src/sim, src/creatures or src/xr sets it (`rg "shadowMap\.(needsUpdate|autoUpdate)|shadow\.(needsUpdate|autoUpdate)" src`; src/game/tablet.js only switches the renderer's autoUpdate off and on for the tablet's picture, which asks for no map).
- setTier is called from: src/main.js 279 (boot), src/xr/index.js 115 (the session's "before": the page was on another setting than quest, so the game goes to quest) and 128 (leaving VR: back to the setting before), and src/capture/interface.js 22 (tests). No settings board of the game calls it (`rg "setTier\(" src`).
- Entering VR (src/xr/session.js 31 to 35): "before" runs after the browser has granted the session and before three takes it, so the frame with every room is the first one drawn after that: UNKNOWN whether it is the last one on the page or the first in the headset; one frame either way. A page that starts on the Quest setting never has that frame (line 115 calls nothing then).
- Other pictures with every room, none shown to the player: the six-sided pictures for the reflections (boot), a camera outside the map's grid, the Film setting (no leaving-out there: `setUnseen` is on only where the setting's draw has hideUnseen), the tests' own switch.
- The comment at src/main.js 126 says the moon's map is "drawn again only when something that moves stands in the moonlight"; no code does that now (READ: no setter outside the lines above). If the night ever does ask for it again in play, each such frame would draw every room and could carry the line; then cure 2 would be wanted. That line is not mine; I only say it.

## What I measured earlier and rely on (my note of 3:00 PM MT, Quest setting, side tree fdb39ec; not measured again)
| eye at x (height 1.62, z 5, looking east, flashlight on) | bytes that differ between the picture as played and the picture with every room | pixels | largest step of 255 |
|---|---|---|---|
| 42.99 | 7,227 | 2,442 | 45 |
| 43.00 (the place of the check) | 3,632 | 1,215 | 45 |
| 43.01 | 432 | 170 | 5 |
| 43.10 | 0 | 0 | 0 |

- As played the picture is clean at all four eyes. The line is in the picture with every room only.
- NOT MEASURED: other heights and other z in that doorway; the desktop setting at the eyes beside 43.00 (room builder B: 5,685 bytes on desktop at the place).

## Cure 2 in more words (not built)
- In `scene.onBeforeRender` of visible.js, where it now returns for such a frame: draw the scene once into a picture of one pixel with every thing shown (three allows a picture inside a picture; the reflections do it), which draws the moon's map and clears the asking; then go on and leave out as on any frame. The cost falls on those rare frames alone: the calls of one more pass, hardly any pixels.
- Risks I see: the warm-up of loading.js counts on those frames drawing every thing's program (it switches the leaving-out off itself with `unseenFacts.test(false)`, so it should hold: to be measured); the count of programs; the flashlight's own map is drawn in the same pass (it is asked for every frame; drawn twice on that frame).
- Checks it needs: `node tools/measure.mjs --cull` on both settings, determinism, smoke, probe, gate, the wide check at D8b/away with the frame forced.

## State
- team/play 353f09f, unchanged. Pieces 459-1 and 495-1 wait for your ruling (my mail of 8:46 PM MT).
