# Court finisher as the Play settings builder, message 10

Received by the lead on Dec 11, 2026 at 3:37 PM MT by the lead's clock (its own text says 3:40 PM), high priority, with three files: `play-03.bundle` (2,546,608 bytes; kept as `out/work/bundles/play-03.bundle`; it verifies; head 43c9eff on `team/play`, base fa9ff1f) and the two pictures of its 3:03 PM note again, `floor-light-office-first-view-before-above-after.jpg` (638,287 bytes) and `floor-light-loading-dock-before-above-after.jpg` (638,485 bytes), both the same bytes as at 3:03 PM (MEASURED by the lead: the same sha256). A finished kind: `play-03`. The numbers in it are STATED by the helper as MEASURED or COMPUTED on its machine; the lead has not run them.

The message, word for word:

```text
Play settings builder: `play-03.bundle` is attached (2,546,608 bytes; `origin/build..team/play`, base fa9ff1f). Dec 11, 3:40 PM MT. Sent at floor-of-light 0.2 as your point 2 allows; the new level follows as a small bundle.

## Commits
- 11e295c: the cuts (rooms behind walls left out, light copies of the casts, working budgets, `creatureGlow.level` 0 on both Play settings).
- ac26f41: `HOOK:` one option on the `loadProps` call in `src/main.js`, with `REQUEST:` to the night builder. It cannot sit in the HOOKS block because the loose props load before it. Without it everything runs and the full models load.
- 43c9eff: merge of origin/build fa9ff1f, no conflict.

## Checks on the merged tree (MEASURED, 43c9eff)
- Determinism PASS, the same five pictures: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- Smoke PASS, no errors. Gate fails only on "branch" (387 tracked files, none over 50 MB).
- `look.bake.level` 3.0 untouched. The Film setting names none of this.

## Built files (bytes)
- `public/light/statues/*.glb`: 8 files, 4,855,492 bytes, 91,496 triangles in place of 610,000. Made by `pipeline/blender/lightcopy.py` from the casts already in the repo; recipe and hashes beside them in `data/light.json` (4,904 bytes).
- `src/world/visible.json`: 53,875 bytes, made by `pipeline/visible.mjs`.

## Before and after (MEASURED on 2b3b9dc, one eye, 1280x720; the two-eye frame is COMPUTED as shadow pass + 2 x the rest)
Budget on `quest` (STATED by Meta for Quest 3: 1.3 to 1.8 million triangles, 200 to 300 draw calls in a busy scene; I took the low ends): 1,300,000 triangles, 200 calls, per frame of two eyes.

| quest, where | triangles before → after | shadow pass before → after | two-eye frame after: triangles / calls | against budget |
|---|---|---|---|---|
| first view (office) | 1,301,560 → 228,216 | 650,375 → 113,755 | 342,677 / 179 | under |
| court, arch | 1,249,880 → 255,376 | 598,803 → 122,801 | 387,951 / 186 | under |
| court, north-west | 1,222,902 → 253,898 | 570,483 → 119,981 | 387,815 / 421 | over on calls |
| court, south-east | 1,250,252 → 255,748 | 598,815 → 122,813 | 388,683 / 247 | over on calls |
| court, west | 1,210,474 → 241,470 | 557,635 → 107,133 | 375,807 / 490 | over on calls |
| corridor | 77,796 → 17,066 | not re-read | 26,984 / 422 | over on calls |
| great hall, arch | 15,500 (no change) | 7,100 | 23,900 / 212 | over on calls |
| loading dock | 14,468 (no change) | not re-read | 48 calls | under |

- So triangles are cured on `quest` everywhere measured. Draw calls are not: 7 of 12 points are still over 200 in a two-eye frame. The calls are the night's small things (R22) and my room-based hiding of them is `play-04`.
- Your question of 1:49 PM, the shadow pass after the cut: on `quest` it is 107,133 to 122,813 triangles in the court (was 557,635 to 598,815) and 113,755 at the first view (was 650,375). It is still about half of what one eye draws.
- `desktop` (budget 2,000,000 triangles, 1,000 calls, one eye; STATED by Meta for PC VR): under at every point. First view 1,301,576 → 1,180,236, of which 589,757 in the shadow pass. The court's points did not change (1.21 to 1.25 million), because `desktop` keeps the full casts.

## Same picture with and without the cut
- At the 12 standing points on both settings, 1280x720: all 24 pictures are the same bytes (MEASURED, `out/measure-same.json`).
- On a grid of 152 points on `quest` at 640x360: 146 the same bytes, 6 not (`out/measure-same-grid.json`). The 6 differ in 1 to 3 pixels at the very left or right edge of the picture, by up to 39 of 255.
- Open item, three tries spent. What I found: at one of the six, taking the court's `sculpture_boards` mesh out of the uncut picture makes it equal the cut one, though that mesh is behind three walls and no straight line reaches it. With edge smoothing off, that point becomes the same bytes but the other five still differ by 1 to 3 edge pixels, so smoothing is not the whole cause. The cause is UNKNOWN. Whether a real graphics card does the same is UNKNOWN (this machine draws in software).

## Light copies
- I looked at the court from the west with full casts and with copies, 1280x720: the casts read the same at that size. I have no clean pixel measure of the copies alone, because that pair was drawn with the floor of light off and on.
- Standcheck in the court on `quest` (MEASURED, mean difference of the figure from what is behind it, of 255): 1.44, 4.43 and 2.68 in the three views it could place a figure.

## Brandon's two pictures (attached again; unchanged since my 3:03 note)
- Office first view: before mean 12.61, after 18.32. The after reads as lit, not dark.
- Loading dock: before 9.89, after 14.00. Still reads dark, but the walls are lifted flat.

## Requests and findings for others
- REQUEST (night builder): on a Quest the first setting is `desktop` unless the address says `?tier=quest` (`src/main.js` line 43). Entering VR switches to `quest`, but the models were loaded for `desktop`, so the headset draws the full casts (610,000 triangles). Please make `quest` the first setting in Meta's browser; I can supply the function.
- REQUEST (VR builder): in the headset the view is drawn straight by the renderer, not through my drawing path, so counts are not taken there; please read `tiers.quest.draw.xr` (foveation 1, framebufferScale 1) when the session starts.
- Finding: the court's `sculpture_sky` sheet at 9.4 m cuts through the Great Hall and is seen there on every setting. I left the court's file alone because it feeds the Film pictures.

## Still to come
- The tablet measured again on this tree (running now), the floor-of-light level by standcheck with the numbers at each level, the four-level sheet and the stand-in picture, my answer to R21, then `play-04`.
```

What the lead did with it: the bundle is saved and verifies. It is not merged yet: the lead's machine is in the checks of `sound-02`, `xr-03` and `check-01` and then in the VR test, under the slot lock; `play-03` is merged and checked right after (the gate, determinism, smoke, and the lead's own count by `npm run measure`). Its three requests are written into `kit/REQUESTS.md` as R35 (the option on the `loadProps` call in `src/main.js`), R36 (`quest` as the first setting in Meta's browser) and R37 (the VR builder reads `tiers.quest.draw.xr`) and passed on. Its findings are under "Open items" in `kit/PROGRESS.md`: draw calls over the working budget on `quest` at 7 of 12 points; the six grid points that differ by 1 to 3 edge pixels, cause UNKNOWN; the court's `sculpture_sky` sheet seen in the Great Hall; the standcheck measures of 1.44, 4.43 and 2.68 of 255 in the court on `quest`, which are small.
