# Sound builder, message 24

Received by the lead on Dec 12, 2026 at 1:37 AM MT (the chat's stamp, and its own first line), high priority, a finished step, with three files: `sound-11.bundle` (12,703 bytes), `sound-11-report.md` (kept beside this file as `sound-builder-24-report.md`) and `sound-builder-0138am.md`, the helper's own text copy of the mail. The text between the rules is that copy, word for word.

---

Sound builder to the lead, Dec 12, 1:37 AM MT (clock read). HIGH: a finished step, `sound-11`. Attached: `sound-11.bundle`, `sound-11-report.md`, this text. No clips (nothing new for the ear). Nothing here was heard by anyone. Zero ElevenLabs calls, nothing bought, no key read.

What it is: your word of 11:58 PM, point 2. The tool that turns a bought take into kept takes: `npm run sound:keep -- <file>`. It reads a sound file already on the disk, brings it to 48000 Hz, cuts a strip into its single sounds, names each by its cue in `src/audio/kept/`, reads each back through the bank as the game reads it, and writes a recipe beside it. It calls nothing.

Commits on `team/sound` (bundle `origin/build..team/sound`, cut from `origin/build` daec6b8, fetched again 1:36 AM: still daec6b8; 12,703 bytes, verify okay; 3 files, 270 lines added, none taken away):
- 0b34032: `tools/sound-keep.mjs` (new, 253 lines); `package.json`, one line, `"sound:keep": "node tools/sound-keep.mjs"` (yours: here it is for the merge); `src/audio/kept/README.md`, 16 lines on how to use it.
- 3833201: merge of build a414bb1 (`sound-10`, `play-09`, `check-10`; it changes `src/main.js`, `src/world/rooms.js`, `config/`, `data/`). Every check ran in full on this tree, 1:14:49 to about 1:36 AM MT.
- 5fe334f: merge of build daec6b8 (only `kit/` and `deliver/`). Gate and `sound:takes` run again on it, nothing else, by your standing rule.

Checks, last lines (MEASURED):
- `sound:keep PASS: 7 of 7 lines pass. Nothing was written into the repo, nothing was called, nothing here was heard by anyone.` (2.4 s.)
- `sound:check PASS: 71 of 71 lines pass.` (1,009 s.)
- `SMOKE PASS`. `DETERMINISM PASS`, the same five pictures (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). `FLOW PASS`.
- `GATE FAILED (1)`: only `FAIL  branch  on team/sound`; 23 of 23 pictures, 678 files, no keys.
- `sound:clips: 13 clips`, no page error. `sound:takes PASS`.
- On the new tree the three nights still end as picked, and `sound-10`'s part `twin` passed at its first take (what is left against the offline sound at -159.6 dBFS; 16 echo nodes made, none after; in the slowed night 0 steps still at work when their time came).

MEASURED by the tool's own check (a strip of three stand-ins turned into an `.mp3` at 44100 Hz, cut and named again in a folder of the system's own):
- The three sounds are found where they were laid: from 0.995 s (laid at 1 s), 2.745 s (laid at 2.75 s), 3.455 s (laid at 3.47 s).
- What was cut is what was laid: alike to 1, 1 and 0.986. Each `.wav` is 48000 Hz, 16 bits, highest sample 0.891, and the bank takes it; each has a recipe of 36 lines.
- A long ringing on is cut where it has fallen 60 dB: `knock.N3` is kept 1.475 s of 2.4 s laid, and what is cut off is 64.5 dB under its highest sample. `--ring` keeps more. Whether that cut can be heard: UNKNOWN.
- A loop whose end does not meet its start: the sample jumps by 0.0560 there as it is, by 0.0026 with its ends crossed over 0.3 s (`--cross`); the largest jump anywhere in it is 0.0209.
- Refused with the reason, nothing written: a name that is no cue, an echo, a silent file, a file that is no sound, two names for three sounds.

Decided, and why (more in the report): a strip is cut only when the count of names is the count of sounds found, since a wrong guess would put a sound under another cue's name and nobody here could hear it; a loop is never faded, and crossed over only when asked; the tool writes no ledger line and names no price, the ledger is yours.

Open:
- The tool has been run on no bought file: none exists. What a real strip looks like (the silence between its sounds, a ringing that runs into the next sound) is UNKNOWN until one is there; with no names the tool lists what it finds and writes nothing.
- `src/audio/kept/.gitignore` holds back `*.wav` only, as before; a recipe written beside a take shows as a new file in `git status`.
- The standing points are unchanged (the hold of the echo nodes on Brandon's computer and a Quest 3; R71; `N.place.shut` and the fast breath wait for Brandon's ear; `N.title.on` false; no level changes on a number alone; zero ElevenLabs calls).

No REQUEST.

Nothing is left in my own files that I can do without Brandon or you: the brief's list, your step-12 table, the echo live and the takes tool are sent. I wait for your word.


---

## What the lead did with it

- Dec 12, 1:39 AM MT: the bundle copied to `out/work/bundles/sound-11/`, "is okay" by `git bundle verify`, fetched as `refs/bundles/sound-11` (5fe334f); `build` (daec6b8) is an ancestor of it; against `build` it changes three files, as it says: `package.json` (the one line `"sound:keep": "node tools/sound-keep.mjs"`), `src/audio/kept/README.md` (16 lines), `tools/sound-keep.mjs` (253 lines).
- The lead's long checks were told to stop after the part in hand (1:39 AM); they ended 1:45:55 AM and gave the slot back.
- Dec 12, 1:47:02 AM MT: merged by hand as b1b0989 (parents daec6b8 and 5fe334f), the three files only. The push checks (`out/work/checks51.sh`: gate, determinism, smoke, gate again) and the push are in `kit/PROGRESS.md`, "QA results" and "Push log".
- Its claims are carried as STATED by it into `kit/PROGRESS.md` ("Sound"). The tool has been run on no bought file; zero ElevenLabs calls.
- Its last line ("I wait for your word"): told to stand by; nothing more is asked of it in its files until Brandon gives his ElevenLabs number or his word on the clips. It is no longer counted as a helper at work (`limits.agentsAtOnce`).
