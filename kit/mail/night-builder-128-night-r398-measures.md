# Night, R398 measurements (beside the mail, no new commit), Dec 16, 2:57 PM MT

## What this is

The measurements asked for in lead 521, 525 and 533 for the candidate **5f7e019b** (`team/night-r398`, one commit on ce7438b3, config only: `stage.lamp.candelaOf` "office fitting 1" 70 to 35). The branch is unchanged: still that one commit. Nothing is sent as a commit or a bundle with this mail.

## Exact tips, and what ran where

- Candidate: 5f7e019b on ce7438b3 (as verified by the lead in mail 533).
- Rehearsal tree, disposable, never sent, not merged into team/night: **b6b8f8b1** = play-75 tip 05e1a031 + the candidate's change picked onto it (`git diff 5f7e019b b6b8f8b1 -- config` is empty: the same config).
- The tools ran with two uncommitted additions in that tree only (the diff is attached as `night-r398-tools.diff`): `tools/madeout.mjs --lit on|off --set path=value` and `tools/handlight.mjs --lit on|off --set path=value`. `--lit on` stands the player at the room's own switch and presses E, as a player does; `--set` sets a number of config/rules.json for the run through the game's own test hook. "70" below is `--set "stage.lamp.candelaOf.office fitting 1=70"` (madeout, handlight) or `--strength 70` (switchview): the same tree with the one number put back. These additions are OPEN: they are not in any sent commit; they can come with the next cumulative bundle if wanted.
- Seeds and stances: switch views seed 5, switch 14 stood at [25.55, 38.05] (plate [25.8, 38.5]); H22 rows seed 1, the night held at step 80, the eye inside the locker H22 (21.2, 39.5), the creature at the place given in each row; the open-room rows: the eye at [25.5, 37.5], the creature at [22.5, 37.5], 3 m, the night held (steps in each record); J11 seed 3, the eye at [25.15, 1.62, 36.95], the grip at [25.4, 1.25, 36.2].
- Commands, in the order run (one browser tool at a time, 1:05 PM to 2:55 PM MT):
  - `node tools/switchview.mjs --tier quest|desktop --switches all`
  - `node tools/switchview.mjs --tier quest|desktop --switches 13,14 --strength 70 --tag at70`
  - `node tools/madeout.mjs --hides H22 --hold --lit off|on [--set ...=70] --tier quest|desktop`
  - `node tools/madeout.mjs --only office --far 3 --hold --lit off|on [--set ...=70] --tier quest|desktop`
  - `node tools/handlight.mjs --fault J11 --tier quest|desktop --bar --spare 5 --lit off|on [--set ...=70]`
- Every one of the 22 runs ended with exit code 0 except `switchview --strength 70` on Quest (exit 1: switch 14 at 70 reads 193.9, over the bar of 193.8; that is the finding R398 answers, kept as a FAIL).
- All 22 records are in the attached `night-r398-records.json` (one key a record).

## What the numbers say

- MEASURED: at 35 cd all 16 switch views are under the bar on both settings: SWITCH VIEW PASS 4 of 4 twice. No bar, rounding, general gain or night light was changed.
- MEASURED: switch 14 on, 70 to 35: Quest 193.9 to 169.2, desktop 184.5 to 156.5; off 15.2 and 13.3 (unchanged by the fitting). The lead's figures of mail 570 (193.858 to 169.216; 184.505 to 156.519; off 15.212, 13.294) are the same at one place. On desktop at 70 the tool says PASS because it compares the figure at one place (184.5 against 184.5); the lead's 184.505 is over the bar. The tool is unchanged.
- MEASURED: share of the view at 250 or more in a colour, switch 14 on: Quest 60.1 to 16.8 in 100, desktop 41 to 8.1 (the lead: 60.125 to 16.759; 41.014 to 8.146).
- MEASURED: the office is still plainly lit at 35: the mean of the view rises from 15.2 to 169.2 (Quest) and from 13.3 to 156.5 (desktop) when the switch is pressed. The four pictures of switch 14 were looked at (off, on at 35, on at 70 on Quest; on at 35 on desktop): at 35 the wall, the table and the jar are bright and plain; at 70 the wall is close to white.
- MEASURED: switch 13 (Lobby), the control: the same at 35 and at 70 on both settings (183.6 Quest, 167.2 desktop).
- MEASURED, H22 from inside: of the 12 rows (6 a setting), four are NOT made out with the room light off: statue at 6 m and listener at 6 m, on both settings. These fail with the light off; R398 changes only the lit state, so they are NOT called cured. With the light on they are made out, at 35 and at 70. No row that is made out at 70 is lost at 35 (all 12 rows yes at 35, all 12 yes at 70).
- MEASURED, the open office at 3 m: all 6 rows made out with the light off, on at 35 and on at 70. No loss of creature visibility at 35.
- MEASURED, J11 with the light of the hand: HAND LIGHT PASS 7 of 7 in all six runs. The worse half of the blink decides: Quest spare 56.9 (off), 74.1 (35), 74.1 (70); desktop spare 36.2 (off), 34.5 (35), 34.5 (70). On desktop the worse half with the room lit is 1.7 lower than with it off, the same at 35 and at 70: the fitting's strength does not move it.
- NOT TAKEN: both the Lobby and the office lit at once (lead 588: a diagnostic of R404, not this gate). A Quest headset: UNKNOWN; "quest" here is the Quest setting in the test browser.

## If 35 leaves a problem

None was found in these runs. What stays open is not R398's: the four H22 rows at 6 m with the light off.

## 1. All 16 switch views, the candidate (office fitting 1 = 35 cd)

MEASURED. Mean brightness of the view of 255, the room light off and on, flashlight off. Bars (mail 240): Quest 193.8, desktop 184.5.

| switch | room | Quest off | Quest on | desktop off | desktop on |
|---|---|---|---|---|---|
| 1 | dock | 33.5 | 150.2 | 28.9 | 131.7 |
| 2 | storage | 15.4 | 153.1 | 12.8 | 135.4 |
| 3 | workshop | 15.9 | 147.3 | 13 | 130.3 |
| 4 | staff | 21.7 | 163.2 | 17.8 | 145.4 |
| 5 | plant | 15.6 | 136.1 | 12.9 | 122.1 |
| 6 | corridor | 68 | 190.5 | 57.2 | 172.8 |
| 7 | corridor | 17.6 | 127.6 | 15.5 | 115 |
| 8 | corridor | 68.5 | 160.7 | 58.1 | 144.6 |
| 9 | armour | 14 | 190.4 | 11.4 | 172.9 |
| 10 | hall | 27.5 | 149.3 | 21.5 | 129.2 |
| 11 | antiq | 14 | 190.4 | 11.4 | 172.9 |
| 12 | sculpture | 15.6 | 163.9 | 12.3 | 145.9 |
| 13 | lobby | 22.7 | 183.6 | 17.4 | 167.2 |
| 14 | office | 15.2 | 169.2 | 13.3 | 156.5 |
| 15 | rest | 13.7 | 150.2 | 12.5 | 143.7 |
| 16 | paintings | 14.2 | 182.3 | 11.5 | 163.9 |

quest: highest on 190.5 (switch 6), bar 193.8, checks 4 of 4, pass True; corridor point off 14.2 on 79.6 rise 65.4 changed share 0.977.

desktop: highest on 172.9 (switch 9, 11), bar 184.5, checks 4 of 4, pass True; corridor point off 11.4 on 67.5 rise 56.1 changed share 0.975.

## 2. Switch 14 (office), 35 against 70, the same tree and stance

| setting | fitting | off | on | share of the view at 250 or more in a colour, on (in 100) | against the bar |
|---|---|---|---|---|---|
| quest | 35 cd | 15.2 | 169.2 | 16.8 | at or under 193.8 |
| quest | 70 cd | 15.2 | 193.9 | 60.1 | OVER 193.8 |
| quest | switch 13 (lobby), control | 22.7 / 22.7 | 183.6 at 35 / 183.6 at 70 | 0.1 / 0.1 | |
| desktop | 35 cd | 13.3 | 156.5 | 8.1 | at or under 184.5 |
| desktop | 70 cd | 13.3 | 184.5 | 41 | at or under 184.5 |
| desktop | switch 13 (lobby), control | 17.4 / 17.4 | 167.2 at 35 / 167.2 at 70 | 0 / 0 | |

Stance of switch 14: plate at [25.8, 38.5], stood at [25.55, 38.05], 3.23 m from the plate to the nearest lamp.

## 3. H22, the Office locker, from inside (flashlight off, the night held)

MEASURED. One stance for each row, the same for off, on at 35 and on at 70.

| setting | who | metres | light | squares | by (mean) | strongest 12 | first answer | second answer | counts for step 8 | the creature stood at |
|---|---|---|---|---|---|---|---|---|---|---|
| quest | statue | 6 | room light off | 9 | 12.8 | 12.4 | no | no | no | [17.34, 34.9] -40 deg |
| quest | statue | 6 | on, 35 cd | 20 | 77.6 | 84.3 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | statue | 6 | on, 70 cd | 31 | 73.7 | 114.6 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | lamp | 6 | room light off | 394 | 31 | 59.4 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | lamp | 6 | on, 35 cd | 349 | 25 | 96.8 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | lamp | 6 | on, 70 cd | 226 | 25.8 | 123.3 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | listener | 6 | room light off | 3 | 17.8 | 12.3 | no | no | no | [17.34, 34.9] -40 deg |
| quest | listener | 6 | on, 35 cd | 46 | 64.7 | 99.6 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | listener | 6 | on, 70 cd | 47 | 76.4 | 117.6 | yes | yes | yes | [17.34, 34.9] -40 deg |
| quest | statue | 3 | room light off | 478 | 33.8 | 133.7 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | statue | 3 | on, 35 cd | 1001 | 82.8 | 133.7 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | statue | 3 | on, 70 cd | 976 | 74.4 | 137.3 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | lamp | 3 | room light off | 405 | 38.5 | 154.8 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | lamp | 3 | on, 35 cd | 461 | 57.6 | 143.2 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | lamp | 3 | on, 70 cd | 335 | 70.4 | 158.6 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | listener | 3 | room light off | 292 | 43.4 | 153.9 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | listener | 3 | on, 35 cd | 309 | 73.9 | 154.8 | yes | yes | yes | [21.2, 36.5] 0 deg |
| quest | listener | 3 | on, 70 cd | 286 | 75.3 | 141.7 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | statue | 6 | room light off | 0 | 0 | 11.1 | no | no | no | [17.34, 34.9] -40 deg |
| desktop | statue | 6 | on, 35 cd | 20 | 52.3 | 57.9 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | statue | 6 | on, 70 cd | 20 | 69.6 | 77.7 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | lamp | 6 | room light off | 360 | 25.2 | 46.3 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | lamp | 6 | on, 35 cd | 294 | 21.3 | 63.9 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | lamp | 6 | on, 70 cd | 184 | 21.9 | 77.1 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | listener | 6 | room light off | 3 | 14.2 | 9 | no | no | no | [17.34, 34.9] -40 deg |
| desktop | listener | 6 | on, 35 cd | 45 | 51.7 | 79 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | listener | 6 | on, 70 cd | 46 | 62.2 | 93.9 | yes | yes | yes | [17.34, 34.9] -40 deg |
| desktop | statue | 3 | room light off | 460 | 31.8 | 129.1 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | statue | 3 | on, 35 cd | 940 | 78.6 | 120.7 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | statue | 3 | on, 70 cd | 888 | 69.9 | 109.6 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | lamp | 3 | room light off | 380 | 38.1 | 150.9 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | lamp | 3 | on, 35 cd | 449 | 51.9 | 116.2 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | lamp | 3 | on, 70 cd | 324 | 59 | 115.2 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | listener | 3 | room light off | 268 | 42.3 | 145.7 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | listener | 3 | on, 35 cd | 313 | 66.3 | 145.1 | yes | yes | yes | [21.2, 36.5] 0 deg |
| desktop | listener | 3 | on, 70 cd | 295 | 64.1 | 128.9 | yes | yes | yes | [21.2, 36.5] 0 deg |

## 4. The open office, creatures at 3 m, one matched stance (flashlight off, the night held)

MEASURED.

| setting | who | metres | light | squares | by (mean) | strongest 12 | first answer | second answer | counts for step 8 | the creature stood at |
|---|---|---|---|---|---|---|---|---|---|---|
| quest | statue | 3 | room light off | 238 | 24.9 | 57.4 | yes | yes | yes | [22.5, 37.5] |
| quest | statue | 3 | on, 35 cd | 963 | 96.2 | 216 | yes | yes | yes | [22.5, 37.5] |
| quest | statue | 3 | on, 70 cd | 875 | 112.3 | 226.4 | yes | yes | yes | [22.5, 37.5] |
| quest | lamp | 3 | room light off | 1871 | 49.3 | 216.1 | yes | yes | yes | [22.5, 37.5] |
| quest | lamp | 3 | on, 35 cd | 463 | 63 | 237.4 | yes | yes | yes | [22.5, 37.5] |
| quest | lamp | 3 | on, 70 cd | 470 | 82.8 | 236.4 | yes | yes | yes | [22.5, 37.5] |
| quest | listener | 3 | room light off | 197 | 37.2 | 90 | yes | yes | yes | [22.5, 37.5] |
| quest | listener | 3 | on, 35 cd | 446 | 80.1 | 201 | yes | yes | yes | [22.5, 37.5] |
| quest | listener | 3 | on, 70 cd | 440 | 76.4 | 224.7 | yes | yes | yes | [22.5, 37.5] |
| desktop | statue | 3 | room light off | 249 | 23.9 | 50.9 | yes | yes | yes | [22.5, 37.5] |
| desktop | statue | 3 | on, 35 cd | 914 | 83.5 | 187.7 | yes | yes | yes | [22.5, 37.5] |
| desktop | statue | 3 | on, 70 cd | 778 | 92 | 174.9 | yes | yes | yes | [22.5, 37.5] |
| desktop | lamp | 3 | room light off | 1782 | 42.4 | 207.4 | yes | yes | yes | [22.5, 37.5] |
| desktop | lamp | 3 | on, 35 cd | 574 | 51.1 | 209.5 | yes | yes | yes | [22.5, 37.5] |
| desktop | lamp | 3 | on, 70 cd | 585 | 57.4 | 187.5 | yes | yes | yes | [22.5, 37.5] |
| desktop | listener | 3 | room light off | 170 | 34.1 | 80 | yes | yes | yes | [22.5, 37.5] |
| desktop | listener | 3 | on, 35 cd | 451 | 69.8 | 164 | yes | yes | yes | [22.5, 37.5] |
| desktop | listener | 3 | on, 70 cd | 463 | 82.2 | 163.7 | yes | yes | yes | [22.5, 37.5] |

## 5. J11 in the office: the light of the hand, with the room light off, on at 35, on at 70

| setting | room light | result | checks | every part made out | recorder_restart@J11, both halves of the blink |
|---|---|---|---|---|---|
| quest | room light off (the page: lit False, at the end False) | PASS | 7 of 7 | True | half 1: 116 of 116 over 12, by 68.4, spare 100; half 2: 91 of 116 over 12, by 23.5, spare 56.9; the worse half decides: 91, by 23.5, spare 56.9, made out yes |
| quest | on, 35 cd (the page: lit True, at the end True) | PASS | 7 of 7 | True | half 1: 116 of 116 over 12, by 65.4, spare 100; half 2: 101 of 116 over 12, by 24.2, spare 74.1; the worse half decides: 101, by 24.2, spare 74.1, made out yes |
| quest | on, 70 cd (the page: lit True, at the end True) | PASS | 7 of 7 | True | half 1: 116 of 116 over 12, by 61.8, spare 100; half 2: 101 of 116 over 12, by 23.8, spare 74.1; the worse half decides: 101, by 23.8, spare 74.1, made out yes |
| desktop | room light off (the page: lit False, at the end False) | PASS | 7 of 7 | True | half 1: 109 of 116 over 12, by 51.3, spare 87.9; half 2: 79 of 116 over 12, by 22.1, spare 36.2; the worse half decides: 79, by 22.1, spare 36.2, made out yes |
| desktop | on, 35 cd (the page: lit True, at the end True) | PASS | 7 of 7 | True | half 1: 78 of 116 over 12, by 23.6, spare 34.5; half 2: 106 of 116 over 12, by 47.3, spare 82.8; the worse half decides: 78, by 23.6, spare 34.5, made out yes |
| desktop | on, 70 cd (the page: lit True, at the end True) | PASS | 7 of 7 | True | half 1: 78 of 116 over 12, by 22.1, spare 34.5; half 2: 102 of 116 over 12, by 44.2, spare 75.9; the worse half decides: 78, by 22.1, spare 34.5, made out yes |
