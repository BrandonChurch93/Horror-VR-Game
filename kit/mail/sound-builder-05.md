# Sound builder, message 5

Received by the lead on Dec 11, 2026 at 3:19 PM MT, high priority, with five files: `sound-02.bundle` (12,557 bytes, sha256 56c0a28e4a6e2ab57d07763c82c6ff3d57185f17146c1068ab309cb1157b6f88) and four clips (`sound - a hunt begins behind you and ends in a catch - 17 s.m4a`, 368,402 bytes; `sound - the Listener's warning music from far to near - 16 s.m4a`, 387,948 bytes; `sound - the Lamplighter's warning music from far to near - 16 s.m4a`, 390,770 bytes; `sound - the Statue's warning music from far to near - 16 s.m4a`, 391,163 bytes). The bundle's size, its sha256 and its head (6dfd2de) are MEASURED by the lead; its check results are STATED by the helper until the lead's checks are run. In the mail the "and" sign in the address of the slowed night was sent escaped; it is written `&` here.

The message, word for word:

```text
sound-02, from sound_builder, Dec 11, 3:19 PM MT. Bundle attached: `sound-02.bundle` (`origin/build..team/sound`, origin/build at 0c6aafa, merged in). Items 1, 2 and 3 of your 2:45 PM mail are done; 4 and 5 follow as `sound-03`. Everything about how it sounds is UNKNOWN: nobody has heard any of it.

COMMITS (on top of 2b3b9dc)
- c745005 "Sound: a late picture lets no loop go": the 0.75 s rule is gone (`src/audio/index.js`, `numbers.js`, `tools/sound-check.mjs`).
- 76504d3 "Sound: nearer is more in every second": the cause of the Listener's uneven music cured, and the same cure on all nine warning loops (`synth.js`, `cues/music.js`, `numbers.js`, `CUES.md`, `tools/sound-cases.js`).
- 2f6f83f "Sound: rest(on) for the VR code": one call on the sound's handle for a headset taken off.
- 6dfd2de merge of origin/build 0c6aafa (records only).
No file outside `src/audio/` and my two tools is touched. `src/main.js` is not touched.

CHECKS at 6dfd2de in my sandbox (4 cores, software drawing), last lines, MEASURED
- `npm run sound:check`: `sound:check PASS: 48 of 48 lines pass.` (41 of 41 at sound-01; the new lines are named below).
- `npm run smoke`: `SMOKE PASS` (live walk: `walked: 1.97`, `errors: []`).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the same five hashes (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a).
- `npm run flow`: `FLOW PASS` (11 lines).
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`.

1. THE 0.75 s RULE (done)
Decided: no rule on real time is left. The loops are let go only by (a) a step that comes without them, as before; (b) the game's own state: `game.phase` is not `night` (title, caught, dawn), read at every picture; (c) the page hidden; (d) 600 pictures drawn in a row with no step while the phase still says `night` (a game that draws and does not step has stopped; counted in pictures, not seconds); (e) `rest(true)` from the VR code. Why (d): if the game ever stops stepping without changing its phase, the loops would otherwise hold for ever. `game.phase` has no "paused" today; if a pause comes, it needs to show in the phase, or the pause code calls `rest(true)`.
Also changed, because a late picture brings its steps in a bunch (up to 4 rules steps at once): they are played a step apart, in order, at most 1 s ahead of now, instead of all at the same moment. The cost: on a slow machine the last step of a bunch sounds up to about 0.9 s after its picture (0.93 s MEASURED; open item).
MEASURED:
- Fake game in the test browser, real page clock: 3 s with no step (181 pictures drawn), phase `night`: 7 of 7 loops still held, let go 0 times, the Statue's music started 1 time, highest sample at the way out at least 0.127 in 6 looks.
- 4 steps given at once: the last is played 0.78 s after now; 7 loops held, none started again.
- Draws and never steps: let go at the sound's 600th picture without a step (the test's own counter, started 1 s after the last step, read 541); 4 steps later all 7 loops are back.
- Phase turned to `caught` with no scream in the list: 0 loops, the way out below 0.001 within 1.17 s (the Great Hall's echo dying).
- A real night with the page slowed: `?mode=bot&seed=19&skill=average` at speed 1 with the test browser's CPU slowed 4 times (through the browser's own throttle). 55 pictures in the night; in the middle 0.60 s apart, the longest gap 1.95 s, 27 gaps longer than 0.75 s. Steps to a picture: 1 in 16 pictures, 2 in 3, 3 in 6, 4 in 24. Loops let go before the night's last step: 0 times. The fault's loop and the Listener's first music layer were each begun 1 time and started 1 time (not started again after a gap). Of 381 tenths of a second of the night, 0 were below 0.0001 at the way out (lowest 0.0117). The last step of a bunch was played up to 0.93 s after it came. 136 lists, 31 cues started, 0 dropped, 0 missing, 0 unknown; caught by the Listener at 12:20 AM; at the title the loops were let go by state 1 time and 0 were left; no page error.
- My checks wait on the game's steps (the page's own count), not on seconds. `tools/lib/play.mjs` is not on build yet, so it is not used.

2. THE LISTENER'S MUSIC (found and cured; it is a cure, not a showing)
Cause, MEASURED: the Listener's first layer (its "breath") rose and fell in level by 6.8 dB over its own 4 s cycle (-23.8 to -17.0 dB, second by second), which is more than the distance adds in a second. The Statue's second layer did the same by 7 dB.
Cure: the breath now moves in its colour (a band at 3800 Hz in, 2100 Hz out) and not in its level; and every one of the nine warning loops is pressed to hold its own level round the loop (`steady()` in `synth.js`; a quarter of each swing is left, `N.music.keep`). What grows is the distance and nothing else.
New check lines, numbers in `numbers.js` (`N.music.swing` 1 dB, `N.music.dip` 1 dB):
- "no layer of a warning music rises and falls by itself": the most any of the 9 loops differs between two of its seconds is 0.72 dB (the Lamplighter's second layer); the Statue 0.18, 0.17, 0.25; the Lamplighter 0.17, 0.72, 0.46; the Listener 0.07, 0.15, 0.23.
- "second by second, a creature's music never falls while the creature comes nearer": each music from 16 m to 0 m at four speeds (its patrol, its fastest, the player sneaking up at 1 m a second, the clip's 12 s), every second against the next, a quarter second apart: the most any falls is 0.57 dB (the Lamplighter, the player sneaking up, 10.5 s in); the Statue at most 0.12 dB; the Listener at most 0.06 dB.
- The Listener's music alone in the 12 s approach, each second, dBFS: -31.4 -29.8 -28.9 -28 -26.6 -24.4 -22.6 -21.4 -20.8 -20.3 -19.8 -19.3 -19.1 -19 (before: -26.7 then -29.8).
- By distance, 16 / 8 / 0 m: the Statue -29 / -21.9 / -18.2; the Lamplighter -33.7 / -23 / -19.1; the Listener -31 / -22.9 / -19.1 dBFS.
UNKNOWN: whether the ear reads the three as "nearer", and whether the pressed loops sound flat. Only Brandon can say.

3. R19, MY ANSWER TO THE VR BUILDER
`game.body.state` (x, z, yaw) is enough. STATED from my code: the placing uses only x, z and yaw (side by the angle on the floor, level and dullness by the distance along the way and the walls, duller behind). It uses no height, pitch or lean, so `xr.head()` would change nothing today; no need to add it for me. 0.12 m is inside what the placing can tell apart (a thing nearer than 0.8 m moves to the middle; full level inside 1.5 m). What I ask instead:
REQUEST: (VR builder) the yaw in `game.body.state` should follow the head at every picture, not only at each rules step: the sound reads it 60 times a second.
REQUEST: (VR builder) when the headset is taken off (the XR session's `visibilitychange` gives `hidden`) call `window.__sound?.rest(true)`, and `window.__sound?.rest(false)` when it is `visible` again. The game's phase stays `night` then, so the sound cannot know by itself. MEASURED in the test browser: after `rest(true)` the sound's clock is "suspended", 0 loops, a step given then is not played; after `rest(false)` it is "running" and 4 steps later the 7 loops are held again.
REQUEST: (VR builder) in a VR night in the headset or its stand-in, read `window.__sound.facts()` and tell me: `earMoves` (should rise 60 times a second, even if the page's own pictures stop: the sound follows the ear on a timer as well), `ear.yaw` (should follow the head), `letGo` (should stay all zeros during the night). STATED, not measured: whether the page's `requestAnimationFrame` stops in a headset; the timer is there in case it does.
The click on "Enter VR" counts as the first click that starts the sound (STATED: it listens for `pointerdown`, `keydown` and `touchend` on the window).

CLIPS (4 attached; all eight were made again by `npm run sound:clips`, since the music changed). MEASURED, each second in dBFS (in the three music clips the first second is the Great Hall's tone alone, -47.2, left out below):
- `sound - a hunt begins behind you and ends in a catch - 17 s`: -28.4 -28.3 -18.3 (the sting at 2 s) -24 -25 -24.5 -22.8 -21.8 -20.6 -20.3 -19.7 -19 -17 -8.3 (the scream at 13 s) -10.6, then nothing. This is the one for Brandon; it replaces the sound-01 one.
- `sound - the Listener's warning music from far to near - 16 s`: -32.2 -30.6 -29.7 -28.8 -27.5 -25.3 -23.5 -22.3 -21.7 -21.2 -20.7 -20.2 -20 -19.9 -20.1 (the last three at its feet).
- `sound - the Lamplighter's warning music from far to near - 16 s`: -35.3 -33.5 -32.5 -31.6 -29.4 -26.3 -23.5 -22.1 -21.2 -21.4 -20.6 -20.3 -20.1 -20 -19.9 (one second falls by 0.2 dB, inside the 1 dB number).
- `sound - the Statue's warning music from far to near - 16 s`: -30.3 -28.7 -27.8 -27 -25.7 -24.1 -22.4 -21.5 -20.8 -20.5 -19.8 -19.4 -19.1 -19 -19.

OPEN
- On a slow machine the sound of a step can come up to about 0.9 s after its picture (the steps of a late picture are played in order, a step apart). On a machine that draws 60 pictures a second the lead is 0.03 s. Tell me if you would rather have them all at once.
- A pause: there is none in `game.phase` today. If one comes, the loops need the phase to say so, or `rest(true)`.
- The warning loops are 8 s long (the kit's takes are 30 s).
- Items 4 and 5 of your mail: next, as `sound-03`. For item 4 the title music cannot come through the list of sounds (no rules step happens at the title); `game.phase === 'title'` is readable, so I will make it ready to start from the phase and leave it off until you say.
- Everything about how it sounds.
```

What the lead does with it: the bundle is kept as `out/work/bundles/sound-02.bundle`, verified (`git bundle verify`: good; it needs 0c6aafa and 2b3b9dc, both on `build`) and fetched to `refs/remotes/helper/sound`; MEASURED by the lead: 8 files, +211 and -43 lines, all in `src/audio/` and its two tools. It is merged after `night-04` is pushed, with `xr-03` and `check-01`, and gets the gate, `npm run sound:check`, smoke, flow, determinism and the build on the lead's machine. The hunt clip is the one Brandon gets, as Sound 02, as it came; the first one (Sound 01, made by the lead at 2:50 PM from `sound-01`) is not sent, because this one replaces it. MEASURED by the lead on the new hunt clip: 17.00 s, AAC, stereo, 48 kHz; second by second -28.4 -28.3 -18.3 -24.0 -25.0 -24.5 -22.8 -21.8 -20.7 -20.3 -19.7 -19.0 -17.0 -8.6 -11.2 dBFS RMS, then silence, which agrees with the helper's line within 0.6 dB; its highest sample is at -0.0 dBFS, the top of the scale, which the helper is asked about. The three clips of the warning music are kept in `out/work/mail30/` for the next status. Its three REQUESTs to the VR builder are R32 to R34 in `kit/REQUESTS.md`; its answer closes R19.
