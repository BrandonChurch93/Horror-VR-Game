# The Lamplighter’s first open mouth

Dec 19, 2026 · Lead 969 · Rough Phase 5 · R476 and R447 · [How to replay the measurements](../../FLOWS.md#the-first-open-mouth-in-each-eye)

Keep [the playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c). Both trials kept part of the head on screen through a last-second crouch, but both removed the open mouth from the start of the catch in each emulated eye. The unchanged close-up at impact hid that difference. Neither change went into the game.

The [approved Lamplighter close-up](../../references/approved/creatures/M47-B.png) and [catch reference](../../references/approved/catches/C5.png) set the target: the hanging mouth must read as part of the creature. The current rectangular opening is only a stand-in. Keeping that opening is a necessary test of the motion, not approval of the face, the scare or the brightness.

## The first opening

MEASURED: start the [seed 7 Loading dock route](lead-968-approach.md#the-same-sprint-and-crouch) from the Security office. Run for eight inputs starting at 3375, release at 3383, crouch at 3387. Keep the guard's movement, lens, light and catch timing. Body read 3391 ends the night at 56.5 s. Offset 0 is the first catch pose, not the impact at +27. Compare the original with B and C separately.

| Crouching view | First framed opening at or after 0 | Columns at 0 | At +2 | At +27 |
| --- | ---: | ---: | ---: | ---: |
| Game, emulated left | 0 | 112 | 136 | 279 |
| Game, emulated right | 0 | 139 | 167 | 272 |
| B, emulated left | +3 | 0 | 0 | 279 |
| B, emulated right | +4 | 0 | 0 | 272 |
| C, emulated left | +5 | 0 | 0 | 279 |
| C, emulated right | +5 | 0 | 0 | 272 |
| Game, either flat setting | +5 | 0 | 0 | 420 |
| B, either flat setting | +5 | 0 | 0 | 420 |
| C, either flat setting | 0 | 75 | 0 | 420 |

The [opening test](../../tools/lib/lamp-approach-onset.mjs) counts columns where the closest creature surfaces run from head through mouth interior to lower lip, with no gap. It uses the recorded projection for each eye, never the two eyes combined. Saved colour samples let the test compare the interior with its two neighbours. On the original stereo screens at 0 and +2 every counted interior sample was darker than its neighbours. At both steps neither trial showed even one such column in either eye.

MEASURED: in B the interior fell outside the left edge through +2 in the left eye and +3 in the right. Its first returning slivers measured 15 and 3 columns respectively. In C it fell outside the left edge of both eyes through +3. At +4 it projected onto 321 left and 134 right sample positions but was covered at all of them. At +5 it had 50 and 53 framed columns. On both flat settings C showed an opening at 0 and +1, lost it at +2 through +4, then regained it. A gain on another screen or at another time cannot cancel the loss in either eye.

MEASURED: the 30 non-black poses per view cover −16 through +12 and +27. Saved full-size RGB exists at −16, −1, 0, +2, +27 and the first black screen. The intervening steps are geometric projections. Flat frames use 1280 × 720 for the saved pictures and 320 × 180 otherwise. Each emulated eye uses 640 × 640. Do not compare raw column counts across those sizes or claim a watched transition. Recognition at +3 to +5, comfort and physical Quest results are UNKNOWN.

## The approach and the retreat

MEASURED: the original lost the head before the catch, from −6 through −1 on both flat settings and in the right eye, and from −5 through −1 in the left. B and C each kept some front head surface at all 30 poses per view with no lost front samples in this run. At +27 the original head, opening and recorded pixels matched both trials. The screens at −16 and first black also matched. First black was +84 flat and +85 in emulation. The title returned at +180.

| Build | Body travel into 0, flat / stereo | Largest one-step increase in floor distance, flat | Same measure, stereo |
| --- | ---: | ---: | ---: |
| Game | 384.771 / 387.031 mm | 384.141 mm at 0 | 385.542 mm at 0 |
| B | 35.505 / 72.915 mm | 173.856 mm at +3 | 176.805 mm at +3 |
| C | 27.569 / 28.915 mm | 233.536 mm at +4 | 199.354 mm at +5 |

These are two different measurements. The first is the length of the creature origin's movement in three dimensions. The other columns measure the increase in its horizontal separation from the guard on consecutive samples through +6. On the original first step the eyes were descending, and the head actually came 60.874 mm closer on the flat route and 42.367 mm closer in emulation. B and C reduced the initial jump but shifted the largest retreat into the lunge.

MEASURED: C passed the placed check at 6,240 positions without a flag or redraw difference. The four-height and standing eye sweeps matched the game. In the actual crouching lenses no face enclosed the eye or cut its near field. The closest surface was the jaw at +27, 125.425 mm on flat, 124.955 mm on the left and 120.635 mm on the right. A stalk vertex with low depth away from the view is not an intrusion into the eye.

On 13 neighbouring routes, 377 samples at each timing, C had no missing head or clipped front samples. It still put head vertices behind the near plane on five routes at half steps and four at whole steps, against three each for B. Both 10-step runs accounted for the extra half-step cases; the standing 10-step run was the extra whole-step case. The minimum front counts were 358 and 469 for C. No lens intrusion was measured. Only the half-step control matches the recorded flat timing. The whole-step sweep is a model check, not a headset visit.

## Standing is a separate control

MEASURED on B: all six saved pictures per player matched the ordinary standing game, 18 matches across flat Quest graphics, desktop and emulated VR. The control also compared poses, cameras, input history and timing. Its first sampled catch opening was +6 on flat and +3 in both eyes. It did not sample every step. All five Film probes (0, 45, 123, 240, 359) matched in normal order, reverse order and a fresh pass. The browser smoke checks passed. Neither the Film probes nor the standing walk tested the missing opening during the crouch.

MEASURED on C: the synthetic standing test changed 16 of 20 starts at each of 0.40, 0.70 and 1.00 m and none at 1.50 m. This is not a standing browser result. Both trials matched the 4,500-run balance comparison. The nine forced losses still show one motion per creature, not three different catches each. C failed the per-eye test before any standing browser, Film or smoke run on C. Those results for C are UNKNOWN.

The comparison reader must reproduce a failed trial exactly. The separate `require` command must reject it: 351strictB and 351strictC both exited 1 with `lost a previously framed mouth opening`. Both had passed the head and motion comparison. Only B had a standing visit. C was rejected on the opening itself, not because the standing visit was absent.

## Attached comparisons

- [800 · Standing walk and impact](../../deliver/Horror%20VR%20Game%20-%20800%20-%20Standing%20walk%20and%20Lamplighter%20impact%20in%20the%20desktop%20control%20-%201280x1600.jpg). Desktop, −15 and +27. B matches the standing control.
- [801 · Crouching two steps into the catch](../../deliver/Horror%20VR%20Game%20-%20801%20-%20Crouching%20in%20emulated%20VR%20two%20steps%20into%20the%20catch%20and%20at%20impact%20-%201280x2100.jpg). Game and B at +2, then B at the matching +27 impact. The side of the head fills the left part of each view without the mouth.
- [802 · First catch pose](../../deliver/Horror%20VR%20Game%20-%20802%20-%20First%20catch%20pose%20and%20trial%20C%20two%20steps%20later%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). Game at 0. C at 0 and +2. The mouth visible above the pale jaw on the first row has left both pictures on the next rows.

MEASURED: the [picture reader](../../tools/lib/lamp-approach-sequence.mjs) reproduced both records. An independent check matched the panel inputs, eye order and saved images. Each sheet was inspected in four full-width strips and at phone width, then rejoined and verified. The three separate shared copies decoded to identical RGB after sharing. Their encoded bytes are not the archival JPG hashes.

## Reproduction record

The two trials have different parents. Each changes only `src/creatures/standins.js` and `src/game/game.js` among game inputs. Keep their local bundles and recordings separate. Neither trial is a parent of this records commit.

| Package | Commit | Tree |
| --- | --- | --- |
| Playable | `5568c0b692f4104e4556a1ac4d800694263bf40c` | `8db0ed0cc9b866e264ea22f5149dcfbb9b089311` |
| B, Night 199 | `85627279ca6e18f70961e8fbc9c7e8755fa37c83` | `fd529ed7af6acb91f8cd58a95ee17c7371d772b0` |
| C, Night 200 | `cb4daa3d17283a49e7b1e6254dd0c1cdd398a62c` | `1307993616cf87f268f5edc9e25bbf89ad2b3098` |

MEASURED SHA-256 digests, relative to local `out/work/`:

| Record | SHA-256 |
| --- | --- |
| run350.json, paired B | `403a7ad044295a96b5f0bfb0d47a46994f86b0068a6cfbb8ca00190d2e334760` |
| run351.json, paired C | `a0d7915928e0fe3753f71d08f3f5f019b158fed91742cb353a164d2e9df867ec` |
| onset351.json, B including standing | `c4767a9eadfebf80f66bf2c242598c13f26be4f6605cf0503e3543243e2a4173` |
| onset351C.json, C crouching only | `6443987a86f794b7ea586d9e654497b60d90ae6b65571d1008899beea82ce4e9` |
| proof261-a/record.json | `b646972eef69f4cb9eef3fcbfb5c575224b8b9603060fee3cf405628fa240c24` |
| proof261-c/record.json | `9d3bcecfc018635cf71ed46f181c957603fd01d55b8a183236bef2b07e652700` |
| jaw350/desktop/visit.json.gz, standing B | `f24919b5ea49caa2a56d85d54bab8f7a6f27e7d093eba4c98d60331f81b98ba3` |
| run350-old/stereo/visit.json.gz, playable | `e1a16299e1493e82548295415947d87d4272805dcf0bad9220c2a97425e41837` |
| run350-new/stereo/visit.json.gz, B | `293a73716b576d1faf85c79c7910b01d5ace86ccfa2bba441b5ef6f39394a552` |
| run351-new/stereo/visit.json.gz, C | `c1f6e8e2ccec63642f17cccff6f8a8da0f47432e51d87587024ea20538b7d67e` |

## Next check

R476 and R447 remain open for the full creature. [A](lead-968-approach.md#why-the-first-trial-stayed-out) failed clearance. B and C lose the opening. No fourth approach or jaw trial. Preserve the original guard input, exposure, movement, viewpoint, loss, cue, cut and report. No change to provisional darkness 3.

Next, R474. The [interrupted Statue model](lead-965-reach.md#an-interrupted-catch) shifted its head by as much as 72.077 mm locally after reset. A lit hold preserved the turn and movement cleared it. A visible difference on a real second night is UNKNOWN. Play the [seed 5 Statue route](../../tools/lib/statue-reach-live.mjs), wait for the title and deliberately start again in the same game. Compare to a fresh seed 6 start, because [the session seed increments](../../src/game/game.js) on the second night. Match the lens, guard, lighting, simulation step and animation time. Record both pose and actual screens before motion, while lit and as movement begins. Check neck and hands separately. The Lamplighter’s interrupted neck rotations are a different case.
