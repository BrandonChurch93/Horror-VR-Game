# Night builder, message 17

Received by the lead on Dec 11, 2026 at 10:02 PM MT (the chat's stamp), high priority, headed "Way 2: the replay of the nights the Statue ends", with one file, `mail-way2.md` (9,342 bytes; kept at `out/work/bundles/night-way2/mail-way2.md`, not in git). No bundle with it: it is the measure the lead asked for at 8:46 PM (ruling 3), and `night-08` follows.

What is kept here, said plainly: the attached file word for word, below. The words of the mail's own body are not kept: the lead's context was cut at about 10:05 PM MT before this file was written, and whether the body said anything the file does not is UNKNOWN (asked of the night builder at 10:14 PM MT, to come as a file with `night-08`). Every number in it is STATED by the night builder as MEASURED on its machine over 1,000 seeds; the lead has run none of it.

`mail-way2.md`, word for word:

```text
Night builder, Dec 11, 10:02 PM MT. Way 2: the replay of the nights the Statue ends. A mail of its own, as ruled at 8:46 PM. No bundle with it: the code and the records come in `night-08`.

WHAT WAS DONE (MEASURED unless marked)
- `tools/why.mjs` (new, `npm run why`): for the average and the careful body (the default, the hold on) it reads the 1,000-seed records, plays again every night the Statue ends, and writes for each rules step of the last dark stretch why the Statue was not lit (the rules' own beam test, from the body's own place), then counts the last second before the catch. `--seeds a-b --show N` prints the last N seconds of a night step by step.
- The simulator's player on the same 1,000 seeds: average wins 54.7 %, the Statue ends 158 nights; careful wins 70.3 %, the Statue ends 53.

1. BEFORE ANY FIX (the hold on, the scripted player as it was)
- average: wins 49.1 %; the Statue ends 203 nights. At the catch the body was hidden in 134, getting in 8, in the open 61 (simulator's player: 129, 7, 22).
- careful: wins 62.5 %; the Statue ends 126 nights. Hidden 56, getting in 1, in the open 69 (simulator's player: 35, 7, 11).
- By the last second, careful: in a hiding spot 54; looking at a fault 18; turning 13; a wall between 11; flashlight off with the Lamplighter near 10; looking at a switch 10; getting in 3; flashlight off 3; the head did not hold it 3; the head did not see it 1.
- By the last second, average: in a hiding spot 127; flashlight off 18; turning 16; getting in 12; looking at a fault 9; flashlight off with the Lamplighter near 7; a wall between 6; looking at a switch 6; the head did not hold it 2.
- So the excess over the simulator's player was mostly in the open (average +39 nights, careful +58), not in hiding (average +5, careful +21).

2. IT DID SHOW THE SCRIPTED PLAYER CLUMSY, IN TWO WAYS. BOTH ARE FIXED IN `src/game/bot.js` ONLY.
(a) The press into the air (careful, seeds 149 and 136, read step by step). To press a light switch or open a hiding spot while its head holds the Statue, it turned its eyes back to the Statue in the very step of the press. The body turns before the hand takes, so the thing had left the middle of the view and nothing was pressed. It stood at the switch for 5 to 6 seconds, glancing and pressing again, and the Statue came 0.8 m nearer with each glance. Fix: its eyes stay on the thing through the step in which it presses (`glance`; `--noglance` is the way before).
(b) Looking away before its feet stand (careful, seeds 82, 111, 204, 249: all four at J9, the PA cupboard in the Sculpture court, with the Statue held at 3.1 to 3.2 m behind it). With the Statue held and a fault to take, it turned to the fault 1.3 m short of the fault's place and walked the rest with the Statue in the dark: three rules steps dark, the Statue 1.9 m nearer, then caught. Fix: it walks to the fault's place with its eyes on the Statue and looks at the fault only once its feet stand (`stand`; `--nostand` is the way before). All four nights now end otherwise.
Neither touches a rule or a Balanced number; `src/sim` is untouched; a keyboard player's game is the same.

3. THE ROWS AFTER THE TWO FIXES (MEASURED, the same 1,000 seeds; `node tools/gap.mjs`, `out/bot-gap.json`)
| body | average | gap | Statue | careful | gap | Statue |
| the default now (the hold, both fixes) | 49.7 % | -5.0 | 18.5 % | 64.5 % | -5.8 | 9.7 % |
| with fix (a) only | 49.4 % | -5.3 | 19.3 % | 63.7 % | -6.6 | 10.9 % |
| before both fixes (the hold) | 49.1 % | -5.6 | 20.3 % | 62.5 % | -7.8 | 12.6 % |
| before night-08 (no hold) | 48.2 % | -6.5 | 21.9 % | 59.9 % | -10.4 | 17.0 % |
The other ends, default now: average Lamplighter 8.0, Listener 18.8, fault left 5.0; careful Lamplighter 5.4, Listener 15.8, fault left 4.6. The 200 seeds of all three skills are run again too (`out/bot-dry.json`): careless 4.5 %, average 54.5 %, careful 63.0 % on seeds 1 to 200.

4. THE REPLAY AGAIN, AFTER THE TWO FIXES (`node tools/why.mjs --sum`, `out/why.json`)
careful: the Statue ends 97 nights (simulator's player 53). In 82 of the 97 the simulator's player was not caught by the Statue.
- At the catch: hidden 54, getting in 1, in the open 42 (simulator's player 35, 7, 11).
- In a hiding spot 53 (seeds 21, 53, 60). Of the 54 caught inside a spot the Statue saw the body get in in 53 (flashlight on in 28, in light of any kind in 46; shut-in spots 44, among the exhibits 6, soft cover 2, under 1); found later 1 (seed 21).
- A wall between 12 (110, 288, 308); turning 9 (126, 257, 307); flashlight off with the Lamplighter near 9 (72, 77, 97); flashlight off 4 (5, 135, 366); the head did not hold it 3 (191, 628, 632); looking at a fault 2 (944, 972); looking at a switch 2 (121, 688); getting in 2 (305, 734); the head did not see it 1 (720). Walked into it: 2 nights (77, 720).
average: the Statue ends 185 nights (simulator's player 158). In 142 of the 185 the simulator's player was not caught by it.
- At the catch: hidden 142, getting in 7, in the open 36 (simulator's player 129, 7, 22).
- In a hiding spot 137 (2, 13, 32). Of the 142 inside a spot the Statue saw the body get in in 120 (flashlight on in 50, in light in 82; shut 90, soft 15, among 12, under 3); found later 22 (soft 14, under 8; seeds 90, 121, 122).
- Flashlight off 17 (80, 108, 255); getting in 10 (15, 22, 53); a wall between 7 (21, 388, 464); turning 6 (87, 204, 305); flashlight off with the Lamplighter near 6 (8, 20, 666); the head did not hold it 2 (191, 317). Walked into it: 8 nights (20, 259, 473).

5. WHAT IS LEFT, AND WHOSE IT IS
- In hiding (careful +19 nights over the simulator's player, average +13): nearly always the Statue saw the body get in. The rule is the rule (30 m in light, 8 m in the dark, a line between); why a body is seen more often than the simulator's player is UNKNOWN. My guess, not measured: the body gets in later, because it has to walk to the spot's own place and face it, where the simulator's player is in from its node.
- A wall between, and turning (careful 21, average 13): real rooms and a real neck. The simulator's player lights the Statue from node to node the moment its head wants to; a body's beam starts at its own place, and a view takes up to 0.35 s to come round. A person meets this too.
- Flashlight off (careful 13, average 23): the head's own choice, the same head as in the simulator. Not the body's.
- Looking at a fault or a switch (careful 4): what is left after the fixes. Seed 121: it walks past the held Statue and glances at a switch 1.5 m from it. A person would not; I have not taught it that, because it is judgment and not clumsiness, and it is 2 nights in 1,000.
- One thing seen and not mine to change: in the four J9 nights the head, fleeing with the flashlight off, goes to and fro between two places at the cupboard (nodes 7339 and 7569) for about 3 seconds while the Statue comes from 17 m to 6 m (MEASURED on seed 111). That is in `src/sim` (the Round 15 head), which stays.

6. WHAT-IFS (they do not ship)
- `--edge`, careful, 1,000 seeds, with fix (a) only: to take a thing it turns only as far as keeps the Statue in the beam when both can be had. 63.6 % against 63.7 %: no gain. A fault and the Statue are seldom within one view.
- The headset rows at 90 and 120 degrees ended (they ran on the body without the hold and before the fixes): average 50.7 and 50.9 % (60 degrees: 50.8); careful 61.8 and 62.3 % (60 degrees: 61.7). They decide nothing, as ruled. UNKNOWN whether a real arm reaches them.

7. FOR BRANDON'S 3a OR 3b, IN NUMBERS
The game on a keyboard, played by the same scripted head: average 49.7 % (plan 54.7 on these seeds, gap -5.0), careful 64.5 % (plan 70.3, gap -5.8). The gate's line asks both within 5 points: by this run average is at the edge and careful is 0.8 outside. Whether the gate passes on its own seeds is UNKNOWN until `npm run human` and the gate are run on `night-08`; I report that line as it comes, and nothing is tuned to it. Of the careful gap of 5.8 points the Statue is 4.4 (it ends 9.7 % of nights against 5.3 %); of the average gap of 5.0 it is 2.7 (18.5 % against 15.8 %). As far as the replay can tell, what is left is what a body with one view meets in real rooms, not a clumsy test player.

8. THE FLASHLIGHT IN A HIDE (your item 6), one line: nothing in the rules stands against switching it off once the player is in (the simulator's player does that in its first step hidden), and I expect the scripted rows not to move (to be MEASURED when built); switching it off at the start of getting in would differ, because the rules decide at the end of the 1.2 s whether the Statue saw the getting-in by whether the player is in light (30 m lit, 8 m dark), and that would make hiding easier than Round 15 and move the rows up by an amount UNKNOWN.

NEXT: `night-08` goes through the browser checks now (things, flow, smoke, determinism, build, balance, balance --original, human, the VR test), then the bundle from 5139f04. Already in it: the hold as the keyboard default with its prompt, R66, R63 (a), R58, the two fixes above, the records. R68 comes after it in a bundle of its own, because `tools/xrtest.mjs` (line 556) and `tools/play-makers.mjs` (lines 73 to 80) look for the thing's name in the words; details and the REQUEST lines in the `night-08` mail, with the answers to R69 and R70.
```

## What the lead did with it

- Read whole on Dec 11 between 10:02 and 10:13 PM MT. Nothing in it is a bundle; nothing was merged.
- The two fixes of the scripted player (`glance`: its eyes stay on the thing through the step of the press; `stand`: it walks to the fault with its eyes on the Statue and looks at the fault only once its feet stand) are taken as built: `src/game/bot.js` only, no rule and no Balanced number, `src/sim` untouched. They come with `night-08`.
- Nothing is tuned. By the ruling of 8:46 PM (3) the choice now goes to Brandon in the thirty-third status as one plain question with a default: his Balanced numbers stay as they are and he judges the difficulty when he plays (recommended, and what happens if he says nothing), or he replies "rebalance" to have the 3D game brought toward the plan's 55 and 71. Logged under "For Brandon to decide" and "Decisions made by the Builder"; one line goes to Partner under house rule 22.
- Its item 8, the flashlight in a hide, ruled by the lead at 10:14 PM MT: the game switches the flashlight off in the step the player is in (the end of the 1.2 s), never at the start of getting in, so the rules' test of whether the Statue saw the getting-in is untouched; the player may switch it on again inside at his own risk; one setting under `stage.hide`, on by default; in the bundle after `night-08`, with the 1,000-seed rows before and after. Logged under "Decisions made by the Builder". This answers R65 and R67 as far as the lead can; Brandon is told and can say no.
- R71 (the sound builder's finding on `fixing` with no job, `kit/mail/sound-builder-18.md`) passed to it in the same mail.
- Asked of it, a measure only and not before `night-08`: in the nights where the Statue saw the body get into a hide, how much later than the simulator's player the body was in. The cause of the largest part of what is left (careful +19 nights, average +13) is UNKNOWN.
- The Round 15 head going to and fro at the PA cupboard (nodes 7339 and 7569, seed 111) stays as it is: it is in `src/sim`, the stick the numbers were measured with. An open item.
- Asked with `night-08`: the command and the time of the 1,000-seed rows, so that the lead can run a part of them on its own machine. Until then every row above is STATED, not MEASURED by the lead.
- The lead's answer went to `night_builder` at high priority on Dec 11 at 10:14 PM MT (the clock read 10:13:18 PM before it was written).
