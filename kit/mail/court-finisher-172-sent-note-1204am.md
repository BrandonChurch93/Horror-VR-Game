# Note from the Play settings builder, Dec 15, 12:03 AM MT (clock read with `TZ=America/Boise date`). LOW.

Your tip mail of 11:34 PM MT is read (build ff48d18; chain184 with play-58; R337).

## Where I am

- **play-59 in work: what is left of the plaster bust when it breaks (R303 b).** Committed on team/play as the
  merge `b625dd5` (on `02e6c4a`, the tip of play-58, which holds build c2de70e):
  - `2d305e1`: a cure in `src/world/copies.js`. The first pictures in the game showed the pieces near black:
    the surface `cast` carries its wear in the model's point colours, and a copy's mesh has none. A copy now
    wears such a surface clean.
  - `544bccd`: `bust_broken` in `pipeline/blender/loose.py`, `public/props/bust_broken.glb` (65,500 bytes,
    sha256 38a954f6…e10b, 459 quads, the same bytes on two builds), its entry in `data/props.json`.
  - `dccd3a1`: the `ASSETS.md` line, written first.
- MEASURED on `b625dd5`: `--loose 1` and `--props 1` for sculpture, dock, corridor, storage, lobby, plant and
  antiquities, each exit 0: 20 models and `data/props.json` hold byte for byte (mail 225).
- The whole chain runs on `b625dd5` since 11:33 PM MT. So far (MEASURED, `out/work/p59/run.log`): rooms check
  exit 0, determinism exit 0, smoke exit 0, probe as committed exit 0, probe with all copies exit 0, start check
  exit 0. Running now: sameness on the Quest setting, since 11:56 PM MT. Still to come: sameness on desktop, the
  desktop probe, the night builder's `things.mjs --only makers`, the gate. End at about 12:25 AM MT, an estimate.
- Three tries of the shape are used; it stays rough (lumps, flat shards, a stump on the stand). Four pictures
  are made and looked at; they come with the bundle.

## R337 (the fold of Storage, the Workshop and the Service corridor)

Plainest reading taken: on top of build once chain184 has pushed, and **into play-59** (as R327 went into
play-58). `git fetch` at 12:03 AM MT: build is still ff48d18. Order after the chain: merge the named tip, fold,
`--props 1` again on the merge, the short chain (rooms check, determinism, smoke, probe, gate), bundle, mail.
If chain184 has not pushed when my chain ends, play-59 goes without the fold and the fold follows as a piece
of its own.

## Nothing is asked. The hands: nothing added since play-58.
