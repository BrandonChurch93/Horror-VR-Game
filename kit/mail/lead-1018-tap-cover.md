# The tap and the race to the middle stall

MEASURED, rough Phase 5, R502. The corrected tap stayed on through eight squeezes of a still hand. It shut off when the guard turned the handle. After a continuous turn the guard got into the middle stall unseen. Taking the handle again halfway through the turn cost a quarter second on this route. The Statue saw the guard enter and caught them inside. This was a timing difference, not a penalty for opening the hand.

The product is still [the R501 game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7a089a16c0e757d29a39eb2f8df902109ee341c2). This is a set of reproducible gameplay checks, not another game change. No stand-in was replaced. The two escape attempts and the corrected eight-squeeze attempt are new local compiled runs. The original eight-squeeze run was already complete. No real Quest or human play is claimed.

## What the tap did

MEASURED: seed 32 from the title. The first repair was the Plant room breaker. The guard hid between the boilers and approached the Restrooms after the tap broke at 288.25 s. The four visits had the same first 551 controller packets through body step 22,450. The shared body, hand, pose, room, alert, actor, prompt and repair records matched on that approach. Both eye readouts matched. The previous game had no new grip accounting. On the three corrected visits all five new fields on the job and its part had to be neutral before comparison.

| Compiled check | Input packets | Later displays | Body steps | Rules | Stereo pairs saved | Repaired (s) |
| --- | --- | --- | --- | --- | --- | --- |
| Still grips, original | 644 | 0 | 22,932 | 1,529 | 8 | 377.75 |
| Still grips, fixed | 644 | 0 | 22,932 | 1,529 | 8 | 381 |
| Continuous turn | 651 | 0 | 23,376 | 1,559 | 22 | 376 |
| Retake | 611 | 8 | 23,041 | 1,537 | 30 | 376.25 |

MEASURED: in both stationary tests the exact same 644 input packets reached the same places with the same head and hand motion. Both took 120 closed-grip steps across eight squeezes. The first 1,499 rule updates matched. The second squeeze at 374.75 s was the first different repair decision. The earlier game gave all eight counts, two seconds of work, by 377.75 s. The correction kept the first 0.25 s but gave no more for the same wrist pose. It still said “Turn the tap off (1.8 s)” after the last squeeze. A real turn on the following grip completed the repair at 381 s. The game sent one repair-complete sound request at the respective finish. Playback was off.

MEASURED: the first two sampled eye pairs matched exactly. At step 22,720, 858 left-eye and 863 right-eye pixels differed. The [two bands of change](../../tools/lib/tap-cover-pair.mjs) were separate. In the tap and indicator area, rows 155–164 differed at 207 left and 209 right pixels. In the instruction area, rows 170–180 differed at 651 left and 654 right pixels. The instruction alone cannot account for the change. These counts are not individual object masks or a test of what a player can identify. Both views matched again at the last two sampled steps. See [the repair change and its limits](lead-1017-wrists.md#the-game-change).

## From repair to cover

MEASURED: both new routes followed the actual handle with the left glove. At 45° the later route released for fourteen body steps and took the handle for one more step at the same pose. The credited work stayed at one second throughout that release and retake. Both routes paid eight counts in total. The requested wrist angle, the handle angle, the grip button and the game's ownership of the handle are separate observations.

| Wrist route | Turn input at finish | Final handle | Grip count | First stall prompt (step) | Pull step | Accepted step | Inside step | First sample after fade (s) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Continuous turn | -82.5° | -90° | 1 | 22,724 | 22,827 | 22,831 | 22,906 | 382.25 |
| Retake | -82.5° | -90° | 2 | 22,739 | 22,842 | 22,846 | 22,921 | 382.5 |

MEASURED: with the flashlight off the guard stood, moved back 1.45 m, stepped left 1.4 m and turned toward the stalls. The first prompt for the middle stall appeared on the fifth of eight sampled turn poses. At 199 mm of pull there was still no new request. At 200 mm the game sent one. The guard remained outside until the next read four body steps later. After acceptance, the entry movement took another 75 steps before the guard was hidden. The first sample with the entry fade completely gone was half a second later. That is a sample time, not a measurement of the very first visible frame.

MEASURED: the Statue's patrol records matched through 381.75 s. The game tests sight at the end of entry, before the next patrol movement. The sight line was clear both times, with an unlit range of 8 m. At the early check the Statue was 8.321658 m from the stall. It continued patrolling. At the late check it was 7.823042 m away. The rule recorded “saw you get in”, then the catch at 384 s. Reading the distance on the next displayed frame would give the wrong starting point for this test. The early browser visit ends in cover at 389.5 s. The late visit includes the catch, black and the title.

## What changed the outcome

MEASURED: four non-rendered controller replays used the same night, body, room parts and hand logic. Replay the first two against the browser visits to check the recorded portion, not to claim a full-night recording. The third and fourth are counterchecks, not extra browser runs.

| Scripted route | Tap off (s) | Hidden (s) | Statue at check (m) | Entry seen | End of replay |
| --- | --- | --- | --- | --- | --- |
| One turn | 376 | 381.75 | 8.321658 | No | Dawn, 719.75 s |
| Retake after 45° | 376.25 | 382 | 7.823042 | Yes | Caught, 384 s |
| Same delay without letting go | 376.25 | 382 | 7.823042 | Yes | Caught, 384 s |
| Retake, then sprint the last metre | 376.25 | 381.75 | 8.321658 | No | Dawn, 719.75 s |

MEASURED: the replay matched the browser on every recorded rule event, creature state in the comparison and sound request. Inputs were identical as JSON on 1,341 of 1,559 updates for the continuous turn and 1,318 of 1,537 for the retake. Only the three flashlight-direction fields differed. Each absolute difference was smaller than 0.00000004. Neither run skipped a movement to reach the stall.

Holding still for the same extra quarter second without releasing gave the same path, footstep requests and catch as the retake. Keeping the retake but running the last metre of the sidestep saved that quarter second. The guard was back at the earlier position on step 22,649. The movement onward matched the early route through cover. Two run-step requests at 377.25 and 377.5 s replaced the quieter walk on that part. A different patrol or a nearby Listener could change the result. This does not establish a universally safe sprint.

## What the guard could see

STATED: the player must be able to see an enemy that is in view. Seeing the guard enter is a rule check performed by the Statue. It is not evidence that the guard could see the Statue. A head projection can also fall behind an opaque object.

MEASURED: the one-grip run matched [the earlier route](lead-999-early.md) on all 651 controller packets. At 18 shared stereo samples both the normal and the restored picture matched the new picture exactly. That lets us use the earlier comparison with the Statue briefly omitted from a separate read. The new runs never hid it. The retake has different timing and does not inherit this comparison.

MEASURED: the Statue changed pixels in both eyes at five of eight sampled turn positions, from 148 to 88 body steps before the pull. Four samples also changed the projected head area in both eyes. At the centre of the turn the entire changed region was only eight pixels wide per eye. The instruction did not overlap the changed area at either sample where both appeared. No turn sample had more than one contrast cell in either eye. None passed. The two passing samples were from inside the stall at 388.75 and 389.5 s, too late to help choose cover. This leaves the warning on approach unproven.

| Sample | Body step | Time (s) | Changed pixels L / R | Strong head pixels L / R | Contrast cells L / R | Both pass |
| --- | --- | --- | --- | --- | --- | --- |
| turn-22.5 | 22,664 | 377.5 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| turn-45 | 22,679 | 377.75 | 381 / 417 | 14 / 16 | 1 / 1 | No |
| turn-67.5 | 22,694 | 378 | 280 / 282 | 7 / 9 | 0 / 0 | No |
| turn-90 | 22,709 | 378.25 | 227 / 242 | 5 / 6 | 0 / 0 | No |
| turn-112.5 | 22,724 | 378.5 | 324 / 327 | 10 / 9 | 0 / 0 | No |
| turn-135 | 22,739 | 378.75 | 160 / 104 | 3 / 0 | 0 / 0 | No |
| turn-157.5 | 22,754 | 379 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| turn-180 | 22,769 | 379.25 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| watch-23326 | 23,326 | 388.75 | 6702 / 6556 | 0 / 0 | 97 / 115 | Yes |
| watch-23376 | 23,376 | 389.5 | 11155 / 10606 | 0 / 0 | 268 / 275 | Yes |

MEASURED: the [existing check](../../tools/lib/watch-xr-check.mjs#L205) averages luma in 4 × 4 pixel cells in each eye. At least twelve cells must differ by more than twelve levels and those cells must average at least sixteen levels of difference. “Changed” counts any RGB difference. [“Strong head”](../../tools/lib/stall-xr-pixels.mjs#L62) counts a change of more than three levels in the arithmetic mean of RGB within the projected head area. Neither substitutes for the cell check or a human. The table includes matched turn samples and any other matched samples that passed in both eyes. It does not measure every instant between them.

## What the pictures show

- [955](../../deliver/Horror%20VR%20Game%20-%20955%20-%20Eight%20still%20grips%20at%20the%20tap%20before%20and%20after%20the%20fix%20and%20a%20real%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): the old and corrected tap after the same eight still grips, then the corrected wrist turn. 1280 × 2100.
- [956](../../deliver/Horror%20VR%20Game%20-%20956%20-%20Taking%20the%20tap%20again%20then%20turning%20toward%20the%20middle%20stall%20and%20pulling%20the%20door%20in%20emulated%20VR%20-%201280x2100.jpg): retaking the tap, turning toward the stall and completing the door pull. 1280 × 2100.
- [957](../../deliver/Horror%20VR%20Game%20-%20957%20-%20The%20Statue%20stand-in%20passing%20the%20stall%20and%20catching%20the%20guard%20after%20a%20later%20entry%20in%20emulated%20VR%20-%201280x2100.jpg): the early view from hiding and the later entry and catch. These are two different runs. 1280 × 2100.

MEASURED: each picture uses three intact 640 × 320 stereo pairs enlarged exactly twice, with labels on separate bands. No brightening, actor omission or painted detail. In 955 the small orange and green signals are easier to see than the handle. In 956 the glove hides much of the tap. The Statue is a thin, dark figure in the doorway to the left of the stall instruction. The door looks like a plain grey slab. In 957 the passing body crosses the left edge of both views. At the catch a bright blank head fills most of each eye. The in-game words are tiny on a phone. This is not finished creature or room art.

[Preview 06](lead-991-night.md#preview-06) is the same silent 26 s desktop cut at 960 × 540 and 30 fps. Flashing light at 13–14.5 s. It is not the new VR run. No new movie or final render.

## Next playable check

R503: start at the title with the same real controls. Confirm the running recovery after a retake in the compiled game, then test whether an earlier glance or a short aimed flashlight sweep gives the player a useful warning while moving to the door. Take unaltered eye pairs first. At fixed samples compare a separate read with just the Statue removed and then restored, with unchanged body, clock, lighting state and patrol. Test the effect of light on the Statue as gameplay, not a change of exposure in a picture. Record a loss if there is one. No extra light in the room, forced encounter, new catch distance or teleport.

UNKNOWN: recognition of the approaching stand-in, real Quest comfort, speed or tracking, the current hosted revision and finish date. Keep the last-count feedback in R410 and R499, R495, the separate jar finding, R448, QA 14, QA 16 and QA 17 open. No quality round, approval, freeze or publication follows. Darkness 3 is still provisional. ElevenLabs 0 of 0.

## Verification and recovery

MEASURED: [replay instructions](../../FLOWS.md#from-the-tap-to-the-middle-stall). The four compiled readings contain 68 saved stereo pairs. Chromium 159.0.8154.6, IWER 2.9.2, SwiftShader, 320 × 320 per eye, 130 packaged files. No failed, blocked or external requests in the four records. The same renderer is required for this comparison. No GPU capability or headset performance is inferred. Retain the [previous game checks](lead-1017-wrists.md#verification-and-recovery). No game, config, dependencies or approved assets changed here.

Check the SHA-256 lists from the repository root. Keep the two new cover visits, the corrected tap, the previous tap and both older visibility witnesses. Keep all failed receipts. Check `out/work/ready400.qa` first, then `jobs400.log`, the seal, tick, records, commit and push receipts and `rec341.base`, `rec341.paths`, `rec341.tree` and `rec341.pushed`. The verification list excludes its own receipt and later operations. Keep the six unrelated JSONs untracked.

Restore only if needed, in one lead slot with the free-space reserve. MEASURED: 152 scratch inspection JPEG streams recovered exactly from their lossless archive, 24,856,663 original bytes. Check with `node out/work/inspectJpeg400b.mjs check 02341bbcd28b22a06cdbab113addc8697d9973ed1b41145e242a6d943907ef23`. For one missing scratch file, replace `check` with `restore` and append its catalog path relative to `out/work`. Nine sets of identical immutable WebP data from the five earlier visits share storage. Do not edit through those links. For a separate copy, use a fresh destination. The reversible metadata is in `share400.json`. Check with `node out/work/share400.mjs check 17320d38cc70aaa2120a00b3fc792b1fc8789380f71e06631c09346fdfa0f0ed`. The packed text check recovered 426 retired scratch records, 764,258 bytes. Use `node out/work/coldlog400.mjs check 7a77302f736aa62003f6744d8b69027e5268c5ea28f2dd97eed42059a3cfb9b8`; for one missing record substitute `restore` and append its exact catalog path including `out/work/`. Keep the storage helpers, codecs, indexes and payloads. The Git packing record here was a plan only.

| Local visit | Encoded visit | Pre-encoding observations |
| --- | --- | --- |
| wrist399-J12-before | `c092dee38ba42d34b6a3b769bdb32bf42f7d4124623efc924735765b56d258f9` | `8eb29436be5a4282857e9efdfa2f992958e6693af3f4235f7666019c041f5495` |
| wrist400-J12-after | `27fd717ea5655ad0df925a2b6f773605d488b2fc7413c12159f39c363f67d1b3` | `0f71146fdf734fd2a7af00ac3aab9a7aa8a02eb38874c67e3a1078959fb79d52` |
| cover400-turn | `226a4ba2dd8239f044cb12a09f2e495d39a67a78909a6fbbdac941fea0cc6a03` | `4ab8b70c999105028038981f40893824cf08aa19574790eac351860764673c8e` |
| cover400-retake | `ab5cb9222eb4f419b9b7d771799172e12122dfb2034e4a0c0ba4531966535413` | `4f46d8a1d9f400b9bc439c9883deaaa93494a1527e776f486c50fd529d749999` |

| Item | Identifier |
| --- | --- |
| Previous records | `54b84d69d6fe00f4ba558fa2bcf6a698c796d5bf` |
| Previous records tree | `2024de63f093b7655c26fe585c7eb3a84c9e458e` |
| Original game | `06c7a543af1f1e006b6d9faf4119502c331e39dc` |
| Original game tree | `b282b297cc523b4ab1e8764d25bb491936085e28` |
| Game | `7a089a16c0e757d29a39eb2f8df902109ee341c2` |
| Game tree | `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb` |
| VR input | `2e40cef0da7cde91e563dbc47ecaec2d97a5a763` |
| Approach inputs | `3bc8e06d54023f85662411b657a112d1b505fc290c927d3a8676669e8d9a8299` |
| Approach state | `88242c58693a7c483419b31118d32b2ff2a0b35f46bb060586034a73de6e8091` |
| Approach eyes | `7b3c84b4517ab5f402aefa4aa22c97947261ad107c2157f07d27bd8b4def0bf4` |
| Before package | `547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239` |
| Before script | `46fc70f92f30f12b5419eaf3d5f155cfbea76ce43aa0eb97cc951fba89a83de2` |
| After package | `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c` |
| After script | `10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196` |
| 400prior | `27b368ec8b68d241c39f8ebd6d5899b9e5882a8180936ce1d42e05228c57e24a` |
| 400jpegCheck | `e0d014ff05ecdb019c3815dbb30a79221acd8e2819f433f660908b7bc5b89d0a` |
| 400equalCheck | `9ec9bcb4ca7767b8082a5a61e474c791d15921f00715645a9b30d21d00412ac5` |
| 400coldCheck | `36664184e16e17784a0068b0649e8fff6dcd955864b3c91898b2c877a8f7e61c` |
| 400recordsPlan | `d1e6c2311612ede3f40dba9e4571a40ee9ed6ccfb832aa071a9eed0c28dd9d33` |
| 400middle | `2f9163163fe40b640cbadf5689d56067159f081b70fa2fd6aef4ecc5d25fd9f4` |
| 400plans | `ddc123ca3c8561c8176221e20d1d7518170fb201213aa875e59f72a14ac2db8d` |
| 400calibrate | `73202de5ec8d162eb49332019d3fc78927432762a8d3ffe9b8cb1e3eef2631bb` |
| 400labels | `75d2ffa508d707fdb07eece64dbd6bd6b28cb8215e31cde6f170df93185c3d06` |
| 400xrJ12After | `3f102ed6e97d9274ca3a821b6cb0c515bc6c9e417c9a8801e5d21f04a354e0b3` |
| 400tapPaired | `be254983533d6047b0c47b0f512a46aa415518b0d0387906bcde380296f43d81` |
| 400replay | `98ed5916bc8f4804cb1826931468013c08d813fa80e70f4c7a977d08c0f2f618` |
| 400archiveSight | `284b45d90dfd366fad79d8a3470554ef6216dad9a52ec8ae760df6dd85d56b0f` |
| 400compareStart | `8cee7b232b512983bd3a7db172824c4746d8d73c0bcdcf8835784c6ab3506f3a` |
| 400previousControl | `e581ebd85c550870476ad04b06d6d2c3b1e6eac2cdd1a5ce8ad35015807ce812` |
| 400xrCoverTurn | `67582c47faa96743a8c777c930c79abea655ead0438671b29013e2dde8b16b22` |
| 400xrCoverRetake | `55e0ead7ce947dd33a221dcfb0a43881422061570a8fb1def21d2521d705b7c2` |
| 400turnRead | `aed6f1d277850fd241476972e592ce513e8d26e1763215759f4001ea9862e4e5` |
| 400retakeRead | `ba970e82119adf97bac6d8cadfc067535a13a12ed2f35d1a123f68002b879349` |
| 400aligned | `25bbc3d92ef63e5bb3157af33e26f45500fe2633bd46e91fb4537114b678c01f` |
| 400paired | `effd023e827cccf4acd2ef6cfab2796f15e4e96f39ad04cf8bcbf4458cbd3c98` |
| 400sheets | `448fb0256b36fd9984e7998c1c2f1b6fb4ec4ce37fdba0a38d28da2c871488f7` |
| 400rebuild | `a05478385f8ee86013255bc882df9267d3680aab2b5c1c1d7e38deb653a7a8e7` |
| 400copyChecked | `1088fc4f16b46b6ad0c74959924b987ae2da952f0e23fa5cd264c92307bb10a9` |
| 400sent | `98cde9f508d1ac1467e4814e326f773b1749b5a16203f903f056f36ba835eca9` |
| 400delivered | `dca7a4cdda00a865f74d7ac04309f0b43abb90e5edfa2998e19a23b5c809491a` |
| 400previewProof | `8fa169ce53a3c67c6f3e764b4fe89e564ff2c513c1f13757064e4e7373bae74a` |
| early381/visit.json.gz | `fa6d779b333fa7bc082b64a8f930fc28b68aff0589cd8d6ebc8be29bc1a2a712` |
| watch378-near/visit.json.gz | `3d7d1affb66bfed273fa784109364ab0ab419cce8e15b4245765b03c31ca69b8` |
| packdocs400.json | `ab06e5773271fbedaf305fa8085cf7da5181344540ff2f2c3e8a4c6ddbd6c622` |
| share400.json | `17320d38cc70aaa2120a00b3fc792b1fc8789380f71e06631c09346fdfa0f0ed` |
| coldlog400.json.gz | `7a77302f736aa62003f6744d8b69027e5268c5ea28f2dd97eed42059a3cfb9b8` |
| inspectJpeg400b/catalog.gz | `02341bbcd28b22a06cdbab113addc8697d9973ed1b41145e242a6d943907ef23` |
| Picture 955 | `f78bacf8ca36563603e30fd49b4d97d7a5f442ba8bd0dcd6cbe71ed3441e861a` |
| Picture 955 RGB | `a0b54213bdb16af1a39417075f991b6e5e024122115b9e4d0159a5af898ad601` |
| Sent 955 | `37c3d6ddfccef981330fcec76ff6bc488203f771ee4f5d62311d35e6ba222950` |
| Picture 956 | `33e87b1b0dfb08493e4c8842f4b78a682fa1b3e40efec808aaa17470c8a5b4aa` |
| Picture 956 RGB | `5dbe1aa14e62416db2cce7d2d2dc997270af2363be12f8cebad7e5d82b20274d` |
| Sent 956 | `694d388a71b4f986150b6b880f999f2b87f06317beaba1dc315166f45cb51467` |
| Picture 957 | `9ecfa264bc07629346fcc7be46d7100dd9b83be1aa88ce9c76e7570a40b27afc` |
| Picture 957 RGB | `b99d386bd84355b1d61cadc1773cff35d1feb2f65f0aa44d6a94fb741856e7cf` |
| Sent 957 | `bc14f8b49dbda25ed04d95dd1099e37907f5f8e48820ffe8fb4337caed6b1371` |
| Preceding list | `bf6cb470cfbd95b84f67d330ede18cbc7a824c79d8d84e73a8fe458ae6871474` |
| Picture record | `a0041887e778bb29a517b1ca562acdceda787ab40cb97c6a35df554f284ad8c5` |
| Preview record | `ebff73ca971f09461bc223d14e84e24b2fd502d831856799a0954a12f8f7b60a` |
| Verification list | `4b811327d0d675ac14db7fea98ec2c719b890a7c6b6dfccc21da6dee73f771ec` |
