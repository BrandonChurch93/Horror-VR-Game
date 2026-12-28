# Progress

The Builder's memory. Read it at the start of every run and after every compaction. Keep every section. Write `none` where there is nothing.

Preserve all prior receipts and failed checks. When the active ledger exceeds about 90,000 bytes, retain the completed volume word for word and start a new active record. Read the relevant history before changing a feature. Later addenda and Brandon's notes take precedence. Read Git volumes with `git show <commit>:kit/PROGRESS.md`; verify with SHA-256.

- [Volume one](HISTORY.md): early statuses, Phase 0, look development, judging and QA.
- [Volume two through 523](HISTORY-through-523.md.xz): `xz -dc kit/HISTORY-through-523.md.xz` or commit `3a4cb2650ebc511720926e73a592c230c6cdae35`, SHA-256 `d71666ec43b2026d492d68f24810484c67bd753d4e6692ac893f52d974febaee`.
- [Volume three through 554](https://github.com/BrandonChurch93/Horror-VR-Game/blob/c908dd9abad4f8c0120082c28bbd2d74db15a911/kit/PROGRESS.md): jobs 613–644, handoffs 1937–2266. SHA-256 `4c482f3c8dc9969fe7181de0644b580abde1275d9c68926052f61169d54f9abb`.

MEASURED: Volume four, [HISTORY-through-558, verbatim](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md). Read with `git show 6c52505ef574a508dc106c6d741c5bda65d2ab1a:kit/PROGRESS.md` (475 lines, 114,585 bytes, Git blob `1c39b3f099f426a0a7897d0a328c1c4082ab977f`, SHA-256 `fe36def34c2638d98fbf5369e2358eb6b3bb5623c72c6e0bc51ed7c9a4e817e8`).

Volume four index: status and pictures 15–63, clock and phases 64–139, units and sound 140–192, workspace and tools 193–224, decisions 253–268, probe 304–314, jobs and agents 353–376, QA 388–427, reports and pushes 428–451, handoffs 452–475. Read the relevant entry before work on that feature. Preserve every earlier receipt and recovery instruction, especially lines 456–458. No open item is closed by moving finished history.

## Status

- Dec 28, 9:56 AM MT, status 568. MEASURED: R811 completed the Phase 5 replay from the Plant room through dawn and a fresh start. The same short keypad press could clear the alarm or leave it on, depending on when the display updated. The two outcomes were escape at 6 AM and a Lamplighter catch at 4:17 AM. A separate test corrected the count. No change to the playable game.
- Dec 28, 9:10 AM MT, status 567. MEASURED: R810 completed the Phase 5 test from the trolley to the breaker. Waiting five more seconds in cover let the guard sprint to the Plant room and restore power. In a closer pair the Listener cut the lift short on one run and missed the guard when sprint started one step later. No change to the playable game.
- Dec 28, 8:30 AM MT, status 566. MEASURED: R809 completed the Phase 5 two-pursuer sprint and trolley test. Two stick samples changed the Listener's last heard footfall and the outcome without changing where the guard stopped. In one catch inside the trolley its head first entered both eye views eight body steps after contact. No change to the playable game.
- Dec 28, 7:54 AM MT, status 565. MEASURED: R808 completed the Phase 5 open-glove test. In 12 paired replays the working glove cleared the mugs on return. The flashlight and its glove still crossed them. This is an experiment on the R807 shelf, not a change to the playable game.
- Dec 28, 7:08 AM MT, status 564. MEASURED: R807 completed the Phase 5 shelf test. The guard could quietly set down the office mugs and take them again in the trial. The open glove and flashlight still passed through them. The playable game is unchanged.
- Dec 28, 6:30 AM MT, status 563. MEASURED: R806 tested the office mugs across a Listener catch, changing hands in Settings and a new night. The report drawing and the shelf have separate faults. No change to the playable game.
- Dec 28, 5:40 AM MT, status 562. MEASURED: R805 combined sprint, turn and tablet test complete. No gameplay change.
- Jobs 648–651: office locker withdrawal, then separate sprint, snap and tablet checks. [Unabridged record through status 561](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md), SHA-256 `586a114c4330f72637ea0a943ca3d18c57a98e54f29d8ca07d535c4018e949f7`. This preserves all earlier timings, commands, results and handoffs.

- Build: running since Dec 10, 2026 (Brandon: "You may start build everything start to finish")
- Phase: 2 first, [the whole game before quality](addenda/01-whole-game-first.md). Sixteen of seventeen steps checked. Rough Phases 3–5 continue. Darkness 3 is provisional. No phase, review or quality stop.
- Review: not reached
- Quality check: not reached
- Extensions: 0
- Shared rules: `kit/shared/` copied from `studio-workflow` at commit 165d26fc1d74
- Review page: none
- Live address: public Quest playtest approved Dec 21 (see Notes from Brandon). The private preview URL is not stored in this public repo. Step 17 requires a working, signed-out HTTPS address.
- Repo: public, branch `build`
- Wake-up: see "Running jobs"

## Latest pictures

- Dec 28, job 658. MEASURED: four attached JPGs inspected at full size. A [fresh replay](../tools/daybreak-views.mjs) matched the decoded RGB of all four delivered files in `out/work/daybreak568/`. Stereo depth, not museum lighting, camera feeds or headset captures. No new video. [Preview 06](mail/lead-991-night.md#preview-06) original hash checked, silent with flashes at 13–14.5 s. Next picture 1810.
- MEASURED: Horror VR Game - 1806 - The same short Enter press clearing the alarm or leaving it on in stereo depth at 4x - 1280x2100.jpg. Early at 25200, then early and late at 25497. Sent 168,016 bytes, SHA-256 `3c33761aa6049aa1e16e444de1dd9f43b8528b4abba2265bdddb8f95ed9e334b`.
- MEASURED: Horror VR Game - 1807 - The Lamplighter on the way back to the office and lunging after contact in stereo depth - 1280x2100.jpg. Late at 30901, 30930 and contact +18. Sent 238,085 bytes, SHA-256 `cc2a4febe7ac34c9ac95278ce84358b566e4f087a311351e4eca0b062c452fa9`.
- MEASURED: Horror VR Game - 1808 - Left glove on Restart and two releases one step apart in stereo depth at 4x - 1280x2100.jpg. Chained at 32018, then chained and escape at 32498. Sent 166,596 bytes, SHA-256 `3f07b8d975b039e71e8e2cace70408df3d9b8b1caa2cc2419d332e337cae41d5`.
- MEASURED: Horror VR Game - 1809 - Front doors at dawn after two and three repairs in stereo depth at 4x - 1280x2100.jpg. Chained at dawn +147, then escape at +100 and +147. Sent 123,357 bytes, SHA-256 `24df49a7288491df3edceb48b692a2b2d226a7ddc342d1512818262f65b08d90`.

- Dec 28, job 657. MEASURED: four attached JPGs inspected at full size. A [fresh replay](../tools/afterlight-views.mjs) matched all decoded RGB bytes of the four sent files in `out/work/afterlight567/`. The colours identify geometry in each eye, not museum lighting, tablet content or a real headset capture. No new video. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, silent with flashes at 13–14.5 s. Next picture 1806.
- MEASURED: Horror VR Game - 1802 - Lowering the tablet and the Lamplighter catch at the trolley in stereo depth - 1280x2100.jpg. Glare at 18720, 18721 and contact. Sent 244,635 bytes, SHA-256 `5f77a1ebcbc47ec21777680db9796638e9ff82803a5e271cd8b2bba808793957`.
- MEASURED: Horror VR Game - 1803 - The Listener slipping behind the corridor wall and lunging after the sprint in stereo depth - 1280x2100.jpg. Stationary 18° turn before the sprint at 20026 and 20038, then contact +9. Sent 232,213 bytes, SHA-256 `c041cc907e658cfc8036736221f52223ac086ba4550d301a165602e14b0aeb17`.
- MEASURED: Horror VR Game - 1804 - The Listener interrupting the left hand lift at the breaker in stereo depth - 1280x2100.jpg. Edge at 20970, contact +12 and +18. Sent 205,061 bytes, SHA-256 `8c10cbc804173f62be5b9c083a2763ebc3166bad83f2ee3fb41830c7f52dae26`.
- MEASURED: Horror VR Game - 1805 - Power restored after a later sprint click and the tablet back up in stereo depth - 1280x2100.jpg. Late at 20970, 21136 and 21417. Sent 188,499 bytes, SHA-256 `3395a6787fb0f6b3003f5c61b9797e75c41462cc575213c78ab47a5279e55f84`.

- Dec 28, job 656. MEASURED: three attached JPGs, inspected at full size. A [new replay](../tools/crossfire-views.mjs) reproduced the decoded RGB of all three sent files in `out/work/crossfire566/`. Stereo depth, inspection colours, not museum lighting or a headset capture. No new video. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, silent with flashes at 13–14.5 s. Next picture 1802.
- MEASURED: Horror VR Game - 1799 - Looking back at the Listener and turning toward the Lamplighter on the sprint in stereo depth - 1280x2100.jpg. Shoulder check at 16959, back ahead at 17031, last running step 17085. Sent 252,028 bytes, SHA-256 `d228138810e38761a2a533fa7d4d897625120208e689ff625dc3617c57948d5a`.
- MEASURED: Horror VR Game - 1800 - Left grip on the trolley and the Listener searching outside in stereo depth - 1280x2100.jpg. Hush at 16845, 17041 and 17101. The Listener is cut by the left edge. Sent 201,264 bytes, SHA-256 `407d00da633920b6d4c9b1635105c2806d1837258bc52ad59c9d1e868fd37ac3`.
- MEASURED: Horror VR Game - 1801 - The Listener entering from the lower left after contact at the trolley in stereo depth - 1280x2100.jpg. Heel at contact, +7 and +18. The separate step check finds the first two-eye head samples at +8, not +18. Sent 261,631 bytes, SHA-256 `92b2c996d6ec83db04f76a31b07626d6f509fe20fa89bee59e23d5b51250a82f`.

- Dec 28, job 655. MEASURED: three attached JPGs in `out/work/palm565/`, inspected at full size. A [fresh replay](../tools/mug-palm-views.mjs) matched the decoded RGB of all three sent files. Work-light views of posed models, not museum lighting or headset captures. No new video. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, silent with flashes at 13–14.5 s. Next picture 1799.
- MEASURED: Horror VR Game - 1796 - Right glove returning to the mugs before and after in the work light trial - 1280x2100.jpg. Earlier shelf trial on the left, revised hand on the right. Release at 221, lowering at 345 and return at 359. Sent 341,937 bytes, SHA-256 `47644653f6b93d12627859e5e3fcea7963d1b4dc670c9d1297e932c0f036f22b`.
- MEASURED: Horror VR Game - 1797 - Left and right grips closing on the mugs and lifting them under a work light - 1280x2100.jpg. Two hand assignments at 359, 362 and 378. Sent 295,173 bytes, SHA-256 `7e0444a75ab5743b902c5f9db83f8ab4a979c15c07b8a902f46d1ccd1de22cf1`.
- MEASURED: Horror VR Game - 1798 - Where the flashlight and its glove still cross the mugs in the work light trial - 1280x1400.jpg. The two light hands at 359. Orange marks entire intersecting triangles, not the exact area or depth of penetration. Sent 202,122 bytes, SHA-256 `3fc72b85dece37271796a073cfb803722b5c3054399f420b1daa6e57206dc494`.

- Dec 28, job 654. MEASURED: three attached JPGs, inspected at full size. Work-light views of the actual models in a replay, not a museum-lit game or headset capture. Left working hand on Night 1, right on Night 2. A [fresh replay](../tools/mug-rest-views.mjs) reproduced the decoded pixels of all three sent files in `out/work/rest564/`. No new video. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, silent, flashes at 13–14.5 s. Next picture 1796.
- MEASURED: Horror VR Game - 1793 - Office mugs sinking into the shelf and resting on top in the work light trial - 1280x2100.jpg. Steps 212 and 229. Hands omitted to expose the base. Red shows everything below the shelf top in the cutaway. Sent 260,320 bytes, SHA-256 `a8a01ae9c849e079393f73477d8d4c5f3aadc95a56deb4eee884562ebc3389d3`.
- MEASURED: Horror VR Game - 1794 - Flashlight and open right glove crossing the mugs before the second grip under a work light - 1280x2100.jpg. Steps 335, 359 and 362 with both gloves and the flashlight. Sent 199,662 bytes, SHA-256 `44b9f4f72498b14e3286339361f706e14bf62585404d22c2d2e9ac8791a6cc5d`.
- MEASURED: Horror VR Game - 1795 - Dropping the mugs onto the shelf and past the edge in the work light trial - 1280x2100.jpg. Steps 423, 436 and 452. Hands omitted. The last row follows the broken pieces at their different heights. Sent 272,482 bytes, SHA-256 `0d517b2aaa23bbbcad1d42d70b6c3ad0fb3175eef2ea5fb03816809040d6546c`.

- Dec 28, job 653. MEASURED: three attached JPGs, inspected at full size. Same left-hand keep:both replay, under a work light, not museum lighting, a browser or a headset. The [picture check](../tools/mug-views.mjs) replays both versions and checks the decoded RGB of each sent file. Local folder `out/work/relay563/`, not staged. No new clip. Next picture 1793.
- MEASURED: Horror VR Game - 1790 - Office mugs changing hands after the Listener catch under a work light - 1280x2100.jpg. The physical left grip stays down through the change. The mugs move to the open right hand and stay there with both grips up. Sent 166,149 bytes, SHA-256 `83ce9710e9dd4dbdaae242750f6dcb41334153f34f0d501430874b360b60cb1b`.
- MEASURED: Horror VR Game - 1791 - Trying each grip and dropping the mugs on Night 2 under a work light - 1280x2100.jpg. Steps 210, 212 and 229. The bottom row shows the mugs sinking into the shelf, not resting on it. Sent 201,778 bytes, SHA-256 `0673ff5768ea32a02e5849ad9aa422952ecac372d2a161266e8ffbc85b239fdd`.
- MEASURED: Horror VR Game - 1792 - Right glove after release in the game and the shelf trial under a work light - 1280x1400.jpg. Same release, same camera as 1790. Only the glove and flashlight are visible in the trial; the shelf is outside the crop. Sent 105,054 bytes, SHA-256 `5ec0fbfd9c4eeafe252c6a3fd1aa1942d496677840797dc3ff1eb0f48810e684`.

- Jobs 649–652. MEASURED: controller data only. No new picture or clip. Next picture at the time: 1790.

- Dec 28, job 648. MEASURED: Attached both 1280×500 comparisons after full-size inspection. Old hardware on the left, trial on the right, same camera and posed hands. Work light, not museum lighting or headset captures. Four new replays from the title reproduced the four poses and both decoded JPGs. Sharing changed file metadata, not RGB. Sent files retained in `out/work/h22/`, not staged. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, unchanged, silent, 26 s, flashes at 13–14.5 s.
- MEASURED: Horror VR Game - 1788 - Right glove at the full locker pull before and after fitting the crank - 1280x500.jpg. Step 35764, 200 mm. Sent 84,393 bytes, SHA-256 `1dde835cd78fe98a503d0691acd5eab799d71eadccad1eede519cd0fc42fbaa6`.
- MEASURED: Horror VR Game - 1789 - Left glove pushing out of the locker with the old grip and the linked pads - 1280x500.jpg. Step 42964, 150 mm, before release, not the later intersection. Sent 83,474 bytes, SHA-256 `47a0a25108a89c2119956d7e44c360fe5d52358bb33d659e4edac38296216c5c`.

## Clock

- Status 568, Dec 28, 9:56:26 AM MT. MEASURED: quality paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.
- Status 567, Dec 28, 9:10:09 AM MT. MEASURED: quality paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.
- Status 566, Dec 28, 8:30:38 AM MT. MEASURED: quality paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.
- Status 565, Dec 28, 7:54:38 AM MT. MEASURED: paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.
- Status 564, Dec 28, 7:08:08 AM MT. MEASURED: quality paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.
- Status 563, Dec 28, 6:30:01 AM MT. MEASURED: paused for the whole game, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only builder score of 30. STATED: minimum 7, aim 9.

## Phases

| Phase | Plain summary (one line) | Brandon receives | Status |
| --- | --- | --- | --- |
| 0 | Ground truth: repo, kit, scaffold, tools, measurements | The plan and the first status | done |
| 1 | The look sample: the Sculpture court finished to the Film setting | One still beside its room picture, a six second clip | set aside Dec 11, 12:46 PM MT at 4 of 10 and no longer a gate (Brandon's order of Dec 11: the whole game first); its work comes back in the quality rounds |
| 2 | The grey-box night: the whole game on stand-ins | The live address and how to open it on the Quest | 16 of 17 checked. Signed-out Quest access not verified. |
| 3 | The museum: the other 13 rooms | Each room's still as it lands | Rough pass. The earlier room builds are in volume two. |
| 4 | The three creatures, one at a time, with their catches | A sheet, two stills and three catches per creature | Rough pass. Stand-ins are not final creatures. |
| 5 | Hands, jobs, hiding, screens: the finished game | The live address and a capture of a full night | Rough pass. See the latest replay and open items. |
| 6 | Sound, once there is a budget | Audio clips to judge | waiting on Brandon's number |
| 7 | The film: takes, cameras, cut, preview | The preview film. Review stop | pending |
| 8 | Quality finish, final render, delivery | Both cuts, portfolio files, review page | pending |

The order since Dec 11, 12:46 PM MT (`kit/addenda/01-whole-game-first.md`): Phase 2 first; then the rough pass of Phases 3, 4 and 5; then quality rounds on every unit, the lowest first, with the quality clock; then Phases 6, 7 and 8 as the table has them. Sound slots in whenever his number comes.

## Phase 0 steps

All 14 steps are done (Phase 0 finished Dec 10, 11:51 PM MT). The ticked list is in `kit/HISTORY.md`.

## Phase 1 steps

Deferred by [the Dec 11 order](addenda/01-whole-game-first.md). [Full checklist and remaining work in volume four, lines 98–117](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L98-L117). Return during quality rounds.

- [x] Film pipeline, light in air, glow, grade and grain.
- [x] One moon through real openings. Shadow-casting ceilings.
- [x] Look configuration and still overrides.
- [x] Free scans credited in ASSETS.md.
- [ ] Blender room builder: ease edges, check pilasters and split out shared primitives.
- [ ] Bake again with scans instead of block shadows. Check texels, add both lamp sets and wear; darkness 3 stays provisional.
- [x] Game loads finished room, loose props and statues.
- [ ] Finish materials and wear, including stone, timber, fabric, metals and glass (F1).
- [x] Seven figures and a bust from SMK scans. Wear and detail remain (F2).
- [ ] Beam bounce, true floor mirror, depth of field and motion blur.
- [ ] Play setting: soft beam cone, same grade.
- [ ] 1,600 px reference comparison, matching Play view and full six-second flashlight sweep. First versions: picture 46 and Preview 01.
- [ ] Score at least 7 and write the look lock.

## Phase 2 steps

MEASURED: 16 of 17. See volume two lines 4353–4369 and [volume four lines 118–139](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L118-L139) for tests and constraints.

- [x] Stepped night, human inputs, original balance check.
- [x] Browser game with four rules updates per 60 body steps.
- [x] Title, night, caught or dawn, report and restart.
- [x] Keyboard and mouse controls.
- [x] Three moving creature stand-ins at true size. Statue still when lit.
- [x] Nine camera views, clock, jobs, recorder outage.
- [x] Twelve working fault stand-ins.
- [x] 23 hiding spots, 16 open a night.
- [x] 33 noise makers, nine throwable.
- [x] 16 light switches and room lights.
- [x] Catch, win and loss.
- [x] Synthesized stand-in sounds.
- [x] Tuning panel, presets and saved log.
- [x] Emulated Quest 3: continuous sticks, turn, crouch, flashlight, tablet, hands and repairs.
- [x] Scripted player completes a 3D night.
- [x] Play settings, reflection preload and speed probe.
- [ ] Deliver: a public HTTPS address for Quest (approved Dec 21; verify signed out), three screenshots, and how to open the game on Quest

## Units

| Unit | State | Rounds run | Score | Lowest of the five | Commit | What ended its loop |
| --- | --- | --- | --- | --- | --- | --- |
| Room: Sculpture court | built; its own pieces have no stand-in left since Dec 11, 7:06 AM MT, but the Statue's stand-in stands in its judged pictures (fault F6); scored by the builder beside the room picture | 3 (the second ended 10:13 AM MT at 5, no gain; the third started 10:20 AM MT, not ended) | 4 (held by rule 35 since Dec 11, 12:10 PM MT; 5 without the hold) | detail up close 5 and materials 5 (light 6, whole picture 6, motion 6 carried from round 1's frames in a row) | bddf50f (the game round 2's stills were drawn from) | |
| Room: Great Hall | Rough build, volume four line 145 | 0 | | | | |
| Room: Armour hall | Rough build, volume four line 146 | 0 | | | 6b4d3f9 | |
| Room: Antiquities | Rough build, volume four line 147 | 0 | | | afab769 | |
| Room: Paintings | Rough build, volume four line 148 | 0 | | | 2bace48 | |
| Room: Lobby | Rough build, volume four line 149 | 0 | | | | |
| Room: Service corridor | Rough build, volume four line 150 | 0 | | | | |
| Room: Security office | Rough build, volume four line 151 | 0 | | | 332a2f1 | |
| Room: Restrooms | Rough build, volume four line 152 | 0 | | | a1a4476 | |
| Room: Staff room | Rough build, volume four line 153 | 0 | | | 8823eb2 | |
| Room: Loading dock | Rough build, volume four line 154 | 0 | | | 05a21a6 | |
| Room: Storage | Rough build, volume four line 155 | 0 | | | 8823eb2 | |
| Room: Workshop | Rough build, volume four line 156 | 0 | | | 966c39d | |
| Room: Plant room | Rough build, volume four line 157 | 0 | | | | |
| Creature: The Statue (S22) | not started | 0 | | | | |
| Creature: The Lamplighter (M47) | not started | 0 | | | | |
| Creature: The Listener (L7) | not started | 0 | | | | |
| Catch C1 | not started | 0 | | | | |
| Catch C2 | not started | 0 | | | | |
| Catch C3 | not started | 0 | | | | |
| Catch C4 | not started | 0 | | | | |
| Catch C5 | not started | 0 | | | | |
| Catch C6 | not started | 0 | | | | |
| Catch C7 | not started | 0 | | | | |
| Catch C8 | not started | 0 | | | | |
| Catch C9 | not started | 0 | | | | |
| Hands and flashlight | not started | 0 | | | | |
| Tablet | not started | 0 | | | | |
| Title screen | not started | 0 | | | | |
| The film | not started | 0 | | | | |

Dec 17, 294. The quality passes for hands, tablet and title have not begun. Rough versions are in the game: the trigger starts from the title, the left hand carries the tablet and the finger operates the hoist in the check below. No change to the scores or rounds.

### Parts

none yet

## Sound

- Job 658. MEASURED: ElevenLabs 0 calls, 0/0 credits. Verified the alarm and fault-cleared events against the count on each rules update. No recorded, generated or mixed sound.
- Job 657. MEASURED: ElevenLabs 0 calls, 0/0 credits. Checked footfall events against what the Listener heard. No audio recorded, generated or mixed.
- Job 656. MEASURED: ElevenLabs 0 calls, 0/0 credits. Checked footfall and hiding events against the Listener's hearing. No recorded, generated or mixed audio.
- Job 655. MEASURED: ElevenLabs 0 calls, 0/0 credits. Placement stayed quiet. One landing cue on each drop in both versions. Event checks only, no sound generation or mix.
- Job 654. MEASURED: ElevenLabs 0 calls, 0/0 credits. A stationary shelf placement sent no landing event. The drops on the board and the floor each sent one. No recorded, generated or mixed sound.
- Jobs 649–653. MEASURED: ElevenLabs 0 calls, 0/0 credits. No audio generated or mixed. Landing events are game data, not audio recordings.

## Workspace record

- Job 658. MEASURED: re-read 5216 at 9:56:25 AM MT, 23/23 approved, 6,055 files, all 450 lines and 31 sections before this update. SHA-256 `4d86e1c71cfff10d428a7f93071b03ea9fed0ea25b97c49febc735d69f034c53`. Prior inventory and ready645–649 checks passed. Sampled minimum through tick 2,118,484 KiB, below XR margin. Uncached signed-out response: “This artifact is private”. UNKNOWN: signed-out Quest play. No maintenance, GPU retry, Runpod, personal render or deployment.
- Job 657. MEASURED: re-read 5201 at 9:11:15 AM MT, 23/23 approvals, 6,050 files, all 423 lines and 31 sections before update. Scan SHA-256 `7c6c80e02517a4f31fb4ec9aec72e6126c1d854eb015c842ae280d747dda331d`. Prior inventory and ready645–649 checks passed. Minimum 2,119,416 KiB through tick, below XR margin. Fresh signed-out response: “This artifact is private”. UNKNOWN: signed-out Quest play. No maintenance, GPU retry, Runpod, personal render or deployment.
- Job 656. MEASURED: re-read 5181 at 8:29:45 AM MT, 23/23 approvals, 6,056 files, all 397 lines and 31 sections before update. Scan SHA-256 `d393bca049e168e4ece716067cfec02bbc5db433932090ed0213d2111227bb11`. Prior inventory and ready645–649 passed. Minimum 2,120,552 KiB through status tick, below XR margin. No maintenance, new GPU request, Runpod, personal render or deployment. Fresh signed-out response: “This artifact is private”. UNKNOWN: signed-out Quest play.
- Job 655. MEASURED: re-read 5162 at 7:54:17 AM MT, 23/23 approvals, 6,049 files, all 371 lines and 31 sections before update. Scan SHA-256 `037fa9cdee81ba4ede94a92fabecc8728b3b2b5127a3ea7cdff0253eaf076739`. Prior inventory and ready645–649 passed. Minimum 2,121,492 KiB through tick, below XR margin. No maintenance, new GPU request, personal render, Runpod or deployment. Uncached signed-out request: “This artifact is private”. UNKNOWN: signed-out Quest play.
- Job 654. MEASURED: re-read 5152 at 7:08:07 AM MT, 23/23 approvals, 6,043 files, all 345 lines and 31 ledger sections before update. Scan SHA-256 `91cd84f64ea308e2ad30c19b712d0b3ba5bca892ed993e673ed98db2390bd95d`. Prior receipt checks passed. Minimum 2,122,536 KiB through tick. Below XR margin. Kept the split index, skipped paths and six unrelated JSONs. No storage work, new GPU request, Runpod, personal rendering or deployment. The signed-out preview still says “This artifact is private”. UNKNOWN: Quest play.
- Job 653. MEASURED: re-read 5126 at 6:29:56 AM MT, 23/23 approved images, 6,034 files, all 31 sections. Prior checks and ready645–649 passed; retained jobs650–651, the split index, 2,737 skipped paths and six unrelated JSONs. Minimum 2,123,416 KiB through tick, below XR margin. No storage maintenance, headset, GPU request, Runpod or deployment. The signed-out preview still reported a private artifact. UNKNOWN: signed-out Quest play.

- Jobs 648–651: [workspace checks and disk readings](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L165-L175). Preserve the shared index, the six unrelated JSONs, archives and seals.
- Job 652. MEASURED: re-read 5107 checked 23/23 approvals and 6,031 files. Verified 2,031 prior entries including eight pictures in Git, then 22/27/24/19/9 additions. No browser, headset, GPU request, Runpod, maintenance or deployment. UNKNOWN: signed-out Quest play.

## Tool record

R811. [Controller inputs](../tools/daybreak-tape.mjs), [payments, threats and endings](../tools/daybreak-check.mjs), [isolated keypad change](../tools/daybreak-trial.mjs), [stereo geometry](../tools/daybreak-depth.mjs), [pictures](../tools/daybreak-views.mjs) and [reproduction](../progress.md#reproduce-the-three-endings). R809 shared driver, depth and JPG checks extended. No runtime edit.

R810. [Ten rooms and the mounted breaker](../tools/afterlight-room.mjs), [exit, grip, hearing and sight](../tools/afterlight-check.mjs), [stereo geometry](../tools/afterlight-depth.mjs) and [pictures](../tools/afterlight-views.mjs). [Reproduction and receipts](../progress.md#r810). Shared R809 driver, depth and JPG checks retain their original tests. No runtime edit.

R809. [Controller replay](../tools/crossfire-run.mjs), [hearing and sight checks](../tools/crossfire-check.mjs), [two-eye depth](../tools/crossfire-depth.mjs) and [pictures](../tools/crossfire-views.mjs). [Reproduction and receipts](../progress.md#r809). Current game, seed 425. Optional comparison loads only the earlier sight rule in a separate test module.

R808. [Empty glove trial](../tools/mug-palm.mjs), [paired mesh and controller checks](../tools/mug-palm-check.mjs) and [work-light pictures](../tools/mug-palm-views.mjs). [Reproduction, results and hashes](../progress.md#r808). Both versions use the R807 shelf. Neither is part of the game.

R807. [Shelf support](../tools/mug-rest.mjs), [return and pickup](../tools/mug-retake.mjs), [mesh contact](../tools/mug-timber.mjs) and [work-light pictures](../tools/mug-rest-views.mjs). [Reproduction and receipts](../progress.md#r807). Source-checked in-memory changes only. The report trial from R806 is not included.

R806. [Game replay](../tools/mug-relay.mjs), [report drawing trial](../tools/mug-return.mjs), [views](../tools/mug-views.mjs) and [shelf contact](../tools/mug-shelf.mjs). [Reproduction and receipts](../progress.md#r806). The trial imports separate, source-checked modules in Node. None of the four tools ships with the game.

R805. [Combined controller test](../tools/start-chord.mjs). See [commands and receipts](../progress.md#r805). Test only, not imported by the game.

[Exact R802–R804 commands, script hashes and output receipts](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L178-L227). MEASURED: lines 178–227 including final blank, 4,297 bytes, SHA-256 `6ab68530eba2a77750f28beac8fbcb4af9a263e175a29d4cb7df582cc517a665`. Read with `git show e3696e2549f77cf25c573f88a3236f1d19ed801b:kit/PROGRESS.md | sed -n '178,227p'` after fetch.

See [volume four](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#tool-record) for R797–R801, including the exact H22 commands and failed left withdrawal control.

- STATED: [use the managed cloud GPU for work that benefits](addenda/03-cloud-only.md). Same renderer for control comparisons. Do not repeat a refused request, render on a personal computer or use Runpod without permission. Keep private addresses out of this repo.

## Pinned versions

- three 0.187.0, vite 8.4.2, playwright-core 1.59.1 (exact versions in `package.json`, lock file committed)
- Node v20.20.2, Chrome for Testing 159.0.8154.6 (build 1255), Blender 4.5.3 LTS, ffmpeg from the workspace
- iwer 2.9.2 (Meta's Immersive Web Emulation Runtime, MIT licence, MEASURED on the npm registry): a development-only package since Dec 11, 1:22 PM MT, used by `npm run xrtest` alone; in `package.json` and the lock file (`npm ci` on this machine, MEASURED)
- Not installed yet, added when first used: @dimforge/rapier3d-compat 0.21.0, three-mesh-bvh 0.10.1, postprocessing 6.39.6

## Render budget

- Dec 18, 323. MEASURED: one managed T4 used for a flat browser test, not a film render. Renderer verified; job stopped. Frame rate, final render cost, duration and any charge for the retained volume UNKNOWN. Do not infer a 4K result, headset speed or a final-render instruction. No repeat or larger card. [Addendum 02](addenda/02-cloud-gpu.md) and the Phase 7 stop still apply.

- STATED: [Dec 23, cloud only](addenda/03-cloud-only.md) replaces the old gaming PC option. Use a managed GPU for work that benefits, including VR, previews and film renders. Check the application renderer and one frame first. The Phase 7 preview, approval, rate, resolution and delivery-size checks still come before a full render. UNKNOWN: final budget and duration.

## Judged list

none

## Look lock

Not locked. Sculpture court 4/10. STATED: keep darkness 3 provisional (`look.bake.level`), with light through real openings, no flat fill. Keep the level independent of the moon, shafts and flashlight. Keep `look.air.moonSoft` above zero in skylit rooms. Rooms without openings must be darker than the court (median under 17.4/255) without going black. Log the share under 2/255 and check every doorway for a visible creature, flashlight off. The court still fails in dark corners. [Recipes, measurements, F4 and F5](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L242-L252).

## Decisions made by the Builder

- Job 658. STATED: the first key should not pay for Enter. Check against the job's actual progress, not its last drawn ring. Keep the trial isolated until live timing, both hands and lit checks establish what happens in play. Preserve the separate recorder release test. Do not turn the guard toward a pursuer, hide a surface or change the pursuit.
- Job 657. STATED: carry the original five-second wait through the rest of the night. Keep the interrupted lift as a trailer candidate, not a demand that a player time a click to one step. Compare a grip with an open hand at both the trolley and lever. Preserve the view direction, timing, detection and mounted handle. Do not hide anything to improve a catch.
- Job 656. STATED: keep the voluntary look back as a trailer candidate. Test the final footfall separately from taking the sheet. Count the two eyes separately, and distinguish missing the field of view from being behind an object. Do not turn the player's head, move a pursuer, hide a surface or change pursuit timing to make a catch read better.
- Job 655. STATED: change only how the empty working glove opens and lines up above a supported stack. Keep both controllers, the visible flashlight, its beam and the other glove fixed to their recorded paths. Do not install. Leave the three mug tests open and move to the two-pursuer sprint and the trolley hide rather than fit a fourth version to one reach.
- Job 654. STATED: keep a supported, still placement quiet. Test a real drop separately over the shelf and past the edge. Require actual mesh support, not a change to the controller, shelf, reach, sound schedule or Night 1 route. Do not install this narrow rule while either glove or the light crosses the mugs.
- Job 653. STATED: keep the last inventory and catch intact. Test returning only the still-carried model to its origin on the report, not a simulated throw or a change to the saved night. Leave broken pieces alone. Check shelf contact separately during play. Do not install either change from work-light views.
- Jobs 649–652. STATED: keep new sprint clicks, snap turns and tablet presses from the Start sample, not old toggles or the net turn. Preserve tilt, button arming, menu and mid-night handoff. Try in separate modules, never install without lit checks.
- Job 648: no fourth locker fit. A whole frame misses the crossing. Do not change tracking, hide a pad or move the guard.

Earlier choices: volume four lines 257–268. Keep the matched catch and escape inputs. Do not steer from a replay, change reach, hide a creature or retime an outcome.

## Notes from Brandon

- Dec 10, 10:38 PM MT: "This looks great, I say let's go ahead and write the master build plan. Make sure you do plenty of auditing and really consider the planet itself. We wanna make sure this is a fun, and balance experience for the user, and it will make an incredibly cinematic and horrifying showcase at the end. Once you finish the bill plan, make sure there's nothing that's gonna make you work really really slow or cause blockers or anything. Everything looks good. You may start build everything start to finish." Heard as: "plan itself", "build plan".
- Dec 10, 11:27 PM MT: "Set the quality clock to 36 hours". Applied: `quality.hours` is 36 in `config/showcase.json` and `kit/CLOCK.json`.
- Dec 11, 10:14 AM MT, on the court's clip (Preview 01): "Quit feedback on the video. Everything looks really good. The only thing that stands off to me is a bit off is the rooms aren't dark enough we obviously don't want it pitch black and there should be lights coming in from like the windows and stuff so maybe this room isn't the best example but just looking at this room and nothing else the flashlight kind of redundant if it is just because this room has windows then there is nothing to update but if the rest of the rooms ones without natural light sources still read this bright we may have to darken things up a bit" Heard as: "Quick feedback". Applied: on the fault list as F3 in his words (rule 43; only he closes it); round 3 works on it first; see the decision of Dec 11, 10:20 AM. Dec 11, 10:27 AM: the court's soft light halved (`look.bake.level` 6 to 3; see the decision); he is shown pictures 57 to 59 and asked whether it is dark enough (For Brandon to decide, 4). "Everything looks really good" is not taken as his word on the Phase 1 gate or as closing F1 and F2: he is asked (For Brandon to decide, 5).
- Dec 11, 10:38 AM MT, in the Partner chat, relayed by Partner's mail of 10:39 AM under house rule 23 (Partner chat: https://www.perplexity.ai/computer/tasks/bdbb2938-8540-483e-906c-8485c8c301e1): "Also, you gave me a bunch of recommendations earlier. I'll go with all of them across the board except for the NFT project that one's been canceled. You may go ahead and message all the chats with your recommendations, though I may have already updated them with a direction because that was a message you sent last night I believe." The recommendation he was answering, as Partner quotes its own message to him of 7:16 AM MT: "Horror VR Game: needs an ElevenLabs cap (it recommends 45,000, lean 33,000; the number is yours), Tripo Studio connected by Phase 4 or 'use the fallback', and helpers yes or no (I recommend yes)." Partner's reading, marked as its own: helper agents are allowed; the ElevenLabs cap and Tripo or the fallback are not answered and stay his. Checked (MEASURED 10:41 and 10:48 AM): the mail's sender and the linked chat resolve to one session, titled "Partner", owned by Brandon's account and begun Nov 26, 2026. Not seen: his 10:38 AM words themselves. The chat's saved conversation, downloaded twice, ends at an earlier message of his this morning (he asks Partner to go through the chats and report one sentence each), and Partner's turn on it is still running; so the quoted words are STATED by Partner. Applied: helper agents are on (see the decision of Dec 11, 10:50 AM); zero ElevenLabs credits, as before; the creature meshes still wait on him.
- Dec 11, 10:15 AM MT, in the Partner chat, relayed by Partner's mail of 10:52 AM under house rule 23 (the same Partner chat): "Hey, I just pretty much message like 90% of our chats for various updates. It's too much for me to manage at this moment because there's so many different chats going on. Could you please go through each of the chats in once they've all kind of answered my question can you put it out here like one sentence, each concisely, please". These words are in the Partner chat's saved conversation (MEASURED 10:41 and 10:48 AM, its last message). Partner asked this chat for three lines by mail: his latest message here in his words, the answer, what waits on him; and to add nothing to this chat for it. Applied: answered by mail at 10:54 AM MT (his note of 10:14 AM whole; the answer as the nineteenth status gives it; the four things that wait on him). Nothing was added to the chat for it.
- Dec 11, 11:09 AM MT, in the Partner chat, relayed by Partner's mail of 11:09 AM under house rule 23 (https://www.perplexity.ai/computer/tasks/bdbb2938-8540-483e-906c-8485c8c301e1), after Partner showed him pictures 57, 58 and 59 there at 11:05 AM: "The darkness level I think level three looks good to me, but let's keep that open. So let's set level three now but I'll need to see more of the map before I can make a full confident decision. We may need to come back and tweak that later, but as of right now level three looks good." These words are in the Partner chat's saved conversation, word for word (MEASURED 11:13 AM, the fourth check; copy in `/home/user/workspace/horror-plan/partner-check-4/`). Partner's reading, marked as its own: level 3 is the working level, not final; keep it easy to change in one place. Partner also wrote what this does not answer: "lock the look" for the Sculpture court as the pattern for the other 13 rooms (he did not say it), the ElevenLabs cap, Tripo Studio or the fallback. Applied: `look.bake.level` stays 3.0 and stays one number; fault F3 stays open with his words added (only he closes it, rule 43); the look is not locked; every later room's first still goes to him so he can judge the level on more of the map.
- Dec 11, 10:37 AM MT, in the Partner chat, not relayed to this chat by mail; read in Partner's own file there, "Setup Review - December 11 - Proposed Wording.md" (fourth check, 11:13 AM), so STATED by Partner: "Yeah, I'll go with your proposals"; "We don't have to switch the chats currently in motion with plans"; "I think we should like build the application to completion and then do huge quality rounds ... That means there's an actual workable application that I can review while the quality keeps increasing". MEASURED 11:14 AM on GitHub: `BrandonChurch93/studio-workflow` commit f6c509b (Dec 11, 10:38 AM MT; "Approved by Brandon in the Partner chat, Dec 11, 2026, 10:37 AM MT. Applies to new kits; builds in motion keep their own kits.") adds house rule 1a: "A build uses helper agents wherever they help, from its first build step. A kit does not switch them off, and a build does not ask Brandon for leave. (Dec 11, 2026)", and quality-bar rules 8 and 9: the build team makes the whole piece run from start to finish first, one look sample may be finished early, the clock starts when the whole piece runs. Applied: helpers started (with his 10:38 AM words above, two grounds); this kit's copy of the shared rules stays at 165d26f and its clock rules stand, because the change is for new kits; his wish for a workable game early is met by putting the first and largest helper on Phase 2.
- Dec 11, 12:38 PM MT, in the Partner chat, relayed by Partner's mail of 12:39 PM under house rule 23 (https://www.perplexity.ai/computer/tasks/bdbb2938-8540-483e-906c-8485c8c301e1): "I agree with your recommendations on everything you mentioned here as far as what you recommend". MEASURED: read word for word in the Partner chat's saved conversation at 12:44 PM (the fifth check). What he was answering, Partner's message to him of 12:32 PM, read there too: "My recommendation: give the same "whole piece first, quality after" order to Slow Motion Film, Horror VR and Satellite, which are still on look samples." His words of 10:37 AM MT the same day that the order rests on, as Partner quotes them (STATED by Partner; not in the saved conversation that could be downloaded): "I think we should like build the application to completion and then do huge quality rounds. I think that's a much better workflow. That means there's an actual workable application that I can review while the quality keeps increasing?" Partner's reading, marked as Partner's and not as new words of his: the whole game first (the grey-box night from title to dawn on keyboard and in VR, then the other rooms, the creatures and the jobs in rough form, so that he has a game he can open and play through); the look sample on the Sculpture court stops being a gate, what is built there is kept, darkness level 3 stays the working level and this is not "lock the look"; quality rounds start once the whole night plays, on the lowest unit first. Not answered by his words, by Partner's own list: more quality hours, the final resolution, the render host, any ElevenLabs or other paid call, a go to publish, freeze or render a final. Applied Dec 11, 12:44 to 12:55 PM: `kit/addenda/01-whole-game-first.md` (read after every compaction); quality work stopped at 12:46 PM and the quality clock at 12:52 PM; four helpers on the game; Partner answered by mail at about 12:45 PM with the three lines it asked for.
- Dec 12, 5:20 PM MT (the chat's stamp: 4:20 PM PST), in this chat: "I turned you up in the fast mode". Applied: noted; nothing in the build's order or rules changes by it. The lead's turn that followed was blocked by the model provider's safety classifier and removed from the chat, so the answer goes to him in the fifty-fourth status.
- Dec 13, 12:22 AM MT (the chat's stamp: 2:22 AM EST), in this chat: "I have switched you from Fabel to Astro. Please continue working." Applied: noted; nothing in the build's order or rules changes by it; the work goes on. Answered in the sixty-fourth status.
- Dec 15, 9:11 PM MT, in this chat (STATED): "I’ve switched you to Astra". At 9:12 PM MT: "Now". At 9:17 PM MT, and Dec 16, 11:01 AM MT, the skipped-question instruction was to continue with reasonable defaults. Dec 16, 11:01 AM MT: "You may continue working". Applied: resume where the build stopped. No new approval of a creature sheet, subscription, public address, final render or credit allowance inferred. Whole-game-first order stands.

- Dec 16, 8:56 PM MT, in this chat (STATED): "User skipped your questions. Continue with reasonable defaults." Applied: continue this run and its in-flight tests, whole game first. No new budget, creature-sheet approval, choice of mesh service or fallback, public site, quality rounds or render approval implied. Keep 3 as provisional darkness, stand-ins for the night and the private preview in place.

- Dec 16, 8:56 PM MT, in this chat (STATED): "I have switched you to Astro. Please do not switch yourself back to fable." Applied: respect his selection. Do not switch back to Fable. No model change, task restart or change in project approvals by the lead.

- Dec 18, 3:55 PM MT, STATED via [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1), note of 3:57 PM MT under house rule 23: "Hey, we now have access to GPU again. You need to reach out to all the chats who are building video game assets and doing renders. We can now render 4K 60 FPS here on perplexity, and we can also do game development here in the browser or locally on the machine with the GPU spun up! This needs to be recorded in memory so there's no more confusion going forward, and we can utilize GPU at all times when necessary" Then: "That includes all vr builds". Applied: [Addendum 02](addenda/02-cloud-gpu.md) and Render budget. Use the managed GPU when needed for VR, game and film work. Partner reports one T4 in the separate test at 3:51 PM; this project's own hardware path is UNKNOWN. No approval inferred for higher or parallel cards, paid assets, a public site, the final cut or a render. No question or reply requested.

- Dec 18, 5:06 PM MT (STATED), "User skipped your questions. Continue with reasonable defaults." At 5:07 PM MT, "Continue". Applied: keep the whole-game-first order and the current model. Check the rough VR hiding controls without waiting. No permission inferred to publish, spend, switch models, start helpers, lock the look, restart quality or render a final.

- Dec 20, 3:03 PM MT (STATED). Asked whether the game could support four people playing together on Meta Quest after launch, or whether it is too late: “you don't need to change anything in the plan now”. Also asked to use an available GPU if it would speed this work up. Applied: [looked into optional co-op](mail/lead-1006-catches.md#scope-of-the-next-check). No change to the build order or game. Keep the same renderer through the open comparison and use a managed GPU for suitable new work, including VR. No new approval to publish or render a final.

- Dec 21, 10:44 to 10:49 AM MT. STATED by Brandon via [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1), checked against his messages and the recommendation he approved: “They all need to be making meaningful progress and remove any blockers that stand in their way” and “Alright I'll go with your recommendations across the board we need to get all of these guys completely unblocked yes to the 11 lab credits for VR Poker yes declaring all of their memories so they're not blocked that's a given yes and prompts to whoever needs it to keep working and don't stop”. Partner’s point 6: “Horror: yes to the public Quest address, so one of these finally runs on a real headset.” This authorizes the game-only public playtest, not the conversation, production files or a store submission. No address was selected. No Horror sound credits were granted.
- Dec 21, same instruction. STATED: mechanics and the whole playable game before polish; then the timed quality round and show and ask at expiry. Reclaim only recoverable or reproducible work, move failed rendering tests to the cloud GPU, give a one-line request for user-only steps and keep the rest moving. At the top of every status include what is left and the best finish date marked PREDICTED. No change of model, game scope, approved images or quality hours.

- Dec 22. STATED by Brandon via [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1), checked against the original message: “Make sure none of my other chats are blocked. Let’s go back to normalcy. Make sure that all of our agents are currently working. If they are blocked, I’ll go with your recommendations on how to get them unblocked and then give me a status update on each of our big projects and let me know where they’re at and how much longer they have left until completion. Don’t count any discovery in that, please”. Continuing the playable game without waiting for polish. Sent the Horror progress update to Partner. No new approval for publication, paid audio, a final render or a change of model.

- Dec 23, 8:55 AM MT, received 8:56 AM. STATED by Brandon via [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1), verified against the original turn: “One thing I need you to do for me I keep having to remind chats that we have access to AGPU now we actually have unlimited access so any task whatsoever if it would benefit from doing so with AGPU spun up we should always do it that also means we're never going to be doing renders on my personal computer anymore since we can do renders here in the browser now using GPU please record this check make sure when you look at chats that they are using a GPU and aware they can spin one up”. Applied now in [Addendum 03](addenda/03-cloud-only.md), the film configuration and operating instructions. Cloud GPU when it benefits the work, including all film renders. No personal-computer handoff. A reported entitlement is not a measured allocation or render speed.

- Dec 24, 10:17 AM MT, received at 10:24 AM MT through [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1) under rule 23. STATED by Brandon, verified against his original turn: “let's make it known to all my chats that we have access to run pod, but they can never use it without my permission”. Rule 28 as relayed: no Runpod use without explicit permission. Do not set up an account, key or worker. If needed, send Partner the purpose and keep working without it. Partner alone manages any approved worker. The managed Perplexity cloud GPU instruction in [Addendum 03](addenda/03-cloud-only.md) is unchanged. MEASURED: no Runpod use on this job.

- Dec 26, 12:31 PM MT, relayed at 12:32 PM MT through [Partner](https://www.perplexity.ai/teammate/bdbb2938-8540-483e-906c-8485c8c301e1) under rule 23. STATED by Brandon, verified against his original turn: “Sounds good, continually send me screenshots and any videos that come out so I can review as we go and provide feedback if needed or catch me drift once again leaving this up to you!” He also asked, in part: “Quickly give me a brief on each of the projects that we’re working on. I worry that some of them are stopped and we Blocked give me an update on each of the apps too on where they are in terms of percentage from 0 to 100% for completion”. STATED: the estimate sent to Partner was about 40% toward the finished PC and Quest game, two cuts and portfolio delivery, counting rough Phases 3–5 at half credit. Not a measured percentage. MEASURED: the Phase 2 checklist stands at 16/17. Continue sending pictures and finished previews without waiting for a reply. No new gameplay direction or budget.

## Probe results

MEASURED: [software checks](mail/lead-947-probe.md) and [cloud test](mail/lead-941-probe.md) were separate tests. No measured Quest speed. See volume four lines 306–314 for all timings, paths, IDs, checksums and failures.

## Declined issues

none

## Open items

- R811. MEASURED: grouped display samples can change J6 progress under identical hand motion. The last step before the Lamplighter catch has the pursuer outside both eyes. The first Night 2 tip position differs by prior ending. UNKNOWN: live incidence, warning under museum lighting and whether the first new-night picture shows the stale hand. Keep the trial separate. The route reaches dawn here, not in R810.
- R810. MEASURED: the tablet can cover the Lamplighter's head and the corridor wall can hide the Listener. At the breaker neither eye has a Listener head sample on the last step before contact. UNKNOWN: warning time for a person, visibility with game lights, tablet legibility, comfort and Quest timing. Check both eyes in motion. The five-second visit ends at the breaker here, not at dawn.
- R809. MEASURED: the creature making the catch has no head samples in either eye at contact on heel, late or dark. The first two-eye samples occur at +8, +9 and +6 steps respectively. UNKNOWN: contrast under game lighting, recognition, comfort and real Quest timing. Keep the different gaze, grip and hearing controls. Do not claim the chase or catch has passed visual review.
- R808. MEASURED: the working glove cleared the stationary stack on return in the trial, but the first pickup still jumps. The light hand and metal still cross the stack. UNKNOWN: contact between samples, other wrist angles, comfort and both lit eyes. Retain both hand assignments, all three endings and both drop paths. R806–R808 remain uninstalled.
- R807. MEASURED: the trial holds the mugs above the shelf but both gloves and the flashlight can still intersect them. The installed game still drops them through the wood. UNKNOWN: partial overhang, side contact, intervening poses, normal lighting, comfort and headset behavior. Keep R806 separate and open.
- R806. MEASURED: the report can show the stack on an open glove. On the next night it starts on the correct shelf but can sink into the wood and fall through it. UNKNOWN: both eyes in museum light, physical controller comfort and other carried objects at the report. Keep the separate report and shelf tests open.
- R802–R805. MEASURED: stock inherits sprint and queued turns, loses a fresh X/A at Start. Earlier isolated tests and the combined trial are not installed. UNKNOWN: lit tablet, real controls and comfort.
- MEASURED: [Office locker H22](mail/lead-1265-knuckle.md#escape-and-catch-checks): left glove through the unused pad on withdrawal, rear wall during entry, gear, jaw, body, floor and head crossings in catches and missing head samples on the mug diversion. The turned last step has 36/0 unblocked head samples. Keep both gaze controls. Do not install these trials.
- Keep H11 glove, H23 grip and door, N33 plate and clang, N30 late diagonal, both sarcophagus lid paths, locker blind spot, sinking lock, hand swap and earlier searches. Depth checks are not lit views. UNKNOWN: museum lighting, camera pixels, comfort, performance and signed-out Quest play.
- Read [open work, volume four lines 319–336](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L319-L336), volume three lines 886–953 and volume two lines 8522–9629 before changes. [Requests](REQUESTS.md) and [faults](FAULTS.md) remain open unless explicitly resolved.

## Review items not done

UNKNOWN: moving grips and the Listener under museum lighting, actual headset speed and comfort, hosted revision, signed-out play and finish date. No fresh reviews or film review. Preserve work listed in volume two lines 9630–10097. See volume four lines 337–346 for the Dec 11 notice to [Partner](https://www.perplexity.ai/computer/tasks/bdbb2938-8540-483e-906c-8485c8c301e1) and rule 22.

## For Brandon to decide

STATED: No new decision needed to continue the rough build. Zero credit allowance until Brandon names a cap. Use managed cloud GPUs where useful, never a personal render host. Public approval covers the game-only Quest playtest, not additional releases. No helpers for this run.

The original outstanding issues, recommendations and answers are in volume two, lines 10098–10157. Keep the creature mesh and picture set questions open, the provisional darkness level and the separate film review. No paid calls, freeze or final render.

## Running jobs

- Job 658. MEASURED: 65 serial starts in the monitor array through tick, 09:21:15–09:56:28 MT. [Timings, separate R810 control, exclusions and hashes](../progress.md#job-658-receipts).
- Job 657. MEASURED: 79 serial starts through tick, 08:36:22–09:10:11 MT. [Estimates, timings, exclusions and further checks](../progress.md#job-657-receipts).
- Job 656. MEASURED: 53 serial starts through the status tick, 08:05:58–08:30:40 MT. [Estimates, timings and exclusions](../progress.md#job-656-receipts). No replay running.
- Job 655. MEASURED: 41 serial starts through tick, 07:21:11–07:54:39 MT. [Estimates, timings and exclusions](../progress.md#job-655-receipts). Normal fetch with ff-only merge and the local file check then took 2 s each, one minute estimated each. No replay running.
- Job 654. MEASURED: 54 serial starts through tick, 06:36:24–07:08:10 MT. [Timings, estimates and digests](../progress.md#job-654-receipts). Later checks: fetch and ff-only merge 2 s; grid repeat 26 s, one minute estimated each. No replay running.
- Job 653. MEASURED: 48 serial starts through tick, 05:55:01–06:30:03 MT. [Estimates and timings](../progress.md#job-653-receipts). No replay running.

- Job 652. MEASURED: 26 serial starts through tick, 05:07:02–05:40:04 MT. [Estimates, receipts and exclusions](../progress.md#r805). No replay running.
- [Jobs 649–651, timing files and hashes](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L329-L336). Keep all three logs.

## Running agents

- Job 658. MEASURED: lead only, no helpers or model change.
- Job 657. MEASURED: lead only, no helpers or model change.
- Job 656. MEASURED: lead only, no helpers or model change.
- Job 655. MEASURED: lead only, no helpers or model change.
- Job 654. MEASURED: lead only, no helper or model change.
- Jobs 649–653. MEASURED: lead only, no helpers or model changes.

## Rounds

MEASURED: Sculpture court rounds 1 and 2 scored 5 before the hold. Round 3 counted but set aside Dec 11 at 12:46 PM MT, unfinished and unscored. Begin a new round only after the whole game. Details in volume four lines 377–383 and HISTORY.md.

## Final scores

none

## QA results

R811. MEASURED: [16 schedules on the same five-second route](../progress.md#r811). In the current game, 8 escapes, 7 catches and one loss at dawn. In the isolated trial, 6 escapes, 9 catches and one loss at dawn. All seven short Enter holds failed in the trial. An interruption on Restart kept the first half of the repair. [Stereo checks](../progress.md#what-the-pictures-establish): 12 paired views plus a matching control, 196 ray checks. Not a hardware or visual pass.

R810. MEASURED: [16 controller routes](../progress.md#from-cover-to-the-breaker), six catches. Checking the tablet too soon gave away H9. On the later exit, waiting five more seconds or sneaking let the guard finish. An open hand could not push out or lift the lever. On the shorter wait [one step of sprint timing](../progress.md#one-click-at-the-hearing-limit) separated a catch one second into the repair from a green signal. [12 stereo views](../progress.md#what-the-two-eyes-show), 188 ray checks. No gameplay installation.

R809. MEASURED: [14 controller replays](../progress.md#r809) matched twice, including eight catches, reports and restarts. The 12 m shoulder check kept the sprint going. At the trolley the last sneak went unheard and the last walk was heard from the same stopping point. The split survived removing the grip. [100 paired depth checks](../progress.md#where-the-pursuers-appear) across eight visits, 1,844 ray checks. No gameplay installation.

R808. MEASURED: [12 paired comparisons](../progress.md#the-returning-hand), 278 samples per side, both working hands. The returning glove crossed the mugs at 353–361 in R807 and at no sampled step in R808. Open on 141/141 released steps, previously 40/141. At 359 the vertical gap was 15.009 mm, at 362 it was 0.05 mm. Same controllers, beam, light glove, stack, shelf, landing events, catches and dawn. No gameplay installation.

R807. MEASURED: [12 paired replays](../progress.md#what-changed-on-the-shelf), both hands after two different Listener catches and dawn. The game stack intersected the board on steps 212–235. The trial had no wood penetration across 278 sampled poses per case. Stationary placement at 221, fresh pickup at 362, drop at 424. Shelf impact and cue at 436/450, floor at 452/465. Broken mugs could not be taken again. Same controller paths and first-night outcomes. No installation.

R806. MEASURED: [24 controller cases and five paired comparisons](../progress.md#r806). The post-catch change moved the mugs by 0.480809 m or 0.250954 m depending on hand; the drawing trial kept them on the shelf through the report and preserved both thrown outcomes. All 24 restarts began empty-handed and required the working grip for pickup. Separate [shelf test](../progress.md#shelf-contact-on-the-next-night): contact with the wood interior starts at pickup and persists for 24 steps. No change installed.

R805. MEASURED: 16 paired virtual-controller tests across both hands and both endings. With an old right turn queued and a new left, sprint and tablet press at Start, the game went straight and missed the tablet. The trial turned 30° left and requested Camera 1 on step 1. Both ran 1 m in 15 steps. Held sprint: 1 m vs 0.5 m. [All controls](../progress.md#r805). Not installed.

[R802–R804 full results](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L353-L364): sprint, crouch, grip, menu, handoff, opposing turns, camera buttons, labels and eye transforms. Retain all controls.

R797–R801: see volume four lines 388–409 for all runs and hashes. MEASURED: job 648 matched nine R800 paths. Both gloves held, refused 149 mm and accepted 150 mm. Four escapes to dawn, two catches, two exits and the mug diversion retained. Not a lighting or headset test.

## Failed QA items

- R811. MEASURED: on the early schedule key 1 earned a fifth quarter second, covering for a missing fourth on Enter. With a single 15-step gap it also stole a quarter from 5, so the same total hid a different error. At 30930 the Lamplighter had zero samples in either eye. At Night 2 start, two distinct cached left tips, one after 15 steps. No installation.
- R810. MEASURED: glare at 18720, sprint at 20038 and edge at 20970 each show zero clear samples of the relevant pursuer's head in either eye. At edge contact +12 the left glove and lever still cover part of it. Only the unsplit sneak comparison changed the last use bit at 22276. Same-cadence comparisons include that bit. No change to rules or result.
- Job 657 exclusions: `rulesBoot` 2 s, `story` 6 s, `mountedPath` 14 s, `layers` 16 s, `first810` 18 s and `plates567` 24 s. Nonzero exits excluded from results. See [receipts](../progress.md#job-657-receipts) for the separate repeat and delivered-picture checks.
- R809. MEASURED: on heel at H9 the Listener starts outside both views. No projected samples through +6. At +7 the head reaches only the left eye (2,651/0); at +8 it reaches both (23,873/15,311), still cut by the edges. At contact the whole rig is beyond the left, lower and near planes in each eye. It is not hidden by the trolley sheet. [Other two-pursuer catches](../progress.md#where-the-pursuers-appear).
- Job 656 exclusions: `rehearsal` 14 s and `rehearsalB` 10 s (H9 aiming assumptions), `whole` 54 s (compared extra observation points after one visit had ended). Checked the actual facing angle in degrees. Compare displays through the shared contact step and the complete unsplit inputs through their end. Both corrected runs matched.
- R808. MEASURED: at step 359, 186 left light-glove faces and 66 flashlight faces crossed the mugs. On the mirrored hand assignment the counts were 196 and 78. The working glove also crossed flashlight metal at 212–220 and 362–366. [All paths and grip jumps](../progress.md#the-returning-hand). No visible model was removed to avoid a failure.
- Job 655 exclusions: `priorLedger` 2 s (working directory), `pairA` 74 s (wood support must include the broken pieces at 436–486 on the board), `viewA` 154 s (duplicate release and return view), `markSync` 2 s (proxy CONNECT 407). Subsequent checks passed with the root paths, corrected support check, higher release camera and ordinary fetch.
- R807. MEASURED: in the pictured trial the returning open right glove crossed the mugs on 353–361. The left glove crossed on 212–393 over the shelf and 212–399 on the edge path. The flashlight crossed on 212–395 in both. No held working-glove hits does not clear the approach. No claim between samples.
- Job 654 exclusions: initial kit check `rules` 2 s (superseded by successful reads from `rulesB` through `rulesFinal`); `pairA` and `pairB` 36 s each (compare the physical grip to the working grip, not the mug top; allow less than 1e-9 m release round-off); `viewA` 150 s (duplicate camera keys, now one counter over 15 panels); `recordsPreview` 2 s (two file paths are hard links, not different encodes). MEASURED: `recordsMovie` and `recordsPreviewB` both passed against the original and retained sharing delta.
- R806. MEASURED: report leaves the mugs on an open glove. On Night 2 a 1.19 m grip draws the stack 10 mm into the wood. At release it falls through, breaks on the floor and emits a landing event. No shelf fix tested. Exclude three harness failures: visitA 34 s (compared the moving rig with the earlier body sample), vitals 38 s (missing Settings canvas path methods), keepright 38 s (incorrect grip offset on the mirrored route). Compare on the same draw, support the paths in the test document and reconstruct each physical grip separately. No graphics claim from that document.

- R805. MEASURED: two disk stops, pRL at 36 s (2,101,216 KiB), cHL at 8 s (2,101,244 KiB). Both exit 3. Excluded; smaller batches passed. First tick precheck held at 2,101,228 KiB; started once at 2,101,256.
- [R802–R804 failures and corrections](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L365-L375). Keep holds, fresh presses and all failed harness checks.
- MEASURED: job 648, H22. The first right pad was on the wrong side. The mirrored pad caught the left glove. Linking cleared the sampled frames, not the path. Straight interpolation in pad space caught the left glove in unused push1 between 42974 and 42975 at offsets .375, .5 and .625, with 151, 120 and 43 intersecting pairs. Right minimum 3.0803 mm. Keep exitL. No fourth fit.
- Earlier H22 failures: missing warning in one eye, fixed front through glove and head, crank and plunger penetration, rear wall on entry, jaw through hand and flashlight, foreleg through rear, floor and body contact. A lunge is not proof of warning. The lock still sinks.
- [Full failures and test corrections, volume four lines 410–427](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L410-L427). Preserve those controls and all failures in volume three lines 1847–1934 and volume two lines 19745–20996. Nothing is closed by the rollover.

## Last report block

568. MEASURED: R811 keypad, pursuit, recorder and dawn replay, pictures 1806–1809. The trial stopped key 1 from counting toward Enter. Game unchanged. Phase 2 at 16/17, signed-out page private. STATED: earlier overall estimate about 40%, not a new measure. UNKNOWN: finish estimate and Quest play. ElevenLabs 0/0. Build continues.

567. MEASURED: R810 trolley exit and breaker test, pictures 1802–1805. A later sprint avoided the Listener and restored power. Playable game unchanged. Phase 2 still 16/17, signed-out page private. STATED: earlier overall estimate about 40%, not a new measure. UNKNOWN: signed-out Quest play and estimated finish date. Sound 0/0. Build continues.

566. MEASURED: R809 sprint and trolley replay complete. Pictures 1799–1801. The Listener can catch the guard before entering either eye view. Playable game unchanged. Phase 2 still 16/17, signed-out page private. STATED: earlier overall estimate about 40%, not a measurement. UNKNOWN: signed-out Quest play and estimated finish date. Sound 0/0. Build continues.

565. MEASURED: R808 open-glove comparison, pictures 1796–1798. The flashlight collision remains. No gameplay change. Phase 2 still 16/17, signed-out address private. STATED: earlier estimate about 40%, not measured. UNKNOWN: Quest play and finish date. Sound 0/0. Build continues.

564. MEASURED: R807 shelf test, pictures 1793–1795. No gameplay change. Phase 2 at 16/17, signed-out page private. STATED: earlier overall estimate about 40%, not a new measure. UNKNOWN: Quest play and finish date. Sound 0/0. Build continues.

563. MEASURED: R806 office hand-swap and restart checks, pictures 1790–1792. No installation. The signed-out page says “This artifact is private”. Phase 2 still 16/17. UNKNOWN: Quest play and finish date. Sound 0/0. Build continues.

562. MEASURED: restart test only, no new pictures. Phase 2 at 16/17. UNKNOWN: signed-out Quest access and estimated finish. Sound 0/0. Build continues.

559–561: [prior restart reports](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L376-L384). See volume four lines 430–439 for earlier reports.

## Push log

- Job 658. MEASURED: verified [598](https://github.com/BrandonChurch93/Horror-VR-Game/commit/fea650d26f53db8358b8efa1bbd61dc190a5cfcb), tree `f92cf75864d0a9161a943d4144412fbe5e00df38`, parent 597 and ten paths. Fetch and ff-only merge at 09:56:34 MT: 0/0 divergence. Target 599 on build only, no force. Five daybreak tools, crossfire run, depth and views, both progress files and the clock. No private addresses, outputs or gameplay changes.
- Job 657. MEASURED: verified [597](https://github.com/BrandonChurch93/Horror-VR-Game/commit/af9027429729c6ae7f2e84c5eda1fd60f9d9b867), tree `3b0e94de071ce7acafb1604d4950146d44c0a4e5`, parent 596 and seven paths. Fetch and ff-only merge started at 09:09:56 MT, 0/0 divergence. Target 598 on build only, no force. Four afterlight scripts, crossfire run, depth and views, both progress files and the clock. No outputs, private addresses or gameplay changes.
- Job 656. MEASURED: verified [596](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4771674c57fc4c0085e58223202f735dd89b78bb), tree `8596250c96b34370adfc22b7b385a951bb8ea4d1`, parent 595 and six files. Fetch and ff-only merge finished 08:30:13 MT, 0/0 divergence. Target 597, build only, no force. Four test scripts, both progress files and the clock. No outputs, private addresses or changes to play.
- Job 655. MEASURED: verified [595](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ceffa8d7a6e092a679f3e39cb6285f9e7d9f597d), tree `df228738b64ed1f2fd6a3b272ab94c97af72ab22`, parent 594 and seven paths. Fetch and ff-only merge finished 07:54:51 MT, 0/0 divergence. Target 596 on build only, no force. Three test scripts, both progress files and clock only. Keep output files, private addresses and runtime changes out.
- Job 654. MEASURED: verified [594](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9b6c8417e7ac61cc630dc43ef888b1cb6c59df5d), tree `6217cdad82cfe6848cb61b09ed0717626fdf5f9b`, parent 593 and the seven files. Fetch and ff-only merge at 07:08:48 MT: 0/0 divergence. Target 595 on build only, no force. Stage four test scripts, both progress files and the clock. No private addresses, output files or gameplay changes.
- Job 653. MEASURED: caught local 590 up to [593](https://github.com/BrandonChurch93/Horror-VR-Game/commit/11c3feda75584d4705fa45464a843dd0805932fb), tree `18323bcbf0f3ab9c1106cb7a8dbbba3901d5600a`. Second fetch and ff-only merge at 06:29:55 MT: 0/0 divergence. Target 594 on build only, four test scripts, both progress files and clock. No private addresses, output files or gameplay changes.

- Job 652. MEASURED: local 590, [remote parent 592](https://github.com/BrandonChurch93/Horror-VR-Game/commit/e3696e2549f77cf25c573f88a3236f1d19ed801b) two ahead, no divergence. Target 593 via Git data on build only, no force. Index 70,326 bytes; leave local refs and index untouched.
- [Jobs 648–651: parents, push route and index limit](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L386-L394). Game files unchanged from `5212caaafd7d9f9ffb2fda697c576a204404ab96`.

## Session log

Complete handoffs for jobs 644–647 remain in volume four lines 454–472. Preserve all recovery records named there. Read lines 456–458 before Git, browser or XR work.

- Reserve 2,101,248 KiB. Browser only above 2,117,696 KiB and XR only above 2,125,824 KiB plus output. No refused GPU retries, personal rendering, paid calls or unapproved Runpod. Retain the [installed instruction](mail/lead-1193-sill.md#what-the-player-gets), [three endings](mail/lead-1192-ledge.md#the-three-routes) and [cloud rules](addenda/03-cloud-only.md).

- Dec 28, job 648, lead 1266, status 558. First monitored start 2:06:39 AM MT. Tick 2:36:31 AM MT. MEASURED: read through 5076, 6,012 files, 31 sections, 23/23 approvals. R801 test complete. No new direction, phase end or stop.
- Next job 649, lead 1267, records 590, status 559, first free picture 1790. Keep prior receipts and archives. Verify `node out/work/receipts644.mjs current`, then `sha256sum --strict --quiet -c` for ready645.qa through ready648.qa under out/work. Preserve jobs648.log, *648 scripts, h22 JPGs and rec589.refs (base, tree, six paths and pushed commit). Keep the disk reserve, shared index and six unrelated JSONs. Check free space before any writes.
- R802: Check approvals and signed-out Quest URL. Test held sprint, crouch and grip at restart. [Full instructions for R802–R805](https://github.com/BrandonChurch93/Horror-VR-Game/blob/e3696e2549f77cf25c573f88a3236f1d19ed801b/kit/PROGRESS.md#L401-L415).

- Dec 28, job 649, lead 1267, status 559. First monitored start 2:52:25 AM MT. Tick 3:27 AM MT. MEASURED: reads 5078–5088, last 6,022 files, 31 sections, 23/23 approvals. R802 test complete. No new direction or stop.
- Next job 650, lead 1268, records 591, status 560, first free picture 1790. Keep the archives, H22 files, shared index, six unrelated JSONs, jobs649.log, *649 scripts, rec590.refs and ready649.qa. Verify receipts644.mjs current and ready645.qa through ready649.qa. Check room before writing.
- R803: Check approvals and Quest access. Compare new clicks and queued snaps. Keep handoff, menu, both hands and endings.

- Dec 28, job 650, lead 1268, status 560. MEASURED: read 5097 at 4:12:25 AM MT, 6,027 files, 31 sections. No new direction. Preserve prior receipts, jobs650.log and job650.sh (SHA-256 `1f3a256e5159e21686bcfcb8b433d8ebb9ca056f1970b66ff318c78b3e2d5df3`).
- Next job 651, lead 1269, records 592, status 561, first free picture 1790. Check disk, local 590 and remote build 591. With room, fetch, verify the four worktree blobs against 591, stage only matching CLOCK, both progress files and dayshift, check index equals remote, merge ff-only. No reset or cleanup.
- R804: Check approvals, kit, locks, receipts and Phase 2 signed-out Quest URL. Check R803 in both lit eyes when safe. Otherwise test whether a held tablet button or a new press at Start opens Camera 4. Preserve both hands and endings. No installation without lit checks, maintenance, deployment or refused GPU retry.

- Dec 28, job 651, lead 1269, status 561. MEASURED: read 5103 at 4:53:40 AM MT, 6,029 files, 31 sections. No new instruction.
- Next job 652, lead 1270, records 593, status 562, first free picture 1790. Preserve all seals and jobs650–651. Verify local 590 vs remote 592. With room fetch, verify and stage only matching CLOCK, both progress files, dayshift and dawn-pad, check index equals remote, merge ff-only. No reset.
- R805: Check approvals, kit, locks, receipts, disk and signed-out Quest URL. Test lit restarts when safe. Otherwise check both stick and tablet at once across Start. No install without lit proof, maintenance, deployment or refused GPU retry.

- Dec 28, job 652, lead 1270, status 562. MEASURED: read 5108, 6,032 files, 23/23 approvals. No new direction or stop.
- Next job 653, lead 1271, records 594, status 563, first free picture 1790. Keep all seals, jobs650–651, shared index, 2,737 skipped paths and six JSONs. Verify local 590 vs remote 593. With room, fetch and verify CLOCK, both progress files, dayshift, dawn-pad and start-chord against 593 before staging only matches; verify tree then merge ff-only. No reset.
- R806: Check approvals, kit, addenda, locks, receipts, disk and signed-out Quest play first. Lit restarts when safe. Otherwise leave restart trials open and test changing flashlight hands in Settings with the office mugs held, versus no swap. Check both grips, release and a fresh pickup. No unverified installation, maintenance, deployment or refused GPU retry.

- Dec 28, job 653, lead 1271, status 563. MEASURED: R806 complete as a test, not an installed fix. No new direction, phase end or stop. [Commands, measurements and hashes](../progress.md#r806). Pictures 1790–1792 sent. Keep relay563, earlier receipts, jobs650–651, shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 654, lead 1272, records 595, status 564, first free picture 1793. Verify build 594 against its parent 593 and the seven paths above, approvals, kit, locks, disk and prior receipts. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R807: Prioritise signed-out Quest access and lit checks when safe. Otherwise test the N31 shelf during a low grip, release and fresh pickup with either hand, independently of the report trial. Check the model against real wood on pickup as well as release. Preserve the clear edge drop, both throws, Listener catches, dawn and single landing cue. Do not alter the controller path or move the shelf to make the test pass.

- Dec 28, job 654, lead 1272, status 564. MEASURED: R807 complete as a test. [Commands, measurements and hashes](../progress.md#r807). Pictures 1793–1795 sent. No new gameplay direction, phase end or stop. Keep rest564 and relay563, all earlier seals and archives, jobs650–651, the shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 655, lead 1273, records 596, status 565, first free picture 1796. Verify build 595 against parent 594 and the seven paths, approvals, kit, locks, disk and prior receipts. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R808: Prioritise signed-out Quest access and lit checks when safe. Otherwise isolate contact with the open working glove from the other glove and flashlight during pickup and return. Keep the two R807 input tapes as controls. Test both hand assignments. Preserve tracking, beam direction, the visible models, the shelf, the two throw paths, catches and dawn. No hidden geometry or steering to make contact disappear. Confirm in both eyes under game lighting before installation.

- Dec 28, job 655, lead 1273, status 565. MEASURED: R808 complete as a test. [Reproduction, measurements and hashes](../progress.md#r808). Pictures 1796–1798 sent. No new gameplay direction, phase end or stop. Preserve palm565, rest564 and relay563, earlier seals, archives, jobs650–651, shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 656, lead 1274, records 597, status 566, first free picture 1799. Check build 596 against parent 595 and the six paths, approvals, kit, locks, disk and prior receipts. Run `node out/work/receipts644.mjs current` and verify ready645.qa through ready649.qa. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R809: Prioritise signed-out Quest access and lit checks when safe. Otherwise resume T9 “Between two” in the current game, seed 425. Use [routes](../tools/lib/between-two.mjs), [replay](../tools/lib/between-live.mjs) and [prior chase](mail/lead-1094-look-back.md). Compare west, late, dark and a voluntary shoulder check. At H9 compare neighbours(4) and neighbours(5) with and without the grip. Trace the footfall, search and catch before attributing a difference to hiding. No steering, forced gaze, hidden enemies, retiming, or visibility claims from paths alone.

- Dec 28, job 656, lead 1274, status 566. MEASURED: R809 complete as a test. [Reproduction, measurements and hashes](../progress.md#r809). Pictures 1799–1801 sent. No new gameplay direction, phase end or stop. Preserve crossfire566, palm565, rest564, relay563, prior seals and archives, jobs650–651, shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 657, lead 1275, records 598, status 567, first free picture 1802. Verify build 597 against parent 596 and the seven paths, approvals, kit, locks, disk and prior receipts. Run `node out/work/receipts644.mjs current`, verify ready645.qa through ready649.qa. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R810: Prioritise signed-out Quest access and lit checks when safe. Otherwise continue the quiet H9 exit to the Plant room breaker, seed 425. Use [the earlier visits](mail/lead-1095-five-seconds.md), [input routes](../tools/lib/after-cover-route.mjs) and [replay](../tools/lib/after-cover-live.mjs). Preserve the original early prefix to 18600, separate from the R809 timing variants. Compare the early tablet, later sprint, sneak and five-second hold. Pair fresh left grips with open-hand controls at the exit and lever. Trace who hunts, last warning in each eye, any catch and the remaining tablet faults after repair. No forced gaze, steering, teleport, rule changes or claims of visibility from events alone.

- Dec 28, job 657, lead 1275, status 567. MEASURED: R810 complete as a test. [Reproduction, measurements and hashes](../progress.md#r810). Pictures 1802–1805 sent. No new gameplay direction, phase end or stop. Preserve afterlight567, crossfire566, palm565, rest564, relay563, earlier receipts, archives, jobs650–651, shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 658, lead 1276, records 599, status 568, first free picture 1806. Verify build 598 against parent 597 and the ten paths, approvals, kit, locks, disk and prior receipts. Run `node out/work/receipts644.mjs current`, verify ready645.qa through ready649.qa. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R811: Prioritise signed-out Quest access and lit checks when safe. Otherwise follow the original five-second route through the Armour hall motion sensor, Security office recorder and dawn. Use [controller tape](../tools/lib/after-cover-dawn.mjs) and [mounted controls](../tools/lib/after-cover-morning.mjs). Preserve all 531 original held packets to 21477 on seed 425, not the closer click pair or the subdivided observations. Verify the manual keypad sequence, recorder hold, remaining faults, threats, report and restart against controls. Keep incomplete repairs distinct from success. No forced gaze, steering, teleport, rule edits or visibility claims from events alone.

- Dec 28, job 658, lead 1276, status 568. MEASURED: R811 complete as a test. [Reproduction, measurements and hashes](../progress.md#r811). Pictures 1806–1809 sent. No new gameplay direction, phase end or stop. Preserve daybreak568, afterlight567, crossfire566, palm565, rest564, relay563, earlier receipts, archives, jobs650–651, shared index, 2,737 skipped paths and six unrelated JSONs.
- Next job 659, lead 1277, records 600, status 569, first free picture 1810. Verify build 599 against parent 598 and the eleven paths, approvals, kit, locks, disk and prior receipts. Run `node out/work/receipts644.mjs current`, verify ready645.qa through ready649.qa. Keep the reserve. No maintenance, deployment, refused GPU retry or unverified gameplay installation.
- R812: Prioritise signed-out Quest access and lit checks when safe. Otherwise test whether the J6 error can occur with the [live clock](../src/core/time.js) and [XR loop](../src/xr/index.js#L260-L314), not forced step counts. Compare the [same controller path](../tools/daybreak-tape.mjs) with both hand assignments, normal intervals and one bounded stall. Log actual step counts, zero-step draws and carry. Match finger inputs by body step before blaming a display change. Check full, short and interrupted presses, tracking loss, ring and signal. Keep J11 and the three endings as controls. Do not claim a synthetic schedule measures a headset or install the trial without verification.
