# Looking back as the amphora breaks

Dec 25, 2026, 6:32:30 PM MT. Rough museum and interaction work for [T7](../12-FILM.md), R711. Lead 1176, job 558, records 499.

MEASURED: The amphora breaks into 12 moving pieces in the isolated test. The Listener starts hunting before the first piece lands. Looking back while walking kept the landing in view and still got the guard into the sarcophagus. The five original routes kept their outcomes. The [playable version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) still uses the plain jar. The new motion is only in a separate test. No gameplay camera move, new collision, sound cue or change in lighting.

## Pictures

- [1494: before contact, 50 ms and 117 ms](../../deliver/Horror%20VR%20Game%20-%201494%20-%20The%20amphora%20before%20impact%20and%20after%2050%20and%20117%20ms%20under%20a%20work%20light%20-%201280x1400.jpg). Follow the dark band around the pot. It separates with the clay. Both handles pull free and the foot slides toward the edge of the oak stand. The hunt begins in the lower view.
- [1495: 450 ms, 600 ms and one second](../../deliver/Horror%20VR%20Game%20-%201495%20-%20The%20pieces%20clearing%20the%20oak%20stand%20and%20landing%20under%20a%20work%20light%20-%201280x2100.jpg). The first pieces reach the tiles while the rim is still turning. The middle view is from the aisle. In an earlier framing the camera looked through the case. Moving the test camera, not the case, exposed 6,629 of 7,103 samples here. The stand blocks the rest.
- [1496: a glance back, left and right eyes](../../deliver/Horror%20VR%20Game%20-%201496%20-%20Looking%20back%20at%20the%20falling%20pieces%20in%20a%20stereo%20model%20test%20-%201280x2100.jpg). The guard keeps walking toward the sarcophagus. Top to bottom: when the hunt starts, as the pieces clear the stand and once they have landed. The handles are small at this distance.

MEASURED: [12 model views in eight rows](../../tools/lib/splinter-plates.mjs), with room geometry, surface images and a fixed work light. Not WebGL frames, night lighting or a headset recording. A fresh export reproduced all three JPEGs and their record byte for byte. Inspected at full size. After signing, every decoded colour value matched the original. Record SHA-256 4c59a6a02d98211befd5a94dd80821e54dcca0b71134da4ed517940b859245d2.

## The fall

The [previous test](lead-1175-vessel.md#what-changed-in-the-test) swapped the full pot for pieces already on the floor. The [new cut](../../tools/lib/splinter-R711.patch) uses the actual handles, mouth, foot and eight sections of the wall. The [mesh check](../../tools/lib/splinter-check.mjs) matched all 2,592 original triangles and 288 opposing pairs of cut faces. The 12 closed pieces have 3,168 triangles in total. The two halves of each exposed cut face one another.

The [motion](../../tools/lib/splinter-motion.mjs) starts at the body step that knocks the pot over. Each piece turns in flight, lands on its own support points and rebounds before it stops. The first wall piece hits at 584.4546 ms and the rim settles last at 959.5327 ms. These are times in the model. They do not drive the sound or the Listener.

MEASURED: the [clearance check](../../tools/lib/splinter-sweep.mjs) sampled 638 poses, including contact times, with 42,042 piece-pair tests after impact. Where a piece dipped below the tabletop, its smallest tested clearance from the stand was 10.5048 mm. The lower bounds to the walking and sprinting paths were 40.5607 mm and 43.7184 mm. No sampled point fell below the tiles beyond tolerance. Only the original handle joins registered crossings, the last at 10 ms. These are sampled checks of the two recorded paths, not a guarantee for every motion.

## The walk and the glance

On the [original walk](lead-1025-amphora.md#the-crossing), the guard turns toward cover before the first piece lands. The [stereo check](../../tools/lib/splinter-views.mjs) sampled both eyes at 70 poses on each pass. At contact the projected outline and painted region matched the intact pot at every point of each 320 by 320 grid. At 50 ms all 12 pieces had exposed samples in each eye. At step 11,556 the pieces were out of both views.

The [extra controller sequence](../../tools/lib/splinter-glance.mjs) changes the head orientation and left stick for 114 steps after the knock. It does not alter the player's controls. The largest difference in foot position at 123 comparisons was 7.057 mm. The same cues, Listener states, events and hiding outcome were recorded. One second after contact, all 12 pieces still had exposed samples in each eye, 508 samples per eye altogether. This measures line of sight, not contrast. See the [play guide](../../FLOWS.md#looking-back-at-the-break).

## The five original routes

The [replay](../../tools/lib/splinter-trace.mjs) compares the original jar and moving amphora in separate processes. The [input sequences](../../tools/lib/amphora-inputs.mjs) start at the title. The first pace is at the stand, the second is after it. Times are rule seconds since the start of the night. These are particular recorded pulls, not universal thresholds.

| Route | Pull | Hunt starts | Hidden | Listener gives up | Last state |
| --- | ---: | ---: | ---: | ---: | --- |
| Walk, walk | 201 mm | 192.25 s | 199.75 s | 213 s | Hidden |
| Sneak, walk | 201 mm | None | 200.25 s | None | Hidden |
| Walk, sprint | 201 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 204 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 205 mm | 192.25 s | 197.25 s | 208.25 s | Hidden |

MEASURED: contact on the noisy routes was step 11,528. At 11,535 the rules recorded both the knock and the hunt. Sneaking left the pot whole. The five routes matched through 4,369 frame preparations and 78,642 instance slots per version. The [fixture](../../tools/lib/vessel-load.mjs) uses real geometry with blank textures for this comparison. Full outcome SHA-256 df4b048be9f1dce76d926ebca1da4861a3584d551e4c05571f375d1b049a7841. The printed route rows are excerpts, not that full transcript.

The [draw test](../../tools/lib/splinter-draw.mjs) compared two material batches against the individual model parts: 159 samples and 998,202 vertex checks. Normal draws, skipping the first seven steps and drawing at every step in the break gave the same state at rest. Nine repeat checks, nine rewinds and 542 steady updates agreed. All three restarts showed a whole pot. The [in-memory package comparison](../../tools/lib/splinter-build.mjs) held the version marker fixed. Of 137 trial files, 133 were unchanged. The revised entry, page and two model files added 428,273 bytes overall. Control manifest 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Trial manifest b0ded88161dfde525be1739c615cfe65b9dd1cb546d7e9658cb9d27811504562.

## Repeat the check

Use this records commit with its history, project dependencies and the [original replay inputs](lead-1025-amphora.md#verification-and-recovery). Work from the repo root, one job at a time under the disk guards. Choose two unused directories under out/work. The [stager](../../tools/lib/splinter-stage.mjs) first recreates R710, then checks and applies the new patch to that scratch tree only. Do not apply it directly to the installed game. The [module loader](../../tools/lib/splinter-hook.mjs) runs in the test process only.

```sh
trial=out/work/movingPotTrial
plates=out/work/movingPotViews
node tools/lib/splinter-stage.mjs "$trial"
node tools/lib/splinter-check.mjs "$trial"
node tools/lib/splinter-sweep.mjs "$trial"
node tools/lib/splinter-trace.mjs "$trial"
node tools/lib/splinter-draw.mjs "$trial"
node tools/lib/splinter-views.mjs "$trial"
node tools/lib/splinter-build.mjs "$trial"
node tools/lib/splinter-plates.mjs write "$trial" "$plates"
node tools/lib/splinter-plates.mjs read "$trial" "$plates"
```

MEASURED: two clean folders matched on all ten files, registry SHA-256 f5c0544a5592ca8db8f33401318626e0e2175b796243e1d0825292d9dc917db5. Repeated the sweep, controller, draw, package and picture checks. Two early exports failed the cut-face winding check. The first flight had a negative stand clearance of 20.7934 mm and the room check treated the ceiling as a side obstacle. Adjusted the lift and tested overhead clearance separately. For the comparisons, kept signed zero in the binary transcript, allowed mathematically equivalent zero in a rotation and corrected the check that compared across a skipped interval. No rule change.

## The next run

R712: Check the moving N22 amphora under the actual level 3 museum lights in isolation. Compare the original and the trial in both eyes on approach, at impact, during the look back and after landing. Keep the five original routes, grip inputs, stick movement, other props, light settings and Listener timing. Do not install on the strength of work-light pictures. If the browser reserve is still unavailable, prepare and verify the isolated game-light replay inputs, then continue independent rough build work.

Use the normal walk as a control. Check the whole silhouette, the patterned surface at the changeover, shadows, the last bounce, the original quiet pass and the first frame of the next night. In motion, check whether the pieces spread too evenly at the start. Do not force a head turn to keep the action in view. Keep [the cloud rules](../addenda/03-cloud-only.md) and the earlier refusal in force.

UNKNOWN: contrast and motion at night, headset comfort, hardware performance, hosted revision and signed-out Quest access. No fresh review, phase gate or quality round.
