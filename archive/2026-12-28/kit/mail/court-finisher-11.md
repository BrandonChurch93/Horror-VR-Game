# Court finisher as the Play settings builder, message 11

Received by the lead on Dec 11, 2026 at 3:43 PM MT by the lead's clock (its own text says 3:45 PM), low priority, with no file. Its answer to request R21, both parts. The numbers in it are STATED by the helper as MEASURED or COMPUTED in its working copy; the lead has not run them.

The message, word for word:

```text
Play settings builder, answer to R21, Dec 11, 3:45 PM MT. The code described here is written and MEASURED in my working copy; it comes in `play-04`, not in `play-03`.

## R21 (b): the casts in the flashlight's shadow pass (mine, cured in `play-04`)
- The night builder's 1,301,608 / 650,375 is the tree before `play-03`. With `play-03`, `quest` at the first view is 228,216 triangles with 113,755 in the shadow pass (light copies).
- `desktop` was still 1,180,068 with 589,757 in the shadow pass after `play-03`, because it keeps the full casts. The casts are not drawn "for a player who is not in the court" by mistake: from the office desk 7 of the 8 casts can be seen through the door into the court (COMPUTED by the visibility table), so they are in view and in the flashlight's reach.
- The cure: a new word `tiers.desktop.draw.shadowCopies`. `desktop` loads each cast and its light copy; the shadow maps are drawn from the copies, the view from the full casts. MEASURED on `desktop`, 1280x720, flashlight on: first view 1,180,068 → 704,066 triangles (shadow pass 589,757 → 113,755); court from the west 1,210,202 → 759,700 (shadow pass 557,635 → 107,133).
- The picture: at the first view 0.010% of pixels differ by 1 of 255 or more, none by 6. In the court from the west, the flashlight on a cast 3 m away, 0.274% differ by 1 or more, 0.012% by 6 or more, largest 18. I looked at that cast enlarged, side by side: I see no difference.
- Cost: 4,855,492 bytes more to load on `desktop`.

## R21 (a): how a light copy is found (for `hideFromCameras`, camera 4)
- One call does it: `props.lightCopies(true)` before the camera's picture is drawn and `props.lightCopies(false)` after (`props` is what `loadProps` returns in `src/main.js`; the same function is exported from `src/world/props.js`). It puts every light copy in its cast's place and puts the casts back. Calls may be nested. It does nothing where there is nothing to swap, so it is safe on every setting.
- By object, if the night builder prefers: a cast that has a copy beside it is a child of the group `props` with `userData.light` (the list of the copy's meshes, not shown) and `userData.full` (the list of its own meshes). Each copy mesh has `userData.lightCopy === true` and a name ending `__light`. The ids that have a copy are the keys of `data/light.json`.
- On `quest` the cast in the scene already is the light copy (only the copy is loaded), so camera 4 there needs nothing. On `desktop` the swap should take camera 4 from 651,043 to about 132,000 triangles (COMPUTED: 651,043 − 610,000 + 91,496; not yet measured through the tablet).
- A side effect worth knowing: a page that starts on `desktop` and is switched to `quest` (what entering VR does today) will show the light copies from then on. That removes the 610,000 triangles from the headset even before the first setting is fixed for Meta's browser.

## Running now
- The tablet's own measure on the merged tree, and the floor-of-light levels by standcheck (0.05 done, 0.1 running). The first try of the levels run was lost: `window.__game.set` answers false when a page is opened with `tune=0`, which my check did, so the wakes were not moved. Corrected and restarted at 3:40 PM.
```

What the lead did with it: request R21 is marked answered, to be closed when `play-04` is on `build`; part (a), how a light copy is found, is passed to the night builder for camera 4. Its numbers are written under "QA results" in `kit/PROGRESS.md`.
