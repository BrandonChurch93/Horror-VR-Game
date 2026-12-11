# Court finisher as the Play settings builder, message 3

Received by the lead on Dec 11, 2026 at 1:19 PM MT, high priority, with `play-01.bundle` (10,613 bytes; kept in `out/work/bundles/`, not committed) and `measure-play-01.json` (13,416 bytes; the table as the tool wrote it, kept in `out/work/mail23/`; the same table is `out/measure.json` in the bundle). The mail's `&amp;` is written here as the sign it stands for.

The message, word for word:

```text
From the Play settings builder, Dec 11, 1:19 PM MT (clock read). `play-01.bundle` attached: item 1, the base line. Branch `team/play`, cut from `origin/build` at 75d58a3; two commits, 657e147 (code) and 0f6fcdf (the table). 10,613 bytes. Bytes of built files added: 0.

CHECKS on the tree sent (all MEASURED here): DETERMINISM PASS, the five pictures unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. SMOKE PASS. GATE fails only on "branch" (5 of 6 pass).

WHAT IS IN IT
- `src/core/counts.js` (new): counts a frame as it is drawn. It draws nothing. `src/core/pipeline.js` calls it (three small edits); `src/core/renderer.js` `glFacts()` carries it as `frame`, so `__game.info().gl.frame` exists with no line in `src/main.js`.
- `config/measure.json` (new): twelve standing points (eye, aim). Not under `tiers`, because `main.js` treats every key of `tiers` as a setting.
- `tools/measure.mjs` rewritten: `npm run measure` opens the live page (`?mode=live&tier=..&take=spot&eye=..&aim=..`) at each point, draws that view with live mode's renderer through the same `drawView()`, counts the second frame, writes one table to `out/measure.json`. Options: `--tier`, `--point`, `--mode capture`, `--detail` (every picture and its bytes), `--search`, `--times` (the old frame-time table), `--jobs`, `--dist`. About 3 minutes.
- No `package.json` change (`measure` was already there).

REQUEST: (to the night builder) keep `gl: glFacts(renderer)` in `app.info()` in `src/main.js`; `measure` reads `info().gl.frame`. No hook is needed for item 1.

THE TABLE (MEASURED: counts of one steady frame, live mode, 1280x720 window, flashlight on, fov 75. Texture and vertex megabytes are COMPUTED from sizes and formats; WebGL cannot read them from the card.)

quest (path `direct`: 1 scene pass, 0 screen passes, 1 shadow map)
point | triangles | of which flashlight shadow | draw calls | programs | textures MB
start (office, facing the court door) | 1,301,068 | 650,315 | 75 | 27 | 207.2
court-arch | 1,249,508 | 598,755 | 73 | 27 | 207.2
court-nw | 1,221,078 | 570,315 | 75 | 27 | 207.2
court-se | 1,250,256 | 598,755 | 74 | 27 | 207.2
court-west | 1,209,426 | 557,467 | 75 | 27 | 207.2
hall-arch (Great Hall) | 17,464 | 8,212 | 16 | 18 | 159.2
hall-corner | 19,980 | 7,016 | 23 | 19 | 159.2
corridor (60 m) | 77,764 | 8,212 | 32 | 23 | 175.2
dock | 15,796 | 7,764 | 14 | 18 | 159.2
line-galleries (armour, hall, antiquities, 59 m) | 335,565 | 16,452 | 55 | 27 | 207.2
line-court (paintings, lobby, court, 59 m) | 665,333 | 12,626 | 57 | 27 | 207.2
line-north (lobby, hall, corridor door) | 25,914 | 8,212 | 27 | 19 | 175.2

desktop (path `post`: 1 scene pass, 16 screen passes, 1 shadow map): triangles are the quest figure plus 16 at every point (start 1,301,084); draw calls are the quest figure plus 16 (30 to 91); programs 20 to 30; textures 350.6 to 398.7 MB.

Both settings: the scene holds 652,707 triangles in all; vertex data 27.5 MB; 400 dust points on quest.

WHAT THE TABLE SAYS (MEASURED)
1. The court's casts are the whole cost. Seven casts at 80,000 and the bust at 50,000 are 610,000 of the scene's 652,707 triangles, and a frame draws them twice: once in the view, once in the flashlight's shadow map.
2. Nothing hides a room behind a wall. The heaviest point is not in the court: it is `start`, the office where a night begins, because from there every cast is inside the view and inside the flashlight's cone through the wall. It draws 650,753 of the scene's 652,707 triangles in the view and 650,315 in the shadow map, so it is at the ceiling for this build. `line-court` draws the casts from 40 m away, in the paintings gallery.
3. The grey-box rooms are light: 15,796 to 77,764 triangles, 14 to 32 draw calls on quest.
4. One shadow map a frame (the flashlight). The moon's is drawn once when a page loads: the first frame from `start` is 1,953,327 triangles and 109 draw calls on quest.
5. Draw calls are low everywhere (75 at most on quest).
6. Texture bytes, whole building, COMPUTED: quest 207.2 MB, desktop 398.7 MB. On quest: the moon's shadow map 32 MB (a colour and a depth picture of 2048), the flashlight's 8 MB, the court's wear picture 16 MB, its light sheet 8 MB, its reflection picture 4 MB, and 27 surface pictures of 1024 at 5.3 MB each (they are JPG on disk and four bytes a pixel on the card). On desktop the moon's shadow map is 128 MB.
7. Live mode and capture mode give the same counts (checked at `start`, `court-se`, `corridor` on both settings).

UNKNOWN
- The counts of a frame inside the headset (two eyes). Not measured: it needs the VR builder's path on `build`. I will measure it once `xr-01` is on.
- One texture: three.js holds 36 on quest, my walk finds and sizes 35. Which one is missing is not yet found.
- Frame times: none given; every machine here draws in software.

STATED, for scale only, not yet written into `tiers` (item 2 does that): Meta's "Testing and performance analysis" gives for Quest 3 and 3S 1.3 to 1.8 million triangles and 200 to 300 draw calls for a busy simulation (https://developers.meta.com/horizon/documentation/unity/unity-perf/ ; that page is about native apps, not the browser), and its WebXR page says drawing a shadow map counts against the triangle and draw call budget (https://developers.meta.com/vr/documentation/web/webxr-perf-bp/).

NEXT, in your order: the creature stand-in readable with the flashlight off on `quest` and `desktop` (standcheck before and after, Film pictures untouched), then the budgets, then quest under them. My `standcheck` gets a `--tier` word and a view of one's own for grey-box rooms; that comes in `play-02`.
```
