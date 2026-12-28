# Horror VR Game: sound-11, from the sound builder

Written Dec 12, 2026, 1:37 AM MT. Nothing here was heard by anyone: every number is MEASURED from samples, or read from a check's output, and how any of it sounds is UNKNOWN until Brandon listens. Zero ElevenLabs calls, nothing bought, no key read, nothing fetched, no sound file committed. No level, no stand-in and no sample of the game is changed.

## What this step does

Your word of 11:58 PM, point 2: the tool that turns bought takes into kept takes. `npm run sound:keep -- <file>` reads a sound file that is already on the disk (anything ffmpeg reads), brings it to 48000 Hz, cuts a strip into its single sounds, names each by its cue in `src/audio/kept/`, reads each back through the bank as the game will read it, and writes a recipe beside it. It calls nothing and reads no key. It is for the day Brandon has given a number and a call has been made by whoever is allowed to make it; until then it has only its own check to run on.

## Commits (team/sound)

- 0b34032: `tools/sound-keep.mjs` (new, 253 lines), `package.json` (one script line, `"sound:keep": "node tools/sound-keep.mjs"`: yours to read at the merge, as the brief says), `src/audio/kept/README.md` (how to use it, 16 lines).
- 3833201: merge of `origin/build` a414bb1 (your 1:10 AM mail: `sound-10`, `play-09`, `check-10`; it changes `src/main.js`, `src/world/rooms.js`, `config/` and `data/`). Every check below ran on this tree.
- 5fe334f: merge of `origin/build` daec6b8 (records only: `kit/` and `deliver/`, no other file). Gate and `sound:takes` run again on it; nothing else, by your standing rule.
- Bundle `sound-11.bundle`: `origin/build..team/sound`, on top of `origin/build` daec6b8 (fetched again at 1:36 AM MT: still daec6b8). MEASURED: 12,703 bytes, `git bundle verify` okay; 3 files changed against `origin/build`, 270 lines added, none taken away (`package.json` 1, `src/audio/kept/README.md` 16, `tools/sound-keep.mjs` 253). `sound-10` is on `build` already, so the bundle holds this step alone: 0b34032 and the two merges.

## Checks

All run in full at 3833201, from 1:14:49 AM to about 1:36 AM MT, one after the other on one machine (and once before, in full, at 0b34032 on the tree before the merge, 12:53 to 1:14 AM: the same results). Last lines, MEASURED:

- `npm run sound:keep -- --self`: `sound:keep PASS: 7 of 7 lines pass. Nothing was written into the repo, nothing was called, nothing here was heard by anyone.` (2.4 s.)
- `npm run sound:check`: `sound:check PASS: 71 of 71 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.` (1,009 s; 1,012 s at 0b34032; 1,008 s at `sound-10`.)
- `npm run smoke`: `SMOKE PASS`.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the five pictures f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, the same as at `sound-10`.
- `npm run flow`: `FLOW PASS`.
- `npm run gate` (at 5fe334f): `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`; `PASS  approved pictures  23 of 23 hashes match`, `PASS  file sizes  678 tracked files, none over 50 MB`, `PASS  no keys or handles in the repo`.
- `npm run sound:clips`: `sound:clips: 13 clips in out/sound-clips/, no page error.` (None sent.)
- `npm run sound:takes` (at 5fe334f): `sound:takes PASS`.
- On the new tree (`play-09` and `check-10` changed the page and the rooms): the three nights of the check still end as picked (the Statue, seed 16; the Lamplighter, seed 14; the Listener, seed 19). The part `twin` of `sound-10` passed at its first take (the tape at -37.5 dBFS, what is left against the offline sound at -159.6 dBFS, 0 steps late, 16 echo nodes made and none after); in the slowed night 0 steps were still at work when their time came (1 at `sound-10`).

## How it is used

- `npm run sound:keep -- strip.mp3`: lists the single sounds found in the file (where each starts and ends, its length, its highest sample) and writes nothing.
- `npm run sound:keep -- strip.mp3 --cues knock.N9,-,knock.N3+knock.N5`: the file is a strip; its sounds, in order, become these cues. `-` leaves one out; `a+b` gives one sound to two cues. If the count of names is not the count of sounds found, nothing is written and the tool says both counts.
- `npm run sound:keep -- one.mp3 --cue hour.chime`: the whole file becomes this cue; `--from 1.2 --to 2.7` (seconds) takes a part of it.
- For a loop (`CUES.md` says which cues loop): no fade is put on it; `--cross 0.3` lays the last 0.3 s under the first, the one going as the other comes, so that its end meets its start.
- What counts as silence and how a cut is made can be set: `--quiet 40` (dB under the file's highest sample), `--gap 0.15` (s of silence that part two sounds), `--ring 60` (dB down to which a sound's ringing on is kept), `--lead 0.005`, `--tail 0.05`, `--fade 0.003,0.03`. The numbers shown are the ones in force when none is given.
- `--dry` says what would be written and writes nothing; `--out <folder>` writes elsewhere; `--take <id>` names the planned take of `src/audio/takes.js` for the recipe (found by the cue if not given).

What it writes for each cue:

- `<cue>.wav`: 48000 Hz, 16 bits, one or two channels, brought to a highest sample of 0.891 (the bank sets the cue's level from `N.level`, so the file's own loudness changes nothing; this only uses the 16 bits).
- `<cue>.recipe.md`: the input's name, size and SHA-256, the exact ffmpeg command and the tool's own command, what was cut (from, to, fades or the crossing), what was MEASURED (length beside the stand-in's, channels, highest sample, for a loop the jump where its end meets its start), the planned take's exact prompt from `src/audio/takes.js`, and a line that how it sounds is UNKNOWN. The ledger line of the call is yours; the recipe says so.

What it refuses, with the reason, writing nothing: a name that is no cue; an echo (made in code, not a cue); a silent file; a file with no sound in it; a count of names that is not the count of sounds; anything the bank itself would refuse; a file over `repo.maxFileMb` of `config/showcase.json`.

## MEASURED: the tool's own check

`npm run sound:keep -- --self` makes a strip of three stand-ins with silence between, turns it into an `.mp3` at 44100 Hz with ffmpeg, cuts and names it again into a folder of the system's own (nothing into the repo), and reads the result back.

MEASURED, 7 of 7 lines PASS in 2.4 s:

- The strip of three sounds, given as an `.mp3` at 44100 Hz, is cut where the sounds lie: `knock.N9` found from 0.995 s (laid at 1 s), `hand.flashlight.on` from 2.745 s (laid at 2.75 s), `knock.N3` from 3.455 s (laid at 3.47 s). Each start lies 0.005 to 0.015 s ahead of where the sound was laid (0.005 s is `--lead`; the tool listens in hundredths of a second).
- What is cut off the ends: `knock.N9` is kept 0.375 s long (laid 1.15 s long, of which the end is nothing at all) and `hand.flashlight.on` 0.105 s (laid 0.12 s), nothing lost; `knock.N3` is kept 1.475 s long of 2.4 s laid, and what is cut off its end is 64.5 dB under its highest sample. So a long ringing on is cut where it has fallen 60 dB (`--ring 60`); a larger `--ring` keeps more of it. Whether the cut can be heard: UNKNOWN.
- Each is written as a 48000 Hz, 16-bit `.wav` named by its cue with its highest sample at 0.891, and the bank takes each.
- What was cut is the sound that was laid there: alike to 1, 1 and 0.986 (1 is the same; the `.mp3` loses a little).
- Each has its recipe beside it, 36 lines.
- A span given by hand becomes one sound under two names (`knock.N5`, `knock.N13`: 1.205 s each, taken).
- A loop whose end does not meet its start (the hall's room tone with its first 0.37 s cut off): as it is, the sample jumps by 0.0560 where end meets start, and the largest jump between two samples anywhere in it is 0.0209; with its ends crossed over 0.3 s the jump there is 0.0026, and the loop is 5.33 s long for 5.63 s.
- Refused with the reason, nothing written: a name that is no cue, an echo, a silent file, a file that is no sound, two names for three sounds.

## Decided, and why

- The tool lives in `tools/` and not in the game: nothing of it is shipped to the browser, and the bank's own reading of a `.wav` (`src/audio/wav.js`, `bank.keep`) is the one piece both share, so a file the tool leaves is a file the game takes.
- ffmpeg does the decoding and nothing else; the cutting, the fades and the crossing are the tool's own, so that the recipe can say exactly what was done to which sample.
- A strip is cut only when the count of names is the count of sounds found: a wrong guess would put a sound under another cue's name, and nobody here could hear it.
- The file is brought to a highest sample of 0.891 and not left as bought: the bank brings every take to the stand-in's measure anyway, and a quiet file would waste its 16 bits.
- A loop is never faded; its ends are crossed over only when asked (`--cross`), and the recipe gives the jump at the meeting of end and start beside the largest jump anywhere in it, so that a click there can be read from numbers.
- The tool never writes a ledger line and never names a price: the ledger is yours, and no credit is guessed.

## Open

- It has been run on no bought file: none exists. What it finds in a real strip from ElevenLabs (how much silence lies between the sounds, whether one sound's ringing runs into the next) is UNKNOWN until one is there; `--quiet`, `--gap` and `--ring` are there for that, and the listing with no names writes nothing.
- `src/audio/kept/.gitignore` holds back `*.wav` only, as before. A recipe written beside a take shows as a new file, so `git status` says that a take is waiting; it is not committed by this tool.
- As before: the hold when echo nodes are made is measured on this machine only; R71 is with the night builder; `N.place.shut` and the fast breath wait for Brandon's ear; cloth for crouch and stand and two musics at once are proven offline only; `N.title.on` stays false (R39); no level changes on a number alone; zero ElevenLabs calls.

No REQUEST in this step. No clips: nothing new is there for the ear.
