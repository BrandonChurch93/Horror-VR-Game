# 13 · Audit

The plan was checked five ways on Dec 10, 2026: is it fun, is it fair, will it film well, can it be built here, and what could slow or stop the build. Every line is labelled MEASURED (tested here, that day), STATED (someone else's claim) or UNKNOWN.

## Fun and balance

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

## The film

| Check | Result |
|---|---|
| Every film moment has what it needs in the map | MEASURED: T1 office window onto the lobby; T2 the armour avenue; T3 the wolf diorama hiding spot; T4 the staff locker; T5 the van and the tallest crate; T6 the corridor; T7 the amphora on its stand; T8 the confessional; T9 the corridor; T10 the sinks and mirrors and the middle stall; T11 the chained front doors |
| The film can be staged without faking | A take is a seed, an input track and staged starting points. The rooms, creatures, light and rules are the game's own |
| The strongest shots are the hardest to build | The Lamplighter's neck entering a room and the Listener overhead depend on the creature rigs. They are built first inside Phase 4 so a weak result shows early |
| Risk carried from an earlier build | Metal Cabin scored 6 of 10 for even light and clean surfaces. Phase 1 exists to beat that in one room before thirteen more are built |

## Can it be built here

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

## What could slow or stop the build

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
