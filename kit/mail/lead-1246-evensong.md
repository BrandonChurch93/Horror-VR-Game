# The last sprint from the office locker

Horror VR Game · R781 · Dec 27, 12:39:50 PM MT · Security office and Lobby

MEASURED: Moving the sprint click from step 43080 to 43081 delayed the Listener’s hunt by a quarter second. The earlier click got the guard caught at 5:59 AM. The later click let the guard survive to 6 AM with all three faults fixed. Both gloves gave the same result. The player can also survive by staying in the locker. This is a replay of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) with simulated Touch inputs. Nothing on the live page was updated.

## One click, two endings

MEASURED: on seed 19, repair the Workshop climate controls, the Armour hall motion sensor and the office recorder. Throw the mugs into the Lobby as in the [long throw](lead-1242-clink.md). Pull the middle locker open and get inside. Let the Listener search. The next move is the same in both runs: push out with a grip, sneak diagonally and increase stick tilt while heading for the front doors.

The push registered at 150 mm on step 42934. At 149 mm on 42933 the door still held. The guard was free on 42991 and the fade fully cleared on 43008. Both controller recordings kept the same head pose, hand motion, stick axes and change of course. The only differing control was the one-step left stick click. Both runs crossed the office threshold at 43132, then changed travel direction at 43133.

| MEASURED on seed 19 | Earlier click | Later click |
| --- | ---: | ---: |
| Sprint click, body step | 43080 | 43081 |
| Listener heard guard at rule 43080 | Yes | No |
| First body step back in hunt | 43081 | 43096 |
| Movement steps out of cover | 150 | 195 |
| Ground covered | 5.60 m | 8.55 m |
| Report | Caught at 5:59 AM | Survived to 6 AM |

MEASURED: movement runs at 60 simulation steps per second. The Listener checks every 15 steps. On 43081 both guards were running, but only one had been heard at the previous check. On 43095 the Listener heard both. A one-step difference in the click therefore changed the start of the hunt by 15 steps. This is one reproducible boundary on this route, not a general recommendation to wait one frame or a measure of Quest latency.

The loss came on rule 43140. The guard and Listener were 0.757436 m apart in the rule calculation, inside the 0.8 m touch distance. At the first displayed catch pose the rig roots were 1.916099 m apart. That second number describes the interpolated picture, not the contact rule. Both reports led back to the title and the same fresh Night 2.

The winning run still had 0.521101 m to go to the intended stopping point at (30, 38.5). Dawn, not reaching the doorway, ended play. Two other sprints came within 5 cm of that spot but ended in catches on the final rule. Those losses and the win all stopped at body step 43186. Read the report rather than classifying a run by its last step.

## Pictures

MEASURED: these are paired 640 × 640 eye views from 15 sampled moments. The three 1280 × 2100 JPGs show nine of those moments. Blue marks the Listener stand-in in the depth view, not an effect applied during play. The head was not visible in either sampled eye as the earlier run crossed into the Lobby. It was visible in both eyes 0.4 s and 1 s into the catch. Recognition under game lighting is UNKNOWN.

- [1732: Pushing out of the locker](../../deliver/Horror%20VR%20Game%20-%201732%20-%20Pushing%20out%20of%20the%20office%20locker%20and%20starting%20the%20sprint%20in%20stereo%20depth%20-%201280x2100.jpg). The grip one millimetre short, the first clear view and the start of the hunt.
- [1733: The earlier sprint](../../deliver/Horror%20VR%20Game%20-%201733%20-%20Early%20sprint%20click%20and%20the%20Listener%20catch%20in%20the%20Lobby%20in%20stereo%20depth%20-%201280x2100.jpg). The doorway, then the Listener at two points in the lunge.
- [1734: The later sprint](../../deliver/Horror%20VR%20Game%20-%201734%20-%20Sprinting%20one%20step%20later%20and%20the%20chain%20falling%20at%20dawn%20in%20stereo%20depth%20-%201280x2100.jpg). The last free step, then the falling chain at 1.75 s and the partly buried lock at 3 s. The lower two rows are fourfold crops of the same eyes.

MEASURED: the visible lock samples fell from 202 per eye to 102 per eye. The earlier [floor test](lead-1240-keel.md#what-changed) measured the installed lock extending 100.36 mm below the floor. That measurement comes from the corners, not from the sample counts. The correction was a trial only. It still needs a lit comparison.

## Other routes

MEASURED: an open hand, a short push and no push all left the guard inside until dawn. Pushing during the earlier search resulted in a 5:57 AM catch with either glove. Sneaking on that same early exit also failed. Waiting for the patrol turn, then sprinting, resulted in a 5:59 AM catch. Two quieter direct routes survived. These are chosen controls, not a win-rate estimate.

An initial comparison also moved the turn by one step. It cannot isolate the button change. The [matched pair](../../tools/lib/evensong-pair.mjs) compares every input through dawn, including the unused tail of the earlier loss. Both runs keep the 89-step low-tilt schedule. There is no enemy steering, teleport or forced look.

## Game-only packages

MEASURED: the [inventory](../../tools/lib/playtest-inventory.mjs) found 132 files and 99 compressed assets in the saved local copy. All 128 game and cover payloads matched their stamped revision, 351966c327fef760e57dac79214752362a14ee46. Against ab30047a012fa654661d5084928ac4ddff3e5e6d, 29 paths in the compared inputs differed. Storage geometry, air and lighting were older. The missing prop files were gauntlet, mugs, broken mugs, rack and shield. This does not establish what the host serves today.

The [in-memory build](../../tools/lib/playtest-stage.mjs) produced 129 tracked public files and six generated files. It checked all 14 room entries and 40 prop entries. The preview-format rehearsal used the pinned [packaging recipe](../../tools/lib/private-preview.mjs), drag controls, tab-only preferences and loading still 435. It neither ran the directory-clearing writer nor used the existing output directory.

| MEASURED · local HTTP only | Game | Compressed preview |
| --- | ---: | ---: |
| Files per mount | 135 | 137 |
| Root and encoded portfolio subfolder | Both passed | Both passed |
| Missing or outdated game payloads | 0 | 0 |

MEASURED: the normal game totalled 69,272,536 bytes. In the preview format the 104 packed entries expanded to 58,805,470 bytes. The Web API decompression path in Node reconstructed all 104 from the served manifest on both local mounts. Every byte matched the normal game. The inventory rejected a missing mugs pack, the broken mugs substituted for the intact ones and an unrelated picture substituted for the loading still. The saved directory still matched its original fingerprint after the test.

The first inventory check incorrectly expected the binary data URLs to include the directory of the importing module. The corrected check resolves the relative names within that directory. Both the original stamp and the current comparison were repeated. The checker reads the manifest as JSON, never executing a saved page. The fingerprint covers the actual bytes, not a browser launch.

UNKNOWN: current hosted bytes, signed-out HTTPS, headset comfort, frame rate and the look under the museum lights. The [earlier access check](lead-1035-window.md#quest-playtest) returned HTTP 403 before the game loaded. That result is historical. The local tests do not change Phase 2 step 17. No public address chosen, private link included in this repo or new publication.

## Repeat the test

Run from a clean committed game with its installed dependencies. Build both local package formats in memory. The optional old-directory comparison needs the retained private preview and is not necessary to rebuild the game. The output names may change when a later commit changes the embedded revision.

```sh
node tools/lib/playtest-stage.mjs --packed
node tools/lib/playtest-inventory.mjs out/work/play-preview HEAD
node tools/lib/evensong-pair.mjs inputs
node tools/lib/evensong-pair.mjs left
node tools/lib/evensong-pair.mjs right
node tools/lib/evensong-run.mjs left stay short open
node tools/lib/evensong-run.mjs left search quiet patrol
node tools/lib/evensong-run.mjs right search
node tools/lib/evensong-run.mjs left soft firm break last
node tools/lib/evensong-plates.mjs labels
node tools/lib/evensong-plates.mjs write out/work/evensong-new
node tools/lib/evensong-plates.mjs read out/work/evensong-new
```

MEASURED: the [input tape](../../tools/lib/evensong-input.mjs), [night replay](../../tools/lib/evensong-run.mjs) and [two-eye check](../../tools/lib/evensong-plates.mjs) run without a headset. Use a new empty destination. See [the manual sequence](../../FLOWS.md#running-for-the-front-doors-after-the-mug-throw).

- Input pairs 3365fd2a187f7f22e75c477ba5bdf84300a856b0c2d142335ca3fb2f292c048e. Left 704a09ddc3cfe6e1935fefd81766203bc684dbc449bc6a3c2b946a286877435e. Right 764b6383d5209e771761a52e4c2304fbc3352bba3ad77dcf4bae2997f6201b86. Control runs 2921a533144c71b7fb8377fedca596493ed8bc78bcdcec96cce2aa92f13ac520. Night 2 a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8.
- Picture evidence fbd976fd857232bf606e7bf7841c97eb71210905550826e276b472464a38c211. Eye records abcf1aea9ea3272a5db96815be9cb52237e8f98d2aef0dbfc0e81ec1b8410ae5. Illustrated rows 2beb282b08677904d852514751437f8da62710a5e280550d72eb7e994d02b01b. Record 919783eee072134e3e5c6936977374510b26cf0cfd9275d2c6391fc6a0058dee. Combined check 7ed655a0ae152e69f53c40bd10aad637fd14117fc065a1d985c5ceb9e3a85388.
- Local preview 4007b9c295ee493dbe0953583598b8f18252d901a0a5d1dd7c1a7d636df1a10a. Production manifest 472abefd4dfd42fbf43f869d8097f27cd56570f36ef40b4940b1a8a1546814a0. Fresh preview 2826b98446c3ba6884f5990c7cacd1b37d2927fef4c069737ec9737538c85592. Unpacked bytes by name 22cae41b1837f78dcc6f19d92098e9a4efa31dd9abefc3d4af6108238a0d4d9d. Individual JPG hashes are in [Latest pictures](../PROGRESS.md#latest-pictures).

## The next run

R782: check approvals, remote, locks, free space and receipts. Keep the reserve, history, links and originals intact. Keep Phase 2 step 17 open until the authorised game-only HTTPS address works signed out. Never publish from this wake. Prioritise the lit sarcophagus comparison with both grips and lid paths if there is headroom. Otherwise make a playable look back during the office escape on seed 19. Use only the player’s own turn input and compensate with the movement stick. Compare the actual path, hearing, Listener in each eye and report with R781, including the losing route. No automatic camera turn, enemy adjustment or x-ray view. Do not repeat the stationary locker or throw tests on their own.
