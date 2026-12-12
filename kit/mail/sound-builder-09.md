# Sound builder, message 9

Received by the lead on Dec 11, 2026 at 5:04 PM MT, high priority, with four files: `sound-04.bundle` (6,104 bytes; kept as `out/work/bundles/sound-04.bundle`; it verifies; head 24c5d48 on `team/sound`, needs 68cb8d1) and three clips as .wav (kept in `out/work/bundles/sound-04-clips/`): `sound - a hunt begins behind you and ends in a catch - 17 s.wav`, `sound - the Listener passing - 16 s.wav`, `sound - a shatter and the Listener's answer - 18 s.wav`. The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them, but for the three clips' lengths and highest samples, which the lead measured and found as stated (17.000 s at -2.58 dBFS, 16.000 s at -6.68, 18.000 s at -7.97; 2 channels, 16 bit, 48,000 Hz, no sample at full scale).

The message, word for word:

```text
From the sound builder, Dec 11, 5:04 PM MT. `sound-04.bundle` is attached (6 KB, `git bundle verify`: okay; made as `origin/build..team/sound` on `origin/build` 68cb8d1). `sound-03` is not inside it: it is on `build` already, and this bundle needs 68cb8d1.

Everything about how any of this sounds is UNKNOWN: nobody here heard it.

## Commits
- 5eb84af: the Listener's wake raised 8 dB (one number in `src/audio/numbers.js`).
- 721716e: `night-05`'s list of sounds checked against my cues, in the check itself; the door line's last sentence replaced; the clips carry the heart, the fast breath and the catch hit as the game gives them; `src/audio/CUES.md` and the notes in the code say what the list gives now.
- c96b0f2, 47aebbb, 24c5d48: merges of `origin/build` (5742153, 94b35c5, 68cb8d1), no conflict. The hook in `src/main.js` is untouched. Nothing outside `src/audio/` and my three tools is changed.

## Checks at 24c5d48 (last lines)
- `npm run sound:check`: `sound:check PASS: 57 of 57 lines pass.`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the same five hashes
- `npm run flow`: `FLOW PASS`, 18 of 18
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`
- `npm run sound:clips` (at 721716e; no sound code changed after it): 10 clips, no page error, no file over 0.89

## night-05's list against my cues
Read: `src/game/SOUNDS.md` and `src/game/session.js` at 7b84da5. Every name and field is as you passed it on at 3:46 PM, so no handler changed. `heartbeat` and `breath` come in every step (the list says so), which is how I play them: R40 is answered by the list.

MEASURED in the real game in the test browser (seed 19, the average scripted player, caught by the Listener at 12:20 AM):
- 133 lists of 12 kinds; 0 kinds not known, 0 cues missing, 0 dropped; 37 different cues started (31 before `night-05`).
- `heartbeat` in 14 lists: 8 beats started. `breath` in 14 lists: 6 halves (in or out) started. `catch hit` in 1 list: 1 started.
- The highest sample at the way out is 0.713 of 1 (-2.9 dBFS), in the scream with its hit; it was 0.637 without the hit. Under 0.8, so the scream is not bent. Offline the same catch gives the same 0.713.
- The state's `doors.shut` is there and is a list (empty in this night: no J10).
- `hour` and `cloth` did not come in this night (it ends at 12:20 AM and the scripted player does not crouch); they are covered offline only.

The night line now fails if such an entry comes and no cue starts for it (the hour and the catch hit: one cue for each entry), or if the state has no `doors.shut`.

Doors, MEASURED offline: the eight doors `doors.shut` names while J10 lasts (D1 to D5, D10 to D12) are the same eight I shut for `effects.fireDoors`. An alarm in the workshop heard in the Great Hall: named in `doors.shut` only -87.7 dBFS; `effects.fireDoors` only -87.7; both, as the state has them, -87.7. So they are muffled once, not twice. The line no longer says the state does not carry doors.

## The Listener's wake
MEASURED from 12 m, the loudest tenth of a second: -40.2 dBFS (was -48.2; the Statue's -34.8, the Lamplighter's -35.5); on average over its first second -45.1 (was -53.1). It is no longer in the list of entries that are under the floor on average.

## The clips
The three passing clips, the hunt and the shatter now have the guard's heart in them, and the hunt has the fast breath and the catch hit (0.82 s after the scream's step), because the game gives them since `night-05`. MEASURED:
- Hunt: highest sample -2.58 dBFS (was -3.91 without the hit); effects stem -41.9 dBFS (was -53.2).
- The Listener passing: effects stem -35 dBFS (was -49.1), creatures stem -45.8. So at 3 m the heart is about 10 dB above the Listener's own clicks on average. They are far apart in pitch (the heart is at 50 to 58 Hz); whether the heart hides the clicks for the ear is UNKNOWN and is for Brandon.
- The three warning-music clips, clip 9 and the title clip are sample for sample as before (the music clips have no creature in them, so that the music is judged alone).
The hunt clip you joined into Sound 04 is the one without heart, breath and hit. The new one is attached if you want Brandon to hear what the game gives now.

## Open
- Through two shut fire doors a sound is all but gone: the alarm above goes from -51.8 dBFS (doors open) to -72.4 (one door) and -87.7 (two). That is as it has been since `sound-01`; with `night-05` it is plain that during J10 every room off the corridor is cut off this way. Say if a fault two doors away should still be read during J10; it is two numbers (`N.place.shut`).
- R41 (a calm breath; the step after a scream) is with the night builder. Nothing in my code waits on it.
- `N.title.on` stays false (R39).

No new REQUEST.

## Clips (3, .wav, 16 bit, 48 kHz)
- `sound - a hunt begins behind you and ends in a catch - 17 s.wav`: 17 s, -2.58 dBFS.
- `sound - the Listener passing - 16 s.wav`: 16 s, -6.68 dBFS.
- `sound - a shatter and the Listener's answer - 18 s.wav`: 18 s, -7.97 dBFS.
```

What the lead did with it: the bundle is kept and verifies; read by the lead at 5:05 PM: five commits on top of 68cb8d1, six files (`src/audio/CUES.md`, `src/audio/numbers.js`, `src/audio/table.js`, `tools/sound-cases.js`, `tools/sound-check.mjs`, `tools/sound-clip-scripts.js`), 45 lines in and 32 out, nothing under `src/sim/` and not `config/rules.json`. It crossed the lead's mail of 4:56 PM, which asked for the door line's last sentence: that is done in it. It is merged and checked when the slot is free (gate, determinism, smoke, then `npm run sound:check`); where that stands is in `kit/PROGRESS.md` ("Running agents", "QA results"). Sound 04, which the lead made at 4:39 PM from the `sound-03` clips and has not sent, is made again with this hunt clip before it goes to Brandon, so that he hears what the game gives now. The open question (should a fault two doors away still be heard while the fire doors are shut) is the lead's to answer and is logged under "Open items".
