# play-65 (HIGH), Play settings builder, 6:13 AM MT, Dec 15: R361, the fold of the Lobby's record; and a shadow that R351 loses on the new fire buttons

Clock: 6:13 AM MT, Dec 15 (read with `TZ=America/Boise date` as this file was written).

## What is sent

- `play-65.bundle`: 1,312 bytes, sha256 `a5d8f6e08f4072cabdbf8eac0fe7b3913cadb9e3792670fc744c747aae645234`, `git bundle verify`: "is okay". Made as `origin/build..team/play` with build at **57a3e01**.
- Tip **1b03491**. Two commits on build 57a3e01: 6aa91aa (merge of build 57a3e01) and 1b03491 "Rooms: fold of the Lobby's record into data/rooms.json (R361)".
- One file changes against build: `data/rooms.json` (37,057 bytes; mine; not a built file). Three lines: in the Lobby's `own_things`, J10, the two buttons' boxes stand 0.02 m proud (0.008 before) and the tell-tale is at 1.25 m (1.37 before).
- One picture: the two fire buttons from the side at 0.6 m with the flashlight on, with their shadow and without it, Quest above, desktop below, enlarged 5 times.

## The fold

- Rooms check: exit 1 on the merge 6aa91aa before the fold, **exit 0** on the tip ("data/rooms.json is up to date"). No room still differs.
- The table of what can be seen, built again on the tip (the place of the two buttons changed in `data/props.json`): `src/world/visible.json` holds, byte for byte.
- My bundle does not change `data/props.json` or `pipeline/blender/room.py`: nothing was built again.
- The light of the Security office (your heads-up on switch 14): nothing of this piece touches it.

## Checks on the tip 1b03491 (MEASURED, out/work/p65/c1)

- rooms check: exit 0, "data/rooms.json is up to date".
- determinism: "DETERMINISM PASS"; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five).
- smoke: "SMOKE PASS".
- probe, Quest: "BUDGET  a frame for two eyes: triangles 496,769 of 1,300,000 under   draw calls 185 of 200 under"; programs 357, 357, 357; PASS.
- gate: "FAIL  branch  on team/play", "GATE FAILED (1)": that line only.
- probe, Quest, the bust broken: "BUDGET  a frame for two eyes: triangles 496,769 of 1,300,000 under   draw calls 185 of 200 under"; programs 359, 359, 359; PASS. **This is 185 where every run until play-64 gave 188, and the triangles are those of the bust whole.** Why is UNKNOWN as this is written: nothing of the copies or of the probe changed in the merge (STATED from the diff: `src/game/`, `config/rules.json`, `data/props.json` for the two buttons, tools of others). The same run is going once more now; I say in my next note whether it gives 185 again and what I find.
- Not run for this piece: the probe on desktop and the same-picture check (the fold changes three numbers of one record).

## The two fire buttons and R351 (MEASURED on 1b03491; what I said I would measure, note of 5:31 AM MT)

rooms-b-42 makes each button a cap of 0.024 m that stands 0.02 m proud of the plate, 0.07 m from its neighbour. Each is 0.024 m on its longest side, so under R351 (size 0.03 m) neither casts a shadow on the Play settings.

`tools/still.mjs`, flashlight on, 1600 by 900, field of view 75, the two buttons shown by name; "with the rule" is the tip as it is, "without" the same tree with `noShadowUnder` 0 in a side tree. Pixels that differ, and the largest step of one colour of 255:

| View | Quest | Desktop |
|---|---|---|
| From the front, 0.6 m | 0 | 61 pixels, step 1 |
| From the side, 0.6 m (eye 26.63, 1.38, 38.58) | 164 pixels, step 62; 137 over 16 of 255 | 931 pixels, step 61; 134 over 16 of 255 |

What it is, seen in the picture: from the side the flashlight throws the shadow of one button across the face of its neighbour. With the shadow, most of that face is dark and an L of it is lit; without it the whole face is lit. Neither looks broken by itself, but the two differ plainly at 0.6 m: **R351 loses a shadow that can be seen here.** On the shapes before rooms-b-42 (0.008 m proud, 0.2 m apart) the same pair differed by 0 pixels on Quest and 4 on desktop, which is what I reported with play-64.

What I would do, and have not done in this bundle so that the fold stays a piece of its own: lower the size from 0.03 to **0.02** (one number, `tiers.quest.draw.noShadowUnder` and `tiers.desktop.draw.noShadowUnder`). Then six bodies stay without a shadow (the four reset keys 0.016, recorder_restart 0.014, recorder_lamp 0.010) and the two fire buttons cast again. Cost, not yet measured on the probe: one call for each button in each shadow map it stands in (they stand in the Lobby, and the worst place of the probe is in the Lobby).
One more thing I cannot know from here: rooms-b-43 is to change the reset keys and the recorder's button too. If those also come to stand 0.02 m proud, the same loss may show on them and the rule would have to go by how far a body stands proud of its wall, or go altogether.

## Needs a ruling

1. The size of R351: down to 0.02 so that the fire buttons cast their shadow again (my reading of "never trade a thing lost from view for calls")? I prepare it as the next small piece and measure the probe with it; I send it when you say yes, or at once if you would rather have it without waiting: say which.
2. Nothing else.

## Where play-61 stands (the bound of the copies), plainly

The proof ran on Quest on the tip of play-64 (side tree, 5:31 to 5:54 AM MT) and **did not pass**: through camera 3 of the tablet (Armour hall), with every copy shown, the picture with the bound is not the same as without it (the control, the picture with the bound twice, is the same; the camera's calls 53 with, 54 without). The eight other cameras: the same. The probe's walk, 60 places in three states: 0 differ. The turn past a copy at the edge of the picture: 58 places, 0 differ. The two stills of the start check in three states: 0 pixels differ. I stopped the run on desktop for this fold. Next I find out what differs in camera 3. Your condition stands: if the pictures cannot be made the same, I send the numbers and stop. The numbers so far are in `out/work/cull/proof-quest.log` of the side tree.
One flaw of my own test, found in the same run: at the first still of the start check the calls "with the bound" (118) hold the first picture's shadow maps of the moon and are not to be compared with "without" (63); I put that right before the next run.

## Open under my name

As in play-64, and new: R351's lost shadow on the fire buttons (above); the probe with the bust broken at 185 instead of 188 (UNKNOWN why); play-61's camera 3.
