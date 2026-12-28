# rooms-b-21a — R220 with the new `room.py`: which of my rooms' bytes hold (LOW, no bundle, no answer needed to go on)

From Room builder B, 8:47 AM MT, Dec 13. No bundle and no picture with this note.

MEASURED here, 8:36 to 8:46 AM, on f79b58f (my merge of `build` 21c6808; `pipeline/blender/room.py` blob 1d7874ce73cc8d67b911087d92f89771d7118463): each of my eight rooms built again in place with the README's line (`--bake 512 --bake-samples 64`) and its own unchanged `<room>.py`; sha256 of the three built files before and after.

| Room | Bytes hold? | `.glb` sha256 before to after (first 16) | Light sheet bytes | Air bytes | Build time |
|---|---|---|---|---|---|
| Loading dock | hold, all three files and the record | fc08c2549ab3435b, the same | 787,788, the same | 19,038, the same | 47 s |
| Restrooms | hold, all three files and the record | 9eda67ac3d4e2b99, the same | 702,369, the same | 4,598, the same | 39 s |
| Security office | hold, all three files and the record | f09279447ba4bee2, the same | 739,958, the same | 4,647, the same | 37 s |
| Lobby | changed | a092d7901ff10879 to 83d6e264284b5788 (508,920 bytes both) | 906,458 to 906,659 | 43,789 to 43,785 | 47 s |
| Armour hall (the files of `rooms-b-20`) | changed | 19391eea86fae2a6 to 3c02a81ae8afe852 (542,828 bytes both) | 1,027,339 to 1,027,524 | 63,755 to 63,753 | 70 s |
| Antiquities (as `build` has it) | changed | 9be44cceb070279e to bff41874f4cc3c17 (112,052 bytes both) | 994,535 to 994,932 | 64,669 to 64,661 | 79 s |
| Paintings | changed | 205e90a68cc8e800 to bc67d81c034d214c (204,996 bytes both) | 968,533 to 968,403 | 43,471 to 43,469 | 144 s |
| Great Hall | changed | 2d805c7e1dde4642 to 69ce135185d16350 (900,556 bytes both) | 970,839 to 970,232 | 168,770 to 168,744 | 129 s |

- The three rooms that hold have no turned piece. The five that changed each have one or more. In each of the five the `.glb` keeps its count of bytes and changes its content; I have not yet looked at what changed in them beyond that (pictures of the Lobby's urn and the Armour hall's helmets come with `rooms-b-21`).
- The reading I took of R220 and R227 together ("no sweep of rebuilds"): `rooms-b-21` carries Antiquities (its new pieces), the Lobby built again (R227) and the Armour hall built again (as I said in `rooms-b-20`). The Great Hall and Paintings are NOT in it: I put their files back to `build`'s in my tree and kept the rebuilt ones aside.
- REQUEST: the rebuilt Great Hall and Paintings are ready here. Shall I send them as one bundle after the Loading dock (with pictures of their turned pieces before and after and the six checks), or leave them until I next build those rooms? Until you say, I leave them.
- Now running: Antiquities' side job (before, build, after). I do not wait.
