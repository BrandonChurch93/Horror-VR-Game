// The plan for the day Brandon gives Horror VR Game an ElevenLabs number: every cue of the list in kit/11-SOUND.md with the
// exact prompt, the length, the number of takes and the order. THIS FILE CALLS NOTHING. No call has been made, not even a
// test (house rule 17); nothing here reads a key, and the game never loads this file. It is a table and two small
// functions that count it. `npm run sound:takes` prints the count and writes the same table as src/audio/TAKES.md.
//
// Labels: STATED = written in the kit, or by ElevenLabs on its own pages; UNKNOWN = nobody knows yet. No credit is guessed
// here: the only credit numbers repeated are the ones kit/11-SOUND.md states.

// ---- what is STATED, and where
export const STATED = {
  kit: {
    file: 'kit/11-SOUND.md',
    effectsSeconds: 632.5, musicSeconds: 345,                       // "632.5 s at 40 a second", "5.75 minutes"
    groups: { 'Ambient beds': 160, Faults: 126, 'The player': 102, 'Noise makers': 39, Creatures: 137.5, 'Stings and screens': 38, 'Film extras': 30, Music: 345 },
    rates: 'a sound effect of set length 40 credits a second, music about 900 a minute, speech 1 a character (STATED by ElevenLabs as the kit read it; the music rate varies by plan)',
    estimate: 'effects 25,300; music 5,175; the PA voice 2,250; total about 32,700 (the kit\'s own estimate)',
    caps: 'recommended 45,000, lean 33,000 (first takes only); 0 until Brandon gives a number in his own words (`sound.elevenLabsCap` in config/showcase.json)',
    order: 'ambient beds, then key events (faults, breaks, stings), then creature voices and screams, then music, then second takes of failures; one take of everything before any retake; every call is logged before the next one',
    voice: 'ten 200-character audition clips (three directions, three takes each, plus one) and the final line of about 250 characters',
    score: 'if Brandon supplies a track the film is cut to it; if not, the score is made inside the sound budget (kit/12-FILM.md)',
  },
  // read on Dec 11, 2026 from ElevenLabs' public pages (reading a page is not a call to the service; no key was used)
  elevenLabs: {
    effect: { call: 'POST https://api.elevenlabs.io/v1/sound-generation', seconds: [0.5, 30], promptChars: 450, influence: 0.3, loop: '`loop` true asks for a sound that loops smoothly',
      model: '`eleven_text_to_sound_v3`; `eleven_text_to_sound_v2` is the default and is to be removed on March 1, 2027',
      pages: ['https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert', 'https://elevenlabs.io/docs/overview/capabilities/sound-effects', 'https://elevenlabs.io/docs/eleven-creative/playground/sound-effects'] },
    music: { call: 'POST https://api.elevenlabs.io/v1/music', seconds: [3, 600], promptChars: 4100, model: '`music_v2_5`', instrumental: '`force_instrumental` true', pages: ['https://elevenlabs.io/docs/api-reference/music/compose', 'https://elevenlabs.io/docs/overview/models'] },
    loopModels: 'the models page and the change list of Nov 2, 2026 say the v3 model loops; a post of ElevenLabs on the v3 model says looping works only with v2 (https://elevenlabs.io/blog/sfx-v3-for-developers). Which holds on the day: UNKNOWN',
  },
};

// ---- the PA's words: a proposal of the sound builder. Brandon has not seen them.
export const LINE = 'Good evening. The museum is now closed. Please make your way to the main doors in the lobby, and take all your belongings with you. Our staff will be glad to see you out. Thank you for your visit today. We hope to welcome you again soon. Good night.';
export const SAMPLE = LINE.slice(0, LINE.indexOf(' We hope'));      // the audition clips say the first sentences only

// ---- what nobody knows yet
export const UNKNOWN = [
  'Brandon\'s number. Until he gives one in his own words, zero calls.',
  'What any call costs. The kit states rates and an estimate; whether they hold on the day, whether a looped effect costs as a plain one, and what the plan of his account charges for music: not known, not guessed. The ledger takes each call\'s cost from the account, never from this table.',
  'How any take sounds. A model cannot hear: Brandon judges every kept take by ear.',
  'How many second takes. None is planned: a second take is made only for a take Brandon or a measurement fails, after the whole first pass, inside what is left of the cap.',
  'Which of the two sound-effect models loops on the day (see STATED). The first bed is a wanted take and shows it; no test call is made for it.',
  'The file format the account gives (the plan of the account decides), and so whether a take needs converting before it goes into the bank.',
  `The words of the PA's line and its voice. The line in this table is a proposal of the sound builder, ${LINE.length} characters (the audition clips say its first ${SAMPLE.length}); Brandon has not seen it. How the ten audition clips are made (voices from the library, or designed voices) is not decided, and what the tenth clip is ("plus one") the kit does not say.`,
  'What the film needs of the ten film extras and of the trailer score: the film\'s cut does not exist yet. The score is only made if Brandon supplies no track.',
  'How the group totals of the kit are split inside "The player", "Creatures" and "Stings and screens": the kit states the totals, the split is the sound builder\'s, made so that every total holds.',
  'Where the player\'s sounds, the PA\'s voice and the film extras stand in the order: the kit\'s order does not name them. They are put after the music here, so that nothing the kit names is pushed back.',
];

const DRY = ' Dry, close recording with no room echo. No music, no voice.';
const BED = ' Very quiet and steady, nothing sudden. No music, no voices, no footsteps.';
const LOOPS = ' The same level from start to end, so that it can loop. Instrumental.';
const T = [];
const add = (stage, group, id, seconds, prompt, replaces, o = {}) => T.push({ stage, group, id, kind: 'effect', seconds, loop: false, takes: 1, prompt, replaces, ...o });

// ---- 1. Ambient beds: 8 loops of 20 s (STATED). They carry their own room; the game adds no echo to a bed.
const beds = [
  ['bed.hall', 'Room tone of a vast empty museum hall at night under a glass roof: a great volume of still air, a faint low rumble of the building, now and then a tiny tick of glass cooling far overhead.'],
  ['bed.gallery', 'Room tone of a closed museum gallery at night: still, slightly muffled air among display cases on a wooden floor, one soft floorboard creak far off.'],
  ['bed.corridor', 'Room tone of a narrow concrete service corridor in an old building at night: a ventilation duct droning softly along the ceiling and a faint electrical hum.'],
  ['bed.plant', 'Room tone of a basement plant room: old boilers and a circulation pump, a deep 60 hertz hum with a slow mechanical pulse about twice a second and a little hiss of pipes.'],
  ['bed.dock', 'Room tone of an empty loading dock at night: wind pressing on a big steel roller door, a low rumble, the door ticking and shifting slightly in the gusts.'],
  ['bed.back', 'Room tone of a small low storeroom at night: dull, dead air, almost silent, with the very faint hum of a far refrigerator.'],
  ['bed.lobby', 'Room tone of a museum entrance lobby at night: still air in a stone room, a wall clock ticking once a second above the ticket desk, faint wind at the front doors.'],
  ['bed.rest', 'Room tone of a tiled public restroom at night: a cistern hissing faintly as it fills, a slow drip into a basin every few seconds, hard close tiles.'],
];
for (const [id, p] of beds) add(1, 'Ambient beds', id, 20, p + BED, [id], { loop: true });

// ---- 2. Key events: faults (12 of 8 s, 12 fixes of 2.5 s), breaks (13 of 3 s), stings and screens (STATED: 38 s)
const faults = [
  ['J1', true, 'An old electrical breaker panel arcing: a harsh 120 hertz buzz with sharp, uneven spits and crackles of sparks.', 'A big stiff breaker lever forced up by hand: a dry squeak, a heavy clunk as it seats, then an electrical hum rising.'],
  ['J2', true, 'An old desk telephone with a mechanical bell ringing in an empty room: a two-second ring, four seconds of silence, then the ring again.', 'A telephone handset lifted from its cradle in the middle of a ring, a second of faint line hiss, then hung up with a plastic clack.'],
  ['J3', true, 'A climate control alarm on a wall panel: a piercing electronic two-tone beep repeating twice a second, steady and insistent.', 'A reset button held down with one long confirming beep, then a stiff thermostat dial clicked back several notches.'],
  ['J4', true, 'A burst water pipe in a storeroom: water spraying hard under pressure against a wall and pouring on to a concrete floor, without a break.', 'A rusty iron wheel valve turned shut by hand: squealing turns of metal as a spray of water chokes off to a drip.'],
  ['J5', true, 'An industrial roller door alarm: a loud two-tone siren sweeping up and down, with the click of a turning beacon, without a break.', 'An electric hoist motor lowering a steel roller door: a heavy whirr and rattle of slats, ending in a thud as the door meets the floor.'],
  ['J6', true, 'A security motion sensor tripping over and over: a sharp relay click and a short high electronic chirp once a second, with the faint pop of a strobe lamp.', 'Four keypad buttons pressed with short beeps, then one longer accepting tone.'],
  ['J7', true, 'The alarm of an open museum display case: a small piezo beeper giving three quick high chirps, a pause, then three chirps again.', 'A glass display case door swung shut with a soft thump of its seal, then a small key turned in its lock with a click.'],
  ['J8', false, 'A tall old window loose in the wind: gusts whistling through the gap and the wooden frame banging hard against its stop three times, at uneven moments.', 'A wooden window pulled shut against the wind with a thump, the wind cut off, then a metal latch dropped into place.'],
  ['J9', true, 'An old public address system with horn loudspeakers left switched on: a three-note electronic chime, then steady amplifier hiss and mains hum with a little ring of feedback. No speech.', 'A cupboard door opened and a mains plug pulled from its socket: a click, then the hum of loudspeakers dropping away to silence.'],
  ['J10', true, 'A fire alarm bell: an old electric hammer bell ringing without a break, loud, harsh and metallic, with a small fault beeper sounding under it.', 'A button on a fire alarm panel held down as a bell stops, a short silence, then a reset click and two soft confirming beeps.'],
  ['J11', true, 'A failing security video recorder: a hard drive clicking, a fan stuttering, bursts of video static and a low error beep every two seconds.', 'A video recorder restarted: the click of a power button, a fan and a hard drive spinning up, then one clean start-up beep.'],
  ['J12', true, 'A bathroom tap left fully on: water running hard into a ceramic basin and spilling over its edge on to a tiled floor, without a break.', 'A squeaky metal tap turned off: a stream of water thins to a trickle and stops, then two last drips.'],
];
for (const [j, loop, p] of faults) add(2, 'Faults', `fault.${j}`, 8, p + DRY, [`fault.${j}`], { loop });
for (const [j, , , p] of faults) add(2, 'Faults', `fix.${j}`, 2.5, p + DRY, [`fix.${j}`]);

const LANDS = ['N3', 'N7', 'N10', 'N12', 'N16', 'N21', 'N26', 'N29', 'N31'];       // the things whose throw has a landing of its own in the bank
const things = (...codes) => codes.flatMap((c) => (LANDS.includes(c) ? [`knock.${c}`, `land.${c}`] : [`knock.${c}`]));
const noise = [
  ['noise.glass', 'A crate of empty glass bottles knocked over on to a hard floor: one heavy crash, many bottles smashing, shards skittering away.', things('N3', 'N20', 'N21', 'N26')],
  ['noise.crockery', 'A stack of china mugs and plates falling from a table on to a hard floor: a sharp smash of crockery and pieces spinning to rest.', things('N4', 'N10', 'N31')],
  ['noise.plaster', 'A plaster bust toppling from a pedestal on to a stone floor: a heavy dull crack as it breaks apart, lumps and grit scattering.', things('N19')],
  ['noise.clay', 'A large clay pot falling from a stand on to a stone floor: a hollow, thick-walled smash and heavy shards rocking to a stop.', things('N22', 'N23')],
  ['noise.steel', 'A loaded steel tool trolley struck and jolted across a concrete floor: a loud iron clang, tools jumping in its trays, wheels rattling.', things('N1', 'N6', 'N11')],
  ['noise.drum', 'An empty steel oil drum knocked over on a concrete floor: a deep booming clang, then the drum rolling and rocking to a stop.', things('N2', 'N14', 'N33')],
  ['noise.armour', 'A table of steel helmets and a shield knocked to a stone floor: ringing clangs of plate metal bouncing and spinning down.', things('N16', 'N17')],
  ['noise.poles', 'A rack of long pole weapons with steel heads falling over on to a stone floor: a clatter of wooden shafts and a long ring of blades.', things('N15')],
  ['noise.wood', 'A wooden chair knocked over on to a hard floor: a sharp clatter of legs and back, one bounce, then still.', things('N5', 'N9', 'N13', 'N24', 'N30')],
  ['noise.tins', 'A stack of metal paint tins knocked over: a hollow clatter of tin, lids popping, tins rolling away across a hard floor.', things('N7', 'N12', 'N18', 'N25', 'N28')],
  ['noise.coins', 'A wooden donation box full of coins knocked to a stone floor: a thump and a burst of coins spilling and rolling.', things('N29')],
  ['noise.radio', 'A small old transistor radio switched on: a click, a sweep of static between stations, then steady thin hiss and crackle from a tiny speaker.', ['lure.N8.start', 'lure.N8']],
  ['noise.bell', 'A brass counter bell on a desk struck once, firmly: a bright clear ding that rings on for three seconds.', ['lure.N27.start']],
];
for (const [id, p, r] of noise) add(2, 'Noise makers', id, 3, p + DRY, r);

const NOVOICE = ' No voice.';
add(2, 'Stings and screens', 'sting.statue', 4, 'A horror sting: a huge low bronze bell struck once with a shriek of bowed metal on top, sudden, then dying away over three seconds.' + NOVOICE, ['sting.statue']);
add(2, 'Stings and screens', 'sting.lamp', 4, 'A horror sting: a broken music box chord struck hard and out of tune with a burst of mains buzz, sudden, then dying away over three seconds.' + NOVOICE, ['sting.lamp']);
add(2, 'Stings and screens', 'sting.listener', 4, 'A horror sting: high violins scraped hard in a tight cluster with one sharp rush of air, sudden, then dying away over three seconds.' + NOVOICE, ['sting.listener']);
add(2, 'Stings and screens', 'hour.chime', 4, 'One soft stroke of an old hall clock chiming the hour, heard from far down a long stone hall: a round, dark bell tone ringing away.' + NOVOICE, ['hour.chime']);
add(2, 'Stings and screens', 'dawn.chime', 6, 'A big hall clock striking at dawn: two bright, full bell strokes with a long warm ring, and the first faint birdsong outside.' + NOVOICE, ['dawn.chime']);
add(2, 'Stings and screens', 'title.hit', 8, 'A dark title sting for a horror game: one deep low impact, then a long hollow tone fading into the silence of an empty building.' + NOVOICE, [], { note: 'the kit lists "title" among the stings; the game has no cue of that name yet' });
add(2, 'Stings and screens', 'catch.hit', 3, 'A single brutal impact for a jump scare: a dense low thud with a sharp crack on top, hitting at once and dying fast.' + NOVOICE, ['catch.hit']);
add(2, 'Stings and screens', 'dawn.chain', 5, 'A heavy iron chain and padlock unlocked and pulled through the handles of big wooden doors, then falling in a heap on a stone floor.' + DRY, ['dawn.chain', 'doors.unchain']);

// ---- 3. Creature voices and screams (STATED: the Statue 33 s, the Lamplighter 52.5 s, the Listener 52 s, each with a
// wake-up and three catch screams; the words for each creature's sound are the kit's)
const C = 'Creatures';
add(3, C, 'statue.footfalls', 10, 'Three slow, enormously heavy footfalls of a bronze statue walking on a stone floor, three seconds apart: each a deep metallic boom with a long ringing tail of bronze.' + DRY, ['creature.statue.footfall.*'], { note: 'cut into three footfalls' });
add(3, C, 'statue.grind', 8, 'Heavy stone grinding slowly against stone, like a great statue turning on its plinth: a low, gritty scrape without a break.' + DRY, ['creature.statue.grind'], { loop: true });
add(3, C, 'statue.wake', 6, 'A bronze statue coming to life: a deep groan of metal under strain, stone cracking and grit falling, then one low ringing note of struck bronze.' + DRY, ['creature.statue.wake']);
add(3, C, 'statue.scream.1', 3, 'A monstrous scream like tearing bronze: a huge metallic shriek with a deep roar under it, sudden and very close, cut off dead at the end.', ['creature.statue.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'statue.scream.2', 3, 'The roar of a giant through a hollow bronze chest: a low bellow rising fast into a harsh, ringing metal shriek, very close.', ['creature.statue.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'statue.scream.3', 3, 'A sudden grinding howl of metal, like a great bell splitting, with a deep rumble of stone under it, very close and violent.', ['creature.statue.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'lamp.whine', 10, 'The thin, high electrical whine of a glowing lamp filament about to fail: a steady piercing tone with a slight waver and a faint buzz.' + DRY, ['creature.lamp.whine'], { loop: true });
add(3, C, 'lamp.breath', 10, 'Slow, wet, open-mouthed breathing of a tall thin creature: a rattling breath in, a gurgling breath out, small clicks of spit. No words.' + ' Dry, close recording with no room echo. No music.', ['creature.lamp.breath'], { loop: true });
add(3, C, 'lamp.feet', 8, 'Eight separate single footsteps of bare, damp feet on a polished stone floor, about one a second: each a soft slap, clearly apart from the next.' + DRY, ['creature.lamp.foot.*'], { note: 'cut into single footsteps' });
add(3, C, 'lamp.neck', 5, 'Four separate wet cracks of neck bones, as of a head twisting too far round: each a sharp, gristly click, clearly apart from the next.' + DRY, ['creature.lamp.neck.*'], { note: 'cut into single clicks' });
add(3, C, 'lamp.wake', 6, 'A light bulb filament heating up with a rising electrical whine, then one long wet gasp of breath, as of something waking.' + ' Dry, close recording with no room echo. No music.', ['creature.lamp.wake']);
add(3, C, 'lamp.scream.1', 4.5, 'A shrill, inhuman scream from a wet, gurgling throat, rising into a piercing electrical whine, sudden and very close.', ['creature.lamp.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'lamp.scream.2', 4.5, 'A long rasping shriek of a thin creature with its mouth wide open, breaking up into wet clicks, very close.', ['creature.lamp.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'lamp.scream.3', 4.5, 'A high wavering scream, half human and half overloaded electric lamp, ending in a pop of breaking glass, very close.', ['creature.lamp.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'listener.clicks', 12, 'Twelve separate single clicks of a bat-like creature finding its way by sound: dry, sharp, high tongue clicks, one a second, each clearly apart from the next.' + DRY, ['creature.listener.click.*'], { note: 'cut into single clicks; the game sets how fast they come' });
add(3, C, 'listener.ears', 6, 'Three separate soft flaps of large leathery ears, like a big bat shaking out its wings once, two seconds apart.' + DRY, ['creature.listener.ear.*'], { note: 'cut into three' });
add(3, C, 'listener.claws.stone', 8, 'Eight separate single scrapes of hard claws on a stone floor, from a creature on all fours, one a second: each a short dry scratch, clearly apart from the next.' + DRY, ['creature.listener.claw.*'], { note: 'cut into single scrapes' });
add(3, C, 'listener.claws.plaster', 8, 'Eight separate single scrapes of claws digging into an old plaster wall, one a second: each short, with a trickle of dust after it.' + DRY, ['creature.listener.claw.*'], { note: 'cut into single scrapes' });
add(3, C, 'listener.wake', 6, 'A small creature unfolding in the dark: leathery skin stretching, a dry rattle in a throat, then three quick sharp clicks.' + DRY, ['creature.listener.wake']);
add(3, C, 'listener.scream.1', 4, 'An ear-splitting shriek of a bat-like creature, very high and ragged, sudden and very close, with fast clicks inside it.', ['creature.listener.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'listener.scream.2', 4, 'A harsh chittering screech that rises in pitch until it tears, very close, like a huge bat attacking.', ['creature.listener.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });
add(3, C, 'listener.scream.3', 4, 'A short hissing snarl that jumps into a piercing scream like a whistle, very close.', ['creature.listener.scream'], { note: 'one of the three catch screams of this creature; the bank holds one scream a creature today' });

// ---- 4. Music (STATED: six warning layers of 30 s, title 45 s, trailer score 100 s, dawn 20 s). The warning layers
// first: they are what matters most. Two layers a creature, in the kit's words for each; all on the note D, so that
// two creatures' music can sound together.
const M = (id, seconds, prompt, replaces, o = {}) => add(4, 'Music', id, seconds, prompt, replaces, { kind: 'music', ...o });
M('music.statue.0', 30, 'A deep drone for a horror game, with no rhythm, no melody and no percussion: very low bowed double basses and a sub bass tone on the note D, beating slowly against each other, dark and still.' + LOOPS, ['music.statue.0']);
M('music.statue.1', 30, 'Low bowed metal for a horror game, with no rhythm and no percussion: large bronze plates and gongs bowed slowly, groaning tones around the note D that swell and fade, cold and heavy.' + LOOPS, ['music.statue.1']);
M('music.lamp.0', 30, 'A bed of mains hum for a horror game, with no rhythm and no percussion: a quiet 60 hertz electrical hum with soft buzzing overtones and, far away, single notes of a music box left to ring, a little out of tune.' + LOOPS, ['music.lamp.0']);
M('music.lamp.1', 30, 'A detuned music box for a horror game: a slow, simple lullaby in D minor played by an old music box with bent teeth, some notes flat, two notes a second, no other instrument and no percussion.' + LOOPS, ['music.lamp.1']);
M('music.listener.0', 30, 'Breath as music for a horror game, with no rhythm, no melody and no percussion: slow breaths of air blown through flutes without a tone, a cold high sound of air that comes and goes.' + LOOPS, ['music.listener.0']);
M('music.listener.1', 30, 'High scraped strings for a horror game, with no rhythm and no percussion: violins bowed harshly near the bridge in a tight high cluster around the note D, gritty and catching, restless, with no tune.' + LOOPS, ['music.listener.1']);
M('music.title', 45, 'Title music for a horror game set in an old grand museum at night: a slow, low chord of strings and a far bell, wide and empty, sad more than frightening, with no percussion and no tune that draws the ear.' + LOOPS, ['music.title']);
M('music.dawn', 20, 'Music for dawn after a night of fear: a wide major chord of strings opening slowly from dark to bright, warm and relieved, with one soft bell at the end. No percussion. Instrumental.', ['music.dawn']);
M('music.trailer', 100, 'Score for a 90 second trailer of a horror game set in a museum at night. It begins near silence with a low drone and a detuned music box. From 30 seconds a slow pulse and bowed metal build. From 60 seconds high scraped strings and heavy hits drive to a peak at 85 seconds. Then one last low hit and a tail of silence. No vocals. Instrumental.', [], { note: 'only if Brandon supplies no track for the film (STATED, kit/12-FILM.md)' });

// ---- 5. The player (STATED: steps on 6 floors in 8 s strips, breath, cloth, heartbeat and 18 short sounds, 102 s)
const P = 'The player';
for (const [f, words] of [['concrete', 'a bare concrete floor'], ['lino', 'a linoleum floor'], ['stone', 'polished stone flags'], ['wood', 'an old wooden parquet floor that creaks a little'], ['tile', 'ceramic floor tiles'], ['wet', 'a hard floor under a centimetre of water, each step a small splash']])
  add(5, P, `step.${f}`, 8, `Eight separate single footsteps of one person in rubber-soled work boots walking slowly on ${words}, about one a second, each step clearly apart from the next.` + DRY, [`step.${f}.*`], { note: 'cut into single footsteps' });
add(5, P, 'breath', 8, 'A frightened person breathing fast through the mouth and trying to keep quiet: six short, shaky breaths in and out, close to the microphone. No words.' + ' Dry, close recording with no room echo. No music.', ['breath.hard.*'], { note: 'cut into breaths in and breaths out' });
add(5, P, 'cloth', 4, 'Four separate short rustles of a heavy cotton uniform jacket and trousers, as a person crouches down and stands up, each rustle clearly apart from the next.' + DRY, ['cloth.move.*'], { note: 'cut into four' });
add(5, P, 'heart', 6, 'A human heartbeat heard from inside the body: six slow, deep double thumps, low and muffled, each beat clearly apart from the next.' + DRY, ['heart.beat'], { note: 'one beat cut out; the game sets how fast it beats' });
const short = [
  ['hand.flashlight.on', 'One click of the push button of a heavy metal flashlight switching on.'],
  ['hand.flashlight.off', 'One softer click of the push button of a heavy metal flashlight switching off.'],
  ['hand.tablet.up', 'A rugged tablet computer pulled from a belt holster: a short slide of plastic on nylon and a soft electronic blip as its screen wakes.'],
  ['hand.tablet.down', 'A rugged tablet computer pushed back into a belt holster: a short slide, the snap of a flap and a soft blip as its screen goes off.'],
  ['hand.tablet.static', 'Video static from the small speaker of a tablet: thin hissing white noise with a faint buzz, steady.', { loop: true }],
  ['door.bang', 'A heavy fire door on a spring closer slamming shut: one hard wooden bang and a rattle of its latch.'],
  ['hide.in.shut', 'A person stepping quickly into a metal locker and pulling its door closed from inside: a shuffle, a soft clank and a click.'],
  ['hide.in.shut.noisy', 'A person scrambling into a metal locker in a hurry: a bump against its thin steel side, a loud rattle and the door banging shut.'],
  ['hide.in.soft', 'A heavy velvet curtain drawn aside and falling closed behind a person: a soft sweep of thick cloth, curtain rings sliding quietly.'],
  ['hide.in.soft.noisy', 'A heavy curtain yanked aside in a hurry: a loud sweep of cloth and metal curtain rings rattling hard along their rail.'],
  ['hide.in.among', 'A person squeezing in between wooden crates: the scrape of a boot, a sleeve brushing rough wood, one small knock.'],
  ['hide.in.under', 'A person dropping to hands and knees and sliding under a wooden desk: knees and palms on a hard floor, a brush of cloth, a soft bump.'],
  ['hide.out', 'A person coming out of a hiding place and standing up: a locker door eased open with a small creak, then a shuffle of boots.'],
  ['light.on', 'An old wall light switch snapped on, then fluorescent tubes flickering alight with two pings and a buzz.'],
  ['light.off', 'One dry click of an old plastic wall light switch.', { replaces: ['light.off', 'light.dead.breaker'] }],
  ['light.pop', 'A fluorescent tube failing: a sharp electric pop, a tinkle, and the buzz of the lights dying away.'],
  ['light.dead.resting', 'A wall light switch flipped on and off three times with nothing happening: three dry clicks and a faint tick of hot metal cooling.'],
  ['light.snuff', 'The electric lights of a room put out as if pinched: a short falling whine of a filament and a soft dull thump.'],
];
for (const [id, p, o = {}] of short) add(5, P, id, 2, p + DRY, o.replaces ?? [id], { loop: !!o.loop });

// ---- 6. Speech (STATED: the PA's closing announcement, about 250 characters; ten audition clips of 200 characters, three
// directions with three takes each plus one, and the final line). The words are a proposal: Brandon has not seen them.
const V = (id, prompt, direction, o = {}) => T.push({ stage: 6, group: 'Speech', id, kind: 'speech', seconds: null, chars: prompt.length, loop: false, takes: 1, prompt, direction, replaces: o.replaces ?? [], note: o.note });
for (const [code, direction] of [['A', 'a calm, warm woman, the recorded announcer of a museum in the 1970s, unhurried'], ['B', 'a dry, formal man, clipped, like the announcer of an old railway station'], ['C', 'a soft, tired voice, a little too slow and a little too kind, so that it is not quite right']])
  for (const i of [1, 2, 3]) V(`voice.audition.${code}${i}`, SAMPLE, direction, { note: `audition clip ${code}${i}: take ${i} of direction ${code}` });
V('voice.audition.D', SAMPLE, 'UNKNOWN: the kit says "plus one" and not what it is', { note: 'audition clip D' });
V('voice.line', LINE, 'the voice Brandon picks from the ten', { replaces: ['fault.J9'], note: 'laid over the take `fault.J9` (the PA\'s chime and hum); the game gives it the horn loudspeaker and the room. Made only after Brandon has picked a voice' });

// ---- 7. Film extras (STATED: 10 hits, risers and whooshes of 3 s). Not in the game: for the film's cut only.
const F = 'Film extras';
[['film.hit.1', 'A cinematic trailer hit: one deep sub bass boom with a short metallic edge and a clean tail.'],
  ['film.hit.2', 'A cinematic trailer hit: a hard wooden slam with a low thump under it, like a great door shutting, with a short tail.'],
  ['film.hit.3', 'A cinematic trailer hit: a struck bronze bell and a falling sub bass tone together.'],
  ['film.hit.4', 'A cinematic braam for a horror trailer: one short, dark blast like low brass, with grit in it.'],
  ['film.riser.1', 'A riser for a horror trailer: scraped strings climbing in pitch for three seconds and cut off dead.'],
  ['film.riser.2', 'A riser of reversed bell tones swelling for three seconds to a sudden stop.'],
  ['film.riser.3', 'A low rumble growing in three seconds from nothing to a shaking roar, cut off dead.'],
  ['film.whoosh.1', 'A fast dark whoosh passing from left to right, airy, with a low tail.'],
  ['film.whoosh.2', 'A short sharp whoosh, like a cloth whipped past the ear.'],
  ['film.whoosh.3', 'A slow heavy whoosh, like a large shape passing close by in the dark.'],
].forEach(([id, p]) => add(7, F, id, 3, p + NOVOICE, []));

export const STAGES = {
  1: 'ambient beds (STATED)', 2: 'key events: faults, breaks, stings (STATED)', 3: 'creature voices and screams (STATED)', 4: 'music, the six warning layers first (STATED)',
  5: 'the player\'s own sounds (place in the order: UNKNOWN, see below)', 6: 'the PA\'s voice (place in the order: UNKNOWN)', 7: 'film extras (place in the order: UNKNOWN)',
};
export const TAKES = T.map((t, i) => ({ n: i + 1, ...t }));

// a name of the bank is replaced by a take that names it, or names its start with a star
const hits = (pattern, name) => (pattern.endsWith('*') ? name.startsWith(pattern.slice(0, -1)) : name === pattern);

// counts the table, and holds it to what is STATED. `names`: the names of the bank (makeBank().names), if they are at hand
export function count(names = null) {
  const by = (kind) => TAKES.filter((t) => t.kind === kind), sum = (list) => +list.reduce((a, t) => a + t.seconds * t.takes, 0).toFixed(3);
  const effects = by('effect'), music = by('music'), speech = by('speech'), groups = {}, bad = [];
  for (const t of TAKES) if (t.seconds) groups[t.group] = +((groups[t.group] ?? 0) + t.seconds * t.takes).toFixed(3);
  const E = STATED.elevenLabs;
  for (const [g, s] of Object.entries(STATED.kit.groups)) if (groups[g] !== s) bad.push(`${g}: ${groups[g]} s here, ${s} s in the kit`);
  if (sum(effects) !== STATED.kit.effectsSeconds) bad.push(`effects: ${sum(effects)} s here, ${STATED.kit.effectsSeconds} s in the kit`);
  if (sum(music) !== STATED.kit.musicSeconds) bad.push(`music: ${sum(music)} s here, ${STATED.kit.musicSeconds} s in the kit`);
  for (const t of effects) { if (t.seconds < E.effect.seconds[0] || t.seconds > E.effect.seconds[1]) bad.push(`${t.id}: ${t.seconds} s is outside ${E.effect.seconds.join(' to ')} s`); if (t.prompt.length > E.effect.promptChars) bad.push(`${t.id}: a prompt of ${t.prompt.length} characters`); }
  for (const t of music) { if (t.seconds < E.music.seconds[0] || t.seconds > E.music.seconds[1]) bad.push(`${t.id}: ${t.seconds} s is outside ${E.music.seconds.join(' to ')} s`); if (t.prompt.length > E.music.promptChars) bad.push(`${t.id}: a prompt of ${t.prompt.length} characters`); }
  if (new Set(TAKES.map((t) => t.id)).size !== TAKES.length) bad.push('two takes have one name');
  if (TAKES.some((t) => t.takes !== 1)) bad.push('a first pass is one take of each');
  if (Math.abs(LINE.length - 250) > 10 || Math.abs(SAMPLE.length - 200) > 10) bad.push(`the PA's line has ${LINE.length} characters and its audition sample ${SAMPLE.length}; the kit states about 250 and 200`);
  if (TAKES.some((t, i) => i && t.stage < TAKES[i - 1].stage)) bad.push('the table is not in the order of its stages');
  let none = null, wrong = [];
  if (names) {
    const cues = names.filter((n) => !n.startsWith('echo.'));                       // the echoes are not cues: no take ever replaces them
    wrong = TAKES.flatMap((t) => t.replaces.filter((p) => !cues.some((n) => hits(p, n))).map((p) => `${t.id} names ${p}`));
    none = cues.filter((n) => !TAKES.some((t) => t.replaces.some((p) => hits(p, n))));
    if (wrong.length) bad.push(`not in the bank: ${wrong.join(', ')}`);
  }
  return { calls: TAKES.length, effects: { calls: effects.length, seconds: sum(effects), loops: effects.filter((t) => t.loop).length }, music: { calls: music.length, seconds: sum(music) },
    speech: { calls: speech.length, characters: speech.reduce((a, t) => a + t.chars, 0), line: LINE.length, sample: SAMPLE.length }, groups,
    stages: Object.fromEntries(Object.keys(STAGES).map((s) => [s, TAKES.filter((t) => t.stage === +s).length])), longest: Math.max(...effects.map((t) => t.prompt.length)), none, bad };
}

// why a cue of the game has no take: the kit's list does not hold it
const WHY = [
  [/^fault\.J\d+\.(start|fixed)$/, 'the moment a fault starts and the moment it is fixed: the kit lists one fault sound and one fix sound a fault'],
  [/^creature\.\w+\.(hunt|lost)$/, 'each creature\'s own sound as its hunt starts and ends: the kit lists the hunt stings, a wake-up and the screams'],
  [/^music\.\w+\.2$/, 'the third and nearest layer of each warning music: the kit lists six layers, two a creature, and the stand-in has three'],
  [/^music\.dawn\.lost$/, 'the dawn of a lost night: the kit lists one dawn'],
  [/^(bed\.water|bed\.haze|light\.hum)$/, 'standing water, the mist\'s hiss and the hum of a lit room: not among the kit\'s eight beds'],
  [/^knock\.N32$/, 'the hand dryer: the thirteen takes of the noise makers leave no like sound for it'],
  [/^breath\.calm\./, 'a calm breath: nothing in the game asks for one (R41), so none is planned'],
];

// the same table as a page: src/audio/TAKES.md (written by `npm run sound:takes -- --write`)
export function page(names) {
  const c = count(names), E = STATED.elevenLabs, K = STATED.kit, cell = (s) => String(s).replace(/\|/g, '/');
  const row = (t) => `| ${t.n} | ${t.stage} | ${t.group} | \`${t.id}\` | ${t.kind} | ${t.kind === 'speech' ? `${t.chars} characters` : `${t.seconds} s`} | ${t.loop ? 'yes' : 'no'} | ${t.takes} | ${cell(t.prompt)}${t.direction ? ` (said as: ${cell(t.direction)})` : ''} | ${t.replaces.length ? t.replaces.map((r) => `\`${r}\``).join(', ') : 'nothing in the game'}${t.note ? `; ${cell(t.note)}` : ''} |`;
  const none = c.none ?? [], groups = WHY.map(([re, why]) => ({ why, list: none.filter((n) => re.test(n)) })).filter((g) => g.list.length), rest = none.filter((n) => !WHY.some(([re]) => re.test(n)));
  return `# The ElevenLabs plan of Horror VR Game

**No call has been made, not even a test.** Until Brandon gives this project a number of credits in his own words, none is made
(house rule 17). This page is the plan for that day: every cue of the list in \`kit/11-SOUND.md\` with its exact prompt, its length,
the number of takes and the order. It is written out by \`npm run sound:takes -- --write\` from the table in \`src/audio/takes.js\`; change
the table, not this page. The game never loads either of them.

Every take takes the place of a stand-in made in code (\`src/audio/CUES.md\`). The names, the levels and the rules of the game stay as
they are. How any take sounds is UNKNOWN until Brandon has heard it.

## The count

- ${c.calls} calls for one take of everything: ${c.effects.calls} sound effects (${c.effects.seconds} s, ${c.effects.loops} of them asked to loop), ${c.music.calls} pieces of music (${c.music.seconds} s) and ${c.speech.calls} of speech (${c.speech.characters} characters).
- By stage, in the order they are made: ${Object.entries(c.stages).map(([s, n]) => `${s}. ${STAGES[s]}: ${n}`).join('; ')}. Then second takes of failures only.
- By group of the kit, seconds: ${Object.entries(c.groups).map(([g, s]) => `${g} ${s}`).join(', ')}. Each is the kit's own number.
- Credits: none is guessed here. STATED by the kit: ${K.rates}. Its estimate: ${K.estimate}. Its caps: ${K.caps}.

## What is STATED

- By the kit (\`${K.file}\`): the groups and their seconds (effects ${K.effectsSeconds} s, music ${K.musicSeconds} s). The order: ${K.order}. The voice: ${K.voice}. The film's score: ${K.score}.
- By ElevenLabs on its own pages, read Dec 11, 2026 (a page read is not a call; no key was used):
- A sound effect: ${E.effect.call}; the length is asked as \`duration_seconds\`, ${E.effect.seconds[0]} to ${E.effect.seconds[1]} s; ${E.effect.loop}; \`prompt_influence\` is ${E.effect.influence} if left alone, and it is left alone here; a prompt has at most ${E.effect.promptChars} characters in its own tool (the longest here has ${c.longest}); the model: ${E.effect.model}. Pages: ${E.effect.pages.map((u) => `[${u.split('/').slice(-2).join('/')}](${u})`).join(', ')}.
- Music: ${E.music.call}; the length is asked as \`music_length_ms\`, ${E.music.seconds[0]} to ${E.music.seconds[1]} s; ${E.music.instrumental} for every piece; a prompt has at most ${E.music.promptChars} characters; the model: ${E.music.model}. Pages: ${E.music.pages.map((u) => `[${u.split('/').slice(-2).join('/')}](${u})`).join(', ')}.
- On loops: ${E.loopModels}.

## What is UNKNOWN

${UNKNOWN.map((u) => `- ${u}`).join('\n')}

## How the day goes

1. Brandon's number is written into \`config/showcase.json\` by the lead. Before that: nothing.
2. The calls are made in the order of the table, one at a time. Each is written into the ledger (\`kit/PROGRESS.md\`, Sound) with its cost as the account gives it and the running total, before the next one. The budget is never judged from the account's balance: the account is shared.
3. One take of everything first. If the next call would pass the cap, the calls stop; the stand-in stays for every cue not reached, and they are named.
4. Every kept take is measured (length, level, highest sample) and sent to Brandon as a clip. A take that fails is made again only after the whole first pass, and only inside what is left.
5. A kept take goes into the bank (\`src/audio/bank.js\`) under the names in the last column. A strip of single sounds (footsteps, clicks) is cut into its single sounds in code; that costs nothing.

## The table

| # | Stage | Group of the kit | Take | Kind | Length | Loop | Takes | The exact prompt | Takes the place of |
|---|---|---|---|---|---|---|---|---|---|
${TAKES.map(row).join('\n')}

## Cues of the game that the kit's list does not hold

${none.length} of the game's cues have no take in this plan, because the kit's list has no line for them. A stand-in never ships, so
each needs a decision: cut it from a take that is bought anyway, buy one more take, or leave the sound out. That decision is not made
here, and no call is counted for them above.

${groups.map((g) => `- ${g.list.length}: ${g.why}. ${g.list.map((n) => `\`${n}\``).join(', ')}`).join('\n')}${rest.length ? `\n- ${rest.length} more: ${rest.map((n) => `\`${n}\``).join(', ')}` : ''}

The four echoes are made in code and stay so: no take replaces a room.
`;
}
