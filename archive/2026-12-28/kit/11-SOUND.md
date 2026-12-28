# 11 · Sound

Sound is half the game here: the Listener hears you, and you hear all three before you see them. A model cannot hear, so every claim about how it sounds is UNKNOWN until Brandon listens.

## How it works

- 3D sound from where things are, muffled through walls and doors by the walking distance between source and ear.
- An echo per room size: long in the Great Hall, a slap in the corridor, close in the back rooms.
- The player's own noise is real: steps by floor and speed, splashes in water, doors, getting into a hiding spot, jobs. What the Listener hears is exactly what plays.
- Warning music in layers. Each creature has its own, so the ear learns who is near:

| Creature | Its sound | Its music | What the silence means |
|---|---|---|---|
| The Statue | Slow bronze footfalls with a long ring, stone grinding | Low bowed metal over a deep drone | The ring cut dead: your light is on it |
| The Lamplighter | A filament whine that rises as it nears, wet open-mouthed breath, bare feet, neck clicks | A detuned music box over mains hum | No whine: it has lost the light |
| The Listener | Fast clicks that speed up when it hears you, leathery ears, claws on stone and plaster | High scraped strings and breath | The clicks stop: it is listening. Do not move |

- The music starts at 16 m, a sting marks a hunt starting within 30 m, and no fault ever covers it.
- The film's mix is rendered offline from the same cues, in stems (music, effects, creatures).

## The cue list, first takes

| Group | Cues | Seconds |
|---|---|---|
| Ambient beds | 8 loops of 20 s: Great Hall, galleries, corridor, plant room, dock, storage and workshop, lobby, restrooms | 160 |
| Faults | 12 fault sounds of about 8 s, 12 fix sounds of about 2.5 s | 126 |
| The player | Steps on 6 floors (8 s strips), breath, cloth, heartbeat, and 18 short sounds: flashlight, tablet, doors, lockers, curtains, switches | 102 |
| Noise makers | 13 breaks, clangs, clatters and lures of 3 s | 39 |
| Creatures | The Statue 33 s, the Lamplighter 52.5 s, the Listener 52 s, each with wake-up and three catch screams | 137.5 |
| Stings and screens | Three hunt stings, hour chime, dawn, title, the catch hit, the chain | 38 |
| Film extras | 10 hits, risers and whooshes of 3 s | 30 |
| Music | Six warning layers of 30 s, title 45 s, trailer score 100 s, dawn 20 s | 345 |
| Speech | The PA closing announcement, about 250 characters | |

## The budget

ElevenLabs lists a sound effect of set length at 40 credits a second, music at about 900 a minute, and speech at 1 a character ([ElevenLabs pricing](https://elevenlabs.io/pricing)). STATED by ElevenLabs; the music rate varies by plan.

| Part | First takes | Credits (estimate) |
|---|---|---|
| Effects | 632.5 s at 40 a second | 25,300 |
| Music | 5.75 minutes at about 900 a minute | 5,175 |
| The PA voice | Ten 200-character audition clips (three directions, three takes each, plus one) and the final line | 2,250 |
| Total | | about 32,700 |

- Recommended cap: 45,000. That leaves about 12,300 for second takes of failures only.
- Lean cap: 33,000, first takes only. Dropping the PA voice saves 2,250.

Keys: `sound.elevenLabsCap`, `sound.proposedCap`, `sound.leanCap` in `config/showcase.json`.

Until Brandon gives a number in his own words, zero calls are made, not even a test (house rule 17). A saved ElevenLabs key is present in his vault (MEASURED Dec 10, 2026), so the number is the only thing missing.

## Until then

Every cue has a stand-in made in code (filtered noise, tones, simple hits), so the rules that depend on sound are playable and testable from Phase 2. Stand-ins are listed as stand-ins and never ship.

## Order of spending

Ambient beds, then key events (faults, breaks, stings), then creature voices and screams, then music, then second takes of failures. One take of everything before any retake. Every call is logged before the next one.
