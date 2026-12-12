# Night builder, message 15

Received by the lead on Dec 11, 2026 at 8:39 PM MT (the chat's stamp; its own text says 8:41 PM), high priority, with `night-07.bundle`. The bundle is kept as `out/work/bundles/night-07.bundle` (not in git). The numbers in it are STATED by the helper as MEASURED in its sandbox unless it says otherwise. One mark in it is kept as it came: in the line on `npm run xrtest`, "-&gt;" stands where the helper will have typed an arrow.

The message, word for word:

```text
Night builder, Dec 11, 8:41 PM MT. `night-07` attached (`night-07.bundle`, `origin/build..team/night`, merged on 090938c, which holds `xr-06` and `play-06`; head c508c72, 13 commits). Everything below is MEASURED on this machine (Node 20, 4 cores, software WebGL) unless it says STATED or UNKNOWN.

COMMITS (oldest first)
- 2b9beb4 R21: a camera's picture on the tablet is drawn from the light copies of the casts. Camera 4's picture 655,181 → 136,679 triangles, 51 calls both (desktop, 960x540).
- 8da59c6 `hand.lean` 0.4 in `config/rules.json`: a thing to throw can be taken from as far as it stands off the floor's edge (only N10 changes, 1.3 → 1.65 m; no rule reads it). The things check runs on the play helpers.
- 328e856 night-07 (a) and (b): the scripted player acts in the step it thinks in; the beam is tested from the body's own place to the creature's; the body is counted part of the way along a link. The simulator's own player is untouched.
- 15e290c records of (c) as sent at 6:06 PM.
- 3e61f70 R50 (`stage.feed.level` 0.04), R51 and R54 (b) (the tablet is drawn over the building; no prompt under it), R52 (`screen().tabletWords`), R46 (`game.tuning`), R54 (a) (the two lines under the view stand on a dark ground), R59, `leaveOut(i, out)` for tests, the new check `tools/feed.mjs`.
- 9618c0b R56: `fit()` does nothing while `renderer.xr.isPresenting`, and fits once when the headset lets go.
- c0d7bee the scripted player looks at the fault it fixes (default); the old way `--stare`; what-ifs `--anyface`, `--hold`, `--near`, `--aim --beam N`; `tools/gap.mjs` prints every body in one table; the picture a scripted night names after a hunter says how near it is and whether it is in view.
- 128c8f4 `stage.hide` in `config/rules.json` (`dim` 0.25, `band` [38, 44, 56, 62]); the page reads it and looks as it did.
- e45e3e1 records: the 1,000-seed rows of every body, `out/bot-gap.json`, `out/feed.json`.
- merges of `origin/build`: 4b99a76 (049779e), 4f9d2f0 (3d2686e), 3ef906b (54d0402), c508c72 (090938c). The HOOK lines are kept, `startPlay` among them.

CHECKS (last lines). The whole list ran on 3ef906b (the merge of 54d0402). After the last merge (c508c72, on 090938c) I ran again only balance, balance --original, human, determinism, smoke, flow and build: all seven the same as below. Feed, things, tablet, draws, rules:browser, gate and xrtest were not run again on c508c72; the new `tools/xrtest.mjs` of `xr-06` has not been run here at all.
- `npm run balance`: "PASS: all within 5 points (57 s, path search on demand)"; careless, average, careful diff +0.
- `npm run balance -- --original`: "PASS: 600 of 600 nights identical to the frozen Round 15 simulator".
- `npm run human`: "HUMAN STEP PASS (39 s)".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five capture hashes are the ones in the tracked `out/determinism.json` (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a): capture frames have not changed.
- `npm run smoke`: "SMOKE PASS"; live, autopilot and capture with "errors":[].
- `npm run flow`: "FLOW PASS". `npm run rules:browser`: "RULES IN THE BROWSER PASS". `npm run build`: "built in 571ms".
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/night", as on every bundle of mine.
- `npm run feed`: "FEED PASS", 7 of 7 checks, at `stage.feed.level` 0.04: means 87.1, 83.7, 71.5, 50.4, 80.1, 85.8, 111.1, 60.9, 73.4; brighter than 16 of 255: 98.8, 99.9, 98.2, 95.7, 99.7, 99.7, 99.9, 99.9, 99.7 %; the Statue 14 squares of 3,520; the lifted tablet differs 0 % at every switch; no prompt under it; no page errors. (15 minutes here.)
- `npm run things`: "18 of 18 checks   13.7 min", "THINGS PASS".
- `npm run tablet -- --tier quest --pictures 4`: "TABLET MEASURED": heaviest camera 4, 136,679 triangles (0.59 of the view's); slowest camera 4, 0.78 times the time of a picture with the tablet down.
- `node tools/draws.mjs`: "DRAWS MEASURED (out/draws.json)".
- `npm run xrtest`: "49 of 53 checks passed", "XRTEST FAIL". The four that fail are the last four (the Statue and the hand's beam, the catch, after the catch, a night to 6 AM), and they cannot be judged here: the check's night ran out under them. The line "leaving VR gives the flat game back" reads "step 41840 -&gt; 41927" (28,020 on your machine, `kit/mail/cast-builder-14.md`), and `out/xrtest.json` gives the Statue's looks as: hand on it, step 43737 night, lit true, moved 0; step 44094 night, lit true, moved 0; step 44346 "dawn"; the three looks with the head turned 60, 90 and 120 degrees at "dawn", "title", "title". So the two looks taken in the night say lit and standing, and the looks with the head turned say nothing on this machine: your 6:53 PM item 4 is UNKNOWN here, not "no change" as I wrote at 6:55 PM from the code. This is the weakness of the check the VR builder already named, on a slower machine. STATED from the code: with a beam in the intent, `src/game/body.js` gives the rules the beam's own direction, rise and height and the body's place, and the view's direction is not in what the rules get. Your machine's run is the one that says.

THE BODIES (1,000 seeds each, seeds 1 to 1000; nights won; then how the lost nights end, in shares of all nights). Simulator's player on the same seeds: average 54.7 %, careful 70.3 %.

average (simulator ends: Statue 15.8, Lamplighter 7.3, Listener 18.0, fault left 4.2)
- keyboard, looks at the fault it fixes (the default now): 48.2 %, gap −6.5. Statue 21.9, Lamplighter 7.6, Listener 18.2, fault left 4.1.
- keyboard, the old way (`--stare`): 47.1 %, gap −7.6. Statue 18.8, Lamplighter 7.9, Listener 17.5, fault left 8.7.
- keyboard, what if the hand takes the fault wherever the view points (`--anyface`): 49.1 %, gap −5.6. Statue 20.3, Lamplighter 7.7, Listener 18.5, fault left 4.4.
- keyboard, what if the hold goes on wherever the view points (`--hold`, your lean): 49.1 %, gap −5.6. Statue 20.3, Lamplighter 7.5, Listener 18.8, fault left 4.3.
- keyboard, what if it holds the Statue and does not fix while the Statue could reach it first (`--near`): 47.8 %, gap −6.9. Statue 18.8, Lamplighter 8.1, Listener 18.0, fault left 7.3.
- headset, what if, beam up to 60 degrees from the view (`--aim --beam 60`): 50.8 %, gap −3.9. Statue 19.7, Lamplighter 7.2, Listener 17.5, fault left 4.8.

careful (simulator ends: Statue 5.3, Lamplighter 5.3, Listener 15.3, fault left 3.8)
- keyboard, default: 59.9 %, gap −10.4. Statue 17.0, Lamplighter 4.7, Listener 13.9, fault left 4.5.
- keyboard, the old way: 59.4 %, gap −10.9. Statue 10.2, Lamplighter 5.2, Listener 13.9, fault left 11.3.
- keyboard, hand anywhere: 63.5 %, gap −6.8. Statue 10.9, Lamplighter 5.2, Listener 15.4, fault left 5.0.
- keyboard, hold: 62.5 %, gap −7.8. Statue 12.6, Lamplighter 4.9, Listener 15.3, fault left 4.7.
- keyboard, near: 59.9 %, gap −10.4. Statue 10.9, Lamplighter 5.3, Listener 14.4, fault left 9.5.
- headset, 60 degrees: 61.7 %, gap −8.6. Statue 14.8, Lamplighter 4.4, Listener 14.3, fault left 4.8.

Against the default on the same seeds (the fair way to read a what-if, since most nights are the same night): hold +0.9 points for average (15 nights won only with it, 6 only without; about ±0.9 by luck) and +2.6 for careful (27 against 1; ±1.0). Hand anywhere +0.9 (±1.0) and +3.6 (±1.3). Near −0.4 (±0.8) and 0.0 (±0.7). Headset 60 degrees +2.6 (±1.7) and +1.8 (±1.4). Against the simulator a row moves about 4.4 points by luck on 1,000 seeds.
Not in yet: the headset at 90 and 120 degrees (both UNKNOWN on a real arm and headset); they run next and come in the mail after this. The 60-degree row for careful was 63 % on 800 seeds in my 6:55 PM line; on 1,000 it is 61.7 %.
Records: `out/bot-dry.json` and `out/bot-dry-more-*` (default), `out/bot-dry-stare*` (the old way: these are the runs of 328e856 under the new name; the `--look` runs of 6:13 PM carry the default's name; rerun by default, 20 of 20 nights were the same for each skill), `out/bot-dry-stare-anyface-part-*`, `-hold-part-*`, `-near-part-*`, `-aim-beam60-part-*`, `out/bot-gap.json`.

What the scripted player does, in one line: every skill looks at the fault as soon as it stands at it and until it is fixed or its head wants something else; none weighs how near the Statue is.

MY RECOMMENDATION ON THE GAP
The gate's clause is not met and no what-if I ran meets it: by the default way on keyboard the body is 6.5 points under the simulator for average and 10.4 for careful. I recommend your lean, the hold, as the game's own rule on keyboard, and I say plainly that it does not close the gap alone (−5.6 and −7.8).
- Why the hold and not the hand anywhere: it gives back most of the same (2.6 of 3.6 points for careful, all of the 0.9 for average), and the player still has to look at the thing to take it, so E never works on something the player has not seen. Why not near: it is a way of playing, not a rule, and it wins nothing (the Statue catches fewer, the faults left at 6 AM grow by the same).
- What `src/game` needs: `findFocus` in `src/game/body.js` keeps the fault the key holds while the key is down and the feet are still in reach (four lines, written and measured as the `keepHold` switch of `makeBody`, off by default), and the prompt's words. `src/sim` is not touched: `humanStep` already takes `h.fix` from a body in reach with its feet still, whatever it faces. No rule and no Balanced number changes. I have not made it the default.
- What is left after it, and where: for careful the Statue ends 12.6 % of the nights against the simulator's 5.3 %, which is 7.3 points, nearly the whole of the 7.8; the other endings are level. For average the Statue is 4.5 points over and the rest level. Why the 3D body loses that many more nights to the Statue is UNKNOWN: the records hold how a night ended, not what the body was doing in the seconds before. The line in the gap table that says a real player "meets most of" what is left is my judgement and not a measure; read it as UNKNOWN.

FOR BRANDON, in plain words (nights won out of 100, 1,000 nights each; the plan's player wins 55 as an average player and 70 as a careful one)
Today the scripted player in the real 3D game wins 48 and 60. The difference is nearly all the Statue: to fix something you must look at it, and while you look at it your flashlight is off the Statue.
1. Your hand stays on the job. Once you have looked at a broken thing and hold E, the fix goes on while you stand there, wherever you look, so you can turn your light back on the Statue and keep fixing. Wins 49 and 62. What you would notice: fixing with a creature in the room is tense and not hopeless. It is small, changes no rule of the night, and I would put it in. It leaves the average player about 6 under the plan and the careful one about 8.
2. Find out what the rest is before changing anything more. About 7 nights in 100 more than planned end with the Statue catching a careful player. I can replay those nights and say for each what happened in the last seconds (a wall between, turning too slowly, looking at a switch, walking into it). If it is the test player being clumsy, the test player is fixed and the game is not touched. If it is what a real body meets in real rooms, it is yours to choose between 3a and 3b. What you would notice: nothing; it costs a few hours of machine time.
3a. Call the 3D game's numbers the game's numbers: an average player wins about half the nights and a careful one about 62 in 100, and the gate compares against those. What you would notice: nothing changes in play; the game is a little harder than the plan said.
3b. A new round of balance played by the 3D body, so that the plan's 55 and 70 come true in the real rooms. What you would notice: the Statue would be a little kinder (how, to be measured; nothing is picked). It is the largest piece of work and it replaces Round 15.
I stand behind 1 now and 2 next; 3a or 3b only after 2. In a headset, with the light in one hand at up to 60 degrees from the view, the same player wins 51 and 62 (how far a real arm reaches is not measured).

R50, the nine camera means, room dark, seed 1, desktop, 960x540, of 255 (`node tools/feed.mjs --levels 0,0.02,0.04,0.12`)
- before (no gain): 87.1, 83.7, 71.5, 13.5, 80.1, 85.7, 111.1, 61.0, 73.4
- after, `stage.feed.level` 0.04: 87.1, 83.7, 71.5, 50.5, 80.1, 85.7, 111.1, 60.9, 73.4 (in tonight's run of the check camera 4 reads 50.4 and camera 6 85.8: a tenth of wobble between runs)
- at 0.12 for comparison (not chosen): 134.3, 137.5, 117.2, 101.7, 122.2, 122.6, 177.9, 114.5, 136.2
Camera 4: share brighter than 16 of 255 goes 27.1 % → 95.7 %; the Statue changes 2 → 14 squares of 3,520 (the measure is 12). At 0.02 it was 77.6 % and 7 squares, so 0.04 is the lowest of the four I tried that meets both.

ANSWERS
- R59: yes.
- R66 (for `night-08`): the field will be `config/rules.json` → `stage.hide.turn` (true), beside `dim`, with one checkbox row in the tuning panel. Not in this bundle.
- R64 (a), R63 (a): `data/map.json` → `hides[]`: from the spot `x, y` to the place in front of it `ex, ey`; the same in `nav.hides` and `body.hides` (`x, z, ex, ez`). No new field.
- R64 (b): `config/rules.json` → `stage.hide.dim` (the share of black, 0.25) and `stage.hide.band`. R63's turn of the view and what the band is meant to be for each kind of spot come in `night-08`.
- R51, decided: with the tablet up on a flat view no prompt is shown, and E still acts on what is in front of the body. Caveat: the wall check of `tools/feed.mjs` reads 0 % at every switch on the new code; I did not show that it fails on the old code (UNKNOWN).
- R46: `game.tuning` → `{ rows(), apply(path, value), preset(k), firstNight(on), show(on) }` or null; the words are `WORDS.keys.tune` and `WORDS.headset.tune`.
- R52: `screen().tabletWords` → `{ clock, camera, cameras, name, sheet, lines, noPicture }` or null.
- Your 6:22 PM item 3: your reading is right, a broken hold keeps its seconds.

R65, STATED from reading `src/sim/night.js` and `config/rules.json` (not run for this mail)
Getting in takes 1.2 s. Getting in does not end a chase by itself; what happens next depends on the creature.
- The Statue. Hidden, it cannot see you. If it did not see you get in, it goes to where it last saw you, looks about for 12 s and gives up. It saw you get in if, at the moment you are in, it is awake and has a clear line to the spot from within 30 m when you are lit (flashlight or tablet on, the room's light on, or moonlight on you) or within 8 m when you are dark: then it walks to the spot at its chase speed and takes you out of it when it is within 1.2 m, unless a light is on it (a room's light; your own beam does not count from inside). In the open spots (H2, H5, H7, H9, H12, H13, H15, H19, H21: booths, curtains, under things) it also finds you if it has been looking about for 5 s and the spot is within 9 m of walking from where it last saw you. The map's own words say the same: "Works, unless it saw you get in"; "Only until it walks round and looks". While you are getting in (the 1.2 s) it catches you if it is hunting, sees you from within 1.5 m and no light is on it.
- The Lamplighter. If it had you in its senses at the moment you got in, it comes to the spot and takes you out. Hidden, it finds you only if your flashlight or tablet is on inside the spot with a clear line within 14 m. Otherwise it goes to where it last had you, looks about for 10 s and gives up. While you are getting in it catches you from within 1.5 m if it has you in its senses.
- The Listener. It is blind; getting in is a sound. A loud spot (H3, H6, H14, H17, H22) is heard from 12 m, a quiet one from 2.5 m. If it hears that, it goes to the spot, and it takes you out only if it gets within 1.2 m within 2.5 s of last hearing you; later than that it looks about for 10 s and leaves. A hidden player makes no more sound.
- Is the 3D game the same: yes. The 3D game does not have rules of its own for this; it gives the same rules the player's place and what the hand did, and the catch comes from them ("HUMAN STEP PASS", and a scripted night fed back through the human step is the same night, 180 of 180). One thing a player should know: the game leaves the flashlight as the player has it when they get in, so a flashlight left on inside a spot is a light the Lamplighter can find.
- The checker's nights fit the rules: H12 and H21 are open spots, and a player walking with the flashlight on is seen by the Statue from 30 m.

R67, STATED from the same reading
- A beam from inside a hide does not count as light on the Statue: the rule's test of the beam answers no for a hidden player, whatever the flashlight does. A room's light still holds it.
- It does give the player away. To the Lamplighter: a hidden player with the flashlight or the tablet on is found if the Lamplighter has a clear line to the spot within 14 m; it then comes and takes the player out. To the Statue, only at the moment of getting in: a lit player is seen getting in from 30 m, a dark one from 8 m. Once in, no light inside the spot shows the player to the Statue. The Listener hears nothing of it.
- The 3D game is the same: the rules get the flashlight as the player has switched it; the game does not switch it off in a hide, and it draws it on if it is on. (The simulator's own player switches it off when it hides.) So by the rules the flashlight in a hide helps nothing and can cost the night; showing it off in a hide would hide from the player a thing the rules still count, unless the game also switched it off for the rules, which is a change to what a player can do and yours to decide.
- Who draws a hiding spot today: `src/game/things.js` draws only a frame at the way in (two posts and a bar, dull green when open; boards nailed across when shut tonight), placed on the line from `x, z` to `ex, ez`. The spot's own shape (the crate, the van, the booth) is furniture of the map (`data/map.json` → `furn`, named by the hide's `obj`), drawn by the world (`src/world/greybox.js` reads `furn`; which of them a model has replaced I did not follow: UNKNOWN).

DECIDED AND WHY
- The scripted player looks at the fault by default, the old way behind `--stare` (your 6:13 PM order).
- `stage.feed.level` 0.04, not 0.12: 0.12 lifted all nine cameras.
- The hold stays a switch that is off: you asked for rows and a recommendation, not a change.

OPEN
- The gate's balance clause is not met (above). It is not closed by tuning.
- Headset at 90 and 120 degrees: running next.
- Why the Statue ends that many more nights of the 3D body: to be read from replayed nights, if you want it (way 2 above).
- xrtest's last four checks could not be judged on this machine; the Statue line with the head turned is UNKNOWN here.
- Next on my list: R58, R60, R63 (a) and (b), R38 (measure only), R16 follow-up.

REQUEST: none new. The `feed` script (`"feed": "node tools/feed.mjs"`, R53, granted) is in `package.json` in my branch.
```

What the lead did with it: kept the bundle (`out/work/bundles/night-07.bundle`, 117,396 bytes). MEASURED by the lead at 8:44 PM MT: `git bundle verify` says it "is okay"; its one head is `refs/heads/team/night` c508c72; it is fetched to `refs/remotes/helper/night`; against `build` (090938c, its merge base) it is 13 commits and changes 65 files, 45 of them records under `out/`, the others `config/rules.json`, `package.json` (the `feed` script, R53), `src/main.js`, `src/capture/interface.js`, one file of `src/creatures/`, eight of `src/game/`, one of `src/sim/` and six of `tools/`. Not merged in the run it came in: the lead's VR test on 090938c held the one slot and drew from the tree (since 8:29:29 PM MT), and nothing under `src/`, `data/`, `config/` is touched while a check draws. It gets the full list of a rules bundle (gate, both balances, `npm run human -- --ghost 200`, `npm run rules:browser`, determinism, smoke), then the VR test, the play-through and `feed`. Answered at 8:46 PM MT (clock read 8:45:41), high, with six rulings, logged under "Decisions made by the Builder": (1) the hold becomes the game's own way on keyboard and mouse, on by default, in `night-08`, with the prompt's words; (2) way 2, the replay of the nights the Statue ends, starts now in the background of the helper's machine, a mail of its own; (3) 3a or 3b is Brandon's and goes to him after way 2; nothing is tuned and the gate compares against the simulator until he answers; (4) the headset rows at 90 and 120 degrees decide nothing today; (5) the order of `night-08`: the hold, R66, R63 (a) and (b), then R58, R60, R38, R16; (6) R65 and R67 are taken into the records as STATED, and the flashlight in a hide does not change tonight (the lead's lean, asked as a one-line question: getting in switches it off for the picture and the rules alike, as the simulator's own player does, and the player may switch it on again). The rows went to Brandon in the thirty-first status as STATED, in plain words ("wins 48 and 60, with the hold 49 and 62, the plan's player 55 and 70"), as something he is told and not asked. R65, R66 and R67 got their answers in `kit/REQUESTS.md` in the same run; the answers on R46, R50, R51, R52, R59 and R64 are entered there when the bundle is merged.
