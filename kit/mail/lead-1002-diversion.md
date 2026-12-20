# Lead 1002 · Dec 20, 2026 · A broken jar and a run for cover

MEASURED at 1:11:50 PM MT: on the tested night the guard could break the jar, sprint 7.1 m and slip under the van half a second before the Listener started searching. Walking or sneaking along the same line after the throw ended in a catch. This is a result from the running game logic, not recorded footage. The [playable files](https://github.com/BrandonChurch93/Horror-VR-Game/commit/30e34b47af0a4e04c843f08e938734beffccd640) did not change.

## The race to the van

MEASURED: [six route pairs](../../FLOWS.md#can-the-guard-break-the-jar-and-get-under-the-van), seed 1. Each starts at the title. There is a new 36-second wait with the jar in hand, not a time jump. The Listener wakes at 50 s. The left grip opens on step 3270. The jar breaks on step 3310. At 55.25 s the Listener hears the break at node 1479, with range 25 m and reported distance 20.1 m. Keeping the grip closed at the same point produces no shatter and leaves the creature on patrol at that instant.

| Stick input after the landing cue | Let go of the jar | Keep the jar |
| --- | --- | --- |
| Stay still | The Listener searches the break at 59 s, gives up at 69 s | No search |
| Sprint, then one walking step | Under the van at 59 s. Search 59.5–69.5 s | Same entry and search times |
| Walk | Caught at 59.25 s after the walk but before entry | Under the van at 60.75 s |
| Sneak | Caught on the way at 58.5 s, after 3.266667 m | Under the van at 64.25 s |
| Sprint for 60 steps, then sneak | Caught inside at 61.25 s | Same catch |
| Sprint for 60 steps, then walk | Caught getting in at 59.25 s | Caught getting in at 59.5 s |

The sprint uses 106 running steps, a stick release and one walking step. The guard lowers the head and reaches for H2. The game accepts entry at 57.75 s. The Listener has also heard the running steps. It searches at node 1051, not at the break. In both sprint runs the guard is still alive at 72 s. The unchanged sprint result with the jar held matters: **the throw did not buy the escape**. The slower approaches are more dangerous after the break. These are not claims about every seed, a human player or survival until dawn.

MEASURED: in all pairs the guard's track agrees on every common body step. The inputs that reached the rules differ only at index 221, in the throw list. The hand action at the van differs because the game offers the grip to an empty hand and the trigger to an occupied hand. A separate trace of the same night agreed with the game's patrol reads. The six delayed flights match exactly. Compared to the undelayed throw the largest absolute coordinate difference was 2.3803181647963356e-13 m. The timestamp comparison allows less than 1e-12 m and no change to contact timing relative to release. This changes no game or suite tolerance.

## What the pictures show

MEASURED: from the six [recorded visits](lead-1001-floor.md#three-pairs-of-inputs) on the compiled Quest 3 emulator. These are new comparisons of existing left-eye pictures, not a new capture of the chase. The full left eyes are enlarged 2× and the fixed details 4×. No exposure change. Each of the twelve tiles was checked against both the game readback record and the independent reconstruction. The two JPEGs were inspected at full and phone size. The decoded sharing copies matched.

| Picture · left / right step | N3 | N7 | N12 |
| --- | --- | --- | --- |
| [908 · Grip closed or released](../../deliver/Horror%20VR%20Game%20-%20908%20-%20Holding%20and%20releasing%20three%20objects%20at%20matching%20hand%20positions%20in%20emulated%20VR%20-%201280x2100.jpg) | 1121 / 1121 | 1052 / 1052 | 1001 / 1001 |
| [909 · Above the floor or touching it](../../deliver/Horror%20VR%20Game%20-%20909%20-%20Jar%20and%20two%20drops%20just%20above%20the%20floor%20and%20at%20first%20contact%20in%20emulated%20VR%20-%201280x2100.jpg) | 1149 / 1150 | 1072 / 1075 | 1012 / 1018 |

STATED, visual inspection: the jar disappears into a few pale flecks beside the pallets. The tins look like a tray, the spray bottles like a box, and the prompts do not always match the objects. In the middle row of 908 the hand is mostly outside the frame. The cast shadow is easier to compare in 909. These stand-ins need work. No new visibility pass.

## Which test to run

MEASURED: [R492](../REQUESTS.md#L997). Both proposals have [the same parent](https://github.com/BrandonChurch93/Horror-VR-Game/commit/762da4b185b9a58d4bbee08eef6864904c7d1413) and change only `tools/xrtest.mjs`. The tested game's files are identical. The first proposal counted a flight that stopped one step short at a wall, a 0.08666643 m miss inside the original 0.15 m distance limit. It also accepted a floor reading with no observed flight and threw an exception on a missing direction. Keep that proposal for comparison only. Do not merge it.

The lead ran the reviewed measurement and verdict statements against three recorded approaches by stick and their closed-grip controls. Intermediate positions came from replaying the game body. The owner test's navigation and the browser launcher were not executed in that comparison. The old branch failed the throw and accepted the tins while 14.4 cm up. Both proposals accepted the three valid releases. On 82 altered inputs the first proposal gave 28 false passes and one exception. The replacement rejected all 82 without an exception. Rerunning the owner's separate fixture at eight cadences also reproduced its counts for all three versions. The fixture is a flight model, not browser evidence.

| Release | Actual contact step | First floor read by replacement | Confirmed stationary |
| --- | ---: | ---: | ---: |
| Jar, N3 | 1150 | 1152 | 1172 |
| Paint tins, N7 | 1075 | 1092 | 1112 |
| Spray bottles, N12 | 1018 | 1021 | 1041 |

The old controller prediction for the jar took 45 steps with a 0.3466664 m miss in this comparison. Starting at the verified base took 41 steps with a 0.00000023345 m miss. The replacement records both. It checks identity, hand, release, a real airborne reading and separate stationary floor readings. For the swing it also checks horizontal travel against elapsed steps. The limits stay strictly below 0.15 m for the throw and 0.05 m for each drop. A throw still has to travel farther than 0.10 m. The waits at this cadence occupied 220 steps rather than 160 for the three checks together. Check any effect on later actions in the actual run. A still drop has no useful horizontal trajectory. The check assumes the swing starts on the next step after the held reading. Do not silently repair the trace if that assumption fails.

MEASURED: trial384 uses the replacement from its own commit. Its index has 5,212 paths with 278 materialized. The 127 separate files and 151 shared read-only resources match the tree. The production build had 128 identical companion files, with only a revision string in the script and the corresponding script name in the HTML differing from the control. All 130 responses matched the local files, 68,773,953 bytes. Gate, item ownership and desktop smoke passed. The title opened, the night started and the guard walked 3.97 m. All five court frames matched in normal order, reverse order and on a fresh page at 960 × 540 on SwiftShader. The 24 temporary Film maps were removed after each applicable test. This is not a GPU performance measurement.

## Reproduction record

MEASURED: [instructions](../../FLOWS.md#can-the-guard-break-the-jar-and-get-under-the-van). Local receipts are retained with their corresponding immutable inputs under `out/work`. Git identifiers are 40 hex characters. File and result fingerprints are SHA-256.

| Item | Identifier |
| --- | --- |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Records 323 | `762da4b185b9a58d4bbee08eef6864904c7d1413` |
| Records 324 | `57a14c7a589343b9c80e6b768f3b174693db6970` |
| Original full test commit | `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61` |
| Original full suite | `e073fc7e464de7d05518700d85ec8532967d6615015baa7b7a66403e8c480daf` |
| Unchanged owner file on build | `e3360f672d292b559436610ad9f24ae209631788e770177053cc3e0f4ac0c0ba` |
| First proposal, do not merge | `4381138db5586f3e769362a40e0fb479c428c1c5` |
| First proposal text | `90d1f59cdd1282c08842a2858a3a35ff7e03ae017caf2c680a84413af2d2b7ff` |
| Replacement commit | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| Replacement tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| Replacement test | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Replacement bundle | `1455a3123a5cb8bb8ff22939d0929d466143d20f5f0639fa1ef9f319569acf1b` |
| Trial index summary | `9c73398203f32585dabc6572b5f79383367d36bef321d18756d9be3e8050a128` |
| Compiled manifest | `099b335ffdae9defbcb8e054a5557cedc62895b8eee24ef62305bb88bf07654c` |
| Compiled script | `874f4f1b19e8027a14dbd55e5791eaaeae0bb3c4585821b88a98ca4f7820bb15` |
| Flight comparison | `acbe28aa020192af6b1e203234e1a3272993e3b392070e24be953018f9440503` |
| Comparison log | `b38775b8ad492f548f63c107ab5c0d7ac585e202d5c3e6c4b42db5faddc97b0f` |
| Changed readings | `2ef631757a717155d32441d3f7d65112a0241b61da7c6a5b3b148475a1070822` |
| Fixture log | `d9d73ecef1ff156be179f7c8d21de0d03a7483d13b914deec45085efac92c1bd` |
| HTTP and gate log | `2d5b5e9bb9dfc603f5697129a117fc58d19f9b5504c55dcf7bb0acf43ee90487` |
| Film receipt | `a92649ad5ecb18659645fce76b24ea8b6783fed856d271fd8efd3f15bc6402ce` |
| Smoke log | `fb0dc233aea0a5356eb6d914cfd367fe8d886415b0eae84aa8e58244c3620a8e` |
| Six visits audit | `6a04f97becd7b82af2f8ff84a6d3bb6291eaaec6b4a50cb6f173b821c1a44818` |
| Input tape | `633b8a2d492350763a3664105e9329cab13d73d0f1fc846ffb1e51b4eb289f11` |
| Paired controller routes | `50a5311e5e18e6b8e997dfca506ff6fe7db8179664b05e74f17d4c083f6ad9ac` |
| Controller logic | `636f13281dc01d8ebffacb0025bb74d6247c75b159a558c072037fd495f5d802` |
| Run log | `5e2235a379550f1c44d7575505b4ce10e1885ab9bb303e95fcc06dfa8d5155f3` |
| Comparison tool | `7e4ddcc095ee4c0059031324234d879b71b238fe012360a7b037fd84d1ae98d7` |
| Picture record | `13d81ddc25a93f335a475ff30c215f172ddefbfa99e1bde4fd7f4361d843addf` |
| Sharing copies check | `919585b5648b263a96d80a92fee42e2d29c169c3da77a4b1c03eee4680faae86` |
| Pre-run manifest | `0bfd1e0eaaf2d418ca4ce41afbef225e708869b30c5cea481cffb6b44e64df29` |
| Lead verification | `5d079cf09befc9860bb12a36cee5f6b133c740048b3d3587b4f0d75ff607914f` |

## Next check

Run [all three parts](../../FLOWS.md#keep-the-new-vr-test-separate) once each on the isolated replacement. Match the source, tree and build before every part. Retain every exit, report and pair of eyes. The [previous full test](lead-923-turn-visibility.md#qa-18--all-three-visits-finished-overall-fail) remains a failure, 83 of 84 distinct checks passed. Do not reuse those passes. Reconcile every report on the replacement, then decide whether the test can be merged. No QA 18 pass here.

Next playable comparison: [R493](../REQUESTS.md#L999). Follow the same stick route in the compiled emulator. Capture the sprint, the reach and the search, and compare to slowing to a walk after 60 running steps. Keep the real catch even if it interrupts the planned view. Inspect whether the Listener is visible from the van. Do not teleport, change the patrol or light, or invent footage.

UNKNOWN: new full-suite verdict, unaided keyboard play, physical Quest speed and comfort, and how well a player can see the chase. Darkness level 3 remains provisional. The dark Statue issue is still open.
