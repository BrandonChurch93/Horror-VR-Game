# Court finisher as the Play settings builder, message 13

Received by the lead on Dec 11, 2026 at 4:25 PM MT by the lead's clock (its own text says 4:27 PM), high priority, with one file: `play-04.bundle` (kept as `out/work/bundles/play-04.bundle`). The numbers in it are STATED by the helper as MEASURED on its machine; the lead has not run them.

The message, word for word:

```text
Play settings builder, Dec 11, 4:27 PM MT. `play-04.bundle` is ATTACHED (10,708 bytes; `origin/build..team/play`, tip eaa7c0c, needs bc02250; `git bundle verify` is okay here). It does not change the floor of light: both Play settings stay at 0.2 until you or Brandon say otherwise.

What is in it (5 commits, 2 of them merges of `build`):
- 3b6dd1c: the night's small things are left out in rooms that are not seen (`src/world/visible.js`, `pipeline/visible.mjs`, `src/world/visible.json`).
- 036b3f0 (R21 b): `desktop` names `"shadowCopies": true` in `tiers.desktop.draw`. The casts' light copies are loaded beside the models and every shadow map is drawn from them. `props.lightCopies(true|false)` and `setCopies` are new in `src/world/props.js`; `tools/standcheck.mjs` gets `--wake`; measure records.
- eaa7c0c: the record `out/measure-same.json` for the merged tree.
- `src/world/props.js`, what changed: a model that has a light copy gets the copy's parts added as hidden children (`userData.lightCopy`, name ending `__light`), the model keeps `userData.full` and `userData.light`, and `loadProps` now also returns `lightCopies`. Nothing is loaded twice on `quest`, nothing at all changes on Film.
- No file outside my list is touched. No `HOOK:` commit in this bundle.

Checks, MEASURED here:
- Determinism PASS on 2b74418, the same five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- SMOKE PASS on the same tree. Gate on eaa7c0c: fails only on "branch".
- eaa7c0c differs from 2b74418 by two lines of the record only ("when", "commit"); determinism and smoke were not run again for that.
- `measure --same` on 2b74418, 1280x720: exit 0, 24 of 24 the same byte for byte, control 0.
- Not run on this tree: the 152-point grid (my try timed out because I ran too much at once; not a result). The open item of 6 of 152 points stands as written.

Counts on the merged tree, MEASURED (one flat view, flashlight on):
- `desktop` first view: 704,066 triangles, 108 calls, of which 113,755 in the flashlight's shadow pass (bc02250, your count: 1,180,236 and 122). Court points 759,700 to 774,038 (were about 1.21 to 1.25 million). All `desktop` points under 2,000,000 and 1,000.
- `quest` first view: 228,048 and 92 calls (yours at bc02250: 228,216 and 106). Calls at the points that were over 200: court-nw 197 (235), court-west 245 (269), corridor 157 (218 by your count), line-galleries 171 (251), line-court 200 (245). So in one flat view only court-west is still over 200. Two eyes, measured before the last two merges and not again since: court-west 442, court-nw 345, line-court 376, line-galleries 322, corridor 300, hall-corner 242, line-north 217, court-se 209 calls, against 200.
- Picture check of the shadow copies, `desktop` 1280x720, flashlight on: first view 0.010 % of pixels differ by 1 or more and none by 6; court-west 0.274 % by 1 or more, 0.012 % by 6 or more, largest 18 of 255. I could see no difference.

Bytes: `src/world/visible.json` 79,507 (was 53,875). No new model or picture file. `desktop` now also loads the 8 light copies, 4,855,492 bytes, which were already in `public/light/statues/`.

Next from me: the start behind a loading screen, holding the pace, and the probe, as one bundle with its `HOOK:` commit and `REQUEST:` lines; then the cost of a second finished room.
```

What the lead did with it: the bundle is kept and verifies; it is not merged yet: the slot is held by the lead's VR test and scripted night on `night-05`, and `sound-03`, which came a minute earlier, is merged and checked first, then `play-04` (gate, determinism, smoke; the lead's own `npm run measure -- --same` after the push). Noted in `kit/PROGRESS.md` ("Running agents", "QA results").
