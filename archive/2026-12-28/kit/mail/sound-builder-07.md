# Sound builder, message 7

Received by the lead on Dec 11, 2026 at 4:24 PM MT by the lead's clock (its own text says 4:25 PM), high priority, with four files: `sound-03.bundle` (kept as `out/work/bundles/sound-03.bundle`) and three clips as .wav (kept in `out/work/bundles/sound-03-clips/`): `sound - a hunt begins behind you and ends in a catch - 17 s.wav`, `sound - the hour chime, the heart, breath and cloth, and a catch with its hit - 18 s.wav`, `sound - the title music, ready and switched off in the game - 16 s.wav`. The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
From the sound builder, Dec 11, 4:25 PM MT. `sound-03.bundle` is attached (26 KB, `git bundle verify`: okay; made as `origin/build..team/sound` on `origin/build` bc02250; it needs 6dfd2de, the head of `sound-02`, which is on `build`).

Everything about how any of this sounds is UNKNOWN: nobody here heard it. `night-05` is not on `build`, so the six kit sounds are built to the names and fields of your 3:46 PM mail (STATED), not to its `src/game/SOUNDS.md`.

## Commits
- 4f95714: the six kit sounds as stand-ins (heart, breath, cloth, hour chime, catch hit, title music; the bank is 216 cues); a door the state names in `doors.shut` muffles; the master bends above 0.8 and lets nothing past 0.89 (-1 dBFS); new check parts (the six, "can be read", "never reaches full scale"); clips written as .wav and read back.
- ae7cf93: the six by the list's own names and fields (`hour`, `heartbeat` with `near` and `hunted`, `breath` with `how`, `cloth` with `why`, `catch hit` with `after`); the hit's level lowered so that scream and hit together do not bend the master; the title's music follows `game.onScreen`; `.gitignore` gains `out/sound-check.json` and `out/sound-clips/`.
- 9ca65b0: two more clips (the six kit sounds; the title's music).
- c0d0b9e, 63b9c2d, 6d38c4e: merges of `origin/build` (fa9ff1f, 042d540, bc02250), no conflict. The hook in `src/main.js` is untouched.

Not mine and changed in my branch, as you allowed: `.gitignore` (two lines). No `package.json` or `tools/lib/` change.

## Checks at 6d38c4e (last lines)
- `npm run sound:check`: `sound:check PASS: 57 of 57 lines pass.` (about 9 minutes on 4 cores, read to the minute)
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (the same as at `sound-02`)
- `npm run flow`: `FLOW PASS`, 18 of 18
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`
- `npm run sound:clips` (at 9ca65b0, before the last merge, which changed nothing of mine): 10 clips, no page error, no file over 0.89

## Your question: does the catch clip? No. It was the making of the clip. All MEASURED
- The game's own output at a catch: 0.637 of 1 (-3.9 dBFS), read at the way out in the real night in the test browser (seed 19, caught by the Listener at 12:20 AM). Offline, a busy night with a scream: 0.637, and the sum before the master is the same 0.637, so the scream is not bent.
- The hunt clip's render: -3.91 dBFS. The same render through ffmpeg's AAC at 192k, decoded to floating point: +2.43 dBFS (1.32 of 1), which a 16-bit decode cuts flat at full scale: your -0.0. At 256k: +0.53; at 320k: -0.73. Measured again today on the new .wav.
- The other seven .m4a of `sound-02` decoded within about 0.2 dB of their renders (this one number is from my notes of 3:35 PM, not measured again; your -7.7, -6.1, -5.5 for the three musics agree with the renders' -7.8, -6.1, -5.7).
- Cures: (1) clips are .wav, 16 bits, 48 kHz, about 3 MB each; the tool reads each file back and fails if its highest sample is not the render's own or is over 0.89. The hunt clip reads -3.91 dBFS as a file. (2) The master is straight up to 0.8 and bends above it towards 0.89 (-1 dBFS), which it never reaches; a pile-up that would reach 0.96 comes out at 0.885. (3) New lines in `sound:check`: "the output never reaches full scale" (1028 renders of the check, highest 0.885, in the pile-up); the pile-up "stays 1 dB under full scale"; the real night must stay under 0.8; the catch must stay under 0.8 before the master, so a scream is never bent.
- The scream is the loudest thing: in a chase to the catch the highest sample before the catch is 0.415 to 0.517, the scream 0.637. With the catch hit landing inside the scream the two together reach 0.743 (Statue, hit 0.82 s in), 0.755 (Lamplighter, 0.4 s), 0.713 (Listener, 0.4 s): -2.4 to -2.9 dBFS, under 0.8, not bent. For that the hit's level in the table is -16 dB (its own peak -16.9 dBFS; the scream's is -3 dB); at -8 dB the sum before the master reached 0.955 and was bent.
- STATED, for the night builder: a step with sounds right after a scream is taken as a new night and plays on top of the scream. The catch hit in the scream's own step is right.

## The six kit sounds (MEASURED offline, through the real core)
- Heart, beats in 8 s: `near` 0: 9; 0.5: 15; 1: 21; `near` 0.2 with `hunted`: 16 (never calmer than 0.6); with no field it goes by the warning music (a creature at the feet: 20). Level -41.2 to -31.7 dBFS; under the Statue's music -39.6, because the effects give up the low range there so that the music is not covered.
- Breath: `how` `fast`: 13 halves (in or out) in 8 s at -41 dBFS. `held`: one breath in, then nothing while it lasts. Cloth: one rustle for each `cloth` entry (`crouch`, `stand`, `hide`, `out`).
- Hour: one stroke for `hour`, -23.7 dBFS in both ears, the same in the Great Hall and the loading dock (not placed).
- Catch hit: lands `after` seconds into the step (820 ms and 400 ms asked and measured), at half its peak 0.6 ms later; the same samples whether it stands before or after the scream in the list.
- Title music: holds about -29 dBFS in the music stem and is gone 3 s after it is let go. In the test browser with a stand-in game: as shipped it does not start; switched on it plays at the title and is let go at the night's first step, by `game.onScreen` and, in a game without it, by `game.phase`. It is OFF (`N.title.on` false in `src/audio/numbers.js`).
- Doors: an alarm in the workshop, doors open: -51.8 dBFS; with `doors.shut` naming the door on the way: -72.4; both doors: -87.7; a door not on the way: no change. The names D1 to D12 of `night-05` are not tested against the real state yet.
- Warning music with the hardest heart, hard breath and cloth added to everything else: still at least 13.2 dB above at 8 m, 4.5 dB at the edge of its reach. The check line passes.

## Item 5: can every sound be read? (MEASURED, a new check line, 233 entries)
- Each entry is measured where it is meant to be heard from: at the ear; at arm's reach 1.3 m; a throw 8.3 m; a room 12 m; a creature at the music's reach 16 m (or the far end of its room), the ear facing it. The floor is -50 dBFS in the loudest tenth of a second. None is under it, and the list of "meant to be quiet" is empty.
- Quietest: "wake, listener" -48.2 (12 m); "cloth, sneak" -46.8; "creature, listener, patrol" -46.4 (16 m); "steps, sneak, stone" -45.9; at the hands "fixing, J11" -41.3 and "fixing, J2" -41.1.
- "fixing, J2" at -59 was a fault of my measuring, not of the cue: it was the first quarter second only, while the loop fades in, 2.1 m off and not facing it.
- Over the floor at their loudest but under it on average, so they may still be hard to read: the Listener's own sounds at 16 m (-53 to -54.7; they are sparse clicks); "wake, listener" -53.1, which is 8 dB under the other two wakes and not tuned; "steps, sneak, stone" -51.9, "cloth, sneak" -54.5, "breath, held" -52, "cloth, crouch" and "stand" -50.4 (the quiet pace is meant to be quiet). Whether the ear reads the Listener at 16 m is for Brandon.

## Decided, and why
- `out/sound-check.json`: ignored, not committed. It holds this machine's timings and changes on every run.
- Clips as .wav only, because AAC changed the peak by 6 dB.
- `breath` `held` is one breath in and silence; `hunted` keeps the heart at 0.6 or more; `hour` is one stroke whatever the hour. All three are my choices; say if you want another.
- The warning loops stay 8 s, by your word.

## Open
- `night-05` against my handlers: not checked, it is not on `build`. First thing of `sound-04`.
- The eight earlier clips have no heart, breath or catch hit in them: they are what `build` gives today. Clip 9 shows the six with values I set, not a night.
- "wake, listener" is 8 dB under the other wakes; I have not changed it.
- The check's door line still says the state does not carry `doors` (true on `build` today).

REQUEST: (the lead) say when `N.title.on` goes to true; the clip is there to judge it by.
REQUEST: (the night builder) say whether `heartbeat` and `breath` come in every step or once at a change. I play them as every step: a step without the entry stops them.
REQUEST: (the night builder) nothing asks for a calm breath (`breath.calm.*` is made and never played). Say whether one is wanted.

## Clips (3, .wav)
- `sound - a hunt begins behind you and ends in a catch - 17 s.wav`: the same clip as Sound 02, as a file that does not clip (-3.91 dBFS).
- `sound - the hour chime, the heart, breath and cloth, and a catch with its hit - 18 s.wav`: highest sample -2.44 dBFS.
- `sound - the title music, ready and switched off in the game - 16 s.wav`: -17.42 dBFS.
```

What the lead did with it: the bundle is kept and verifies; it is not merged yet: the slot is held by the lead's VR test and scripted night on `night-05`, and `sound-03` is merged and checked behind them (gate, determinism, smoke, and `npm run sound:check`). Its three `REQUEST:` lines are R39 (the lead: when the title's music is switched on), R40 and R41 (the night builder) in `kit/REQUESTS.md`. The three clips are not sent with the twenty-fifth status (four files a status); the lead reads each file's length and peak, and they go to Brandon with the next status. Noted in `kit/PROGRESS.md` ("Running agents", "QA results", "Open items").
