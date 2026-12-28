# Horror VR Game: Leaving cover and facing the Statue

Dec 21, 2026, 5:12:37 AM MT. Lead 1026, records 349, job 408. Rough Phase 5 on [the accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d). [Reproduction commands](../../FLOWS.md#getting-out-of-the-sarcophagus-and-holding-the-statue-in-the-beam).

MEASURED: The guard could check the burst pipe on the tablet, push out with the left hand and walk past the Statue while keeping the flashlight on it. The Statue caught the guard after the beam went out. The repair was not reached. Neither the rejected opening nor the navigation experiment is in the game.

## Pictures from play

- [982](../../deliver/Horror%20VR%20Game%20-%20982%20-%20Lifting%20the%20tablet%20for%20the%20Storage%20pipe%20alert%20from%20the%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg) · First lift   /   Alert hidden / Tablet raised / Burst pipe in Storage. 1280 × 2100.
- [983](../../deliver/Horror%20VR%20Game%20-%20983%20-%20Pushing%20the%20sarcophagus%20grip%20149%20and%20151%20mm%20and%20trying%20with%20an%20open%20hand%20in%20emulated%20VR%20-%201280x2100.jpg) · 149 mm   /   Still inside / 151 mm   /   Exit accepted / 151 mm   /   Still inside. 1280 × 2100.
- [984](../../deliver/Horror%20VR%20Game%20-%20984%20-%20First%20view%20out%20of%20hiding%20and%20the%20stop%20at%20the%20mummy%20case%20in%20emulated%20VR%20-%201280x2100.jpg) · First view outside / The room is back / Stopped at the case. 1280 × 2100.
- [985](../../deliver/Horror%20VR%20Game%20-%20985%20-%20The%20Statue%20stand-in%20at%20the%20same%20instant%20with%20the%20flashlight%20off%20and%20on%20and%20the%20later%20catch%20in%20emulated%20VR%20-%201280x2100.jpg) · Flashlight off   /   Closing in / Flashlight on   /   Held still / Caught after switching off. 1280 × 2100.

MEASURED: The twelve views come from the saved game, 320 × 320 per eye. A full pair is enlarged twice. Details crop each eye separately, including the last words and the whole coloured grip. No brightening. The first crop for 983 was too close; it was replaced before sending, and 982 and 984 stayed byte-identical. Picture 985 compares the two runs at 327.50 s, then shows the later catch. Each full image was checked in adjoining bands and on a phone-sized copy. Decoded delivery pixels match all four masters. [Preview 06](lead-991-night.md#preview-06) is the existing silent 26 s desktop edit, not this VR session. Flashing light at 13–14.5 s.

## The pipe alert and the grip

MEASURED: All three [R511 visits](lead-1025-amphora.md#leaving-cover-for-the-next-repair) start at the title. Each contains 1,057 control samples, 1,166 rule ticks and 24 saved stereo moments. All three agree through step 17,232. The two closed grips also match through 17,244. The last millimetres and the held button are tested separately.

The pipe burst at 283.75 s. The camera sheet said `Burst pipe (Storage)` at all three raised-button samples. At 17,056 the dark shell still covered all 353 left and 360 right samples in the alert row. At 17,100 and 17,160 no shell covered that row. The two eyes showed 117 and 121 green pixels, including 84 and 91 at the stronger threshold. A lone weak green spill into the next row was not another job. UNKNOWN: reading the small words at normal speed inside a physical headset.

| Left glove | Hand travel | Handle travel | Bar at step 17,245 | Pixels on bar, L / R | Outcome |
| --- | --- | --- | --- | --- | --- |
| Closed | 149 mm | 149 mm | amber | 658 / 723 | Hidden |
| Closed | 151 mm | 150 mm | green | 656 / 720 | Free |
| Open | 151 mm | 0 mm | grey | 1124 / 1268 | Hidden |

Step 17,245 is the comparison, not a persistent success light. The held push produced one exit. On 17,251–17,295 the guard moved 1 m in 45 equal steps while the view was black. The out-of-hiding and cloth cues occurred at 288.25 s. On 17,296 the entry instruction was already visible over the first faint view outside. The fade reached zero at 17,313. By the retained 17,314 image a room lamp was brighter than the prompt in both eyes. The guard then sneaked another 0.95 m. The last three forward steps hit the same two blocked cells. The guard stopped by the mummy case, did not go through it and stayed there through 291.25 s. The short push and the open hand both left the guard inside.

MEASURED: 33, 46 and 33 changes to separate copies were refused, including false input, a different camera, a missing job, a changed tint, edited fade and motion, a damaged image and a false restored frame. The originals were identical afterwards. The same exit result passed again after the Statue observer was added. No new exit render.

## Keeping the Listener in view

MEASURED: The [203 s blind spot](lead-1025-amphora.md#why-the-head-disappears) is not a missing head model. The stored 202, 203 and 204 s pairs of pictures have the same controls, rule history, head rays and camera poses. VR 289 lowered only the H17 edge by 0.31 m and moved the instruction to the lip. VR 291 returned the original image differences for independent reading. Counts are head pixels with a real change when the Listener is removed, left / right. They are not just a bounding box.

| Night time | Current head signal | Trial head signal | Same head rays |
| --- | --- | --- | --- |
| 202 s | 338 / 342 | 338 / 342 | 338 / 342 |
| 203 s | 0 / 0 | 1,855 / 1,847 | 1,855 / 1,847 |
| 204 s | 462 / 462 | 462 / 462 | 462 / 462 |

At the same downward look, 324 / 375 previously grey grip positions changed under the trial board. Checking real grey pixels matters: part of the old left margin also projects over the grip but does not have the same effect. With the head level, the trial board projects 5.28 pixels beyond the right eye's left boundary. Reject.

VR 290 considered the board above the slot, without drawing a new scene. I checked that geometry against the actual exit, including the held grip. Of 152 hidden poses, 43 clipped the board, 27 put it entirely outside both views. It left both eyes on all 13 held samples and clipped in 8 of 9 displayed tablet poses. On the last held sample even its bottom would be 162.24 pixels above the frame. Reject. No third layout, camera turn, change to all hiding spots or lifting the creature. R512 remains open.

## The flashlight at the arch

MEASURED: The earlier [R513 crossing](lead-1025-amphora.md#the-route-to-storage) ended in a Listener catch on the sprint and Statue catches on the walk and sneak. [R514](../REQUESTS.md#L1067) tests a different question: does keeping the light on the Statue give the guard time to pass? It does on this approach, but not long enough to reach the pipe.

MEASURED: The three saved plans start at the title, include the full closed push, and use normal head, stick and trigger inputs after the stop. Each plan was authored using the owner's observations, then replayed without reading the game to drive it. Creature rules and other threats remained on. The following rows come from independent controller replays, not scene directions.

| Plan | Walked after case | Beam holds | Statue caught guard | Full controller digest |
| --- | --- | --- | --- | --- |
| Pass with beam | 26.52 m | 25 ticks and 31 ticks | 342.25 s | `b84c78e71ebffe4a9e963e57ec8dc424b1a89dc9fec9218d8b067a2df097a58c` |
| Same inputs without trigger | 0.00 m | None | 327.75 s | `87bbdf33df3d4ca68419512fc1e9e482648cda6b5a2fcc1a5013c1dfeb860495` |
| Back away with beam | 9.76 m | 25 ticks | 339.75 s | `c77ac69c3328cca604972ede3ae3e2d750be5e1da205e2fd00c1d7692cea0981` |

The Statue stood still for 25 rule decisions from 322.25 to 328.25 s, and another 31 from 330.25 to 337.75 s. The two holds total 56 quarter-second decisions and 840 body steps. The closest floor distance to its drawn root during the hold was 2.962415 m at step 19,948. This is not a face distance. The guard covered 26.520662 m after leaving the case. The retreat control bumped N23 at 331.5 s. No fourth plan.

The seven decisions in between were not a failed button. The light stayed on and the Statue stayed within angle and range. Each ray met an occupied cell on the wall beside the D14 arch between Antiquities and the Great Hall. The Statue covered 2.099214 m. The cone test after moving and the actual pre-move decision disagree at 322 and 330 s. Checking the wrong end of the step would move both holds forward by one decision.

MEASURED: The two compiled runs reproduced the first two plans. The unlit guard was caught at 327.75 s. The guard who used the beam was caught at 342.25 s, 14.5 s later. Both finished with the earlier case repaired, the Storage pipe still broken and a return to the title. Of the 1,422 common input samples only one right-trigger press differed. The second press came after the unlit catch. The Statue positions first diverged at 322.25 s.

The beam run has 1,581 recorded samples, 1,370 rule ticks and 51 stereo saves. The unlit control has 1,436, 1,312 and 26. Each reader refused 17 altered copies. Both issued the first warning music request at 319 s. The hunts started at 330.75 and 325.5 s respectively. The game requested a hit 0.82 s after each scream. Those are cue requests, not a listening test.

MEASURED: The first hold failed the contrast check in both eyes at all nine saved viewpoints. The second passed in both at all thirteen. At 327.50 s, the same guard pose in picture 985 showed 12,967 / 13,146 changed Statue pixels without the light, versus 151 / 183 with the Statue held farther back. Its head accounted for just 5 / 11 of those distant pixels. Each eye cleared only one contrast square. The light worked as a defence before the guard could clearly make out the threat. This is not evidence that the light dimmed a stationary creature.

Neither catch showed head pixels at first contact. At 24 body steps into the later catch the head was visible but still cut by the picture edge. Keep the visibility and framing problems open. Do not force a turn, change the field of view or move the Statue for the picture.

## The reversal

MEASURED: The quarter-second rule update at 338 s, step 20,281, retargeted the Statue from station 5515 to guard node 3776. Its existing 0.513300 m was on the link from 3789 to 3891. The new first hop was 3788. The existing rule spent the old progress plus another 0.8 m on the new path. The first two links cost about 0.3162 and 0.5385 m. That put the rule position 1.722601 m from where it was before. Navigation link costs were checked against the game arrays, not recomputed by rounding the coordinates.

The session position is different. At the change the drawn root was still in the original place. It travelled 1 m over the following 15 body steps, no more than 4 m/s. [R89](../REQUESTS.md#L120) already separated drawing from rule movement. The independent owner trace also found a smaller reversal in the dark control. A rule displacement is not proof of a one-frame jump, and smooth drawing does not make the rule position fair.

MEASURED: In an isolated copy, the night builder charged the return along the old link before allowing a turn. I checked the patch against the original file and replayed the same two input sequences. Across awake creatures, the beam and dark runs went from 7 and 4 steps over the speed limit to zero and zero. At 338 s the rule displacement fell to 0.798189 m. The drawing followed by only 0.45 m, leaving a 0.348189 m gap. The unlit catch moved from 327.75 to 328 s. The other tape ended at 342.25 s, still 0.891355 m from the Statue. The tape ended before a result. This is not an escape.

MEASURED: A separate recount of the same 1,500 seeds per style gave 70 → 62 wins for the careless player, 821 → 783 for average and 1,068 → 1,016 for careful. The shared function also drives the scripted guard, so these changes cannot be attributed to enemies alone. The candidate is not accepted. Keep Round 15, all three speeds and the game unchanged.

## Verification and recovery

MEASURED: 84 local job receipts through 408markStatus. Minimum sampled free 2,106,460 KiB on the lead machine. The matched captures use the original Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader. These timings are not Quest performance. The local reserve, no-rerender rule and the single heavy slot on each machine still apply. No listening test, paid audio, deployment or quality round.

- `408sheet` exit 1. A single low green pixel reached the next row in the left eye. The corrected strip check keeps the actual pixel, proves it is below the strong threshold and checks the next row separately. 408bands passed. Log `50e958f7f4fa341ae5e9af0e48760eaf9e00f526f3b88b5c066c77fd7ca9a40b`.
- `408passage` exit 1. The first check assumed the lettering stayed brighter than the room. It does while fading in, not after. 408lifted compared the actual upper half against the prompt at each saved display. Log `374310b510d0bcc5461343c2cb761b3a8884ed64ff89cf43fa57b956e9c72365`.
- `408mirrored` exit 1. The first hidden board appears before the grip is exposed. Do not require a handle on that one step. The corrected comparison still requires H17 on every later sample. Log `5e6107880febfd99bbae5cb44e0cf1a44cf4f004af852769fb8f4678a66740c7`.
- `408lower` exit 1. The left margin of the original instruction touches the projected grip. 408lipMatch measures actual changes to the grey pixels rather than assuming no intersection. Log `64a36f09675ab08f2064de57c6e744023e85d17df1907ca542f58d2a456cebb5`.
- `408duelDone` exit 1. The original prefix comparison reported “new state before the stop”. Only the display summaries for steps 17,100, 17,160 and 17,161 differed from the prior exit. 408prefixMatch and 408splitReading isolated those three. The checker accepts the exact recorded fingerprint or a full match, not arbitrary changed tablet frames. Both replays agreed with each other and the earlier exit on controls, rule stream, positions and RGB at the stop. Cause of the display difference UNKNOWN. Log `c7b44f6c249d9c1c874537c3c67a9e6528697c70e850a403a28494209fc34175`.
- `408seal` exit 1. The independence check caught a shared QA reader before staging. The live van-xr-pixels.mjs edit also changed eight linked trial copies. 408isolate replaced each trial entry with an independent copy from the original index, matching ready385.qa. The revised checker kept its exact new bytes. All nine inodes are now independent. No game files or recorded visits changed. Check link counts before edits, not just before staging. Log `39da04cc9c35087390adac3959b19f0ed6b12a3667273fb4e7b9a762aa8b9e02`.

| Record | Identifier or SHA-256 |
| --- | --- |
| Previous records | `9a82a728b888b48ba10aa37593ef928f6420bac9` |
| Game | `a0bdaf5e1c4c3d09959a642442c97397a31e004d` |
| Accepted game tree | `4a6f70cbb41c52139d0683a9ef43a0492699db2c` |
| Compiled request set | `c748264f1de1d88356485de3571bcdd89dcdd262a5da498475aa97f4e5eadafb` |
| Pipe short visit | `80849dabf06fb3d39172b262bf72d4242c20aa1fc56c037c150c74e9f3e5982a` |
| Pipe push visit | `7528aebc6a6844a3e4746358e1c140ab3f220dddbbfce591c967afe18c0e713e` |
| Pipe open visit | `f0964e1f7eea9ad7210c6a99491abc2c78dcb20a158782495df95ff058aa795c` |
| Exit inputs, states and views | `fef35b67a6e9a4e9d8c641f1d26b3d7d8cf7b86e0a19eaea2daf08f72e0262fd` |
| Exit altered copies | `c51f58793d17f93cdfcc667b4defc86ebbaf31e15df6c4cbc57d22c8419eaaba` |
| Original and rejected opening | `6f3104b471bcbe97bc7c7230e0413d50987d3cdc61982234f8751e6da4c917e7` |
| Three rule and motion traces | `134c3fc22139269ee04fdad1f648165c2c7dae1f82931d817855b46d8607032d` |
| Stop at the case | `20d777a98cafa08d799eb6c4b9fdc8aa3a6b1156da8213ee6b891b414a315827` |
| Later visits including three differing tablet views | `772bba31f93cfce98f8f0ed0c0ac59c2e20b84a681b84bd46c54e7e2d7ae0e52` |
| Paired visits | `6e117c0a010b7708e022e047b61cedd2ed3aa6df064e7666fdd97066cecc3e8d` |
| Paired altered copies | `918983332d438eb6fd00bfe81be9f2bac0d05e37f1af4dd58a5d95db7cb84ec7` |
| Visibility at the holds | `b5d1bcdd68fad88bc509e03ac7ad0da199263dc0f6517fd75b5316e0d8101f10` |
| Reversal and seed comparison | `6114fd4e0d82c71514caa5be699bd8856ba79763fba7636ca96ed554149c5f7c` |
| ward recording | `6b27c464ea6eb44956025330071fe2f6d09a37a2847c278fd4f5b87e1827d3c8` |
| ward photos | `b609f101ee586ef65b9a7d07487cb5c79fa5136830a4dadd868de08774523d6a` |
| ward original inventory | `1543dbcc0e351c280c37c70d607fff9688abc81d1c2f97ffe84b39e8cdecb9c6` |
| dark recording | `c029e960c2f751e7328c92207994a93942fa078f4618e0c676e63456e38881ee` |
| dark photos | `5c7084c7319934c4f1d5bd52dc03b0d57b75c26bd59475d459824c303c56c9c0` |
| dark original inventory | `1e64c659ab36c34d544266edd36378d6adb451567760a8e8ab69ac7e73585b37` |
| hand408-statue-ward.tar.gz | `5dbe0254ea82565c7e360d71c7a5174b76da2a6efe193602a4905b828ce5f9c7` |
| sound408-statue-dark.tar.gz | `7d9805f3770b3811fe09c632a6cb4d6d34754f662c41f015fb04627728b20bc4` |
| Isolated reversal patch, not applied | `3dbb68335d966861fe7cb3bd78bf84d9258c973e51e603aed9b22cdd2328972c` |
| `ready407.qa` | `e161cd265d35417fb15fc42889488a37610842e3ddc5b5e31017d6defa96c266` |
| `accepted405.qa` | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| `proof318/record.json` | `ba47468acd84baf7297c7d7e403f88bbd2a34834e3183504774006032dc74dc8` |
| `proof318beam/record.json` | `fae59ebe12dd3a4c150e085ccf6b4c4cbd4a4c24d151925c464b544efa95c551` |
| `preview318.json` | `5ad374fd651c82d4d5957839528b2fa56177c0ba5ed957f5b23976f34c3097d8` |
| `packdocs408.json` | `cf8b9f8183f09d1067454a31cd9dc129e0abbe3a170eb330f0951bfcfa652cd7` |
| `share408.json` | `02d3185fd6aef3df4acbf66f60e4191261862a490a76fbed3a3898a8c110e831` |
| `reserve408.json` | `b70b7d18c8bc69e47fb5059f19493f1b99a98584e1daf3dcbb5187b76f8aced4` |
| `twins408.json` | `997c93de7ef3a70cd998b988a411dce66fec1b6defe25d85fc569b8f08740777` |
| `prints408.json.gz` | `f03ea34aabcd79885a926b507251e4b1196ab362a26959a57f0c4a9bd7c74a5b` |
| `owner408-above.qa` | `e26f907d890a9b2b332ffdbb91f796d3cfaad6bccafb24e572015050d2e25790` |
| `owner408-lip.qa` | `01937f2bcec9a89c7467d541bd6a437a5fd05a3e2319a2b71c69c23ea9e9800d` |
| `owner408-liprgb.qa` | `d19d590143a2a50b401a7deb2b601fd12713112632308b11afe5c99f491aa5c3` |
| `owner408-night.qa` | `e485d4d6246c54bd11f1ebad76e4c5d8ce17b92a713beaea3fedafe40a97a283` |
| `owner408-redirect.qa` | `528c09114fdea6b1518c83ac3f2145798657b12b22cfcd786f30150e03eaf23b` |
| `owner408-seeds.qa` | `7a71d5a409ff7e5dccad67c9f43b1954150652855bf3276b8963b91747ae18b0` |
| `owner408-stations.qa` | `65f2342abb8e53c55d2da7d9a14a2a841e2969d2a0ad48514098ec4242b25e3d` |
| `owner408-turn.qa` | `829dd0c6a2f4900fd0f7eb6ed5efc4be0857e745ee251f41ae92ad48df44580e` |
| `record408-statue-dark.qa` | `33c1113b6a4762ca17ecd1239090f47cbf23878dc65ff304f9e2207b52e00f26` |
| `record408-statue-ward.qa` | `d1d80584ed09e84575c5cc7a1b8d6b106d8d03b6d51524de01024ed1d75e7174` |

The local job manifest `ready408.qa` is 3533ff17e18fabf9c5c63e6e0ed68769da142ecf4f760d97630a49e986aaa07a. Preserve the old `ready407.qa`: compare the earlier versions of the three modified amphora recipes against the preceding commit, not the new files. Originals of the three pipe recordings and earlier watch are unchanged.

The two complete Statue archives are kept separately. The local caches keep the original compressed observations and visits, selected picture groups and a full member list. Both archives were checked against these, then read intact in memory with the final command. The two visits, 77 stereo samples, challenged copies, paired result and both visibility rows matched the earlier reads. No new play or rendering was needed for that check.

The later storage pass checked 806 paths from nine older visits. 428 duplicates in 298 sets share identical frame data. Fourteen detached review copies are recoverable as exact differences from the originals. Keep both the twin index and the compressed recovery data. No editing in place.

The native pack keeps all 42 older Git objects. Identical retired lossless frames share storage only after exact comparison and a replay of 254 stereo moments; never edit through those links. Restore independent copies before any change. The 13 inactive Blender translation dictionaries are in the checked reversible archive; use `node out/work/reserve408.mjs restore b70b7d18c8bc69e47fb5059f19493f1b99a98584e1daf3dcbb5187b76f8aced4` in an exclusive slot with room for the restored bytes. The active headless language remained en_US. No approved images, game data, live assets or personal files were removed.

## Next check

Check R515 with the night owner in isolation. Replay both existing input sequences twice and compare rule positions, session positions, time of contact and determinism through the turn. Verify the path travelled when the first link changes, including a partial return. Check the drawing against R89 and the original balance controls before considering any merge. Do not count the end of an input sequence as an escape, retune speeds, add another route or rerender the intact visits.

Keep R506, R510 and R512 open. The physical Quest, human recognition of the small tablet text and the time for a final are UNKNOWN. Single player, level 3 provisional. Continue the rough game before any quality work.
