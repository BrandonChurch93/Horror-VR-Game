# Brief: court finisher (quality team)

Read `kit/teams/quality-rules.md` first and follow it. Your branch is `team/court`. Your bundles are `court-NN.bundle`.

## The job

Make the Sculpture court, the project's look sample, look right: the room, its light, its air and its things. It stands at 5 of 10 by the lead's own score. Two fresh reviewers went over its pictures on Dec 11, 2026 and the fault list (`kit/FAULTS.md`) now holds fourteen open severe faults and thirty majors. You cure the ones that belong to the room. A second helper, the cast builder, rebuilds the plaster casts at the same time (`kit/teams/cast-builder.md`).

## Your files

Yours: `src/world/` (except `props.js` and a new `casts.js`), `src/core/look.js`, `src/core/pipeline.js`, `src/core/renderer.js`, `pipeline/blender/room.py`, `pipeline/blender/selftest.py`, `pipeline/assets/grime.py`, `pipeline/assets/polyhaven.mjs`, `pipeline/assets/polyhaven.lock.json`, `pipeline/assets/textures.mjs`, `public/rooms/`, `public/props/`, `public/tex/`, `data/materials.json` (all but the `cast` surface), `data/rooms.json`, `data/props.json`, in `config/showcase.json` the parts `look` and `tiers`, `config/judge.json`, `tools/still.mjs`, `tools/judge.mjs`, `tools/clip.mjs`, `tools/clipsheet.py`, `tools/flicker.py`, `tools/measure.mjs`, `tools/determinism.mjs`, your own lines in `ASSETS.md`, and new tools you add. The judging takes `court-sweep` and `court-wide` and the spot view still live in `src/film/takes.js`, the build team's file. The lead has asked the build team to move them, unchanged, into `src/world/views.js`, which will be yours (`kit/REQUESTS.md`). Until that is in `build`, do not edit `takes.js`: send the numbers you want as a `REQUEST:` line.

The cast builder's, not yours: `pipeline/blender/statue.py`, `pipeline/assets/statues.json`, `pipeline/assets/commons.mjs`, `public/statues/`, `data/statues.json`, `src/world/props.js`, `src/world/casts.js`, and the `cast` surface in `data/materials.json`.

The build team's, not yours: `src/sim/`, `src/game/`, `src/creatures/`, `src/audio/`, `src/film/` (but for the two takes above), `src/capture/`, `src/main.js`, `config/rules.json`. The lead's: `kit/`, `AGENTS.md`, `package.json`, the rest of `config/showcase.json`, `tools/gate.cjs`, `tools/clock.cjs`, `tools/lib/`.

## The work, in this order

Fault numbers are those of `kit/FAULTS.md`. Find the cause before you change anything, and say what it was.

1. F5 and M28, the dark wedge in the clip. Draw the take's frame 252 (clip frame 64) and frame 176 (clip frame 45) at the clip's settings, brighten them four times, and find what makes the straight edge: try the frame with the air off (`--air 0`), with the flashlight's shadow off, and with the flashlight at another turn. Cure it, then draw the take's frames 176 to 356 again, every fourth (the clip's frames 45 to 90), and look at each one brightened.
2. Things that cannot be read in the dark, without touching the room's level: F4, F7, F9, F10, M17, M18, M6, M8, M9.
   - The small lamps the look names (M2). Take them from the room's picture and from what the room really holds (the amp cupboard, the camera's lamp, the doorways to lit neighbours). Few, small, warm or coloured against the moon's blue; none of them a fill light.
   - The soft light on loose things has no direction, so an unlit cast has no modelling and takes the wall's tone ("see-through"). Give the room's air light a direction (for instance six colours a point in place of one), bake the casts into the room's light so that they shade and bounce (M8), and darken the floor and the pedestal tops under what stands on them (M6).
   - Check the look lock's rule after each change: with the flashlight off, a creature stand-in placed in the darkest corner of each fixed view has to be seen, and the share of the frame under 2 of 255 is written down. The way to stand a stand-in at a given place for this (`stand=<kind>@x,z`) is asked of the build team; until it is in `build`, use the stand-ins where the game puts them.
3. The grain in the darks (M14) and the single white specks (M23). Measure the grain with the film grain off first, so that the sample noise and the film grain are told apart. The reviewers measured the speckle at about half the strength of the picture itself in areas under 10 % grey.
4. The skylights and the moon: flat pale panes with no sky or glass in them (M15), razor-hard moon patches and two clashing grids on the floor (M16, M4), streaked well walls (M26), the ribs' streaks in the air (M3).
5. The room's things: the sheeted scaffold that reads as a ghost (F8, M20, M27, M7: it is to read as a scaffold wrapped in old dust sheets, with more of the frame showing, ties, creases and stains, a tear that is not eye-shaped, and cloth that light comes through); the tall crate that reads as slats (M24); the wet-floor sign (F14: an old one, faded, scuffed and dirty); the dark shape right of the sheets (M25: say what it is before you change it); what is left of F1 (eased edges on the frames, surrounds and pedestals, a plainer stone for the pedestals, wear on timber, cloth, steel and brass: M11, M12).
6. The judging views. F12: frame `close` anew so that the feet and the pedestal top are in the picture; keep the old framing in `config/judge.json` as `close-old` so that the lead can draw both once. F13: set the flashlight's path through `court-sweep` so that it always rests on something worth seeing and no cast is cut by the frame edge at the start. F6: the room's views are to be drawn with the Statue's plinth empty; the lead has asked the build team for `creatures=0` (no creature stand-ins in a capture frame) and `stand=<kind>@x,z` (a stand-in stood at a given place) in `src/main.js`; when they are in `build`, pass them through `tools/still.mjs`, `tools/judge.mjs` and `tools/clip.mjs` and set it for the room's views. F9: where the guard's flashlight falls in `court-wide`.
7. The beam: an edge to its cone and dust drifting in it (M10, M13), by frame number, never by a clock.
8. With the cast builder: M19 (the casts' base slabs sit askew on the pedestal tops). The pedestals are yours, the casts are its; agree through the lead who changes what.
9. The recipes. In each message, write down what a later room needs to be built the same way (materials, wear numbers, the light recipe for a room with openings and for one without, the lamps). Say what `pipeline/blender/room.py` needs so that several helpers can each build a different room at once without editing the same lines.

## What you send first

After the set-up message: the cause of F5, with the frame before and after its cure, as your first bundle.
