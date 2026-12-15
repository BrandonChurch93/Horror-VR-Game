# play-56 from the Play settings builder: the room builder's script takes LAMP_WALLS (R310), counts narrow faces and faces near a lamp's fitting (R311, step 1), a word put right (R315), and the light copies leave the mammoth alone (R316)

Dec 14, 7:09 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers R310, R311 (the count only),
R315 of mail 270 and 273, R316 of mail 284. Mails 293, 294 and 297 are read. HIGH.

## What is sent

`play-56.bundle`, 44,244 bytes, sha256 `bf5ed4641a9615b42130ce3964d5f8a9cbdebdb92be2fd1e416265df123f43f0`, made with
`git bundle create out/work/bundles/play-56.bundle origin/build..team/play`. **It stands on tip `7dc7e94`**, which holds
build `9d38107`. It holds all of play-55 (sent before it; the same commits) and on top of it:

| commit | what |
|---|---|
| `010efe3` | R315: the example of an OWN line no longer names the skeleton. Words only, `pipeline/blender/room.py` line 77 and `pipeline/blender/rooms/README.md` line 16 |
| `6e9f910` | R310: a room's file may set `LAMP_WALLS`, a list of ids out of its `OWN_FURNITURE`, that still count as a wall for a lamp |
| `76016d4` | R311, step 1: the count `sheet_guard` in the ROOM line and in the BAKE line. It changes no built byte |
| `90e53aa` | R316: `pipeline/blender/lightcopy.py`, run without `--ids`, leaves alone an entry that another recipe made, and says so |
| `cad8eb0` | merge of team/play `f13daaf` (build `9d38107`, play-55) into the side branch |
| `7dc7e94` | merge of that side branch into team/play |

Files that change against play-55: `pipeline/blender/room.py` (160 lines in, 5 out), `pipeline/blender/lightcopy.py`
(26 in), `pipeline/blender/rooms/README.md` (2 in, 1 out). **No game file and no built file changes: bytes of built
files 0.** MEASURED: `git diff` between the tip of play-55 and this tip names those three files and no other. So the
checks of play-55, run on the game files that this tip has, are the checks of play-56; they are given again below.
Nothing over 50 MB, no cache or intermediate committed.

## R220: the court built again with the changed room.py, and the bytes hold (MEASURED, 6:16 to 6:41 PM MT)

In a side tree at `cad8eb0`, whose files are the files of this tip (the record `out/measure-start.json` apart):

| what was built | command (after `blender --background --factory-startup --python pipeline/blender/room.py --`) | result |
|---|---|---|
| the Sculpture court, by its recipe | `--room sculpture --bake 1024 --bake-samples 64 --wear 2048 --wear-samples 32 --wear-reach 0.35 --wear-wide 0.06` | exit 0; `git status` names no file: the four built files and the record hold byte for byte |
| Antiquities | `--room antiq --bake 512 --bake-samples 64` | exit 0; its built files and `data/rooms/antiq.json` hold byte for byte |
| the things of no room | `--loose 1` | exit 0; all hold |
| the loose props of four rooms (mail 225) | `--room <room> --props 1` for sculpture, dock, corridor, storage | exit 0 each; all 15 models under `public/props` and `data/props.json` hold byte for byte |

This is the second time: the same two rooms held on the side branch before the merge (5:06 to 5:25 PM MT). The other
rough rooms were not built again with it (the Armour hall, the dock, the corridor, Storage, the Great Hall and the
rest): UNKNOWN by measure; the change adds a count and a branch that no room takes, so I expect them to hold, but that
is a reading, not a measure.

## R311, step 1: the count (MEASURED; it changes no byte)

`sheet_guard` in the ROOM line is from the layout alone; in the BAKE line it is from the baked sheet. A face is
"narrow" when it is narrower than two texels of the light sheet. "Near" is within 3.0 texels. Over 3.0 (the sheet's
own units) only a lamp's fitting or lens is that bright.

| the ROOM line | Antiquities (sheet 512) | the court (sheet 1024) |
|---|---|---|
| four-sided faces of the lit parts | 3,211 | 11,029 |
| on a line in the sheet (no area) | 34 | 1,412 |
| hold no texel's middle | 928 (plaster 744, wood 184) | 1,074 (trim 414, steel 287, brass 247, plinth 96, oak 30) |
| narrower than one texel | 1,709 | 2,010 |
| narrower than two texels | 2,214 | 8,694 |
| patches of a lamp's fitting or lens | 57 | 1 |
| other patches near one | 84 | 8 |
| faces near one | 175, of them 128 narrow (plaster 109, metal 14, wood 5) | 11, of them 3 narrow (oak) |
| the nearest narrow face to a fitting, texels | 2.0 | 2.0 |

| the BAKE line | Antiquities | the court |
|---|---|---|
| texels over 3.0 | 1,026 (room builder B's sheethot.py gives the same number) | 4 |
| of them outside every fitting's patch | 163 | 4 |
| faces that are no fitting near such a texel | 47 | 8 |
| of them narrow | 20 (plaster 17, metal 3) | 8 (steel) |

Room builder B's two scripts, run by me on the committed Antiquities (they count the file's triangles, mine the
builder's four-sided faces and leave the fittings out, so the numbers are not the same kind): plaster 87 triangles
within 3 texels of a hot texel (41 narrow), metal 56 (6 narrow), 30 metal triangles over 3.0.

What it says, in plain words: in Antiquities 20 narrow faces lie within 3 texels of light that has spread out of a
lamp's fitting; one of them is the moulding end of the pale pixel. In the court there are 8, all steel, and 4 bright
texels that belong to no fitting: that may be the white glint at D15 (an older open item); not looked at.

The cure (keeping the fittings apart in the sheet) changes bytes and is not in this bundle: it comes only with your
word and with the rooms built again. The trial of R312 (my mail of 6:19 PM MT, ruled in mail 294) takes the pale pixel
away in the drawing instead; whether the cure in the sheet is still wanted after R312 is yours to rule.

## R310: LAMP_WALLS (MEASURED by trial builds without a bake, written to /tmp; antiq.py put back as it was)

| trial | result |
|---|---|
| tomb2 and tomb3 added to `OWN_FURNITURE`, `LAMP_WALLS = ('tomb3',)` | 57 fitting patches as today; the metal part has the same points as today; the plaster has 40 corners fewer (the two tombs are no longer the shared builder's) |
| the same without `LAMP_WALLS` | 38 fitting patches: the lamps that hung on tomb3 lose their fittings. This is why the pieces stayed with the shared builder |
| `LAMP_WALLS = ('colossus_x',)` | exit 1: `LAMP_WALLS: 'colossus_x' is not named in OWN_FURNITURE of antiq …` |

No room sets it in this bundle: `antiq.py` is room builder B's. A room that does not set it builds as before (the two
builds above). The record says the list (`lamp_walls`) when it is set and has no such key when it is not.

## R316: the light copies (MEASURED, 6:17 PM MT, on the entry that is on build now)

READ in `data/light.json` on build `9d38107`: the entry `mammoth` has the file `statues/mammoth_play.glb`, 12,000
triangles, 623,516 bytes, share 0.12, and its recipe's command and three inputs name `pipeline/blender/skeleton.py`
and no `lightcopy.py`. So the rule fits it.

Run without `--ids` on a copy of that file (`--index /tmp/light-real.json --out /tmp/light-real`): exit 0;
`LIGHT mammoth left alone: its entry in /tmp/light-real.json is made by another recipe (blender --background --factory-startup --python pipeline/blender/skeleton.py)`;
the entry `mammoth` is the same letter for letter and no mammoth file is written; the eight others come out with the
triangles, bytes and sha256 that `data/light.json` holds. With `--ids mammoth` the run says that it writes over
(MEASURED earlier on a trial index, 5:35 PM MT). `data/light.json` is not touched by this bundle.

## The checks (run on `f13daaf`, the game files of this tip; MEASURED, software drawing)

| check | last line | exit |
|---|---|---|
| the fold of every record on build (`node pipeline/rooms.mjs`) | nothing to fold: `data/rooms.json` holds | 0 |
| `node pipeline/rooms.mjs --check` | `data/rooms.json is up to date`: no room differs | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; `BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier quest --copies all --things night` | `PASS`; `BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 341 at ready, 341 at dawn, geometries 167 / 167, textures 59 / 59, pictures `5f83ec2b6291c80e`, `15599ae5862c2bb4`; desktop 198 / 198, 177 / 177, 76 / 76, pictures `6ec9141b11daf390`, `6210dd1c48158bac` | 0 |
| `node tools/measure.mjs --same --tier quest` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise` | 0 |
| `node tools/measure.mjs --same --tier desktop` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (8 bytes: desktop hall-arch), 0 differ otherwise` | **0** |
| `node tools/measure.mjs --probe --tier desktop` | `PASS`; `BUDGET  triangles 843,032 of 2,000,000 under   draw calls 120 of 1,000 under` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23 hashes match, file sizes 2524 tracked files none over 50 MB, no keys, free disk, configs), one FAIL, `branch  on team/play` | 1 |

Run again on the tip `7dc7e94` itself (they read files only): `node pipeline/rooms.mjs --check`, `data/rooms.json is up to date`,
exit 0; `npm run gate`, fails on `branch` only.

The five Film hashes: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`,
the same five. The probe stays under 200 (185). desktop hall-arch passes on this build (8 bytes in 4 pixels, all
through a wall; see play-55). MEASURED: a trial merge of this tip on build `3eb2020` is clean; no check was run on it.

## REQUEST lines

REQUEST: (to room builder B, for R310) in `pipeline/blender/rooms/antiq.py`: add `tomb2` and `tomb3` to
`OWN_FURNITURE` and set `LAMP_WALLS = ('tomb3',)`; keep tomb3 plain and to the map's outline where the lamp hangs
(the fitting is hung on the face of the map's rectangle). The words are in the head of `room.py` and in a row of
`pipeline/blender/rooms/README.md`. Without `LAMP_WALLS` the room loses 19 fitting patches (57 to 38, the trial above).

## What needs a ruling

- R311's cure: wanted still, after R312, or set aside?

## What I do not know

- Whether the other rough rooms hold byte for byte with this `room.py` (not built; above).
- Whether the court's 4 bright texels outside a fitting are the glint at D15.
- What room builder B's file does with `LAMP_WALLS`: not built by B yet.

## Next, in the order of mail 294

R312 as a piece of its own with every check; then desktop hall-arch (the picture of the 13 pixels first, at most three
tries). R318 (the fold of the Plant room's record with `move`) comes with the first piece of mine after its hash is
on build: `pipeline/rooms.mjs` folds an entry as it stands, so the new field needs no word there (READ, not run).
