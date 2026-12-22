# Leaving the Armour hall sentry box

MEASURED · Dec 22, 4:51:24 AM MT · Lead 1060 · R584 · d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15

When you push the sentry box open, the exit instruction now sits to the side of the handle. At 149 mm, just short of triggering the exit, the old lettering and handle shared 100 pixels in the left eye and 130 in the right. They now share none. The same left-hand push still leads to a Statue catch if you run immediately and a successful recorder repair if you wait another 36 seconds. These are two recorded paths in emulated VR, not a physical Quest test or a general visibility pass.

## What the player sees

- [1101 · Pushing the handle](../../deliver/Horror%20VR%20Game%20-%201101%20-%20Sentry%20box%20handle%20at%20149%20mm%20before%20and%20after%20the%20VR%20instruction%20moved%20-%201280x2100.jpg). Compare the first two pairs at the same 149 mm hold. In the third pair the controller has moved another 2 mm and the game has registered one exit.
- [1102 · Letting go and running](../../deliver/Horror%20VR%20Game%20-%201102%20-%20Letting%20go%20of%20the%20sentry%20box%20handle%20and%20running%20past%20the%20cannon%20in%20emulated%20VR%20-%201280x2100.jpg). The same release before and after the change, then the guard running past the cannon. This is the delayed departure.
- [1103 · Two outcomes](../../deliver/Horror%20VR%20Game%20-%201103%20-%20Statue%20stand-in%20catching%20the%20early%20run%20and%20the%20recorder%20fixed%20on%20the%20later%20run%20in%20emulated%20VR%20-%201280x2100.jpg). Five movement steps before the Statue catches the immediate sprint, then the first contact. The last pair is from the separate, later run: the recorder light is green.

MEASURED: the pictures show the normal game draws. No crops, gain, interpolation or diagnostic layers. Each 1280 × 2100 JPG has three pairs of 640 × 640 eyes with a separate 60 px caption above each pair. All three were read at full size before sharing and checked against their source frames afterward. Assembly record d3ec67bd45ff65ba9a18c2fb73781567504d0ecb4cdfccac281aac39f0137c08.

[Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, not footage of this fix. It includes flashing lights at 13–14.5 s.

## The exit instruction

The exit instruction sits on the dark inner wall, below the sentry slit. In the recorded view it wraps onto two lines, both before and after the change. The [VR adapter](../../src/xr/index.js) asks for a shift only when the player is hidden, the tablet is down, the edge interaction is active and the line shown is the game's own prompt. The [settings](../../src/xr/numbers.js) name H11 only. The direction comes from the hand assigned to operate the door, not a search for the word “Left”.

On the front wall the [placement rule](../../src/xr/words.js) keeps the middle of the line at least 60 mm off centre, away from the operating hand, while the guard looks within 12° of straight out. It eases back to the original placement by 35°. No extra text, size change, new light, change of hand target, switch across the grip, narrowed opening or repositioning of the player. The top stays 10 mm below the soft edge of the slit. It moves with the wall placement, not the face.

MEASURED: the [placement check](../../tools/lib/sentry-exit-board.mjs) swept both hand roles from −180° to +180° in half-degree increments, at three lateral and two depth offsets. Of 8,652 cases, 1,012 changed. The 5,868 other-wall cases were unchanged, as were the 1,116 front-wall cases at or beyond 35°. Thirty-one exclusion contexts per role included the other 22 hiding spots, raised tablet and inactive edge. The earlier 148 turn cases and 18 board checks passed. In the recordings, 207 immediate and 243 delayed controller packets moved the line. Each run retained the original placement on all 11 hidden tablet packets. Both eye projections stayed inside the view for the moved packets.

Only the left grip was recorded in stereo on this route. The glove and the unlit hall remain dark in the original views, and the temporary handle is still a flat bar. Reversing the assignment was tested for geometry, not right-hand readability or ease of reach.

## Where the words land

The [earlier colour check](lead-1059-locker.md#next-playable-step) saw a 2 px gap in the remaining amber and pale colours. It could not measure the dark outline, blending or the grip beneath it. Here the [observer](../../tools/lib/sentry-exit-live.mjs) took the normal view, removed the Statue, and restored it. At each of five frozen positions it also drew without text, without text and gloves, without text and grip, without all three, without just the grip, then with everything restored. The input, clock and game state remained fixed during these comparisons.

The [pixel comparison](../../tools/lib/sentry-exit-pixels.mjs) reads the lossless colours before JPG encoding. A pixel counts if any RGB channel changes when that draw is omitted. The grip test compares the two images without text, first with gloves and then without them. Another test removes the grip with the line still present. The [independent reader](../../tools/lib/sentry-exit-clearance.mjs) reassembles the observations without using the first reader and verifies the grip, hands and Statue separately.

Each entry is left / right, measured per 640 px eye. Overlap counts shared pixels. Distance is the nearest pair of pixel centres in the larger of the horizontal and vertical separations. Zero means an overlap. It is not a count of completely empty rows.

| Departure | Movement step | Hand / edge mm | Held | Old overlap | New overlap | New grip distance px | New glove distance px | Statue pixels |
| --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| rush | 32546 | 0 / 0 | yes | 0 / 0 | 0 / 0 | 42 / 47 | 37 / 41 | 1963 / 1960 |
| rush | 32568 | 149 / 149 | yes | 100 / 130 | 0 / 0 | 27 / 24 | 12 / 13 | 1865 / 1849 |
| rush | 32569 | 151 / 150 | yes | 103 / 131 | 0 / 0 | 27 / 24 | 13 / 13 | 1865 / 1850 |
| rush | 32571 | 151 / 150 | yes | 103 / 131 | 0 / 0 | 27 / 24 | 13 / 13 | 1865 / 1850 |
| rush | 32572 | 151 / 143.75 | no | 87 / 108 | 0 / 0 | 28 / 25 | 24 / 21 | 1877 / 1850 |
| wait | 34706 | 0 / 0 | yes | 0 / 0 | 0 / 0 | 42 / 47 | 37 / 41 | 0 / 0 |
| wait | 34728 | 149 / 149 | yes | 100 / 130 | 0 / 0 | 27 / 24 | 12 / 13 | 0 / 0 |
| wait | 34729 | 151 / 150 | yes | 103 / 131 | 0 / 0 | 27 / 24 | 13 / 13 | 0 / 0 |
| wait | 34731 | 151 / 150 | yes | 103 / 131 | 0 / 0 | 27 / 24 | 13 / 13 | 0 / 0 |
| wait | 34732 | 151 / 143.75 | no | 87 / 108 | 0 / 0 | 28 / 25 | 24 / 21 | 0 / 0 |

MEASURED: at 149 mm the grip occupied 3,200 / 3,502 pixels and the old line touched 100 / 130 of them. Only 22 / 27 of those intersections were pale by the earlier colour test. The old instruction affected the grip but never erased its entire contribution at any one of these pixels. Moving the line left the grip, gloves, texture, camera and everything beneath the text unchanged. The new minimum distance at the hold is 27 / 24 px.

At the immediate hold, removing the Statue changed 1,865 / 1,849 pixels. The exact colour difference was unchanged by the fix. That is a contribution through the slit, not proof of a readable head. During the five delayed grip poses there were no changed Statue pixels, so there was no distance to measure. This is not evidence of an unobstructed view. The independent controls found 85,579 / 81,362 changed pixels five steps before contact and 186,415 / 204,833 changed pixels at contact.

## The same two departures

Use [the original night](lead-1057-return.md#leaving-the-sentry-box) with seed 19. The Workshop and Armour hall repairs, three hiding entries, recorder failure and approach to the inner handle all played from the title. No teleport, clock skip, placed patrol or saved-state jump. Times in this section are seconds on the simulation clock.

| Departure | Grip | Hold 149 mm | Push 151 mm | Last held | First open | Start exit s | Free s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 32546 | 32568 | 32569 | 32571 | 32572 | 543 | 543.75 |
| wait | 34706 | 34728 | 34729 | 34731 | 34732 | 579 | 579.75 |

Correction to the [earlier locator](lead-1059-locker.md#next-playable-step): 32571 and 34731 are the last held positions. The first rows with the button up are 32572 and 34732. At 149 mm the request count remained five. At 151 mm the handle stopped at 150 mm and the count rose to six. It stayed there on release as the handle returned to 143.75 mm. Neither run added a second exit. The controller moved first, then the next rule update took the request. The 45-step exit motion and the fade were preserved.

- Immediate: the guard ran 6 m. The Statue started hunting at 544.5 s and caught the guard at 545.5 s. The report after blackout was “Night 1: The Statue caught you at 4:32 AM, with 2 of 3 faults fixed.”
- Delayed: the guard spent another 36 s in cover, ran past the cannon, crossed the court, and restarted the recorder in the Security office at 602.5 s. All three faults were fixed. Cameras 4 and 5 worked again. The test ended at 606.25 s before dawn. This is not a claim that any 36 s wait is safe.

The [route verifier](../../tools/lib/sentry-exit-check.mjs) matched both controller histories, all rule updates including sound requests, patrols, the blackout and the recorded endpoints. All previously captured image groups outside the changed sentry views were identical. The delayed view at step 34681 also changed while the line was on the wall. The [Camera 5 refresh](lead-1057-return.md#what-changed-on-camera-5) remains excluded from direct visibility scoring.

## Test corrections

Seven diagnostics stopped in the readers and one in an archive check, not during the headset renders. The original observations were retained.

- controlsFirst expected one callback too many. recheckFirst treated signed zero as a nonzero displacement. The checked start and end counts and millimetre rounding now agree with the recorded poses.
- hideBoard assumed every row had a player. earlyView assumed an absent panel was an active object. The corrected inspections distinguish the title, absent gear and gameplay.
- directCompare caught a real difference in the initial title draw: the gloves finished loading one frame earlier than in the original. titleCompare expected a null rule field when the title row actually has no such property. The check accepts only the recorded fallback or loaded-glove signature at the first title position. It still checks the pose, counters and unrelated fields. It rejects changes to hand tracking on that frame, any unrelated draw, a missing glove on the next frame or a shifted start position.
- matchedFinal compared a digest of the whole eye as if it described just the Statue. The lettering intentionally changes those whole-eye digests. matchedEnvelope requires both to change on the affected views, compares every threat measurement, and checks every changed channel against the old and new text bounds and the removal of the Statue. All other views must match exactly.

- After the fast-forward, seal read the new VR adapter and settings against their old hashes. The old hashes still match the preserved R583 checkout and both earlier Git trees. The new three files match the tested R584 tree. The corrected sealBaseline check kept both manifests and checked every other entry at its existing path.

Each short baseline rejected 11 altered records. Each changed route rejected 15, including the four title and start controls. No new recording was used to bypass a check.

## Reproduction record

Use the [replay guide](../../FLOWS.md#sentry-box-exit-in-both-eyes). The two short baselines end outside the sentry box. The two full comparisons continue through the catch or the office check. The ordinary sample count includes the last held and first open views, but excludes the five separate diagnostic groups. Controller packets include the tail after contact. A draw is not a frame-rate measurement.

| Version | Route | Packets | Rule updates | Samples | Normal and Statue draws | Extra layer draws | Reused files | Rejections |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| before | rush | 939 | 2,177 | 7 | 21 | 30 | 9 | 11 |
| before | wait | 975 | 2,321 | 8 | 24 | 30 | 6 | 11 |
| after | rush | 958 | 2,183 | 25 | 67 | 30 | 38 | 15 |
| after | wait | 1,069 | 2,426 | 29 | 87 | 30 | 26 | 15 |

MEASURED: the two changed visits total 2,027 controller packets, 69,119 movement steps and 4,609 rules callbacks. Of the original groups, 43 were identical and 7 contained the moved instruction. Four additional groups captured the last hold and release. All four visits together produced 484 local replies, no page errors and no failed or blocked requests. The same game tree and the same comparison report passed in isolation and after acceptance on build.

MEASURED: five Film frames matched in forward, reversed and fresh-page order and matched ten prior records except for commit ID. The browser smoke check passed. An independent desktop client clicked through the title and entered the Security office with the flashlight on. Client result: night office 12:05 AM 119 replies 1280 720. This is not a deployment, headset speed test or final render.

- Previous game b810b1dfedf69a58e569bda02010f95368753e95. Records base 71ee8df8c9da935eac332cfbf49c345e095b58df. Game d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15. Tree b573f303743e5ccb7161dc06b2cd4bc1a98f8afd. Compiled 130 files. Manifest f8b3d3a2940435daffca72fd826f45108c75d6f42666ed27fc4b7dc8de252eb6. Browser script 6fcf329531a8d01ea5e3fe741fa585e2ccefc40302ff3185ae5a205a12df07ed.
- Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Preserve this renderer for the comparison. Follow the [managed GPU rule](../addenda/02-cloud-gpu.md) for failed rendering or work needing a card.
- before-rush visit 5809c3fca25c936f860fe0d8abbcb0d7a622c7a5bee470df727ccd38071c8529. Observations b4ba67dc21eda5e584278950c154139a0fb1beab63cf9d52aec4f295f6e4c642. Controls b9cfa7a8420a1e3ebd36692bff4fd77ad3be6a12848808303c9f95ecb24e5121. Callbacks e6d211aed788a56467a1ebe817cefad2111d91735b7e80e005909b1fcccd6d9a.
- before-wait visit e10d98a76441a2ff79802f6eefef875a3c2fe4eb2c4fc41ac28eafba99bef385. Observations 8e843c3e60e8253bc34188dc113fc84d1626e0d9a04e3e4236355469331d533c. Controls ce88705f29079a4bf64c16b613cf59a094212842b0d724d3ff91702195ba7755. Callbacks b753ef0e1596a9b4b1400a59bf9a81452ed27c7d47a89162b57864eddb9e3b75.
- after-rush visit 07b627419efafde95fcce8a03dd5be60a5f1a66ecb72e195ba39fa49ab2fca59. Observations 60f7530da77271f546a34307a1f2bd6ae04f5953d233246bba1919e77eea4449. Controls 837dda9b84953059f6295834d1ef010b323243f4a7861f3a8d2a93769573b89a. Callbacks 57d097582caa7aa87778ccfc053fb7efa1beeff074746db2764ef66285160e3f.
- after-wait visit 8a8a65340ddff5cf6d84c81e9e5f4457786dae49decec1014ad67470527c1520. Observations 62aecc19184899f78c144572312bb29e5f6060551a7d8917f851de6f5fbe7917. Controls 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a. Callbacks f83d668b026cb3ad212c27b71784ccda03104c598b3f391fe04df5f313b02765.
- Baseline report a0117918d58df77b4ce29c3e4655d22afd7320235849934154dcc91465c436e4. Isolated and installed 249be38d5f558fb16dad34cbbfad71fe597884f97ba2cb9446d68a15229ca6eb. Independent reader 4bf058ba7ba76f9cce1fc8defe69adc8aac0b2d88ccbfe5aaa9c5062d18b1037. Film frames ad26c4b31a660aeabde47c64d672ddd4b1aa74bcb73e06a15820c6cd79b473ae. Client image 8759f47e4e83f10270ccfef257169a9ed047e0005390c8df1bb1496efd32af77. Acceptance e29f8a69775d976c80677647ab03246f32550b9bff8277c360551f04224d437b.
- Lossless storage checks: 55 older stereo files (15,011,486 bytes), 16 detached proof and sharing copies (3,361,764 bytes) and 50 already-pushed Git objects. Storage passes measured free-space increases of 12,386,304, 3,383,296 and 4,820,992 bytes respectively. All were read back. Keep the originals, references, catalogs and restoration scripts. Catalogs 22e8992ae5e8a7eb8c21bbeffb971d4d0328e2db8b74d940dd324554cfef1eee, 49f831293a4c34a1d7cfcc517cd7b29af0b38169b7e760df672bae4758aee0fe and fd68028edcb4760469ab92ceea619a01654502ad959fcc1009a167c236a152d4.
- Timed jobs through status 55. Minimum sampled free 2,110,724 KiB. Nonzero exits 442controlsFirst (1), 442recheckFirst (1), 442hideBoard (1), 442earlyView (1), 442directCompare (1), 442titleCompare (1), 442matchedFinal (1), 442seal (1). Evidence seal d4af3a9676240517a6d719be66e880aa69af37800f045d08a771d84f04c112d4.

## Next playable step

R585. The instruction now leaves the grip clear, but the Statue stand-in still becomes hard to follow on the immediate sprint. The [unchanged pre-contact samples](lead-1057-return.md#both-eyes) passed in both eyes at steps 32701, 32713, 32716 and 32726. At 32730 the head still contributed 3,004 / 2,958 strong pixels, yet only 8 / 7 cells met the contrast threshold, short of 12. Contact is 32731. In picture 1103 the torso fills the right side of each eye at contact and the head is already cut off. A bright first catch picture cannot serve as an earlier warning.

MEASURED: two readers agreed on the vertical extent of the projected head. At 32726 it occupied rows 46–165 in both 640 px eyes. At 32730 only rows 0–44 remained, with 96 / 94 projected pixels along the very top edge. At contact it occupied rows 0–108. No head pixels projected at catch offsets 6 and 18. At 36 the head projected again but the contrast average fell short. The eight sampled projections and their RGB frames matched the original rush. This is not a new loss of visibility caused by moving the instruction.

Start R585 with those retained frames. Separate a head leaving the view from a head obscured by scenery or lost against the background. Do not move the player, retime the hunt, add a light to the creature, change the reach or count the blackout as a failed sighting. Preserve the catch, the delayed escape, both hands and sound events. Physical Quest visibility and comfort remain UNKNOWN.
