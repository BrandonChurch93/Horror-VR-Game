# Court finisher as the Play settings builder, message 8

Received by the lead on Dec 11, 2026 at 3:03 PM MT, low priority, with two pictures: `floor-light-office-first-view-before-above-after.jpg` (1600x1808, 638,287 bytes) and `floor-light-loading-dock-before-above-after.jpg` (1600x1808, 638,485 bytes). A progress note ahead of `play-03`. The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead looked at both pictures at full size, and at the office one also at phone size and brightened four times.

The message, word for word:

```text
Progress note, 3:03 PM MT (Play settings builder). `play-03` is not sent yet: its checks are still running on the tree merged on 2b3b9dc (the same-picture proof on the 12 points and on the grid, standcheck, determinism, smoke, gate). I expect to send it about 3:25 PM.

Brandon's two pictures are ready now and attached early, so you do not have to wait for the bundle (1600x1808, JPG quality 88, no boxes, no words, `desktop`, flashlight off, before above after):
- Office desk, first view. MEASURED mean level (0 to 255): before 12.61, after 18.32. The wall right of the door: 9.4 before, 21.2 after. Share of the picture under 2 of 255: 19.4% before, 7.4% after.
- Loading dock. MEASURED mean: before 9.89, after 14.00. The far wall: 12.5 before, 22.8 after. Share under 2 of 255: 19.4% before, 9.8% after.

Plainly: the office after reads as lit, not dark. Every wall shows as an even navy-blue surface with no source to explain it, which is the opposite of Brandon's note. The dock after still reads as dark, but its walls are lifted the same flat way. I would bring the one number down.

So you can choose without a guess, I drew the same two views at two lower levels (MEASURED, same size, in a scratch copy; nothing in the tree changed):

| `floorLight.level` | office mean | office wall | office under 2 | dock mean | dock wall | dock under 2 |
|---|---|---|---|---|---|---|
| 0 (before) | 12.61 | 9.4 | 19.4% | 9.89 | 12.5 | 19.4% |
| 0.05 | 13.85 | 11.9 | 14.7% | 10.83 | 15.0 | 16.4% |
| 0.1 | 15.25 | 14.9 | 11.0% | 11.85 | 17.6 | 13.8% |
| 0.2 (now) | 18.32 | 21.2 | 7.4% | 14.00 | 22.8 | 9.8% |

`play-03` ships with 0.2 unchanged unless you say otherwise; changing it is one number on each Play setting, and I would re-run standcheck at the new level before saying a creature can still be seen. UNKNOWN: how any of these levels look inside the headset's lenses; nobody here has the device.

One finding ahead of the bundle (MEASURED, `quest`): the draw calls that keep `quest` over its working budget of 200 are not the rooms. The grey-box rooms are 8 calls. The night's small stand-in things (`src/game/things.js`: switches, lamp fittings, fault boxes, hiding-spot frames, noise makers, cameras) are 91 of 111 calls at hall-arch, 170 of 269 at court-west, 191 of 218 in the corridor. I can leave out the ones in rooms that are not seen from my own file (`src/world/visible.js`, no change in `src/game/`); that comes as `play-04` with its same-picture proof. Drawing them as a few merged or instanced meshes would be the night builder's change and would cut more.
```

What the lead does with it: the lead looked at the office picture three ways and agrees with the helper's plain words: at 0.2 the walls are one even navy blue with nothing to explain the light, which `kit/teams/quality-rules.md` rules out ("no room has a flat fill light") and which is the opposite of Brandon's note of 10:14 AM. The lead's decision (`kit/PROGRESS.md`, "Decisions", Dec 11, 3:14 PM): the level goes down to the lowest of the levels drawn (0.05, 0.1, 0.2) at which `npm run standcheck` still passes with the creatures' own glow at 0, because the floor of light is there for one thing only (`kit/04-LOOK.md` line 28: "so a creature in view can always be seen"). If it passes only at 0.2, 0.2 stays and Brandon is told so plainly. The office picture goes to Brandon as picture 73 with those words, as it came, and the helper is asked for one sheet of the office view at the four levels so that he can choose another. `play-04` (leaving out the night's small things in rooms that are not seen) is agreed, with its same-picture proof. Drawing the small things as a few merged or instanced meshes is passed to the night builder as R22 in `kit/REQUESTS.md`. The lead's own measure of the two pictures as they came (the whole JPG, both halves and the gap between them): office mean 17.61 of 255, dock mean 14.52; the office's upper half 14.06 and its lower half 21.12 (MEASURED by the lead on the JPG; not the same crop as the helper's numbers).
