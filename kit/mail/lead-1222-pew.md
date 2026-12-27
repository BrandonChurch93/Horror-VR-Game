# The Listener outside the confessional

Dec 26, 9:43:57 PM MT, lead 1222, R757. MEASURED: The Listener caught the guard during entry on one sprint. Waiting another quarter second at the window let the guard get inside and watch it search. After a short pull left the guard outside, staying still worked, but one sneak step led to a catch. With the door shut the Listener passed so close that the guard lost sight of it altogether. It came back into view while it was still searching.

Try the [stick route](../../FLOWS.md#from-the-gallery-window-to-the-confessional) in the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The four sheets show which parts of the Listener stand-in can reach each eye. They are not screenshots of the lit game. The opening, controls, patrol and game files are unchanged.

## The gallery run

MEASURED: Night 1, seed 1. Each [replay](../../tools/lib/pew-route.mjs) starts at the title. Follow the [later escape from the Workshop](lead-1221-shoulder.md#what-the-guard-can-see) through the same window repair. The window was fixed at 99 seconds. At movement step 6512 the light was still green, the hand was free and the flashlight was off. The curtained alcove (H19) was closed that night. The confessional (H20) was open.

The [controller recording](../../tools/lib/pew-input.mjs) turns north, travels seven metres along the wall and turns right toward the handle. No resets, position changes outside the game controls or steering from the creature's location. The waits in this table are extra time at the window after step 6512, not time since the repair. Times in the last column count from the start of play.

| Run | Extra wait | Pull | New hunt at step | Result |
| --- | --- | --- | --- | --- |
| Sprint immediately | 0 s | Not reached | 6600 | Caught at 112 s |
| Earlier sprint | 2.5 s | Full | 6780 | Caught entering at 116 s |
| Search from cover | 2.75 s | Full | 6855 | Hidden at step 7005 |
| Stay still outside | 2.75 s | Short | 6855 | Outside at the alert |
| Move once outside | 2.75 s | Short | 6855 | Caught at 117.75 s |
| Later sprint | 3 s | Full | None | Hidden at step 7020 |
| Sneak | 0 s | Full | None | Hidden at step 7155 |
| Sneak and stop short | 0 s | Short | None | Outside at the alert |

MEASURED: The game advances movement 60 times a second and checks the night rules once every 15 steps. The table uses the rule step. Hiding at 7005 first appeared in the body state at 7006. A 199 mm pull left the guard outside. Continuing to 201 mm gave the full 200 mm of travel and a single request to hide. The left stick drove both runs, regardless of which hand held the flashlight. All eight outcomes matched with the other grip.

## One small step

MEASURED: On the two short pulls after the 2.75 s wait, only one stick sample differed. With the guard still, the last nearby sound was at 114.5 seconds. When the Listener switched to search at 117.75 seconds, that sound was 3.25 seconds old. The [hearing rule](../../src/sim/night.js#L768) requires a sound within the last [2.5 seconds](../../config/rules.json#L82). Even outside the door the guard survived to the next alert. The centres of the guard and stand-in came within 0.005736 m in plan at step 7080. Keep that near overlap open for a visual check. It is not evidence of a physically clean pass.

On the other run the guard nudged the stick once at step 7064. The guard moved one sixtieth of a metre, about 16.7 mm. That movement produced a footstep event on the next rule check. The Listener heard it and caught the guard. The replay checks a game event, not the volume a player hears. Do not treat stillness as immunity.

MEASURED: The [tablet check](../../tools/lib/pew-tablet.mjs) followed the ten surviving runs. Camera 6 changed from “Nothing broken right now.” to “Broken: Burst pipe (Storage)” at step 17026, 2:21 AM. The time changed at 17041. Camera 8 showed Storage and the same alert at 17068, 2:22 AM. At 17215 the tablet was down with Camera 8 selected. These were the real tablet's canvas text calls, selected tile, clock and visibility state. No camera feed or type was rasterized. The repair is still open.

## Pictures

MEASURED: Left eye beside right, 640 by 640 samples each. The [depth test](../../tools/lib/pew-depth.mjs) includes the opaque scene, the hand poses, the central opening of the hiding mask and the exit grip. It checks the fading border separately as an upper bound. The sheets show the central opening only. They omit lighting, glass effects, text, the entry fade and the catch sequence. A colour identifies a surface, not how bright it looks at night.

- [1653: sprint from the window](../../deliver/Horror%20VR%20Game%20-%201653%20-%20Listener%20stand-in%20closing%20in%20on%20the%20sprint%20from%20the%20gallery%20window%20in%20stereo%20depth%20-%201280x2100.jpg). At 6695 look at the far left edge. The Listener crosses the aisle at 6711. Its head and one ear fill more of both eyes at 6720, the last stride before the catch.
- [1654: the grip and the search](../../deliver/Horror%20VR%20Game%20-%201654%20-%20Left%20and%20right%20grips%20and%20the%20Listener%20at%20the%20confessional%20in%20stereo%20depth%20-%201280x2100.jpg). The left hand takes the grip at 6909. The right hand on a separate run is at 199 mm at 6921, one step before the full pull. At 7050 the head, both ears and the jaw reach both eyes from inside.
- [1655: below the opening](../../deliver/Horror%20VR%20Game%20-%201655%20-%20The%20Listener%20dropping%20below%20the%20opening%20and%20coming%20back%20into%20view%20in%20stereo%20depth%20-%201280x2100.jpg). The right-grip run at 7066, 7090 and 7380. First one ear, then nothing, then the head and both ears again. Even counting the whole fading edge, no part of the Listener reaches either eye at 7090. It did not give up until rule step 7665.
- [1656: closest pass](../../deliver/Horror%20VR%20Game%20-%201656%20-%20Closest%20pass%20standing%20still%20then%20leaning%20and%20testing%20a%20lower%20opening%20in%20stereo%20depth%20-%201280x2100.jpg). Three left-grip views at 7083 with the same guard position and creature pose. Upright, nothing reaches the clear opening. An 18 cm forward lean reveals the body only. In a separate trial the guard stays upright and the bottom of the opening moves down to 1.20 m. Part of one ear returns but not the head or jaw.

MEASURED: The [sight check](../../tools/lib/pew-sight.mjs) sampled steps 7066 through 7110 at 160 by 160 per eye. Upright, the central opening showed no Listener in either eye from 7074 through 7102 inclusive. This is a 29-sample gap on that grid, not a measured blackout in a headset. At 7083 the centres were 1.150001 m apart in plan. On the finer grid the fading border could contain at most six body samples on the left and five on the right. Neither eye had a head, ear or jaw even with that allowance.

Both the lean and the lower sill kept some body surface in both eyes on the coarse grid. At the closest pass the exit grip covered 226 samples of the Listener in the right eye with the left grip, 256 with the right grip in the lower-sill trial. Do not install that opening or require the player to lean. UNKNOWN: what a player can distinguish under game lighting, whether the outside pass clips on screen and how the turn feels on a headset.

## Repeat the check

Use Node 20.20.2 with the repository dependencies. Run one at a time with the disk guard. Use a fresh picture directory under out/work.

```sh
node tools/lib/pew-route.mjs both all
node tools/lib/pew-sight.mjs left
node tools/lib/pew-sight.mjs right
node tools/lib/pew-plates.mjs labels
node tools/lib/pew-plates.mjs write out/work/compare-pew
node tools/lib/pew-plates.mjs read out/work/compare-pew
```

MEASURED: The 16 visits covered 213,646 movement steps and 62,510 display updates. Ten reached the alert, with 2,000 tablet readings in total. Six sight checks covered 270 coarse and 66 full-size stereo comparisons. Five fresh sessions supplied the twelve [picture rows](../../tools/lib/pew-plates.mjs). All four JPGs reproduced byte for byte and the shared copies matched the decoded colours. The [earlier Workshop runs](lead-1219-strips.md#repeat-the-check) matched for all 30 visits per grip and nine stereo pairs. The [low turn](lead-1221-shoulder.md#repeat-the-check) also reproduced the prior signature.

| Check | SHA-256 |
| --- | --- |
| Previous low turn | `6ffbe76e3f054bfc6e78ec6a6671d1439da25b49786d3af952f038b3fa2f95ef` |
| Gallery routes | `071f5ffc6fc7c6e69fe9bed10ca4fb9b81ba2bf413e6dfe264d971d2b6e99af7` |
| Six sight checks | `927e163b0311e235d0559d7ea7207b7388a2d3cf48b372456cd1e8b1921e83f3` |
| Tablet pages | `45561fe1fae8ea17247fa2c688995cc169cac78ce74a7a3a5874d53b43bf5c4d` |
| Room and prop files | `76023452449e8f74ce01ef7592d9bcb068f1b64314962bf0116d6308c3cf3d99` |
| Picture evidence | `ccbb5e62e646561220195c54a694d8b2285f7710d3f36dde0a7192beb5e07cb8` |
| Picture record | `0cb9118182b6f04e72df3333e69962012ada31a386046f4e225af358d03ad29b` |

## The next run

R758: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise continue this Night 1 from the burst pipe alert in the confessional. Leave by hand, return through Antiquities and the Service corridor, and try to turn the Storage valve. Compare sprint and sneak, a missed grip and a full turn, then check Camera 8. Keep the patrol, controls and level 3 unchanged. Do not install the lower sill from depth alone.

STATED: [Use a managed cloud GPU whenever it helps](../addenda/03-cloud-only.md). The earlier allocation refusal was already reported. Do not repeat it, use Runpod without permission or render on a personal computer. Keep the [installed instructions](lead-1193-sill.md#what-the-player-gets) and [all three sarcophagus outcomes](lead-1192-ledge.md#the-three-routes).
