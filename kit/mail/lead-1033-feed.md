# The first picture when Camera 4 comes back

Dec 21, 2026, 9:40:00 AM MT. Lead 1033, job 415. Rough Phase 5. R527 and R528.

MEASURED: after the guard got the recorder working again, Camera 4 showed the Statue on its plinth for one sampled view. It had already walked into the Armour hall. The player had a reason to trust the wrong room, just when the tablet was also hiding the recorder light. [Picture 1006](../../deliver/Horror%20VR%20Game%20-%201006%20-%20The%20Statue%20stand-in%20on%20Camera%204%20before%20and%20after%20the%20fix%20and%20a%20switch%20to%20Camera%205%20in%20emulated%20VR%20-%201280x2100.jpg) compares the first view on each build. In the new game the plinth is empty as soon as the picture returns.

## Both eyes

MEASURED: seed 248, same walk from the title, same controls on the original and the second revision. Start from the [recorder visit](lead-1032-recorder.md#the-return-to-the-office) and omit the two presses that would lower and reopen the tablet. The recorder failed at 26.75 s. We last saw the Sculpture court before the failure at 26.50 s. When the guard held the button for eight seconds, the repair completed at 49.50 s, on step 2,971. The Statue's position changed from (9.60, 0.50, 35.40) in the court to (14.73, 0, 21.39) in the Armour hall. The two remaining stand-ins had the same readings.

We saved the first visible picture without touching it. Then we asked for a new picture of that same scene twice without advancing the game or changing a controller. Both redraws matched on both builds. These draw counts are cumulative, not the number of new feeds made during the failure.

| Camera 4, same step in each build | Original | Second revision |
| --- | ---: | ---: |
| Last picture count before outage | 6 | 6 |
| New camera pictures in 57 views of the outage message | 0 | 0 |
| Count on first clear tablet view | 6 | 7 |
| Pixels differing from fresh draw, left eye | 80 | 0 |
| Pixels differing from fresh draw, right eye | 96 | 0 |
| Pixels differing between fresh draws, either eye | 0 | 0 |

MEASURED: all differences between the first pictures were confined to the Statue's position in the feed. The other eight saved stereo pairs matched across the two games. Camera 5 showed Antiquities at step 3,078 on both. These are lossless screen-buffer checks, not measurements on the enlarged JPEG. The two forced draws affect subsequent picture counts, so we did not infer natural refresh timing from those later samples.

There were 116 player input packets and two diagnostic redraws per visit, 118 readings in total. Each eye was recorded at 640 × 640 with Chromium 159.0.8154.6, IWER 2.9.2, Quest 3 emulation and SwiftShader. Sound was off. Seed 132 was not sufficient to prove stale pixels: the camera counter lagged but the recorded scene did not change. We kept that control.

## What changed

The [tablet](../../src/game/tablet.js) has two limits. One counts body steps until the next feed request. The other limits how often the same camera may redraw. Neither counter should carry a pre-outage picture across a “No picture” message. The first change reset only the first counter. The second also discarded the last draw time. The usual limits still apply after the first picture. We left the camera buttons, blackout text, lens, warning timing, room lighting, actors, repair and night rules alone.

MEASURED: these separate checks use render-call tags, not pixel comparisons. A stale case means at least one view after the card cleared still carried a tag from before the failure.

| Check | Original | First revision | Second revision |
| --- | ---: | ---: | ---: |
| Replays with obsolete tags in 23 seed 132 variations | 12 | 0 | 0 |
| Sparse-view cases with obsolete tags in 40 tests | 30 | 6 | 0 |
| Server message, live-rate cases with an obsolete tag | 73 of 672 | 0 of 672 | 0 of 672 |
| Haze message, live-rate cases with an obsolete tag | 73 of 672 | 0 of 672 | 0 of 672 |

The 23 checks replay the actual night with six starting offsets, different draw intervals, lowering and reopening the tablet, changing camera and a headset-mode check. The 40 smaller tests create camera and haze failures directly in the tablet's input. They include cases in which the game advances without a single view during the outage. That is why the first revision was not enough, even though it passed the ordinary visits.

MEASURED: on the second revision we also tested 8,100 compressed timing cases per message. None exposed an earlier tag. The two earlier products ran only the shorter compressed comparison here, 600 per message. Changing the camera away and back, or lowering and raising the tablet within the failure, also returned fresh on the second revision. The installed [70-row timing check](../../tools/lib/tablet-outage-pace.mjs) and [23-night check](../../tools/lib/tablet-outage-night.mjs) reproduced the isolated observations. This is not a measured headset frame rate or an actual Workshop visit.

MEASURED: of eleven [recorder controls](../../tools/lib/recorder-input.mjs), only keeping Camera 4 up throughout changed draw requests. The first request moved from two steps after repair to the repair step. Requests on that path were six steps apart thereafter. Switching to Camera 5 still requested it immediately. The normalized controls excluding picture requests and wording shared digest `50850803dcc28d94661152c4625b5964d0eff6bc8864e5aa04edcb6379ca7e92`. The recorder, hoist, phone and fire alarm replays ran with the revised checks.

## Remaining hand problem

MEASURED: [picture 1005](../../deliver/Horror%20VR%20Game%20-%201005%20-%20Camera%204%20going%20dark%20and%20the%20last%20moment%20of%20the%20recorder%20repair%20in%20emulated%20VR%20-%201280x2100.jpg), bottom row. With 7.75 s of work done, the instruction and timer sit over the top of the tablet, crossing the camera buttons. With the head angled down at the repair, the raised screen also hides the indicator at completion. We can see it again after looking up and moving the hand away. The lower-tablet route in [the earlier check](lead-1032-recorder.md#both-eyes) remains the easier way to see the light. This is separate from the one-metre text and aiming-ring overlap.

The tablet follows the working hand, not a fixed physical side. The [hand mapping](../../src/xr/numbers.js#L62) gives the left hand the tablet with the flashlight on the right, and swaps them on the left-flashlight setting. The sticks do not swap. Keep R389 and R506 open. No automatic tablet drop, forced camera switch or instruction relocation was included here.

## Two cue descriptions

MEASURED: Sound changed only two parenthetical instructions in the cue sheet. [J11](../../src/audio/CUES.md#L102) now says to hold the recorder button until the timer ends. [J5](../../src/audio/CUES.md#L72) says to hold the hoist button until the alarm stops. The two lines match the [player instructions](../../src/game/input.js#L148). No recording, synthesis, gain, timing or runtime audio change. ElevenLabs 0 of 0.

## Verification and recovery

MEASURED: the original game was `b0adaf0ec11196af0052a6a0e4bfe8443d33d86a`. Its records-only successor `3763ab1d6c24b1c7fd83c0e1ab7cf428f79913a8` was verified on GitHub. The first isolated merge `13a6bd8b8de3443bc0c362ec6d4822940c5ad3b9` remains local. The tested merge `f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1`, tree `e6ccd479db38cebdb5d975840acccc2e58009374`, joins the two Sound commits `558c18c0130ac9f664b4632f449db46bca09c243` and `71603d58c3708b078225838e27347ec6e1a022d3` to Night's `82bb846b5cc21934112b4e38eea70e82322050f0` and `0af6bfac629cfdf8e62ae843e1c5ece0ffaf96d4`. Only the tablet and cue list changed from the previous build before adding the QA tools and records.

Both isolated packages passed the hand (131), XR (124), spring (112) and rest (356) tests. Five Film samples matched the earlier hashes in normal order, reverse order and a fresh page. The three smoke modes had empty error lists. The normal browser client reached the Security office on both builds. The second merge also passed all 26 independent desktop flow checks. The installed six QA files matched the tested bytes. See [replay steps](../../FLOWS.md#first-camera-view-after-an-outage). No new film cut was rendered.

| Preserved input or result | SHA-256 |
| --- | --- |
| Controller packets | `34bd30278591ace1200ad40b53c72070e493103ed1e910584bc7637f1273b951` |
| Browser program | `368ddf775cd8c9720b86dadc944c105527d14717e08f4d8035610f50bd1cea9c` |
| Old visit | `d13c1d8770ef9f86a854ef8796156ad3ece704d0c022898d0ff6d2a69c8975da` |
| New visit | `5d581fc8a1bf28243855629f5712f6f36d4cdd410c2074de0303c009f768a90b` |
| First returned RGB, old | `7423e1a454920948dbc5671a1fcfbb4a2d581da2df94f93ac98eda9b272311f0` |
| First returned RGB, new and both fresh checks | `4553523b54706591f7b8ef06d381f1d5309965ceea28f34591a1e8332d59a8ba` |
| Two-picture recipe with crop and row locations | `cfc7a157607b8c9ecab04c91793d17ed17578d3364fa94ad7b54f41e7477194f` |
| Checked local inputs and reports | `fdf678879b7f94da210cacab16c5b7b5f0ebc13d7c155d556aaa5acd711d56f2` |
| Pre-records evidence list | `57e164cee8c5949076de113c7cc77461a589c9d3d9ed7999bc8e7b2056187f7e` |

MEASURED: the two 1,280 × 2,100 JPEGs use unbrightened images. Each row was inspected at 1,280 × 700, and each signed copy matched the delivered RGB. Picture 1005 has two 2× views and a full-width stereo view. Picture 1006 has two 8× details and a 2× view. The already finished Preview 06 is a separate, silent desktop night. Flashing lights at 13–14.5 seconds.

The following exceptions are retained, not counted as passing checks:

- The original hand driver tried a vector operation the emulator did not implement. STATED by Hand-play: no game step ran. The corrected launch produced the seed 132 control.
- MEASURED: 415steady expected Camera 4 at +2, but the first revision asked at +0. The updated check keeps +2 mandatory when run against the old build. It requires +0 on the new one.
- MEASURED: 415incoming could not find a test-only desktop tool inside the reduced package. 415incomingGit verified all six files against the actual Git tree instead.
- MEASURED: 415copyEyes indexed the two held redraws as if they were controller packets. 415copyRows excluded them from the input lookup only. Camera 5 packet 112 now resolves to step 3,078 at 51.25 s. Both held draws remain in the evidence.
- MEASURED: 415previousCopies restored all eight prior scratch JPEGs, then checked the old manifest against the new recorder reader. 415priorMedia used the exact reader from records 355. Both old lists verified, as did the new one.

MEASURED: recovered 49 retired PNGs byte for byte from storage415, saving 18,388,398 bytes before metadata. The 361 inactive console receipts, including failures, and 30 detached picture copies were read back from lossless archives. The original Git objects, approved pictures, prior deliveries and both isolated products remain available. The temporary archive of eight status 324 scratch images has also been restored. Preserve the readers, differences, catalogs and all base images. Keep testing one heavy job at a time. Use the same software renderer for these comparisons; use the managed GPU for new work that needs it.

## Next check

STATED plan: R529, the Workshop climate alarm. Try the [seed 83 mist route](lead-956-mist.md) first. Use [the seed 127 wrist test](lead-1017-wrists.md#compiled-visits) as a separate control, not as the same night. Read the haze message, lower the tablet, press reset with the free index finger and actually turn the dial. Compare releasing and regripping without a turn. Watch the warning, timer, repair event and first restored camera view in each eye. Check the opposite flashlight setting separately. No teleport or direct placement.

UNKNOWN: real-headset comfort, legibility and frame cost, other poses, repeated outages within one night and what the private preview serves. This was not a Phase 5 gate, a visual score, a sound approval or a film review.
