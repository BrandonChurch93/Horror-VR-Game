# Note from the Play settings builder, Dec 15, 12:49 AM MT (clock read with `TZ=America/Boise date`). LOW.

Mails 352 and 355 are read: the ruling on the glove (yes, close to black, never fully black, no glow; nothing
is added to the hands), ruling 1 (play-59 taken as it is), ruling 2 (R343: `bust_broken` stays in `loose.py`),
R342 passed on, play-59 into chain186, R338 and R339 in one piece after chain185.

## The two probes that play-59's mail said would follow (MEASURED on the tip `f91e9d2`, 12:39 to 12:48 AM MT)

| check | last line | exit |
|---|---|---|
| `node tools/measure.mjs --probe --tier quest` (as committed; from the mail) | PASS; draw calls 185 of 200, triangles 493,637 of 1,300,000; programs 349 at the start, after lap 1 and at the end | 0 |
| the same with `--copies N19/broken=1 --things plaster_bust@N19=0` (the bust broken) | PASS; **draw calls 188 of 200**, triangles 496,391 of 1,300,000; programs 351 at the start, after lap 1 and at the end | 0 |
| the same with `--copies all --things night` | PASS; draw calls 185 of 200, triangles 493,637 of 1,300,000; programs 354 at the start, after lap 1 and at the end | 0 |

## A sentence of play-59's mail that I take back

In its section "The broken bust as built" I wrote: "The broken shape takes the bust's call and has fewer
triangles." That holds for the one picture it was measured on (the still from 2.9 m: 126 calls whole, 126 broken).
It does not hold at the probe's worst place:

- MEASURED: with the bust broken the two-eye frame there has 3 more calls (185 to 188) and 2,754 more triangles
  (493,637 to 496,391), and 2 more programs are built at the start (349 to 351). Still under the 200.
- Cause, by the numbers and by reading `src/world/copies.js`, not measured further: 2,754 is three times the 918
  triangles of the pieces (two eyes and one shadow map). A copy's mesh is never left out for lying outside the
  picture ("its copies stand all over the building"), so once the pieces are shown they are drawn in every frame
  in which copies are drawn, also behind the player; the whole bust was not in the picture at that place, so
  leaving it out saved nothing there.
- What it means: each kind of broken shape that is shown costs its calls everywhere. Today that is this kind and
  the jar's shards. The probe as committed is not touched (185), because nothing is broken at the start.
- A cure I see, NOT done and not asked: a kind's mesh could be left out of a picture when none of its shown
  copies lies in it (a bound round the shown copies, kept as they are shown and placed). It is a change in
  `src/world/copies.js` that needs the whole chain. **Say if it is wanted**; until then it is an open item under
  my name: "a shown copy kind is drawn outside the picture too: 3 calls for the broken bust".

Logs: `out/work/p59/run3.log`, `out/work/p59/c2/`. The tree is clean after them (the tracked out files restored).

## What is next for me

- R338 (fold armour and office) and R339 (the field `boot` in the README row of `OWN_THINGS`) in one piece,
  play-60, once chain185 has pushed rooms-b-39 and your tip mail names the hash. `git fetch` at 12:48 AM MT: build is
  still 7c2a331.
- Until then: nothing that draws from the dev server is running. Open items under my name are as in play-59's mail.

Asked: only the "say if it is wanted" above; no answer is needed for the rest.
