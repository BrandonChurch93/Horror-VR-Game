# Why the hands, jaw and ears disappear at the catch

Dec 18, 2026 · Lead 940 · Rough Phase 5, checking the Phase 4 creatures against [QA 12](../09-QA-GAUNTLET.md#3--the-creatures-phase-4-on).

MEASURED: **QA 12 failed for all three stand-ins.** The Statue reaches away from the guard. The Lamplighter turns its head without changing its bite. The Listener does open its jaw, but its head hides both ears. At the selected catches the missing parts are in the picture bounds, completely behind the head. Widening the camera would not fix that obstruction.

## Read the pictures

| Picture | What the comparison shows |
| --- | --- |
| [706](../../deliver/Horror%20VR%20Game%20-%20706%20-%20Statue%20reference%20views%20and%20the%20hands%20hidden%20behind%20its%20head%20at%20the%20catch%20-%201472x2090.jpg) · Statue | S22-A to E. The dark suit and bronze head establish the outline. The head has no sockets, crack, mouth, needle teeth or black trails. The solid hands have no fingers. Compare the direction of the reach with D. |
| [707](../../deliver/Horror%20VR%20Game%20-%20707%20-%20Lamplighter%20reference%20views%20and%20the%20fixed%20jaw%20behind%20its%20head%20-%201472x2090.jpg) · Lamplighter | M47-A to E. The stalk and lamp are present. The neck has no ribs, and the head lacks the eyes, tooth ring and open throat. No hanging mouth is readable from the front. |
| [708](../../deliver/Horror%20VR%20Game%20-%20708%20-%20Listener%20reference%20views%20and%20the%20ears%20hidden%20by%20its%20head%20-%201472x1866.jpg) · Listener | L7-A to D. The low four-legged outline, eyeless head and ear blocks are present. The jaw moves. The pink ear interiors, row of fangs, tongue and hooked claws are absent. |
| [709](../../deliver/Horror%20VR%20Game%20-%20709%20-%20Side%20views%20of%20the%20backward%20reach%2C%20the%20fixed%20jaw%20and%20the%20moving%20jaw%20-%201472x1802.jpg) · Side views | Rest versus catch at fixed scale within each pair. The player is to the right of the Statue. Isolating the two heads removes the neck and camera motion. Compare M47-A with the approved full scream C6. Amber identifies the part here, not a light in the game. |

The first three sheets show whole approved pictures and plain-light model studies in the same order. Angles are approximate. The poses come from the rig, not from fitting joints to the references. Only the row labelled Game uses full pages from [the recorded player](lead-926-catch-sequence.md), flat view on Quest graphics. In the diagrams beneath, teal means the part is nearest, amber means something on the same body is nearer. The left diagram enlarges the approach. The right shows the whole contact frame. No draft served as an approved view.

## What the guard can see

MEASURED: [game 8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Approach is offset −30 for each night. The other offsets in this table identify the selected contact frames, not the first instant of full reach. Both pages for each creature were 1280 × 720. Offsets count 60 Hz body steps from the loss. Counts below are samples at pixel centres in a model-only projection. They are not counts of visible colours in the browser.

| Place · night · offset | Feature | Exposed on approach | Projected at contact | Exposed at contact | Nearest part over it |
| --- | --- | ---: | ---: | ---: | --- |
| Sculpture court · 5 · 53 | Both hands | 503 | 3,862 | 0 | Head |
| Loading dock · 7 · 27 | Lower jaw | 0 | 50,347 | 0 | Head |
| Storage · 4 · 27 | Both ears | 2,432 | 58,941 | 0 | Head |

All eight distinct corners of each of those five blocks fit between the recorded camera planes and within the frame. The test counts each covered point once even if two target parts overlap. The Listener's jaw is a separate case: four corners crossed the near plane, and 73,632 jaw pixels were still exposed. **Correction to [lead 926, picture 652](lead-926-catch-sequence.md):** the missing ears looked cropped. In this view neither ear is cropped. The head blocks them.

### R461 · The Statue reaches backwards

At all 35 fully extended body steps the centre of each hand end is 1.482155 m behind its shoulder along the model's forward axis, 3.112525 m behind after the 2.1× catch scale. Neither end gets closer to the eye than its shoulder. Forward is local −Z. In [the lunge](../../src/creatures/standins.js#L261-L271) each hanging arm rotates −1.5 radians about X on a torso bent −0.5 radians. The direction was checked against the transformed corners of each hand, not guessed from a dark frame.

The original masks expose 503 and 0 pixels on approach, 252 and 229 at step 18, then 0 and 0 at step 53. Testing either hand or any time during the approach would miss the fault. A copy with only the two shoulder rotations reversed points each end 1.371598 m forward. At all five full-reach snapshots (49, 50, 53, 60, 83) every corner is now **behind the camera**, at depths −2.035590 to −1.059972 m. This is a rejected control, not a fix, game change or image in the sheets.

### R447 · A head turn is not a scream

The [Lamplighter jaw](../../src/creatures/standins.js#L119) and head have the same parent. Removing overall position, turn and catch scale gives one jaw shape across 120 stationary laboratory steps, three recorded approach poses and 84 replayed lunge steps. At the middle of the upper front edge the block penetrates the head by 14.839 mm. The rear midpoint has 21.516 mm of space. A gap at the back is not the open mouth in M47-A. The jaw projects into all 14 sampled views and is exposed in none.

Under the same test the Listener has 79 jaw shapes. Its lower jaw swings down 56.137954° from rest in the chosen catch. A 30 mm shift applied only to a copy of the Lamplighter jaw also registers, whereas moving and turning the entire figure does not. The check distinguishes a fixed part from a moving one even when the player's camera is turning.

## Retest

- Night: keep [R461 and R447](../REQUESTS.md) open. Pose the reach for the actual head path, shoulder locations and arm length. Require the motion to lead toward the player, both hands to remain in front of the eyes and visible together at contact, and no crossing through the player. Check the ordinary flat view, both headset eyes and the full sequence. One exposed pixel per hand is a necessary geometric test, not a visual pass.
- Compare the resting Lamplighter with M47-A and its full opening with C6. Preserve space for the Listener's ear outline, mouth and tongue. Check all the [fixed features](../02-SUBJECT.md#the-three-creatures) at the approved angles, in the dark and in the nine distinct catches. Keep the existing black cut, title return and cue checks. A cue request does not establish audible sound.
- [Reproduction](../../FLOWS.md#where-are-the-creature-features-qa-12) uses the unchanged baseline. It checks 42 poses, 11,278 independent ray samples and nine negative controls. It does not render rooms or lighting into the masks. UNKNOWN: actual headset framing, comfort and audible result. No score, approval, new reference, mesh, owner change or release.
