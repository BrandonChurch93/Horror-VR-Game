# Aiming past the office doorposts

Horror VR Game · R779 · Dec 27, 11:16:53 AM MT · Rough Phase 5, throwing and hiding by hand

MEASURED: With either hand, a direct hit sent the mugs back into the office. The Listener caught the guard in the locker at 5:53 AM on one side and 5:52 AM on the other. Graze the inside edge instead and the mugs break in the Lobby. The Listener reaches the locker a quarter-second too late and the guard survives until dawn. These are simulated controller nights in an isolated test. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still lets the mugs cut into the plaster. No change to the live game.

## The two throws

Follow [the office escape](../../FLOWS.md#aiming-past-the-office-doorposts) after the third repair. Take the mugs off the low shelf, sneak to the window and sprint backwards one metre. The Listener starts hunting. Throw toward the Lobby, turn away and sneak back to the middle locker. Pull the handle just past 20 cm, let go and stay inside.

MEASURED: On seed 19 the guard takes the stack on step 40972, stops running on 41775 and releases it on 41780. The two north throws have the same forward and upward speeds, 10.2 and 3.4 m/s. The sideways speed changes from 2.45 to 1.765 m/s toward the post. Returning just the wrist heights and sideways positions to the [original high throw](lead-1243-soffit.md#the-two-throws) restores its recorded inputs exactly. The player does not turn, move or hide any earlier for the easier escape.

- MEASURED: Head-on, the stack hits the office face of the north post on 41797 and travels back at 1.02 m/s. It breaks on the office floor on 41831. The Listener reaches the locker 2.25 seconds after hearing the guard pull it open, catches the guard inside on 42360 and ends the night at 5:53 AM. At the south post the catch comes on 42255, half a second after the locker noise, at 5:52 AM.
- MEASURED: On the graze, the stack clips the inside of the north post on 41800 and still travels forward at about 9.52 m/s. It lands in the Lobby on 41834. The south graze touches on 41799. Both times the Listener reaches the locker 2.75 seconds after hearing it open, gives up on 43020 and the guard reaches dawn on 43186.

MEASURED: All four throws give the Listener one floor crash on 41835 and the same locker noise on 42225. Its memory lasts 2.5 seconds. The two north runs finish a quarter-second either side of that limit. What changes is where the stack lands and how far the Listener has to come back. The post does not cause an extra crash or a second break. These are hearing events in the rules, not an audio test.

### Where the stack lands

MEASURED: Values separated by a slash are left grip / right grip. A single value means both gave the same result at the precision shown. Contact and floor times are movement steps. A plus sign joins successive contacts on one throw. Floor x is the landing coordinate in metres along the museum's x axis. Arrival is measured from the locker noise, not the crash.

| Throw | Contact step(s) | Floor x | Floor step | Crash heard | Arrival after locker | Ending |
| --- | --- | --- | --- | --- | --- | --- |
| Direct, north | 41797 | 25.112 / 25.111 | 41831 | 41835 | 2.25 s | caught |
| Direct, south | 41797 | 25.153 / 25.152 | 41831 | 41835 | 0.5 s | caught |
| Graze, north | 41800 | 31.725 / 31.733 | 41834 | 41835 | 2.75 s | dawn |
| Graze, south | 41799 | 31.710 / 31.718 | 41834 | 41835 | 2.75 s | dawn |
| Near miss, north | Clear | 32.120 / 32.128 | 41834 | 41835 | 3.75 s | dawn |
| Near miss, south | Clear | 32.120 / 32.128 | 41834 | 41835 | 3 s | dawn |
| Bevel, north | 41797 + 41797 / 41797 | 26.854 / 25.886 | 41833 / 41832 | 41835 | 1 s / 3 s | caught / dawn |
| Bevel, south | 41797 / 41797 + 41798 | 25.889 / 25.858 | 41832 | 41835 | 3 s | dawn |
| High centre | 41797 | 25.072 / 25.071 | 41835 | 41835 | 2 s | caught |
| Clear | Clear | 32.120 / 32.128 | 41834 | 41835 | 2.75 s | dawn |

MEASURED: The two grips release 7.96 mm apart along the flight path. The near misses clear the opening without a bounce. Shifting the entire passing path sideways toward the post first produced contact at approximately 0.907 / 2.273 mm for the north side and 1.563 / 2.968 mm for the south side. These are lateral shifts, not shortest distances to plaster or measurements of human precision. Each shift was bracketed with 14 bisections between 0 and 5 mm.

MEASURED: On the north bevel the same intended throw gave two contacts on step 41797 with the left hand, but only one with the right. The Listener reached the locker after 1 second on the left and 3 seconds on the right. The guard was caught only on the left. On the south bevel the right throw touched on two successive steps and both guards reached dawn. This is why the two releases are tested separately. These selected throws do not establish an advantage for either hand.

## Pictures

- [1726 · Direct hit](../../deliver/Horror%20VR%20Game%20-%201726%20-%20A%20direct%20hit%20on%20the%20office%20doorpost%20and%20the%20rebound%20under%20a%20work%20light%20-%201280x2100.jpg). Left grip, north post from the office. The stack approaches on 41796, strikes the flat face between samples and is already heading back on 41805.
- [1727 · Graze](../../deliver/Horror%20VR%20Game%20-%201727%20-%20A%20glancing%20throw%20past%20the%20same%20post%20and%20into%20the%20Lobby%20under%20a%20work%20light%20-%201280x2100.jpg). Left grip, same post viewed from the Lobby. The rim brushes the inner return and the stack continues through the opening. The middle row of each work-light sheet reconstructs the contact instant rather than the next displayed frame.
- [1728 · Two throws and a catch](../../deliver/Horror%20VR%20Game%20-%201728%20-%20Two%20paths%20past%20the%20doorpost%20and%20the%20Listener%20catch%20after%20the%20rebound%20in%20stereo%20depth%20-%201280x2100.jpg). Above and middle: the guard's eyes on 41808 with the glancing throw and the direct hit, respectively. Gold marks only the visible mug surfaces, not a path through the wall. Below: the Listener stand-in 0.30 seconds into the direct-hit catch. This is not the ending of the graze.

MEASURED: The [inspection light](../../tools/lib/jamb-lamp.mjs) isolates the actual stack and doorway section. The [stereo depth views](../../tools/lib/jamb-plates.mjs) use the recorded guard lenses and opaque surfaces, with 13 poses and 26 eye views. On 41808 the graze left 164 / 162 visible mug samples in the two eyes, the rebound 404 / 404. The head of the Listener stand-in is visible in both eyes at the illustrated catch. Neither test reproduces museum lighting. UNKNOWN: recognition in the dark, physical Quest comfort and performance, audio audibility and the revision served by the playtest.

## How contact works

MEASURED: The [test loader](../../tools/lib/jamb-room.mjs) checks the originals and changes only flight handling for the office mugs, N31, in memory. The [collision module](../../tools/lib/jamb-contact.mjs) reads the upright stack and both sides of D21, including the header, flat posts, sloping edges and low returns. It builds two trees of bounding boxes over 688 mug triangles and 337 triangles from the doorway. A moving pair is rejected when its boxes cannot meet within the step. For the remaining pairs it checks moving vertices against faces and edges against edges, then uses the earliest impact. A second impact can occur before the same movement step ends.

STATED trial choices: Keep the stack upright without spin. Use restitution 0.10 and friction 0.35, not measured ceramic properties. Use the remaining fraction of the step after each impact. Leave the original grid in charge outside this doorway and the original floor event in charge of shattering. Stop the test on ambiguous starting contact or an exhausted limit rather than returning a partial bounce. This is not general collision handling for the rest of the museum.

MEASURED: A separate [triangle projection test](../../tools/lib/jamb-proof.mjs) checks the flight and each remainder without the two trees or their intersection routines. Each claimed contact point has to lie on both named triangles. The [flight observer](../../tools/lib/jamb-flight.mjs) checks the actual drawn stack against the simulation, the four grip samples, floor event and all 1,008 fragment vertices. The [controller replay](../../tools/lib/jamb-toss.mjs) checks the hearing target, movement, end report and start of the next night. No player or creature was repositioned to make the throw work.

MEASURED: Per movement step the caps are 16,384 tree visits, 1,536 triangle pairs and 3 contacts. Peaks during the controller nights, in the same order: 3841, 628, 2. The [browser-target pack](../../tools/lib/jamb-budget.mjs) is 5,106 bytes with Three.js external. Source and packed code agreed on 2,100 steps across 60 synthetic probes, with separate peaks of 3,841 visits, 628 pairs and 2 contacts. Deliberately reducing each limit to one rejected the overrun and left the next step clean. Starting exactly in contact was also rejected. This checks the work done, not frame time in a browser.

### What failed during the checks

MEASURED: The first selection left three low paths outside the checked volume. Including both lower returns brought all 28 nominal arcs within the test. The first limit test found inconsistent refusal reporting. The corrected result and work counters now agree. These failures and their corrected runs are retained separately.

MEASURED: The first locker observer required a full second of views after entry. The south rebound produced a genuine catch sooner. The observer now checks every available fade sample up to the earlier of the requested view and the last playable step. It requires a complete fade and a recorded catch for a shortened sequence. No frame of the catch is counted as an extra moment of safety. The earlier short-pipe inspection has UNKNOWN completion and is excluded. Its full rerun completed.

## Repeat the test

Use Bash and Node 20.20.2 from the repository root with the built game data. Run one simulation at a time. Choose fresh directories for the logs and pictures. Pass the ten logs to the separate flight comparison in the order shown, left then right for each pair. Read mode regenerates and checks the pictures.

```sh
set -eo pipefail
mkdir out/work/repeat536-flights
logs=()
node tools/lib/jamb-budget.mjs
for hand in left right; do
  node tools/lib/jamb-room.mjs "$hand" cast short
  node tools/lib/jamb-room.mjs "$hand" last late
done
for pair in "postN postS" "edgeN edgeS" "high clear" "nearN nearS" "twice bevel"; do
  for hand in left right; do
    log="out/work/repeat536-flights/$hand-${pair%% *}.out"
    node tools/lib/jamb-toss.mjs "$hand" $pair | tee "$log"
    logs+=("$log")
  done
done
node tools/lib/jamb-budget.mjs "${logs[@]}"
node tools/lib/jamb-plates.mjs write out/work/repeat536
node tools/lib/jamb-plates.mjs read out/work/repeat536
```

MEASURED: 28 complete simulated controller nights, 1,198,918 movement steps to night end, 17 dawns and 11 catches. All reached the same fresh Night 2 state. The eight ordinary controls matched the prior long, short, [last safe and one-step-late throws](lead-1242-clink.md#the-last-release) exactly. The 20 new throws gave 14 hits, 16 distinct contacts and 6 passes without contact. These are selected tests, not a player success rate.

MEASURED: Separately, replaying those 20 launch packets through the original flight function found plaster intersections on the 14 contact throws. The other 6 landings matched. The packed trial reproduced the contact times and landings from the controller runs. These checks start at release, not at the title, and are not additional nights. Movement at 60 Hz and four rule updates per second are simulation clocks.

- MEASURED: Module 70fd878f68352ce3c9488da0c94632d23775eca48ea0dd499d478381cb551d05. Browser pack 5fea071a0a2a8cec60a8c99c211997a8ffc0626df4ed299780d22652055672a2. Launch comparison 1376d146323d3ecd704c38bfe90458debafda02e698b91f8a36f1baa3a63cddd. New input pairs 55c7598af6e1ecbbb4350f341ee35f1ccdd1bd7178f28ba811c2f2a737f45dc4. Paired records e03aaa63e7dc5e49e159e2ca1f65370b84c39aeeae03f579940974ebff65acda. Night 2 a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8. Flights a958181c98611b71df4314df5b4d45835696b566d2021ab3f09c10e2ee73ba7a. Hearing ad3d4c2b7bd0031599c15f338adbb4a66175252e503a73894442650b7c40ca61.
- MEASURED: Stereo 9005f616c6aba3849b2fb880a74d7546ab4645fae0f64e888b5a36eb8a328066. Illustrated inputs 1a8467a5bab93d21a7bda776f30aa20a7d7a625916087aef0aa244dfd8fa6815. Picture evidence c4304a27ce5bb6761b6be48f5f5a67e12d2d951099b1fbcae981904f16681cd6. Joined checks f0e19e8e32b843e63fe30ae2cc2f45a0c2907b7158bdb5e8f18ea319f0164dfd. Picture record a3705be70434bdf45590f242a9dab083a4b18921336d1fbe12ef57cbf176370b.

## The next run

MEASURED: The delivery check began with 2,103,208 KiB free, below the lit browser threshold. The [sarcophagus lids](lead-1196-crosshand.md#what-changed-hands), [dawn lock](lead-1240-keel.md#what-changed) and [locker sightline](lead-1242-clink.md#pictures) remain open. No public release.

R780: check approvals, remote, receipts, locks and free space. Keep the space reserve, original files, hard links and history. Above 2,125,824 KiB free plus output, compare both sarcophagus lids in lit VR with each hand and with and without the Listener at first ear, head, foreleg, last light and black. Otherwise return to the installed long throw on seed 19. Find what hides the Listener at the office locker on 42496. Follow it from approach to departure with both eyes, compare a natural lean or turn with the still view, and try one reversible change to the real opening only if solid parts allow it. Keep the short throw and the catch as controls. Do not steer a player's head, move a creature, change hearing or draw through a solid panel. No more repeats of the same throws in isolation.
