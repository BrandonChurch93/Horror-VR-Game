# Reading the tablet behind the sheets

Dec 24, 2026, 5:00:57 AM MT. Lead 1125. Rough Phase 5. [R660](../REQUESTS.md#L1313), night 1180. [Replay from the title](../../FLOWS.md#read-the-outage-in-hiding-and-reach-the-office-locker).

MEASURED in emulated WebXR: The clock and Security office alert now show in both eyes inside the Storage sheets. At the office locker, 199 mm left the guard outside. A 201 mm pull got the guard inside through the next alarm. The recorder is the second repair. The guard is still in hiding with the third job open at the end of this recording. This is a game change on build, not a deployment, a hardware test or a finished night.

## Pictures

MEASURED: nine moving stereo pairs on one managed card, 640 × 640 per eye. Read each sheet down. The captions sit outside the game image. No crop, exposure change, comparison layer or replacement camera. The Statue is a stand-in.

- [1330, finding the recorder](../../deliver/Horror%20VR%20Game%20-%201330%20-%20Tablet%20clock%20and%20repair%20location%20inside%20the%20Storage%20sheets%20before%20and%20after%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 17821, 17821, 17913. The first two pairs are the same pose in two builds. The last pair is the new build after lowering the tablet and taking the left grip.
- [1331, remaining outside](../../deliver/Horror%20VR%20Game%20-%201331%20-%20View%20at%20the%20locker%20after%20a%20short%20pull%20and%20a%20Statue%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 22279, 26656 + 6, 26656 + 42. The first row is the short pull. The other two show what the player got at the locker, not a camera placed to face the Statue. Catch ages are added to the frozen game step.
- [1332, inside the locker](../../deliver/Horror%20VR%20Game%20-%201332%20-%20Longer%20locker%20pull%2C%20patrol%20and%20Antiquities%20alert%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 22279, 26835, 32221. The extra 2 mm, the view through the opening during the patrol and a return to Camera 2 after the alarm.

The [sheet recipe](../../tools/lib/glass-stills.mjs) checks the recorded build and live draw for each pair. All three JPGs were inspected in full. Existing [Preview 06](lead-991-night.md#preview-06) is from another night, silent with flashes at 13–14.5 s.

## The clock and the location

MEASURED: the [previous fault](lead-1124-relay.md#the-missing-location) came from the order of the draws. The shell covered the two lines even if the exit text was removed. The camera itself was meant to be out. The missing location was not.

The only game file changed is [the VR hand view](../../src/xr/hands.js). While the visible tablet is inside the Storage sheets, put its existing case, surfaces and outage card into the transparent pass with blending off, in that order. The shell at 997 still masks the room. The tablet follows at 997.25, 997.5 and 997.75, ahead of the exit grip at 998, fade at 999 and writing at 1000 in draw order. A low wrist raises the tablet centre to at least the existing 0.02 m floor before the two-eye fit. Restore each original order, transparency and blend setting when the tablet leaves this state or on reset. The game does not move the head, change the grip or draw a second tablet.

The [two-build replay](../../tools/lib/glass-check.mjs) starts at the title each time. The valve is fixed at 125.25 s. Match the first 404 controller packets through 9436, wait inside H4 for the Statue to wake at 270 s and the camera failure at 280.5 s. In the full recorder comparison, 43 of 45 sampled pairs matched exactly. The only changed views were the rising tablet at 17761 and the settled tablet at 17821. The separate motion run changed 13 of 16, only while the slab was up. The button releases at 17822. The slab remains through 17837 and is gone at 17838. The earlier and later draws, the draws without the tablet, all hand inputs, player and actor histories, rules and shutter records matched between the two versions.

In the original recording the renderer omitted the text strip at 17834 and 17837. Its upper edge was already below both eyes. Counting draw calls alone would not establish what the player saw.

At 17821, [count the actual pixels](../../tools/lib/glass-eyes.mjs) inside each row. The count requires a colour change when the tablet is removed and at least one channel of 128 or higher. This measures visible signal, not reading comfort. The first row also contains the camera name. Counts are left / right.

| Test at 2:28 AM | Previous build | R660 |
| --- | ---: | ---: |
| Clock and Lobby camera row | 0 / 0 | 307 / 325 |
| Broken: Cameras (Security office) | 0 / 0 | 370 / 400 |
| Camera selectors with signal | 9 / 9 | 9 / 9 |

During the lift and drop the tablet passes behind the exit instruction. At 17761, 17762, 17764, 17822, 17823 and 17825 one left-eye and two right-eye edge samples merged into the tablet background. At 17767 it was one in each. Without the tablet those samples are RGB (1, 1, 1) or (1, 1, 0) on black. With it, the colour is (2, 6, 14) with or without the writing. Both readers check the positions and colours. All 733 / 731 bright prompt samples stayed bright and distinct at every measured pose. The handle lost no samples.

The outage card still reads “No picture. The camera server is down.” The handle contributed 9,130 / 9,231 pixels, the exit prompt 1,986 / 1,964. Neither lost pixels to the settled tablet. No prompt pixels fell outside either eye there. The left grip took the edge at 17913. Both eyes were black at 17926, 17940, 17955 and 17970, then the guard was free at 17971. The change did not remove the normal exit blackout.

The [earlier alternatives](lead-1124-relay.md#the-two-approaches) are separate title starts. The sprint still led to a Listener catch at 160.5 s. Knocking the trolley still led to a catch at 343.25 s. The quieter crossing reached the office recorder. A 5 mm press did not count. The 8 mm hold cleared J11 at 358.25 s and restored the Lobby and Great Hall feeds. The full path through 21722 was the same 721 packets on both builds. The [hearing check](../../tools/lib/relay-hearing.mjs) compared the old and new full paths and retained the original eight controls. This is a check of game events, not a sound mix.

## Two millimetres at the locker

MEASURED: the [two pull recordings](../../tools/lib/relay-cover.mjs) continue the same night after Restart. Back away, turn, cross the office by stick, face the middle locker and follow the opening handle with the left glove. The first 753 samples match. At 22278 both pulls are 199 mm. At 22279 one keeps that length, the other reaches 201 mm. Both let go at 22282. There is no injected hide request.

| Action | 199 mm | 201 mm |
| --- | --- | --- |
| Grip pulses at 22279 | 4 | 5 |
| At 22291 | Outside | Entering |
| At 22365 | No hide event | H22 hide event |
| At 444.25 s | Statue catch | Still hidden |
| Last recorded state | Loss after two repairs | Hidden at 538 s, J7 open |

The threshold in the existing controller settings is 200 mm. The guard who stayed outside drew the Statue into a hunt at 442.5 s. The guard inside stayed hidden through the Lamplighter waking at 510 s and the display case opening at 517 s. Neither pull changed the night rules.

## What the player could see

MEASURED: compare each held frame with an otherwise identical draw without the Statue. Count pixels with more than three levels of change in the arithmetic mean of RGB. Use the moving image in the pictures. The [per-eye test](../../tools/lib/stall-xr-pixels.mjs) also counts how many changed pixels fall on the projected head. That projection alone proves nothing about visibility.

| Sample | Strong changes, left / right |
| --- | ---: |
| Contact, step 26656 | 0 / 0 |
| Catch age 6 | 156 / 0 |
| Catch age 22 | 213 / 148 |
| Catch age 22, inside projected head | 212 / 148 |
| Catch age 42 | 216,553 / 216,949 |
| From H22 during patrol, step 26835 | 17,677 / 17,663 |

There is no Statue signal in either eye at contact. At 0.1 s the light shows the door, with a small change in the left eye only. At age 22 both eyes register some change, but the light is off and the live view looks almost black. The lunge is at 0.354 there, not at full reach. By 0.7 s it is at 0.8. A pale, featureless shape fills much of both eyes. This is not a readable face or a usable trailer catch. Age 85 is the black cut. Do not turn the player's view to conceal the problem.

The view from cover at 26835 is different: a dark, moving silhouette crosses the bright desk panel. The upper part is hard to separate from the dark wall. At 31021 there are still projected head pixels but no Statue contribution in either eye. Projection alone does not show whether the player could see the Statue.

MEASURED at 32221: the tablet data is “4:28 AM    Camera 2 of 9: Great Hall” and “Broken: Open case (Antiquities)”. The same bright-pixel tests give 207 / 224 for the first row and 222 / 227 for the second. The alarm appears in both eyes. It is small, below the picture and above the exit instruction. The shutter logged the two new exposures at 32161 and 32221. The camera picture and the fault are different things. J7 is not repaired. UNKNOWN: recognition of the creature or the words, comfort and frame rate on a physical Quest.

## Cloud check

MEASURED: one [managed T4](../../tools/cloud/glance_probe.py), application ap-3ryaqyc5Y3RgY0OhPHVVNn, call fc-01MAKXKZ3JYYF2P96V75RFKV6E. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). Hardware readback and a stereo probe of the repaired valve preceded the longer visits. No reported graphics errors. The launcher timed out waiting for final log lines, not for submission. The [result reader](../../tools/cloud/glance_result.py) retrieved the original call without resubmitting. Stop confirmed. Preserve volume horror-vr-glass-507, receipt /da3dbcd4b1168befa57a5d65c0e06099e1c55837/receipt.json and the paths it lists.

At 4:50:37–4:50:39 AM MT a separate progress read returned “Could not read managed GPU file: credential resolution denied (404)”. No retry. This is the [same read refusal already sent to Partner](lead-941-probe.md#why-there-is-no-rate). The original call's own return, not a progress read, supplies the files checked here.

The 13 visits used 7,778 packets, 228,602 game steps, 15,249 callbacks, 204 sampled stereo poses, 956 frame records including 498 copies and 87 shutter exposures. Totals across visits are not the length or frame rate of one night. There were 4 moving versus held differences. All restored comparison draws matched. The [independent reader](../../tools/lib/relay-guards.mjs) checked 458 image files, 43 tablet poses, 30 handle pairs, 29 Listener comparisons, 40 Statue comparisons and 13 black pairs. It rejected 16 deliberate changes.

Four software replays checked the input paths and rules, not pixel agreement across renderers. The first locker comparison failed its restoration check when a feed refreshed between redraws. Keeping the 32161 sample before the 32221 comparison fixed the test without loosening the equality check. Five film frames matched in forward, reverse and new-page order. The 339 hand checks and 18 board checks passed. So did the desktop, capture, autoplay and office startup checks. These are not a complete QA run or a final film render.

| Record | Commit, tree or SHA-256 |
| --- | --- |
| Previous records | 06b67e06694d485ce1b3969bb0482610b5706e64 |
| Previous game | a5f56aa1f0fb20e343b3d86032b6e30066597c2d |
| VR owner | e3cbda847775fa8b09bf4704d00f24a127ae0b49 |
| Installed game | da3dbcd4b1168befa57a5d65c0e06099e1c55837 |
| Game tree | 4dcb59a4fb464e720d9f69607cb780dcdadbed63 |
| Package | ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca |
| Stage | fb9bdff0807e3de0945c9385e4f5bb4fe0779c148afc60e26d9b0611922fda6e |
| Programs | d5369e93e28c466177b99e8e66f1ae359720112299dae059562389e0c8a19074 |
| First three software visits | 816c3e371cd3fa9515bc43a24af905c19c170869f7df40a9740d7f0da5b3ef02 |
| Software locker | e6bf56ab7daf58d80959188bdfaaabba92bf67743ecd2e199eb89480c2bda87d |
| Card readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | d93684f14e5c359d89120ff216653cf6226cec76c362e5262ddf57d2b961a183 |
| Visits | b74410ce484ae863491c1a5987721d8fa376ea62c5ae05d0a2ad8ec727fa09f6 |
| Gameplay comparisons | 1434e1f079a64f505ae0131443b6aa37896dc53a4b63bbb22380f2d407925bee |
| Hearing | 053ad1d45e0854ea5651e1917d70e4a924900424e774f85455c424e53ce1008c |
| Pixel checks | 20f49cb80b1a501f1a5ac4448e59ce5568ac1d85d36707c6fee18bcfe929f47f |
| Independent measurements | fe82c6167b759c3ad6eb96578886d87adfd0cf3af127b07f0f7d76289e1231af |
| Rejections | 597f4ec0b4c276bc0f1fc34902f7e5163f4c21b9a0dcce55a10204b16ca94afd |
| Pictures | 12c8a366eeedf858532cf5835f004ad0de910bf7592ae0d2250ec39f5712b702 |

## Keeping the recordings

MEASURED: 471 returned files with 238 distinct contents and 87,346,834 logical bytes. Of the unique contents, 95 images matched earlier files byte for byte. The receiver calculated 26,660,864 bytes for the remaining contents rounded to filesystem blocks. Rechecked each path and digest, not just the first of each set.

Preserve the [previous holds](lead-1124-relay.md#keeping-the-recordings). Only identical retired scratch files with every link accounted for were combined. The catalogue covers 639 groups, 14,091 paths and 62,316 KiB of duplicate allocation. It verified 787 earlier seal matches. Keep out/work/retired507.json.gz (7e8e337b08976a8b44c3670b6b61b14d25f2eecad056787b85564cd36a0ff1fe) and retired507.mjs. Restore independent copies with the restore operation and the recorded hash, then check with restored before changing any of them. Never write to a shared inode. Use the matching commit to replay older QA.

## Next playable step

R661: continue night 1180 from the office locker toward the open case in Antiquities. Repeat the successful title start through 32282 with the same 937 controller samples. Check the alert, the Statue and both eyes before leaving. Push out by hand, then compare a run and a quieter crossing by stick. Keep any failed exit or catch, including the last turn before it. If the guard gets there, swing the case shut, turn the key with the wrist and check the tablet before moving on. Check the night clock, pursuit, physical grip, exposure and both eyes on the managed GPU. Keep the 199 mm failure and the 201 mm escape as controls. Do not call hiding a win, an alert a repair, a projected head a visible face or a rules trace a rendered night. No forced look, teleport, steering assist, saved state, injected events, actor placement, retiming or tuning.
