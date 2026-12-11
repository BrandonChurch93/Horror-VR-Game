# Court finisher, message 2

Received by the lead on Dec 11, 2026 at 12:51 PM MT (the lead's clock; the message says 12:52 PM, read from its own clock), high priority, with `court-01.bundle` (11,745 bytes; kept in `out/work/bundles/`, not committed), its log, four pictures (the first sent to Brandon as picture 67) and a clip of the 46 after-frames (5,893,520 bytes; kept outside the repo). It answers the lead's stop order of 12:45 PM MT (Brandon's new order of work: the whole game first, quality after; `kit/addenda/01-whole-game-first.md`). The lead stopped the quality clock on it at 12:52 PM MT. The mail's `&lt;` and `&gt;` are written here as the signs they stand for.

The message, word for word:

```text
STOPPED: quality work
Court finisher, Dec 11, 12:52 PM MT (read from my sandbox clock; the "12:36 PM" in my first message was not read from a clock and was wrong). I have stopped and started nothing new. Waiting for the build-team brief.

BUNDLE: court-01.bundle (11,745 bytes; `origin/build..team/court`, build at 0f9807c merged in). Built files added: 0 bytes. There is NO WIP commit: nothing unfinished is in the tree (unfinished work is findings only, below and in LOG.md).

FINISHED AND CHECKED (all four passed the checks together, on the tree as committed):
- 732d005 the cure for F5 (`src/core/pipeline.js`, `config/showcase.json` look.air.moonSoft 0.6). It was done and checked before your stop order came. Your choice whether it goes to build now or waits for the quality rounds: it CHANGES the five determinism hashes (below). The pictures attached are its before and after.
- c04f59d R5: `src/world/greybox.js` line 249, `'lamplighter'` -> `'lamp'`.
- 1846283 R4: `tools/still.mjs` and `tools/clip.mjs` pass `creatures` and `stand` on; a unit in `config/judge.json` may carry `"words"` for every still and its clip (the court: `creatures 0`, plinth empty, F6); `tools/judge.mjs` takes `--dist`, `--stills 0`, `--clip 1` (draws the unit's clip with the same words into `out/clip/<unit>-rNN` and `.mp4`, at `clip.draw` in judge.json: 960x540, every 4th, 6 samples).
- 97308df R4: the one command for the look lock's check: `node tools/standcheck.mjs --unit room:sculpture [--view dark] [--kind statue|lamplighter|listener] [--at x,z] [--dist]` (needs python3 with Pillow and numpy, as clipsheet.py does). It gives measures and a picture in `out/standcheck/`, not a verdict.
If you leave 732d005 out, the other three do not depend on it (cherry-pick c04f59d 1846283 97308df).

CHECKS (MEASURED, my sandbox, on the committed tree):
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five (frames 0, 45, 123, 240, 359) are now f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. They changed because of 732d005 only: the same five before and after R5 and R4.
- `npm run smoke`: SMOKE PASS (last lines: creatures=0 ok, stand ok, SMOKE PASS).
- R5 MEASURED: the four fixed views (960x540, 6 samples, from dist) have the same sha256 before and after R5 (close f5670614ad671f17, dark 84bf01dbd3c6361d, match afc3b6cb70b2b113, wide 1f855602b726b380), and the five determinism hashes are the same. So no court picture and no determinism frame holds the dock's stand-in. `--kind lamplighter` in standcheck now draws the tall shape (looked at).
- judge with the new words MEASURED once (`--only dark`, small): record says words creatures 0, no errors, the plinth is empty in the picture.
- NOT run: `--clip 1` of judge.mjs end to end (UNKNOWN; it only builds a clip.mjs command), standcheck with `--kind listener`.

F5, THE CAUSE (MEASURED by drawing; geometry computed from the map):
- It is NOT the flashlight (my first guess from reading the code, wrong). It is the moon's light in the air. Frames 252 and 176 at the clip's settings, brightened four times: as is: wedge. `--air 0`: no wedge. `--look.air.torchGain 0`: wedge stays. `--look.air.moonGain 0`: no wedge.
- The air pass asked the moon's shadow map a yes or no question at each stop along the ray, so the side of a moon shaft was a razor plane. East skylight: x 14.2 to 17.6, z 32.6 to 37.4, iron frame inner edge z 37.31 at y 6.76 to 6.9; moon direction (-0.22, -1, -0.16). The shaft's south side at eye height is z about 36.49. `court-sweep` walks z = 37.3 - 1.1*ease(t/6): it crosses that plane near take frame 187 (clip 47) and stays within about 0.3 m of it to the end, looking along it. An eye in the plane sees it as one straight line, lit air (9 times, `moonGain`) on one side and none on the other. The hard vertical line in clip frames 38 to 51 is the same plane seen from just outside.
- Cure: each stop reads the moon's shadow at a point moved sideways (across the moon's direction) inside a disc of `look.air.moonSoft` metres; low-discrepancy numbers by pixel, stop and sample, nothing random or timed; the moon's patches on surfaces are untouched. Tried 0.3 (still a soft line), 0.6 (a broad gradient; kept). `look.bake.level` untouched.
- MEASURED after: take frames 176 to 356 every fourth drawn again (46 frames, 960x540, 6 samples), all looked at brightened in sheets and ten near full size, frame 252 at 1600x900 as drawn, at phone size and brightened: no straight edge. Noise (high-pass std, left third of frame 252): 5.81 before, 5.80 after (Film); 5.84 to 5.97 on the Desktop setting. Fixed views `dark` and `wide`: shafts still there, a little softer; the ribs' streaks in the air (M3) softer too.
- Left as it is, honestly: the left third of the clip is still very dark as drawn (that is F4, not F5). The after-clip was drawn before `creatures 0`, so the stand-in post is in it. F5 was ready for the check when the stop came.

M28, THE CAUSE: NOT the same as F5.
- MEASURED: with the air off altogether (frame 176) the cast on plinth4 (x 13.0, z 37.4) is still a flat blue-grey figure with a lit hand.
- Computed from the take's own numbers (not drawn as a test): the cast is only ever in the flashlight's dim spill (0.44 to 0.8 of the cone's radius at take frame 136), never in the hot spot; the cone's edge is a fade over its outer quarter (penumbra 0.25), wider than the figure, and it crosses the head at take frame 152, the chest near 166, the feet near 172 (clip 39 to 44): so the figure dims as a whole. The hand reaches toward the beam and leaves last. After that it is lit by the room's air lattice alone, which has no direction: the grey ghost.
- What I would do next: a crisper edge to the cone (M10), a direction in the air lattice (M17), and the flashlight's path in `court-sweep` (F13, now in `src/world/views.js`).

OTHER FINDINGS FOR THE QUALITY ROUNDS:
- M14: the grain in the darks is not air sampling noise. MEASURED: high-pass std in the dark left third of frame 252 is 5.81 with the air on and 5.81 with the air off. Next: draw with `--look.grain 0` to split film grain from the rest (not done, UNKNOWN).
- The look lock's check, MEASURED with the new command (statue stand-in, flashlight off, 960x540, 6 samples, with F5's cure): `dark`: stood at x 14, z 39, median difference from what was behind it 3.86 of 255, 98.6 % of the figure differs by 2 or more; frame under 2 of 255: 5.5 %. `match`: at x 17.5, z 37.5, median 0.79 of 255, only 32.5 % differs by 2 or more (in the picture it cannot be made out); under 2: 9.0 %. `wide`: at x 16.5, z 37.5, median 2.0, 84.8 %; under 2: 6.2 %. `close`: no place where the whole 3 m figure fits. Lamplighter in `dark`: median 2.86, 95.4 %. The grain there is about 5.8 std, so even the best of these is under the grain.
- `--torch 0` works only on the `spot` take; a take's own flashlight cannot be switched off. standcheck draws a take's frame as a `spot` from the same eye for that reason.
- The stand-in's bulb (Lamplighter) is plain orange paint, not a light.
- Drawing times MEASURED (4 cores, software WebGL): 1600x900 Film 16 samples 44 to 46 s; 960x540 6 samples about 12 s; clip frames 6 to 7 s each from dist. Edits to `src/` while a dev-server draw runs are unsafe; `npm run build` then `--dist`.
- Recipe note for later rooms: any room with a skylight or window and moonlit air needs `look.air.moonSoft` above 0, or a camera path near a shaft's side shows the same wedge.

REQUEST: (to the lead, `package.json`) a script `"standcheck": "node tools/standcheck.mjs"`, so the look lock's check runs by name.

Attached: the bundle, my LOG.md, four pictures (frame 252 as drawn and brightened, frame 176 brightened, the 46 after-frames brightened), and the after-clip as a film.
```

Its log, `out/work/LOG.md` in its clone, as attached, word for word:

```text
# Court finisher log (not committed)

Re-read after any context cut: kit/teams/quality-rules.md, kit/teams/court-finisher.md, this file.
Blender: /home/user/workspace/tools/blender-4.5.3-linux-x64/blender
Commit trailer: Co-authored-by: Perplexity <noreply@perplexity.ai>; commit as BrandonChurch93 (see rules).
Bundles: court-NN.bundle = git bundle create court-NN.bundle origin/build..team/court, sent to /root with message_agent.

## Dec 11
- 12:16 PM MT start. Cloned build at da83cf3. Set-up done ~12:35: Blender 4.5.3, 2k textures (lock unchanged), full still 43.8 s (MEASURED).
- F5 first guess from reading src/core/pipeline.js (to be proven by drawing): the flashlight's cone in the AIR pass. Torch angle 0.52 rad, penumbra 0.25; spill 0.07-0.1 of the hot spot right up to the cone's edge; the air's fall-off is flat near the lamp (soft 3.2 m), gain 3. Eye is 0.31 m from the lamp and outside the cone, so the cone's outline is two straight lines across the frame.
- 12:40-1:05 PM. F5 cause FOUND (my first guess, the flashlight's cone, was WRONG; proven by drawing).
  Experiments at the clip's settings (960x540, film, 6 samples), frames 252 and 176, each brightened x4 (out/work/f5/sheet_*.jpg):
  a as is: wedge. b --air 0: no wedge. c --look.air.torchGain 0 (flashlight's light in the air off, moon's on): wedge still there.
  d --look.air.moonGain 0 (moon's light in the air off): no wedge. So it is the MOON's light in the air, not the flashlight.
  Geometry (computed from data/map.json and room.py): east skylight x 14.2-17.6, z 32.6-37.4, iron frame inner edge z 37.31, y 6.76-6.9;
  moon dir (-0.22,-1,-0.16): the south side of its shaft is the plane z = 37.31 - 0.16*(6.76 - y): at eye height 1.62 m z = 36.49.
  The take walks z = 37.3 - 1.1*ease(t/6): crosses that plane near frame 187 (clip frame 47) and then stays within 0.3 m of it to the end
  (z 36.44 at frame 252, 36.2 at 359), looking along it (-x). The air pass asked the moon's shadow map a yes/no question at each stop,
  so the shaft's side was a razor plane; an eye in that plane sees it as one straight line from top to bottom: lit air (x9 by moonGain) on one side, none on the other.
  Cure: look.air.moonSoft 0.6 m (config/showcase.json): each stop of the air pass reads the moon's shadow at a point moved sideways (across the moon's direction) in a disc of that radius; low-discrepancy by pixel, stop and sample; nothing random.
  Tried 0.3 (line still seen as a soft line), 0.6 (gone: a broad gradient). Noise MEASURED (high-pass std, left third of frame 252): 5.81 before, 5.80 after (film); desktop tier 5.84 -> 5.97.
  Also MEASURED: the high-pass std in the left third is the same 5.81 with the air off altogether: the grain in the darks (M14) is not air sampling noise.
  Fixed views dark and wide at quick-look size: shafts still there, a little softer; rib streaks in the air (M3) softened too.
- Full still timing: 43.8 s (1600x900, 16 samples); quick look 960x540 6 samples 12 s; desktop tier 7.4 s.
- CLOCK: the times written above this line were not read from a clock and are wrong (the lead received my set-up message at 12:20 PM MT). From here on times are read with `TZ=America/Boise date`.
- 12:36 PM MT (read). F5 after-clip drawn (46 frames, out/clip/f5-after), looked at brightened x4 in sheets and 10 frames near full size: no straight edge. Committed 732d005 (F5 cure). Determinism PASS (new five at --samples 2: f1abbdf3d6bff646 67f660999bb3ccb3 107e8690f45db185 2db63149f6c0f92c c7bc3c312ca8469a), smoke PASS at b1d6d6d.
- M28 cause (NOT the same as F5). Drawn: with the air off altogether (b_air0_176) the runner cast on plinth4 is still a flat blue-grey figure with a lit hand. Computed (out/work/m28.mjs, from the take's numbers): the cast is only ever in the flashlight's dim spill (r 0.44-0.8 of the cone at take frame 136, light 0.35 chest), never in the hot spot; the cone's edge (penumbra 0.25 = a fade over the outer quarter) crosses head at take 152, chest ~166, feet ~172 (clip 39-44), so it dims as a whole; the hand reaches toward the beam so it leaves last. After that it is lit by the air lattice only, which has no direction (M17) = grey ghost. Cure belongs to M10 (edge of cone), M17 (direction in the lattice), F13 (flashlight's path).
- 12:39 PM lead's mail: build at 0f9807c merged (views.js is mine now; creatures=0 and stand= words exist). R4 (pass words through still/clip/judge; one command for the look lock's check) and R5 (greybox.js line 249 'lamplighter' -> 'lamp') go with my next bundle.
- R4 done in tools/still.mjs, clip.mjs, judge.mjs (unit "words", --dist, --clip 1), config/judge.json (words creatures 0; clip draw settings); new tools/standcheck.mjs + standcheck.py. R5 done.
- 12:46 PM MT lead's mail: STOP quality work on Brandon's word (the whole game is built first, quality rounds later). Start nothing new; commit, bundle, send with everything found.
- Checks on the tree that is committed (F5 + merge of build 0f9807c + R5 + R4): DETERMINISM PASS (five: f1abbdf3d6bff646 67f660999bb3ccb3 107e8690f45db185 2db63149f6c0f92c c7bc3c312ca8469a, the same before and after R5), SMOKE PASS.
- R5 MEASURED: the four fixed views at 960x540, 6 samples, from dist, before and after R5: the same sha256 each (close f5670614ad671f17, dark 84bf01dbd3c6361d, match afc3b6cb70b2b113, wide 1f855602b726b380).
- standcheck (statue stand-in, flashlight off, 960x540, 6 samples, from dist with F5's cure): dark: at x 14 z 39, median difference 3.86 of 255, 98.6 % of the figure differs by 2 or more, frame under 2 of 255: 5.5 %. match: at x 17.5 z 37.5, median 0.79, 32.5 % by 2 or more, under 2: 9.0 %. wide: at x 16.5 z 37.5, median 2.0, 84.8 %, under 2: 6.2 %. close: no place where the whole 3 m figure fits in the picture.
- Commits: 732d005 F5 cure; c04f59d R5; 1846283 R4 words + judge; 97308df R4 standcheck. Bundle court-01.bundle (11,745 bytes). No WIP commit: nothing unfinished is in the tree.
- STOPPED. Waiting for the build-team brief (Play settings and device probe).

```
