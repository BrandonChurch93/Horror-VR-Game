# The cues

Every sound Horror VR Game can make, by name: what starts it, and how it is made. Every one of them is a **stand-in**: made in code
from tones, filtered noise and simple hits (`src/audio/cues/`), with no sound file, nothing fetched and no paid tool. Nobody has
heard them; what they are like to the ear is UNKNOWN until Brandon listens. In Phase 6 a cue is given a recorded or generated take:
a `.wav` named by the cue, laid in `src/audio/kept/` (`hour.chime.wav` for `hour.chime`; `src/audio/kept/README.md` says what the file
has to be). The bank (`src/audio/bank.js`) then plays the file where it played the stand-in, and the stand-in for every cue with no
file; the name, what starts it, where it is placed and its level stay as they are here. No take is kept yet.

- **Seconds**, **Kind** and **Level** are MEASURED from the bank by the script that wrote this table. A loop plays round for as long as the
  list of sounds keeps asking for it; a hit plays once. Level is the cue's own level in dB from `N.level` in `src/audio/numbers.js`
  (hits from a highest sample of 1, loops from an average of 0.1), before distance, walls and the master level.
- **What starts it** is an entry of the list of sounds (`src/game/SOUNDS.md`, written `like this`) or a part of the night's state.
  The code that turns one into the other is `src/audio/table.js`.
- Where a cue has several takes (`.0`, `.1` and so on), which one plays is picked by the step number, with no memory and no chance:
  the same steps pick the same takes.
- **Take in `TAKES.md`** is the take that is to replace the stand-in on the day Brandon gives the project an ElevenLabs number, by its name
  in the plan (`src/audio/TAKES.md`, where its exact prompt is). No call has been made. "cut from" means made in code from that take;
  "left out" means the cue gets no take and goes when the stand-ins go. Both are answers for the cues the kit's list has no line
  for; the foot of that page says what the player then hears, and the other way each could go.
- The groups are the groups of the cue list in `kit/11-SOUND.md`. `npm run sound:check` fails if a cue of the bank is missing from
  this page or a name here is not in the bank.

## Ambient beds

The tone of the room the ear is in: one bed at a time, crossing over in 1.2 s at a doorway. Not placed (it is all round).

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| `bed.hall` | 6 | loop | -24 | the ear is in the Great Hall | low-passed noise (a great volume of air) with a slow swell, and three small high ticks: the glass roof cooling | `bed.hall` | stand-in |
| `bed.gallery` | 6 | loop | -24 | the ear is in a gallery (arms and armour, antiquities, sculpture, paintings) | quieter, still air (low-passed noise) and one soft creak: a floorboard settling | `bed.gallery` | stand-in |
| `bed.corridor` | 6 | loop | -24 | the ear is in the service corridor | air with a narrow band of drone and a faint 100 Hz hum: a duct along its length | `bed.corridor` | stand-in |
| `bed.plant` | 6 | loop | -24 | the ear is in the plant room | air, a 60 Hz hum with six harmonics, pulsing twice a second: boilers and a pump | `bed.plant` | stand-in |
| `bed.dock` | 6 | loop | -24 | the ear is in the loading dock | band-passed noise that rises and falls slowly, over a low rumble: wind at the roller door | `bed.dock` | stand-in |
| `bed.back` | 6 | loop | -24 | the ear is in storage, the workshop or the staff room | faint dull air only: a low dead room | `bed.back` | stand-in |
| `bed.lobby` | 6 | loop | -24 | the ear is in the lobby or the security office | still air and a tick each second, two pitches in turn: the clock over the ticket desk | `bed.lobby` | stand-in |
| `bed.rest` | 6 | loop | -24 | the ear is in the restrooms | a narrow hiss (a cistern) and three falling drips | `bed.rest` | stand-in |
| `bed.water` | 4 | loop | -14 | the state: a room in `effects.water` (flooded while its fault lasts); placed at the nearest point of that room | two bands of noise washing slowly: water lying and lapping on a floor | `bed.water` | stand-in |
| `bed.haze` | 4 | loop | -22 | the state: `effects.haze` (the climate alarm's mist) | a thin high hiss | left out | stand-in |
| `light.hum` | 2 | loop | -22 | the state: a room in `lit`, or `light on` until `light off`, `breaker pops` or `light put out`; placed at the nearest point of that room | a 120 Hz hum with five harmonics and a faint high buzz beating at 120 Hz: a lit room's tubes | cut from `light.on` | stand-in |

## Faults

Each of the twelve faults of `data/map.json` (`jobs`) has four cues: the fault itself (a loop for as long as it is broken, at the
fault's place), the moment it starts, the sound of working on it (a loop while the hands are on it), and the moment it is fixed.

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| **J1** The breaker trips (plant) | | | | | | | |
| `fault.J1` | 4 | loop | -14 | `fault` with job J1, every step it is broken | a 120 Hz buzz through a band at 480 Hz with nine sharp spits: the panel arcing | `fault.J1` | stand-in |
| `fault.J1.start` | 1.8 | hit | -14 | `fault starts` with job J1 | a low thud, a metal clank and a hum falling away: the lever dropping out | cut from `light.pop` | stand-in |
| `fix.J1` | 2 | loop | -14 | `fixing` with job J1 (open the panel and throw the big lever back up); quieter when `loud` is false | a dry squeak and slow clicks: the big lever forced up | `fix.J1` | stand-in |
| `fault.J1.fixed` | 1.6 | hit | -14 | `fault fixed` with job J1 | a thud, a clank and a hum rising: the power back | cut from `fix.J1` | stand-in |
| **J2** The phone keeps ringing (staff) | | | | | | | |
| `fault.J2` | 6 | loop | -6 | `fault` with job J2, every step it is broken | a two-pitch bell (1180 and 1480 Hz) ringing 2 s in every 6 | `fault.J2` | stand-in |
| `fault.J2.start` | 0.75 | hit | -6 | `fault starts` with job J2 | the first short ring | left out | stand-in |
| `fix.J2` | 2 | loop | -14 | `fixing` with job J2 (lift the handset, listen, hang up); quieter when `loud` is false | a clack (the handset lifted) and a steady two-pitch tone in the ear | `fix.J2` | stand-in |
| `fault.J2.fixed` | 0.90 | hit | -6 | `fault fixed` with job J2 | a clack and the bell's last ring dying | cut from `fix.J2` | stand-in |
| **J3** The climate alarm goes off (workshop) | | | | | | | |
| `fault.J3` | 2 | loop | -8 | `fault` with job J3, every step it is broken | three beeps at 980 Hz every 2 s over a thin hiss of mist | `fault.J3` | stand-in |
| `fault.J3.start` | 0.70 | hit | -8 | `fault starts` with job J3 | a rising square-wave sweep and a breath of hiss | left out | stand-in |
| `fix.J3` | 1 | loop | -14 | `fixing` with job J3 (hold the reset, then turn the dial back); quieter when `loud` is false | a held soft tone and clicks: the dial turned back | `fix.J3` | stand-in |
| `fault.J3.fixed` | 0.70 | hit | -8 | `fault fixed` with job J3 | two beeps, high then low | cut from `fix.J3` | stand-in |
| **J4** A pipe bursts (storage) | | | | | | | |
| `fault.J4` | 4 | loop | -4 | `fault` with job J4, every step it is broken | a wide roar of noise round 2600 Hz with a low rumble, fluttering: spray from the pipe (a loud fault) | `fault.J4` | stand-in |
| `fault.J4.start` | 1.4 | hit | -4 | `fault starts` with job J4 | a metal crack, a thud and the hiss beginning | left out | stand-in |
| `fix.J4` | 2 | loop | -8 | `fixing` with job J4 (turn the wheel valve shut with both hands); quieter when `loud` is false | two rising squeaks and slow clicks: the wheel valve turned | `fix.J4` | stand-in |
| `fault.J4.fixed` | 2 | hit | -4 | `fault fixed` with job J4 | the hiss dying, a clank, then drips | cut from `fix.J4` | stand-in |
| **J5** The roller door alarm goes off (dock) | | | | | | | |
| `fault.J5` | 2 | loop | -4 | `fault` with job J5, every step it is broken | a square-wave siren sweeping 800 to 1100 Hz through a horn band, over a low motor hum: the alarm and its beacon (a loud fault) | `fault.J5` | stand-in |
| `fault.J5.start` | 0.50 | hit | -4 | `fault starts` with job J5 | a short harsh buzz | left out | stand-in |
| `fix.J5` | 2 | loop | -8 | `fixing` with job J5 (hold the hoist button until the alarm stops); quieter when `loud` is false | a motor hum with fast clicks, shaking 11 times a second: the hoist running | `fix.J5` | stand-in |
| `fault.J5.fixed` | 1.3 | hit | -4 | `fault fixed` with job J5 | a heavy thud, a long clank and a few clicks: the door down | cut from `fix.J5` | stand-in |
| **J6** The motion sensor keeps tripping (armour) | | | | | | | |
| `fault.J6` | 2.4 | loop | -9 | `fault` with job J6, every step it is broken | every 1.2 s a sharp crack and a rising whistle: the strobe firing and charging again | `fault.J6` | stand-in |
| `fault.J6.start` | 0.60 | hit | -9 | `fault starts` with job J6 | three high beeps | left out | stand-in |
| `fix.J6` | 1 | loop | -14 | `fixing` with job J6 (key in the reset on the wall panel); quieter when `loud` is false | four two-tone key presses | `fix.J6` | stand-in |
| `fault.J6.fixed` | 0.50 | hit | -9 | `fault fixed` with job J6 | a rising square-wave sweep | cut from `fix.J6` | stand-in |
| **J7** A case stands open, alarm chirping (antiq) | | | | | | | |
| `fault.J7` | 1.5 | loop | -10 | `fault` with job J7, every step it is broken | two short high chirps every 1.5 s | `fault.J7` | stand-in |
| `fault.J7.start` | 0.90 | hit | -10 | `fault starts` with job J7 | a high squeak and a ping: the case door swinging open | left out | stand-in |
| `fix.J7` | 1.5 | loop | -14 | `fixing` with job J7 (swing the case door shut and turn the key); quieter when `loud` is false | a falling squeak and small clicks: the door swung shut and the key turned | `fix.J7` | stand-in |
| `fault.J7.fixed` | 0.60 | hit | -10 | `fault fixed` with job J7 | two clacks: the lock | cut from `fix.J7` | stand-in |
| **J8** A window bangs in the wind (paintings) | | | | | | | |
| `fault.J8` | 8 | loop | -6 | `fault` with job J8, every step it is broken | gusts of band-passed noise over 8 s, and the frame slamming at uneven times (a thud, a wooden knock and a rattle of glass) | `fault.J8` | stand-in |
| `fault.J8.start` | 0.70 | hit | -6 | `fault starts` with job J8 | one slam | cut from `fault.J8` | stand-in |
| `fix.J8` | 2 | loop | -14 | `fixing` with job J8 (reach up, pull it shut, drop the latch); quieter when `loud` is false | a slow dry squeak and clicks: the window pulled in | `fix.J8` | stand-in |
| `fault.J8.fixed` | 0.80 | hit | -6 | `fault fixed` with job J8 | a softer slam and the latch dropping | cut from `fix.J8` | stand-in |
| **J9** The PA loops the closing announcement (sculpture) | | | | | | | |
| `fault.J9` | 8 | loop | -4 | `fault` with job J9, every step it is broken | a three-note chime, then a voice that is only the shape of one: a buzzing tone moved through vowel bands in the rhythm of speech, through a horn-speaker band, driven hard, with a late copy of itself as the other speakers. No words. Not placed: it comes from every speaker (see Speech) | `fault.J9`, `voice.line` | stand-in |
| `fault.J9.start` | 0.90 | hit | -4 | `fault starts` with job J9 | a thud, a rising squeal and a hiss: the amplifier coming on | left out | stand-in |
| `fix.J9` | 1 | loop | -14 | `fixing` with job J9 (open the amp cupboard and pull the plug); quieter when `loud` is false | a squeak and a short hiss: the cupboard opened | `fix.J9` | stand-in |
| `fault.J9.fixed` | 0.70 | hit | -4 | `fault fixed` with job J9 | a pop, a thud and a falling tone: the plug pulled | cut from `fix.J9` | stand-in |
| **J10** The fire panel faults (lobby) | | | | | | | |
| `fault.J10` | 2 | loop | -5 | `fault` with job J10, every step it is broken | a bell struck 12 times a second without a gap (1250 Hz and three higher partials) and a low clatter | `fault.J10` | stand-in |
| `fault.J10.start` | 1.4 | hit | -5 | `fault starts` with job J10 | a harsh buzz, then two heavy thuds with wooden knocks: the corridor doors swinging shut | cut from `door.bang` | stand-in |
| `fix.J10` | 1 | loop | -14 | `fixing` with job J10 (hold silence, then reset); quieter when `loud` is false | a square-wave tone switched on and off 4 times a second: the silence button held | `fix.J10` | stand-in |
| `fault.J10.fixed` | 1.8 | hit | -5 | `fault fixed` with job J10 | the bell's last stroke ringing out and one beep | cut from `fix.J10` | stand-in |
| **J11** The cameras drop out (office) | | | | | | | |
| `fault.J11` | 3 | loop | -14 | `fault` with job J11, every step it is broken | a quiet hiss, two falling beeps and a run of ticks every 3 s: the recorder complaining | `fault.J11` | stand-in |
| `fault.J11.start` | 0.80 | hit | -14 | `fault starts` with job J11 | a burst of hiss and a falling square-wave sweep | left out | stand-in |
| `fix.J11` | 2 | loop | -14 | `fixing` with job J11 (hold the recorder button until the timer ends); quieter when `loud` is false | a band of noise, a faint hum and ticks: the recorder starting again | `fix.J11` | stand-in |
| `fault.J11.fixed` | 0.80 | hit | -14 | `fault fixed` with job J11 | three rising beeps | cut from `fix.J11` | stand-in |
| **J12** A tap is left running (rest) | | | | | | | |
| `fault.J12` | 3 | loop | -10 | `fault` with job J12, every step it is broken | two bands of noise and 26 small rising blips: water running into a basin | `fault.J12` | stand-in |
| `fault.J12.start` | 0.80 | hit | -10 | `fault starts` with job J12 | a squeak and the water coming on | cut from `fix.J12` | stand-in |
| `fix.J12` | 1 | loop | -14 | `fixing` with job J12 (turn the tap off); quieter when `loud` is false | two falling squeaks: the tap turned | `fix.J12` | stand-in |
| `fault.J12.fixed` | 1.5 | hit | -10 | `fault fixed` with job J12 | four drips | cut from `fix.J12` | stand-in |

## The player

Placed at the listener: the feet land 0.2 m to the left and right in turn.

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| `step.concrete.0` to `step.concrete.3` (4) | 0.20 | hit | -19 | `steps` on concrete (and any floor the map does not name): 2 footfalls a second for `sneak`, 2.7 for `walk`, 3.6 for `run`, each louder than the last | a low thump falling in pitch (the heel) and two short bands of noise (the sole, grit) | `step.concrete` | stand-in |
| `step.lino.0` to `step.lino.3` (4) | 0.20 | hit | -19 | `steps` on lino: 2 footfalls a second for `sneak`, 2.7 for `walk`, 3.6 for `run`, each louder than the last | a softer thump, a duller tap and a small squeak | `step.lino` | stand-in |
| `step.stone.0` to `step.stone.3` (4) | 0.20 | hit | -19 | `steps` on stone: 2 footfalls a second for `sneak`, 2.7 for `walk`, 3.6 for `run`, each louder than the last | a hard short click of noise with two short ringing tones under it | `step.stone` | stand-in |
| `step.carpet.0` to `step.carpet.3` (4) | 0.18 | hit | -19 | `steps` with `muffled` on the Great Hall runner: same cadence as stone, at 0.38 times the pace gain | a low, soft heel thump and the sole brushing wool, without the stone click | cut from `step.stone` | stand-in |
| `step.wood.0` to `step.wood.3` (4) | 0.25 | hit | -19 | `steps` on wood: 2 footfalls a second for `sneak`, 2.7 for `walk`, 3.6 for `run`, each louder than the last | three short ringing tones (a board), a tick, and on some takes a small creak | `step.wood` | stand-in |
| `step.tile.0` to `step.tile.3` (4) | 0.20 | hit | -19 | `steps` on tile: 2 footfalls a second for `sneak`, 2.7 for `walk`, 3.6 for `run`, each louder than the last | a very short bright click with two quick high ringing tones | `step.tile` | stand-in |
| `step.wet.0` to `step.wet.3` (4) | 0.50 | hit | -17 | `steps` with `wet` true, beside the footfall of the floor | a burst of noise falling in pitch, a low slap and five small rising blips: a splash | `step.wet` | stand-in |
| `hide.in.shut` | 1.2 | hit | -16 | `in hiding` at a spot that shuts (a cupboard, a locker, a crate) | a creak, cloth, and a wooden door closing | `hide.in.shut` | stand-in |
| `hide.in.shut.noisy` | 1.3 | hit | -16 | `in hiding` with `noisy` true at a spot that shuts | a louder creak, cloth, and a metal locker door ringing shut | `hide.in.shut.noisy` | stand-in |
| `hide.in.soft` | 1.2 | hit | -16 | `in hiding` behind something soft (a curtain, dust sheets) | two sweeps of cloth | `hide.in.soft` | stand-in |
| `hide.in.soft.noisy` | 1.2 | hit | -16 | `in hiding` with `noisy` true behind something soft | cloth and six quick small clicks: curtain rings | `hide.in.soft.noisy` | stand-in |
| `hide.in.among` | 1.2 | hit | -16 | `in hiding` among things (crates, statues) | cloth, a soft bump, cloth | `hide.in.among` | stand-in |
| `hide.in.under` | 1.2 | hit | -16 | `in hiding` under something (a desk, a bench) | cloth, a scrape of low noise and a soft bump | `hide.in.under` | stand-in |
| `hide.out` | 0.80 | hit | -16 | `out of hiding` | a short creak and cloth | `hide.out` | stand-in |
| `hand.flashlight.on`, `hand.flashlight.off` | 0.12 | hit | -20 | the state: `player.flashlight` changes | two very short bright clicks 30 ms apart over a small low tick: a slide switch | `hand.flashlight.on`; `hand.flashlight.off` | stand-in |
| `hand.tablet.up`, `hand.tablet.down` | 0.50 | hit | -20 | the state: `player.tablet` changes | cloth and two short notes (rising for up, falling for down) | `hand.tablet.up`; `hand.tablet.down` | stand-in |
| `hand.tablet.static` | 1.5 | loop | -14 | the state: the tablet is up while `effects.camerasOut` | high-passed noise with 20 small crackles: snow on the screen | `hand.tablet.static` | stand-in |
| `breath.calm.in.0`, `breath.calm.in.1` | 1.1 | hit | -24 | no entry of the list asks for a calm breath yet. `breath` with `pace` `calm` (or the feet's `sneak`, `walk`) every step: one breath in and out every 4 s | a band of noise sweeping up (in) or down (out) with a soft swell | left out | stand-in |
| `breath.hard.in.0`, `breath.hard.in.1` | 0.60 | hit | -24 | `breath`, every step, with `how` `fast` (or `pace` `hard`, `run`): three breaths in four seconds. With `how` `held`: one breath in when the holding starts, and nothing while it lasts | the same, shorter and brighter, with a low band under it | `breath` | stand-in |
| `breath.calm.out.0`, `breath.calm.out.1` | 1.4 | hit | -24 | the same entry: the breath out | the same band falling, softer | left out | stand-in |
| `breath.hard.out.0`, `breath.hard.out.1` | 0.70 | hit | -24 | the same entry: the breath out | the same band falling | `breath` | stand-in |
| `heart.beat` | 0.45 | hit | -16 | `heartbeat`, every step it is heard; 64 beats a minute calm to 150 at its hardest, by the entry's `near` (0 to 1; with `hunted` never under 0.6) or `rate`, or with neither by how near the warning music says a creature is. Not placed; not pulled down with the other effects under the music | two low thumps 0.16 s apart (58 and 50 Hz, each with a little of its octave) | `heart` | stand-in |
| `cloth.move.0` to `cloth.move.3` (4) | 0.23 to 0.26 | hit | -26 | `cloth`, once for a move, with `why` (`crouch`, `stand`, `hide`, `out`). Also every step with `pace` as for the feet (about one rustle for two footfalls), which no entry asks for yet | a short band of noise with a quick flutter | `cloth` | stand-in |

## Noise makers

The 33 things of `data/map.json` (`noise`) that make a noise. A thing knocked sounds at its own place; a thrown thing where it lands.
There are three ways a stand-in is made: a **shatter** is a blow with nothing before it (the highest sample comes within 5 ms), then
many small ringing pieces falling for about a second; a **clang** is a struck metal thing ringing, with rattles after; a **clatter** is
a run of separate knocks of the thing's own matter. A thing on wheels rolls a little as it goes.

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| `knock.N1` | 2.4 | hit | -5 | `knocked` with thing N1 (pallet jack, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: low steel (150 Hz) with a 70 Hz boom, five rattles, and wheels rolling | `noise.steel` | stand-in |
| `knock.N2` | 3.2 | hit | -5 | `knocked` with thing N2 (oil drum, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: a deep long ring (118 Hz) with a boom: an empty drum | `noise.drum` | stand-in |
| `knock.N3` | 2.4 | hit | -5 | `knocked` with thing N3 (crate of empty bottles, listed as shatter) | shatter: glass, 70 pieces | `noise.glass` | stand-in |
| `knock.N4` | 2.4 | hit | -5 | `knocked` with thing N4 (tea chest of crockery, listed as shatter); also `landed` if it is ever thrown, a little quieter | shatter: crockery, 55 pieces | `noise.crockery` | stand-in |
| `knock.N5` | 1.6 | hit | -5 | `knocked` with thing N5 (picture frames leaning on a shelf, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: seven wooden knocks | `noise.wood` | stand-in |
| `knock.N6` | 2.4 | hit | -5 | `knocked` with thing N6 (tool trolley, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: 240 Hz with nine rattles of tools, and wheels | `noise.steel` | stand-in |
| `knock.N7` | 1.8 | hit | -5 | `knocked` with thing N7 (stack of paint tins, listed as clatter) | clatter: eight hollow tins | `noise.tins` | stand-in |
| `knock.N9` | 1.1 | hit | -5 | `knocked` with thing N9 (chair, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: three wooden knocks | `noise.wood` | stand-in |
| `knock.N10` | 2.4 | hit | -5 | `knocked` with thing N10 (mugs on the table, listed as shatter) | shatter: crockery, 22 pieces | `noise.crockery` | stand-in |
| `knock.N11` | 1.4 | hit | -5 | `knocked` with thing N11 (loose floor grating, listed as auto); also `landed` if it is ever thrown, a little quieter | a steel clang at 210 Hz and fourteen small clanks that slow down: the grating rocking in its frame | `noise.steel` | stand-in |
| `knock.N12` | 1.6 | hit | -5 | `knocked` with thing N12 (cleaning cart, listed as clatter) | clatter: nine plastic knocks, and wheels | `noise.tins` | stand-in |
| `knock.N13` | 1.9 | hit | -5 | `knocked` with thing N13 (stacked chairs, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: ten wooden knocks over 1.2 s | `noise.wood` | stand-in |
| `knock.N14` | 2.2 | hit | -5 | `knocked` with thing N14 (bucket under a drip, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: a small bright ring (410 Hz) | `noise.drum` | stand-in |
| `knock.N15` | 3.2 | hit | -5 | `knocked` with thing N15 (rack of halberds, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: a long bright ring (330 Hz) with eight rattles: shafts sliding down | `noise.armour` | stand-in |
| `knock.N16` | 3.2 | hit | -5 | `knocked` with thing N16 (table of helmets, listed as clang) | clang: 290 Hz with a boom and six rattles | `noise.armour` | stand-in |
| `knock.N17` | 3.2 | hit | -5 | `knocked` with thing N17 (shield leaning on the wall, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: a long ring (205 Hz) with three rattles: a plate settling | `noise.armour` | stand-in |
| `knock.N18` | 1.3 | hit | -5 | `knocked` with thing N18 (mop bucket and wet-floor sign, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: four plastic knocks | `noise.tins` | stand-in |
| `knock.N19` | 2.4 | hit | -5 | `knocked` with thing N19 (plaster bust on a thin pedestal, listed as shatter); also `landed` if it is ever thrown, a little quieter | shatter: plaster, 26 dull pieces | `noise.plaster` | stand-in |
| `knock.N20` | 2.4 | hit | -5 | `knocked` with thing N20 (table of specimen jars, listed as shatter); also `landed` if it is ever thrown, a little quieter | shatter: glass, 80 pieces | `noise.glass` | stand-in |
| `knock.N21` | 2.4 | hit | -5 | `knocked` with thing N21 (drinks trolley from the reception, listed as shatter) | shatter: glass, 75 pieces | `noise.glass` | stand-in |
| `knock.N22` | 2.4 | hit | -5 | `knocked` with thing N22 (amphora on a stand, listed as shatter); also `landed` if it is ever thrown, a little quieter | shatter: a big ceramic, 30 pieces | `noise.clay` | stand-in |
| `knock.N23` | 2.4 | hit | -5 | `knocked` with thing N23 (table of clay pots, listed as shatter); also `landed` if it is ever thrown, a little quieter | shatter: ceramic, 45 pieces | `noise.clay` | stand-in |
| `knock.N24` | 1.3 | hit | -5 | `knocked` with thing N24 (painting on an easel, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: four wooden knocks | `noise.wood` | stand-in |
| `knock.N25` | 2 | hit | -5 | `knocked` with thing N25 (rope posts, listed as clatter); also `landed` if it is ever thrown, a little quieter | clang: brass posts going over (360 Hz, a boom, three rattles) | `noise.tins` | stand-in |
| `knock.N26` | 2.4 | hit | -5 | `knocked` with thing N26 (drinks table from the reception, listed as shatter) | shatter: glass, 60 pieces | `noise.glass` | stand-in |
| `knock.N28` | 1.5 | hit | -5 | `knocked` with thing N28 (brochure stand, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: six wiry knocks | `noise.tins` | stand-in |
| `knock.N29` | 2 | hit | -5 | `knocked` with thing N29 (donation box full of coins, listed as clatter) | clatter: 40 coins | `noise.coins` | stand-in |
| `knock.N30` | 1.2 | hit | -5 | `knocked` with thing N30 (office chair on wheels, listed as clatter); also `landed` if it is ever thrown, a little quieter | clatter: three plastic knocks, and wheels | `noise.wood` | stand-in |
| `knock.N31` | 2.4 | hit | -5 | `knocked` with thing N31 (mugs on the shelf, listed as shatter) | shatter: crockery, 20 pieces | `noise.crockery` | stand-in |
| `knock.N32` | 3.4 | hit | -5 | `knocked` with thing N32 (hand dryer, listed as auto); also `landed` if it is ever thrown, a little quieter | a motor hum winding up in a third of a second under two bands of rushing air, 3.4 s | `noise.dryer` | stand-in |
| `knock.N33` | 1.9 | hit | -5 | `knocked` with thing N33 (bin, listed as clang); also `landed` if it is ever thrown, a little quieter | clang: a small tinny ring (520 Hz) | `noise.drum` | stand-in |
| `land.N3` | 2.4 | hit | -6 | `landed` with thing N3 (thrown from: crate of empty bottles) | shatter: glass, 28 pieces, no table going over | `noise.glass` | stand-in |
| `land.N7` | 1.4 | hit | -6 | `landed` with thing N7 (thrown from: stack of paint tins) | clatter: four tins | `noise.tins` | stand-in |
| `land.N10` | 2.4 | hit | -6 | `landed` with thing N10 (thrown from: mugs on the table) | shatter: crockery, 14 pieces | `noise.crockery` | stand-in |
| `land.N12` | 1.2 | hit | -6 | `landed` with thing N12 (thrown from: cleaning cart) | clatter: three plastic knocks | `noise.tins` | stand-in |
| `land.N16` | 1.7 | hit | -6 | `landed` with thing N16 (thrown from: table of helmets) | clang: a small steel ring (560 Hz): a gauntlet | `noise.armour` | stand-in |
| `land.N21` | 2.4 | hit | -6 | `landed` with thing N21 (thrown from: drinks trolley from the reception) | shatter: glass, 34 pieces | `noise.glass` | stand-in |
| `land.N26` | 2.4 | hit | -6 | `landed` with thing N26 (thrown from: drinks table from the reception) | shatter: glass, 22 pieces | `noise.glass` | stand-in |
| `land.N29` | 1.6 | hit | -6 | `landed` with thing N29 (thrown from: donation box full of coins) | clatter: 22 coins | `noise.coins` | stand-in |
| `land.N31` | 2.4 | hit | -6 | `landed` with thing N31 (thrown from: mugs on the shelf) | shatter: crockery, 14 pieces | `noise.crockery` | stand-in |
| `lure.N8.start` | 0.70 | hit | -10 | `lure starts` with thing N8 (the radio on the bench) | a switch clack, a falling whistle and a breath of hiss: tuning in | `noise.radio` | stand-in |
| `lure.N8` | 5 | loop | -10 | `lure` at the radio, every step it plays (15 s) | a 5 s tune of 16 square-wave notes with a bass and a tick, crackles and hiss, through a small-speaker band, driven | `noise.radio` | stand-in |
| `lure.N27.start` | 2.8 | hit | -8 | `lure starts` with thing N27 (the bell on the ticket desk); or the first `lure` there if no start was given | one struck bell: 2100 Hz and three higher partials, ringing 2.8 s | `noise.bell` | stand-in |

## Creatures

Each creature's sounds come from where its `creature` entry puts it, and move with it. `wake` is placed at the place it gives.

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| **The Statue** | | | | | | | |
| `creature.statue.footfall.0` to `creature.statue.footfall.2` (3) | 4.2 | hit | -9 | `creature` with who `statue`: one for every 1.5 m it moves (louder when it hunts); none while `still` | a bronze bell struck (prime 104, 110 or 117 Hz, ten partials not in tune, ringing over 4 s), with a low thump falling in pitch (the weight) and a band of noise (stone under it) | `statue.footfalls` | stand-in |
| `creature.statue.grind` | 4 | loop | -6 | `creature` with who `statue`, while it moves; louder and higher the faster it goes; none while `still` | brown noise through bands at 170 and 520 Hz, catching and letting go: stone on stone | `statue.grind` | stand-in |
| *the ring cut dead* | | | | `creature` with `still` true (a light is on it): everything of the Statue's, its ring and its echo too, is cut to nothing in 14 ms and stays so | not a cue: a gate on the Statue's own sounds | none: the game does it | stand-in |
| `creature.statue.wake` | 4 | hit | -12 | `wake` with who `statue` | two cracks of noise (stone), a bronze groan at 82 Hz swelling, and a low rumble | `statue.wake` | stand-in |
| `creature.statue.hunt` | 3 | hit | -12 | `hunt starts` with who `statue` | a bronze stroke at 147 Hz, a crack and a swell of low noise | cut from `statue.footfalls` and `statue.grind` | stand-in |
| `creature.statue.lost` | 3 | hit | -12 | `hunt ends` with who `statue` | low noise dying away and a soft bronze stroke at 98 Hz | cut from `statue.grind` and `statue.footfalls` | stand-in |
| `creature.statue.scream` | 1.9 | hit | -3 | `scream` with who `statue`: everything else stops in 40 ms; not placed (in the face) | six sawtooth tones not in tune, rising, through a band at 1900 Hz, chopped 70 times a second, over a blow in the chest and a rush of noise; driven hard | `statue.scream.1`, `statue.scream.2`, `statue.scream.3` | stand-in |
| **The Lamplighter** | | | | | | | |
| `creature.lamp.whine` | 2 | loop | -7 | `creature` with who `lamp`: louder and higher as `far` falls (30 m to 0); quieter in `goto`, and none in `search` (it has lost the light) | one high tone (2093 Hz at its own pitch, played lower when far) with two harmonics, side tones 120 Hz apart and a narrow band of noise, beating at 120 Hz: a filament singing | `lamp.whine` | stand-in |
| `creature.lamp.breath` | 6.4 | loop | -12 | `creature` with who `lamp`, always | three bands of noise (520, 1250, 2700 Hz) shaped as a breath in, a held gape, and a breath out with a rattle; twice in 6.4 s | `lamp.breath` | stand-in |
| `creature.lamp.foot.0` to `creature.lamp.foot.2` (3) | 0.22 | hit | -16 | `creature` with who `lamp`: one for every 0.7 m it moves | a soft low pat of noise with a small slap: a bare foot | `lamp.feet` | stand-in |
| `creature.lamp.neck.0`, `creature.lamp.neck.1` | 0.50 | hit | -14 | `creature` with who `lamp`: in about 7 steps of 100 (picked by the step number) | three to five small dry cracks | `lamp.neck` | stand-in |
| `creature.lamp.wake` | 3.6 | hit | -12 | `wake` with who `lamp` | a flickering buzz that climbs into the whine, then the first wet breath | `lamp.wake` | stand-in |
| `creature.lamp.hunt` | 2.2 | hit | -12 | `hunt starts` with who `lamp` | the whine leaping up in half a second, with a gasp of noise | cut from `lamp.whine` and `lamp.breath` | stand-in |
| `creature.lamp.lost` | 2.2 | hit | -12 | `hunt ends` with who `lamp` | the whine falling away | cut from `lamp.whine` | stand-in |
| `creature.lamp.scream` | 1.8 | hit | -3 | `scream` with who `lamp`: everything else stops in 40 ms; not placed | a sawtooth voice rising through three mouth bands with wet noise, shaking 27 times a second, and the whine rising with it; driven hard | `lamp.scream.1`, `lamp.scream.2`, `lamp.scream.3` | stand-in |
| **The Listener** | | | | | | | |
| `creature.listener.click.0` to `creature.listener.click.3` (4) | 0.03 | hit | -11 | `creature` with who `listener`: 5 a second in `patrol`, 9 in `goto` and `search`, 12 in `hunt`, 16 in `chase`, not quite even; none once it has stood for two steps (it is listening) | three very short ringing tones (near 1700, 4000 and 6800 Hz) and a tick of noise, 30 ms in all | `listener.clicks` | stand-in |
| `creature.listener.claw.0` to `creature.listener.claw.3` (4) | 0.09 | hit | -18 | `creature` with who `listener`: one for every 0.22 m it moves | a short bright scratch of noise with a longer faint one | `listener.claws.stone`, `listener.claws.plaster` | stand-in |
| `creature.listener.ear.0` to `creature.listener.ear.2` (3) | 0.30 | hit | -16 | `creature` with who `listener`: once, as it stops to listen | two soft low bands of noise swelling for a fifth of a second: leathery ears turning | `listener.ears` | stand-in |
| `creature.listener.wake` | 2.6 | hit | -4 | `wake` with who `listener` | clicks that speed up, a thump (the lid of the crate) and fourteen claw scratches | `listener.wake` | stand-in |
| `creature.listener.hunt` | 1.8 | hit | -12 | `hunt starts` with who `listener` | a short rising screech and a fast run of clicks | cut from `listener.clicks` | stand-in |
| `creature.listener.lost` | 1.8 | hit | -12 | `hunt ends` with who `listener` | a run of clicks slowing down | cut from `listener.clicks` | stand-in |
| `creature.listener.scream` | 1.6 | hit | -3 | `scream` with who `listener`: everything else stops in 40 ms; not placed | a screech rising from 2400 to 5200 Hz, shaking, with clicks 60 to 80 a second and a blow in the chest; driven hard | `listener.scream.1`, `listener.scream.2`, `listener.scream.3` | stand-in |

## Stings and screens

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| `sting.statue` | 3.2 | hit | -7 | `sting` with who `statue`; not placed; on the music bus, and the effects fall back under it for 1.5 s | a low thump falling in pitch and a struck plate (98 Hz and seven partials, bowed noise in each), 3.2 s | `sting.statue` | stand-in |
| `sting.lamp` | 2.8 | hit | -7 | `sting` with who `lamp` | fourteen music-box teeth struck almost at once, out of tune, a buzz of mains harmonics and a rising whistle, 2.8 s | `sting.lamp` | stand-in |
| `sting.listener` | 2.4 | hit | -7 | `sting` with who `listener` | six high sawtooth tones struck together through a band at 2600 Hz, a slap of noise and seven clicks speeding up, 2.4 s | `sting.listener` | stand-in |
| `dawn.chime` | 5.5 | hit | -9 | `dawn`: the night's sounds fade in 1.5 s; placed at the front doors (the middle of the lobby's south wall) | two strokes of a clock bell (220 Hz and five partials), 1.6 s apart | `dawn.chime` | stand-in |
| `dawn.chain` | 2.5 | hit | -9 | `dawn` with `chain` true, 1.2 s after the chime; at the front doors | about 50 small metal links ringing as they run out, and a heavy end | `dawn.chain` | stand-in |
| `doors.unchain` | 2 | hit | -9 | `doors unchain` (only in a rules setting that is not shipped); at the front doors | a shorter, lighter run of links | `dawn.chain` | stand-in |
| `light.on` | 0.60 | hit | -15 | `light on`; placed at the room's switch nearest the ear | a switch clack, two small pings (the tubes catching) and a breath of hum | `light.on` | stand-in |
| `light.off` | 0.12 | hit | -15 | `light off` | a switch clack | `light.off` | stand-in |
| `light.pop` | 0.90 | hit | -9 | `breaker pops` (the room light went out by itself) | a sharp crack, a small thud and a hum falling away | `light.pop` | stand-in |
| `light.dead.breaker` | 0.12 | hit | -15 | `dead switch` with why `breaker` | a dull clack and nothing after it | `light.off` | stand-in |
| `light.dead.resting` | 0.70 | hit | -15 | `dead switch` with why `resting` | a dull clack and a few faint ticks: the breaker still warm | `light.dead.resting` | stand-in |
| `light.snuff` | 1 | hit | -15 | `light put out` (the Lamplighter put the room's light out) | a high ping, a soft breath of low noise and a hum falling away | `light.snuff` | stand-in |
| `door.bang` | 1.2 | hit | -5 | `fire door bangs`; placed at the door | a heavy thud, two wooden knocks, a metal ring and a rattle | `door.bang` | stand-in |
| `hour.chime` | 3.2 | hit | -12 | `hour` (or `hour chime`), once, when the night's clock turns an hour. Not placed: heard wherever the guard is | one stroke of a small bell (392 Hz and four partials) | `hour.chime` | stand-in |
| `catch.hit` | 1.6 | hit | -16 | `catch hit` (or `catch`), once, in the scream's step, landing `after` seconds into it. On the creatures' bus, which a scream leaves open; not placed. Its level is set so that the scream and the hit together do not bend the master | a blow with nothing before it: a boom falling from 150 to 42 Hz, a crack of noise, and a low clang dying | `catch.hit` | stand-in |

## Film extras

Not made. The ten hits, risers and whooshes of the kit's list are for the film's cut and nothing in the game asks for them. They are
made when the film's cue sheet names them.

## Music

The warning music: three loops of 8 s for each creature, the same length so that they stay in step. `music` gives, for each creature
within reach, how far it is (`far`) and the distance the music starts at (`within`, 16 m as shipped; read from the list, never written
here). Nearness runs 0 at `within` to 1 at the feet. Layer 0 is there from the first step (at 40% and rising); layer 1 comes in from
nearness 0.2 to 0.65; layer 2 from 0.5 to 1. Each creature's music sits in its own part of the range of pitch (the Statue below
300 Hz, the Lamplighter 300 to 1500 Hz, the Listener above 1500 Hz), so that two at once are both heard. Not placed: it is music,
and wide (left and right are made apart). While a music plays, the effects fall back and give up that music's part of the range.
Every layer is held to its own level round its loop (its slow swings pressed to a quarter, measured over half a second), so that
what grows is the distance and nothing else: second by second, a music does not fall while its creature comes nearer.

| Cue | Seconds | Kind | Level, dB | What starts it | How it is made | Take in `TAKES.md` | State |
|---|---|---|---|---|---|---|---|
| `music.statue.0` | 8 | loop | -1 | `music` with who `statue` in `near`: from the first step | six pairs of low tones a fraction of a hertz apart (36.75 to 220.5 Hz), beating slowly, over low-passed brown noise: a deep drone | `music.statue.0` | stand-in |
| `music.statue.1` | 8 | loop | -3 | `music`, who `statue`: nearness 0.2 to 0.65 | eight partials of a metal plate on 98 Hz, each a narrow band of noise round its pitch swelling and fading on its own: bowed metal | `music.statue.1` | stand-in |
| `music.statue.2` | 8 | loop | -6 | `music`, who `statue`: nearness 0.5 to 1 | the same an octave up on 196 Hz with close, sour pairs, shuddering six times a second | `music.statue.2` | stand-in |
| `music.lamp.0` | 8 | loop | -4 | `music` with who `lamp` in `near`: from the first step | every second note of a 16-note music-box tune, left to ring, a little out of tune, over a faint buzz of mains harmonics (360 to 900 Hz) | `music.lamp.0` | stand-in |
| `music.lamp.1` | 8 | loop | -1 | `music`, who `lamp`: nearness 0.2 to 0.65 | the whole tune, two notes a second: struck teeth (four partials each), up to 30 cents out, about one tooth in five bent flat | `music.lamp.1` | stand-in |
| `music.lamp.2` | 8 | loop | -5 | `music`, who `lamp`: nearness 0.5 to 1 | the tune twice as fast and an octave up, up to 55 cents out, wavering in pitch | `music.lamp.2` | stand-in |
| `music.listener.0` | 8 | loop | -3 | `music` with who `listener` in `near`: from the first step | a breath in and out, twice in 8 s, told by its colour and not by its level: a band of noise at 3800 Hz (with a little above 6500 Hz) for the breath in, crossing to a band at 2100 Hz for the breath out, the level held | `music.listener.0` | stand-in |
| `music.listener.1` | 8 | loop | -3 | `music`, who `listener`: nearness 0.2 to 0.65 | three sawtooth tones a semitone or so apart (1568, 1661, 1865 Hz) with a catching, gritty bow, through a band at 2400 Hz: scraped strings | `music.listener.1` | stand-in |
| `music.listener.2` | 8 | loop | -6 | `music`, who `listener`: nearness 0.5 to 1 | four higher tones (2637 to 3520 Hz) the same way, chopped 13 times a second | `music.listener.2` | stand-in |
| `music.dawn` | 8 | hit | -10 | `dawn` with `chain` true (a win); on the music bus | a wide major chord of seven sawtooth tones opening slowly from dark to bright over 8 s, with a little air | `music.dawn` | stand-in |
| `music.dawn.lost` | 6 | hit | -10 | `dawn` with `chain` false (a fault was left broken) | a five-note minor chord closing from bright to dark over 6 s | cut from `music.dawn` | stand-in |
| `music.title` | 16 | loop | -9 | ready and off. Plays while the game shows its title (`game.onScreen`, or `game.phase` in a game without it) once `N.title.on` in `numbers.js` is true; also for a `title` entry every step, which no list gives. On the music bus | a slow low chord of six tones (73 to 294 Hz), each swelling in its own time, a far bell twice in 16 s, and low air | `music.title` | stand-in |
| *trailer score* | | | | nothing asks for it yet | not made | `music.trailer`, only if Brandon supplies no track | not made |

## Speech

The PA's closing announcement is `fault.J9` in the table of faults: a chime and a voice with the shape of speech and **no words**.
The real line (about 250 characters, written and cast in Phase 6 with Brandon) takes that cue's place. No other speech is in the game.

## Not cues: the echoes

Each room has one of four echoes, by its size. They are made the same way as the cues (seeded noise dying away, darker as it dies, with
a few single reflections ahead of it; no recorded rooms), and a take never replaces them.

| Name | Rooms | Asked to fall 60 dB in | MEASURED by `npm run sound:check` |
|---|---|---|---|
| `echo.long` | the Great Hall | 3.4 s | see the line "echo" of the check |
| `echo.gallery` | the galleries and the lobby | 1.7 s | see the line "echo" of the check |
| `echo.slap` | the service corridor (with its two walls answering each other every 17.5 ms) | 0.55 s | see the line "echo" of the check |
| `echo.close` | the back rooms, the office, the restrooms | 0.38 s | see the line "echo" of the check |

Live, an echo plays through a node that is dear to make: MEASURED in the test browser (`npm run sound:check`, the second line
starting `live: an echo`), giving the long echo to its node holds the page for 25 to 38 ms, longer than a live step lies
ahead (`N.live.lead`), so what that step started came a block late. So the first node of each kind is made when the
sound starts, before any step, and `N.live.echoes` of each kind in all, one a turn of the timer after it; a creature's own
echo nodes are used again once they have rung out. Which node an echo plays through changes no sample; offline nothing is made ahead.

## The kit's list: what came late, and what is not here yet

- The hour chime, the heartbeat, breath, cloth and the catch hit play when the list of sounds gives `hour`, `heartbeat`,
  `breath`, `cloth` or `catch hit` (`src/game/SOUNDS.md`, from `night-05` on). MEASURED in a real night in the test browser
  (`npm run sound:check`, the lines starting `night:`): the entries the night gives are played. The title's music is made and switched off.
- Doors: a door that the state names in `doors.shut` muffles what is behind it. The game lists the eight corridor fire doors there
  while fault J10 lasts, the same eight that `effects.fireDoors` shuts; they are muffled once, not twice. No other door is ever named.
- The film extras and the trailer score (see Film extras).
