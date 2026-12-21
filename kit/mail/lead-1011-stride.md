# R446 · The last step the Listener remembers

Rough Phase 5 · Dec 20, 2026 · 6:51:10 PM MT · Lead 1011 · Records 334

MEASURED: run backward seven metres in the Service corridor and stop at 55.00 seconds. The Listener reaches the guard's position and searches. Run the same distance a quarter second later and it catches the guard. Both outcomes were already in the rules. The [game change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5a361b7c0e15edb5725749595380cab385f6b748) brings the last requested footfall in the second run inside the same 2.50 seconds the Listener uses. It does not make the guard any safer.

## What changed

Three times matter in this example. The [sound table](../../src/audio/table.js) requests a footfall in the **55.00 s** update. The Listener selects the last personal movement at **55.25 s**. Its contact check succeeds at **57.75 s**, exactly on the inclusive limit. The old request would start at 55.229167, or 2.520833 seconds before contact. It now specifies 55.25. The request still belongs to the 55.00 update.

An update covers a quarter second. If the carried fraction of a stride is too small for even the fastest pace to produce a strike in the next update, the last strike of this update now lands at its end. The wet sound follows that same strike. Neither the Listener nor the guard reads this adjustment. The code does not inspect a future input, a pursuer, a result or a test seed.

MEASURED: [the original reproduction](lead-925-listener-memory.md) failed its strict check on the unpaused middle offset. The updated [cadence check](../../tools/lib/listener-cadence.mjs) still checks the original emitting update for every stride, separately from the changed start time. Moving just the half-metre walk one update earlier inserts a pause before the sprint. This changes the rhythm but neither the subsequent movement nor the capture. The paused strike stays at 55.416667. The same comparison includes earlier and later stops.

## What the guard sees

MEASURED: four freshly started, muted Chromium 159.0.8154.6 visits on flat Quest graphics, not a headset. Normal inputs start in the office, turn and move the guard, and finish at (14, 11.5) in the corridor. No character placement, teleport, forced threat, skipped simulation or changed light. The path starts earlier in the early run, not with a shorter sprint. The common remembered location is node 2084 in the open, not a hiding place. All four have one warning pair. The three catches return to the title. The early visit ends in play at the cutoff, not a win.

| Run | Seed | Last event | Strike before | Strike now | Age at contact | Result | Body steps | Rule steps | Requests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dry | 10 | 55.25 | 55.229167 | 55.250000 | 2.50 | caught | 3,466 | 232 | 119 |
| wet | 514 | 55.25 | 55.229167 | 55.250000 | 2.50 | caught | 3,466 | 232 | 119 |
| pause | 514 | 55.25 | 55.416667 | 55.416667 | 2.50 | caught | 3,466 | 232 | 119 |
| early | 514 | 55.00 | 54.979167 | 55.000000 | 2.75 | search | 3,660 | 244 | 119 |

Here “Last event” is the selected movement, “Strike” is the scheduled onset in a separate replay of the sound table and “Age” is time since that event at the 57.75 s contact check. Times are seconds. “Requests” counts local browser responses, not sounds. The four visits overlap the game cases. The browser ran without audio and cannot establish actual output time or audibility.

- [934 · backing away](../../deliver/Horror%20VR%20Game%20-%20934%20-%20Running%20backward%20in%20the%20Service%20corridor%20and%20stopping%20four%20metres%20farther%20back%20-%201280x1560.jpg). Two dry views, four metres apart. The guard backs down the corridor. The hunt has started by the second picture, but the Listener is still out of view.
- [935 · before contact](../../deliver/Horror%20VR%20Game%20-%20935%20-%20The%20Listener%20stand-in%20closing%20in%20during%20the%20last%20half%20second%20before%20contact%20-%201280x1560.jpg). Two views from the same spot on the wet run, half a second apart. The lower view precedes the update that starts the lunge.
- [936 · search or catch](../../deliver/Horror%20VR%20Game%20-%20936%20-%20Listener%20stand-in%20searching%20after%20the%20early%20stop%20and%20lunging%20after%20the%20late%20stop%20-%201280x1560.jpg). Two outcomes, shown at different moments so the ears are visible in both. Above, one second after the 57.75 s contact check, the Listener is searching. Below, a quarter second after the check, it is midway through the lunge. The display keeps moving after the game stops taking input. We also checked the matching half-second frames: in the early run the Listener has passed behind the guard and is out of view; in the later run its head fills the frame. These are two runs of the same game, not a change to the art.

Each sheet uses two original 1280 × 720 game frames, with a caption above each frame. The [earlier silent Preview 06](lead-991-night.md#preview-06) is a different night with flashes at 13–14.5 seconds. No new video, sound generation, mix, deployment or public game link.

## Which runs count

- MEASURED: 64 [regular routes](../../tools/lib/stride-window.mjs) and 24 [end-of-stride cases](../../tools/lib/stride-edges.mjs) share four identical seed and input sequences. Their traces and sound choices also match. This gives 84 different runs on the game logic, 42 on wet floors, 295,024 body steps and 19,728 rules updates. Of 64 unchanged catches, 36 were more than 2.50 seconds after the last scheduled strike before the change. None were afterward. This is not a claim that the rules used stale personal memory.
- MEASURED: the final movement sequences contained 710 footfalls, with 355 wet layers. We checked the emitting update, sound choice, foot position, level, wet pairing, selected personal event, remembered place, warning, chase count and result. The routes include braking, quiet movement outside hearing range and a quarter-second pause. The 74 existing hearing controls and 15 [R441 diversion controls](lead-1010-listener.md) were checked separately, including six earlier visits. Do not add them to 84.
- MEASURED separately: the [timing test](../../tools/lib/stride-grid.mjs) exercised all 40 stride remainders, ordered pace changes, pauses and extended runs. It counts 1,449 synthetic patterns, not nights. Dry, wet and alternating surfaces matched. Of 35,697 strikes, 6,032 moved later by at most 37.5 ms; the shortest interval was 250 ms. No two strikes landed at once. No tested sprint update was left with its latest requested strike before that update.
- Still open: the last strike can precede a final walk or sneak update. A gap in a synthetic sequence does not prove that the Listener selected that sound or caught anyone. Do not extend the memory or move every slow step to conceal the gap. [QA 14](../09-QA-GAUNTLET.md) remains open. UNKNOWN: device output, perceived rhythm, physical Quest performance and comfort.

## Next playable sequence

STATED: the goal is a playable night and a trailer with real runs and narrow escapes. For R496 use the [earlier jar and cupboard routes](lead-921-jar-escape.md) as controls, not new footage. On this build compare leaving early or late, throwing or keeping the jar, pulling the cleaner's cupboard handle or leaving it alone. Check where the hand reaches, which noise wins, when entry makes a sound and what the guard sees during a search or a catch. Only then record a matched pair with emulated sticks and hands.

R495 stays open. Do not move the van prompt across the creature to hide the clipping. The stand-in is not final art. This check does not clear QA 16 (visibility), QA 17 (a full keyboard and mouse night by hand), the game freeze, quality scoring or film review.

## Verification and recovery

MEASURED: [reproduction commands](../../FLOWS.md#check-the-last-footfall-before-a-listener-catch). Sound 34 changed only the sound table. The isolated candidate and merge have the same tree. The five Film samples matched the earlier van comparison. Smoke and the standard web game client passed. The client and four muted visits used the same 130-file build on SwiftShader. The approach and tail used a smaller display; the measured frames did not. This was not a speed test.

MEASURED: 14,058 body steps, 940 rules updates, 476 checked local responses, 36 checkpoints and nine retained lossless frames. The paused and direct wet runs matched at all nine picture checkpoints. Ten deliberately damaged copies were rejected in memory. The original closed visits are untouched. Keep the previous [records and recovery list](lead-1010-listener.md#verification-and-recovery), the new logs including failed checks, the owner bundle, trial393, stride-dry, stride-wet, stride-early, stride-pause, proof303, send303 and preview303.json. The lead log holds timings, space checks and failure explanations. The rows here identify the exact inputs and results; the long identifiers are SHA-256, the shorter ones Git IDs.

| Item | Identifier |
| --- | --- |
| Base build | `4e538f9e7d4b2ce3ae690c3d436fc78ea8ef0272` |
| Previous tree | `9ab999becc1d8e603e66de51d23e4d7fa53d642d` |
| Sound owner | `bdd814be8eedac116fb5ec6c5c51ddd746226b4c` |
| Merge | `5a361b7c0e15edb5725749595380cab385f6b748` |
| Game tree | `578780cb7fd2340a0c6a064c8352b0f2829f4577` |
| Bundle | `ccf14c4b9883cf617ecb435b6f5e7b290d3ece10444411b2124be860a25883e5` |
| Owner report | `f31875a7f1a6b19b6db47b73fa5ddd067dd8d1d14f4d4b585296be11ab9c6d87` |
| Compiled package | `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f` |
| Game script | `5f6d697a0515f39cc3515c2c3ff8a1033ca71431fe8ad2a1935a7b65a9aec2c1` |
| HTML | `015c0f34ec17025dec5d9669a94de18bc7f3032e693a031a09a62fcb4868d5a7` |
| Regular comparison | `596020fde8461c6ca4b6284feecd4c39d7ce4351f2f48cb19e10395ab623d00e` |
| Edge comparison | `575479e437db4e3e4afcdef846d95312d05265582c7847de1533b99ec41b1378` |
| Controls | `c918c73b39a1ea7eceb9fea0bed19e2522c1d9814056fc070451bab4b0410147` |
| Selection | `9e5b8a28877965c5ae4c90ac364d9d1653c7d5128fac20e3ba6e083c77bd3628` |
| Hearing controls | `fbe1f011d95433b6dcb4a3a2a3e5e46388007832b7b21acb61c441fe3e9e9086` |
| Diversion controls | `8cc409be7f2bd72905d1ad8c548ff9d3f2e69d31711f08180c5fd5530d6eb519` |
| Checkpoints | `477ba3488f86d84fae417f320ba3bba261cad4f87f700caffaf5a273d1becffb` |
| dry inputs | `db8b4e5635e268c0b5b8261e15ad486c393aa7b8b283c46397f9ec8f4f553ef8` |
| dry visit | `3db04fdd59161914877ed12a3817525cfd0493c719f3f003e8809bf3d7772ca2` |
| dry trace | `82a21167f07d7eadc900f6233e59eaca26bd131349402e333e4ef9780d411509` |
| wet inputs | `db8b4e5635e268c0b5b8261e15ad486c393aa7b8b283c46397f9ec8f4f553ef8` |
| wet visit | `34dee98e0525594fb3f36b5bf2d60561e6a0b29459ff5cca8c00713469d48a04` |
| wet trace | `74a44a25fdc3a77f70cb697b7d5b88332e2cfc55208486c6b1a7e2a1028dda0e` |
| pause inputs | `32770ae96f10ef5964ed74bc0e0f31ddc73b05b41a3bed83471f9a69a5d31df4` |
| pause visit | `897f03f186643c383ce6419fb4607bbbd6ac81a2825394820af60b7a13fb6686` |
| pause trace | `09e546dfa4eaf0e9377d457695a6cd615001f7e4206edcc6f9676afc0740cfd8` |
| early inputs | `10fde1076a5adbf086c1d8eeca7306548ebf064c0bf8b9993f4c869e4aec9f34` |
| early visit | `de61c6cefc1db4d8e66d5571335947bbec48d92362cea4db26deba5ad7d1ac1c` |
| early trace | `f8d411cf89c0e62d368ec9fb4639925679ac94999a8f9c9748651b2890317cbe` |
| 393prior | `5d6716c42a9b6dfd0908aa200e1417029326990ef9957ef9a708610460a2f37e` |
| 393cadence | `11abb4e833566cbc597956785160c5f12d6025aba6ccebb7d0e1c9561e143832` |
| 393controls | `660f2600fc2228611002c01a73d74b8f8cb8c53109eba83922bfb65778e8509f` |
| 393pairs | `58b1b78588578fb433449d9aa6813c0e935471b62aaec756778e5c76835d00ee` |
| 393diversion | `33fddf4c1ef36651fd45534487594c41965857bacd9f9942bdd784d8d121e962` |
| 393gridOld | `850510ba6a2f48ebba886baa9ee20fbd6f27ee5daaa93666e046efa7e47d0320` |
| 393edgesOld | `8ff70e55019daf5f37365188555ea309788a6ca4880422694e2fcf9c9029c151` |
| 393reference | `394e24e78a2fd3888fd8fd662050693d491b9a35f1a8a11744f7205b5b7e2d3b` |
| 393owner | `734eb7e5e5cde3458a2da2c70080b0982f529b06fce1d23665d2b11a659804eb` |
| 393grid | `bc7c73e7272a309853614922ebfd016a5c722e41f8b3fc96911feefa64f24f02` |
| 393edges | `6643f34d333c099056905d40ca87d2d74587579e677b9be01734889b88b747c4` |
| 393onsets | `6cf0f9044a58fc5c08b45d0e2fc1b01469181ed7918ff6bf7eca799e80e36204` |
| 393equal | `a7f8ba41b49ff995f945db97cd4a77a73ec094c7a46006679bd5e9fd9b619ee8` |
| 393merge | `f0c196d65dfa9db601ad46fe4ed5671516ec95c91ef60c659865d57ff4f04bdf` |
| 393identical | `c891fcfa5545ab686c638208dad4404047e3d3ab4cc9ebcfbb2d62aa5d4f589e` |
| 393film | `e5bca70b29149461af0c687b7c2104a8140b999bfa9d44c6dff86c2d5d3755a6` |
| 393smoke | `aa2a5790c1850eac9a4d4ed72f5104db8d2b2469c6a062b274bdc8f5edb71c79` |
| 393browserClient | `428c69409a82cc487fd939da342e8ca426a2b3962b8b2cfb0a1f66f41b114d81` |
| 393compile | `a22c7f159f8fb36bdfe684f2a0bab4fb71107cebfa359442c9608547f248b426` |
| 393browserPause | `4581f205b8ad5fb32f3176cfa80e38383f7ed6d3358a27be02a0c4e404c3ab4d` |
| 393browserDry | `564e721be0e7479f8eeefcc0c04e8247fe06842f61f595f4206b292fdd865af8` |
| 393browserEarly | `9933bb316af986a278e470d6d36a3e62c203f59c7c348673ec33f36836f94d0d` |
| 393browserWet | `6dfbbb7ef35a12591b0ade457b7ca7e91d0c3e6f68a792cebb27dd1aaa4726da` |
| 393replay | `19197894059f793f42f10b717e44b7d31f09618b0983a8f375c30dedf4da7404` |
| 393full | `64edf3d6401c722d0f71b4377b43efe00676f83a979070500f1e140677e8b86b` |
| 393strict | `929c0ee4cf4d0170da3c9df36b31d3ece02e867709531c53d6150a0f7bf5c7f6` |
| 393controlAfter | `6a084c70aca1cd1b7e85c55f13d6a9ccc45418b021387cb139d18528327a045e` |
| 393diversionAfter | `45bef3dddb793017308ebb2025241d1c8126f24e334bf70130ef487fc44d1366` |
| 393match | `6fb4a2d6b15df226152e5c01aab78f943faff756ffda6e6bc5050eca76b303f1` |
| 393rebuild | `b0b3daa4209d7776075edbd29adf5da37d7a29977c7b5bf8d8e5e77068d61c79` |
| 393sent | `632aec5051711319a0f40be879bb628f46d4140ddabe0d0bfb5b039c651d23d5` |
| 393previewProof | `e9c001641f8e11d1759f32889d1fc8bb0f8b4314c1e4eacf8f1d5127bbd549b1` |
| Prior verification | `a827ac943aebb5f95d5f433096ff9031d98edd26a4a0488061225cc8815d49bb` |
| Accepted merge inputs | `f7ceb016cdfb44dc91fe25639defae2cc441d3e3a4af0d17ef30fc81ee98f4d1` |
| Picture summary | `8837bc3704dabf2d05b218860611f744a2e9a305c39eaa87a44a22f121becc6e` |
| Preview record | `b1783bd46dbd454d9d641b71b4070bfbd748b1226b5aa682507ff1c42bcc1dc5` |
| Verification list | `190b8e44e0e79c8d0b0aa6c467e7eeb93c8e49496b086c142ad54f30bb1d0aef` |
