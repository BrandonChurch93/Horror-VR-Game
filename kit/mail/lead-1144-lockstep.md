# Checking the cameras with a hand on the key

Dec 24, 8:12:43 PM MT. R679, job 526, lead 1144. MEASURED in software Quest 3 emulation. Two X presses raised and lowered Camera 2 without dropping the key or changing the repair time. In the right eye the instruction crossed the feed and button 1, but not the repair list. The alternate placement B built twice and has not been played or installed.

## Playing the turn

Start at the title, take the [later route from the office locker](../../FLOWS.md#checking-camera-2-without-letting-go-of-the-key) and keep the flashlight in the right hand. The question is whether the player can check the Great Hall while turning the case key with the left hand. This test uses the X button on that same controller. It does not force the tablet into view.

MEASURED: the [controller program](../../tools/lib/lockstep-live.mjs) splits the previous 1,229 packets into 1,235. Clearing the two new single-step X presses and joining the pieces gives the old sequence exactly. This includes the wrist angles and all the stick movements. The [separate rules and movement check](../../tools/lib/lockstep-check.mjs) follows all 2,418 rule updates. The first X press is at 36057. The second is at 36092. Only the three rule inputs at 36060, 36075 and 36090 have the additional tablet flag.

MEASURED: the glove lets go of the door at 36033, takes the key at 36046 and holds it through both taps. The timer reads 1.5 s on the new grip, 1.0 s at 36076 and 0.8 s at the second tap. The tablet continues lowering through 36107. At 36108 it is out of view. The last turn at 36135 reads 0.3 s. At 36136 the key has turned 90 degrees, the signal is green and the prompt is gone. The case is fixed at 602.25 s. At 36213 the list reads “Nothing broken right now.” The guard is still free in Antiquities at 604.25 s. This is not a new dawn or catch recording.

## What the two eyes show

These are left / right counts, not a grade for readability. “Door lost” is where removing the door no longer changes the picture because the instruction hides it. The next three columns count any change from the instruction on the live camera surface, all nine buttons combined and the open-case row. The timer column counts bright changed samples in its own part of the printed line. “Down” means the tablet isn't drawn. Compare the [pixel reader](../../tools/lib/lockstep-eyes.mjs) with the [separate ray test](../../tools/lib/lockstep-guards.mjs).

| Build | Step | Time left | Door lost | Picture | Buttons | Repair row | Bright timer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Game | 36057 | 1.5 s | 29 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 171 / 175 |
| Game | 36061 | 1.3 s | 432 / 458 | 0 / 88 | 0 / 46 | 0 / 0 | 176 / 171 |
| Game | 36076 | 1.0 s | 434 / 443 | 1 / 169 | 0 / 0 | 0 / 0 | 178 / 180 |
| Game | 36091 | 0.8 s | 436 / 452 | 1 / 169 | 0 / 0 | 0 / 0 | 217 / 215 |
| Game | 36092 | 0.8 s | 436 / 464 | 0 / 73 | 0 / 64 | 0 / 0 | 217 / 215 |
| Game | 36096 | 0.8 s | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 217 / 215 |
| Game | 36107 | 0.5 s | 434 / 461 | 0 / 0 | 0 / 0 | 0 / 0 | 199 / 202 |
| Game | 36135 | 0.3 s | 436 / 461 | down | down | down | 203 / 198 |

- MEASURED: Game. The instruction changed 3 / 665 samples on Camera 2, 0 / 110 across the nine button faces and 0 / 0 in the repair row. All three faces fit in 22 of 22 eye views during the turn. Across the 15 active pairs, 0 bright source points projected outside an eye. The timer height at its centre ranged from 15.79 to 15.88 px; 171 to 217 bright changed samples in that region per eye. The last turn lost 436 / 461 door samples.
- MEASURED: Game. Fully hidden by the instruction over all 15 active pairs, in order door, key, left glove, right glove, Statue: 4,898, 0, 0, 0, 0 versus 5,132, 0, 0, 0, 0. On the six separate tablet cutaways, losses from the tablet itself in that order: 12,151, 99, 4,132, 0, 0 versus 13,337, 74, 4,306, 0, 0. Changed by the instruction over the warning and signal faces: 0; changed there by the tablet without the instruction: 7,188. Removing the Statue changed 0 samples across active eye views.

MEASURED: look at the end of “light” in the right eye as the tablet comes up, stays up and begins to fall. From steps 36061 through 36092, the five sampled right-eye views show 88, 166, 169, 169 and 73 changed points on the camera feed. At 36061 and 36092 the first button has another 46 and 64. The other eight buttons and the repair line have none in either eye. The three left-eye changes on the feed are one each at 36066, 36076 and 36091.

MEASURED: to separate bright lettering from the dark outline, both readers also counted where all three channels reached at least 128 out of 255 only when the instruction was drawn. There were 157 such points on the right-eye picture and 23 on its first button. Four points on that button crossed the threshold in the opposite direction. Neither left-eye surface gained a bright point. The text crosses the actual picture and the button face. This does not establish that a person cannot read the numeral.

MEASURED: the Statue starts hunting at rule step 36090 and the next sampled view shows the chase. Removing its model made no difference to the active views. This route cannot prove that words stay clear of a visible creature. The tablet itself hides part of the glove and key. Changing the instruction would not remove that obstruction.

MEASURED: at 36096 and 36111 the requested angle on entry to a packet was 2.4 degrees farther into the turn than in the earlier replay. The new packet starts two steps later. Each reading equalled its own preceding key angle. The final angles, holds, releases, lamp, work, prompts and actor states still matched. The right trigger, not X, switched off the flashlight at 36167 in both runs.

## Why the moving view comes first

MEASURED: the original run stopped at 36076. Repeating the view after hiding the instruction did not return the original picture. The camera can accept an exposure only after its picture interval. A diagnostic redraw can be the one that reaches it. Throwing that disagreement away, or treating it as letters hiding the view, would give a false measurement.

The [capture](../../tools/lib/lockstep-run.mjs) now saves the original moving frame, makes an unmasked settling draw when the tablet is present, then takes the stationary reference. The final restored view must equal that reference exactly. The [shutter check](../../tools/lib/relay-shutter.mjs) counts each draw. The six views at 36057, 36061, 36091, 36092, 36096 and 36107 also take the tablet away without the instruction. That separates a word covering a control from the physical tablet getting in front of the case.

MEASURED: both decoders found that the two refreshes during the turn changed only pixels whose centres lay on the feed. At 36213, after the instruction vanished, 1,862 / 1,891 changed centres lay on the picture. Another 8 / 2 pixels had a corner but not their centre on it. The largest channel change on that edge was 1 out of 255. No sample wholly outside the picture changed during any refresh. The overlap counts compare the held views, not the refreshes.

- MEASURED: Game. Moving to held, changed samples on the picture including partially covered edges at 36076 (109 / 110), 36091 (156 / 155), 36213 (1,870 / 1,893). Steps with any instruction overlap on the tablet, including its frame, and fully hidden counts there: 36061 (5 / 19), 36066 (0 / 9), 36076 (0 / 8), 36091 (0 / 8), 36092 (4 / 21).

## Replay records

MEASURED: [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088), tree caf5312b6174dadf82afb086424a3076275508dd, site manifest c28dba8c94f86073a1a7b701c56f6ca1c5fc77c7279c81072c7c1ea9ebd09c01. Records parent 4ca1753a6a524f84aceb0339ac0cc1a2b67da753. Isolated [R678 B placement](../../tools/lib/vitrine-source.mjs) in 6b34ca7b22b3d80c604be172c6f9335d368aca14, owner efe53a11dad6f438fc241d9d5c4a4def39d660b1, tree e2c233f4ae7f7ad472c224716ddaf852f14535d9, [package](../../tools/lib/lockstep-build.mjs) 1af69d10c25befb41fbc596693dc33ac6d13ec714d146fbdb9b6e1faea342cbe. The [identity](../../tools/lib/lockstep-id.mjs) pins all three changed XR files. Two builds gave the same manifest. The 133 files other than the HTML and entry script match the installed package byte for byte. The disk check for another XR run did not have enough headroom. B has not been played or deployed.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). 640 × 640 pixels per eye. Input digest 93519adcf5f2258dfb1ab9a67190dde7b3efc5bef95984a1c97788486e7de507. Observer 7b6db4c0bac3cd6d830a663f8fef7505a21f158809b5b5afe5fce5a2643e6752. Each run has 19 moving pairs. Its other layers are diagnostic redraws and do not add play time. The two eye checksums include the unchanged moving images. The counts are not headset frame rates.

- Game: 298 stereo layers. Journal b5ff32554e72685f79d679294274f1e40896a4d44aca83ee35ee51a5e55339e0. Visit 411305cfc5a080c214d1792da102cb15029b2d802dfdaab6e755302dfb473d42. Route fe95b7801a3c02a68aac51ed8f4dbc7456df79cc2bb4047f59e3ae69cb6e89a2. Eyes 4eafbca3388433e1c89ecc563231f0199c662f0d561c98b071dce5607fcbf037. Separate decoder c19a9dace192eb55118813c2845e581364a880a02536282acb9e317d8a5408fb.

Keep out/work/trial523 and trial526, their manifests, the R678 vitrine525-old reference and its bases, and the lockstep526 journals. The commands here read the retained data, one at a time in monitored slots from the project root. They must not replace a missing recording with a new one.

```sh
node tools/lib/lockstep-live.mjs
node tools/lib/lockstep-run.mjs check game
node tools/lib/lockstep-guards.mjs game look
node tools/lib/lockstep-check.mjs game
node tools/lib/lockstep-eyes.mjs game
node tools/lib/lockstep-guards.mjs game
node tools/lib/lockstep-stills.mjs read game
```

## Pictures

- [1396: Left grip on the key and Camera 2 rising in both emulated eyes](../../deliver/Horror%20VR%20Game%20-%201396%20-%20Left%20grip%20on%20the%20key%20and%20Camera%202%20rising%20in%20both%20emulated%20eyes%20-%201280x2100.jpg).
- [1397: Key countdown and repair list on Camera 2 in emulated VR](../../deliver/Horror%20VR%20Game%20-%201397%20-%20Key%20countdown%20and%20repair%20list%20on%20Camera%202%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1398: Second X press and the tablet lowering in both emulated eyes](../../deliver/Horror%20VR%20Game%20-%201398%20-%20Second%20X%20press%20and%20the%20tablet%20lowering%20in%20both%20emulated%20eyes%20-%201280x2100.jpg).
- [1399: Last key turn, green signal and clear repair list in emulated VR](../../deliver/Horror%20VR%20Game%20-%201399%20-%20Last%20key%20turn%2C%20green%20signal%20and%20clear%20repair%20list%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: [moving-frame reader](../../tools/lib/lockstep-stills.mjs). The extra 60 pixels per row are for the heading only. No crops or added light. The JPEG index is 59ad98dda928a6dbe9b87d652eec1660597df9e86809da9483333a265c116873. The attached [Preview 06](lead-991-night.md#preview-06) is the existing silent desktop cut, not this test. It has flashes at 13–14.5 seconds.

## Next playable step

R680: verify space and the saved control first. Run the isolated B build from the title with the same two X presses. Compare all 19 stereo pairs, the separate door, key, gloves, lights, timer and tablet faces, the camera exposures and all rule updates. Reject any change to play, gaze, hunt or lighting. If clear, replay the catch and the escape to dawn with the tablet down. Require Film, smoke and client checks before installing anything.

UNKNOWN: physical Quest visibility, timing and comfort, signed-out access and the revision the private play address currently serves. Keep the [sarcophagus visibility issue](lead-1142-brow.md) for the room pass. No change to enemies, lighting, camera speed, input rules or gaze. No installation before both tablet-down endings, Film, smoke and client checks.
