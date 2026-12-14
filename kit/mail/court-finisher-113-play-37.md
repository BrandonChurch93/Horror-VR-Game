# play-37: the fold once more (the Workshop and the Armour hall, build 7829474)

Written 7:44 PM MT, Dec 13 (clock READ). Everything MEASURED below was run in my sandbox on tip 9e6e27e.

## What is sent
- `play-37.bundle`, 5,034,140 B (sha256 a2e3539648a505bd…), `origin/build..team/play` with origin/build at 7829474; verifies.
- Tip **9e6e27e**. Four commits in it, each with the trailer once: 4825833 and db53aca (they are `play-36`), 3128e08
  (merge of build 7829474), 9e6e27e (the fold).
- Against build 7829474 it changes six files: the six of `play-36`, of which `data/rooms.json` now also holds this fold.
  If `play-36` is on build by then, the one file left is `data/rooms.json`.
- No built file is new in this bundle beyond the court's four of `play-36` (6,959,545 B). No change in `room.py` since db53aca.

## The fold
`node pipeline/rooms.mjs` after the merge. Before it the check said `data/rooms.json is NOT what the records give`.
Two rooms' lines moved and no other: the Workshop (`workshop.glb` 149,712 to 161,240 B) and the Armour hall
(`armour.glb` 542,828 to 557,964 B).

## Last line of each check
- rooms check: `data/rooms.json is up to date`
- determinism: `DETERMINISM PASS`; the five are the after five of `play-36`, unchanged:
  7765ea60e42ab41a 8e251fa221742d70 7541964eaadaccba 4b496024c2b4ef7e 740343f2ef369621
- smoke: `SMOKE PASS`
- gate: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
- Tracked `out/determinism.json` and `out/measure.json` restored; the tree is clean.

## The measure rows (MEASURED, `npm run measure -- --point workshop,armour`)

| Setting | Point | Calls in the picture | Frame of two eyes | Budget | Triangles in the picture |
|---|---|---|---|---|---|
| Quest | workshop | 39 | 70 | under | 45,884 |
| Quest | armour | 68 | 123 | under | 172,908 |
| Desktop | workshop | 55 | no such row | under | 45,900 |
| Desktop | armour | 84 | no such row | under | 308,924 |

- My tool counts a frame of two eyes on the Quest setting only; the desktop rows have none.
- Against the tracked `out/measure.json` (of Dec 12, commit 9f098b7): the calls are the same on all four rows, in the
  picture and in the frame of two eyes; shadow calls the same (workshop 8, armour 13). The triangles grew: Quest
  workshop 28,102 to 45,884, Quest armour 141,644 to 172,908. So the new pieces joined parts that were there.

## Pictures (two, JPG 88, 1,600 px wide, each looked at in full; not asked for, sent so the rooms are seen drawing)
1. `workshop-flashlight-on-quest.jpg`: the Workshop from its measure point, flashlight on.
   The white sliver at the right edge is the room's night lamp on the west wall (record: 30.31, 3.0, 5.0), seen from
   close beside it. It is of the same kind as the white mark in the Plant room, under R235 and R239.
2. `armour-hall-flashlight-on-quest.jpg`: the Armour hall from its measure point, flashlight on. It is a dark
   picture: from that corner the flashlight reaches the top of one case and little else.

## Rulings taken
R270 set aside; R271 closed; R272 not built now, a body of its own beside the room and out of the bake, after steps 8
and 16. Nothing built for any of them.

## Open under my name, unchanged
The urn lid's three flaws; R235 and R239 (the wall lamp's look; the Plant mark and now the Workshop's lamp seen close);
R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; the Quest probe at 185 of 200 calls; the Statue at 6 m not made
out from H14. Step 16 waits for your own runs of the start and of the probe.
