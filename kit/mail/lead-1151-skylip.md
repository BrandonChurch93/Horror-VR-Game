# The return past the wolf diorama

Dec 25, 12:39:57 AM MT. R686, job 533, lead 1151. MEASURED in software Quest 3 emulation: Raising just the top of the wolf diorama’s VR opening brought the Statue stand-in’s head back into view on the return pass, both standing and leaning. It did not change when the Statue spotted or caught the guard. The change is in [the game on build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/c7a7112e278e9705c4d9ccc1450e008ed7f2ec51). The private preview’s revision is UNKNOWN.

## The return pass

[Squeeze the keeper door pull](../../FLOWS.md#watching-the-statue-double-back-past-the-glass) with the flashlight off. The Statue breaks off its search, then walks back past the glass. At 84 s its body was in the old opening, but the top edge cut across it below the head. In the new view the head passes on the left in both eyes. It is still a dim stand-in. The change gives the player a chance to follow the pass without leaning forward.

MEASURED: in the old game we removed the inner lining for a diagnostic redraw only. At step 5041 both standing eyes projected the head’s strong image differences between 0.363281 and 0.499219 m above eye level on that lining. Moving only the top of its clear area from 0.230198 m to 0.50 m admits that band. We did not lift the player, turn the camera, remove the glass or brighten the hall. The [setting](../../src/xr/numbers.js) is per hiding place. The [opening](../../src/xr/hide.js) remains fixed in the room.

MEASURED: the table counts pixels inside the projected head area that change when the Statue is removed at the same pose. The absolute difference of summed RGB must be greater than 9. Left / right are separate eye buffers. The unlined view is a diagnostic, not what the player sees. The last two columns are a different test of the entire figure.

| Time (s) | Pose | Before | Raised | No lining | Mean grid difference after | Grid passes after |
| ---: | --- | ---: | ---: | ---: | ---: | --- |
| 78.75 | still | 596 / 592 | 596 / 592 | 642 / 636 | 15.8 / 15.3 | no / no |
| 78.75 | lean | 642 / 626 | 642 / 626 | 686 / 669 | 15.2 / 15.4 | no / no |
| 80 | still | 0 / 0 | 1,158 / 1,182 | 1,249 / 1,267 | 24.8 / 23.6 | yes / yes |
| 80 | lean | 488 / 481 | 996 / 1,034 | 1,171 / 1,215 | 14.2 / 14.4 | no / no |
| 84 | still | 0 / 0 | 2,272 / 1,804 | 2,530 / 2,064 | 14.7 / 14.8 | no / no |
| 84 | lean | 0 / 0 | 2,087 / 1,666 | 2,104 / 1,699 | 14.8 / 0.0 | no / no |
| 84.5 | still | 0 / 0 | 2,731 / 2,289 | 2,999 / 2,549 | 16.9 / 16.3 | yes / yes |
| 84.5 | lean | 132 / 102 | 3,817 / 3,495 | 3,904 / 3,579 | 18.7 / 17.7 | yes / yes |

MEASURED: every one of the 51,587 newly strong head-region samples intersected the actual front pane before the projected head. [The pixel check](../../tools/lib/skylip-pixels.mjs) reads the two triangles (84, 85, 86 and 84, 86, 87) from the hall mesh, rather than assuming that any bright patch higher in the picture is through glass. It also checks the [bounds from the map](../../tools/lib/skylip-rays.mjs). The test counts repeated views, not unique body points. It does not measure recognition.

## What still fails

MEASURED: the [whole-figure check](../../tools/lib/xr-booth-meter.mjs) averages luminance in 4 × 4 blocks. At least 12 blocks must change by more than 12, and the mean change of those blocks must reach 16. The two standing eyes passed at 80 and 84.5 s. During the 18 cm lean, both passed at 84.5 s but not 80 s. At 84 s neither pose passed. The pass count rose from 36 to 46 across 134 eye views. No previous pass was lost. Those views include empty aisles, repeated poses and fully black frames, so this is a regression count, not a success rate. Neither an average nor a restored silhouette establishes that a player recognises the enemy on a real headset.

MEASURED: four individual left-eye pixels at 79.5 s fell below the strong cutoff, all in the former upper fade. At (253,169), (234,170), (248,171) and (255,171), absolute summed-RGB differences of 10, 10, 11 and 10 became 9 each. We kept the cutoff and recorded all four losses. Of the original 400 strong pixels in that part of the image, 396 stayed strong and 500 new ones crossed up, giving 896. The grid count rose from 259 to 279, mean change 13.3 to 14.2. Neither cleared 16. No sampled eye lost net head contrast or strong area.

MEASURED: of 67 stereo samples, 35 had the lining active. The moving view changed in 29 samples (58 eyes, 5,943,371 pixel positions across frames). The differences stayed in the raised strip. The text comparison found no changed pixels among 200,871 sampled prompt positions, including the limits of the current layout. At the first left squeeze on step 4189, the entry instruction extends past the view in both eyes. During the lean the words for getting out drop below the view. At the inside catch, removing the Statue makes no difference at contact or one tick later. The room is still visible. By tick 6 both eyes have strong head detail.

## The hunt and the safety fade

MEASURED: [the five prior routes](lead-1150-diorama.md#two-ways-to-get-caught) gave the same outcomes. All started from the title on seed 9 with the same inputs as their own control. The game decided whether the Statue saw the entry from its navigation nodes, not from the image through the glass.

- With the early sprint the left grip went down at 4189. The guard was hidden at 4276. At 71.25 s the Statue had no line of sight to the entry. It went back on patrol at 82.25 s. The guard waited until it passed, squeezed again at 5281, was free at 89 s and walked two metres. Neither holding the stick forward in cover nor leaning changed the hunt. This is a check of the current rule, not a new penalty for moving.
- With a sprint a quarter second later, the Statue saw the entry at 71.5 s and caught the guard inside at 72 s.
- With the original entry but ten seconds less waiting, the guard was out at 79 s. The Statue started chasing again at 79.5 s and caught the guard in the hall at 80 s. Neither catch changed in any of its eight sampled stereo views.

MEASURED: [the shell test](../../tools/lib/skylip-shell.mjs) entered the 23 hiding places 30 times, including returns to the same case. Only H16 changed, and only 12 vertical coordinates on its upper clear and fade rows. Of 10,656 geometric rays, 426 changed. Looking straight out still has 25% dimming. In the standing test looking up 40 degrees at centre changed from opaque to 25% dimming. At 50 degrees it stayed opaque. The sides, back and vertical extremes stayed closed. In the recorded lean, the safety fade reached half at 27.5 cm and full black at 36 cm. The exit board was back in bounds at step 5250 after recentering.

## Pictures

- [1420: Statue stand-in at the wolf diorama before and after raising the VR opening](../../deliver/Horror%20VR%20Game%20-%201420%20-%20Statue%20stand-in%20at%20the%20wolf%20diorama%20before%20and%20after%20raising%20the%20VR%20opening%20-%201280x1400.jpg).
- [1421: Leaning toward the glass before and after raising the VR opening](../../deliver/Horror%20VR%20Game%20-%201421%20-%20Leaning%20toward%20the%20glass%20before%20and%20after%20raising%20the%20VR%20opening%20-%201280x1400.jpg).
- [1422: The search, return pass and first clear view outside the diorama in emulated VR](../../deliver/Horror%20VR%20Game%20-%201422%20-%20The%20search%2C%20return%20pass%20and%20first%20clear%20view%20outside%20the%20diorama%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: 1420 and 1421 compare the same 84 s instant, previous game above and raised opening below. In 1422 the Statue is searching at 80 s, returning on patrol at 84.5 s, and out of the way when the guard is back in the Great Hall at 89.25 s. The captions occupy separate 60 px bands. The [recipe](../../tools/lib/skylip-stills.mjs) uses seven moving stereo views, not the omission tests. It keeps each eye at 640 × 640 with no crop, exposure change or scale. Checked all three full JPEGs, all seven decoded rows and the attachment pixels. [Preview 06](lead-991-night.md#preview-06) is the earlier 26 s silent desktop edit. It flashes at 13–14.5 s and does not show this change.

## Repeat the check

Use the repo with Git history, normal dependencies and [the browser prerequisites](lead-1147-dusk.md#repeat-the-check). The controls are [R685](lead-1150-diorama.md#repeat-the-check) from the earlier game, at commit a89c0b410b2f24cb5c73ddef90af1faf6eb73ba1 with the earlier tests present. Keep both control and candidate on the same software renderer. For fresh recordings use unused folders under out/work. Never replace the retained observations. Run the browser jobs one at a time with the disk and time guards. These recipes are for this revision.

```sh
# From the R686 records checkout with the retained R685 control:
base=out/work/diorama532
d=out/work/skylip533
p=out/work/proof443
node tools/lib/skylip-build.mjs .
node tools/lib/skylip-shell.mjs
node tools/lib/skylip-rays.mjs "$base"
# For a new recording only, set d and p to unused paths and then:
# node tools/lib/skylip-run.mjs run "$d" . "$base"
node tools/lib/skylip-run.mjs read "$d" . "$base"
node tools/lib/skylip-check.mjs . "$d" "$base"
node tools/lib/skylip-pixels.mjs "$d" "$base"
node tools/lib/skylip-guards.mjs "$d" "$base"
# For new sheets use write once in place of read on the next line.
node tools/lib/skylip-stills.mjs read "$d" "$p" "$base"
```

The large temporary archives stay outside Git. To reconstruct them, make the earlier recording first in its own checkout with the R685 recipe. Bring that complete directory to the R686 checkout as the control. The reader accepts either one continuous recording or the three original groups if the decoded control visits match. Resource completion order can vary, not response bytes or multiplicity. A genuinely different control stops the comparison. The [new recordings](../../tools/lib/skylip-run.mjs) store differences against the matched controls only after drawing the new frames. Keep the controls to read them back.

MEASURED: 854 packets, 1,696 simulation callbacks, 67 stereo samples and 366 layers including diagnostic redraws. The [replay](../../tools/lib/skylip-check.mjs) also checked the original joint motion, board geometry, grip timing, player pose, paths, sight, exits and catches. Each visit returned 126 responses for 125 distinct resources. The active and inactive columns count packets with the shell on and packets that retain its dimensions after it switches off, respectively.

| Route | Packets | Callbacks | Stereo | Layers | Active | Retained inactive | Stored bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| still | 194 | 362 | 26 | 154 | 82 | 7 | 3,557,898 |
| stick | 194 | 362 | 6 | 34 | 82 | 7 | 1,650,156 |
| lean | 194 | 362 | 10 | 66 | 82 | 7 | 1,187,297 |
| seen | 119 | 289 | 13 | 60 | 3 | 8 | 932,962 |
| early | 153 | 321 | 12 | 52 | 31 | 17 | 86,929 |

MEASURED: the first lean check rejected packet zero. The [gloves load asynchronously](../../src/xr/hands.js#L268) and were already present on the first title packet of just one route (lean). We retained the failure and the original recording. The check pins both complete title observations and checks the loaded glove shapes against the control’s next packet. The title still has step zero, no sampled image and identical controls. No night packet is skipped. [Nineteen individual changes](../../tools/lib/skylip-guards.mjs) to copies of the records were rejected, including changing either title hand record, moving an eye, leaking a pixel at the bottom and removing the new head contrast.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Separate Playwright startup in the Security office with the flashlight on: 12:05 AM 124 replies 1280 720. The project gate and smoke test passed. Five Film regression frames matched their reverse-order and fresh-page draws and the earlier stored control. This was not a film render. The isolated production package and the installed version matched on all 135 files and the headset driver. The other 133 files matched the prior package directly. The changed script required a new entry name in the HTML. Git IDs and SHA-256 checks:

- Prior records a89c0b410b2f24cb5c73ddef90af1faf6eb73ba1. Owner 9b8854806b09c0e192a4db6c7da216917676f01a. Game c7a7112e278e9705c4d9ccc1450e008ed7f2ec51, tree 3b9f4102ce75b8141ee2afc140a0481f12348a9e. Package 2f0040c638107be9a8044db63132db2c93777b9c10ee205496c1142d1561cca7. Startup picture 308af9a91573153558dfbcf4add53d616f4c8ce6ba8b6671b46a3032d8499a07. Film test d90ed6eab934233b5683e9d1247bc67d9ee9d3f846cf626e79b08346d826ce70.
- Control c6375240364b4dc8a2f10ec9de218174753058190314a3e3c0706f9dbeffcbc3. Programmes b632b2d07c1cfc1ca87a14103097003639ddb6eb8968aac76b94d9d0de861378. Stored data c9261456c64b282bd18cb099de053731136c344162b146992d02ef4c06487966, 7,415,242 bytes. Replay 177bae9a46095b4bb3f4956a5100896d377a2e2fd2836570ac362ec0735da803. Geometry a45f85a2ab0f6742570a304b15261916c2839bdee9c96fa772883f7453f578f6. Hiding places e4cb6469adbb49ca7b14c408d9535a94c6b90b3ba83e429800073fe0eab5eb21. Eye measurements fe2fb0890c83b22f9c1e53a3543bf17dfcfd38ee825423b5738f621fb4b72976. Negative cases 0124f831a4c5ef36acc04f2bd4e77a4835ad51266922cf3bfdf2b81ebf7cb6db. Picture index 1e2cd395639772c0e0a32626618169a79d5b890096dda428101c2bd64d91b1d7.
- still: controls e7831e6657e11f354734186c5d28267b9c33e6649f6ab7d730de9a8269b87085, visit 917d33a29a9cbbd4d49d1888e30d76e3f74b8208e3aadcffd0195c86a7736ab1, states 1abbfa8a9b2a3cad1a0b6f08d5f9cac89bc4f43de4c590451ff6c49f2e6283ba, image differences ca8b2632ef9d1daa2a870e0a29d2b7e8f016c869f16d25dce9c1f50f622da0fe.
- stick: controls 345ef8a8dddaddd1d2ea221ccd95e151d2e399813dfd6961de19b3375a900019, visit 0976922fc45d588197d5177d5f7a0c6f2afe0e05f5ac63bbc65a123899d26fd2, states bc409a4deb25f396a16072fbf291edb3421ca82cffd36f8e7caa2866084adf3f, image differences 7360bf27f839f1ed3ae1fd3de104ed5fd4dd20a6906735bd182aa0f9c266d4c1.
- lean: controls e61bf89a9130d7f93a7bb512fd5b8cab28f0f239ca8ce5626bbfc4b0cc59f626, visit e6c5a67c9b2eb7a4245ef0068e52124415249af1f1b3b38d15f12aec902b9ee7, states d1cfb302864ce9963ea01c29a1d24b7df95639b940c2bebb636be997784996fc, image differences fea9e530a66c10bc2b0a79880c35d195e059d7d76ea3b6df2a87fcac4c80f343.
- seen: controls dce32ae399d659dd1a0df104ada8d68e13f812c408aa523ffbdb30f4c3e487cd, visit f18c11d5a8707859a00f3bdc405d3766373b8889c2221c87131bfa8aa21f0499, states d038e1556fcc307d65d9a36d182de77782966dd0ee376013cda88742b6cc6ba4, image differences eb9491ebbc4d4705ebbb83dfe4996d0be113e5eae21e705c133140924f813c1c.
- early: controls 387e6eea93331b095d143145272d7e8d038b2f10b3d2ab00a3a5ac8f0f6fd130, visit e2d5f55c9d98736ec9bd89c622d9fd0ac32dbd424ea10af3ce5d3f5f16749b12, states ef60f5999390f8c47c8549281dcbe3876f488a33b870bd50b6cc2f6d02186a73, image differences e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

## The next grip

R687: Fix the clipped grip instructions at the wolf diorama. Check the running approach, entry squeeze, 18 cm lean and return to centre in both eyes. Keep the text off the Statue, the keeper pull and the hands. Keep the new view, safety fade, hunt and grip timing. Leave the other hiding places alone.

MEASURED: these are two different failures in the [board projection](../../src/xr/index.js#L807). It reports the corners as fractions of each eye, with 1 at the right or bottom edge. It does not measure how many letters a player can read.

- On the run in, the board first crossed the right edge at step 4188. At the squeeze on 4189, its right end reached 1.095 in the left eye and 1.056 in the right. On the later sprint, only the left eye failed at step 4201. Both failed on 4203.
- Inside, the exit board fit at step 4602 (72 mm forward). The first measured failure was on 4608 (108 mm), with its bottom at 1.004 in both eyes. At step 5041 (180 mm) it ran from 0.971 to 1.118 down the image. Standing at the same instant it ran from 0.802 to 0.895. Leaning back brought it entirely into view on step 5226 (92 mm), before returning to centre. These are samples rounded to the nearest millimetre, not exact cutoffs for all players.

MEASURED: all five entry grips clipped the board, but every actual exit squeeze had both ends in view. Of 81 exit-board samples on the lean route, 50 extended below the frame in both eyes. In 32 of those the safety fade was off. In the other 18 it was active, and 10 of those also crossed the right edge of at least one eye. The first of those 10 was step 5136. A check that assumed only one edge could fail stopped here. The corrected check counts both edges without treating a projection in a black frame as visible text. Keep the fade unchanged.

Read the unrounded head offsets and the board limits stored to three decimal places from the same runs:

```sh
for mode in still stick lean seen early; do
  gzip -dc "$d/$mode.json.gz" | jq -c '.v as $v | $v.log[] |
    select(.cur.code == "H16" and (.inside | length) == 2) |
    [$v.mode, .game.steps, .cur.mode, .cur.held, .cur.spent, .fit.body.lean, .veil.dark, .inside]'
done
```

Leave the [Antiquities catch transition](lead-1149-wrist.md#next-playable-step) for the eventual rig. UNKNOWN: player recognition at speed, physical headset comfort and signed-out access. No public deployment, game freeze, new quality score or film take.
