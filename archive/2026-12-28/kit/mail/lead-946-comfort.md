# Lead 946 · Dec 18, 2026 · Settings, the dark border and the night clock

MEASURED: the old game told the player a setting was saved even when Chromium had refused the write. In the [tested merge](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b0c02c40e28e507917801d1e70f5a5d059040382) a star identifies the affected row. The change works for that visit. After a failed save the next page still uses the old choice. The warning does not fix a separate problem: the optional border can hide a creature that is in view.

- [729 · What disappears on the next turn](../../deliver/Horror%20VR%20Game%20-%20729%20-%20The%20Statue%20at%20the%20edge%20of%20both%20eyes%20before%20and%20after%20a%20reload%20-%201280x2054.jpg)
- [730 · When a VR setting is temporary](../../deliver/Horror%20VR%20Game%20-%20730%20-%20VR%20settings%20when%20the%20browser%20refuses%20a%20save%20and%20after%20a%20successful%20retry%20-%201280x1924.jpg)
- [731 · The minute on Camera 4](../../deliver/Horror%20VR%20Game%20-%20731%20-%20Camera%204%20and%20the%20corrected%20minute%20on%20the%20tablet%20at%2026%20seconds%20-%201280x1736.jpg)
- [732 · The same catch before and after the correction](../../deliver/Horror%20VR%20Game%20-%20732%20-%20The%20same%20Statue%20catch%20at%2062%20seconds%20before%20and%20after%20the%20clock%20fix%20-%201280x1810.jpg)

## When the player switches the border off

MEASURED: five visits per control scheme, with one browser tab and the same origin across four reloads. The first visit saved the settings. On the second visit a separate temporary item filled real Chromium storage. Adding one more character failed. The game's own change from `true` to `false` also needed one more character. We confirmed the refusal and the unchanged saved line, then removed the filler. The player used the new choice, reloaded, tried again with space available and reloaded again.

| Visit | Border in use | Border stored | What the player saw |
| --- | --- | --- | --- |
| First save | On | On | No warning |
| Change while full | Off | On | Old standing board said kept. New seated board marked only the border and said “not saved: for this visit only” |
| Reload | On | On | Old choice restored |
| Second change | Off | Off | Accepted, no warning |
| Last reload | Off | Off | Setting survived, no warning |

The standing run used the [previous build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), Y and the right flashlight. The seated run used the revised game, B after switching the flashlight to the left, and all seven rows. These are different setups, not identical before-and-after pictures. The unchanged seated comparison is between the two off states on the revised game. In the board texture, 2,072 pixels changed for the notice, 127 for the star and none elsewhere. The height line stayed intact. The last two board textures matched.

MEASURED: a simulated seated height of 1.18 m gained 0.44 m to reach 1.62 m. A held stick produced one 45° snap, not a series of snaps. The standing controls turned 18° and then 36° in the same two intervals. Both returned to the starting direction. Twelve forward steps moved 0.40 m. The flashlight, crouch, rise, tablet and return all responded with each hand assignment. The desktop test on the previous build changed speed and vertical direction through the actual buttons. The temporary vertical choice disappeared after reloading. With a successful write, speed 7 of 12 and normal vertical look survived. The loudness row stayed at 9 of 10; playback was off.

MEASURED: the warning reached both submitted eyes. In a pair of 320 × 320 images with the seated board in the same position, 202 left-eye and 199 right-eye pixels changed at the notice. Another 11 and 13 changed at the star. Nothing else changed. The small notice spans just six pixel rows in this test. The board texture in the attachment is easier to read than the view in the emulator.

## An enemy still disappears at the edge

MEASURED on the old game: after the ordinary control sequence we staged the Statue stand-in six metres from the guard in the Great Hall, away from the settings panel. With the flashlight on and the displayed view turned 40.5° left, the body was still inside the right edge of both eyes. Removing it changed 7,541 pixels on the left and 7,579 on the right. After reloading with the border on, removing it changed zero pixels in either eye. Restoring the body exactly restored both photographs. This was a held comparison at 640 × 640 per eye, not a live pursuit.

The [other two sizes and all three stand-ins](lead-923-turn-visibility.md) failed earlier. Keep R442 and QA 16 open. The border is off by default. The two source changes in this merge do not touch the mask or add a way to see through scenery. UNKNOWN: readability, comfort and performance on a physical Quest 3.

## The clock the guard sees

MEASURED: the [night clock](../../src/game/session.js) now counts elapsed whole minutes before it separates hours and minutes. On the regular night, 138 of 359 changes had been one update late. Now none were late at the 2,880 tested instants. The separate 12-second control had no errors in its 48 ticks. Both controls also reached 6:00 AM. A catch at 719.75 seconds still reads 5:59 AM; non-catch dawn reports 6:00 AM.

MEASURED: the Camera 4 tablet showed 12:12, **12:13** and 12:13 AM at 25.75, 26.00 and 26.25 seconds. At the middle instant the old tablet was still showing 12:12. The session, letters on the tablet and digit projected onto the screen agreed at all nine samples around 24, 26 and 28 seconds. This is a flat browser with Quest graphics. The prior visit was in the corridor, the new one in the office. The comparison concerns the clock only.

MEASURED: two full source replays on the same inputs each contained 43,186 movement steps and 2,880 rule updates. The old and new paths, non-clock callbacks, cue requests and outcomes matched. The guard with no repairs stayed locked in; with three repairs the chain dropped. The three Statue catches at 61.75, 62 and 62.25 seconds kept their original movement and rule observations and now read 12:30, 12:31 and 12:31 AM in the session. These are replays, not new human nights.

MEASURED in the compiled desktop game: the guard walked the same 378 steps from the office as [in the previous check](lead-945-reports.md), switched off the flashlight at 60.50 seconds and was caught at 62.00. The title now said **12:31 AM** on return and five seconds later. The history kept that time into Night 2. The solid lettering matched the earlier 62.25-second control. Only three solid-colour samples differed against the old 62.00-second line, all on the changed digit. A new press of Space was still necessary to begin Night 2. This does not establish what the revised stereo catch report looks like.

## Separate VR checks

MEASURED by reading the VR builder's retained reports, not rerunning its test child: 7 of the same 24 checks passed before the change and all 24 after it with a simulated store. The 15 ordinary settings checks also passed in emulation. The browser quota and reload tests described here were independent of those reports. The two gameplay files are the common clock and the settings board. No test child went into the game.

## Scope

See the [reproduction procedure](../../FLOWS.md#what-survives-a-reload-and-when-the-minute-turns-lead-946). The lead tests were local and scripted. The emulator ran on software graphics. A browser refusing a write is measured here, not its frequency on any user's device. A browser that silently drops an apparently successful write was not simulated. The warning after a refused write is distinct from the standing board's default wording before a first write. The latter and the unconditional promise in the VR guide remain wording work. No deployment, physical headset result, quality score or film render follows from these checks.
