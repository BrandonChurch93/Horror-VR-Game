# 02 · Subject

Every number here is read from `config/rules.json` (the Round 15 Balanced setting) or `data/map.json` (the Round 14 map). Those files win over this page.

## The night

- Length: 12 minutes for midnight to 6 AM. Two minutes is one hour on the clocks.
- You start at the desk in the Security office with the flashlight, the tablet and tonight's job sheet.
- The three creatures wake at 0:30, 4:30 and 8:30 in a shuffled order. None wakes within 20 m of you.
- Three of the twelve faults break during the night, each in a wing not yet used and at least a 25 m walk away.
- Win: 6 AM with all three fixed. The chain drops from the front doors. Lose: caught, or 6 AM with a fault still broken. Both end at the title screen with a short line on how the night went.
- Replay: which three faults, the wake order, which 16 of the 23 hiding spots are open, and the creatures' routes change with the night's seed.

## The building

One floor, 60 by 40 m, with a look-only balcony round the Great Hall for film angles. 14 rooms, 23 doors, 134 pieces of furniture, 8 openings that let moonlight in, 16 light switches.

| Wing | Rooms |
|---|---|
| Back | Loading dock, Storage, Workshop, Staff room, Plant room, Service corridor (60 by 3 m) |
| West | Armour hall, Sculpture court |
| Centre | Great Hall (26 by 17 m, 12 m ceiling, glass roof) |
| East | Antiquities, Paintings |
| Front | Lobby, Security office, Restrooms |

## The three creatures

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

### Fixed features, read from the approved pictures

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

## The player

- Quest 3: left stick moves (light tilt is sneak 1.0 m/s, full tilt is walk 2.0 m/s, stick click runs 4.0 m/s), right stick turns smoothly (snap turn is an option), right stick click or a real crouch crouches. Right hand holds the flashlight. Left hand grabs, throws, opens doors and does the jobs. A button raises the tablet.
- Keyboard and mouse: WASD, mouse look, Shift runs, Ctrl sneaks, C crouches, F flashlight, Tab tablet, 1 to 9 cameras, E to use and hold for a job, click to grab and throw.
- Flashlight reach 14 m. Room lights hold 25 s on a tired breaker, then need 45 s.
- Tablet: nine cameras with a 100 degree lens, the clock, and the job sheet. Its glow can be seen by the Lamplighter at 14 m. Five rooms have no camera.

## Hiding, faults and noise

- 23 hiding spots in four kinds: shut in (12), soft cover (7), among the exhibits (2), crouch under (2). Getting in takes 1.2 s and makes a sound.
- 12 faults (J1 to J12 in `data/map.json`): breaker, ringing phone, climate alarm and mist, burst pipe, roller-door siren and beacon, motion-sensor strobe, chirping case, banging window, PA loop, fire panel, cameras out, running tap. Each changes the night until fixed. Each fix is done with one hand, so the flashlight stays in the other, and takes 2 to 8 s. Two are loud (the pipe and the roller door).
- 33 noise makers: 10 that shatter, 8 that clang, 11 that clatter, 2 lures, 2 that go off by themselves. Nine can be thrown.
- Warning music starts when a hunter is within 16 m. A sting plays when a hunt starts within 30 m. No fault ever covers the warning music.

## The catch

At 1.0 m the creature is in your face: it lunges to your head, the light catches it, it screams, and the picture cuts to black. Then the title screen. Each creature has three catches, built to the approved frames C1 to C9.

## The tuning panel

Hidden (a key on the keyboard, a held button pair in VR, or `?tune=1`). It shows the Round 15 knobs (wake times, music distance, speeds, hearing and sight) with the Easy, Balanced and Hard presets, and saves a log of the night that Brandon can send back.
