# The Statue on the last stride in Antiquities

Dec 24, 9:56:24 PM MT. R682, job 529, lead 1147. MEASURED in software Quest 3 emulation for the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179). On the final sprint step in Antiquities, the Statue’s coat hides the last part of its head in both eyes. The body is still in view. A change to the running pose exposed part of the chin in the model, but has not been tried in moving game images or installed.

## The last stride

The [guard has repaired the case](../../FLOWS.md#following-the-statue-through-the-last-stride). With the light off, the guard sprints toward the upright sarcophagus. At first the dark suit stands against the aisle and the head is clear of the top edge. One fifth of a second before the catch, both eyes still have the whole head. By the final step the player is looking at the coat.

MEASURED: the last twelve body positions came from the [ordinary stick replay](../../tools/lib/dusk-replay.mjs), not from moving the Statue to a mark. The guard runs with a steady headset pose and the tablet down. The Statue is chasing, unlit and not folded under the tomb roof. At step 36401, five steps before contact, the crown first crosses the top of the view. At 36403 the coat starts to cover the chin. One step later there are still 1,448 / 1,441 exposed head samples. At 36405 there are none. Only the first and last of those twelve positions have recorded images. The intermediate ten are geometry, not photographs.

MEASURED: the old check found 208 / 205 changed pixels inside a smooth oval around the head at step 36405. It also found 61,991 / 60,394 changed pixels across the figure. Both whole-figure checks passed. But the [triangle check](../../tools/lib/dusk-exposure.mjs) found only 191 rays per eye hitting the actual head, and every one first hit the body. A separate Three.js ray cast checked all 413 sample centres in the two outlines, including the narrow strip where the oval and the model disagree. None reached the head first. A brighter room cannot uncover a chin behind the coat.

## The flash and the cut

MEASURED: the first flash at step 36406 exposes a narrow strip of the head. One tick later it is smaller. This is not a second running step. The first catch view still uses the last interpolated position of the guard. The following views use the stopped position, 0.066667 m away. The catch moves the figure relative to the player. It does not require a change of headset input.

MEASURED: in the [dark frame from 1407](lead-1146-keyway.md#the-dark-catch), the beam is off and the fade is zero. The head is present but faint. Within the actual head mask, 12,339 / 12,349 samples changed when the pursuer was removed. Their median luma was 13.73 / 13.73 with the Statue and 10.59 / 10.38 without it. The median of the absolute differences was 3.14 in each eye. The earlier 12,448 / 12,443 count used the smooth oval, not the frontmost head triangles.

Values are left / right, in the original 640 × 640 eyes. Each row is a saved moving stereo view. A tick is 1/60 of a second of game time, not a frame-rate measurement. Zero is contact. “Head” counts changed RGB samples where the frontmost part of the Statue is its head. “Figure” is the count across the whole view when the Statue is omitted. The last column is the median absolute luma difference at those changed head samples. A dash means there were no such samples.

| Tick | Beam | Head | Figure | Luma difference |
| ---: | --- | ---: | ---: | ---: |
| -87 | off | 0 / 0 | 0 / 0 | – |
| -27 | off | 566 / 567 | 5,485 / 5,441 | 8.21 / 8.14 |
| -12 | off | 1,824 / 1,824 | 15,661 / 15,735 | 8.21 / 8.35 |
| -1 | off | 0 / 0 | 61,991 / 60,394 | – |
| 0 | on | 860 / 833 | 77,609 / 77,042 | 104.26 / 104.75 |
| +1 | on | 368 / 342 | 83,249 / 79,830 | 97.75 / 97.11 |
| +6 | on | 2,103 / 2,081 | 77,899 / 75,132 | 104.29 / 102.00 |
| +12 | off | 4,244 / 4,248 | 77,882 / 77,506 | 4.14 / 4.14 |
| +22 | off | 12,339 / 12,349 | 122,989 / 120,989 | 3.14 / 3.14 |
| +27 | off | 19,755 / 19,759 | 135,487 / 133,650 | 3.14 / 3.14 |
| +42 | on | 207,325 / 208,133 | 308,665 / 307,169 | 192.88 / 197.77 |
| +72 | on | 326,945 / 332,802 | 387,608 / 392,229 | 212.09 / 214.81 |
| +84 | on | 326,945 / 332,802 | 387,608 / 392,229 | 212.09 / 214.81 |

The first row is the control with the head behind the viewer. At each pose the normal view matched both the held and restored views exactly. The comparison removes the pursuer at that same moment. Luma uses 0.2126 R + 0.7152 G + 0.0722 B on the original eight-bit channels, taking the lower middle value for an even count. It is not a measure of perceived brightness on a headset.

MEASURED: the top edge cuts through the head at all 85 modelled catch poses through tick 84. From tick 45, the right edge of the left view and the left edge of the right view cut it too. The head stays at least 0.020761 m beyond the camera’s near clipping plane. This is framing, not the camera slicing the mesh. Only nine of those poses have colour samples. The bright, blank head in the last two samples, ticks 72 and 84, produced identical RGB. This does not prove every intervening frame was stationary. The stand-in has no finished face. Recognition and comfort are UNKNOWN.

MEASURED: ticks 85, 145 and 179 are black. At 180 the title is back. The report at 240 precedes a fresh trigger press, a black start to Night 2 and a visible view by its fifteenth step. In the [paired ending check](../../tools/lib/clearance-ends.mjs) the sprint ended at 5:03 AM after three repairs and three hides. On the other run the guard held the Statue with the flashlight and hid in the upright sarcophagus. That run reached 6:00 AM with three repairs and four hides. Both restarted on seed 13.

## Two running poses

The [tests](../../tools/lib/dusk-posture.mjs) change the drawing of the running stand-in in memory. They do not alter the player, the hunt, the room, the light or the catch. Counts here are projected sample centres where the head is in front of the rest of the Statue. They are not new rendered pixels. The head movement is the distance travelled by its centre from the last running pose to the first flash, not the distance from the player.

| Pose | Last step in Antiquities | Last step in Armour hall | Head movement to flash |
| --- | ---: | ---: | ---: |
| Game | 0 / 0 | 3,231 / 3,083 | 0.208479 m |
| A: earlier lean | 3,580 / 3,554 | 1,413 / 1,360 | 0.289787 m |
| B: shoulder crossing | 899 / 892 | 3,231 / 3,083 | 0.109225 m |

- MEASURED, test A: starting the lean at 0.65 instead of 1.13 radians brought more of the head into the Antiquities view. In the separate Armour hall rush it took away more than half the head samples in each eye. It also increased the jump into the flash. Rejected.
- MEASURED, test B: straighten only when the guard crosses outside a shoulder in front of the Statue and within reach. The rig supplies the shoulder spacing and arm length. The change does not read the room, time, camera pitch or a scripted mark. In the final twelve steps it changed only the last four hip angles. At the last step the crown is still above the view and 304 / 302 head samples remain behind the coat. One hand tip moves 0.159120 m instead of 0.120772 m on that step. Check it in motion before considering an installation.
- MEASURED: B preserved the sampled root and legs on the sprint and all 85 catch poses. The hip angle matched on every one of the 32,731 steps in the Armour hall rush and 36,388 steps on the delayed route. The two sampled rush views matched. In a separate beam test, the altered gait froze for 60 ticks, released and reset. Each trial also passed the [low-roof tests](../../tools/lib/stoop-motion.mjs) covering 77,280 walking, 2,628 turning and 14,940 catch poses. These are synthetic poses, not counts of played nights.

## Pictures

- [1408: The Statue closing in on the last sprint in Antiquities in emulated VR](../../deliver/Horror%20VR%20Game%20-%201408%20-%20The%20Statue%20closing%20in%20on%20the%20last%20sprint%20in%20Antiquities%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1409: First flash and the dark turn during the Statue catch in emulated VR](../../deliver/Horror%20VR%20Game%20-%201409%20-%20First%20flash%20and%20the%20dark%20turn%20during%20the%20Statue%20catch%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1410: The Statue in the dark and back in the beam before the cut in emulated VR](../../deliver/Horror%20VR%20Game%20-%201410%20-%20The%20Statue%20in%20the%20dark%20and%20back%20in%20the%20beam%20before%20the%20cut%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: nine complete stereo pairs, no crop, no added light and no test pose. Captions sit outside the two original views. Compared the colour of every row with the saved moving pair and checked all three JPGs in full. Motion was assessed from stills and pose data, not watched at speed. The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop edit, not this catch or test B. It contains flashing lights at 13–14.5 seconds.

## Repeat the check

Run from the repository root at this revision with the normal dependencies. The first group uses the repo, its Git history and the fixed inputs. It needs no live headset or trial deployment. Run one command at a time.

```sh
node tools/lib/keyway-build.mjs rebuild
node tools/lib/dusk-replay.mjs
node tools/lib/dusk-posture.mjs early
node tools/lib/dusk-posture.mjs cross
node tools/lib/dusk-posture.mjs early roof
node tools/lib/dusk-posture.mjs cross roof
```

The next checks read the retained local recordings. They are not bundled with the game. Use the R676 stereo layers in `out/work/casket523-fresh`, the R680 visits in `clearance527-dash` and `clearance527-veil`, the matching package records and the status 439 picture index. The [picture recipe](../../tools/lib/dusk-stills.mjs) can write a missing proof folder with `write`; `read` compares an existing one without overwriting it.

```sh
node tools/lib/clearance-ends.mjs check
node tools/lib/dusk-exposure.mjs
node tools/lib/dusk-stills.mjs read
```

MEASURED: the [package check](../../tools/lib/keyway-build.mjs) matched the recorded program to the installed one. Aside from the revision label and the corresponding script path, the code matched. All 133 other files and the emulator driver matched. The [controller schedule](../../tools/lib/casket-live.mjs) was unchanged. Software renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). No new browser run, physical Quest test, cloud request, public deployment or film render.

- Recorded revision 6b34ca7b22b3d80c604be172c6f9335d368aca14, manifest 1af69d10c25befb41fbc596693dc33ac6d13ec714d146fbdb9b6e1faea342cbe. Installed 4ca9dac5f450dde3999952107202d1bb26536179, manifest 8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783. The two labels are not the same commit.
- Inputs 4bad8422065e21e4b1f0832058648b6e6c92a5addf3c34be7ab799bd8f1983cf. Observer ec5ff1fe5f3d08f5225f7453bb692a564776b72ffd9b3db5ca755d0c83a9fb37. Body 64649f9cbcae1032466f515674394b26c37b890a4c2aa474c3eec4773f759bf3. Rules e648ee449ed322d85a37d88ac4eb86e75231ea69dc2a0ad229f638454e0a8eaf.
- Stereo store 1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5. Uncompressed sprint visit 97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba. Both endings 948e840a8a9b597206ef5da15442db0cd6896aa5cf263c1a7ea4517dfb1e848e.
- Head and coat report 38bfd9ff24d3af4ffeb90fb608f6c75139d7ff685f077227707bcd37bc5ee28a. Catch edges dae03ee6ab4d0b2939820da7cfc109ceaf1e3d5d229cd6a0a31438ddef1a7de2. First test 3e5f3147d5a0c194a8f84b8529ca00016fdc91f8fd3d91107cc8b1d009246b73, report 3e88b359b6215c6fafd458b1e0d25e1959c37dd10bf43193a8176889a9d4e455. Shoulder test 4ec368e9143d46f25520e1b44536fd53146d21d246331badf90807ec2952a9f3, report 8d333825b544fe22b8c458ba3aae05668e92eb765ee7894fa6ae4f60005e09f7.
- Picture index 64e7bf12c70f32eb68913c65f9c06ff5c4eade2026199f2eea87ae615b11999b. [Existing preview](lead-991-night.md#what-the-pictures-show) da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e. Attachment 519ba978386b133158b164aa78511daf186ee6b6c4968c22714d56f2fb68ceb7. The H.264 packets and timing are unchanged.

## Next playable step

R683: Compare the installed Statue with the shoulder test in moving stereo views on the same unlit sprint. Match the inputs, camera, timing and room. Remove only the pursuer for the comparison, then restore it. Check the exposed chin, the faster hand and the transition to the first flash. Keep the Armour hall rush, delayed exit, flashlight freeze, escape to dawn and Night 2 as controls. Do not change the hunt or force a player turn.

Use the [existing comparison harness](../../tools/lib/valve-glance-stage.mjs) and `tape('dash')` with the same recorder and software renderer. Build B separately using the exported `cross` source and check its hash. Keep the exact old shot list before adding any extra observation points. Do not infer an improvement from an oval, a whole-figure score, or an isolated relit still.
