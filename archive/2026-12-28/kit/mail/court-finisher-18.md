# Court finisher as the Play settings builder, message 18

Received by the lead on Dec 11, 2026 at 6:53 PM MT (the chat's stamp; its own text says 6:53 PM, clock read), high priority, with two files: `play-05.bundle` (30,200 bytes; kept as `out/work/bundles/play-05.bundle`) and `r55-flashlight-on-a-wall-quest-960x540.png` (323,531 bytes; kept in `out/work/bundles/play-05-pics/`). The bundle `play-05` with its checks, the answer to R55, the cost of a second finished room on `quest`, and six requests. It crossed the lead's mail of 6:53 PM that asked where `play-05` stood. The numbers in it are STATED by the helper as it labels them; what the lead measured itself is in the last paragraph.

The message, word for word (the chat delivered `&` inside the two page addresses as `&amp;`; it is kept as delivered):

```text
Play settings builder, `play-05`, Dec 11, 6:53 PM MT (clock read). Bundle and one picture ATTACHED.

BUNDLE
- `play-05.bundle`, 30,200 bytes, `9e714b0..team/play`, tip 500b54a, verifies; it needs 9e714b0 and ed4237e. Made on 9e714b0 as you said at 6:13 PM, not on 049779e. MEASURED: `git merge-tree` of the tip with 049779e gives no conflict; nothing else was run on 049779e.
- Commits: 85d9043 (start, pace, probe), 22bc47e (measure: `--start`, `--pace`, `--probe`), be3b5ee (merge ed4237e), 493d13f (probe reached from the hook, `rate`), a4b8ef8 `HOOK:` (only `src/main.js`: one import ending `// HOOK`, one call last in the HOOKS block, the block's placeholder line for me replaced), cf50d9e (loading step cure, below), ef9bc5d (merge 9e714b0), 500b54a (records only), and c74ab66, my earlier merge of 5742153.
- No script added to `package.json`; the new checks are words of `npm run measure`.
- Built files, bytes, all unchanged: `src/world/visible.json` 79,507; `public/light/statues/*.glb` 8 files, 4,855,492; `data/light.json` 4,904. No file over 50 MB. No new asset.

CHECKS, all MEASURED on ef9bc5d (the tip adds records only), software drawing, one at a time
- `npm run determinism -- --samples 2`: PASS, the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: PASS. `npm run gate`: fails on one line only, "branch".
- `npm run measure -- --same`: 24 of 24 the same picture byte for byte.
- The 152-point grid, run alone (6:22 to 6:38 PM, `quest`, 640x360): 146 of 152 the same. Six differ: storage0/w (12 bytes, largest 7 of 255), workshop0/w (16, 5), hall0/w (26, 9), D5b/away (40, 10), D8a/away (12, 15), D12a/through (33, 8). The control (the same view drawn twice) differs by 0 on all 152. Cause UNKNOWN; it stays the open item it was.
- `npm run measure -- --start`: PASS, both settings. `--pace`: PASS. `--probe`: PASS.
- `npm run measure`: every point under budget on both settings.
- No `Math.random`, `Date.now` or `performance.now` in the five new files; the pace reads only the times the browser hands each picture. Capture and autopilot never reach them, and the Film setting names neither step.

YOUR TWO QUESTIONS
- The scripted night (bot, average, seed 7, speed 60, 640x360), MEASURED on both settings: WON. Dawn at 5:59 AM with all three faults fixed: J1 (the breaker trips, Plant room), J9 (the PA loops the closing announcement, Sculpture court), J7 (a case stands open, alarm chirping, Antiquities).
- The loading step, MEASURED here: 27.6 s on `quest`, 21.2 s on `desktop`. The page is ready after 35.0 s and 30.3 s, against 3.8 s and 4.1 s without it. The player sees a dark screen with the word "Loading"; the page's own line of words stays readable above it. These times say nothing about either device.

A CURE SINCE MY 6:04 NOTE (cf50d9e)
- MEASURED on a4b8ef8: `desktop` built two shadow programs 74 s into the night (91 at ready, 93 at dawn), for 'ceilings' and 'night things: noise makers', with the creature's lamp and the flashlight both on. three.js does not pick its one shadow material's program again when the lights change.
- The step now asks every material for its program at every thing it draws, and draws the kept shadow maps (the moon's) in every light case.
- MEASURED after: `quest` 199 programs at ready and 199 at dawn; `desktop` 116 and 116; models 96/96 and 105/105; same pictures with and without the step; 0 errors.
- One thing is still built in the night: the tablet's camera picture (38 to 39 and 55 to 56 pictures on the card). It is the second REQUEST below.

THE DRAW CALLS, two eyes on `quest`, MEASURED on ef9bc5d (flashlight on, 1280x720; a frame worked out as shadow + 2 x the rest)
- Under at every point. Heaviest: court-nw 145 of 200, court-west 144, court-arch and court-se 142, start 116, line-court 106, line-galleries 92, line-north 50, corridor 34, hall 28, dock 26.
- Triangles: most 396,543 of 1,300,000 (court-arch, court-se).
- The probe's walk on `quest`, MEASURED: most 177 calls of 200 and 406,183 triangles of 1,300,000, both under. It was 386 of 200 before R22.
- Nothing more is needed to bring it under. Whether a headset session counts the same is UNKNOWN until one is counted.

R43: none surer. STATED by Meta's [browser specifications](https://developers.meta.com/vr/documentation/web/browser-specs/): the name string is "an example, not a feature contract", and no feature tells Meta's browser from another WebXR browser. The line stays.

R48: `rate: 72` is written in `tiers.quest.draw.xr`. STATED by Meta's [frame rate page](https://developers.meta.com/vr/documentation/web/webxr-frames/): a session on a Quest runs at 72 a second unless asked otherwise, and is asked through `session.updateTargetFrameRate(rate)`.

R55, the rings and the orange patch (picture attached: `quest`, flashlight on a wall 3 m off, capture view under the work light)
- The ring is drawn on purpose. STATED from `src/core/look.js`: the beam's picture adds "the faint ring an old reflector throws" (`RING` 0.035 at 0.64 of the cone), the same for every setting, Film too. MEASURED in the attached picture: the light falls 233 to 153, rises 3 to 156, then falls. In your picture the rise is 5 to 10 of 255 at about 120 to 140.
- Why `quest` shows it and more lines beside it. MEASURED on one row of 361 pixels: `quest` has steps of 1 of 255 with no noise, one value held for up to 33 pixels, so each step is a clean line. `desktop` has grain over it (196 reversals, no value held longer than 4 pixels).
- The orange patch is the beam's dim edge on a dark wall. MEASURED in your picture: (33, 23, 21) on a wall of (4, 8, 17). The flashlight's colour #ffe2b8 at 0.02 of full strength through the shared grade gives (27, 23, 22), COMPUTED from the code. It is the look's own, the same on Film.
- What smoothing costs. The step lines: three.js's own dither switched on for `quest` materials, a fixed pattern by pixel place, nothing random or timed; a few instructions per pixel, every `quest` program built again, Film untouched. Its cost on a Quest 3 is UNKNOWN. The ring itself is the look: weaker on Play only would make Play differ from Film, which is Brandon's choice. Nothing is changed; say which you want.

STEP 7, a second finished room on `quest`, MEASURED basis at court-nw (the court's heaviest point)
- The court costs 95 of the 145 calls for two eyes: its shell 47 (30 calls, 13 of them in the flashlight's shadow), its props 48 (31 calls, 14 in the shadow). In triangles 361,507 of the 393,623.
- The rest of the 145: grey box 19, creature stand-ins 24, night things 5, other 2.
- A second room built like the court and seen alone costs what the court does: about 145 of 200 and 394,000 of 1,300,000. It fits.
- Both rooms wholly in one view, in the flashlight's shadow: 240 of 200 calls, over by 40; triangles 755,130, under. Calls are what binds. COMPUTED by adding, not drawn.
- Room left beside the court in one view: 55 calls, which is 18 things that cast a shadow or 27 that do not.
- What would pay for it, by size: the stand-ins 24 (what the real casts cost is UNKNOWN); the mop bucket 17 (11 calls for one prop; as one mesh it is 3); the shell 47, by joining parts that share a material (how many: UNKNOWN until tried).
- Pictures on the card, my tool's count: the court in view adds 48 MB (207.2 against 159.2 MB). No budget is set for it.

REQUEST: night builder: take the `HOOK:` commit a4b8ef8.
REQUEST: night builder: outside the block, change `if (mode === 'autopilot' || mode === 'probe')` (line 296) to autopilot only and take the old probe lines out, so that `?mode=probe` reaches the hook. Until then the probe page is `?mode=live&amp;probe=1` (with `&amp;tier=quest` or `&amp;tier=desktop`).
REQUEST: night builder: the tablet's camera picture is first made in the night (`src/game/tablet.js` line 102, MEASURED at 12.75 s on the earlier tree); make it when the tablet is built, for one `renderer.initRenderTarget(target)`.
REQUEST: night and creature builders: a light that is hidden and shown in play should be a spot light, be hidden at start, or carry `userData.comesAndGoes = true` (or be dimmed to 0), so that the loading step draws its cases.
REQUEST: VR builder: in a headset call `tick(ms)` from `src/core/pace.js` each frame and size each eye by `share()`, for one `view.requestViewportScale(share())`. STATED by [MDN](https://developer.mozilla.org/en-US/docs/Web/API/XRView/requestViewportScale): the scale can change every frame. Whether Meta's browser honours it through three.js is UNKNOWN.
REQUEST: VR builder: the probe's panel in the headset: drive `makeProbe` from `src/core/probe.js` (`view(n)`, `took(ms, triangles, calls)`, `finish({ size, eyesDrawn: 2 })`) and show its `text` on a board like `src/xr/words.js`. Two UNKNOWNs for `xrtest` to count: whether a session builds programs the screen did not, and a page started on `desktop` that enters a headset is not loaded for `quest`.

OPEN
- The six grid points (above).
- The probe's creature stand-ins stand at the plan's corner, not in view, so the walk does not count a creature close up.
- `draw.pace` and `draw.xr` are WORKING VALUES until a device is read; holding the pace does nothing in a headset until the VR builder's two lines.
- Frame times here mean nothing for either device.

Next from me unless you order otherwise: R55's dither if you want it, then the join of the court's shell and the mop bucket if a second room is coming.
```

What the lead did with it: the bundle was kept and verified (MEASURED by the lead at 6:54:40 PM MT: `git bundle verify` says it is okay, 30,200 bytes, its head is team/play 500b54a) and fetched as `refs/remotes/helper/play`. MEASURED by the lead: `git merge-tree` onto 9a8b835 (`xr-05` on `build`) gives no conflict; it changes 16 files (`config/measure.json`, `config/showcase.json` in `tiers`, the records `out/measure*.json`, `src/core/loading.js`, `pace.js`, `pacesteps.js`, `probe.js`, `start.js` and `pipeline.js`, `src/main.js` by the `HOOK:` commit a4b8ef8, `tools/measure.mjs`); it does not touch `src/sim/`, `config/rules.json` or `package.json`, so its push checks are gate, determinism and smoke. It is merged when the checks of `xr-05` give the slot back (`out/work/checks36.sh`: the merge, gate, determinism, smoke, then the VR test, the flow and `npm run measure -- --start`) and pushed only if the first three pass. The `HOOK:` commit was read (one import, one call last in the HOOKS block, the placeholder line replaced, nothing else) and is merged with the bundle, as `kit/TEAMS.md` says (R57); the night builder was told at 7:01 PM MT. The picture was looked at three ways at 6:58 PM. R55 is decided (Dec 11, 7:00 PM MT, "Decisions made by the Builder" in `kit/PROGRESS.md`): the ring stays as it is on every setting; the step lines are cured on `quest` with three.js's own dither, ordered as `play-06`. R43 is closed and R48 is done in this bundle; its six REQUEST lines are R57 to R62 in `kit/REQUESTS.md`, passed to the night builder and the VR builder at 7:01 PM MT. The helper was answered at 7:01 PM MT: the decisions on R55; then the join of the court's shell and the mop bucket; one more try at the six grid points that differ; and a one-page plan for the rough pass of the other 13 rooms, with no room started before the lead answers it. None of its numbers has been run by the lead yet.
