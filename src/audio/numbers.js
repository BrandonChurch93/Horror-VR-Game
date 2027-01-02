// Every sound number in one place: levels, fall-offs, times, cadences. Nothing here is set by the kit; the numbers the
// kit sets (the music's 16 m, the sting's 30 m, speeds, the step of 0.25 s) are read from config/rules.json and from
// the list of sounds itself. First values, chosen by measuring (tools/sound-check.mjs), not by ear: nobody here can hear.

export const N = {
  seed: 1,                 // the stand-ins' own seed: the same cue is the same samples in every night
  loopRms: 0.1,            // every loop is first brought to this average (-20 dB), every hit to a peak of 1; `level` sets the rest
  rest: 0.25,              // s a finished thing is left before its place in the adding-up is given to the next (engine.js, `summer`)
  voices: 48,              // one-shots sounding at once; more are dropped (never reached in the scripted checks)

  master: {
    level: 0.9,            // the one master level (times ?level=, 0 to 1)
    knee: 0.8,             // above this the master bends instead of clipping; the check asks that a night never reaches it, so a scream is never bent
    top: 0.89,             // and it bends towards this, which it never reaches: 1 dB under full scale. No sample of the game's output is ever higher
  },
  bus: { music: 1, effects: 1, creatures: 1 },
  live: {
    lead: 0.03,            // s ahead of now that a live step is played at, so nothing is asked for in the past
    behind: 1,             // s: the steps a late picture brings in a bunch are played a step apart, at most this far ahead of now
    pictures: 600,         // pictures drawn with no step of the game before every loop is let go: the game draws and does not step
    follow: 60,            // times a second the ear is followed (by the picture, and by a timer where the page's pictures stop)
    release: 0.3,          // s for the loops to go when the game leaves the night
    echoes: 4,             // echo nodes of each kind made ahead of the steps that need them: one for the effects and one for each of the three creatures. The first of each kind when the sound starts, the others one a turn of the timer after it
  },

  loop: {
    attack: 0.08,          // s for a loop to come up
    release: 0.12,         // s for a loop to go once a step comes without it (silent, -60 dB, after about 1.4 times this)
    glide: 0.08,           // s for a loop's level or pitch to follow a new step
  },
  cut: { tau: 0.002 },     // s: the Statue's ring cut dead (below -60 dB in about 7 times this)

  // the warning music: nearness i runs 0 at `within` to 1 at the creature's feet
  music: {
    floor: 0.4,            // the first layer's level the moment a creature comes within reach, so the start is heard
    layers: [[0, 1], [0.2, 0.65], [0.5, 1]],   // each layer comes in between these two values of i (the first is on from the start)
    attack: 0.4, release: 0.6,                   // s for a layer to come up, and to go when the creature is out of reach
    glide: 0.2,            // s for a layer to follow a new step
    duck: [0.25, 0.6],     // how far the effects bus is pulled down while a warning music plays: at its edge, at the feet
    duckTau: 0.2,          // s
    stingDuck: 0.5,        // the effects bus under a sting, for stingHold seconds
    stingHold: 1.5,
    // while a creature's music plays, the effects give up that music's own part of the range of pitch (dB), so that
    // no fault, fixing or radio can cover it, however near; the rest of each effect is left as it was
    clear: {
      statue: { type: 'lowshelf', f: 400, dB: -8 },
      lamp: { type: 'peaking', f: 650, q: 0.6, dB: -14 },
      listener: { type: 'highshelf', f: 1300, dB: -12 },
    },
    keep: 0.25,            // the share of a layer's own slow swings of level (in dB) that is left in it: what grows is the distance, and nothing else
    window: 0.5,           // s: the swings are measured over this long, round the loop
    swing: 1,              // dB: the most a layer's level may differ between any two seconds round its loop (the check)
    dip: 1,                // dB: the most a creature's music may fall from one second to the next while the creature comes nearer (the check)
    clearTau: 0.08,        // s for the effects to make that room (the music itself comes up over `attack`)
  },

  // placing: what the ear gets of a thing at a map point
  place: {
    ref: 1.5,              // m: nearer than this a thing is at full level
    roll: 0.6,             // how fast level falls beyond `ref` (1 = halves for each doubling of the distance)
    fadeFrom: 40, max: 70, // m along the way: from here to here a thing fades to nothing
    open: 16000,           // Hz: the top of an unmuffled sound
    airHalf: 60,           // m at which air alone has halved the top
    floor: 220,            // Hz: never muffled below this
    width: 0.85,           // how far to one side a thing fully left or right is put (1 = one ear only)
    near: 0.8,             // m: nearer than this a thing moves to the middle
    rear: 0.45,            // how much of the top a thing straight behind loses
    glide: 0.03,           // s for a placed sound to follow the ear (60 times a second live)
    creatureGlide: 0.1,    // s for a creature's place to follow a new step (4 a second)
    door: { gain: 0.6, cut: 0.3 },     // through a doorway (a door standing open)
    arch: { gain: 0.8, cut: 0.6 },     // through an open arch
    shut: { gain: 0.3, cut: 0.1 },     // through a shut fire door (the corridor's doors while the fire panel faults)
  },

  // the echo by room size (data/map.json: area times ceiling)
  echo: {
    thin: 6,               // a room this many times longer than wide slaps (the service corridor)
    longOver: 3000,        // m3: above this the echo is long (the Great Hall is 5304)
    galleryOver: 700,      // m3: above this it is a gallery's (840 to 1734); below, close (90 to 648)
    send: { long: 0.34, gallery: 0.28, slap: 0.3, close: 0.18 },   // how much of a thing at 1.5 m goes to its room's echo
    lean: 0.5,             // how far the echo leans to the side the thing is on, as a part of the thing's own side
  },

  // the creatures' own sounds
  statue: {
    stride: 1.5,           // m of ground for each bronze footfall
    foot: [0.8, 1],        // level of a footfall: patrolling, hunting
    grind: [0.25, 1],      // the stone grinding: standing, at chase speed
  },
  lamp: {
    reach: 30,             // m: from here in, the whine rises
    rate: [0.75, 1.45],    // the whine's pitch far and at its feet, as a part of 2093 Hz
    whine: { patrol: 0.6, snuff: 0.8, goto: 0.35, search: 0, hunt: 1, chase: 1, open: 1 },   // no whine: it has lost the light
    nearLevel: [0.35, 1],  // the whine's level far and near
    stride: 0.7,           // m for each bare foot
    neck: 0.07,            // the chance in a step of a run of neck clicks
  },
  listener: {
    clicks: { patrol: 5, goto: 9, search: 9, hunt: 12, chase: 16, open: 16 },   // clicks a second
    stillSteps: 2,         // steps without moving before the clicks stop: it is listening
    stride: 0.22,          // m for each claw on stone
    jitter: 0.35,          // how uneven the clicks are, as a part of the gap between two
  },
  jump: 6,                 // m in one step: more is a creature being put somewhere, not walking

  // the player's feet: footfalls a second and level by pace
  steps: {
    sneak: { rate: 2, level: 0.3 }, walk: { rate: 2.7, level: 0.6 }, run: { rate: 3.6, level: 1 },
    wet: 0.9,              // the splash beside the footfall on a flooded floor
    carpet: 0.38,          // the guard keeps the same stride on the runner
    side: 0.2,             // m: how far left and right of the ear the two feet land
  },
  // the guard's own body and the screens: the six cues of the kit that the list of sounds names from `night-05` on (R17)
  heart: {
    rate: [64, 150],       // beats a minute: calm, and at its hardest
    level: [0.5, 1],       // the same two ends. How hard is the entry's `near` or `fear` (0 to 1) or its `rate`; with none, how near the warning music says a creature is
    hunted: 0.6,           // a hunted heart (the entry's `hunted`) is never calmer than this, 0 to 1
  },
  breath: {
    calm: { rate: 0.25, level: 0.6 }, hard: { rate: 0.75, level: 1 },   // breaths a second (one in and one out), and level
    held: { rate: 0, level: 0.7 },                                      // a breath taken in once and held: nothing after it
    of: { fast: 'hard', held: 'held', calm: 'calm', hard: 'hard', sneak: 'calm', walk: 'calm', run: 'hard' },   // the entry's `how` (the list's words: `fast`, `held`) or `pace`
  },
  cloth: {
    sneak: { rate: 1, level: 0.5 }, walk: { rate: 1.35, level: 0.8 }, run: { rate: 1.8, level: 1 },   // rustles a second by `pace`: one for two footfalls
    crouch: { rate: 1, level: 0.8 }, stand: { rate: 1, level: 0.8 }, hide: { rate: 1, level: 1 }, out: { rate: 1, level: 1 },   // one rustle for a move, by the entry's `why`
  },
  title: {
    on: false,             // true: the title's music plays while the game shows its title (`game.onScreen`, or `game.phase` in a game without it; no rules step happens there, so no list can ask for it). Off until the lead says
    attack: 2, release: 1.5,   // s for it to come up, and to go under a night's first step
  },
  // the check "can be read": every entry of the list of sounds, measured where it is meant to be heard from
  heard: {
    floor: -50,            // dBFS, the loudest tenth of a second of what the entry adds at the ear. Under this it is taken as not readable
    window: 0.1, hold: 4,  // s: that tenth of a second, and how long an entry that comes every step is held for the measure
    creature: 1,           // a creature's own sound is measured at this share of the reach of its music (config/rules.json, `music`)
    // where each kind of entry is meant to be heard from. `ear`: at the guard (the body's own sounds, and what is not placed);
    // `hands`: as far as the hands reach (`hand.use`); `thrown`: as far as a thing can be thrown (`hand.throw` squared over
    // `hand.gravity`); `room`: from the far end of its room, and no further than a noise carries in a room (`noise.room`);
    // `creature`: see above
    from: {
      music: 'ear', sting: 'ear', steps: 'ear', 'in hiding': 'ear', 'out of hiding': 'ear', 'hunt starts': 'ear', 'hunt ends': 'ear', scream: 'ear', dawn: 'ear', 'doors unchain': 'ear',
      hour: 'ear', 'hour chime': 'ear', heartbeat: 'ear', breath: 'ear', cloth: 'ear', title: 'ear', 'catch hit': 'ear', catch: 'ear',
      fixing: 'hands', 'fault fixed': 'hands', 'light on': 'hands', 'light off': 'hands', 'dead switch': 'hands', knocked: 'hands', 'lure starts': 'hands',
      landed: 'thrown',
      fault: 'room', 'fault starts': 'room', lure: 'room', 'breaker pops': 'room', 'light put out': 'room', 'fire door bangs': 'room', wake: 'room',
      creature: 'creature',
    },
    held: ['music', 'creature', 'steps', 'fault', 'fixing', 'lure', 'heartbeat', 'breath', 'cloth', 'title'],   // entries that come every step
    // entries that are meant to be under the floor, by the start of their label in the check, and why
    quiet: {},
  },
  everywhere: { J9: true },  // faults that come from every speaker in the building, so from no place: the PA
  hide: { noisy: 1.4 },    // a noisy spot beside a quiet one
  fix: { quiet: 0.6, loud: 1 },
  landed: 0.85,            // a thrown thing coming down, beside the same thing knocked
  hum: 1,
  scream: { clear: 0.04 }, // s for everything else to stop under a scream
  dawn: { clear: 1.5, chainAt: 1.2, chainRun: 1.3 }, // s until the links ring, then until the lock strikes
  bed: { fade: 1.2, of: { hall: 'hall', armour: 'gallery', antiq: 'gallery', sculpture: 'gallery', paintings: 'gallery', corridor: 'corridor', plant: 'plant', dock: 'dock', storage: 'back', workshop: 'back', staff: 'back', lobby: 'lobby', office: 'lobby', rest: 'rest' } },

  // how loud each cue plays, in dB, by the start of its name (the longest match wins). Hits are measured from a peak
  // of 1, loops from an average of 0.1.
  level: {
    'music.': -3, 'music.statue.0': -1, 'music.statue.1': -3, 'music.statue.2': -6,
    'music.lamp.0': -4, 'music.lamp.1': -1, 'music.lamp.2': -5,
    'music.listener.0': -3, 'music.listener.1': -3, 'music.listener.2': -6,
    'music.dawn': -10, 'music.title': -9, 'sting.': -7, 'hour.': -12, 'catch.': -16,
    'creature.': -12, 'creature.statue.footfall': -9, 'creature.statue.grind': -6,
    'creature.lamp.whine': -7, 'creature.lamp.breath': -12, 'creature.lamp.foot': -16, 'creature.lamp.neck': -14,
    'creature.listener.click': -11, 'creature.listener.claw': -18, 'creature.listener.ear': -16,
    'creature.statue.scream': -3, 'creature.lamp.scream': -3, 'creature.listener.scream': -3,
    'creature.listener.wake': -4,   // thin clicks and one lid: at -12 it read 13 dB under the other two wakes from across a room (MEASURED)
    'step.': -19, 'step.wet': -17, 'hide.': -16, 'hand.': -20, 'hand.tablet.static': -14,
    'breath.': -24, 'heart.': -16, 'cloth.': -26,
    'fault.': -9, 'fault.J4': -4, 'fault.J5': -4, 'fault.J9': -4, 'fault.J10': -5, 'fault.J8': -6, 'fault.J2': -6,
    'fault.J1': -14, 'fault.J11': -14, 'fault.J12': -10, 'fault.J7': -10, 'fault.J3': -8, 'fault.J6': -9,
    'fix.': -14, 'fix.J4': -8, 'fix.J5': -8,
    'light.': -15, 'light.pop': -9, 'light.hum': -22,
    'knock.': -5, 'land.': -6, 'lure.': -10, 'lure.N27.start': -8,
    'door.bang': -5, 'dawn.': -9, 'doors.': -9,
    'bed.': -24, 'bed.water': -14, 'bed.haze': -22,
  },
};
