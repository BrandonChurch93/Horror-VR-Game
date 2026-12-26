# The empty crate and the van

Dec 25, 8:19:12 PM MT, job 561, lead 1179. MEASURED in two emulated Quest 3 visits to the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87): The guard reached the same van grip on both runs. With the flashlight off, the guard hid at 59 s and the Lamplighter gave up at 66.25 s. Switching it on at the start of the sprint led to a catch at 57.75 s, before the guard got under the van. The first sighting was the same. Light changed how long the Lamplighter could follow, not when it woke.

## Pictures

Each row is the moving game view, left eye then right, 640 by 640 each. The captions use a separate 60 px strip. No added exposure, repositioned actors, removed walls or replacement cameras. The figure is a stand-in. For [T5](../12-FILM.md#L13), the useful moment is the second row of 1505 followed by the third: the legs disappear and the light moves on.

- [1503. Looking into the empty crate](../../deliver/Horror%20VR%20Game%20-%201503%20-%20The%20empty%20crate%20in%20the%20Loading%20dock%20with%20the%20flashlight%20on%20and%20off%20in%20emulated%20VR%20-%201280x1400.jpg). At 30.25 s the beam picks out the wood inside. At 31.25 s the same back wall is almost black. This tall crate is not the H1 hide.
- [1504. The Lamplighter turns toward the guard](../../deliver/Horror%20VR%20Game%20-%201504%20-%20Lamplighter%20stand-in%20at%20the%20delivery%20van%20as%20the%20sprint%20starts%20in%20emulated%20VR%20-%201280x2100.jpg). At 50 s its bulb hangs beside the crate. At 55 s the guard starts running. At 55.25 s the van blocks both views of the figure.
- [1505. The escape](../../deliver/Horror%20VR%20Game%20-%201505%20-%20Left%20grip%20and%20the%20Lamplighter%20search%20from%20under%20the%20van%20in%20emulated%20VR%20-%201280x2100.jpg). Left grip, then the search at 59.5 and 60.5 s. Look past the bright exit bar, between the wheels. The glow alone does not locate the hunter's head.
- [1506. The catch](../../deliver/Horror%20VR%20Game%20-%201506%20-%20Switching%20on%20the%20flashlight%20and%20getting%20caught%20on%20the%20way%20under%20the%20van%20in%20emulated%20VR%20-%201280x2100.jpg). Same sprint and grip, right trigger pressed once more. The last row is 22 steps into the lunge, not the first frame of contact. The face is in view, but the bulb is no longer visible.

The [play guide](../../FLOWS.md#the-empty-crate-and-the-van) follows the same route. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, 26 s, with flashes at 13–14.5 s. It does not show this test.

## What the Lamplighter detects

MEASURED: both visits started in the Security office on seed 7. H1 was closed and H2 open. The [stick route](../../tools/lib/amber-route.mjs) walks to the crate, tests the flashlight, turns back toward the van and starts the sprint at the marked corner. The left glove reaches down as the head dips. No teleport, enemy placement or automatic turn toward a target.

The [input comparison](../../tools/lib/amber-check.mjs) covered 118 packets through contact. The only differing control was the right trigger on step 3,301. Both guards squeezed the left grip on step 3,452 at the same point (3.8, 0.5, 6 m). Both issued the H2 request on step 3,465. On 3,466 the dark run entered cover and the lit run was caught getting in. The lit night report recorded the Lamplighter, no completed hides and no win. The dark run reached the hidden state on step 3,541 and stayed there through 67.5 s, the end of the test. That is an escape, not a win at dawn.

Movement runs at 60 steps per simulated second. The rules sample every 15 steps. At 55 s the hunter's own lamp found the guard at 3.747666 m with the flashlight still off at the decision. The next drawing already shows the extra trigger on the lit run. At 55.25 s the direct line crossed 1.217193 m of the van footprint, but the walking route was only 4.047 m, within the [8 m glow rule](../../config/rules.json#L63). The [sight replay](../../tools/lib/chiller-sight.mjs) separates this rule from the beam and the hunter's own lamp. Glow does not require a clear straight line.

On the dark run the hunter went to the last known position, searched from 56.25 s and returned to patrol at 66.25 s. Its closest sampled position during hiding was 3.150158 m from H2 at 59.5 s. On the lit run glow alone kept the chase going on eight blocked decisions (55.25, 55.5, 55.75, 56, 56.25, 56.5, 56.75, 57 s). The line cleared at 57.25 s. The chase then reached the guard before the entry could finish. The tablet and room light were off in both runs.

The table uses the positions at the decision, before that move. Range is straight-line separation, path is walking distance, solid is distance inside blocked sight cells and van is the independent intersection with the vehicle footprint. All distances are metres. State is the hunter's mode after the decision. A path through solid cells here need not block the view from an eye below the sill.

| Run | Time (s) | Range | Path | Solid | Van | Detection | State |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| dark | 55 | 3.747666 | 4.23 | 0 | 0 | lamp | chase |
| dark | 55.25 | 3.395355 | 4.047 | 1.217193 | 1.217193 | none | goto |
| dark | 55.5 | 3.378969 | 4.347 | 1.444188 | 1.444188 | none | goto |
| dark | 55.75 | 3.114972 | 4.160333 | 1.412019 | 1.412019 | none | goto |
| dark | 56 | 2.979024 | 4.120333 | 2.143719 | 2.143719 | none | goto |
| dark | 56.25 | 3.718348 | 4.866333 | 1.877156 | 1.877156 | none | search |
| dark | 56.5 | 4.620305 | 5.743333 | 2.5272 | 2.5272 | none | search |
| dark | 56.75 | 4.500285 | 6.367174 | 2.934887 | 2.934887 | none | search |
| dark | 57 | 4.369183 | 6.620174 | 2.760611 | 2.760611 | none | search |
| dark | 57.25 | 4.212285 | 6.659174 | 2.558607 | 2.558607 | none | search |
| dark | 57.5 | 4.038271 | 7.114174 | 2.400963 | 2.400963 | none | search |
| dark | 57.75 | 3.913996 | 7.517 | 2.289395 | 2.289395 | none | search |
| light | 55 | 3.747666 | 4.23 | 0 | 0 | lamp | chase |
| light | 55.25 | 3.395355 | 4.047 | 1.217193 | 1.217193 | glow | chase |
| light | 55.5 | 3.378969 | 4.347 | 1.444188 | 1.444188 | glow | chase |
| light | 55.75 | 3.114972 | 4.160333 | 1.412019 | 1.412019 | glow | chase |
| light | 56 | 2.979024 | 4.120333 | 2.143719 | 2.143719 | glow | chase |
| light | 56.25 | 3.405307 | 4.420333 | 1.916351 | 1.916351 | glow | chase |
| light | 56.5 | 3.671736 | 4.720333 | 2.157318 | 2.157318 | glow | chase |
| light | 56.75 | 3.4053 | 4.189174 | 1.582324 | 1.582324 | glow | chase |
| light | 57 | 3.139642 | 3.489374 | 0.275331 | 0.275331 | glow | chase |
| light | 57.25 | 2.672035 | 2.789374 | 0 | 0 | glow + beam + lamp | chase |
| light | 57.5 | 1.98727 | 2.089374 | 0 | 0 | glow + beam + lamp | chase |
| light | 57.75 | 1.3372 | 1.3372 | 0 | 0 | glow + beam + lamp | chase |

## What the guard sees

MEASURED: at the empty crate the two central rays hit its inside back. The [fixed-room projection](../../tools/lib/amber-eyes.mjs) assigned 64,750 / 64,750 samples to that plane in the left / right eye. The arithmetic mean of the corresponding live RGB values on a 0–255 scale fell from 66.789 / 66.777 with the beam to 10.645 / 10.644 without. Both views had the same eye transforms. This identifies the modelled plane, not every foreground object.

At 55.25 s the bulb centre was inside both fields of view but behind the van. Removing the entire figure at that instant changed no pixel in either eye. At 59.5 s 1,143 / 1,179 strong body pixels showed through the gap. There were no strong body samples in the head projection and no visible bulb. Removing the VR lining in a paused diagnostic raised the body counts only to 1,184 / 1,213. At 60.5 s even taking out the lining revealed no body, while the moving amber light still affected 8,093 / 9,197 samples.

MEASURED: at 59.5 s the light affected 37,198 / 39,407 amber samples away from the figure. On a 16 px grid, 88 of 116 left and 100 of 129 right paths from the bulb to a modelled floor point crossed van triangles first. UNKNOWN: exactly which visible surfaces received those pixels. This flags a possible light leak, not proof that those pixels all belong to the floor. The ray test uses the solid room, not a surface identifier from the renderer.

## The interrupted entry

MEASURED: as the guard reached down, the projected prompt bounds went outside the right eye at step 3,436 and both eyes at 3,441. They fit again at the grip. A clipped bound does not prove which letters a person missed.

At step 3,465 the eyes were 1 m up. One step later the entry cut was fully black in both runs and the eye height was already 0.30 m. The displayed position was still at z = 6.466667 m, outside the van's 6 m edge. The game had not yet switched on the hide lining. In the caught run the entry stopped there. The initial black frame was the entry cut, not the ending blackout.

The bulb showed in both eyes at +12/60 s, centre height 0.20623 m. At +17, +22, +42 and +84 steps its centre was at −0.288915, −0.524472, −0.456021 and −0.403071 m. Even the upper radius bound of 0.06 × 2.7 m puts the whole bulb below the floor at those four poses. The centre was outside both frames at +17 and +22. At +42 and +84 it projected inside both frames but both rays hit the floor first. The head still registered in both eyes. The catch cut to black at +85. These are sampled poses, not a claim about every intervening frame.

The [observer](../../tools/lib/amber-live.mjs) saves the moving frame and verifies it against held and restored draws. Only stopped comparisons omit the figure, bulb, spotlight or lining. The [body mask](../../tools/lib/lattice-eyes.mjs) excludes differences caused by removing the bulb. Strong means a change greater than three levels in mean RGB. Amber requires a strong positive change with red greater than green, green greater than blue, blue nonnegative, and no body or bulb difference. It measures light from the hunter's spotlight, not the rule that detects the guard's flashlight. Dashes mean no comparison was requested. A centre ray outside the frame cannot establish occlusion. Times with a plus sign are measured from contact.

| Run | Time | Step | Hunter | Bulb centre, L / R | Strong body, L / R | Strong bulb, L / R | Amber, L / R | Strong body without lining, L / R |
| --- | --- | ---: | --- | --- | ---: | ---: | ---: | ---: |
| dark | 30.25 s | 1824 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| dark | 31.25 s | 1885 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| dark | 34.5 s | 2076 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| dark | 49.75 s | 3000 | dormant | asleep | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 50 s | 3001 | patrol | clear / clear | 3,113 / 3,075 | 89 / 89 | 33,592 / 35,601 | — |
| dark | 54.75 s | 3300 | patrol | clear / clear | 4,740 / 4,726 | 109 / 160 | 44,464 / 48,784 | — |
| dark | 55 s | 3301 | chase | clear / clear | 4,201 / 4,270 | 110 / 158 | 36,949 / 40,544 | — |
| dark | 55.25 s | 3316 | goto | van / van | 0 / 0 | 0 / 0 | 143 / 175 | — |
| dark | 55.5 s | 3331 | goto | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 55.75 s | 3346 | goto | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 56 s | 3361 | goto | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 56.25 s | 3376 | search | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 56.5 s | 3391 | search | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| dark | 57.5 s | 3451 | search | outside / outside | 0 / 0 | 0 / 0 | — | — |
| dark | 57.5 s | 3452 | search | outside / outside | 0 / 0 | 0 / 0 | — | — |
| dark | 57.5 s | 3465 | search | van / van | 0 / 0 | 0 / 0 | — | — |
| dark | 57.75 s | 3466 | search | van / van | 0 / 0 | 0 / 0 | — | — |
| dark | 59 s | 3541 | search | van / van | 0 / 0 | 0 / 0 | — | — |
| dark | 59.5 s | 3571 | search | van / van | 1,143 / 1,179 | 0 / 0 | 37,198 / 39,407 | 1,184 / 1,213 |
| dark | 60 s | 3601 | search | van / van | 817 / 834 | 0 / 0 | 15,323 / 16,770 | 858 / 871 |
| dark | 60.5 s | 3631 | search | van / van | 0 / 0 | 0 / 0 | 8,093 / 9,197 | 0 / 0 |
| dark | 61.5 s | 3691 | search | outside / outside | 1,859 / 2,217 | 0 / 0 | — | 1,902 / 2,277 |
| dark | 62.5 s | 3751 | search | outside / outside | 0 / 0 | 0 / 0 | — | 0 / 0 |
| dark | 66.25 s | 3976 | patrol | van / van | 137 / 214 | 0 / 0 | — | — |
| dark | 67.5 s | 4051 | patrol | van / van | 446 / 463 | 0 / 0 | — | — |
| light | 30.25 s | 1824 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| light | 31.25 s | 1885 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| light | 34.5 s | 2076 | dormant | asleep | 0 / 0 | 0 / 0 | — | — |
| light | 49.75 s | 3000 | dormant | asleep | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 50 s | 3001 | patrol | clear / clear | 3,113 / 3,075 | 89 / 89 | 33,592 / 35,601 | — |
| light | 54.75 s | 3300 | patrol | clear / clear | 4,740 / 4,726 | 109 / 160 | 44,464 / 48,784 | — |
| light | 55 s | 3301 | chase | clear / clear | 5,886 / 5,919 | 110 / 158 | 37,063 / 40,627 | — |
| light | 55.25 s | 3316 | chase | van / van | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 55.5 s | 3331 | chase | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 55.75 s | 3346 | chase | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 56 s | 3361 | chase | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 56.25 s | 3376 | chase | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 56.5 s | 3391 | chase | outside / outside | 0 / 0 | 0 / 0 | 0 / 0 | — |
| light | 57.5 s | 3451 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |
| light | 57.5 s | 3452 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |
| light | 57.5 s | 3465 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |
| light | 57.75 s | 3466 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |
| light | +1/60 s | 3466 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |
| light | +6/60 s | 3466 | chase | outside / outside | 5,714 / 11,963 | 3,947 / 7,954 | — | — |
| light | +12/60 s | 3466 | chase | clear / clear | 59,469 / 59,013 | 41,135 / 41,066 | — | — |
| light | +17/60 s | 3466 | chase | outside / outside | 142,873 / 141,908 | 0 / 0 | — | — |
| light | +22/60 s | 3466 | chase | outside / outside | 229,040 / 225,594 | 0 / 0 | — | — |
| light | +42/60 s | 3466 | chase | dock_floor / dock_floor | 267,556 / 265,736 | 0 / 0 | — | — |
| light | +84/60 s | 3466 | chase | dock_floor / dock_floor | 272,439 / 271,548 | 0 / 0 | — | — |
| light | +85/60 s | 3466 | chase | outside / outside | 0 / 0 | 0 / 0 | — | — |

## Repeat the check

Use the game files at 856034ec4579f9cd9f31c101ff161e378db49e87 with the test tools from this record. The [capture](../../tools/lib/amber-run.mjs) checks the installed package in memory. The desktop client first reached the office at 12:05 AM on the game clock, 124 replies checked. The two fresh WebXR visits used Chromium 1255, Playwright Core 1.59.1, iwer 2.9.2 and SwiftShader. The [stills](../../tools/lib/amber-stills.mjs) used sharp 0.35.4. No physical Quest, cloud GPU benchmark, film render or deployment.

Run one monitored job at a time from the project root. The first command requires the live lead's exclusive xrGlance renderer slot, its normal reservation and two fresh destinations directly under out/work. NEW is the visit directory and PAGES is the picture directory. Use different unused names for a new recording. To check an existing pair of visits skip run. To compare existing pictures skip write. The read and analysis commands do not start another night.

```sh
node tools/lib/amber-run.mjs run out/work/NEW
node tools/lib/amber-run.mjs read out/work/NEW
node tools/lib/amber-check.mjs out/work/NEW
node tools/lib/amber-eyes.mjs out/work/NEW
node tools/lib/amber-stills.mjs write out/work/NEW out/work/PAGES
node tools/lib/amber-stills.mjs read out/work/NEW out/work/PAGES
```

MEASURED: 138 / 126 controller packets, 271 / 232 rule callbacks and 25 stereo observations per visit. Each visit checked 126 requests for 125 distinct resources. The archive held 99 unique stereo layers in 17,936,496 bytes including metadata. The first rule check expected the completed 1.2 s entry timer to clamp to zero. It actually retained the remainder after five 0.25 s ticks. The first floor test distinguished negative from positive zero. Corrected the checks and read the same recordings again. No new play result or game code change.

SHA-256 receipts for the tested files and derived records:

- Installed package 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Dock mesh d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123.
- Input programs e91a0aab3c62a266a291bf56c9378c3831699b4e4527684faf71ec1edbd15470. Dark visit cda844d9f4eb38d5c677ce460de6425c55330a1d25f530e60a72d2bdd80e3ed3. Lit visit 540a62809e7ffe46143a0be49e66e0c6be380ed910e1d53deef120e7a549351f.
- Metadata 10916708840f4f4aa55aa9e3a416a8de63ca123f5a82cfd98260efcd12883679. Stereo bytes d8691c1f5d8e13198674093c4003d444708b3da5c5ac352ef8ebb062aa1149bb.
- Controls and rules b03427eff9dd753467edc6680dc52eb15064357219d1a9975ff4630db8a567cb. Eye measurements 85913d33808e477e361c24792c5738e9f07777099c7f708dae05a188250953a4.
- Four-picture record d34063dd3c4fd256a09746ff8b3ee559d8ada7c8bfb5ebcc7592d83f7fe4fc05. The four original JPGs rebuilt byte for byte and the decoded RGB matched the attached copies.

## The next run

Keep the chase rules and the van as they are. Test the interrupted entry separately: the view drops while the guard is still outside, and the bulb goes below the floor during the lunge. R715: In isolation, test keeping the player's existing height when the Lamplighter catches the guard on the very first step into H2, still outside the van. Compare both eyes from the last free step through the cut to black. Preserve head control, the roof and floor guards, the entire dark escape, later entries, other hides, other catches and all rule timings. Reject the change if it reveals a height jump, unsafe clearance or a new obstruction.
