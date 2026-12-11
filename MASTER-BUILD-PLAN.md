# Horror VR Game: Master Build Plan

Written Dec 10, 2026 (Mountain Time), after Round 15. This is the whole plan in one file. The same text lives in the repo as the kit (`kit/`), which is what the build follows.

Labels used throughout: MEASURED means tested in this workspace on the date given. STATED means someone else's claim. UNKNOWN means not known yet.

## The short version

**What gets built.** A night-guard horror game for the web: one replayable night, midnight to six, in an old museum of 14 rooms, with three creatures, three random faults out of twelve, nine cameras on a tablet, 23 hiding spots and 33 things that make noise. Stick movement on a Quest 3, or keyboard and mouse. Then a trailer of about 90 seconds, recorded frame by frame from the game itself in a Film setting that ignores headset limits.

**What you receive.** The game live in a browser, the film in two cuts (With Prompt and Without Prompt), a public review page, the portfolio looping video and screenshot, and the repo.

**What is needed from you.** Nothing stops the build today. Four answers shape it:

| | Decision | Recommendation | Until you answer |
|---|---|---|---|
| 1 | Quality hours | Picked: 36 (Dec 10, 2026) | Answered. The clock starts when the first unit has no stand-in left |
| 2 | ElevenLabs credit cap for this project | 45,000 (lean: 33,000) | Stand-in sound made in code; zero credits spent |
| 3 | Creature meshes | Add Tripo Studio as a connector (`https://msapi.tripo3d.ai/mcp`, one sign-in, no key) | Stand-in creatures; needed by Phase 4 |
| 4 | Helper agents working in parallel | Allow them | The build works alone, one track at a time |

Later, and not holding anything up: a public address so your Quest can open the game, your walk test in the headset, the game's title, trailer music, the final resolution, and the render on your gaming PC.

**The phases.**

| Phase | What it is | You receive |
|---|---|---|
| 0 | Ground truth: repo, tools, measurements | This plan and the first status |
| 1 | The look sample: the Sculpture court, finished | One still beside its room picture, a six second clip |
| 2 | The grey-box night: the whole game on stand-ins | The live address, and how to open it on the Quest |
| 3 | The museum: the other 13 rooms | Each room's still as it lands |
| 4 | The three creatures, one at a time, with their catches | A sheet, two stills and three catches for each |
| 5 | Hands, jobs, hiding, screens: the finished game | The live address and a capture of a full night |
| 6 | Sound, once there is a budget | Audio clips to judge |
| 7 | The film: takes, cameras, cut | The preview film. The one review stop |
| 8 | Quality finish, final render, delivery | Both cuts, portfolio files, the review page |

**What the audit found.**

- The night rules copied into the build give Round 15's numbers exactly: 4.7, 54.7 and 71.2 percent wins for careless, average and careful scripted players (MEASURED Dec 10, 2026, 1,500 nights each).
- A careless scripted player is caught in 95 of 100 nights, half of them by 5:13, and about one night in five ends inside two minutes (MEASURED, 600 nights). The approved numbers stay; a "first night" switch is added to the tuning panel for you to try.
- Every one of the eleven film moments has what it needs in the map (MEASURED).
- 3D drawing works in this workspace's test browser by software (MEASURED). It is slow and exact, which is what frame-by-frame recording needs. There is no graphics card here.
- Six gaps between the design and the simulator were found and settled; they are listed in the Audit section.
- Nothing known today stops Phases 0 to 3. The creatures (Phase 4) need decision 3. Sound needs decision 2.
- UNKNOWN until you play it in the headset: comfort while running, room scale, hiding by hand, whether the music reads as distance, and the frame rate on a real Quest 3.

**How long.** About 120 to 180 working hours alone, with a film preview around Dec 18 to 21. This is an estimate, not a measurement; it is corrected after Phase 1, when the time for one finished room is known.

**Assumptions made.** "This looks great" was taken as yes to the three Round 15 picks (wakes at 0:30, 4:30 and 8:30; one Balanced night with a hidden tuning panel; three faults a night). The repo is public while the build runs, as your house rules say. The build wakes itself every 15 minutes.

## Brief

Project: Horror VR Game. Kind: a game that also gets a film.

### What it is

One night as the night guard of an old grand museum. Three creatures wake during the night. Three things in the building go wrong and you have to fix them. You carry a flashlight and a tablet with nine camera views, and there are 23 places to hide. Get caught and you are back at the title screen. Reach 6 AM with all three faults fixed and the front doors unchain.

It runs in a web browser: in VR on a Quest 3 with stick movement, and on a computer with keyboard and mouse. The showcase film is recorded frame by frame from the same game.

### Why it exists (Brandon's words)

- "the final deliverable here why we're building this is to build like an awesome showcase video almost like a game trailer that should look incredible and be exciting so the more running around hiding, intense moments is all like encouraged" (Dec 9, 2026)
- "We still want the game to be playable, though as it will be on my portfolio" (Dec 9, 2026)
- "I'd still like to have a dumb down version that is completely playable in the web before the video" (Dec 9, 2026)
- On never trading away the look of the showcase: "that is the whole reason this project exist" (Dec 9, 2026)
- "We wanna make sure this is a fun, and balance experience for the user, and it will make an incredibly cinematic and horrifying showcase at the end." (Dec 10, 2026)

### What Brandon receives

1. The game, live in a browser ("Play it" on the portfolio). One game with two settings: Play (Quest 3, or keyboard and mouse) and Film (no speed limit, used only for recording).
2. The showcase film in two cuts, With Prompt and Without Prompt. Resolution is asked before the final render (4K preferred, house rule 8). The final render runs on his gaming PC ("I agree the final render will take place on my gaming PC", Dec 9, 2026).
3. A public review page ("How it's made") with the finished film at the top.
4. The portfolio package: looping video, screenshot and links.
5. The repo, with everything needed to rebuild and re-render.

File names: `config/showcase.json`, `export`.

### Fixed. Not the builder's to change

- The locked design of Rounds 1 to 15: the map (`data/map.json`), the three creatures and their nine catch frames (`references/approved/`), the night rules and the Balanced numbers (`config/rules.json`).
- Stick movement. No teleport ("I hate teleporting so I love running around with sticks", Dec 9, 2026).
- Caught means the title screen, and the catch is in your face, screaming, like Five Nights at Freddy's (Dec 9, 2026).
- No creature is ever hidden from the eye ("I do not like the idea of your eyes, not being able to see an enemy", Dec 9, 2026).
- The creatures never stop moving, and each looks the same in every picture.
- One Balanced night, with a hidden tuning panel. Three faults a night out of twelve. Wakes at 0:30, 4:30 and 8:30 in shuffled order (accepted Dec 10, 2026, "This looks great").
- Unreal is not an option. It is built here, for the web.
- The film's look wins every trade against speed.

## Subject

Every number here is read from `config/rules.json` (the Round 15 Balanced setting) or `data/map.json` (the Round 14 map). Those files win over this page.

### The night

- Length: 12 minutes for midnight to 6 AM. Two minutes is one hour on the clocks.
- You start at the desk in the Security office with the flashlight, the tablet and tonight's job sheet.
- The three creatures wake at 0:30, 4:30 and 8:30 in a shuffled order. None wakes within 20 m of you.
- Three of the twelve faults break during the night, each in a wing not yet used and at least a 25 m walk away.
- Win: 6 AM with all three fixed. The chain drops from the front doors. Lose: caught, or 6 AM with a fault still broken. Both end at the title screen with a short line on how the night went.
- Replay: which three faults, the wake order, which 16 of the 23 hiding spots are open, and the creatures' routes change with the night's seed.

### The building

One floor, 60 by 40 m, with a look-only balcony round the Great Hall for film angles. 14 rooms, 23 doors, 134 pieces of furniture, 8 openings that let moonlight in, 16 light switches.

| Wing | Rooms |
|---|---|
| Back | Loading dock, Storage, Workshop, Staff room, Plant room, Service corridor (60 by 3 m) |
| West | Armour hall, Sculpture court |
| Centre | Great Hall (26 by 17 m, 12 m ceiling, glass roof) |
| East | Antiquities, Paintings |
| Front | Lobby, Security office, Restrooms |

### The three creatures

| | The Statue (S22) | The Lamplighter (M47) | The Listener (L7) |
|---|---|---|---|
| Size and shape | 3.0 m, impossibly thin, in a worn dark suit; bronze head and hands | 1.7 m, pale and wet, long ridged neck, amber bulb on a forehead stalk | 1.0 m, pale and wet, on all fours, huge ears, no eyes |
| Hunts by | Sight | Light: flashlight, tablet, a lit room | Sound. It is blind |
| Its rule | Moves only while no light is on it | The head enters a room well before the body | Takes you only within 2.5 s of your last sound |
| You beat it by | Keeping light on it | Going dark | Standing still |
| Wakes | On its plinth, Sculpture court | The tallest crate, Loading dock | The small crate, Storage |
| Speeds (m/s) | patrol 1.2, chase 3.2 | patrol 1.4, chase 2.8 | patrol 1.8, to a sound 2.6, charge 5.0 |
| Catches | C1, C2, C3 | C4, C5, C6 | C7, C8, C9 |

Each one teaches its own answer, and the three answers fight each other: light for the Statue draws the Lamplighter, running from either wakes the Listener. That conflict is the game.

#### Fixed features, read from the approved pictures

Checked against the pictures on Dec 10, 2026. Where these words and a picture differ, the picture wins.

- The Statue (S22): 3.0 m tall and far too thin; an ordinary chair beside it reaches its knees. A worn, dusty dark wool suit, a yellowed shirt, a black tie, scuffed leather shoes. The head is a smooth bronze egg with a crack across the crown, a slight bump for a nose, two round hollow sockets with raised rims, and a wide open mouth of long needle teeth. Black fluid runs from the sockets and the mouth down the neck and the shirt. The hands are bronze, with very long fingers, and hang to the knees.
- The Lamplighter (M47): pale grey-white, wet, hairless and starved. It stands hunched on two legs with long thin arms and long fingers. The neck is as long as the body, thick and ribbed, arching up and over, with a row of knobs along the top. The head is small: two round pale lidless eyes with pin pupils in dark sockets, slit nostrils, and a long jaw. The mouth is a tall oval ringed with needle teeth, longest at the top, ribbed inside, and it drools. A stalk rises from the forehead, curves forward and down, and ends in a teardrop bulb, veined and glowing amber.
- The Listener (L7): pale, wet and hairless, on four long limbs, with a knobbed spine. A smooth domed head with no eyes at all. Huge bat ears, pink inside. A mouth that opens very wide, with fangs above, rows of small teeth on the lower jaw, and a long tongue that hangs and drips. Long black hooked claws on the front limbs, smaller black claws behind.

What every creature needs built:

- A body that matches its approved pictures from every side.
- A movement set that never holds still (the Statue excepted while lit): idle, patrol, turn, search, hunt, chase, reach, wake-up, three catches, and small life (breathing, twitches, ears, the swaying bulb).
- The Statue: seen moving only by silhouette, by strobe flash, or as a jump between slow camera frames. Lit, it is perfectly still.
- The Lamplighter: the neck leads. The mouth hangs open at rest (as in M47-A), and opens to the full scream only at the catch (as in C6).
- The Listener: floors, walls and ceilings, feet placed on the real surface. The ears turn toward a sound before the body does.

### The player

- Quest 3: left stick moves (light tilt is sneak 1.0 m/s, full tilt is walk 2.0 m/s, stick click runs 4.0 m/s), right stick turns smoothly (snap turn is an option), right stick click or a real crouch crouches. Right hand holds the flashlight. Left hand grabs, throws, opens doors and does the jobs. A button raises the tablet.
- Keyboard and mouse: WASD, mouse look, Shift runs, Ctrl sneaks, C crouches, F flashlight, Tab tablet, 1 to 9 cameras, E to use and hold for a job, click to grab and throw.
- Flashlight reach 14 m. Room lights hold 25 s on a tired breaker, then need 45 s.
- Tablet: nine cameras with a 100 degree lens, the clock, and the job sheet. Its glow can be seen by the Lamplighter at 14 m. Five rooms have no camera.

### Hiding, faults and noise

- 23 hiding spots in four kinds: shut in (12), soft cover (7), among the exhibits (2), crouch under (2). Getting in takes 1.2 s and makes a sound.
- 12 faults (J1 to J12 in `data/map.json`): breaker, ringing phone, climate alarm and mist, burst pipe, roller-door siren and beacon, motion-sensor strobe, chirping case, banging window, PA loop, fire panel, cameras out, running tap. Each changes the night until fixed. Each fix is done with one hand, so the flashlight stays in the other, and takes 2 to 8 s. Two are loud (the pipe and the roller door).
- 33 noise makers: 10 that shatter, 8 that clang, 11 that clatter, 2 lures, 2 that go off by themselves. Nine can be thrown.
- Warning music starts when a hunter is within 16 m. A sting plays when a hunt starts within 30 m. No fault ever covers the warning music.

### The catch

At 1.0 m the creature is in your face: it lunges to your head, the light catches it, it screams, and the picture cuts to black. Then the title screen. Each creature has three catches, built to the approved frames C1 to C9.

### The tuning panel

Hidden (a key on the keyboard, a held button pair in VR, or `?tune=1`). It shows the Round 15 knobs (wake times, music distance, speeds, hearing and sight) with the Easy, Balanced and Hard presets, and saves a log of the night that Brandon can send back.

## Look

### The bar, in Brandon's words

- "an awesome showcase video almost like a game trailer that should look incredible and be exciting" (Dec 9, 2026)
- An "old creepy museum" (Dec 9, 2026).
- The creatures "need to be way creepier and scarier", and each catch "super scary", "monsters in your face like screaming" (Dec 9 and 10, 2026).
- "an incredibly cinematic and horrifying showcase" (Dec 10, 2026)

Aim 9, minimum 7 (house rule 3). A 7 is at least as good as the weakest picture from work he has called done.

### Approved pictures

In `references/approved/`, hashes in `MANIFEST.sha256`. They are the look, and the build never edits them.

- The Statue: S22-A to S22-E. Catches C1, C2, C3 (C3 is his favourite).
- The Lamplighter: M47-A (his pick) and M47-B to M47-E with the mouth hanging open. Catches C4, C5, C6 (C6 is the full scream).
- The Listener: L7-A to L7-D. Catches C7, C8, C9.

Room pictures: `references/rooms/`, one per room, shown to him in Round 14. They set the direction. They were not approved one by one, so each room's first finished still goes to him beside its picture.

### What the look is

- Dark first. The flashlight, the moon and a few small lamps do all the lighting. Most of every frame is shadow, and nothing is evenly lit.
- Old and used: stone, dark oak, brass and old glass, with dust, wear, stains and finger marks. No clean, new surface anywhere.
- Air you can see: dust in the beam, moon shafts under the skylights, mist when the climate fault runs.
- Polished floors that carry the light, and glass that shows what is behind you.
- Never fully black. A low blue floor of light keeps every silhouette readable, so a creature in view can always be seen.
- Film finish: grain, soft glow on bright points, a little lens fall-off, one grade.

### What went wrong before, and is ruled out here

- Metal Cabin scored 6 of 10: even lighting and clean surfaces. Here no room ships with a flat fill light, and every large surface carries wear.
- Hand-built creature heads scored under 7 on other builds, while meshes generated from approved pictures worked. Creature bodies here are generated from the approved pictures, never modelled from simple shapes.
- Metal Cabin never ran on a real headset. Here the first playable goes to Brandon's Quest 3.

## Method

How the pictures and the game are made, and what happens when a method fails. Labels: MEASURED, STATED, UNKNOWN.

### Light

- Still light is baked: moonlight and the small lamps into one set of light maps, the switchable room lights into a second set that fades with the breaker. Baked in Blender (Cycles), headless.
- Moving light is live: the flashlight (a shadowed spot with a lens pattern, plus one soft bounce light where the beam lands), the Lamplighter's bulb, the strobe, the beacon, the monitors.
- Air: the beam and the moon shafts are drawn as real light in fog, in the Film setting by marching through the shadow map, in the Play setting as soft cones.
- Floors and glass: mirror reflections for the big polished floors and the restroom mirror, screen reflections elsewhere, room reflection maps baked per room.
- Film frames average many slightly shifted samples (pixel, lens, shutter, light position). That gives clean edges, soft shadows, depth of field and motion blur without a second renderer.

### Rooms

- Walls, floors, ceilings, doors, arches, panelling, mouldings, columns and skylights are generated from `data/map.json` by scripts in `pipeline/`, as detailed pieces, never as plain boxes. A room is rebuilt by one command when the map or a style changes.
- Surfaces use free scanned materials (stone, marble, oak, plaster, brass, concrete, lino, tile) with a wear layer on top: dust on what faces up, dirt in corners, scuffs at hand and foot height, stains under pipes and windows.
- Order of care follows the film: the six public rooms get the most, the back rooms stay plain but dirty and dark.

### Exhibits and furniture

- At most 30 one-off exhibit pieces, from open museum scans (see `kit/06-ASSETS.md`), reduced and re-baked for the web.
- Paintings are flat framed pictures from open collections.
- The 134 furniture pieces come from about 25 shared designs (cases, plinths, benches, crates, racks, lockers, desks, shelves, dust sheets, armour stands). Hard-surface designs are built by script in Blender. Anything that needs an organic or ornate shape is generated from a picture, or taken from a free library.
- Things that break (10 that shatter) are cut into pieces ahead of time and fall under real physics.

### Creatures

1. From the approved set, make clean front, side and back pictures of each creature in a neutral stance, on a plain ground, with every feature matching.
2. Generate the mesh and its surface from those pictures. First choice: Tripo, through Brandon's subscription. Second: an open picture-to-3D model on a cloud graphics card. Never modelled from simple shapes.
3. Clean up in Blender: scale to the stated height, fix the mouth, eyes, ears, bulb and stalk as separate parts, make a lighter copy for Play.
4. Rig by script: a skeleton per creature, with the long neck, the stalk and the ears as chains.
5. Movement is half authored poses and half computed: feet are placed on the real surface, the head leads and the body follows, chains swing with weight, and small life never stops. All of it is a pure function of game time, so the film can draw any frame alone.
6. Each creature is judged beside its approved pictures from the same angles, then in the dark, then in its three catches.

### The catch

A short directed sequence per catch frame: the lunge to the head, the light on the face, the scream pose from the approved frame, shake, then the cut to black. In VR the creature is placed on the head so it fills the view wherever the player looks.

### Fallbacks, in order

| If | Then |
|---|---|
| Tripo is not connected | Open picture-to-3D model on a cloud graphics card; then Brandon runs the three prepared picture sets in Tripo by hand |
| A generated creature is under 7 | New input pictures and a second generation; then a hand sculpt pass in Blender on the generated mesh, never from nothing |
| The look sample is under 7 after two changes of method | Path-traced stills on Brandon's PC for the film shots (speed UNKNOWN), keeping the live game as it is |
| Blender will not run here | Mesh tools in Python (trimesh, xatlas, pymeshlab) and light baked in the browser renderer |
| A free scan is too heavy or its licence is unclear | Drop it and take the next on the list; the cap is 30, not a quota |
| The Quest cannot hold the Play setting | Lower Play further (it has its own switches); the Film setting is never touched |
| Software rendering here is too slow for a look | A smaller still, then a cloud graphics card with Brandon's yes |

## Architecture

What every phase relies on. Inner workings are the builder's choice; a better structure is allowed if it keeps these rules and is logged.

### Stack

- three.js r187 on WebGL2, Vite, plain JavaScript modules. No game engine and no UI framework. WebGPU is not used: it is unproven on the Quest browser and in this workspace's recorder (UNKNOWN), while WebGL2 is MEASURED to run here in software.
- WebXR through three.js. An emulated Quest 3 (`iwer`) drives the VR path in automated tests.
- Rapier (deterministic physics) for thrown and broken things. The player and the creatures move on the Round 15 walking grid, not on physics.
- Web Audio for 3D sound, room echo and the layered warning music.
- Build-time tools in `pipeline/`: Blender 4.5 LTS headless, Python mesh tools, glTF Transform. Nothing under a GPL or AGPL licence ships to the browser (Blender only makes files).
- Playwright on the workspace's own Chromium for tests, stills and recording. ffmpeg for video and sound.
- Phase 0 pins every version in `package.json` and `kit/PROGRESS.md`.

### One game, three settings

| Setting | For | What changes |
|---|---|---|
| `quest` | Play, in the Quest 3 browser | Lighter creature and room copies, small textures, one live shadow, cone beams, one camera feed drawn at a time |
| `desktop` | Play, on a computer or a Quest wired to a PC | Full rooms, glow, grain, soft shadows, fog light |
| `film` | Recording only | Everything on, many samples per frame, 4K textures, mirror floors, depth of field, motion blur |

The rules, the map, the creatures' behaviour and the sound are identical in all three. Only the drawing changes. Settings live in `config/showcase.json`, `tiers`.

### The rules engine

- `src/sim/` is the Round 15 simulator turned into the game's own rules: the director (wakes, faults, turn-taking), the three creature brains, light, sound and sight. It has no drawing code and runs the same in the browser and in Node.
- It thinks four times a second on the walking grid, as in Round 15. Bodies, hands and the camera move smoothly between those steps.
- The player is an interface with two users: the real player, and the Round 15 scripted players (careless, average, careful).
- `npm run balance` plays 1,500 scripted nights through the game's own rules and prints the win rates beside the Round 15 numbers (4.7, 54.7 and 71.2 percent). A rules change that moves them is shown, never silent.
- Paths are searched when needed. The Round 15 all-pairs distance table is 130 MB (MEASURED) and is not shipped; `npm run nav` rebuilds it for tests.

### Determinism

A night is a pure function of its seed and the player's inputs. A film frame is a pure function of its frame number.

- No `Math.random`, `Date.now` or `performance.now` in anything that reaches a pixel or a rule. One seeded generator with a named stream per system.
- Fixed steps: rules at 4 a second, bodies and physics at 60 a second, drawing in between by blending.
- A take is a seed, an input track and a list of staged cues. Replaying a take gives the same night, so any frame can be drawn alone and in any order. `npm run determinism` proves it.
- Sound never changes a pixel.

### The frame interface and modes

`window.__game` with at least `ready`, `info()`, `setTier()`, `setFormat()`, `loadTake()`, `renderFrame(n)`, `film()`, `filmState(n)`, `night()` (the rules state, for tests).

Modes by `?mode=`: `live` (what a player uses), `capture` (draws only when asked; every helper and the final render), `autopilot` (plays the film for a look), `probe` (frame rate on a real graphics card or headset, ending in text Brandon can copy), `bot` (a scripted player in the real 3D game, for tests and for finding film takes).

### Folders

```
config/            showcase.json (every number and name), rules.json (the night)
data/              map.json, nav.json, small tables
src/sim/           the rules engine                         (build)
src/game/          player, hands, tablet, jobs, hiding, doors, physics, flow   (build)
src/creatures/     bodies, rigs, movement, catches          (build: behaviour; quality: surface)
src/world/         rooms, materials, light, air, effects    (quality)
src/core/          renderer, settings, seeded random, time, post   (quality: look settings)
src/audio/         3D sound, echo, music layers
src/film/          takes, cameras, the cut
src/capture/       the frame interface
pipeline/          Blender and mesh scripts, light baking, picture-to-3D
tools/             helper commands (clock, still, sheet, balance, gate, status ...)
public/            what ships
references/        approved/ (never edited), rooms/, drafts/
kit/               this kit, PROGRESS.md, CLOCK.json, FAULTS.md, shared/
out/  deliver/     kept stills and clips; files for Brandon
```

### Hosting

- While building: a Perplexity-hosted preview from `dist/`, updated at each phase gate.
- The Quest browser needs a public https address with no sign-in. That is asked of Brandon at Phase 2 and nothing public is created before he says yes.
- `npm run build` on a clean clone makes the whole static site: relative paths, no server, no outside calls, no saved browser data.
- No file over 50 MB in git. Large films stay out of git until the final handoff.

### Helper commands

`build`, `clock`, `status`, `still`, `sheet`, `compare`, `seq`, `balance`, `nav`, `determinism`, `xrtest`, `gate`, `budget`, `film`, `render:local`, `review`. Long ones run detached in resumable chunks with a log, and check free disk first.

## Assets

Every file the build did not make is listed in `ASSETS.md` at the repo root, with its source, licence and date, before it is used. Allowed: public domain, CC0, or a licence that clearly permits use in a published video and on a public site. If unclear, it is not used. Nothing from a game, a film or a paid pack.

### Sources checked from this workspace on Dec 10, 2026

| Source | For | Licence | Reachable here |
|---|---|---|---|
| [Poly Haven](https://polyhaven.com/license) | Materials, some furniture and props, sky | CC0 | MEASURED yes |
| [ambientCG](https://ambientcg.com) | Materials | CC0 | MEASURED yes |
| [Smithsonian Open Access](https://www.si.edu/openaccess/faq) | Exhibit scans | CC0 | MEASURED yes |
| [The Met 3D scans](https://www.metmuseum.org/press-releases/3-d-models-announcement-2026) | Exhibit scans, paintings | Open Access | UNKNOWN (the address tried answered 410) |
| [SMK Open](https://www.smk.dk/en/article/about-smk-open/) | Sculpture scans | Public domain | UNKNOWN (no answer when tried) |
| Tripo, through Brandon's subscription | Creature meshes, ornate props | His account | Not connected |
| ElevenLabs | Sound effects, creature voices, music | His account | Saved key present; budget not given |

### Caps

- One-off exhibit pieces: 30 at most.
- Shared furniture designs: about 25, covering the 134 pieces.
- Materials: about 20.
- Play setting download: measured at Phase 2, then given a limit in the config.

### Recipes

Every generated or built asset has its recipe beside it: the tool and version, the inputs, the exact prompt or command, and for paid tools the credits it used.

### Paid tools and ledgers

- ElevenLabs: zero calls until Brandon gives this project a number (house rule 17). Ledger in `kit/PROGRESS.md`, Sound.
- Tripo: every job is logged with its credits in `kit/PROGRESS.md`. No job before he connects it or says how he wants it done.
- Generated pictures (reference rounds): logged per call in the round's log.

## Sound

Sound is half the game here: the Listener hears you, and you hear all three before you see them. A model cannot hear, so every claim about how it sounds is UNKNOWN until Brandon listens.

### How it works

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

### The cue list, first takes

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

### The budget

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

### Until then

Every cue has a stand-in made in code (filtered noise, tones, simple hits), so the rules that depend on sound are playable and testable from Phase 2. Stand-ins are listed as stand-ins and never ship.

### Order of spending

Ambient beds, then key events (faults, breaks, stings), then creature voices and screams, then music, then second takes of failures. One take of everything before any retake. Every call is logged before the next one.

## The film

A game trailer of about 90 seconds, recorded frame by frame from the real game in the Film setting. Every shot is the game's own rooms, creatures, light and rules; the player's path and the creatures' starting points are staged per shot, the way any game trailer is.

### The eleven moments (from `data/map.json`)

| | Moment | Where | Who |
|---|---|---|---|
| T1 | First sighting: a tall figure in the lobby that was not there a minute ago | Security office | The Statue |
| T2 | The strobe: every flash, it is closer down the avenue of armour | Armour hall | The Statue |
| T3 | Hold still: among the stuffed wolves while it looks along the row | Great Hall | The Statue |
| T4 | Head first: from inside the locker, the lamp enters on its long neck | Staff room | The Lamplighter |
| T5 | The empty crate: an amber glow moves behind the van | Loading dock | The Lamplighter |
| T6 | Overhead: it runs the corridor ceiling above you | Service corridor | The Listener |
| T7 | The shatter: the amphora breaks and two huge ears turn | Antiquities | The Listener |
| T8 | The lattice: the lamp sweeps past, stops, and comes back | Paintings | The Lamplighter |
| T9 | Between two: running from one straight toward another | Service corridor | Listener and Lamplighter |
| T10 | The mirror: something stands in the doorway behind you | Restrooms | The Statue |
| T11 | Six o'clock: the chain drops and grey light comes in | Lobby | |

### Shape

1. Cold open: black, a clock strikes twelve, the flashlight clicks on in the Security office, nine camera views on the tablet.
2. The place: slow moves through the Great Hall from the balcony, the Armour hall, the Paintings.
3. The first sighting (T1).
4. The rules, shown and never told: T2, T5, T4, T7, T6.
5. It all goes wrong: running, hiding, water, the breaker, T9, T8, T10, in faster and faster cuts.
6. Three catches in the face (C3, C6, C9), black on the loudest.
7. The title. T11 as the last breath, or a final scare. Decided at the cut.

### Cameras

- The player's eyes, steadied, with the hands in frame.
- Film cameras the game does not have: the balcony, low floor shots, a slow push through a doorway.
- The security cameras themselves, full screen: slow frames, grain and a clock. On them the Statue is seen to have moved between frames.

### How it is recorded

- A take is a seed, an input track and staged cues, so it replays exactly. `capture` mode draws one frame at a time; nothing is screen-recorded.
- Previews are made here at low resolution. The final is rendered on Brandon's gaming PC with the 4K Recorder, from a fresh clone: one test still first, then the whole film, resumable.
- Frame rate and the final resolution are set at the Phase 7 review (house rule 8). The cut is not rendered in full before he has seen the preview.
- Music: if Brandon supplies a track, the cut is timed to it. If not, the score is made inside the sound budget.

### What ships

With Prompt and Without Prompt (house rule 13), the portfolio looping video and screenshot (rule 14), and the public review page in the museum's own look, with the film at the top.

## Build order

Work the phases in order. A phase ends when its gate is met with evidence, then: mark it done in `kit/PROGRESS.md`, commit, push, deliver the status, start the next. A status or a question is never a pause (house rule 7). Build work has no hour cap; the only clock is the quality clock.

Sound work slots in whenever the budget arrives and never holds a gate. With helpers allowed, the look work (Phases 1 and 3) and the game work (Phases 2 and 5) run side by side.

### Phase 0 · Ground truth

Repo and kit pushed. Shared rules copied. The quality clock. The scaffold: config, seeded random, fixed steps, the frame interface and `capture` mode. Blender installed. Workspace measured: frame time per setting on a test room, largest picture, disk. The wake-up set.

Brandon receives: this plan and the first status. Gate: a push succeeded; records written. Review stop: no.

### Phase 1 · The look sample

One room finished to the Film setting: the Sculpture court. It holds most of what the project shares: stone, oak, brass, old glass, scanned sculpture, a moon shaft, dust in the beam, deep shadow, and the Statue's plinth. One still, the same view in the Play setting, and a six second clip of the flashlight sweeping the room.

Brandon receives: the still beside the room picture, and the clip. Gate: 7 or more, by his word or by the builder's score beside the approved picture; "Look lock" written in `kit/PROGRESS.md` with the recipes later rooms use. Review stop: no. The other rooms' final surfaces wait for this gate; Phase 2 does not.

### Phase 2 · The grey-box night

The whole game from title screen to dawn on stand-ins: plain rooms at true size, simple creature stand-ins running the full rules, tablet and nine cameras, twelve faults, 23 hiding spots, 33 noise makers, catch, win, lose, the tuning panel, stand-in sound made in code. Keyboard and mouse, and VR. `npm run balance` matches Round 15.

Brandon receives: the live address, three screenshots, and how to open it on the Quest. Gate: a scripted player finishes a night in the real 3D game; the VR test passes; balance within 5 points. Review stop: no, but this is where he is asked to walk it in the headset.

### Phase 3 · The museum

The other 13 rooms to the look, in film order: Great Hall, Armour hall, Antiquities, Paintings, Lobby, Service corridor, Security office, Restrooms, Staff room, Loading dock, Storage, Workshop, Plant room. Exhibits, furniture, hiding spots, the twelve fault set-pieces, baked light, reflections, wear.

Brandon receives: each room's still beside its room picture as it lands, and the live address updated. Gate: every room built with no stand-in; each scored. Review stop: no.

### Phase 4 · The three creatures

One at a time: the Statue, then the Lamplighter, then the Listener. For each: mesh from the approved pictures, rig, surface, the full movement set, behaviour wired to the rules, three catches, sound cues, then a played night and a balance run.

Brandon receives, per creature: one sheet from the approved angles, two stills in the game, the three catches beside their approved frames, and the live address. Gate: no stand-in left; each creature and each catch scored. Review stop: no. Creature meshes need Tripo or the fallback in `kit/03-METHOD.md`.

### Phase 5 · Hands, jobs and the finished game

Final hands, flashlight and tablet; the twelve fixes as real hand actions; hiding by hand; doors; throwing and breaking; the title, win and lose screens; settings and comfort options; the Play settings measured on the Quest. Then the game freezes.

Brandon receives: the live address and a short capture of a full night. Gate: QA sections 1 to 4; freeze logged. Review stop: no.

### Phase 6 · Sound

Needs Brandon's ElevenLabs number. Order: ambient beds, key events, creature voices and catch screams, music layers, then second takes of failures only. Until then every cue has a stand-in made in code, so the game is always playable with sound.

Brandon receives: short audio clips to judge, since a model cannot hear. Gate: every cue has a kept take or is listed as missing; ledger complete. Never holds another gate.

### Phase 7 · The film

Takes staged in the real game for the eleven moments, cameras, the cut, the mix, then a low-resolution preview of the whole film with sound.

Brandon receives: the preview film and the review page. Gate: preview delivered. Review stop: yes. He approves the cut and answers the resolution question (house rule 8).

### Phase 8 · Quality finish and delivery

Quality work on the frozen film with the hours left. Fine detail checked at the delivery resolution. The render handoff for his gaming PC (`--test`, then `--go`). With Prompt and Without Prompt. The portfolio package. The public review page, opened signed out. The QA gauntlet. `BUILD COMPLETE`.

Brandon receives: the two cuts, the portfolio files, the review page and the live address. Gate: final scores from the frozen build; gauntlet evidence; signed-out check. Review stop: no.

## Quality bar

The rules are in `kit/shared/quality-bar.md` and are not restated. This page adds what is specific to Horror VR Game.

### Units that get a score

- 14 rooms, each from two fixed views: one flashlight view at eye height, one wide view (for the Great Hall, from the balcony).
- 3 creatures, each from the angles of its approved set, once in a plain light and once in the dark it will be seen in.
- 9 catches, each beside its approved frame.
- The tablet, the hands, the title screen.
- The film: each shot, then the whole film in motion.

The project's score is the lowest of these (rule 3).

### How a score is made here

- The comparison sets the house method needs (`anchors/`) are not in `studio-workflow` (MEASURED Dec 10, 2026: no such folder). Until they are supplied, a score is the builder's own, made beside the approved picture, and is labelled that way in every status. Rule 35 still applies: a stand-in holds a unit at 4 or less, an open severe fault at 6 or less.
- Brandon's eye beats any score (house rule 3c). When he says a unit looks good, its picture is final.
- Fresh reviewers (rules 30 and 41) are separate helper agents. They are used once Brandon allows helpers; until then this is listed as not done, never faked.

### Faults to check by name before a first score

Even lighting. Clean or new-looking surfaces. Flat or plastic material. A creature feature that differs from its approved pictures (the Lamplighter's mouth above all). A creature holding still when it should not. Feet sliding. Parts passing through each other. A catch that is not in the face. An enemy that cannot be seen while in view. Flicker or popping in the fog light. Blurry texture where the flashlight lands.

### Fun and balance checks

Run by `npm run balance` and `npm run gate` on every rules change:

- Scripted win rates stay within 5 points of Round 15: careless 4.7, average 54.7, careful 71.2 percent.
- No creature wakes within 20 m of the player. No catch inside 2 s of a wake.
- Every night's three faults can be reached and fixed, with an open hiding spot on the way.
- The warning music always plays before a catch that comes from out of view.
- Hiding all night never wins.

Only Brandon in the headset can settle these, so they stay UNKNOWN until he plays: walking and running comfort, whether the scale feels right, whether 1.2 s to hide works by hand, whether the music reads as distance, and how the quiet 45 percent of the night feels. The tuning panel lets him change each one on the spot.

### VR checks

`npm run xrtest` drives an emulated Quest 3 through a short night: move, turn, crouch, flashlight, tablet, a job, a hide, a throw, a catch. It proves the path works. It does not prove comfort.

## QA gauntlet

Each line passes with evidence (a log, a still, a measured number) or is reported as failed. Run once in full at Phase 8, and by section at the phase named.

### 1 · The night (Phase 2 on)

1. Title, start, play, caught, title. Title, start, play, dawn with three fixed, the doors unchain, title. Dawn with a fault broken ends as a loss.
2. Ten seeded nights give different faults, wake orders and open hiding spots.
3. `npm run balance` within 5 points of Round 15 for all three scripted players.
4. No wake within 20 m. No catch within 2 s of a wake. Warning music before every catch from out of view.
5. `npm run determinism`: the same seed and inputs give the same night, twice, and frame B after frame A equals frame B alone.

### 2 · Every thing in the map (Phase 3 on)

6. All 23 hiding spots can be entered and left, and hide the player by the rules. The 7 shut ones each night are visibly shut.
7. All 12 faults break, show, change the night as written, and can be fixed with one hand.
8. All 33 noise makers make their noise, and the Listener answers it. The 9 throwables can be thrown.
9. All 9 cameras show their rooms. The cameras-out fault blanks them.
10. All 16 light switches work on the tired breaker (25 s on, 45 s rest).
11. The player cannot leave the building, fall through a floor, or get stuck on furniture: a scripted walker covers every room.

### 3 · The creatures (Phase 4 on)

12. Each matches its approved set from the same angles; the Lamplighter's mouth hangs open at rest and screams only at the catch.
13. None holds still (the Statue excepted while lit). The Statue never moves while any light is on it, moonlight included.
14. The Listener takes the player only within 2.5 s of a sound.
15. All nine catches are in the face, with the scream, then black, then the title screen.
16. A creature in view can always be seen.

### 4 · Playing it (Phase 5)

17. Keyboard and mouse: a full night by hand.
18. Emulated Quest 3: `npm run xrtest` passes.
19. Brandon's Quest 3: his own report on comfort, scale, speed, hiding by hand and the music. UNKNOWN until he plays.
20. Frame rate measured in each setting on real hardware with `?mode=probe`.
21. Clean clone, `npm run build`, the site opens from the live address with no outside calls.

### 5 · The film (Phases 7 and 8)

22. Frame count equals length times rate. No gap or overlap in the cut. Picture and sound in step.
23. Fine detail checked at the delivery resolution before the full render.
24. With Prompt and Without Prompt named by house rule 13; no two exported files share a name.
25. The public review page opens signed out and the film plays.
26. Every outside file is in `ASSETS.md` with a licence. Every ElevenLabs and Tripo call is in the ledger.

## Audit

The plan was checked five ways on Dec 10, 2026: is it fun, is it fair, will it film well, can it be built here, and what could slow or stop the build. Every line is labelled MEASURED (tested here, that day), STATED (someone else's claim) or UNKNOWN.

### Fun and balance

| Check | Result |
|---|---|
| The rules engine copied into this repo gives Round 15's numbers | MEASURED: 1,500 scripted nights each. Careless 4.7 percent wins, average 54.7, careful 71.2. Identical to Round 15. 41 s to run |
| How long a careless player lasts | MEASURED, 600 scripted nights: caught in 570. Half are caught by 5:13; one in ten by 1:12; 131 nights end inside the first two minutes |
| How long an average player lasts | MEASURED, 600 scripted nights: caught in 257. Half of those by 7:58; 21 nights end inside two minutes |
| How soon something happens | MEASURED: the first meeting with a creature comes at about one minute in both groups |
| Variety | MEASURED from the map: 3 faults of 12, 16 open hiding spots of 23, six wake orders, and each creature's path changes with the faults |
| What scripted players cannot tell us | UNKNOWN until Brandon plays: comfort while running, whether rooms feel the right size, whether 1.2 s to hide is fair by hand, whether the music reads as distance, whether the quiet stretches feel tense or empty |

What the audit changed:

1. Early deaths. 22 percent of careless nights ending inside two minutes is harsh for a first night. The Balanced numbers stay as approved, and the tuning panel gets one switch, "first night", that holds the second and third wake back by a minute. Off by default. Brandon decides after playing.
2. Dawn with a fault still broken is a loss in the rules ("jobs left broken"). That ending did not exist in the design, so it is added to the lose screen.
3. Throwing things and lures were in the design but never in the simulator. They are added to the rules in Phase 2 and the balance run is repeated. If wins move more than 5 points, the lure is weakened, never the creatures.
4. The fuse job (J4) was written for two hands. Round 15 made every job one-handed so the flashlight stays up. One-handed it is.
5. The Statue's catch cannot break its own rule. It never moves while lit, so its catch plays as the light failing: the beam gutters, and in the dark between flickers it arrives.
6. The Listener on walls and ceilings is how it looks. Its rules run on the floor map, so what the simulator measured still holds.

### The film

| Check | Result |
|---|---|
| Every film moment has what it needs in the map | MEASURED: T1 office window onto the lobby; T2 the armour avenue; T3 the wolf diorama hiding spot; T4 the staff locker; T5 the van and the tallest crate; T6 the corridor; T7 the amphora on its stand; T8 the confessional; T9 the corridor; T10 the sinks and mirrors and the middle stall; T11 the chained front doors |
| The film can be staged without faking | A take is a seed, an input track and staged starting points. The rooms, creatures, light and rules are the game's own |
| The strongest shots are the hardest to build | The Lamplighter's neck entering a room and the Listener overhead depend on the creature rigs. They are built first inside Phase 4 so a weak result shows early |
| Risk carried from an earlier build | Metal Cabin scored 6 of 10 for even light and clean surfaces. Phase 1 exists to beat that in one room before thirteen more are built |

### Can it be built here

| Check | Result |
|---|---|
| This workspace | MEASURED: 2 processor cores, 7 GB memory, 9.9 GB free disk, no graphics card |
| 3D in the test browser | MEASURED: WebGL2 works by software, largest texture 8,192, floating-point targets yes. Slow, but exact, which is all frame-by-frame recording needs |
| Libraries | MEASURED on the package registry: three 0.187.0, iwer 2.9.2 (Quest emulation), three-mesh-bvh 0.10.1, Rapier 0.21.0, Vite 8.4.2 |
| Blender | MEASURED: version 4.5.3 downloads from two mirrors (377 MB). The main site refuses this workspace |
| Free scanned sculpture, furniture and surfaces | MEASURED reachable: Poly Haven, the Smithsonian's 3D collection, ambientCG. Two other museum sources did not answer and are not planned on |
| The walking map | MEASURED: 8,069 points. The table of every distance between them is 130 MB and cannot ship, so the game finds paths as it needs them and keeps the recent ones. A test compares its answers with the table |
| The simulator thinks four times a second on a grid | The 3D game keeps that for decisions and moves bodies smoothly in between. `npm run balance` guards the result |
| Camera feeds | The film and the desktop draw all nine. The Quest draws one at a time |
| Saved settings | Perplexity hosting blocks saved browser data, so settings live in the address |
| Mouse capture and VR inside the hosted preview | UNKNOWN until Phase 2. If blocked, the page is opened on its own address |
| Frame rate on a real Quest 3 | UNKNOWN until Brandon's test. The Play setting is built to be turned down without touching the Film setting |

### What could slow or stop the build

| Risk | What happens | Waiting on |
|---|---|---|
| Creature meshes | Hand-built organic creatures scored under 7 on earlier builds; meshes generated from pictures worked. Tripo Studio connects with one sign-in and no key ([Tripo's MCP guide](https://www.tripo3d.ai/product-doc/studio/mcp/mcp-guide), STATED). Without it: an open picture-to-3D model on the cloud graphics card. Stand-ins run the game until then, so nothing stops before Phase 4 | Brandon: connect Tripo, or say use the fallback |
| No graphics card here | Stills and clips are judged small and few, and light is baked offline. If a bake proves too slow here, the cloud graphics card is asked for by name. The final film renders on Brandon's PC | Nothing now |
| Sound budget | Stand-in sound made in code keeps the game playable and the rules testable | Brandon: a credit number |
| Quest testing | The emulated Quest proves the path works. Comfort and frame rate need the real headset and a public address | Brandon, at Phase 2 |
| Working alone | His rules ask for a build team and a quality team with fresh reviewers. Helpers are off until he allows them; alone, the look and the game are built one after the other | Brandon: allow helpers or not |
| Memory cuts and long gaps | `kit/PROGRESS.md` is the memory, pushed with every step. A wake-up restarts the work every 15 minutes | Nothing |
| Small disk and memory | One heavy job at a time, free disk checked before each, large files kept out of git | Nothing |
| Scores without the house comparison sets | `studio-workflow` has no `anchors/` folder, so scores are the builder's beside the approved pictures, and Brandon's eye decides | Nothing |
| The quality clock | Picked: 36 hours (Brandon, Dec 10, 2026). It starts when the first unit has no stand-in left. Build work is not limited by it | Nothing |

Nothing in this list stops Phases 0 to 3.
