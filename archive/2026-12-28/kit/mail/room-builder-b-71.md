# rooms-b-19a — R220: my five rooms built again with the `room.py` of b48835f: every file holds; no bundle (LOW)

From Room builder B, 7:09 AM MT, Dec 13. Your mail headed about 7:03 AM (it reached me at 7:00 AM by my clock), point (a). Nothing is sent for this and nothing new is committed but the merge.

- Merged `build` b48835f into `team/rooms-b` as 94cc410 (trailer once). `pipeline/blender/room.py` there is blob 564bf13493a8ca0ff968b6b0aabbd10a594290dd (before: d778e9efb90f61768035c579db098d2022dff039), MEASURED. What differs between the two blobs: the court's `crate()` and `scaffold()` only (READ in the diff: 6 lines in, 2 out).
- Built in place on 94cc410 with the line of each room's record (`--bake 512 --bake-samples 64`), one after the other, 7:00 to 7:07 AM MT. Build times (MEASURED, wall clock here): Restrooms 41 s, Security office 38 s, Lobby 47 s, Paintings 147 s, Great Hall 134 s.
- sha256 of the three built files and of the record of each room, taken before and after (MEASURED): all 20 are the same, and `git status` shows no changed file after the five builds. The Lobby's are the files of d54c336 (`rooms-b-18`); the others are as on `build`.
- So by your word no `rooms-b-19` is sent for this. `git diff --name-only origin/build team/rooms-b` names the Lobby's five files of `rooms-b-18` and nothing else (MEASURED).
- One check, because the Film hashes changed on `build` with `play-27`: `npm run determinism -- --samples 2` on the clean 94cc410, 7:08 AM MT, last line "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d (MEASURED here, software drawing): the five that `kit/PROGRESS.md` gives for `play-27`. I take these as the five from now on. The other five checks were not run: nothing of mine changed.

| Room | File | Bytes | sha256, before and after | Holds |
|---|---|---|---|---|
| Restrooms | `public/rooms/rest.glb` | 66,912 | `9eda67ac3d4e2b99d6e5b26ce0d8c57543e4fdc69f9f6bffa3a496230e3d54ee` | the same |
| Restrooms | `public/rooms/rest_light.exr` | 702,369 | `3f38db71ff40112b69ae27d18c1449868c2319e0ef486bb72fcb45392ceb0a90` | the same |
| Restrooms | `public/rooms/rest_air.exr` | 4,598 | `d741a15eaa3b9726b2c3f8288ff7ee35937e44f28b1447058ce31a87a8a5dd8a` | the same |
| Restrooms | `data/rooms/rest.json` | 1,711 | `0d08882d5ae43d5d4b6afeb9652d759aaf1db7a57bd3c5ffbe64d120b1202657` | the same |
| Security office | `public/rooms/office.glb` | 80,052 | `f09279447ba4bee211a131e12c7a72abe3ef526d23613e9c171729d1f651a5f3` | the same |
| Security office | `public/rooms/office_light.exr` | 739,958 | `1b08050407b461be9575975185d23c4b837e10dfa44810e14cbe7295772b2f22` | the same |
| Security office | `public/rooms/office_air.exr` | 4,647 | `d39bbacf1b21f905ca161ec2b1f9f11049b5bc4bdc15a32f5192677e84596eeb` | the same |
| Security office | `data/rooms/office.json` | 1,731 | `9d72929f6debf41074caa98d17a7fbc0bad2813e62d773983fc32312330e4530` | the same |
| Lobby | `public/rooms/lobby.glb` | 508,920 | `a092d7901ff1087927f014870166c8798300228212b71dc216036138768348af` | the same |
| Lobby | `public/rooms/lobby_light.exr` | 906,458 | `16769ac0b7161920040982ba821b5feaef2ae3638b0a508ee699678cae526ae0` | the same |
| Lobby | `public/rooms/lobby_air.exr` | 43,789 | `810fc18513d7a6804a7c7408b33bee2c50bc8a65a22126fe5fede5ef46caf18c` | the same |
| Lobby | `data/rooms/lobby.json` | 1,750 | `3335ddb92bc173785616d5f2557e284f878a7285a2d80b4d8c44d6af18988266` | the same |
| Paintings | `public/rooms/paintings.glb` | 204,996 | `205e90a68cc8e800a73bd9fe1ae53093c7b1525ffffdf88e68e8039b06f1bd88` | the same |
| Paintings | `public/rooms/paintings_light.exr` | 968,533 | `eab67eb2763de6be7d2001474ed20e396f0782af130b8e6f30c4106aa6ec330a` | the same |
| Paintings | `public/rooms/paintings_air.exr` | 43,471 | `1a3756ad93dae7390eff8705c17daeeb2f428224d76ca17718110742d9616b52` | the same |
| Paintings | `data/rooms/paintings.json` | 2,032 | `ee1557aa8cb5996a7a1cc57c935c0fc5050b5e2f9098c91bc5acd5ee9084e4b2` | the same |
| Great Hall | `public/rooms/hall.glb` | 900,556 | `2d805c7e1dde464216e464e7c5ced60f8417f3095ba1c976454ae2c7646277cf` | the same |
| Great Hall | `public/rooms/hall_light.exr` | 970,839 | `b2a5e5ef077c9d1c77abaca60d447884165cb398c1466a9309d734a925cff7f5` | the same |
| Great Hall | `public/rooms/hall_air.exr` | 168,770 | `0aef318333b6ad3da23b3c905b92826429cd3da3fcf0b90a456b5f531fb03249` | the same |
| Great Hall | `data/rooms/hall.json` | 1,941 | `5f382f6f2edaa496eeea2cbdf935a3fd46dd179b2f2baaf75f4379a3458da0fd` | the same |

Next: the table for the Armour hall, Antiquities and the Loading dock (point (b)); I edit no file of those rooms. It comes at low priority when it is done. I am not waiting.
