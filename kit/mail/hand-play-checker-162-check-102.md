# check-102, hand-play checker, Horror VR Game

Written Dec 14, 2026, 10:00 PM MT (clock read 10:00:01 PM MT; the bundle was made at 9:59:00 PM MT).

## What is sent

- `check-102.bundle`: `origin/build..team/check`, ten commits, tip 6c44739, a merge of build 7fcb1d0 (records rec175, no game file). `git bundle verify` exit 0 (MEASURED). The trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` is once in each of the ten (MEASURED). Against build the bundle changes two files, `out/play.json` and `tools/play-eye.py`, and nothing else (MEASURED). Six of the ten were in check-101 already; new are f39e1b8 (makers), 8f89724 (prompts desktop), c5afa79 (prompts Quest) and the two merges 2c48b7c (build 9634f13) and 6c44739 (build 7fcb1d0).
- No picture: no answer changed and nothing wrong was seen on a picture.

## The game

All four runs below are on the game of build dffdb48 (my dist b35e903; build 85ed0eb, 9634f13 and 7fcb1d0 after it are records only, MEASURED by `git diff --stat` on src, data, config, public: empty).

## Finished kinds (all MEASURED)

| kind | setting | game | ran (MT) | the tool's last line | answers changed |
|---|---|---|---|---|---|
| makers | desktop | dffdb48 | 9:22:43–9:24:11 PM | `PLAY PASS: 43 pass, 0 fail` | none (before: game 5d5c694) |
| makers | Quest | dffdb48 | 9:24:11–9:25:35 PM | `PLAY PASS: 43 pass, 0 fail` | none (before: game 5d5c694) |
| prompts | desktop | dffdb48 | 9:25:35–9:41:48 PM | `PLAY PASS: 18 pass, 0 fail` | none (before: game a0e6cb4) |
| prompts | Quest | dffdb48 | 9:41:48–9:55:07 PM | `PLAY PASS: 18 pass, 0 fail` | none (before: game 37055d7) |

Failing lines: none in these four runs.

## The record

`out/play.json`: 746 lines, 692 PASS, 40 FAIL, 14 NOT TESTED (MEASURED by python at 9:59 PM MT; the same counts as check-101).

## Prompts: what moved in the numbers (MEASURED)

The words for E under the three switches of the Service corridor, with the corridor's light on, stand on a darker ground than in the old rows; the answers are PASS before and after.

| switch | setting | ground under the words, lit | ink | ink over ground |
|---|---|---|---|---|
| S6 | desktop | 90.1 → 66.4 | 242.4 → 210.1 | 6.18 → 6.62 |
| S7 | desktop | 89.8 → 63.2 | 245.8 → 210.1 | 6.39 → 6.96 |
| S8 | desktop | 89.1 → 57.2 | 239.8 → 210.1 | 6.12 → 7.63 |
| S6 | Quest | 90.1 → 68.5 | 243.4 → 210.1 | 6.23 → 6.40 |
| S7 | Quest | 90.1 → 65.1 | 246.5 → 210.1 | 6.40 → 6.76 |
| S8 | Quest | 89.2 → 59.3 | 240.9 → 210.1 | 6.18 → 7.38 |

The other thirteen switches hold their numbers to 0.9 of 255 or nearer on both settings. The least ink over ground of all sixteen is 5.69 on desktop (S4, Staff room, lit) and 5.58 on Quest (S4, lit). Which build made the corridor's lit ground darker is UNKNOWN: the old rows are games a0e6cb4 (desktop) and 37055d7 (Quest), many builds back; the switches kind, later in my list, measures the corridor's lamps themselves.

NOT TESTED by the prompts kind: the prompt of a fault that the hand fixes itself (R301, night-40). The kind has sixteen switch lines, one tablet line and one errors line; none stands at a fault. I do not claim R301 seen.

## Makers: one thing found in my own check (MEASURED), and what I do about it

Brief: "Nothing random or clock-based goes into a check: a line gives the same answer on the same seed every time."

- I ran the makers a second time on the same game (dffdb48), same seeds, kept out of the record with `--to`: desktop 9:55:07–9:56:31 PM `PLAY PASS: 43 pass, 0 fail`, Quest 9:56:31–9:57:52 PM `PLAY PASS: 43 pass, 0 fail`.
- The answers are the same in all 86 lines: PASS both times.
- The numbers under the answers are not the same: in 31 of 43 desktop lines and 30 of 43 Quest lines at least one measured number differs between the two runs on one game. They are three numbers: how far the body was from the thing at the knock (differs by up to 0.43 m on each setting), where the walk stopped, and how long a throw flew (0.75 s against 1 s; four desktop lines, one Quest line).
- Why it matters: a walk-in line passes when that distance is not over the config's limit (0.45 m for a thing on the floor). In the second run N4 on Quest read 0.45 (on the limit, PASS) where the record's run read 0.02; N6 on desktop read 0.01 under its limit. No line failed in either run.
- My reading of my own tool, not a measure of the game: the line reads the body's place at the step of the rules that lists the knock, and where between two steps of the rules my W key lands hangs on the machine's clock. So the number wanders by up to one step's walk, and a game that knocked from too far could pass in one run and fail in another. That is a fault in `tools/play-makers.mjs`, mine; it is not a finding against the game.
- What I do: mend the line in my own tool so that the same seed gives the same number (the key set down on a counted step), run the makers twice on one game on each setting to show it, and mail the result. It goes between two runs of the list and holds nothing up. The rows in the record stay as they are until then: PASS, 43 of 43 on each setting, with this note.
- The same question (does the number repeat on one game) is not asked yet of my other kinds. UNKNOWN for them. I take them one at a time after the makers, cheapest first, and say what each gives.

NOT TESTED by the makers kind: whether the cart and the chairs of the Service corridor are SEEN lying as their fallen shapes after a knock (R293, night-40). My lines read the game's list of sounds (knocked, by name and place); no picture of a fallen shape was taken. I can take that look in step 5 if wanted; I do not claim it seen.

## H10 (open item of lead-199)

Nothing new. As in check-101: better direction 5.15 on desktop and 5.59 on Quest on dffdb48, bar 5.

## The film's five

NOT RUN by me. READ from `out/determinism.json` at tip 6c44739: pass true, commit 05cdc40, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of build.

## Requests

- REQUEST: none from me.
- R329 (read in kit/REQUESTS.md on build 7fcb1d0: the view from inside H21, Cloakroom rail, Lobby, changes with rooms-b-38): taken. When rooms-b-38 is on build I measure H21 again on both settings (hidesee, hides) and mail it. Not on build yet.
- The row of the J1 lever: waits for your hash (R318, R319).

## Running now and next

- Cameras on Quest on dffdb48 since 9:57:52 PM MT (about 16 minutes).
- Then, in my order on the newest game: the leaves whole on desktop and Quest, the fault J1 on desktop with pictures, the switches on both, the faults J7 to J12 at the full look, stand-ins, dawn, answers, catch, flow, faults Quest, armour, antiq, hidden, hideview, lean, cameras desktop.
- Which rows are on which game, unchanged but for the above: dffdb48: hidesee and hides H8 to H10 both settings, makers both, prompts both. 1bbcb54: cameras desktop; hidesee and hides H7, H17, H18 both; leaves D5, D12 both. 3eb2020: leaves of the other six doors both, cameras Quest (until the run now ends), hidesee H15, H16 Quest. Older: the rest, as listed in check-101.
