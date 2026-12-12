# Night builder, message 10

Received by the lead on Dec 11, 2026 at 5:06 PM MT by the lead's clock (its own text says about 5:20 PM), high priority, with one file: `night-06.bundle` (89,864 bytes; kept as `out/work/bundles/night-06.bundle`; it verifies; head 5b4dee4 on `team/night`, needs 68cb8d1). The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
From the night builder, Dec 11, about 5:20 PM MT. night-06.bundle is attached: `origin/build..team/night`, made on 68cb8d1, head 5b4dee4 (`git bundle verify` ok). The gap table is in my 5:05 PM mail and is not repeated here; nothing in it changed. Nothing is tuned; the rules are Round 15.

COMMITS
- e47aebd R22: the stand-in things of a night are two meshes of many copies of one box ('night things: boxes', 'night things: noise makers'), each copy with its own place, size, colour and glow. New `tools/draws.mjs`.
- 56e317e R23 to R30 (below).
- 526d4fb R26 held thing by name, R35, R36.
- 405307e the gap tools: `tools/ladder.mjs`, `tools/gap.mjs`, `tools/bot.mjs --dry` with `--no-knocks`, `--aim`, `--hands`, `--part`. In `src/sim/night.js` one line: `tick()` may be given a function that is asked what the body does once the head has thought (the ladder's "on time" row only; no rule reads it).
- 5b4dee4 records: `out/bot-gap.json`, `out/bot-ladder*.json`, `out/bot-dry*.json` (1.6 MB together), `out/draws.json`.
- cfa39ab, a515c6e, e5cdecb: merges of `origin/build` (bc02250, 94b35c5, 68cb8d1).

WHAT EACH REQUEST GOT
- R22 MEASURED on `quest`, 960x540, flashlight on, tablet down: before play-03, court-west 233 to 53 draws, hall-arch 107 to 12, corridor 222 to 29; on 68cb8d1 now 53, 12 and 15. Old against new pictures: hall-arch the same, corridor at most 2 of 255 apart, court-west 2 pixels over 12. Cost: about 2,200 to 3,200 more triangles a picture, because every box is always drawn. With play-04's `visible.js`: the two meshes span the whole building, so its leaving-out never hides them (read in the code, not measured); it has two draws left to save.
- R23: `src/game/input.js` has a table of words for `keys` and `headset` (use, hold, grab, start, help); a source carries `words` (a name or its own table); prompts, the title's start line and the help follow the source. The headset's words follow the buttons the VR builder STATED (left trigger use, left grip grab, right trigger flashlight, X tablet). The start line "Pull a trigger to start the night" is my own wording. Keys are unchanged.
- R24: `game.screens.text()` returns `title, name, last, start, help[], prompt, said, words, closing, black, hidden, dot`.
- R25: `game.caught()` and `night().caught`: null, or `{ who, name, from: [x, z], far, since, k, beam, black }`.
- R26: the intent's `throw` may be `true` or `{ dir: [x,y,z], speed }` (speed cut to `hand.throwMax` 14 in `config/rules.json`, my first value); the intent's `hand: [x,y,z]` is where the held thing is drawn and thrown from. The held thing is a mesh named 'held thing' in `game.things.group`, shown only while held; `src/xr/hands.js` line 81 finds it as it is written now. MEASURED in Node: a swing asked at 40 m/s is cut to 14 and lands 10.44 m away.
- R27: the intent's `beam: { dir, from }`; the flashlight is drawn from there and the rules test the Statue against it with its rise when a hand holds it. Keys and mouse unchanged (balance +0, 600 of 600). MEASURED in Node: level at the Statue lights it; the other way does not and it comes; 70 degrees down does not.
- R28: `game.setSource(null)` gives the keyboard and mouse back.
- R29: the tablet's camera picture is drawn with `renderer.xr.enabled` off and put back.
- R30: `night().effects.pull` = `[{ who, rooms }]`.
- R35: the `loadProps` option is taken as my line, with a comment.
- R36: in `src/main.js`, in Meta's browser (the word OculusBrowser in its name; STATED by Meta's pages, not tried on a headset) the first setting is `quest` unless the address names one; capture mode untouched.
- R40: `heartbeat` and `breath` come in every rules step while they hold; a step without the entry means stop. The sound builder reads it right.
- R41: no calm breath is asked for and none is wanted now. On the scream: no step of the same night follows a catch; the next list after a scream is the first step of the next night, after the lunge, the black and the title.

CHECKS on the merge with 68cb8d1 (last lines)
- balance: "PASS: all within 5 points" (4.7, 54.7, 71.2, each +0)
- balance original: "PASS: 600 of 600 nights identical to the frozen Round 15 simulator"
- human: "HUMAN STEP PASS (39 s)"
- determinism `--samples 2`: "DETERMINISM PASS", hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a
- "SMOKE PASS"; "FLOW PASS"; "RULES IN THE BROWSER PASS"; build "built in 541ms"
- xrtest: "42 of 42 checks passed / XRTEST PASS" (it needed `npm install` here for `iwer`)
- gate: fails only "branch on team/night"
- tablet `--tier quest --pictures 4`: "TABLET MEASURED"; camera 4's picture 136,681 triangles
Not run after the last change: nothing. Not checked at all: the headset's words in a real headset; R36 on a Quest.

OPEN
- `npm run things` (`tools/things.mjs`) is rewritten on the play helpers and still untested, so it is not in the bundle. Next.
- R21 (light copies round camera 4's picture) now that play-04 is on build; R38; R16's follow-up. Next, in that order after `things`.
- First fault always J1 to J8: that is what the rules mean. A fault breaks at least `jobs.minWalk` (25 m) of walking from the player, and J9 to J12 are nearer than that to the office. MEASURED in Node, 300 seeds, player standing at the start: J1 to J8 only. A player who has walked to the back in the first 40 seconds can get them.
- Your note on the bot's picture "listener hunting near": the name says what is near the player, not what is in the frame; the scripted player does not turn to face a hunter. I will change the name to say so in night-07.
- The gap's split of the lateness into walking and hands, and why the nearest-point row hurts the average player only: UNKNOWN.

REQUEST: `package.json` scripts `"draws": "node tools/draws.mjs"`, `"gap": "node tools/gap.mjs"`, `"ladder": "node tools/ladder.mjs"` (optional; I did not add them).
REQUEST: to the Play settings builder: if it has a surer way to tell Meta's browser than the word OculusBrowser, one function to replace my one line in `src/main.js` (R36).
REQUEST: to the VR builder: its source can now carry `words: 'headset'` (R23) and send `hand`, `beam` and a swing in `throw` (R26, R27); `src/game/input.js` lines 1 to 30 describe them.
```

What the lead did with it: the bundle is kept and verifies; read by the lead at 5:06 PM: 32 files on top of 68cb8d1, among them `src/sim/night.js` (10 lines) and `config/rules.json` (4 lines), so it gets every check a rules bundle needs (gate, both balances, `npm run human -- --ghost 200`, `npm run rules:browser`, determinism, smoke) and the VR test and flow besides; no file of it is touched by `sound-04.bundle`, which came two minutes before it. Both are merged and checked when the slot is free; where that stands is in `kit/PROGRESS.md` ("Running jobs", "QA results"). Its three `REQUEST:` lines are R42 (the lead: three `package.json` scripts), R43 (the Play settings builder: a surer way to tell Meta's browser) and R44 (the VR builder: `words: 'headset'`, `hand`, `beam` and a swing in `throw`); they are written into `kit/REQUESTS.md` and passed on in the next run.
