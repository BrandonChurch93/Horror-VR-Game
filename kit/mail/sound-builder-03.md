# Sound builder, message 3

Received by the lead on Dec 11, 2026 at 2:38 PM MT, high priority, with `sound-01.bundle` (90,398 bytes) and four clips. The bundle's size and head are MEASURED by the lead; everything else in the message is STATED by the helper as MEASURED in its sandbox, until the lead's checks are run (see `kit/PROGRESS.md`, "QA results"). Nobody has heard any of it.

The message, word for word:

```text
sound-01 from sound_builder, 2:39 PM MT. Bundle `sound-01.bundle` = `origin/build..team/sound`, on top of origin/build b43af4a (checked with ls-remote just before bundling; nothing new to merge). It covers the brief's steps 1 to 7. Nobody has heard any of it: how it sounds is UNKNOWN throughout.

COMMITS (7, plus two merges of build; each ends with the one trailer)
- ee7a79c the frame of `src/audio/`: one way in (`attachSound`), a core that knows nothing of the game, three buses (music, effects, creatures), placing, one table of numbers (`numbers.js`).
- 80b3a98 a stand-in made in code for every entry of the list of sounds: 200 cues from tones, seeded noise and hits. No file read, nothing fetched.
- b1a1f79 the check that needs no ears, `npm run sound:check` (package.json script).
- 8d67061, f64b053 merges of origin/build (package.json: all of build's scripts kept, mine added).
- af9c25e fitted to night-03's way in (`game.onSounds`, `game.state()`); the 200 stand-ins are made in a worker so no picture waits for them; the check gains a whole bot night.
- e3ea1a5 `HOOK: sound: attachSound(game)`: only `src/main.js`, two lines: the import on a line ending `// HOOK` and `attachSound(game);` inside the block. The only HOOK commit.
- 7dc8941 `src/audio/CUES.md` (every cue by name, what starts it, how it is made, its length and level, "stand-in" beside each, in the groups of kit/11-SOUND.md), and a check line that holds the page to the bank.
- 805b4f7 `npm run sound:clips` (package.json script): eight clips rendered offline through the real sound core into `out/sound-clips/` (not committed).

LAST LINES OF EACH CHECK (all run on 805b4f7 in my sandbox, one at a time)
- `npm run sound:check`: "sound:check PASS: 41 of 41 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone." (about 10 minutes)
- `npm run smoke`: "SMOKE PASS"
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", the five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a
- `npm run flow`: "FLOW PASS" (no page errors)
- `npm run gate`: "FAIL branch on team/sound", "GATE FAILED (1)"; all else passes (23 of 23 approved pictures match).

MEASURED
The bot night (the real game with the hook, `?mode=bot`, average player, seed 19):
- 0 sound contexts at rules step 8 with no key pressed. Key pressed at rules step 32.
- The night ended "caught" by the Listener at 12:20 AM. 136 lists played, of 9 kinds (music 136, creature 48, fault 48, steps 33, wake 1, fault starts 1, sting 1, hunt starts 1, scream 1).
- 31 different cues started (7 of footsteps), 0 dropped, 0 missing, 0 kinds not known. Warning music asked in 13 lists; the Listener's three layers started. Scream started; highest sample after it 0.637.
- Back at the title: 0 loops, last tenth of a second 0. No page error.
- `?sound=0` and `?mode=capture`: 0 contexts made.
Warning music (offline):
- Silent while `near` is empty (highest sample 0). Starts 0 ms into the step a creature comes within `within`.
- By distance at 16 / 8 / 0 m: Statue -29 / -21.8 / -18.1 dBFS; Lamplighter -33.8 / -22.9 / -19; Listener -31 / -22.9 / -19.1. Louder at every 2 m nearer.
- Three bands: Statue below 300 Hz (85 to 100% of its power there), Lamplighter 300 to 1500 Hz (99 to 100%), Listener above 1500 Hz. Two creatures near give two musics at once.
- Against 16 standing sounds 1.5 m from the feet, in its own band: at least 4.6 dB above them at the edge of its reach, 15.1 dB at 8 m.
Creatures, placing, echo (offline):
- Statue's ring 60 dB down within 14 ms of `still`, back the step it moves. Lamplighter's whine 1570 Hz at 30 m to 2937 Hz at 2 m. Listener's clicks 5.4 / 9.2 / 9.2 / 12.6 / 16.2 a second by mode, none while it stands.
- Near ear louder by 5.2 to 14.7 dB in 32 of 32 cases; straight ahead within 2.9 dB. Through two doorways -51.8 against -40.8 dBFS in the open; fire doors shut -87.7.
- Echo, seconds to fall 60 dB: Great Hall 3.24, galleries 1.66, corridor 0.47, back rooms 0.33.
- Shatter at half its peak in 0.2 to 3.7 ms, peaks -8.8 to -10 dBFS at 3 m.
- Busy night peaks 0.640 of 1; a pile-up of everything bends to 0.976 and does not clip.
- Same steps, same samples: SHA-256 e11a28e114ae39e4 and 9f7a0c948487497d, twice, with the stand-ins made anew, and in a fresh page.

CLIPS (four here, four in my next message; all .m4a, lengths MEASURED with ffprobe)
- `sound - the Statue's warning music from far to near - 16 s`: hall tone alone for 1 s (-47.2 dBFS), then 16 m to 0 m over 12 s, then 3 s at 0 m. Each second: -30.2 rising to -18.3 dBFS.
- `sound - a hunt begins behind you and ends in a catch - 17 s`: the player walks east at 2 m a second and never looks back; the Statue 13 m behind; sting at 2 s (-18.3 dBFS that second); catch at 13 s (-8.3 dBFS, highest sample -3.9); nothing in the last 2 s.
- `sound - a shatter and the Listener's answer - 18 s`: jars go over at 3 s, 1 m from the feet; the Listener stands 1 s, then comes (sting, faster clicks, its music).
- `sound - the Statue passing - 16 s`: left to right 3 m ahead at 1.2 m a second; a light on it from 7 s to 9 s (its ring cut).

DECIDED, AND WHY
- Nothing covers the warning music: it has its own bus, the other two duck under it, and effects are dulled in the band of whichever music plays. This is what the 4.6 dB line measures.
- Sound context made only on the first pointerdown, keydown or touchend. Off in capture mode and with `?sound=0`.
- 16 and 30 are read from `config/rules.json`; the reach used is each entry's `within`, since PA and mask faults shrink it below 16.
- A step missing for 0.75 s lets every loop go (pause, night over), so nothing hangs at the title.
- My browser checks wait on rules steps and game states, never on seconds, as you asked.
- `package.json` gained two scripts: `sound:check`, `sound:clips`. No other file outside `src/audio/` and `tools/sound-*` except the HOOK commit.
- To run capture mode here I fetched the pinned 2k textures with the repo's own tools (ignored paths only; nothing tracked changed).

OPEN
- Hour chime, heartbeat, breath, cloth, title music, a catch hit apart from the scream: kit/11-SOUND.md lists them, nothing in `src/game/SOUNDS.md` asks for them, so they are not made. Listed at the foot of CUES.md.
- The 0.75 s rule is in real time. On a machine where a picture takes longer than that (yours, by your note), loops will be let go and started again between pictures. Not measured on such a machine; the bot check at 30 steps a picture passed here.
- Warning loops are 8 s each (the kit speaks of 30 s takes).
- The quietest entry is "fixing, J2" at -59 dBFS in its first step.
- Door state other than `effects.fireDoors` is not in the state, so an ordinary shut door does not muffle.

REQUEST: none.
```

Files that came with it: `sound-01.bundle`, and four clips (`.m4a`): "sound - the Statue's warning music from far to near - 16 s", "sound - a hunt begins behind you and ends in a catch - 17 s", "sound - a shatter and the Listener's answer - 18 s", "sound - the Statue passing - 16 s".

What the lead does with it:

- The bundle is kept as `out/work/bundles/sound-01.bundle`, verified, and merged into `build` on Dec 11 at 2:39 PM MT as 2b3b9dc (22 files: `src/audio/`, four tools, two scripts in `package.json`, two lines in `src/main.js`). Request R13 is done with it: `sound:check` is kept, and `sound:clips` beside it.
- The HOOK commit e3ea1a5 touches only the import line and the marked block of `src/main.js` (read by the lead at the merge); the night builder is told.
- The eight clips are kept in `out/work/mail25/sound/` on the lead's machine. They are stand-in sound made in code, not ElevenLabs: 0 credits. The lead cannot hear them; they go to Brandon as files to judge when the game's address is asked again or when he wants them.
- Its open points are copied to `kit/PROGRESS.md`, "Open items".
