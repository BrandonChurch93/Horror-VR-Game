# From the office at midnight to the doors at dawn

Dec 20, 2026 · Lead 991 · Rough Phase 5 · [R481](../REQUESTS.md#L975)

MEASURED: the guard repaired the Plant room breaker, stopped the running tap, reset the motion sensor and survived. The title reported “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.” The 26-second edit ends on the doors, not on that report.

## Preview 06

The [previous six seconds](lead-990-arc.md#preview-05) now sit between the last repair and the clear tablet. The Lamplighter starts hunting **half a second before** the repair ends. Its pursuit is the part that shows the danger: the guard looks back, runs past the case, gets into the tent and looks back out as the Lamplighter searches.

| Frames, starting at zero | What happened during the selected game time |
| ---: | --- |
| 0–74 | Security office at midnight. Camera 1 shows the Lobby. The first repair line says “Broken: Breaker (Plant room)”. |
| 75–119 | Turn in Antiquities. At 36.75 seconds the rules register the amphora knock and start the Listener hunt. The break is out of frame. |
| 120–209 | The breaker clears at 47.25 seconds, frame 150. The guard is between the boilers at 52 seconds, frame 188. |
| 210–344 | “Broken: Tap (Restrooms)” from cover. Repair at 341.25 seconds, frame 285. Hidden in the middle stall at 345.75 seconds, frame 323. |
| 345–434 | “Broken: Motion sensor (Armour hall)”. The Lamplighter hunt starts at 571 seconds, frame 413. The reset finishes at 571.5 seconds, frame 428. The wall flashes bright and dark in this shot. |
| 435–614 | All 180 pictures from Preview 05. The sprint starts at 458. Pickup offer at 520, tent offer at 531, E at 540, entry at 548, hidden at 585. |
| 615–674 | From the tent: “Nothing broken right now.” The clock changes from 5:58 to 5:59 AM. The tablet lowers. |
| 675–779 | At 6 AM the chain moves down from frame 707 through 749. The game's words appear at 712. |

The game seconds in this table are rules readings, not elapsed video time. Each marker names the first recorded sample at or after the reading. The player still has to act. The proximity flag on the stall and tent events is not an automatic hide.

## Where the amphora goes

MEASURED: a 46.639° turn between pictures 89 and 90 is already present in the input replay, not a splice. The two pictures are two body steps apart, 2,189 to 2,191. The guard crosses the 0.45 m contact boundary at step 2,204, between pictures 96 and 97. The next rules reading registers the knock. No angle was changed to film it.

The [camera check](../../tools/lib/last-beam-night-check.mjs) projects the actual two meshes from the compiled package using the camera at each frame, not the player's next position. The intact shape has 960 vertices and stands on a 0.9 m base. The 576 vertices of the broken shape start on the floor. At frame 96, 280 intact vertices still fall inside the view. That is not proof a player can identify the object. At 97 the whole intact shape is below the bottom of the 540-pixel image. At 98, even its highest forward point projects to row 689.43. The equivalent point for the fragments is at 1,208.28. Neither can be in the picture when the knock is reported.

Keep the result as evidence of play. Do not cut the sound of a smash against an empty patch of floor and describe it as a visible break. For the film, use a take that actually shows the cause of the noise, or an explicit cutaway that agrees with the action.

## How the night is filmed

This is a gameplay test, not the Phase 7 trailer. The question is whether the player can get three repairs done, take cover and see the outcome at the end of the night. The guard starts at the title. The computer runs the [same keyboard and mouse inputs](../../tools/lib/last-beam-arc.mjs) through the waits and the journeys between shots. No saved position, creature placement, scripted camera or win is passed to the game.

The [shot list](../../tools/lib/last-beam-night.mjs) selects 13 windows. The [recorder](../../tools/lib/last-beam-record.mjs) takes twelve of them on a new visit. It still plays through the escape, but the six seconds in the edit come from the [earlier continuous turn](lead-990-arc.md#preview-05). The first reused frame has index zero in its own file. Skipping it would shift the pursuit by one frame.

The [observer](../../tools/lib/last-beam-page.mjs) follows two clocks. The game reads the rules four times a second. The body moves 60 times a second. The first picture of each new shot follows a rules reading, then each picture gets two movement steps. The game advances in larger batches at reduced drawing size between those shots. At dawn the guard stops moving, but the display continues to draw the chain and doors. The return to the title is checked separately after the last exported frame.

## What the pictures show

MEASURED: the three alerts name the correct rooms even though the picture is always Camera 1, the Lobby. The numbers and repair text are small. The countdown at the red breaker and the tap ends at 0.3 s on the last visible prompt. From inside the stall the green indicator is a speck across the room. The bright green outlines are temporary guides. The Lamplighter has a visible amber light but is still a stand-in.

**Flashing lights at 13–14.5 seconds.** The three largest changes between nearby frames within a shot were all at the Armour hall wall panel, frames 405, 420 and 428. The wall goes from dark to light, then dark again with the reset keys glowing green. This is the game's strobe. It is not a bad video join. Do not call this a comfort or accessibility pass.

- [Picture 866](../../deliver/Horror%20VR%20Game%20-%20866%20-%20Breaker%20alert%20on%20the%20tablet%20and%20the%20Plant%20room%20repair%20-%201280x1600.jpg): the 12:14 AM breaker alert and a close look at the lever at 12:23 AM, frames 53 and 143.
- [Picture 867](../../deliver/Horror%20VR%20Game%20-%20867%20-%20Fixing%20the%20tap%20and%20hiding%20in%20the%20middle%20stall%20-%201280x1600.jpg): the tap at 2:50 AM and the view from the stall at 2:53 AM, frames 278 and 335.
- [Picture 868](../../deliver/Horror%20VR%20Game%20-%20868%20-%20Clear%20tablet%20and%20the%20front%20doors%20at%20dawn%20-%201280x1600.jpg): the clear tablet at 5:58 AM and the fallen chain at 6 AM, frames 645 and 779.

The [picture pairs](../../tools/lib/last-beam-night-stills.mjs) enlarge complete game frames from 960 × 540 to 1280 × 720 without brightening. The titles and clocks are outside the image. I checked each 1280 × 1600 sheet whole, in four strips at full width, and at 390 pixels wide. The headings stay clear on a phone, but the in-game tablet print is hard to read at that size. The attached images match the reviewed pixels.

## Reproduction record

MEASURED: [Commands and checks](../../FLOWS.md#can-the-guard-get-from-the-first-alarm-to-dawn). Seed 32 in the compiled desktop package on Chromium 159.0.8154.6 with SwiftShader, as in the controls. All 127 responses checked. After Enter: 265 groups of 322 keyboard and mouse events in total, 43,186 movement steps and 2,880 rules readings. The route, inputs, detections, events and outcome agree with the earlier run. The display schedule changed, not the movement or the rules. Of 686 draws after the starting clock, 600 were for the movie and 86 were reduced. Dawn at clock step 43,198, title at 43,588 and report confirmed at 43,594.

The [edit check](../../tools/lib/last-beam-night-edit.mjs) found 780 distinct presentation frames of silent H.264, 960 × 540 at 30 fps, BT.709. The media payload, packet times and decoded frames agree with the three inputs, including all 180 reused frames. The largest mean absolute difference between a decoded thumbnail and the corresponding 64 × 36 thumbnail before encoding was 1.474 on a 0–255 scale. The source files are recoverable byte for byte from the original edit and the decode record. [Negative tests](../../tools/lib/last-beam-night-test.mjs) refused 33 altered examples, including a false win, a missing hide, a wrong alarm and a changed frame at each join.

I checked the sequence in grids and sampled native frames around the turns, the repairs, hiding, both joins and dawn. This was not a real-time viewing. Sharing added a 12,855-byte provenance box and shifted 12 offsets. The original has 12,175,698 bytes and the attached copy has 12,188,553 bytes. The compressed video, timing and every decoded frame still matched. Keep the original, not the sharing copy, for any future edit.

| Git record | Identifier |
| --- | --- |
| Playable source | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |
| Playable tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Accepted merge | `d14515d831d5c7d7eef09f3d071590391dbff706` |
| Parent records | `f32cad7e022129524249db56ed8a0a62bfb5da9f` |

| Record | SHA-256 |
| --- | --- |
| Distribution | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| Compiled script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| Keyboard and mouse groups | `bbd70c7231bff139850c8486629e951eaf49a1e1bb1099eda9dde25579817093` |
| Saved route | `7d20b6727ef57c13f2aa4303ffa0a031a6697cc9f2836aca585d6aa102368729` |
| Thirteen-shot index | `191c147a7339bfbc510b8864b22f44f7753025fc24a64225d14f21d36fee3b1a` |
| Original chase observations | `c5d9de2edb8f1182cfb8a9ac7a5517d813532c1124415718d1e919afc8e7c9d9` |
| Original chase decode | `ac9457316c084487db869ae154100bdf5823b8fa5ea5198fd04d6af47aca67f7` |
| 600 new output targets | `be3c0ce4624b135d34a65a05cd4bb081a3b4132aca529a5d27620962f764d1e0` |
| New observations | `a2cd81fd956e0302a55412e749162e00970cd82fdce29a9c3425107c4d2d14a3` |
| New page events | `0f20b7351f80ee2f559d07dc0f81bb5aedb3eaa5cc174961a736646adc888613` |
| Night check | `223bc9166d19a62cd23bbcf69fea582257bff8e13297afc4ddde71dd58e2fc12` |
| Frames 0–434, source MP4 | `d08cd3700c8c5e4926cbf601c8850bf4e1cdaa694e9f077cfa33ebfaa1401d43` |
| Frames 435–614, original Preview 05 | `c7c296eb096a8da2eedd031f56d3349490c1411b2ca80f5c4fdad19e55e87b50` |
| Frames 615–779, source MP4 | `0c44af67183eeff9e05026250ee74249d28fcba2e1f82de49e89b45e52e74df5` |
| 180 decoded chase frames, ordered | `d3e446312a5a3c469a4146723cd94fd6d444b1b990627c0898be7bdbed097553` |
| 780 decoded frames, ordered | `2b8b3366890951b36fdff1fd973d4571bb048be71482b886fd230d1e3b1bf2da` |
| H.264 payload | `2a31ea042ac5f60f21fdf2026c1088c099b437cdd5d250d93a58cab5159a2351` |
| Preview 06, original | `da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e` |
| Decode record | `bccb46ceabbbea1d372fae6c65f424edee5f5f01356f61420ef871cc53cec200` |
| Picture record | `19c7ef008e5b7438bdb1cfb3816139ca7af5870c25b7493b87184fab2ddd7a9e` |
| Refusal test log | `0a052a10560023aaa22e098c2035f92dc7e2aee200e91d62ed4f0367bb0a0167` |
| Preview 06, sharing copy | `418a7f2de8af25db8de47597d8766c05474f398d90e5c8c1cc31365ca7154e19` |
| Post-share check log | `940e82ddb317aa718b94a91305401d3364fa9b6526b845ee7fa88f23f404d19a` |

## Next check

[R482](../REQUESTS.md#L977): can the guard reach the Plant room, lift the breaker and hide between the boilers on the same night in emulated VR? The [earlier coverage table](lead-942-hands.md#which-tests-actually-entered-each-place) distinguishes aiming at H7 from actually getting in. A desktop E press cannot answer that question.

- Start at the title on seed 32 in the unchanged game. Follow ordinary sticks through the office and museum, with no teleport, player placement or forced alarm. Use the [stick route](../../tools/lib/xr-booth-route.mjs) as a method, not its start state. Keep the emulated headset and rule clock running.
- Find the Plant room's own lever J1. Follow the moving grip, not a replacement handle. Check the warning and the actual repair event. Compare a stationary squeeze with a deliberate lift, keeping the feet still. See [the lever input](../../tools/xrfixdo.mjs) and [the controller recorder](../../tools/lib/breaker-xr.mjs).
- At H7 check the actual offer, grip, slide, request, acceptance and view through the pipes in both eyes. Separate controller travel from body motion. Record a miss, interruption, refusal or catch if it happens. Do not move a creature to manufacture a chase, or assume the desktop timing will transfer to VR.

UNKNOWN: use by hand on a physical Quest, comfort, real-time speed and how quickly a person can read the prompts. This is not another attempt at the gallery curtain or a graphics-loss trial. Leave the private desktop preview unchanged.
