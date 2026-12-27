# The Listener below the office locker slot

Horror VR Game · R780 · Dec 27, 11:51:28 AM MT · Rough Phase 5, hiding by hand

MEASURED: At the start of the search, the Listener disappeared from both eyes for a third of a second at rest. Looking down alone did not help. Leaning forward kept part of the body in view. Even with a higher viewpoint, the head disappeared at the closest pass. All four long throws ended at dawn. The short throw ended in a catch inside the locker at 5:53 AM.

The blue figure in the pictures is a stand-in. The player can see its ears on the right, then nothing, then its ears again on the left. That break in the view does not mean the Listener has gone away. The safely hidden guard survives because of where the mugs break and when the Listener hears the locker, not because of the angle of the player's head.

## The blind spot

MEASURED: The gap ran from step 42494 through 42513 inclusive. At 60 simulation steps a second, that is 20 steps. The Listener switched from hunting to searching at 42495. On 42496 it was 1.230153 m from the hiding place in plan. The opening gave the stationary guard no sight of any part of it, even through the fading edge.

These are the 640 × 640 checks for each eye on step 42496. Each pair is left / right. The middle of the opening is dimmed uniformly. Its fading edge is a separate band, not part of the clear count. Head samples exclude the ears, jaw and body. A nonzero count does not establish recognition.

| Head movement | In opening | In fade | Head in opening | Head in fade |
| --- | ---: | ---: | ---: | ---: |
| At rest | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Down 28° | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Down and forward | 129 / 129 | 3618 / 3650 | 0 / 0 | 0 / 0 |
| Down, forward and up | 12015 / 12097 | 5883 / 5936 | 0 / 0 | 139 / 139 |

MEASURED: With the downwards look and an 18 cm forward lean, the only part in the middle was the body. Raising the same viewpoint 16 cm added both ears. The 139 head samples in each fading edge had at most 0.220375 of the middle's transmission. At the closest step, 42511, the Listener was 0.951316 m away in plan. Even in the higher view no head sample remained in either eye, although 4,425 / 4,442 other samples were in the opening. A player should not have to stand taller to follow a threat.

### What blocked the view

MEASURED: At rest on 42496 the stand-in covered 48,673 / 49,191 projected samples. The right glove blocked 1,949 / 1,354 and the flashlight 1,348 / 5,248. The solid surround covered all remaining 45,376 / 42,589 samples before the grip was drawn. The grip overlapped 218 / 0 samples, all already hidden. Removing it would recover zero. The top of the exit instruction sat 1 cm below the start of the fade.

The [hiding view](../../src/xr/hide.js) has its own front plane. MEASURED: The lower edge of the middle was 1.374455 m above the floor. The fade went down to 1.328416 m. Rays from the two eyes through the head vertices crossed that plane between 0.815785 and 1.142003 m. Looking down in place changes the part of the scene on screen, not this line through the locker.

The [steel door](../../pipeline/blender/rooms/office.py#L249) is a different surface. The same rays crossed the door plane at heights of 1.063483 to 1.289226 m. The model has shallow grooves, not open vents. MEASURED: A separate two-sided depth pass over 977 front triangles placed metal ahead of all 8,937 / 8,871 otherwise unblocked head samples. The reverse faces were for this independent check only. They did not enter the pictures or change the game.

Decision: keep the installed opening. Lowering the black surround alone would show the Listener through steel. Moving the grip, brightening the creature or forcing a head turn would not fix that physical obstruction. A different front would need a real opening and matching art on both sides. UNKNOWN: visibility under museum lighting, comfort of any lean, and how quickly a player would recognise the threat.

## Following the pass

The four matched replays start at the title, not at a saved camera. On seed 19 the guard fixed the Workshop alarm, the Armour hall keypad and the office recorder on 8040, 21015 and 35025. The [route to the locker](lead-1242-clink.md#the-escape) uses the left glove, a one-metre sprint back from the window, a throw through the doorway, a quiet approach and a pull on H22. The tablet and flashlight stayed off in the locker.

MEASURED: The mugs left the hand at 41805, broke on 41860 and drew the Listener on 41865. The guard gripped at 42169. The entry noise came on the 42255 rule update, with the hidden state in the next step. The Listener reached the locker on 42465, 3.5 seconds after the noise. Its 2.5-second memory of the entry had expired. It searched until 43095. The guard reached dawn at 43186 and the lock dropped.

At rest, left / right samples of the whole stand-in and of the head alone:

| Step | Distance in plan (m) | In opening | In fade | Head in opening |
| ---: | ---: | ---: | ---: | ---: |
| 42466 | 2.33794 | 510 / 586 | 2222 / 2516 | 0 / 0 |
| 42496 | 1.230153 | 0 / 0 | 0 / 0 | 0 / 0 |
| 42511 | 0.951316 | 0 / 0 | 0 / 0 | 0 / 0 |
| 42526 | 1.303727 | 2172 / 2184 | 1666 / 1666 | 84 / 95 |
| 42556 | 2.032475 | 3669 / 3656 | 2639 / 2668 | 617 / 620 |
| 42946 | 2.149993 | 0 / 0 | 0 / 0 | 0 / 0 |
| 43096 | 2.554409 | 3885 / 4077 | 1567 / 1443 | 770 / 788 |

MEASURED: The head returned at the lower edge on the way back. At 42946 there was another loss of the stand-in. This time the world, including the hand and flashlight, accounted for 7,483 / 6,335 samples out of 7,577 / 6,485 projected. Do not attribute the entire search to one blind spot. Neither lean preserves a continuous view through the whole search.

The short throw was a separate night. MEASURED: The Listener reached the guard while the entry noise was only two seconds old. Contact at 42375 led to the catch at 42376. At catch step 24, 0.40 s after onset, the head filled 238,519 / 238,229 samples. All 180 catch states were checked, including the cut to black at step 85. The loss and win both led to the same fresh Night 2.

- Long throw, installed report: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”
- Short throw, installed report: “Night 1: The Listener caught you at 5:53 AM, with 3 of 3 faults fixed.”

## Pictures

Each row is the guard's left and right view on the same step. Blue shows the stand-in, orange its jaw, and the tan bar the exit grip. These are depth comparisons, not game colours or headset footage. No hidden head has been pasted into the view.

- [1729 · Approach](../../deliver/Horror%20VR%20Game%20-%201729%20-%20The%20Listener%20approaching%20the%20office%20locker%20from%20three%20head%20positions%20in%20stereo%20depth%20-%201280x2100.jpg). Follow the ears at lower right. The last two rows show the same moment from nearer the door and then higher up.
- [1730 · Start of the search](../../deliver/Horror%20VR%20Game%20-%201730%20-%20The%20Listener%20at%20the%20start%20of%20the%20search%20from%20three%20head%20positions%20in%20stereo%20depth%20-%201280x2100.jpg). At rest, nothing of the Listener clears the opening. The thin patch in the second row is body. The third row shows more of its back and its ears, not a clear head.
- [1731 · Return, patrol and a separate catch](../../deliver/Horror%20VR%20Game%20-%201731%20-%20The%20Listener%20returning%20to%20view%20and%20a%20separate%20catch%20inside%20the%20locker%20in%20stereo%20depth%20-%201280x2100.jpg). The first two rows are from the long throw. The close-up is the lost night after the short throw, not a cut from patrol to a catch on the winning route.

## Repeat the test

Use the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) with the test tools in this revision and built room data. Run one process at a time in the repository root, with a new output directory. The order of the four long runs matters for the combined hash.

```sh
node tools/lib/louvre-sight.mjs near peek still down
node tools/lib/louvre-plates.mjs labels
node tools/lib/louvre-plates.mjs write out/work/plates537
node tools/lib/louvre-plates.mjs read out/work/plates537
```

- The [input replay](../../tools/lib/louvre-run.mjs) keeps the original resting quaternion and records camera centres and attitudes separately. Beginning at 42376 the movement eases in over one second and eases out before dawn. The 28° look is measured from horizontal. No input tracks the creature. The guard stays put and all four replays match on the nine moving meshes, game rules, body, flight, hearing, reports and following night.
- The [sight check](../../tools/lib/louvre-sight.mjs) scans both eyes at 160 × 160 from 42316 through 43185, 3,480 paired steps in total. It intersects sample-centre rays with the indexed triangles of the real fade. It compares the filtered world against the full depth reader at seven 640 × 640 steps per run, 28 paired checks. The 20-step gap comes from the continuous lower-resolution scan, not 20 high-resolution frames.
- The [picture comparison](../../tools/lib/louvre-plates.mjs) regenerates 9 paired views, including the short throw. Read mode compares the images and record byte for byte. The [manual route](../../FLOWS.md#watching-the-listener-from-the-office-locker) separates gameplay checks from diagnostic counts.

MEASURED: Combined scan 9c7874e4714a1d12dde3284fa77b39d80ded77f706c516aca7e88552aa6ada5b. Anchor rows 3791f5d1a7803af0846b474cb6517ff322b81bef65556cf31a1a1f6159a0db7e. Inputs 187d0f60846758863c8ab26667cf9840951cb7cf24e81c73662de806781b4532. Mesh motion ea1a6b9eda4ad33416b5a0a26ac4d7edb4f2c814fb58f3c71ec40ab42a478dfe. Rules 710f5f7a643eb01a0cd09a52f6c4ac3c1718d537f7a746dcdbd7bce623d4d9bf. Next night a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8. Picture inputs 4febc56127a3a82c6583f2686f3af4ea3f088c1143c33e406a891b5e696bc347. Evidence 2b29773b3d9ea99c7ca3efcfb0fb4d4bfb3343c855a3442390a73bcd173c241b. Picture record c419be76eea7d877944a984cf81840fc2be0c2c6e3b326f4d648a653b6337f7b. Matched scan and pictures d9d069a79679751e83a7d0df724f43030eadb07188f9b74a49f77e14ebdd4b79.

### What failed during the checks

The initial loose-object inventory had an incomplete awk expression. Its corrected read did not change Git. The first input test rebuilt a resting quaternion and changed its last bits. Preserve the source value. A second test rounded a height before applying the Float32 reference-space offset. Compare the actual transformation instead.

MEASURED: A signed zero on the north facing first failed a strict comparison. The grip test then mixed total overlap and newly blocked samples. Count all overlap separately from the depth winner and from what would be visible without the grip. Looking down shares eye centres with the resting view, so a third check now tests orientation independently. The completed scan kept all four poses distinct. No game code changed to satisfy a test.

## The next run

MEASURED: The delivered-image replay began with 2,103,712 KiB free. The minimum for a lit browser was not available. Preserve the [sarcophagus check](lead-1196-crosshand.md#what-changed-hands), [lock landing](lead-1240-keel.md#what-changed) and [doorpost findings](lead-1244-jamb.md#how-contact-works). Neither the prior collision trial nor a change to this door is installed.

R781: check approvals, remote, locks, prior receipts and free space first. Prioritise Phase 2 step 17: check the game-only playtest route and its contents against the installed game. Distinguish the existing private link from a verified signed-out address. Do not make a new public release. Preserve the reserve, original files, hard links and history. If space permits, run the outstanding lit sarcophagus test with each hand and lid. Otherwise extend the installed seed 19 escape: push out of H22 by hand during the search or after the patrol turn, then run for the front doors. Keep a quiet exit and the hidden win as controls. Follow the Listener and the chain to the report without steering the head or moving the enemy. No more isolated throw or stationary locker repeats.
