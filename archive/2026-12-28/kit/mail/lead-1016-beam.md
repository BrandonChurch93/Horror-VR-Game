# Where the light starts after the Statue catches you

Dec 20, 2026 · Lead 1016 · Rough Phase 5 · [R500](../REQUESTS.md#L1037)

MEASURED in a local browser: after the Statue caught the guard, I left emulated VR and used Enter to start another night. The guard returned to the Security office but the flashlight still shone from the last position of the right hand in the Sculpture court. It corrected itself on the first simulation step. The corrected game puts the light in the office on the very first display.

## The first view

The light source in scene metres was (17.7456, 1.2600, 37.3550). At the same instant in the corrected game it is (22.8927, 1.4200, 37.1835), a displacement of **5.152 m**. The guard did not move that distance. Both versions used the same starting position. The test requested a display before the first simulation step, then a display at step one. By that second display both games agreed on the position and aim.

In the two lossless 1280 × 720 canvas images for that display, 200,236 of 921,600 pixels differ. At 172,204 pixels at least one colour channel differs by 8 or more out of 255. The latter is a description, not a visibility threshold. No brightness adjustment, mask or new lamp was used. The other 67 paired captures are identical in RGB. These are selected displays, not a frame-by-frame recording of every moment of the night.

## Restart results

| Restart or control | First rule before | First rule now | Changed pictures / pairs | Changed inputs / pairs |
| --- | --- | --- | --- | --- |
| Right hand to Enter | Previous hand | Fresh | 1 / 18 | 1 / 240 |
| Right hand to right trigger | Previous hand | Fresh | 0 / 18 | 1 / 240 |
| Left hand to left trigger | Previous hand | Fresh | 0 / 17 | 1 / 240 |
| Keyboard to Enter | Fresh | Fresh | 0 / 4 | 0 / 240 |
| Fresh Enter | Control | Control | 0 / 4 | 0 / 3 |
| Fresh right trigger | Control | Control | 0 / 4 | 0 / 3 |
| Fresh left trigger | Control | Control | 0 / 3 | 0 / 3 |

A pair is the same action on the earlier and corrected compiled games. Each visit that reused the page includes the previous night as well as the restart. The final column counts changed commands, not individual input fields. Of 969 paired commands, three changed: the initial command on each restart after hand play. The previous losses, sound requests, events and both later new-night updates matched.

The original and corrected games each used three separate fresh-page controls at the second seed. A fresh start did not have a previous report and had a different display history. It establishes what the new state and aim should be. It is **not** the before image. For instance the original keyboard-to-keyboard restart had the expected pose, even though its image was not identical to the fresh page.

- Right trigger: the first recorded restart view is completely black during the transition. The rules used the previous hand pose, but no old beam was visible. The first body step used the current right-hand light.
- Left trigger: the old light was off. The restart display included one body step, so it already had the new left-hand light in both games. The first rules sample preceded that step and was still wrong on the older game.
- Keyboard after keyboard: Enter started the correct view before and after. In both games W then moved the guard on foot. The other keyboard run started with VR and used Enter after leaving the headset. This is the one where the first spot was misplaced.

No new-night Statue woke, no new-night catch occurred and no new story event appeared in the first half second. This test does not show a changed outcome or how long a player on a physical device would see the wrong picture.

## How the guard got caught

MEASURED: on seed 8, start from the real title. Walk 5 m over 150 body steps, with the left stick for the headset visits and W for the keyboard control. Stop in the Sculpture court. Without moving the guard, the beam held the Statue at the same position on all five rules samples from 55 through 56 seconds, inclusive.

Turn the wrist from −20° to −68°. In the left-hand test, also turn the lamp off later. On keyboard, switch it off with F instead of turning a wrist. After the light leaves the Statue it moves again. Contact comes at 59 seconds, step 3,541 in the body. The previous night has 237 rules samples. The catch sequence uses 180 clock steps while the body is stopped. The title report is “Night 1: The Statue caught you at 12:29 AM, with 0 of 3 faults fixed.”

A new trigger or Enter starts seed 9 in the same page. Compare the rule read **before** body step one and the commands a quarter and a half second later. Check the movement and actual drawn spot separately from the start command. The last observations on these visits are steps 1, 16 and 31. Paired actions preserve the same title report, hand controls and preceding night. The script uses the game's regular session and rules; the display clock and controllers are driven for the test.

## What changed in the game

The [night body](../../src/game/body.js) already reset the feet, view and flashlight switch on start. The first rule reads the body before the first new step. The old direction, origin and hand could therefore survive one reading. The correction clears `beam`, `beamFrom` and `hand` at start. It does not disable the next hand sample, delay the first frame, change movement, switch the torch off, brighten a room, change a creature or skip a rule. The first step still takes its own input. The affected command fields were `fh`, `ftall`, `fup`, `fx` and `fy`.

The independent [non-rendering test](../../tools/lib/restart-beam.mjs) uses a different seed and simplified hand vectors. It ends the first night through the ordinary rules, then uses either another hand pose or keyboard input. A fresh-body run supplies the expected answer for each of the eight starts.

| Last aim | Next source | Previous result | Time (s) | Old position before / now |
| --- | --- | --- | --- | --- |
| Head | keyboard | Statue catch | 389.5 | No / No |
| Head | hand | Statue catch | 389.5 | No / No |
| Hand right | keyboard | jobs left broken | 719.75 | Yes / No |
| Hand right | hand | jobs left broken | 719.75 | Yes / No |
| Hand left | keyboard | Statue catch | 389.5 | Yes / No |
| Hand left | hand | Statue catch | 389.5 | Yes / No |
| Hand left, off | keyboard | Statue catch | 461.25 | Yes / No |
| Hand left, off | hand | Statue catch | 461.25 | Yes / No |

MEASURED: six of the original eight carried a previous pose. None of the eight did after the correction. The preceding end and later two command hashes agree in each pair. The separate isolated game and local merge produced exactly the same corrected results. The distinct [jar-coordinate observation](lead-1015-key.md#the-first-flashlight-direction) at index 131 is not part of this fix.

## What the pictures show

- [949](../../deliver/Horror%20VR%20Game%20-%20949%20-%20First%20flashlight%20view%20after%20leaving%20VR%20and%20pressing%20Enter%20before%20and%20after%20the%20fix%20-%201280x1560.jpg): the first display after Enter, before and now. Same loss and timing. 1280 × 1560.
- [950](../../deliver/Horror%20VR%20Game%20-%20950%20-%20Statue%20stand-in%20held%20in%20the%20beam%20and%20closing%20in%20after%20the%20wrist%20turns%20in%20emulated%20VR%20-%201280x2100.jpg): the right hand holding the Statue, turning away and getting caught. 1280 × 2100.
- [951](../../deliver/Horror%20VR%20Game%20-%20951%20-%20Starting%20the%20next%20night%20with%20the%20flashlight%20in%20either%20hand%20in%20emulated%20VR%20-%201280x1400.jpg): the new flashlight at half a second, right hand then left. 1280 × 1400.

In 949 the doorway is dark above. Below, the warm beam lights the frame, the wooden slats and the pale cast beyond them. In 950 the distant figure is just right of the cast. Its long legs cross the blue floor light as it approaches, but the torso is nearly black. At the catch the top of the blank head is out of view and the arms are plain bars. In 951 the right beam reaches through the door. The left beam falls on the nearer wall and the glove is barely visible. These differences also show at phone width.

The first sheet keeps each entire 1280 × 720 canvas at native scale. In the two headset sheets, both 320 × 320 eyes are enlarged together by 2 with nearest-neighbour sampling. The captions are outside the pictures. The two controller views use body step 31, not the black transition. These are work pictures with the Statue stand-in, not an approval of that creature or a visibility pass. Each whole JPEG, every full-width strip and the 390-pixel review copy were inspected. The delivered copies have the same decoded RGB as their unsigned originals.

[Preview 06](lead-991-night.md#preview-06) is still the latest finished motion preview. It is a separate desktop night, not a film of these restarts. MEASURED: the same 780 frames at 30 fps, 26 s, 960 × 540, silent. Flashing light at 13–14.5 seconds. No new cut, sound generation, mix or final render.

## Verification and recovery

MEASURED: the [compiled comparison](../../FLOWS.md#first-flashlight-after-a-catch) used Chromium 159.0.8154.6, IWER 2.9.2, Quest graphics and SwiftShader. Each game package had 130 files. Each visit requested and verified 120 distinct files. Every saved image was checked against the lossless bytes and graphics probes. Both seven-visit sets matched their respective expectations, including the original fault. A separate first attempt to read the body failed before play. It contributed no images or results.

The five Film checks for the court sweep matched the earlier accepted hashes, including reversed order and a fresh page. The standard smoke test passed on the isolated game tree. The separate 1280 × 720 desktop check reached the Security office at 12:05 AM with the flashlight on and 119 replies. The beam picks out the doorway and the pale cast beyond it. The green frame on the left and bright wall lamp on the right are still conspicuous. The five samples are a regression test, not a new motion preview or a test of the final delivery resolution.

The first cross-check failed after both sets passed separately. The headset display counter sometimes advanced twice from the armed title or report to the next trigger instead of once. In the right-hand pair the two gaps were 1 then 2 before, 2 then 1 now. For the fresh right hand the gap changed from 1 to 2, for the fresh left from 2 to 1. The VR-to-Enter pair had no counter difference. This was not a change in simulated time.

The [comparison](../../tools/lib/restart-beam-read.mjs) now reports the raw gaps. It checks that the two counters agree, the event occurs at the preceding title's simulation step and the next displayed step is exactly the requested one. Only the display numbering after that boundary is aligned. It still rejects a missing or extra display inside the night. No controller rows, times, outcomes or pixels were removed. The same recordings went through both comparisons.

STATED by the night owner: the separate workspace did not complete the required project reading. MEASURED from its gate report: the approved hashes passed, but that gate failed on 0.9 GB free and the work branch. Do not count it as a pass. The lead independently verified the parent, bundle, only changed file, isolated game, approved pictures, compiled visits and local build gates. The source merge contains only the body change. The old body had five hard links before Git installed the new copy. The working file and candidate are independent; do not write through any historical link.

Keep [the previous recovery list](lead-1015-key.md#verification-and-recovery), all previous trials and proofs, the failed visits and these working records under `out/work`:

- `jobs398.log`, `checks398-*.out`, owner500-398 and its bundle and verification list, trial398, trial398same, trial398.keys, accepted398, ready398, rec339 and the checking scripts. The incoming ref is `refs/incoming/lead-398-night`. Keep the old records even where a later check passed.
- `beam398-first` contains a failed observation with no images. Keep `beam398-old`, `beam398-hands` and `beam398-new` intact. The two gzip documents per visit are the early observations and the same records with lossless image hashes. Do not redraw closed visits. Keep `proof308`, `send308` and `preview308.json`.
- `accepted398.qa` predates the display-counter and caption corrections. Check it with `bash out/work/caption398.sh`: it verifies all 128 original inputs using `initialReader398.mjs` and `initialPlate398.mjs` for the two historical paths. It checks the revised reader hash and the single caption difference. At catch step 24 the guard and the head were in the Sculpture court, not on the office threshold. No captured picture or game data was changed.
- `share398.json` indexes the earlier immutable frame copies. `reuse398-old.json` and `reuse398-both.json` cover the two new sets. The files share storage only when every byte agrees. To restore independent copies, use the matching local script and its manifest hash under a single job lock with enough reserve. Check the joined bytes first and split the newer groups first. Never write through a shared path. No tracked art, observations or older source was replaced to gain space.
- Keep more than 2,117,696 KiB free before each browser and more than 2,101,248 KiB throughout. One renderer only. Preserve the six unrelated untracked JSON files. Do not retry the [refused transfer](lead-941-probe.md) as part of this software comparison.

| Run | Encoded visit | Pre-encoding observations |
| --- | --- | --- |
| original switch | `def10ee86440cf5e7b6103317e6c58b2bd2b554c8e41bafff63627e59757eeec` | `61e39411e5289d7e1dcbd36a145707290f03ab31e1f3b2560653d59d66f7addd` |
| original right | `6de104589eeb80db4a6741aaca7dd032d850a047c93bc9e16d7e042fa448b92e` | `900f3550ac40952e2224c8dcfcff0fc771775c31c91d6e9ccbfec9dccfeddf16` |
| original left | `46bc1c0a8e3dd3731439c51ab48b9d8717226f4d4d70f5f891ced298b8ce0199` | `9d0143e7594d4dac64c73a0e1940d622776ed50b5a0d0745396e6c72d38f2745` |
| original keys | `8c070f497ea31eca2f54a4395d2a8e4d66dd1795318068d5bdd73b1d0d9b29fa` | `8cc35caf704615348ecaf854824ae93d87dcbf39a15aac26207fcef9b6e7fb33` |
| original flat | `3a38adb49d1bfcf7eadecd33cfb74c37fdf93b9db4a0c6ded54152eb6386390b` | `05306e42cec9cfb1f8ce1355acd297acc8630bb0a6371c47d13ada2a524f712b` |
| original glove | `10047fc32b699a8912aee1d3f5a7763f3e3b8571e9ff62328704ae7a8686939b` | `ac7b869a9308c35bbad62b70e0146e58d729928f584e8017a7c83c2011a42af2` |
| original other | `950c5a8e6c1fb0b08b81002b5ec3376d92b1018ea36127e31de0f8618a2abe11` | `702d646c71184be5b6b019e4b94568116a3e28d7dc05f4fe5379c2ef4f5632ed` |
| clean switch | `e30e862cdaf7c56d7e2998cd08ec5076968da5f0e56abf74aab4ede2c3ce0c48` | `ac61d5ace1ba0c7f10e9a223a38c78824bf51480a3262d6dfc5487f3d6e747b4` |
| clean right | `17ad4bd9297d14d3c39ede177772645ebf3a4e18646a0b5f582a4fd1f2de0184` | `577cf3bf545d41245171b47f02cc2acafc779e7ee36d56a52174ffc9b8204dd7` |
| clean left | `c6c2bc9f3a59ec944398178b554a5c2667c109071e062b2c3e96915c26a04cf5` | `536f12d84ee3538cdbf783b7f35a294dd3c0265f4c7b8a3ca6fa8b40c3d4ebd8` |
| clean keys | `9ac37ccb0b8d215e0ef1895f18a900e7d8a16b6b323aae2e73c934051df9f93b` | `b54d237c3f21feac9b5026f116c3c39dcf618027ba8a3e25d5cfa6bbda124822` |
| clean flat | `d1f0ece3b06283625e6d025edcad1c3918628b83225c0cc822dcc6b08fc9dd36` | `ef2154c6fa3cbd65496a10e1bfa3bb99f2f9a51c7372bd1a80b5abd8af74dca7` |
| clean glove | `42cb89aec59969cbd2551c91cdea4282800dab1347b92908f81264042eb54e1e` | `5f3268867ef52c4697a31f4ba36aa15440c5a12103fe95f4ca5980c40ba2b626` |
| clean other | `e60667989079b0e22e984bc65b31946da1c79b036c6b269f4190ce00bcdb6ac7` | `c53bf8ee1badf5618895b298c1da10401734651e3ce8c8335f5b181ab5bf86e3` |

| Item | Identifier |
| --- | --- |
| Previous records | `1a8ffa69934cd3d591976c564c3643b33fd445bd` |
| Previous records tree | `76aa4463b87ae15cc58d2e3ad09378c971345ab5` |
| Original game | `07d79ea88cc83de3125b38fb27ede7410f67080b` |
| Original game tree | `34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084` |
| Owner | `dbf72d305b71a37584e8af5b94fa57ccdf77a13e` |
| Merge | `06c7a543af1f1e006b6d9faf4119502c331e39dc` |
| Game tree | `b282b297cc523b4ab1e8764d25bb491936085e28` |
| Body | `b619c39fb1ebce7cc3291a71023fceeda6425c13` |
| Bundle | `530370fe11b386d912faa44c2df850dd090005d7c29c06911827abb30fa2ba30` |
| original package | `12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522` |
| original script | `14695d1de787b1cdd61d579ecdfeb6cd70dc106efdf533c193c2948b85cfb13a` |
| original browser set | `7fa7724b0aef8492e08bc667b5b9b4a96a0920d19ec2c27cd160925366270498` |
| clean package | `547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239` |
| clean script | `46fc70f92f30f12b5419eaf3d5f155cfbea76ce43aa0eb97cc951fba89a83de2` |
| clean browser set | `79ed44d019c64180a536bf84e4d7364f85a13fdb45c123383eac410c6e8241e2` |
| Before, eight starts | `af8fa1ab64c3a003ccb7605e4cb867dc043630f745ff9bd43ed0d7b13953c80b` |
| After, eight starts | `0045d5122d3c2d71f8b745f7694ddbeada2439323e1d5b244cc79eba52afca61` |
| Compiled comparisons | `50c8ea13c0cf75bd914baffcb368d17283a4a407820149ab01a905cb1cb82bd8` |
| 398nextHands | `4040fd2631453e99545abbc537f51b574e466b9246fc20416d5a47794845d6af` |
| 398ownership | `5685b7d28986a678f79477525b189a7af1e3a96257ceac89a7b1e59bce632608` |
| 398captionSource | `07c25136fc731e9b86ae212f00a33be925fbfdd294705ec3cf21825f6dc5a560` |
| 398captionCheck | `5fd67354400a173d77e0bb9e28ae4cf5aac5ec7bfcab580c841bfaeae1c6245f` |
| 398newVerified (failed) | `bb73987914d9a46ec5e641320d00e5f91d3d38aca6eab1f0f25283dd3e28fcbf` |
| 398offsets | `f26605ede3b77f65a9879cf88032ed8af11f07d5dcbd854c8040a9c95625baf4` |
| 398readerOriginal | `d2cb9b697533997d49e00001c07888ccf23377dcd20aa7dbed23e222b2dee663` |
| Original reader | `f2167346994394dbb5e3312943433c7f24b3ccebecc7075dc218c8a2918ca4ef` |
| Current reader | `7d1e95b0cd4be9fbf52146291070805d35fc083ef84166500f8d31dbbd9af768` |
| 398prior | `b31ac47884852fa11ce89773b17b3fb2d9846a6596999958b928987d54449693` |
| 398baseline | `6ac9dff4ef96749e5394438c29a4ec12f8af0c1d9a1dea97d01ce9cb6df61b2d` |
| 398twinsCheck | `673ea845f2a4854adafe9147914e7910130e76830209707428b4f06638d41772` |
| 398owner | `fbe6f4f4d6f3c06b3e6c722e726bfcf65eb64e314cde01a2032d6c754cef8677` |
| 398lab | `53aee6bd20ebaffb035ca909543029bd0b82b86cbf7566587356da2c3f3b24c0` |
| 398controls | `0161dd5633f2b4ae9edf4c9024a0e8ab9a229f4762776c8653de80efe8e73c40` |
| 398oldVerified | `36a2793fa4c3e2867a02b8118f065daa8ede9c486bafe6706e2ed5c0e17aa290` |
| 398merge | `ca5e4cd9c96919b73b5af849ef1766adaf5ffdd7733177a7b8ebcdd894ad81a8` |
| 398mergedControls | `5ee6d1cffb43d6686447d9db71b523fbca4c813fcfcd32d7fc1f711d56df6eb2` |
| 398compile | `be00509be61fe58180abd9d018bc3b6548bd8ba247af474cc3b2f0e27ad2b577` |
| 398film | `c76c506395760ef524a65641b17406e72a3c834b30d4061051796ce9506d6d76` |
| 398smoke | `4d5e7df9dd82c09526e9aab99c4f0e2724c23c4d79fed4a9f59e6648ed49d3e6` |
| 398browserClient | `9702fd5f6f2f4a118d2f609c88066e7b862ec93b217f0be344ae87904f46fec1` |
| 398xrBeamOld | `3a21d81eb99a5e1bc8a3a45167449a81ba4b04d51c48f78fd6230bb3741ff23e` |
| 398xrBeamHands | `0528a92efd1dd0990963aaa1a8e2c59b31647308f35f9b66905e51eb8a8cc30d` |
| 398xrBeamNew | `b6dc3e8b653633a34d2be8b49739b359b52fab72665f9fc7a046e78e55a20de9` |
| 398paired | `5e8e6711090d7a16d40b4f3f95e961b9a9b4d29d30969978b71c9f12999e9fc7` |
| 398full | `5f3067ff3b895b44ef9cdc592f51a8e263626aeb2bccf2c143caa2a4106b1485` |
| 398pairCheck | `2d49a7a64a6800b3fc1546d04b0c8de6e92372577e4db5670bb5f37a50fcd89c` |
| 398sheets | `d785e38fe81e817c6613b35e258bd294d6dca21ac32bfb4c10fec5acb4f628d1` |
| 398rebuild | `28cc3349bd1143299e40f6f2ceb85de86542b640b47fc443276bb39b962614b7` |
| 398copyChecked | `4c21d237710e4a1827662ea8cfec664b5c99b36190647bb54ea2593dff31d2f4` |
| 398sent | `124ae2a0b2cec6a1703914dc96d09eb8e0c4d896d5249cd4f51bb2aa2b216f57` |
| 398delivered | `b62737467b2af2d5b920554c4deb09c5f48e820a99e4cac887556d7c917b19d0` |
| 398previewProof | `2b4dd360c1350daf7f5b30a1da4b6296cb57a5c59bd00e874ad904c06494900a` |
| trial398.keys | `0e4814c807167d940f84805bf71cff8ce06bd942a90b767ce721e9d15c5b6154` |
| owner500-398.qa | `ed1cf58f128ee47fff12b42ef18ed4fc3936b7c3e6bce039d3ec55913147fda3` |
| share398.json | `1ca67815179454ffef66af1126341f4227697d0a5fc7f3c24e0cbe30131e6812` |
| reuse398-old.json | `63eee011f7c2637ec3043913ede2c0af19c5b601324dc1aa777683aa887a11bc` |
| reuse398-both.json | `e555a19df0642f4b5a29e71e305d02a2e15e6ef34827903f32f874aa6eda6133` |
| checks398-client/shot-0.png | `fc6b7b61158ceeaec98516ee8b34cf000061d6fe7570e5e726e38d8f7b1e82d2` |
| trial398/out/determinism.json | `45b7aabb487f2f7fd9d70e3b79360e40e3bcdea47fbc97d3e8092ff97e55f2e9` |
| Picture 949 | `412369c72529185e2b7e78e872d2f13cc8c1769a3ace080b12ec73b0022591c4` |
| Picture 949 RGB | `09709c5506147b713b7b981089ce16d3ec702b2bac6ec4bfc8c4a1a4cc3d96bb` |
| Sent 949 | `5831d38557919bfe91a8e80d2f05dc65bea11a275528b101b1514b9bb257da4e` |
| Picture 950 | `b0d7f46b7226edf6d6acb26a3ee1633d9775a7318f632e7a73473c5a93c5b38e` |
| Picture 950 RGB | `5f5c0b5c4bd21d6e5f16d56953cc6a58b5acd3a27dbbf798d5937c5ac5a2401b` |
| Sent 950 | `85f55709daa654d5a1782b4610c440e1829b9f8644dc4589472d170bb1c7488a` |
| Picture 951 | `b6433152968fb5c201a2bd14a013f20f8c81e505b280a0ce6fc073fe9aa32924` |
| Picture 951 RGB | `29639e87c4f82813e64c817b593aa8fdcde1d0204d28996d0f19edf7a6d7da9e` |
| Sent 951 | `e7b72fb04f7e547aadf6d41e285c2e0a9b3f435287aec14d9326b81306fa512b` |
| Preceding list | `d834d2e10fd5713799747489340dc500f1610b1871ca29881607382ef9067e64` |
| Merge list | `6f5cc27e676e2b525f213e8dcbc0803e5ba375ae67e61162541130cb3aa424a4` |
| Picture record | `3b9fb722e01ae0ed668a7a701cea7813a5a2c39adf290d1a13723f579ef81b79` |
| Preview record | `9289649f3a259bfcb588ce0da63fd0e80d60efc59cfed0ca8ee0a8f8bcaa1f04` |
| Verification list | `a1b1c539fa23b77d2b0f3252da0c609d88cf7777a8c96e7e54a9dd7262f0cba4` |

## Next playable check

[R501](../REQUESTS.md#L1038) follows [R410: repeated grips with a still wrist](../REQUESTS.md#L554). The [Storage wheel](lead-916-918-wheel-transfer.md) and [Antiquities key](lead-1015-key.md) have their own corrections. Check the other controls together, starting with [the crouched approach to the tap](lead-995-stall.md#a-shorter-reach-at-the-sink). Compare an ordinary turn with a held, unturned grip and repeated grips of equal total duration. Track wrist rotation, grip state, command, part motion and the actual repair event separately. Establish the movement the real room requires before testing the Workshop dial and the Gallery latch. Keep normal release, controller loss, E progress, renewed motion and the next fault as controls.

MEASURED from the [archived crouched visit](lead-995-stall.md#reproduction-record), not a new playthrough: use seed 32, right flashlight, left grip. The first 551 input rows lead through contact at step 22,450 with an open hand. The next 23 held samples show **one** grip. The table separates controller rotation from the angle at which the game drew the part. In particular, a drawn handle at −90° is not evidence that the wrist turned 90°.

| Previous visit | Body step | World grip target (m, x / y / z) | Wrist turn | Handle in the room |
| --- | --- | --- | --- | --- |
| Grip closes | 22,451 | 37.960 / 0.839 / 35.225 | 0° | 0° |
| One second later | 22,511 | 37.941 / 0.839 / 35.269 | 45° | −47.143° |
| First observation fixed | 22,561 | 37.900 / 0.839 / 35.285 | 82.5° | −90° |

For exact positions and rotations use `out/work/stall377-low/visit.json.gz` (SHA-256 `234e899f3854446a69f3364995257d49a20f7ac74975eb3c7376781486ff4b21`). From the decompressed document take `rows.map(({n,label,head,left,right})=>({n,label,head,left,right}))`. SHA-256 of the UTF-8 JSON.stringify result with no newline: `03b3c9c5c9b6a6538b0c08a757bb85978a0c0d7658c59631997f5c5dbb801051`. For just `slice(0,551)`: `b8751822beeebd12d4d44a68655ec775dd80903862779ed954f59e447a27e0bf`. Recheck on the current game before using the old result. The rule and room data match, but both the hand logic and the body changed since that visit.

The [room records](../../data/rooms.json) specify a tap about Y (0° to −90°), a reset then a dial about Z (−90° to 0°), and a window leaf then a latch about Z (−75° to 0°). The [fallback window](../../src/xr/numbers.js) slides instead. Require the actual moving part in each test. Retain the [previous short-latch delays](lead-855-repair-follow.md) as controls against making the real turn harder.

MEASURED in a static check, not a new repair: `398ownership` verified the six GLBs for the breaker, tap, reset, dial, window leaf and latch against the [prop list](../../data/props.json) and checked the parts assigned by [ownThings](../../src/game/own.js). [The drawing code](../../src/game/things.js) gives the last moving part one fewer interval than the number of quarter seconds the rules count. The end of the visible turn is not a repair event.

| Final part | Drawn work range (s) | Turn | Drawn intervals | Full counts |
| --- | --- | --- | --- | --- |
| J12 tap | 0 to 1.75 | 90° | 7 | 8 |
| J3 dial after reset | 3 to 4.75 | 90° | 7 | 8 |
| J8 latch after leaf | 2 to 2.75 | 75° | 3 | 4 |

The [VR grip code](../../src/xr/fix.js) carries unpaid motion only on J7. Its `knob.count` accounts for the shorter drawing range of a final part when there is more than one part. It returns the ordinary count for a single part like J12. Do not just add the other job codes to `CARRY`. In particular, [the J7 test loader](../../tools/lib/egress-controls.mjs) only assigns Antiquities, so a replay with it alone cannot establish how the real tap, dial or latch behaves. Check the actual parts and the last counted step with and without a fresh grip.

UNKNOWN: physical Quest performance, what a person sees in the headset, the current privately hosted revision and the finish date. [QA 14, QA 16 and QA 17](../09-QA-GAUNTLET.md) remain open. No game freeze, public game release, quality restart or film review.
