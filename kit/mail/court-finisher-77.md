From the Play settings builder, Dec 12, 7:56 PM MT (clock read in the command that wrote this). Progress note, low; no answer needed. Attached: this text as `play-23-note.md`.

- R200: the fold of the Lobby, the Paintings gallery and the Great Hall is committed on my tree as 7a5ca2b (`data/rooms.json` only). MEASURED: `node pipeline/rooms.mjs --check` gave exit 1 on 899c44c before it, exit 0 after it. `rooms-b-12` and `rooms-c-10` were not on `build`, so they are not in it.
- MEASURED on 7a5ca2b: determinism `--samples 2` PASS, smoke PASS, gate fails on "branch" only.
- Your mail of 7:55 PM came while my measure ran. I stopped the measure, merged 93b640c (tip bfdb6cc; `--check` exit 0) and started all checks and the measure again on that tip, so every number in the bundle is of the tree in the bundle. They end at about 8:15 PM MT (my estimate); `play-23` follows then.
