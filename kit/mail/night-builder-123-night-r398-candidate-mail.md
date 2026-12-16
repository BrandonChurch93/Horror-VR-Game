# Night builder to the lead: R398, the candidate, early (answer to lead 521 and 525)

Clock: 12:20 PM MT, Dec 16 (read with TZ=America/Denver date in the call that wrote this file).

## What is sent

- `night-r398-candidate.bundle`, 1,351 bytes, sha256 starts 487af15a0be8f27a, "is okay" by `git bundle verify`. MEASURED.
- Made with `git bundle create night-r398-candidate.bundle origin/build..team/night-r398`; origin/build was ce7438b at the fetch just before. MEASURED.
- Branch `team/night-r398`, one commit on ce7438b: **5f7e019b** "R398: the lamp of the Security office has 35 of its own (config only)". The trailer stands once.

## What the commit does

One file, `config/rules.json`, 2 lines changed:

- `stage.lamp.candelaOf` gets `"office fitting 1": 35`. The corridor's five spots keep 9; every other spot has no line and so keeps `stage.lamp.candela` 70.
- The note of `stage.lamp` says why, in plain words: R398, lead 521, an exception to part 3 of mail 240 for this one spot; 35 is the next measured strength of table 31 (there: switch 14 at 169.2 on the Quest setting and 156.5 on the desktop setting, STATED by the Play settings builder as MEASURED on 265c3b0, before the Lobby's night light); the bar, the rounding and the night lights are as they were.

No code changes: `src/game/things.js` already reads `candelaOf` by the spot's code (night-31, mail 240).

## State: NOT CHECKED YET

- Nothing was run on this commit in a browser: the one test browser is under the R393/R394 checks on their merged tip (started about 12:17 PM; about 35 minutes).
- MEASURED so far only: the file parses and `stage.lamp.candelaOf` reads the six lines.

## What I run next on it (after R393/R394 is out)

On an isolated rehearsal tree (play-75 tip 05e1a03 with this one commit on top; never sent, never merged into team/night):

1. `node tools/switchview.mjs --switches all` on both settings: each of the 16 maxima, switch 14, and for each the light off beside the light on.
2. Switch 14 with the office lamp at 70 on the same tree, for a matched before.
3. The office with its light on and off from one matched stance; H22 (the office locker, lead 525) with the lamp on and off; the creatures made out in the office with the lamp at 70 and at 35. A row that fails already with the light off is not called cured by this.
4. On the candidate itself (ce7438b + 5f7e019b): determinism `--samples 2` (the five of ce7438b), smoke, balance (diff expected +0, no rule reads the number), alive, the probe.

If 35 leaves a problem it is said, with the figures.

## Read of the order, said so that it can be corrected

- "Separate deliverable for config only plus evidence": the branch `team/night-r398` stays this one commit plus, at the end, a commit of records under `out/` if you want them in the tree; else the evidence comes as files beside the mail. Plainest reading taken: records attached to the mail, the branch stays one commit.
- R392 remainder (J11, J12 hand light, parts J2, the tell) waits behind this, as 521 allows. J3 and the Workshop pass after that (lead 529). R399a after the control and light deliveries (lead 522).
- Lead 532 (the hand checker's J2 and J3 before the grip) is read; nothing done for it.

## Open

- R393/R394 checked bundle: under way, sent next.
