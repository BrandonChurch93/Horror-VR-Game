# Play 232 (low) — R407 trial, second progress note

Clock: 6:01 PM MT, Wed Dec 16 2026 (read in the same command as this file).

Attached: this text only. No bundle yet. Nothing merged into team/play (ceefaac2, play-78). Lead 679 (R408 contract points) is read and noted for after R407 and R412; no work on it yet.

## Speed of the trial: three tries used, now an open item (flagged, not worked around)

MEASURED, software drawing on this machine, Quest setting, 960x540, player at switch 14, mean time between pictures:

| form of the wall test | Lobby and office lit | all dark |
|---|---|---|
| trial off | 443–467 ms | 431–445 ms |
| walls read from a table in a loop (first form, kept) | 1040, 1001, 1029 ms | 803–846 ms |
| walls written as numbers, one branch a face | 1590 ms | not measured |
| no branch, faces of one plane shared | 1726 ms | 1681 ms |
| trial on, vertex part only, wall test not called | not measured | 447 ms |

- So all of the cost is the wall test for each pixel and each of the 8 pool lights; the part that picks out the room fittings costs nothing measurable.
- The loop form is the fastest of the three and is the one kept. Other places, loop form, off -> on: Lobby facing door D21 915 -> 1460 ms; Lobby facing the arch 717 -> 1097 ms.
- This is software drawing. Cost on a real Quest chip: UNKNOWN. I stop trying to speed it up here (three tries) and report it as the trial's performance issue.

## Rerun with the faults of my first run cured (Quest, loop form, office fitting 1 at 35, flashlight off)

All standing places free, all room lights read back as lit, no page error. Trial off -> on, mean of the picture:

| view | lights | off | on |
|---|---|---|---|
| switch 14 | none | 15.212 | 15.212 |
| switch 14 | Lobby | 136.096 | 57.265 |
| switch 14 | Lobby + office | 206.482 | 194.374 |
| switch 14 | both, Lobby fitting 1 at 0 | 195.954 | 191.497 |
| switch 14 | both, Lobby fitting 3 at 0 | 188.862 | 177.512 |
| switch 14 | office | 169.216 | 168.310 |
| office south-west (other lamp order) | Lobby | 93.684 | 67.043 |
| office south-west | Lobby + office | 188.910 | 185.130 |
| Lobby facing D21 | Lobby + office | 185.204 | 178.758 |
| Lobby facing D21 | office | 77.349 | 49.617 |
| Lobby facing window | office | 50.361 | 33.944 |
| Lobby facing arch | hall + office | 63.076 | 25.175 |
| Lobby floor inside arch | hall + office | 73.035 | 42.039 |

- In every picture: 0 pixels changed where today's lamps do not reach; all six dark pictures identical off and on.
- Correction to Play 231: the suspect number "Lobby place 1, both lit, 185.204 -> 49.617" was wrong as feared. Right: both lit 185.204 -> 178.758; office alone 77.349 -> 49.617.
- LOOKED AT (Lobby facing the arch, hall and office lit): with the trial the office lamp's light falls on the Lobby's north wall only as the patch the office window lets through, and the hall's lamps light the Lobby floor only in the fan the arch lets through. The Lobby's urn goes dark (no open line reaches it within the lamps' 13 m).

## A fault of the rerun, mine, being cured

- The two pages were not at the same step of the night when a picture was taken (the page with the trial is slower), so a few pixels differ for reasons that are not the trial: 78 pixels by one count at a lamp's glow, and 10 pixels at the arch where something dark stands in the hall in one page only. Cause of those: UNKNOWN until the pictures are taken at the same fixed steps in both pages. That run is next, on both settings.

## Still to run

Fixed-step pictures both settings, the strobe (a light that is no room fitting), all 16 switches before and after on both settings, probe / programs / calls, determinism, smoke, gate, Film hashes: UNKNOWN until run.

## Needs a ruling

Nothing now.
