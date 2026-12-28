# The gauntlet and the campaign tent

Dec 23, 9:30:13 AM MT. Job 480, lead 1098. MEASURED in the compiled game under Quest 3 emulation, not on a headset. The left glove now picks up a steel gauntlet instead of a pail in the Armour hall. Two throws landed 47 cm apart in emulated VR. The shorter one left the Listener on patrol. The other drew it within 2.20 m of the hidden guard. Both runs reached dawn, as did the run without a throw.

## What the player sees

- [1232, same pickup before and after](../../deliver/Horror%20VR%20Game%20-%201232%20-%20Pail%20and%20steel%20gauntlet%20at%20the%20same%20left%20grip%20in%20emulated%20VR%20-%201280x1400.jpg). The words already promised a gauntlet. At step 39327 the old hand held a pail. The new cuff, fingers and thumb are a separate piece of armour, not a reskin of the guard’s glove.
- [1233, throwing with the left hand](../../deliver/Horror%20VR%20Game%20-%201233%20-%20Swinging%20the%20gauntlet%20and%20letting%20go%20beside%20the%20campaign%20tent%20in%20emulated%20VR%20-%201280x1400.jpg). The last closed grip at 39337 and the airborne gauntlet at 39346 come from the same run. The hand opens at 39338. The player is still outside the tent.
- [1234, letting go without a swing](../../deliver/Horror%20VR%20Game%20-%201234%20-%20Dropping%20the%20gauntlet%20on%20the%20Armour%20hall%20floor%20in%20emulated%20VR%20-%201280x1400.jpg). Release at 39338, on the floor by 39362. This is a separate drop, not the landing of the throw in 1233. Physics contact and the quarter-second game event are different readings.
- [1235, two throws from the same spot](../../deliver/Horror%20VR%20Game%20-%201235%20-%20Looking%20right%20inside%20the%20tent%20after%20two%20different%20throws%20in%20emulated%20VR%20-%201280x1400.jpg). The guard looks right and a little down from inside the tent at 670 s. In the bottom pair the Listener’s pale head and block ears show just above the exit words. The tent hides most of its body. The stand-in is hard to identify. This is not a visibility pass.

All eight eye pairs are the players’ normal images at the original 640 × 640 per eye. Only the caption above each pair is new. No light boost, enemy insertion, camera override or missing-object redraw. The first two pictures follow a different arm motion from the last comparison. Picture receipt dc8adcc33601d61d785a4897beb89765d83c1bff8ad957d22328f53c2033800a.

## Why the guard survived

MEASURED: start at the title, seed 32. Repair J1 at 46 s and J12 at 376 s. After J6 in the Armour hall at 618.75 s, leaving immediately put N16 in the left grip at 37515. The hand opened at 37538. At 626 s the Statue caught the guard with the object still airborne. No landing reached the rules.

Waiting 30 s before departing changed that result even with the hand open. With a grip the guard took N16 at 39315. It stayed held for 23 observations before the release at 39338, or through the tent entry and the end of play if the grip stayed closed. Entry started at 39406 and the guard was hidden at 39481 (658 s by the night clock). The separate watch run stayed out one second longer to follow the swing, entering at 39466 and hidden at 39541. All ten delayed schedules reached dawn at 719.75 s with three repairs.

| Action | Release speed (m/s) | Floor position (x, z in m) | Rule event (s) | Listener during the test |
| --- | ---: | --- | ---: | --- |
| Open hand or carry | None | No impact | None | Patrol |
| Still release | 0 | 11.58, 28.27 | 656.25 | Patrol |
| Original swing | 5.259 | 11.73, 24.43 | 656.50 | Patrol |
| Follow the swing | 5.259 | 11.73, 24.42 | 656.50 | Patrol |
| Short | 5.494 | 12.83, 24.43 | 656.50 | Patrol |
| Reach | 5.697 | 13.30, 24.43 | 656.50 | Hunt, search, patrol |

## What brought the Listener over

The short and reach recordings differ only in the left controller’s position over 27 packets. The programmed forward endpoints are 6 cm apart. The landed positions are 47 cm apart. The guard’s route, button timing and head direction match. At the longer landing the Listener switched to hunt at 656.5 s, target 4715, then search at 661.25 s and patrol again at 671.25 s. At 670 s its recorded direct distance to the guard was 2.20 m. The shorter landing left it on its existing patrol, nearest sampled direct distance 19.85 m in the same comparison window, 655–673.5 s. This tests two landings, not a universal distance threshold.

R632 repeats both actions and turns only the headset inside H12. The view is the same in both at 40201: x 14.6, z 28, yaw 48°, pitch −12°. Each run keeps the corresponding straight run’s player positions, light, impacts, events, sound requests, all three creature tracks and result. Neither run demonstrates that the throw saved the guard. A sound request is not an audibility measurement.

## What changed in the game

The original shape was a shared pail at eight clang positions. Only N16 at the table of helmets now uses the new [Blender recipe](../../pipeline/blender/loose.py) and [model](../../public/props/gauntlet.glb). It stands on its flared cuff, with a separate thumb and overlapping finger plates. The box, placement, tag, pickup, physics and noise rules are unchanged. MEASURED: 812 quads in the recipe record, 116,004 bytes, SHA-256 5c09c0d2dd3e3e82cf21108677a5945a059eca392e27b1a6ce61c7772cc2ab99. The other seven places still use the old piece. No new texture, dependency or paid material. This is a rough model. Finger contact in a real headset is UNKNOWN.

The held display copy belongs to the Armour hall throughout play, including inside the tent. With an unreleased grip it follows the hand to the Lobby during the dawn scene and to the office at the title in both versions. That is the presentation change, not a move during hiding. The comparison checks the room and transform on both sides. At the first title callback only, gloves may still be loading. One pair differed there. No playable hand sample is exempt.

## Verification

MEASURED: previous game 3918aee7dc9cb39328d5489d968b36ca372fb53b. Cloud policy b6e558979406794094ab4faa9ad6ed269fa14165. Assembly 10b74aca35f911f9ba1a0058a9f676600e2b5dd7. Tested merge 0fe7027ddb402b59319026cbae620dfb37071670, tree 971b0986904cd1b6d5fbed6a83d98ce07eac9cfa. Package 135db8ab3ed7c05e6953733c73dde417098fecb91f81295b285ec75fa9768fe2, JS a588c6245421cd8fbfda411efcffc1757b5c338d5d392e1838afdfc409203d82. The installed and isolated outputs match. From 132 to 133 entries, 130 identical common entries. Only the entry script and index changed among the common files. The extra request is the gauntlet. The checks re-read every requested path and byte hash.

Per version: 13,864 packet observations, 31,305 rule callbacks and 408 sampled stereo pairs, 92 pairs with changed pixels. The old and new builds match on every recorded rule callback including creature states, events and sound requests. See [replay instructions](../../FLOWS.md#replay-the-gauntlet-and-the-tent). Comparison digest 5a58a7b50408f70f7febe10d3996580524646ce96119fe93f11cac9011f7fe13.

| Schedule | Observations | Callbacks | Changed / sampled pairs | Old visit SHA-256 | New visit SHA-256 |
| --- | ---: | ---: | ---: | --- | --- |
| stock | 1,159 | 2,880 | 3 / 26 | ac1e0ba621440b949f228e83d0679bd637f912b04bb2d55f558e48e5c1b3cda3 | 7bd0b00a9a200009a58aff91bc83259a6ece7a2ef87cd49db65975529b52b71e |
| open | 1,277 | 2,880 | 3 / 39 | 6b080522229b8d3e4b02f6686f839866caf3073d125b349bd59e135fac475e4a | 82ec8e934bfafd7b7e58f78c7e63fdf0dd7d72b1c2f08f85d6a1e7e465a8afae |
| drop | 1,277 | 2,880 | 3 / 39 | cb0b8aae37c0216debd76c1bac7c37a445a72b83cc301a68ba3dba113a4788eb | 518f18c204fceaa3449ad5445057b59103cdcac6ffd3688f9526de48b67c9b98 |
| swing | 1,277 | 2,880 | 4 / 39 | 04190571c76d917b7668b039d9caa0736c8ed6de7c602c2ec33050dafde11b1e | 137511606e4e4f643e53e5a7f1ec10e17eefa7fe3fb67be390aabd7be0c38aaf |
| carry | 1,277 | 2,880 | 7 / 39 | be0307c53b1f8252f5ef6676e20bc30afc693e2baf856b07023b919c75551813 | 653c0241928da4f1cadb34743adbcaddf927454456a212179d5c90a3fe1b0d17 |
| early | 1,153 | 2,505 | 3 / 24 | b72d4246690cbf42edebf57f19bdc835d5f0b13f26b0c28dc148fc33442ce756 | 6c8982cec25d9ca56c15b1b027aa6a322da4e3fa1f386d59aa5b0adeeea95573 |
| fall | 1,277 | 2,880 | 18 / 36 | aecd50d5a7abedc27610c5b202d483c2e2e06dc4374102dc0aa57080fb49c1cf | ebd45a3385d45e7a0d4b075bab9981dbc4cbd522bb550ffea85d7ecddc2d4e64 |
| flap | 1,277 | 2,880 | 22 / 36 | 769f676081d1539b688f13b978d96a1fb23fcf264499c10a1f29270493654311 | 0ea6355ec2b241e9b559490e859574d3c0ab2ef0d462fdf83d2256ffaab8cfd3 |
| watch | 1,336 | 2,880 | 25 / 44 | 770ef84fa7428bbcb1e41663b77e91ea97ab38e2dd3d51a73c14cff2eb6fb045 | a34270794e85c3575508ccd7d621eef3fe892d219a2f0c8a49104a8034df92a9 |
| short | 1,277 | 2,880 | 2 / 43 | c09e29656e510f8e7d78c9f4c4527640c5b104f657a54ccb56907adf648188e8 | 1d987a6d940e26b7f7a268b55cfeec9adef9c587a60dce341dec4558028a740f |
| reach | 1,277 | 2,880 | 2 / 43 | 786c4f89e35107407a770d32587117b928aeb40084986c565fb36df3b500d7b6 | f91f6ace3b74905f2a5c114968ee8d1b635d185e8a44257f8388db3a1d66926f |

Two further turned visits on the new build: right 60fcbc8f29ee41a047eb161b2d64f697dbd69501c04d76d456f75c62fcbea7a4, quiet 74cda35bc904081cdf13236c65cf701f3f76542620bb32a41fa583b479c0c2ce. Checked the original eye buffers for the pictures, not just the visit summaries. Rechecked 18 word boards, 339 hand checks, five deterministic Film frames in three orders, desktop startup, keyboard play and the loopback client. Simulator: 1,500 nights per style, wins 4.7%, 54.7% and 71.2%, equal to the Round 15 baselines. All 600 frozen comparisons were identical. No timing or path rule changed.

## Cloud frame

MEASURED: one T4 assigned to app `ap-TXf9EdNAoRlbMP0mNDighu`, call `fc-01MAHTYWXGK1K0YNB3QK885RVF`. The package was staged for one 1280 × 720 Armour hall prop check. The host reported Tesla T4. Chromium 143.0.7499.4 could not create WebGL: `BindToCurrentSequence failed`, then `TimeoutError: Page.wait_for_function: Timeout 20000ms exceeded.` No game frame or device speed from this attempt. Not an access refusal. The completed job wrote `/0fe7027ddb402b59319026cbae620dfb37071670/receipt.json` to `horror-vr-armour-480`, SHA-256 3e6bb69be29881ad7c0c1a10d7388123d5b2fd715d0b0a08cb61243ee2f41e00. The readback matched. No larger job, personal render host or change of comparison renderer. Keep the next cloud attempt to a small graphics-context check before recording.

## Next playable step

R633: follow the searching Listener past the campaign tent from inside H12. Compare the short and reach runs at the same head poses, then look down and lean naturally before the closest pass. Check both eyes, the tent edge, exit instruction and grip. Test a fresh pull to leave before and after the search, including what the creature really does. If the opening or words hide the threat in view, ask the owner for the smallest local correction, check outside and inside, and replay the same runs. No scripted enemy placement, forced look, teleport, added glow or change to hearing or pursuit. Keep R506 (camera numbers after releasing the breaker early) and the other prior holds open. No new art score or public-site claim.
