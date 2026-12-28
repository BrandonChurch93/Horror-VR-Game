# Progress

The Builder's memory. Read it at the start of every run and after every compaction. Keep every section. Write `none` where there is nothing.

Preserve all prior receipts and failed checks. When the active ledger exceeds about 90,000 bytes, retain the completed volume word for word and start a new active record. Read the relevant history before changing a feature. Later addenda and Brandon's notes take precedence. Read Git volumes with `git show <commit>:kit/PROGRESS.md`; verify with SHA-256.

- [Volume one](HISTORY.md): early statuses, Phase 0, look development, judging and QA.
- [Volume two through 523](HISTORY-through-523.md.xz): `xz -dc kit/HISTORY-through-523.md.xz` or commit `3a4cb2650ebc511720926e73a592c230c6cdae35`, SHA-256 `d71666ec43b2026d492d68f24810484c67bd753d4e6692ac893f52d974febaee`.
- [Volume three through 554](https://github.com/BrandonChurch93/Horror-VR-Game/blob/c908dd9abad4f8c0120082c28bbd2d74db15a911/kit/PROGRESS.md): jobs 613–644, handoffs 1937–2266. SHA-256 `4c482f3c8dc9969fe7181de0644b580abde1275d9c68926052f61169d54f9abb`.

MEASURED: Volume four, [HISTORY-through-558, verbatim](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md). Read with `git show 6c52505ef574a508dc106c6d741c5bda65d2ab1a:kit/PROGRESS.md` (475 lines, 114,585 bytes, Git blob `1c39b3f099f426a0a7897d0a328c1c4082ab977f`, SHA-256 `fe36def34c2638d98fbf5369e2358eb6b3bb5623c72c6e0bc51ed7c9a4e817e8`).

Volume four index: status and pictures 15–63, clock and phases 64–139, units and sound 140–192, workspace and tools 193–224, decisions 253–268, probe 304–314, jobs and agents 353–376, QA 388–427, reports and pushes 428–451, handoffs 452–475. Read the relevant entry before work on that feature. Preserve every earlier receipt and recovery instruction, especially lines 456–458. No open item is closed by moving finished history.

## Status

- Dec 28, 4:57 AM MT, status 561, job 651. MEASURED: R804, rough Phase 5. New tablet presses at the Night 2 trigger were lost in the game, not the trial. Build running.

- Dec 28, 4:14 AM MT, status 560, job 650. MEASURED: R803, rough Phase 5. Tested 24 paired restarts. The trial ignored the old sprint and turn but kept new inputs. Game unchanged. Build running.

- Dec 28, 3:27 AM MT, status 559, job 649. MEASURED: R802, rough Phase 5. A sprint can carry into Night 2 after dawn or a Listener catch. The isolated reset restored walking and took the next click without centering. Playable game unchanged. No decision, phase end, review, quality check or deployment. The build keeps running.

- Dec 28, 2:36:31 AM MT, status 558, job 648. R801, rough Phase 5. MEASURED: Both gloves cleared the wider crank and held the new exit pads without sinking into them. On release the left glove crossed the unused pad between two replay frames. Kept the trial out of the playable game. No decision, phase end, review, quality check or deployment. The build keeps running.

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

- Job 651. MEASURED: controller data only. No new picture or preview.

- Job 650. MEASURED: No new visuals.

- Dec 28, job 649. MEASURED: Controller data only. No new rendered view or clip. Latest pictures still 1788–1789, first free 1790.

- Dec 28, job 648. MEASURED: Attached both 1280×500 comparisons after full-size inspection. Old hardware on the left, trial on the right, same camera and posed hands. Work light, not museum lighting or headset captures. Four new replays from the title reproduced the four poses and both decoded JPGs. Sharing changed file metadata, not RGB. Sent files retained in `out/work/h22/`, not staged. [Preview 06](mail/lead-991-night.md#preview-06) rechecked, unchanged, silent, 26 s, flashes at 13–14.5 s.
- MEASURED: Horror VR Game - 1788 - Right glove at the full locker pull before and after fitting the crank - 1280x500.jpg. Step 35764, 200 mm. Sent 84,393 bytes, SHA-256 `1dde835cd78fe98a503d0691acd5eab799d71eadccad1eede519cd0fc42fbaa6`.
- MEASURED: Horror VR Game - 1789 - Left glove pushing out of the locker with the old grip and the linked pads - 1280x500.jpg. Step 42964, 150 mm, before release, not the later intersection. Sent 83,474 bytes, SHA-256 `47a0a25108a89c2119956d7e44c360fe5d52358bb33d659e4edac38296216c5c`.

## Clock

- Status 561, 4:57:11 AM MT. MEASURED: paused, 3.038/36 h used, 32.962 left. Sculpture court 4/10, lowest and only score of 30.

- Status 560, 4:14:40 AM MT. MEASURED: paused, 3.038/36 h used, 32.962 left. Sculpture court 4/10, low and only score of 30.

- Dec 28, 3:27 AM MT, status 559. MEASURED: quality paused for the whole game at 3.038/36 hours, 32.962 left. Sculpture court 4/10, project low and only scored unit of 30. STATED: minimum 7, aim 9.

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

- Job 651. MEASURED: ElevenLabs 0 calls, 0/0 credits.

- Job 650. MEASURED: ElevenLabs 0 calls, 0/0 credits.

- Dec 28, job 649. MEASURED: ElevenLabs 0 calls, 0 credits of 0. No audio generation, mix or listening test.

## Workspace record

- Job 651. MEASURED: 23/23 approvals. Verified 2,031 prior entries and 22/27/24/19/9 more. No browser, deployment or GPU request. Signed-out Quest play UNKNOWN.

- Job 650. MEASURED: 23/23 approvals. Verified 2,031 prior entries and 22/27/24/19/9 additions. After tick 2,101,272 KiB free. No browser, GPU, maintenance or deployment. UNKNOWN: signed-out Quest access.

- Dec 28, job 649. MEASURED: 8,323 tracked at baseline, gate passed, 23/23 approvals, prior inventories and 22/27/24/19 more rows verified. Lowest sampled through tick 2,101,292 KiB. GitHub public, no Pages, homepage or deployments. No signed-out Quest address verified. No browser, headset, GPU request, personal render, Runpod, paid call or maintenance.

- Dec 28, job 648. MEASURED: Gate passed on 8,320 tracked paths and 23/23 approvals. Verified 2,031 prior entries including eight pictures in Git, then 22, 27 and 24 additions. Lowest sampled free through the tick 2,101,416 KiB, reserve 2,101,248. No maintenance, browser or hardware XR launch, refused GPU retry, personal render, Runpod or paid call.
- MEASURED: No GitHub Pages, homepage or deployments. One Vercel project listed, no game match. Existing private game, preview and both pictures present in the library. UNKNOWN: hosted revision and signed-out Quest access. Phase 2 step 17 remains open.

## Tool record

R804. MEASURED: `node --max-old-space-size=3900 tools/dawn-pad.mjs` then one argument line below without its SHA-256. Use 1–3 pairs per process. Script `42f823d061b5183085f71857560c3b8daf2cac3b4315b9d74b49acc968847d4b`. Direct probe: 18 rows per version, stock repeated. Virtual controllers only.

```text
probe  c8000cf74be1dd905059f48233e3da03c7b98a84841aa31d74602b33939896b5
heard right fresh  6d00166d5d1faf3605b94ee9ea8b21bbf960c05d131034f80c7baded8378cf16
run left held fresh  f4c478c54086f00565c0f47b1bc84249f29ff825ce1890268d15f9cead08472a
heard right batch upper again  78df10b4889419a96ecf1430b4994f2d09b33cfb0f178cab5ed575393b11e42e
run left after upper  ad40fbaacf35662adfd5793e5131a2b26845114a63fea787e15afbd60121dec9
run left again batch  b85b09f7d50a6c01a0ab64707f2ce86e10d20058e465372a37d256385e2d0a24
heard right held after  c104bab678f422a9fe938d8003ac6533840d012b8cf7a40cc82d60f0e4c8db4a
heard left held fresh after  43eb6cbb8c37a4b57861194f390a74b32f7bd31e62b24117c36e20736c45e205
run right held fresh after  bf3172a586ee1f6d398e61610b703b46bdb0b9a8bdb4c60693dc25000f57c3e6
```

R803. MEASURED: `node --max-old-space-size=3900 tools/dayshift.mjs` plus `probe` or one line up to its SHA-256. Each suite runs stock then trial, hands name the hand on Start. Script `e5526d18436c0b662b7c23e0e0eb53bae25b07ace06bf08f532ca910b70bfe0c`.

```text
heard right opposed  3aa7940e5e8ae0126b5eeaac4170498ccdfa8a09c18edc6ee2e34421ed03923f
run left held click pending  62c40172133bfee70d9ec3f32d08f58015fd3e78a36f222ba8d3f567dcc03b83
heard left held  d88ae9ea8183434fe6972d9911d4fd7007112db63cc06de0c328b5b7fd734133
run right new smooth opposed  dff85b9b586d08128ca52e956c4fa2b564b2d1782d884a2ede669cf672c39ae6
heard right held click pending  9853a9469eeb3a353ff4761a8b4a47258cf1f812e6f32f02fb69a59356dfdfcf
heard left click smooth pending new opposed  18a0262e74877bf4974aba6d4cc749d91a489b51ef393e230474b56d5959cf2b
run right held click pending  80352d57218c8528cf1981b7d6153d48184acc85e490df35b5acb9f283a7d64f
run left new smooth opposed  e8f465a1adc7ffdbc6329a6dff9851aa6d7cfec5b72a53013bc43151c7592847
heard right smooth new  ba921f6f4a9c854602f09570667ab40df077ddac6cf090cdbc6ff67d4a9ae06f
```

R802, job 649. MEASURED: [Night 2 replay](../tools/nightshift-replay.mjs) SHA-256 `27d71b1d7e8c9f1f3b722ac12d46219ec2fed01fa94163e246ba4db2904b2d91`. Node with virtual Quest controllers. No pixel or headset measurement. Use `node --max-old-space-size=3900 tools/nightshift-replay.mjs` with the following arguments, one run at a time:

- Stock: `run left crouch stand lift center open grip sprint walk`, `heard left`, `heard right`, `run right`. Default order: walk sprint lift center crouch stand grip open. Hand is the working hand, not the sprint stick.
- Trial: `--reset run right sprint lift`, `--reset heard left sprint lift`. With no centering: `--reset --tilted run left`, `--reset --tilted heard right`. Matched stock: omit --reset on the last two. Direct: `probe` (stock, trial, stock). Reference: neutral firstlight runs. SHA-256 receipts, identical probe rows printed once:

```text
reference run right 785c53a72324bb286b3a70fb1187e47b9d8b5c2260be68e5001ab45f0459095c 43186 dawn
reference heard left 44f7b3d3eb62cbecff4f94fc8af4f960cb893f16734a1fd7d8b8200bb607b205 35896 caught
suite run left 8 3df1744ff098793285d1226c4406b783d9ce79ef2e29117327db0b1adb179f08
suite heard left 8 22be0db4770f6347d39e6294049965e584e5cd90c6b9a1f31e55a0a69d1e4ead
suite heard right 8 45a66feff6bf51343617ada1bf4ef06809b6729d12d7208a92e6a5749f2e5d39
suite run right 8 4e3f1ac8a47a10d16094d03cdfec1c908a65f9978e920c2337ae1fa875e32068
probe stock 16 e35afd55b65b5236dcc7b194c29d3de12f4672411fccc994a41572a1779c6a4c
probe trial 16 90f26e5a8285cc85a5cdecff3fbf4ea450a9d942f99f066506cbbe2f2ba1e0d9
reset run right 2 5088edbeec987e14ea94f309169715d64594245d28cd5623db5328061f94bd74
reset heard left 2 f3fd6ea68852c091936fc2a1ce8535ff8a4e2f4cba884fa180990b1e0f4f435b
reset run left 2 ca66b5574f875a43d6395ef6d4eac13b8fcb4ce8c10e3dab404cf5edfe82c4a1
reset heard right 2 3685b4c2a1ea63587b8c67b5366ce95041b31d4a3844c564bb799f98030e829d
suite run left 2 783541ca250610637776f806431b179726147e6e395dca5d5bb28210d8afc1b2
suite heard right 2 e30112ead5de94c0fee3574e2a7344edc27901ceb1c5aae473cb29be459ce9e8
```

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

- Job 651. STATED: At a new night keep only a fresh X/A from the trigger sample, not an old toggle or a camera step. Test module only. Keep the mid-night handoff.

- Job 650. STATED: Keep only a click and snap made on Start, not the net queued turn. Preserve tilt, held-button state, menu and mid-night handoff. Trial only.

- Dec 28, job 649. STATED: Keep sprint across a menu or mid-night handoff. On a new night, test clearing the old sprint and reclassifying the stick already sampled, retaining the previous button level. This is a trial in separate module URLs, not a game edit. A fresh click simultaneous with Start is untested.

- Dec 28, job 648. STATED: Stop after the third H22 fit. A still frame misses the crossing on withdrawal. Do not install, change the tracking, hide a pad or move the guard. Keep the failed replay as a test and move to the next-night controls.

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

- R804. MEASURED: simultaneous press still missed in installed controls. UNKNOWN: lit feed and headset behavior.

- R803. MEASURED: Stock still inherits sprint and snap. Start-frame tests below supersede R802 unknowns. UNKNOWN: lit views and headset feel.

- MEASURED: R802. Sprint carries through a new night if tilt stays high. UNKNOWN: simultaneous Start and sprint, queued turn, lit replay and headset feel. Keep the failing stock control.
- MEASURED: [Office locker H22](mail/lead-1265-knuckle.md#escape-and-catch-checks): left glove through the unused pad on withdrawal, rear wall during entry, gear, jaw, body, floor and head crossings in catches and missing head samples on the mug diversion. The turned last step has 36/0 unblocked head samples. Keep both gaze controls. Do not install these trials.
- Keep H11 glove, H23 grip and door, N33 plate and clang, N30 late diagonal, both sarcophagus lid paths, locker blind spot, sinking lock, hand swap and earlier searches. Depth checks are not lit views. UNKNOWN: museum lighting, camera pixels, comfort, performance and signed-out Quest play.
- Read [open work, volume four lines 319–336](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L319-L336), volume three lines 886–953 and volume two lines 8522–9629 before changes. [Requests](REQUESTS.md) and [faults](FAULTS.md) remain open unless explicitly resolved.

## Review items not done

UNKNOWN: moving grips and the Listener under museum lighting, actual headset speed and comfort, hosted revision, signed-out play and finish date. No fresh reviews or film review. Preserve work listed in volume two lines 9630–10097. See volume four lines 337–346 for the Dec 11 notice to [Partner](https://www.perplexity.ai/computer/tasks/bdbb2938-8540-483e-906c-8485c8c301e1) and rule 22.

## For Brandon to decide

STATED: No new decision needed to continue the rough build. Zero credit allowance until Brandon names a cap. Use managed cloud GPUs where useful, never a personal render host. Public approval covers the game-only Quest playtest, not additional releases. No helpers for this run.

The original outstanding issues, recommendations and answers are in volume two, lines 10098–10157. Keep the creature mesh and picture set questions open, the provisional darkness level and the separate film review. No paid calls, freeze or final render.

## Running jobs

- Job 651. MEASURED: 19 serial starts through tick, estimates and exits in `out/work/jobs651.log`, SHA-256 `ff16ab3858209a76d44782b0a785754cdda6f0a8df3e22b0842865b72d644331`. No replay running.

- Job 650. MEASURED: 22 sequential starts through tick. Estimates, lows and exits in `out/work/jobs650.log`, SHA-256 `6ee3775715a37970b964e56f2880105cc0db075260a770c612c5830af7c2820f`. None running.

- Dec 28, job 649. MEASURED: 36 monitored starts through markStatus. Estimates, disk, durations, failures and outcomes in `out/work/jobs649.log`. Sequential, then records and Git checks. No render running.

## Running agents

- Job 651. MEASURED: lead only.

- Job 650. MEASURED: lead only.

- Dec 28, job 649. MEASURED: lead only, no helpers or model changes.

## Rounds

MEASURED: Sculpture court rounds 1 and 2 scored 5 before the hold. Round 3 counted but set aside Dec 11 at 12:46 PM MT, unfinished and unscored. Begin a new round only after the whole game. Details in volume four lines 377–383 and HISTORY.md.

## Final scores

none

## QA results

R804. MEASURED: 18 pairs, 36 replays, 25 Night 2 samples each. Seed 19 to 20, J3/J6/J11 fixed. Both hands after dawn and Listener catch. New X/A with Start: stock needed a second press (Cameras 1–4 at ticks 13/16/19/22), trial 1/4/7/10. Held: both waited for the second press. Next tick: both 1/4/7/10. With both face buttons and three initial steps, heard right and run left: 16/19/22/25 vs 3/7/10/13. Checked labels, tiles and eye transforms, not pixels.

R803. MEASURED: 48 replays, seed 19 to 20, both hands after dawn 43186 and Listener stop 35896. Stock/trial at 15 ticks: held sprint 1/0.5 m, fresh click 1/1 m. Pending right −30/0°, new right −30/−30°, pending right then new left 0/+30°, smooth −18/−18°. Re-click worked without centering. Settings and handoff checked. Virtual pads.

R802. MEASURED: 32 stock cases (eight inputs, two hands, two endings). Seed 19 fixed J3/J6/J11. Dawn step 43186, 6:00 AM. Listener event 35895, stop 35896, 4:59 AM. Held trigger stayed at the report, new pull started seed 20. Held crouch did not lower the guard; fresh click sneaked. Neither old grip took the offered mugs; fresh squeeze took N31 at step 241.

At .8 tilt for 15 steps at 60 Hz, stock sprint and lift went 1 m, walk and center .5 m. All eight reset trials walked .5 m, then ran on a new click. Four did so without centering; four matching extra stock cases still ran from the first step. Direct tests: 16 rows each across tilt, dead zone, handoff and menu. Stock digest identical before and after the trial.

R797–R801: see volume four lines 388–409 for all runs and hashes. MEASURED: job 648 matched nine R800 paths. Both gloves held, refused 149 mm and accepted 150 mm. Four escapes to dawn, two catches, two exits and the mug diversion retained. Not a lighting or headset test.

## Failed QA items

- R804. MEASURED: dawnL disk stop 96 s, 2,101,236 KiB, exit 3. catchL heap failure 374 s, exit 134. Excluded both. dawnRa and rulesF refused before start. dawnRb missing module, exit 1. Explicit resolution passed dawnRc. Reserve monitor retained. Transient 2,101,244 after saving script, then 2,101,264.

- R803. MEASURED: probe and probeB exit 1. Isolated loader URLs passed probeC. caughtL stopped at 8 s, 2,101,212 KiB free, exit 3. Excluded. Smaller runs completed all six left catch pairs.

- MEASURED: R802. The installed controls still inherit sprint even after releasing the click with the stick tilted. Harness failures dawnRight, dawnRightB, sampleDelta and dawnRightC retained. Rule callbacks precede body ticks. Crouching adds exactly one final cloth cue: assert it separately, compare the other entries unchanged. The first direct probe failed on the scene's sight.u8 import; probeDirect tests input alone. Full replays still use the scene.
- MEASURED: job 648, H22. The first right pad was on the wrong side. The mirrored pad caught the left glove. Linking cleared the sampled frames, not the path. Straight interpolation in pad space caught the left glove in unused push1 between 42974 and 42975 at offsets .375, .5 and .625, with 151, 120 and 43 intersecting pairs. Right minimum 3.0803 mm. Keep exitL. No fourth fit.
- Earlier H22 failures: missing warning in one eye, fixed front through glove and head, crank and plunger penetration, rear wall on entry, jaw through hand and flashlight, foreleg through rear, floor and body contact. A lunge is not proof of warning. The lock still sinks.
- [Full failures and test corrections, volume four lines 410–427](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/kit/PROGRESS.md#L410-L427). Preserve those controls and all failures in volume three lines 1847–1934 and volume two lines 19745–20996. Nothing is closed by the rollover.

## Last report block

561. MEASURED: tablet test complete, not installed. Phase 2 at 16/17. STATED: prior estimate about 40%. Finish UNKNOWN.

560. MEASURED: Phase 5 test complete, Phase 2 at 16/17. STATED: prior estimate about 40%. Finish UNKNOWN.

559. MEASURED: Phase 5 restart check complete, not installed. Phase 2 at 16/17. STATED: prior estimate about 40% overall. PREDICTED finish UNKNOWN. No new visual or credit use.

Earlier status blocks are in volume four lines 430–439.

## Push log

- Job 651. MEASURED: [parent 591](https://github.com/BrandonChurch93/Horror-VR-Game/commit/3449ad9a37fd79e43dd26b77f56ec932145cab95). Target 592 via Git data, build only, fast-forward. Leave local index intact.

- Job 650. MEASURED: [parent 590](https://github.com/BrandonChurch93/Horror-VR-Game/commit/20abc1cfd25df605a6fa41651b2cd498ea060453). Index 70,326 bytes exceeds margin. Target 591 via GitHub Git data, build only, fast-forward. Verify remote before local sync.

- Dec 28, job 649. MEASURED: [parent records 589](https://github.com/BrandonChurch93/Horror-VR-Game/commit/6c52505ef574a508dc106c6d741c5bda65d2ab1a). Records 590 target build only. See `out/work/rec590.refs` and push result. Game paths unchanged from 5212caaafd7d9f9ffb2fda697c576a204404ab96.
- Dec 28, job 648. MEASURED: [parent records 588](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f2d9f6a1456f700b7db7e1d528270d87f1882706). Records 589 target build only. See `out/work/rec589.refs` and the push receipt for the verified ID. Installed game 5212caaafd7d9f9ffb2fda697c576a204404ab96 unchanged. No deployment.

## Session log

Complete handoffs for jobs 644–647 remain in volume four lines 454–472. Preserve all recovery records named there. Read lines 456–458 before Git, browser or XR work.

- Reserve 2,101,248 KiB. Browser only above 2,117,696 KiB and XR only above 2,125,824 KiB plus output. No refused GPU retries, personal rendering, paid calls or unapproved Runpod. Retain the [installed instruction](mail/lead-1193-sill.md#what-the-player-gets), [three endings](mail/lead-1192-ledge.md#the-three-routes) and [cloud rules](addenda/03-cloud-only.md).

- Dec 28, job 648, lead 1266, status 558. First monitored start 2:06:39 AM MT. Tick 2:36:31 AM MT. MEASURED: read through 5076, 6,012 files, 31 sections, 23/23 approvals. R801 test complete. No new direction, phase end or stop.
- Next job 649, lead 1267, records 590, status 559, first free picture 1790. Keep prior receipts and archives. Verify `node out/work/receipts644.mjs current`, then `sha256sum --strict --quiet -c` for ready645.qa through ready648.qa under out/work. Preserve jobs648.log, *648 scripts, h22 JPGs and rec589.refs (base, tree, six paths and pushed commit). Keep the disk reserve, shared index and six unrelated JSONs. Check free space before any writes.
- R802: Check approvals, kit, addenda, GitHub, locks, disk and receipts. Prioritise Phase 2 step 17, signed-out HTTPS play on Quest. Keep the private address separate. Move on from H22. Use the installed game's seed 19 controller route to test holding sprint, crouch or grip across dawn and a Listener catch, through the report and into Night 2. Compare with release and a fresh press at the same stick tilt. Check the start trigger, first strides, stance and pickup, keeping both hands and a neutral control. See `tools/lib/firstlight-run.mjs` and `src/xr/input.js`. Preserve all prior failures and controls. No steering, teleporting, hidden enemies, timing edits, installation without lit checks, maintenance, deployment on a wake or refused GPU retry.

- Dec 28, job 649, lead 1267, status 559. First monitored start 2:52:25 AM MT. Tick 3:27 AM MT. MEASURED: reads 5078–5088, last 6,022 files, 31 sections, 23/23 approvals. R802 test complete. No new direction or stop.
- Next job 650, lead 1268, records 591, status 560, first free picture 1790. Keep the archives, H22 files, shared index, six unrelated JSONs, jobs649.log, *649 scripts, rec590.refs and ready649.qa. Verify receipts644.mjs current and ready645.qa through ready649.qa. Check room before writing.
- R803: Check approvals, kit, addenda, GitHub, locks, disk and receipts. Prioritise signed-out HTTPS Quest play (Phase 2 step 17), separate from the private preview. Test a fresh sprint click on the exact start frame versus one held through the report, then check pending snap turns at the same boundary. Keep deliberate continuous movement, menu and mid-night handoff controls, both hands, dawn and catch. No steering, timing edits, hidden enemies, teleporting, installation without lit checks, maintenance, deployment on a wake or refused GPU retry.

- Dec 28, job 650, lead 1268, status 560. MEASURED: read 5097 at 4:12:25 AM MT, 6,027 files, 31 sections. No new direction. Preserve prior receipts, jobs650.log and job650.sh (SHA-256 `1f3a256e5159e21686bcfcb8b433d8ebb9ca056f1970b66ff318c78b3e2d5df3`).
- Next job 651, lead 1269, records 592, status 561, first free picture 1790. Check disk, local 590 and remote build 591. With room, fetch, verify the four worktree blobs against 591, stage only matching CLOCK, both progress files and dayshift, check index equals remote, merge ff-only. No reset or cleanup.
- R804: Check approvals, kit, locks, receipts and Phase 2 signed-out Quest URL. Check R803 in both lit eyes when safe. Otherwise test whether a held tablet button or a new press at Start opens Camera 4. Preserve both hands and endings. No installation without lit checks, maintenance, deployment or refused GPU retry.

- Dec 28, job 651, lead 1269, status 561. MEASURED: read 5103 at 4:53:40 AM MT, 6,029 files, 31 sections. No new instruction.
- Next job 652, lead 1270, records 593, status 562, first free picture 1790. Preserve all seals and jobs650–651. Verify local 590 vs remote 592. With room fetch, verify and stage only matching CLOCK, both progress files, dayshift and dawn-pad, check index equals remote, merge ff-only. No reset.
- R805: Check approvals, kit, locks, receipts, disk and signed-out Quest URL. Test lit restarts when safe. Otherwise check both stick and tablet at once across Start. No install without lit proof, maintenance, deployment or refused GPU retry.
