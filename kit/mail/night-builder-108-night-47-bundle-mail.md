# night-47: R368, the tell light goes to the part in turn while a hand is at the fix

Written Dec 15, 2026, 3:09 PM MT (the clock read in the call that wrote this file). From the night builder to the lead. Answers lead mails 432 and 446. HIGH, a finished step.

## What is sent

`night-47.bundle`, `origin/build..team/night`, tip **11908b0**, which holds build **356a676** (fetched and checked as an ancestor right before the bundle was made).

| Commit | What it does |
|---|---|
| 30d7408 | `tools/parts.mjs`: beside each watched picture the work of the fix and whether a hand is at it; a part that goes back by itself must be in at every picture that fell in its share. |
| c9394d9 | R368 itself. `config/rules.json` `stage.tellLight.hand: { codes: ["J1","J7","J11","J12"], candela: 0.5, reach: 2.5, out: 0.3 }` with its note; `src/game/things.js`: while a hand is at the fix of a fault named in `hand.codes`, the one tell light of R356 stands `out` from the grip of the part in turn, towards the player's eyes, steady at `hand.candela`; let go, it is as R356 has it again; `things().tellLight.hand` names the part or is null; a comment in `src/game/game.js`; the new check `tools/handlight.mjs`; the script `handlight` in `package.json` (see REQUEST). |
| 5e4be53 | Merge of build d736321 (a commit of its own). |
| 506a169 | `tools/parts.mjs`: a fault whose parts go back by themselves (J6) is led step by step of the rules while the key is held (`holdAt`, R199), so every share the work comes into has pictures of its own; an error at the end tells how often the page was loaded anew. |
| e8f45e4 | Merge of build e1fe076 (records only; a commit of its own). |
| 1bd776e | Merge of build 6a7d364 (a commit of its own). |
| 11908b0 | Merge of build 356a676 (records only; a commit of its own). |

REQUEST: add the script `"handlight": "node tools/handlight.mjs"` to `package.json`. I added it in my branch so that my check runs; no package is added.

## What was ruled and how it is built (mail 446)

1. Strength: one strength for every fault of the list, 0.5; reach 2.5 and out 0.3 as R356 has them. Not tuned further.
2. The list: `stage.tellLight.hand.codes` is J1, J7, J11, J12. J5, J6 and J10 are not in it and stay dark: at them the lamp is at no part while the key is held (MEASURED, check 3 of the three runs below). The cut is in the light's own list only. The grips (`things().grips`, with `lo`, `hi`, `inTurn` of R369) are untouched, so the ring of the VR builder reads what it read before and needs nothing new. No REQUEST for the VR builder.
3. The light is a picture only: no rule reads it. `npm run balance` gives diff +0 in all three rows.

## The rows (MEASURED)

By the hand-play checker's measure, with the flashlight off, from where the fix is worked, the key held, the night held at a step (`holdAt`), both halves of the blink, the worse half deciding (mail 425), judged with 5 in 100 of the wanted pixels to spare (`--bar --spare 5`). Made on tip 5e4be53, which holds build d736321 (the case, the key and the tap handle as rooms-b-44 builds them, the room list folded). Command of each run: `node tools/handlight.mjs --fault <fault> --tier <quest|desktop> --bar --spare 5` (J1 on Quest with `--sweep 0.5` too).

| Fault, part | Setting | Seed | Lamp at the part | Own pixels, wanted | Half (step, work) | Over 12 / mean / spare in 100 | Made out |
|---|---|---|---|---|---|---|---|
| breaker_lever@J1 | Quest | 14 | yes | 5,641, 2,821 | 81, 0.083 | 3,137 / 31.6 / +11.2 | yes |
| breaker_lever@J1 | Quest | 14 | yes | 5,641, 2,821 | 82, 0.167 | 3,250 / 30 / +15.2 | yes |
| breaker_lever@J1 | desktop | 14 | yes | 5,543, 2,772 | 87, 0.083 | 3,093 / 30.6 / +11.6 | yes |
| breaker_lever@J1 | desktop | 14 | yes | 5,543, 2,772 | 88, 0.167 | 3,165 / 29.3 / +14.2 | yes |
| case_door@J7 | Quest | 5 | yes | 145,037, 72,519 | 85, 0.083 | 49,022 / 26.4 / -32.4 | NO |
| case_door@J7 | Quest | 5 | yes | 145,037, 72,519 | 86, 0.167 | 48,548 / 25.8 / -33.1 | NO |
| case_key@J7 | Quest | 5 | yes | 141, 71 | 92, 0.5 | 158 / 29 / +122.5 | yes |
| case_key@J7 | Quest | 5 | yes | 141, 71 | 93, 0.583 | 160 / 82.8 / +125.4 | yes |
| case_door@J7 | desktop | 5 | yes | 144,977, 72,489 | 92, 0.083 | 80,174 / 28.2 / +10.6 | yes |
| case_door@J7 | desktop | 5 | yes | 144,977, 72,489 | 93, 0.167 | 82,010 / 27.5 / +13.1 | yes |
| case_key@J7 | desktop | 5 | yes | 140, 70 | 99, 0.5 | 158 / 69.1 / +125.7 | yes |
| case_key@J7 | desktop | 5 | yes | 140, 70 | 100, 0.583 | 133 / 27.5 / +90 | yes |
| tap_handle@J12 | Quest | 4 | yes | 123, 62 | 85, 0.125 | 115 / 70.6 / +85.5 | yes |
| tap_handle@J12 | Quest | 4 | yes | 123, 62 | 86, 0.25 | 104 / 24.4 / +67.7 | yes |
| tap_handle@J12 | desktop | 4 | yes | 123, 62 | 87, 0.125 | 105 / 61.1 / +69.4 | yes |
| tap_handle@J12 | desktop | 4 | yes | 123, 62 | 88, 0.25 | 90 / 21.4 / +45.2 | yes |
| recorder_restart@J11 | Quest | 3 | yes | 116, 58 | 94, 0.031 | 91 / 23.8 / +56.9 | yes |
| recorder_restart@J11 | Quest | 3 | yes | 116, 58 | 95, 0.063 | 116 / 68.2 / +100 | yes |
| hoist_button@J5 | Quest | 1 | no (not in hand.codes) | 242, 121 | 82, 0.042 | 240 / 31.6 / +98.3 | yes |
| hoist_button@J5 | Quest | 1 | no (not in hand.codes) | 242, 121 | 83, 0.083 | 156 / 28.2 / +28.9 | yes |
| reset_key_1@J6 | Quest | 27 | no (not in hand.codes) | 70, 35 | 76, 0.063 | 54 / 23 / +54.3 | yes |
| reset_key_1@J6 | Quest | 27 | no (not in hand.codes) | 70, 35 | 77, 0.125 | 70 / 84.6 / +100 | yes |
| reset_key_5@J6 | Quest | 27 | no (not in hand.codes) | 71, 36 | 82, 0.313 | 49 / 23.1 / +36.1 | yes |
| reset_key_5@J6 | Quest | 27 | no (not in hand.codes) | 71, 36 | 83, 0.375 | 72 / 86.2 / +100 | yes |
| reset_key_9@J6 | Quest | 27 | no (not in hand.codes) | 69, 35 | 85, 0.5 | 71 / 80.9 / +102.9 | yes |
| reset_key_9@J6 | Quest | 27 | no (not in hand.codes) | 69, 35 | 86, 0.563 | 49 / 23.2 / +40 | yes |
| reset_key_enter@J6 | Quest | 27 | no (not in hand.codes) | 62, 31 | 89, 0.75 | 62 / 97.4 / +100 | yes |
| reset_key_enter@J6 | Quest | 27 | no (not in hand.codes) | 62, 31 | 90, 0.813 | 54 / 22.4 / +74.2 | yes |
| fire_silence@J10 | Quest | 19 | no (not in hand.codes) | 121, 61 | 85, 0.05 | 123 / 94.2 / +101.6 | yes |
| fire_silence@J10 | Quest | 19 | no (not in hand.codes) | 121, 61 | 86, 0.1 | 109 / 22.4 / +78.7 | yes |
| fire_reset@J10 | Quest | 19 | no (not in hand.codes) | 129, 65 | 96, 0.5 | 107 / 22.6 / +64.6 | yes |
| fire_reset@J10 | Quest | 19 | no (not in hand.codes) | 129, 65 | 97, 0.55 | 133 / 88.3 / +104.6 | yes |

Last line of each run:

- `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.4 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, desktop setting, light 0.5 at 0.3 m, reach 2.5, 1.8 min.`
- `HAND LIGHT FAIL: 6 of 7 checks, seed 5, fault J7, quest setting, light 0.5 at 0.3 m, reach 2.5, 2.1 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 5, fault J7, desktop setting, light 0.5 at 0.3 m, reach 2.5, 3.1 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 4, fault J12, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.6 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 4, fault J12, desktop setting, light 0.5 at 0.3 m, reach 2.5, 2.3 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 3, fault J11, quest setting, light 0.5 at 0.3 m, reach 2.5, 2.2 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 1, fault J5, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.2 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 27, fault J6, quest setting, light 0.5 at 0.3 m, reach 2.5, 2.1 min.`
- `HAND LIGHT PASS: 7 of 7 checks, seed 19, fault J10, quest setting, light 0.5 at 0.3 m, reach 2.5, 3.2 min.`

So with the light at 0.5 every part of the list is made out with more than 5 in 100 to spare on both settings, but one: **case_door@J7 on the Quest setting** (-32.4 and -33.1 in 100). On desktop the same door passes (+10.6, +13.1). By mail 446 point 1 the door of J7 is not a reason to go higher, so the strength stays 0.5 and the run of J7 on Quest ends FAIL with `--bar`; that one FAIL is the tool telling the row, not a fault of the build.

### The same parts with the light at nought, on the new build (MEASURED, tip e8f45e4, which holds build e1fe076; `--sweep 0,0.5`)

| Part | Setting | Half (step) | Light 0: over 12 / mean / spare | Light 0.5: over 12 / mean / spare |
|---|---|---|---|---|
| tap_handle@J12 | Quest | 85 | 108 / 86 / +74.2 yes | 115 / 70.6 / +85.5 yes |
| tap_handle@J12 | Quest | 86 | 85 / 22.4 / +37.1 yes | 104 / 24.4 / +67.7 yes |
| tap_handle@J12 | desktop | 95 | 98 / 83 / +55.6 yes | 105 / 61.1 / +66.7 yes |
| tap_handle@J12 | desktop | 96 | 85 / 21.3 / +34.9 yes | 91 / 21.3 / +44.4 yes |
| case_door@J7 | Quest | 87 | 456 / 97.2 / -99.4 NO | 49,022 / 26.4 / -32.4 NO |
| case_door@J7 | Quest | 88 | 659 / 23 / -99.1 NO | 48,548 / 25.8 / -33.1 NO |
| case_key@J7 | Quest | 94 | 145 / 22.2 / +110.1 yes | 158 / 29 / +129 yes |
| case_key@J7 | Quest | 95 | 157 / 90.8 / +127.5 yes | 157 / 81.4 / +127.5 yes |

So, since rooms-b-44 is on build: the tap handle of J12 and the key of J7 are made out **without** the hand's light on both halves (the key taken on Quest only; the handle on both settings). The door of J7 is not made out without it (2 half rows of nearly no pixels) and, on Quest, not with it. Before the merge of d736321 the handle failed at every strength and the key had 0 pixels at nought (table below).

**Needs a ruling:** by the reason of mail 446 point 2 (a fault stays dark when its parts are made out without the light), J12 could now leave the list, and J11 too (made out at nought before the merge: Quest +39.7 and +100, desktop +36.2 and +87.9). I left both in, as ruled. To take one out is one word less in `hand.codes`.

## The sweep before the ruling (MEASURED, on the tree before the merge of d736321; light 0.3 m from the grip, reach 2.5; strengths set for the test)

These are the rows the strength was read from. They are of the older build of the case and the tap handle, so the rows of J7 and J12 here are overtaken by the table above. Cells are: pixels over 12 / mean / spare in 100, judged with 5 in 100 to spare.

| Fault, part | Setting | Seed | Own pixels, wanted | Half (step, work) | 0 | 0.25 | 0.5 | 1 | other strengths |
|---|---|---|---|---|---|---|---|---|---|
| breaker_lever@J1 | Quest | 14 | 5,697, 2,849 | 79, 0.083 | 0 / 0 / -100 NO | not taken | 3,137 / 31.6 / +10.1 yes | 3,515 / 35.4 / +23.4 yes | 0.3: 2,799 / 26.6 / -1.8 NO; 0.35: 2,928 / 28.1 / +2.8 NO; 0.4: 3,022 / 29.4 / +6.1 yes; 0.45: 3,091 / 30.5 / +8.5 yes |
| breaker_lever@J1 | Quest | 14 | 5,697, 2,849 | 80, 0.167 | 0 / 0 / -100 NO | not taken | 3,250 / 30 / +14.1 yes | 3,613 / 35.3 / +26.8 yes | 0.3: 2,847 / 25 / -0.1 NO; 0.35: 2,965 / 26.6 / +4.1 NO; 0.4: 3,069 / 28 / +7.7 yes; 0.45: 3,151 / 29.2 / +10.6 yes |
| breaker_lever@J1 | desktop | 14 | 5,651, 2,826 | 85, 0.083 | 3 / 12.4 / -99.9 NO | not taken | 3,086 / 30.6 / +9.2 yes | 3,481 / 34.7 / +23.2 yes | 0.3: 2,681 / 26 / -5.1 NO; 0.35: 2,831 / 27.3 / +0.2 NO; 0.4: 2,941 / 28.5 / +4.1 NO; 0.45: 3,013 / 29.7 / +6.6 yes |
| breaker_lever@J1 | desktop | 14 | 5,651, 2,826 | 86, 0.167 | 11 / 12.4 / -99.6 NO | not taken | 3,163 / 29.4 / +11.9 yes | 3,547 / 34.8 / +25.5 yes | 0.3: 2,764 / 24.3 / -2.2 NO; 0.35: 2,897 / 25.8 / +2.5 NO; 0.4: 3,003 / 27.1 / +6.3 yes; 0.45: 3,085 / 28.3 / +9.2 yes |
| hoist_button@J5 | Quest | 1 | 261, 131 | 81, 0.042 | 224 / 29.4 / +71 yes | 232 / 27.7 / +77.1 yes | 231 / 26.8 / +76.3 yes | 212 / 22.8 / +61.8 yes |  |
| hoist_button@J5 | Quest | 1 | 261, 131 | 82, 0.083 | 239 / 31.9 / +82.4 yes | 235 / 30.5 / +79.4 yes | 232 / 29.3 / +77.1 yes | 216 / 24.5 / +64.9 yes |  |
| hoist_button@J5 | desktop | 1 | 262, 131 | 85, 0.042 | 212 / 28.4 / +61.8 yes | 217 / 26.6 / +65.6 yes | 219 / 25.3 / +67.2 yes | 192 / 21.3 / +46.6 yes |  |
| hoist_button@J5 | desktop | 1 | 262, 131 | 86, 0.083 | 228 / 30.5 / +74 yes | 227 / 28.6 / +73.3 yes | 223 / 27.3 / +70.2 yes | 198 / 22.7 / +51.1 yes |  |
| reset_key_1@J6 | Quest | 11 | 70, 35 | 79, 0.063 | 70 / 93.6 / +100 yes | 70 / 88.2 / +100 yes | 70 / 84.3 / +100 yes | 70 / 78.3 / +100 yes |  |
| reset_key_1@J6 | Quest | 11 | 70, 35 | 80, 0.125 | 57 / 33.8 / +62.9 yes | 57 / 39.6 / +62.9 yes | 57 / 42.6 / +62.9 yes | 65 / 41.3 / +85.7 yes |  |
| reset_key_5@J6 | Quest | 11 | 71, 36 | 85, 0.313 | 71 / 82.7 / +97.2 yes | 71 / 78.1 / +97.2 yes | 71 / 74.3 / +97.2 yes | 71 / 69.2 / +97.2 yes |  |
| reset_key_5@J6 | Quest | 11 | 71, 36 | 86, 0.375 | 49 / 23.1 / +36.1 yes | 57 / 28 / +58.3 yes | 57 / 31.3 / +58.3 yes | 57 / 34.8 / +58.3 yes |  |
| reset_key_9@J6 | Quest | 11 | 69, 35 | 88, 0.5 | 56 / 32.6 / +60 yes | 56 / 37.9 / +60 yes | 56 / 40.7 / +60 yes | 63 / 39.8 / +80 yes |  |
| reset_key_9@J6 | Quest | 11 | 69, 35 | 89, 0.563 | 69 / 88.7 / +97.1 yes | 69 / 83.4 / +97.1 yes | 69 / 79.6 / +97.1 yes | 69 / 73.8 / +97.1 yes |  |
| reset_key_enter@J6 | Quest | 11 | 62, 31 | 92, 0.75 | 53 / 22.8 / +71 yes | 56 / 28.7 / +80.6 yes | 56 / 31.8 / +80.6 yes | 56 / 35 / +80.6 yes |  |
| reset_key_enter@J6 | Quest | 11 | 62, 31 | 93, 0.813 | 62 / 96.9 / +100 yes | 62 / 91.3 / +100 yes | 62 / 86.9 / +100 yes | 62 / 80.6 / +100 yes |  |
| reset_key_1@J6 | desktop | 27 | 70, 35 | 83, 0.063 | 62 / 88.4 / +77.1 yes | 62 / 79.2 / +77.1 yes | 62 / 72.5 / +77.1 yes | 62 / 63.4 / +77.1 yes |  |
| reset_key_1@J6 | desktop | 27 | 70, 35 | 84, 0.125 | 57 / 31.4 / +62.9 yes | 57 / 35.1 / +62.9 yes | 57 / 36.6 / +62.9 yes | 55 / 38.1 / +57.1 yes |  |
| reset_key_5@J6 | desktop | 27 | 71, 36 | 89, 0.313 | 62 / 75.8 / +72.2 yes | 62 / 68.1 / +72.2 yes | 62 / 62.7 / +72.2 yes | 62 / 55.4 / +72.2 yes |  |
| reset_key_5@J6 | desktop | 27 | 71, 36 | 90, 0.375 | 49 / 22 / +36.1 yes | 49 / 27.1 / +36.1 yes | 49 / 29.3 / +36.1 yes | 49 / 31 / +36.1 yes |  |
| reset_key_9@J6 | desktop | 27 | 69, 35 | 92, 0.5 | 49 / 22.2 / +40 yes | 49 / 27 / +40 yes | 49 / 29 / +40 yes | 49 / 30.7 / +40 yes |  |
| reset_key_9@J6 | desktop | 27 | 69, 35 | 93, 0.563 | 59 / 81.3 / +68.6 yes | 56 / 76.5 / +60 yes | 56 / 70.4 / +60 yes | 56 / 62.1 / +60 yes |  |
| reset_key_enter@J6 | desktop | 27 | 62, 31 | 96, 0.75 | 53 / 21.5 / +71 yes | 53 / 26.4 / +71 yes | 53 / 28.2 / +71 yes | 53 / 29.6 / +71 yes |  |
| reset_key_enter@J6 | desktop | 27 | 62, 31 | 97, 0.813 | 56 / 85.6 / +80.6 yes | 56 / 76.9 / +80.6 yes | 56 / 71 / +80.6 yes | 56 / 63 / +80.6 yes |  |
| case_door@J7 | Quest | 5 | 95,288, 47,644 | 83, 0.083 | 1 / 12.7 / -100 NO | 20,704 / 31.4 / -56.5 NO | 37,592 / 32 / -21.1 NO | 59,115 / 31.5 / +24.1 yes |  |
| case_door@J7 | Quest | 5 | 95,288, 47,644 | 84, 0.167 | 0 / 0 / -100 NO | 30,187 / 44.8 / -36.6 NO | 32,523 / 53.5 / -31.7 NO | 34,200 / 61.7 / -28.2 NO |  |
| case_key@J7 | Quest | 5 | 66, 33 | 90, 0.5 | 0 / 0 / -100 NO | 92 / 19.2 / +178.8 yes | 98 / 26.3 / +197 yes | 108 / 32.4 / +227.3 yes |  |
| case_key@J7 | Quest | 5 | 66, 33 | 91, 0.583 | 0 / 0 / -100 NO | 47 / 21.6 / +42.4 yes | 71 / 24.8 / +115.2 yes | 82 / 29.8 / +148.5 yes |  |
| case_door@J7 | desktop | 5 | 101,565, 50,783 | 88, 0.083 | 0 / 0 / -100 NO | 62,765 / 20.2 / +23.6 yes | 100,467 / 26.6 / +97.8 yes | 121,235 / 36.3 / +138.7 yes |  |
| case_door@J7 | desktop | 5 | 101,565, 50,783 | 89, 0.167 | 0 / 0 / -100 NO | 29,460 / 42 / -42 NO | 34,190 / 48.7 / -32.7 NO | 40,057 / 52.1 / -21.1 NO |  |
| case_key@J7 | desktop | 5 | 63, 32 | 95, 0.5 | 0 / 0 / -100 NO | 78 / 16.8 / +143.8 yes | 97 / 22.8 / +203.1 yes | 108 / 28.9 / +237.5 yes |  |
| case_key@J7 | desktop | 5 | 63, 32 | 96, 0.583 | 0 / 0 / -100 NO | 45 / 18.8 / +40.6 yes | 60 / 23.6 / +87.5 yes | 82 / 27.2 / +156.3 yes |  |
| fire_silence@J10 | Quest | 19 | 118, 59 | 80, 0.05 | 109 / 22.5 / +84.7 yes | 0 / 0 / -100 NO | 90 / 20.2 / +52.5 yes | 101 / 28.4 / +71.2 yes | 0.45: 90 / 18.2 / +52.5 yes |
| fire_silence@J10 | Quest | 19 | 118, 59 | 81, 0.1 | 121 / 95.1 / +105.1 yes | 121 / 56.2 / +105.1 yes | 119 / 38.7 / +101.7 yes | 112 / 20.8 / +89.8 yes | 0.45: 119 / 41.7 / +101.7 yes |
| fire_reset@J10 | Quest | 19 | 129, 65 | 91, 0.5 | 134 / 87.8 / +106.2 yes | 134 / 53.9 / +106.2 yes | 122 / 40.6 / +87.7 yes | 121 / 22.2 / +86.2 yes | 0.45: 122 / 43.4 / +87.7 yes |
| fire_reset@J10 | Quest | 19 | 129, 65 | 92, 0.55 | 107 / 22.6 / +64.6 yes | 5 / 14.4 / -92.3 NO | 95 / 18.5 / +46.2 yes | 97 / 28.3 / +49.2 yes | 0.45: 95 / 16.7 / +46.2 yes |
| fire_silence@J10 | desktop | 19 | 115, 58 | 90, 0.05 | 109 / 21.3 / +87.9 yes | 1 / 12.1 / -98.3 NO | 91 / 18.6 / +56.9 yes | 104 / 27.3 / +79.3 yes |  |
| fire_silence@J10 | desktop | 19 | 115, 58 | 91, 0.1 | 119 / 80.7 / +105.2 yes | 119 / 48.8 / +105.2 yes | 116 / 33.8 / +100 yes | 112 / 18.3 / +93.1 yes |  |
| fire_reset@J10 | desktop | 19 | 121, 61 | 101, 0.5 | 116 / 82.9 / +90.2 yes | 116 / 51.2 / +90.2 yes | 116 / 35.4 / +90.2 yes | 114 / 19.3 / +86.9 yes |  |
| fire_reset@J10 | desktop | 19 | 121, 61 | 102, 0.55 | 107 / 21.5 / +75.4 yes | 0 / 0 / -100 NO | 90 / 17.3 / +47.5 yes | 94 / 27.8 / +54.1 yes |  |
| recorder_restart@J11 | Quest | 3 | 116, 58 | 84, 0.031 | 81 / 22.3 / +39.7 yes | 88 / 23.7 / +51.7 yes | 91 / 23.8 / +56.9 yes | 87 / 24 / +50 yes | 0.45: 89 / 24 / +53.4 yes |
| recorder_restart@J11 | Quest | 3 | 116, 58 | 85, 0.063 | 116 / 82.7 / +100 yes | 116 / 74.3 / +100 yes | 116 / 68.2 / +100 yes | 116 / 59.5 / +100 yes | 0.45: 116 / 69.3 / +100 yes |
| recorder_restart@J11 | desktop | 3 | 116, 58 | 88, 0.031 | 79 / 21.5 / +36.2 yes | 79 / 22.6 / +36.2 yes | 79 / 22.3 / +36.2 yes | 79 / 21.1 / +36.2 yes |  |
| recorder_restart@J11 | desktop | 3 | 116, 58 | 89, 0.063 | 109 / 68.6 / +87.9 yes | 109 / 58.2 / +87.9 yes | 109 / 51.5 / +87.9 yes | 109 / 43.1 / +87.9 yes |  |
| tap_handle@J12 | Quest | 4 | 181, 91 | 79, 0.125 | 18 / 13.6 / -80.2 NO | 51 / 27.2 / -44 NO | 52 / 29.8 / -42.9 NO | 57 / 25.9 / -37.4 NO | 0.45: 53 / 29.2 / -41.8 NO |
| tap_handle@J12 | Quest | 4 | 181, 91 | 80, 0.25 | 31 / 13.4 / -65.9 NO | 73 / 27.6 / -19.8 NO | 73 / 30.1 / -19.8 NO | 71 / 26.7 / -22 NO | 0.45: 73 / 29.7 / -19.8 NO |
| tap_handle@J12 | desktop | 4 | 173, 87 | 90, 0.125 | 14 / 12.9 / -83.9 NO | 50 / 25 / -42.5 NO | 50 / 27.3 / -42.5 NO | 43 / 25.3 / -50.6 NO |  |
| tap_handle@J12 | desktop | 4 | 173, 87 | 91, 0.25 | 18 / 13.5 / -79.3 NO | 69 / 25.9 / -20.7 NO | 70 / 28.2 / -19.5 NO | 62 / 26 / -28.7 NO |  |

What they said then: the lever of J1 passes with 5 to spare from 0.45 on both settings (desktop 0.4: +4.1 and +6.3, not enough; 0.45: +6.6 and +9.2); J5, J6 and J11 are made out at every strength from 0 to 1; J10 is made out at 0, 0.5 and 1 but drops to 1 and 0 pixels in one half at 0.25, so the light makes it worse; the key of J7 had 0 pixels at nought and was made out from 0.25.

One thing seen once and not again: on the tree before the merge, a run with the config at 0.5 gave the lever on Quest 3,073 and 3,150 pixels where the sweep set to 0.5 in another run gave 3,137 and 3,250. In the final run the config at 0.5 and the sweep at 0.5 were taken in the same held step and agree (3,137 and 3,250). The cause of the earlier difference is UNKNOWN.

## What the light does besides (MEASURED by eye on the pictures in `out/work/handlight/`, not counted)

It is a point light 0.3 m before the grip, so it washes what is near: at J12 the mirror and the counter, at J7 the case front. Reach and out were not tuned; they stand as R356 has them (mail 446 point 1).

## The checks

On tip 5e4be53 (build d736321):

- `node tools/telllight.mjs --tier quest`: `TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, 1.8 min.` The light stands where the page's line names its place (`light`, the new line of room builder C).
- `node tools/parts.mjs --fault J1`: PASS 16 of 16. `--fault J7`: PASS 16 of 16. `--fault J6`: **FAIL 15 of 16** (5 pictures while the key was held, none in a share). `--fault J12`: **FAIL 14 of 15** (`window.__mine is not a function` at the last part of the check: the page had been loaded anew).

Both failures are of the check, and 506a169 answers the first. On the tree of 506a169 (build d736321), run one after another: J1 PASS 16 of 16; J6 PASS 16 of 16, three times (pictures in the shares 9, 9, 0, 0 where there were 0); J7 PASS 16 of 16; J12 PASS 16 of 16, three times. The page loaded anew at J12 did not come again in three runs; its cause is UNKNOWN, and the check now tells the count if it does. Open item, below.

On tip 11908b0 (build 356a676), the short checks and the probe (the same were run on 5e4be53, e8f45e4 and 1bd776e with the same answers):

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- `npm run balance`: `PASS: all within 5 points (57 s, path search on demand)`; the three rows: `careless win 4.7% (Round 15: 4.7%, diff +0)`; `average win 54.7% (Round 15: 54.7%, diff +0)`; `careful win 71.2% (Round 15: 71.2%, diff +0)`
- `npm run gate`: `GATE FAILED (1)`, the one FAIL being `FAIL  branch  on team/night`, as on every bundle of mine (the gate wants the branch build).
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`; `BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under draw calls 185 of 200 under`

The five film hashes are those of build: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED: `out/determinism.json` of the run against `origin/build:out/determinism.json`).

Not run again on 11908b0: the ten runs of the hand's light, the parts check and the tell light. Since d736321 build changed the Paintings gallery (J8, not in the list), the checker's record, tools and words of the VR builder, and records; nothing of the night (STATED by lead mail 461 for 6a7d364; MEASURED by `git diff --stat` that no file of mine is in e1fe076, 6a7d364 or 356a676).

`config/rules.json` changed (the `hand` group under `stage.tellLight`), so the long list is the lead's to run.

`out/` records were restored after each run and are not committed.

## What I decided and why

- The lamp is the one lamp of R356, moved; no second light, so the count of lights in a picture does not rise.
- With a hand at the fix the lamp is steady, not blinking: both halves of the blink count for a row (mail 425), and the mark itself goes on blinking.
- The check leads the night step by step (`holdAt`) so that a row is of the same step in every run however few pictures the test browser draws.
- The checker's rows (`tools/play-buttons.mjs`) are taken with no hand at the fix, so they do not change by this light. The checker's run is the one that counts (mail 432); for the light to show in it, its run would have to hold the key. That is the checker's to say.

## Open

1. Ruling asked above: J12 and J11 in or out of `hand.codes`.
2. case_door@J7 on Quest is not made out with the light at 0.5 (its dark row does not count, mail 446; said so that the row with the light is known).
3. The parts check at J12 once ended with the page loaded anew; not seen again in three runs; cause UNKNOWN.
4. Next, without waiting: night-48, mail 417 (c): the least `candela` and `low` of the tell light of J1 with the room's `light` place, on both settings with 5 in 100 to spare; then the part pass by the rule of mail 446 point 3. The part pass will not measure the parts of J8 before chain202 has pushed (mail 461).
5. Standing as before: the shut cells of the six doors and D3/D12, three stale bot records, the bottles' reach height, the crate look.
