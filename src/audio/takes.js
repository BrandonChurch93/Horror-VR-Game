// The plan for the day Brandon gives Horror VR Game an ElevenLabs number: every cue of the list in kit/11-SOUND.md with the
// exact prompt, the length, the number of takes and the order. THIS FILE CALLS NOTHING. No call has been made, not even a
// test (house rule 17); nothing here reads a key, and the game never loads this file. It is a table and two small
// functions that count it. `npm run sound:takes` prints the count and writes the same table as src/audio/TAKES.md.
//
// Labels: STATED = written in the kit, or by ElevenLabs on its own pages; UNKNOWN = nobody knows yet. No credit is guessed
// here: the only credit numbers are the ones kit/11-SOUND.md states, and sums of seconds times the rates it states. Such
// a sum is STATED by the kit's rates and is not a price.
//
// The kit's list has no line for some cues the game plays. GAPS, below the table, holds an answer for each of them: cut
// from a take that is bought anyway, a take of its own, or left out. All of them are in the plan. The answers marked
// 'mine' are the sound builder's; the ones marked 'lead' are the lead's choice (Dec 11, 2026, on the sound builder's
// recommendation), kept as rows with their other way so that Brandon's ear can call for it in Phase 6. Four of the
// lead's answers add a take to the kit's list (flag `added`): the plan is the kit's list and those four.

// ---- what is STATED, and where
export const STATED = {
  kit: {
    file: 'kit/11-SOUND.md',
    effectsSeconds: 632.5, musicSeconds: 345,                       // "632.5 s at 40 a second", "5.75 minutes"
    groups: { 'Ambient beds': 160, Faults: 126, 'The player': 102, 'Noise makers': 39, Creatures: 137.5, 'Stings and screens': 38, 'Film extras': 30, Music: 345 },
    rate: { effect: 40, musicMinute: 900, character: 1 }, voiceCredits: 2250, capRecommended: 45000, capLean: 33000,   // the same rates and the kit's estimate for the voice, as numbers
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
// the ninth bed is not in the kit's list: added by the lead's choice (GAPS)
add(1, 'Ambient beds', 'bed.water', 10, 'Shallow water lying over the hard floor of a flooded room at night: a slow, soft lapping against the walls and a few drips falling into it.' + BED, ['bed.water'], { loop: true, gap: true, added: true });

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
  ['noise.armour', 'A rack of halberds and a table of steel helmets going over on to a stone floor: wooden shafts clattering, plate metal clanging, blades and helmets ringing and spinning down.', things('N15', 'N16', 'N17')],
  ['noise.wood', 'A wooden chair knocked over on to a hard floor: a sharp clatter of legs and back, one bounce, then still.', things('N5', 'N9', 'N13', 'N24', 'N30')],
  ['noise.tins', 'A stack of metal paint tins knocked over: a hollow clatter of tin, lids popping, tins rolling away across a hard floor.', things('N7', 'N12', 'N18', 'N25', 'N28')],
  ['noise.coins', 'A wooden donation box full of coins knocked to a stone floor: a thump and a burst of coins spilling and rolling.', things('N29')],
  // the thirteenth take: the hand dryer, which had none (GAPS). The halberds (N15) share the armour's take for it
  ['noise.dryer', 'An old electric hand dryer on a wall switched on: a motor winding up in half a second to a loud rush of warm air, held for two seconds, then winding down.', things('N32'), { gap: true }],
  ['noise.radio', 'A small old transistor radio switched on: a click, a sweep of static between stations, then steady thin hiss and crackle from a tiny speaker.', ['lure.N8.start', 'lure.N8']],
  ['noise.bell', 'A brass counter bell on a desk struck once, firmly: a bright clear ding that rings on for three seconds.', ['lure.N27.start']],
];
for (const [id, p, r, o = {}] of noise) add(2, 'Noise makers', id, 3, p + DRY, r, o);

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
// the third and nearest layer of each warning music is not in the kit's list: added by the lead's choice (GAPS)
const ADDED = { gap: true, added: true };
M('music.statue.2', 30, 'Bowed metal close to breaking, for a horror game, with no percussion and no tune: bronze plates bowed hard an octave above low D, in close sour pairs that beat against each other and shudder about six times a second.' + LOOPS, ['music.statue.2'], ADDED);
M('music.lamp.2', 30, 'A detuned music box running too fast, for a horror game: a simple lullaby in D minor played high, four notes a second, by an old music box with bent teeth, the pitch wavering as if its spring were slipping, no other instrument and no percussion.' + LOOPS, ['music.lamp.2'], ADDED);
M('music.listener.2', 30, 'Very high scraped strings in a fast tremolo, for a horror game, with no percussion and no tune: violins near the top of their range around the note D, bowed in a hard shiver about thirteen times a second, thin and urgent.' + LOOPS, ['music.listener.2'], ADDED);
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
  ['light.on', 'An old wall light switch snapped on and fluorescent tubes flickering alight with two pings in the first second, then their steady buzz held to the end.'],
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

// ---- the cues of the game the kit's list has no line for: one answer each, of three ways.
//   cut : made in code from a take that is bought anyway (costs nothing)
//   own : a take of its own (`from` names it, in the table above; a take flagged `added` adds a call to the kit's list)
//   out : left out; `does` says what the player then hears
// mark 'mine': the sound builder's. mark 'lead': the lead's choice, because the player hears less or other in kind than
// today, or because it adds a call. `own` is what a take of its own would be, whichever way is taken (seconds are the
// sound builder's proposal); null where nothing would be bought in any case.
const G = [];
const gap = (cue, way, mark, from, does, other, own) => G.push({ cue, way, mark, from, does, other, own });
const HIT = { kind: 'effect', seconds: 1.5, loop: false };
for (let i = 0; i < 4; i++) gap(`step.carpet.${i}`, 'cut', 'mine', ['step.stone'],
  'soften the attack of a stone footfall and filter out the bright heel click. The mixer lowers the gain on wool',
  'keep the procedural wool footfall', HIT);
const fixEnd = { J1: 'the clunk and the hum rising', J2: 'the handset hung up', J3: 'the dial clicked back', J4: 'the spray choking off to a drip', J5: 'the thud of the door on the floor', J6: 'the accepting tone',
  J7: 'the key turned in the lock', J8: 'the latch dropping', J9: 'the hum dropping away', J10: 'the reset click and two beeps', J11: 'the start-up beep', J12: 'the two last drips' };
for (const [j, end] of Object.entries(fixEnd)) gap(`fault.${j}.fixed`, 'cut', 'mine', [`fix.${j}`],
  `the take \`fix.${j}\` is cut in two in code: its end (${end}) is this cue, what comes before it is the sound of the fixing. The prompt already ends on the moment the thing is done. Whether a take puts that moment clear of the rest: UNKNOWN until one exists`,
  'left out: the fixing sound and the fault\'s sound stop, and that is all', HIT);
gap('fault.J1.start', 'cut', 'mine', ['light.pop'], 'the whole take `light.pop` (an electric pop and the buzz of the lights dying) played at the panel. The stand-in has a lever dropping out with a metal clank; the take has none', 'a take of its own', HIT);
gap('fault.J8.start', 'cut', 'mine', ['fault.J8'], 'one bang of the window cut out of the take `fault.J8` (three bangs at uneven moments, not a loop)', 'left out: the banging begins with the fault\'s own sound', HIT);
gap('fault.J10.start', 'cut', 'mine', ['door.bang'], 'the take `door.bang` (a fire door slamming shut) played twice, a third of a second apart: the corridor doors swinging shut. The stand-in\'s short buzz before them is dropped; the bell (`fault.J10`) starts in the same step', 'a take of its own', HIT);
gap('fault.J12.start', 'cut', 'mine', ['fix.J12'], 'the squeak of the tap at the head of the take `fix.J12`, then the running water (`fault.J12`) comes in. Whether the squeak stands clear of the water in a take: UNKNOWN until one exists', 'left out: the water begins with the fault\'s own sound', HIT);
const startOut = { J2: 'the bell\'s first ring', J3: 'the alarm\'s first beeps', J4: 'the spray, with no crack of the pipe before it', J5: 'the siren', J6: 'the first click and chirp', J7: 'the chirps, with no squeak of the case door swinging open before them',
  J9: 'the chime, hiss and hum, with no thud of the amplifier coming on before them', J11: 'the clicking and the static' };
for (const [j, hears] of Object.entries(startOut)) gap(`fault.${j}.start`, 'out', 'lead', [],
  `no first sound of its own. In the step the fault starts the player hears its standing sound (\`fault.${j}\`) begin: ${hears}`, 'a take of its own', HIT);
const OWN3 = { kind: 'effect', seconds: 3, loop: false };
gap('creature.statue.hunt', 'cut', 'mine', ['statue.footfalls', 'statue.grind'], 'one footfall of `statue.footfalls` with `statue.grind` swelling in under it', 'a take of its own', OWN3);
gap('creature.statue.lost', 'cut', 'mine', ['statue.grind', 'statue.footfalls'], '`statue.grind` dying away, then one footfall of `statue.footfalls` played softer', 'a take of its own', OWN3);
gap('creature.lamp.hunt', 'cut', 'mine', ['lamp.whine', 'lamp.breath'], '`lamp.whine` played rising in pitch over half a second, with one breath in cut from `lamp.breath`. How a take sounds played faster: UNKNOWN', 'a take of its own', OWN3);
gap('creature.lamp.lost', 'cut', 'mine', ['lamp.whine'], '`lamp.whine` played falling in pitch and dying away', 'a take of its own', OWN3);
gap('creature.listener.hunt', 'cut', 'mine', ['listener.clicks'], 'a run of single clicks of `listener.clicks` coming faster and faster. The stand-in\'s short screech before them is dropped', 'a take of its own', OWN3);
gap('creature.listener.lost', 'cut', 'mine', ['listener.clicks'], 'a run of single clicks of `listener.clicks` slowing down', 'a take of its own', OWN3);
const M2 = { kind: 'music', seconds: 30, loop: true };
for (const [who, name] of [['statue', 'the Statue'], ['lamp', 'the Lamplighter'], ['listener', 'the Listener']]) gap(`music.${who}.2`, 'own', 'lead', [`music.${who}.2`],
  `the third layer of ${name}'s warning music, the one that comes in over the last half of the way to the creature (nearness 0.5 to 1): "nearer is more". Made right after the six layers of the kit`,
  `cut: the take \`music.${who}.1\` played twice as fast, so an octave up, and chopped in code (costs nothing; how that sounds: UNKNOWN). Or left out: two layers, and the last half of the way only louder`, M2);
gap('music.dawn.lost', 'cut', 'lead', ['music.dawn'], 'the dark first 8 s of the take `music.dawn`, faded out before the chord opens. The stand-in is another chord (minor, closing from bright to dark); the cut is the dawn that never comes up', 'a take of its own', { kind: 'music', seconds: 10, loop: false });
gap('bed.water', 'own', 'lead', ['bed.water'], 'water lying on the floor of a flooded room, heard from the room next to it before a step lands in it (a step in water is 1.5 times as loud to the creatures)', 'left out: the player hears the fault\'s own water from its room, and each step splash', { kind: 'effect', seconds: 10, loop: true });
gap('bed.haze', 'out', 'lead', [], 'mist makes no sound. The player sees it and hears the climate alarm (`fault.J3`) that makes it', 'a take of its own: a thin hiss', { kind: 'effect', seconds: 10, loop: true });
gap('light.hum', 'cut', 'mine', ['light.on'], 'the steady buzz of the last second of the take `light.on`, looped in code with its ends crossed over. The prompt of `light.on` asks for that buzz. Whether a second of buzz loops without a seam that is heard: UNKNOWN until Brandon hears it', 'a take of its own', { kind: 'effect', seconds: 5, loop: true });
gap('knock.N32', 'own', 'mine', ['noise.dryer'], 'the hand dryer has a take inside the kit\'s thirteen of the noise makers: `noise.dryer`. To make room, the rack of halberds (N15) shares the take of the helmets and the shield (`noise.armour`), which is asked to hold both. It cannot be left out: what the Listener hears is exactly what plays',
  'a fourteenth take of 3 s, and the halberds keep a take of their own', OWN3);
for (const n of ['breath.calm.in.0', 'breath.calm.in.1', 'breath.calm.out.0', 'breath.calm.out.1']) gap(n, 'out', 'mine', [], 'nothing in the game asks for a calm breath (R41): the player hears no difference. The name leaves the bank in Phase 6', 'none', null);
export const GAPS = G;

// which take a cue of the bank gets, in a few words: for the page of cues
export function takeOf(name) {
  const own = TAKES.filter((t) => t.replaces.some((p) => hits(p, name))).map((t) => `\`${t.id}\``);
  if (own.length) return own.join(', ');
  const g = GAPS.find((x) => x.cue === name);
  if (!g) return 'none';
  return g.way === 'cut' ? `cut from ${g.from.map((f) => `\`${f}\``).join(' and ')}` : 'left out';
}

// counts the table, and holds it to what is STATED. `names`: the names of the bank (makeBank().names), if they are at hand
export function count(names = null) {
  const by = (kind) => TAKES.filter((t) => t.kind === kind), sum = (list) => +list.reduce((a, t) => a + t.seconds * t.takes, 0).toFixed(3);
  const effects = by('effect'), music = by('music'), speech = by('speech'), groups = {}, kitGroups = {}, bad = [];
  // the kit's list is the table without the takes flagged `added`; it is held to the kit's seconds, the plan is counted
  const KIT = TAKES.filter((t) => !t.added), ADDED = TAKES.filter((t) => t.added);
  for (const t of TAKES) if (t.seconds) groups[t.group] = +((groups[t.group] ?? 0) + t.seconds * t.takes).toFixed(3);
  for (const t of KIT) if (t.seconds) kitGroups[t.group] = +((kitGroups[t.group] ?? 0) + t.seconds * t.takes).toFixed(3);
  const E = STATED.elevenLabs;
  for (const [g, s] of Object.entries(STATED.kit.groups)) if (kitGroups[g] !== s) bad.push(`${g}: ${kitGroups[g]} s in the kit's list here, ${s} s in the kit`);
  if (sum(KIT.filter((t) => t.kind === 'effect')) !== STATED.kit.effectsSeconds) bad.push(`effects: ${sum(KIT.filter((t) => t.kind === 'effect'))} s in the kit's list here, ${STATED.kit.effectsSeconds} s in the kit`);
  if (sum(KIT.filter((t) => t.kind === 'music')) !== STATED.kit.musicSeconds) bad.push(`music: ${sum(KIT.filter((t) => t.kind === 'music'))} s in the kit's list here, ${STATED.kit.musicSeconds} s in the kit`);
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
    none = cues.filter((n) => !TAKES.some((t) => !t.gap && t.replaces.some((p) => hits(p, n))));   // a take flagged `gap` is an answer below, not a line of the kit
    if (wrong.length) bad.push(`not in the bank: ${wrong.join(', ')}`);
    for (const n of none) if (GAPS.filter((g) => g.cue === n).length !== 1) bad.push(`${n} has no take and ${GAPS.filter((g) => g.cue === n).length} answers`);
    for (const g of GAPS) if (!none.includes(g.cue)) bad.push(`an answer for ${g.cue}, which has a take or is not in the bank`);
  }
  // the answers hold together: a cut names takes of the plan, a take of its own is in the plan and flagged, and only
  // an answer that is the lead's adds a take to the kit's list
  const ids = new Set(TAKES.map((t) => t.id));
  for (const g of GAPS) {
    if (!['cut', 'own', 'out'].includes(g.way) || !['mine', 'lead'].includes(g.mark)) bad.push(`${g.cue}: a way or a mark that is not one of the three and the two`);
    if (g.way === 'cut' && (!g.from.length || g.from.some((f) => !ids.has(f)))) bad.push(`${g.cue}: cut from a take that is not in the plan`);
    if (g.way === 'own' && !TAKES.some((t) => t.gap && t.id === g.from[0] && t.replaces.includes(g.cue) && !!t.added === (g.mark === 'lead'))) bad.push(`${g.cue}: its own take is not in the plan as its mark says`);
    if (g.way === 'out' && g.from.length) bad.push(`${g.cue}: left out, and yet cut from something`);
  }
  for (const t of ADDED) if (!GAPS.some((g) => g.way === 'own' && g.mark === 'lead' && g.from[0] === t.id)) bad.push(`${t.id} is added to the kit's list and no answer of the lead's asks for it`);
  // three sums: the kit's list as it is; the plan (the kit's list and the takes added); and the most, every cue a take of its own.
  // Credits are seconds times the rates the kit states, and the kit's own estimate for the voice: STATED, not a price.
  const R = STATED.kit.rate, credits = (es, ms) => { const e = Math.round(es * R.effect), m = Math.round(ms / 60 * R.musicMinute); return { effects: e, music: m, voice: STATED.kit.voiceCredits, total: e + m + STATED.kit.voiceCredits }; };
  const tot = (list, label) => {
    const e = list.filter((t) => t.kind === 'effect'), m = list.filter((t) => t.kind === 'music'), g = {};
    for (const t of list) if (t.seconds && t.group) g[t.group] = +((g[t.group] ?? 0) + t.seconds).toFixed(3);
    return { label, calls: list.length, effects: { calls: e.length, seconds: sum(e), loops: e.filter((t) => t.loop).length }, music: { calls: m.length, seconds: sum(m) }, speech: speech.length, groups: g, credits: credits(sum(e), sum(m)) };
  };
  const one = (t) => ({ takes: 1, ...t });
  const sums = {
    kit: tot(KIT, 'the kit\'s list as it is'),
    plan: tot(TAKES, 'the plan: the kit\'s list and the takes added'),
    most: tot([...KIT, ...GAPS.filter((g) => g.own).map((g) => one({ ...g.own, group: null, id: g.cue }))], 'the most: each of them a take of its own'),
  };
  const ways = {}; for (const g of GAPS) { ways[g.way] = (ways[g.way] ?? 0) + 1; ways[g.mark] = (ways[g.mark] ?? 0) + 1; }
  return { calls: TAKES.length, effects: { calls: effects.length, seconds: sum(effects), loops: effects.filter((t) => t.loop).length }, music: { calls: music.length, seconds: sum(music) },
    speech: { calls: speech.length, characters: speech.reduce((a, t) => a + t.chars, 0), line: LINE.length, sample: SAMPLE.length }, groups,
    stages: Object.fromEntries(Object.keys(STAGES).map((s) => [s, TAKES.filter((t) => t.stage === +s).length])), longest: Math.max(...effects.map((t) => t.prompt.length)), none, sums, ways, added: ADDED.map((t) => t.id), bad };
}

// the same table as a page: src/audio/TAKES.md (written by `npm run sound:takes -- --write`)
export function page(names) {
  const c = count(names), E = STATED.elevenLabs, K = STATED.kit, cell = (s) => String(s).replace(/\|/g, '/');
  const row = (t) => `| ${t.n} | ${t.stage} | ${t.group} | \`${t.id}\` | ${t.kind} | ${t.kind === 'speech' ? `${t.chars} characters` : `${t.seconds} s`} | ${t.loop ? 'yes' : 'no'} | ${t.takes} | ${cell(t.prompt)}${t.direction ? ` (said as: ${cell(t.direction)})` : ''} | ${t.replaces.length ? t.replaces.map((r) => `\`${r}\``).join(', ') : 'nothing in the game'}${t.note ? `; ${cell(t.note)}` : ''}${cutFor(t.id)}${t.added ? '; not in the kit\'s list: added by the lead\'s choice' : ''} |`;
  // the cues cut in code from a take, shown beside that take
  const cutFor = (id) => { const l = GAPS.filter((g) => g.way === 'cut' && g.from.includes(id)).map((g) => `\`${g.cue}\``); return l.length ? `; cut from it in code: ${l.join(', ')}` : ''; };
  const none = c.none ?? [], S = c.sums, n = (v) => v.toLocaleString('en-US'), WAY = { cut: 'cut', own: 'a take of its own', out: 'left out' };
  const by = (o) => Math.round(o.kind === 'music' ? o.seconds / 60 * K.rate.musicMinute : o.seconds * K.rate.effect);
  const what = (o) => (o ? `${o.kind === 'music' ? 'music' : 'effect'}, ${o.seconds} s, ${o.loop ? (o.kind === 'music' ? 'its prompt asks that it can loop' : 'loops') : 'no loop'} (${n(by(o))})` : 'none: nothing would be bought');
  const grow = (g) => `| \`${g.cue}\` | ${WAY[g.way]} | ${g.way === 'out' ? 'nothing' : g.from.map((f) => `\`${f}\``).join(', ')} | ${cell(g.does)} | ${cell(g.other)} | ${what(g.own)} | ${g.mark === 'lead' ? 'the lead\'s choice' : 'the sound builder\'s'} |`;
  const srow = (x) => `| ${x.label} | ${x.calls} | ${x.effects.calls} of ${x.effects.seconds} s (${x.effects.loops} loops) | ${x.music.calls} of ${x.music.seconds} s | ${x.speech} | ${n(x.credits.effects)} | ${n(x.credits.music)} | ${n(x.credits.voice)} | ${n(x.credits.total)} |`;
  const names3 = Object.keys(STATED.kit.groups), grp = (x) => names3.map((g) => x.groups[g] ?? 0).join(' | ');
  const tally = (way) => { const l = GAPS.filter((g) => g.way === way); return `${l.length} (${l.filter((g) => g.mark === 'lead').length} of them the lead's choice)`; };
  const A = TAKES.filter((t) => t.added), list = (l) => l.map((t) => `\`${t.id}\``).join(', ');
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
- Of these, ${S.kit.calls} are the kit's list and ${A.length} are added to it by the lead's choice of Dec 11, 2026: ${list(A)} (see the foot of this page).
- By group of the kit, seconds: ${Object.entries(c.groups).map(([g, s]) => `${g} ${s}`).join(', ')}. Without the ${A.length} added takes each is the kit's own number (${names3.filter((g) => S.kit.groups[g] !== c.groups[g]).map((g) => `${g} ${S.kit.groups[g]}`).join(', ')}).
- Credits: none is guessed here. STATED by the kit: ${K.rates}. Its estimate: ${K.estimate}. Its caps: ${K.caps}.
- ${none.length} cues of the game have no line in the kit's list. Each has an answer at the foot of this page: cut in code from a take above ${tally('cut')}, a take of their own ${tally('own')}, left out ${tally('out')}. All of them are in the plan: ${c.ways.mine} are the sound builder's, ${c.ways.lead} the lead's choice.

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
5. A kept take goes into \`src/audio/kept/\` as a \`.wav\` at 48000 Hz under the cue's name of the last column (\`hour.chime.wav\`); the bank (\`src/audio/bank.js\`) plays it in place of the stand-in from then on, at the stand-in's level, with no change to the game (\`src/audio/kept/README.md\`; proven by \`npm run sound:check\` with a file made from a stand-in). A strip of single sounds (footsteps, clicks) is cut into its single sounds in code first, one file each; that costs nothing.

## The table

| # | Stage | Group of the kit | Take | Kind | Length | Loop | Takes | The exact prompt | Takes the place of |
|---|---|---|---|---|---|---|---|---|---|
${TAKES.map(row).join('\n')}

## The ${none.length} cues the kit's list has no line for

The kit's list is a list of groups and seconds. ${none.length} cues the game plays today fit none of its lines. A stand-in never ships, so each
gets one of three answers: **cut** in code from a take that is bought anyway (costs nothing), **a take of its own**, or **left out**
(and then the row says what the player hears). The last column says whose the answer is. "The lead's choice" stands where, with this
answer, the player hears less, or another kind of sound, than the game makes today, or where the answer adds a call: the lead chose
these on Dec 11, 2026, as the sound builder recommended. Each keeps its other way in its row, so that Brandon's ear can call for it
in Phase 6, when he hears the real sound. How any of it sounds is UNKNOWN: nobody has heard a take. The column "A take of its own
would be" holds, for every row, what buying the cue as a take of its own would ask for (the lengths are the sound builder's
proposal), and in brackets its seconds times the kit's rate: STATED by the kit's rates and not a price.

| Cue | Way | From which take | What is done, and what the player then hears | The other way | A take of its own would be | Whose |
|---|---|---|---|---|---|---|
${GAPS.map(grow).join('\n')}

By way: cut ${tally('cut')}, a take of their own ${tally('own')}, left out ${tally('out')}. ${c.ways.mine} are the sound builder's, ${c.ways.lead} the lead's choice.

${A.length} of the answers add a take to the kit's list: ${list(A)}. They stand in the table above in the stage of their group (the bed
after the eight beds, the three layers right after the six layers of the kit), each with its exact prompt.

### The sums, side by side

Seconds and calls are counted from the tables on this page. **Every credit number below is STATED by the kit's rates and is not a
price**: seconds times ${K.rate.effect} for an effect, minutes times ${K.rate.musicMinute} for music, and the kit's own ${n(K.voiceCredits)} for the voice (the words proposed
here have ${n(c.speech.characters)} characters in all). What a call costs on the day is UNKNOWN and is read from the account, call by call.

| | Calls | Sound effects | Music | Speech | Effects, by the kit's rate | Music, by the kit's rate | Voice, the kit's estimate | Sum |
|---|---|---|---|---|---|---|---|---|
${[S.kit, S.plan, S.most].map(srow).join('\n')}

Seconds by group of the kit:

| | ${names3.join(' | ')} |
|---|${names3.map(() => '---').join('|')}|
| ${S.kit.label} | ${grp(S.kit)} |
| ${S.plan.label} | ${grp(S.plan)} |

- The ${A.length} added takes are ${S.plan.calls - S.kit.calls} calls and ${n(S.plan.credits.total - S.kit.credits.total)} by the kit's rates (${S.plan.effects.seconds - S.kit.effects.seconds} s of effects, ${S.plan.music.seconds - S.kit.music.seconds} s of music).
- Against the kit's lean cap of ${n(K.capLean)} (first takes only): the kit's list as it is comes to ${n(S.kit.credits.total)}, ${n(K.capLean - S.kit.credits.total)} under it; the plan to ${n(S.plan.credits.total)}, ${n(S.plan.credits.total - K.capLean)} over it.
- Against the kit's recommended cap of ${n(K.capRecommended)}: the kit's list as it is leaves ${n(K.capRecommended - S.kit.credits.total)} for second takes; the plan ${n(K.capRecommended - S.plan.credits.total)}; the most ${n(K.capRecommended - S.most.credits.total)}.
- "The most" is every one of the ${GAPS.filter((g) => g.own).length} cues the game asks for bought as a take of its own, at the lengths in the column "A take of its own would be" (the sound builder's proposal): ${S.most.calls - S.kit.calls} more calls. It is the upper end, not a plan. The ${GAPS.filter((g) => !g.own).length} calm breaths are bought in no case.

The four echoes are made in code and stay so: no take replaces a room.
`;
}
