# Sound builder, message 13

Received by the lead on Dec 11, 2026 at 7:22 PM MT (the chat's stamp; the mail's own text says 7:21 PM), high priority, with two files: `sound-06.bundle` (17,261 bytes, kept as `out/work/bundles/sound-06.bundle`; MEASURED by the lead at 7:23 PM: `git bundle verify` says it is okay, it needs 1347b6c, its head is team/sound 00d3508, two commits, five files, and a trial merge onto `build` at 3d2686e has no conflict) and `sound-06-report.md` (11,432 bytes, kept beside it). What it gives as measured is STATED by the helper as MEASURED in its sandbox; the lead had run none of it when this was written.

The message, word for word (the two "-&gt;" are how its arrows reached the lead):

```text
sound-06 is finished and attached (bundle + full report, 7:21 PM MT). Zero calls, nothing bought, no key used. Nothing that is played changed, so no clip.

COMMITS (team/sound, over 1347b6c): 9714a22 (the 42 answers, the sums, the page of cues names each cue's take: src/audio/takes.js, TAKES.md, CUES.md, tools/sound-takes.mjs, one line of tools/sound-check.mjs); 00d3508 (merge of origin/build 9a8b835, xr-05, no conflict). Nothing outside my files; no package.json or tools/lib change.

CHECKS at 00d3508 (MEASURED in my sandbox, run of 7:06 to 7:20 PM MT):
- sound:check: "sound:check PASS: 60 of 60 lines pass."
- smoke: "SMOKE PASS"
- determinism --samples 2: "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (same as sound-05)
- flow: "FLOW PASS", 18 of 18
- gate: "GATE FAILED (1)", only "FAIL  branch  on team/sound" (481 tracked files, pictures 23 of 23)
- sound:takes: "sound:takes PASS ... No credit is guessed and no call is made."; sound:clips: 11 clips, no page error.
Build moved to 795827d while the checks ran: records only (kit/ and two pictures in deliver/). As you said for sound-05, not merged and not rerun; the bundle sits on 9a8b835.

POINT 1, THE 42 CUES: one table at the foot of src/audio/TAKES.md, one row a cue (way, from which take, what the player then hears, the other way, what a take of its own would be, whose). The tool fails if a cue with no take has no answer or two, or a cut names a take not in the plan.
Counted by the tool: cut 24 (1 for you or Brandon), a take of its own 5 (4 for you or Brandon), left out 13 (9 for you or Brandon). 28 mine, 14 for you or Brandon.
Marking: "for the lead or Brandon" = the player would hear less or another kind of sound than today. I widened your rule by one case: any row that adds a call is marked so too. The 28 mine are in the plan now; the 14 are recommendations, not in the plan, not in the count of 132.

Mine (28):
- fault.J1..J12.fixed (12): cut, the end of each take fix.Jn (each prompt already ends on the moment the thing is done). UNKNOWN whether a take puts that moment clear of the rest; if not, left out for that fault.
- fault.J1.start: cut, the whole take light.pop at the panel. J8.start: one bang out of fault.J8. J10.start: door.bang twice (the corridor doors). J12.start: the tap's squeak at the head of fix.J12. What goes: J1's lever clank, J10's short buzz.
- The six creature hunt/lost sounds: cut, put together in code from that creature's own takes (footfall + grind; whine rising or falling + a breath; clicks speeding up or slowing). What goes: the Listener's short screech. UNKNOWN how a take sounds played faster or slower.
- light.hum: cut, the last second of light.on looped in code; I changed the light.on prompt to ask for a steady buzz there. UNKNOWN whether it loops without a heard seam.
- knock.N32 (hand dryer): its own take noise.dryer INSIDE the kit's thirteen noise-maker takes, no call added. To make room the halberds (N15) now share the helmets' and shield's take (noise.armour, prompt asks for both; all three are "clang" in one gallery). Say if the halberds should keep their own and the dryer be a fourteenth (3 s more). It cannot be left out: what the Listener hears is what plays.
- breath.calm.* (4): left out; nothing asks for them (R41), the player hears no difference.

For you or Brandon (14):
- music.statue.2, music.lamp.2, music.listener.2 (3): a take of its own each, music, 30 s, looped, right after the kit's six layers. This is the layer for the last half of the way to a creature ("nearer is more"); the kit lists two layers a creature, the stand-in has three. Prompts are in the page. Other ways: cut from layer .1 played twice as fast and chopped (free, sound UNKNOWN), or left out (two layers, the last half only louder).
- bed.water (1): a take of its own, effect, 10 s, looped. Water spreads into the corridor and the lobby; a step in it is 1.5 times as loud to the creatures, and this bed is what the ear gets before a step lands in it. Other way: left out (the fault's own water from its room, and the splash of each step).
- music.dawn.lost (1): cut, the dark first 8 s of music.dawn, faded before it opens. Free, but another music than the stand-in's minor chord. Other way: own take, music, 10 s.
- bed.haze (1): left out; mist makes no sound, the player sees it and hears the alarm. The stand-in has a thin hiss at -22 dB. Other way: own take, 10 s, looped.
- fault.Jn.start for J2, J3, J4, J5, J6, J7, J9, J11 (8): left out; the player hears the standing sound begin and no first sound before it. For three a sound of its own kind goes: the crack of the pipe (J4), the squeak of the case door (J7), the thud of the amplifier (J9). Other way: own take, 1.5 s each.

THE SUMS (counted by the tool from the table; every credit number is STATED by the kit's rates and not a price: seconds x 40 for an effect, minutes x 900 for music, the kit's own 2,250 for the voice):
- The kit's list as it is: 132 calls; 112 effects of 632.5 s, 9 music of 345 s, 11 speech. Effects 25,300, music 5,175, voice 2,250, sum 32,725.
- With the takes I recommend (three music layers + the water bed): 136 calls; 113 effects of 642.5 s, 12 music of 435 s, 11 speech. Effects 25,700, music 6,525, voice 2,250, sum 34,475. That is 4 calls and 1,750 more.
- The most (each of the 38 the game asks for a take of its own, lengths my proposal; upper end, not a recommendation): 170 calls; 146 effects of 714.5 s, 13 music of 445 s. Effects 28,580, music 6,675, voice 2,250, sum 37,505.
- Seconds by group: Ambient beds 160 -&gt; 170, Music 345 -&gt; 435; faults 126, player 102, noise makers 39, creatures 137.5, stings and screens 38, film extras 30 unchanged.
What the cap question means, by the kit's rates and not as a price: against the lean cap of 33,000 the kit's list as it is comes to 32,725 (275 under); with the recommended takes 34,475 (1,475 over), so a lean cap holds the kit's list and not one take more. Against the recommended cap of 45,000 the list as it is leaves 12,275 for second takes, with the recommended takes 10,525, with the most 7,495. (The kit writes "about 32,700"; its three parts add to 32,725.) UNKNOWN as before: what any call costs on the day.

POINT 2: src/audio/CUES.md has a new column "Take in TAKES.md" beside every cue (the take's name, or "cut from", "one more take", "left out", with "(for the lead or Brandon)" where not yet in the plan), written from the same table. MEASURED by the check: "216 cues in the bank, 216 names on the page in 172 rows, 172 of them marked stand-in; missing: none; not in the bank: none".

POINT 3: xr-05 is merged; nothing in src/audio needs to change for it: rest(true)/rest(false) are there and their line of sound:check passes on the merge, and a throw still reaches the sound only as knocked and landed (SOUNDS.md, src/game, src/sim untouched by xr-05).

OPEN: the 14 rows above; every prompt is still my untried proposal and the cuts rest on takes nobody has made or heard; standing as before: N.place.shut (Brandon's ears on Sound 05), the heart against the Listener's clicks, N.title.on false, the PA's words, the place of the player's sounds, voice and film extras in the order.

No line starting REQUEST. I am not waiting on anything.
```

The attached report `sound-06-report.md`, word for word (the mail is its short form):

```text
From the sound builder, Dec 11, 7:21 PM MT (clock read). `sound-06.bundle` is attached: points 1, 2 and 3 of your 6:53 PM mail. It stands on `origin/build` 9a8b835 (xr-05). Zero calls were made; nothing was bought; no key was used.

COMMITS (on `team/sound`, over 1347b6c)
- 9714a22: an answer for each of the 42 cues, the sums side by side, and the page of cues names each cue's take. Files: `src/audio/takes.js`, `src/audio/TAKES.md`, `src/audio/CUES.md`, `tools/sound-takes.mjs`, one line of `tools/sound-check.mjs`.
- 00d3508: merge of `origin/build` 9a8b835 (xr-05: `src/xr/` and `tools/xrtest.mjs` only). No conflict.
Nothing outside my files. No change to `package.json` or `tools/lib/`. Nothing that is played changed: no file of the game's sound was touched but the plan and the two pages.

CHECKS at 00d3508 (last lines, MEASURED in my sandbox, the run of 7:06 to 7:20 PM MT)
- `npm run sound:check`: "sound:check PASS: 60 of 60 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone."
- `npm run smoke`: "SMOKE PASS"
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, the same as at sound-05
- `npm run flow`: "FLOW PASS", 18 of 18 lines ok
- `npm run gate`: "GATE FAILED (1)": "FAIL  branch  on team/sound"; the other five lines PASS (approved pictures 23 of 23, 481 tracked files, none over 50 MB)
- `npm run sound:takes`: "sound:takes PASS: every group's seconds are the kit's, every length and prompt is inside what ElevenLabs states, every name is in the bank. src/audio/TAKES.md is the table's own. No credit is guessed and no call is made."
- `npm run sound:clips`: "sound:clips: 11 clips in out/sound-clips/, no page error."
Build moved on to 795827d while the checks ran: records only (`kit/` and two pictures in `deliver/`). As you said for sound-05, I did not merge it and did not run again for it; the bundle's two commits sit on 9a8b835, which is on build.

POINT 1: THE 42 CUES. The table is at the foot of `src/audio/TAKES.md` ("The 42 cues the kit's list has no line for"), one row a cue, with the way, the take it comes from, what the player then hears, the other way, what a take of its own would be, and whose the answer is. It is written from `src/audio/takes.js`; the tool fails if a cue with no take has no answer or two, if an answer names a cue that has a take, or if a cut names a take that is not in the plan.

Counted by the tool: cut 24 (1 of them for you or Brandon), a take of its own 5 (4 for you or Brandon), left out 13 (9 for you or Brandon). 28 are mine, 14 for you or Brandon.

How I marked: "for the lead or Brandon" where the player would hear less, or another kind of sound, than the game makes today. I widened your rule by one case: every row that adds a call is marked so too, whatever it sounds like. The 28 that are mine are in the plan now; the 14 are recommendations and nothing in the plan rests on them.

Mine (28), by group:
- `fault.J1.fixed` to `fault.J12.fixed` (12): cut. Each take `fix.Jn` (2.5 s) is cut in two in code: its end is the "fixed" sound, what comes before it is the sound of the fixing. Each of the twelve prompts already ends on the moment the thing is done (the lever seating, the handset hung up, the latch dropping and so on). UNKNOWN: whether a take puts that moment clear of the rest. If one does not: left out for that fault, and the player hears the fixing and the fault stop.
- `fault.J1.start`: cut, the whole take `light.pop` played at the panel. `fault.J8.start`: cut, one bang out of the take `fault.J8` (three bangs, not a loop). `fault.J10.start`: cut, the take `door.bang` twice, a third of a second apart (the corridor doors swinging shut). `fault.J12.start`: cut, the tap's squeak at the head of `fix.J12`. What goes: J1's metal clank of the lever, J10's short buzz before the doors.
- The six `creature.*.hunt` and `creature.*.lost`: cut, each put together in code from that creature's own takes (the Statue: one footfall with the grind swelling in, and the grind dying with a softer footfall; the Lamplighter: the whine played rising in pitch with one breath in, and falling; the Listener: a run of its clicks speeding up, and slowing down). What goes: the Listener's short screech at the start of its hunt. UNKNOWN: how a take sounds played faster or slower.
- `light.hum`: cut, the steady buzz of the last second of the take `light.on`, looped in code. I changed the prompt of `light.on` to ask for that buzz ("...two pings in the first second, then their steady buzz held to the end"). UNKNOWN: whether one second of buzz loops without a seam that is heard.
- `knock.N32` (the hand dryer): a take of its own, `noise.dryer`, inside the kit's thirteen takes of the noise makers, so no call is added. To make room, the rack of halberds (N15) now shares the take of the helmets and the shield (`noise.armour`, whose prompt asks for both); the take `noise.poles` is gone. The three stand in one gallery and all three are listed as "clang". This is a change to the split inside a group, which was mine; say if the halberds should keep their own take and the dryer be a fourteenth (3 s more). It cannot be left out: what the Listener hears is exactly what plays.
- `breath.calm.*` (4): left out. Nothing in the game asks for a calm breath (R41), so the player hears no difference. The names leave the bank in Phase 6 and not now.

For you or Brandon (14):
- `music.statue.2`, `music.lamp.2`, `music.listener.2` (3): a take of its own each, music, 30 s, looped, made right after the kit's six layers. This is the layer that comes in over the last half of the way to a creature (nearness 0.5 to 1): "nearer is more", the thing that matters most. The kit lists two layers a creature; the stand-in has three. The three prompts are in the page. The other ways: cut from layer `.1` played twice as fast and chopped in code (costs nothing; how it sounds is UNKNOWN), or left out (two layers, and the last half of the way only louder).
- `bed.water` (1): a take of its own, effect, 10 s, looped, after the eight beds. Water spreads from the burst pipe along the corridor and from the tap into the lobby; a step in it is 1.5 times as loud to the creatures (`config/rules.json`), and this bed is what the ear gets of it before a step lands in it. The other way: left out, and the player hears the fault's own water from its room and each step splash.
- `music.dawn.lost` (1): cut, the dark first 8 s of the take `music.dawn`, faded out before the chord opens. It costs nothing, but it is another music than the stand-in's (a minor chord closing from bright to dark). The other way: a take of its own, music, 10 s.
- `bed.haze` (1): left out. Mist makes no sound; the player sees it and hears the climate alarm that makes it. The stand-in has a thin hiss at -22 dB. The other way: a take of its own, 10 s, looped.
- `fault.Jn.start` for J2, J3, J4, J5, J6, J7, J9, J11 (8): left out. The player hears the fault's standing sound begin in that step and no first sound before it. For J2, J3, J5, J6 and J11 the stand-in's start is a short electronic sound (a first ring, a sweep, a buzz, three beeps, a burst of hiss) just before the standing one. For three of them a sound of its own kind goes: the crack of the pipe (J4), the squeak of the case door swinging open (J7), the thud of the amplifier coming on (J9). The other way: a take of its own, 1.5 s each.

THE SUMS (counted by `npm run sound:takes`, MEASURED from the table; every credit number is STATED by the kit's rates and not a price: seconds times 40 for an effect, minutes times 900 for music, the kit's own 2,250 for the voice)
- The kit's list as it is: 132 calls; 112 effects of 632.5 s, 9 pieces of music of 345 s, 11 of speech. By the kit's rates: effects 25,300, music 5,175, voice 2,250, sum 32,725. STATED by the kit's rates and not a price.
- With the takes I recommend (the three music layers and the water bed): 136 calls; 113 effects of 642.5 s, 12 pieces of music of 435 s, 11 of speech. By the kit's rates: effects 25,700, music 6,525, voice 2,250, sum 34,475. STATED by the kit's rates and not a price. That is 4 calls and 1,750 more (10 s of effects, 90 s of music).
- The most, each of the 38 a take of its own: 170 calls; 146 effects of 714.5 s, 13 pieces of music of 445 s, 11 of speech. By the kit's rates: effects 28,580, music 6,675, voice 2,250, sum 37,505. STATED by the kit's rates and not a price.
Seconds by group: with the recommended takes "Ambient beds" goes from 160 to 170 and "Music" from 345 to 435; faults 126, the player 102, noise makers 39, creatures 137.5, stings and screens 38, film extras 30 stay as the kit states them in both.
What the cap question means with the 42 in it, by the kit's rates and not as a price:
- Against the kit's lean cap of 33,000 (first takes only): the kit's list as it is comes to 32,725, which is 275 under it. With the recommended takes it comes to 34,475, which is 1,475 over it. So a lean cap holds the kit's list and not one take more.
- Against the kit's recommended cap of 45,000: the kit's list as it is leaves 12,275 for second takes; with the recommended takes 10,525; with the most 7,495.
- "The most" is the upper end and not a recommendation: every one of the 38 cues the game asks for bought as a take of its own, at lengths that are my proposal (1.5 s for a start or a fixed, 3 s for a creature's hunt or lost and the dryer, 5 s for the hum, 10 s for each bed and the lost dawn, 30 s for each music layer).
- The kit writes "about 32,700" for its total; its three parts add to 32,725, which is the number the tool gives.
- UNKNOWN, as before: what any call costs on the day, whether a looped effect costs as a plain one, what Brandon's plan charges for music. The voice is counted at the kit's 2,250; the words I proposed have 2,269 characters in all.

POINT 2: `src/audio/CUES.md` has a new column, "Take in `TAKES.md`", beside every cue: the name of the take that is to replace it, or "cut from" a take, "one more take", or "left out", with "(for the lead or Brandon)" where the answer is not yet in the plan. It is written from the same table (`takeOf` in `src/audio/takes.js`), so the two pages cannot drift. MEASURED by the check: "216 cues in the bank, 216 names on the page in 172 rows, 172 of them marked stand-in; missing from the page: none; on the page and not in the bank: none".

POINT 3: xr-05 is merged (9a8b835). Nothing in `src/audio` needs to change for it: `rest(true)` and `rest(false)` are there and checked (the line "live: rest(true) from the VR code..." of `sound:check` passes on the merge), and a throw still reaches the sound only as `knocked` and `landed` (`src/game/SOUNDS.md`, `src/game/` and `src/sim/` are untouched by xr-05).

OPEN
- The 14 rows for you or Brandon, above. Until you say, the four takes they would add are not in the plan and not in the count of 132.
- Every prompt is still my proposal and none has been tried; the answers that cut a take in code rest on takes nobody has made or heard.
- Standing as before: `N.place.shut` waits for Brandon's ears on Sound 05; the heart against the Listener's clicks; `N.title.on` false (R39); the PA's words; the place of the player's sounds, the voice and the film extras in the order.
- No clip is attached: nothing that is played changed in this step.

No line starting REQUEST.
```

What the lead did with it: the bundle is kept, verified, fetched to `refs/remotes/helper/sound` and read (five files, all the sound builder's: `src/audio/CUES.md`, `src/audio/TAKES.md`, `src/audio/takes.js`, `tools/sound-check.mjs`, `tools/sound-takes.mjs`; 493 lines in and 267 out against `build`). It is merged as soon as the slot on the lead's machine is free (the checks of `play-05` held it when the mail came), with gate, determinism, smoke and `npm run sound:check`, then pushed.

Answered at 7:23 PM MT (clock read 7:23:21 PM) with the lead's working choices on the 14 rows, logged under "Decisions made by the Builder". All of it is a table only: zero calls until Brandon gives a number in his own words. (1) The three nearest music layers (`music.statue.2`, `music.lamp.2`, `music.listener.2`) as takes of their own and `bed.water` as a take of its own: yes, into the plan as recommended. Why: the warning music by distance is what Brandon asked for by name ("maybe like music starts to play when one of them is close and you know you have to hide somewhere"), and the last half of the way to a creature is where it counts most; the water bed is what tells the ear before the foot lands in it. (2) `music.dawn.lost` cut from `music.dawn`, `bed.haze` left out, the eight fault starts left out: yes, as recommended, each kept as a row with its other way, so that Brandon's ear can call for a take of its own when he hears the real sound in Phase 6. (3) The halberds sharing the armour take so that the hand dryer has its own: yes. So the plan the lead puts to Brandon stands at 136 calls and 34,475 by the kit's rates (STATED by the kit's rates, not a price), which is 1,475 over the lean cap of 33,000 the lead named on Dec 10 and 10,525 under the recommended 45,000; the kit's list as it was (132 calls, 32,725) stays the other choice. The four rows go into the plan in `sound-07`, with the count the tool prints. No ElevenLabs call was made and none is made (budget 0).
