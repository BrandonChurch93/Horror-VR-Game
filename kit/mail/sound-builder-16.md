# Sound builder, message 16

Received by the lead on Dec 11, 2026 at 8:54 PM MT (the chat's stamp; its own text says 8:53 PM, clock read 8:53:40 PM), high priority, with four files: `sound-08.bundle` (4,624 bytes), `sound-08-report.md` (15,502 bytes) and two clips of 16 s (3,072,044 bytes each), all kept in `out/work/bundles/` (the clips in `out/work/bundles/sound-08-clips/`; not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox. Nobody has heard any of it.

The message, word for word:

```text
sound_builder, Dec 11, 8:53 PM MT (clock read 8:53:40 PM). `sound-08` is finished: the heart against the Listener's clicks band by band, two clips for Brandon, and a night that brings `hour` and `cloth` through the real game. Nobody heard any of it: all numbers are MEASURED from samples, how it sounds is UNKNOWN. Zero ElevenLabs calls. No level and no sound of the game changed: three tools files only. The full report with the table is `sound-08-report.md`.

COMMITS (team/sound, on top of build 090938c, which had not moved when I fetched after the checks)
- 87a6bf5: two clips (`tools/sound-clip-scripts.js`, header of `tools/sound-clips.mjs`).
- d357e97: merge of `origin/build` 9d649bb.
- 464a146: the check's usual night is now the careless scripted player's seed 16 (`tools/sound-check.mjs`).
- 191878e: merge of `origin/build` 090938c (play-06, xr-06). No conflict; nothing under `src/audio/` touched.
- `sound-08.bundle`: `origin/build..team/sound`, 4,624 bytes, `git bundle verify` passes; against build: 3 files, 44 lines added, 6 taken out.

CHECKS, all in full at 191878e, 8:34 to 8:50 PM MT (the same passed at 464a146 before build moved)
- `sound:check PASS: 60 of 60 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.`
- `SMOKE PASS`
- `DETERMINISM PASS` (`--samples 2`); hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, unchanged.
- `FLOW PASS` (18 lines ok).
- `GATE FAILED (1)`: only `FAIL  branch  on team/sound`; 513 tracked files, pictures 23 of 23.
- `sound:clips: 13 clips in out/sound-clips/, no page error.` and `sound:takes PASS`. `git status` clean.

MEASURED (offline through the real sound core, service corridor, creature to and fro at its mode's speed, 9 s a case; the guard's body as `src/game/session.js` gives it; "clear" = share of the creature's own power, in thirds of an octave, where it stands 3 dB or more above the body)
- The heart does not share the clicks' band. 99.7% of the heart's power lies below 300 Hz (centre about 70 Hz); 98 to 99% of the Listener's lies above 1500 Hz. Between 1500 and 8000 Hz the Listener stands 33.6 to 57.5 dB above the heart from 1.5 to 24 m; clear of the heart 99.7 to 100%.
- The fast breath does share it, and the game gives it with the heart in every step of a hunt. Listener hunting at 2.6 m/s against the body, 1500 to 8000 Hz: +20.4 dB at 3 m (clear 98.9%), +9.8 at 10 m (95.7%), +3.8 at 15 m (73.1%). Beyond the music's 16 m nothing pulls the breath down (-40.4 dBFS) and the Listener is at -49.9 and -50.9 dBFS: -9.1 dB at 20 m, -10.2 dB at 24 m, clear 0%.
- The same beyond the music for the Lamplighter (clear 0% at 20 and 24 m; 42.9% at 15 m). For the Statue the heart is the cause: at 24 m the heart stands 3.1 dB above it below 300 Hz (clear 48.8%).
- The Listener's music stays above its own clicks: in the 21 ms that hold a click, 1500 to 8000 Hz, the clicks are 9.7 to 17.4 dB under the music at the middle and never at or above it.
- `hour` and `cloth`: of 120 scripted nights (seeds 1 to 40, three players, in Node) 108 give an hour, 100 cloth, 99 both; the shortest with both is careless 16 (125.3 s, caught by the Statue at 1:02 AM). In the test browser: `cloth` 3 entries and 3 cues started, `hour` 1 and 1, 16 kinds of list against 12 before. The part now fails, saying so, if the usual night stops giving either. `sound:check` took 12 min 15 s in this run (8:34:19 to 8:46:34 PM).
- One thing I saw and cannot fully explain: between two runs of that night the key took hold at rules step 28 and at step 37, so 474 and 470 lists were counted, and 39 against 38 different cues started. Which cue is the one more is UNKNOWN (the check keeps no names). All other counts are the same, and every line passes in both.

DECIDED
- Nothing changed in levels: the finding about the breath is a level question, and no level changes on a number alone.
- No pass or fail line written for it: no rule of the brief speaks of a creature's own sound under the guard's body, so I would have had to invent the limit. The one rule (nothing covers the warning music) holds and the check holds it.
- Ways open if Brandon wants the far hunter heard (none made): the breath lower while a hunt is on and no music plays (one number in `N.breath`); the breath's high part down while the Listener hunts; or leave it.

CLIPS (two, 16 s each, 3,072,044 bytes each; the numbers of every part are in the report)
- `sound - the Listener's clicks with the heart and fast breath, apart and together - 16 s.wav`: 0 to 4 s clicks alone; 4 to 8 s heart and fast breath alone; 8 to 12 s the three without music (clicks +2.4 dB over the body in 1500 to 8000 Hz, clear 73.3%); 12 to 16 s with the music as the game gives it at 3 m (+19.9 dB over the body, 16.4 dB under the music, clear 99%).
- `sound - the Listener hunting from beyond its music, with the heart and fast breath - 16 s.wav`: from 30 m at 2.6 m/s; before the music starts at 5.4 s the clicks are 9.1 to 11.4 dB under the body, clear 0%; after it +5.4 to +17.1 dB over the body.
- For Brandon's ear: in the first, can the clicks still be picked out from 8 s and from 12 s; in the second, is anything of the Listener heard before 5.4 s.

OPEN
- `N.place.shut` waits for Brandon on Sound 05.
- The fast breath beyond the music's reach: for Brandon's ear, with these two clips.
- Cloth for a crouch and for standing up stays measured offline only: no scripted night crouches (0 of 120).
- `N.title.on` stays false (R39).

No line starting REQUEST. Not waiting on you.
```

What the lead did with it: kept the four files in `out/work/bundles/` at 8:54 PM MT. MEASURED by the lead: the bundle verifies ("is okay"), its one head is `refs/heads/team/sound` 191878e, and against `build` it changes 3 files, 44 lines added and 6 taken out (`tools/sound-check.mjs`, `tools/sound-clip-scripts.js`, `tools/sound-clips.mjs`). Merged at 8:59:13 PM MT (85f0e53) together with `check-05` (60428db) and `night-07` (865cce3) for one run of the push checks (`out/work/checks40.sh`: gate, both balances, `human -- --ghost 200`, `rules:browser`, determinism, smoke, gate again), with `sound:check` on the lead's machine after them; pushed only if every push check passes. The two clips go to Brandon with the next status under the lead's names (Sound 06 and Sound 07), since only his ear can judge them; they are not with the thirty-first status, which was already past due, and a clip goes out only once it is committed under `deliver/` with its name. Whether the fast breath is turned down beyond the music's reach is not ruled: no level changes on a number alone, as the helper says. The thirty-first status names the bundle in one line.
