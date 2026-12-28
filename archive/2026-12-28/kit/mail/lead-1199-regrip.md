# A second chance at the Staff locker

Horror VR Game · Dec 26, 9:39:17 AM MT · R734 · Rough creature and hand work

MEASURED: After a 199 mm miss, a fresh grip and a 202 mm pull let the guard hide and reach dawn with all three repairs. Waiting, moving an open hand and trying another short pull all led to a catch outside. On seed 7 a single movement step separated the last safe retry from a catch inside. The difference came from when the game checks sight, not from a different patrol, a brighter room or a special escape rule.

The player can let go, reach back to the returned handle, grip it again and pull a full 20 cm. The [playtest guide](../../FLOWS.md#getting-a-second-chance-at-the-staff-locker) gives the sequence. No new game code, deployment or recording.

## Pictures

Read down either column. The left eye is on the left. Only the first sheet contains gameplay pixels. Each row keeps its own caption above the image.

- [1576 · Miss and a separate patrol](../../deliver/Horror%20VR%20Game%20-%201576%20-%20A%20short%20pull%20and%20a%20separate%20patrol%20from%20the%20Staff%20locker%20in%20saved%20emulated%20VR%20-%201280x2100.jpg). Top: the glove is still gripping at 199 mm. Middle: the handle is returning and the guard is still outside. Bottom: a different run in which the guard got inside on the first attempt. The Lamplighter passes at 526.25 s. These are [saved emulated VR views](lead-1185-catchplate.md#pictures), not pictures of the retry.
- [1577 · Caught inside](../../deliver/Horror%20VR%20Game%20-%201577%20-%20Caught%20inside%20the%20Staff%20locker%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The second pull finished on step 23,941. At contact the head and bulb already have a clear path to both eyes. Follow the head at contact, 18 steps later and at step 82 just before the cut.
- [1578 · Caught while getting in](../../deliver/Horror%20VR%20Game%20-%201578%20-%20The%20Lamplighter%20clears%20the%20locker%20during%20entry%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The second pull finished on step 23,986. At catch step 18 the locker still covers the figure. The head clears it at 19 and comes close by 22. The two catches are separate attempts.

MEASURED: The last two sheets show the nearest surface at each sample centre, before applying the black overlay. Blue marks the head, gold the bulb and red the jaw. Stripes mark a part behind a nearer surface. Neither the colours nor the stripes appear in the game. These maps test obstruction, not brightness or what a player can recognize.

## The second pull

MEASURED: The [controller program](../../tools/lib/regrip-route.mjs) starts from the title with the flashlight in the right hand, fixes the PA and answers the Staff phone. It keeps the first 579 packets identical through movement step 21,929. At 21,904 the left grip has pulled 199 mm, 1 mm short. The glove releases at 21,905. By 21,929 the handle has returned to zero. The guard faces the locker with the tablet down and the flashlight off.

The [replay](../../tools/lib/regrip-play.mjs) tests four responses on that approach. All use the same packet timing. Between the open-hand and full retries only the grip button changes, on seven packets. The short and full retries differ only in left-hand position at the tip and on the return.

| Second attempt | Hand travel | Accepted by game | Result on this patrol |
| --- | ---: | --- | --- |
| Wait | 0 mm | No | Caught outside at 401.25 s |
| Move an open hand | 202 mm | No | Caught outside at 401.25 s |
| Squeeze and pull short again | 199 mm | No | Caught outside at 401.25 s |
| Squeeze and pull fully | 202 mm | Yes, once | Hidden at 367.25 s, still unseen at 537.5 s |

MEASURED: On the full retry the left glove closes at 21,954 and finishes pulling at 21,960. The handle stops at the 200 mm threshold. Entry starts at 366 s, on body step 21,961. The guard reaches cover on step 22,036, before the patrol. The Listener wakes at 510 s. The Antiquities case alert arrives at 528.25 s while the guard remains hidden. The original short and full visits served as independent controls.

## One step changes the outcome

MEASURED: The night advances movement 60 times per second. The [rules](../../src/sim/night.js#L751) run every 15 movement steps. The configured 1.2 s entry takes five of those quarter-second checks. There is no one-step reaction challenge imposed on the player. A single step can move a request across one of the scheduled checks.

| End of second pull | Entry starts | Guard at 400.25 s | Next event |
| --- | ---: | --- | --- |
| 23,940 | 399 s | Hidden, not seen | The Lamplighter keeps patrolling |
| 23,941 | 399.25 s | Still entering, seen | Found at 400.5 s and caught inside at 401.25 s |

On the first run the [end of entry](../../src/sim/night.js#L345) reads the Lamplighter’s previous sight result, then the [Lamplighter update](../../src/sim/night.js#L287) finds the guard already hidden with no light or tablet in use. On the second run that update sees the guard outside cover. The next entry check records “saw you get in”. The Lamplighter opens the locker. The [independent sight check](../../tools/lib/regrip-play.mjs#L55) reads the positions before movement for sight and after movement for contact.

MEASURED: The sweep covered each of 165 consecutive pull finishes. These ranges apply only to this controller route, seed, facing and light state. They are not a guarantee for another night.

| Last movement step of pull, inclusive | Tested finishes | Outcome | Time checked |
| --- | ---: | --- | ---: |
| 23,911–23,940 | 30 | Unseen in cover | Through 537.5 s |
| 23,941–23,985 | 45 | Caught inside | 401.25 s |
| 23,986–24,060 | 75 | Caught entering | 401 s |
| 24,061–24,075 | 15 | Caught entering | 401.25 s |

## Through the next night

MEASURED: The [session test](../../tools/lib/regrip-room.mjs) ran 13 fixed controller programs twice through the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). It used the real game and XR input loops with simulated poses and displays. The fixture supplies no WebGL colours. All programs started at the title, returned to the title after the result, began Night 2 on seed 8, then left XR without changing the new night. Both runs produced the same digest.

- The three outside catches and six late pulls ended with the Lamplighter. All nine had two completed repairs.
- After the early and last safe retries, backing away from the Statue with the flashlight reached 6 AM with all three repairs. The door chain dropped in the night report.
- After the last safe retry, sprinting to the sarcophagus ended with the Listener at 641 s. Sneaking without the beam ended with the Statue at 650.75 s. Both completed all repairs.

The four longer runs used the corresponding [original ending inputs](lead-1196-crosshand.md#the-three-endings) after step 32,252, without loading a saved state. Their movement and rules traces from there matched the controls. The PA repair finished at 314.5 s, the phone at 359.5 s and the case at 632.75 s.

## Fade and obstruction

MEASURED: The [stereo test](../../tools/lib/regrip-sight.mjs) split the holds into one movement step per display from step 23,910 through contact. It checked the entry fade, the first 23 catch poses and poses 82 and 84. Step 0 means contact. The last column is the earliest head geometry in the left and right eyes, before the fade. It is not a visibility score.

| Pull ends | Caught | Black opacity at contact | Fade cleared at step | First head samples, left / right |
| --- | --- | ---: | ---: | ---: |
| 23,941 | Inside | 0 | 0 | 0 / 0 |
| 23,985 | Inside | 0.111111 | 2 | 0 / 0 |
| 23,986 | Entering | 0.944444 | 17 | 19 / 19 |
| 24,060 | Entering | 1 | 18 | 8 / 8 |
| 24,061 | Entering | 1 | 18 | 8 / 8 |
| 24,075 | Entering | 1 | 18 | 7 / 7 |

MEASURED: At 23,941 the head occupies 1,802 / 1,804 sample centres at contact. The bulb occupies 934 / 931. At 23,986 the sparse controller run reported a black opacity of 0.166667 at contact, against 0.944444 when drawing every step. Use the latter schedule to examine the fade. On that run the fade cleared before any part of the figure got past the locker: 55,719 / 55,723 samples remained blocked at +18, then 23,005 / 22,900 head samples cleared the locker at +19. Removing the fade would not expose that head earlier.

At the last three timings the head clears the room before the entry fade has finished. During all six trials the 1.62 m fixture registered one small height adjustment under full black. Its value, 1.62 minus the nearest single-precision 1.62, was −4.76837147544984 × 10⁻⁹ m. Only the two completed entries turned the body to look out. Keep [protection for height changes](../../src/xr/index.js#L327), free gaze and stick movement. Do not infer a safe fade for other heights from that difference.

UNKNOWN: headset comfort, real-time visibility, catch lighting in a browser at the retry, and the final creature’s silhouette. No new GPU job, headset measurement, hardware speed result or final-quality judgment.

## Repeat the check

Use Node 20.20.2, the installed dependencies, the prepared game and navigation data. Run one at a time under the project monitors. The first four commands use controller inputs, not saved game states. The picture commands also need the [original stereo visits](lead-1185-catchplate.md#repeat-the-check) and [compression inputs](lead-1179-amber.md#repeat-the-check).

```sh
node tools/lib/regrip-play.mjs sample
node tools/lib/regrip-play.mjs sweep
node tools/lib/regrip-room.mjs
node tools/lib/regrip-sight.mjs
export AMBER=out/work/amber561
node tools/lib/regrip-stills.mjs labels
node tools/lib/regrip-stills.mjs delivered out/work/catchplate567 out/work/plates491
```

The [picture tool](../../tools/lib/regrip-stills.mjs) rebuilds all nine rows in memory and compares each original JPG byte for byte. For a fresh local index, use `write` instead of `delivered` and a new direct child of `out/work`, then `read` on that directory. Do not overwrite the original. The saved images come from 856034ec4579f9cd9f31c101ff161e378db49e87 on ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Only the depth tests and controller replays here use the installed R728 code.

MEASURED: Two initial checks failed in the test harness. A terminal catch holds the rule index at 1,605 rather than advancing it to 1,606. The two post-black waits advance 59 and 34 steps, not one each. The corrected assertions check those values without changing the game or replacing the inputs.

| Evidence | SHA-256 |
| --- | --- |
| First 579 packets | `863d0c831c459e7f57bc613fd6a123d9b7065770e39ebf941268255399e7f027` |
| Two controls and twelve retries | `5d2aa20b0c7c7b075a3b4216ee68df74b20f598e43980ad7593323e1b93ffce7` |
| Consecutive pull finishes | `ef950048564d14ec4e0c45c68d299572a2c1fb680384374a5398766d229f0851` |
| Thirteen visits, repeated | `30b8506c6bb8231215fd0c06b50954a4aa050c2f0344953309f3952099b117de` |
| Six continuous entry tests | `822e9f87745cd821619066a07ec2b094c4da42b89e1234c04200deac02125ca6` |
| Original two-visit measurements | `e295aef98e36713a51a7eaa2ed331719ce77a164ed3a2e454d0b51cc181b51d0` |
| Three sheets and nine rows | `1d936f4b2c02d762d7f62a0b8f86260de9c1eadb7f798acdc0effc6b1fc44412` |

## The next run

MEASURED: The final picture rebuild started with 2,108,236 KiB free. That was below the 2,125,824 KiB browser XR threshold even before output space. The [wider lid](lead-1195-stow.md#three-lid-paths) and [fixed grips](lead-1196-crosshand.md#what-changed-hands) still need the paired recording. The installed lid is unchanged.

R735: check free space before recording. Above the XR threshold plus output space, compare the installed and wider sarcophagus lids in one browser on both fixed grips. Keep the free view, lower words, three endings, XR exit and Night 2. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Do not install from geometry alone. If recording still lacks space, test the interrupted Staff entry at different standing and seated heights, one step per display around contact. Separate black required for a real rig lift or turn from the remaining entry fade. Try a narrower fade only in an isolated comparison that keeps all position changes under black, preserves free gaze and matches ordinary entry, exit, catches and both wins. Keep the game unchanged without player-view evidence.
