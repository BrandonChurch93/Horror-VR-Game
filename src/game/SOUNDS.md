# The sounds of a step

For whoever makes the sound (`src/audio/`). Four times a second the rules take one step, and the game then gives a plain list of
everything that step sounded like. The sound code plays the list; it never reads the rules itself and never decides anything.

State of this page: the list was fixed Dec 11, 2026, and the code that gives it (`src/game/session.js`, function `soundsOf`)
came with bundle `night-03`. MEASURED there in a real night in the browser: music, steps, creature, wake, fault, fault starts,
sting, fixing, hunt starts and scream were all given. The sound code hooks in at the marked place in `src/main.js`
(`==== HOOKS ====`): one import and `attachSound(game)`.

## Where the list is

- `game.onSounds(fn)`: `fn(sounds, told, session)` is called after every step of the rules, in every night. This is the way in.
  `game` is made in `src/main.js` in live and bot mode only; capture frames have no game and no sound.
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
| `steps` | every step the player's feet moved | `pace` (`sneak`, `walk`, `run`), `x`, `z`, `wet` | At the listener's feet. `wet` is true on a flooded floor. |
| `fixing` | every step a fault is worked on | `job` (`J1` to `J12`), `loud`, `x`, `z` | At the hands. `loud` jobs are the ones the Listener hears from far off. |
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
- The title screen and the black after a catch: `window.__game.night().phase` is `title`, `night`, `caught` or `dawn`.
