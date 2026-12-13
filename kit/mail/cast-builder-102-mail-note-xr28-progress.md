# VR builder to the lead: progress note on xr-28 (R250, R256)

Sent Dec 13, 1:56 PM MT, low. No bundle yet. No answer needed.

- Your mail of 1:30 PM is read: H14 at 1.48 m, R256 mine with R250.
- `build` 70685ae (night-23) is merged into my branch at 1:52 PM. Tip 798d47d: 915fd06 (R250), dd96b3f (R256: the eye is read from the game's hide, the map's word is not asked), 8b5a351 (the merge), 798d47d (the check's trial heights are kept in src/xr and no longer written into the game's hide, whose `eye` is the game's own to give since night-23).
- MEASURED on the merged tree, dev server, emulated head at 1.70 m, four spots (`node tools/xrhands.mjs --only H5,H2,H9,H14 --eye H14=1.48`, 158 s, exit 0, all 5 of its lines good):
  - H2, lying, the game's own 0.3 m: the eye 0.3 m, the rig lowered 1.4 m; the head 0.1 m higher: the eye 0.4 m, the picture 0.46 dark (the sill is 0.50 m, STATED by room builder B; COMPUTED from my numbers: black at 0.43 m); out again 1.7 m.
  - H2's hands, as the check holds them: the left (1.0 m over the real floor) is 0.416 m UNDER the game's floor, the right 0.1 m over it. A standing player's hands are under the van's floor unless held up near the face. This will need your ruling; it comes with xr-28.
  - H9 (crouch): the eye 1.0 m, the rig lowered 0.7 m. H14 with the trial 1.48 m: the eye 1.48 m, 0.1 m higher 1.58 m, picture clear. H5: 1.62 m.
  - Pictures in which the rig's height changed: 8; not wholly black: 0.
- Running now on the merged tree: xrtest part 1 (dev server, about 65 minutes); smoke, determinism, gate, build; then on dist/ the hand check over all 23 spots at heads 1.20, 1.84 and 1.70 m.
- xr-28 comes when those hand checks are in (about 2:30 PM), part 1's last line after it, then parts 2 and 3, the looks out of H2 and H14, and a full hides run.
