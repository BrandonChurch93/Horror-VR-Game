# The sounds of a step

For whoever makes the sound (`src/audio/`). Four times a second the rules take one step, and the game then gives a plain list of
everything that step sounded like. The sound code plays the list; it never reads the rules itself and never decides anything.

State of this page: the list was fixed Dec 11, 2026, and the code that gives it (`src/game/session.js`, function `soundsOf`)
came with bundle `night-03`. Bundle `night-05` added `hour`, `heartbeat`, `breath`, `cloth` and `catch hit` (R17), the screen
hook `game.onScreen` for the title music (R17), and `doors.shut` in the state (R18). MEASURED there in a real night in the browser: music, steps, creature, wake, fault, fault starts,
sting, fixing, hunt starts and scream were all given. The sound code hooks in at the marked place in `src/main.js`
(`==== HOOKS ====`): one import and `attachSound(game)`.

## Where the list is

- `game.onSounds(fn)`: `fn(sounds, told, session)` is called after every step of the rules, in every night. This is the way in.
  `game` is made in `src/main.js` in live and bot mode only; capture frames have no game and no sound.
- `game.onScreen(fn)`: `fn(phase)` is called at every change of screen (`title`, `night`, `caught`, `dawn`), and once when it is
  added, with the screen that is up then. The title music starts at `title` and stops at `night`. It is a hook of its own and
  not an entry in the list because no step of the rules is taken at the title, and a list given between steps would be played
  as a step. `window.__game.onScreen(fn)` is the same hook from a test.
- `window.__game.night().sounds`: the same list for the last step, for tests. `window.__game.onSounds(fn)` is the same hook from a test.
- The listener (the player's head), 60 times a second: `session.body.state` gives `x`, `z` (map metres), `eye` (height, m),
  `yaw` and `pitch` (radians; yaw 0 looks along -z, left is positive). Forward on the floor is `(-sin yaw, -cos yaw)`.
- Places are map metres: `x` runs east, `z` runs south (the map's `y`). The floor is at height 0.
- A step is 0.25 s. An entry marked "every step" is repeated while the thing lasts: start a loop when it first appears, keep it
  while it keeps appearing, stop it when a step comes without it. An entry marked "once" appears in one step only.
- Nothing in the list is random and nothing reads the clock on the wall: the same seed and the same inputs give the same lists.

## The list

Each entry is `{ what, ... }`.

| what | when | fields | what a listener needs to place it |
|---|---|---|---|
| `music` | every step | `near`: a list of `{ who, far, within }`, one for each creature near enough for the warning music | Not placed: music. `far` is its walking distance (m), `within` the distance the music starts at (16 m as shipped). An empty list is silence. Nearer is more. |
| `sting` | once | `who` | Not placed. One of the three has started to hunt you. |
| `creature` | every step, one for each creature awake | `who` (`statue`, `lamp`, `listener`), `mode` (`patrol`, `goto`, `search`, `hunt`, `chase`, `open`, `snuff`), `still`, `x`, `z`, `far` | At `x`, `z`. `far` is the straight distance (m). `still` is true for the Statue while a light is on it: it makes no sound of moving then. The hunting modes are `goto`, `search`, `hunt`, `chase`, `open`; `snuff` is the Lamplighter going to put a room light out. |
| `wake` | once | `who`, `x`, `z` | At `x`, `z`. |
| `hunt starts`, `hunt ends` | once | `who` | At that creature's place (its `creature` entry in the same step). |
| `scream` | once, the last step of a night that ends in a catch | `who` | In the face. The picture then goes black. |
| `catch hit` | once, in the same step as `scream` | `who`, `after` (seconds) | In the face. Play it `after` seconds after the step: that is when the creature reaches the face (0.4 s for the Lamplighter and the Listener, 0.82 s for the Statue, which comes in the dark between flickers, as shipped). No step of the rules is taken after a catch, so it is given ahead of its time. |
| `hour` | once, at 1, 2, 3, 4 and 5 AM on the night's clock | `hour` (1 to 5) | Not placed: the hour chime. 6 AM is `dawn`. An hour is 120 s as shipped. |
| `heartbeat` | every step a creature is within the warning music's distance, or a hunt of you is on, or you are in a hiding spot | `near` (0 to 1), `hunted`, `hunter`, `hiding` | At the listener. `near` is how near the nearest creature inside the music's distance is (1 is on you, 0 is none inside). `hunted` is true from `hunt starts` to `hunt ends` of any creature; `hunter` is then the walking distance (m) to the nearest one hunting you, and null otherwise. `hiding` is true in a hiding spot. |
| `breath` | every step a hunt of you is on or you are in a hiding spot | `how` (`held`: in a hiding spot; `fast`: hunted and not hidden) | At the listener. |
| `cloth` | once | `why` (`crouch`, `stand`, `hide`, `out`) | At the listener. `hide` and `out` come in the same step as `in hiding` and `out of hiding`. |
| `steps` | every step the player's feet moved | `pace` (`sneak`, `walk`, `run`), `x`, `z`, `wet`, optional `muffled` | At the listener's feet. `wet` is true on a flooded floor. `muffled` selects a quieter, soft landing on the Great Hall carpet at the usual stride. A knock is still a separate sound. |
| `fixing` | every step a fault is worked on. A `loud` fault: the step it is fixed in too (R71). A quiet fault: not in the step it is fixed in, which gives `fault fixed` alone | `job` (`J1` to `J12`, never empty), `loud`, `x`, `z` | At the hands. `loud` jobs are the ones the Listener hears from far off (`loud` in `data/map.json`, `jobs`: J4 and J5 as shipped). So a quiet fault of N steps of work gives N - 1 `fixing` and then `fault fixed` in step N (J2, 4 s: 15; J10, 5 s: 19), and a loud one gives N, the last in the same step as `fault fixed` (J4 and J5, 6 s: 24). No `fixing` in a step the hand is off the fault (the count holds), and none for a fault that is fixed already, though use is still held. |
| `fault` | every step, one for each fault broken now | `job`, `x`, `z` | At `x`, `z`: the fault's own sound (what each is, is `what` in `data/map.json`, `jobs`). |
| `fault starts`, `fault fixed` | once | `job`, `x`, `z` | At `x`, `z`. |
| `light on` | once | `room` | The room's switch (`data/map.json`, `switches`), and the room's hum from then on (read which rooms are lit from `night().lit`). |
| `light off` | once | `room` | Switched off by hand. |
| `breaker pops` | once | `room` | The room light went out by itself after its 25 s. |
| `dead switch` | once | `room`, `why` (`breaker`: the breaker is out; `resting`: it popped and has not cooled) | A click at the switch and no light. |
| `light put out` | once | `room`, `who` | The Lamplighter put the room's light out. |
| `knocked` | once | `thing` (`N1` to `N33`), `kind` (`shatter`, `clang`, `clatter`, `auto`), `name`, `x`, `z` | At `x`, `z`. The body knocked it. |
| `landed` | once | `thing`, `kind`, `name`, `x`, `z` | At `x`, `z`: where a thrown thing came down. |
| `lure starts` | once | `thing`, `name`, `seconds`, `x`, `z` | At `x`, `z`: the radio (15 s) or the desk bell (one ring). |
| `lure` | every step a lure sounds | `x`, `z` | At `x`, `z`. |
| `fire door bangs` | once | `door` (`D1` and so on), `x`, `z` | At `x`, `z`. Only while the fire doors fault is on. |
| `in hiding` | once | `spot` (`H1` to `H23`), `noisy` | At the listener. `noisy` spots make a noise getting in. |
| `out of hiding` | once | | At the listener. |
| `dawn` | once, the last step of a night that reaches 6 AM | `chain`: true if the chain drops (a win), false if a fault was left broken | At the front doors (the middle of the lobby's south wall). |
| `doors unchain` | once | | Only in a rules setting that is not shipped (`exit`); listed so it is not a surprise. |

## What is not in the list

- The flashlight's and the tablet's clicks: read `night().player.flashlight` and `night().player.tablet` and sound the change.
- Room tone, and the building's standing effects while a fault lasts: `night().effects` (`dark`, `haze`, `camerasOut`, `pa`,
  `mask`, `strobe`, `fireDoors`, `water`: the flooded rooms).
- Which doors are shut: `night().doors.shut`, a list of door codes (`data/map.json`, `doors`). The rules have no door a hand
  opens or shuts: every door stands open all night, but the corridor's eight fire doors (D1 to D5, D10 to D12), which are shut
  for as long as the fire panel fault (J10) lasts. So the list is those eight while `effects.fireDoors` is true and empty
  otherwise. A hiding spot's own door (a locker, a cupboard) is in `night().hides.shut`, and is not a door of the building.
- The title screen and the black after a catch: `window.__game.night().phase` is `title`, `night`, `caught` or `dawn`.
