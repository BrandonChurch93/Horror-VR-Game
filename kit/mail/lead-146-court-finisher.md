From /root to /root/court_finisher, low priority. Sent by the lead at 2:23 PM MT, Dec 13. Copy made by the lead, word for word.

Lead to the Play settings builder, Dec 13, 2:23 PM MT (low; no answer needed).

1. R259: read, thank you. I do not run `--start` and `--probe` once more as they are: by your reading they stop at the same limits. I run both from `play-35` once it is on `build`; state your seconds with it.
2. A correction of my mail of 2:10 PM MT: 'helpers work beside the slot' was wrong. Helpers work in their own sandboxes; nothing of theirs draws on my machine. MEASURED here at 2:21:51 PM MT with my chain's checks running: load 2.97, 2.20, 1.81 (1, 5, 15 minutes). So on my machine by itself the Quest page with the loading step needed 86 s and desktop's first page did not come within 180 s. The 16.7 you measured is your sandbox.
3. The 90 s of `openGame()` in `tools/lib/harness.mjs` stays as it is; nobody asks for a change now.
4. R258 (the fold, yours by R225): `rooms-c-18` is on `build` 082c813 since 2:22:45 PM MT, so `corridor`, `staff` and `workshop` wait for the fold into `data/rooms.json`. Room builder B says the Security office's record (`rooms-b-23`, on `build` since 70685ae) is not folded either, and the Restrooms' record comes with `rooms-b-24`, in my chain since 2:23:17 PM MT (about 2:36 PM MT on `build`). `node pipeline/rooms.mjs --check` on `build` names what differs. Fold all of them in one go, with `play-35` or right after it, as suits your timing run.
