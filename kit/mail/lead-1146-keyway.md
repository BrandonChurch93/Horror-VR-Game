# Repairing the case without losing the camera buttons

Dec 24, 9:27:29 PM MT. R681, job 528, lead 1146. MEASURED in software Quest 3 emulation. The Antiquities key countdown now stays below the moving camera tablet on the tested VR route. Before the fix the words crossed button 1 in the right eye. They now leave all nine buttons and the camera image clear in both eyes.

## Playing the turn

Follow the [case and ending test](../../FLOWS.md#checking-the-installed-case-fix-and-both-endings). Swing the case shut with the left glove. Grip the key, tap X to raise Camera 2, then tap X again without letting go. Watch the first button in the right eye on both passes. Finish the turn, let go and check the repair list again.

MEASURED: X at 36057 raised the tablet with 1.5 s left. X at 36092 started lowering it with 0.8 s left. The last countdown read 0.3 s at 36135. The signal turned green at 36136, 602.25 seconds into the night. At 36213 the live tablet read “Nothing broken right now.” This part of the test stops in free play at 604.25 seconds. It is not either ending.

The [change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) is limited to the open case in Antiquities. The [VR view](../../src/xr/index.js) passes the current instruction and both eye transforms to the [placement code](../../src/xr/words.js). It can hold the line in the room on approach or lower it when the player looks down to work. The two [pitch thresholds](../../src/xr/numbers.js) keep a slight change of gaze from repeatedly switching positions. If there is no room in both eyes it keeps the existing fallback rather than shrinking the letters. No controller, game rule, creature, exposure or room lighting changed.

## What the two eyes show

MEASURED: The closest the instruction came to the tablet was 97.44 px at step 36107 in both eyes, against a required 12.8 px at 640 × 640 per eye. That was the last view of the lowering tablet. On the next step the tablet was out of sight, the key still in the left glove and half a second still on the clock.

MEASURED: The closest edge of the instruction was 2.00 px from the edge of either eye before the fix and 53.05 px after it. Across 15 stereo views the timer height at its centre was 15.79–15.88 px and 16.17–16.18 px, respectively. This measures projection, not reading comfort.

MEASURED: The old text crossed button 1 in the right eye only. It changed 46 samples on the way up at 36061 and 64 on the way down at 36092. It also changed 3 samples of the Camera 2 image in the left eye and 665 in the right, and hid 4,898 and 5,132 samples of the door respectively. All three counts fell to zero in both eyes. The repair row was clear in both versions. These counts add up the sampled views, not distinct pixels on a headset.

MEASURED: The tablet itself still hides the large red warning in both eyes at 36058, 36061, 36092, 36093. The small signal remains visible. The tablet also obscures some of the door, key and left glove. These losses are the same with and without the new placement. Neither version puts the Statue in view while the guard holds the key. This test cannot tell us whether the text would obscure a visible pursuer.

MEASURED: The [paired test](../../tools/lib/clearance-check.mjs) compared the same 1,235 inputs, 2,418 rule updates, 19 stereo samples and 298 image layers in each version. The instruction position differed in 61 input packets. It held one position in the room across the 25 packets of the key turn. Removing the instruction gave matching images. Restoring it reproduced the held frame. No change to a moving frame fell outside the old and new instruction areas. Four later samples matched exactly. Eight deliberate errors were rejected.

Values are left / right. Gap measures the distance in pixels below the tablet, including its thickness. The overlap columns count samples common to the instruction and any part of the tablet, including its frame. The last column counts all changed samples of the moving view, including the new location of the words.

| Step | New gap | Old overlap | New overlap | Changed samples |
| ---: | ---: | ---: | ---: | ---: |
| 36057 | 122.86 / 122.86 | 0 / 0 | 0 / 0 | 11,469 / 11,613 |
| 36058 | 144.41 / 144.41 | 0 / 0 | 0 / 0 | 11,469 / 11,613 |
| 36061 | 185.37 / 185.37 | 53 / 211 | 0 / 0 | 11,768 / 11,919 |
| 36066 | 209.97 / 209.97 | 68 / 239 | 0 / 0 | 11,768 / 11,916 |
| 36076 | 217.50 / 217.50 | 68 / 247 | 0 / 0 | 11,763 / 11,919 |
| 36091 | 217.95 / 217.95 | 68 / 247 | 0 / 0 | 11,882 / 12,044 |
| 36092 | 183.69 / 183.69 | 52 / 209 | 0 / 0 | 11,882 / 12,044 |
| 36093 | 159.61 / 159.61 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36096 | 121.46 / 121.46 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36101 | 102.16 / 102.16 | 0 / 0 | 0 / 0 | 11,883 / 12,047 |
| 36107 | 97.44 / 97.44 | 0 / 0 | 0 / 0 | 11,884 / 12,039 |

MEASURED: The [motion check](../../tools/lib/clearance-path.mjs) projected all eight corners through both eyes at 51 body steps. It reproduced all 11 saved tablet poses exactly. The four inputs without saved pictures gave these gaps, left / right: 36071 (216.05 / 216.05 px), 36081 (217.85 / 217.85 px), 36086 (217.93 / 217.93 px), 36106 (97.78 / 97.78 px). These are projections, not new pictures. Calculation 2490284de8eb18102fc583840144c9670992bbb666eba14f1d46b6129e634438.

| Build | Step | Time left | Door hidden | Picture | Buttons | Repair row | Bright timer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Before | 36057 | 1.5 s | 29 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 171 / 175 |
| Before | 36061 | 1.3 s | 432 / 458 | 0 / 88 | 0 / 46 | 0 / 0 | 176 / 171 |
| Before | 36076 | 1.0 s | 434 / 443 | 1 / 169 | 0 / 0 | 0 / 0 | 178 / 180 |
| Before | 36091 | 0.8 s | 436 / 452 | 1 / 169 | 0 / 0 | 0 / 0 | 217 / 215 |
| Before | 36092 | 0.8 s | 436 / 464 | 0 / 73 | 0 / 64 | 0 / 0 | 217 / 215 |
| Before | 36096 | 0.8 s | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 217 / 215 |
| Before | 36107 | 0.5 s | 434 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 199 / 202 |
| Before | 36135 | 0.3 s | 436 / 461 | down | down | down | 203 / 198 |
| Now | 36057 | 1.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 169 / 181 |
| Now | 36061 | 1.3 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 170 / 178 |
| Now | 36076 | 1.0 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 176 / 181 |
| Now | 36091 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| Now | 36092 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| Now | 36096 | 0.8 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 209 / 215 |
| Now | 36107 | 0.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 193 / 209 |
| Now | 36135 | 0.3 s | 0 / 0 | down | down | down | 194 / 205 |

Door hidden counts lost door samples. Picture, buttons and repair row count samples changed by the lettering. Bright timer counts bright samples surviving in the timer region. “Down” means the tablet was not drawn.

## Two ways out of Antiquities

MEASURED: The Statue caught the sprinting guard at 5:03 AM. Backing away with the flashlight on the Statue and hiding in the upright sarcophagus led to 6:00 AM. Both runs returned to the title and started Night 2. These were [two separate nights](../../tools/lib/clearance-ends.mjs) started at the title with the tablet down during the key turn. Each had three repairs. The sprint ended after three hides, the escape after four. The guard had to pull the trigger again at the title. Both records include the new start and the first steps after release.

- MEASURED: dash at 5:03 AM. 1,261 packets, 2,428 rule updates, 20 stereo views, 59 layers. 55 active case packets. Record eb3fa226023c511589adcb12e4e7f73e28587d6d7db8db8bda9f8f5ab4df89e4. Visit 97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba. Compared layers 051a43a3374c2e7bb6102cb041385045f7f66bd18cc3ba50c2d3531ad2a20794. Rules replay 9e8ef3396a151dbfb739e2653b978d0ca25d18d7f8242a62b9220f6e159ee315.
- MEASURED: veil at 6:00 AM. 1,560 packets, 2,880 rule updates, 50 stereo views, 236 layers. 55 active case packets. Record 62233d925b9be35b5f060b9d7e54e1f0458baa6a2e69d53b950382e5168a7a5c. Visit dcba1cf716c46dd2133cb7a055740488c8afc459b21a9f479cf0212dccc07bca. Compared layers 66397ed7277e9a20e2e70600fb80a66db7aa93c201f2c57c9f849105356fe069. Rules replay 1740d59ec8c12753a5e498efd35cd9e4cb3e58bd7d3f8024e25be87b5d2bf004.

## The dark catch

MEASURED: The first row of [1407](../../deliver/Horror%20VR%20Game%20-%201407%20-%20Statue%20catch%20on%20the%20sprint%20and%20the%20flashlight%20escape%20to%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg) shows the sprint, not the escape. It is step 36406 at catch age 22, 0.367 seconds after contact. The game draws the Statue stand-in with the flashlight off. The fade is zero and the cut to black has not started. The moving image matched the held frame and the restored frame. The projected head region reaches the top edge of both eyes.

| Eye | Projected head bounds (x, y) | Samples in projection | Changed with Statue removed | Median luma with / without |
| --- | --- | ---: | ---: | ---: |
| Left | (266, 0) to (395, 124) | 12,554 | 12,448 | 13.73 / 10.59 |
| Right | (242, 0) to (371, 124) | 12,552 | 12,443 | 13.73 / 10.38 |

The [recorded layers](../../tools/lib/casket-run.mjs) allow the same view with just the pursuer removed. For each changed RGB sample inside the projected head region, compute 0.2126 R + 0.7152 G + 0.0722 B on the original eight-bit channels. Report the middle value of each set, using the lower middle value for an even count. This region is a projection, not an outline of the face. UNKNOWN: how much of the head is out of view or whether a player can recognise it during the flicker. Neither changing samples nor reaching row zero proves that on its own.

MEASURED: moving RGB f2d93300ea2b2a14601735c8753d43f96373b4204aebd9ce25d13d53ef79320e, pursuer removed 6faeeaee47a64c9a4830924e193eca71b237d287d3a125d77930dce5333a5653, comparison 050e67ac2dc5227855d76dee8aaca39ee37e66d6913f407eef9148d5e02ef90b. In the other run the lower two rows show the beam on the Statue at 5:09 AM and the doors at 6:00 AM. Do not interpret those rows as events after the guard was caught.

## What was installed

MEASURED: the previous game was 7c6116b3181d178fda2435cb50d3d78728e5c088. Its code and assets were unchanged through records 7b842b30aee916eab07f6a1254b54abd66e3def2. The merge 4ca9dac5f450dde3999952107202d1bb26536179 has parents 7b842b30aee916eab07f6a1254b54abd66e3def2 and b566f1d15f54ceaef8237bc3095864e3d6358a50, tree 9d1df4b9f7939dcd2d9ae6357dbb0a197896ab2c. Its three XR files match [the recorded program](../../tools/lib/lockstep-id.mjs) byte for byte. The earlier trial 6b34ca7b22b3d80c604be172c6f9335d368aca14 was kept separately, not merged on top of newer work.

The [rebuild](../../tools/lib/keyway-build.mjs) checks the source recipe and compiles the production package using each revision label. Before installation the [package comparison](../../tools/lib/clearance-build.mjs) also compiled the preserved trial independently. Only the revision string inside JavaScript and the path to that script in the HTML changed. All other 133 files and the emulator driver matched. Ten altered fixtures were rejected. These comparisons connect the [recorded views](lead-1145-clearance.md) to the installed code. They do not claim a new headset recording.

- MEASURED: [installed manifest](../../tools/lib/keyway-id.mjs) 8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783. Recorded manifest 1af69d10c25befb41fbc596693dc33ac6d13ec714d146fbdb9b6e1faea342cbe. Other 133 files f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026. Emulator driver 954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844.
- MEASURED: the isolated browser reached the title, started the game and walked 3.97 m with no reported errors. The production client received 124 replies and reached the Security office at 12:06 AM in a 1280 × 720 window. Screenshot 39ae3c7f4928d85c424ddfc398fbca102bd97f94618de822e87546ea0f53e57d.
- MEASURED: five 960 × 540 Sculpture court samples matched in forward, reverse and fresh-page order. Frame and recorded 16-character SHA-256 prefix: 0 (8d2d679286eddc0c), 45 (8cd2bfe6ba7f0bf6), 123 (81d21b5a14ed4a24), 240 (db2257d64ee3976e), 359 (4ca2247e431a0520). Report 502ccd2799f908839b6df6226440b278b92899324a8c93f9d1bdc279369acb95. The first comparison stopped after the draw because the original control had moved into an archive. The separate readback verified that control and the previous build without drawing again. These were regression samples, not a film render.

## Replay records

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Two 640 × 640 eyes. Input 93519adcf5f2258dfb1ab9a67190dde7b3efc5bef95984a1c97788486e7de507. Observer 7b6db4c0bac3cd6d830a663f8fef7505a21f158809b5b5afe5fce5a2643e6752. Normalized controller log 8554458451a3b0a8380a9db6e308779d79c217d9ffb4714b6539e20ebba2ceea. Rule trace 9665ad193a988dd10aed83c0e0d2ff8de04bf42edc6d157083655eb81d836d57. Camera updates 47a3de8e8e363747af44cc2a7c877019bee12b1266a247e6ce003ce3667d16be. Paired result 64e949aa3de8c972f4f7b0591b465f2149ae428d09339b23588c9e81867514d3.

- Before: 298 stereo layers. Journal b5ff32554e72685f79d679294274f1e40896a4d44aca83ee35ee51a5e55339e0. Visit 411305cfc5a080c214d1792da102cb15029b2d802dfdaab6e755302dfb473d42. Route fe95b7801a3c02a68aac51ed8f4dbc7456df79cc2bb4047f59e3ae69cb6e89a2. Eyes 4eafbca3388433e1c89ecc563231f0199c662f0d561c98b071dce5607fcbf037. Separate decoder c19a9dace192eb55118813c2845e581364a880a02536282acb9e317d8a5408fb.
- Now: 298 stereo layers. Journal 007e7fc4d65feb035b618c1e7aefba7b4483d27e332d0b56fa1e5d0c24c91f2b. Visit aa508e362a4a94425ef2ea8e5bb96c9bdcc4a3b90761a301977c2cc1131fe256. Route 437542abebfe055aaf4f2bb2e45064a2e49cf80b0f11df5b9b5942cafd1359ec. Eyes 93a25bb24a601a28ca83b1800e69a9833b62c78b002bbc07dbcb46dd1500a4f6. Separate decoder 0283de4c01891b1f01bf359785fdd7cc551e56ac1670425b5b02d6889b40959a.

With Git history and dependencies, run the first command from the project root. The remaining readback checks need the retained local journals and images in out/work. Run them separately in the monitored slot. A missing recording is not a reason to silently substitute another night.

```sh
node tools/lib/keyway-build.mjs rebuild
node tools/lib/lockstep-run.mjs check game
node tools/lib/lockstep-check.mjs game
node tools/lib/lockstep-eyes.mjs game
node tools/lib/lockstep-guards.mjs game
node tools/lib/lockstep-run.mjs check trial
node tools/lib/lockstep-guards.mjs trial look
node tools/lib/lockstep-check.mjs trial
node tools/lib/lockstep-eyes.mjs trial
node tools/lib/lockstep-guards.mjs trial
node tools/lib/clearance-check.mjs
node tools/lib/clearance-path.mjs
node tools/lib/clearance-ends.mjs check
node tools/lib/keyway-stills.mjs read equivalent
```

## Pictures

- [1404: Camera buttons as the tablet rises before and after the VR fix at 4x](../../deliver/Horror%20VR%20Game%20-%201404%20-%20Camera%20buttons%20as%20the%20tablet%20rises%20before%20and%20after%20the%20VR%20fix%20at%204x%20-%201280x1400.jpg).
- [1405: One second left on the key with Camera 2 up in emulated VR](../../deliver/Horror%20VR%20Game%20-%201405%20-%20One%20second%20left%20on%20the%20key%20with%20Camera%202%20up%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1406: Countdown below the tablet as it drops out of both emulated eyes](../../deliver/Horror%20VR%20Game%20-%201406%20-%20Countdown%20below%20the%20tablet%20as%20it%20drops%20out%20of%20both%20emulated%20eyes%20-%201280x2100.jpg).
- [1407: Statue catch on the sprint and the flashlight escape to dawn in emulated VR](../../deliver/Horror%20VR%20Game%20-%201407%20-%20Statue%20catch%20on%20the%20sprint%20and%20the%20flashlight%20escape%20to%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: the [picture recipe](../../tools/lib/keyway-stills.mjs) uses moving frames, not still redraws. Picture 1404 enlarges a matched 160 × 160 area of each eye fourfold. The other views show both eyes in full. No added light. Captions sit in their own 60-pixel band. Picture index 92c9c8ea7e0688c1da8a3aeb30be69a9ae6e72bb4414be3fda81737fa7dabe1c. The existing [Preview 06](lead-991-night.md#preview-06) is a separate silent desktop cut with flashes from 13 to 14.5 seconds.

## Next playable step

R682: Follow the sprint from the last stride through the Statue catch in Antiquities. Use both eyes before contact, during the flashlight flicker and after the beam returns. Compare the moving views with the Statue removed at the same poses. Check the head against the edge of the picture separately from its contrast. Keep the cut to black, the title report, the flashlight escape and the start of Night 2 as controls. Do not brighten the whole room or change the hunt to make the comparison pass.

Read the saved sprint in clearance527-dash/observed.json.gz with the matching fresh layers in casket523-fresh. Start at step 36405. At step 36406 compare ages 0, 1 and 6 with the beam on, 12, 22 and 27 with it off, then 42, 72 and 84 with it back. The deliberate black at 85 is a control, not a failed visibility sample. Keep the player’s same head turn and stick motion. Do not draw light through stone or change the camera to face the pursuer.

UNKNOWN: physical Quest results, the current build at the private address and signed-out Quest access. No public deployment or quality restart.
