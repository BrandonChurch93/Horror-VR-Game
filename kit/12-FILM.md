# 12 · The film

A game trailer of about 90 seconds, recorded frame by frame from the real game in the Film setting. Every shot is the game's own rooms, creatures, light and rules; the player's path and the creatures' starting points are staged per shot, the way any game trailer is.

## The eleven moments (from `data/map.json`)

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

## Shape

1. Cold open: black, a clock strikes twelve, the flashlight clicks on in the Security office, nine camera views on the tablet.
2. The place: slow moves through the Great Hall from the balcony, the Armour hall, the Paintings.
3. The first sighting (T1).
4. The rules, shown and never told: T2, T5, T4, T7, T6.
5. It all goes wrong: running, hiding, water, the breaker, T9, T8, T10, in faster and faster cuts.
6. Three catches in the face (C3, C6, C9), black on the loudest.
7. The title. T11 as the last breath, or a final scare. Decided at the cut.

## Cameras

- The player's eyes, steadied, with the hands in frame.
- Film cameras the game does not have: the balcony, low floor shots, a slow push through a doorway.
- The security cameras themselves, full screen: slow frames, grain and a clock. On them the Statue is seen to have moved between frames.

## How it is recorded

- A take is a seed, an input track and staged cues, so it replays exactly. `capture` mode draws one frame at a time; nothing is screen-recorded.
- Record previews and the final on a [managed cloud GPU](addenda/03-cloud-only.md). Use a verified package and the frame recorder, check the card inside WebGL, read one representative frame back, then render the approved cut in time-limited, resumable jobs with persistent checkpoints. No personal machine is a fallback.
- Frame rate and the final resolution are set at the Phase 7 review (house rule 8). The cut is not rendered in full before he has seen the preview.
- Music: if Brandon supplies a track, the cut is timed to it. If not, the score is made inside the sound budget.

## What ships

With Prompt and Without Prompt (house rule 13), the portfolio looping video and screenshot (rule 14), and the public review page in the museum's own look, with the film at the top.
