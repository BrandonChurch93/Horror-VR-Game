# Horror VR Game - Round 15 log (balance)

Written 10:02 PM MST, Dec 10 2026. Planning only; the game is not built.

## What was asked
Message 23: accept every Round 14 recommendation, then one more analysis: with three enemies on this map, find the balanced middle
("median" was dictated; read as the middle between a challenge and impossible).

## What was done
- sim.js: walking graph of the Round 14 plan (8,069 walkable points), the three creatures with their senses, faults, lights,
  hiding spots, warning music, and three scripted players (careless, average, careful).
- presets.js / mkcfg.js: four settings (Easy, Balanced, Hard, Brutal) that differ by seven numbers; RULES apply to all four.
- Sets: fin.jsonl (1,500 nights x 4 settings x 3 players), shape.jsonl (1,000 nights; rules switched off, more faults,
  shorter nights, creatures alone and in pairs, the camper), sens.jsonl (24 numbers, each a quarter down and up, 1,000 nights).
- causes.js -> causes_balanced.json (how each catch happened); pick.js / export.js -> nights.json (six recorded nights);
  reach.js -> reach.json (can you reach a hiding spot ahead of each creature from the moment the music starts).
- probe3.js -> probe3_easy_average.txt: with the wake rule off at the easy setting, 20 of 320 catches came with under 2 s
  of warning and all 20 were within 6 s of a wake-up.
- alt.js -> alt.jsonl: all three awake from the start, and earlier wake schedules (see the end of this file).
- Sheets: sheets15.py (Balance Sheet), sheets15b.py (Night Sheet, What Matters Sheet), rendered by sheets15.js at 1.5x into sheets/.

## Recommended Balanced setting (STATED)
Night 12 min; wakes 0:30, 4:30, 8:30 in shuffled order; warning music at 16 m on foot; others turn away 75% of the time while one
hunts; rounds steered to the player's room 25%; 25 s rest after a hunt; chase sting 30 m; catch 1.0 m; player sneak 1.0 / walk 2.0 /
run 4.0 m/s, 1.2 s into a hiding spot; 3 faults, all must be fixed; flashlight 14 m; room lights hold 25 s, 45 s cool-down;
nothing wakes within 20 m of the player (waits up to 20 s, then takes 5 s).
Statue patrol 1.2, chase 3.2, sees lit 30 m / dark 8 m, search 12 s. Lamplighter patrol 1.4, chase 2.8, own lamp 4.5 m, sees flashlight
30 m, tablet 14 m, search 10 s. Listener patrol 1.8, to a sound 2.6, charge 5.0, hears run 20 / walk 9 / sneak 2.5 m, memory 2.5 s.

## Results (MEASURED in simulation, scripted players)
Wins careless / average / careful, 1,500 nights: Easy 11.7 / 67.1 / 77.8; Balanced 4.7 / 54.7 / 71.2; Hard 1.3 / 35.7 / 55.9;
Brutal 0.1 / 18.9 / 38.4.
One number at a time (average, base 54.6%, noise +-4.5 points): three move it 10 points or more (wake times, music distance,
walking speed); three more by more than chance (Statue chase speed, Statue sight in light, running speed); 18 inside the noise.
Rules switched off (average / careful, base 54.6 / 70.3): all three from midnight 33.1 / 46.0; Listener never forgets 40.4 / 61.9;
walk out at 6 AM 47.0 / 65.5; no turn-taking 48.5 / 62.6; PA silences the warning 49.5 / 63.4 (100 of 474 catches unannounced);
can wake beside you 50.8 / 69.2.

## Rule changes proposed (need approval)
Listener only takes you within 2.5 s of your last sound; no fault ever touches the warning music; nothing wakes within 20 m;
room lights on a tired breaker; jobs one-handed; loud jobs, hiding makes a sound, water carries steps; noisy faults halve the
Listener's hearing; the night is won only with every fault fixed; turn-taking; moonlit floor counts as lit.
Staggered waking is the one that touches something the user said ("three enemies always there"): all three are in the building
all night but wake in turn.

## Known limits (UNKNOWN until played in a headset)
Walking speed and comfort; time to get into a hiding spot by hand; whether people learn not to hide in view of the Statue
(207 of 617 scripted catches); throwing and lures are not simulated; hiding all night is never caught (0 deaths in 1,000 nights),
so only the fix-everything rule stops camping; whether the music reads as distance; the Listener walks through a still player
(no bodies in the simulation); pacing of the quiet stretches (45% of the night; 93 s beside a hiding spot on night 173).

## Superseded or unusable files
- old/ and sw_a.jsonl / sw_b.jsonl (sweeps A and B): made with the old rule where faults shortened the warning. Do not quote.
- old/rule1/: the warning rule only, before the wake rule.
- sens0/1, shape0/1, fin0/1: the two halves that were merged into sens.jsonl, shape.jsonl, fin.jsonl.
- sheets15b.bak.py: backup from before the Night Sheet fixes. _matters_part.py, _p1.py, _p2.py: pieces already merged into sheets15b.py.
- sim.v1-v5.js, sim.dbg.js, try1.js, dbg.js, why.js, deaths.js, probe.js, probe2.js, shot1.js: earlier versions and one-off probes.

## Lessons
Check every figure on a sheet against the files (several early notes were wrong: running time, nearest Listener distance, run
length). Name files by real pixel size. Look at pictures at full size. Comparisons between settings are more trustworthy than the
absolute levels, because the scripted average player keeps hiding in view of the Statue.

## All three awake earlier (alt.jsonl, 1,000 nights each, MEASURED in simulation; average / careful wins; share of night with warning music)
- 0:30, 4:30, 8:30 (recommended): 54.6 / 70.3; 34%
- 0:30, 3:30, 6:30: 49.9 / 67.9; 37%
- 0:30, 3:00, 5:30: 48.4 / 62.5; 38%
- 0:30, 2:30, 4:30: 42.7 / 60.0; 40%
- all three from midnight: 33.1 / 46.0; 49%
- all three from midnight, softened (music 20 m, others always turn away, steering 15%): 48.0 / 55.1; 61%; 10% of nights alive at 6 AM
  with something still broken
The user's words (Dec 9, message 4): "I initially was thinking we have three that are always there but that's still up for debate ...
three might make it impossible unless it's a bigger map". Staggered waking keeps the same three in the building every night.

## Sheets delivered
Balance Sheet 3600x8438, Night Sheet 3600x10952, What Matters Sheet 3600x10199 (all in sheets/). Checks: no clipped or off-page
text, smallest chart text 15.8 px or larger.

## Open calls put to the user
1. When all three are awake: in turn at 0:30 / 4:30 / 8:30 (my pick) or earlier.
2. One balanced night with a hidden tuning panel (my pick) or a difficulty choice on the title screen.
3. Three faults a night (his number, my pick) or four.
