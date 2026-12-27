# Hitting the top of the office doorway

Horror VR Game · R778 · Dec 27, 10:22:15 AM MT · Rough Phase 5, throwing and hiding by hand

MEASURED: The high throw bounced back and broke on the office floor. The Listener caught the guard in the locker two seconds after hearing the guard get in. A flatter throw cleared the doorway, broke in the Lobby and gave the guard time to survive until dawn. The result held for either hand in an isolated controller test. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still lets the high throw pass through the plaster. Do not count the trial as an installed fix.

## The two throws

After the third repair, take the stack of mugs from the Security office shelf. Sneak to the window, look right and sprint backwards one metre. The Listener starts hunting. Stop, throw through the doorway and sneak back to the middle locker. Take the handle, pull just over 20 cm and let go. The question is whether the crash bought enough time, not just whether the door shut.

MEASURED: Both runs start at the title on seed 19. Pickup is on step 40972. The sprint ends on 41775. The mugs leave the glove on 41780, moving horizontally at 10.2 m/s. For a given hand, replacing only the vertical positions of the throwing wrist in the input recording recovers the original recording exactly. No change to the turn, footsteps, release step, hiding input or later head movement.

- High, 4.65 m/s up. The rim hits the office face of the trim during step 41797. The stack changes direction, travelling back into the office at 1.02 m/s. It hits the floor and shatters at 41835. The Listener follows the crash, then hears the locker 7.21 m away by the walkable route. It catches the guard inside on 42345. The report says 5:52 AM with all three faults fixed.
- Flatter, 3.98 m/s up. The mugs pass under the trim, clear the opening and hit the Lobby floor at 41840. The Listener first responds on 41850. It hears the same locker from 11.08 m away. It reaches the guard on 42450, gives up on 43065 and the guard reaches dawn on 43186. The chain drops.

MEASURED: Both entries register on 42225. The Listener remembers the noise for 2.5 seconds. On the rebound it arrives after 2 seconds, still inside that window. On the clear throw it takes 3.75 seconds. The extra 1.75 seconds come from where the mugs land and how the Listener moves, not from a longer hiding grace period.

### Where the stack lands

MEASURED: The five paired trials use the same horizontal speed. Left and right launches start 7.96 mm apart along the line of flight. Coordinates are metres along the museum's x axis. Arrival time is measured from hearing the locker, not from hearing the mugs.

| Upward speed | First contact, left / right | Floor x, left / right | Floor step | Crash heard | Arrival after entry | Ending |
| ---: | --- | --- | --- | --- | --- | --- |
| 4.65 m/s | Office face / same | 25.072 / 25.071 | 41835 | 41835 | 2 s | Both caught |
| 4.14 m/s | Bevel / same | 26.150 / 26.151 | 41822 | 41835 | 3.25 s | Both dawn |
| 4.05 m/s | Underside / same | 31.900 / 31.908 | 41834 | 41835 | 2.75 s | Both dawn |
| 3.985 m/s | Lobby edge / clear | 32.331 / 33.148 | 41836 / 41840 | 41850 | 2.75 / 3.75 s | Both dawn |
| 3.98 m/s | Clear / clear | 33.140 / 33.148 | 41840 | 41850 | 3.75 s | Both dawn |

MEASURED: At 3.985 m/s, the left grip produces a graze on the Lobby underside on step 41800. The right grip clears by 0.223 mm. At 3.98 m/s the measured gaps are 1.495 mm and 1.921 mm. These are model clearances on one route, not a test of human accuracy. A single rule that stops every high throw at the opening would turn a glancing hit into a false rebound.

## Pictures

- [1723 · Contact and rebound](../../deliver/Horror%20VR%20Game%20-%201723%20-%20Office%20mugs%20striking%20the%20door%20frame%20and%20bouncing%20back%20under%20a%20work%20light%20-%201280x2100.jpg). The same left-hand throw before contact, at the exact contact between movement samples and after it starts back. The centre view is a reconstruction from the collision time, not a frame the player saw.
- [1724 · Shattering on the floor](../../deliver/Horror%20VR%20Game%20-%201724%20-%20The%20last%20step%20in%20the%20air%20and%20the%20broken%20mugs%20on%20the%20office%20floor%20under%20a%20work%20light%20-%201280x1400.jpg). One step above the office floor, then the broken pieces. The mugs stay whole at the door. The floor still causes the single break and noise.
- [1725 · Same view, two outcomes](../../deliver/Horror%20VR%20Game%20-%201725%20-%20Two%20throws%20at%20the%20same%20instant%20and%20the%20Listener%20catch%20after%20the%20bounce%20in%20stereo%20depth%20-%201280x2100.jpg). Top: clear throw. Middle: rebound at the identical head pose on 41808. Gold marks only visible mug surfaces. Bottom: the Listener stand-in 0.30 seconds into the locker catch after the rebound. This is not the ending of the clear throw.

MEASURED: The [work light](../../tools/lib/soffit-lamp.mjs) isolates the actual stack, surrounding plaster section and floor test. The [stereo check](../../tools/lib/soffit-plates.mjs) uses the recorded eyes, not the inspection camera. It sampled 13 poses, 26 eye views. The first two stereo rows show 179/180 and 511/505 surviving mug samples, respectively. Neither the work light nor the depth view represents game lighting. UNKNOWN: recognition in the lit game, real controller comfort, headset speed and sound audibility.

## How contact works

MEASURED: The [original loft control](lead-1242-clink.md#the-high-throw-fails) still penetrates the wall with 1,032 model vertices on 41798 in both hands. The [isolated loader](../../tools/lib/soffit-room.mjs) checks the original files before changing the flight calculation in memory for N31 alone. The ordinary floor queue, shatter, hearing, pathfinding, locker, catch and dawn rules still run. Nothing writes to a player or creature pose.

MEASURED: The [sweep](../../tools/lib/soffit-sweep.mjs) reads 1,568 stack vertices and 688 nondegenerate triangles, and 40 plaster triangles from each side of doorway D21. For each candidate pair, find when the projections overlap on all separating axes during one step. Take the earliest contact. The high throw first meets office_plaster#379 at fractions 0.398786 and 0.351965 of step 41797. Its base is then at x 25.727794 m. The actual left rim touches plaster at x 25.796 m, height 2.250 m. Use the rim rather than the base or a guessed door height.

STATED trial choices: the stack stays upright, without spin. Restitution 0.10 and friction 0.35 are test settings, not measured properties of ceramic. Apply the response only after contact and use the remainder of that same step. Reject a second contact in that remainder rather than miss it. This is limited to the centre band of one opening. No claim about side posts, other props or other doors.

MEASURED: A [separate check](../../tools/lib/soffit-proof.mjs) projects each swept triangle into side elevation. It checks both sides of every rebound and the lines between the actual displayed positions. Each claimed impact also needs a touching vertex on the named 3D wall triangle. The [flight record](../../tools/lib/soffit-flight.mjs) independently advances the measured velocity, checks the drawn pose, and checks all 1,008 vertices of the fragments. Their bounds run from floor level to 40 mm above it.

### What failed during the checks

MEASURED: The old test required a sound graph point within 30 cm of the landing. The underside landings were 35.33 and 36.12 cm from their point. The bevel landings were 30.41 and 30.27 cm away. Each point was in the correct half-metre cell, with no blocked 10 cm cells between it and the landing. For these two routes the isolated reader now checks the actual cell and every fine cell in the intervening rectangle. Every trial also checks the saved target independently. No game hearing rule or distance was changed.

MEASURED: The first comparison reader tried to parse only part of an archived JSON record. The corrected reader recovered all 20 earlier results. A separate comparison treated rounded negative zero as different from zero after a JSON round trip. It now compares both at the same six-place precision with a single zero representation. Both failures remain recorded.

## Repeat the test

Use Node 20.20.2 from the repository root with the installed game data. Run the pairs in order, one process at a time. For the pictures, choose a new folder directly in out/work. The read command repeats both starts and compares the output rather than displaying a saved sheet.

```sh
for hand in left right; do
  node tools/lib/soffit-check.mjs "$hand" cast short || exit 1
  node tools/lib/soffit-check.mjs "$hand" last late || exit 1
  node tools/lib/soffit-check.mjs "$hand" high miss || exit 1
  node tools/lib/soffit-check.mjs "$hand" under bevel || exit 1
  node tools/lib/soffit-check.mjs "$hand" split loft || exit 1
done
node tools/lib/soffit-plates.mjs write out/work/repeat535
node tools/lib/soffit-plates.mjs read out/work/repeat535
```

MEASURED: The [controller check](../../tools/lib/soffit-check.mjs) made 20 recorded starts and checked 857,840 movement steps. Eight ordinary control runs matched the earlier records exactly, including the [last safe release and the one-step-late catch](lead-1242-clink.md#the-last-release). Two stock loft runs reproduced the fault and are excluded. Of ten new throws, 7 hit plaster and 3 cleared. The 18 valid runs produced 12 dawns and 6 catches. All reached the same fresh Night 2 state after the report and title. These are selected scenarios, not a player win rate. The 60 Hz movement and four rule updates per second are simulated clocks.

- MEASURED: New input pairs ee45ef7d9ab886bbf8d3852d0c34c4d55302920d86d1d024fcf3017f7b1101f4. All records f407c03bdff2be4e66a99229706bbe75c495dff4129e7d149e5d62c6083bb3d1. Common Night 2 state a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8. Flights 21f6cda80502f4da312939e9bb1483f0288cfc5166dc89168ce02d98990e34a8. Hearing bb73d38a32b5a06dbc68eba3f4a06d6359fe3ed27f9955a2ade26deefc79961d.
- MEASURED: Stereo 50300b796dc84aa459f3eb8993a3a628f27983115e3d5ebed6c847a617e0e93b. Illustrated inputs 372063d05b4b6c7642af3338c6fa18d209bd82eaf5ebc654f1b6e9a6036ecb9f. Picture evidence 6c9422dcfa423af558a9c3513ff24f69f3c43f30867c2a93d65328f444fa00d8. Joined checks 38d1885cc234239531edc845fe156df1972dc76e53b9373024da2168ec20481f. Picture record b89021a96848713c74f768162c9dda50973d506488b1a7b13bed5a440dcd0547.

## The next run

MEASURED: The delivered picture check began with 2,103,640 KiB free, below the lit browser threshold. The [sarcophagus lids](lead-1196-crosshand.md#what-changed-hands), [dawn lock](lead-1240-keel.md#what-changed) and [locker sightline](lead-1242-clink.md#pictures) remain open. No change to the installed game or public release.

R779: check approvals, GitHub, free space and earlier receipts. Recover browser space only from verified reversible copies of builder-owned data. Preserve originals, links and histories. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each grip, with and without the Listener at first ear, head, foreleg, last light and black. Otherwise turn the door test into a small browser-ready collision candidate, not another replay of the same arc. Use the actual doorway profile, handle off-centre throws and the side posts, and bound the work per movement step. Keep ordinary throws and the locker escape intact. Check both hands on a centre hit, edge hit, near miss and clear throw. Leave the installed game alone until the required checks pass. Never steer the head, move a creature, change hearing or show it through solid walls.
