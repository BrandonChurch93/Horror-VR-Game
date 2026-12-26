# From the repaired case to dawn

MEASURED · Dec 26, 2:10:52 AM MT · R722 · Lead 1187. After the third repair, all three pulls started entry into the upright sarcophagus. The Listener caught the sprinting guard 0.25 s into entry. The Statue caught the sneaking guard 0.50 s into entry. Backing away with the flashlight aimed at the Statue got the guard inside and through to dawn.

[Try the route](../../FLOWS.md#from-the-repaired-case-to-dawn). Keep the installed game unchanged. A completed pull starts entry, not protection. These are three fresh visits to the same [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) in an emulated Quest 3, using scripted sticks, head and hand movements. No loaded save, automatic lock-on, teleport or change to the enemies. The flashlight route changes the timing, gaze and wrist aim together. It does not establish that switching on the light alone guarantees survival.

## Pictures

- [1535 · Sprint, left hand, Listener catch](../../deliver/Horror%20VR%20Game%20-%201535%20-%20The%20Listener%20stand-in%20catching%20the%20sprint%20at%20the%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg). The last two rows are 12 and 22 steps after contact. Neither is the first contact frame.
- [1536 · Quiet approach, full pull, Statue catch](../../deliver/Horror%20VR%20Game%20-%201536%20-%20The%20Statue%20stand-in%20catching%20the%20quiet%20approach%20in%20emulated%20VR%20-%201280x2100.jpg). The hand has reached the limit in the middle row. The guard is still outside. The bottom row is 72 steps after contact.
- [1537 · Right hand on the flashlight, left hand on the edge](../../deliver/Horror%20VR%20Game%20-%201537%20-%20Backing%20away%20from%20the%20Statue%20and%20pulling%20the%20sarcophagus%20open%20in%20emulated%20VR%20-%201280x2100.jpg). The guard keeps moving while turning to look back. The bottom row is the full pull, before cover.
- [1538 · View from the sarcophagus, front doors and report](../../deliver/Horror%20VR%20Game%20-%201538%20-%20Hiding%20inside%20the%20sarcophagus%20and%20reaching%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg). The first pair is the display just after the nearest search position. The last pair is a full second after the title returns.

MEASURED: twelve distinct stereo views at the game's own brightness, left then right. Each panel uses two 640 × 640 eye buffers with the caption in a separate 60 px strip. No actor-removal views, changed exposures, alternate poses or comparison marks appear on the four 1,280 × 2,100 pictures. Read and inspected each full JPG. The shared copies decoded to the same RGB as the checked originals.

## Same start

MEASURED: the first 958 display packets matched the [quiet trip from the Staff locker](lead-1186-turnkey.md#the-case) through step 38,089. All 2,540 rule checks and ten camera exposures matched too. The guard had already fixed the PA at 314.50 s, the Staff phone at 359.50 s and the Antiquities case at 632.75 s. Camera 1 read “Nothing broken right now.” At 634.75 s the tablet was down, both hands were free of the case and the flashlight was off.

The guard turned with the stick and reached for the upright sarcophagus with the left glove before coming to a stop. The right hand could aim independently. The commanded pull depths were 0, 50, 100, 150, 199, 201 and 201 mm. These are hand inputs, not measured hinge travel. The 199 mm command did not start entry on any route. The 201 mm command took the handle to its 200 mm limit and sent one request on each route. The last hold did not fire a second request. The edge started moving back on release.

On the flashlight route the backward turn left the guard 8.939588 mm to the side and 0.454052 mm deeper than the planned stop. The 199 mm command moved the handle 198.545997 mm in the pull direction. The 201 mm command put the glove 200.545971 mm along that axis. The handle stopped at 200 mm. The check compares the measured glove, the moving bar and the single request rather than assuming a perfect stop.

| Step on the 60 Hz body clock | Sprint | Sneak | Aimed retreat |
| --- | ---: | ---: | ---: |
| First offer in the recorded displays | 38,381 | 38,897 | 38,970 |
| Stop at the grip | 38,400 | 38,975 | 38,990 |
| Squeeze | 38,425 | 39,000 | 39,015 |
| 199 mm command, no request | 38,437 | 39,012 | 39,027 |
| 201 mm command, one request | 38,438 | 39,013 | 39,028 |
| Release | 38,441 | 39,016 | 39,031 |
| Entering | 38,446 | 39,016 | 39,031 |
| Caught before fully inside | 38,461 | 39,046 | No |
| Hidden | No | No | 39,106 |

## Two catches

MEASURED: the Listener started hunting at 638 s. The sprint reached the grip. The Listener caught the guard at 641 s, 15 body steps after entry began. On the quieter crossing the Statue started hunting at 649.75 s and caught the guard at 650.75 s, 30 steps into entry. Both reports count the earlier two hides and all three repairs. Neither counts the sarcophagus.

MEASURED: at first contact the entry fade was 0.944444 on both routes. Omitting the catcher changed zero pixels in either eye. The Listener and Statue started at bearings of −160.94° and +95.92° relative to the guard, respectively. Those first samples alone do not establish that a wall or the fade hid them. The first sampled Listener signal in both eyes was at +12 steps (0.20 s).

The Statue was different. At +22, with the fade gone, its head projected onto 7,028 left and 7,037 right pixel centres, but removing the entire Statue changed neither image. At +27 both were still unchanged. At +42 the left eye remained unchanged while 33,704 right pixels changed. At +72 the counts were 81,631 left and 153,340 right. This was the first sampled bilateral view, not a measurement of the exact first visible frame. The last two poses sampled before black were +72 and +84.

The last sampled pre-cut pose was at 84 steps. Both eyes were black at 85, 145 and 179. At 180 the game returned to the title. The first replay input after another second was a fresh left trigger pull, not a simulated reset.

### Where the Statue disappears

MEASURED: the [static room check](../../tools/lib/clasp-depth.mjs) used the two recorded eye matrices and the [solid room triangles](../../tools/lib/parallax-depth.mjs). At +22 and +27 every ray in the projected head area hit the sarcophagus in the room-only test. At +42, 16,840 of those rays in the right eye missed the shell. None in the left eye missed it. The comparison on the right of the table counts changes across the whole image when the entire Statue is removed, not just changes inside the head projection.

| Steps after contact | Shell hits / head rays, left | Shell hits / head rays, right | Changed pixels, left | Changed pixels, right |
| ---: | ---: | ---: | ---: | ---: |
| +12 | 2,195 / 2,195 | 2,196 / 2,196 | 0 | 0 |
| +22 | 7,028 / 7,028 | 7,037 / 7,037 | 0 | 0 |
| +27 | 10,986 / 10,986 | 10,976 / 10,976 | 0 | 0 |
| +42 | 144,424 / 144,424 | 127,879 / 144,719 | 0 | 33,704 |
| +72 | 309,291 / 309,291 | 241,665 / 319,374 | 81,631 | 153,340 |
| +84 | 309,291 / 309,291 | 241,665 / 319,374 | 81,631 | 153,340 |

UNKNOWN: which surface is in front of the moving Statue at each pixel. At +72 the shell still fills the projected area on the left in the room-only check, yet the live left eye shows part of the Statue. The room-only check does not include the moving edge or compare the shell depth with the actual lunging mesh. The last pair in picture 1536 shows only pieces of the stand-in, not a clear face.

## The escape

MEASURED: the right trigger switched the light on at step 38,210. After the pause the guard crossed at sneak speed, turning to keep looking back while the left stick carried the guard toward the grip. The Statue hunted from 640.50 s. Its position held across the sampled rules checks from 646 to 648.75 s. The guard reached back with the left glove and pulled without another trigger press.

On the rule check at 651.75 s the guard hid in H17. The body changed to hidden at step 39,106. The original next display, at 39,121, already showed the flashlight off. Inserting another display at the exact transition changed the headset recenter in the controller rehearsal. The retained recording uses the original display timing and matches the uninterrupted body and rules traces instead.

The Statue switched to search at 652.75 s. Its closest recorded horizontal separation during cover was 0.1642 m at 657 s. None of the three enemies identified H17 while the guard was inside. It returned to patrol at 664.75 s. The guard stayed put. The last pre-dawn view said 5:59 AM. The final rule check was at 719.75 s, followed by dawn at step 43,186. The first cut resets eye height. The chain drops at the front doors. The title returned 390 steps after dawn.

MEASURED: at step 39,121, removing the Statue changed 465 left and 459 right pixels by more than three mean RGB levels inside the projected head. At 39,421, just after the closest search position, 25,696 left and 24,297 right pixels cleared that threshold across the figure, but none did inside the projected head. The guard could see part of the pursuer, not a clear face. The separation above comes from the rules, not a measurement between the headset and the visible mesh.

No sampled prompt extended outside an eye. On the flashlight route the pixels affected by both the prompt and the Statue numbered 6 left and 11 right at the first offer (38,970), then 168 and 182 at the stop (38,990). These are intersections of separate removal tests, not a count of unreadable letters or of hidden features behind opaque text.

## Reports and restart

MEASURED: the three saved summaries matched the title text, in order.

- run: Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed.
- sneak: Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed.
- beam: Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.

A fresh left trigger pull started Night 2 on seed 8 in the Security office on all three routes. The new night reached step 15 with no carried-over catch, active alert or previous hiding state. The report was still saved. Starting the next night did not overwrite it.

## Repeat the check

Use the [authored controls](../../tools/lib/clasp-route.mjs) with game 856034ec4579f9cd9f31c101ff161e378db49e87. Use new names for NEW and PAGES. Run one command at a time under the project monitor after checking space. The [earlier RGB dictionary](lead-1179-amber.md#repeat-the-check) is used solely for lossless storage after a fresh readback. Neither the controls nor the browser use it to steer the guard. For existing archives omit run and write.

```sh
export AMBER=out/work/amber561
node tools/lib/clasp-live.mjs
node tools/lib/clasp-run.mjs run out/work/NEW
node tools/lib/clasp-run.mjs read out/work/NEW
node tools/lib/clasp-check.mjs out/work/NEW
node tools/lib/clasp-eyes.mjs out/work/NEW
node tools/lib/clasp-depth.mjs out/work/NEW
node tools/lib/clasp-stills.mjs labels
node tools/lib/clasp-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/clasp-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED: same SwiftShader renderer in all three visits. No separate stock client run. After storing the three browser visits there was not enough space above the client launch threshold. No headset performance figure, new publication or film render. The 58 views with diagnostic layers matched the held and restored frames byte for byte. Other samples include black frames, title, dawn and fresh starts. Checks compare the installed rule inputs, moving bodies, controller poses, the hinge and the actual report against the separate controller replay. Eye checks use two independently read views and a comparison draw with just the selected enemy omitted. A projection is not proof that a creature can be seen.

| Visit | Packets | Last Night 1 step | Rules callbacks | Moving pairs | All stereo layers |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sprint | 1,022 | 38,461 | 2,565 | 25 | 85 |
| Sneak | 1,062 | 39,046 | 2,604 | 26 | 90 |
| Flashlight | 1,236 | 43,186 | 2,880 | 35 | 112 |

MEASURED, SHA-256:

- [Programs](../../tools/lib/clasp-live.mjs) 01ba586580915985b469db0718650a26037149481f52fe489f00e66ccbbb4148, uninterrupted rehearsal comparison 754a9a7d6ec4055c67cc252239daacb6817c0500011f582c659e424d9c7013f6.
- [Three title visits](../../tools/lib/clasp-run.mjs) 72839a6290dd954b3f727f7c91b0a133ea377fab7ad1da9f46f1df5b13bc52ad. Sprint 1a930e17b0c97dd9bbcfa29f9f0f2dfd9dab0eb80860896ea56d280e95b209a6, sneak f37b25340b2e5ea57ed63b4abf3015d1ea1ecc37fb3566ee248ed1a7ea7037ea, flashlight a437286868a67715a21f946d13120096086d0319d8f0062616dd849a1ddf90ab.
- XZ metadata 36be1c375ba89343fb205be404b6e7cf308eadddfdee7a14923cb888aa0d412f, RGB b3c7680577180998758055bc1de1f95ff8baa49f9638a603de908c7db9317fad. 19,070,118 bytes, 287 stereo layers, 102 distinct, 1 dictionary matches.
- [Rules and body](../../tools/lib/clasp-check.mjs) ea86b0920733cf96a1f32942d123444b725f2d5c049236ad059b926c7b63c2a7, [eyes](../../tools/lib/clasp-eyes.mjs) d3ae6f012f3daefd08c7d4be84e0bc0d1a9e97e9d0faac198c633d65b76147b1, [picture index](../../tools/lib/clasp-stills.mjs) cd367363f4c3643f3e408f00f15e22c0976797ed7e82b1bb96220324144df478.
- [Static room coverage](../../tools/lib/clasp-depth.mjs) a5bafd12bfd7d24a07a9988c12128d4a3d0aa8ec1359bb464d37c93f95f9c28c. The six samples use the original catch camera matrices, not a new render.

## The next run

MEASURED: Neither creature showed in either eye at first contact during entry. On the quiet route the Statue was still absent after the fade cleared. Only the right eye picked it up at step +42. The first sampled view with it in both eyes was +72. On the escape, the prompt crossed part of the Statue twice. UNKNOWN: physical Quest visibility, comfort and performance. Do not score the stand-ins or change the provisional room exposure on this evidence.

R723: find what blocks the Statue during the interrupted H17 entry. Test the actual lunging mesh against the solid sarcophagus and the moving edge in each eye at +22, +27 and +42. Compare a change limited to this catch with the recorded controls. Preserve the player's gaze, the normal entry turn, other fades, the final black cut, both outcomes and Night 2. Do not brighten the whole room or treat a shorter fade alone as a fix.
