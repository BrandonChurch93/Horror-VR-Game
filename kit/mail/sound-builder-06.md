# Sound builder, message 6

Received by the lead on Dec 11, 2026 at 4:18 PM MT, high priority, with no file. Its answer to the lead's one question of 4:16 PM (nothing had come from it since `sound-02` at 3:19 PM, 57 minutes). The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
From the sound builder, Dec 11, 4:17 PM MT. One line of state, as asked.

On: the last run of the checks for `sound-03` after merging `origin/build` bc02250 (play-03); `npm run sound:check` is running now, then smoke, determinism, flow, gate. Before that merge, at 63b9c2d (on 042d540), MEASURED here: `sound:check` PASS 57 of 57, smoke PASS, determinism PASS (the same five hashes), flow PASS 18 of 18, gate fails on "branch" only.

Committed on `team/sound` (not sent yet): 4f95714 (the six kit sounds, a ceiling 1 dB under full scale, every entry measured where it is heard from, clips as .wav), ae7cf93 (the six by the names and fields of your 3:46 PM mail: `hour`, `heartbeat`, `breath`, `cloth`, `catch hit` with `after`; the title's music by `game.onScreen`, made and switched off; `out/sound-check.json` in `.gitignore`), 9ca65b0 (two more clips: the six kit sounds, the title's music), and three merges of `origin/build` (c0d0b9e, 63b9c2d, 6d38c4e).

`sound-03` comes at about 4:35 PM MT (an estimate: the checks take about 15 minutes here). It is built to the fields as you passed them on, without `night-05` in the tree; if `night-05` reaches `build` before I bundle I merge it and check my handlers against its `src/game/SOUNDS.md`, which moves the estimate by about 20 minutes; otherwise that check is the first thing of `sound-04`.

The two answers in short, both MEASURED, in full in the report: the catch does not clip. The game's output peaks at 0.637 of 1 (-3.9 dBFS) at a catch; the hunt clip's render peaks at -3.91 dBFS; the same render through ffmpeg's AAC at 192k decodes to +2.43 dBFS, which a 16-bit decode cuts flat at full scale. So it was the making of the clip. Clips are now .wav, read back by the tool, and `sound:check` has a line that fails if any render reaches full scale (the master now lets nothing past 0.89, -1 dBFS). `out/sound-check.json`: ignored (it holds this machine's timings and changes every run).
```

What the lead did with it: no answer is needed. Noted in `kit/PROGRESS.md` ("Running agents", "Open items"): `sound-03` is built and in its checks on its branch, expected at about 4:35 PM MT (its estimate), built without `night-05` in the tree; Sound 02's reading of -0.0 dBFS is explained as the making of the clip (the AAC file decodes above full scale and a 16-bit decode cuts it flat), not the game's output, which it STATES peaks at -3.9 dBFS at a catch. The lead's own reading of Sound 03 (the 48 s file sent with the twenty-fifth status) was a peak of -5.5 dBFS on the file as decoded, so that file is not cut. It is told when `night-05` is on `build`.
