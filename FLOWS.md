# Main flows

Main path before integration 206: build 507d42a, local Chromium/Playwright, Dec 16. The title and Security office at 1280 × 720 and the title at 375 × 812 loaded without console errors. This is a rough desktop and VR game, not a touchscreen build.

## Begin a night
- Start at “Horror VR Game”. Choose “Settings”, change a preference and close it, or choose “Click to start the night”.
- Expect the night to begin in the office, facing the Sculpture court. Walk with W A S D, look with the mouse, run with Shift, sneak with Ctrl, crouch with C. F controls the flashlight. No teleport.
- Check a fresh tab and look for blank frames, missing files or errors. The title, help and Settings should be readable on a narrow window.

## Watch, hide and interact
- In a night, raise the tablet with Tab, change cameras with 1–9 and lower it. Expect the selected feed to change and motion controls to return.
- Use E at a light switch or hiding spot. Check the light changes, hiding restricts the view, and leaving restores it. Pick up and throw a prop with the mouse.
- Stand still and hold E at an active fault. Verify progress, release, resume, and one resolved fault. In VR use the indicated grip or press; confirm a single visible part. A real Quest is needed for comfort.
- Open tuning with the backquote key in a tuning session. Try a preset, change one value by hand, change a hiding option, close and reopen the panel.

## End a night
- Finish three repairs and survive until dawn, or let a creature catch the guard. Expect the corresponding end sequence followed by the title. See the scripted night and XR test records; do not treat old runs as evidence on a new tree.

## Integration 206
- Test a single J2 handset at the left hand in place of the duplicate overlay, and the Workshop reset and dial coming from the room list. Check J3 timing separately, including the difference between actual time and interpolated angle when released.
- Check Loading dock lighting from beside the packing bench, both Play tiers, and joined versus separate unlit surfaces. Keep failed visibility rows in the record.
- Gate, room index, two-sample deterministic Film captures (all five reference hashes), balance, browser smoke, interaction flow, static production build. Do not enable a public address without approval.

## Staff room phone in use · R392

- Before the change: on the private beca7f3 build the framed title leads to the office with the flashlight lit. At the earlier 30 cm position the red hand light did not give enough contrast in the held-phone check. The ring, the handset before pickup, and the VR grab are separate checks.
- Trigger the phone fault on seed 6 in a short fixture. With room lights and flashlight off, face the handset, stand still and hold E. Check that only one handset moves. Read both real colours of the fault marker in the drawing, save both pairs with and without the handset, then use F for the beam comparison. Never treat a missing room-light reading as lights off.
- While the repair is active, the half-candela lamp should be 15 cm from the grip toward the player's eye. Let go before the repair finishes: the fault must remain broken and the hand lamp go out. Hold again: the repair should finish, the tell-tale turn green and the lamp stay off. Repeat at desktop and Quest graphics; neither is a hardware run.
- Check the same keyboard action in the private package before promoting it. Retest startup, Settings at narrow width, movement, drag, flashlight, tablet and the prop interaction. A successful repair does not certify that the phone can be found before pickup.

### Check the aisle without letting go of the phone

Build and pack the game as described in the next section. Run from the repo root, one command at a time. Supply the exact short game revision reported by the package, not the revision of a later records commit. Use a new label instead of reusing a run directory.

```sh
rev=7fb104e
node tools/lib/phone-aisle-check.mjs "$rev" unique1
dir="out/work/QA-preview-aisle-$rev-unique1"
node tools/lib/phone-aisle-check.mjs "$rev" --verify "$dir/result.json"
node tools/lib/figure-contrast.mjs "$dir/03-aisle.png" "$dir/04-aisle-empty.png" "$dir/04-aisle-empty-repeat.png"
node tools/lib/figure-contrast.mjs "$dir/05-beam.png" "$dir/06-beam-empty.png" "$dir/06-beam-empty-repeat.png"
```

The first command runs desktop graphics in a 960 × 540 restricted frame. It starts from the title, delays wakes, schedules one fault and puts the guard at [42.95, 1.60] facing the phone. The Statue at [43.65, 6.15] is posed, not hunting. E, mouse drag and F are browser inputs. Check for one handset, increasing repair time during the turn and no unexpected movement, throw or mouse lock. On release, progress must stop and the red glow on the wall must go out. The small fault marker stays red until the repair finishes, then turns green.

The saved-state replay does not draw new pictures. It rejects missing light readings and mismatched poses or steps. Inspect the lossless pairs separately, including the repeated empty image. In the contrast report read `original.contrast` at the standard grid and `invalidCount` for background instability. A successful command alone is not a visibility pass. The fifteen other grid offsets measure sensitivity, not recognition. This is neither a test of finding the phone nor a headset or chase test.

## Reproduce a private desktop preview

Run in the repo root. The staging directory is a disposable, private copy for the hosted frame. Only that directory should be uploaded, never the repo, the working logs, or the normal production build. Keep the resulting address out of public records. The build lead serializes each command with the single heavy job slot in `kit/TEAMS.md`.

```sh
rev=$(git rev-parse --short HEAD)
npm run build
node tools/lib/private-preview.mjs
QA_RUN=client1 node tools/lib/private-preview-check.mjs client preview "$rev"
QA_RUN=frame1 node tools/lib/private-preview-check.mjs framed preview "$rev"
QA_RUN=desktop1 node tools/lib/private-preview-check.mjs full preview "$rev"
QA_RUN=control1 node tools/lib/private-preview-check.mjs quick prod "$rev"
```

For the first check, point `WEB_GAME_CLIENT` at the website-building game client if installed outside its default skill directory. Use a fresh `QA_RUN` value for each repeat. Screenshots and check logs go to `out/work/QA-*`. Use `layout` for just the title and narrow panel; `turn` isolates the blocked-capture route. For a deployed preview, set `PRIVATE_PREVIEW_URL` in the environment only and run `node tools/lib/private-preview-check.mjs full hosted "$rev"` with a fresh label. Distinguish a sign-in wall from a game failure. No public URL is needed for these checks.

- Check that the loading picture (Sculpture court, picture 435) disappears on the first live title. It must not cover an error or stay up after loading. Inspect the actual title, narrow help, open Settings, office and camera captures. Check the build ID.
- In the preview Settings are tab-local. Check that a click can change and restore the look preference without starting play. In an opaque frame, the title click must not pick up a prop. Check left drag to look separately from ordinary mouse capture, then W, F twice, Tab, 4, Tab. In the separate native control, look without holding the button.
- The staging helper uses the committed game and a fresh production asset tree, omits the large Film-only textures and byte-checks each compressed local binary. It does not replace the models with a still or change the night simulation. The two builds have different storage and transport needs. One passing cannot certify the other.

Packing requires a drag-capable build. Use build 35fc04c or its successor and unset PREVIEW_CONTROLS_SHA256. The earlier cc2004d revision alone will deliberately stop at this prerequisite. A private rehearsal can overlay only the owner's reviewed copies of `src/game/{game,input,screens}.js`, without editing the checkout. Copy those three files to `out/work/preview-controls/` and verify `(cd out/work/preview-controls && sha256sum game.js input.js screens.js | sha256sum)` against the expected digest in the handoff. Set `PREVIEW_CONTROLS_SHA256` to the expected digest for staging and QA to identify the trial separately. Unset it for a committed drag-capable game. Never promote a trial on this test alone. The hosted packer compiles only the no-capture path: the host does not accept code that asks for native mouse capture, even if the call would not run. Test actual refusals and native capture separately on the normal game.

In `framed`, the browser also checks a prop in the Loading dock. The usual `put` test fixture places the guard beside N3, then actual mouse events check pickup, dragging while carrying and throwing. The fixture is not a movement control or a claim of reaching that room on foot.

## Confirm the pictures on the private build

- Check the build ID and the input marker as well as the title. For a normal pack the marker must be `committed`. The browser still uses drag to look here; the regular distribution must also work with unrestricted mouse capture.
- In a narrow frame, open Settings and inspect the saved picture for the actual button text. Confirm every expected button is present and clickable, within the viewport and painted. A box in the DOM is not proof of a visible label.
- Walk, switch the flashlight off and back on, save the room, select camera 4, and save the tablet when the feed is shown. Lower the tablet fully before saving the room again. Without moving, the two room pictures should look closer to one another than either looks to the tablet. Keep any unsuccessful captures for diagnosis. Inspect the images as well as the results.
- For the N3 check, inspect the pickup prompt, the carried view after dragging, and the view after the throw. These stills show the fixture, not a completed night.
- Use `stride` with a fresh QA_RUN to repeat just the restricted-frame path through Settings, start, drag and W. Record both key events, game steps, pictures and metres rather than relying on a wall-clock delay. A stride run does not certify the camera or prop checks.

## Evidence and remaining checks · Dec 16

On cc2004d the integration gates, room index, five repeat Film frame hashes, balance, smoke, input and tuning flow, ownership check and build passed. This is not evidence of a full dawn on this revision. The visibility record came from earlier runs; retest the affected rows after the rooms are consolidated. A desktop browser set to Quest detail is not a headset test.

Before the private frame adjustments the Settings box ran from −18.25 to 393.265625 in a 375 px window. The private layout retest gave 15 to 360, with every button in view. The ordinary mouse worked, but the original restricted-frame run showed a stationary camera after an 89 px drag and a rejected pointer-lock request. This is a separate input regression, not a reason to loosen the test.

The R393/R394 private candidate passed the 20 local sandboxed checks. At 375 px the menu fit from 16 to 359 px. With the mouse free, a drag of 89 px right and 12 px up turned the camera from 1.604117 to 1.408317 radians and tilted it up by 0.0264. The start click picked up nothing; a click took N3, the next drag kept it in hand and another click threw it. This was a local rehearsal on cc2004d with the separate controls, not approval to merge them. The final packed variant removes capture support at compile time; verify that variant separately.

The final drag-only package passed both client checks and all eight embedded turn checks locally. The private host accepted all 131 files. A new signed-out browser hit an access challenge at the app wrapper, not the game. The separate private hosted page did load cc2004d on the desktop setting in a sandbox browser. The loading image gave way to the title with the drag instructions, and clicking Start entered the office with empty hands in the local check. The hosted page also reached the office in night mode. The hosted cold start was slow here. Do not infer headset performance or a full-night pass from this.

On that private hosted desktop page, the same 89 px right and 12 px up drag changed yaw from 1.604117 to 1.408317 and pitch from 0 to 0.0264. The first state read after input timed out; the repeat read showed the change at step 44, in the office. No resource status at or above 400 was reported on the game page. This does not change the access result at the wrapper.

## Committed controls · 35fc04c

The native distribution passed all 41 checks from `node tools/mouse.mjs --dist --tier quest` across six browser conditions. On the drag-only local package the desktop client passed 2/2. The restricted frame passed 23/24: the old 18-second walking deadline expired. The remaining checks showed a real camera feed, the return to the same room picture, and real mouse pickup, turn and throw at the N3 test position.

The shorter `stride` replay passed 12/12, including one W press and release, 2.69 m of movement over 119 game steps, and the identical end picture. This does not retroactively pass the original test or measure headset speed. The 375 × 812 picture shows the five Settings buttons. The 375 × 667 previous-night layout and the wrong shape in the guard’s hand (jar for bottles) remain open.

The updated private page reported `35fc04c`, committed controls and desktop graphics. Wait for the first rendered frame, not just the title text. A start click then opened the Security office empty-handed. Dragging 89 px right and 12 px up turned the view from 1.604117 to 1.408317 radians and raised pitch from 0 to 0.0264, without capturing the mouse. No game resource reported an HTTP error in that check. A separate signed-out visit stopped at a 403 challenge on the wrapper. Neither result tests a public Quest address or an entire night.

The private desktop update to `7fb104e` (259f) did not start cleanly on its first open. The opening layer reported a null iterable while the title loop counted 51 then 62 pictures. After one reload Settings opened, closed, and Enter reached the office. A 148 px right drag with the mouse free gave a yaw of 1.27851732 radians. This agrees with the initial direction from the map; the heading immediately before the drag was not sampled. Final game window 1694 × 766, not proof of a smaller reload. R415 stays open. This is not a Quest hardware test.

## Hiding without a duplicate warning or a jump · R396 and R414

- Seed 1: face the empty cloakroom rail and press E once. Previously the same warning appeared twice. Expect “Cloakroom rail: rail empty” once. Raise the tablet before the warning expires and check that the timed warning survives. Lower it, turn away, then turn back. Also check the missing gallery curtain and the nailed-shut crate, both sets of control labels, expiration and an unrelated light-switch prompt.
- Compare available and unavailable nights. Only the missing curtain and the empty rail lose their covers. Ordinary locked or boarded furniture must remain. The cover record alone does not prove anything about a controller grip.
- Seed 8: walk with W to the wolf diorama in the Great Hall, use E to hide and E again to get out. On the last step the guard should reach the opening without jumping past the prior camera position. Movement on the next step must still respond. Compare the starting build against the candidate with the same keys, approach, clock and view. Check the first free step across all spots with and without movement.
- Launch the packaged game, inspect its first real title and use the standard client to start a night. Recheck settings, flashlight, tablet, repairs, movement, hiding, throwing and the night ending. Keep the private-hosted result separate from these checks.

### Reproduce the two keyboard cases

Use a fresh output name each time. Run from the root with dependencies, test browser and local map distances ready. On the candidate, run `node tools/lib/hide-input-check.mjs after exit-check-01`. For a negative control use the same tool on the earlier game at `3c3e5484`, in a separate folder, with `before exit-control-01`. The tool saves a report and eight screenshots in its own `out/work/hide-input-<name>/`. It uses the game keyboard handlers with a clock advanced in known steps, one legal placement per case, flat screen and Quest graphics. It does not simulate a headset.

- Empty rail, seed 1. One E press at step 4 starts the timer. At 10, both the prompt and timed reminder previously appeared. Now the prompt alone appears. At 44 the raised tablet suppresses the prompt, leaving the reminder; at 79 the prompt alone returns. Step back with S. The reminder is visible at 123 and 153, gone at 154. The tablet picture still has a problem: the reminder covers the end of Camera 1's job line (R416).
- Wolf diorama, seed 8. Approach with W, press E to enter, wait inside, press E to leave. Compare the end of step 210 to the start of step 211, not two consecutive stills sampled halfway through each step. The previous x positions were 41.0375 and 41.2 m. Both are now 41.2 m. The green edge still moves in the pictures because the last normal stride still takes place. Step 211 is free in both runs. Exactly one hiding cue for the diorama and none at the empty rail.
- Across the map, run `node tools/lib/hide-approach-check.mjs`. It checks stationary and moving exits after walking or running up, 15 timings and all 23 spots, plus 450 refusals. The extra `node tools/hideexit.mjs --before 5d9202c332416240c3f3cf0ca579638a409828cd` comparison needs the first R396 merge in local history (a version with cover data but no exit repair) and writes `out/hideexit.json`; keep generated reports separate from tracked records. H2, H9 and H14 clear the furniture earlier on the new path. A continuous height trace alone does not settle comfort.

These are targeted checks, not a manual night from title to dawn, a physical headset run or a new hosted deployment.

### Can a hand grab a missing curtain? · R396, R397 and R419

From the repository root with dependencies and the map distances ready, run `node tools/lib/cover-reach-check.mjs --before covers-old` on the version that still has phantom grips (game at 14928ad). This is a negative control: success here means the bug was reproduced. On a version wired to ignore an absent cover run `node tools/lib/cover-reach-check.mjs covers-new`. Choose a fresh name for each run. The JSON reports in `out/work/cover-reach-<name>.json` are never overwritten.

- The optional `--xr=<full local commit id>` reads six XR modules from that commit into Vite without checking it out or overwriting the game. Only use this with a trusted revision already verified locally. The game, night, rules, rooms and map remain those of the current checkout. An unmerged trial is not part of a clean clone. The check verifies the hook in the XR entry file, supplies the callback itself and records the substituted modules. It does not launch a browser.
- On seeds 1 through 8 try both hands at the gallery curtain (H19), the cloakroom rail (H21) and a real crate (H1). Open places must accept a grip followed by a pull. A locked but present crate keeps its grip, feedback request and refusal. With missing fabric or coats, expect no handle, hold, feedback request or entry. Focus still tells you why you cannot hide.
- Tap the trigger at the centre line and at 349 mm and 351 mm to either side of the 350 mm limit. A timed reminder should start only in range. H19's former hem at 360 mm is a negative control, not a reason to enlarge the reach. Check the reminder after turning away as well as while focused. The recorded extra line is a prediction from the text comparison, not a readback from either eye.
- Move the hand 2 mm across the limit in each direction and tap on that exact step. Compare `crossing.now`, `previous` and `use`. A candidate with a nonzero `outOfStep` must exit with an error even if all the stationary assertions pass. Use `--previous` instead of `--before` only to reproduce the intermediate XR49 fault: no phantom grips but the last drawn hand in all 44 crossings. These are scripted poses, with a mock haptic sink and one simulation step per picture. They do not prove real grip feel, comfort, screen placement or physics at other frame rates.

### Are the round controls solid? · R401 and R418

Run `node tools/lib/control-end-check.mjs` against the checkout or pass a folder containing the exported loose props. Append `--with-wheel` only when that folder also has the Storage valve wheel. Read the JSON even on exit 1: this is a defect check, not a build prerequisite.

- Inspect the reset face, the face under the dial ridge, the gallery latch pin and knob, and both ends of the breaker pivot and handle. The optional wheel adds both hub ends. The intentionally open backs of the Workshop controls must stay open.
- The check looks for a regular rim, a shared outer edge at every side, opposite interior edge pairs, correct winding, outward normals and full area. A painted ring or a different material does not close a missing face. On 14928ad only the eight-sided latch knob has its requested face. After a change retest the actual exported models, not just the generator.
- A closed face is not proof that the controls are easy to find. Repeat the before/after one-metre and working-position pictures for both blink phases, flashlight off and on, on both graphics settings. Check the reset, turn, red-to-green signal and hand separately. Do not infer visibility from brightened inspection copies.

### Does a press use the current hand? · R419

Run `node tools/lib/action-reach-check.mjs old-actions --previous` on the affected build (14928ad). Repeat without `--previous` and with a fresh name on the candidate. Each command saves the controller rows under `out/work/`. The first mode must reproduce the fault, not certify a pass. The default fails on any disagreement with the hand at the press.

- Reopen the same night per case. At each of 16 switches, two lures and nine pickups, test each physical hand as the action hand. Settle 1 mm either side of reach, then cross the limit in each direction on the exact step of the press. Use the pickup's own reach, including the table allowance.
- Tap a trigger for one body step or close a grip once and keep it closed. A press inside must act once. A press outside must not act at all. Read the second rules input: the first precedes the first body step. Verify the actual room light or lure event, or that the intended object remains in hand. Do not infer an action from a prompt or a buzz.
- This drives the game modules with simulated poses, one body step per frame. It does not measure headset timing, render the hands, play sound or test comfort. Check covers separately.

Repeat as `node tools/lib/action-reach-check.mjs old-tracking --tracking --previous`. Keep both pads connected and the other hand visible. Deny the action hand both its ray and its grip on the press, then test a fresh press at the first valid reading after losing both. A null distance is not zero. Without `--previous` the new version must leave every untracked press alone and act exactly once on a fresh in-range press. Keep the grip closed on return to detect a delayed pickup. Also try loss and return out of range and a press with no previous tracked pose. Neither the physical controller's connection nor a throw is being simulated as lost.

For the old game's input between body steps, use `node tools/lib/action-reach-check.mjs old-half --tracking --between --previous`. Each controller read lasts half of BODY_DT. The first latches a press with zero simulation steps, the second runs exactly one step. Release a trigger between the two, but keep a grip closed. Both reads with a pose and both without are the controls. Track the hand at the press separately from the hand when the game consumes it.

Acceptance on a corrected tree: repeat with `--tracking --between` and a fresh name, without `--previous`. A short trigger tap made in reach still counts. A new grip must have been made in reach and the hand must still be tracked when the step takes it. A grip made with no pose must never take something on return. For each refusal, return still holding the grip, check there was no delayed pickup, release empty-handed and close again in range. Only that fresh close should take the object. Then lose and recover the pose with the item already held: no new grab, loss or throw.

Use `--between` alone for an ordinary press on the half-step with the hand moving across the reach boundary. Keep tracking on throughout. A press in reach then movement away should count, and the reverse should not. Even the original game can get this case right. Do not add the two-read cases to the one-step crossing totals.

## Can the desktop night open after a graphics interruption? · R415

Use a local production copy only. Follow the existing private-preview packaging steps at the game commit, preserving any previous packet first. Run from the repository root with the short revision actually in that packet. These examples are for the original 7fb104e packet. Every name must be new. The checks do not upload anything.

```sh
node tools/lib/preview-start-check.mjs original-ok 7fb104e control
node tools/lib/preview-start-check.mjs original-info 7fb104e viewport --before
node tools/lib/preview-start-check.mjs original-lost 7fb104e lost --before
node tools/lib/preview-start-check.mjs original-back 7fb104e restored --before
```

- Use the embedded desktop game with warm-up on at 960 × 540, seed 5. Inspect the PNGs and report under `out/work/start-<name>/`. Confirm the correct version, pack responses, no missing requests, the removal of the opening picture, the title and an actual start click that enters the Security office empty-handed. Do not accept the title flag or frame counter alone.
- `viewport` makes just the maximum viewport diagnostic unavailable on a live context from the start of warm-up. `lost` asks the browser to lose the WebGL context there. `restored` also requests its return on the next animation callback. Observe the events, not just the final active state. A missing extension or missing event is not a pass.
- In the old packet a missing reading and actual loss both leave the refresh message up while the counter advances. A quick restoration can report ready. The old cases must reproduce those behaviours. An exit of zero with `--before` is evidence of the defect, not a fix.
- For a corrected packet repeat with its own short revision and new names, without `--before`. A missing diagnostic alone must not block the office. A loss during loading, even if restored early, must not claim readiness or start the night with incomplete graphics. Expect a clear retry message. Inspect the player-facing screen itself.

### Read the reload instruction before a night starts · R415

Use separate, unchanged production builds. The control is a build with the startup guard but without the new notice, such as 89ff414. The earlier 7fb104e build does not have that guard. Use the actual short revision from each compiled entry. Run from the project root, with fresh output names. Paths point to real directories under `out/work` or the current `dist`, never to a hosted game. Set OLD and NEW to the respective revisions, BEFORE and AFTER to their dist directories, PACKET to a separate local packet of NEW made with committed controls.

```sh
node tools/lib/loading-notice-check.mjs corner "$OLD" desktop "$BEFORE" --before
node tools/lib/loading-notice-check.mjs warm "$NEW" desktop "$AFTER"
node tools/lib/loading-notice-check.mjs returned "$NEW" quest "$AFTER" --narrow --restore
node tools/lib/loading-notice-check.mjs grid "$NEW" desktop "$AFTER" --early
node tools/lib/loading-notice-check.mjs retry "$NEW" desktop "$AFTER" --reload
node tools/lib/loading-notice-check.mjs framed "$NEW" desktop "$PACKET" --embedded
```

- Read the report and PNGs under `out/work/notice-<name>/`. The browser loses its real WebGL context before the game says it is ready. The default intervenes during warm-up. For the first guard, hold the navigation grid request after the device check, wait for the loss event, then release the same request unmodified. Assert that warm-up did not begin. This is not a test of every startup failure.
- Before the change the centred word “Loading” stays up and the small retry line is at the foot. Afterward require one alert, the same exact instruction written once, and no stale word. Check the actual pixels, not only the computed layout: every word has ink within the window, including after each resize. A trailing space that wraps by itself is not a visible line. Inspect the six images at full size. Quest here is a graphics setting, not an XR session.
- Even when the browser returns the graphics on the next requested frame, neither click nor Enter should start a broken game. Both game counters stay at zero and there is no automatic reload. Expect one deliberate diagnostic for the loss, no uncaught errors or failed requests. In a sandboxed frame the opening photograph has its own refresh instruction in front of the game. Inspect the picture a player actually gets; the note underneath is not the visible instruction.
- On the plain desktop page, reload once. Require the same build, a functioning title and no old notice. Open and close Settings. Press Enter once, inspect the office image and aiming dot, raise the tablet with Tab, press 4 and verify the chosen tile, caption and live picture. Press Tab again. Wait for the mesh and text to leave, not only for the key to change the player's state. Check the office pixels again. At 1280 × 720 the start lettering can cross the exact centre. Use the actual title with Settings open as the unobscured centre comparison. Also require more distinct colours across the office doorway outside the dot than across either title, both before and after using the tablet. Use the separate same-frame test for the embedded version.

### Reload the same page after an interrupted start

Use `node tools/lib/preview-reload-check.mjs reload-missing 5ed8471c --missing` on that revision's local packet, substituting its real short revision if different. The first visit must lose graphics during loading and show the refresh instruction, with no game frames or claimed readiness. Reload that same embedded document once. Only this second visit gets a missing maximum viewport reading. Omit `--missing` for a normal second visit. Check the new navigation, title and first clicked view in `out/work/reload-<name>/`. Verify the version, requests, loss events, click, empty hands and absence of a second failure. Never deploy for this test.

Wait for both the game and its containing page to present the shot. Different hashes cannot establish a change of scene: the view can pan behind a still-visible title. Reject a missing centre dot and also a dot on an otherwise black frame. Inspect both full images. A reload starts a fresh game, not a recovered saved night.

### Interrupt an already running game

To distinguish startup from a loss during a night, use the old packet and a fresh name:

```sh
node tools/lib/preview-start-check.mjs original-night 7fb104e runtime --before
```

- Start by clicking the title. Hold the Security office at rules step 40. Wait for the game and the containing page to present it. Two captures must have identical RGB pixels and the same step, body count and player state. A mismatch here invalidates the comparison: do not request a loss or infer anything from it.
- Request WebGL loss on the game's canvas and confirm the event. After 30 animation callbacks capture the lost view. Restore that same context, wait for the return event and presentation, and compare the restored picture with its own repeat and the original. Keep the two repeats exact. Check the post-return state against the original, not just the room name. Read the report and inspect the six PNGs.
- This diagnostic exits zero only when the old picture changes after restoration despite unchanged player state. It cannot prove recovery, why a hosted start failed, or what happens on a real headset. Do not run this mode as an acceptance test for the startup repair.

For the separate running-night check (R420), use `node tools/lib/preview-start-check.mjs original-running 7fb104e running --before`. Do not hold the clock. Click into the office, request loss without restoration and wait until the picture has gone. Sample the body, rules and sound counters after that picture, then again after 60 browser animation callbacks. Capture the second lost picture. Check the pixels agree, the game stayed visible to the browser, and the graphics stayed lost. The old game must keep stepping for the reproduction to succeed. The sound counters show scheduling, not what a player heard. Do not equate browser callbacks with elapsed seconds.

### Press a title key while the loading picture is still up

Run `node tools/lib/preview-early-input-check.mjs early-enter 7fb104e Enter --before` against a local copy, without requesting graphics loss. Focus the embedded page with one real click on the loading image. Confirm exactly where the trusted key went, whether the cover still obscured the page at the keydown, and which screen and clocks the game reported before and after readiness. Inspect `out/work/early-<name>/`. A timeout before the key, an event sent to the wrong page or a late press proves nothing.

The old-behaviour check looks specifically for the night advancing under an unchanged loading picture. It is not a passing startup test. On a corrected packet omit `--before`. Require the title to become visible, stay up until another deliberate input and then open the office. Check `Space` and `click` separately using fresh tags. Do not use an early key to explain a graphics fault.

### Keep a title key down through startup · R421

Use a fresh tag and the actual short revision in the local embedded packet:

    node tools/lib/preview-early-input-check.mjs held-enter 5ed8471c Enter --repeat --before

Start holding the key on the loading image before the title even exists. Check the recipient, focus and trusted down. Require the visible title to persist through two screenshots at least twelve game pictures apart, with no intervening release. Only then send another down without an up. It must arrive as a trusted repeat. The old-behaviour switch requires this repeat alone to open the office. It does not assert that a physical keyboard repeats at any particular rate.

For acceptance omit `--before`: neither the repeat nor the release may start the night. A new deliberate press must then reach the office with the picture present, no loading cover and no held object. Repeat separately with Space. A first down that arrived after the title existed is inconclusive. Keep this case apart from a fresh press during warm-up and a click on the visible title.

## Does the game stop if graphics fail after startup? · R420

### Check automatic drawing size separately

Run `node tools/lib/pace-loss-check.mjs pace-before --before` on a revision with R415 but no R420. Use a new tag each time. Eight rows use the real renderer, canvas, WebGL 2 loss and restoration. The test supplies slow and fast picture times, controls only the sizing callback queue and records calls to a substitute compositor. It is not a game run, a speed measurement or a headset test.

On both desktop and Quest settings, first require real resizing through the direct feed, the headset's time entry and a window callback, then resize the renderer normally. Interrupt before delivery of the loss event, after it, and with a return before the next sizing callback. In a fourth case simulate the presenting flag only. Let the browser dispatch the entire loss event before requesting a return. The test feed does not go through the headset entry.

The baseline requires the defect: a change in the size share and another queued callback. Omit `--before` for the repair. After interruption the share, facts, pixel ratio, canvas dimensions and compositor must all stay put, and a queued callback must not request another. Use `out/work/pace-loss-<tag>/report.json` to distinguish attempts, state changes and actual resizing calls. A ratio change may call the renderer's size setter internally; those calls are not distinct user-visible resizes.

### Interrupt the actual game at handoff and in play

Use two fresh tags against one unchanged local embedded packet. Supply its short revision. These are defect reproductions, not passing runs:

    node tools/lib/preview-interrupt-check.mjs first-loss 5ed8471c ready --before
    node tools/lib/preview-interrupt-check.mjs office-loss 5ed8471c office --before

In the first case, lose the real WebGL 2 context as soon as the ready promise resolves. The opening still must be in front and the game must have drawn zero pictures. In the second, wait for the visible title, click into the office with nothing in hand, verify the picture and running sound, then lose graphics. The browser dispatches the events. No paused game steps, simulated time or edits to the packet.

Resize the interrupted window from 1280 × 720 to 375 × 520, press Enter at handoff or Tab in play, sample again, then let graphics return. Resize back and press Space. Examine the reports and every screenshot in `out/work/interrupt-<tag>/`. Compare the clock counters at the samples, not timings inferred from screenshots. A live sound context and a rising step count are not a listening test. Canvas attribute writes are not a count of visible resizes.

For the repair, omit `--before` on both runs. From the loss through the return, the night, body, picture count, hands, room, sound steps, drawing share and canvas size must not advance. No new size writes, no tablet, no new night or sound on a keypress. Require the audio context closed or never started. Look for a single, readable reload instruction in front of everything, also at the narrow size. A line in the document behind the opening still does not count. There is no automatic resume. Separately check a deliberate reload to a fresh title. These are local desktop checks, not evidence of the cause of a hosted failure or of a working headset exit.

### Verify the notice and a fresh start in the same frame

From the checkout containing the local packet, use the short revision **in that packet**. Give every attempt a fresh name. The helper uses an opaque-origin frame at 1280 × 720, not the hosted game. Do not use a packet that links to other test folders for a deployment.

    node tools/lib/preview-interrupt-check.mjs initial-stop "$rev" ready
    node tools/lib/preview-interrupt-check.mjs office-stop "$rev" office --reload

Wait for the opening image to be drawn. Click it via the child frame. The child must receive one trusted click on the image or its cover and have focus. If this is not recorded, the attempt is inconclusive. Do not click a second time to rescue a missed click. This check also applies after reload.

Check a single alert at 375 × 520 and 1280 × 720. All its text lines must fit inside the viewport. Its centre and corners must receive pointer hits, and the other page elements must be inert. The alert must receive clicks both before and after graphics return. Read the pictures, not only the alert text. In particular the loading image must not hide it at picture zero.

In the office case only, require the stop and both resizes first. Then reload the same child frame once. Check the browser navigation record, URL and frame identity. The new title should remain visible at Night 0 for at least twelve further pictures, with no notice, tablet, running night or retained input. Press and release Enter once. Look at the title and office pictures together. Confirm a fresh Night 1, empty hand, running audio context and increasing game and sound steps. This starts over; it does not restore a save.

### Tell a visible office from a blank page

The aiming dot is a page overlay. It survives both a black canvas and a white replacement with a small browser icon. Checking for nonblack pixels outside the dot let the second case through. Keep the title and the first actual office screenshot at the same even dimensions. In addition to the centre and the area outside the dot, `tools/lib/preview-office-pixels.mjs` now samples the row across the doorway, leaving four pixels clear either side of centre. A single colour there fails. This rejects these specific false positives; it does not establish that an arbitrary image is an office. Look at the pictures, confirm the game state and test a fresh start.

Local results on the R415 packet: early Space started the clock behind the loading image. An Enter repeat with the key already down started play at the title. Two clicks on the loading picture alone did not. At handoff Enter could start the game with no visible room (night and sound updates 7 to 10). In the office Tab could open the tablet unseen (45 to 48). Graphics returned in both cases without a fresh start. These are failures still to be fixed, not a reason to advance the hosted preview.

## Is there enough light while fixing the Workshop alarm? · R422

Use two clean output folders for the two runs. Both commands write `out/handlight-J3.json` and six pictures under `out/work/handlight/`. Keep the first set intact before running the second. Never substitute one tier's pictures for the other.

    node tools/handlight.mjs --tier desktop --seed 10 --fault J3 --bar --spare 5
    node tools/handlight.mjs --tier quest --seed 10 --fault J3 --bar --spare 5

The tier named quest here means Quest graphics on the test browser. This is a scripted keyboard fix, not a test of grabbing the part in a headset. The script brings the fault forward and delays the wakes. Inspect the actual picture before holding E, at the reset, during the turn and after the repair. With the flashlight off, there should be no extra light until the work starts. The steady 0.5 cd work light stays 0.30 m from the reset and 0.15 m from the dial toward the eye. It goes out upon release without fixing the fault. It goes out again on completion; the red indicator turns green. Check both halves of the blink and that the current part, not its neighbour, gets the light.

For each held control compare the saved image against the one made at the same instant with only that control left out. Do the subtraction on the original 960 × 540 PNGs, never the annotated JPEGs. Use pixel brightness 0.2126 R + 0.7152 G + 0.0722 B. Count absolute changes greater than 12. The mean change among those pixels must be at least 16. The count must reach half the part's own pixels rounded up, plus 5 percent rounded up. A repeated draw with nothing removed must match. Only the first half of each pair can be recounted from saved images; use the recorded figures for the other half. This cannot establish visibility before contact, prove the end faces are closed, or settle an enemy sight line.

## Does the curtain move with the hand? · R425

For a negative control, use the two verified local trial commits from VR 187 and room C 43, not an overlay of either branch on the game. These trial objects are not in a fresh public clone. The test reads six XR modules through Vite and just the H19 grip record from the trial room. It checks the ordering in the XR entry point but does not start the browser or a headset. Use only trusted, inspected local commits. Give each run a new label.

    node tools/lib/curtain-motion-check.mjs still-hem --stationary \
      --xr=599faf4265ae2f303cebcc613e63e589d91e9ca5 \
      --room=a5411ee2c7da0baad4a0425e56053d16d3026023

Use the ordinary night, the actual hand and grip groups and the two instanced curtain boxes. Track the transformed ends, not just the centres. With either hand, on open seed 3, first pull the yellow grip 195 mm west, release it and wait for its return. Do not charge an entry. Then start afresh, pull 200 mm and continue another 30 mm. Clamp the grip, charge one entry, and require the body to start hiding. For each hand try an unavailable night too: no boxes drawn, hand target, feedback request or entry.

The hem is 360 mm off the approach line and the proximity cue reaches only 350 mm. Absence of a vibration request there proves nothing about a missing curtain. After a partial pull and return, move the unpressed hand onto the centre line for two pictures. Expect exactly one request to the working controller while the curtain is available and none on the missing night. This checks the request, not a physical vibration.

A successful `--stationary` run means the defect was reproduced: the yellow grip moves while the west hem remains at x = 47.24 m. The untouched half and outside support must not move. Inspect `out/work/curtain-motion-<label>.json` for the pose, grip, bounds, timings and uses. In the eventual paired build with the grip record present, omit both revision flags and `--stationary`. Require the inside edge to follow the grip on every displayed pull and return step. Test the real entry point, controller loss, loss of focus, leaving XR, a new night, the ordinary keyboard path and both eye pictures separately. Scripted poses cannot prove real reach, comfort or visibility.

### Where does a pull start and when can the player take the grip again?

Use a separate, inspected checkout containing the H19 room index, the hand reader and the matching night drawer. In that checkout use the current observer in `tools/lib` with that checkout's imports. Do not combine trials on the branch players get. Use a different tag each time and run one command at a time.

    node tools/lib/curtain-motion-check.mjs hem-control --stationary
    node tools/lib/curtain-motion-check.mjs hem-motion
    node tools/lib/curtain-motion-check.mjs hem-return --edges
    node tools/lib/curtain-motion-check.mjs hem-travel --offsets
    node tools/lib/curtain-motion-check.mjs hem-distance --stroke
    node tools/lib/curtain-motion-check.mjs hem-sampling --cadence
    node tools/lib/curtain-motion-check.mjs hem-controller --take
    node tools/lib/curtain-motion-check.mjs hem-marker --clearance

The first run deliberately omits only the seventh argument to the drawer. Prove a 200 mm error at full travel. The second passes the normal pull reader to the drawer. Compare grip, inner hem, fixed support and opposite curtain, including on release. In the remaining runs a completed trace can contain failures: check the exit code and the findings, not just the line about the moving edge.

For the controller comparison, run --take on the joined gallery with the actual input, curtain and room. This is a scripted controller and mesh check, not a browser or hardware result. Try both assignments of the flashlight. Swap working hands between the squeeze picture and the next step, then open the second hand and take the cloth again. Distinguish inherited distance from whether the grip was taken at all. On a first stick push, compare a stationary hand and a hand moved 20 mm. The reported hand in the step is taken before the rig moves, while the drawn glove moves with the rig. Then continue walking sideways with the grip fixed in headset floor space. Report any request to hide, including the body travel at the step and the hand held still. Do not shorten the stroke or change the walk speed.

- Release at 100 mm. Try a new squeeze after 11, 12 or 13 open body steps. Refuse an early grab even if kept closed. At rest a fresh grab should work. Check 99.999 mm after 12 steps too. A zero at five decimal places is not proof the next grab worked. Record the unrounded remainder and the next 50 mm of travel.
- Check loss, a turn, returning to the edge, pictures with zero and two body steps, a fresh start, stops and the exit from inside. Do not treat a vibration request as a felt vibration.
- Close at the grip, 139 mm either way, above it, in depth and diagonally. Hold the hand still at first. Measure the first use from the **squeeze**, not from the unmoved curtain. Check a millimetre short as well. Verify the real hide input and the change to entering. The two out-of-range attempts should do nothing.
- For each hand and each starting point, take the 199, 200 and 201 mm strokes in separate fresh nights. Stop, pull back, cross the starting point in reverse, then pull again. A valid squeeze should use the net forward travel. Require one entry at or past 200 mm, none just before or from either invalid start, even when the hand later crosses the grip. Count the body's hide input as well as the edge pulse. On a short pull check that release restores the same geometry.
- Compare two sequences: give the initial squeeze one simulation step or give it a picture but no step. In each, move 0, 20 or 50 mm on the next picture. A first motion made while still squeezed should not disappear at the first simulation step. Compare the 199 and 200 mm readings and record the next successful distance if the edge did not fire. The scripted trial is not browser or headset proof.

### Is the grip passing through the room or the green marker? · R428

The clearance run separates the static gallery from the open marker that the night draws. Check the gallery file hash, the triangle count, `roomGeometry.crossings` and the west wall at grip height. The swept box bounds the controller point on straight pulls, not the glove, arm or a person's reach. The gap on that ray is not a distance to every surface.

For each hand inspect the 21 samples from rest to 200 mm, 10 mm apart. Compare the world bounds of the real bar with the green post at each step. Positive overlap on all three axes is a failure even when the hand point is outside. In the first joint trial the entire bar fell inside the post at 30, 40 and 50 mm. Those are sampled positions, not a continuous collision test or proof of which pixels are hidden. The observer expects the original upright: if a proposal moves or replaces it, explicitly check the new cue, both eyes and the unavailable cases. A missing sample never passes.

### Does it work in both eyes and with the keyboard?

Use the production output of the same inspected joint checkout, with matching inputs and no server edits during a run. The commands here run from the checkout with the observers. Set JOINT and BASE to the compiled trial and the compiled last good game. The command saves the revision and the loaded script digest. See `out/work/curtain-live-<tag>/report.json` or `out/work/curtain-key-<tag>/report.json`.

    node tools/lib/curtain-live-check.mjs open-l left --root="$JOINT"
    node tools/lib/curtain-live-check.mjs open-r right --root="$JOINT"
    node tools/lib/curtain-live-check.mjs absent-l left --root="$JOINT" --absent=open-l
    node tools/lib/curtain-live-check.mjs absent-r right --root="$JOINT" --absent=open-r
    node tools/lib/curtain-live-check.mjs walk-l left --root="$JOINT" --walk
    node tools/lib/curtain-live-check.mjs walk-r right --root="$JOINT" --walk
    node tools/lib/curtain-live-check.mjs face-l left --root="$JOINT" --walk --sight=walk-l
    node tools/lib/curtain-live-check.mjs face-r right --root="$JOINT" --walk --sight=walk-r
    node tools/lib/curtain-view-check.mjs "$JOINT/out/work/curtain-motion-hem-marker.json" walk-l walk-r face-l face-r
    node tools/lib/curtain-live-check.mjs first-l left --root="$JOINT" --cadence=20
    node tools/lib/curtain-live-check.mjs first-r right --root="$JOINT" --cadence=50
    node tools/lib/curtain-key-check.mjs flat-original --root="$BASE"
    node tools/lib/curtain-key-check.mjs flat-paired --root="$JOINT" --compare=flat-original

The emulated headset uses the other controller for the flashlight. Check the glove, both real mesh transforms, player, grip and the stereo image on the same step. Count calibration separately. At the first turn confirm the old input orientation, new drawing orientation, a fully black image with nothing active, and agreement again on the next step. On the missing night both previously identified slots should be hidden and a single warning should remain. Exit 2 means a valid recording **showed a gameplay error**. Exit 1 needs inspection, not a waiver.

In the walk test only the starting location is set. Walk up with the left stick, stop, squeeze off-centre and draw the edge aside. After exiting, wait facing away and walk on. Check the hint, body focus and active grip separately from a nearby marker still being drawn. No second entry or action should occur. On desktop start with Enter, press E to enter and again to exit. On the night without a curtain try E once. Compare the ordered body records separately from the four image digests. These checks cannot settle comfort, physical reach or whether a creature is visible in the dark.

For the sight comparison, keep the straight walk, including any failures. After stopping, turn just the headset horizontally toward the midpoint of the measured hand path. Match pitch, rig, step, picture, working glove, curtain geometry and first use to the original. Stop at that first input: this is not a second exit check. A hand inside both viewports can still miss the bar or be hidden by another object. A better view never cancels an earlier clipping or contact failure.

The walk starts 139 mm along the edge from the handle. The targets in `pull199`, `pull200`, `pull201`, `pull338`, `pull339` and `pull340` are millimetres from the resting handle, not distances pulled. Stop at the first use. Subtract the measured squeeze pose and keep the unrounded value. In the cadence test, instead start exactly on the grip. First take an ordinary short pull and let it return. Then put a single picture with the squeeze down between two body steps. Move the specified distance on the next picture. Keep stepping until the first edge pulse; this probe does not claim the guard actually entered.

`tools/lib/curtain-contact.mjs` listens to Three's observation events before load. During the exposed grip samples it reads the visible working glove (the mirrored left mesh when the light moves to the left hand), bar, west curtain instance and both camera matrices without changing them. Check each `*-mesh.json.gz` digest against the trace. Compare the world origin to the controller and the two solids to the game readback. Check all skin triangles against each solid separately. A positive gap between world bounding boxes is a lower bound, the nearest skin vertex gives an upper bound. Overlapping bounds alone do not prove contact. The two horizontal gaps in pixels are between projected rectangles before occlusion. Inspect the corresponding images: these are not pixel masks. A hand can intersect fabric without touching the handle. A missing cover should have neither a visible bar nor nonzero curtain scale. Keep all discrepancies, including any part outside an eye's frame.

The offline view check needs the clearance file and the four walks from exactly the same game revision. For each eye it compares distances along rays through pixel centres to the stationary green post and the moving grip. A zero clear count with a positive hit count means the post comes first on every sampled line of sight to the grip. Zero hits is different: there was no grip sample in that viewport. Exit 2 retains either obstruction or lack of a sample.

Independently, at the same coordinates in the matching JPEG, count strong amber and mint pixels. Amber means red at least 210, green at least 160, blue at most 130, red minus blue at least 100 and green minus blue at least 60. Mint means green at least 220, red at most 180, blue at least 120 and green minus red at least 60. These counts describe the recorded colour only. They are not a pass threshold or a silhouette: light, other objects and compression can affect them. Inspect the actual images. No changed settings, new render, blanket visibility claim or hardware inference.

## Does the result wait for a new press? · R421

Run at the repository root. Supply the revision the game actually reports. Use fresh labels. These commands describe the negative control on the pre-fix build. Use the matching QA tool from this record, even when testing an older game.

    node tools/lib/title-return-check.mjs catch-lamp 6d274d8 Enter --before
    node tools/lib/title-return-check.mjs catch-listener 6d274d8 Space --before

Use the real title, first office and catch. The test advances the wake and puts the guard at a measured place to trigger the catch. It must not assign a result, change the night number or inject simulated input directly into the game. Hold the key through the catch. A second browser keydown, with no keyup in between, must arrive at the visible Night 1 result as a trusted repeat. The two downs are commanded separately, not timed by an OS keyboard. Keep focus, check all three event records and capture the result and next screen. Disarm the scripted hold before stepping the clock. Require it to stop before every still. Compare the new office with the original office in the same run; the title itself can have text across the aiming dot.

A successful `--before` proves an unwanted start, not a pass. For the fix, drop that flag and give the new revision. Both the repeated key and its release must leave the same result up. Require a fresh press to reach Night 2 in the office just once. Use `--tier desktop` for desktop graphics. The default is keyboard input with Quest graphics, not a headset. Reports and original pictures go to `out/work/title-return-<label>/`.

To check the actual production output, build it first, use the short revision embedded in the game and choose two unused labels:

    node tools/lib/title-return-check.mjs return-lamp "$(git rev-parse --short HEAD)" Enter --dist
    node tools/lib/title-return-check.mjs return-ear "$(git rev-parse --short HEAD)" Space --dist

The view pans behind the result even when the night is stopped. Compare the original PNGs at the same body time: returned against repeat, then held against up. Within each pair, time, body step and image digest must agree exactly. Between those pairs advance three times, then twice after release. Throughout, require the same visible result text, night number and rule step, a clear view and no settings panel. Only a fresh press may reach the office. Require a second reading with the same new night number and a later rule step. A changed background across different times is not a reason to accept or reject a key. Preserve any incomplete run.

## Browser clock refusal and late close · R423

    node tools/lib/sound-clock-check.mjs stop-refusal

Use Chromium and a real AudioContext on a local empty test page. This is not a listening test. There is no cue request or external audio service. For a negative control, use the same tool on Sound 12 (93a3e46) with `--before`. On the candidate, omit that flag. Intercept one operation at a time: reject its promise, delay closing, or throw at the call. A refused suspend or resume must be counted and recover on the next deliberate request. On stop the game must not be ready, even when the clock itself still says running. Keep the clock's observed state and the close result separate. Neither belongs on the list of unusable assets.

Exercise another stop, rest, input, visibility and step. Count exactly one close request, no extra context and no later wake. Try changing a returned counter; this must not change the next reading. Fail on page errors, unhandled rejections or the injected exception text in logs or reported facts. In the slow case, let the real close finish and check its state. Clean up a refused close from the test side only after reading the last snapshot. See `out/work/sound-clock-<label>.json`.

## Ordinary VR exit versus permanent stop · R424

    node tools/lib/xr-end-check.mjs leave-probe --root out/work/xr-55-268 --before

The negative control is the separately received xr-55 session module, not an assertion that this version is on build. For the new module use another label, its checkout root (defaults to the repository root) and no `--before`. Create `out/work/` first. The test imports the module, records its blob, uses real three.js scene and camera objects and controls only the permission and end responses. It is not an emulated or physical headset test.

A normal exit releases the camera. Concurrent Leave clicks share one request. After a refusal, a later deliberate Leave may try again on a live page. A permanent stop never retries a refused or unanswered request. Check both a stop requesting an end and a stop joining a pending Leave. In either case, before supplying any answer, the camera must already belong to the ordinary scene and the local leave must be complete once. The headset has not yet ended. Then supply a late rejection or an end event. Require no new entry, duplicate cleanup or unhandled rejection. See `out/work/xr-end-<label>.json`. Test the renderer, input, settings, notice and physical device separately.

### Lose graphics while playing in stereo · R420 and R424

Run against a local production build from the checkout root. The revision comes from that build, not a later documentation commit. Never hold up a real headset's exit for this check.

    rev=$(git rev-parse --short HEAD)
    npm run build
    node tools/lib/xr-live-interruption-check.mjs office-delayed "$rev" late

The test uses the IWER Quest 3 emulator. It enters VR through the page, waits for a two-eye title, then starts a night with the right trigger. Once the office, night and audio are advancing, interrupt WebGL through the browser extension. Keep the answer to the session's end request pending until after graphics return. The page must **already** have left locally, released the camera, stopped sound and hidden VR entry. There should be one end request, no end event yet, no new picture, no change of input or drawing setting, and no further play. Try the stick, trigger, keyboard, page clicks, window sizes and the old VR button.

Finally allow the original answer. Require one end event, one local leave in total and no restart or new session. Inspect the four pictures and the report in `out/work/xrlost-<tag>/`. The two-eye office is simulated. The reload instruction is a browser overlay; this test does not tell us what appears in a physical headset. A module refusal test is not a live session refusal test.

This is a regression test, not a passing release check. The local trial uses the unmerged page, size and headset changes as one game. A run against ordinary build without those changes is not a measurement of the candidate.

With IWER 2.9.2 and Three r187, require zero canvas writes while the answer is pending. In the late-answer case, expect the two trusted resizes, followed only after end by an untrusted 800 × 400 resize. The emulator reattaches the same canvas and returns its two dimensions. Three restores pixel ratio and size. Verify exactly three width/height pairs with unchanged values, a constant drawing buffer, no focusable addition and no restart. The only extra non-inert body child at that point may be the original canvas with tab index −1. The notice must still cover all four corners and the centre. This exception is not for any game resizing.

On Dec 17 the final local attempt passed those state assertions, but failed with 54 errors. The previous run had 48 and first failed on the resize comparison. Both live reports kept messages, not stacks. Neither counts as a pass. Do not repeat this same test or make its empty-error check optional.

### Isolate the emulator's frame clear, without a game

    node tools/lib/iwer-clear-diagnostic.mjs empty-canvas-01

Use a fresh label. Only a small WebGL canvas and the installed emulator are served to the browser by interception. Compare plain WebGL, the emulator with default clearing and a separate emulator instance with its automatic clear disabled. No Three.js or game in any page. See `out/work/clear-isolation-<tag>/report.json`. The diagnostic succeeds only when it isolates the error. That is not a successful headset run.

On the recorded install, all three contexts lost and restored once. The default emulator alone produced errors. Its stack pointed to `onDeviceFrame` in `iwer.min.js:1:92308`, the element access in `clearColor` (`lib/session/XRSession.js:184–193`). The colour read is null while context is lost. Do not disable clearing in the game, patch the package, or classify older messages on text alone. A differently designed future integration check needs live throw sites, loss and end timing, and a control with the original runtime. Keep every page error, console error and rejection.

## Is the wolf diorama grip on its actual handle? · R302 and R419

    node tools/lib/hall-grip-check.mjs hall-l left --pickup
    node tools/lib/hall-grip-check.mjs hall-r right --pickup

Run one at a time from the repository root, using new labels for new runs. The named hand operates the grip. The other holds the flashlight. Use `mesh` instead of a hand to check only the record and model. To reproduce the old behaviour, set `--root=<checkout of e90f28b>` and `--before`. That checkout needs the runtime dependencies and the generated game inputs too. The negative control is expected to reproduce the air grip, not to pass as the repair.

The game uses the room index. Compare it with the separate Great Hall record and the checksum of the shipped room model. Measure both points against every triangle in that model, then check that the target is the centre of the outward face of the keeper's pull. The face is 140 by 24 mm. Merely finding wood nearby is not enough.

In the emulated headset, enter the real night on seed 8. At the mapped entry, aim the flashlight at the pull. Try the other point first, then the intended one. Require the marker and the tracked and drawn hand to agree, one entry, H16 in the night rules, one exit and a return to the entry with no accidental pickup. This is a static handle. No swinging door is claimed.

With `--pickup`, put the guard by the bottles in the Loading dock. In separate headset pictures with no body step between them, press outside reach and move inside, then do the reverse. The next body step must reject the first and accept the second. Check the held object, then the release. The placement helper sets the test starts and moves the emulated controller, not the rule result. These checks say nothing about the comfort of the reach, real tracking or headset speed.

The JSON and original stereo pictures go to `out/work/hall-<label>/`. Inspect the pictures as well: a correct centre can still leave an oversized marker, a hand through the surface or a prop that does not look like its name.

### Is there one upright handle at the wolf diorama? · R427

Use the game with the corrected grip in both runs. From a checkout with the new tools, run one command at a time with unused labels:

    node tools/lib/hall-grip-check.mjs upright-l left --cue
    node tools/lib/hall-grip-check.mjs upright-r right --cue
    node tools/lib/hall-grip-check.mjs across-l left --cue --prior-cue --root="${OLD_HALL:?set OLD_HALL to the checkout of 7a88b33}"
    node tools/lib/hall-grip-check.mjs across-r right --cue --prior-cue --root="${OLD_HALL:?set OLD_HALL to the checkout of 7a88b33}"

Set `OLD_HALL` to the path of a prepared copy of the preceding build. `--prior-cue` expects the old crossbar at the corrected point. Do not use `--before`, which expects a different grip point. The operating hand is named on the command; the other controller switches the flashlight.

Compare the eight original pairs of eye views per run: approach lit and dark, hand open 25 cm short, touching in darkness, still touching when relit, squeezed, inside, back out. Separately, a squeeze at the old centre about 33 cm away must fail. A touch must not hide the guard until the squeeze. Inspect both eyes for silver, amber and green in that order. Part of the upright amber marker disappears behind the glove. Compare the opening and return on matching timelines. A changed pose or a longer hold is not a pixel comparison.

The following uses the actual before and after modules from local Git history with the other runtime inputs held fixed. Run on the R427 inputs, not a later game with unrelated changes. The optional second full hash defaults to HEAD.

    node tools/lib/way-cue-check.mjs edge-pair 7a88b337e5791977ae0356f49ea6d5dce01fd6dd ebc03ecf5bb195d8a8c29beb84a190999aabf985

Expect 368 paired cases across 23 places, normal rooms and `rooms=0`, both flashlight hands, and entry, shut, exit and approach. At 2,576 stages compare the gestures and visible objects, allowing only the verified direction flag and bar transform on the outside of H16 in the furnished museum. Check `out/work/way-cue-<label>.json`. A repeated bad hold at a missing cover can be unchanged in both versions. Use the separate cover test to check that defect. Neither the module comparison nor emulation measures real headset comfort.

### Does a missing curtain or coat rail still give the hand something to pull? · R396 and R397

Do not relax the one-file check for the wolf door. This separate test requires a clean checkout of the proposed three-file XR change, the previous revision in local Git history and the usual local dependencies and map distances. Invoke this record's checker by its full path from the candidate root if it is not in the candidate. Supply both full revisions and a new label. The unchanged inputs must match, including the room index. The tools directory may contain new tests.

    node "$CHECKS/cover-cue-check.mjs" missing-pair "$BEFORE" "$CANDIDATE"

Set CHECKS to the absolute path of tools/lib containing this check. It loads each unchanged copy of way.js from Git with the other inputs held fixed. Compare entry, refusal, exit, passing an open place and passing a shut one at all 23 places, with either flashlight hand, in furnished and plain rooms. In the 460 pairs (2,668 observed stages per version), only passing or facing a shut H19 or H21 may differ. Expect no shape to grip and no hold on an absent covering. All 20 H16 cases, including the upright cue, must still match. See out/work/cover-cue-&lt;label&gt;.json.

This is not a test of headset pixels or vibration. Check both controller paths separately with cover-reach-check.mjs. Preserve the locked but present H1 grip and the refused entry. Also run xrhands with --hides and the repair regression on the candidate. Compare the actual three XR files and their integration before accepting it.

### Compare the absent covers with a nailed-shut crate in both eyes · R396 and R397

Use the same production game and map before and after the XR change, in two clean checkouts with `dist/` built at each revision. Keep the seed, head height, controller targets and flashlight hand fixed within a pair. Use a new tag each time. Run one browser at a time from the lead checkout:

    node tools/lib/cover-live-check.mjs old-l left  --before --root="$OLD"
    node tools/lib/cover-live-check.mjs new-l left           --root="$NEW"
    node tools/lib/cover-live-check.mjs old-r right --before --root="$OLD"
    node tools/lib/cover-live-check.mjs new-r right          --root="$NEW"

The named hand does the work. Its opposite holds the flashlight. The script starts seed 1 with the flashlight controller, steps the body, puts the guard at each entrance through the test interface, and moves the other controller out of reach, up to the marked point, then to the centre. It does not edit the nightly selection, call the grip logic directly or set the answer. It verifies the served entry script against its on-disk hash. These are tests of interaction at a place, not the route to it or the earlier held-trigger start test.

Check both the JSON and the six unretouched two-eye frames in each `out/work/cover-live-<tag>/`. At the drawings alcove (H19) and cloakroom (H21) the covers are missing. Before the change each has an edge, a proximity request and a held grip on squeeze. Afterward expect none, no use on squeeze, but still a timed refusal on a direct trigger at the bare spot. In both games H1 still has wood to take: one proximity request, one use on squeeze, no movement of the edge or entry, no repeat on hold, and a clean release. At all three there must be a single refusal in the headset and no hiding, pickup or throw. Compare exact steps and both grip positions; inspect any errors or mismatches rather than discarding them. This measures the game's haptic requests, not actual motor output, comfort or hardware performance.

Press and release the trigger on consecutive headset pictures as well as consecutive body steps. The emulator can keep sampling the trigger on a picture when the test holds the body still. A round trip to the test runner with that button down is not a single-picture tap. Check that the release has no use, the notice ends on the original step plus 150, and the later sample has neither another use nor a renewed notice.

    node tools/lib/cover-pair-check.mjs old-l new-l old-r new-r

Run this on the four successful recordings, not on the JPEG sheets. It verifies the original hashes and the hand, light, prompt, pose and step. Compare the full 640 × 640 image in each eye before reaching and on squeeze. The missing covers should change pixels only inside the fixed close-up (320 × 207 from x 160, y 220 within each eye). The nailed crate must match everywhere. Inspect the logged bounds of any difference. This compares these exact views, not every possible pose.

## Does the second part of a repair wait for the player? · R405

The reset comes before the dial in the Workshop. The case door comes before the key in Antiquities. The window comes before the latch in Paintings. Release E at the exact instant the first action has counted in full. Leave it up for a second and then finish. The second part should be ready to use but still in its starting position. It should not turn early. A reset button may spring back when let go.

First check the recorded sums. Use the commit with all 14 reports, not just the code change. This recounts the supplied evidence; it does not launch the game. The old J7 example should fail the original handoff check for the recorded reason; do not discard it or relax the tolerance.

    node tools/lib/repair-report-check.mjs <revision-with-reports>

For an independent desktop check, prepare two clean checkouts with their own compiled games, unchanged map and room data, navigation data, Playwright and Chromium. Use production builds. Keep the test tools in the checkout running the commands, and point --root to each game's own folder. Use two fresh tags in place of prior and trial. Each test writes a new directory under out/work. Run one page at a time.

    for code in J3 J7 J8; do
      node tools/lib/repair-key-check.mjs prior "$code" --root=/path/to/old --old || break
      node tools/lib/repair-key-check.mjs trial "$code" --root=/path/to/new --compare=prior || break
    done
    node tools/lib/repair-view-check.mjs prior trial

The page starts with Enter. The observer places a stationary guard at the job, sets a single early fault and defers the creatures. It sends actual E presses and releases. At each rules step it reads the two mesh transforms relative to their room mounts, then compares them to the earned work, grip report, prompt and known positions. It checks that one second of rest adds no work and that the final pose, credited time and key events match the control. This is a controlled input test, not a full night, a walk from the office or a measurement on a headset.

The last command uses ImageMagick 7. Keep the original PNGs, including the bad case, and the two JSON traces for each room. The check compares all the RGB pixels in the first picture and after the pause, and measures the second part's angle again from its world matrix. It reports the bounding box of the changed pixels, including how many lie outside an inspection window around the projected pivot. Exit 2 means the change is absent or extends beyond that window; inspect it. Pixel differences alone cannot tell whether the player will notice the movement. Look at the full view as well as matching enlargements. A clean desktop result still needs a separate check of release, regrip and completion with the VR hand on the actual part.

For every pixel that differs, take the largest absolute difference in its three 8-bit channels. The report gives the peak inside the window and a histogram of those differences outside it. For example, a count under 1 in that histogram is a one-level change, not one degree. The window is strictly less than 80 pixels either side of the pivot and 60 above or below. Do not expand it, discard a one-level difference, or treat matching at the pivot as a whole-frame pass.

## Can the guard read all the outstanding repairs? · R429

Read the line on the tablet itself. A full sentence in the page's test data is not evidence that a player can see it. The first check is a component test. The next two use actual Enter, Tab and number keys against a compiled desktop game. Run each separately with a fresh tag, from the repository root. The game checkout needs an unchanged production build, local dependencies and Chromium; use its own folder for --root or omit that option for the current checkout.

    node tools/lib/tablet-sheet-layout.mjs labels
    node tools/lib/tablet-sheet-check.mjs desk office --root=/path/to/built-game
    node tools/lib/tablet-sheet-check.mjs lobby pa --root=/path/to/built-game

The component check loads the unmodified tablet module and local three.js files in a browser, without starting the game. It measures the boundaries of the actual text calls, not an estimated number of characters. It checks the nine headings, the list before any fault, the twelve single labels, permutations drawn from distinct wings, two no-picture cards, removing a middle job and clearing the list. The combinations are layout tests only. The separate sample comes from the game's simulator, seeds 1–10, with the guard still at the starting desk, no repairs, ordinary job timing and delayed wakes. See out/work/tablet-layout-TAG.json. This is not ten games played to dawn.

The compiled checks use short schedules (breaks at 2, 5 and 8 seconds), delayed wakes and a placed, stationary guard. The office case starts with the Storage pipe, then adds the case in Antiquities and the Armour hall sensor. The pa case starts in the Lobby with the Sculpture court announcement, then adds the Loading dock alarm and Paintings window. The optional case route starts with the Antiquities case alone. Use --tier=quest only for flat Quest graphics, not headset evidence. Use --views=open1,open3 or --views=none to limit full screenshots without omitting the six native word strips.

For each observation compare the list of unresolved jobs against the map, the full words against what the tablet sent to the canvas, and the canvas against the player's view. The tester watches only the raised tablet's text material. It replays native text calls on a detached wider canvas. Either browser raster path must reproduce every RGBA pixel of the original rectangle exactly before counting pixels lost on the right. The game texture is never widened or replaced. A prompt or cover warning invalidates this check. Keep the bad strips, switch to Camera 7, lower the tablet and raise it. Check the list again. Review trace.json, the PNG strips and the full screenshots under out/work/tablet-sheet-TAG/ROUTE/.

Exit 2 means missing words or text beyond the edge. Exit 1 is inconclusive, including a changed drawing contract or a failed pixel comparison. Exit 0 is not by itself a readability pass. A different design with compact names or additional lines needs a check against the intended complete job and room labels. Inspect real frames at play size and in both emulated eyes separately. R416 and R426 are about warnings laid over the tablet, not this list.

### Check each tablet row against the game (R429, four-line version)

The earlier R429 and R416 readers test the original two-line format. Keep those checks on their original revisions. The check here uses two clean games: OLD at 5608285 and NEW at bdd79ff. Compile the two separately with the commit label each build would normally use. These commands run from the checkout that has the QA tools. Use fresh tags and one browser at a time. A recorder returning zero means the sequence finished, not that the writing fits.

```sh
node tools/lib/tablet-rows-layout.mjs "$OLD" "$NEW" layouts
node tools/lib/tablet-rows-live.mjs "$OLD" oldpanel pa desktop panel
node tools/lib/tablet-rows-live.mjs "$OLD" practice pa desktop practice
node tools/lib/tablet-rows-live.mjs "$NEW" newpanel pa desktop panel
node tools/lib/tablet-rows-live.mjs "$NEW" mended pa quest mend
node tools/lib/tablet-rows-live.mjs "$NEW" desk office quest list
node tools/lib/tablet-rows-live.mjs "$NEW" offline down quest card
node tools/lib/tablet-rows-live.mjs "$NEW" fog haze quest card
node tools/lib/tablet-warning-live.mjs "$OLD" oldnotice jobs quest samples
node tools/lib/tablet-warning-live.mjs "$NEW" newnotice jobs quest samples
node tools/lib/tablet-rows-check.mjs "$OLD" "$NEW" oldpanel newpanel mended desk offline fog practice oldnotice newnotice
```

1. Layout only. Compare the two unmodified tablet modules in Chromium. Use every heading with no repair, then every ordered list of up to three repairs with distinct wings. Rotate the selected camera between lists. These are 9 empty, 12 single, 102 double and 552 triple layouts, not 675 live nights or a full cross product with camera numbers. Separately remove the middle, then the first and last repairs from a list that includes both camera failures. Check for stale lines and redraws on an identical step. The file is `out/work/rows-layout-TAG.json`.
2. What appeared. The compiled check stores its report and PNGs under `out/work/tablet-warning-TAG/`. It measures the original 1024×128 canvas and projects the four corners of its mesh into the actual window. The extended copy must agree pixel for pixel inside the original rectangle before any ink can be called missing. Repeated reads can change the browser's raster method. Check both replays against their own originals rather than treating a different PNG digest as proof of a missing letter. Check every line of a full window against both the forward and mirrored strip. This tests rendering, not human readability.
3. What should appear. Start with the night's unfixed codes in order. Resolve the rooms and full descriptions from the map and compare them to the unabridged record. Check the agreed short labels independently against the paint calls, row numbers and actual ink. Test that even the same wrong location in every printed and reported field fails. Check the button in use, header, missing-picture reason and exact key order including releases.
4. Seed 36. At the Lobby test position, use the keyboard to open the tablet, choose cameras 4, 9 and 6, then compare matched desktop views on 6. For the longer test, switch to 7, close, reopen and fix the Loading dock roller door before the Sculpture court PA and Paintings window. Hold E at each fixture's test position, then return to the original view. The window should move up, remain by itself and finally disappear. Check the old controls at 640×360, retaining all 14 room meshes but disabling the loose props, air effect and reflection pass. This reduced scene is not visual evidence. Do not use rooms=0: that control can fail the fixture's asset check before any input. The new sequence is at 1280×720 with Quest graphics. The positions and early breaks are staged, with wakes delayed. This is not walking the route, playing a normal night or testing a headset.
5. On seed 1 check the Storage pipe, Antiquities case and Armour hall sensor. On seeds 5 and 8 keep the list visible over the two different missing-picture cards. Separately compare the H21 refusal before and after the change, including the last step of its timer. Do not infer that a narrow screen fits, that the ordinary XR prompt is clear or that the player can read the list in a physical headset.

## Does the next repair wait for a new grip? · R405

These are three different tests: stop exactly between the parts, release partway through one, and inspect where the visible glove goes. A valid game clock does not prove any of the others. Use a clean production build in a separate checkout for each version, with its own dist folder, the public assets and development dependencies. Keep the same map and room data. Run one check at a time and preserve its output, including a negative control. Use fresh names. Do not point these tests at a deployed site.

From the checkout with the tests, with the prepared game's root in GAME:

    node tools/lib/repair-hand-live.mjs "$GAME" photo J7,J8
    node tools/lib/repair-hand-live.mjs "$GAME" scan J7,J8 --surfaces
    node tools/lib/repair-grip-check.mjs out/work/repair-hand-scan out/work/repair-hand-photo --controls

The first pictures have two 720-pixel eyes. The scan has two 320-pixel eyes, plus indexed world triangles. The observer checks the compiled script the page actually loaded. It enters a synthetic early-fault night with delayed wakes, seed 1, an emulated 1.7 m head, a flashlight in the right hand and three body steps per observation. The guard is placed at each repair. The left controller moves with the first part to the boundary, opens on the next reading, waits two seconds, grips the second part and turns it to completion. No forced possession or repair credit. The two sizes must agree on the selected grip, work, motion, possession and room state. Output: out/work/repair-hand-TAG/report.json, per-eye pairs as JPGs, and with --surfaces two compressed sets of mesh observations.

The first counted boundary, first open picture and the first part coming to rest are different instants. Compare the same pair of instants on both sides. The first part may finish drawing motion it has already earned. No work, possession or turn of the next part is allowed in the idle interval. A fresh grip still owes the remaining time. Never infer fingertip contact from agreement between the room's grip point and the XR input.

For the negative control **only**, put a compiled ac43bfc2727841fb4ae84d0de4a0d69542e8fb21 checkout in BEFORE:

    node tools/lib/repair-hand-live.mjs "$BEFORE" oldscan J7,J8 --surfaces
    node tools/lib/repair-grip-check.mjs out/work/repair-hand-oldscan --before --controls

Expect exit 2 from the first command: both repairs turn early. Do not discard the traces or treat an exception as that failure. The second accepts only the pinned control revision and tree with those four failed assertions, verifies the previous formula and full remaining time, then checks geometry. It does not turn that control into a timing pass.

### Partial release and paired recordings

On the new checkout, use a clean output folder so an earlier xrfix.json will not be overwritten. The first command uses the recorded handoffs and the calculation actually selected by the tester. The next two commands exercise the three specific repairs and audit that new result.

    node tools/xrsum.mjs
    node tools/xrfix.mjs --dist dist --only J3,J7,J8 --width 640 --height 320 --tell
    node tools/lib/repair-paused-check.mjs out/work/xrfix.json --controls

The last check derives the interval boundaries in integer rule ticks from data/map.json, the room shares and config/rules.json. Compare measured angle for the Workshop dial, fraction of travel for the door and leaf. The plate and controller conventions for positive Z turns have opposite signs. Keep the other formula in the record, not as a fallback. A forced old pose, extra idle work, early transition or shortened finish must fail. The pause times here are inside an action, not the boundary test. It does not cover J10.

For a single new boundary recording use tools/xrturn.mjs with --dist dist, --only J3,J7,J8, --per 3 and --name followed by a fresh name. Add --light left to work with the right hand. The original VR 214 comparison also includes J7 at one body step per observation. The receipt check below is for those six original compressed files plus the exact xrturn.mjs, not for newly recorded bytes. The hashes and names are in kit/mail/vr-builder-214-r405-b-compare.md. The separate reader check needs the isolated Night 152 revision available locally. Neither command starts a headset or publishes any data.

    node tools/lib/repair-hand-receipt.mjs "$VR214" --controls
    node tools/lib/repair-work-check.mjs 2bde95b597d5c690a134d1f55d04a0ec186897c9 --controls

Keep R417 separate. The reader predicts positions from counted work and is also exercised with deliberately absent meshes. Neither its progress nor the pose where a part would settle is a guarantee that a rendered body can be taken.

### Is the glove touching the outside or passing through? · R430

Read the six scans per repair: first open, at rest, second grip, during the turn, completion, first open after completion. The latch grip is specified at its starting angle. Undo that angle before applying the measured world matrix, then check against the separate change in angle from the room placement. A strict crossing needs an edge to pierce the inside of a triangle with its ends on opposite sides. Exclude grazing contact. The synthetic controls exercise both orders, coplanar faces, a single touching tip, separation and which surface is nearer.

Positive counts establish intersections, not their depth or relative severity. Zero pairs alone do not establish clearance. The printed distance interval uses a box lower bound and a vertex-to-face upper bound. The two ray counts compare the glove and part only at actual eye pixel centres, ignoring materials, antialiasing and other objects. Check the pictures as well. A successful geometry report can describe a failed grip. These controlled tests say nothing about comfort, reach in a physical headset or a night played by hand.

## Can one walking step put the wrong thing in the hand? · R413

Run from the checkout containing the observer. Point BEFORE at the isolated body d5bd4c10 and TRIAL at a4428c60 or a successor, not at the timing merge. Each needs its original package.json, src/core/time.js, src/sim, src/game/{body,input,session}.js, tools/lib/world-node.mjs, data/{map.json,nav.json,free.u8,sight.u8} and config/rules.json. The first two commands need no external recording.

    node tools/lib/grab-choice-check.mjs "$BEFORE" --before
    node tools/lib/grab-choice-check.mjs "$TRIAL"

The game body starts at (25.70, 34.55) facing east. The left hand is 1 cm from the donation box and 46 cm from the tins in the horizontal plane. Compare standing still, walking and running, with the index omitted, equal, different, invalid or supplied without a grab. Each comparison includes the following 30 steps without a fresh grab. The before mode expects the unmodified choice, not a safe pickup. On a4428c60 the three explicitly undefined inputs must be reported as failures (exit 2). On a corrected trial require no failures. A fixture or input error (exit 1) is never a result.

Optional: add --receipt followed by the original VR 203 xranchor-pair.json.gz path to either command. The observer verifies the uncompressed hash. It reconstructs the drop position from the destination's navigation point, then the placement grid and direction from the original loop in tools/xranchor.mjs on 745785e2. Starting at the printed decimal positions alone changes some tie breaks. The positions must print exactly as in the recording; every unnamed choice must match the original, with no skipped rows. Otherwise there is no full-set result.

Only then compare the numbered grab to the original and to the same movement without grabbing. Include both objects, the held offset and bumps. The receipt has 768 grabs that should stay, 768 moving substitutions that should be refused, and 768 steps with no grab. These were deliberately chosen tests, not a probability of failure. The observer supplies the recorded number itself: it cannot prove that the current hand sends that number, that a closed grip will not send another, that an item looks right, or that a physical controller vibrated.

### Broken objects and neighbours · R413

Use the same BEFORE tree as above. The first command reconstructs the pairs from the map, including the drop. No browser, controller or owner test code. Wakes are deferred for this isolated check. Use a new filename for each recording.

    node tools/lib/grab-neighbour-check.mjs "$BEFORE" --save out/work/attempts-NEW.json.gz
    git show f6f4becc:out/handanchor.json | node tools/lib/grab-neighbour-check.mjs "$BEFORE" --record /dev/stdin

The optional second command needs the local Night 154 bundle, not just build. It checks the original pair counts, the broken-object choices, examples, the positive control and all eleven switches. It also rejects seven altered copies. In the independent positive control, temporarily treat the broken item as intact. This is not a claim that an actual player can pick up a broken item.

For pairs that start intact, compare two procedures. In the original one, take a step without grabbing and put the feet back before the grab attempt. In the second, repeat the whole drop and start fresh. A bump can break the bottles on the first step and affect the next attempt. MEASURED on d5bd4c10: 1,062 combinations, 36 different offers, 32 different outcomes. Eleven switches with the first procedure, fifteen with the second. These are different initial states, not a change to the game.

## Does a click take what was on the screen? · R431

Run from the checkout containing the observers. GAME is an absolute path to a separate clean checkout with its own installed dependencies, built with npm run build on the revision to test. Keep the source, the public folder and the built page from that same checkout. Use a new tag each time. Each command uses one browser, one page at a time. All GET requests must stay local. The page checks the served game script against the file on disk.

    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-full --cases still,run --photos
    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-order --cases first,later --small
    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-pace --cases walk,sneak --small
    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-close --cases near,break --small

On each fresh page, use controlled feet and gaze to find the Workshop tins, pick them up, throw them at the Loading dock, wait for the real landing and face the bottles. No direct inventory change, new input source or item placement. Check the visible prompt at the click, the next body step and the held state afterwards. Compare game data, the object's assignment to the hand, what the prompt says and, with --photos, the actual screen. The small viewport is 640 by 360, not the 1280 by 720 of the full pair.

Still versus run: no key or Shift+A before the click. First: mouse first, keys before the same body step. Later: move one step, release the keys, read the new prompt and then click. Walk and sneak use A alone and Control+A. Near and break start closer to the bottles, without movement or with Shift+A+W. Record breakage separately from a simple change of nearest object.

### Check that the crossing is reachable on foot

    node tools/lib/grab-route-plan.mjs "$GAME"
    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-route --through --cases run --small --photos

The first command is a Node plan, not a browser result. From the normal spawn, run through the Lobby and Great Hall into the Service corridor. Fetch the tins in the Workshop. Return through the corridor to the Loading dock. Throw them beside the bottles. Find a whole number of running steps and mouse pixels to approach just on the bottles' side of the line. Both objects must remain within reach before and after stepping left. This is a deliberately chosen test case, not a typical route or an estimate of how often players are affected.

With --through the browser uses no position or gaze setter. It receives Enter, key presses and releases, relative mouse travel and three clicks. It uses the normal night with a stepped frame clock. Check the actual clock, feet, gaze, held item, object positions and prompts against the plan. Compare each rules tick as well as the ends of the movements. Keep the offer, result and thirty more body steps. An ordinary game with a steady frame rate, a full night, a person playing and a headset are separate checks.

The report is out/work/grab-desktop-TAG/trace.json. A completed comparison with a substitution exits 2. Matched choices exit 0. An incomplete trace, a refused selection on this baseline or a failed input check is not a pass. Read the actual result and compare any changed behaviour to the intended rule before using these checks on a fix.

### Can a click made with no offer take the first object in reach?

    node tools/lib/grab-route-plan.mjs "$GAME" --entry
    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-entry --through --cases short,edge --small --photos

The first command is a plan only. The second walks from the office twice by keyboard and mouse on separate pages. Check the button events against the prompt at that instant, not the words after the body moves. Compare the feet and gaze at each stop and the 48 clock readings per walk to the plan. Check the four original frames from each page and the item still held at body step 715. Times here are body steps from the start of the night, not absolute browser ticks.

MEASURED, 280y on 713e0d46, seed 1. The Workshop tins have a 1.30 m reach. Neither page offered a pickup at 682 (1.428532 m) or 683 (1.364038 m). In short, clicking at 682 left the hand empty through 684 (1.299764 m), when the pickup prompt appeared. Clicking again at 684 took N7 at 685. In edge the only press and release were at 683, both with no prompt. At 684 the tins were in hand and the prompt already said to throw them. Both pages still held N7 at 715. The completed trace has no substitutions but lists edge under unoffered and exits 2. A missing offer is different from the two-object switch in the dock. Neither case measures how often it happens.

### Press versus release in the preserved desktop preview

    node tools/lib/grab-desktop-check.mjs "$GAME" NEW-drag --preview259 --cases still,run,release --small --photos

The optional local packet is out/work/play-preview, not a live address. The adapter in tools/lib/grab-preview-frame.mjs checks all 131 files, the digest of the served script and the restricted frame. It requires the original 7fb104e game and the unchanged clock and browser harness. Use that game's own title and initial click, not the newer starts.key flag. Click on the offered object, repeat with a running step, then hold the button while moving and release after the new prompt. Drag 30 pixels after each pickup. Check what is still in the hand as well as the change of direction. Do not deploy anything.

MEASURED, 280n: press and release on bottles before moving gave tins on the running step. Pressing on bottles but releasing on the new tins prompt gave tins as offered at release. The drags turned the view by −0.066 radians, without a throw. This is evidence about the saved files, not a test of the online host.

### December 17 desktop evidence

MEASURED, seed 1, local 713e0d46, built script SHA-256 968e12afaff017e64cf615f594231eec2eaa1ceb24b23e5107965a367d83368d. In the first two runs the offer JPEG matched byte for byte. The player held the jar for N3 or the tray for N7; these are stand-ins, not the proposed R408 shapes. One step is 1/60 of a simulated second, not one frame on a measured device.

| Run | What happens between the offer and the next step | Result |
| --- | --- | --- |
| 280h | Still or run left 6.67 cm | N3 or N7. Both intact. |
| 280j | Office to Workshop, then dock. Press and release on N3 at 1407, run left. | N7 at 1408, still held at 1438. Both intact. |
| 280k | Click before keys, or click only after the changed offer. | N7 in both. Wrong in the first case only. |
| 280r | Walk left 3.33 cm or sneak left 1.67 cm. | N3 both times. |
| 280s | Closer, still or run diagonally. | N3 intact when still. On the diagonal N3 breaks and N7 is held. |

The office route used 26 commands over 1,438 body steps. The browser recorded 80 trusted button or key events, 20 mouse moves and 96 rules boundaries matching the planned steps. At 1407 the distances to N3 and N7 were 1.107 and 1.116 m. At 1408 the distances to the same ground positions were 1.109 and 1.100 m. Both are within reach. The hand had already moved the model, so do not take its position in the result picture for the original target position.

Pictures 554 and 555 use the two 1280 by 720 offer and result frames per case from 280h. The strips are 426x42+427+569 crops enlarged three times. Picture 556 uses the 640 by 360 office, hall, find-tins, take-tins, west, land, offer and result frames from 280j in reading order. The last two strips are 388x40+126+268 crops resized to 640 by 66. All are ImageMagick Triangle resizes, with DejaVu Sans captions outside the frames, unchanged exposure, JPEG 4:4:4 at the configured quality. The four-times brighter and phone copies are for inspection only.

## Does the repair count what the hand did? · R417 and R410

Keep the Night and XR trials out of the working game. The exact ancestry, including the order of both merges, is in kit/mail/vr-builder-219-pair-history.md. The local comparison requires the six original compressed records, not a build checkout alone:

    node tools/lib/repair-turn-receipt.mjs out/work/incoming280/vr-218 --controls

Check every uncompressed size and SHA-256 against section 13 of kit/mail/vr-builder-218-r417-pair.md. Require exactly one row for each combination of repair, motion, start and steps per picture. The pose run is the count pair with six XR files from the pose pair. The two absent-tap controls and the trial without the reader are distinct. A rerun includes its own elapsed time and is not an original receipt.

The rules run before the current body step. Do not count the squeeze itself. At every later rules boundary use the preceding step's focus and use bit, stop after completion and compare the whole award sequence. Independently check held intervals, grip edges, missed boundaries, count, finish and the recorded stop position. The 13 damaged-record controls have to fail. A zero exit authenticates and checks the records. It is not a pass for the trial.

MEASURED, 280u: 4,620 rows. Of the 150 following motions per main variant, pose, count and glide dropped use while held in 0, 120 and 6. Delayed finishes: 0, 7 and 1. Missed rules boundaries: 0, 13 and 3. The delays here are all on the gallery latch, not every repair. In contrast, a still or retaken grip at start 0 on the tap and Workshop dial earns two counts rather than one on pose with five body steps per picture. Neither result justifies a merge.

For the latch at five body steps per picture, start 0, glide lost use on steps 24, 29, 54, 59, 84 and 89. Only the losses just before 30, 60 and 90 cost a count. The four credits arrived in the pattern 1010101 instead of 1111. Completion moved from 60 to 105, a 0.75 second difference in simulated time. Five other starts lost use without missing a count.

These are Node tests of a simulated single hand. Empty bodies stand in for room models. Earlier parts of multi-part jobs are pre-counted. No moving player, creature, rendered contact, physical headset, two-hand motion or fresh full-night test. Following the drawing is not identical to replaying a fixed controller path independently of that drawing.

## A closed grip at entry, a missing controller, and two very quick squeezes

MEASURED Dec 17, job 281. The player should be able to enter VR with a fist already closed, or reconnect a controller that way, without taking anything. With an empty hand, seeing an actual open grip once is enough to accept the next squeeze. An absent controller is not that open reading. Keep possession and intentional actions of a hand already full.

### Recorded controller tests

The paired originals are the two xrenter gzip records in the VR 220 packet, not the logs of the controller-removal suites. The input on the earlier side is be5bfd53, which already contains the controller return change. Run `node tools/lib/xr-session-receipt.mjs <folder-with-original-gz-files>`. Check the two file hashes against the originals before interpreting the results. On fresh game inputs run `node tools/xrenter.mjs`, `node tools/xrback.mjs` and `node tools/xrgone.mjs` separately. Give each new recording its own path; it is not one of the originals.

The independent reader uses the samples, not the reported verdict or a rendered prompt. It checks 2,110 cases with 37,014 controller samples on each side, 95 groups, 12 damaged records rejected. Old totals: 22 of 59 scored checks passed and 37 failed, not 22 failures as the note says. New: 59 of 59. There are also 49 unscored lines. In 840 starts with the grip already closed, counts of premature actions on objects, hiding places and repairs went from 216, 460 and 72 to zero. Successful later closes went from 92 to 840. Normal controls included 420 closes, 90 carries, 18 swings, 46 trigger actions with a full hand and six ordinary repairs.

On the five-file integration, the rerun matched every field of VR 220's new record except the two revision labels. Controller return: 22/22 (984 cases) and 12/12 (428 cases). The unscored observations matter: both versions still have 54 early releases and 92 missed pulls. These counts describe scripted inputs, not an estimate of how often players see the fault.

### A real session boundary in the emulator

Use Chromium with the pinned IWER package, a compiled clean checkout and tracked public files. `node tools/lib/xr-session-grip-live.mjs <checkout> <unused-tag> <left-or-right> <comma-separated-cases> <photos-or-trace>` saves a report under out/work/xr-session-<tag>. Each case uses a fresh page, starts at the title, puts the player at the flat test stand, enters with two eyes and advances controlled body steps. Do not move the player a second time or inject a desired action. Read the actual served script hash, grip position, connected state, source, step, number of reads, possession, request and release. A charge in the rules, a use request and a line of text are not interchangeable.

Use the exact comparison builds: 713e0d46 for the earlier game and local rehearsal 04c27322 for the change. They are pinned by tree and compiled script. The latter has the same tree as 96495afd; its compiled game differs only by the embedded revision and the script filename. The earlier game does not yet have either grip fix. This is a different baseline from the isolated VR 220 module test. Do not silently repin a historical result.

- Earlier: left entry (photos); right fast,over,carry,entry,loss (trace); left door,before,loss (trace).
- Rehearsal: left entry (photos); right carry and separately fast,over (photos); left door (photos); right entry,loss (trace); left before,loss (trace).
- `node tools/lib/xr-session-pairs.mjs out/work/xr-session-281{l1,n,o,p,q,s,t,u,v}` for the kept directories, or supply the new directories in any order. Require nine complete pairs and the 12 failing corruption controls. A live run exits 2 on a game failure and 1 on an instrument error. The paired reader returns zero only if it finds the documented successes AND the failures. Once the failure is fixed, add a different expectation rather than overwriting this comparison.

With either hand, hold the grip from the start over the Loading dock bottles (N3, seed 1, currently drawn as one jar). Before: take at 1, drop at 23, attempted pickup with no object in hand at 24. After: still empty at 22, opening at 23 drops nothing, close at 24 takes N3. Disconnect and return closed: the same actions shift two steps later. Ordinary carry in the right hand: take at 22, end XR, check keyboard and mouse before entering another session, still holding it on return, intentional release at 45. No throw from the previous session.

R432, still failing on both builds:

- With the right grip closed, open, then closed again before the first body step, the jar is taken at 1 and dropped at zero speed at 2 while the hand remains closed. The same happens with an XR session end and restart between those two steps.
- At the wolf diorama (H16, seed 8), close the left hand away from the handle on 22, leave, come back open at the handle and squeeze before 23. Still in reach but no use through 43. Opening at 44 and squeezing at 45 works; inside at 145. End the first session open instead: the first new squeeze works at 23.
- The original photo run stopped in the successful control's intentional fade at 43, after completing the failed case. Exclude that partial control, check its available states against the separate full trace and never count it twice. The photo check now skips that obscured frame when a pulse was already sent. This changes no game action.

No claim of normal frame rate, comfort, frequency on a headset, or a night played by hand. Session entry is independent of matching the pickup number to the correct object while moving.

## The gallery curtain: what moved after the hand stopped?

MEASURED Dec 17, job 281y and 281y2. Keep this separate from the merged controller fix. Original paired VR 221 files only: `node tools/lib/xr-curtain-travel-receipt.mjs <folder-with-xrown-m840-files>`. The charge for a hiding request is not the number of samples with the trigger down. Count the request in the free state only, before entering. When a player already carries something, a held trigger can give a true level on five more readings after the request. There were 20 such readings in the earlier recording; they were not 20 more attempts to hide.

The reader checks the original decoded hashes, groups, hand, holding state, input sequence, motion, grip, pulse and pull history, and challenges ten altered copies. Compare 3dc76879 with 41808666, not two releases of the game. 160 matched pairs, 3,304 readings on each side, 25 scored lines and ten other observations. Before 12/25, after 20/25. Of 38 changed histories, 32 changed actions. The 72 paired runs away from H19 had no changed responses. The hand-only threshold remained: 199 mm no request, 200 and 201 mm one request. The same boundary held for an actual step represented by moving both headset and controller in the simulation.

To see why the trial stays out, pull 200 mm while using the stick to move the other way by the same amount. Now freeze the controller in tracking space and walk back with the stick. Compare the hand to the rig from the preceding step: the recorded rig has already moved. The hem advances from 0 to 200 mm and gives one request at step 28 with no new movement of the controller. The gap, late reading and small smooth turn variants also give a false request. Retrace 100 mm with the arm before walking back and the hem still advances 100 mm, without a request. A slow real pull during a simulated walk and a pull during a smooth turn instead lose contact. These are recorded inputs, not footage of a player in a real room.

## Does the far post block the handle where the player can use it?

MEASURED Dec 17, 281y5–y6, R428. Different trial from the controller work. With the original Night 157 bundle available in git at b9e0631c, run `node tools/lib/hem-post-lines.mjs` from the repo root. This only reads git objects. It checks the three record identities, their input files and verdict counts: 30/66 on control 4f8e8ef8, 66/67 on 16ca8195, 39/39 on the separate pull control at a7c11fd9. No combined game or new browser measurement.

Read the marker and hem from the recorded pictures at the ten distances. Cast rays with Three.js against the remaining east box, from 720 free foot positions at seven eye heights, two head directions and two eye offsets, to 27 points on the handle. Count foot positions separately from rays. For the use test measure from the feet to the entrance in the navigation data, not to the handle, as in `src/game/body.js`. At rest 2,394 straight and 2,226 turned rays hit the east post. All ten sets of counts match both records for that post. Across the stroke 11 foot positions had intersections. The nearest to the entrance was 1.5182 m. None was inside the 1.30 m use radius.

The side view still fails. This does not mean the handle is invisible from every angle or that all in-range views are clear. The arithmetic centres the head above the feet and cannot show lean, the cloth, the glove or a change between pictures. The four supplied flat pictures show a green top bar with a free end and no VR handle. On a joined build check both eyes at the first picture, first step, on approach, on contact, during the pull, on release, at catch and after reset. Keep hand-off, keyboard, shut, inside and other-spot controls.

## Can the hand pick up a different object from the one it offers?

MEASURED Dec 17, job 282, R413. Separate the desktop finding (R431), the new hand in VR and the way the objects look (R408). The changes described here are local trials. No game change from this check is on build.

For the rendered VR comparisons use the two compiled rehearsals. The earlier tree 9048fc18 is the tree of the accepted 96495afd merge. The later tree a54876a4 combines VR 224 (249d9614) and Night 156 (20a73a5e) on f64655a8. Joining it must keep the repair change in things.js. The lead's temporary commits 04c27322 and 6a037aab are local only. The browser check pins each revision, tree and served script, and refuses dirty game files. Load the tracked public files, not an extra cache of Film textures.

With the original working directories, run `node tools/lib/xr-pickup-live.mjs out/work/pair282 NEW left run photos`, choosing a new tag for each attempt. Use out/work/entry281 for the earlier version. Compare drop with the left hand, run with the left hand, loss with the right. Enter the actual compiled game and immersive session in IWER. Record both eyes, requests, actual body steps, motions and item numbers. The game supplies the stands. It is not a walk between the rooms. After a change of stand draw one view without stepping and check the rig before positioning the controller. Exit 1 means incomplete evidence; exit 2 means a completed comparison found a failure. Do not count a setup error as a refusal.

At seed 1 take the paint tins at 23, carry them to the controlled dock stand, lower and release at 55 and let them settle. Both objects must be intact. The hand is within the pickup distance of the bottles alone. Check that the bottles are also nearer to the body on 92, then that the tins are nearer on 93 after one running step. The old game takes the tins, though it offered bottles. In the trial the hand names N3, the body takes nothing and the closed hand does not retry at 98. Open it over N7. A new squeeze takes the tins at 101. A refusal is not a successful pickup.

For the jar compare the height of the bottom in the last carried picture with the first fall, not the centre of the model or the position of the glove. Use the measured prop height and subtract one step of gravity from the starting position. With a steady grip, both versions show the same jar. One releases it from the grip (up 29.73 cm in the first step); the other from the bottom (down 0.27 cm). Verify where it is five steps later and that it breaks. With the right hand remove the entire controller, not just the pose, for steps 30–46. The earlier game drops the jar at 30. The trial retains it, moves it to a fallback beside the body and restores the starting view at 47. It releases on opening at 48. Check the displacement as well as the fact of possession.

The six browser folders in order are `out/work/xr-pickup-282{p,n,q,o1,s,r}`. Compare with `node tools/lib/xr-pickup-pairs.mjs` followed by the expanded paths. For the scripted controls use `node tools/lib/xr-pickup-receipt.mjs out/work/incoming282/vr-222 out/work/pair282/out/work out/work/entry281/out/work`. Count earlier or later bumps separately. For the pictures and program counts in the independent shape trial use `node tools/lib/pickup-shapes-receipt.mjs out/work/incoming282/play-263/receipts out/work/grab-desktop-280h/trace.json`. The original four unlocated N7 matrices cannot be recovered by loosening a tolerance. Use a place index in the next trace. The original raw data and compiled tests are working records, not downloads in the public tree.

## Does losing a controller pull the wolf door?

MEASURED Dec 17, R433, seed 8, left hand holding N3. Place the feet at H16. Never set the body phase, hide flags or output. The centre line of the entry and the actual three-dimensional handle are different things. Press off the handle on step 27. Keep the trigger down for a separate picture without stepping. Remove the whole controller on the next step, keep it absent through 32, then reconnect at the pull. Read the command at 28, rule update by 32, handle at 33, body at 51 and hidden spot after the entry has finished. A later request during a fade is not another entry.

- At 30 cm off the line, inside general use range but well outside the handle, the trial produces a use on 28 with no hand and starts entering by 32 with zero handle pulses. Leaving the hand away from the pull on return and releasing the trigger before return are distinct controls.
- At 55 cm there is no use on 28. The old press instead takes the handle on return with the trigger still down. No new press occurred. In both cases compare the same button history with the controller continuously present.
- With no earlier press, lose and reconnect the hand. Trigger at the handle at 53. Expect exactly one pulse, the same jar, and H16 by the end. Compare opening for one vs two steps after an uninterrupted hold. Count a missed new press even when there was no unwanted early one.

Read `way.step` alongside the fallback in `src/xr/input.js`: a missing hand can leave the earlier trigger position available to ordinary use. A return can also look like a new down edge. This is a reason to test both paths, not permission to weaken hand reach, remove controls, change the rule clock or suppress all fresh presses. The rate on a physical headset is UNKNOWN.

Use the exact recorded tree, not the name of the current branch. In the commands here, the earlier compiled game is tree 9048fc18 and the trial is a54876a4. From the repo root with those local builds available, substitute a new tag for each run. The left hand holds the jar and the right holds the light.

```sh
node tools/lib/xr-pickup-live.mjs out/work/pair282 NEAR left trigger-away,trigger-through,trigger-quiet trace
node tools/lib/xr-pickup-live.mjs out/work/pair282 FAR left trigger-distant,trigger-far-through,trigger-stay,trigger-fresh trace
node tools/lib/xr-pickup-live.mjs out/work/entry281 OLD left trigger-away,trigger-distant,trigger-through trace
node tools/lib/xr-pickup-live.mjs out/work/pair282 LONG left trigger-through trace 2
node tools/lib/xr-trigger-loss-receipt.mjs out/work/xr-pickup-{NEAR,FAR,OLD,LONG}
```

MEASURED 282u1, u2, w, w1, x1. The original folder suffixes are 282u1, 282u2, 282w and 282w1. All 11 histories completed. The first three runs exited 2 for failed gameplay checks; the fourth exited 0. The receipt checks what happened, not whether it was desirable. It compares matched prefixes, first absent step, change of rule state, return position, pulse count, next command, retained object and final hiding spot. It rejected 11 altered copies. Do not count the abandoned first attempt 282u: it assumed a handle would be present even after entry had started.

| Trigger history | Earlier game | Trial |
| --- | --- | --- |
| 30 cm, held, controller gone at 28 | Dropped jar and started entry without the hand | Kept jar and started entry without the hand, even returning off the pull or with the trigger up |
| 55 cm, held, controller gone at 28 | Dropped jar and stayed outside until a fresh grip at 53 | Kept jar but took the pull on return at 33 without another press |
| 30 cm, no loss, up at 52 then down at 53 | Missed the press, outside at 153 | Same miss; the 55 cm control also missed |
| 30 cm, no loss, up at 52 and 53, down at 54 | Not tested | One pulse, hidden at 154 |
| No earlier trigger press, controller gone at 28 | Not tested | Fresh trigger at 53, one pulse, hidden at 153 |

For R413, `node tools/lib/xr-joined-hands-receipt.mjs out/work/incoming282/vr-225 out/work/pair282/out/work` checks the original five scripted suites and a separate joined-hand sequence. Its 8,604 samples are state readings, not headset screenshots. For a drop on the earlier browser build the object's airborne flag is absent, not false. Check the flag only where present in the newer schema, and recompute both trajectories using positions and gravity in both builds.

Two additional controls on the trial: use the same live script and checkout, with `OPEN right back-open trace` and `GRIPS left still,queued,walk trace`. Append these two folders to the six-folder photo comparison, in that order. For the original records: `node tools/lib/xr-pickup-pairs.mjs out/work/xr-pickup-282{p,n,q,o1,s,r,w2,w3}`. The control check matches every saved field of the photographed histories up to the change in input. It rejected seven altered copies.

MEASURED 282w2, w3 and y1: an open grip on return released the jar once at 47, with zero throw speed. Its first fall was from the original place, not the position shown while tracking was lost. At the same bottle offer as the running comparison, standing still and walking both took the offered item at 93. Closing between steps while running gave a picture at 92 without a command, a refusal at 93 and a successful fresh grip at 101. These stands illustrate one crossing, not a guarantee about every walk.

## Holding the trigger through a disconnect · R433

Use two local test checkouts. Both have Night 156 (`20a73a5e`) and start from `f64655a8`. The earlier one pairs it with VR 225 (`70729a41`, tree `a54876a4`); the new one uses VR 226 (`8dc784b9`, tree `b5bbc23d`). Neither is the hosted game. Use the new live harness in the lead checkout against each compiled copy, not the harness in the older checkout. The checks below identify the exact local receipts; a rebuild with a new Git identity needs its own receipt.

For each row run `node tools/lib/xr-pickup-live.mjs CHECKOUT TAG HAND CASES MODE OPEN WAIT`. Use an unused output tag for any new run. These are the tags of the recorded originals, not instructions to overwrite them. OPEN counts body steps; WAIT adds body steps before releasing. A separate picture without a step is part of the input. The guard is placed at the test stands, not walked continuously between rooms. Nothing forces the result of a grab, throw or hide.

| Tag | Pair | Hand | Cases | Mode | Open | Wait |
| --- | --- | --- | --- | --- | --- | --- |
| 283h | new | left | trigger-away | photos | 1 | 100 |
| 283i | earlier | left | trigger-away | photos | 1 | 100 |
| 283j | new | right | trigger-distant | photos | 1 | 100 |
| 283k | earlier | right | trigger-distant | photos | 1 | 100 |
| 283l | new | left | trigger-distant,trigger-quiet,trigger-stay,trigger-fresh | trace | 1 | 0 |
| 283m | new | right | trigger-away,trigger-return-down | trace | 1 | 0 |
| 283n | new | left | trigger-through,trigger-far-through | trace | 1 | 0 |
| 283o | new | left | trigger-through,trigger-far-through | trace | 2 | 0 |
| 283p | new | left | drop,run | trace | 1 | 0 |
| 283q | new | right | loss,back-open | trace | 1 | 0 |

Compare physical pad input, the game's reading of it, the command at the next body step, the handle signal, and the hiding state separately. A disconnected emulator pad reads false even though the controller supplied no release. A new signal must wait for a real reading of up, then down. The start of entering is not the instant the request was sent.

MEASURED in the four photo runs: pressing 30 cm from the entry line (not the handle), the earlier pair asked to hide on the first missing step, 28. It was entering by 32 without a handle signal. At 55 cm, the earlier pair first signalled on the return at 33. The new pair stayed outside through 151 in both runs. Opening at 152 and pressing at 153 gave one signal. By 253 the player was inside the wolf diorama. At the same wait point the earlier pictures show the inside and the new pictures show the outside.

For the jar, compare the drawn centre to the object's base plus half its height. At step 28, before either body has moved, project centre minus body onto right and forward using the recorded yaw. Both hands put it 25 cm left and 40 cm forward. This moves it 73.6 cm or 97.2 cm from the two respective poses. It is not a throw or a different trigger result. Check a continuously connected hand and a return to the same off-handle pose as controls.

Read the local traces with `node tools/lib/xr-loss-pairs.mjs out/work photos` (four photo runs) or omit `photos` for all rows plus the recorded pickup controls 282n, 282o1, 282r and 282w2. An exit 2 in a completed live run marks a gameplay failure, not permission to skip comparing the row. A missing or incomplete run must never count as a failure reproduced.

For the scripted controller histories, run `tools/xrheld.mjs` on the new pair three times: `--name=joined283`, `--name=before283 --xr=70729a413eb72e37aac820c5a497c88f00270bbb` and `--name=build283 --xr=f64655a8f9e2dbc21d445d863c135f4d256c4970`. The negative comparisons substitute six XR modules, **not** the body. Also run xrjoin, xrwant, xranchor, xrgone, xrback and xrenter there with the joined name. Retain the JSON compressed losslessly, without changing the originals. The receipt reader is `node tools/lib/xr-use-loss-replay.mjs out/work/incoming283/vr-226 out/work/pair283/out/work out/work/pair282/out/work out/work/incoming282/vr-225`. For 866, use the zero-based picture indices in lead 877. Do not substitute the browser's step numbers.

For the independent N3 shape check, use `node tools/lib/bottle-limit-receipt.mjs out/work/incoming283/play-266` with the trial objects available locally. It reads triangles, dimensions, placement and the supplied program-key comparison. It is not a performance run, headset reading or approval to replace the jar.

Use three distinct controls for the next hand change:

- Disconnect the controller, including once for a picture between body steps. Keep the object, discard an unused trigger action, stay outside until an observed release and a new press. From inside, keep an intended exit possible.
- Leave the controller connected but remove its pose on the step that would consume a tap. The button is still real. A player outside cannot reach a pull without a located hand; a player already hidden can still ask to leave. The outside case is still wrong in 283. Preserve that failing comparison.
- Keep both controller and pose. After a continuous hold, compare one released body step with two before a new press. In 283n the first is missed at both distances; in 283o the second works. Do not turn two steps into a requirement or change the game's timestep to satisfy the test.

Before the Film check in a separate checkout, compare its public file list to the prepared working copy, including the ignored `public/tex/*/*_2k.jpg` derivatives. Verify their contents and the local navigation table. Keep the result file `out/determinism.json` independent. Check the actual merge revision in the results, not the id on a rehearsal. A timeout waiting for readiness supplies no frame evidence.

MEASURED on the accepted merge db24cf9b: the compiled game matched the tested pair apart from the revision and generated filename. The five court-sweep samples matched the earlier Film readings, including reverse order and a fresh page. Live start and walk, autopilot, capture, four distinct stand-in pictures and ten scripted fault cases passed. Use the earlier pair as a negative control only. Neither of the two pictures for this comparison shows a physical Quest or the hosted desktop build.

## Does a registered grip put the glove on the case key or window latch?

R430, Phase 5, lead check 284. These are controlled measurements of the compiled Quest path, not a recording from a headset. The game is unchanged. Use the lead's tools here with the game checkout as an input. Do not replace a hand or set a repair's progress to generate the evidence.

### Reproduce the two captures

1. Use the accepted game at `db24cf9b24659143e9c8aa28b15cde62cce8d916` (tree `08ed9f4bbe7ad48ae04c1e560b7b84ae6cb184e1`). Prepare the usual build inputs, including the derived maps and textures. Use its built `dist/`, dependencies, `public/` and test harness in the same checkout. For 284i and 284j the SHA-256 of the loaded game script was `a70b28d8324ad478fc6f9b109b98f8c885ba90a327c61749657bad781da3a74c`. A different build or checkout merits a new receipt. The lead checkout must have matching hand, room, prop, rule and IWER inputs.
2. Run `node tools/lib/repair-grasp-live.mjs GAME_ROOT R right J8,J7 1280` then `node tools/lib/repair-grasp-live.mjs GAME_ROOT L left J8,J7 1280`. Substitute the built checkout for GAME_ROOT and unused tags for R and L. One job at a time. 284i and 284j are the tags of the originals. If the build omitted the public folder, the tool reads the compiled output and those exact public assets together in an isolated local site. It checks the linked bytes and the actual script returned to Chromium. Never edit the linked files. 284h, before that staging fix, got HTML in place of an asset and never reached gameplay.
3. Run `node tools/lib/repair-grasp-check.mjs out/work/grasp-R out/work/grasp-L --out=out/work/measure.json` with the same tags and an unused result name. `--controls` alone runs the small geometry controls without any recordings. With the original optional VR 229 record, append `--record=PATH/xrgrasp-first.json.gz`. Its decoded SHA-256 is in `repair-grasp-inputs.json`. Do not substitute the author's Node results for either browser run. The 14 controller placements are retained so neither the private raw file nor the unmerged helper tool is needed for the live check.

### What this proves

The guard starts at the title. The clock, sleeping creatures, fault schedule, stands, head aim and controller input are scripted. The opposite hand carries the light. Use the first real handle to close the window or case. Release it and wait for the second part. A puts the palm about 30 mm out, B places the part between finger and thumb, Bt adds the trigger to a separately fitted pose, and C places a finger along the latch. These are separate poses at one stand, not a continuous reach. The last placement on each part follows the previous drawing until the game finishes the turn. The next body step opens the glove. The same controller stays put for another half second.

Read back both camera matrices, the posed vertices, triangles and part transforms in the picture that supplied the screenshot. Verify the skin index order against the packed glove and the complete control mesh against the GLB. Check the controller offset, mirror and curl, game steps, counted work, hand holds, releases and final position separately. Do not equate a true grip flag with surface contact. In particular, only triangles whose three corners have no nonzero influence except the hand bone count as palm-only.

For each saved pose, check the glove against the control, then against the nearby room and the first moving part separately. Keep whole faces intersecting the search box about the pivot. A strict crossing needs an edge that passes through the interior of another triangle. Report triangle pairs, not the number of separate collisions or the depth of overlap. For non-crossing surfaces compare vertex-to-face and edge-to-edge distances as well; a zero gap need not be a strict crossing. This is not a containment or pressure test.

For each emulated eye, cast through pixel centres onto the projected control. Count where the glove is nearer than the first control hit. The denominator is rays that hit the control, not all pixels in the eye. Nearer room geometry is counted separately. Two-sided triangles ignore opacity, lighting, other scene objects, post-processing and optics. These counts are not brightness or legibility measurements. The VR 229 replay, if supplied, uses the browser's local glove shapes at the older rounded placements, not the observed browser trajectories. Test real reach, grip choice, scale and comfort only in a headset.

### Results on the accepted game

MEASURED in 284i, j, l and k1. The first comparison of identical curls failed. In the packed skin, 325 of 1,362 vertex weight sums are not exactly one (maximum 1.0000000298023224). The world translation is multiplied by the weight sum too. Before inverting the hand transform, add the translation times one minus that sum. Put the term back on the return trip. Check every point both ways to 1e-9 m. The largest repeated-curl difference was below 7.4e-14 m. This correction is for the comparison only. Use the unadjusted world vertices for crossings, gaps and rays. In the 98-pose replay two counts changed (left J7 Bt, retake and mid-turn, 74 to 72); no strict-crossing verdict changed.

Both hands took the first part, finished each turn, opened one body step later and stayed still for 30 more steps. Each run has 27 stereo photos. Count the 46 J8 and 80 J7 following steps separately from photos. These results describe four scripted turns, not a free reach.

- Case key (J7): at A, 50 left and 52 right palm-only triangle pairs cross the key. At B, all 39 pairs per hand are on the middle finger. Bt clears the nearby room during the sampled turn but still intersects the key. Opening at the fixed controller clears the key but crosses the room.
- Window latch (J8): at A the corresponding palm counts are 49 and 51. C has no strict crossing with latch, room or leaf in the held start, middle and end samples. The final gap to the latch is 1.694 mm in both hands, not contact. With the right glove open, there are 12, 11 and 32 crossing pairs respectively both immediately and after the wait. The left stays clear on opening. The approach still fails.
- Looking up at J8, the last row cuts through the instruction and countdown in both eyes. In the 24 original stereo pictures with a prompt, 48/48 eye edges have 49–52 bright pixels. None in the 12 J8 eye views after the prompt leaves, nor the 48 J7 controls. Pictures 565–567 keep the exposure and eye edges. Do not address a missing instruction by moving the camera or changing what the repair requires.

For R434, run `node tools/lib/repair-grasp-edges.mjs out/work/measure.json out/work/grasp-R out/work/grasp-L out/work/edges.json` with the same tags and an unused output. This rechecks each original file hash, splits the actual final row at the eye boundary and counts pixels with all three channels at least 180 of 255. Inspect the original full eyes too. A bright row alone does not identify a word.

## Does the camera tablet fit the flat window? (R435)

Run `node tools/lib/tablet-flat-bounds.mjs GAME_ROOT TAG [MATCHING_MOUNT]` from the lead checkout. Use the clean compiled game checkout, a fresh alphanumeric tag and, only if needed, a local site folder containing the exact compiled output and matching public files. Do not edit linked assets. The check verifies the mounted files twice and the script the browser actually loaded. It saves six original PNGs and result.json in `out/work/flat-tablet-TAG/`. Exit 1 means the run is invalid, 2 means it finished and content lies outside the window, and 0 means the tested strip and buttons fit. Read the pictures even on 0.

1. In the Security office, enter a night, raise the tablet with Tab and stay still. Use seed 1 in flat Chromium on Quest graphics. Hold the game at step 6 on Camera 1. No job or timed warning. Keep the short “Nothing broken yet.” line as a control for R429.
2. Resize in order: 1280×720, 667×375, 375×667 and 375×812. At the tallest ratio press 9, advance to step 8 and capture again. Restore 1280×720 without lowering the tablet or advancing the game. Verify key order, selected number, both text lines, the guard's position and the camera aspect on each capture.
3. Project the actual faces through the flat camera. Compare the nine tile centres against the game and test the full edges, not just the centres. Project the centres of green text texels from both bands of the existing strip texture. A lost texel is a mark already drawn onto that texture, outside the window. It is not a screen pixel or an unreadable character count. This does not find words missing from the texture itself. A new strip layout must have its line bands checked afresh.

MEASURED on db24cf9b in 284x, exit 2. Both landscape sizes fit. At 375×667 the strip extends from −13.10 to 388.10 px: both end buttons are partly clipped and 287 green texels are outside. At 375×812 the strip extends from −56.70 to 431.70 px. All of buttons 1 and 9, parts of 2 and 8 and 1,314 green texels are out of view on either camera. The picture changes to the Loading dock. All nine buttons reappear on return to landscape, with Camera 9 selected. Picture 568 shows four of the six whole views, not crops. This tests resizing in one flat browser, not touch, phone hardware or a headset.

### Keep notice placement separate (R416)

MEASURED from Night 158's supplied records on bdea84f9, not a test of the current game with the change merged. The initial control assumed there was always a picture at step 1. Seven of 64 checks failed for that reason. The revised three-run control passed 17/17; the trial passed 136/136. In twelve outside runs the warning was present for steps 11–153 inclusive, including 1,668 recorded views with the tablet. The minimum separation from the tablet top was 0.9 percentage points of view height at recorded precision. The H23 trace inside the middle stall matched the control. Its step 44 photo is mid-lift, not a settled tablet.

The nine supplied PNGs cover four pairs and H23, not every trace. Check the actual notice colour (#e6c79a) rather than treating an amber lamp in the camera feed as text. On the 1280×720 pairs, solid letter pixels move from rows 541–556 to 180–195. Changes outside the two rounded notice bands plus a one-row allowance were at most one level per channel. This is not pixel equality. The trial still shows the long job line cut inside the strip (R429) and the short line cut by the narrow view (R435). Nothing here verifies an immersive warning.

### Verify the warning on two compiled games (R416)

The problem: the guard presses E at an empty rail. Opening the tablet hides the ordinary prompt, but the timed explanation stays. On a flat page its bottom was at 78% of the window even when that covered the repair line. The change moves that explanation only while the slab would cross it. Its ordinary low position is a limit, not a second line. In a hiding spot the black bands still place the words. An immersive prompt is a different surface (R426).

Use separate clean builds of the preceding and proposed game, each compiled at its own commit with its own data and public files. From a checkout containing these QA scripts run one process at a time. OLD and NEW are paths to the game roots, not to dist. Use new alphanumeric tags for every run. The fixture refuses to overwrite evidence and serves only the local compiled page and its own files. Each recording goes under `out/work/tablet-warning-TAG/`. A recording ending with exit 0 proves capture, not a fix.

```sh
node tools/lib/tablet-warning-live.mjs "$OLD" oldwalk walk quest samples
node tools/lib/tablet-warning-live.mjs "$NEW" newwalk walk quest samples
node tools/lib/tablet-warning-live.mjs "$OLD" oldjobs jobs quest samples
node tools/lib/tablet-warning-live.mjs "$NEW" newjobs jobs quest samples
node tools/lib/tablet-warning-live.mjs "$OLD" oldhide hide quest samples
node tools/lib/tablet-warning-live.mjs "$NEW" newhide hide quest samples
node tools/lib/tablet-warning-xr.mjs "$OLD" oldxr
node tools/lib/tablet-warning-xr.mjs "$NEW" newxr
node tools/lib/tablet-warning-check.mjs "$OLD" "$NEW" oldwalk newwalk oldjobs newjobs oldhide newhide oldxr newxr
```

1. Use seed 1. Start with Enter, place the guard in the Lobby at the shut H21 rail and press E on body step 4. Verify that the ordinary line is not duplicated. Raise the tablet after 10. At 44 keep the game still and change the browser size: 1280×720, 667×375, 390×844, 375×812, back to 1280×720. These are browser windows, not phone tests. Select Camera 4 and walk backward for 40 steps, lower the tablet, raise it on Camera 9 and let the timer expire before closing again.
2. Repeat the refusal on an accelerated job schedule. Only this case postpones wakes and changes job times. At the first lift, Storage and Antiquities are on the list. By the picture at relative step 44 the Armour hall job is also present. Read both the full sheet in the state and the pixels. The second repair runs out of room and the third cannot be seen. That is R429, even with nothing printed over the tablet.
3. Check the middle stall separately. The test positions the guard at open H23 after the refusal, presses E and then raises the tablet during entry. Compare the view from inside at 112, not just mid-lift at 44. The original upper-band message should not move.
4. In the headset emulator, use the left trigger at H21, release, lift with X, look down, look back and lower with X. Read the stereo buffer and the game state on the same draw. Compare each eye across builds, not one eye against the other. Two intersecting framing boxes do not establish that a letter covers a button. Look at the actual pictures.

`samples` advances the real game through all intervening steps but draws and measures only the requested checkpoints. `photos` is the slower consecutive-step variant. A failed or interrupted history cannot be substituted for a completed pair. Never infer device speed from these held frames.

The comparator checks the commits, entry scripts, loaded data, event order, player, timer, camera number, text, type size, window and screenshot hashes. It projects all eight slab corners and the planes from the meshes' world matrices, without asking the new placement function where it put the line. The old recording must actually fail clearance. Require a clear gap above every face on the new one. Compare projections within 0.000000001 CSS pixel, not whole rounded pixels. Compare decoded RGB outside the two notices plus one raster pixel. The only permitted fringe is a change of one level directly underneath the writing, less than four pixels below either box. Report the fringe counts. Require exact RGB equality on the unchanged pictures.

MEASURED Dec 17, job 287, a38a8391 against 5608285, flat Chromium, Quest graphics. The H21 walk had 25 samples per build and five resize readings. Of 23 observations with tablet and warning drawn together, the warning used to cover the slab in 19 and the repair strip in 13. No contact on the new game. The letters remained 16 px, the guard backed up 1.333 m, and Camera 9 lost the warning on step 154 in both games. At step 44 the gap above the slab in the five sizes was 7.187, 3.735, 8.424, 8.096 and 7.187 CSS px. See pictures 576–578.

At 1280×720 the foot of the notice moved from y = 561.609 to 200.953, with the tablet top at 208.140. In the old box over the strip, the count of green pixels went from 0 to 148. The fringes were 54, 24, 29, 37 and 37 pixels in the raised, short, portrait, court and dock pairs and zero after expiry. The job picture had 54. The reader rejected 17 deliberately bad inputs. The first attempt at drawing every step timed out after step 154. Only the smaller completed runs count as pairs.

Two separate failures remain visible. With the compressed schedule the state at 206 lists all three repairs, but even with the notice clear, the image cuts off in “alarm” and never shows Antiquities or the Armour hall sensor (R429). Without any work outstanding, the number row at 390×844 spans x = −58.82 to 448.82. Only 2 through 8 appear and the beginning of the short status is missing (R435). Do not call either fixed by moving a warning.

The middle-stall control (287i/h) kept all 14 readings, including the top band. At 112 the warning occupied y = 35.391 to 65.391, well above the slab at 208.107. Both 1280×720 pictures had SHA-256 3ef8406a5123a316feaea1f15f62996aae53fa890af117c6f0b43cbf726dcfda. The test places the guard at the stall after step 6. It does not test the walk there.

The paired headset control (287k/j) had 20 readings and four 1280×640 stereo pictures per game. At the trigger press (37) the clock sets an end at 187. The last reading was at 111, not a headset expiry test. While the player still faces the rail, it is the ordinary prompt that is drawn once and the timed copy that is suppressed. The visible words touch the top row of the tablet in both eyes, both held at 84 and looking down at 87. All four corresponding stereo pictures match byte for byte. This proves the flat change leaves that problem in place. R426 needs a separate test of both display paths and of lowering before and after expiry.

### Can you read the cameras after trying a blocked hiding spot? (R426)

When the guard faces the empty rail, the ordinary prompt already says what is wrong. Turning away removes that prompt but not the unexpired explanation from trying the rail. Both used to cover the raised tablet. Check each separately. This is a different pair of builds from R416. Do not change that test's expected failure.

From the checkout containing the QA scripts use clean, compiled game roots as in R416. For the Dec 17 comparison use bdd79ff04a9128d8acf54cc8feadea00228103ba for OLD and f6e3174c24b2ad04132f6a51cad7943d5ff51b22 for NEW. Do not substitute a newer build with different words or placement. Run serially, using fresh tags. Keep the whole recording directories, including the report and PNGs.

```sh
node tools/lib/shut-spot-live.mjs "$OLD" beforeXR
node tools/lib/shut-spot-live.mjs "$NEW" afterXR
node tools/lib/tablet-warning-live.mjs "$OLD" beforeFlat jobs quest samples
node tools/lib/tablet-warning-live.mjs "$NEW" afterFlat jobs quest samples
node tools/lib/shut-spot-live.mjs "$OLD" cameraOnly feed
node tools/lib/shut-spot-check.mjs "$OLD" "$NEW" beforeXR afterXR beforeFlat afterFlat cameraOnly
node tools/lib/shut-spot-live.mjs "$NEW" repairXR valve
node tools/lib/shut-spot-check.mjs "$OLD" "$NEW" beforeXR afterXR beforeFlat afterFlat cameraOnly repairXR
```

1. Start night 1, seed 1, on the Quest graphics setting in the stereo emulator. Place the guard at the empty Lobby rail (H21) and press the left trigger. At the shut Loading dock crate (H1), squeeze the grip on its handle instead. These are staged positions, not a walk. The guard must not enter either spot.
2. Raise the tablet with X, look down 27 degrees and come back. Turn 120 degrees away on the next lift. Lower once facing the spot and once facing away, both before and after the original deadline. The timer starts at the attempt, not at a lift or a lowering. When the tablet is down, expect one ordinary prompt if still facing the same spot. Facing away, expect only the time left, then nothing. The words return at the start of lowering, not after the slab has finished moving.
3. While the crate message is still live, face the rail. Two different reasons should appear together. Raise the tablet, try the rail and look away. When lowering, only the newer timed reason should appear. The penalty for suppressing all text would be losing unrelated instructions, so test a real job as well.
4. On a separate page, shorten the night to 12 seconds, postpone wakes and advance the first job. Press at H21, then take the Storage wheel with both hands. Look for the job's own instruction and changing seconds with the tablet up. On lowering, check both lines and the original end time. Trigger a fresh refusal just before dawn, start the next night from the title and check the tablet again. This does not test balance or a full-length night.
5. On the flat page, use Enter, E and Tab with three concurrent repairs. Match event order, timings relative to start, positions, displayed words and the raised picture. The timed explanation belongs above this tablet, not hidden.

Read the canvas text actually drawn on the visible prompt board. Check the same draw's headset matrices and the four corners of each relevant face in each eye separately. Count changed RGB pixels, not characters, bounding boxes or colour channels. The tablet slab uses its middle plane; the camera buttons use their own plane. A blank or repeated eye, a changed control picture or no contact with the old camera tiles at the rail invalidates the comparison.

Camera 1 can also photograph the guard's prompt. Do not ignore the feed rectangle. In a separate run of OLD only, omit the prompt mesh just while the scene draws into the tablet's picture texture. Restore it on the same pass, before drawing either eye. Keep the camera matrices and require the original observations through the first lowering. Compare three full frames per run (held, nod, lower), in each eye:

- OLD to camera-only control: require real changes inside the feed but outside the direct prompt. Project the board through the security camera and then through the tilted picture plane into each eye. Require a hit on that projection, and an exact match to NEW for every changed pixel, including any filtered edge.
- Camera-only control to NEW: require zero changes outside the original prompt, and identical RGB everywhere on lowering. Apply the same strict direct test to the other 13 pictures without a camera control.

The reader also tries deliberately corrupted records. A successful recording alone is not a pass. No headset fit, comfort, hardware speed or reading distance follows from this test.

MEASURED Dec 17, job 289. The OLD and NEW runs each recorded 84 draws and 16 stereo pictures. Of the 51 draws with the tablet raised, 47 had the words before (including five with a timed explanation) and none after. This is a count of draws with words, not 47 observed collisions. At the rail on step 84, the changed pixels on the actual camera buttons numbered 115 left and 119 right. On the nod at 87 the counts were 129 and 132. Both eyes changed on the buttons at the crate too. The flat control matched all 13 readings, six with both the tablet and the explanation present.

The trigger at 37 set the rail deadline to 187. On turning away at 162 the raised tablet was clear. On lowering at 163, the timed line was back over the moving picture. It was still there at 186, gone at 187. The grip at the crate at 329 set its deadline to 479. After expiry, lowering while facing the crate at 525 restored only the ordinary reason. Lowering facing away at 591 showed nothing. Neither raising nor lowering changed the deadlines. The separate replacement test kept the two reasons distinct and then showed only the newer one.

The first comparison failed correctly. OLD had a second, tiny image of the words inside Camera 1. The camera-only run kept all 19 readings through the first lowering, omitting the board only in camera passes at 39, 51, 63, 75 and 84. Step 84 was the last such pass for all three saved views. It accounted for all 9/10 extra left/right pixels at rest, 8/8 on the nod and 15/15 on lowering. Across 16 pairs there were six with direct changes, one with a camera-only change and nine identical. Nothing outside the two projections needed a tolerance. The final check rejected all 16 corrupted controls. The mask is test instrumentation only.

The first valve setup missed the stand and never obtained the job. Use the saved stand 0.75 m from the job, not an extra 0.90 m behind it. In the 29-draw retry, both grips turned the Storage wheel. The job showed 6.0, 5.5 and 5.0 seconds left. The timed refusal reappeared at 213, expired at 306 and left the job alone. A fresh refusal at 666 was still active at 688, due to expire at 816. The first dawn sample had a body count of 706. The nominal 12 seconds × 60 steps is a bound, not the observed body count. Night 2 started without the refusal. This proves one second of a six-second repair, not completion. The job instruction still crosses the raised camera picture in both eyes at 212 (R436). See pictures 582–584. Do not treat the lowering frame or repair words as a clear feed.

## Can the grip tell a real release from a quick squeeze? (R432)

The following comparison records job 285 as it was run. For the later release rule, the clean merge and its additional checks, see “An opening just before the headset stops” in this section. “Current” in the original comparison always means db24cf9b.

This is an isolated comparison, not a change to the live game. Use two clean inputs with the same Night 156 rule and pickup code. Current: game db24cf9b, tree 08ed9f4bbe7ad48ae04c1e560b7b84ae6cb184e1. Trial: apply only VR 230 (2ddb2f6b from 8dc784b9, including its xredge test) to records 225 d5518d7b in a separate checkout. The local rehearsal ab593e64 has tree 7e83268fda7b54a78fa0d09aea3055650482d5b8. It is not an accepted revision. No new shape or animation. The trial is held locally with its original bundle, not pushed as part of these records.

### Scripted controllers

Use the isolated trial checkout. Compare `node tools/xredge.mjs --name=base285 --xr=8dc784b911608fa1158e536a39be9a376a500ad0` against `node tools/xredge.mjs --name=order285`. For the lead replay, gzip just the result JSON bytes locally. From the lead checkout:

```
node tools/lib/xr-order-replay.mjs BEFORE.gz AFTER.gz REPLAY-BEFORE.gz REPLAY-AFTER.gz
```

BEFORE and AFTER are VR 230's xredge-before2.json.gz and xredge-after.json.gz. The reader also accepts uncompressed JSON. It pins the original decoded hashes and compares each replay with its original, not the two games to each other. Only module IDs, pairing metadata and the first note about whether the night reports an offer may differ. Read the last 30 or fewer stored observations in each history, not a fabricated start. There are 2,274 histories and 62,206 retained observations per file. A second pass re-derives 618 results per side, including both hand settings, all nine throwables, the 23 hiding places, a new night, loss of position, re-entry and a deliberate exit. Seven altered histories must fail even with unchanged published scores.

MEASURED in 285d/e/m2: 55 of 81 to 81 of 81, plus 19 notes each. The same-index keyboard retake really happened in 8 of 18 cases in each of the two release histories. N7, N12, N16 and N29 with each hand. The other ten had no second possession and do not count as a retention test. With a rapid opening and closing before the first step, the current input lets go at step 2 in continuous play but **not** across an XR session change. The older 858 report used different code. The scripted deliberate opening in this Node test is step 22, not step 24 as in the browser.

### Compiled game

Use a separate clean build for each tree. Serve the compiled entry and assets and the matching tracked public files from that same checkout; do not edit linked files. Start each command from the lead checkout. Each tag must be unused. Example with trial path T and current path C:

```
node tools/lib/xr-order-live.mjs T h left waits photos
node tools/lib/xr-order-live.mjs C i left waits photos
node tools/lib/xr-order-live.mjs T k left owed trace
node tools/lib/xr-order-live.mjs T l right waits,owed trace
node tools/lib/xr-order-live.mjs T n left door photos
node tools/lib/xr-order-live.mjs C o left door photos
node tools/lib/xr-order-live.mjs T p right fast photos
node tools/lib/xr-order-live.mjs C q right fast photos
node tools/lib/xr-order-live.mjs T r left closed,carry,flat trace
node tools/lib/xr-order-live.mjs T s right swing,again,over trace
node tools/lib/xr-order-live.mjs T t left through,pose,gone trace
node tools/lib/xr-order-live.mjs T u left before trace
node tools/lib/xr-order-live.mjs C u1 left before,through,pose,gone trace
node tools/lib/xr-order-live.mjs C u2 right swing,again,over trace
node tools/lib/xr-order-live.mjs C u3 left closed,carry,flat trace
node tools/lib/xr-order-live.mjs C u4 left owed trace
node tools/lib/xr-order-live.mjs C u5 right waits,owed trace
node tools/lib/xr-order-check.mjs --paired out/work/xr-order-{h,i,k,l,n,o,p,q,r,s,t,u,u1,u2,u3,u4,u5}
```

The browser command uses the game's actual flat and immersive sources, IWER 2.9.2, two eyes, the opposite flashlight hand, held game time and placed controllers. It starts a fresh page from the title per history. No XR poses or movement are simulated by changing the game source. Inputs and changes of session come from the emulator. The guard is **placed** at the stand with the existing fixture; this is not a route, free reach or headset test. A move with zero steps changes the controller between body reads. “Step” here is a body step at 60 Hz, not a captured frame, an elapsed second or a rule count. Unobserved intervals between reported endpoints are not individual samples.

Exit 1 means incomplete evidence, 2 means a complete history with a behavior failure, 0 means every requested assertion passed. Keep the controls that exit 2. The independent checker reads the JSON and photo hashes, not the console. It requires all four interrupted trial releases and the current left wait. Pin both original scripts as served; the live driver also verifies the tree, all but the embedded revision in the script, and the exact loaded bytes. The historical check uses the original raw file hashes. Never silently substitute a new build or a changed schedule for that comparison.

### What the player would notice

- **Release before leaving VR.** In the Loading dock (seed 1, N3) raise a full hand and open between steps (`waits`), or close, open and take in one step (`owed`). Leave at step 27. Come back open, moved 65 mm sideways and to a new height, with no flat step. Inspect every one of the following twelve body reads even though the picture fades. Compare the base coordinates with the new glove minus object height and the accumulated gravity at each step. Photos use the first clear step, +18, and +36, never an artificially cleared frame.
- **One press after returning.** At the Great Hall wolf diorama (seed 8, H16), squeeze away from the pull on step 22, leave, return open at the pull, squeeze before step 23. Read the request at 23 as well as the state at 43 and 143. No second press.
- **Quick squeeze.** Start with the grip down, then one picture up, then down before step 1. Hold until 23. Open deliberately at 24. Compare with a session change just after pickup (`over`). Both browser builds take N3 at step 1.

MEASURED: the current game hangs the jar from an open hand in all four interrupted releases, both hands and both histories. In the trial the old upward swing (1.35 or 1.08 m/s) is discarded. One release at 0 m/s on the first read, no extra vibration request or retake in those twelve reads. The new base is 0.89 m up, then 0.887275 m after one step and 0.424025 m at +18. Broken at floor level by +36. The old xranchor C5 requires no release at all: 17/17 before, 16/17 after. That failure stands. C5 has no speed check; see lead 887 for the separate test request.

At H16 the current game misses the squeeze, remains outside and records zero requests. The trial requests once at 23, enters by 43 and is hidden by 143. On the uninterrupted fast right squeeze, the current game lets go at 2, the trial at the intended 24. Pictures 569–571 are from the compiled emulator, not a physical Quest. They do not fix the placeholder jar, fingers passing through it, or dark grip.

### Controls for interpreting the comparison

- Skip the original miss at step 22 (`before`). Both games take the fresh squeeze on 23. Keeping the grip closed across a session change immediately after rapid pickup (`over`) also works in both. Neither test is a substitute for its uninterrupted or earlier-miss partner.
- Check a real throw (`swing`) with no interruption. Compare the first **airborne** base with the foot of the jar at the final hand position, not with the previous body sample. In both, 0.928 m becomes 0.947775 m. The independent check rejects a motionless jar even when its command still says “up”. Opening and closing a full hand between steps (`again`) drops the jar once on 23 without a new pickup.
- Test returning closed after a pending release (`closed`), returning open without a pending release (`carry`), and advancing the flat game before returning (`flat`). Look for the old release at every one of the twelve reads, then deliberately release. The flat browser history advances four body steps; the separate Node case advances five.
- Carry N3 to the H16 test stand with the left hand. In `through` hold the trigger while approaching the handle, release it for one picture at step 52, then press at 53. Current stays outside at 153. Trial accepts once at 53 and is inside by 153.
- In `pose` tap at the handle between body reads, then remove only the selected controller's position and orientation from the emulator. Its buttons are still connected. In `gone` remove that controller instead. At the tap, check the glove against the open handle: the distance flag still describes the previous body step. The current game in `pose` sends use at 27 without a handle signal and is moving into cover at 32. The controller returns at 33. The guard is already entering before the fresh press at 54. In the trial, and with a full disconnect in both, the player stays still outside through 53, presses at 54 and is inside at 154 with the jar.

The paired check compares the seed, stand, targets, active hand, view and recorded buttons, disconnection, tracking masks and body-step schedule. It keeps each game's result separate. Do not include elapsed browser time or count unobserved frames as samples. A difference in an action is not necessarily a difference in what was drawn. When the glove vanishes, compare drawn centres, not a centre with a base or a zero-step hand with its previous body reading.

MEASURED in 285w: 16 matching input schedules, 266 observations and 48 checks on each side. Current: eight histories failed at least one check (27 failed checks). Trial: all 16 passed. The reader rejects 17 deliberately spoiled histories, including motion without a fresh press and a motionless jar with an upward command. In both builds, the drawn jar still jumps 0.596792 m when the left glove disappears in the two tracking tests. A correct grip decision is not a fix for that jump. This is a fixed test set, not the proportion of real grabs that fail.

### An opening just before the headset stops

The old test wanted zero releases after the headset came back on. That could pass with an item still suspended in an open hand. The actual rule for the game is narrower: an opening still due **on that same possession**, the same night and the very next body step must finish once. If the hand comes back open, drop at its fresh base with no push. Never replay an old swing. An ordinary carry, a closed hand, a new night, any intervening flat body step or a replacement possession is not this case. The controls in xredge and the compiled comparison above must stand separately.

Use a clean checkout of a38a839179b1a832e5bb8997779c40adc91dfcba with its Git history and the normal inputs. Do not run the older controller substitution in a checkout missing its Git objects. Run the same test twice, once with the seven previous XR modules and once without substitution. A zero exit on the first command is **not** the expected control. Use fresh output tags.

```
node tools/xranchor.mjs --name=old-286 --xr=8dc784b911608fa1158e536a39be9a376a500ad0
node tools/xranchor.mjs --name=new-286
```

From the lead checkout run the following reader, with M set to the clean checkout, not the name of a file. No game is launched by this command.

```
node tools/lib/xr-return-drop-check.mjs "$M/out/work/xranchor-old-286.json" "$M/out/work/xranchor-new-286.json"
```

Use the 6-file form only with the four additional original records, in this order: the lead's pre-change xranchor-accepted285.json and xranchor-trial285.json from rehearsal ab593e64, then VR 233's xranchor-m887-pair-before.json.gz and xranchor-m887-pair-after.json.gz. This mode pins the four decoded files. It compares each owner result with the rerun on that side except for the local merge ID, compares all unchanged groups and lines, and preserves every field the former C5 test kept. See kit/mail/lead-887-r432-drop-test.md for the decision made before the revised test arrived. Those original records are local evidence, not Git inputs or files a clean clone is meant to contain.

The scripted histories are in the Armour hall at N16. Check an upward swing and a pickup with a quick opening, in each hand. No action has been taken on the opening itself. Check ownership and step counts at the handover, the fresh base, and every one of the next 12 heights against the fixed body step, object height and configured gravity. Reject missing observations, sideways motion, a residual swing, a second throw, a new grip or a vibration request. The item has not reached the ground in 12 steps. These are not photographs or the Loading dock jar.

For the separate compiled check use M as above, C as the checked db24cf9b build and the fresh tags shown here. Use the ordinary Vite compilation at each revision; the runner serves matching public assets from that revision. Keep the first 16 pairs under `--paired` as a separate check. `--merged` never admits the rehearsal in place of the tested merge.

```
node tools/lib/xr-order-live.mjs "$M" 286l right swing photos
node tools/lib/xr-order-live.mjs "$M" 286m right waits photos
node tools/lib/xr-order-live.mjs "$M" 286n left pose photos
node tools/lib/xr-order-live.mjs "$C" 286o2 left pose photos
node tools/lib/xr-order-check.mjs --merged out/work/xr-order-286{l,m,n,o2}
```

In this set the old pose run should finish with behavioural failures (exit 2), not a broken run (exit 1). The two right-hand throws have the same motion through opening. Follow N3 every step for 36 steps, not just the throw command. In the left-hand comparison the trigger tap and the missing hand must be on consecutive headset pictures. Request each of those pictures together with its state, so that retrieving a screenshot never stretches a one-picture button press. Compare the action request, the guard's motion and the centre of the drawn jar separately.

The first old-game capture (286o, exit 1, “restore obscured”) stopped because the old guard was already entering H16. Keep that partial run. Its tap and missing-hand PNGs must match 286o2 and 286n byte for byte. For the finished comparison, expect all four pose checks to fail on db24cf9b and pass on the merge. Only on the old left-hand pose path, at restore (33) and wait (53), require the full transition with the trigger up, no handle signal and every RGB value zero in each eye. The checker decodes those PNGs with ImageMagick. Do not skip the transition, lift the black or replace the pictures. At the same steps on the merge the guard is still outside. Press at 54 and verify a single request and the view from inside by 154. This is emulated controller input, not evidence of physical headset comfort.

## Does the hand have to keep pulling after the curtain stops? (R425)

For VR 231 only, use `node tools/lib/xr-hem-stop-check.mjs FOLDER` from the lead checkout. FOLDER holds the original xrown-before.json.gz, xrown-control.json.gz and xrown-after.json.gz. The decoded hashes and module identities must agree. The first record is the test-only child 03269a80 of the unmodified 3dc76879 game. The second substitutes 41808666. The third uses 57f9bf9d. Keep this separate from the compiled R432 pair. These are historical module traces, not a headset session or a new build.

Match all 200 histories per side by group, input, hand and steps. Count only the first request in free movement. Later trigger levels are not fresh entries. Check 199, 200 and 201 mm pulls, the 72 other paths and the contact transitions during the 16 slow-arm walks. For the new design, start the distance at the most recent uninterrupted take, not at the first grab of the night. Require a positive step of the hand both in the room and in the game. Compare signed position changes from the last body sample, not from a zero-step picture. Compute both the previous cloth position and the excess at the request from the unclipped world coordinates. A hand crossing the stop on the last step is not proof the curtain was already still.

MEASURED in 285x–x2: 16, 26 and 38 of 38 action checks passed. Each file has 22 additional notes. Requests without both positive movements fell from 34 to 18 to zero. Of 52 trial requests, 22 were at the stop, eight crossed the stop on that step, and 22 came after the cloth was already stopped. Six of the 30 overshoots were 1 mm. Sixteen were at least 100 mm, up to 300 mm. The two hands gave the same counts. Ten of the 16 walking cases lost the grip, against none in the first file. Seven altered records must fail independently of the printed marks. See lead 889: keep the rule under review, not in the game. This test cannot show a visible grip, real tracking noise, successful entry, or comfort.

## Looking up to the window and back (R434)

Use `node tools/lib/xr-prompt-angles.mjs out/work/grasp-284{i,j}/report.json` on the two original db24cf9b repair reports from the J7/J8 check. This is an independent trigonometric calculation for the emulator, not a new browser run. It uses the actual pitch and relative yaw from the two J8 approaches. The 640×640 eye model is symmetric. The centre of a layout line is not an ink measurement. Compare with the bottom-row evidence in 284m, not a brightened crop.

MEASURED in 285x3: the old prompt extends from 0.882 to 1.041 of the eye height. The first board edge crosses at about 22.686 degrees up or 23.448 degrees sideways at level. These are predictions for this lens, not new constants. As a negative control, jump directly from 70 degrees up to 30 down. A board left at 70 is then completely above both eyes. The level fallback is whole but not low: 0.343 to 0.433 of eye height. Require a test of returning through level and skipping level. Do not claim the old downward view is good, or a fix works, from this arithmetic alone.

### Does a whole instruction leave a view of the danger?

Run `node tools/lib/xr-prompt-overlap.mjs VR234 VR236 PIXELS` on the original recordings, not the status JPEGs. The first folder has the four xrprompt-*.json.gz histories; the second has the seven k/m/n histories. PIXELS is VR 237 unpacked with MAP.md and the sixteen original paired-eye PNGs. Check the source identities, dimensions, errors, step offsets and head cues. Count a cut board if either eye loses any corner. Count a move from the actual world pose, not the turn of the head. Neither count tells how much visible print was lost.

MEASURED, 290f. At either sign of 25° roll during the double nod, the old view lost the board edge in 22 of 132 pictures. Both trials kept it within both eyes. The first moved seven times, the second twice, including a 26.26 cm return in one picture. No moves on the 50 held samples. No change to the old downward or hidden failures. Both trials stay out.

At the window, turn back 180°, look up 25° and stage the Statue stand-in 2.5 m ahead. Hold time, pose, camera and lighting fixed. Compare four captures for each eye: both (B), creature alone (C), neither (N), words alone (W). Define a figure pixel by a difference above 8 in any 8-bit RGB channel of C versus N. Among those pixels, count changes above 8 in B versus C and, separately, remaining differences at most 8 in B versus W. The latter need not be exactly zero.

| Picture | Figure alone, left / right | Changed under text | At or below threshold | Exactly the text-only value |
| --- | --- | --- | --- | --- |
| Original | 3587 / 3532 | 135 / 116 | 119 / 105 | 5 / 4 |
| First trial | 3587 / 3532 | 457 / 479 | 301 / 338 | 2 / 1 |
| Second trial | 3587 / 3532 | 457 / 479 | 301 / 338 | 2 / 1 |

Both trials gave the same pixels here. With no instruction the figure and room match across all three. No changed figure pixels in its upper fifth. This is a sampled overlap on a staged shape, not a count of lost faces. UNKNOWN: a chase, different creatures at this angle, hardware comfort and what a player can read.

## A click is only for the object on screen (R431 B)

Reproduce from the lead checkout. OLD and NEW are separate clean game checkouts, each with its own normal Vite build, dependencies and matching public assets. Use empty output names. None of these tools changes the game. The older positive test still requires possession: on a changed offer a refusal must not turn that test green.

```sh
node tools/lib/grab-desktop-check.mjs "$OLD" before-left --cases run --photos
node tools/lib/grab-desktop-check.mjs "$OLD" before-bump --cases break --small --photos
node tools/lib/grab-desktop-check.mjs "$NEW" still --cases still --small --photos
node tools/lib/grab-offer-live.mjs "$NEW" left --cases run --photos
node tools/lib/grab-offer-live.mjs "$NEW" bump --cases break --small --photos
node tools/lib/grab-offer-live.mjs "$NEW" press --cases first,held,tablet --small --photos
node tools/lib/grab-offer-live.mjs "$NEW" release --free --cases held,drag,run,tablet --small --photos
node tools/lib/grab-offer-live.mjs "$NEW" workshop --cases edge --small --photos
node tools/lib/grab-offer-live.mjs "$NEW" dock --cases through --small --photos
node tools/lib/grab-offer-check.mjs "$NEW" out/work/grab-offer-{left,bump,press,release,workshop,dock}
node tools/lib/grab-offer-pair.mjs out/work/grab-desktop-before-left out/work/grab-offer-left out/work/grab-desktop-before-bump out/work/grab-offer-bump
```

Expect exit 2 on both OLD substitutions, not exit 1. Check the locked press, the free-page release and the displayed DOM line at the event, not a forecast of where the body will stop. The free page starts without the Pointer Lock API. A drag turns without picking up. The nearest object after movement is still the body's choice. The number from the screen can veto that choice, never force a different one.

At the controlled stand take N7, throw it, let it land, then approach N3. Only feet and gaze are staged; never fill an inventory or edit an object. On the diagonal require the real N3 break and its shatter event. After a refusal require an empty hand with no flight, a current visible prompt, a wait of 30 body steps and a fresh click which actually takes and keeps the offered item. Holding across the move is different on a free page: its click is on release, not press.

For the two approaches, walk with trusted keyboard and mouse events from the title. No position fixture. Recalculate the route only through the last picture before the click. The old prediction after the click would encode the bug. Compare actual key edges, turns, cumulative steps, rules readings, item positions, screen state, hand and sound separately. Steps are fixed simulation steps, not display frames or a speed measurement.

### What happened in the Loading dock

MEASURED, seed 1, desktop. Compare the compiled game at f6e3174 (product unchanged through 7767eb32) with the isolated Night 164 merge 9098210. The old test was right to require a pickup when the player stands still: in 290control the bottles were offered at 61, taken at 62 and kept. Do not relax that test to allow an empty hand. Its original run on the changed offer in Night 162 still exits 1.

| Mouse locked, one step | Prompt at 61 | Old hand at 62 | Trial at 62 and 92 | New press at 92, hand at 93 and 123 | Bottles |
| --- | --- | --- | --- | --- | --- |
| Shift + A, 1280×720 | Pick up bottles | Tins | Empty, pick up tins | Tins | Intact in both |
| Shift + A + W, 640×360 | Pick up bottles | Tins | Empty, pick up tins | Tins | Broken in both |

The rules still report the landing of the tins and, only on the diagonal, the shatter of the bottles. The shatter is in the next rules reading at 75, not an extra collision on the second click. These are event records, not a listening test. The jar and tray are stand-ins: the printed labels are not proof that the art reads correctly.

### When does a held button count as a click?

MEASURED, 290lfirst, lheld, fheld and fdrag. Reversing the order of the running keys and the click within step 61 did not change the refusal. In the held tests the mouse went down on the bottle prompt at 61, stayed down through the step and came up on the tin prompt at 62. Both hands were empty in picture 62.

- Pointer locked: the click was at 61. Releasing did not take the tins at 63 or by 93. They needed a new press. At 94 they were in hand and stayed there through 124.
- Without the Pointer Lock API: the first press may begin a turn. A release without dragging was the click at 62. It took the tins at 63 and kept them through 93. That was the item named on release, not a substitute for the bottles. In the separate drag control, moving 30 pixels turned the view without taking anything. A new click took the bottles.

### No pickup line on the screen

MEASURED, 290ltablet. Standing near the bottles, the body still had a choice (N3) at 91 and 92. With the camera tablet up there was no pickup line, no visible prompt box and no number at the click. Lowering the tablet restored the line at 93, not the click. Still empty at 123. A new press put the bottles in hand at 124 and they stayed there through 154.

MEASURED, 290ledge. Start the night with Enter, run through the Lobby and Great Hall to the Service corridor and turn into the Workshop. Just outside reach at 683 there was no prompt. On the next running step the tins came into reach and the line appeared. The early press took nothing at 684 or through 714. A new press took the tins at 715, still held at 745. No position or inventory fixture. This is a scripted approach, not a full night by hand.

### The same mistake after a walk and a throw

MEASURED, 290lthrough. Follow the same route from the title and wait for the Workshop line. Take the tins at 691, run back along the corridor, enter the Loading dock at 1275 and throw at 1346. The rules reported a clatter at 1365. At 1391 the tins were on the floor by the bottles. The prompt at the press (1407) named the bottles. One running step later the tins were nearer. No pickup at 1408 or by 1438, then a fresh press took the tins at 1439 and they stayed in hand through 1469. All 82 key and button events and 20 nonzero mouse turns came from the browser. No placement. This ends before the first wake.

The historical approaches are the saved 280y and 280j controls from 713e0d46. Do not confuse these with the two new stationary-start controls on f6e3174. To make the historical pair again, use a separate compiled checkout of 713e0d46 as WALK_OLD. Expect exit 2 on each old command. Use the lead's current test tools, not the older checkout's tools.

```sh
node tools/lib/grab-desktop-check.mjs "$WALK_OLD" early --through --cases short,edge --small --photos
node tools/lib/grab-desktop-check.mjs "$WALK_OLD" carried --through --cases run --small --photos
node tools/lib/grab-offer-pair.mjs out/work/grab-desktop-early out/work/grab-offer-workshop out/work/grab-desktop-carried out/work/grab-offer-dock
```

### Cross-check and decision

MEASURED, 290frun and 290ftablet. Repeat the running click and the hidden offer without pointer lock. Both the press and release are before the step in these two cases. The running click left an empty hand at 62 and 92. A fresh click took N7 at 93 and it was still held at 123. The tablet showed no pickup at 91 or 92. It came down at 93. Still empty at 123; the fresh click took N3 at 124, still held at 154. These match the locked results. Do not generalize this to the held-through-the-step case, where the event times differ.

The audit read 11 completed browser histories, checked the separate standing pickup and paired four former failures with the same approach and inputs. The two short dock comparisons and the early Workshop comparison had byte-identical pre-click screenshots. The long walk did not. At body step 1407 the camera, choices, item states, prompt string and inputs agreed. Decoding each 640×360 offer JPEG to 8-bit RGB with ImageMagick, 220,570 pixels differed, 30,829 by more than 8 in at least one channel, maximum 23. The difference spans the picture, not just the letters. Cause UNKNOWN. Compare state here, not pixel identity. Picture 588 uses only the new walk.

Negative controls: import `checkOffers(page,row,map,rules)` from `grab-offer-check.mjs`. On a separate structured clone each time, require an assertion failure when changing the event's offer, prompt string, movement, held object, flight, late pickup, retry, subsequent possession, break, shatter, key order, locked release, free release, drag turn, tablet offer, a placement in the Workshop walk, a missing turn or a skipped position in the dock walk. MEASURED: all 18 corruptions rejected. Keep the genuine original files.

Accepted only 9098210, the game merge of e2aeb508 and the existing 7767eb32 build. One old literal source check in the separate Night tool still fails because R426 changed the display line. Its other 49 checks and all 57 recorded rows match the isolated change. The browser tests check what was actually displayed. No change to VR, rule timing, the original positive pickup test or the route planner. No handheld or full-night conclusion.

### Status 200 picture recipe

Use the JPGs recorded by the commands here (desktop) and the PNGs of VR 237, not a recreation. All coordinates are x,y,width,height from the top left. No exposure or contrast change. Join panels with ImageMagick, 1280 wide, DejaVu Sans and Bold on dark label strips. Export stripped 4:4:4 JPEG, quality from `status.jpgQuality`. Local run: `node out/work/proof200.mjs make N a` for each N from 585 to 588; then `native a a a a`, `copy a a a a` and `match a a a a` in order. The copies for sending are separate from the originals. Compare decoded RGB again after sharing.

- 585. New run-offer (0,154,1280,490); old and new run-result side by side (192,26,640,540), then their prompts (480,561,320,60) at 2×; run-retry (0,210,1280,430).
- 586. New break-offer (0,111,640,208) at 2×; both break-result frames at 1× and their floor details (205,115,160,128) at 4×; break-retry (0,145,640,169) at 2×.
- 587. VR 237, head tipped up 25°, paired eyes: n640r/23 creature only, k640/75 creature and words, n640r/23 creature and words. Each (0,80,640,240) at 2×. The original cuts the lower line in the source itself.
- 588. Two columns in order, 640×360 as drawn: through-office, hall, find-tins, west, land, offer, result and retry. All eight from one execution.

## Tablet fit in a narrow flat window (R435)

The camera number is not sufficient evidence. At 390×844 the old game can select Camera 1 while the picture contains only buttons 2 through 8. A new picture must keep the outside of the case as well as the letters and the selection. Do not change the flat camera's field of view to make this test pass.

Use four separate, clean checkouts with their own production outputs. BASE is bdd79ff0 (the R429 game), ONLY is 21e25645 (the one tablet change), BEFORE is 9098210 (current product before the change), AFTER is the tested merge e3b5d9af with first parent d1b00fd. The intervening records commit has no product changes. Run npm ci and npm run build in each checkout. Run the current tools from the lead checkout, with the separate roots as arguments. Use unused tags; do not replace a retained control. Each command uses the one heavy slot.

```sh
node tools/lib/tablet-fit-live.mjs "$BASE"    bd desktop paired
node tools/lib/tablet-fit-live.mjs "$ONLY"    td desktop paired
node tools/lib/tablet-fit-live.mjs "$BEFORE"  cq quest full
node tools/lib/tablet-fit-live.mjs "$AFTER"   mq quest full
node tools/lib/tablet-fit-check.mjs "$BASE"   bd "$ONLY"  td
node tools/lib/tablet-fit-check.mjs "$BEFORE" cq "$AFTER" mq
```

The compiled browser runs at one device pixel per CSS pixel. Use seed 1, the ordinary test placement at the closed H21 rail, and the same accelerated three repairs and deferred wakes as the R429 test. This is not a walk or balance test. Enter, try E, raise with Tab, change the page size six times without advancing the body, select 2 through 9 then 1, lower, and reopen on 9 after the timed reason expires. One visit to 375×667 is repeated. All four runs record 34 states. In paired mode retain four frames and their strip textures, in full mode twelve. Reports live in out/work/tablet-warning-TAG. The recorder keeps the slab's actual first draw for each size, not just a later read of the state.

The reader verifies the builds, requests, browser keys and steps. It reconstructs the four parts and nine buttons using the actual lens, depth and tilt, then bisects the largest scale on the original settled case independently of the game's calculation. Compare the projected corners against the measured ones and compare the short labels against the map. For each settled PNG, check all four bands of the strip against their original texture and a reversed control; the selected tile must have the highest mean interior green. A matching label string alone cannot pass. The comparison requires identical image pixels on the paired landscapes that have photographs. These are not optical tests of reading.

MEASURED, 291flat. At step 695, no overrun to 0.000001 px on any fitted view. The table gives the original excess on each side and the height in screen rows spanned by green strokes on the last line. Strokes use a green value at least 64 and greater than both other channels, assigned by pixel centre. The height is not a nominal font size. The two portrait ends at 390×844 and 375×812 were wholly beyond the frame, not just partly cut.

| Flat window | Excess per side, before | Fitted scale | Last line, before → after |
| --- | ---: | ---: | ---: |
| 375×667 | 28.98 px | 0.865684 | 11 → 10 |
| 390×844 | 78.93 px | 0.711081 | 14 → 10 |
| 375×812 | 76.04 px | 0.710675 | 13 → 10 |
| 320×568 | 24.35 px | 0.867478 | 9 → 8 |
| 667×375 | 0 | 1 | 7 → 7 |
| 1280×720 | 0 | 1 | 12 → 12 |

At 390×844 the control loses the centres of 705 ink texels from the clock line and 870 from the broken-pipe line. No settled fitted row loses a centre. The notice clears the top of the case by 8.41 px there. It still ends on the same timer. The three repairs are Storage, Antiquities and Armour hall. A held camera and an ordinary keyboard change both keep the list.

### Travel is not the settled view

At step 614, 375×667, project visible texture ink through the tilted plane, not its rectangular bounding box. Before the change, none of the 2,993 ink centres on the open-case line or the 3,460 on the motion-sensor line land in view. In the trial all 2,993 of the former are in view and all 3,460 of the latter are still below the bottom edge (first centre at y 667.40). The case extends 16.66 px below the page and the strip 13.69 px. The counts describe source texels, not output pixels or letters recognized. A filtering fringe is possible. A fit at rest does not certify any tilted frame, physical device, reading distance or moving enemy.

### Hand transfer and the first picture back

Keep a single page open from the first key through entry to emulated VR and back. Run the following in the same checkouts as the current comparison. The old desktop pickup check remains a separate control and must still require a pickup on the final deliberate click.

```sh
node tools/lib/tablet-fit-swap.mjs "$BEFORE" cx
node tools/lib/tablet-fit-swap.mjs "$AFTER"  mx
node tools/lib/tablet-fit-return.mjs "$BEFORE" cx "$AFTER" mx
node tools/lib/grab-offer-live.mjs "$AFTER" mg --free --small --cases tablet
node tools/lib/grab-offer-check.mjs "$AFTER" out/work/grab-offer-mg
```

MEASURED in 291cx and 291mx on the Quest setting. This uses the same narrow 390×844 drawing buffer for the complete pair of eyes, not 390×844 for each eye. Start at the closed cloakroom rail with the tablet down. Press E then 4. Observe the slab after drawing it, without updating its matrix in the observation. The two pictures following 4 advance the body 42 steps apiece from step 10. The first draw is at 52, not at 94 when the screenshot is taken. The case is still tipped at 52. Its outer bound extends 0.00025047 px past the page with the new fit. Only test for the settled fit on the held view. Undo the control pose and lens on all eight corners, then project them again with the fitted pose, including on the first draw. Check the first stereo and returning flat draws separately from the screenshots.

| Body step | What is drawn | What to check |
| --- | --- | --- |
| 94 | Held flat, then first stereo draw | Camera 4. Scale 0.711081 on the fitted flat view, 1 on the hand. The keyboard explanation is absent on the raised VR tablet. Both saved entry images are black. |
| 96 | Source changes to the controller | The tablet starts down and the ordinary reason for the empty rail returns. |
| 97–98 | Left X pressed and released | Camera 4 comes back up. Neither the prompt nor the timed words should cover the camera row. |
| 128, 183 | Still on hand | Scale 1. The timer's original end is 154. The later two stereo pictures in each build show a clipped row in both eyes. |
| 183 | First draw back on the camera | No intervening body step. Fit restored on this draw. There is no timed reason left. |

The stereo entry, held and late PNGs match their respective controls byte for byte. An equal pair of black pictures is not a successful view. In the later narrow emulator images the left eye shows buttons 4–9 and the right 7–9. This test says neither that a physical headset cuts them off nor that a headset user can read them. Keep the phone-size, hardware and moving-threat questions open.

MEASURED in 291mg. On the free mouse path, a release through the tablet at 91–92 with no offer did not take the item within reach. The hand was still empty after the wait. A separate click took N3. No new input rule, timing or extra click used to make a missed action pass.

### Statue control and pictures 589–592

Use the corrected F control from Night 166, evidence commit 7b4aa0f9, not the earlier dormant figure. At seed 5, rule step 204, the patrolling Statue stand-in is 4.43 m away. Compare the fitted image with the same instant with the stand-in omitted. For each pixel take the largest absolute difference among its 8-bit RGB channels. Outside means its centre lies outside the projected tablet bounds. Count all nonzero differences first, then those strictly greater than 8. Do not use the lowered view as the omission control: it is a step later.

MEASURED from the fitted pair: 10,902 pixels differ, 8,471 outside the case, 8,305 above. Of the outside pixels, 4,970 clear the second threshold. The original outside count of 2,766 is from the saved report only. The original omitted photo is not in the sheet. The fitted view shows the head and shoulders instead of the top of the head. Much of the body is still behind the case. This is not a recognition or chase test.

ImageMagick recipe for the comparison sheets, using original game light, coordinates from the upper left, before any JPEG encoding. Add captions separately. Export 4:4:4 JPEG at the configured quality. Check the complete native rows, not just the phone copy.

- 589: cq and mq size-1, full 390×844 side by side at 2×.
- 590: mq rise-14 and size-0 (375×517 at 0,150), then cam-4 and cam-9 (375×352 at 0,160), each at 2×. The top row includes the page bottom.
- 591: Night 166 tabletfit-threat.png, four native 390×844 frames starting at x 1580, 1980, 2380 and 2780, y 30. Above these, compare the first two at 4× using 195×160 crops starting at the same x and y 213.
- 592: cx and mx late (390×300 at 0,396) then back (390×490 at 0,204), at 2×. Use the full width for both. The partial words are in the original view, not lost by this crop.

## Can both eyes see the gallery handle? (R428)

Test the outside of the curtained drawings alcove, H19. Separate three questions: is the player near enough for the body to offer hiding, is the glove near enough to take the handle, and does the picture show the handle? A prompt does not prove a grip. A partly visible handle does not prove a failed action.

### Rehearsals, not the game on build

These checks require the retained team objects. A public checkout alone does not contain these inputs. Use two clean compiled rehearsals with the same production resources. Do not edit either one, or point the reader at the private preview. CONTROL is 9306ea66 (tree f615a17d): starting on 8a5dd91, the local merges added db03b4d, 53103bd and 978a699 in that order. TRIAL is f37fdc7e (tree 75dc78f9), whose parents are CONTROL and Night's 16ca8195. The difference is confined to game.js and things.js: a readback and the local drawing rule. This is not the later R425 movement trial. The original 66/67 failed result from Night 157 stays failed.

Use the compiled folders as arguments. The recorder checks revision, clean paths, tree and the SHA-256 of the production script actually received by the browser. Use a new tag each time. The commands below are the order of the checks, not permission to rerun or overwrite the examples. Each command takes the single heavy slot separately. The optional lossless storage compares every decoded RGB byte to the original PNG before keeping the WebP.

```sh
export HEM_PACK=1
run_pair() {
  local packed=1
  if [ "$1" = l ]; then packed=0; fi
  HEM_PACK="$packed" node tools/lib/hem-post-live.mjs "$CONTROL" "292$1"0 "$2" "$3" ${4:+"$4"0} || return 1
  node tools/lib/hem-post-live.mjs "$TRIAL"   "292$1"1 "$2" "$3" ${4:+"$4"1}
}
run_pair l left open
run_pair r right open
run_pair s left side
run_pair c left reset
run_pair a left absent 292l
run_pair o left off
node tools/lib/hem-post-check.mjs 292-auditb 292l0:292l1 292r0:292r1 292s0:292s1 292c0:292c1 292a0:292a1 292o0:292o1
node tools/lib/hem-post-challenge.mjs 292l0 292l1 292r1 292s1 292c1 292a1 292o1
```

The reader stores reports in out/work/hem-post-TAG and the comparison at out/work/hem-post-LABEL.json. A broken check exits 1. A completed comparison with a remaining post in the way, or with a missing amber sample, exits 2. A subset is only a subset. The challenge edits in-memory copies, not the original recordings. Hold the game while reading a picture. Match simulation steps, not the total number of idle pictures a browser happened to draw.

### From a stationary hand to a full pull

Seed 3, live Quest setting, IWER 2.9.2. Start the test 0.40 m from the entrance. Approach on the left stick. The flashlight is in the other hand. Compare both 640×640 eye views from the actual 1280×640 buffer at 1.62 m eye height and 63 mm eye spacing. Read the live instance array, the ten H19 boxes, the handle and glove transforms, actual eye lenses and views. Compare all other instances, body, gaze, hand, prompt, torch, pull, entry and exit between runs. No marker change must mean matching RGB in every photographed control.

At each pixel centre whose ray meets the 35 × 240 × 35 mm bar, check which of the three green boxes intersects **before** the first surface of the bar. Compute the upper quarter by hit height in metres, not picture rows. For the colour check, strong amber means red at least 210, green at least 160, blue at most 130, red minus blue at least 100 and green minus blue at least 60. Compare the same pixel in the matching control. A bright pixel is not a labelled silhouette. A ray missing all three boxes does not show that the hand, print or cloth is clear.

MEASURED, 292pre. The glove took the stationary bar. At 60, 61 and 62 mm, straight and looking toward the moving hand, both hands and both eyes make 24 views. On all 46,088 sampled rays the control west post preceded the handle. In the trial no marker did. All 24 now had strong amber, including in the top quarter. The 199 mm stroke gave no hide request at step 51. Release on 52, rest on 78. A separate 200 mm stroke gave one request at step 81. Hidden at 171, looking out at 186, exit requested on 191, outside on 271. These were centred pulls, not a walking-pull or comfort test.

The first comparison stopped at the clip check after the exit. The handle was behind both eyes, with depth from −0.5275 to −0.4925 m in each. Require that result explicitly at outside in both runs and do not count the view as clear. A straddling, clipped or unexpected rearward sample elsewhere must still fail.

### Leaning beside the east post

MEASURED, 292pre. At the east pocket (49.05, 38.75), 1.5182 m from the entrance, the east post covers 246 of 246 left rays and 169 of 257 right rays. Start a separate stick approach at (49.25, 38.45). After 13 steps west the feet are at (48.81667, 38.45), 1.22588 m from (47.6, 38.3), inside the 1.30 m use radius. The body offers H19. The hand is away, with no squeeze, grip or request.

With the head centred, then 0.10 m across, neither eye meets the east post on a ray to the grip. Move the eyes to 0.30 m on a picture with no body step. At step 93 the eye midpoint is already 0.30 m across but the last body reading is still 0.10 m. The picture has not faded. In both versions the east post precedes the resting handle on 322/322 left rays and 125/322 right rays. Keep that picture separate from step 94 at one-third fade and 106 at full fade. The same geometry there is not three independent player observations. Returning to centre clears the post. The remaining approach obstruction is real in these pictures, not a report of a failed grab.

### Leaving VR with the cloth in hand

Use the left hand, night 1, seed 3. Take the edge at step 43. At step 44 move it 40 mm, leave VR while still squeezing and return without advancing the body. Keep three separate readings: the pull is unavailable on the keyboard, is still unavailable on the first stereo draw back and reads zero on step 45. The first returning picture is black. Read the instance and the source there, not the appearance. The first lit step and the settled view at 69 must not carry the 40 mm stroke or issue an entry request.

For the second part use the test wake and place the body near the awake Lamplighter. Let the game make the catch, reach the title, then press and release the trigger to restart. This is not a natural encounter or a whole-night result. At step 496 in both recordings the game reported the catch. The pull stayed unavailable through the title. Night 2, seed 4, starts in the Security office at (23, 37.4). The gallery is boarded up. A handle is legitimate here: it must be H22, the office locker at (21.38, 1.02, 39.15), drawn at its own coordinate on both restart draws. Reject a missing locker, a stale H19 identity or the right identity with the old grip position.

### The same squeeze with and without a working edge

For the boarded alcove use seed 1. Take the ten instance indices from the completed open run with the same tree and glove. The wooden supports in slots 238 and 239 share the centres of the two green uprights in slots 232 and 233. There is no match at the top centre. A position match does not identify the piece. Check the instance slots, centres, sizes and angles: three boards, two wooden supports and no cloth or open marker. Do not look up a hidden instance by the centre of a zero-size box. For the other control use the same open seed 3 with `xrway=0`. This turns off entry by pulling, not the entrance itself. The prompt should offer the trigger instead. Do not press it.

For all three conditions walk to the entrance, touch at step 42 and squeeze at 43. Compare the tracked hand, glove matrix, torch, eye positions, views and lenses. In both controls move the controller 40 mm on step 44 and 201 mm from rest on step 45. Keep the hand closed through 45, then release and check again 20 steps later. Verify this motion from the tracking and glove readings. No handle, pull, lock or request is expected. A missed input, dropped hand, early release, missing board or incorrect instruction is a broken control, not a successful refusal.

### Control results for the gallery

MEASURED Dec 17. The first full comparison (292audit) wrongly expected all three centre lookups to be empty on seed 1. Kept that failure. With the positive checks on the two wooden supports, 292auditb compared all six pairs of recordings without replaying them: 131 pairs of states and 84 pairs of stereo pictures (27 original PNGs and 141 losslessly packed pictures). All five pictures matched their control in each unavailable case. Neither squeeze took hold. On the 24 pull views, 34,944 of the 46,088 trial samples met the amber test, 15,095 of them in the top quarter. These counts are not a measure of human recognition.

292neg accepted seven original reports and rejected all 42 altered copies. 292confirm checked the original digests, poses, counts and picture bytes. The comparison still exits 2 for the east post. SHA-256 of the retained comparison: `6671a9dfc50e669ed837fd02fbcc5b711c640f8e48e079f0f303ad4e761366c5`. Do not adopt the trial on the strength of the centred pulls.

### Rebuilding the picture sheets

Use ImageMagick with the original saved 1280×640 stereo frames. Each eye is 640 px wide, left first. Start crops at the top left before resizing. Keep the game brightness, put labels outside the views and use the JPEG quality in config/showcase.json, 4:4:4. For example, for the left detail of 593:

```sh
magick out/work/hem-post-292l0/toward61.png -gravity NorthWest -crop 160x106+252+342 +repage -resize '640x424!' PNG24:-
```

- 593: left hand, toward61 at step 48, control 292l0 then trial 292l1, both full. Compare their left eyes using the same 160×106 at (252,342) at 4×.
- 594: right hand, 292r1. For pull199, then pull200 take 320×234 at (320,324) and (960,324) side by side at 2×. Finish with look in full. These are two pulls, not consecutive frames.
- 595: 292s1, near then lean in full. From lean take 160×106 at (234,279) and (861,279) side by side at 4×. Do not substitute the dimmed reach or heldLean.
- 596: close at step 43 from 292l1, 292a1 and 292o1 in order. Take the full width, 548 rows from (0,58) without scaling. The 201 mm movement is checked separately, not pictured.

## What covers the camera during the two-hand repair? (R436)

This is a diagnostic of the unmodified game, not a placement trial. Use the same compiled Quest build in every pass, and a new emulator page and unused tag for each. Use this checkout's tools, **not** the older recorder in the game checkout. Do not share writable files between the checkouts. The existing R426 command without a control still runs through dawn and restart.

### Reproduce the comparison

Prepare a clean copy of e3b5d9af6204a77e497ccde9e2446c23684a304b with the pinned packages, the test browser, its public files and its own production build. The reader checks its commit, tracked inputs and served script. Sharp 0.35.4 was available to Node for QA only; if absent, install that version with `npm install --no-save --package-lock=false sharp@0.35.4` in the lead's root, not the recorded game. No image library ships to the browser for this check.

Run each command separately in the single slot with a disk check and a time limit. In this example GAME points to that clean copy and `wheel1` is an unused prefix. The optional last tag on the reader is the earlier R426 valve recording from f6e3174. Omit the last tag if that original is unavailable; do not imply a historical comparison then.

```sh
for mode in live camera direct action seconds notice; do
  node tools/lib/shut-spot-live.mjs "$GAME" "wheel1-$mode" valve "$mode" || break
done
SIGHT_REPORT=wheel1 node tools/lib/valve-sight-check.mjs "$GAME" \
  wheel1-live wheel1-camera wheel1-direct wheel1-action wheel1-seconds wheel1-notice 289valve2
```

The logs and lossless pictures go in `out/work/tablet-warning-TAG/`. Never reuse a directory. Compare the decoded colours, not just the compressed files. The reader writes `out/work/valve-sight-wheel1.json` exclusively. Exit 1 means an invalid comparison. Exit 2 after the completion line means a valid comparison **with an obstruction**, not a pass. Exit 0 means that none of those direct overlaps was found in the sampled views.

### What changes between passes

Use the same short night as picture 584. The controller starts the night. This test postpones wakes and stages the two stands. Give the blocked cloakroom rail a trigger press, raise the tablet, then place the guard at the map's stand for J4 in Storage, 0.75 m from the job. Use the emulator's actual controllers, the physical wheel and the game's own repair accounting. Do not move the tablet, replace its feed, set repair progress or redraw the type.

- `live`: record the eyes, the printed lines, the two grips and each security-camera draw. Read the actual 480×270 floating-point camera image before either eye receives it.
- `camera`: omit the prompt only while the security camera draws its texture. Restore it before the eye views. That lens can see the previous prompt, which need not be the one the player currently sees.
- `direct`: keep the lens unchanged. Omit only the prompt from the stereo draw for each saved picture.
- `action`, `seconds`, `notice`: omit respectively the repair words, the time left or the timed rail warning. Split the ink on transparent rows and a clear column in the space before the timer. Keep the other strokes, line breaks, placement, glow and underlying image. No substitute font or blank overlay.

For a partial omission, read the uploaded prompt through a temporary framebuffer, copy its bytes, clear only the selected boxes on the copy, and regenerate its smaller texture levels. Check the number of removed ink samples, every uploaded byte of the new base level and every byte of the unchanged original. Use the copy for that stereo draw only. Restore the original before another camera exposure. Never write into the original canvas. At steps 184 and 213 the segmented recorder saves completed work with the body clock held. A page exception fails the recording even if the promise for a later picture never resolves.

### What counts as overlap

Compare the real head pose, both eyes' projection and view matrices, the geometry attached to the left hand, the lens and the focus at each saved step. Measure each controller's distance and angle from the wheel rim independently of its drawn glove. At 213 the tablet is already off in the controls but still drawn. By 242 it is down. Keep the warning through the last live step, 305, and check its absence on 306.

Project the picture, nine button regions, information strip and prompt into each 640×640 eye. Test pixel centres, not axis-aligned boxes. Count a pixel once when any decoded RGB channel changes. A separate stronger count uses a change greater than eight on at least one 8-bit channel. A change on a button's rectangle does not prove that the digit is illegible or that the button cannot be selected. A difference inside the feed does not by itself show that a creature was hidden.

### The Storage result and how to read the pictures

MEASURED Dec 17 on e3b5d9a. The six recordings used tags 293liveb, 293camera, 293direct, 293actionc, 293seconds and 293notice in that order. The earlier control was 289valve2. The comparison name was 293-auditb. All six matched at 13 recorded states. Keep the original failed comparison: a filtered sample at the space between the words and seconds can depend on both. The reader checks the location of that gap, the colour residual per channel and both individual changes. It counts each changed pixel only once for the combined prompt. The separate counts are not additive.

| Recorded view | Left eye | Right eye |
| --- | --- | --- |
| Before taking the wheel, step 184 | Words over buttons 1–9. Timer touches 9. | Words over 1–9. Timer misses the row. |
| Both grips, 195 | Words over 2,240 feed pixels | Words over 1,734 feed pixels |
| Turning, 212, 5.5 seconds left | Words over 2,419 of 13,813 feed pixels | Words over 1,862 of 14,254 feed pixels |
| First lowering frame, 213 | Repair crosses 5–9, not the rail warning | Repair crosses 6–9, not the rail warning |
| Still holding, 242, 5.0 seconds left | Tablet out of view | Tablet out of view |

At 212, hiding the countdown alone changed zero feed pixels in either eye. At 213, hiding the warning alone changed neither the feed nor the buttons. The earlier camera-only effect at 158 and 180 does not persist at the wheel. These are samples from the real eye buffers before the delivery JPEGs. No creature was staged on the feed, no button was selected and no physical headset was tested.

For the contact sheets, use the original lossless 1280×640 pairs. Each crop below gives the left and right starting x in the combined picture, common y, width and height per eye. Enlarge separately, left eye first. The inner rows are controlled omissions, never proposed changes.

- 597: live valve (169, 790; y 375; 320×190) at 2×. Live then action omitted on valve (223, 845; y 391; 212×135) at 3× with an 8 px gutter. Live grasp (132, 739; y 376; 320×177) at 2×.
- 598: live turn, whole pair. Then turn without the seconds, then without the action (130, 738; y 346; 320×238) at 2×.
- 599: lower live, without the warning, then without the action (124, 734; y 381; 320×202) at 2×. Live both (172, 787; y 378; 320×212) at 2×.

Use ImageMagick resize and append, 1280-wide output, DejaVu Sans, 100 px heading, 66 px row labels and 84, 86 and 88 px footers respectively. Strip metadata, 4:4:4 JPEG at the configured status quality. Check phone-size copies and the entire image in full-width native strips. Do not estimate occlusion from the resized pictures.

## Does the last repair reach both eyes? (R429)

Use the compiled **game**, not a hand-drawn tablet or the flat-page fit as a substitute. This checks the list while it is carried in VR. It does not check the repair instruction crossing the screen at the wheel (R436), a physical Quest, comfort, or reading in motion.

### Four separate nights

Use a clean, built checkout of e3b5d9af6204a77e497ccde9e2446c23684a304b with its own dependencies. Run these commands from the checkout with the new QA files and the same QA-only Sharp setup as the Storage comparison. Substitute a new unused alphanumeric prefix for RUN and the path of the game checkout for GAME. Use the exclusive job slot and check free space for each command. Keep all partial reports. Run the independent control after a completed result, including exit 2, not after an incomplete comparison.

```sh
node tools/lib/tablet-hand-live.mjs GAME RUNlist pa
node tools/lib/tablet-hand-live.mjs GAME RUNdown down
node tools/lib/tablet-hand-live.mjs GAME RUNhaze haze
node tools/lib/tablet-hand-live.mjs GAME RUNoffice office
node tools/lib/tablet-hand-check.mjs GAME RUNresult RUNlist RUNdown RUNhaze RUNoffice
node tools/lib/tablet-hand-live.mjs GAME RUNplain pa feed
node tools/lib/tablet-hand-feed.mjs RUNresult RUNplain
```

Use the Quest tier in Chromium with IWER's stereo Quest 3, a 1600×800 buffer, a level head at the configured probe height and the light in the right hand. Start with the trigger. Accelerate the three breaks to 2, 5 and 8 s, turn off jitter and defer the wakes. Nothing writes to the clock, repair credit, camera selection or job array to force a result. Positions are staged, not a player walking the route. The fixtures use X for the tablet and a separate press and release of Y per camera step.

- Seed 36: in the Lobby, check no break, PA in the Sculpture court, roller door in the Loading dock, then window in Paintings. At Camera 6, move the left controller down and left and check the same four rows. Centre the hand and change to Camera 7. Lower the tablet. Position the guard at J5's mapped stand. Press its real button with the emulated fingertip. Trace each rule tick and photograph the halfway point. Reopen at the earlier stand, then select Camera 8. The window must move up under the PA. A blank row with old ink is not a pass.
- Seed 5: no live picture. Require the camera server warning and Cameras (Security office), Breaker (Plant room) and Motion sensor (Armour hall).
- Seed 8: the other outage. Require the haze warning and Climate alarm (Workshop), PA (Sculpture court) and Open case (Antiquities).
- Seed 1: office starting position. Require Burst pipe (Storage), Open case (Antiquities) and Motion sensor (Armour hall). Repeat both poses in each of the last three nights.

### What is and is not proof

Match the loaded production script, checkout and public file digests. Read the job codes and room assignments independently of the display text. Check the expected strings, type, paint operations, original canvas and a second typesetting with clean space outside its boundary. Locate each printed surface using the actual mesh, eye pose, projection and viewport from both draw calls. Save a live draw, a draw using unlettered copies of the strip and any outage card, and a draw after restoring the originals, without advancing the simulation. Verify the same state and transforms throughout. For the button press alone, the tablet is down and the tile list is null. Keep the real view rather than manufacturing an empty tablet.

Read the lossless stereo buffers, not the exported JPEGs. The first is a verified lossless WebP. The other two keep every byte of the RGB difference as compressed XOR against it. Verify all stored and decoded digests. Invert the projection at each pixel centre, compare the letter signal with both the expected and mirrored print, and report cells with no positive signal and cells over eight levels separately. A pixel touching a panel only at a corner cannot earn a letter. Check those edge pixels for exact restoration too. Do not turn a strong mark in a character cell into a legibility claim.

The reader writes `out/work/tablet-hand-RUNresult.json`. Exit 2 means a measured discrepancy: keep the result and read its issues. It must still flag a different camera image even if every letter returns. Only attribute a change outside the lettering to the screen if the sample touches the projected live picture and the two later draws agree. Keep all other unexplained movement separate. The independent feed run uses only the original textures through Camera 3. Match the body steps, eyes, inputs, words and meshes, and compare its first draw with the earlier first and both later draws with the earlier restored draw. Require the game's count of camera pictures to advance as well as exact pixel agreement before reporting a refresh.

### Carried-list result on the accepted game

MEASURED Dec 17 on e3b5d9a. The four complete recordings are 294listb, 294down, 294haze and 294office. Each loaded the same production script and 114 assets. Use the original IDs below when comparing a new run. Each time is a body step, not a video frame.

| Recording | Observation | What the guard sees |
| --- | --- | --- |
| 294listb | empty 75, one 195, two 375 | Cameras 1, 2 and 3. No repair, then PA, then PA and roller door. |
| 294listb | three 555, low 557, changed 561 | All three on Camera 6 in both hand positions, then on Camera 7. The low pose draws the tablet 0.321717 m inward. |
| 294listb | button 803 | Tablet down. Left index finger pressing the real hoist button with 3.0 s remaining. |
| 294listb | mended 1054, next 1058 | PA followed by window on Cameras 7 and 8. No stale roller door or old fourth line. |
| 294down and 294haze | three 555 and low 557, separately | No live feed. Each has the correct two-line reason and all three room names in both poses. |
| 294office | three 555, low 557 | Lobby on Camera 1. The last row says Motion sensor (Armour hall) in both poses. |

The tester staged the guard at the mapped stand, not at the button itself. The left fingertip first pressed at 623 before credit. The game awarded 24 quarter-second increments. At 983, completion cleared the action before another touch sample. The hand withdrew at 984. The other two faults stayed unchanged. This is a hand action, not a walk across the museum, a balance night or an input from physical hardware.

294audit: 14 tablet poses, 28 eye views, 18 original lettering canvases including the four outage cards. All 114 lines matched the expected orientation. Every one of 2,556 non-space cells had positive signal above eight levels. The small job rows projected to 8.69–10.60 pixels of ink height at the three sampled positions per line. This is not the font size, a transcription test or proof somebody can read the words in pursuit. A second reader intersecting eye rays with the two planes agreed. No changed pixel remained on the lettering after restoration, including the 606 edge samples excluded from character credit. The reader rejected 44 damaged copies, including the loss of just the window in one eye with the source canvas still intact.

Keep exit 2 of 294audit. Only Camera 3 at 375 changed on restoration, in the live picture, not the strip: 9,089 left and 9,052 right pixels, peak channel differences 41 and 39. No unexplained changes elsewhere. Keep the control independent of this result. The original 294list stopped on a null tile list with the tablet down. Its six earlier states match 294listb. Of 18 stereo buffers, 15 match exactly; the other three differ at (1294,482) by one level, outside the strip. The first attempt at the feed control, 294plain, failed to pass the mode into the browser. Its five rows are not control evidence. The recorder now checks the mode at entry and at every save.

### Camera 3 with all lettering untouched

MEASURED: 294plainb and 294refresh reproduced both eye differences, with zero unmatched comparisons. No texture was swapped in this recording. On Camera 1 at step 75, the feed counter read 2, 2, 2. On Camera 2 at 195 it read 4, 4, 4. Each set of three ordinary draws was identical in each eye.

On Camera 3 at step 375, headset draws 33, 34 and 35 had feed counts 6, 7 and 7. In each eye the first draw matched the first original. Both later draws matched the restored original, byte for byte across the entire view. The first-to-second change was exactly the 9,089 and 9,052 pixels above. The last two were identical. The feed refreshed without a body step. The difference is not evidence of missing text. Do not turn the earlier exit 2 into a clean first result, or generalize this to all frames.

The original four-night result SHA-256 is `7b8ac044bc4f8b0f1d5354b5ac64fcb122e244721a42ab12b8e6f91056d52a8f`. The separate ordinary-draw report is `246183ee7251899dad43743d387af6b15f7572c941ed103a3dd5f37321b15679`. With the retained files, run `node tools/lib/tablet-hand-feed.mjs 294audit 294plainb` for the comparison only. Exit 2 there means an unmatched result. The two other cameras did not change and are not counted as reproduced changes.

### Building the status pictures

Decode the original 1600×800 lossless views. For the two office controls use `unpack` from `tools/lib/tablet-hand-store.mjs` on the same row, never a later frame. Coordinates are (x,y,width,height) in the combined source, from its upper left. A pair gives left and right x, then y and size. Crop before resizing, left eye first, join horizontally. Do not retype or brighten any in-game lettering.

- 600: 294listb three, whole. Low pair (174,887; 313; 400×309) at 2×, then low (165,536,400,76) at 4×.
- 601: 294listb changed (221,488,400,66) at 4×. Button, whole. Mended, same crop as changed. Next pair (236,950; 422; 400×141) at 2×.
- 602: 294down three, pair (236,950; 265; 400×296) at 2× and left (221,495,400,56) at 4×. Repeat with 294haze three.
- 603: 294office three, whole. Then (214,491,400,65) at 4× on live, blank and again, in that order. The blank is a labelled measurement, not a game state.

Use ImageMagick crop, resize and append, DejaVu Sans, a 100 px heading and a 66 px label per row. Footers are 78, 88, 90 and 90 px respectively. Export 1600 wide, heights 2098, 2062, 2086 and 2034, with `-strip -sampling-factor 4:4:4 -quality 88`. Check each JPEG at 430 wide and in contiguous native strips no taller than 700 px. Concatenate decoded strips and compare every RGB byte to the full JPEG. All coverage counts above come from original lossless buffers, never the delivery sheets.

## Can the repair hide a figure on Camera 1? (R436)

The overlap above does not prove that anything on the feed is lost. Add a **positive control** (a real subject by the bright window) and a **spatial control** (the same rig to the left of the letters). For each site compare four fresh recordings: figure and words, figure only, words only, neither. The countdown, the physical wheel, the fingers and the timed cloakroom warning stay in the game in every pass.

### Running it again

Use the compiled e3b5d9af game and the six completed R436 controls under “What covers the camera during the two-hand repair?” above. Use this checkout's tools. Here the earlier output is `valve-sight-wheel1.json`, including the `wheel1-live` and `wheel1-action` reports. Verify their hashes and retain the earlier exit 2 for overlap. Give every recording a fresh tag. These are individual commands for the single slot, not a parallel job:

```sh
node tools/lib/shut-spot-live.mjs "$GAME" win-both    valve live   8029 shown
node tools/lib/shut-spot-live.mjs "$GAME" win-figure  valve action 8029 shown
node tools/lib/shut-spot-live.mjs "$GAME" win-words   valve live   8029 absent
node tools/lib/shut-spot-live.mjs "$GAME" win-neither valve action 8029 absent
TARGET_REPORT=win node tools/lib/valve-target-check.mjs "$GAME" wheel1 \
  wheel1-live wheel1-action win-both win-figure win-words win-neither

node tools/lib/shut-spot-live.mjs "$GAME" side-both    valve live   6007 shown
node tools/lib/shut-spot-live.mjs "$GAME" side-figure  valve action 6007 shown
node tools/lib/shut-spot-live.mjs "$GAME" side-words   valve live   6007 absent
node tools/lib/shut-spot-live.mjs "$GAME" side-neither valve action 6007 absent
TARGET_REPORT=side node tools/lib/valve-target-check.mjs "$GAME" wheel1 \
  wheel1-live wheel1-action side-both side-figure side-words side-neither

node tools/lib/valve-target-pair.mjs win side
```

`live` leaves the instruction alone. `action` removes only the action words from the stereo draw. With `VALVE_REUSE=wheel1-live` for live or `VALVE_REUSE=wheel1-action` for action, a **newly drawn** lossless frame may reference that earlier file only if both its encoded bytes and its decoded RGB match. Otherwise it gets a new file. Don't discard the referenced inputs. Unset this option to keep full copies. Reports are exclusive writes under `out/work/valve-target-TAG.json`. A reader exit 1 is invalid evidence. Exit 2 **after** the completion line records a measured issue, not a pass. Exit 0 covers only these poses and the recorded pixel test.

### What is controlled

- This is a staged, short emulated Quest night, not pursuit. After step 180 call the game's test stand on a walkable, connected Lobby node in Camera 1's field. Aim the sleeping Statue stand-in at the mapped camera. The absent control stages it identically and calls the game's `leaveOut`. Check the rig and head matrices, wake state and actual draw calls. No changes to the game, materials, light, lens, exposure, tablet or inputs.
- Require the earlier 13 states, both grips, four warning/repair stages, six feed passes, the expected refresh index, the job clock, both eye transforms, all 114 recorded payload hashes and the same production script. Compare the no-subject images with both earlier controls. Each of the six reports has nine stereo images. Reject mismatched baselines before scoring.
- At 194 and 212 store the camera's own 480×270 floating-point RGBA readback, not a screenshot reinterpreted as camera pixels. Check both the packed and unpacked hashes. The raw image must be identical with the action words on and off. Read the final 1×1 mip used for auto-gain, too. A change to the picture-wide gain is not a change to the silhouette.
- Project the rig's posed mesh, not a rectangle. Count a sensor sample only if the target changes RGB **and** its pixel centre falls inside a triangle. Separate non-intersecting edge samples. Reject remote changes and empty controls. Keep shared head/body hits out of the head count. For each eye intersect pixel-centre rays with the real tilted tablet, map them back to this mask, then compare the original unsmoothed colours.
- For each of those rays, find the largest absolute 8-bit channel difference from the matched empty view, once without and once with the instruction. Use the existing strict >8 test. Also retain >0, >16, >32, increases, losses, exact equality, the surrounding filtered edge, and changes elsewhere. This is not alpha coverage, the number of recognisable pixels, a person reading the screen, or proof the entire enemy disappeared.

### Window result

MEASURED on e3b5d9af at node 8029 (31.25, 39.55). Step 195 uses the last feed from 194. The turn and first downward step both use the feed from 212. Counts are **without → with** the action words, relative to the matching empty image, not a comparison of dissimilar poses.

| Guard's action | Left eye >8 | Right eye >8 | Left head only >8 | Right head only >8 |
| --- | ---: | ---: | ---: | ---: |
| Grasp, 6.0 s left, 195 | 37 → 15 | 39 → 39 | 2 → 2 | 2 → 2 |
| Turn, 5.5 s left, 212 | 34 → 13 | 44 → 26 | 3 → 1 | 2 → 0 |
| Tablet starts down, 213 | 40 → 40 | 45 → 45 | 3 → 3 | 2 → 2 |

At 212 the left eye still had 34 nonzero differences out of 35 samples, the right 46 of 46. Only one went exactly to zero. Using >16 instead gave 31 → 13 and 38 → 17, using >32 gave 26 → 10 and 30 → 10. No strong samples were gained. So the letters weakened the figure in both eyes without erasing it. The old button intersection on lowering is a different question. Do not “fix” this by removing instructions or by changing where creatures can stand.

### Checking without a silhouette

The last command reads two completed reports and the original lossless images. Run it after the window report even when that report returned 2. It rejects identical sites, reused runs, a change to the guard, hand or lens records, a gain change or mismatched empty images. For each of the three instants and each eye, subtract the empty from the occupied image with the action on, and separately with it off. Compare signed RGB changes over **every** pixel of each 640×640 eye. Count peaks over eight on either side, crossings both ways and exact equality. Only then compare the result to the sum of the silhouette and its sampled surroundings. Keep these counts separate from the stricter table above. They include mixed edge pixels.

MEASURED: only three of the twelve eye comparisons showed any change in the figure difference. All three lost contrast. No pixel crossed the threshold in the other direction. The paired reader returned 2 after completing the comparison.

| Whole eye, including filtered edges | Window, left | Window, right | Opposite side, left | Opposite side, right |
| --- | ---: | ---: | ---: | ---: |
| Grasp | 74 → 32 | 75 → 75 | 205 → 205 | 206 → 206 |
| Turn | 67 → 40 | 75 → 46 | 200 → 200 | 207 → 207 |
| Tablet starts down | 81 → 81 | 86 → 86 | 226 → 226 | 231 → 231 |

At node 6007 (36.25, 30.45), above the same strict threshold **inside** the pose, the before and after counts were also unchanged: 116 left and 126 right at grasp, 116 and 117 at turn, 127 and 125 on lowering. The figure is larger and brighter here. Compare each place to **its own** empty controls, not those different sizes to one another. Changing position is a diagnostic, not the cure. Even without the prompt, the figure at the window is hard to separate from the bright frame.

An independent check initially counted 38 left-eye samples at grasp instead of 37. It had used every change on the camera, not just intersections. To reproduce the distinction, trace the pixel centres of the changed camera samples through the lens into the original world-space triangles, with hits on any winding. Separately solve the two perspective equations for the tablet plane in each eye. Left-eye pixel (254,431) looks at camera pixel (289,96), which changed but whose centre missed the mesh. Its peak fell from 7 to 0. It belongs in the full-image check, not the first table. With the two populations separated and the screenshots decoded independently, all twelve views matched at >0, >8, >16 and >32. Do not silently drop the initial mismatch or turn an exit 2 into a clean run.

Retained reports: `295first` (SHA-256 `c4b7fb22dfa63fa9d24aecd8ba592b608af383e62c5a15b4dbf0c2cac7e8bf20`) and `295clear` (`76444a13bfd03fd5a0f5a8a2531d96a304c806d0826dbd4632ecb87a348f568f`). Each reader also refused all 24 deliberately damaged controls. Recheck the retained images alone with `node tools/lib/valve-target-pair.mjs 295first 295clear`. This does not test pursuit, headset comfort or whether a player would recognise the Statue.

### Reconstructing pictures 604–607

Start with the 1280×640 lossless stereo frames named in each report. If a shot has a `reuse` field read that tag's verified original. Coordinates below are (left x, right x; y; width×height), from the top left of the combined capture. Crop the two eyes separately, enlarge as stated, then put them side by side, left first. Leave any remaining width between them. Show real game lettering and colours unchanged. Do not take measurements from JPEGs.

- 604: 295statue turn, full frame. Then (133,730; 355; 213×158) at 3× using ImageMagick resize on that frame and 295bare turn.
- 605: turn from 295statue, 295empty, 295bare and 295neither in that order. Use (228,830; 396; 53×30) at 12×, nearest sample. Put a separate 22 px bar above each pair with gold triangles centred at x 324 and 962 pointing to the measured boxes. No marks inside the crops.
- 606: 295statue grasp, turn, lower. Use x 159 and 755, y 380, 357 and 389 respectively, 159×134 at 4× nearest sample.
- 607: turn, 295statue then 295side (145,738; 365; 213×143) at 3×. Then 295side and 295standalone (145,741; 396; 106×59) at 6×. Use nearest sample throughout.

Use DejaVu Sans, a 100 px header, 76 px eye labels except on 604, 66 px row labels and footers of 92, 96, 92 and 88 px. Append vertically. Export at 1280 wide, heights 1978, 2064, 2074 and 2094 respectively, using `-strip -sampling-factor 4:4:4 -quality 88`. Inspect at 430 wide, then at native size in contiguous strips up to 700 px high. Check the concatenated RGB against the complete decoded export, and check the chat copies again after sharing.

## From the title to the first repair (R437)

Can a guard see what broke, go there from the office and finish the job while the creatures are awake? Use the ordinary first night on seed 1. No bot, spawn edits, muted enemies, altered timers, pickup, teleport or shortcut to a work site. Keep every interruption. This is **driven desktop play**, not QA 17 (a person plays a whole night).

### Inputs fixed before browser play

Run was the primary attempt. Walk was the fallback. The checker added sneak after seeing the other two losses in Node. It is exploratory. The three lists differ in turn deltas and step counts as well as pace, so the change in outcome cannot be attributed to speed alone. Do not add another try to this comparison. The planner knew the map, the openings and the location of the repair; the tablet names the room, not a path.

Use this checkout's tools from the repo root. Set `GAME` to a separate clean checkout of e3b5d9af6204a77e497ccde9e2446c23684a304b with the matching compiled site in `dist`, served locally. Use fresh tags. Run only one recording at a time:

```sh
node tools/lib/first-repair-live.mjs "$GAME" run   example-run   --small
node tools/lib/first-repair-live.mjs "$GAME" walk  example-walk  --small
node tools/lib/first-repair-live.mjs "$GAME" sneak example-sneak --small
node tools/lib/first-repair-check.mjs "$GAME" example-run example-walk example-sneak --controls
```

The live driver uses the real title, Enter, pointer lock, Tab, whole mouse movements and held keys. Each page starts fresh. It reads the session through the game's public test hooks, checks the script bytes the page received against the local file and restricts requests to the local game. `--small` is a 640×360 desktop viewport, not the Quest graphics tier. Without it the viewport is 1280×720. The small version queues duplicate zero-time redraws between inputs and calls the queued callbacks through the original animation frame mechanism. The ordinary loop still runs all body and rule steps. This measures neither frame rate nor comfort.

The on-disk data lives in `out/work/first-repair-TAG/`. An interrupted recording is not a successful test. If a full-size run was cut short after capturing both tablet states, add `--prefix=FULL_TAG` before `--controls` on the completed small run to compare every saved overlapping sample. Ignore time spent on the title. Verify relative steps, not the host clock. Verify JPEG dimensions and hashes, not equality between different resolutions.

The Node replay uses the same movement parser with temporary event targets. It pins the independent input and complete per-body-step trace hashes. In Chromium, compare the ordered input stream, pose on every rule beat, command boundaries and the two consecutive poses at each crossed doorway. Distinguish the rule's nearest navigation node from a physical crossing. The sound callback sees the previous body pose and the new rule result. The screen checkpoint comes after the body step. A sound event is not a listening test. A computed body prompt is not necessarily visible on the page.

On a physical keyboard, do not assume that a controller chord sent to the test browser is safe to type. [Chrome documents Ctrl+W as Close Tab on Windows and Linux](https://support.google.com/chrome/answer/157179). The current parser also accepts Ctrl with Up Arrow for moving quietly forward. Physical shortcut handling and pointer lock together are UNKNOWN. R438 is a separate controls trial, not a change to these lists.

### What happened on the ordinary first night

MEASURED, Dec 17, 2026, Chromium 159.0.8154.6. The three fresh pages agreed from Enter through lowering the tablet (step 2296): six input events, seven state samples and 154 rule callbacks. The Listener woke at 30 s. Camera 1 stayed on the Lobby. The tablet changed from “Nothing broken yet.” on step 2145 to “Broken: Burst pipe (Storage)” on 2146, at 35.75 s on the rules clock. No movement before the comparison ends.

| Input list | Distance traveled | First hunt and matching player cue | Loss, in seconds from start | Repair time counted |
| --- | ---: | --- | --- | ---: |
| Run | 21 m | 41.5 s, running | 43.5 s, Great Hall | 0 s |
| Walk | 30.5 m | 51.25 s, walking | 53.5 s, Hall side of its north door | 0 s |
| Sneak, exploratory | 52.117 m | 90.75 s, working on the pipe | 95.25 s, Storage | 4.75 of 6 s |

The run and walk crossed D21 and D16. The sneak also crossed D11 into the Service corridor and D2 into Storage. The crossing at step 4783 occurred while the nearest rule node still said corridor. The real point moved from z 10.0016 to 9.9855 across z 10. Use the two poses and the width of the actual opening.

The Listener's memory updated on nine running and ten walking steps. In the third recording, 86 callbacks included wet steps but none of those updated its memory. All 19 updates coincided with the loud repair cue, beginning with the first credited quarter second. Check each update for exactly one matching action; reject a missing or ambiguous cue. The final uninterrupted music warning intervals began 1.75, 5.25 and 8 s before the respective catches. These are game events, not an assessment of how a warning sounds.

At the valve, step 5423 offered the action. After a small aim adjustment, E was down for 292 body steps, with no further movement. At 5431 the game still credited zero. At 5446 it counted 0.25 s. At step 5715 the page showed 1.5 s left, with 4.5 s counted. On 5716 the rules credited one more quarter and the Listener caught the guard. The body calculated “1.3 s” but the page had already cleared the prompt. The job was still 1.25 s short. The catch, blackout and title all ran. Each result said 0 of 3 fixed. This does not establish that a repair is impossible or that a change to movement or balance is warranted.

For these retained records, use:

```sh
node tools/lib/first-repair-check.mjs out/work/accepted291 296-runb 296-walk 296-sneak --prefix=296-run --controls
```

The 1280×720 recording (296-run) timed out after 17 saved samples through step 2610 and nine JPEGs through 2586. Its 17 samples matched the small repeat. Only the 640×360 repeats completed. The reader rejects 16, 16 and 18 damaged controls respectively, plus an altered full-size alert. No additional seed or approach was tried.

### Reconstructing pictures 608–611

Use the original JPEGs from the matching recording. Read the saved SHA-256 and confirm dimensions first. “Step” is relative to entering the night, not time spent on the title. Keep each frame's actual lighting and prompt intact. Use ImageMagick resize for the stated enlargements, no sharpening or light changes. Crops below use top-left coordinates.

- 608: 296-run, steps 60 and 2146 full size, then the tablet line at 2145 and 2146. Crop 320×44 at (422,498), enlarge 4×. Use a 64 px label before the second full view and each crop.
- 609: 296-run, steps 2470 and 2586 full size, each following a 64 px label. Below a 64 px split label place 296-runb step 2610 and face.jpg side by side.
- 610: 296-walk. After a 64 px caption, enlarge 3076 twice. Next row: from 3076 crop 160×90 at (468,173), enlarge 4×, place beside 3210. Next row: 3211 and face.jpg. Use 76 px split labels before both pairs. After a 64 px caption crop 640×140 at (0,14) from title.jpg, enlarge 2×.
- 611: 296-sneak. Pair 4723 with 4783. Follow a 64 px caption with 5424 enlarged twice. Pair 5715 with 5716. Use 76 px split labels before each pair. After a 64 px label, crop 640×94 at (0,228) from 5715, enlarge 2×. A 92 px footer distinguishes the last visible prompt from the final credited quarter.

Append vertically under a 100 px heading. Use DejaVu Sans at 41 px bold for the heading and 31–32 px for caption lines. The background is #0e1a23 and label strips #1c313f. Export with `-strip -sampling-factor 4:4:4 -quality 88`, width 1280, heights 2084, 2092, 2100 and 2100 respectively. Inspect at 430 wide, then in adjoining full-width strips up to 700 px tall. Check the entire reassembled RGB buffer against the decoded export, then compare the independent copy after sharing.

## Testing a position beside the tablet (R436, lead 905)

This is a **rejected experiment**. Do not add it to the game to run the ordinary keyboard checks. The isolated XR code and raw observations are local to the builders. For the historical comparison use the saved 295first and 295clear packets from “Can the repair hide a figure on Camera 1?” and their exact inputs. The reader intentionally checks those packets' hashes, including their original tags. Fresh XR drawings need fresh tags.

### Compare the same picture from both eyes

Old game: e3b5d9af. Isolated source: 320e12d3 (XR 78). Only the two XR source files may differ in the playable inputs. Use the compiled isolated game as $TRIAL, with all original sources and lossless controls available. Run the commands one at a time. VALVE_REUSE is optional. It allows a fresh exposure identical to the earlier one to refer to the saved bytes; it does not skip a draw.

```sh
VALVE_REUSE=293liveb   node tools/lib/shut-spot-live.mjs "$TRIAL" 297statue  valve live   8029 shown
VALVE_REUSE=293liveb   node tools/lib/shut-spot-live.mjs "$TRIAL" 297empty   valve live   8029 absent
VALVE_REUSE=293actionc node tools/lib/shut-spot-live.mjs "$TRIAL" 297bare    valve action 8029 shown
VALVE_REUSE=293actionc node tools/lib/shut-spot-live.mjs "$TRIAL" 297neither valve action 8029 absent
ASIDE_REPORT=297first node tools/lib/valve-aside-check.mjs "$TRIAL" 295first \
  297statue 297bare 297empty 297neither
```

The four inputs to the reader are live, figure only, instruction only, neither. The warning is not the instruction. Keep both grips and the warning's actual order. Require all 13 states and nine stereo images in every recording. Check 114 payloads, all six camera passes and the raw floating-point images at 194 and 212. Check hand, wheel, camera and tablet matrices, not just in-frame labels. Only the timed board's horizontal position may change in the four active poses. Off those poses, require the same decoded eye frames. Ten deliberately damaged controls must fail.

MEASURED at the Lobby window. The trial moved the board 0.66025756 m right. The left and right columns in each cell refer to the two eyes. Tablet counts are changes caused by the instruction inside the slab. Strong figure counts use a difference greater than 8 in at least one RGB channel on the matched subject samples from the earlier sensor test.

| Body step | Action pixels on tablet, ordinary | Trial | Strong figure, ordinary | Trial |
| --- | --- | --- | --- | --- |
| 184, before contact | 1,130 / 1,190 | 0 / 0 | Not sampled | Not sampled |
| 195, both hands | 2,426 / 1,905 | 0 / 0 | 15 / 39 | 37 / 39 |
| 212, turning | 2,524 / 1,965 | 0 / 0 | 13 / 26 | 34 / 44 |
| 213, lowering | 1,409 / 987 | 0 / 0 | 40 / 45 | 40 / 45 |

At 212 the trial equals the no-instruction control on this measure. The camera image itself did not change. It is a later draw over the tablet that obscures the figure. The move also changes 4,225 / 4,224 previously unaffected pixels outside the tablet. Do not label those as a lost enemy, or the brighter window as recognition. The separate head-turn failure in lead 909 is enough to reject this version.

### Why the trial was not taken

MEASURED by counting the supplied VR 238 base and trial reports independently at 640×320 and 1280×640. Pair by both step and tag. Count an observation once if either eye cuts the ink of a drawn board. For the smaller population first require both repair and tabletAt. Do not compare the full turn with that subset. The two sizes agree.

| During the turn | Ordinary | Trial |
| --- | ---: | ---: |
| Ink clipped, all 155 observations | 84 | 94 |
| Ink clipped, 116 with repair and tablet | 59 | 69 |
| Seconds clipped, same 116 | 56 | 62 |
| Text over tablet, same 116 | 60 | 32 |

The first additional clip is at step 197 with the head turned five degrees. The largest movement of the board in the turn is 1.9342 m. In the separate straight-ahead hold it clears the tablet, but returns 0.6603 m at step 229 while both grips are down. At 242, 243, 305 and 306 the tablet is gone, not the words. The 136 control observations have no changed board positions. These records test geometric clipping, not whether someone could read the words in time.

### Two different controls, not a claim of a fix

For the clear section of the **same Lobby camera**, change 8029 to 6007 and record fresh shown views with and without the instruction. Pass 295clear to the same reader, followed by those two tags and 297empty 297neither. Sharing those last controls requires the empty scenes on the two old sites to match, including the full body and exposure histories and the decoded pictures. Do not use that shortcut for a different room.

For **direct sight in Storage**, $OLD is the compiled e3b5d9af game and $TRIAL is the isolated one. This pair puts the sleeping stand-in at node 12 in the repair room rather than on the Lobby feed. The pose is staged, not a navigation or pursuit test. See “The repair words in the room and on the camera” for the completed comparison and its controls.

```sh
VALVE_REUSE=293liveb node tools/lib/shut-spot-live.mjs "$OLD"   room-old valve live 12 room
VALVE_REUSE=293liveb node tools/lib/shut-spot-live.mjs "$TRIAL" room-new valve live 12 room
ROOM_REPORT=direct node tools/lib/valve-room-check.mjs 297first room-old room-new
```

Project the actual posed triangles recorded at the draw for each eye. Compare the same eye with and without that figure, once per board position. Test thresholds of 0, 8 and 16 separately. Count lost and gained points separately, even if the total went up. Require unchanged camera, controls and unmodified states. Never turn a reader error into a failed sightline or a successful test.

The room reader pins the 297first packet, not a report with a new name or modified bytes. Its total counts include all points in the posed silhouette. The thresholds subset counts only changed points under new instruction ink outside the tablet that were not already under the old board. A box, when present, bounds just losses past 8 in that subset. Exit 2 after a completed readback signals such a loss. Storage node 12 is (16.75, 0.45) near the guard at (16.4, 0.9). This is an intentionally close staging test without a wake or catch, not a claim that a player could survive that spacing.

## A second key for sneaking forward (R438)

Use two clean compiled games. $OLD is e3b5d9af. $NEW is the isolated merge of Night 167's 6e9d8c71 with d296e28d. Only src/game/input.js changes in the product. Use the lead's checkout for the following tools. The tags are historical; pick fresh ones for repeats. Do not replay the three first-repair approaches for this test.

```sh
node tools/lib/office-keys-live.mjs "$OLD" 297oldlock lock
node tools/lib/office-keys-live.mjs "$NEW" 297newlock lock
node tools/lib/office-keys-live.mjs "$OLD" 297olddrag drag
node tools/lib/office-keys-live.mjs "$NEW" 297newdrag drag
# Read the actual title step in the OLD drag report before the short check.
STEP=$(node -p 'require("./out/work/tablet-warning-297olddrag/report.json").home.steps')
node tools/lib/office-keys-live.mjs "$NEW" 297sync drag "$STEP"
node tools/lib/office-keys-check.mjs "$OLD" "$NEW" 297oldlock 297newlock 297olddrag 297newdrag 297sync
```

On the title page, insert a long previous result using the title test hook. It is not evidence of a played Night 12. Measure the help's real line rectangles against Start, the settings list and the scrollable footer, at 1280×720 and 375×520 with Settings shut and open. Capture the top and check the bottom of the scroll. Then remove the result. For drag only, remove the browser's pointer lock capability before the page script loads.

Start the ordinary first night from the office with Enter. In the mouse-lock pair hold Z and W through Enter; in the drag pair press W alone afterwards. No bot, warp, quest movement or repair. Hold the drawing clock between samples; let the game execute each body step and rule callback. Use trusted keyboard events for movement, a deliberate repeat, a tap between steps, each Ctrl with Up Arrow, Z plus Shift, C twice, a synthetic window blur and a fresh press. Never send Ctrl with W. A browser automation event cannot settle what happens to a physical shortcut.

Read back the full key history relative to the start, the state after each of 25 segments, and every 15th body step at the rules boundary. Reconstruct the starting yaw from the office door and the expected path from the configured speeds. A rule sample describes the step before the next movement, so a screen snapshot's rule pace can be one segment behind its current body pace. Do not replace one with the other. Verify the compiled script, payloads and all seven images per page, and compare both runs' events and the unchanged W-only view.

### Why a separate W-only picture check

The original comparison of the drag views failed. The two complete pages started Night 1 at page steps 1,414 and 1,279. The first 150 body steps agreed in both traces, but 228,449 of 230,400 RGB pixels differed at step 60 and 227,132 differed at 75. These were decoded differences, not JPEG metadata. In src/main.js, the live loop supplies clock.step to drawView unless the test holds the night. In src/core/pipeline.js, that frame number seeds the postprocessing, including grain. Holding the drawing clock between input samples is not the same as holding the night with holdAt.

Retain both originals. In the smaller control, wait on the new title until the original page step, then run just Enter, W down, 60 steps, 15 more and W up. Do not assign time or body state inside the game. Check the start state, browser, loaded files, four events, five rules callbacks, two body samples and both PNG digests against the original. A matched pair must agree exactly. Without a fifth tag, the reader requires the two full drag runs themselves to start on the same clock. A difference on a matched frame must still fail.

### Outcome on the tested merge

MEASURED on 1a6db87a, using the four full histories of 450 steps each. Z and W together from Start moved 1 m instead of 2 m in one second. Releasing Z returned to a walk for the next 0.5 m over 15 steps. In drag mode the initial W alone moved 2 m on both builds. Pressing Z after W changed the next 15 steps from 0.5 m to 0.25 m. Both Ctrl keys with Up, Shift priority, tap, repeat, crouch, focus loss and pressing again matched the expected path. Both help layouts fit, with scrolling in the short window. The reader rejected all 19 deliberately damaged histories.

The shorter control advanced from title step 238 to 1,414. The two W-only PNGs were byte-identical to the original at the same page steps. SHA-256 at body step 60: 9f3264b2465dbd789995ab3881e5ca4502f912e4e8d33498805e4620e33d78b8. At step 75: f894a30fc28f2146e87115264b67391362ebec5411af363883bbf06f83fcca87. No change to grain, rules or simulation. The keyboard binding is in the repository, not the earlier hosted preview.

### Reconstructing pictures 612–615

Use the saved, checked captures, not a still generated from a description. All crop coordinates start at the top left. The VR captures are 1280×640 stereo pairs from body step 212, both hands closed, 0.5 s of the six-second task complete. Use the ordinary 295statue, trial 297statue and empty trial 297empty turn frames. The altered layout is a rejected experiment, not an update to the live game.

- 612: in the ordinary and trial images retain both eyes from y=312 to the bottom. Then take the left 640×218 at (0,350) in each and enlarge 2×. Label the unchanged pose, camera and time and the position near the edge.
- 613: enlarge each trial eye's 213×136 rectangle at (133,353) and (730,353) by 3×. For the three comparisons take 53×30 at (228,396) and (830,396) in the stereo pair, nearest-neighbour 12×, with 8 px between. Put markers above the same measured subject centres in the old, trial and empty rows, never on top of the image. No brightening.
- 614: 297oldlock and 297newlock, in that order. In each, pair the 640×21 crop at (320,433) from wide-closed with the whole 640×360 first picture, both 2×. Report distance measured from the initial position, not a speed inferred from appearance. These are actual Night 1 steps. The result line is not in this crop.
- 615: full 1280×720 wide-open from 297newlock. For 297newlock and 297newdrag, take the bottom 375×270 of short-open at the top of the scroll and resize to 640×461 each. Below them enlarge the two movement lines only, 375×44 at (0,340) to 1280×150. Identify the prior night result as staged. These were narrow desktop viewports, not mobile device tests.

Assemble vertically using ImageMagick, DejaVu Sans, navy #0e1a23 and #1c313f bands, #f6f5ef type, #efd19d and #a7dcdb labels. Title band 100 px, section bands 66 px, paired labels 76 px. Use the ungraded captures, add no art to the play view. Export 1280 wide with -strip -sampling-factor 4:4:4 -quality 88. Verify on a narrow preview and in full at the actual JPEG size. Split tall views for inspection in adjoining 700 px high PNG strips with a short last strip. Verify their joined decoded RGB against the original JPEG.

## The repair words in the room and on the camera (R436, lead 911)

This tests the same rejected board as lead 905. No new layout. It matters which view the figure is in. The sensor sees the Lobby. The eyes see the tablet, the glove, the room and the repair words. A change over the camera image is not a change to the sensor, and the count of words beside the tablet does not tell us whether anything was behind them.

### Paired inputs

Use the archived packages and tags from the preceding R436 test. Do not substitute the later Z build, different staging, a fresh crop, the one-handed wheel or a camera moved to avoid the letters. The two compiled JS hashes (ordinary, trial) are 602ebd487059875ade1f3d6a2fb5652c9d7312596643ff9d9d9b2eb5b3451f60 and f3b9a44f584d9a553db77415d1ccfdc6f543c5fcdee9c9977d2fd1aa5506eb30. The saved comparison needs the original raw packets, including the empty frames. Use new output names on any new run. Run one command at a time.

```sh
VALVE_REUSE=293liveb   node tools/lib/shut-spot-live.mjs "$TRIAL" site-live   valve live   6007 shown
VALVE_REUSE=293actionc node tools/lib/shut-spot-live.mjs "$TRIAL" site-action valve action 6007 shown
ASIDE_REPORT=site node tools/lib/valve-aside-check.mjs "$TRIAL" 295clear site-live site-action 297empty 297neither

# After the room-old and room-new recordings above, keep the Statue present.
VALVE_REUSE=293actionc node tools/lib/shut-spot-live.mjs "$OLD"   old-no-words valve action 12 room
VALVE_REUSE=293actionc node tools/lib/shut-spot-live.mjs "$TRIAL" new-no-words valve action 12 room
ROOM_REPORT=letters node tools/lib/valve-room-check.mjs 297first room-old room-new old-no-words new-no-words
```

The optional pair at the end must come together. In each occupied draw, omit just the action text for that exposure and restore it. Keep the countdown, any warning, the wheel, both grips and the same pose. Check the same omission in the corresponding empty view. The transformed hand, camera clock, camera image and posed body must not move. A completed direct readback with losses exits 2. Require the readback line, expected controls and saved digest before interpreting that code.

### The other Lobby position

MEASURED: node 6007 at (36.25, 30.45), facing (25.5, 30.5). The earlier comparison at the window used node 8029 in a different staging of the same camera. The figure was never in both places at once. The empty views could be shared because their complete inputs, exposures and pictures matched. Ten damaged controls were refused.

At 6007, the number of eye samples changing by more than 8 in any RGB channel when the figure was present was the same in all four conditions: ordinary and sideways layout, with and without the action words. At first grip the counts were 116 left and 126 right; while turning, 116 and 117; at the first step down, 127 and 125. No newly lost or gained strong samples here. Step 184 is not a measured sensor subject. The difference previously found at 8029 was specific to its position. This does not establish that a person can identify the figure.

Local receipts: 298clear / 298bare with 297empty / 297neither against 295clear. Report SHA-256 e102957edf17551ecc273c778d1b50472d89120cc740c351f1f3b6aa2741ea7a.

### Direct sight in Storage

Put the sleeping stand-in beside the valve just after step 180. Use the actual drawn mesh at steps 184, 195, 212 and 213, not the corners of a rectangle. Each point is a pixel centre inside a projected triangle in one 640×640 eye. A strong point differs from the same location in the empty room by more than 8 in at least one RGB channel. Count losses and gains separately. This is not a perceptual threshold.

MEASURED on the first matched pair at step 212 (5.5 s left): the entire projected silhouette covered 148,966 left and 173,738 right. Strong samples in it changed from 141,360 to 138,120 left (3,518 lost and 278 gained), and from 165,924 to 162,866 right (3,712 lost and 654 gained). The figure did not disappear. The full counts include differences under the old and new boards; do not attribute all of them to the words.

For the tighter test, require a changed sample under the new action only, outside the old panel and the tablet. It must be strong before and not strong after. Then remove the words with the figure still there. The RGB triplet must change in the trial and return **exactly** to that of the ordinary view with and without the words. Require the corresponding empty views to agree after omission as well. This distinguishes a letter from the relocated timer or notice. Keep one flat pixel number (640 × row + column) per confirmed loss in each eye for the diagnostic overlay.

| Step | Losses under the new words, L / R | Of these, confirmed by exact restoration, L / R |
| --- | ---: | ---: |
| 184, at the valve | 2,598 / 2,624 | 2,598 / 2,624 |
| 195, both grips | 2,598 / 2,624 | 2,598 / 2,624 |
| 212, turning | 2,598 / 2,625 | 2,598 / 2,625 |
| 213, first step down | 1,818 / 1,806 | 1,816 / 1,806 |

MEASURED: omit the two unexplained points at 213 left from the confirmed subset. No gains in that subset. A different question is how many strong samples of the whole silhouette outside the tablet fall below the threshold when the action is added to each position's own control. At 212 that is 490 / 729 in the ordinary layout and 3,325 / 3,445 in the trial. The latter counts are not extra losses to add to the table.

Cross-check: decode by ImageMagick instead of Sharp. With these parallel cameras the eye screen coordinate of a vertex is (320 + 320 × relative x / depth, 320 − 320 × relative y / depth). Intersect every triangle with horizontal lines at the row centres, fill spans at pixel centres, and test the eye ray against each board plane and its two local half-extents. This separate count matched the projected silhouette sizes, whole-image strong counts inside them and the exact loss masks at all eight eye poses. Using 0 and 16 instead of 8, the confirmed losses at step 212 were respectively 232 / 228 and 0 / 4. The result describes contrast at the specified cut, not invisibility. A viewer may have difficulty identifying the figure even before any change.

Scope: the sleeping root was 0.5701 m away horizontally, right at the north edge of the graph. The forward-facing eyes have no yaw, share the guard's depth, and the horizontal tangents are −1 to 1. Take the outer pixel edges of the trial panel, not just its letters. For ray slope s and forward distance Z to a root on the graph, its possible horizontal offset from the guard is bounded by

```text
abs(eye offset + s × Z) + r × sqrt(1 + s²),
```

where r bounds the horizontal distance of any of the 389 posed vertices from the root. This follows by projecting the vertex offset onto (1,s). Z is at most guard depth minus the graph minimum, and at least −r for any point to be ahead. The graph minimum is 0.45 m, and interpolation along its edges cannot go north of it. The resulting distance bound is convex in each variable separately. Check all four combinations of endpoint slopes and Z. The largest bound across these eight samples is 0.964350 m (rounded up). Direct support over the actual vertex offsets at this fixed orientation also stayed inside it. This is within the 1 m distance setting, **not a catch**. The rules also test wake, grace, sight, light and path conditions. No generalization to other heads, hands, guard positions or final creature poses.

Local receipts: 298old, 298new, 298before, 298after. The original six-view comparison retained its digest 3cc5b2ddd09a33bca21f28a88b4bd2ae7f559cd23a3e0bf039d7081a655bba66. With both occupied omissions: 69d353c066dd7bf0c2fdf2772a4ae8b94b0b92a877220b1e554956518891c920. The reader rejected seven damaged primary records and six more mutations per omission. Each input includes nine stereo images and thirteen recorded states. All four direct cases used the same steps, same two-handed interaction and the same Camera 1 exposure history. These are gameplay tests, not film frames.

### Reconstructing pictures 616–618

Use the saved `turn` pictures from step 212, 1280×640, not a new rendering. Require both grips held, Camera 1, 0.5 s worked and the (5.5 s) text still painted. Verify the sources against the two room digests and the 295clear and 298clear camera digests. Use the same ImageMagick bands, DejaVu Sans fonts and top-left pixel coordinates as 612–615. The selected local recipes are `node out/work/proof208.mjs make 616 b`, `make 617 a` and `make 618 a` in fresh directories; these are the operations:

- 616: show the full stereo width from y=272 to 639 for 298old, 298new and 297empty in order. The last row is just the left eye 640×404 at (0,236) from 298new and 297empty, each multiplied by 4 for inspection. Label the empty control as **without the Statue**, not without the wheel. Export 1280×1986.
- 617: crop the left eye at (213,342), 426×126 from 298old, 298new and 298after. Enlarge each 3×, centred. For the map alone, start with black RGB, colour the two step-212 `action.mask` lists #ffc865 using each eye's 640-wide row indices. Take 213×101 from the stereo map at (423,370) and (1046,370); nearest-neighbour 3× with 2 px between. Check all measured points are inside those crops. No mark on the gameplay images. Export 1280×2001.
- 618: 298clear on top, both 213×131 crops at (127,355) and (730,355) enlarged 3×. Compare 295side, 298clear and 297empty with 63×36 crops at (145,408) and (743,408), nearest-neighbour 10× with 20 px between. Put the markers above each patch, aligned to the centres of the projected subject boxes, even for the empty room. Export 1280×2079.

Join vertically, `-strip -sampling-factor 4:4:4 -quality 88`. Check 430-wide copies and all pixels in contiguous 700-row PNG strips, including the shorter last strip. Compare the reconstructed RGB, not just the dimensions. Keep the original JPEGs separate from the three chat copies.

## Does the Storage wheel fit the current room list? (R402, lead 912)

This is a read-only test of the source, not a one-hand build. Use the original objects of Room C 84fee09e56d5bfe16700d814998d4605fe869ae4 and build cfec24e739933d16b02cc4e9117a8841d2eeeaac, including its unchanged `src/game/own.js`. The lead does not run the room writer. In owner mode the candidate record is given to the game loader **in memory**. The separate Play mode requires a real isolated merge with those exact parents and a second commit changing only the index. Do not pass the mixed Play 78 history.

```sh
node tools/lib/valve-index-check.mjs --owner
# Only after receiving and verifying Play's isolated index:
node tools/lib/valve-index-check.mjs "$PLAY_INDEX_FULL_COMMIT"
```

MEASURED on the owner fixture: the seven source paths are isolated. The Storage mesh and two bakes match the room record, and the wheel matches the new entry in the props list. No other prop changes. The five lamps are unchanged. Loading Storage transfers J4 to exactly one moving part; leaving Storage unloaded keeps J4 on the waiting list, not among the room grips. The other loaded things match the current game. All six damaged fixture variants were rejected. The game's old wording still asks for two hands.

The wheel model has 260 triangles. The 0.146 m grip radius comes from the entry, not the outside of the rim. In `src/game/things.js`, `pose` rotates the model by its current angle v but rotates the grip by v minus the open angle. For a grip written as (−0.146, 0, 0) at 120°, its coordinate in the unturned mesh is (0.073, 0.12643971, 0), rounded. The first test cast a ray at the written coordinate on the **closed** model; that is not the grip test. Undo the model rotation before checking both sides of the grip plane. The ray straddles it at all 241 half-degree samples of the declared 120° turn. They follow **one material point**, not 241 different sites or recorded controller frames.

Keep a second, stricter test of the circle, since the earlier VR proposal can accept a hand anywhere round the wheel. Cast through local Z at 720 angles, one every half degree. MEASURED: 716 crossed both sides at the written radius; indices 0, 180, 360 and 540 did not. All 720 halfway between those samples and all 720 one micrometre radially inward crossed. Exit 2 after the JSON result preserves the four exact misses. Exit 1 or no result is not that finding.

Independent check: read POSITION as 520 little-endian Float32 triples and the 780 unsigned 16-bit indices directly from the signed GLB. For each triangle containing the query in XY, interpolate depth by signed triangle areas. Require a nonpositive and a nonnegative depth. At the actual grip the span was −0.012561 to +0.012561 m (rounded). The four axial rays miss at 0.146 m and at the next larger Float32. The whole circle has no misses at the nearest Float32, 0.1459999978542328 m, nor at the preceding Float32. The radius difference is about 2.15 nanometres; this is a precision-sensitive joint test, not the size of a visible crack. Do not change contact tolerance on that evidence.

Neither check proves that a gloved hand contacts the wheel, that a player can keep the flashlight free, or that repeated stationary regrips cannot pay for a turn. Those need the actual matched room, Night and VR work. No part is accepted alone.

## A hand for the light at the burst pipe (R402 and R410, leads 913–915)

### Which wheel is in view?

Use the separate Play 275 fold, `17044fe8db2f4c0b140541ca9764b24a20f106b8`, not Play 78. Its first parent is the Storage-only merge `4b1cd63ac56bed3ea1d89f078ea201d91c63910c` of `cfec24e` and the room owner's `84fee09e`. Five lamps, one new prop. Do not load this branch as if it were the accepted game.

```sh
node tools/lib/valve-index-check.mjs 17044fe8db2f4c0b140541ca9764b24a20f106b8
node tools/lib/valve-camera-check.mjs 17044fe8db2f4c0b140541ca9764b24a20f106b8
```

The first deliberately exits 2 with four exact-radius misses (the previous section); exit 1 is not this result. The second projects the 520 vertices over the turn, not just the centre at rest. MEASURED: the Storage count from the usual camera cannot show the wheel at all. At the J4 stand the sweep fits. This is not yet a draw.

On the isolated room checkout use the normal production build with the same maps and textures. The still renderer has no night. Naming no part and naming the part off gave four identical pairs, so neither picture in such a pair shows the wheel. Play 276 and 277 instead set the state explicitly. For each TIER (quest, desktop), LIGHT (1, 0) and PRESENT (1, 0) capture one PNG. Name it TIER-light-on-wheel.png with the corresponding substitutions `off` for LIGHT 0 and `no-wheel` for PRESENT 0. Give the checker one directory per tier.

```sh
npm run still -- --take spot --eye 16.4,1.62,0.9 --aim 16.4,1.25,0.39 --fov 75 --torch LIGHT --frame 0 --tier TIER --w 1600 --h 900 --out FILENAME --things valve_wheel@J4=PRESENT
node tools/lib/valve-picture-check.mjs QUEST_DIRECTORY DESKTOP_DIRECTORY
```

MEASURED in 299pixels2: on Quest graphics the difference with the light off spans x=651–948 and y=307–557 inclusive. 27,381 changed samples, none in the middle disc of 373. With the light on, 33,934 change inside the same box. Neither pair differs outside it. Do not turn this into a measure of how easy it is to see. A pipe behind the upper rim is nearly the same colour. Outside variation on desktop is recorded separately. Picture 619: reduce the full Quest light-on view to 1280×720. Below it use (640,297) width 320 height 271 enlarged twice, present at left and absent at right, on then off. No brightening. This does not measure an opening angle, a hand or a night.

### Two different failures in the previous game

Run the tests from the lead checkout. Use the full path of a clean, built game in place of OLD, with its own production code, public assets and installed dependencies, never edited test sources. A tag is a fresh name under `out/work/tablet-warning-TAG`. Use one game at a time. The tested OLD was `1a6db87a8e90c578b1eee1aadd76c94ade2fe19a`, with the same game, map, configuration, build inputs, public assets and hand driver as `68c7803`. Its compiled entry SHA-256 was `cecf6ea9d0a38e6681c437cf61b779cc3478fa6dd8af5a100094ee073fc2d747`.

```sh
node tools/lib/valve-turn-check.mjs OLD control
node tools/lib/valve-free-live.mjs OLD TAG left control
node tools/lib/valve-before-check.mjs OLD TAG
```

- First command: the real session and input to makeFix on the two-grip substitute, scripted grip centres. At 3 or 5 body steps per picture, sweep the initial offsets within each batch. A fresh game per case, one initial rule interval for the broken pose to settle. MEASURED on 68c7803, 299control3: the uninterrupted still grip paid 0.5 s, rapid retakes paid 4 s, and twelve spaced stationary grips finished the six-second repair at all eight timings. The controller centres did not advance on that last route. An actual turn finished as well. The check passes only if it reproduces the bad control. It is not a pass for the game.
- Second and third commands: the opposite problem. The emulated left controller moved round the rim with no help from the right one. The right could point the flashlight away and back and switch it off and on. Both eyes received the ring and instruction. MEASURED in 299before: two 60° arcs with a two-second release between them, no movement of the spoke, no fixing sound event, zero work and 6.0 s still showing. The tablet still listed Storage. 74 sampled pictures, 148 eye submissions of the substitute, 69 rule observations from the fault, 15 lossless saved images. The independent reader rejected nine corrupted copies. No assertion about a physical controller.

Picture 620 uses `rest`, `await` and `bwait` from that report, not a re-enactment. First the 1280×640 pair as submitted. Then the same 320×270 cuts in each eye enlarged twice (left at 174,153 and right at 784,153 in the stereo picture). The two spoken-for hands in the old instruction are the reason the moving left glove alone cannot finish. That is not the stationary two-hand test.

### Replay just the moving hand and the two squeeze switches

Use the one-hand report TAG checked by `valve-before-check.mjs` above. Keep the old grip coordinates, including their radius, and the original number of body steps per observation. Align the beginning of the replay to the same step within a rule interval as `clear`. Do not start from the title, or feed the positions from the new mesh back into this comparison.

```sh
node tools/lib/valve-turn-check.mjs OLD control TAG motion
node tools/lib/valve-turn-check.mjs PAIR paired TAG motion
```

MEASURED in 299motionOld: 65 uninterrupted samples from `take0` to `finished`, starting after step 10 of 15. The twelve still squeezes, the first half turn, two seconds with the hand open, the second half turn and the final release reproduced every recorded grip change and wheel state. Fourteen releases, no work. On PAIR, require no new credit from the repeated stationary squeezes, a steady three seconds through the pause, one automatic release and six seconds of work at the end. Test both the room part and the substitute. This compares inputs to the hand code only. It does not reproduce the flashlight triggers, the raised tablet, or any rendered view; those require the separate live pages.

### Two controllers that do not turn

Use a different, unused TAG from the one-hand page. Keep this report for the replay on the isolated join (PAIR). The first two commands are a fresh emulated headset session and its independent readback. The last two use that same report at the hand input boundary in Node; they do not record a new browser session.

```sh
node tools/lib/valve-free-live.mjs OLD TAG left stationary
node tools/lib/valve-before-check.mjs OLD TAG stationary
node tools/lib/valve-turn-check.mjs OLD control TAG
node tools/lib/valve-turn-check.mjs PAIR paired TAG
```

1. Place the player at the job in a deliberately shortened setup: the first alarm at 2 seconds and all wakes postponed. Put the two emulated grips at nine and three o'clock. Align to the end of a group of 15 body steps. Do not change either controller transform. Press both grips, observe after 1, 14, 15 and 15 more steps, then release both and advance 15. Repeat to completion or the test limit. This is a particular input timing, not a claim about the minimum number of squeezes, a real headset, or being able to do it during a hunt.
2. MEASURED on the old two-hand build in 299grips: all eight groups have three paid quarter seconds. The first rules read sees the previous open grip. The read after the switches go up still credits the preceding intent. That timing is why these eight squeezes differ from the twelve in the other control. Zero angular travel in either hand, 120° of wheel motion, 24 loud fixing events. The last release completed the job at game time 11.0 s. The instruction cleared and the tablet had nine camera buttons and no job. 45 observations, 90 eye submissions, 43 rules reads from the fault, nine saved lossless pictures; eleven damaged records rejected.
3. Require the replay to reproduce the observed grip state, work, angle, takes, releases and completion at all 40 input samples on OLD first. MEASURED in 299replayOld: work after the releases was 0.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25 and 6 s. Preserve the original world positions (0.16 m radius), even though the replacement wheel is 0.146 m. The script uses those positions and grip switches, not a simulated rotation. On PAIR check both the room wheel and its substitute. Neither may obtain new work from retaking a stationary grip. A missed grip or missing wheel is not a cure.

Picture 621 uses `aligned`, `released6`, `final` and `checked` in that order. For the first three take 320×236 at (174,162) and (784,162) in each 1280×640 stereo image. For the tablet take 320×145 at (105,166) and (705,166). Enlarge each cut twice, no exposure change, left eye at left. The comparisons use the saved records and the original pictures; the captions sit outside the game.

### Did both eyes actually show the change?

After the game and frame checks above, use the two separate capture tags. Do not compare one camera path against the other, or measure a JPEG made for delivery.

```sh
node tools/lib/valve-picture-check.mjs --signal MOVING_TAG
node tools/lib/valve-picture-check.mjs --signal STILL_TAG
```

The reader checks the files and decoded RGB digests, dimensions, head and body positions, flashlight, room and hidden tablet, then the order and outcome of the job. For each eye separately, count a pixel only when red exceeds both other channels by at least 16 in **both** early frames and green exceeds both by at least 16 at that same position in the late frame. The reported box is in 640×640 eye coordinates, inclusive, from the top left. The later tablet read is a separate check, not a frame in the colour comparison.

MEASURED on the old wheel: `299before` (rest, open11, finished), zero changes on either side, J4 still listed. In `299grips` (aligned, released6, final), 6,489 left at (238,216)–(436,273) and 6,478 right at (203,216)–(401,273), J4 no longer listed. No green-qualified pixels in the two earlier frames of either run. The result is consistent with the wide warning strip visible in picture 621. It does not locate an individual material by ID, measure how easily a player can see the warning, or prove the smaller lamp on the separate room model. Inspect that lamp separately in the live paired views.

### What the separate wording check covers

```sh
node tools/lib/valve-words-check.mjs 6e6c9f33cb4943f5dc3695e7d78014415c551fe1
```

Night 169 is a separate two-file child of 68c7803. Read the unmodified body, input and time modules from each commit. Check every job and compare the steps, intents and events after accounting only for the new displayed instruction. MEASURED: 12 names and 3,202 body steps per version across seven routes. The proposed words are “Turn the wheel valve shut”, with the correct key prefix where needed. 3.0 s at the pause; cleared after the final rule; 24 loud fixing events on a complete job. This uses synthetic intents, not the player's key, hand or display. The map still describes the old two-handed version. Preserve all three controls before testing a join.

### One-hand acceptance checks

PAIR is a clean build with only the isolated Storage room entry, new instruction and the VR owner's corresponding hand change. Do not treat a successful control or a still picture as acceptance. Check the scripted routes and both input replays first, then use one new tag per live page, one at a time.

```sh
node tools/lib/valve-turn-check.mjs PAIR paired
node tools/lib/valve-free-live.mjs PAIR LEFT_TAG left
node tools/lib/valve-free-live.mjs PAIR RIGHT_TAG right
node tools/lib/valve-free-read.mjs PAIR LEFT_TAG RIGHT_TAG
node tools/lib/valve-picture-check.mjs --signal LEFT_TAG
node tools/lib/valve-picture-check.mjs --signal RIGHT_TAG
node tools/lib/valve-key-live.mjs PAIR KEY_TAG desktop
```

The scripted test covers the room body and the missing-part fallback at three picture schedules and every initial offset in each batch. It includes a stationary hold, several retake timings, loss of tracking or focus, a closed return, off-rim and occupied-hand controls, a pause and a timed complete turn. The emulated pages separately use the designated working hand and leave the other one on the flashlight. Check the actual mesh and both eye submissions, focus, timer, pause, tablet, sound events and final release. Look at the pictures too: projected bounds on their own do not prove that the words or a creature are readable. The keyboard page checks press, pause and completion using E. None of these staged pages is a full-night run.

### Switching to E and back at the Storage valve

Use the same three-owner checkout as above. Keep all report tags distinct and copy neither the joined room nor individual VR files into the ordinary game. A recording is local to a compiled revision, tree and script. Run one at a time from the lead checkout. A and B below mean the first trial and its direct comparison (the same tree except src/xr/fix.js). Use real paths instead of A and B. Supply the actual old grip and turn tags instead of GRIPS and TURN.

```sh
node tools/lib/valve-key-read.mjs A KEY_TAG
node tools/lib/valve-turn-check.mjs A paired GRIPS
node tools/lib/valve-turn-check.mjs A paired TURN motion
node tools/lib/valve-turn-check.mjs A paired --follow
node tools/lib/valve-turn-check.mjs A paired --mixed
node tools/lib/valve-handoff-live.mjs A FIRST_A left first
node tools/lib/valve-handoff-live.mjs A BETWEEN_A left between
node tools/lib/valve-handoff-read.mjs A FIRST_A BETWEEN_A
```

The keys-only run checks an actual down, up, down, up on E, a one-second pause at half work, the moving room mesh, the visible countdown, loud steps and the same red-to-green pixels across five pictures. For the old turn, distinguish holding for 45 more body steps with the hand still closed from opening immediately at three seconds. Compare the exact work at release to two seconds later. The held period is not a released pause.

The follower check follows the last drawn rim before and after a break. In the mixed check, try keyboard work first, an empty return and keyboard work between grips. With the fallback ring wait for its own drawing to settle with the hand open; check its path, including the one-second reading. Do not infer work from either mesh or from the attempted turn. Count the live rule events.

In the browser return test, stage one repair with the creatures asleep, leave the headset, use E on the same night, then re-enter the emulated headset. In the first route use E for 3.5 seconds without a previous squeeze. In the second, hold still for the initial half-second of credited work, release, then use E for three seconds. Both return with 2.5 seconds to go. Keep the working hand, aim, position and timed 5° movements identical. Inspect both submitted eyes at the grip, 30°, 60° and the end. Do not restore a fresh allowance or charge the keyboard time as wrist motion.

Repeat on B with new tags. The handoff reader exits 2 only on a fully recorded rejection, 1 for a missing or inconsistent record, 0 for both accepted. The failed live run may stop after saving the evidence; inspect it with the reader rather than treating that stop as a pass. For an A with the specific extra 60° and its corrected B, run:

```sh
node tools/lib/valve-handoff-compare.mjs A FIRST_A BETWEEN_A B FIRST_B BETWEEN_B
```

The comparison rechecks all four recordings, requires the first-route result to stay the same, and matches the key events, grip, hand positions and timing across both builds. A changed game decision about whether to count a turn is an output, not an input. These deliberate interruptions are neither a normal chase nor a measurement on a physical Quest.

For the Dec 18 trials the working hand is left on both keyboard routes. Use 300first and 300between on A, 300firstB and 300back on B. For the between route the first recorded grip returns at step 573 with half a second of hand credit and three seconds from E. The owed angle is the difference of the counted and independently credited shares, times the 120° travel. Compare the shares and paid work before rounding, not a displayed number of degrees. With 5° input samples, read the first credited movement, the 30° and 60° steps, the lamp and total loud steps. Do not require a failure to end in an unfinished repair: the rejected handoff can eventually finish after repeated movement.

Pictures 622–625: validate the recorded WebP bytes and decoded RGB before cropping. Use 1,280 wide, JPEG quality from config, no exposure changes. 622: 300liveL open11 uncropped, tablet and pause stereo crops from x 142 and 752 at y 134 (320 by 282), then x 174 and 784 at y 133 (320 by 265), enlarged twice. 623: 300liveR a3 uncropped, a11 and finished from x 174 and 784 at y 132 (320 by 270) enlarged twice. 624: 300desk held, pause, shut, each 1,280 by 550 from y 85. 625: 300between then 300back at take, thirty, sixty; each left eye x 174 y 131, 320 by 260 enlarged twice. Keep labels outside these views. Match the full decoded RGB of the sent copy with its original.

### Check the ordinary turns, separately from changing controls

Keep the first trial A and corrected trial B in separate clean compiled checkouts. The two games must differ in src/xr/fix.js alone. Use the six distinct recording tags from the left and right free-wheel runs and the desktop E runs. Check both per-build readers and the lamp in each eye first. Do not include the mixed run: correcting it is supposed to change the result.

```sh
node tools/lib/valve-parity-read.mjs A B LEFT_A LEFT_B RIGHT_A RIGHT_B KEY_A KEY_B
node tools/lib/valve-parity-read.mjs A B LEFT_A LEFT_B RIGHT_A RIGHT_B KEY_A KEY_B --steps
```

Keep both exits. The strict read includes the emulator display frame number. A held display frame can contain no game step. The second read reports the differences in this counter and compares the observations by the actual steps instead. It omits that counter alone, not a game step or a picture. Each read verifies the two source trees, compiled script stamps, loaded resources, report identities, full WebP bytes and decoded pixels. Exit 2 reports a difference; exit 1 is not a completed comparison. Keep the rejected first trial and its reports.

### Leave VR and try the visible button again

Use the compiled game under test and the compiled game before the change. Use two fresh tags. Every entry uses a trusted browser click at the measured button centre, never a call to the game’s enter method. For exits, use the test hook that ends the XR session. The emulator presents a canvas over the flat Leave button; a click there is not the test we want. Record and check the two session ends separately. Run each command separately even after exit 2.

```sh
node tools/lib/xr-return-click.mjs B NEW_BUTTON
node tools/lib/xr-return-click.mjs BEFORE OLD_BUTTON
node tools/lib/xr-return-read.mjs B NEW_BUTTON BEFORE OLD_BUTTON
```

At the title, enter, leave and enter again. Start with the right trigger, not a jump to a test position. Hold the night at an office step, leave VR and click the centre of Enter VR. Compare where the browser sent each press, release and click with the button location and the captured mouse. On a miss try an emulated Escape. Only if the mouse is still captured, release it through the browser API as a separate control and try the same button again. Verify the same seed, step, room and position at re-entry, then advance the night. The before and after reader compares the routes, destinations, locks and recorded state, and reports which pictures match. It can also read one checkout and tag alone.

Exit 2 means the first in-night return click failed, even if the later control worked. Exit 1 means an incomplete run or inconsistent evidence; inspect the reports individually. An API release is not a player action. Do not infer physical Escape behaviour or a Quest result from this test.

The regular xrtest explicitly releases pointer lock before its return click. Keep that test for the broader route, but a pass there cannot clear R439. On the original route (1a6db87, 301baseReturn) and the corrected valve route (a7a0032, 301return2), the first miss and the controlled recovery are both required evidence. The earlier incomplete 301return is a separate exit test: the emulator canvas covered the flat Leave button. Do not use that recording for the comparison.

### Reproduce the pictures from the corrected trial

Check the full WebP file and its decoded RGB against each recording before cropping. The recordings here are from a7a0032, not 1a6db87 and not a later hosted game. Keep exposure unchanged, labels outside the views, width 1,280 and the configured JPEG quality. Positions below are measured in source pixels, from the top left.

- 626: 301liveL on the left and 301liveR on the right. For each use the left eye at x 174, y 130, width 320, height 300, doubled. Rows a7 (beam off, 4.0 s left), b6 (beam back on after a pause, 1.8 s shown), finish (0° and the signal green). Two runs, not the two eyes of one headset.
- 627: 301liveL, Camera 1 in both rows. Enlarge 320 by 210 to four times, at 134,115 in tablet and 245,45 in checked. Show all nine camera buttons. The instruction across the feed at 5.5 s and the clear list after the repair are different moments, not a layout fix.
- 628: 301return2, title rows 150–639, miss full size, back rows 140–569 with both eyes. For the first two show the same 120 by 58 detail at 1160,576 doubled. Keep the mouse release by the test explicit. Compare events with 301baseReturn, not the appearance of the flat frames alone.

## Checking the whole VR path after the valve merge (lead 920)

Use the VR owner's `tools/xrtest.mjs` without changing its route. This tests actions in the compiled game, not an uninterrupted night by a player. The first night is extended to 36,000 seconds, with delayed wakes, the first fault at 2 seconds, a slower Statue, controlled steps and staged interactions. The separate dawn test is 12 seconds. The return click follows an explicit release of pointer lock. Keep R439, the Camera 1 overlap (R436) and the older two-hand J4 check separate.

### Produce the three reports

Run from the lead checkout. Set GAME to the absolute path of a clean test checkout at `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61`, with its locked packages, browser and own production build. A regular `npm run build` there includes the public files. For the already compiled 302 trial only, Vite had omitted the public directory. Serve those six resource directories from that checkout's public tree, not a different build. Verify served bytes before testing. Do not change, clean, reinstall or rebuild beneath a live test.

Use the single heavy slot. Run the following block **once per part**, in order, changing P from 1 to 2 to 3 and saving stdout and exit separately each time. Keep the shot directory and report together. Never replace a previous report, use a different clean checkout if needed.

```sh
P=1
case "$P" in 1) tag=302first ;; 2) tag=302second ;; 3) tag=302third ;; *) exit 1 ;; esac
test ! -e "$GAME/out/work/xrtest-part-$P-of-3.json" || exit 1
test ! -e "$GAME/out/work/$tag" || exit 1
mkdir -p "$GAME/out/work/$tag" || exit 1
npm --prefix "$GAME" run -s xrtest -- --part "$P" --of 3 --width 640 --height 320 --dist --shot "out/work/$tag/eye.png"
```

The owner exits 0 for PASS, 1 for FAIL or 2 for NOT JUDGED. Preserve a failed check even when the remaining checks cannot be judged. Part 1 covers the first night and short dawn. Part 2 measures the three catches and the moving mesh. Part 3 covers pacing and the headset probe. These are separate visits, not a continuous playthrough.

### Read an incomplete run without calling it a pass

```sh
node tools/lib/xr-parts-read.mjs "$GAME" --self-test
node tools/lib/xr-parts-read.mjs "$GAME" --prefix 1 "$LOG" 15392
# For later readings omit the byte count to use the last complete line.
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$GAME/out/work/xrtest-part-1-of-3.json"
# Once all three owner reports exist:
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$GAME"/out/work/xrtest-part-{1,2,3}-of-3.json
```

LOG is the original captured stdout. The byte count above includes the lead wrapper's opening line for 302first. Check the prefix hash before comparing an old reading; another run has different timing. Read the list directly from the tested revision. It has 84 distinct entries but 73 + 8 + 4 observations across the parts, because both night pages must independently have no page error. ON THE WAY is not an extra pass. A line that has not run yet is pending, not NOT JUDGED. Report mode checks the recorded game, seed, window, emulator, engine, named rows and verdicts. Its successful exit means consistent records, not a successful game. Look for missing parts and read each verdict.

### What can be seen from inside the hiding spot?

Use the original PNGs, not the JPEGs. Sharp 0.35.4 is for QA only (if needed, `npm install --no-save --package-lock=false sharp@0.35.4` in the lead root, never in the recorded game).

```sh
node tools/lib/xr-hide-stereo.mjs --self-test
node tools/lib/xr-hide-stereo.mjs "$GAME/out/work/302first" --frames-only
# After part 1 has a report, also compare with its independent left-eye readings:
node tools/lib/xr-hide-stereo.mjs "$GAME/out/work/302first" "$GAME/out/work/xrtest-part-1-of-3.json"
```

Read each eye separately. Compare hidden, hidden-turned and hidden-turned-back at 0°, 90° and 180°. Inspect the rear frame before identifying the nonblack pixels as the exit instruction. Compare those pixels with their counterparts at 90°. Do not count the light at the edge of the opening as text.

Compare the dark Statue at 3 and 6 m with the earlier entry frame, and for each distance compare light on with light off, Statue present in both. Count an absolute RGB-sum change greater than 9, exactly as in the owner's apart function. Also locate all 4 × 4 luminance changes greater than 12/255 versus entry, using all 16 grid offsets. Bounds are inclusive and local to the eye, not the number of changed pixels. The report reader checks two dark comparisons and the 3 m light comparison against the owner's left-eye counts and means. Exit 2 there means disagreement, not a failed player action. The entry view precedes intervening turns and leans and is **not** the owner's in-memory control.

For visibility use the separate `tools/xrhides.mjs` test: 800 × 800 per eye, same-step shown, omitted and repeat pictures, dark room and qualifying scene state. The 320 × 320 views here cannot replace it. Never infer that a player recognises a creature from the number of changed pixels.

### Reproduce pictures 629–631

Use the 640 × 320 stereo buffers, unchanged exposure, labels outside the views, width 1,280 and status JPG quality. Crop coordinates refer to the full source buffer, from its top left.

- 629: show eye-hands and eye-hands-closed doubled. Compare 128 × 92 at (76,180) in each left eye enlarged five times. Grip and trigger are different inputs.
- 630: show eye-tablet doubled, then 160 × 122 at (65,145) and (357,145) enlarged four times. Finish with eye-switch doubled. This is before the close press, not a view of the hand making contact.
- 631: at 3 m and then 6 m, show eye-hidden-statue-Nm-flashlight-off followed by eye-hidden-statue-Nm. Use the 640 × 216 band from (0,40), doubled. No added light. The four views are staged, not an approach.

## From a glass decoy to a narrow escape (lead 921)

Use the same compiled game and three-part path as lead 920. Do not launch another browser to run these checks. The lead checkout must match the tested game for runtime, config, data and the owner's test. Use Node from the lead root, the project's locked dependencies and the original log, report and stereo pictures. Everything in this section reads game code, never changes it. No audio is generated.

### Keep three kinds of evidence separate

1. The owner's compiled run is authoritative for what was tested in emulation. While it runs, read only a complete prefix as in lead 920. Once the report exists, set `ONE="$GAME/out/work/xrtest-part-1-of-3.json"` and run the following. An exit of zero means the observations are consistent, not that a failed throw passed.
2. Body replays use the original velocities with different release reference points. They are not new recordings. Compare the observed landing to both predictions. The owner tests a strict miss under 15 cm from an unobstructed flight starting at the hand. The body can start at the object's foot instead. Preserve the original verdict. A stationary horizontal coordinate is not evidence of floor contact.
3. Independent controller checks run the live rules, body, inputs and hand logic with synthetic poses, no rendered view. No travel is inferred from a staged picture. Do not use the synthetic checks as a replacement for a headset, controls in a real browser, or a full-night result.

```sh
node tools/lib/xr-release-read.mjs --self-test
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$ONE"
node tools/lib/xr-release-read.mjs "$GAME" "$ONE"
node tools/lib/xr-door-read.mjs "$GAME" "$ONE"
```

### Run the independent controls without waiting for the report

```sh
node tools/lib/xr-door-read.mjs --controls
node tools/lib/xr-restart-light.mjs
for mode in hands decoy reuse exit cover window escape; do
  node tools/lib/xr-release-read.mjs "--$mode" || exit 1
done
```

- Door: compare deliberate placements in a stopped world with one fresh step, then walk from the office to the Lobby bell, ring it, walk through D1 and back. Check the focus text every step, not just the eight stops around the door.
- Hands: nine named objects, both glove assignments, three releases each. Use the copy height from the asset record. Check for a wall at every horizontal step, truncate horizontal motion on contact, integrate gravity through the floor crossing. Separate clear swings from obstructed ones. These pickups start at test positions. The N3 continuous walk below does not.
- Decoy: seed 1, same stick walk and pickup, hold vs open at 32 s. Check for exactly one landing on release and none on hold. Compare the Listener's movement and whether it targets the player. The reuse mode deliberately crosses reused bodies and reused rules. The restart check separately plays stationary office sessions to actual catches on two seeds; compare the initial light and hand, first rules input, subsequent inputs and every post-step torch view. This is not a page restart.
- Exit vs cover: leave D1 at 33 or 35.5 s. Travel 2 m south and 4.4 m east to H8 by sneak, walk or run. Release or retain the jar. Match the arrival hash for each pair before comparing no handle action with reaching, squeezing and pulling. With the jar retained, the trigger operates the handle. Count cue requests, not audible sounds.
- Window: only the early sprint after throwing. Delay the whole head-and-hand motion 0–60 body steps after arrival. Group identical adjacent outcomes, not assumed ranges. Repeat every group boundary with the same motion but no squeeze. Compare hearing against the node distance before the Listener moves, and contact against the rules distance after movement. Do not substitute the distance in a picture for either.
- Escape: same early sprint, no delay on entry. Start reaching for the inner handle at 37, 40, 44, 48 or 52 body seconds. Push, then stand still or go four metres west at sneak or run speed. Within each trio, verify matching history through the reach start and the same first free step. End on capture or at 3,600 body steps (last rules time 59.75 s). No assumption of a safe interval between samples.

### Reproduce pictures 632–634

Use the original 640 × 320 stereo PNGs, status JPG quality 88, 4:4:4, no exposure adjustment. Crop from the upper left. Stack rows in order with labels on separate bands. Preserve both eyes except in the named details.

- 632: eye-hidden, eye-hidden-turned and eye-hidden-look-point, each the 640 × 272 band at (0,40) doubled. These are the spray booth facing forward, a quarter turn, then a different hiding place under the van.
- 633: eye-holding and eye-fixing doubled. Then take 128 × 92 at (121,137) and (105,193) respectively, each enlarged five times and placed side by side. The second picture precedes the button press.
- 634: eye-door-D11-before, eye-door-D6-before, eye-door-D1-before. Double the 640 × 288 band at (0,16). The previous bell prompt is on Camera 3 in the staged D1 frame. The room at the doorway and the one on the tablet are different.

## Turning and stopping the Statue (lead 922)

Keep three things separate: a picture from the compiled VR run, a projection without a room, and an unmodified simulation with an animated stand-in. The latter two read the game directly and do not launch a browser. For every command use the lead root with the locked dependencies. GAME denotes the tested 8ecbec4 checkout from lead 920. Do not change it under a running job. See kit/mail/lead-922-statue-light.md for the observations and open issues.

### Complete the first part, even if a line fails

Keep the original exit and report. The check compares the recorded throw with a prediction from the controller, not from the bottom of the held object. The second prediction helps diagnose the miss. It does not replace the first. Check the vertical coordinate, airborne flag and drawn state of each object separately from its horizontal travel. For the catch use the three measured head poses in the report. The saved picture has its own step and is not one of those three readings.

```sh
ONE="$GAME/out/work/xrtest-part-1-of-3.json"
EYES="$GAME/out/work/302first"
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$ONE"
node tools/lib/xr-hide-stereo.mjs "$EYES" "$ONE"
node tools/lib/xr-release-read.mjs "$GAME" "$ONE"
node tools/lib/xr-door-read.mjs "$GAME" "$ONE"
node tools/lib/xr-edge-read.mjs --self-test
node tools/lib/xr-edge-read.mjs "$GAME" "$EYES" "$ONE"
node tools/lib/xr-edge-read.mjs --field
node tools/lib/xr-edge-pair.mjs --self-test
node tools/lib/xr-edge-live.mjs "$GAME" --plan
```

The border reader requires the snap, dark-edge and settings shots in that order. Before the final report exists only, replace its final argument with `--frames-only`. For each eye measure the first and last nonblack pixel across row 160 of the 320-pixel image, then compare the median centre across the middle quarter of the rows. A centre is halfway between the outside pixel edges. Test four possible origins, using the effective radius from the actual mesh. A dark scene can itself have black pixels. No character is needed for this measurement.

Field mode moves the virtual sticks. It checks the off setting, dead zone, sneak, walk, run, smooth turn, snap alone and snap while running. It measures the annulus and validates every index in its strips. In each square simulated eye, project the moving vertices of the stand-ins at 3 m and 6 m. Compare the analytic coordinates with Three's projection and the bounds with the option off. To call a rectangle opaque, the entire rectangle must be inside the eye, fully behind the solid part of the border, with the border at full opacity. Report partial or uncertain coverage separately. This is not a framebuffer test.

### Compare actual frames with and without the optional border

The plan above verifies the checkout, timing, controller turn and Great Hall lane only. Run the following **later**, in the single rendering slot after the owner's three visits. Use the accepted checkout's own unmodified bundle, a fresh tag and a new output directory. Do not start a live run over an earlier one. The archived test bundle is pinned by SHA-256. The local harness reads the public files from the same checkout.

```sh
TAG=hall-match
test ! -e "out/work/edge-$TAG" || exit 1
node tools/lib/xr-edge-live.mjs "$GAME" "$TAG" 320 --align-title
node tools/lib/xr-edge-pair.mjs "out/work/edge-$TAG"
```

Use 800 and another fresh tag for the higher resolution check. These visits stage a stand-in and the guard on a clear line in the Great Hall, not an encounter in a natural night. First test straight ahead. Then hold the leftward turn for 28 body steps at 90°/s. At zero drawing interpolation the requested yaw is 42° and the displayed yaw 40.5°. Record both. For each setting take three pictures without advancing: shown, geometry omitted with lights retained, shown again. Compare state, two GL readings and decoded RGB. Never infer an invisible character if the ordinary view contains no signal. A finding of full loss requires every changed control position to be black in the two masked-border views, no other difference with the option on, a matching nonempty centre and exact restored frames. The reader reports each eye's result; successful file validation alone means no visibility verdict.

### Check the waking figure and the skylight without a renderer

```sh
node tools/lib/statue-moon-read.mjs "$GAME"
node tools/lib/statue-moon-read.mjs "$GAME" --require-still
```

The first command prints measurements. The second prints the same measurements but exits 1 for any stillness finding. Both validate inputs, the room mesh, controls and matching pre-input histories. An assertion before a complete report is a harness stop, not a recorded failure of stillness.

- Walk from the desk through D20 on seeds 5, 8 and 9. Do not force the wake or override the rules. On one route face the plinth after five metres. Compare no flashlight, light from 48 s, and light from 53 s. On the other route face the room switch and compare no press with one press of E at 47 s. Turn back on both.
- Check root travel and joint rotation independently. Use the actual effective switch, beam test and lit state, not just the button. At each moving beam step trace from the camera-offset light to the stand-in toward the head, check the cone core, and veto the route if the static court or a placed bound intervenes.
- From the skinned vertex farthest toward the moon require glass, then sky, nothing else, plus no intersection with any of the placed bounds. Use a solid roof and a clear pane as controls. Sample the same walk at the six rule endpoints and all intervening body steps. Record the first and last blocked sample. Count a moving interval only when both consecutive endpoints are clear, both nodes marked moonlit, and neither beam nor room light is active. Count intervals, not claims of continuous or rendered illumination.

### Read the normal-speed catches without mixing nights

Use the owner's part 2 launch from lead 920. The partial log reader expects the run heading on line one to include "XRTEST part 2 of 3" and the checkout's short commit. Do not use the old unsplit out/xrtest.json, or the slowed catch from the first visit. Call the prefix reader only after an R79 pass is printed; BYTES ends after a newline. On completion read the untouched report even if the route failed.

```sh
node tools/lib/xr-catch-read.mjs --self-test
node tools/lib/xr-parts-read.mjs "$GAME" --prefix 2 "$LOG" "$BYTES"
node tools/lib/xr-catch-read.mjs "$GAME" --prefix "$LOG" "$BYTES"
TWO="$GAME/out/work/xrtest-part-2-of-3.json"
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$ONE" "$TWO"
node tools/lib/xr-catch-read.mjs "$GAME" --report "$TWO"
node tools/lib/xr-catch-read.mjs "$GAME" --report "$TWO" --pictures
```

Do not confuse the end of the approach, the comparison shot and the first sample with the light on. Compare the same step in the same eye only. A cell is 4 × 4 pixels. A is the set of cells changing by more than eight luminance levels when the figure is left out. B is the subset of head proxy rays where leaving out the light dims the cell by more than eight. With N cells in one eye, at least max(0, |A| + |B| − N) meet both tests. The exact intersection is not saved. For a rounded percentage use the smallest and largest integer counts that print that value. Do not add the percentages directly: B's denominator is the number of head rays, not N.

The log has no onset timing. In a complete report the centre-line angles and clearance are read every step; the head proxy and brightness comparisons are every fourth step. Report the first **sample** with each signal, not an onset on some unobserved step. The head proxy need not be the foremost surface. Neither the ray alone nor the bound proves a face is recognisable. Keep the owner's verdict, the three different catches, and the limits of emulation.

With `--pictures`, keep the screenshots under the tested root in `out/work/302second`. Check the saved tag, phase, step and dimensions against each comparison. Use the PNG bytes, not a resaved picture. In each 320 × 320 eye take the central 80 × 80 pixels starting at (120,120). Count pixels exactly at 255 in any channel and in all three. Compute the owner's 4 × 4 square means (0.2126 red + 0.7152 green + 0.0722 blue, on the delivered 0–255 scale). Compare neighbours sharing a side within each 20 × 20 grid, 760 pairs, without crossing eyes. Report the largest absolute difference and how often that exceeds eight. This compares neighbouring areas in one picture, **not** the differences between two pictures used for R79. It finds a smooth centre, not the cause, and gives no verdict on which parts someone can recognise.

### Reproduce pictures 635–637

Use the first part's original 640 × 320 stereo PNGs, no exposure correction, status JPG quality 88 and 4:4:4 colour. Coordinates start at the upper left. Put captions and measurements outside the game view. Double each full stereo image or band unless specified otherwise.

- 635: eye-snap-row, eye-comfort-rows, then the two 160 × 56 left-eye details at (83,114), side by side at four times size. These are settings views; the actual angles come from the turn measurements.
- 636: eye-edge-on. On separate bars under each view mark the nonblack span of row 160 from the original pixels, the middle of the eye and the middle of the span. Do not draw over the eyes.
- 637: eye-catch in full, the 640 × 192 title band of eye-ended at (0,95), then the 640 × 224 dawn band of eye-dawn at (0,45). Quote the outcome from the owner report. The black frame was measured between catch and title; the last image is from another, shortened night.

### Reproduce picture 638

Use part 2 only. Match the report's catchFills entries, shotAt and pictures to 302second/eye-catch-{statue,lamp,listener}.png, in that order. On this visit the saved steps are 53, 28 and 28. Confirm the reported catcher, the same step in all three draws, visible stand-in, successful omission and zero black fade. The upper label of each row gives 100 times atLungeEnd.left and .right, rounded to one decimal place. These are the grid shares changed by omitting the figure, not the percentages of a recognisable face.

Use ImageMagick on each original 640 × 320 stereo pair, resize to 1280 × 640 with no crop or change of exposure. Prepend a 1280 × 60 strip of #0e1a23. Label the stand-in in DejaVu Sans Bold at 36, left aligned in #f6f5ef. Set “Changed without it:   L …    R …” in DejaVu Sans at 32, right aligned in #a7dcdb. Vertically centre both, with 28 px side margins. Append the three rows down the page. Strip metadata, JPEG quality 88, sampling 4:4:4. Inspect the 1280 × 2100 result, all three 700-row bands and a 430-wide copy. The measurements come from original PNGs and the report, never from the JPG.

## The third VR visit and the optional border (lead 923)

Use the same locked lead checkout and compiled GAME as lead 920. Keep three different tests separate: the owner's short diagnostic, the waiting board for the full diagnostic, and the staged views of the Great Hall. None measures comfort or speed on a real headset. Nothing here modifies the game, the test route or its thresholds.

### Preserve the verdict of each part

Read the owner reports only after each visit has ended and the single slot is free. Keep the original reports together with the matching shot folders.

```sh
ONE="$GAME/out/work/xrtest-part-1-of-3.json"
TWO="$GAME/out/work/xrtest-part-2-of-3.json"
THREE="$GAME/out/work/xrtest-part-3-of-3.json"
node tools/lib/xr-parts-read.mjs "$GAME" --reports "$ONE" "$TWO" "$THREE"
node tools/lib/xr-probe-read.mjs "$GAME" "$THREE" --self-test
node tools/lib/xr-probe-read.mjs "$GAME" "$THREE"
```

Count the independent page-error checks in both visits as two observations but only one distinct line. The transit checks used to reach the next test do not earn credit. A reader exit of zero means a consistent record, not a pass for the night. The N3 throw in part 1 is still a failure.

The third reader checks the requests before and after synthetic slow frames against the configured window, not a wall clock. Compare the requested share with the reported dimensions of both eyes. Reconstruct the short route twice, by picture, from the configured poses including the left camera offset. Check that the two laps match, the first cut is not confused with the initial blackout, all changes are under black, the camera stays put on both boards and the run from the desktop tier still uses the Quest tier in VR. Read the diagnostic glide separately. Only the short Quest visit has the per-picture left-eye brightness sample. Never infer the other eye from it.

The two files in 302third end in .png because of the shot argument, but the owner's probe explicitly asks for JPEG. Check the bytes, dimensions and independent eyes. They show the boards, not the cut frames. The full test's start board is not a completed performance run. The self-test damages only in-memory copies: dropped sample, exposed cut, bad pose, bright blackout, reversed readings, missing pace tick.

### Use paired eyes instead of comparing two unsynchronised launches

The first attempt, hall-a, is retained as a failed control. Without `--align-title`, the night can start at step zero on both visits yet the page already has a different number of elapsed steps. Five pixels differed in the first facing control. Do not allow a few pixels of slack. For the matched run in lead 922 above, the harness holds the display callback timestamp only on the title, presses Enter once, requires page step zero, and restores the original callback before entering VR. It does not change the game clock or the XR draw. The fresh 320-pixel tag is hall-match. Run the larger study once, separately, in the single heavy slot, with a new tag.

```sh
LOW=out/work/edge-hall-match
HIGH=out/work/edge-hall-large
test ! -e "$HIGH" || exit 1
node tools/lib/xr-edge-live.mjs "$GAME" hall-large 800 --align-title --pack-rgb
node tools/lib/xr-edge-pair.mjs "$HIGH"
node tools/lib/xr-edge-footprint.mjs --self-test
node tools/lib/xr-edge-footprint.mjs "$LOW" "$HIGH"
```

Each study has two visits, three stand-ins, two poses and three pictures per pose. Save each triplet before continuing. With `--pack-rgb` the first image for the front, unmasked turn and dark turn is a PNG. Later frames can use an earlier decoded image plus a deflated bytewise XOR. The data are lossless for RGB, not a promise to reconstruct a discarded PNG container. The reader requires an already verified parent, the compressed-file hash, exact length, decoded RGB hash and separate bottom-up GL readings for each eye. It never substitutes a JPEG.

The footprint reader also checks the individual triplet records against the final study, increasing capture numbers within each triplet, and equal poses, state, mask counts and held steps across the two sizes. Do not compare raw pixel coordinates across different sizes. Use the existing figure comparison independently in each eye. Because the exact repeat is of the shown figure, reverse the comparison and invert only the sign count. Report the grid at (0,0) and the other 15 offsets separately. The original counts 4 × 4 squares with a difference in mean brightness strictly above 12 of 255. Its contrast check takes at least 12 such squares with their mean difference rounded to one decimal at least 16. No part of this is proof of recognition.

For the proposed centred aperture, move only the mathematical centre of the same ring to the middle of each square view. Test every changed pixel from the unmasked control. Allow half a pixel diagonal on both sides of the opaque band to enclose the entire square. A missing control cannot produce a positive result. Report contact with the frame edge separately: an on-screen signal is not a claim that a whole model fits inside the frame. Only the existing border was actually rendered.

For an independent count (305otherDecoder), read each study in visit, case and capture order. Decode PNG bytes with `magick png:- -alpha off -depth 8 rgb:-` instead of Sharp. Check SHA-256 of the stored file. For a delta, inflate the raw deflate stream to exactly `6 × eyePixels²` bytes and XOR against the earlier RGB identified by `delta.from`. Require the SHA-256 of every RGB result to match `frame.rgb`. For a pixel at byte index k, compare the three bytes as a 24-bit integer. The right eye begins where `k % (6 × eyePixels)` reaches `3 × eyePixels`. Check both repeats and the facing controls for exact equality. In the turn count changed pixels by eye before applying the border, then check their coordinates in both images with the border. Report any remaining difference anywhere in the turned eye. Require lit pixels elsewhere so a fully black frame cannot count as selective loss.

### Check the turn and the next visit as two separate failures

Use the same aligned studies. The signal check fails even if a figure disappears in just one turned eye. It needs a positive reference in that eye. A single remaining pixel avoids a total loss but is not a visibility pass. A missing reference or a broken repeat is an invalid comparison, not a disappeared figure.

```sh
node tools/lib/xr-edge-settings.mjs
node tools/lib/xr-edge-footprint.mjs --require-signal "$LOW" "$HIGH"
node tools/lib/xr-edge-settings.mjs --require-truthful-save
```

Run the last two commands independently and retain each exit code. Exit 2 reports a failed condition with the same JSON as the ordinary read. On 8ecbec4 the first strict check fails on the optional border (R442) and the second on the text after a refused write (R445). Neither counts toward the owner's XR test. Do not treat exit 2 as a broken recording or silently replace it with zero.

For the settings test, start a new process per visit. Carry forward only the simulated settings value. Use the game's input reader, standing title board and moving border, with synthetic controllers, a canvas that records text instead of drawing it, and an in-memory store. Use Y when the flashlight is in the right hand, B when it is in the left. Press down on the left stick three times, returning to neutral between presses. Row four is “Darkened edge while a stick moves the view”. Push left for off or right for on. Close the board with the same button. Check the moving and resting opacity separately.

Compare a new visit with no settings, an ordinary on/off round trip, `?xredge=0` after saving on and `?xredge=1` after saving off. Finally allow the old on value to be read but refuse the attempt to save off. Compare the value used now, the words sent to the board and the value on a clean return. This is not a browser storage, text legibility or headset test.

### Reproduce pictures 639–641

For the original run use the 800-pixel study, not the smaller control or hall-a. Keep the original 302third boards and part 3 report. The plate tool pins those inputs, so a later run with different timing data must be labelled and checked separately. Run from the lead root with Sharp from the project lock, ImageMagick 7 and DejaVu Sans. Use an empty destination name.

```sh
node tools/lib/xr-edge-plates.mjs "$HIGH" "$GAME" out/work/proof215-a
```

- 639: both 800 × 800 eyes in full, Statue, held turn at step 48. Default above, optional border below.
- 640: the three left-eye rows in game order. Crop 352 × 352 at (224,234) before the turn, then at (448,234) during the turn in each setting. Enlarge each crop to 528 × 528. No caption over the frame.
- 641: the normal waiting board and the separate short Quest result, both eyes doubled. Do not quote the emulated printout as a headset frame rate.

Read each full JPEG, its complete vertical bands of up to 700 rows at native width and a 430-wide phone check. Require the concatenated decoded bands to match the complete decoded picture. Copy the reviewed JPGs to deliver and a separate send folder without overwriting anything. Compare decoded RGB again after sending. No relighting, retouching or dark-level change.

## Does light stop the Statue? (lead 924)

Reproduce QA 13 on the accepted game, not on a staged chase. See kit/mail/lead-924-light-on-stone.md for the results and the limits of this test. Use the lead 920 GAME checkout and the lead 922 prerequisites. Run in one slot, from the lead root. These are separate visits to the compiled page with seed 8. Use new tags for a repeat. Do not rerun the VR visits.

```sh
# With GAME already set, do the plan check first. It launches no browser.
node tools/lib/statue-light-live.mjs "$GAME" beam-b beam quest --plan
node tools/lib/statue-light-live.mjs "$GAME" beam-b beam quest
node tools/lib/statue-light-live.mjs "$GAME" room-a room quest
node tools/lib/statue-light-live.mjs "$GAME" moon-a moon quest
node tools/lib/statue-light-live.mjs "$GAME" return-a beam quest --return
```

The recorder pins the game commit, tree and compiled JS, checks the response bytes, and takes public assets only from that checkout. The page uses Chromium and the Quest graphics setting, **not** an emulated or physical headset. Inspect the WebGL canvas, not a CSS overlay. Verify the direct path at 1280 × 720. The pixel test does not qualify the desktop postprocessing path. Disable sound for the capture. No change to light level, rules, pursuit speed, wake timing, model or room.

### Follow the same route, then isolate a source on the figure

1. Draw the two ready title frames, confirm keyboard start is available at step zero and press Enter. Supply the ordinary movement, look, use and flashlight intents through the game's source hook. Start at the Security office desk and cross D20 exactly once. Do not set the guard's position or move a creature. Keep all body and rules steps. Advance the display callback by at most 58 body steps between requested draws. The smaller drawing buffer on the approach ends 15 steps before the first sample.
2. For the beam and skylight routes walk five metres, face the Statue and stay still. For the room-light route turn up the wall, reach the court switch, request use at 47 s while the prompt says “E: light on” and face the Statue at 48 s. The lamp event is at 47.25 s. Never enable the flashlight on the room or moon route. The beam route shines from 48 s, goes dark at 56 s and shines again at 56.5 s.
3. At each requested step draw at interpolation 0.5. Allow the normal bind, then draw the original, the same pose without the selected light on the Statue alone, and the restored pose. Only zero the matching light colour in the Statue material's uniforms for that draw. Keep the room, other lights, shadows, bones, observer and simulation fixed. Check the actual shader values, not just the scene objects. Restore immediately after the draw. Reject a skipped draw, changed pose, changed other light, GL error or a restore that differs by even one RGB byte.
4. Save a study.json and content-addressed lossless RGB data per visit. Each .rgbz holds a raw deflate stream. The first original is RGB. XOR later originals with that first original to recover their RGB. XOR removal and restore data with their own original. Verify the compressed, base and reconstructed SHA-256 values. Require matching original and restored PNG hashes as well. The archived data reconstruct RGB, not PNG containers.

### Read the evidence without a browser

```sh
# bash, same directory and input checkout
d=(out/work/light-{beam-b,room-a,moon-a,return-a})
node tools/lib/statue-light-check.mjs "${d[@]}" --negatives
node tools/lib/statue-light-check.mjs "${d[@]}" --negatives --require-still
```

Keep the output and exit code of each command. The normal read validates the capture and **does not** mean the game passed. The strict read returns the same JSON with exit 2 when at least one neighbouring pair moves under light. With no such finding, missing controls or an unverified sample give exit 3. Inspect each visit's incomplete flag even on exit 2. An assertion failure is an invalid test, not a failed game check. The damaged copies in the negative tests never replace the originals.

- Replay every input independently in Node. Match recorded poses to the displayed positions, not just navigation nodes. Count translation, turning and movement of any joint. Opposite signs of one rotation quaternion are not a turn. Report long gaps separately. Two lit endpoints across a gap are not evidence for every step in between.
- Require the same frame hashes at both shared steps of the two beam visits, 3391 and 3406. The return visit checks each body step from the visible return of the light at 3391 through 3407. Distinguish the player's torch, the beam test last read by the rules, and the Statue's freeze flag.
- Reconstruct all eight projected parts. Pad each by two pixels. Keep head-only, receiving-body-only and overlap counts separate. A difference outside all the bounds invalidates this direct-path comparison. The head does not receive shadows. Never rely on its brightness alone.
- For the moon also check the highest vertex toward the source against the court and the twelve placed bounds. A blocked crown is not a blocked body. Seek a separate 3 × 3 patch outside the head with a positive channel response on every pixel. Check that its centre is on a shadow-receiving piece, the corners are on the same piece, the centre is in clear sight, and the line from that point toward the moon crosses only glass then sky, without a self-hit. A blue floor of light, a marked node or a clear ray without a measured response is insufficient. These are existence tests, not estimates of coverage or human recognition.
- Read `surface` next to `spans`. A screen position is counted as gained if the removal changed no RGB byte there in the first pose and dimmed a channel by at least eight levels in the second. Lost is the reverse. Shared is strong at both. Each difference is computed within a pose, not between two pictures of moving scenery. Exclude both padded head boxes. Keep small positives in the raw counts. These categories do not sum to the total response. Even zero gained and lost does not clear moving joints.

### Make the four review pictures

Use the same four directories as the check, with Sharp, ImageMagick 7 and DejaVu Sans installed. No new game launch. The destination must not exist. The numbers belong to this report. Do not resend them or overwrite a delivered file on a replay.

```sh
node tools/lib/statue-light-plates.mjs "${d[@]}" out/work/proof216-a
```

The plates use the full canvas and a fixed 210 × 336 region enlarged by nearest neighbour to 420 × 672. Left and centre are the unmodified first and second poses. Right is the centre with only the specified source removed from the figure. The room-light wide shot is the later pose because of the cast in front of the plinth. Other wide shots use the earlier pose. Pairs: 3001/3061, 3001/3061, 3300/3360 and 3391/3406. Read the measured crop rectangles, pose deltas, input hashes and JPEG hashes from record.json. There is no exposure correction.

For an owner retest preserve the original checkouts and output. A new game requires its own reviewed identity pins in the live and offline readers. Do not relax an input check merely to let an old recording pass on new rules. Compare the same route and times as well as the first and last genuinely lit poses if timing changes. The plates illustrate these failures, not a general pass condition for a later build.

## When the Listener hears the guard (lead 925)

QA 14 on the accepted 8ecbec4 game. See kit/mail/lead-925-listener-memory.md for the findings. From the lead root, use the locked dependencies and data for that same game. For the live visits use the clean, already compiled GAME checkout described in lead 920. The reader pins its commit, tree, version of three.js and the actual JS response. Use one heavy slot at a time, check space, keep the original studies and use new tags for any repeat. No need to repeat the VR, Statue or film runs.

### Run the controls without a browser

```sh
node tools/lib/listener-controls.mjs
```

This uses the normal game session, not a forced outcome. Move the body from the Security office at the configured pace with a precomputed sequence of ordinary movement, look, flashlight and action inputs. No placement, jump in the clock, scripted fault, earlier wake or adjusted speed. The eight groups of cases have distinct (seed, input) pairs. Compare the last line with the matrix digest in the job 307 record. The counts include early stops on a catch.

- Rebuild each body position, pace batch, entry timer, guard graph link and fault modifier. Use integer centimetres on the graph and retain the fractional partial link. Compare the hearing path **before** the creature's movement with the allowed range, rank the eligible events, and check the selected event against the recorded memory afterwards. A noise somewhere, a noise made by the guard and a personal noise selected by the Listener need not be the same.
- Use both path and direct distance **after** movement for contact in the open. Check cover state and the remembered hiding place when inside. Compare eligibility, catch, scream and impact messages. The controls include distractions, bumps, a throw, masking, water, a very short sneak and a late press while entering. Age and distance have different units, even where both limits happen to read 2.5.

### Record only if new evidence is needed

Use Bash. The plan option checks the route and identity without opening a page. Each live command needs a new directory and its own time and space allowance. The historical tags are spare-b, edge-a, inside-a, h8-early and h8-late. For a repeat choose a fresh prefix starting with a lower-case letter. Do not overwrite those folders.

```sh
: "${GAME:?Set GAME to the accepted compiled checkout first}"
prefix=repeat925
keys=(0 1 16 early late)
tags=(spare edge inside early late)
d=()
for i in "${!keys[@]}"; do
  tag="$prefix-${tags[i]}"
  d+=("out/work/listener-$tag")
  node tools/lib/listener-live.mjs "$GAME" "$tag" "${keys[i]}" --plan || exit 1
done
for i in "${!keys[@]}"; do
  node tools/lib/listener-live.mjs "$GAME" "$prefix-${tags[i]}" "${keys[i]}" || exit 1
done
```

These are flat Quest-graphics Chromium visits with no sound. Verify the ready title, Enter, seed 1 and the rendered bundle. The server uses only the selected checkout and its tracked public assets. The approach and run-out may draw smaller; each saved view is 1280 × 720. The first three use canvas RGB. H8 uses the full browser page including the slit and prompts. Verify that reading the page did not advance the clock. Do not use these runs for frame rate or headset claims.

### Replay the archived visits without rendering

For the original studies use the array here. For new ones retain the array from the recording commands instead. All five folders must remain in the stated order.

```sh
d=(out/work/listener-{spare-b,edge-a,inside-a,h8-early,h8-late})
node tools/lib/listener-replay.mjs "${d[@]}" --negatives
node tools/lib/listener-cadence.mjs "${d[@]}"
# Additional test of the nominal onset interpretation. On 8ecbec4 this exits 2.
node tools/lib/listener-cadence.mjs "${d[@]}" --require-onset
```

The first completed recording failed its original string comparison. The original zero-offset study alone has a pinned digest permitting its stored false flag. The reader checks the known top-level key order difference, regenerates inputs, compares every value after rounding numbers to seven decimal places, preserves array order and rejects an unexpected field or flag. It rechecks both trace hashes, lossless RGB storage, poses, prompts, cover, results and title transitions. The negative controls act on copies only. No fresh recording is allowed to use that exception.

The cadence reader uses the stock PLAY dispatch table and logs requested shots instead of playing them. Check the reported movement time, selected event time and nominal onset separately. The three-metre sweep and both H8 visits are followed by six mixed-pace cases. Assert paired input, movement, rule and cue equality after sprint start. Compare each onset with the independently calculated step phase. The normal run reports discrepancies. The strict run returns 2 when a caught case exceeds memory since the last nominal onset. An assertion failure is not a valid strict result. No headset audio has been measured.

### Reconstruct pictures 646–649

Use Sharp, ImageMagick 7 and DejaVu Sans. The last argument must be a fresh folder. These numbers are reserved for this status. Keep reproductions local, not as new exports.

```sh
node tools/lib/listener-plates.mjs "${d[@]}" out/work/proof217-replay
```

The captions surround complete frames without brightening. 646 is offset 0 at display steps 3421 and 3465. 647 compares 0 and 1 at 3481. 648 is early H8 at 3405 and 3480. 649 is early H8 at 3526 and late H8 at 3541: the first shows the hide, the second the lunge, not simultaneous pictures. Read the selection, raw RGB and study digests from record.json. Only the last two plates include page overlays. Preserve the 60 Hz display, 4 Hz rules, simulated motion, and sound clocks separately.

## Nine consecutive catches (lead 926)

QA 15, rough game. See [lead 926](kit/mail/lead-926-catch-sequence.md) for the result, framing and R447. The tools freeze the **test baseline**, not the game. Run at the lead root with the locked dependencies, the ordinary map, original approved manifest and the same game inputs as [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Check the manifest before starting. Run one job at a time with free-space monitoring. On the lead machine use the existing slot guard for each command.

### Check the routes without drawing

```sh
node tools/lib/catch-routes.mjs
node tools/lib/catch-poses.mjs
```

- Match the nine C-frame digests to the approved manifest. Resolve the planned scream takes, actual keys and any kept samples separately. Use `openNight` to choose a route according to the first wake; do not set the wake order. Walk from the office using `listener-walk.mjs`. For the Statue face the plinth and turn off the light a second before it can act. Keep the light for the Lamplighter. Run away from the Listener through the open lane in Storage. Stop on the real loss, not on a timer.
- Log the body inputs at 60 Hz and each 4 Hz rules batch through the loss. Check the start and end points, movement limit, seed, responsible creature, catch, scream and hit messages. Run those last two messages in order through the stock `PLAY` handlers with a logging sink and nominal time zero. No AudioContext, sample creation or audibility claim.
- Rebuild the rigs on those inputs. Integrate each of the five dark intervals for the Statue separately. For all three species, calculate the lunge halfway through each of the 84 steps before the cut. Hash the local transforms of the entire attacking rig, head path and mouth relative to the head; include the rest transform in the jaw comparison. Compare matched approaches, not unrelated world positions.

### Record only if the original archive is unavailable

Use the clean, separately compiled GAME checkout from lead 920. The recorder pins its commit, tree, three.js version, bundle response and settings. It serves the built entry and the tracked public assets of that same checkout on loopback. `--plan` checks the proposed visits without opening Chromium or writing a study. Use a fresh tag. Do not overwrite either the original failed attempt or the completed study.

```sh
GAME="$PWD/out/work/accept301"
tag=chain-replay
node tools/lib/catch-live.mjs "$GAME" "$tag" --plan
node tools/lib/catch-live.mjs "$GAME" "$tag"
study="out/work/catches-$tag"
```

One compiled page, live mode, Quest graphics, flat player, sound off. A real Enter keypress begins each night. The normal source interface supplies the input sequence. The game increments its seed on each new night, 4 through 12. No placement, simulated wake, game-clock jump, reload or timing override. Record the camera actually used, submitted head geometry, transforms, light state, result and restart flags. The sampled geometry is the skinned Statue head or the rigid head of the other two, not a test of every limb.

The 171 checkpoints include 66 full browser screenshots at 1280 × 720. Other steps may be drawn at 320 × 180. Flush the WebGL drawing queue before the full pictures and check the clock again after each grab. A canvas alone misses the page blackout. Save the byte hashes, counts and channel peak of every full page. Keep the nine selected page RGB buffers losslessly, as well as all nine compressed traces, transition history and digest list. The completed record is `out/work/catches-chain-b/study.json` on the lead machine.

### Replay and distinguish a failed requirement from damaged evidence

For the existing archive set `study` as here. Otherwise keep the value from the recording block.

```sh
study=out/work/catches-chain-b
node tools/lib/catch-review.mjs "$study" --negatives
node tools/lib/catch-review.mjs "$study" --centres
# Expected on this revision: a QA 15 failure and exit 2, not an assertion error.
node tools/lib/catch-review.mjs "$study" --negatives --require-nine
```

The reader regenerates the input traces and every CPU pose, checks the archive inventory, compares the visible samples and reads the retained pixels. It checks black at offsets 84, 85 and 179 and title readiness at 180 and 181. Offset 84 means 84 whole steps plus 0.5 for the displayed picture; it need not agree with the discrete flag at that instant. The 26 negative cases modify copies of the final night, including a missing event, a changed pose, a nonblack pixel, an early key and an invalid image record. The two runs with `--negatives` must print the same report. Default exit 0 verifies the evidence, **not** nine catches. The strict flag returns 2 for fewer than three distinct motions in a group or the fixed jaw. A corrupt study is an error, not that result. Neither route certifies the art, sound or headset.

`--centres` applies the lead 922 side-neighbour check on the original 1280 × 720 page RGB, never the JPEG. Read the 80 × 80 square about (640, 360) in each of the nine views, plus the square centred on the floored head projection in the four visible close-ups. The left and top bounds are centre minus 40. Count each channel at 255, all-white pixels and all-black pixels. Compare means of adjacent 4 × 4 blocks using (2126R + 7152G + 722B) / 10000. Count absolute differences strictly over 8 on the 0–255 scale, 760 pairs per region. The retained cut and title are negative and positive controls. These are screen samples, not a head mask. The flat view and the earlier stereo view have different angular scales.

### Rebuild pictures 650–653

Use Sharp, ImageMagick 7 and DejaVu Sans. Choose a new local output folder. The four numbers are reserved; do not share a second set.

```sh
node tools/lib/catch-plates.mjs "$study" out/work/proof218-replay
```

650, 651 and 652 use seeds 5, 7 and 4 respectively. Scale each complete approved C-frame to 420 × 560 and place the three at the top, in number order. The approach is the full page at offset −30 scaled to 1024 × 576. Keep the lunge at its full size at +53 for the Statue, +27 for the other two. 653 uses seed 12 at +83, +84 (reduced to 704 × 396) and +181. No exposure change or overlay on the game views. Export 4:4:4 JPEG at the configured quality and check `record.json` for the original inputs, raw selections, numbers, sizes and hashes. Inspect each at 430 px and in consecutive native strips, then compare the full decoded RGB of the delivery and upload copies.

## Looking out of the Workshop spray booth in VR (lead 927)

QA 16, hiding spot H5. Use the same accepted game and local dependencies as lead 920, with the lead root matching the game for all runtime inputs. Keep the owner's smaller visit separate. Results, limits and the retest request are in kit/mail/lead-927-booth-visibility.md.

### Check the original reading, then the new route

```sh
GAME=out/work/accept301
node tools/lib/xr-hide-stereo.mjs --self-test
node tools/lib/xr-hide-stereo.mjs "$GAME/out/work/302first" "$GAME/out/work/xrtest-part-1-of-3.json"
node tools/lib/xr-booth-meter.mjs
node tools/lib/xr-booth-live.mjs "$GAME" --plan
```

The first reader compares seven saved stereo PNGs with the owner's report at 320 px per eye. Only two dark counts and one beam count have matching left-eye comparisons. The older visit has the Loading dock light on. The newer visit has no switched room lights on. The Workshop is dark in both. Do not subtract pictures across visits, compare their raw counts as if they used one resolution, or infer a hunter's movement from either.

The plan pins the accepted checkout, compiled bundle, game and emulation inputs, clear line along the opening, controls and route. It runs the stick readers, XR rig and actual player body before a browser is opened. It does not move a player to a test point. In seed 1, start in the Security office, turn smoothly and run through the Lobby, Great Hall and Service corridor to the Workshop. Finish by facing the booth and taking the left grip. Use the owner's hand helper, not an injected command to hide. Record the H5 pulse and wait for the entry and blackout to end.

### Only when new evidence is needed

The recorder uses one muted local browser, iwer 2.9.2, the Quest tier, a compiled game and the tracked public assets of the same checkout. Use a fresh tag and the project's one-job guard. Keep the whole directory, including the lossless PNG and RGB-difference files. No new browser is needed for review.

```sh
node tools/lib/xr-booth-live.mjs "$GAME" replay
study=out/work/booth-replay
# For the original study instead: study=out/work/booth-first
```

At the hidden eye, use 800 × 800 per eye. Preserve the direction, head, hands and opening. With the trigger off, hold the same instant for the XR-only Statue placement, the same placement on the floor, then the floor placement facing the booth. Repeat at 6 m. The XR-only override sets x, z and yaw after the ordinary draw setup, not y. The floor control uses the game's stand hook first and the XR override second. Only the ordinary floor-level idle samples use two body steps apiece and no XR placement override. The rules creatures remain asleep; the stand hook postpones waking. This is not a live chase.

Trigger on, then record both distances with the XR-only pose and each idle stand-in. For every sample draw the figure, omit its geometry and draw it again without advancing. Leave attached lights alone. With the trigger on, also do that triple with only the drawn beam suppressed and then restore the beam. Do not call the two trigger positions the same step. Switch the light off again and exit by hand.

### Read the archive and check the pictures

```sh
node tools/lib/xr-booth-read.mjs "$study" --test
node tools/lib/xr-booth-read.mjs "$study" --report out/work/booth-replay-result.json
node tools/lib/xr-booth-read.mjs "$study" --strict
# Review copies only, not a new export under the reserved names:
node tools/lib/xr-booth-plates.mjs "$study" out/work/proof219-replay
```

Use new report and output paths. The reader checks the timeline, visit and pose records, original PNG or packed bytes, decoded RGB, per-eye GL readback and exact restores. The six static dark omissions must match one another byte for byte. The negative tests deliberately alter copies, not the archive. A broken archive or wrong state is an error. A valid archive can still fail a numeric check (strict exit 2). A zero exit does not certify QA 16.

- For a pixel change, take the absolute difference of the two RGB sums, strictly greater than 9. Apply R63's figure count of at least 50 to each eye of each XR-only sample. This held-step test uses an exact repeat; it does not replace the owner's separate advancing empty-frame noise test.
- For R99, the 3 m XR-only view must change at least 1% of the pixels per eye with the beam and raise their mean. That includes the room. Also report how many changed pixels have identical RGB at both endpoints without the meshes. In the separate `distinct` count the beam brightens the pixel, omission changes it in both beam states, and the signed beam response changes on omission, each by more than 9 in RGB sum. These are not object IDs.
- For the rough hiding test, use both eyes of each 3 m dark idle sample. Average Rec. 709 luma in 4 × 4 squares as in tools/xrhides.mjs. Count differences over 12/255. Require at least 12 squares at an average difference of at least 16/255 rounded to one decimal. Report the other 15 grid origins for sensitivity only. Neither the other poses, a lit view nor a 6 m reading can substitute for that test.

Pictures 654–657 use the original exposure and pixel scale. Show both complete approach views, then both eyes of the three 3 m static controls. Show the left eye for each of the six idle pairs with the actual trigger off and on. The latter three sheets use rows 144 through 643 inclusive; trim two side pixels per left-eye view for the centre gap on the last two. Use Sharp, ImageMagick 7 and DejaVu Sans. Check the selection rectangles, dimensions and hashes in record.json, inspect the entire JPEG at native size and at phone size, then compare delivery and upload RGB against the inspected file.

## Waiting out the night in the office (lead 928)

A separate **loss** route for [QA 1 and 17](kit/09-QA-GAUNTLET.md). Reaching dawn without fixing anything must not win. Keep three questions apart: did the night reach the right ending, did the desktop controls get there, and did a person play a whole night?

- MEASURED in the carried [play record](out/play.json): the desktop `dawn / win` row is for 9ba698e. [The older runner](tools/play-dawn.mjs) used the careful bot at 240 body steps per picture. That is evidence for a scripted win and the chain dropping, not for an uninterrupted human night on the current game.
- The three earlier R437 trips to Storage ended in catches. Do not add another attempt or change the seed for the comparison. The test here never sets out for a repair. It checks that the player can use the cameras from cover and still lose at six.
- A browser event with `isTrusted` can be driven by automation. A real keyboard and mouse session needs a separate record. No by-hand result, user comfort, frame rate, live-site or audio-output claim follows from the commands here.

### Reproduce the instrumented loss

From the lead checkout, use a separate clean checkout of [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) with its own compiled `dist`. The `GAME` variable names this checkout, not its `dist` folder. Use the existing archive first. Run one job at a time, never overwrite evidence and budget for slow software drawing.

```sh
GAME=out/work/accept301
study=out/work/locker-one
node tools/lib/locker-live.mjs "$GAME" --plan
node tools/lib/locker-read.mjs "$GAME" "$study" --test
node tools/lib/locker-read.mjs "$GAME" "$study" --report out/work/locker-replay.json
node tools/lib/locker-read.mjs "$GAME" "$study" --strict-clock
node tools/lib/locker-plates.mjs "$GAME" "$study" out/work/locker-review
```

Only to record a new visit, substitute a fresh tag and use its new directory as `study`:

```sh
node tools/lib/locker-live.mjs "$GAME" example
study=out/work/locker-example
```

1. The Node prediction feeds the real input parser with test events. Pin the controls, every body pose and the rule trace separately. A slow or interrupted browser run cannot borrow the predicted end.
2. Open the local production script, desktop tier, live mode, seed 1. Serve requested public files from the checked tree, not a remote host. Enter starts the night. Check the tablet, turn with pointer lock, hold Z and W together, release both, press E at the office locker (H22). No set-position calls, tuning, bot, replacement clock, staged enemies or changed speed.
3. Use the existing R199 holds for input and pictures. The route uses native animation frames at speed 1; the holds and drawing cost make elapsed wall time a different number. Between the later photographs, shrink the viewport to 320 × 180, returning to 1280 × 720 for every picture. Read the tablet from inside, then close it. Number keys select cameras 8, 2 and 1 on successive checks. The room on the camera need not be the room named in the newest repair line.
4. Compare each observed rule callback with the matching prediction, including creature states, alerts, jobs and the body pose **before** that body step. Compare the held checkpoints **after** the step. Hours one through five are sound requests, not recordings. The 720-second night has 2,880 rule samples from 0 through 719.75 seconds. The simulator returns before incrementing the counter on its terminal sample. Require counter 2,879 at both 719.50 and 719.75 seconds, fifteen body steps apart. Only the last one reports 6 AM.
5. Release the last hold before dawn. Check the loss reason, the no-unchain dawn request and the seated transforms of the actual nine links and lock, not just the empty marker. Inspect the visible closing sentence, dimming, prior-night line and start controls on return. The ending is not held for the camera; use the recorded before/after spans, not an invented shutter instant. Keep any partial archive, never count it as complete.

The plate builder uses Sharp, ImageMagick 7 and DejaVu Sans. It records the source files and crop rectangles in `record.json`. Captions are outside the screenshots. Only the tablet details are enlarged; exposure stays unchanged. Use the guard's displayed times for the photographs, not the times of the underlying fault events.

### Check the clock against elapsed time, not itself

The replay and the page share `clockText`, so their agreement cannot establish the right minute. On this seed a 720-second night covers 360 displayed minutes in 2,880 rule callbacks. Count eight callbacks to the minute starting at zero. Treat the terminal callback as 6:00 AM, as specified by the session. At each rollover compare the last sample before, the boundary itself and the next sample. The strict clock command returns 2 for one-step-late rollovers. It is separate from the route and loss verdicts.

For example, at 521.75, 522 and 522.25 seconds, require 4:20, 4:21 and 4:21 AM. In the archived browser session the motion sensor tripped on the middle sample and the tablet was down. Track separately the times the guard raised the tablet, the clocks present on photographed tablets and the times of the faults. A session timestamp does not prove a player saw that minute painted on screen.

### Check local dependencies independently

An HTTP success or empty page error list is not enough. Compare every request with the compiled assets and tracked public tree. Check the actual module imported relative to the emitted worker. Run these checks separately from the night.

```sh
node tools/lib/locker-assets.mjs "$GAME" --build --report out/work/locker-build-replay.json
node tools/lib/locker-assets.mjs "$GAME" --probe --report out/work/locker-worker-replay.json --strict
```

The first recompiles in memory without replacing the accepted directory and compares the bytes. Separately it calls the bank's own `inWorker` against controlled success, error and absent-worker cases, counting calls to the fallback instead of making sounds. This checks the branch, not whether the sound was audible.

The second instantiates the module worker on an otherwise empty local page, checks a working module control, then reads the returned bytes using the observed Accept headers. It sends no seed to the real worker. A missing dependency is a reported package failure, exit 2 with `--strict`. Exit 1 means the evidence check itself failed. This is not a substitute for QA 21's clean-clone and hosted checks.

### What counts as a by-hand night

On an ordinary desktop visit, with no holds or driver, have the person start from the title and play with mouse look and the keys described there. Record the build, seed if known, start and end screens, any restarts, the three repairs as they arise, and the outcome. Check Tab and the numbered views, movement and hiding, holding E still at a job, and getting away again. Record a catch as a catch. Keep proof of an entire human-played night through six separate from both the bot and the instrumented loss.

## Loading the compiled night from a folder (lead 929)

This is the local part of [QA 21](kit/09-QA-GAUNTLET.md), on the same [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) as the locker visit. The question is whether the build contains the resources its own page requests, both at the root and in a subfolder with spaces. A playable title alone is insufficient. Keep the archive of this failure when testing a new build.

### Reproduce without touching an existing build

Run the commands **from the lead checkout**. Use Bash, the pinned dependencies, Chromium from the harness, one heavy job at a time and new output names. `GAME` names a separate checkout, not its `dist`. To read the saved evidence use `out/work/clean311-a` read-only. Do not build or install there: that local clone shares storage. The original local build used the existing ancestor dependencies, not a fresh installation. The compiler wrote the public files before byte-identical copies were linked to save disk.

For a new independent build on a machine with space, make an isolated clean clone and check out the full game revision above. Confirm `git rev-parse --short HEAD` prints `8ecbec4`: Vite includes this string in the script. At the clone root install from the lockfile and run `npm run build`. Do not copy anything from a working game. Verify the actual file list and bytes, not a model count alone. The study programs deliberately pin the original game tree, JavaScript hash, public assets and failure signature; a different build needs new expectations. Never change these expectations to give a repaired build a pass.

```sh
GAME=out/work/clean311-a
w=out/work
visits=("$w/site311-rootDeskC" "$w/site311-rootQuest" "$w/site311-nestedDesk" "$w/site311-nestedQuest")
node tools/lib/static-night-read.mjs "$GAME" "$w/site311.json" "${visits[@]}" --controls
node tools/lib/static-night-read.mjs "$GAME" "$w/site311.json" "${visits[@]}" --strict
node tools/lib/static-night-plates.mjs "$w/read311.json" "${visits[2]}" "${visits[3]}" "$w/review-311-new"
```

The reader does not open a browser. It checks the asset manifest against the checkout, reconciles the server, request filter and browser events including duplicates, and checks the controls, pictures and game positions. A non-strict exit 0 means the evidence matched, **not** that the package passed. With `--strict`, exit 2 reports a missing dependency. Exit 1 means an assertion or the run itself failed. The third command reads a completed report independently of the expected nonzero strict exit.

### Record new evidence only if needed

These commands use new names. Keep the first two root loads separate from the two longer visits. Do not count an incomplete visit as a cold load. The server listens only on loopback and never serves source files, an alternate copy or the index for a missing resource.

```sh
base=out/work/folder-new
node tools/lib/static-night-package.mjs "$GAME" --report "$base.json"
for mount in root nested; do
  for tier in desktop quest; do
    node tools/lib/static-night-live.mjs "$GAME" "$mount" "$tier" "$base-$mount-$tier" || exit 1
  done
done
node tools/lib/static-night-control.mjs "$GAME" "$base-control"
node tools/lib/static-night-read.mjs "$GAME" "$base.json" "$base"-{root,nested}-{desktop,quest} --controls --report "$base-read.json" --strict
```

- The package check compares every tracked public file by Git blob and every generated file by SHA-256. It reads HTML, JavaScript imports and relative URLs, and external image or buffer references inside glTF. It then compares bodies, types, lengths and status at both mounts, including the slash index and missing-file controls. Literal links alone cannot cover all runtime paths.
- The flat visits start in separate browsers. The only graphics override is `?tier=quest`; it is not a headset. The browser filter records any rejected request. The server and browser each record what passed. Keep the separate, explicit glove loads out of the gameplay totals. Check for leftover cookies, local or session storage, IndexedDB and cache entries.
- Enter starts a night. Choose Camera 3 on desktop or 6 on Quest graphics, then lower the tablet with Tab. The nested visits also hold Shift and W, release both, turn the mouse and toggle the beam twice. Existing test holds separate the events and photographs. The driver never supplies a pose, controls a creature, or changes a light directly. The two root visits instead record V8 entry counts for the worker and fallback in the actual compiled script.
- A separate tiny Vite control uses the same base and build settings but no game code or sound. Its two inputs differ only in the constructor name. Compare the emitted worker text, the request for its sibling module and the browser reply. It is a diagnostic, not a replacement worker or a repair.
- Keep the observed missing URL separate from the reader's hypothetical test. The latter resolves the source bank's own imports as if someone placed that file alone at the missing URL. It neither serves nor writes a file there. Also distinguish a request for steps over a movement interval from a single played footfall.
- After a repair require a complete module graph and real worker results without fallback. Exercise the fallback separately on failure and absence. Do not infer audibility, speed on hardware, a hosted result or a night played by hand from a local load. See [the handoff for Sound](kit/mail/lead-929-static-night.md).

## Keeping the tablet up through a recorder failure (lead 930)

[QA 9](kit/09-QA-GAUNTLET.md) asks two questions: do all nine cameras show their rooms, and does a failed recorder take all nine pictures away? R450 asks a separate question: does a late minute in the session make it through to the player? The [earlier locker visit](#waiting-out-the-night-in-the-office-lead-928) found the first delay with the tablet **down**. This time it needs to be up well before the minute rolls over. Do not open the tablet on the disputed step.

### Read a saved run before recording another

Use Bash from this checkout. Keep the [pinned local game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) separate and read-only as in the [production-folder check](#loading-the-compiled-night-from-a-folder-lead-929). Use the single job slot and check free space first. The paths under `out/work` name local evidence, not files to expect in a fresh clone. The prior locker comparison is optional when those two files are absent.

```sh
w=out/work
GAME="$w/clean311-a"
visit="$w/tablet312-b"
prior=(--locker "$w/locker310.json" "$w/locker-one/record.json.gz")
node tools/lib/tablet-watch-plan.mjs "$GAME" --find "${prior[@]}"
node tools/lib/tablet-watch-read.mjs "$GAME" "$visit" --controls "${prior[@]}" --strict
```

An assertion or incomplete run is **exit 1**. After validation, the strict clock check returns **exit 2** for a wrong displayed minute. Without `--strict`, exit 0 means the **evidence** is consistent, not that the displayed time is right. The local package's known missing audio dependency is checked explicitly; passing a camera check cannot clear that finding. For other names, first create a report with `--report`, which refuses to overwrite. Generating the contact sheets is separate from reading the result.

```sh
report="$w/tablet-read-new.json"
node tools/lib/tablet-watch-read.mjs "$GAME" "$visit" --controls "${prior[@]}" --report "$report"
node tools/lib/tablet-watch-plates.mjs "$report" "$visit" "$w/tablet-sheets-new"
```

### Reproduce with ordinary controls

Only if the visit is unavailable or fresh evidence is needed, use a new directory for the driver before running the reader. The same clock reference works without the prior loss; set `prior=()` if necessary. The planner runs on Node event targets, not in Chromium. Its per-body-step trace is a prediction. Do not count it as observed motion.

```sh
visit=out/work/tablet-visit-new
node tools/lib/tablet-watch-live.mjs "$GAME" "$visit"
```

1. Use the normal 720 s night. Look for the first seed whose **scheduled** first failure is after 28.5 s and no later than 29.75 s and whose **actual** first failure along this route is J11. The earlier correct and late minutes must fit before the outage and the first wake. Keep all trial seeds. Do not move the guard, call a break directly or change the minimum walking distance.
2. Enter starts the local night on Quest graphics in a flat browser. After the second rules callback, turn and run with Shift and W. Steer around the Lobby settee, pass through the Great Hall and stop inside the Service corridor. Check D21, D16 and D11 against the map. Sum distances between measured positions both at the rules callbacks and immediately after the stopped body steps so a turn cannot cut off part of the path. Each stop uses the game's existing test hold. Keep body steps, events, seed, speed and pointer lock exact; compare continuous pose values to within 1e-9.
3. Press 1, 2, 3, 5, 6, 7, 8, 9, then 4. Leave Camera 4 up. Photograph the strip on each side of 24, 26 and 28 seconds and on each boundary. Take a last full picture before J11. Do not touch a control as the recorder fails. With 4 still selected, photograph the card, then select each other camera. Lower the tablet with Tab.
4. For each live draw, match the actual render target to the tablet mesh. Recover the camera from its origin, room bounds, forward ray, target height and horizontal field of view. Check the room name, text, number tile and inner picture independently. The renderer can draw again during a photograph; the player, clock, strip and camera must stay put. Reject a live frame that repeats another, a blank live picture, a live image during the outage and a highlight that no longer changes.
5. During J11 require the picture hidden, the card visible, no new lens draws and the Security office repair row still present. The internal `shown` field names the last **live** feed, not necessarily the highlighted button. Read the latter from each lossless screenshot. Do not credit an outage pass for the haze card.
6. For clock readings use elapsed rule time, not a reformatting of the game's fractional hours. Compare the expected time to the session, the strip canvas and the composited pixels separately. The off-screen alphabet is for matching only. Every digit on the comparison sheet is a crop of what the game drew. A wrong number on just the screen or just the texture must fail. For the full night retain the separate 6 AM non-catch ending and the normal time on a catch.

This is a local, instrumented sample. It does not establish a human playthrough, a headset result, sound output, frame rate or a fix. See [the camera and clock handoff](kit/mail/lead-930-tablet-watch.md).

## Timing the office light through a power cut (lead 931)

[QA 10](kit/09-QA-GAUNTLET.md) asks for 25 seconds of light and 45 seconds of rest at all sixteen switches. Test the room timer, the loss of building power and the explanation at the switch separately. The [old reading](kit/mail/night-builder-54.md) of 44.75 s is not an elapsed-time measurement: the [old checker](tools/human.mjs) counts the failed attempts, not the update on which the light comes back.

### Recheck the saved inputs

From Bash at the repo root, use the single job slot, check free space first and use the same read-only [production checkout](#loading-the-compiled-night-from-a-folder-lead-929). These tests are pinned to [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Raw visits, predictions and reports live under ignored `out/work`, not in a fresh clone.

```sh
w=out/work
GAME="$w/clean311-a"
rules="$w/breaker313.json"
timer="$w/light313-a"
press="$w/trip313-a"
idle="$w/idle313-a"
node tools/lib/breaker-walk.mjs "$GAME" --controls
node tools/lib/breaker-plan.mjs "$GAME"
node tools/lib/breaker-read.mjs "$GAME" "$rules" "$timer" "$press" "$idle" --controls --strict
```

An evidence error exits 1. A valid run missing the power-loss explanation exits 2 in strict mode. Without `--strict`, zero means consistent records, not a fixed prompt. The verifier repeats the rules walk, checks each visit, and compares the two outage routes through the trip. It does not launch Chromium. Do not turn an early exit, a stale plan hash or a missing picture into a gameplay finding.

### Record only when fresh evidence is needed

Use new names throughout. Never overwrite a visit. Keep the three browser jobs sequential. Use the existing game harness for pointer lock, trusted mouse and keyboard events, an exact stop at each requested body step and the real render target.

```sh
rules="$w/breaker-new.json"
timer="$w/timer-new"
press="$w/power-press-new"
idle="$w/power-wait-new"
node tools/lib/breaker-walk.mjs "$GAME" --controls --report "$rules"
node tools/lib/breaker-live.mjs "$GAME" timer "$timer"
node tools/lib/breaker-live.mjs "$GAME" outage "$press"
node tools/lib/breaker-live.mjs "$GAME" idle "$idle"
```

With either set of paths, build a report and its four pictures independently of the strict verdict:

```sh
report="$w/breaker-read-new.json"
node tools/lib/breaker-read.mjs "$GAME" "$rules" "$timer" "$press" "$idle" --controls --report "$report"
node tools/lib/breaker-plates.mjs "$report" "$timer" "$press" "$idle" "$w/breaker-sheets-new"
```

1. At the rules level, walk the navigation graph to each switch, without live creatures but with ordinary faults and distance checks. Press on every update after the automatic shutoff. Separately press on the exact cutoff, switch off by hand, cross between each ordered pair of corridor switches and try a distant switch. For a tripped supply, walk to each unlit switch, attempt to light it, fix J1 at the Plant room, then walk back. These are rules inputs, not sixteen browser visits.
2. In the flat browser use normal actors, the 720 s night and Quest graphics. Walk from the desk for one second with the flashlight off, turn to switch 14 and press E. In the timer run, look back toward the Sculpture court through the cutoff, then turn back to the switch. Test immediately before and at the end of the rest. Switch off by hand and try again.
3. On seed 14, turn on at 10 s and wait for the natural failure. Do not force a blackout. In one visit press E on the next two updates. In a separate visit leave the control alone and read the visible prompt at every update from the failure until one update past automatic shutoff. The switch position, available power and light actually reaching the room can differ. A red band alone is not an explanation in words.
4. Measure elapsed game time from the callback timestamps. The first callback is at 0 s, not 0.25 s. Do not use the title's last render fraction, the screenshot duration, the alarm sounds or the game's stored deadline to decide that a timer passed. Match the same camera pose, switch band, prompts and event sequence at the photographed steps. The enlarged words come from the screen, not from a font approximation.

This is an automated local check, not a physical Quest test, a real-time performance result or a human night. See [the timing and prompt handoff](kit/mail/lead-931-breaker.md).

## Walking the floor and getting out of tight spots (lead 932)

[QA 11](kit/09-QA-GAUNTLET.md) concerns the player, not just whether two navigation nodes connect. Use the read-only [compiled game checkout](#loading-the-compiled-night-from-a-folder-lead-929) at [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Run from the lead repo, one job at a time with free space checked. The current scripts test that build, not an unversioned preview.

### Verify existing evidence first

The first command repeats the full tour twice in memory. The second starts each narrow passage trial from the Security office. The last reader checks both the saved tour and the browser record. Any failed assertion is an error. A missing sound module is a separate known failure (R449); this check expects exactly that local response, not a working sound package.

```sh
w=out/work
GAME="$w/clean311-a"
walk="$w/patrol314-b.json"
visit="$w/ride314-a"
node tools/lib/patrol-walk.mjs "$GAME" --repeat
node tools/lib/patrol-pinches.mjs "$GAME" "$walk"
node tools/lib/patrol-trip.mjs "$GAME"
node tools/lib/patrol-read.mjs "$GAME" "$walk" "$visit" --controls
```

Compare the printed hashes and counts with [the handoff](kit/mail/lead-932-patrol.md). The trip planner runs in Node. Its keyboard events and calculated distances are predictions, never a substitute for a visit.

### Collect fresh evidence only if needed

Use new names, never a saved visit. The visit is a full browser job. Do not run it at the same time as the tour or the picture checks.

```sh
walk="$w/walk-new.json"
visit="$w/ride-new"
readout="$w/patrol-read-new.json"
node tools/lib/patrol-walk.mjs "$GAME" --repeat --report "$walk"
node tools/lib/patrol-pinches.mjs "$GAME" "$walk" --report "$w/pinches-new.json"
node tools/lib/patrol-live.mjs "$GAME" "$visit"
node tools/lib/patrol-read.mjs "$GAME" "$walk" "$visit" --controls --report "$readout"
node tools/lib/patrol-plates.mjs "$walk" "$visit" "$readout" "$w/patrol-sheets-new"
```

1. Use the four corners of the actual guard footprint, the 10 cm collision grid and the indexed triangles from the 14 shipped floor meshes. Check the full square of each reachable cell against solid furniture. Count isolated pockets separately. A pocket cannot be reached by normal free movement just because its own grid bits are clear.
   The [floor check](tools/lib/patrol-map.mjs) also tests the entire square for support, not just the centre and four corners. Pair upward-facing triangles only when they have opposite missing corners in the same rectangle. Split a cell at every panel edge that cuts it and require each resulting rectangle to fit wholly on a panel. Reject a missing triangle, a duplicate and narrow interior gaps in either direction. At every passage between rooms, allow for both the body radius and half a cell of sideways travel before reporting the remaining door clearance.
2. Walk each directed pair of adjacent reachable cells with the real body at 60 Hz. Feed its reports to the rules at 4 Hz. Only the actors are isolated. Return to the desk before the night runs out, then walk back to the next segment from the desk. Test every blocked side under pressure, then require a successful retreat or sideways departure. Check the view halfway between steps as well as the body. Cross a room boundary only inside the actual door opening.
3. For each cell with two opposite sides blocked, approach on foot. Move towards each wall until only 1 mm remains before the collision threshold. Demand that full-speed attempts against either side stop. Press diagonally into the wall and along each available exit. Clear an entire cell, come back off-centre, then walk home. A stopped press alone is not proof of being stuck.
4. In Chromium start seed 1 at normal speed with the regular actors, live keyboard and mouse, pointer locked, Quest graphics on a flat screen. Run from the desk to the plinth. Reverse, turn, run past the Statue stand-in into the Armour hall and keep pressing into the mounted knight. Back out, crouch, stand up, pause during the return, walk, run and stop by the desk. No forced pose, wake or room change. The pauses for inspection are not a frame-rate test.
5. Check the input events, callbacks, stop times, body states, actual camera and floor nodes before and after each exposure. At a held picture the interpolation fraction is zero: the camera shows the preceding body position. Measure travel between chronological browser samples and report it as a lower bound. For the map, require the reconstructed grid to match the recorded visit mask byte for byte. Plot the browser samples, not the calculated path.

This test covers free locomotion. It is not a test of entry into hiding, a chase, a human playthrough or physical headset comfort. See [the route, counts, controls and limitations](kit/mail/lead-932-patrol.md).

## Entering and leaving cover (lead 933)

[QA 6](kit/09-QA-GAUNTLET.md) asks three separate questions. Can the guard get in and back out? Does concealment work under the rules, including the risk from using the tablet? Can a player tell which places are shut before the hide prompt appears? Start each route at the office desk. A marker, prompt or change of camera alone is not an entry.

Use Bash from the lead checkout and the [read-only compiled game](#loading-the-compiled-night-from-a-folder-lead-929) at [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Check free space between jobs. Run one job at a time. The following commands use the saved evidence without starting Chromium or writing a new report:

```sh
w=out/work
GAME="$w/clean311-a"
walk="$w/walk315-b.json"
risk="$w/risk315-a.json"
visits=("$w"/shelter315-{courtA,westA,centreA,centreB,eastA})
edge="$w/watch315-edge-b"
node tools/lib/shelter-route.mjs "$GAME"
node tools/lib/shelter-walk.mjs "$GAME"
node tools/lib/shelter-risk.mjs "$GAME" "$walk"
node tools/lib/shelter-read.mjs "$GAME" "$walk" "${visits[@]}" --controls
node tools/lib/shelter-watch.mjs "$GAME" "$risk" "$edge" read --edge
```

For new evidence, choose unused names. Do not rebuild the pinned checkout. The live commands run isolated local Chromium contexts on flat Quest graphics. The tests start an ordinary night with Enter, then supply movement commands rather than locations. The route visits hold the picture for inspection. The Storage pair supplies display times, drawing fewer intermediate pictures without skipping body inputs. Neither is a hardware or frame-rate test.

```sh
walk="$w/hide-walk-new.json"
risk="$w/hide-risk-new.json"
study="$w/hide-study-new.json"
visits=("$w"/hide-new-{court,west,centre,centre12,east})
edge="$w/hide-edge-new"
node tools/lib/shelter-walk.mjs "$GAME" --report "$walk"
node tools/lib/shelter-risk.mjs "$GAME" "$walk" --report "$risk"
node tools/lib/shelter-live.mjs "$GAME" "${visits[0]}" court1 court2
node tools/lib/shelter-live.mjs "$GAME" "${visits[1]}" west1 west2
node tools/lib/shelter-live.mjs "$GAME" "${visits[2]}" centre1 centre2
node tools/lib/shelter-live.mjs "$GAME" "${visits[3]}" centre12
node tools/lib/shelter-live.mjs "$GAME" "${visits[4]}" east1 east3
node tools/lib/shelter-read.mjs "$GAME" "$walk" "${visits[@]}" --controls --report "$study"
node tools/lib/shelter-watch.mjs "$GAME" "$risk" "$edge" plan --edge
node tools/lib/shelter-watch.mjs "$GAME" "$risk" "$edge" live --edge
node tools/lib/shelter-watch.mjs "$GAME" "$risk" "$edge" read --edge
node tools/lib/shelter-plates.mjs "$walk" "$study" "$w/hide-photos-new" "${visits[@]}" --watch "$edge"
```

1. On seeds 1, 2, 3 and 12, walk each of the 23 routes with the actual body and the normal rules. Approach outside use range, walk closer and try once. For an open spot check entry, the sound event and hidden flag, try to run out without using the exit, then use the exit and walk clear. For a shut spot check the reason, absence of entry and absence of the entry sound. Count input, acceptance, physical arrival and rule confirmation separately.
2. In every spot replay the first open seed twice, entering unnoticed before the first wake. Keep the flashlight off and stay inside after entry. Vary only the tablet. Match the rules inputs and patrols through the first eligible sighting, using the position before the Lamplighter moves. Keep an unfinished night lost at dawn distinct from a catch.
3. Pair the outside photographs by time, camera, pose, light and prompt. Check all 23 sets of marker transforms per photograph and the curtain and coat geometry. Project three board locations independently and compare the original 3 × 3 pixel samples there, including same-state comparisons. Inspect both states by eye. Lit frames can differ without changing the boards. A nonzero difference alone is not a visibility pass. R449 is expected in the nine ordinary visits, not with sound disabled in the Storage pair.
4. For the shortest discovery-to-catch interval, turn outward after entering and lower the tablet one body input apart. The rules sample the previous input. The catch consumes a command but ends the night before the rules counter advances. Let display time carry on for the lunge. Check the actual browser traces against fresh sessions, including both the initial night and the change of screen. A projected point only gives a location; inspect the unbrightened picture before calling an actor visible.

See [observations and scope](kit/mail/lead-933-shelter.md). No part of this check changes a rule, forces a wake, teleports the guard or tests a physical grip.

## The twelve repairs and their effects (lead 934)

[QA 7](kit/09-QA-GAUNTLET.md) is a test of breaking, showing the problem, changing the night and fixing it with one hand. A flag is not a visible effect. A keyboard repair is not a hand test. [What passed and what failed](kit/mail/lead-934-repairs.md).

Use Bash in the lead checkout with the [read-only compiled night](#loading-the-compiled-night-from-a-folder-lead-929) at [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Keep the full binary assets in the checkout. Use one checked job at a time and verify free space before and during every job. Start with the saved local evidence. This path needs no browser and makes no new picture:

```sh
w=out/work
GAME="$w/clean311-a"
pairs="$w/pairs316-a.json"
live="$w/live316-a"
jobs=(J1 J2 J3 J4 J5 J6 J7 J8 J9 J10 J11 J12)
node tools/lib/fault-route.mjs "$GAME"
node tools/lib/fault-hand.mjs "$GAME" "$pairs"
node tools/lib/fault-patrol.mjs "$GAME"
node tools/lib/fault-live.mjs "$GAME" "$pairs" "$live" read "${jobs[@]}"
```

Reproduce only if the records are unavailable or a new control is needed. Use fresh destinations. The browser uses the bundled JavaScript and local assets, in a separate muted context with no external requests. One job per visit saves completed visits independently. Stop if a check fails. If the visit has already been saved, inspect it in read mode before considering another render.

```sh
set -e
pairs="$w/pairs-new.json"
live="$w/live-new"
node tools/lib/fault-route.mjs "$GAME" "$pairs"
node tools/lib/fault-hand.mjs "$GAME" "$pairs" "$w/hands-new.json"
node tools/lib/fault-patrol.mjs "$GAME" "$w/patrol-new.json"
for code in "${jobs[@]}"; do
  node tools/lib/fault-live.mjs "$GAME" "$pairs" "$live" live "$code"
done
node tools/lib/fault-live.mjs "$GAME" "$pairs" "$live" read "${jobs[@]}"
# Optional: use a fresh output name. Requires the verified J7 and J9 visits.
node tools/lib/fault-hand.mjs "$GAME" "$pairs" "$w/sight-new.json" "$live"
node tools/lib/fault-plates.mjs "$pairs" "$live" "$w/fault-sheets-new"
```

1. Begin each night at the desk. Use the same seed and real inputs up to halfway in the two rules runs. On the second, release use for a full second. The work must stop, not reset, and finish exactly one second later. Record the original fault, room, warning, rule effects, door crossings, wet steps, start and stop cues and two seconds of recovery. Use chosen surviving routes only to test repairs, not to estimate survival.
2. Repeat the walk, then switch to the actual XR repair logic. Test a closed left grip away from the target for 30 input steps. Keep the right input absent. Operate each part in order through contact, position and wrist rotation. The repair logic alone may grant work. Check the loaded prop identities, the light and water objects, the repair colour and the removal of the prompt. A substitute is still a substitute.
3. In separate quiet nights, let the affected creature wake first. Log the next destinations it chooses after the break, not a goal already in progress. Compare ordinary cyclic choices against the room selected on the diverted route. Check forced approach choices against the allowed rooms separately. Check the Statue in the Armour hall using its location before each lighting test. Stop before another fault or wake can mix the causes.
4. In the browser, give the page movement and look commands up to the repair. Then return to its keyboard source, hold E, release it and check the tablet with Tab. Match the camera, rules, prompts, feed visibility, tablet words and actual warning material. Compare red with green from the same pose. Use the colour actually set, not the first sample's file name. An unchanged frame may refer to the first copy of its bytes.
5. For J3, walk to the gallery window on seed 83. Aim across the lit floor and do not move or raise the tablet from 33.25 through 37.50 s. Compare the native PNGs and decoded RGB before, at and four seconds after the break. Only then raise the tablet. Check it again after the Workshop reset and dial. A haze message with no mist in the room fails the check even if the repair succeeds. Never count this flat view as a headset result.
6. For J7 and J9, compare three blink samples, then the repaired image, at a fixed pose. Exclude rows 256–319 when checking for a change outside the prompt. Reuse the recorded camera matrix, not a rounded reconstruction. Cast one ray through each pixel centre over the projected warning box. Count only rays hitting the box. Check the nearest opaque case frame for J7 or the fixed court oak for J9 in front of it. These are specific blockers on these approaches. A clear ray through one part does not rule out another obstruction.
7. For running, use the normal session's change to hunt and its time of hearing. A second rules instance with tracing enabled replays the identical commands. Verify the two agree at every callback, including the sounds, creature positions, modes and hearing times. Only the trace gives the pre-movement distance and masked radius. Do not confuse either with audio volume, or the first successful response with the maximum possible distance.

The commands check the integrity of evidence. A successful replay can reproduce a failed game requirement. QA 7 stays open until the floor effect, warnings and the actual PA controls are demonstrated, not just their flags.

## What gives the guard away (lead 935)

[QA 8](kit/09-QA-GAUNTLET.md) has three different observations: what the player did, what the Listener heard in the rules and what Web Audio actually started. [Results, limits and retests](kit/mail/lead-935-noise.md). No paid audio. Use the [read-only local night](#loading-the-compiled-night-from-a-folder-lead-929) at [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). Keep all binary inputs. Run as separate jobs under the single checked slot with the usual disk and time guards.

### Recheck a saved run

Use Bash from the lead checkout. These local paths are not part of a fresh clone. Reading the receipts needs neither a browser session nor another recording.

```sh
w=out/work
GAME="$w/clean311-a"
pairs="$w/heard317-a.json"
audio="$w/audio317-a.json"
first="$w/edge317-a.json"
edge="$w/edge317-b.json"
live="$w/live317-a"
sights=(N10-throw-on N10-throw-off N27-lure-on N27-lure-off N8-lure-on N8-lure-off N18-knock-on N18-knock-off)
node tools/lib/noise-hearing.mjs "$GAME" "$pairs" check
node tools/lib/noise-audit.mjs "$GAME" "$pairs" "$audio"
node tools/lib/noise-edge.mjs "$GAME" "$pairs" "$edge" check "$first"
node tools/lib/noise-live.mjs "$GAME" "$pairs" "$audio" "$live" read "${sights[@]}"
node tools/lib/noise-witness.mjs "$pairs" "$audio" "$live"
```

A reader can succeed at reproducing a failure. For the strict negative run `node tools/lib/noise-audit.mjs "$GAME" "$pairs" "$audio" --strict`. It reports all duplicate or missing starts, incorrect launch origins and misses of the old two-metre node test before asserting that the lists must be empty. The boundary reader also exits nonzero if any required window is absent. Do not erase negatives, change the margin or count a sampled point as proof of every possible point.

### Collect a new set only when needed

Give the outputs new names under `out/work`. Retain the same GAME and sights definitions. Each step writes exclusively. Do not use a failed command's output unless its complete receipt has been checked. The first boundary survey deliberately keeps incomplete rows, so a second survey can look only for missing sides. If the first has no gaps, use it alone for `check` and omit the last argument.

```sh
pairs="$w/noise-new.json"
audio="$w/sound-new.json"
first="$w/edge-new-first.json"
edge="$w/edge-new-second.json"
live="$w/visits-new"
witness="$w/witness-new.json"
node tools/lib/noise-route.mjs "$GAME"
node tools/lib/noise-hearing.mjs "$GAME" "$pairs" find
node tools/lib/noise-edge.mjs "$GAME" "$pairs" "$first" find
# Only for missing sides:
node tools/lib/noise-edge.mjs "$GAME" "$pairs" "$edge" find "$first"
# Native Web Audio, no playback device. Use 'strict' instead of 'run' to assert after saving.
node tools/lib/noise-speakers.mjs "$GAME" "$pairs" "$audio" run
node tools/lib/noise-audit.mjs "$GAME" "$pairs" "$audio"
# One browser job per id, not in parallel. Example for the first visit:
node tools/lib/noise-live.mjs "$GAME" "$pairs" "$audio" "$live" live "${sights[0]}"
# After all eight:
node tools/lib/noise-live.mjs "$GAME" "$pairs" "$audio" "$live" read "${sights[@]}"
node tools/lib/noise-witness.mjs "$pairs" "$audio" "$live" "$witness"
node tools/lib/noise-plates.mjs "$witness" "$w/plates-new"
```

1. Walk continuously from the Security office. Pick positions by the room, reachable floor, line and interaction radius, not by how a creature reacts. Start the trial on an unmasked patrol with only the Listener awake. In the control, sneak on just the crossing tick at the same velocity, omit E or hold the object instead of throwing. Compare the position, previous rules inputs, last input without the object event and every ordinary footstep. Do not count the run to the room as a lure.
2. Check the first pulse on each side of the configured range, within one patrol update of the boundary. Each distance has its own same-night control. Use the node distance before movement, not the distance at the end of the callback or through a wall. Test the continuing radio separately. Do not count a later pulse as the first.
3. Follow both responses. Keep the last node, progress along its outgoing edge, the actual position and the catch time. A catch can interrupt an approach. A switch to search can occur on the very same update as a catch.
4. At the second click, subtract one velocity step and undo one gravity step from the first flying point. Compare the recovered launch origin with the last held foot of the object, not the player's hand centre. Check the rest of the arc, the final prop state, the landing cue and the Listener's destination separately. Use the unchanged camera and projection for the two consecutive frames.
5. Fingerprint the nonzero stand-in buffers. Compare real native start calls, loop stops and engine bookkeeping, including zero starts on the quiet route. Check both orders of the bell's two events and each event alone. In the compiled browser visits also verify trusted key or mouse events, the recorded steps, the sound worker request, the live context and any earlier voice drops. Never call a scheduled sound an audible one or a flat Quest graphics preset a headset test.

## Ten nights from the same desk (QA 2) and the 25 m rule (R457)

Use the lead tools on the untouched [game under test](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). The tools check the game tree, package and input files. Run one process at a time from the lead checkout. See [lead 936](kit/mail/lead-936-nights.md) for the observations and limits. These are regression cases for this game, not a player survey.

### Read the existing evidence

Use Bash. The local folders are not exported. The first six commands recompute the data and input plans. The last two read the saved browser visits and pictures. None starts another browser.

```sh
w=out/work
GAME="$w/clean311-a"
n="$w/nights318-a.json"
t="$w/tap318-a.json"
o="$w/options318-a.json"
s="$w/starts318-a.json"
l="$w/live318-a"
p="$w/proof228-a"
ids=(court1912 court1913 office1912 office1913 plant1912 escape1914)
node tools/lib/night-ledger.mjs "$GAME" --verify "$n"
node tools/lib/night-distance.mjs "$GAME" "$n" --verify "$t"
node tools/lib/night-options.mjs "$GAME" "$n" "$t" --verify "$o"
node tools/lib/night-distance.mjs "$GAME" "$n" --verify-starts "$s" "$t"
node tools/lib/night-distance.mjs "$GAME" "$n" --verify-all-starts "$w/all318-a.json" "$t" "$s"
node tools/lib/night-window.mjs "$GAME" "$n" "$l" plan "${ids[@]}"
node tools/lib/night-window.mjs "$GAME" "$n" "$l" read "${ids[@]}"
node tools/lib/night-plates.mjs "$n" "$t" "$l" --verify "$p"
```

Verification means the evidence matches, not that the requirements passed. Run these two assertions separately. Each requires identical report bytes before it can return 2 for a failed requirement. A broken test, missing report or changed input is not that result.

```sh
node tools/lib/night-ledger.mjs "$GAME" --strict "$n"
node tools/lib/night-distance.mjs "$GAME" "$n" --strict "$t"
```

### Collect from scratch

Keep GAME and ids. Pick unused output names under out/work. Each write is exclusive. Do not redo a visit with an intact receipt: use read to check it. If a step fails, stop and inspect its own log before continuing.

```sh
n="$w/nights-new.json"
t="$w/tap-new.json"
o="$w/options-new.json"
s="$w/starts-new.json"
l="$w/windows-new"
p="$w/plates-new"
node tools/lib/night-ledger.mjs "$GAME" --write "$n"
node tools/lib/night-ledger.mjs "$GAME" --verify "$n"
node tools/lib/night-distance.mjs "$GAME" "$n" --write "$t"
node tools/lib/night-options.mjs "$GAME" "$n" "$t" --write "$o"
node tools/lib/night-distance.mjs "$GAME" "$n" --starts "$s" "$t"
node tools/lib/night-distance.mjs "$GAME" "$n" --all-starts "$w/all-new.json" "$t" "$s"
node tools/lib/night-distance.mjs "$GAME" "$n" --verify-all-starts "$w/all-new.json" "$t" "$s"
# Start only one visit at a time. Repeat for each remaining id.
node tools/lib/night-window.mjs "$GAME" "$n" "$l" live "${ids[0]}"
# Once all six ids have passed:
node tools/lib/night-window.mjs "$GAME" "$n" "$l" read "${ids[@]}"
node tools/lib/night-plates.mjs "$n" "$t" "$l" --write "$p"
```

1. Use ten consecutive seeds starting at the configured seed. Hold commands constant across seeds. Enter the office locker or the gap between the boilers, check Camera 4 and leave the jobs broken until dawn. For the exposed route, look at the scaffold, then face the plinth with the flashlight off. Do not force a catch, move an actor, skip a death or extend the night.
2. Compare predicted closures, wake order, times, random draws and actual events. The game schedules breaks at midnight but chooses the repair only at the break. Reconstruct its pool from the last player node before that rules update. Do not substitute the incoming position. Log missing events at an early catch as missing. Count complete repair sets, ordered repairs, wake orders, open lists and combined nights separately.
3. Replay in reverse route and seed order. Compare full normalized bytes including the hashes of inputs, body motion, rules, story and ending. Three different creatures have only six complete wake orders. A varied sample can still fail literal ten-way uniqueness.
4. For a short break, replay from midnight and fork only after it fires. Turn and run continuously through the three doors. Compare the graph distance to the recorded path and the prompt, not to a straight line through the walls. For the control, move west before the last break without changing the seed, clock or first two jobs. Keep the flashlight and tablet extension out of the distance sum.
5. For each fixed navigation point, count the job triples in distinct wings that meet the minimum walk. Compare the enumeration with products of eligible counts by wing. On collection, independently search forward from each point and compare with the game's searches from each repair on the reciprocal graph. This is a map constraint, not the chance that a walking guard gets a short job.
6. On the compiled game, verify the trusted Enter, subsequent scripted inputs, every rules callback, at-rest camera comparisons, terminal update, local requests and saved frame hashes. Images are at normal scale and exposure on the flat Quest graphics setting. Intermediate display frames can be small. Do not infer headset performance, hand play, audible warning or final creature quality.
7. For seed 1914, time the delay from the tap break to the start of the turn, not to the first running step. Start again at midnight for each trial. Test every quarter second through the standing catch. Fill each interval whose two ends differ at single body steps. Check in reverse order. Report the observed boundaries only: matching ends do not prove the same outcome between them. A tap prompt is not a repair or a win.
8. To check for any other changes, run every whole body-step delay from zero through the standing catch, inclusive. Compare the first survey as an exact subset. At the original catch update, compare the actual player and Statue coordinates, path distance, range, grace period, light and sight with the catch event. The terminal delay reproduces the standing catch before a turn can begin. Rebuild in reverse order and require identical bytes. The result applies to this route, turn speed, seed and game only.

## A wake at the guard's feet, a catch on another wake and the rear warning (QA 4)

Use the [same game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) and the verified ten-night ledger from QA 2. Run the lead tools in this checkout, never inside the pinned game. See [lead 937](kit/mail/lead-937-wakes.md) for distances, controls and limits. No change of difficulty, player or creature placement, rules clock or catch time is needed.

### Verify a collected run

Use Bash, one command at a time. The local evidence is not part of the distributed game. The first command rebuilds the 30 short routes, not the 30 original nights. The bank check uses a muted local browser for channel fingerprints. The other reads do not start a game in the browser.

```sh
w=out/work
game="$w/clean311-a"
prior="$w/nights318-a.json"
study="$w/wakes319-a.json"
bank="$w/wave319-a.json"
cross="$w/cross319-a.json"
live="$w/live319-a"
edge="$w/edge319-a"
verdict="$w/verdict319-a.json"
plates="$w/proof229-a"
approaches=(statue-front statue-back lamp-front lamp-back listener-front listener-back statue-release-m6 statue-keep)
boundaries=(statue-now statue-later lamp-now lamp-later listener-now listener-later)
driver=(node tools/lib/wake-window.mjs "$game" "$prior" "$study" "$bank")
node tools/lib/wake-study.mjs "$game" "$prior" --verify "$study"
node tools/lib/wake-bank.mjs "$game" --verify "$bank"
node tools/lib/wake-crossing.mjs "$game" "$prior" "$study" --verify "$cross"
"${driver[@]}" "$live" read "${approaches[@]}"
"${driver[@]}" "$edge" read --cross "$cross" "${boundaries[@]}"
node tools/lib/wake-verdict.mjs "$study" "$bank" "$live" --verify "$verdict"
node tools/lib/wake-plates.mjs "$verdict" "$live" --verify "$plates"
```

Apply the acceptance test separately. A changed report or invalid recording is a test error. Exit 2 means the evidence verified and the requirement failed. Inspect the distance, catch and warning results separately. No number of successful replays turns a failed clause into a pass.

```sh
node tools/lib/wake-verdict.mjs "$study" "$bank" "$live" --strict "$verdict"
```

### Collect with unused names

Keep the same game, prior ledger and two lists. All paths must be directly under out/work. If necessary regenerate the prior ledger with night-ledger.mjs as described in QA 2. Never repeat a live visit with a saved receipt. Inspect it in read mode instead. The short and long visits use the same driver. Use a single heavy job and check free space before each invocation.

```sh
study="$w/wakes-new.json"
bank="$w/wave-new.json"
cross="$w/cross-new.json"
live="$w/wake-game-new"
edge="$w/wake-edge-new"
verdict="$w/wake-result-new.json"
plates="$w/wake-pictures-new"
driver=(node tools/lib/wake-window.mjs "$game" "$prior" "$study" "$bank")
node tools/lib/wake-study.mjs "$game" "$prior" --write "$study"
node tools/lib/wake-bank.mjs "$game" --write "$bank"
node tools/lib/wake-crossing.mjs "$game" "$prior" "$study" --write "$cross"
# One visit at a time. Replace the index with each remaining index.
"${driver[@]}" "$live" live "${approaches[0]}"
"${driver[@]}" "$edge" live --cross "$cross" "${boundaries[0]}"
# Read both complete groups before writing the verdict or pictures.
"${driver[@]}" "$live" read "${approaches[@]}"
"${driver[@]}" "$edge" read --cross "$cross" "${boundaries[@]}"
node tools/lib/wake-verdict.mjs "$study" "$bank" "$live" --write "$verdict"
node tools/lib/wake-plates.mjs "$verdict" "$live" --write "$plates"
```

1. Start at midnight. Choose the first seed in the existing ten that wakes each creature first. Play the same six controls for each: clear, around a bend, crossing inward, already inside, leaving and leaving late. Retain a full two seconds after each actual wake. Record the previous path distance, the incoming guard's path and direct distances to the unmoved starting node, the map origin and the distance after the creature moves. Do not use the last value as the distance that admitted the wake.
2. Shift only idle time around each entry run. Cover every body step in one rules interval, including both ends. Compare the moving commands and endpoint, rerun in reverse order and test adjacent departures on either side of each change in the compiled game. The earlier arrival can make the creature wake later. A plated image alone cannot say whether a stationary model is awake.
3. Face the approach and then reproduce it facing half a turn away. Match the guard, movement, light, sound events and creature positions. For the Listener, sprint across the aisle in the same world direction. Check the actual camera and every vertex on each rules sample and the last free body step. A wholly negative forward depth excludes a model from the picture. A point projecting into the picture does not rule out occlusion. Do not confuse the awareness flag with the guard's view.
4. Identify the actual three music buffers per creature by channel hashes. Check the native starts, positive gain targets, active loops, scheduled and observed audio times, stops, sting and scream. Check the browser audio clock on the last free step. Retain late callbacks and refused one-shots separately. Muted, batched tests measure scheduling, not real-time mixing, audibility or headset performance.
5. On 1913 keep the Statue in the beam or switch off around the second wake. Compare the time since the attacker's own wake with the time since any wake. Keep an exact two-second boundary separate from shorter intervals. Confirm the Listener wake and the Statue catch independently in the compiled build. A short control that stays alive is not a full-night win.
6. For the pictures use only the saved unbrightened browser frames at native pixel scale. Labels are outside the game area. Verify the report, source hashes and each crop before export. Comparing the same saved evidence is deterministic. A new browser visit has its own audio clock and must not be compared by expecting identical receipt bytes.

## Reaching 6 AM with all three repairs (QA 1)

Use the [compiled game under test](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) in a clean, separate checkout. Run these lead checks at the main repo root. The tests pin the game and its actual JavaScript response, not the commit containing the checks. See [lead 938](kit/mail/lead-938-sunrise.md) for the route, controls, pictures and limits.

### Recheck a recorded session

The verification commands do not enter the game again. They regenerate the comparisons and display sheets from the local evidence. Use one command at a time.

Keep the Node and Chromium versions with the evidence. The raw rule input contains unrounded directions. Check the Node forecast exactly, then get native `atan2`, sine and cosine values from a blank Chromium page at the headings used by the replay. The page receives no game state, expected answers or pictures. Recompute in the offline model. Require an exact match to the compiled game's raw input hash and all its held poses, and agreement between both forecasts on all sampled events. Keep both raw digests and the measured difference. A shared gameplay outcome is not a promise of bitwise equality across math libraries.

```sh
w=out/work
game="$w/clean311-a"
first="$w/rise320-a.json"
plan="$w/rise320-b.json"
light="$w/light320-a.json"
visit="$w/sun320-a"
report="$w/read320-a.json"
plates="$w/proof230-a"
node tools/lib/sunrise-light.mjs "$game" "$first" "$plan" "$light" --verify
node tools/lib/sunrise-read.mjs "$game" "$first" "$plan" "$visit" "$report" --verify
node tools/lib/sunrise-plates.mjs "$report" "$visit" --verify "$plates"
```

### Collect a missing record

Only if the evidence is missing, choose new names for the outputs. Keep all the failures. Do not resume a partial night, skip a quarter second or substitute a predicted result for a browser result.

```sh
w=out/work
game="$w/clean311-a"
first="$w/rise-first.json"
plan="$w/rise-dark.json"
light="$w/rise-comparison.json"
visit="$w/rise-game"
report="$w/rise-review.json"
plates="$w/rise-sheets"
# The first pass keeps the forty losses and returns 2 (no win).
rc=0
node tools/lib/sunrise-route.mjs "$game" "$first" || rc=$?
test "$rc" = 2 || exit 1
node tools/lib/sunrise-route.mjs "$game" "$plan" --dark
node tools/lib/sunrise-light.mjs "$game" "$first" "$plan" "$light"
node tools/lib/sunrise-live.mjs "$game" "$plan" "$visit"
node tools/lib/sunrise-read.mjs "$game" "$first" "$plan" "$visit" "$report"
# Inspect the photos first, particularly at the unpaused dawn.
node tools/lib/sunrise-plates.mjs "$report" "$visit" --write "$plates"
```

1. Look for an ordinary route from the Security office. The planner knows the map; the replay gets key transitions and integer mouse deltas only. It cannot assign a position, delay a creature, complete a repair directly or choose an ending. Keep the original three-repair loss on seed 32. The second pass leaves the flashlight off at the last repair. The other routes are not a representative sample for balance.
2. In the rules only, restore the light for increasing multiples of a quarter second. Compare the guard's path on every common body step and confirm the original loss at full duration. Separately omit only the last E press and release on the dark route. A catch is not evidence of what happens at six.
3. In Chromium, enter from the title with the live desktop setting, not bot or capture mode. Check real pointer lock, then deliver the saved commands through DOM events. These are scripted inputs, not QA 17. The game runs its own clock at speed 1. Existing holds for photographs and smaller intermediate viewports change wall time; do not read frame rate or comfort from the run.
4. Check the command ledger, every quarter-second callback and each held pose. Distinguish the pose before a body step from the one displayed after it. Compare progress, work times, flashlight, hide offers, entries, exits, tablet words, alerts, wake order and sound requests. Check the last normal tick and the explicit terminal 6 AM separately. Keep R449 (missing worker import) and R450 (minute labels) apart from the outcome.
5. Check the phase sequence and the geometry: the front-door marker alone does not prove that the chain moved. Compare each link and padlock transform against the independent falling model, then check the title resets the chain, displays the win and offers another night. At dawn the shutter can span two states. Never label an image by its first timestamp alone.
6. Use the [earlier catches](kit/mail/lead-926-catch-sequence.md) and the [office locker loss](kit/mail/lead-928-office-locker.md) for the other two branches. Do not treat the flat Quest graphics setting as an actual headset. A valid result here does not close the separate catch-variation, hand-play, audio or hardware checks.
7. For trailer timing, read `moments` in the report. Check both the amphora and hunt events on the same update. In a hiding place, compare the camera position with the outside navigation point before interpreting the music warning distance. This number is not a measurement of how close the creature's face came to the camera.

## Can the night and a camera frame be replayed? (QA 3 and 5)

See [lead 939](kit/mail/lead-939-replay.md). Use the same [clean game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61) and normal desktop win as in QA 1. Run the checks from the root containing the new tools, not inside that game. Keep the game read-only. Each command takes the single local job slot. Never reuse an output path except with `--verify`.

### Check the evidence first

```sh
w=out/work
game="$w/clean311-a"
plan="$w/rise320-b.json"
live="$w/sun320-a/record.json.gz"
node tools/lib/replay-night.mjs "$game" "$plan" "$live" "$w/repeat321-a.json" --verify
node tools/lib/replay-page.mjs "$game" "$plan" "$live" "$w/page321-a" --verify
node tools/lib/film-repeat.mjs "$game" "$w/frame321-a" sample --verify
node tools/lib/film-repeat.mjs "$game" "$w/frame321-b" native --verify
node tools/lib/replay-stills.mjs "$game" "$w/frame321-b" "$w/proof231-a" --verify
```

The first command repeats only the CPU simulations. The other four read recorded evidence, not a new browser. Keep the Node and Chromium versions with the records. The run files and lossless originals are local intermediates. If they are missing, follow the collection steps. A committed JPG is not a reference for a pixel equality check.

1. For balance, compare the nine tracked inputs of the original batch to the game, not the name of a checkout: `config/rules.json`, `data/nav.json`, `data/sight.u8`, `package.json`, `src/sim/{night,paths,presets}.js`, `tools/balance.mjs` and `tools/lib/world-node.mjs`. Check the settings, unrounded outcome counts, report and command exit. If there is no verified batch, use a separate, disposable game checkout without the distance table. From its root run `npm run balance -- --nights 1500 --seed 0`. It writes `out/balance.json`. Keep the results for each skill separately. Do not use a chosen winning route to estimate the win rate.
2. In the CPU replay use the saved key changes and integer mouse deltas, not a new plan. Two independent children run the session. Require identical records, including every movement step and the unrounded samples of actors and rules. Then add one unit to the horizontal part of the first mouse movement. Read `FIRST CHANGED EVENT` as well as the end report. The callback that sends the change has already sampled the guard.
3. For the browser pair, the title receives Enter. The two visits use the compiled desktop game in batched mode without sound, not an autonomous player. Require pointer lock, keyboard and mouse input, no brain, identical event order and a different grouping of updates into pictures. Compare the two decompressed byte sequences directly. Check both against the prior live run's input digest and every common callback. Pose components in that cross-engine comparison use the seven-decimal representation from QA 1. Do not require the two different engines to give bitwise identical trigonometry.
4. The stock `npm run determinism -- --samples 2` compares full hashes in three orders but retains only their first 16 hex digits. In the new test, each requested shot gets its own fresh context first. A further context draws the shots in sequence and returns to the first. Compare each result, including that last one, to its own independent draw. A page's setup reflection does not count as a camera frame.
5. Compare the complete 8-bit RGBA image, not a JPEG, an average or a short hash. Reverse row order to match WebGL readback. Require the independent camera state, full hash and zero differing pixels. The small set also checks the historical prefixes. A prefix change returns 2 even if the new frames repeat among themselves. The larger set switches cameras, goes backward in time and uses the configured Film sample count with no override. These are study views, not the recorded night.

### Collect only what is missing

Use the QA 1 recipe above for the plan and live record, and the QA 21 instructions for the separate game package. The Film tests additionally require the 24 local `public/tex/*/*_2k.jpg` files in the tools checkout. See [the materials record](ASSETS.md). To reconstruct in a fresh tools checkout, run `node pipeline/assets/polyhaven.mjs --res 2k` and then `npm run textures` there. Never install the extra files into the clean game or change its manifest. The local test server checks the Film files separately before serving them. This does not establish their presence in a deployed game.

```sh
w=out/work
game="$w/clean311-a"
# Point these to the saved QA 1 winning plan and normal-speed browser record.
plan="$w/rise320-b.json"
live="$w/sun320-a/record.json.gz"
node tools/lib/replay-night.mjs "$game" "$plan" "$live" "$w/check-night.json"
node tools/lib/replay-page.mjs "$game" "$plan" "$live" "$w/check-draw-schedules"
node tools/lib/film-repeat.mjs "$game" "$w/check-court-small" sample
node tools/lib/film-repeat.mjs "$game" "$w/check-court-large" native
node tools/lib/replay-stills.mjs "$game" "$w/check-court-large" "$w/check-court-jpgs"
```

For a new collection substitute these unused output names in the verification commands too. Never overwrite a failed comparison. The larger originals are stored as lossless WebP, decoded and checked against the original GL bytes. Only the presentation copies use lossy JPEG. The numbered exports reproduce this record; do not reuse those names in a later delivery.

## Where are the creature features? (QA 12)

See [lead 940](kit/mail/lead-940-creatures.md), pictures 706–709 and R461. From this repo root with the locked dependencies, keep the separate compiled checkout read-only. Use the approved manifest, three.js r187 and the [nine-catch archive](#nine-consecutive-catches-lead-926). Those checks explain how to collect the visits if missing. Do not substitute other seeds, a source preview, the draft sheets or a screenshot of a diagram. Run one command at a time under the local job and disk guard.

### Reopen the existing record

```sh
w=out/work
game="$w/clean311-a"
visits="$w/catches-chain-b"
body="$w/rig322-b.json.gz"
pictures="$w/proof232-b"
(cd references/approved && sha256sum --strict -c MANIFEST.sha256)
node tools/lib/catch-review.mjs "$visits" --negatives
node tools/lib/creature-check.mjs "$game" "$visits" "$body" --verify
node tools/lib/creature-plates.mjs "$game" "$visits" "$body" "$pictures" --verify
# Expected on this game: QA 12 FAIL, exit 2. An assertion error is NOT this verdict.
node tools/lib/creature-check.mjs "$game" "$visits" "$body" --verify --shoulders --strict
```

- `creature-geometry.mjs` inventories the actual indexed meshes. It uses the skinned vertices for the Statue, reads the two rigid jaw assemblies in head space and probes the underside of the head triangles at three points. The test removes the creature's overall scale, not the local head radii. Stationary poses are controlled inputs, not idle footage.
- `creature-camera.mjs` uses each archived camera, its clip planes, viewport and part transforms. Test the original corners for clipping separately from calculating the nearest visible surface. Compare the raster with three.js ray intersections on a grid and at a witness pixel for each observed part/occluder pair. A union counts once, not once per overlapping part. These masks omit the world, interface, light and post-processing.
- `creature-check.mjs` verifies the game, all approved hashes and the old recording. Rebuild 14 approximate inspection views plus 14 sampled projections per creature, including the smaller samples at their native size. The two jaw traces each comprise 120 stationary, three approaching and 84 lunging poses. The strict check requires forward reach and both hand blocks exposed together at contact. `--shoulders` tests one-hand, two-hand and hidden cases plus a sign reversal on copies at seven offsets. It leaves the recording and the report unchanged.
- `creature-plates.mjs` uses Sharp, ImageMagick 7 (`magick`) and DejaVu Sans/Serif. It resizes whole references and the six verified game pages to fit. Only the left model diagram uses a 320 × 180 crop of the 1280 × 720 projection. The side pairs share their own scale and viewing direction. Check every input hash, label bounds, output dimension, original JPEG, decoded RGB and the inventory in `record.json`. These are diagnostic pictures, not a relit game.

### Rebuild only if missing

Use unused names directly under `out/work`. The files are local evidence, not part of the site. In the verification commands substitute the new names too.

```sh
body="$w/check-creature-poses.json.gz"
pictures="$w/check-creature-views"
node tools/lib/creature-check.mjs "$game" "$visits" "$body"
node tools/lib/creature-plates.mjs "$game" "$visits" "$body" "$pictures"
```

Exit 0 without `--strict` means the record is consistent, not that the creatures pass. Use the exact baseline for this recipe. For a new model preserve this failure, adapt the part map and game pins in a separate test, record fresh cameras and compare with the same approved originals. Do not turn the old pixel counts into targets or reuse these delivery numbers.

## Flat browser, headset and worker checks (lead 941)

Use the [QA 21 clean package](#loading-the-compiled-night-from-a-folder-lead-929) at 8ecbec4 for this [QA 19–21 evidence](kit/mail/lead-941-probe.md). The unchanged package includes a known missing module. The tools pin that failure, the game tree, all 130 built files and the page observer. Changing the game needs a new baseline, never an edit to the old evidence. Use the lead checkout with its locked dependencies. Keep the game clone and original results read-only. Use one guarded job at a time.

### Recheck without visiting a page

These first commands make no browser, headset, network or GPU visit. Use the original collection receipts for the two SHA-256 arguments. The JPG comparison also needs Sharp, ImageMagick 7 and DejaVu Sans regular and bold.

```sh
w=out/work
game="$w/clean311-a"
controls="$w/software323-b"
soft=c50f44778c8f2b1e5d4351e904c3e6b5ecaf4d6de8db999ecbe2fc247dd247ec
bank=b4b8f26f700764c8c11263acca192a492010c6a92fd85a638456881b56cf597c
node tools/lib/probe-time.mjs
python3 -B tools/lib/night_transfer_test.py "$game" "$w/plan323-a.json" "$controls"
node tools/lib/probe-check.mjs "$game" "$controls" "$soft" --software --controls
node tools/lib/probe-load.mjs "$game" "$controls" "$soft" --controls
node tools/lib/probe-pairs.mjs "$game" "$controls" "$soft" "$w/proof233-a" 710 120,600,840,1280 --verify
node tools/lib/static-bank-read.mjs "$w/bank323-a.json" "$bank" --controls
```

- `probe-time.mjs` independently recounts callback intervals, including the lap boundary, slow pictures and hitches. It tests the game and the counter with synthetic times, not measured rates. A gap ends at a position on the route. It does not time the model at that position.
- `probe-check.mjs` reconciles the receipt, revision, tier, renderer, warm-up where used, callbacks, room visits, requests, files, readbacks and JPEGs. Never move a software receipt to a hardware directory. The two cases have distinct schemas. Add `--strict` to the software command to verify it returns 2 even on good data.
- `probe-load.mjs` matches redraws by frame. It checks shadow counts and compares the remaining triangle differences with all subsets of the nine full/light indexed meshes. This is **not** a record of which objects were visible. It also measures three fixed 8 × 32 strips on each native Lobby JPEG, at (618,344), (634,344) and (650,344), top left origin. For each strip take the mean of (2126 R + 7152 G + 722 B) / 10000. Subtract the average of the two sides from the centre. Move all three strips together by every integer pair from −2 to +2 pixels in both axes. These overlapping samples check sensitivity to placement, not 25 independent observations.
- `probe-pairs.mjs` makes a caption outside each unchanged-size image. No extra exposure or crop. It verifies both the source and the exported files. For a new set, omit `--verify`, give an unused folder in `out/work` and a new starting picture number. Recheck the exports before looking at them at full and phone size.
- `static-bank-read.mjs` checks all channel hashes, lengths, cue metadata, first completion, exact requests and fallback counts. Add `--strict` to get 2 for the reproduced R449 failure. Rerun the four original QA 21 readers as well; the isolated worker alone can never pass the game. Assertion errors are not strict verdicts.

### Recover missing local inputs only

Choose unused outputs. Run the browser commands only for a missing visit. Do not overwrite a failed visit. The short control is for pictures and checks only. Its two laps of two frames are not the hardware walk. Each selected viewpoint is requested afterwards on the full 1,800-frame path.

```sh
node tools/lib/probe-plan.mjs "$game" "$w/check-walk-plan.json"
node tools/lib/probe-local.mjs "$game" "$w/check-walk-software" --cold
node tools/lib/static-bank.mjs "$game" "$w/check-bank.json"
```

Use the new paths and collector hashes for the readers. The plan digest covers compact JSON without the terminating newline. The other two input pins cover the actual file bytes. `static-bank.mjs` runs an in-memory Vite build with a virtual entry and the real bank. It exercises the worker constructor injection point; it does not repair or serve an altered game. Compare a bundled module at two mounts with the unbundled module, no worker and a constructor that throws. No playback or saved sound.

### Real hardware is a different test

The flat route uses `?mode=probe&tier=desktop&warm=1` and `?mode=probe&tier=quest&warm=1`. Only live mode installs XR in [main.js](src/main.js). The headset route is `?mode=live&probe=1`, followed by entering VR and starting the walk in the headset. Read [the headset implementation](src/xr/probe.js). Record the device report, both-eye size and actual clocks separately. An emulator, a flat Quest graphics page or a cloud GPU cannot decide QA 19.

For future **authorized** managed work follow [Addendum 02](kit/addenda/02-cloud-gpu.md) and the current managed job instructions. Do not resubmit job 323, reuse its storage, retry the denied file or interpret its elapsed job time as a rate. The code in this revision is the **next transport**, tested offline only.

1. Confirm the stop and return routes first. Use a new tag, one T4, no retries, no public endpoint. Provide `HORROR_GAME` (the read-only checkout), `HORROR_PLAN` (fresh verified plan), `tools/lib/night_probe.py` and its sibling `probe-browser.js`. The job sends only the verified compiled game as its site. It checks the actual WebGL2 renderer and a pilot draw before two full walks per setting. The observer never reads the canvas during a timed lap.
2. Keep the app, function call, tag, volume and paths private. `night_wait.py` waits on that same call with `call_id`, `tag` and a new `out` under `out/work`. Always stop the application when done. A locator is not a report. `night_transfer_test.py` tests the capped report and locator paths offline without loading service decorators. It does not demonstrate a successful managed return.
3. Only after an authorized return, run `node tools/lib/probe-check.mjs GAME RESULT_DIRECTORY RECEIPT_SHA --timing-only --controls` on a directory holding only the returned `result.json`. Timing alone is not a full receipt. Verify the report and every original JPEG together using `--controls --strict` instead of `--timing-only`. Do not substitute a computed local hash for the receipt or a software redraw for a missing JPEG. Keep the raw clocks. A flat hardware result is limited to that browser, card, resolution and build.

## Hiding with a tracked grip (lead 942)

[Findings by hiding spot](kit/mail/lead-942-hands.md). The [earlier flat walks](#entering-and-leaving-cover-lead-933) prove that the use action works. They are not evidence of how it was earned. These tests distinguish a moving controller from a stationary one carried by a stick walk or turn. They use the [pinned game](#loading-the-compiled-night-from-a-folder-lead-929) and its actual XR input, rig, hands, interaction and night modules. The browser checks use its compiled page unchanged.

### Read the saved evidence first

Run in Bash at the lead root, one job at a time. Use the clean comparison checkout and unmodified reports, not the lead's current dist. Check free space before each job. None of these readers needs a running site or a new hardware job.

```sh
w=out/work
game="$w/clean311-a"
walk="$w/walk315-b.json"
matrix="$w/grips324-a.json"
inputs="$w/inputs324.gz"
turns="$w/turns324.gz"
eyes="$w/eyes324-a"
stereo="$w/rendered324.json"
xr="$w/accept301/out/work/xrtest-part-1-of-3.json"
booth="$w/booth-first/study.json"
pages="$w/proof234-a"
node tools/lib/xr-shelter-check.mjs "$game" "$walk" "$matrix" --mutate
node tools/lib/xr-shelter-inputs.mjs "$game" "$walk" "$matrix" "$inputs" --read
node tools/lib/xr-shelter-turn.mjs "$game" "$walk" "$matrix" "$turns" --read
node tools/lib/xr-shelter-rendered.mjs "$game" "$walk" "$eyes" --read "$stereo" "$xr" "$booth"
node tools/lib/xr-shelter-rendered.mjs "$game" "$walk" "$eyes" curtain-turn
node tools/lib/xr-shelter-plates.mjs "$game" "$walk" "$matrix" "$inputs" "$eyes" "$stereo" "$pages" --read
```

On this revision add `--strict` to each of the first three reader commands separately to ask the gameplay questions. They return 2 for R425 (walking alone), R462 (hinged handle separation) and R425 (artificial turning), respectively. A reader that reproduces a defect is not a game pass. Other failures need investigation. The stored four-visit report and the additional turn check are separate. The turn check pins this particular reproduction, not a proposed repair. Adapt the reproduction deliberately for a later revision. Do not move the target or weaken the negative controls to get a pass.

### Collect only what is missing

For a new run, choose absent paths. Keep the old walk, XR part and booth record. For a different checkout the historical pins need review. The four-seed matrix itself uses no browser. `xr-shelter-stick.mjs` starts every route at the desk, follows the walkable floor, approaches the grip and records body steps. `xr-shelter-trials.mjs` sends controller positions, axes and button levels. It never assigns the player, focus, open state or result. Distinct control routes are not extra successful hand visits.

```sh
matrix="$w/grips-new.json"
inputs="$w/grips-inputs-new.gz"
turns="$w/grips-turns-new.gz"
eyes="$w/grips-eyes-new"
stereo="$w/grips-stereo-new.json"
pages="$w/grips-pages-new"
node tools/lib/xr-shelter-trials.mjs "$game" "$walk" --report "$matrix"
node tools/lib/xr-shelter-check.mjs "$game" "$walk" "$matrix" --mutate --save "$w/grips-check-new.json"
node tools/lib/xr-shelter-inputs.mjs "$game" "$walk" "$matrix" "$inputs" --reconstruct
node tools/lib/xr-shelter-turn.mjs "$game" "$walk" "$matrix" "$turns" --save
node tools/lib/xr-shelter-screen.mjs "$game" "$walk" --plan locker-picture locker-stick curtain-picture curtain-stick curtain-turn
mkdir "$eyes"
for visit in locker-picture locker-stick curtain-picture curtain-stick curtain-turn; do
  df -Pk .
  node tools/lib/xr-shelter-screen.mjs "$game" "$walk" "$eyes" "$visit" || break
done
node tools/lib/xr-shelter-rendered.mjs "$game" "$walk" "$eyes" --save "$stereo" "$xr" "$booth"
node tools/lib/xr-shelter-rendered.mjs "$game" "$walk" "$eyes" curtain-turn
node tools/lib/xr-shelter-plates.mjs "$game" "$walk" "$matrix" "$inputs" "$eyes" "$stereo" "$pages" --make
```

Use local Playwright, IWER 2.9.2, WebGL2 and two 640-pixel square eyes. Enter starts the night. Hold at zero before XR, then advance in the game's normal body steps. The button and pose replay needs access to the XR runtime; a keyboard-only browser driver cannot supply those inputs. Sound is explicitly off. Do not infer a clean sound package, headset speed, human timing or recognition. Check the body transition and the rule event, not the edge colour. The reader compares raw poses, final player state, local response hashes and the two eye buffers. The image recipe uses Sharp and ImageMagick with DejaVu Sans, no text over game pixels. The four JPGs are reproductions of 714–717, not numbers for reuse.

On the separate `curtain-turn` visit, check steps 579 to 595 and 709 to 729. At 60 body steps per second the selected 90°/s setting gives 1.5° per step. The input turns 24° into cover and 30° out. The displayed rig retains the prior step's yaw. Compare its orientation to the previous input but reproject the controller with the current input. In both intervals the physical-space pose, the head and the feet stay fixed. The guard must actually become hidden at 676 and free again at 781 for this failure to count. Inspect `out-cross` in both eyes for R463, separate from picture 717's deliberate hand exits.

## Opening the fire doors by hand (lead 943)

[Measured results](kit/mail/lead-943-doors.md) · [R305 and the other requests](kit/REQUESTS.md) · [What a push means, ruling 3](kit/mail/lead-249-vr-builder.md). The test is about crossing the museum at a run, not unlocking a door. Separate the start of the swing, the eye passing the hinge plane, the body changing rooms and the rules reporting a bang. Those are four different events.

### Check the saved routes

Use Bash from the lead root. Keep the [pinned checkout](#loading-the-compiled-night-from-a-folder-lead-929) and its compiled page separate from the lead scripts. These commands are job bodies. Run one at a time, with the project lock, time limit and free-space check before each. The readers do not start a browser or require an audio bank.

```sh
w=out/work
game="$w/clean311-a"
raw="$w/approaches325.gz"
table="$w/compared325.json"
images="$w/doors325-a"
rendered="$w/rendered325.json"
paths="$w/paths325.json"
pages="$w/proof235-a"
rooms=(hall workshop dock antiquities)
node tools/lib/xr-door-check.mjs "$game" replay "$raw" "$table"
node tools/lib/xr-door-rendered.mjs "$game" "$images" read "$rendered" "${rooms[@]}"
node tools/lib/xr-door-paths.mjs "$game" "$raw" "$table" read "$paths" "$images" "${rooms[@]}"
node tools/lib/xr-door-plates.mjs "$game" "$images" "$rendered" "$paths" "$pages" --read
```

`read` in place of `replay` on the first line checks the retained commands, samples, controls and summary without regenerating the routes. The full replay must match each route digest, including its game inputs and path. The other readers check the browser against the modules, the sound table against the events and the crops against the original eye buffers. Use the same tool versions to reproduce encoded bytes. Output paths from the lead's workspace are not required in a fresh clone: create new ones with the next recipe.

### Collect new evidence only when needed

The seven `xr-door-` lead scripts below are distinct from the older `xr-door-read.mjs`. The game checkout, Vite, Sharp, IWER 2.9.2, Chromium with WebGL2, Playwright, ImageMagick and DejaVu Sans are required. The compiled night and its input hashes must match; to test a different game, review the pins, the alarm on that seed, and the assertions first. Choose absent paths. Do not overwrite an existing visit. These commands reproduce the historical pages, not new delivery numbers.

```sh
w=out/work
game="$w/clean311-a"
raw="$w/door-new.gz"
table="$w/door-new.json"
images="$w/eyes-door-new"
rendered="$w/door-rendered-new.json"
paths="$w/door-paths-new.json"
pages="$w/door-photos-new"
rooms=(hall workshop dock antiquities)
node tools/lib/xr-door-check.mjs "$game" make "$raw" "$table"
for room in "${rooms[@]}"; do
  df -Pk .
  node tools/lib/xr-door-screen.mjs "$game" "$images" "$room" || break
done
node tools/lib/xr-door-rendered.mjs "$game" "$images" save "$rendered" "${rooms[@]}"
node tools/lib/xr-door-paths.mjs "$game" "$raw" "$table" make "$paths" "$images" "${rooms[@]}"
node tools/lib/xr-door-plates.mjs "$game" "$images" "$rendered" "$paths" "$pages" --make
```

1. `xr-door-route.mjs` drives the inputs from the desk. Use seed 425, which starts the fire alarm before the first wake. No placement in the room, time seek, edited fault, staged creature or call to swing a door. Approach each pair from both sides. First keep the feet still; independently move a controller across the depth or side limit, or keep both hands out. After the doors have shut, run 2.8 m straight through with the two controllers held back. Only the player is in range at the start of the second opening.
2. `xr-door-check.mjs` checks the 60 Hz body steps and 4 Hz rule ticks separately. The animation is evaluated from world positions. For a reach, compare both leaves at every step of the 15-step swing and 36-step return against those of the body-led passage. Also check the actual glass and metal instance transforms. A button or the guard's feet cannot supply the first push. Check the absent copies at the 15 other openings, not invented angles for them.
3. `xr-door-screen.mjs` serves the original local package and drives the compiled page with emulated controller positions, axes and thumbstick presses. Enter starts the night. Hold at zero before entering VR. Never set a player coordinate, angle, focus or event on the page. The two 640 × 640 eyes and the GL samples must agree on the same frame. `xr-door-rendered.mjs` checks requests, poses, the tracked hand roles, rule beats, door angles, snapshots and both decoded eyes. Corrupt copies of individual readings must fail.
4. `xr-door-clearance.mjs` compares the drawn index end or the beam origin with all the glass and metal triangles in both panels at the recorded angle and again as if shut. The trigger instead uses the grip position or the beam origin measured from the shut hinge plane. The raw field `lens` is the flashlight model's foot, not its beam origin. These are point distances, not a collision test of every vertex of a glove or light.
5. `xr-door-paths.mjs` checks sight each way between two fixed floor nodes, then reads the route and filter at nine stages. The alarm, not the swing, sets the audio filter. Check `fire door bangs` against the changed room on the rules clock and pass the recorded event through the existing cue table. Sound is off in the page. The check proves a cue request, not playback, audibility or what a player could see through glass.
6. At every body step of the run, express the eye centre, free grip and beam origin in each moving panel's local frame. Measure the horizontal distance to the enclosing rectangle from the loaded glass and metal bounds. Check the same points against that rectangle kept shut as a control. Count the first fully open step, first body crossing and first eye crossing separately. These point samples are not a continuous collision test or a claim about an entire hand or headset.
7. `xr-door-plates.mjs` places unscaled crops of the eye buffers between separate captions and checks the pixels before JPEG encoding. The source replay also identifies the selected action on the Workshop approach. Confirm its words in both eyes. The first two sheets show both eyes. The next two compare left-eye views on different visits. The Loading dock view looks into the dock from the Service corridor. No relighting or retouching. The frames do not measure a headset's speed or comfort.

## Throwing, dropping and breaking (lead 944)

[What failed and what the pictures show](kit/mail/lead-944-throws.md). These are lead checks of the rough game at 8ecbec4. They do not change the game or replace the original XR test. Reproducing a failed check is not a gameplay pass.

### Replay the saved evidence

Run at the checkout root with its installed packages and a clean, compiled copy of the pinned game. Verify the game inputs and leave the original output paths alone. The reports, source images and captures are local. If one is unavailable, follow the collection recipe instead of writing to an old directory.

```sh
w=out/work
game="$w/clean311-a"
raw="$w/flights326.gz"
images="$w/casts326-a"
stereo="$w/rendered326.json"
reach="$w/retake326.json"
solid="$w/solids326.json"
sweep="$w/sweep326.json"
pages="$w/proof236-a"
node tools/lib/throw-check.mjs "$game" "$raw" --read
node tools/lib/throw-rendered.mjs "$game" "$raw" "$images" "$stereo" --read office lobby hall
node tools/lib/throw-reach.mjs "$game" "$raw" "$reach" --read
node tools/lib/throw-blockers.mjs "$game" "$raw" "$images" "$solid" --read
node tools/lib/throw-sweep.mjs "$game" "$raw" "$solid" "$sweep" --read
node tools/lib/throw-plates.mjs "$game" "$raw" "$images" "$stereo" "$solid" "$reach" "$pages" --read
```

Use `--strict` instead of `--read` on the reach, blockers and sweep lines for the failing checks. Status 2 means the reader matched the historical failure. An assertion or a missing file is not that result. Several assertions intentionally pin the old defect. Keep the original record and compare a repaired build separately. Do not suppress a changed observation by relaxing a limit.

### Collect a new set if the local reports are absent

Use the same game, Three, Vite, Playwright, WebGL2 Chromium, IWER 2.9.2, Sharp, ImageMagick and DejaVu Sans. Use one job at a time with the disk guard. Start with an unused path. Each visit writes its own directory. These commands reproduce the sheets with their original numbers. Do not reuse a number to send a new picture.

```sh
w=out/work
game="$w/clean311-a"
base="$w/throw-new"
mkdir "$base" || exit 1
raw="$base/flight.gz"
images="$base/eyes"
stereo="$base/screen.json"
reach="$base/grips.json"
solid="$base/office.json"
sweep="$base/rooms.json"
pages="$base/photos"
node tools/lib/throw-check.mjs "$game" "$raw" --make
for room in office lobby hall; do
  df -Pk .
  node tools/lib/throw-screen.mjs "$game" "$images" "$room" || break
done
node tools/lib/throw-rendered.mjs "$game" "$raw" "$images" "$stereo" --make office lobby hall
node tools/lib/throw-reach.mjs "$game" "$raw" "$reach" --make
node tools/lib/throw-blockers.mjs "$game" "$raw" "$images" "$solid" --make
node tools/lib/throw-sweep.mjs "$game" "$raw" "$solid" "$sweep" --make
node tools/lib/throw-plates.mjs "$game" "$raw" "$images" "$stereo" "$solid" "$reach" "$pages" --make
```

1. `throw-lab.mjs` hashes the source modules and loads the real models and the corridor cart. `throw-controls.mjs` starts at the desk on seed 425. Follow the existing walk to each item, turn in place, then aim and release. Use both hand assignments and an ordinary mouse. The desktop events run through the game's parser on Node event targets, not a physical mouse. No teleport, placed prop, altered simulation or forced catch.
2. `throw-line.mjs` predicts a discrete 60 Hz arc and checks each proposed horizontal step against the sight grid. Reconstruct the release by undoing the first free step, including gravity. Account for the last interval of hand movement. Compare the object's base and the grip separately. A path called `open` passed the grid test only.
3. `throw-check.mjs` runs a matched hold for each release. Check the two clocks, real instance transforms, event position and landing cue. An object can say “where it landed” while still in flight. Check the air flag, height and first broken or settled step. A cue request is not proof of playback or of the Listener's response. See [lead 935](kit/mail/lead-935-noise.md) for the separate chase comparisons.
4. `throw-screen.mjs` captures two eyes of an emulated Quest 3 in the compiled game. `throw-rendered.mjs` matches the controls, prior display yaw during a turn, current input yaw, offer, object transforms, samples, events, network replies and decoded eyes. Its negative controls alter copies of the record. Sound is off. No headset speed, playback, comfort or visibility score follows from a picture.
5. `throw-reach.mjs` repeats each stationary drop with a fresh squeeze at five poses, including just inside and outside horizontal reach. Check the still hand before and at the squeeze. Compare the broken shapes with the intact controls. Do not infer 3D contact from the horizontal distance.
6. `throw-blockers.mjs` tests the office throw against the actual locker and wall. Cast from each eye to distinct vertices and triangle centres of the whole and broken forms. These are geometric samples, not rendered pixel counts. `throw-sweep.mjs` checks centre segments against selected fixed surfaces of each launch room, verifies each front-face intersection and keeps a shorter ray as a control. This is not a volume sweep of the object or a test of every moving prop.
7. `throw-plates.mjs` puts captions outside four unscaled stereo crops per page. It checks the source pixel hashes and the crops before compression, then checks the decoded JPG dimensions and bytes on replay. No relighting or cleanup of the game's prompts.

## What the title says after a night (lead 945)

Start with [the report comparison](kit/mail/lead-945-reports.md). These are two different tests. The clock check runs against the current source with no browser. The replay checks the exact evidence for the [pinned game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). A match to the old run is not a pass on R450.

### Check a candidate clock first

```sh
node tools/lib/report-books.mjs --clock
```

At 4 Hz the 720-second night has 2,880 possible rule times before dawn. Compute whole minutes from the integer tick number and the configured duration, not by calling the game's formatter twice. Check the last possible catch at 719.75 s separately from the 6 AM exception for a non-catch. The extra 12-second sweep is an arithmetic control for the short test, not a played night. Exit 2 on the old formatter means a wrong minute. An assertion, missing file or exception is not that result.

### Reopen the saved nights

Use a clean, separate checkout with the production package intact for `game`. Run at the lead checkout's root, with one heavy process at a time. To recover missing inputs, follow the sections on [nine catches](#nine-consecutive-catches-lead-926), [the office locker](#waiting-out-the-night-in-the-office-lead-928) and [the win at dawn](#reaching-6-am-with-all-three-repairs-qa-1). Keep each folder complete. Do not splice a title from one run onto the doors of another.

```sh
w=out/work
game="$w/clean311-a"
loss="$w/locker-one"
win="$w/sun320-a"
nine="$w/catches-chain-b"
visits="$w/title327-b"
report="$w/reports327.json"
pictures="$w/proof237-a"
node tools/lib/report-read.mjs "$game" "$visits" "$loss" "$win" "$nine" "$report" --read
node tools/lib/report-plates.mjs "$visits" "$loss" "$win" "$nine" "$report" "$pictures" --read
node tools/lib/report-read.mjs "$game" "$visits" "$loss" "$win" "$nine" "$report" --strict
```

The reader checks the package identity, response log, local-only requests, game state, event order, report text, history and original lossless pixels. It must reject changes to copies of the evidence before accepting a receipt. Both reader modes must recompute the exact same file. Exit 0 from `--read` means that the evidence is intact. Expect exit 2 and R450 from `--strict` on the pinned game. Never change a historical receipt to make a candidate pass.

### Record only what is missing

Set the first five variables above. Use fresh paths for a new collection. Keep the browser, fonts, IWER 2.9.2, Sharp, ImageMagick and DejaVu Sans versions with the measurements. Use the disk guard, one command at a time, and check each exit before continuing. The picture numbers in this reproduction are historical, not numbers to send again.

```sh
base="$w/report-new"
mkdir "$base" || exit 1
visits="$base/visits"
report="$base/check.json"
pictures="$base/pictures"
node tools/lib/report-route.mjs
for key in edge early late; do
  df -Pk .
  node tools/lib/report-flat.mjs "$game" "$visits" "$key" || break
done
node tools/lib/report-fit.mjs "$game" "$visits" "$loss" "$win" "$nine"
node tools/lib/report-xr.mjs "$game" "$visits"
node tools/lib/report-xr.mjs "$game" "$visits" --cut
node tools/lib/report-read.mjs "$game" "$visits" "$loss" "$win" "$nine" "$report" --make
node tools/lib/report-plates.mjs "$visits" "$loss" "$win" "$nine" "$report" "$pictures" --make
```

1. `report-route.mjs` predicts a walk on seed 5. `report-page.mjs` serves the inspected files. `report-flat.mjs` sends browser input, not a position, outcome or replacement clock. The display loop is stepped. Preserve every body step and rules update even when intermediate drawings are small or skipped. The event times are game times, not real-time performance. A trusted browser event driven by a script is not a person completing QA 17.
2. `report-evidence.mjs` compares each desktop callback with the forecast and checks a key repeat or a mouse release across the cut. Count fully coloured glyph pixels separately from antialiasing and the room visible through the title. Treat the sampled text-to-neighbour brightness ratios as descriptions of this picture, not accessibility ratings. A matching wrong time in both the report and the saved history is still wrong.
3. `report-fit.mjs` puts the empty line and eleven retained lines on a clean title with Settings shut. `report-layout.mjs` checks individual line rectangles, frontmost elements and actual wheel travel. A layout named “scrolled” can fit without needing to scroll. These are presentation controls with no played nights or history.
4. `report-xr.mjs` uses the left stick and the right trigger. `report-helmet.mjs` checks the held trigger through five seconds on the returned title, then a release and fresh press. The extra visit stops at the return. Compare identical rule rows and inputs up to the boundary, excluding the number of drawings. The old tag `black` is step 84, not a promise about colour: the desktop draws half a step later, held XR at the step. Test both eyes at 84, 85 and 179 and the title state at 180. The board texture, the submitted eyes and comfort in a real headset are three different things.
5. In the two dawn archives, check the shutter on both sides of each photograph. `doors` stays in the closing scene. `words` crosses the transition and cannot establish the last visible frame. `back` stays on the title. The sheets use the first and third only. Captions sit outside the crops, with no replacement of the reported time, relighting or sharpening.

## What survives a reload and when the minute turns (lead 946)

The [play notes and findings](kit/mail/lead-946-comfort.md) separate two problems. R445 is whether a preference survived a refused write. R442 is losing a creature inside the optional dark border. The first can pass while the second still fails. R450 follows the time from the same session into the tablet, title and stored history.

Use the checked-out lead tools for this record. Keep two clean, separate working copies with their own compiled packages: the previous game at `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61` and the tested merge at `b0c02c40e28e507917801d1e70f5a5d059040382`. Neither the development server nor building a later records commit gives the same script stamp. `comfort-release.mjs` checks the revision, clean tree, HTML, JS and manifest for each. Do not leave local Film-only files in the web package. Run one command at a time with space checked, a new output folder per capture, and the original reports kept for comparison. In the lead workspace the input names are as follows:

```bash
w=out/work
old="$w/clean311-a"
new="$w/trial328"
a="$w/comfort328-a"
b="$w/comfort328-b"
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
node tools/lib/comfort-xr.mjs "$old" "$a" right 640
node tools/lib/comfort-flat.mjs "$old" "$a"
node tools/lib/comfort-xr.mjs "$new" "$b" left 320 --align-title
for id in right flat left; do
  dir="$a"; game="$old"
  if [ "$id" = left ]; then dir="$b"; game="$new"; fi
  node tools/lib/comfort-read.mjs "$dir" "$id" "$w/${id}328.json" --make "$game" || break
  node tools/lib/comfort-read.mjs "$dir" "$id" "$w/${id}328.json" --read "$game" || break
done
node tools/lib/comfort-read.mjs "$a" right "$w/right328.json" --strict "$old"
node tools/lib/comfort-read.mjs "$b" left "$w/left328.json" --strict "$new"
```

1. `comfort-page.mjs` opens a disposable, isolated Chromium origin. Never use a player's profile. Each case is one initial navigation and four real reloads. Change options using the controls. Fill a separate test key until one more ASCII character triggers a quota error. Do not inject a settings value, replace the storage methods or mistake a successful read for a write. Compare the choice in force and the stored string, free the test space, reload, change the row again, then reload again. A rejected save is not a request to keep retrying in the background.
2. In the old standing case, expect exit 2 only from the strict warning check. The turn is a staged visibility control, not a natural chase: keep the camera, light and step fixed, remove only the Statue body, then put it back. Check each eye and exact restoration. In the seated case hold the loading title's time, release it at zero before VR gameplay and keep the calibration text. Test both what the board draws and what reaches the submitted stereo image. A matching pixel or an emulator is not a comfort judgement. On desktop check the actual click labels and locked mouse motion; do not infer audible gain from the number shown.
3. Run `node tools/lib/report-books.mjs --clock` and `node tools/lib/xr-edge-settings.mjs --require-truthful-save` from the candidate for the fast checks. `comfort-nights.mjs` needs the loss from lead 928, win route, engine comparison and visit from lead 938, and the three old desktop catches from lead 945. Match each engine to its own recorded inputs, then compare the same paths, cues, outcomes and every tick across builds. Compute the expected minute from the integer tick, separately from the game. The final non-catch is dawn; a catch there still uses elapsed time.
4. `comfort-dial.mjs` samples Camera 4 before, at and after 24, 26 and 28 seconds. Compare the clock string, the drawn numerals and the actual projection, not a whole room from different viewpoints. The event at body step 1320 takes effect after the observer at 22 seconds. `comfort-time.mjs` reopens the controls from lead 930 or 945 and the revised visits. The catch reader checks the same route, stored clock, report, key handling and digit mask. No clock, catch or outcome is injected.

```bash
node tools/lib/comfort-nights.mjs "$new" "$w" "$w/nights328.json" --make
node tools/lib/comfort-dial.mjs "$new" "$w/dial328-a"
node tools/lib/comfort-time.mjs "$new" "$w/tablet312-b" "$w/dial328-a" dial "$w/dial328.json" --make
node tools/lib/report-flat.mjs "$new" "$w/title328-a" edge
node tools/lib/comfort-time.mjs "$new" "$w/title327-b" "$w/title328-a" edge "$w/edge328.json" --make
node tools/lib/comfort-plates.mjs "$w" "$w/proof238-a" --make board dial edge
```

For the paired checks repeat the reader commands with `--read` instead of `--make`. Omit `edge` from the last command until that visit is verified. For a separate stereo catch use `report-xr.mjs` with the new build and visit folder, then the same time reader with `xr` instead of `edge`. Only include a verified visit in a comparison. The plates record their exact selection, uncompressed pixels and JPEG hashes. They are a recipe for these retained captures, not an expectation of identical archive hashes from new browser profiles. Playback is disabled in these controls.

## Seeing a threat while turning and reading the speed test (lead 947)

The [results](kit/mail/lead-947-probe.md) distinguish a missing picture, a missing figure within a picture and a misleading number on the screen. Test these separately. This is a local comparison, not a request to visit a public site, start a GPU job or run a real headset at a synthetic speed.

Use the tools from this record. Keep three separate clean production builds with their own commit stamps and no extra files in `dist`. The original Great Hall turn is from `8ecbec4b6e2a602e7b6b7004517f0bd011d29b61`; the old speed test and corrected night clock are from `b0c02c40e28e507917801d1e70f5a5d059040382`; the new turn and speed test are from `530048b18b8f6b8569e7152b405a6eb2fdb5c905`. Use one job at a time. Do not regenerate a retained visit in place. Check space before each command. For saved evidence skip capture and creation commands, not the readers.

```bash
w=out/work
hall="$w/clean311-a"; clock="$w/trial328"; testgame="$w/trial329"
for game in "$hall" "$clock" "$testgame"; do
  node tools/lib/comfort-release.mjs "$game" || break
done
for check in probe-laps probe-stops; do
  node "tools/lib/$check.mjs" "$clock" --baseline || break
  node "tools/lib/$check.mjs" "$testgame" || break
done
```

`probe-laps.mjs` checks synthetic timestamps, including zero, empty laps and a long gap between laps. A lap's rate is its number of usable intervals divided by their total seconds. Do not invert the median frame time. `probe-stops.mjs` reads the pure selector from the specified checkout. Ask for the highest triangle count and highest call count in every possible order, including a repeated index. Require both indices in the nine distinct places. In the old control expect the first request to be lost only when it already opens the same hold as the second, different request. These are planning tests, not millions of rendered views.

### Repeat the held turn

Reuse the two aligned controls from [lead 923](#the-third-vr-visit-and-the-optional-border-lead-923). If absent, run the same capture on `"$hall"` at 320 with tag `hall-match` and at 800 with tag `hall-large`. The output tag becomes the folder name with `edge-` in front. Do not use a control recorded with a free-running title.

```bash
node tools/lib/xr-edge-live.mjs "$testgame" --plan
node tools/lib/xr-edge-pair.mjs --self-test
node tools/lib/xr-edge-live.mjs "$testgame" hall-329-low 320 --align-title --pack-rgb
node tools/lib/xr-edge-live.mjs "$testgame" hall-329-high 800 --align-title --pack-rgb
for mode in --make --read --strict; do
  node tools/lib/xr-edge-return.mjs "$w/edge-hall-match" "$w/edge-hall-large" \
    "$w/edge-hall-329-low" "$w/edge-hall-329-high" "$w/turn329.json" "$mode" || break
done
```

Use the original light, six-metre sightline, held drawing angle of 40.5° and right-stick input. For each of the three stand-ins compare present, removed and restored at a single simulation step. Match the held states across versions. At each size require all 27 non-moving-border controls to match byte for byte and only nine turning frames with the border on to change. Check both eyes separately, not a crop of the combined image.

The old border must erase a real signal, not cover an empty view. On the new one check all 16 offsets of the figure grid and an unchanged clear centre. For each eye compare the falloff against a smooth fade between radii 0.55 and 1, taking at most 45% of the encoded channel value. Test all three channels per pixel (tolerance two levels) and six distance bands (absolute ratio error at most 0.01). `--strict` rejects a missing signal or a failed fade check. The comparison does not test dark-adapted human recognition, tracking comfort or the final creatures.

### Separate a target from an observation

```bash
for tag in 328 329; do
  g="$w/trial$tag"; dest="$w/walk$tag-a"; report="$w/walk$tag.json"
  node tools/lib/probe-headset.mjs "$g" "$dest" || break
  node tools/lib/probe-headset-read.mjs "$g" "$dest" "$report" --make || break
  node tools/lib/probe-headset-read.mjs "$g" "$dest" "$report" --read || break
done
```

The observer records callbacks on a flat page, then on entering emulated VR. Keep the trigger held at entry, release it to arm the board and make a fresh press. Finish both laps before collecting result pictures. The short test uses 12 frames per lap, four per place, with a black frame and a rise frame per place. It has five changes across both laps. Do not substitute that timing for the normal 1,800 frames per lap, 200 per place, 12 black and 22 rising. These changes of viewpoint are for this test only. The game still moves with the sticks.

Recount times for each lap, check both selected workload peaks and compare the recorded left-eye path with the planned stops. Check the actual board text, line bounds and the selectable report after leaving VR. A flat Quest graphics pass estimates two eyes; the headset path counts both. The browser's nominal display interval, the setting's target, observed callback rate and a player's experience are different things. Do not claim hardware results from SwiftShader.

### Catch and picture receipts

For the separate R450 check, use the previous stereo run from [lead 945](#what-the-title-says-after-a-night-lead-945) and the **clock** build, not the later border build. Keep the same seed, release the light at 60.50 seconds and match the inputs through the next start. Check the board and the stored history, not the time of the screenshot. The last two commands use the verified visits for all four sheets.

```bash
node tools/lib/report-xr.mjs "$clock" "$w/title329-a"
node tools/lib/comfort-time.mjs "$clock" "$w/title327-b" "$w/title329-a" xr "$w/xr329.json" --make
node tools/lib/comfort-time.mjs "$clock" "$w/title327-b" "$w/title329-a" xr "$w/xr329.json" --read
node tools/lib/probe-plates.mjs "$w" "$w/proof239-a" --make
node tools/lib/probe-plates.mjs "$w" "$w/proof239-a" --read
```

The sheet record gives each input digest, crop, placement, enlargement, caption band and JPEG checksum. Captions are outside game pixels. Only the title details are enlarged, using nearest neighbours. Check each JPEG at full size and phone width. New browser visits may have different timings; require consistency with each visit's own timestamps rather than rewriting a previous receipt.

## Checking the sound worker in the packaged game (lead 948)

This [R449 check](kit/mail/lead-948-packed-bank.md) separates successful background work from successful recovery on the page. Both paths can show a title and 216 cues. Neither proves that someone heard anything. This is a local part of [QA 21](kit/09-QA-GAUNTLET.md), not a site release, timing benchmark or headset test.

### Prepare the two production directories

Use the tools from this records commit, not from the older checkouts. Keep the [earlier failing audit](#loading-the-compiled-night-from-a-folder-lead-929) and [its control package](kit/mail/lead-929-static-night.md). The two builds for this comparison are the previous game at `530048b18b8f6b8569e7152b405a6eb2fdb5c905` and Sound 30 at `fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd`. Each needs its own unchanged production directory. The intermediate records commit changed no game inputs.

For a new checkout use a fresh directory, no extra textures or distance table and no previous dependencies or output. Set local Git `core.abbrev` to 7 before the build: Vite embeds the short commit in the script. Check `git rev-parse --short HEAD`; an extra digit changes the script, file name, index and manifest. From each checkout root run `npm ci --offline --no-audit --no-fund` with a populated cache and `npm run build`. Do not serve from the checkout, add the missing module by hand or use a server that returns HTML for a missing script. Run one job at a time with the disk guard. Retain the old and new outputs and outputs of previous runs.

```bash
w=out/work
old="$w/trial329"; new="$w/trial330"
ref="$w/bank323-a.json"
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
node tools/lib/static-bank-read.mjs "$ref" b4b8f26f700764c8c11263acca192a492010c6a92fd85a638456881b56cf597c --controls
```

If the last file is unavailable, recreate it using `node tools/lib/static-bank.mjs "$w/clean311-a" "$w/check-bank.json"` on the **original** `8ecbec4` control in the same browser, and set `ref` to the result. The old control must still fail as a game. Its isolated, page-only visit supplies a separate reference for every cue. Do not repoint the old failure tests at the new worker.

### Collect only missing observations

The following names refer to the retained run. Use unused folders for any new visits and update the reader arguments to match. Run the first command once to compare all files and exercise injected constructors, including repeated signals and a partial result followed by an error. The next four commands play the game. The last four stop at the title.

```bash
site="$w/site330"
node tools/lib/packed-bank-package.mjs "$old" "$new" "$w/http330.json"
node tools/lib/static-night-live.mjs "$new" root desktop "$site-root-desktop" native
node tools/lib/static-night-live.mjs "$new" root quest "$site-root-quest" native
node tools/lib/static-night-live.mjs "$new" nested desktop "$site-nested-desktop" native
node tools/lib/static-night-live.mjs "$new" nested quest "$site-nested-quest" native
node tools/lib/static-night-live.mjs "$old" nested quest "$site-before" before
node tools/lib/static-night-live.mjs "$new" nested quest "$site-http" http
node tools/lib/static-night-live.mjs "$new" nested quest "$site-absent" absent
node tools/lib/static-night-live.mjs "$new" nested quest "$site-throws" throws
```

The server allows one loopback origin at either `/` or `/portfolio/Horror%20VR%20Game/`. It serves the directory index and the actual files, without a development server. Only the `http` control omits the worker from the temporary response map. The other two new controls make the constructor unavailable or refuse creation in their own disposable page. No game file changes. A worker error is expected in the first two negative tests, not if creation was impossible.

`packed-bank-observe.mjs` registers listeners before forwarding the actual seed to the native worker and observes writes to the cue cache. It does not supply a cue or call the bank's lazy getter. Require one trusted reply per cue in order, the same objects in the cache, then one completion. Compare each channel's byte digest and length as well as gain, duration, loop flag and name. V8 entry counts from the pinned main script independently identify the message handler, error, fallback, page generator and ready callback. The observation changes the workload. Do not use it to estimate speed.

### Read the evidence without a browser

```bash
site="$w/site330"
visits=("$site-root-desktop" "$site-root-quest" "$site-nested-desktop" "$site-nested-quest"
        "$site-before" "$site-http" "$site-absent" "$site-throws")
node tools/lib/packed-bank-read.mjs "$old" "$new" "$w/http330.json" "$ref" "${visits[@]}" --controls
```

On first creation only, add `--report "$w/read330.json"`. Check the saved file against the digest printed by a second read. Require no fallback on the four clean visits, exactly one on every negative visit and a single ready callback in all eight. Match the expected GET list independently to the server, request filter and browser reports. Check status, MIME type, length, digest, storage, errors, WebSockets and the two later glove requests. The duplicate sight-table load counts twice.

The nested runs use real keyboard and pointer-lock events with holds, not supplied player positions. Select Camera 4 on desktop and Camera 2 on flat Quest graphics, lower the tablet, run through D20, turn and press F twice. Verify positions and requested movement cues independently of the view. Capture the desktop camera and doorway, then the two Quest graphics views at the same pose. The test does not claim the two camera rooms are the same.

```bash
node tools/lib/packed-bank-plates.mjs "$w/read330.json" "${visits[2]}" "${visits[3]}" "$w/proof240-a"
node tools/lib/packed-bank-plates.mjs "$w/read330.json" "${visits[2]}" "${visits[3]}" "$w/proof240-a" --verify
```

Use only the second command on existing sheets. It remakes the pictures in memory and checks the JPEGs, captions, source hashes and selection record. Only the tablet is enlarged, by doubling each pixel. Leave the three full frames at their original exposure and size. Inspect every image at full size and phone width before delivery.

### Check whether a difference comes from the packaging change

Run `node tools/lib/packed-bank-read.mjs --engines "$old" "$new" "$ref"` separately. In Node, regenerate the stand-ins from both releases and compare all rows and assigned levels exactly. Then compare the common result to the earlier Chromium page record. Require identical names, order, loop flags, durations and channel lengths. Report unequal gains and channel hashes, including any overlap. A different hash alone says nothing about the size or audibility of a sample difference.

Use the browser for both the game's reference recording and the offline stem check. The current offline path uses `OfflineAudioContext` in a browser, even when a Node script starts the job. Keep the browser version, seeds, cue files and clock fixed. Do not substitute Node-generated samples or use a cross-runtime mismatch to excuse a same-browser change.

## Where a whole prop stops · R464

- Start: Security office. Before this change the compiled fc1b7bc game opened in the office with the torch on. The original 8ecbec4 test still fails: on 24 of 27 obstructed throws the centre crossed a room surface. Keep that control and its failure. Do not change the movement grid, the sight grid, the aim, the hand-height limit, lighting or the cue rules.
- Take the mugs by the lockers (a jar stands in). Release with the left grip. Watch through the steps when the jar used to disappear behind the side plate. Expect the jar to stay this side of the locker, break at its landing point and create one landing cue, not a second one on wall contact. Look at the actual stereo frames as well as the geometry.
- Repeat the same paths from the office for all nine objects, with both grips and the mouse. Include clear throws, the deliberately obstructed angles and drops. Test the full visible shape between positions, the last descent and the broken shape separately. Check still holds are silent, grips in flight do not collect the object and only intact drops can be picked up again. Compare the Listener’s target with the actual new landing, not the old grid stop.
- Check the compiled game for startup and errors, Settings, movement, torch, tablet and camera selection, interactions, repairs, hiding, catch and dawn. Check the ordinary distribution separately from the local Film textures. Keep real-device performance, sound and comfort separate from desktop and emulated observations.

### Replay the collision and distraction checks

Start with [the original flight test](#throwing-dropping-and-breaking-lead-944). Keep its two failed controls: the strict centre test on `8ecbec4` and the strict full-shape test on `fc1b7bc`. Neither a missing picture nor a thrown exception is an expected failure. The strict control must finish its receipt comparison, then return 2. See [the results](kit/mail/lead-949-contact.md) for the boundaries of the test.

Use the tools at this records commit. For a rebuild, use a clean distribution at the exact game commit, with the seven-character Git stamp and no local Film additions, as in [the worker check](#prepare-the-two-production-directories). The names here refer to retained working copies. The flight archive is the original `throw-check` output, and the sweep is the original `throw-sweep` output. On another machine, reproduce those from lead 944 first. Do not generate the input angles from the trial.

```bash
w=out/work
raw="$w/flights326.gz"; sweep="$w/sweep326.json"
old="$w/trial330"
node tools/lib/comfort-release.mjs "$old"
node tools/lib/throw-contact.mjs "$old" "$raw" "$sweep" "$w/contact331-old.json" --strict
# Expected exit 2 on this control only. Run the following separately.
node tools/lib/throw-contact.mjs "$old" "$raw" "$sweep" "$w/contact331-old.json" --brake
node tools/lib/throw-contact.mjs "$old" "$raw" "$sweep" "$w/contact331-old.json" --rest
node tools/lib/throw-listener.mjs "$old" "$w/contact331-old.json" "$w/hear331-old.json" --read
node tools/lib/throw-outcome.mjs "$w/contact331-old.json" "$w/hear331-old.json"
for room in staff office; do
  node tools/lib/throw-sight.mjs "$old" "$w/contact331-old.json" "$w/visit331-old" "$room" "$w/${room}331-old.json" --read || break
done
```

For missing evidence only, use fresh output paths. Run `throw-contact.mjs` with `--make` before `--strict`. Run `throw-listener.mjs` and `throw-sight.mjs` with `--make` before `--read`. Record a missing room before reading it, one at a time, with `node tools/lib/throw-room.mjs "$old" "$w/contact331-old.json" "$w/visit331-old" "$room"`. The game loads unchanged over loopback. Keep the supplied hand assignment, scene and seed. Do not inject a point of impact.

- `throw-skin.mjs` reads each actual moving instance, including the cart's box, and the fixed plaster, wood, metal, wall, trim, iron and dark groups in the object's own room. It tests triangles through each straight translation, not just at the two endpoints. The final step uses the intact form in motion and the settled form at rest. A level supporting surface touched by the sole within 0.01 mm is not a crossing. An elevated landing needs its own support check. This does not certify glass, nearby rooms, switchable objects, other angles or the trajectory of a separate fragment.
- `throw-contact.mjs` replays every release and a hold twin. It checks the lift, launch and velocity, every game and draw position from release to landing, break, availability, one rule input and one matching cue request. The first five steps of a drop include an in-air squeeze; the fresh squeeze after settling tests pickup. A positive result on contact does not excuse any movement on an open control.
- `throw-listener.mjs` finds an actual first wake on an unmasked, quiet patrol. It waits without moving the player, then runs a release and a held control at that seed. The rules inputs must match except for the throw. A second simulation traces the same inputs. Require the heard event, approach to the landing node and search there, not just a changed creature position or a sound request. Check the original immediate run by hash, then compare every delayed position, swing duration and velocity at the existing numeric tolerance. Keep the raw hashes and report the largest differences.
- `throw-outcome.mjs` distinguishes a new landing position from a new navigation goal and a different listening window. A new position may still have the same nearest reachable node. Never call two different patrols a matched pair.
- `throw-sight.mjs` matches each browser trace and network reply to the compiled build, then casts from both eyes to the object's vertices and triangle centres. It tests only front faces of metal and plaster. Rays are not pixels. The browser sound setting is off. Neither this visit nor a cue in a rule trace proves audibility.

### Where could the object come to rest?

The two diagnostics above are **not game outcomes**. They use the first intersecting step on each of the 27 obstructed paths, then try cancelling horizontal movement one whole step earlier at a time. The origin and the vertical path up to the apex do not change. No bouncing, rolling, slipping or rotation is simulated.

- `--brake` requires space through the entire descent to the floor. Each pair is the number of obstructing faces during the fall and at rest. `null` means even stopping at release would not give a clear floor landing.
- `--rest` on the control also considers the first surface encountered on the way down. Each trial prints the brake step, height in metres, obstruction counts on the rise and at rest, maximum remaining drop and whether that stop worked. Each disconnected piece of the broken mesh is checked separately. For a tilted shard only, distinguish its original mesh lift from additional space below it. Keep the same 0.01 mm numerical tolerance, not a fraction of a collision cell.
- On a pinned trial, `--rest` examines the recorded landing only. Require exit 0 from both `--strict` and `--rest`. Exit 2 on the trial means a contact, an altered open throw or drop, or (for `--rest`) a missing support. Read the raw gaps and the list of unresolved paths. A side collision can itself mask free fall. A clear sweep with a piece in mid-air is not a clean landing. A downward contact is not a stability calculation. The test does not judge whether an edge would tip an object or how a loose shard would roll.

For pictures 739–740, use `node tools/lib/throw-room-plates.mjs out/work out/work/proof241-a --make office` once, then `--read office` against the same directory. The columns are emulated left and right eyes. Compare both versions at 324, then the individual breaks at 347 and 343. Use a different directory and omit `office` for a control-only sheet. This is not a substitute for the paired evidence. Captions, including the body step, are outside the original pixels.

### A small change of aim

Keep the same routes, take and swing. Run **both** neighbours of every moving release, even if the old grid now predicts no stop. The ±2.5° offsets are one angular increment in the original aim search. These are 108 new release and hold pairs, not a rescore of the original 72. The old control must reproduce exactly, including three Lobby crossings on paths the grid never stopped.

```bash
node tools/lib/throw-near.mjs "$old" "$sweep" "$w/near331-old.json" --make
node tools/lib/throw-near.mjs "$old" "$sweep" "$w/near331-old.json" --strict
# Expect exit 2 on the pinned control. For a separately pinned collision trial:
node tools/lib/throw-near.mjs "$trial" "$sweep" "$w/near331-new.json" --make "$w/near331-old.json"
node tools/lib/throw-near.mjs "$trial" "$sweep" "$w/near331-new.json" --strict "$w/near331-old.json"
```

Use `--read` instead of `--make` to check existing files. A trial must match the original aim, inputs through release and grid prediction. It must leave clear flights alone, avoid crossings and support every piece. Report a changed clear path separately, even if it still lands safely. The control's zero unsupported landings is not a pass: contact with the side of a solid can mask free fall. This test does not repeat the Listener patrols at the new angles.

### Replay the rejected landing, not a repair

The optional local control is Night 174, commit `4b4d5266a291de7061683cd42c56bc46127dafb1`. It is deliberately not part of the build branch. The lead kept the original bundle under `out/work/incoming331/`, the isolated build in `out/work/trial331`, and its version pin in `comfort-release.mjs`. Do not use the pin for a later trial. A clean checkout of the shipping game does not need these files.

```bash
trial="$w/trial331"
node tools/lib/comfort-release.mjs "$trial"
node tools/lib/throw-contact.mjs "$trial" "$raw" "$sweep" "$w/contact331-new.json" --strict
node tools/lib/throw-contact.mjs "$trial" "$raw" "$sweep" "$w/contact331-new.json" --rest
node tools/lib/throw-sight.mjs "$trial" "$w/contact331-new.json" "$w/visit331-new" office "$w/office331-new.json" --read
node tools/lib/throw-listener.mjs "$trial" "$w/contact331-new.json" "$w/hear331-new.json" --read
node tools/lib/throw-outcome.mjs "$w/contact331-old.json" "$w/hear331-old.json" "$w/contact331-new.json" "$w/hear331-new.json"
```

Run the lines separately. On this child, both contact tests, the offset strict test and the final comparison must return 2 **after** matching the receipts. Other lines must return 0. A release refused on its first step is not free flight: reconstruct it from the actual carry, release command and grip, record a lost rise, and keep checking the descent. A new patrol window can prove the Listener followed the prop in that run. It cannot isolate a change of destination between builds. A good distraction still fails if the landing was impossible.

### Check the base of every piece

See [the second landing trial](kit/mail/lead-950-landing.md). Use the same `w`, `raw`, `sweep` and `old` as above. The two rejected children have their own local builds. Do not merge either child to run these tests. A checkout without the test bundles can reproduce the original by itself. The player does not need these tools or files.

The fixed and neighbouring receipts are inputs, not the judge of support. `throw-skin.mjs` recovers the moving geometry from the instances used by the game. `throw-footing.mjs` checks each release against the original vertical motion, casts the full shape across adjoining rooms, and compares each lowest point, segment or triangle with actual level tops and all 14 floor meshes. A face on the side of a prop does not count as a floor. Preserve both the contact test and the clearance below each part.

```bash
w=out/work
raw="$w/flights326.gz"; sweep="$w/sweep326.json"
old="$w/trial330"; a="$w/trial331"; b="$w/trial332"
fixed="$w/contact332-new.json"; side="$w/near332-new.json"; heard="$w/hear332-new.json"
node tools/lib/comfort-release.mjs "$b"
node tools/lib/throw-surfaces.mjs "$old" "$sweep" --control
node tools/lib/throw-surfaces.mjs "$b" "$sweep"
node tools/lib/throw-surfaces.mjs "$old" "$sweep" --witness
node tools/lib/throw-surfaces.mjs "$b" "$sweep" --witness
node tools/lib/throw-surfaces.mjs "$old" "$sweep" --gallery
node tools/lib/throw-surfaces.mjs "$b" "$sweep" --gallery
```

B is Night 177, `cd7f6e948b945c5389587f368fcddcc7ed338bf6`, from the single-parent bundle at `out/work/incoming332/night-r464-candidate-b.bundle`. Keep the original and its distribution read-only. The ordinary surface check compares every triangle of B with the independent room catalogue, including coincident copies, then moves one vertex of an in-memory copy and requires rejection. The witness checks are diagnostic. Two Great Hall throws and the three extra gallery throws use synthetic placements from the owner's wide test. These are separate from the routes walked from the office. The three mouse aims are from the recorded Lobby route.

Run these checks individually. A deliberately rejected control returns **2 after** matching its complete receipt. An assertion, an incomplete replay or missing data is not a reproduced rejection. For a missing receipt only, run the corresponding `--make` command before using `--strict` or `--read`. Never overwrite a recording or substitute an earlier child's output.

```bash
node tools/lib/throw-contact.mjs "$b" "$raw" "$sweep" "$fixed" --strict
node tools/lib/throw-contact.mjs "$b" "$raw" "$sweep" "$fixed" --rest
node tools/lib/throw-near.mjs "$b" "$sweep" "$side" --strict "$w/near331-old.json"
node tools/lib/throw-footing.mjs "$old" "$sweep" "$w/contact331-old.json" "$w/near331-old.json" "$w/foot332-old.json" --strict
node tools/lib/throw-footing.mjs "$a" "$sweep" "$w/contact331-new.json" "$w/near331-new.json" "$w/foot332-a.json" --strict
node tools/lib/throw-footing.mjs "$b" "$sweep" "$fixed" "$side" "$w/foot332-new.json" --strict
node tools/lib/throw-listener.mjs "$b" "$fixed" "$heard" --read
node tools/lib/throw-outcome.mjs "$w/contact331-old.json" "$w/hear331-old.json" "$fixed" "$heard"
```

Here the Listener replay must return 0. Each other line in this block must return 2 on the named builds. Preserve the original 81, A's 24 and B's three rejected releases in the footing test. The two original contacts with office plaster are counted separately from the Lobby contacts. The paths already fail in the Lobby. Do not add them a second time.

### Compare the drinks table and Lobby in both eyes

Start on the ordinary local distribution, not a Film or development build. For a missing view only, use `node tools/lib/throw-room.mjs "$dir" "$contact" "$base" "$room"` with the arguments for that visit, then make its `throw-sight.mjs` receipt. The five retained visits and the picture recipe are:

```bash
node tools/lib/throw-sight.mjs "$old" "$w/contact331-old.json" "$w/visit332-old" paintings "$w/paintings332-old.json" --read
node tools/lib/throw-sight.mjs "$a" "$w/contact331-new.json" "$w/visit332-a" paintings "$w/paintings332-a.json" --read
node tools/lib/throw-sight.mjs "$b" "$fixed" "$w/visit332-new" paintings "$w/paintings332-new.json" --read
node tools/lib/throw-sight.mjs "$old" "$w/contact331-old.json" "$w/visit332-old" lobby "$w/lobby332-old.json" --read
node tools/lib/throw-sight.mjs "$b" "$fixed" "$w/visit332-new" lobby "$w/lobby332-new.json" --read
node tools/lib/throw-table-plates.mjs "$w" "$w/proof242-a" --read compare lobby
```

Use `--make` instead of `--read` for a new output directory. Omit `lobby` for gallery only, or both final arguments for the original and A alone. The sheet reader compares the decoded source crops, the labels, the step numbers and the final bytes. The poses, held frames and release frames must match. Before pickup, require exactly the recorded three-channel difference at (774, 258) in the right eye of B at gallery step 458. Do not allow a general tolerance. Compare the throws at the same step and the breaks at their own steps. Do not brighten, move the camera or move a break to force agreement. A good right-hand landing says nothing about the separate mouse controls.

## Lead 951 · Phase 5, R456 · Mouse pickup to release

Before changing the body, hold each mouse throw against a second run that keeps the same object on that same step. Keep the angles, pickup, pace, camera, impulse and grids. Record the launch at insertion, before gravity or a sight-cell refusal can move it. Reject a launch from the eye, from the previous step, or from a guessed inverse of a blocked movement. Include simultaneous walking, turning, looking vertically and changing crouch. Reconstruct the full standing flight from the held base and the original velocity. Keep failures on the old build as negative controls.

Reject changed tracked-hand paths and drop outcomes, missed or repeated pickup, premature break, wrong last position, duplicate or misplaced landing noises, a reaction on a quiet hold or a missed Listener search. Compare actual mouse clicks on the compiled game, including the first visible step, against the independent paths. Keep the 15 cm hand test and the solid room and settled-piece tests separate. Neither a stationary grip nor an unseen prop may be used as evidence for a clean mouse release.

### Run the same-step and landing controls

This is a comparison of two pinned local distributions, not an installer. The first is the game on `build` at fc1b7bc. The second is Night 179, an unmerged child of 692fbc2. Keep it separate from both R464 attempts. The refused bundle and the raw sessions are retained locally, not fetched by the game. Use the original flight record and room inventory from lead 944 and the stand-in buffer inventory from lead 935. The paths here read existing records. In an empty destination use `--make` in place of `--strict` or `--read` once, then run the checks as shown. Use a single slot and check disk first.

```sh
w=out/work
old=$w/trial330
trial=$w/trial333
raw=$w/flights326.gz
sweep=$w/sweep326.json
a=$w/launch333-base.json
b=$w/launch333-trial.json
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$trial"
node tools/lib/throw-release.mjs "$old" "$raw" "$sweep" "$a" --strict
node tools/lib/throw-release.mjs "$trial" "$raw" "$sweep" "$b" --strict
node tools/lib/throw-listener.mjs "$old" "$w/contact331-old.json" "$w/ears333-before.json" --read --release
node tools/lib/throw-listener.mjs "$trial" "$b" "$w/ears333-trial.json" --read --release
node tools/lib/throw-release-crossing.mjs "$old" "$trial" "$a" "$b" "$w/cuts333.json" --strict
```

Run each line separately. The original Listener record uses the contact file from lead 949. Its 72 flight, release, hold and landing records agree with the new baseline, but the file hashes differ: the latter adds the launch measurements. Do not swap the two files under a signed-off trace. Each `--strict` line here must match its receipt before returning 2 on these versions. An assertion, missing file or timeout is not that refusal.

The original fails all 72 mouse comparisons. The trial eliminates that gap but adds N31 on the open aim. Check the jar's actual edges against the interior of the plaster triangle, then the paths of its vertices between samples. Require opposite sides of the plane, an interior intersection and the same contact in the recorded flight. An overlap in a screenshot alone proves none of this.

### Check which distractions can be lost in play

For the wider set, run the same Night 179 `tools/carrycheck.mjs` on each original tree in a separate scratch directory. Provide the matching tree's `src`, `data`, `config`, `package.json` and `tools/lib/world-node.mjs`. The unmodified control tool on the original game returns 1 (two mouse checks fail). On the trial it returns 0, but its last check **counts without refusing** lost cues and failed pickups. Retain each raw `out/carrycheck.json` as gzip in the respective directory. Compare each input by index and pose, not by the totals.

```sh
x=$w/compare333-base/out/carrycheck.json.gz
y=$w/compare333-trial/out/carrycheck.json.gz
delta=$w/loss333.json
node tools/lib/throw-release-loss.mjs "$x" "$y" "$delta" --strict
node tools/lib/throw-release-walk.mjs "$old" "$trial" "$x" "$y" "$delta" "$w/walk333.json" --strict
node tools/lib/throw-release-ear.mjs "$old" "$trial" "$delta" "$w/awake333.json" --strict
```

On the walk, keep the 21 original cases in the report, but distinguish a disconnected start cell from a walk with the item. Do not put the guard at a test position. Use `--test 915` on the walk line instead of `--strict` for a single office check. Compare a release with a hold. Require every body landing, then check the rules input, the existence of a reachable sound location, the room cue and the Listener separately. For the awake check, choose a time using only a silent patrol. Insert the same stationary wait before the click in all four full sessions; do not alter any rules or move the Listener.

The crossing and walk diagnostics also try eight **predicted** starting positions. Bit 1 changes forward reach, bit 2 lowers the base and bit 4 shifts it left. Only 0 and 7 are observed releases. On the wall, require the indices of the intersecting edges and travelling vertices to match both observed endpoints. At the dock, require both endpoints' positions and cue results. Do not count the other six predictions as game runs.

### Check the actual clicks and the four pictures

```sh
shots='N10-on N10-off N29-on N29-off N31-on N31-off N31edge-on N31edge-off'
node tools/lib/throw-release-page.mjs "$old" "$a" "$w/audio317-a.json" "$w/visit333-old" read $shots
node tools/lib/throw-release-page.mjs "$trial" "$b" "$w/audio317-a.json" "$w/visit333-new" read $shots
node tools/lib/throw-release-plates.mjs "$w" "$w/proof243-a" --read 4
```

For a new route, use `plan`, then `live` with only the missing name, then `read`. Keep the original and trial directories distinct. Use fresh contexts on loopback with no outside calls. These are mouse clicks on a flat screen with Quest graphics. They are not headset tests. Compare the held image with the first step of the no-click run. Match the camera, clicks, release and view in each pair. Count the actual starts of the expected sound buffer, not every Web Audio call. A played buffer does not establish audibility. The browser boundary test happens early, while the Listener is asleep. The separate four-session test is the evidence for its behaviour when awake.

## One press at the ticket desk (lead 952)

This is the [R455 comparison](kit/mail/lead-952-bell.md). Test three different things: what the Listener responds to, what the guard's browser schedules, and where the game places that sound. Do not count the simulation pulse as another bell strike. Do not infer loudness, headset performance or a change to the public site.

### Replay the saved visits

Use Bash from the lead checkout. Keep the [earlier QA 8 failure](#what-gives-the-guard-away-lead-935) and its original audio and route records. These paths are local, not files in a fresh clone. The following checks read the saved visits and rebuild the comparisons in memory. Run one check at a time.

```bash
w=out/work
old="$w/trial330"; new="$w/trial334"
a="$w/bell334-old"; b="$w/bell334-new"
u="$w/live334-old"; v="$w/live334-new"
summary="$w/witness334.json"
ids=(N27-lure-on N27-lure-off N8-lure-on N8-lure-off N27-repeat)
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
node tools/lib/noise-live.mjs "$old" "$a-route.json" "$a-audio.json" "$u" read "${ids[@]}"
node tools/lib/noise-live.mjs "$new" "$b-route.json" "$b-audio.json" "$v" read "${ids[@]}"
node tools/lib/ring-witness.mjs "$a" "$b" "$u" "$v" "$summary" read
node tools/lib/noise-plates.mjs "$summary" "$w/proof244-a" bell read
```

### Collect a new comparison

Use the [production build instructions](#checking-the-sound-worker-in-the-packaged-game-lead-948) with the two clean game commits named in [comfort-release](tools/lib/comfort-release.mjs): `packed` at fc1b7bc and `rung` at 74c8f2e. Check the full commits and trees. No untracked Film textures, distance table or stale output in either package. The two builds must have the same worker and assets apart from the index and game script. Use the lead tools, not the copy of the tools inside either game.

Set fresh values for `a`, `b`, `u`, `v`, `summary` and `sheets` directly under `out/work`. The two pinned inputs are the exact unmodified controls from lead 935. Check available storage and the single-job slot before each test. The schedule test uses a suspended Web Audio context and does not render a mix.

```bash
check_bell() {
  local release=$1 dir=$2 prefix=$3 visits=$4 test_id op
  local args=("$release" "$dir" "$w/heard317-a.json" "$w/audio317-a.json" "$prefix")
  for op in route audio order; do
    node tools/lib/ring-check.mjs "${args[@]}" "$op" || return 1
  done
  for test_id in "${ids[@]}"; do
    node tools/lib/noise-live.mjs "$dir" "$prefix-route.json" "$prefix-audio.json" "$visits" live "$test_id" || return 1
  done
  node tools/lib/noise-live.mjs "$dir" "$prefix-route.json" "$prefix-audio.json" "$visits" read "${ids[@]}"
}
check_bell packed "$old" "$a" "$u" &&
check_bell rung "$new" "$b" "$v" &&
node tools/lib/ring-witness.mjs "$a" "$b" "$u" "$v" "$summary" &&
node tools/lib/noise-plates.mjs "$summary" "$sheets" bell
```

On interruption use `read` on the existing receipts first. Run `live` only for a missing visit. The older side must reproduce the duplicate start in the listed order; reproducing the failure is not a pass for that game. The repaired side must keep the desk position in both orders, let a lone pulse work, and preserve the separate radio switch and loop. The two games must agree on the command stream, rules, Listener, player view and saved screenshot pixels for the same input.

Check the early repeat separately. On seed 2 the Listener has not woken yet. A press just before the bell resets must give no pulse and no new strike. Press again on the very next rules update: require both. Use the paired seed 4 visits, not the repeat visit, to check the Listener's response. In each pair the guard makes the same turn with or without E. For the radio, continue until the first update after the loop ends. Count native starts by buffer fingerprint; report late updates and any prior dropped voices separately from the test interval.

The audio clock continues while the test driver holds the picture. For the long wait between bell presses and the tail of the radio test, the driver gives each reduced-size batch at least its duration in wall time. It retains the same update numbers, input and final full-size frames. The witness checks each wait and requires the dropped-voice counter to stay flat from the moment the guard is ready at the object through the final update. The original radio-on recording predates the pacing change and passed this same counter check.

Keep a failed visit outside the accepted set. In this run the first radio-off control is in `out/work/live334-burst-old`. The counter rose by four after the comparison view. Compare the entire trace and the non-audio fields of every frame with the paced recording in `live334-old`, including the original PNG hashes. This distinguishes a test under an accelerated clock from a claim about what a player would hear.

Test the negative control as well. These two commands independently repeat the eleven spatial cases, checking native starts, their buffers and points against the saved order records. Run them separately. Exit 2 is the expected rejection of the first game, not a successful sound check. Require exit 0 for the second.

```bash
node tools/lib/ring-check.mjs packed "$old" "$w/heard317-a.json" "$w/audio317-a.json" "$a" order strict
node tools/lib/ring-check.mjs rung "$new" "$w/heard317-a.json" "$w/audio317-a.json" "$b" order strict
```

A fresh Chromium run may fetch the exact same modules in a different order. For the audio and order receipts only, the repeat check compares every complete network response, including duplicates. If the order changed, it restores that list to its saved order in memory and requires the full original SHA-256. It never rewrites the original receipt or changes the sequence of sound starts, positions, updates or inputs. A difference anywhere else is a failed repeat, not an expected rejection of the original game.

## Switch still on when the power fails (lead 953)

[R451](kit/mail/lead-953-outage.md) is about the words the guard sees, not about shortening the light timer. Keep the [lead 931 failure](#timing-the-office-light-through-a-power-cut-lead-931) on its original package. The two more recent games have a working audio worker. They are the `rung` and `outage` releases in [comfort-release.mjs](tools/lib/comfort-release.mjs), not interchangeable builds.

### Read the saved visits

From the records checkout, use the same directory spelling as the recorded run. All raw visits and the two compiled games are local. Check free space before each operation and run one at a time. None of the commands in this block starts a browser.

```bash
w=out/work
old="$w/trial334"; new="$w/trial335"
left="$w/switch335-left"; right="$w/switch335-right"
pair="$w/witness335.json"; sheets="$w/proof245-a"
node tools/lib/breaker-plan.mjs "$old" --stations "$new"
node tools/lib/breaker-plan.mjs "$old" --pulses "$new"
node tools/lib/breaker-match.mjs "$w" "$pair" read
node tools/lib/breaker-xr.mjs "$new" left "$left" read
node tools/lib/breaker-xr.mjs "$new" right "$right" read
node tools/lib/outage-plates.mjs "$pair" "$left" "$right" "$sheets" read
```

The station check uses a separate, stationary player beside each switch. It compares four control labels on each game through the first fault. Check the list of jobs at least 25 m away by the walking graph, not straight-line distance. On seed 14, switches 4, 5 and 8 got J4 and switch 11 got J2. J1 was too close at all four. These positions are not walk-in or headset evidence. Only twelve positions tested the outage.

Keep the one-step release separate. The first complete left-trigger visit at `$w/switch335-left-short` is a failed control. Run `node tools/lib/breaker-xr.mjs "$new" left "$w/switch335-left-short" read-short` and expect **exit 3**, not a pass. The pulse comparison uses the real controller reader, command source, body and night with a fixed, in-range hand and synthetic pad samples. Compare one, two and six steps released, with or without an extra held sample between game steps. This is an input check, not a headset speed measurement.

The pair reader reruns both strict evidence checks without editing the visits. It requires the original to lack the notice and the replacement to show it. It checks the same walk, events, sounds, switch and power state on each update. The first record, before the first night draw, can retain a different title camera projection. Keep both projections in the report. Do not compare them as a game picture or drop any subsequent pose. Every unaffected exposure must match; the marker must also match when the prompt differs.

### Rebuild the comparison from the two titles

Use the [production build instructions](#prepare-the-two-production-directories) with the exact commits in the two release records. Use a clean workspace with the same names under `out/work`. Do not overwrite a previous run. Build the games from their own trees, but run the tools here from the records checkout. Use only the missing steps if resuming. Do not use the old control’s four-page layout to illustrate the new wording.

```bash
record_switch() {
  local game=$1 want=$3 code=0 prefix="$w/$2"
  node tools/lib/comfort-release.mjs "$game" || return 1
  node tools/lib/breaker-plan.mjs "$game" || return 1
  node tools/lib/breaker-walk.mjs "$game" --controls --report "${prefix}Walk335.json" || return 1
  node tools/lib/breaker-live.mjs "$game" timer "${prefix}Timer335" || return 1
  node tools/lib/breaker-live.mjs "$game" outage "${prefix}Press335" || return 1
  node tools/lib/breaker-live.mjs "$game" idle "${prefix}Idle335" || return 1
  node tools/lib/breaker-read.mjs "$game" "${prefix}Walk335.json" \
    "${prefix}Timer335" "${prefix}Press335" "${prefix}Idle335" \
    --controls --strict --report "${prefix}Read335.json" || code=$?
  test "$code" = "$want"
}
record_switch "$old" old 2 &&
record_switch "$new" new 0 &&
node tools/lib/breaker-match.mjs "$w" "$pair" &&
node tools/lib/breaker-xr.mjs "$new" left "$left" &&
node tools/lib/breaker-xr.mjs "$new" right "$right" &&
node tools/lib/outage-plates.mjs "$pair" "$left" "$right" "$sheets"
```

1. On seed 1, look back at the Sculpture court across the ordinary shutoff. A click at 71.50 seconds must still be refused. Relight at 71.75, switch off by hand at 72.00 and try again at 72.25. Check all sixteen switches in the fourteen rooms separately in the rules walk, including the shared corridor, simultaneous press, distance check and repair.
2. On seed 14, turn off the flashlight and turn on the office light at 10.00. At 27.00 the switch is set to on, the office is unlit and the breaker has tripped. Compare the visible prompt to the actual available action. Press E at 27.25, try again at 27.50 and require the breaker refusal, not a resting click. The rest deadline is 72.25.
3. Repeat without pressing. Check the visible element and its bounds every quarter second through 35.25. The first 32 samples must now show “Power out · E: switch off”. The last two must still describe the broken circuit but must no longer offer to turn off a switch that is off. Check the automatic shutoff at 35.00 and the new rest deadline of 80.00. These deadlines are stored values, not claims of having waited for a repair.
4. Run both trigger layouts in the Quest 3 emulator with the flashlight in the opposite hand. Enter at the title, then check the room only after starting Night 1. Turn and walk from the desk with the sticks. No placement or forced outage. Check the actual trigger name, prompt board bounds and bright strokes separately in both eyes. After switching off by hand, release for six body steps before pulling again. Require the breaker click at the same 27.50 s update as on keyboard. Do not infer hardware fit, speed or readability from emulation.

Use the read-only block again. An evidence error is exit 1, not the expected exit 2 for a verified missing warning. Check the complete sheets at native size and phone width. The large details are crops of the game, not newly typeset prompts.

## Catching a moving locker handle (lead 954)

[What moved and which failure is still open](kit/mail/lead-954-hinge.md). For R462 the question is whether the hand can take the bar that is actually drawn. A coloured handle alone is not a successful grip. The old office locker could turn amber on the very next step after a miss.

### Read the two builds

Use the [original walks and hand inputs](#hiding-with-a-tracked-grip-lead-942) and two clean checkouts with their own compiled pages. Old is the 2fd4c79 game, not its later records commit. New is the 8902406 game. A development server, a renamed bundle or an untracked Film texture in either distribution is not equivalent. `comfort-release.mjs` checks the full game, tree, script, page and inventory, not just a prefix. Work in Bash from the lead root. Check free space before each job and run them one at a time.

```sh
set -euo pipefail
w=out/work
walk=$w/walk315-b.json
matrix=$w/grips324-a.json
inputs=$w/inputs324.gz
set_build() {
  case "$1" in
    old) d=$w/trial335; label=before; want=2 ;;
    new) d=$w/trial336; label=after; want=0 ;;
    *) return 1 ;;
  esac
  tag=$1
  id=$(git -C "$d" rev-parse HEAD)
  eyes=$w/${tag}Eyes336
  node tools/lib/comfort-release.mjs "$d"
}
strict() {
  local rc=0
  df -Pk .
  node "$@" --strict || rc=$?
  test "$rc" = "$want"
}
paths() {
  strict tools/lib/hinge-replay.mjs "$d" "$id" "$walk" "$matrix" "$inputs" "$1" "$w/${label}336.json"
  strict tools/lib/hinge-path.mjs "$d" "$id" "$walk" "$matrix" "$1" "$w/${label}Reach336.json"
  strict tools/lib/hinge-path.mjs "$d" "$id" "$walk" "$matrix" "$1" "$w/${label}Paired336.json" --paired
}
check_hand() {
  strict tools/lib/hinge-audit.mjs "$d" "$id" "$walk" "$eyes" "$1" "$2" "$w/$tag${1^}336.json"
}
for v in old new; do
  set_build "$v"
  paths --read
  for hand in left right; do check_hand "$hand" --read; done
done
node tools/lib/hinge-match.mjs "$w" "$w/witness336.json" read
node tools/lib/hinge-plates.mjs "$w/witness336.json" "$w/proof246-a" read
```

Exit 2 must be the specific R462 separation, reach failure or missed grip after validating the old evidence. An exception, a missing capture or a missing build is not the control. For a clean reconstruction use a separate working copy with fresh output paths. Keep the historical walk, matrix and compressed inputs unchanged. Define the functions above and replace the read loop with this one, then run the read loop. Never overwrite an existing failed visit.

```sh
for v in old new; do
  set_build "$v"
  paths --save
  for hand in left right; do
    df -Pk .
    node tools/lib/hinge-live.mjs "$d" "$id" "$walk" "$eyes" "$hand"
    check_hand "$hand" --save
  done
done
node tools/lib/hinge-match.mjs "$w" "$w/witness336.json"
node tools/lib/hinge-plates.mjs "$w/witness336.json" "$w/proof246-a"
```

### What must agree

- Start at the desk. Walk by stick to each assigned place. Replay the saved controller commands, including rejected grips, shutters, slides, squeeze-only spots, exits and the stationary-hand walks. Check the mesh against a radius and fixed pivot reconstructed from rest, not a second copy of the game's angle formula. Verify the added pivot and width before comparing to the older descriptor.
- Pull out, reverse, pull again to 190 mm, let go for one body step and close the grip 120 mm from the moving bar. Bring the controller back to the 80 mm position. Let go and let the door close fully. A fresh grip must still be required. A later deliberate pull, not the regrip, requests entry. Check the actual handle travel, not the distance between the controller and its starting point.
- Test each side of the 140 mm grip and 300 mm hold boundaries, 1 mm inside and out. The shorter run checks a closed follow-up only after misses. Use the paired run for the comparison: successful and missed grips get the same following pose. Compare both hands at every hinge, both directions during reversal, and all 24 steps of the return.
- For the compiled visit, launch the unchanged production script with IWER 2.9.2 in stereo. The observer reads Three's per-eye draw callbacks. Check the mesh world matrices, both ends of the outside leaf, projection and view matrices, two distinct eye origins and the two 640 × 640 viewports. Match the command step to the held picture. The inside handle moves straight. Verify the last short pull and push (199 and 149 mm), action limits (200 and 150 mm) and final settled state after the exit.
- The opening and exit action samples deliberately overshoot by 2 mm at the controller. The bar stops at its limit. Do not infer physical hand contact, that an exact threshold sample is needed on a headset, or that walking with a still controller is safe. R425 is a separate failing control. Keep the two image captions outside the game pixels and inspect the JPEGs at full size and phone width.

## Releasing and pulling the same trigger again (lead 955)

[What the player gets at the office switch](kit/mail/lead-955-trigger.md). R469 is about the second press, not the brightness of the plate. With a tripped breaker, a correct press leaves the room dark. Look for one switch command, one breaker click and one dead-switch sound request. A screenshot alone cannot prove any of these.

### Controller sequence

Start a fresh night on seed 14. On Quest graphics in the emulator, enter by trigger, turn off the flashlight, turn by right stick and walk two metres by left stick. Hold the action hand 10 cm from S14. Turn the room light on at 10.00 s. Check the warning when J1 trips at 27.00 s. Switch off by hand at 27.25 s. Sample the still-held trigger again without advancing the body. Release for one body step and pull again. The game should respond at 27.50 s without restoring the light or moving the 72.25 s deadline.

- Use the left and right controllers in separate visits. After that first interval, try two and six steps up, then one, two and six without the extra picture. These are successive updates in the same night. Test a continuous hold, a complete short tap between updates of the body, the flashlight and a stick turn away. Do not set the player's position, inject the job or call a switch action directly in the compiled game.
- To compare different gaps at the same time, use the fixed-position test separately. It uses the game's hand-distance test with synthetic poses. The wider set includes the original timings and straddles a rule boundary. The night reads switches before the next body step: a new press on step 1650 reaches update 111, one on 1651 reaches 112. Do not count the two sets as disjoint.
- A tap made and released between steps can count once. A release and re-press entirely between steps after an existing hold do not provide a released body step. Do not insert an artificial release. Check missing pose and missing controller separately. Panel input, out-of-reach taps and a trigger held through entry must not turn into switch commands.

### Read stored evidence

Use Bash from the lead root. The old compiled checkout is `trial336` (8902406), the new one `trial337` (7ff90e3). The intervening 5bd018a contains records, not another game change. Both need their own clean tree, matching version in the production script and exact 130-file distribution. Use the original SwiftShader comparison renderer, IWER 2.9.2 and the [saved movement inputs](#catching-a-moving-locker-handle-lead-954). Use one heavy slot at a time. Check free space first.

```sh
set -euo pipefail
w=out/work
select_game() {
  tag=$1
  case "$tag" in
    old) d=$w/trial336; want=2 ;;
    new) d=$w/trial337; want=0 ;;
    *) return 1 ;;
  esac
  id=$(git -C "$d" rev-parse HEAD)
  node tools/lib/comfort-release.mjs "$d"
}
check_press() {
  local rc=0
  node "$@" || rc=$?
  test "$rc" = "$want"
}
for v in old new; do
  select_game "$v"
  check_press tools/lib/press-plan.mjs "$d" "$id" --read "$w/${v}Plan337.json.gz"
  for hand in left right; do
    check_press tools/lib/press-audit.mjs "$d" "$id" "$hand" "$w/press337-$v-$hand"
  done
done
node tools/lib/press-match.mjs "$w" "$w/witness337.json" read
node tools/lib/press-plates.mjs "$w/witness337.json" "$w/proof247-a" read
```

Exit 2 must follow a verified old R469 miss. An exception or missing input is not a reproduced failure. A capture command only records a visit. The audit checks the controller, body, commands, job state, timers, prompts, responses, eye buffers and rejected alterations. The match checks the visits against one another, including unchanged image pixels.

### Fresh comparison

Use a separate workspace with fresh output paths. Keep `walk315-b.json`, `grips324-a.json`, `inputs324.gz`, `after336.json` and `afterPaired336.json` from the previous check or regenerate them by its instructions. Define the two functions above. Do not overwrite earlier evidence. The ordinary XR tools below write full JSON first, so allow space for the uncompressed reports. Only the last storage step needs gzip.

```sh
pack_report() {
  node -e '
    const fs=require("node:fs"),z=require("node:zlib"),a=require("node:assert/strict");
    const b=fs.readFileSync(process.argv[1]),out=process.argv[2];
    fs.writeFileSync(out,z.gzipSync(b,{level:7}),{flag:"wx"});
    a(z.gunzipSync(fs.readFileSync(out)).equals(b));
  ' "$1" "$2"
}
for v in old new; do
  select_game "$v"
  df -Pk .
  check_press tools/lib/press-plan.mjs "$d" "$id" --save "$w/${v}Plan337.json.gz"
  for hand in left right; do
    dir=$w/press337-$v-$hand
    node tools/lib/press-xr.mjs "$d" "$id" "$hand" "$dir"
    check_press tools/lib/press-audit.mjs "$d" "$id" "$hand" "$dir"
  done
  for test in xrnear xrheld xredge xrjoin; do
    args=(); suffix=
    if [[ "$test" != xrnear ]]; then args=(--name="${v}337"); suffix="-${v}337"; fi
    report="$d/out/work/$test$suffix.json"
    test ! -e "$report"
    (cd "$d" && node "tools/$test.mjs" "${args[@]}")
    pack_report "$report" "$w/${v}337-$test.json.gz"
  done
done
select_game new
for mode in --save --read; do
  node tools/lib/hinge-replay.mjs "$d" "$id" "$w/walk315-b.json" "$w/grips324-a.json" "$w/inputs324.gz" "$mode" "$w/hinge337.json" --strict
  node tools/lib/hinge-path.mjs "$d" "$id" "$w/walk315-b.json" "$w/grips324-a.json" "$mode" "$w/regrip337.json" --paired --strict
done
node tools/lib/press-match.mjs "$w" "$w/witness337.json"
node tools/lib/press-plates.mjs "$w/witness337.json" "$w/proof247-a"
```

Repeat the read loop. Check that the two hands agree, only the three first-release samples change intent in each walk and only the 27.50 s update gains a command. Inspect both JPEGs at full size and phone width. The coloured boxes are a replay of body input, not something the player sees in the room. Keep R425, R428 and R463 separate. This does not test audibility or physical controllers.

## Seeing the climate alarm on the gallery floor (lead 956)

[R452, the view from Paintings](kit/mail/lead-956-mist.md). Watch the floor, not just the tablet. A warning about haze with an unchanged gallery was the original failure. Do not change the exposure or the room lights to make the difference easier to see.

### Ordinary night

Start at the title, seed 83. Replay the [J3 walk](tools/lib/fault-route.mjs) with the flashlight on. Stand by the Paintings window and hold the view across the gallery. Check the last clear view at 33.25 s, the break at 33.50 s, and the same floor one, three and four seconds later. In the corrected game redraw each active sample at the same instant with only the mist mesh excluded, then restore it. The clear control must agree with the old game at that step and the restoration must reproduce the original active pixels. Desktop grain changes between steps: do not count a different moment as an alarm effect.

Read the tablet at 38 s. The picture should be obscured but the climate alarm and Workshop must still be named. Go to the Workshop, hold E from step 3239 to 3526, check progress halfway and immediately before completion, then release. Check the green light, the return of the camera feed and the cleared list. Walk back to the window without setting the player's location. Compare the camera and pose with the first visit. Require both the haze flag and the mist drawing to be off. Do not require different times to have identical pixels.

The flat visits use browser keys for the repair and tablet on the compiled page. The stereo comparisons enter the emulator 30 steps before the first view, with the return recorded in a separate visit. They test the two images and the right wrist, not a hand repair or an uninterrupted headset play-through. At step 2251 turn the wrist and put it back without advancing the night. Check the beam direction on each immediately following draw.

### Separate visibility check

Use the ordinary J3 alarm, but postpone the wakes for these visits only. Switch the flashlight off. Compare each stand-in separately at three metres in the open and from inside the H20 confessional. The point straight out of H20 lands on a partition. Use the clear ray 25 degrees right, checking the floor and the line from the opening first. Enter by the normal hiding action. Do not remove the confessional, brighten the actors, or turn off the Lamplighter's light.

On f645196, entering XR in the middle of the night turns a previously dark flashlight back on (R470). The first two stereo visits caught that problem. They are **not** flashlight-off measurements. On the repeat, record the first XR step with the trigger up, use one right-trigger press on the next step, then release it. Check that both the player and the drawn light are off before the next rule update and throughout all 19 pictures. The repeat visits have the suffix B. This is a player action in the test, not a game fix.

At each mark record the figure, remove only its meshes and restore them without advancing the game. Repeat with the mist mesh masked. Check both restored images against their first draws. Split the eyes before counting 4 by 4 pixel cells. Use the [booth test](tools/lib/xr-booth-meter.mjs): absolute difference of cell means above 12, at least 12 such cells with mean difference at least 16. Record cells gained and lost, not just the net count. This measures contrast, not whether someone can identify a monster.

### Repeating the comparison

Run Bash from the records checkout. Use the original 7ff90e3 and corrected f645196 game checkouts directly under `out/work`, not the later records commits. Each needs the locked dependencies and a clean production build with only tracked public assets. Confirm both distributions with `comfort-release` before starting. Keep the same Chromium, SwiftShader and IWER 2.9.2 for the comparison. Use one heavy job at a time, check space before each and use fresh output names. Do not replace a previous visit. The old Quest control is separate from the twelve recordings.

```sh
set -euo pipefail
w=out/work
old=$w/trial337; new=$w/trial338
base=$w/repro338; report=$w/witness338.json; sheets=$w/proof248-a
run_one() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
for d in "$old" "$new"; do run_one comfort-release "$d"; done
run_one mist-meter
rc=0; run_one mist-control "$old" "$base" || rc=$?
test "$rc" -eq 2 && test -s "$base/visit.json" || exit 1
dirs=()
record_view() {
  local d=$1 view=$2 kind=$3 out=$w/mist338-$4
  test ! -e "$out"
  run_one mist-live "$d" "$(git -C "$d" rev-parse HEAD)" "$view" "$kind" "$out" "${@:5}"
  dirs+=("$out")
}
record_view "$old" desktop main old-desk
record_view "$old" stereo main old-xrB
record_view "$new" quest main new-quest
record_view "$new" stereo main new-xr
record_view "$new" desktop main new-desk "$w/mist338-old-desk"
record_view "$new" stereo return new-xr-return
for surface in quest stereo desktop; do
  case "$surface" in quest) id=quest;; stereo) id=xr;; desktop) id=desk;; esac
  suffix=
  if [[ "$surface" == stereo ]]; then suffix=B; fi
  for mode in open hide; do record_view "$new" "$surface" "$mode" "new-$id-$mode$suffix"; done
done
run_one mist-audit "$old" "$new" "$base" write "$report" "${dirs[@]}"
run_one mist-audit "$old" "$new" "$base" read "$report"
run_one mist-plates "$report" "$sheets"
run_one mist-plates "$report" "$sheets" read
```

The first control deliberately exits 2 only after saving the unchanged floor. The full comparison also uses 2 for a failed visibility check; that one must not be accepted. A saved report fixes the input order, directories, releases and frame digests. To check existing work use just the two `read` commands with those same paths. The reader reconstructs the raw pixels from lossless images and deltas. The desktop base files can be immutable hard links. Never edit them. Check the ungraded JPEGs at full size as well as at phone width.

## Seeing the warning on the open case (lead 957)

[R453 in Antiquities](kit/mail/lead-957-case.md) tests the warning the guard needs before touching the door. Keep the [original QA 7 failure](kit/mail/lead-934-repairs.md#what-a-guard-sees) and the original key light. The new indicator must stay on the post without shining through wood. Do not change the key, hinge, grip, reach, lighting or viewing angle to get a better result.

### Walk to the case

Start an ordinary night from the title on seed 97. Follow the [J7 route](tools/lib/fault-route.mjs) to the case, flashlight on, tablet down. The fault starts at 28.75 s. Stop at x = 58.55 m, z = 23.15 m, eye 1.62 m. The flat prompt should say “E, held: Swing the case door shut and turn the key (3.0 s)”. Keep the door at −50° until after the samples at 42.50, 42.75 and 43.00 s. They should show a bright, dim and bright red warning on the left post. The right post's light is behind the door in this view.

- On desktop and flat Quest graphics, press E at body step 2594, hold through step 2761 and release. Check the swing, the halfway prompt, the shut door while the key turns, the first fixed state and the view at step 2821. Look for the second green mark behind the key, not just a changed prompt.
- For stereo enter IWER at step 2544. The two cameras are ready at 2564. Use the actual left controller grip, follow the handle around the hinge, release it, take the key, twist and release. Do not use E, fix the state from outside or hide the hand. Check both eyes separately before, during and after the turn. The XR grip takes longer to engage. Match it to the old XR visit, not to keyboard timestamps.

### Make or read a matched pair

In Bash from the records checkout, use clean production builds of the **game commits** f645196 and 230b292 under `out/work`, not the records commits. Each needs its locked dependencies and only the tracked public assets. Check the manifests with [comfort-release](tools/lib/comfort-release.mjs). Use the same browser, driver and IWER version on both. Run one job at a time inside the project's disk and time guards. Never overwrite a visit. To inspect existing evidence, set the same names and run only the two commands ending in read mode.

```bash
set -euo pipefail
w=out/work
old=$w/trial338; new=$w/trial339; base=$w/repro339
pair=$w/witness339.json; sheets=$w/proof249-a
run_one() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
for d in "$old" "$new"; do run_one comfort-release "$d"; done
rc=0; run_one case-control "$old" "$base" || rc=$?
test "$rc" -eq 2 && test -s "$base/visit.json" || exit 1
for view in stereo quest desktop; do
  run_one case-live "$old" "$(git -C "$old" rev-parse HEAD)" "$view" "$w/old339-$view"
done
for view in quest desktop stereo; do
  run_one case-live "$new" "$(git -C "$new" rev-parse HEAD)" "$view" "$w/new339-$view" "$w/old339-$view"
done
run_one case-audit "$old" "$new" "$base" write "$pair" "$w"/{old,new}339-{quest,desktop,stereo}
run_one case-audit "$old" "$new" "$base" read "$pair"
run_one case-plates "$pair" "$sheets"
run_one case-plates "$pair" "$sheets" read
```

Only the original control is expected to exit 2. [The reader](tools/lib/case-check.mjs) checks the two production packages, original game inputs, simulated rules, lighting, loaded records, controllers and each viewport. The camera and the guard must stay still while the door moves. Use the recorded mesh matrices, not a guessed hinge or centre eye. Check the wood's continuous swing separately from [sampled rays](tools/lib/case-rays.mjs).

[The comparison](tools/lib/case-audit.mjs) uses lossless RGB, not the reduced JPGs. Measure the [blink](tools/lib/case-meter.mjs) on matching pixel centres at all three steps. Desktop grain changes at different times, so compare each step to that same step in the original game. Require the repaired light to show green. Reject a frozen red patch, the original pixels or an empty set of clear rays. Some original RGB bases are hard links. Treat every base as immutable. Review the sheets at full size and phone width. These tests do not measure recognition, headset comfort or a real Quest's speed.

## Taking a dark flashlight into VR (lead 958)

[R470](kit/mail/lead-958-relay.md) is a change of controls during a running night, not a request to start another night. In Paintings, enter VR without touching either trigger. The light should stay as the guard left it. Release a held trigger and pull again to change it. Repeat with the flashlight assigned to the other hand. The movement stick does not swap sides.

### Three moments to keep apart

- Start at the title with a trigger. The new night must start lit, even when the trigger stays down. Release it and press again to turn the flashlight off. Repeat to turn it back on.
- Use the [walk to Paintings](tools/lib/mist-route.mjs) on seed 83, in the open and from the confessional (H20). Reuse the controlled visibility walk, not the ordinary J3 repair: postpone wakes and leave the sight line empty. Stop at body step 2221 with the flashlight off. In the [emulator](tools/lib/relay-page.mjs) draw the first pose with no body step, then one step each to 2222 and 2223. Inspect 2236 and 2251 for the next two rules updates. Do not press a trigger to correct the light. Wait for the entry cut to lift before comparing pictures. Only then pull, hold, leave, return with the trigger down, release and press. Go through that sequence from both on and off. Try the same stick movement in the open and hidden. Finish on the keyboard with two F presses.
- On the [shorter walk](tools/lib/relay-hide.mjs) leave the flashlight on. Switch to keyboard at 1290 while still getting in. At 1291 the body reaches cover but the controls have not read that change yet. Stay on keys, enter VR, or enter and leave it without advancing a step. Check the automatic shutoff at 1292 and the rules at 21.75 and 22 seconds. Simply restoring the current light without the last phase the controls saw misses this case.

IWER 2.9.2 releases all buttons on session end. A down trigger in the old session does not put it down in the next one. For each of the two returns, restore the held input on the emulated pad before allowing the first game pose. Log it separately as `held-at-entry`. Check the value reported by the session on the first pose and the next 15-step draw, then require an actual release before the deliberate new pull. Do not count the ordinary reset as holding a trigger through entry.

### Repeating the test from a clean checkout

Use Bash from the records checkout with empty output paths. Keep two clean production builds directly under `out/work`, with the locked dependencies, Git history and tracked public assets only. [The releases](tools/lib/comfort-release.mjs) are `cased` and `relayed`, not the records commits. Use the same Chromium, IWER, SwiftShader, fonts and image tools as the recorded run for pixel comparisons. Run sequentially in the lead's job slot.

```sh
set -euo pipefail
w=out/work; old=$w/trial339; new=$w/trial340
run_one() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
for n in 339 340; do
  d=$w/trial$n; id=$(git -C "$d" rev-parse HEAD)
  run_one comfort-release "$d"
  for hand in right left; do
    run_one relay-title "$d" "$id" "$hand" "$w/title$n-$hand.json.gz"
    if [[ $n == 339 && $hand == left ]]; then continue; fi
    for where in open hide; do
      dest=$w/relay340-$hand-$where
      if [[ $n == 339 ]]; then dest=$w/base340-$where; fi
      run_one relay-live "$d" "$id" "$where" "$hand" "$dest"
    done
  done
  for way in keys enter bounce; do
    run_one relay-hide "$d" "$id" "$way" "$w/edge$n-$way.json.gz"
  done
done
for op in save read; do run_one press-plan "$new" "$id" "--$op" "$w/press340.json.gz"; done
run_one relay-audit "$old" "$new" replay "$w/replay340.json"
run_one relay-plates "$w/replay340.json" "$w/replay340-pictures"
run_one relay-plates "$w/replay340.json" "$w/replay340-pictures" read
```

The [reader](tools/lib/relay-check.mjs) checks the requested light, body, visible spotlight, mist shader and last rules reading separately. The [audit](tools/lib/relay-audit.mjs) also checks the original failure, new-night trigger, hiding boundary and S14 switch regression. The replay uses fixed reference digests. Its archive is empty, and it cannot certify that the old scratch recordings still exist.

In the earlier one-pull comparison the light was briefly on. While off, [the mist](src/world/mist.js#L93) keeps the last active beam position and direction. A successful dark entry must instead keep the initial vectors `[0,0,0]` and `[0,0,-1]` for all five samples. The right-hand views must match the manual correction in every other state field and in every RGB byte. Check both complete histories separately. Do not replace the earlier state digest with the new one or discard those vectors.

For the full local record only, keep the four lead 956 stereo sessions (`open`, `hide` and both `B` repeats) and lead 955's `newPlan337.json.gz`. Replace `replay` with `write` once to a fresh witness path. Pass `read` and the same path to recompute it. The two uncorrected visits are evidence of failure, not flashlight-off views. The first old hidden image still has the black cut. Compare the settled images at 37.50 seconds, not the cut or the reduced JPEGs. No physical headset timing or comfort is inferred.

## Finding the PA fault on the oak cupboard (lead 959)

[R454](kit/mail/lead-959-pa.md) has three different signals: the job prompt, the actual light on the cupboard and the tablet after the repair. A fourth question is whether the right piece moves in the player's hand. Do not count the placeholder handles as the oak door or the plug of a working amplifier.

Start the [ordinary J9 walk](tools/lib/fault-route.mjs) on seed 54 from the Security office. Use the same 117.9 m path in both builds. Leave the flashlight on. Stop in the Sculpture court at (0.95, 36.85) m with the eye at 1.62 m, facing the cupboard. Do not put the player at the fault's map point. Compare the bright, dim and bright views at 44.50, 44.75 and 45.00 seconds. Hold E until 47.00 seconds. Check the light again at 48.00 seconds. Raise the tablet, read it, and lower it.

For the two stereo runs, enter the emulator twenty body steps before the first sample. The named glove does the work and the other hand holds the flashlight. Keep the working controller still for the first squeeze, release and two retakes. Then swing the stand-in door and pull the stand-in plug. Compare the actual light in the left and right viewports, not the centre camera. [The reader](tools/lib/pa-check.mjs) requires the known erroneous quarter second on the first squeeze to reproduce this particular pair of builds. It must not become the acceptance criterion for a later hand fix.

### Repeating the two builds

Use a fresh records checkout and two clean, tracked-only production builds of the exact [relayed and signalled revisions](tools/lib/comfort-release.mjs) directly under `out/work`. Keep the Git history, locked dependencies, Chromium, IWER and SwiftShader versions. Use empty output names. In Bash, run each call in sequence in the lead's slot, verifying free space before every one. Keep every RGB base with its differences.

```sh
set -euo pipefail
w=out/work; old=$w/trial340; new=$w/trial341
run_one() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
run_one comfort-release "$old"
run_one comfort-release "$new"
id=$(git -C "$new" rev-parse HEAD)
before=(); after=()
for view in quest desktop left right; do
  path="$w/pa341-$view"
  run_one pa-live "$old" "$view" "$path"
  before+=("$path")
done
run_one pa-audit "$old" - inspect - "${before[@]}"
for view in quest desktop left right; do
  path="$w/pa341-new-$view"
  if [[ $view == quest ]]; then path="$path-b"; fi
  run_one pa-live "$new" "$view" "$path" "$id" "$w/pa341-$view"
  after+=("$path")
done
run_one pa-audit "$old" "$new" write "$w/witness341.json" "${before[@]}" "${after[@]}"
run_one pa-audit "$old" "$new" read "$w/witness341.json"
for tier in quest desktop; do
  run_one pa-cost draw "$tier" "$old" "$w/cost341-old-$tier.gz"
  run_one pa-cost draw "$tier" "$new" "$w/cost341-new-$tier.gz"
  run_one pa-cost compare "$w/cost341-old-$tier.gz" "$w/cost341-new-$tier.gz"
done
run_one pa-plates "$w/witness341.json" "$w/proof251-a"
run_one pa-plates "$w/witness341.json" "$w/proof251-a" read
```

[Check the wood](tools/lib/pa-wood.mjs) against the GLB the page actually received. Require support behind the mark, a clear sight line and a measured red, dim and red sequence at the same pixels. [Compare the pixels](tools/lib/pa-audit.mjs) with those at each corresponding time in the old game. Desktop grain makes a subtraction between two different times unreliable. Check for green in the repaired view. Do not look for it through a raised tablet. Inspect the [full frames](tools/lib/pa-plates.mjs) at native and phone size.

[The supplemental cost test](tools/lib/pa-cost.mjs) records two short probe laps, four court views and the J9 approach, first normally and then with the earlier 24 loose objects plus the Storage wheel enabled. Check the whole program keys including depth passes. Charge shadows once for the two-eye estimate. Stop at 195 Quest calls. This is neither the warmed route nor a measurement on a headset. Recheck the mount and drawing costs before adding a moving door.

## Testing the PA plug after a real hand swing (lead 960)

[The plug comparison](kit/mail/lead-960-plug.md) starts with the same walk and the same signal as [the previous test](#finding-the-pa-fault-on-the-oak-cupboard-lead-959). It tests the stand-in slide, not the woodwork. Use both hands in separate nights. The other hand carries the light.

1. Start seed 54 from the office and reach the Sculpture court by way of J4. Do not place the player there or create a fault. At step 2714 the guard must be facing J9, the PA must have failed at 29 seconds and the timer must still show two seconds.
2. Close the grip just after a rules update. Move around the quarter circle of the temporary door handle. The first four paid updates must follow motion along the arc. Release it, move to the socket with the hand open and check that one second is left. Never use E to skip the door in these visits.
3. Late grip: move 100 mm out with the hand open. Squeeze and stay in exactly the same place for 120 body steps. Check both eyes and the time remaining. Release, go back to the socket, take the plug and pull out in four 30 mm steps.
4. Interrupted grip: take the plug at the socket. Pull to 40, 80 and 120 mm, five body steps at each point. Release at step 2819, wait a second and squeeze at the same position. Verify that the plug was actually taken. Hold still for two seconds. With the same grip, return to the socket and pull the full length. Check the light and timer at rest and after letting go.
5. On flat Quest graphics, repeat the keyboard run from the previous test. Compare every rules callback and saved frame, including the clear tablet. This is a separate control, not a substitute for either controller.

### Replaying the grip comparison

Use a records checkout containing the scripts and the two exact clean production builds pinned as `signalled` and `pulled` in [comfort-release](tools/lib/comfort-release.mjs). Each must have its original Git identity, locked modules and only the tracked public files in its distribution. Keep IWER, Chromium and the renderer the same. Retain the earlier `pa341-new-quest-b` keyboard visit. To recreate just that control from scratch, run the two `quest` calls from [the earlier pair](#repeating-the-two-builds) with the original relayed and signalled builds.

In Bash, use empty capture paths under `out/work`. Get the single project slot and check free space before each expensive command. Never run the two browser visits at once. Keep the bases with the saved differences and do not overwrite previous evidence.

```sh
set -euo pipefail
w=out/work; old=$w/trial341; now=$w/trial342
run_plug() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
a=$(git -C "$old" rev-parse HEAD); b=$(git -C "$now" rev-parse HEAD)
run_plug comfort-release "$old"
run_plug comfort-release "$now"
before=(); after=()
for motion in late snap; do
  for hand in left right; do
    path="$w/plug342-old-$hand-$motion"
    args=()
    if [[ $motion == snap ]]; then args=("$w/plug342-old-$hand-late"); fi
    run_plug plug-live "$old" "$hand" "$motion" "$path" "$a" "${args[@]}"
    before+=("$path")
  done
done
run_plug plug-audit "$old" - inspect - "${before[@]}"
run_plug plug-travel "$old" verify "$w/contact342-old.json"
run_plug plug-travel "$now" verify "$w/contact342-new.json"
for motion in late snap; do
  for hand in left right; do
    path="$w/plug342-new-$hand-$motion"
    run_plug plug-live "$now" "$hand" "$motion" "$path" "$b" "$w/plug342-old-$hand-late"
    after+=("$path")
  done
done
keys=("$w/pa341-new-quest-b" "$w/plug342-new-key")
run_plug pa-live "$now" quest "${keys[1]}" "$b" "${keys[0]}"
run_plug plug-audit "$old" "$now" write "$w/witness342.json" "${before[@]}" "${after[@]}" "${keys[@]}"
run_plug plug-audit "$old" "$now" read "$w/witness342.json"
run_plug plug-plates "$w/witness342.json" "$w/proof252-a"
run_plug plug-plates "$w/witness342.json" "$w/proof252-a" read
```

[The controller sequence](tools/lib/plug-path.mjs) sets the two inputs. [The reader](tools/lib/plug-check.mjs) independently reconstructs the grip path and rules times, not just the last colour. The rules consume the last completed body input before polling the next one. Step 3000 in a hand record does not mean that the callback labelled 3000 has already happened. Keep the early, incorrect timing predictions apart from the recordings.

[The contact test](tools/lib/plug-travel.mjs) checks the four travel thresholds on both sides, lateral motion, repeated stretches, handoff to E and a second night. Its door-only row records a known failure on these revisions. A later change to the door must preserve this control and demonstrate the correction in a new comparison. Do not carry the expected quarter second from a stationary door squeeze into a new acceptance test.

## Swinging the PA door with either glove (lead 961)

Test the temporary handle, not the fixed oak behind it. Start with the [previous plug test](#testing-the-pa-plug-after-a-real-hand-swing-lead-960) and its clean production checkout `pulled`. The comparison build is `swung`. Both are pinned in [comfort-release](tools/lib/comfort-release.mjs). For each hand start a fresh night on seed 54. Reach J9 on foot from the desk by way of J4. Let the other hand carry the flashlight.

Use [the recorded comparison](kit/mail/lead-961-arc.md#what-happened-in-both-eyes) to check intermediate steps. In the full swing test, both versions finish at 53.75 s. A check of the finish time alone cannot detect the two incorrect payments.

1. At step 2714, face the closed cupboard. Check that the PA failed at 29 s without forcing it. Close the grip 121 mm above the handle. Keep it closed and come down to the handle. This is a miss, not a hold.
2. Release, then take the handle. Check the grip was accepted, and keep the hand at the same point for 120 steps. At step 2882 expect the full two seconds remaining. Move up 150 mm and back without changing angle. No work.
3. Release. Move the open hand 22.5° along the path. Close, wait one second, then return to the start. Both the wait and the return must leave the timer alone. The previous game paid once at the first grip and again at this later one.
4. Swing to 22.5°, then 45°. Go back to 22.5° and forward to 45° again. Release, retake at 45° and hold still for one second. Expect half a second of work throughout the reversal, repeat and retake. Continue to 67.5° and 90°. Expect one second of door work, not a completed repair.
5. Let go, take the plug at the socket, pull in four 30 mm steps, hold, release. The signal should turn green. Repeat the earlier late and interrupted plug pulls on both hands and the separate two-second E repair on flat Quest graphics. Compare the rules, not just the final light.

### Reproducing the door comparison

The [input sequence](tools/lib/arc-path.mjs), [independent expected times](tools/lib/arc-check.mjs), [angle and contact tests](tools/lib/arc-travel.mjs) and [picture selections](tools/lib/arc-plates.mjs) are separate. Use the same browser and IWER version as the previous visits. Supply the previous four corrected plug visits, their saved image bases and the keyboard control from lead 960. The earlier fixture for the keyboard comparison is `pa341-new-quest-b`. Use empty destination paths. Hold the single project slot. Check free space before each call. Run in order, not in parallel.

```sh
set -euo pipefail
w=out/work; a=$w/trial342; b=$w/trial343
run_arc() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
before=$(git -C "$a" rev-parse HEAD); after=$(git -C "$b" rev-parse HEAD)
run_arc comfort-release "$a"
run_arc comfort-release "$b"
for hand in left right; do
  run_arc plug-live "$a" "$hand" arc "$w/plug343-old-$hand-arc" "$before"
done
old=("$w"/plug343-old-{left,right}-arc "$w"/plug342-new-{left,right}-late "$w"/plug342-new-{left,right}-snap)
run_arc plug-audit --arc "$a" - inspect - "${old[@]}"
run_arc plug-travel "$a" verify "$w/contact343-old.json" arc
run_arc plug-travel "$b" verify "$w/contact343-new.json" arc
now=()
for motion in arc late snap; do
  for hand in left right; do
    path="$w/plug343-new-$hand-$motion"
    run_arc plug-live "$b" "$hand" "$motion" "$path" "$after" "${old[${#now[@]}]}"
    now+=("$path")
  done
done
keys=("$w/plug342-new-key" "$w/plug343-new-key")
run_arc pa-live "$b" quest "${keys[1]}" "$after" "$w/pa341-new-quest-b"
run_arc plug-audit --arc "$a" "$b" write "$w/witness343.json" "${old[@]}" "${now[@]}" "${keys[@]}"
run_arc plug-audit --arc "$a" "$b" read "$w/witness343.json"
run_arc plug-plates "$w/witness343.json" "$w/proof253-a"
run_arc plug-plates "$w/witness343.json" "$w/proof253-a" read
```

The original and new visits are recorded independently. Only after reading both eyes from the new frame may [the storage helper](tools/lib/mist-save.mjs) share identical lossless bytes. Never edit an image in place. A difference record needs its exact base. If a session stops without a complete record, retain the failed directory separately and do not use it as a control.

The left and right paths test the assigned controller in an emulated headset. The one- and five-step contact tests begin after hand assignment. They check the four half-count boundaries, just below, at and just above each one. They do not measure physical tracking, clearance against wood or headset performance.

## Moving the PA warning off the door (lead 962)

Use the [same route](#finding-the-pa-fault-on-the-oak-cupboard-lead-959) and [same controller movements](#swinging-the-pa-door-with-either-glove-lead-961). The thing to compare is the light, not a new cupboard. The oak of the room is still fixed. A small temporary door swings in front of it. The [recorded comparison](kit/mail/lead-962-wall.md) separates the surface supporting the lamp, the sightline from each eye and the colour in the game picture.

1. On seed 54 walk from the office to J9. Record red, dim and red again at 44.50, 44.75 and 45.00 s before starting the repair. Verify that the broken PA, body path, head, eyes, torch and input history agree between games. In each VR visit miss the handle, take it, hold still, reverse, retake and finish the swing before pulling the plug. Check the paid steps, not just the time at the end.
2. Check the back of the lamp against the indexed room geometry and the mesh loaded in play. Exclude the connected oak boards of the door, not the whole cupboard. The old position must lose its support. The new position must still have the plaster behind it. Do not substitute the directions in the map for triangles in the asset.
3. At native size compare the recorded pixels inside the projection of the lamp in each view. Exclude any part hidden by the oak. For a keyboard visit measure the instruction box at that step and count the coloured pixels outside it. Compare the held E instruction at 640 × 360 to a new 1280 × 720 visit, not an enlarged picture. Do not treat a DOM box as the location of text in VR. Check the two eyes separately and keep the tablet frame separate from the view after lowering it.
4. At the actual J9 angle and four other court views, compare the full program keys, shadow passes and draw totals with the ordinary scene and with all 25 named parts shown. Count a shadow pass once in the two-eye calculation. Stop at 195 Quest calls. This short test does not measure sustained frame rate.

### Repeating the wall comparison

Use two clean, compiled game checkouts with the exact [swung and mounted pins](tools/lib/comfort-release.mjs). Run the tools from the records checkout. Use empty output names. Keep one heavy job at a time, in the project slot, with the usual timeout and space checks. This example records fresh parent images; an older immutable image can also serve as a lossless storage base after independent capture. The session hashes then depend on the storage layout, not just the game pixels.

```bash
set -euo pipefail
w=out/work; a=$w/trial343; b=$w/trial344
wall() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
before=$(git -C "$a" rev-parse HEAD); after=$(git -C "$b" rev-parse HEAD)
wall comfort-release "$a"
wall comfort-release "$b"
for view in quest desktop left right; do
  wall pa-live "$a" "$view" "$w/frame344-old-$view" "$before"
done
wall pa-audit frame "$a" - inspect - "$w"/frame344-old-{quest,desktop,left,right}
for tier in quest desktop; do
  wall pa-cost draw "$tier" "$a" "$w/cost344-old-$tier.gz"
  wall pa-cost draw "$tier" "$b" "$w/cost344-new-$tier.gz"
  wall pa-cost compare "$w/cost344-old-$tier.gz" "$w/cost344-new-$tier.gz"
done
for view in quest desktop left right; do
  wall pa-live "$b" "$view" "$w/frame344-new-$view" "$after" "$w/frame344-old-$view"
done
wall pa-live "$b" quest "$w/frame344-new-wide" "$after" --wide
wall pa-audit frame "$a" "$b" write "$w/witness344.json" "$w"/frame344-{old,new}-{quest,desktop,left,right} "$w/frame344-new-wide"
wall pa-audit frame "$a" "$b" read "$w/witness344.json"
wall pa-sweep "$b" "$w/witness344.json"
wall pa-plates "$w/witness344.json" "$w/proof254-a"
wall pa-plates "$w/witness344.json" "$w/proof254-a" read
```

The [sweep calculation](tools/lib/pa-sweep.mjs) rotates only the door's oak triangles about a proposed hinge. At zero it must reproduce the measured closed projection for each camera. Compare the lamp rays every five degrees. For eye clearance, also test between the quarter steps. The largest horizontal radius of any vertex sets an outer bound on the whole moving surface. Find an actual edge at eye height that reaches that radius, rotate it towards the eye, and check its distance against all the triangles. If no edge proves the bound, do not report an exact minimum.

This predicts a close pass for a fixed viewpoint. It cannot substitute for a moving model, a hand-clearance check, a render of the brass fittings, a test on a headset or a timing result. Do not draw a lamp through a physical obstruction to improve the count.

## Checking the PA hatch against both gloves (lead 963)

First reproduce [the wall comparison](#moving-the-pa-warning-off-the-door-lead-962) including its two cost inventories. The [290d test piece](tools/lib/fixtures/pa-290d/hatch.js) is a known failure, not part of the game. [Results and limits](kit/mail/lead-963-hatch.md) distinguish the played input, the reconstructed surfaces and the pictures. A successful reproduction of a failure must never turn the failure into a pass.

1. Record the actual working glove and flashlight hand during the seed 54 approach and repair. Re-run the untouched wall game with the additional reader. Match every old pixel, job, input and viewpoint. Check the index buffers against the two loaded hand files. Gather world vertices after the skeletal deformation, not a hand at rest.
2. Open the compiled court file separately in Node. Fit only the proposed geometry. Compare the complete in-scope geometry with the browser. Check that unrelated triangles survive, and that restoring the room restores the input. Test the moving surfaces against the case, pin, plug, plate, eye points and actual hands. The knuckles on the pin and the hand on the pull are separate contacts: list them, never hide them in a general pass.
3. At a still grip raise the active hand 150 mm, not sideways, keeping the hatch shut. Then do the normal swing. At halfway reverse the wrist position to the quarter-turn position with the hatch still halfway open. Test both hands. Report which boards each hand crosses, not just distances to a handle centre. Use the observed endpoints and separately bound the interpolated paths. Do not substitute the interpolations for tracked samples. A missing or unresolved bound is not a clearance.
4. Separately pull the plug with the hatch open. Keep the unsupported closing-over-a-pulled-plug stress test distinct from the ordinary repair. No timeout, blink, flashlight, re-grip or E behaviour may change. Inspect the completed green signal, held instructions, socket and the view of the plug from each eye.
5. For the picture test only, exchange the fixed front for the test piece in memory, keep the original room material and lights, and hide the temporary VR pane and pull only. Drive the candidate by the measured angle, not elapsed wall time. Verify the camera, lamp, draw submissions, complete shader keys including depth, and both images and rules against the unaltered wall visit. Do not publish this overlay.

### Reproducing the known failure

Use the same compiled wall game and settings as lead 962, fresh output paths in `out/work`, the project slot and the free-space guard. Here the file names match the original run. The recalculated triangle and glove report is the test: the prism check on its own does not exercise an upward grip or reversal.

```bash
set -euo pipefail
w=out/work; b=$w/trial344; report=$w/witness344.json
pin=eff99f02277df9078e0985b5486c79b14d9a0629e2af6c89e2004bcc2e8e7505
model=$w/hatch345.js
game=$(git -C "$b" rev-parse HEAD)
pa() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
test ! -e "$model"
cp -n tools/lib/fixtures/pa-290d/hatch.js "$model"
test "$(sha256sum "$model" | cut -c1-64)" = "$pin"
pa fixtures/pa-290d/hatch-check
for view in left right; do
  pa pa-live "$b" "$view" "$w/skin345-$view" "$game" "$w/frame344-new-$view" --gloves
done
pa inset-control "$b" "$report" "$w/skin345-left" "$w/skin345-right"
pa inset-fit "$b" "$report" "$w/skin345" "$model" "$pin" fixture
```

For a new, inspected submission supply its own file name and SHA-256, with no `fixture` argument. The expected-failure mode above accepts only the pinned model. The recorded movement raises the glove. The next recorded movement returns it to the grip centre, not below it. The separate `opposite` test first reproduces the raised endpoint from the parked mesh, then translates the same vertices down by the measured distance and tests that path against the hatch and frame. This is a synthetic movement, not another controller sample.

```bash
pa inset-fit "$b" "$report" "$w/skin345" "$candidate" "$candidate_sha"
pa inset-fit "$b" "$report" "$w/skin345" "$candidate" "$candidate_sha" opposite
```

Stop on a wood failure. A zero exit clears only the paths in that mode; inspect other contacts as well. The following deliberately reproduces the known failure for visual comparison. Keep different proposals in distinct outputs.

```bash
for tier in quest desktop; do
  pa pa-cost draw "$tier" "$b" "$w/cost345-new-$tier.gz" --hatch "$model" "$pin"
  pa pa-cost compare "$w/cost344-new-$tier.gz" "$w/cost345-new-$tier.gz" --hatch
done
for key in left right quest wide desktop; do
  view=$key; peer="$w/frame344-new-$key"
  if test "$key" = wide; then view=quest; peer=--wide; fi
  pa pa-live "$b" "$view" "$w/frame345-new-$key" "$game" "$peer" --hatch "$model" "$pin"
done
for action in write read; do
  pa inset-audit "$b" "$report" "$model" "$pin" "$action" "$w/inset345.json" \
    "$w/frame345-new" "$w/skin345" "$w/cost344-new" "$w/cost345-new"
done
pa pa-plates "$w/inset345.json" "$w/proof255-a"
pa pa-plates "$w/inset345.json" "$w/proof255-a" read
```

The audit checks the contents and repeatability of the evidence. Always read `woodScreen.held`, `woodScreen.other`, `clearance`, `corners`, the per-eye results and `totals.problems`. The triangles do not measure skin pressure, comfort, a real controller, hardware frame rate or arbitrary wrist and head motion.

### Rebuilding the second test piece

Play 291 is not the pictured model. To check just its measured geometry, use the variables from the reproduction above and a new scratch destination. Extract the single model delta from the test record and check the result byte for byte before passing it to the two `inset-fit` modes. Never use this procedure to replace a game file.

```bash
candidate=$w/hatch345-291.js
candidate_sha=5801ccfde57edb54e25b3ebd7eee71b6d62f231ec04e1bf33a913074b5b9ebcb
test ! -e "$candidate"
test "$(sha256sum "$model" | cut -c1-64)" = "$pin"
awk '/^```diff$/{copy=1; next} /^```$/{copy=0} copy' kit/mail/lead-963-hatch.md |
  patch --silent --posix --output="$candidate" "$model"
test "$(sha256sum "$candidate" | cut -c1-64)" = "$candidate_sha"
pa inset-fit "$b" "$report" "$w/skin345" "$candidate" "$candidate_sha"
pa inset-fit "$b" "$report" "$w/skin345" "$candidate" "$candidate_sha" opposite
```

The first call should exit 0 for recorded wood clearance only. The second should exit 1 with a crossing on both sides. Verify the actual diagnostics against [the two separate results](kit/mail/lead-963-hatch.md#the-second-hatch-is-not-pictured); a crash or missing input is not a reproduction.

## Sliding a closed glove below the PA pull (lead 964)

[The grip and sightline checks](kit/mail/lead-964-return.md) use the compiled wall game, not a running copy of either proposed door. Use the inputs from [the hatch comparison](#checking-the-pa-hatch-against-both-gloves-lead-963) including the second test piece, `inset345.json`, both `skin345` visits and their original and overlay counterparts. The addresses in those local reports are relative to the checkout. Run in the lead slot, one job at a time. Keep all scratch outputs directly under `out/work` and use fresh paths for new measurements.

```bash
set -euo pipefail
w=out/work; b=$w/trial344
game=41001a61fbd406ff32f126883db3976af1794fba
test "$(git -C "$b" rev-parse HEAD)" = "$game"
pa() {
  test "$(df -Pk . | awk 'END {print $4}')" -gt 2101248 || return 1
  node "tools/lib/$1.mjs" "${@:2}"
}
inputs=("$b" "$w/inset345.json" "$w/skin345" "$w/hatch345.js" "$w/hatch345-291.js")
for action in write read; do
  pa inset-lines "${inputs[@]}" "$action" "$w/lines346.json"
done
for hand in left right; do
  pa pa-live "$b" "$hand" "$w/dip346-$hand" "$game" "$w/frame344-new-$hand" --dip
done
pa inset-dip-check "${inputs[@]}" "$w/dip346" write "$w/hold346.json" regression
rc=0
pa inset-dip-check "${inputs[@]}" "$w/dip346" read "$w/hold346.json" || rc=$?
test "$rc" = 1
```

The [ray check](tools/lib/inset-depth.mjs) keeps the eye, plug, socket plate and hands from the same instant. It counts first hits and, separately, lists all blockers on a ray. Read `loss.alone` for what took an originally clear ray away; do not sum overlapping cover counts. Case and glove hits are two-sided geometry tests, not shader results. The second piece is a geometric substitution only.

The [new path](tools/lib/inset-dip.mjs) replaces the raised grip and return with 30 single-step controller positions below centre and back, keeping the remaining walk, normal swing, re-grip, pull and night. Inspect `takes`, `lets`, the part's own `held`, travel and work as well as the physical button command. The test checks the transformed glove vertices, not just a point at the wrist. Each new stereo frame is read back before any lossless deduplication. No new model is installed.

The first fit invocation specifically requires the known failure. The second is the real gate and must print the **same** `HELD GRIPS` digest and a hold on 22 observations before exiting 1. An exception without that receipt is not evidence. On saved sessions omit the live visits and replace `write` with `read`. These commands do not approve the grip, the fixture or a further attempt at that door.

## Returning to a flashlight without another press (lead 964)

R472 is one continuous emulated session. Keep this apart from [entry into VR](#taking-a-dark-flashlight-into-vr-lead-958), taking an object and the other trigger. Use two clean production builds with the pinned inputs in [comfort-release](tools/lib/comfort-release.mjs): `mounted` and `restored`. Do not build the records commit in their place. Use the same dependencies, tracked public files only, and the same Chromium, IWER, fonts and renderer. Start from the records checkout with the `pa` function above, the same job guard and empty destinations.

```bash
w=out/work; old=$w/trial344; new=$w/trial346
before=41001a61fbd406ff32f126883db3976af1794fba
after=97e8350f4292b7a5378063f8831a10f7f4d901a0
for side in old new; do
  dir=$old; id=$before
  if [[ "$side" = new ]]; then dir=$new; id=$after; fi
  test "$(git -C "$dir" rev-parse HEAD)" = "$id"
  pa comfort-release "$dir"
  for hand in right left; do
    pa torch-live "$dir" "$id" "$hand" "$w/torch346-$side-$hand"
  done
  if [[ "$side" = old ]]; then
    pa torch-audit "$old" - "$w/torch346" write "$w/base346.json"
    for hand in right left; do
      pa torch-live "$old" "$before" "$hand" "$w/torch346-steady-$hand" --steady
    done
  fi
done
for action in write read; do
  pa torch-audit "$old" "$new" "$w/torch346" "$action" "$w/return346.json"
  pa torch-edges "$old" "$new" "$action" "$w/edges346.json"
done
for hand in right left; do
  pa relay-title "$new" "$after" "$hand" "$w/title346-$hand.json.gz"
done
pa relay-hide "$new" "$after" enter "$w/edge346-enter.json.gz"
pa return-plates "$w/hold346.json" "$w/return346.json" "$w/proof256-a"
pa return-plates "$w/hold346.json" "$w/return346.json" "$w/proof256-a" read
```

- [Browser sequence](tools/lib/torch-return.mjs): enter the Security office on seed 83. Take one deliberate pull to go dark. Remove the assigned source, return with its trigger down and wait for the rules. Release and pull again. Include returns with the trigger newly down, still down and already released. Suppress the pose only with the pad still available, and separately open the system menu. A command during a missing sample does not measure the button.
- [Reader](tools/lib/torch-check.mjs): compare the input, body, beam and last rules observation at each stop. The rules sample precedes the body read at a boundary; do not shift it to make all four agree. Check the same player, controls, aim and other rule fields. For saved visits run the two-tree `torch-audit` in `read` mode. The one-tree run can only certify the control failure.
- [Uninterrupted controls](tools/lib/torch-return.mjs): on the old game keep the controller connected, release at step 106 and keep the next pull down. Match both eyes, lossless image bytes, game and rules with the interrupted new build at body steps 76, 106, 121 and 181. Compare at the same instant, not to a frozen picture of the beam at 106. The display ordinal and steps between displays differ. All dark pictures must also match the first dark picture for that hand.
- [Input test](tools/lib/torch-edges.mjs): both assigned hands, light initially on or off, all length-five sequences of released or pulled with and without a pose, absent source, source without a gamepad and controls not read. Expect a change only on a reported pull immediately after a reported release. Compare other outputs on every observation. This is a finite test of `makeInput`, not an estimate of real-world failure frequency.
- Keep the title pull through the first night read. From the Paintings confessional switch to VR after entering cover but before the first hidden read. Both checks use the trial itself and their own saved traces. They are not more samples of the reconnect test.
- The four JPGs are explanatory, not the basis of a pixel test. The first two show the actual temporary grip. Only the marked crops use 2× enlargement and 4× RGB gain. The last two use the original stereo frames, not a simulated beam.

## The Statue reaches for the guard

[R461, lead 965](kit/mail/lead-965-reach.md) tests the direction, visibility and clearance of **both** hands. It does not test the finished Statue or certify three different catches. Keep the seed 5 walk from [the catch routes](tools/lib/catch-routes.mjs), not the later flashlight release from the night-report test.

Use the clean game checkouts at `restored` and `reaching` from [comfort-release](tools/lib/comfort-release.mjs), built from the pinned dependencies with only tracked public files. The intervening records commit is not a game build. Run from the records checkout containing the reader. Use the same browser and graphics backend for both games. As in the preceding section, use the `pa` function and one lead slot at a time. Keep any existing visits, report and picture directory; use fresh names directly under `out/work` if recording again.

```bash
set -euo pipefail
w=out/work; old=$w/trial346; new=$w/trial347
test "$(git -C "$old" rev-parse HEAD)" = 97e8350f4292b7a5378063f8831a10f7f4d901a0
test "$(git -C "$new" rev-parse HEAD)" = 9e492bd9616638ce1704d097a876b38f23947b68
for side in old new; do
  dir=$old; if [[ $side = new ]]; then dir=$new; fi
  pa comfort-release "$dir"
  for mode in flat stereo desktop; do
    pa statue-reach-live "$dir" "$w/reach347-$side" "$mode"
  done
done
pair=("$old" "$w/reach347-old" "$new" "$w/reach347-new" "$w/reach347.json")
pa statue-reach-reset "$old" "$new"
pa statue-reach-check baseline "$old" "$w/reach347-old" flat desktop stereo
pa statue-reach-check write "${pair[@]}"
pa statue-reach-check read "${pair[@]}"
pa statue-reach-plates "${pair[@]}" "$w/proof257-a"
pa statue-reach-plates "${pair[@]}" "$w/proof257-a" read
```

- [Walk](tools/lib/statue-reach-live.mjs): start at the Security office. Enter on the keyboard or pull the emulated trigger. Walk to the court by step 378, stop, turn off the light at 3240. Require the Statue to catch the guard at 3376 and the game to return to the title. Do not move the camera or trigger a loss in the test. Audio output is off.
- [Observe](tools/lib/statue-reach-page.mjs): read the actual head, skin and lenses in the render callback. On a flat screen the full photographs are 1280 × 720 and the intervening poses use 320 × 180. In stereo use two 640 × 640 eyes, with the pair and the pixel probes from the same display. A half step on flat and a whole step in stereo give different last visible offsets. Compare like with like.
- [Read](tools/lib/statue-reach-read.mjs): each visit contains nine lossless screens, a compressed log and no other files. Verify served bytes, input history, game result, pose timing, all picture hashes, the completely black frame and the transition to title. With existing visits skip capture. With existing reports or sheets run only the corresponding read commands.
- [Measure](tools/lib/statue-reach-skin.mjs): transform all 96 limb vertices, check the shared wrist point, and compare the hand ends in the actor frame and with each actual eye. Use the manager's direct inverse for an XR eye and the ordinary camera calculation otherwise. Keep the ray tolerance unchanged. Test depth on every visible pose, not just the lit photographs. Compute self-occlusion at each full-extension pose, then compare lossless screen values under each separate mask at step 53.
- [Controls](tools/lib/statue-reach-check.mjs): require identical input, rules result, lenses, head path, spill, other joints, first picture, pre-catch picture and blackout. Report individual retreats as well as net travel. The [reset check](tools/lib/statue-reach-reset.mjs) plays nine paths on the CPU and interrupts the reach at seven points with each weave. Compare the arm transforms asleep, lit and moving against a fresh night. Measure the neck separately.
- [Clearance](tools/eyeclear.mjs): in **each** clean checkout with a fresh output path run `node tools/eyeclear.mjs --eye 1.2,1.62,1.7,1.95 --far 0.4,0.7,1.0,1.5 --fine 2 --warm 0,37,173,409,911`. Save each exit code, log and `out/eyeclear.json` outside that checkout, even on exit 1. The full sweep fails on both revisions at low eye height for the Lamplighter. Do not narrow it or report a pass.
- [Change detector](tools/lib/statue-reach-clearance.mjs): `pa statue-reach-clearance "$w/clear347-old.json" "$w/clear347.json"` compares the two reports. This specific pair must match on all 23 parts other than the Statue's four arm and hand blocks. Reject any contact for the Statue, any change to the other records, or a different set of failed parts. Check event flags as well as rounded distances. For a separate positive control run the candidate with `--eye 1.62,1.7` and all other switches unchanged. Neither exercise measures actual hardware or proves that the short start occurs in play.
- [Pictures](tools/lib/statue-reach-plates.mjs): the first three pages use game pixels without a brightness adjustment. Only the last page uses an approved reference, separate model views and false-colour depth masks. The masks identify the Statue's own obstruction, not recognition by a human player.
- For a separate verification of the six 640 × 360 game panels, decode the original WebP to full-size RGB before resizing, or use `fastShrinkOnLoad: false` and check both against the recorded panel bytes. Shrinking on decode gives a different result on the five non-black frames. Keep the full-size screen digest and reduced panel digest separate.

## Can the guard see the Lamplighter's mouth?

[Lead 966](kit/mail/lead-966-jaw.md) separates a moving lower jaw from a turning head. Use the [seed 7 route](tools/lib/lamp-jaw-route.mjs) for QA 12 and 15. Do not put either character into position, change the light, force a catch or point the camera at the jaw. Use the same backend on both sides. The browser is local and muted. The callbacks measure cue requests, not what a player hears.

Use clean game checkouts directly under `out/work`, built with the pinned packages and tracked public assets only. Use the records checkout for the readers. Keep the existing visits: use a new output directory for any new recording. The examples name the original shelves. Run just one job at a time. As in the preceding checks, allow room for the job and its output above the disk guard.

1. [Play](tools/lib/lamp-jaw-live.mjs) from the office to the Loading dock. Walk 55.2 m to (9, 3.2) at body step 1656, turn, leave the flashlight on and wait. Use Enter and the ordinary input source on the two flat settings. Use the title trigger, left stick, head and right flashlight in IWER. Keep the loss at 56.5 s, 3391 body reads and 227 batches. On the flat screen the draw is half a step past the clock, in stereo it is on the step.
2. [Observe](tools/lib/lamp-jaw-page.mjs) the submitted meshes, their world matrices, the lamps, camera and actual per-eye projection without altering the rig. [Read](tools/lib/lamp-jaw-read.mjs) the request hashes, input trace, result, title and the six lossless screen captures per visit: −30, −15, 16, 27, 60 and the first black frame (84 flat, 85 stereo). The rule cue is at step 24. Step 27 is the selected comparison, not the cue. Title returns at 180.
3. [Measure](tools/lib/lamp-jaw-shape.mjs) in the same head frame with root growth removed. The arched neck puts local +Y forward and +Z up. A space at the hinge or a turn of the whole head is not an opening at the lip. Project each submitted triangle into its own viewport and depth-test against the whole actor. Verify the masks with independent rays. Count a straight column through head, interior and jaw separately from a mouth cut by the frame edge.
4. [Compare](tools/lib/lamp-jaw-check.mjs) the unchanged joints, body, head path, lenses, lamps, rule events, result and cut before attributing a change to the mouth. Count changed native RGB pixels under the separate jaw and throat masks. Check both eyes on the same draw. The masks are not photographs. The intervening flat views use 320 × 180, the full flat captures 1280 × 720, each eye 640 × 640. Do not add up the different resolutions as though they were equivalent. These are samples, not an uninterrupted recording.

### Replaying the standing catch

Use `reaching` and `recessed` in [the build inventory](tools/lib/comfort-release.mjs). Do not use the rejected `gaping` build in place of either. The records commit between the two games changes no running code. To **read** existing visits use only the inspection, reset and read commands. The live, write and first plates commands are for empty destinations. Keep the test browser, IWER version and renderer fixed for a pair.

```bash
set -euo pipefail
w=out/work; old=$w/trial347; new=$w/trial348B
test "$(git -C "$old" rev-parse HEAD)" = 9e492bd9616638ce1704d097a876b38f23947b68
test "$(git -C "$new" rev-parse HEAD)" = 81e0e7a7dfbbbfe2423a55802de8e199b9561948
qa(){ node "tools/lib/$1.mjs" "${@:2}"; }
for game in "$old" "$new"; do
  qa comfort-release "$game"
  shelf=$w/jaw348-old; if [[ "$game" = "$new" ]]; then shelf=$w/jaw348-newB; fi
  for mode in flat stereo desktop; do qa lamp-jaw-live "$game" "$shelf" "$mode"; done
  qa lamp-jaw-read "$game" "$shelf" flat desktop stereo
done
pair=("$old" "$w/jaw348-old" "$new" "$w/jaw348-newB" "$w/jaw348.json")
qa lamp-jaw-check baseline "$old" "$w/jaw348-old" flat desktop stereo
qa lamp-jaw-reset "$old" "$new"
qa lamp-jaw-check write "${pair[@]}"
qa lamp-jaw-check read "${pair[@]}"
qa lamp-jaw-plates "${pair[@]}" "$w/proof258-a"
qa lamp-jaw-plates "${pair[@]}" "$w/proof258-a" read
```

At the start of the lunge read `onset` separately from the full hold. A lip projected behind the head, a lip below the frame and a front surface removed by the near plane are three different problems. For each eye, read the projected triangles, nearest part, vertical limits in pixels from the top, actual drawing limit and clearance. If every corner of a box is within the depth interval and even the top is below the bottom of the image, no widening of the jaw inside the same vertical limits can put it in the shot. Do not count a missed view as a closed mouth.

The [model check](tools/lib/lamp-jaw-reset.mjs) replays all nine control losses, not just this walk. Compare shoulder, arm and head paths, all non-mouth joints and the other two complete rigs. Count distinct motions per creature, not per random seed. Interrupt the Lamplighter at offsets 0, 6, 16, 24, 27, 60 and 83, on both weave settings. Compare the bare reset and the next 60 patrol steps to fresh placement. A clean jaw does not prove a clean neck. This does not play a second night.

Run [the height sweep](tools/eyeclear.mjs) on both game checkouts with `--eye 1.2,1.62,1.7,1.95 --far 0.4,0.7,1.0,1.5 --fine 2 --warm 0,37,173,409,911`. Keep each complete `out/eyeclear.json` and exit status before changing the heights. Run the same command with `--eye 1.62,1.7` as a separate control. A failing sweep is useful evidence, never a pass. Compare all four files in this order:

```bash
node tools/lib/lamp-jaw-clearance.mjs "$old" "$new" \
  "$w/clear347.json" "$w/clear348B.json" \
  "$w/clear347-standing.json" "$w/clear348-standing.json"
```

Map part names by mesh identity. The old sweep calls the jaw `n3`, not the upper neck. The new jaw is `mouth`, the dark panel is `maw`, and the upper neck is still `n2`. Preserve the older failing dump for [the Statue check](#the-statue-reaches-for-the-guard) too.

### A separate last-second crouch

[R475](kit/mail/lead-966-jaw.md#last-second-crouch) uses the same office start. Change **only** the last 16 inputs on the flat Quest-graphics walk. The following are zero-based body input indices. The first read is 0. These are not rule batches or display frames.

- 3375–3382: run forwards for eight inputs without turning.
- 3383–3386: release movement, standing still.
- 3387–3390: hold crouch, still without moving.

[The check](tools/lib/lamp-jaw-duck.mjs) logs the full input prefix, all rule batches, the last footsteps, eye and lens. It stores one complete 1280 × 720 screen two steps after the loss. Read out the actual drawing plane from the projection. On the CPU only, intersect the front-facing triangles along the native pixel centres before and after rejecting surfaces too close to the lens. Exclude everything behind the eye. The independent single-pixel ray at (452, 16) uses top-left origin and sample centre (452.5, 16.5). Count the nearest actor part that replaces the rejected one, or none. This measures a missing surface, not a count of differently coloured pixels.

Run `node tools/lib/lamp-jaw-duck.mjs play GAME SHELF` on a fresh shelf and `node tools/lib/lamp-jaw-duck.mjs read GAME SHELF` to verify the saved evidence. A complete recording with a reproduced drawing failure exits **2**. A broken capture or assertion is not a reproduction. Exit 0 clears only this sample, not the full height sweep or a physical headset. Do not repeat the walk to recover from a reader error if the archive and screenshot already exist.

To verify the recorded failure rather than aiming for it by eye, start from the same `old`, `new` and `w` paths as the standing test. Do not put a pipe after `node` unless the exit status is retained.

```bash
check_cut(){
  local rc=0
  node tools/lib/lamp-jaw-duck.mjs read "$1" "$2" || rc=$?
  case $rc in
    2) printf 'Clipping reproduced on %s\n' "$1";;
    0) printf 'No cut on this view of %s\n' "$1";;
    *) return "$rc";;
  esac
}
check_cut "$old" "$w/duck348-old"
check_cut "$new" "$w/duck348-new"
```

Check the route hash before comparing the mask. The original path is `e5947db4693e056b97f05a1a2f68ba087454c6666db130e0b9718f6eafdd69f0`; its lost positions hash to `8fa75d1b20a95b110ed8b22a64762cca788e77a7489d9ed7b03b49a872aa61b2`. Compare the first surface **and** its replacement. A different colour behind a cut does not fix the cut. Preserve both the native screen and the unrounded lens; the body path alone cannot recreate that ray.

## Crouching as the Lamplighter catches the guard

Use [the same last 16 inputs](#a-separate-last-second-crouch) for the flat views. In [the emulated headset](tools/lib/lamp-clear-plan.mjs), push the left stick forwards and click it for the run. Let go, then click the right stick to lower the guard. Read the game’s response to each controller change. Do not set the player height, put the creature in position, force a loss or aim the camera again.

Use separate production builds of `recessed` and `clearance` from [the build inventory](tools/lib/comfort-release.mjs). The records commit between them changes no game input. Use the same browser, renderer and IWER version in each pair. The data here are from local software rendering, not a physical Quest. See [the test record](kit/mail/lead-967-clearance.md) for the limits.

### Reading the saved runs

The following commands only read the existing visits, tables, paired report and comparison pictures. Keep their exit statuses. The four height files are the complete outputs of [the sweep](tools/eyeclear.mjs) with the arguments under [the standing catch](#replaying-the-standing-catch), first all four heights, then just 1.62 and 1.70 m. The old four-height command failed. The reader requires that failure.

```bash
set -euo pipefail
w=out/work; old=$w/trial348B; new=$w/trial349
qa(){ node "tools/lib/$1.mjs" "${@:2}"; }
test "$(git -C "$old" rev-parse HEAD)" = 81e0e7a7dfbbbfe2423a55802de8e199b9561948
test "$(git -C "$new" rev-parse HEAD)" = 5568c0b692f4104e4556a1ac4d800694263bf40c
qa comfort-release "$old"
qa comfort-release "$new"
controls=("$old" "$w/duck348-new" "$w/crouch349-old")
pair=("${controls[@]}" "$new" "$w/duck349" "$w/crouch349-new" "$w/crouch349.json")
qa lamp-clear-check control "${controls[@]}" desktop stereo
qa lamp-clear-check read "${pair[@]}"
qa lamp-clear-control grid "$old" "$new" \
  "$w/clear348B.json" "$w/clear349.json" \
  "$w/clear348-standing.json" "$w/clear349-standing.json"
qa lamp-clear-control starts "$old" "$new"
qa lamp-clear-control other "$old" "$new"
qa lamp-clear-control standing "$old" "$new" "$w/jaw348-newB" "$w/jaw349"
qa lamp-clear-plates "${pair[@]}" "$w/proof259-a" read
```

### Recording new runs

Choose fresh paths directly under `out/work`. Never write over an earlier failure. Keep the original Quest-graphics flat control: its archive is pinned. Run the original standing tests only when the original files are missing. Record one visit at a time. The game uses the same rules to decide whether a catch happens in both builds.

```bash
for side in old new; do
  game=$old; test "$side" = old || game=$new
  for mode in desktop stereo; do
    qa lamp-clear-live "$game" "$w/replay349-$side" "$mode"
  done
done
qa lamp-jaw-duck play "$new" "$w/replay349-flat"
for mode in flat stereo desktop; do
  qa lamp-jaw-live "$new" "$w/replay349-walk" "$mode"
done
replay=("$old" "$w/duck348-new" "$w/replay349-old" "$new" "$w/replay349-flat" "$w/replay349-new" "$w/replay349.json")
qa lamp-clear-check write "${replay[@]}"
qa lamp-clear-check read "${replay[@]}"
qa lamp-clear-control standing "$old" "$new" "$w/jaw348-newB" "$w/replay349-walk"
qa lamp-clear-plates "${replay[@]}" "$w/replay349-sheets"
qa lamp-clear-plates "${replay[@]}" "$w/replay349-sheets" read
```

### Reading the result

- [The route reader](tools/lib/lamp-clear-read.mjs) verifies the submitted views as well as the inputs. On the stick crouch, check body height and the interpolated view separately. The rig is not the latest body position. Keep the native viewport of each sample. Only compare the same player and step before and after.
- [The pair check](tools/lib/lamp-clear-check.mjs) requires identical controls, lens matrices, player motion, loss, cues, blackout and return before and after. Across the two different flat sampling schedules only, allow up to 1e-13 in the fractional clock and 1e-14 in pose numbers. Never use that allowance to change a mask, camera within a pair, or test result.
- The first visible triangle, the fraction behind the lens, and the part actually in front are different measures. At (452, 16), compare the head and its replacement at the same native sample. Then compare all 24,202 old positions and look for new losses elsewhere. Use the right eye's own projection and local coordinates. These are CPU intersections with the recorded creature, not colour thresholds, GPU readbacks of depth or measurements of the whole room.
- Check the last approach separately. A missing head can have **zero** lost positions if it is entirely behind the eye. Read the projected and foremost head counts, the actual draw submissions and the number of vertices behind the plane. Compare the change in head, body and eye position from −1 to 0, not just the difference between builds at 0. The single original flat photograph cannot supply a −1 measurement.
- For the corrected catch itself, require the head to be submitted once in each sampled view before black and no vertex behind the plane. At each depth check require at least one sample with the head in front of the other parts in that particular eye. This is a guard against a missing head, not a test for a readable face. The old stereo control must still reproduce its losses separately in each eye.
- [The controls](tools/lib/lamp-clear-control.mjs) keep four tests independent: a sweep for clearance, the change at short standing starts, nine model replays with reset checks, and the ordinary standing walk in three players. A clear sweep does not imply a smooth approach. A normal standing walk does not represent every possible distance.

## The Lamplighter's last steps

R476 extends [the crouch test](#crouching-as-the-lamplighter-catches-the-guard) into the run. It tests an isolated change, not the live address. See [the comparison](kit/mail/lead-968-approach.md) for the two builds, the trial that failed before this one, and the limits of the pictures.

### Inspecting the comparison

Use the unchanged builds and six saved local visits. The two commits are the exact inputs named `clearance` and `approach` in [the inventory](tools/lib/comfort-release.mjs). The second is a candidate from Night, not a claim that `build` contains it. The paths here are for the build workspace, not files shipped with the game.

```bash
set -euo pipefail
w=out/work; old=$w/trial349; new=$w/trial350
qa(){ node "tools/lib/$1.mjs" "${@:2}"; }
test "$(git -C "$old" rev-parse HEAD)" = 5568c0b692f4104e4556a1ac4d800694263bf40c
test "$(git -C "$new" rev-parse HEAD)" = 85627279ca6e18f70961e8fbc9c7e8755fa37c83
qa comfort-release "$old"
qa comfort-release "$new"
l=("$old" "$w/run350-old")
r=("$new" "$w/run350-new")
pair=("${l[@]}" "${r[@]}" "$w/run350.json")
qa lamp-approach-check control "${l[@]}"
qa lamp-approach-check require "${pair[@]}"
inspect(){
  qa lamp-approach-check features "$@"
  qa lamp-approach-check lenses "$@"
  qa lamp-approach-routes "$@" --lenses
  qa lamp-approach-routes "$@" --lenses --at-step
}
inspect "${l[@]}"
inspect "${r[@]}"
qa lamp-clear-control --approach grid "$old" "$new" \
  "$w/clear349.json" "$w/clear350.json" \
  "$w/clear349-standing.json" "$w/clear350-standing.json"
for what in starts placed other; do
  qa lamp-clear-control --approach "$what" "$old" "$new"
done
qa lamp-approach-plates "${pair[@]}" "$w/proof260-a" read
```

The [live test](tools/lib/lamp-clear-live.mjs) records both flat players and an emulated Quest 3. The flat settings use the same body input sequence, not a replay of headset movement. For a new recording choose **unused** destinations and run serially. Do not recapture either run merely to read it.

```bash
for side in old new; do
  game=$old; test "$side" = old || game=$new
  for mode in flat desktop stereo; do
    qa lamp-clear-live "$game" "$w/replay350-$side" "$mode" --approach
  done
done
fresh=("$old" "$w/replay350-old" "$new" "$w/replay350-new" "$w/replay350.json")
qa lamp-approach-check write "${fresh[@]}"
qa lamp-approach-check require "${fresh[@]}"
qa lamp-approach-plates "${fresh[@]}" "$w/replay350-sheets"
qa lamp-approach-plates "${fresh[@]}" "$w/replay350-sheets" read
```

### What to check at the Loading dock

- Start at the title with seed 7. Follow the same walk, then [run eight steps, stop four and crouch four](tools/lib/lamp-clear-plan.mjs). On the controller, hold the left stick to run, release it, then click the right stick once. The rules decide the loss. The first catch sample is 0. The hit is later.
- At every offset from −16 through +12, then at the hit, count head submissions, vertices behind the plane, front head samples and lost surface positions **separately in each eye**. The [pair check](tools/lib/lamp-approach-check.mjs) compares like-sized views, not a reduced buffer against a full screen. Its `require` action also checks that the movement at 0 and the largest movements through +6 fell, with the player and lens unchanged. Inspect the entire path: a smaller jump at 0 can hide a larger one earlier or later.
- [The independent triangle test](tools/lib/lamp-approach-starts.mjs) uses the camera of that eye. A vertex less than 50 mm ahead is not necessarily less than 50 mm away. Check radial distance to the mesh, whether the eye is inside it and whether a front face intrudes into the part of the lens that would actually be drawn. Keep a part outside the field of view in the depth record. Do not count it as a missing pixel.
- [Neighbouring timings](tools/lib/lamp-approach-routes.mjs) are model runs at 320 × 180, not extra browser visits. The default reconstruction must reproduce the recorded flat control's camera and poses. The additional `--at-step` run uses the same flat lens with no interpolation. It is not either recorded headset eye. `Angle` reports the surface test; `Route` also flags any head vertex behind the plane, even outside the picture. A successful read can report faults.
- Recheck the [earlier crouch](#reading-the-saved-runs), four-height and standing sweeps, short standing starts, nine model replays and interrupted resets. They do not replace the unmodified standing walk. Before any adoption, record that walk with `lamp-jaw-live` on all three players as in [the standing catch](#replaying-the-standing-catch), then use `qa lamp-clear-control --approach standing "$old" "$new" "$w/jaw349" "$w/jaw350"`. Require every saved pose, lens, cue and picture to match. Test Film determinism, balance and the browser smoke paths on the same isolated tree before taking any game change.

## The first open mouth in each eye

Use [the original run and the two isolated trials](kit/mail/lead-969-onset.md), not an arbitrary new checkout. The [previous comparison](#the-lamplighters-last-steps) asks whether a head is still in the picture. The [opening check](tools/lib/lamp-approach-onset.mjs) asks whether an opening that was there is still there, in that same eye at that same step. A pass on the first question does not answer the second.

From the repository root, with the saved local visits and their original builds, read rather than recapture:

```bash
set -euo pipefail
w=out/work
qa(){ node "tools/lib/$1.mjs" "${@:2}"; }
base=("$w/trial349" "$w/run350-old")
b=("${base[@]}" "$w/trial350" "$w/run350-new")
c=("${base[@]}" "$w/trial351" "$w/run351-new")
for tree in trial349 trial350 trial351; do qa comfort-release "$w/$tree"; done
qa lamp-clear-control --approach standing "$w/trial349" "$w/trial350" "$w/jaw349" "$w/jaw350"
qa lamp-approach-onset read "${b[@]}" "$w/run350.json" "$w/jaw350" "$w/onset351.json"
qa lamp-approach-sequence read "$w/proof261-a" "${b[@]}" "$w/jaw350" "$w/onset351.json"
qa lamp-approach-check read "${c[@]}" "$w/run351.json"
qa lamp-approach-onset read "${c[@]}" "$w/run351.json" --crouch-only "$w/onset351C.json"
qa lamp-approach-sequence read "$w/proof261-c" "${c[@]}" --crouch-only "$w/onset351C.json"
qa lamp-approach-check lenses "$w/trial351" "$w/run351-new"
qa lamp-approach-routes "$w/trial351" "$w/run351-new" --lenses
qa lamp-approach-routes "$w/trial351" "$w/run351-new" --lenses --at-step
```

- The two releases are pinned separately. Each changes the same two game files relative to the playable control. Neither is a successor to the other. Never use the standing run from B as a standing run from C.
- `read` reconstructs the report from recorded views and compares every byte. A successful read may reproduce a fault. For new evidence use `write` in the pair check, then `store` instead of `read` in the opening and picture tools, with unused names directly under `out/work`. Work in sequence. Never overwrite the inputs.
- For the decision, replace `read` with `require` in an **opening** command. It must stop on any lost opening, then on a failed head or motion condition, then on a missing standing visit. An early rejection may use `--crouch-only`; it cannot pass. For a candidate that survives, the separate original-versus-trial standing comparison, wider coverage and browser checks are still mandatory.
- Count columns where the front surface runs from head through the dark interior to lower lip without a gap. Work in the local viewport for each eye. An interior off screen is not the same as one hidden behind another surface. A projected opening does not establish contrast or recognition. Only saved full-size frames have a colour comparison. The smaller intervening views establish a sampled pose, not a recorded full-size screen.
- Offset 0 starts the catch; +27 is the impact view. Compare horizontal retreat to motion in three dimensions and the changing distance from head to eye. A crouching guard can move even while the creature retreats. Keep the original inputs, lens, near plane, exposure, light and sound schedule.

## The Statue after a restart

R474. Does the guard see the last catch in the Statue's pose when starting the next night? Run the [ordinary Sculpture court loss](tools/lib/statue-reach-live.mjs) on seed 5. Let the game cut to black and show the report. Release and press Enter anew on the armed title. The game [adds one to the starting seed](src/game/game.js), so the comparison is **Night 2 against a fresh seed 6**, not seed 5 twice.

Use the [pinned playable build](kit/mail/lead-970-restart.md) with its original production files. The paths here are local, not part of a fresh checkout. Run one command at a time with the project disk guard. Preserve existing visits: only the read commands belong on an existing set.

```bash
set -euo pipefail
w=out/work
game=$w/trial349
visits=$w/probe352
result=$w/replay352.json
pics=$w/proof262
node tools/lib/comfort-release.mjs "$game"
node tools/lib/statue-restart-read.mjs "$game" "$visits" restart fresh
node tools/lib/statue-restart-check.mjs read "$game" "$visits" "$result"
node tools/lib/statue-restart-pictures.mjs read "$game" "$visits" "$result" "$pics"
```

For new evidence, give the visits, result and pictures unused names directly under `out/work`. Run these instead, followed by the read commands on the new paths:

```bash
node tools/lib/statue-restart-live.mjs "$game" "$visits" restart
node tools/lib/statue-restart-live.mjs "$game" "$visits" fresh
node tools/lib/statue-restart-read.mjs "$game" "$visits" restart fresh
node tools/lib/statue-restart-check.mjs store "$game" "$visits" "$result"
node tools/lib/statue-restart-pictures.mjs store "$game" "$visits" "$result" "$pics"
```

Use `strict` instead of `read` on the **check** command to test the reset itself. A reproducible record of a defect passes the byte comparison and fails the reset test. A new game build needs its own inspected release pin. Never substitute another script in the old release or copy a reference frame forward.

- The [route](tools/lib/statue-restart-route.mjs) supplies one normal input per body step. No creature placement, altered wake order, forced catch or time jump. The cold control draws the same initial displays with its title up. Check the initial Enter presses, absolute clock, fraction of a step, canvas changes and actual traffic. On each request with a long gap the intermediate draws retain the preceding canvas size.
- Compare the [recorded views](tools/lib/statue-restart-page.mjs) at the same guard position, lens and lighting. These are flat pictures with Quest graphics, not a headset. Large frames are 1280 × 720. Intermediate 320 × 180 frames are not full-size video. Separate the player's flashlight, the beam test and the rule that stops the Statue. On this route the Listener wakes first.
- Compare the neck, arm and hand vertices, legs, projected head centre and visible colour separately. For every joint different on step 1, compare its local transform to the previous catch at +83, +84 and +179. Only the neck is sampled on the title itself. Compare the silhouette changes to the actual changed pixels and use both head bounds together when counting changes. The projected surface mask contains the creature only, not the room. It cannot prove the guard recognised a shape.
- The [torch pattern and dust](src/main.js) depend on the starting page seed. Their values need not match when the simulation seed does. Check the dark view at step 544 and both dark moving views independently. Do not count all differences in a lit picture as a moving head. The [comparison sheet](tools/lib/statue-restart-pictures.mjs) keeps one crop and enlargement for both heads. It does not centre each one independently.

## Checking the Statue reset in both releases

R474, [lead 971](kit/mail/lead-971-reset.md). A restored pose on the CPU is not proof of a restored picture. Keep the two starts on the old game as a negative control. Use the [same procedure](#the-statue-after-a-restart) on the other build. Check each release independently, then compare matching visits across releases. A change to the night rules, camera, reach, loss screen or first catch fails even if the new sleeper matches a fresh game.

These are **read** commands on the saved work folders, not paths in Git. Use one job at a time with the project disk guard. The names `old` and `new` below mean the pinned production packages from 5568c0b and 5937b41, not two names for the current branch.

```bash
set -euo pipefail
w=out/work
old=$w/trial349
new=$w/trial353
before=$w/probe352
after=$w/probe353
cross=$w/cross353.json
pages=$w/proof263
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
node tools/lib/statue-restart-check.mjs read "$old" "$before" "$w/replay352.json"
node tools/lib/statue-restart-check.mjs strict "$new" "$after" "$w/replay353.json"
node tools/lib/statue-reset-release.mjs read "$old" "$new" "$before" "$after" "$cross"
node tools/lib/statue-reset-pictures.mjs read "$old" "$new" "$before" "$after" "$cross" "$pages"
```

- To record new evidence, get each exact commit into its own clean checkout. Rebuild the corresponding 130-file distribution using the same release inputs. Check the HTML, script, manifest, tree and companions against [the pins](tools/lib/comfort-release.mjs). Do not replace a mismatched file with a saved one. For new visits, use empty names under `out/work`. Run the two live routes and store their separate replay files as in [the earlier test](#the-statue-after-a-restart). On a new comparison and a new picture folder use `store` once instead of `read` on the final two commands, then verify using `read`. Do not write to the previous folders.
- The [cross-check](tools/lib/statue-reset-release.mjs) requires the original failure, all five new checks and all fresh-page screens. Match every sampled camera, action, light state, input, report and submitted pose after waking. Compare the entire unlit screen against the old fresh start and the new fresh start. A change in the head rectangle alone does not account for the whole actor. The [two sheets](tools/lib/statue-reset-pictures.mjs) show actual restarted nights: same head rectangle at eight times scale, no exposure adjustment, then two half-width views of the release, the last approach and contact at native size.
- Rebuild the 96 arm and hand vertices on each visible catch step. Check clearance against the real lens, relative motion of both hands, and their visible area separately at every sampled full reach. Samples do not establish rendered speed or what someone could recognise in a headset.
- Check the [return to title](src/game/game.js) separately. It already calls reset. The recorder has no full pose there but reads the neck. On each title sample require the old neck to equal the last turn at blackout and the new neck to be neutral. Match every other title field, including the report, and every saved title pixel. This is not a leg measurement on the title.

### Keeping the other catches intact

Repeat the [standing walk](#replaying-the-standing-catch), [sparse crouch](#a-separate-last-second-crouch) and [two other crouches](#crouching-as-the-lamplighter-catches-the-guard) on the new game. Do not replace the one-photo flat Quest run with a denser route that happens to end at the same place. For the eye sweeps use `node tools/eyeclear.mjs --eye 1.2,1.62,1.7,1.95 --far 0.4,0.7,1.0,1.5 --fine 2 --warm 0,37,173,409,911` in the isolated checkout, then repeat with `--eye 1.62,1.7`. Preserve each `out/eyeclear.json` separately before running another sweep.

```bash
control=tools/lib/statue-reset-control.mjs
node "$control" grid "$old" "$new" "$w/clear349.json" "$w/clear353.json" "$w/clear349-standing.json" "$w/clear353-standing.json"
node "$control" motion "$old" "$new"
node "$control" standing "$old" "$new" "$w/jaw349" "$w/jaw353"
node "$control" crouch "$old" "$new" "$w/duck349" "$w/crouch349-new" "$w/duck353" "$w/crouch353"
```

Read the [controls](tools/lib/statue-reset-control.mjs) as equality tests between releases. Preserve the earlier missing head samples before contact and the interrupted Lamplighter neck tests; neither is fixed by the Statue reset. A passing lens sweep is not a full approach check. Before adoption also run the balance, Film order, player and browser smoke checks and the project gate. Never deploy a trial to run this comparison.

## The Lamplighter after a restart

The [Loading dock check](kit/mail/lead-972-lamp.md) follows a real loss, a return to the title and a new press. The two columns of pictures 808 and 809 are both from the same production game. They compare a second night with a fresh start, not two versions of the code.

The first [walk](tools/lib/lamp-restart-route.mjs) uses seed 11 with the flashlight on. The game chooses seed 12 on the second Enter. A separate page uses seed 12 from load, stays on its title for the first set of display updates and starts at the same absolute time. Seed 11 and seed 12 differ in later wake order. They have the same walk and Lamplighter-first loss. Do not set a new seed on a running night or move either character for the picture.

Use two clean, separately compiled production packages. Check the [release identifiers](tools/lib/comfort-release.mjs) and all 130 files before serving either. The paths here read the original local evidence. For a new run, use empty visit directories and unused output filenames directly under `out/work`. Run one process at a time.

```bash
set -euo pipefail
w=out/work
old=$w/trial353
new=$w/trial354
before=$w/lamp354
after=$w/lampTrial354
first=$w/replay354.json
second=$w/replayTrial354.json
cross=$w/cross354.json
plots=$w/proof264
node tools/lib/lamp-restart-route.mjs
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
node tools/lib/lamp-restart-read.mjs "$old" "$before" restart fresh
node tools/lib/lamp-restart-read.mjs "$new" "$after" restart fresh
node tools/lib/lamp-restart-check.mjs read "$old" "$before" "$first"
node tools/lib/lamp-restart-check.mjs strict "$new" "$after" "$second"
node tools/lib/lamp-reset-release.mjs read "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
node tools/lib/lamp-restart-pictures.mjs read "$old" "$before" "$first" "$plots"
```

For new evidence, run this function first, once for each package. Then use `store` once in place of `read` on the release and picture commands above, and recheck every result with the read commands. The stored files are exclusive writes. Do not reuse an old path or regenerate pictures to fix a failed comparison.

```bash
record_approach() {
  local package=$1 visits=$2 replay=$3
  node tools/lib/comfort-release.mjs "$package"
  node tools/lib/lamp-restart-live.mjs "$package" "$visits" restart
  node tools/lib/lamp-restart-live.mjs "$package" "$visits" fresh
  node tools/lib/lamp-restart-read.mjs "$package" "$visits" restart fresh
  node tools/lib/lamp-restart-check.mjs store "$package" "$visits" "$replay"
}
```

- `read` verifies the measurement, including a recorded failure. `strict` tests the game. On the original version it must fail specifically with “Lamplighter restart differs from clean night”. Require all nine checks on the candidate. Do not replace a failed `strict` comparison with `read`.
- The [page observer](tools/lib/lamp-restart-page.mjs) reads two local angles even while the actor is hidden. It reads submitted world matrices only on actual draws. The title event precedes the reset in the game. Check the rendered title too. Require a real key release and a fresh press, not a repeated keydown. Body inputs count from zero. Samples come after a step. The game rules update less often, so several distinct samples can have the same displayed time.
- At both seed 12 starts turn off the flashlight on input intervals [2970, 3090) and [3330, 3375). The [reader](tools/lib/lamp-restart-read.mjs) checks 3,391 inputs, 227 rule updates, body and creature traces, actual light states, report, Enter events, requests and full RGB pictures. Compare the 401 scheduled displays, including the changes in image size. There are two earlier startup pictures. These are samples in a flat browser with Quest graphics, not a video, stereo pair or speed test.
- For each visit, rebuild the page's own beam texture and dust from its opening seed. They do not change when a second night starts. Compare the complete 1280 × 720 pictures across pages with the flashlight **off**. With it on, require exact pixels only between matching page seeds across releases. Never explain a changed pose by the dust or equate a projected mask with actual lighting.
- The [pose and image comparison](tools/lib/lamp-restart-check.mjs) separates the skull, lower jaw in skull coordinates, bulb, light target, light direction and screen colours. The [release comparison](tools/lib/lamp-reset-release.mjs) also replays each rotation separately on a copy of the original model. That is a geometry test only. The actual changed pixels come from the independently compiled games. Preserve every fresh-page picture, the first loss and the second lunge through black.
- [Pictures 808–810](tools/lib/lamp-restart-pictures.mjs) use native-width views and identical rectangles on both sides. The enlargements are nearest-neighbour, with no change to exposure. The last picture shows the flashlight returning and contact. It is not a restart comparison.

### Guarding the other catches after a lamp change

The optional `--lamp` flag on the [earlier controls](tools/lib/statue-reset-control.mjs) selects the two Lamplighter releases. Without it, the older Statue comparison must still detect the 12 carried neck turns. With it, require those 12 to clear, keep the two already neutral controls and match all nine catch motions, jaw shapes and clean starts. Run the same eye sweeps, standing walk and three crouches as in [the previous release](#keeping-the-other-catches-intact). Keep the original sparse flat view and the missing head samples separate from the near-plane checks.

For `--lamp statue`, record a new [Statue restart and fresh start](#the-statue-after-a-restart) using the candidate. Compare the full pair to the previous good pair. This mode allows no pose or pixel changes, including those before waking. Do not substitute the earlier negative control for either good run.

Read the checks individually, after their inputs exist. A missing input is an unfinished test, not a pass. Here `old` is the accepted Statue reset and `new` is the isolated Lamplighter reset, as defined in the Loading dock check.

```bash
control=tools/lib/statue-reset-control.mjs
node "$control" --lamp motion "$old" "$new"
node "$control" --lamp grid "$old" "$new" "$w/clear353.json" "$w/clear354.json" "$w/clear353-standing.json" "$w/clear354-standing.json"
node tools/lib/statue-restart-read.mjs "$new" "$w/probe354" restart fresh
node tools/lib/statue-restart-check.mjs strict "$new" "$w/probe354" "$w/statue354.json"
node "$control" --lamp statue "$old" "$new" "$w/probe353" "$w/probe354"
node "$control" --lamp standing "$old" "$new" "$w/jaw353" "$w/jaw354"
node "$control" --lamp crouch "$old" "$new" "$w/duck353" "$w/crouch353" "$w/duck354" "$w/crouch354"
```

Keep the old failures reproducible too. The original motion comparison must still find the two neck turns carried into 12 of 14 interrupted starts. The earlier [Statue comparison](#checking-the-statue-reset-in-both-releases) must still find its original unlit difference and its correction. Neither relies on the new release. Follow the player, balance, Film and smoke checks separately. A scripted flat comparison cannot certify a physical headset.

## Confirming the Lamplighter change

[Lead 973](kit/mail/lead-973-controls.md) checks a specific distinction: the old neck angles must disappear on the second night, but an ordinary first-night loss must not change. Use the two compiled packages and the four saved visits from [the restart test](#the-lamplighter-after-a-restart). Run its strict checks first. The original must fail for the carried angles, not a missing file. Require a clean candidate and the [other catch controls](#guarding-the-other-catches-after-a-lamp-change).

For an independent run, use new directories directly under `out/work`. The seed 7 routes use ordinary play, not a forced catch. Run one browser at a time. Keep the sparse flat crouch as well as the two longer crouches. The following names are for a fresh set on the corrected release, not the stored evidence.

```bash
set -euo pipefail
w=out/work
old=$w/trial353
new=$w/trial354
walk=$w/check-reset-walk
duck=$w/check-reset-duck
low=$w/check-reset-low
for path in "$walk" "$duck" "$low"; do test ! -e "$path"; done
for mode in flat desktop stereo; do
  node tools/lib/lamp-jaw-live.mjs "$new" "$walk" "$mode"
done
node tools/lib/statue-reset-control.mjs --lamp standing "$old" "$new" "$w/jaw353" "$walk"
node tools/lib/lamp-jaw-duck.mjs play "$new" "$duck"
for mode in desktop stereo; do
  node tools/lib/lamp-clear-live.mjs "$new" "$low" "$mode"
done
node tools/lib/statue-reset-control.mjs --lamp crouch "$old" "$new" "$w/duck353" "$w/crouch353" "$duck" "$low"
```

For the recorded comparison, read the original folders. The [picture recipe](tools/lib/lamp-reset-pictures.mjs) checks both game identities, the saved four-visit result and each input picture. It does not play the game. With the original paths `read` rebuilds both exports in memory and requires the same JPG and record bytes. To make new sheets, use `store` once with a new output directory, then `read` on that directory. The recipe uses Sharp, ImageMagick and DejaVu Sans regular and bold.

```bash
w=out/work
node tools/lib/lamp-reset-pictures.mjs read "$w/trial353" "$w/trial354" \
  "$w/lamp354" "$w/lampTrial354" "$w/cross354.json" \
  "$w/jaw354" "$w/duck354" "$w/crouch354" "$w/proof265"
```

- 811 shows two real second nights on the same walk, flashlight off. At body steps 3,346 and 3,375, crop from (402, 338) at 320 × 210 and (344, 340) at 320 × 320 respectively. Each pair uses the same rectangle at twice size, nearest neighbour. The baseline is on the left, the correction on the right. Measure differences at native resolution against the matching fresh start, not on the JPG.
- 812 has three complete stereo submissions, left eye first. The standing approach at −15 is from a different play than the crouch at +2 and +27. Do not treat these as consecutive frames. A complete mouth at contact and a clear near plane during the catch do not prove a continuous approach. Record the absent head at −4 and −1 separately.

## The Listener after a restart

[Lead 974](kit/mail/lead-974-listener.md) tests whether a loss leaves the Listener's head tilted on the next night. Compare the second night with a clean page running the same seed. Then compare the two releases at the same point on the same page type. Only the second comparison holds the flashlight pattern and dust fixed while the beam is on.

Use the lead checkout for the readers. Supply two separate, clean production builds at the exact [pinned commits](tools/lib/comfort-release.mjs): Night 202 (`0cf0e57`, before) and Night 203 (`5400bff`, after). A later merge can have the same tree but a different build stamp. Check each package's 130 files. The following Bash commands read the original evidence without writing over it. Run one process at a time from the repository root, with the disk check and time limit for each job.

```bash
set -euo pipefail
w=out/work
old=$w/trial354
new=$w/trial356
before=$w/listener356
after=$w/listenerTrial356
first=$w/replay356.json
second=$w/replayTrial356.json
cross=$w/cross356.json
plots=$w/proof266
node tools/lib/listener-restart-route.mjs
for pkg in "$old" "$new"; do node tools/lib/comfort-release.mjs "$pkg"; done
node tools/lib/listener-restart-read.mjs "$old" "$before" restart fresh
node tools/lib/listener-restart-read.mjs "$new" "$after" restart fresh
check=tools/lib/listener-restart-check.mjs
node "$check" read "$old" "$before" "$first"
if reason=$(node "$check" strict "$old" "$before" "$first" 2>&1); then
  echo 'The original failure was not reproduced' >&2
  exit 1
else
  test "$?" -eq 1
  grep -Fxq 'AssertionError [ERR_ASSERTION]: Listener restart differs from clean night' <<<"$reason"
fi
node "$check" strict "$new" "$after" "$second"
node tools/lib/listener-reset-release.mjs read "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
node tools/lib/listener-reset-pictures.mjs read "$old" "$new" "$before" "$after" "$cross" "$plots"
```

For another recording, assign unused paths directly under `out/work` to all six outputs. Define and run this function on both releases after verifying the packages. Then run the release and picture commands once with `store` in place of `read`, in that order. Verify with the read and strict checks above, using those same new paths. Do not write into saved visits, even if the same frame exists under another name.

```bash
record_listener() {
  local pkg=$1 visits=$2 replay=$3
  test ! -e "$visits" && test ! -e "$replay" || return 1
  node tools/lib/listener-restart-live.mjs "$pkg" "$visits" restart
  node tools/lib/listener-restart-live.mjs "$pkg" "$visits" fresh
  node tools/lib/listener-restart-read.mjs "$pkg" "$visits" restart fresh
  node tools/lib/listener-restart-check.mjs store "$pkg" "$visits" "$replay"
}
record_listener "$old" "$before" "$first"
record_listener "$new" "$after" "$second"
```

### Distinguishing a tilted head from moving ears

- The [route](tools/lib/listener-restart-route.mjs) finds consecutive Listener-first seeds from the ordinary rules. The first walk starts in the office on 3. After the loss and return to title, press and release Enter again. Let the game choose 4. On the clean seed 4 page stay at the title through the first display schedule. Neither run places the player in Storage or forces a wake, sound target or loss.
- On seed 4 the flashlight is off for zero-based input ranges [2970, 3090) and [3270, 3330). Images are labelled by completed body steps. The beam is on at 3,270, off at 3,330 and on at 3,331. The rules consume footsteps on their own ticks. Read the exact movement, hearing and cue histories, not just the last input.
- The [observer](tools/lib/listener-restart-page.mjs) separates the title event before reset from the displayed title after reset. It records local angles while the figure sleeps, and world matrices only for surfaces submitted to the player's camera. The [comparison](tools/lib/listener-restart-check.mjs) checks the neck separately from both ear hinges and the jaw. Projected first-hit masks identify changed edges. They are not screenshots. A submitted mesh can still be hidden behind the head.
- The [four-visit check](tools/lib/listener-reset-release.mjs) requires the old failure, unchanged fresh pictures, the same first loss and second catch, and exact RGB agreement against both clean controls with the flashlight off. The first two unlit images do not show a head. Count them as empty controls, not sightings. Never compare a lit second night against a lit clean page as if they shared the same dust and lens pattern.
- The [picture recipe](tools/lib/listener-reset-pictures.mjs) uses Sharp, ImageMagick and DejaVu Sans. Original 1280 × 720 frames sit above paired crops. For 813 use step 3,270 full, then (818,360) and (818,348) at 320 × 260 on steps 3,061 and 3,270. For 814 use 3,331 full, then (580,334) at 160 × 154 on 3,316 and (530,418) at 320 × 272 on 3,330. The same rectangles on each release are enlarged to 640 pixels wide by nearest neighbour. Read the lossless originals for counts, never a JPG.

### Keeping the other two resets

The [motion check](tools/lib/listener-reset-control.mjs) compares the full nine model catches, 14 Lamplighter interruptions and eight further interruptions per creature. For each of the latter, test 180 steps against a newly made rig. A single camera match cannot establish that the underlying pose reset. Run both clearance sweeps in each isolated build with `node tools/eyeclear.mjs --eye HEIGHTS --far 0.4,0.7,1.0,1.5 --fine 2 --warm 0,37,173,409,911`. Set HEIGHTS to `1.2,1.62,1.7,1.95` and then `1.62,1.7`. Save `out/eyeclear.json` separately after each run. These commands compare the archived results:

```bash
control=tools/lib/listener-reset-control.mjs
node "$control" motion "$old" "$new"
node "$control" grid "$old" "$new" "$w/clear354.json" "$w/clear356.json" "$w/clear354-standing.json" "$w/clear356-standing.json"
```

Run balance, the office client, Film determinism and production smoke separately on the corrected package. Keep the [ear visibility check](kit/mail/lead-974-listener.md#next-check) separate from R474. Passing an eye-distance threshold says nothing about a head hiding the ears, or about comfort on a physical headset.

## The Listener's ears during the Storage catch

[Lead 975](kit/mail/lead-975-ears.md) compares the same player and sprint on two builds. MEASURED: the outward lean improved the two flat views but failed in stereo. Night 203 (`5400bff`) remains the playable control. Night 204 (`76fa0c7`) is a rejected local experiment, not a revision on the remote branch. Use the QA scripts in this checkout and clean compiled packages at the two [pinned revisions](tools/lib/comfort-release.mjs). The HTML points to different scripts; the other 128 served files have to match.

The second package requires the preserved `out/work/incoming357-night/night-204.bundle` and its parent `ca65389`, not just a fresh clone. Verify the [bundle and package identifiers](kit/mail/lead-975-ears.md#reproduction-record) before using it. Do not merge it, serve a development build, or substitute a different revision with a different stamp. The control can be measured on its own without the trial.

### Recheck the saved catch

Run each command from the repository root, with the free-space check and one job at a time. The paths in this example name the preserved run. `read` recomputes and compares without replacing the record. Each strict check must reject its input for the recorded reason, not a wrong script, broken route, mismatched archive or absent image. This is a way to verify a failure, not a relaxation of the acceptance test.

```bash
set -euo pipefail
w=out/work
old=$w/trial356
new=$w/trial357
before=$w/ears357
after=$w/earsTrial357
first=$before.json.gz
second=$after.json.gz
cross=$w/cross357.json
plates=$w/proof267
gaps=$w/earsGaps357
check=tools/lib/listener-ear-check.mjs
pair=tools/lib/listener-ear-pair.mjs
rig=tools/lib/listener-ear-rig.mjs
reject() {
  local lens=$1 count=$2 reason code
  shift 2
  if reason=$("$@" 2>&1); then
    echo 'Unexpectedly passed the visibility requirement' >&2
    return 1
  else
    code=$?
  fi
  test "$code" = 1
  grep -Fxq "AssertionError [ERR_ASSERTION]: $lens missing ears" <<<"$reason"
  grep -Fxq "$count" <<<"$reason"
}
for game in "$old" "$new"; do node tools/lib/comfort-release.mjs "$game"; done
node "$check" read "$old" "$before" "$first"
node "$check" read "$new" "$after" "$second"
node "$pair" read "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
reject flat '21 !== 84' node "$check" strict "$old" "$before" "$first"
reject left '78 !== 85' node "$check" strict "$new" "$after" "$second"
reject left '78 !== 85' node "$pair" strict "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
node "$rig" motion "$old" "$new"
node tools/lib/listener-ear-pictures.mjs read "$old" "$new" "$before" "$after" "$cross" "$plates" "$gaps" "$second"
```

### Capture a new pair

Keep `old`, `new`, `check`, `pair` and the function `reject` as above. Choose unused names directly under `out/work` instead of reusing any preserved path. The recorder refuses to overwrite an existing visit. These are QA comparisons, not a film render or new status numbers.

```bash
before=$w/earControlRepeat
after=$w/earChangeRepeat
first=$before.json.gz
second=$after.json.gz
cross=$w/earPairRepeat.json
plates=$w/earSheetsRepeat
gaps=$w/earGapsRepeat
for where in "$before" "$after" "$first" "$second" "$cross" "$plates" "$gaps"; do test ! -e "$where"; done
for dir in "$before" "$after"; do
  game=$old
  if [[ $dir == "$after" ]]; then game=$new; fi
  for lens in stereo flat desktop; do
    node tools/lib/lamp-jaw-live.mjs "$game" "$dir" "$lens" --listener
  done
  node "$check" store "$game" "$dir" "$dir.json.gz"
done
node tools/lib/lamp-jaw-live.mjs "$new" "$gaps" stereo --listener-gaps
node "$pair" store "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
reject flat '21 !== 84' node "$check" strict "$old" "$before" "$first"
reject left '78 !== 85' node "$check" strict "$new" "$after" "$second"
reject left '78 !== 85' node "$pair" strict "$old" "$new" "$before" "$after" "$first" "$second" "$cross"
node tools/lib/listener-ear-pictures.mjs store "$old" "$new" "$before" "$after" "$cross" "$plates" "$gaps" "$second"
```

The optional `--listener` selects the [seed 4 route](tools/lib/listener-ear-route.mjs). Without it the recorder still follows the Lamplighter. The ordinary title start, walk to Storage, noisy backward sprint and stop lead to a loss without positioning the creature or forcing a catch. The emulated headset uses the stick and its click. A missing or extra step, extra button event, different eye matrix, changed report or lost draw invalidates the comparison. The sound is off. Compare cue requests, not audio output.

### Read the evidence

Step 0 is the first caught pose. The lunge reaches full extension at +24; +27 is the standard close-up, not the start of the impact. Flat captures use half-step interpolation; emulated eyes use zero. Check the last picture and the first black one separately for each route. Do not advance one eye to match a different clock.

The [projection check](tools/lib/listener-ear-check.mjs) uses actual submitted pose and view matrices. It asks whether each ear is drawn, inside the depth range, and nearer than the other parts of the same creature at any pixel centre. It records the obstruction, the side of the face and the largest filled square, not just the bounding rectangle. It does not read scene colour. The two flat diagrams use 1280 by 720 for comparison even between native pictures, when the game renders at 320 by 180. The emulated viewports are 640 by 640 each.

The [second check](tools/lib/listener-ear-pair.mjs) reads the lossless pictures. At each sampled ear location it counts changed RGB triplets and the largest square with a difference in RGB sums greater than nine. It also compares the complete approach frame and black frame byte for byte. A projected sliver does not prove that a player can recognise an ear.

The [extra stereo run](tools/lib/listener-ear-gaps.mjs) changes only the capture schedule. Match all 91 records apart from framebuffer readbacks. Require the same pixels at +27 and black, then check the inner edges at +28, +33, +65, +66 and +67. This check is specific to the rejected trial; it must not become a condition that a future correction also fails. Inspect the full [picture sheets](tools/lib/listener-ear-pictures.mjs). Keep the [interruption and motion checks](tools/lib/listener-ear-rig.mjs) separate from the [earlier restart test](#the-listener-after-a-restart). Night 204 failed before release testing. No lead clearance grid, balance, office client, Film or smoke result is claimed for it.

## Holding a VR button through a controller interruption

[Lead 976](kit/mail/lead-976-controls.md) checks R473 from the game's actual Settings board, a night in the Security office and separate title visits. The controls are sent to the headset emulator, never straight to the game. The test is not a headset speed or comfort measurement. Use the [pinned production packages](tools/lib/comfort-release.mjs), not a development server. Night 203 is the playable build. The correction, VR 261, is a local trial with parent `abbffa38`. Only that trial needs the preserved `out/work/incoming358-vr/xr-92-held-return-source.bundle`. Its [identifiers](kit/mail/lead-976-controls.md#reproduction-record) are not instructions to merge it.

### Check the preserved sessions

Run from the repository root in Bash, one job at a time, with the free-space and time checks for this build. The script paths below are relative to the root, not the two isolated production checkouts. Keep the two sets of archives together, including every lossless base and difference file. The shared image bytes are read-only. No need for a browser to recheck the records.

```bash
set -euo pipefail
w=out/work
old=$w/trial356
new=$w/trial358
before=$w/held358-203
after=$w/held358-261
first=$w/held358.json
second=$w/held358-261.json
cross=$w/paired358.json
plates=$w/proof268
audit=tools/lib/held-audit.mjs
pair=tools/lib/held-pair.mjs
pictures=tools/lib/held-pictures.mjs
for game in "$old" "$new"; do node tools/lib/comfort-release.mjs "$game"; done
node "$audit" "$old" "$before" read "$first" --witness
if reason=$(node "$audit" "$old" "$before" read "$first" 2>&1); then
  echo "The faulty build passed the correction test" >&2
  exit 1
else
  test "$?" = 1
  grep -Fxq 'AssertionError [ERR_ASSERTION]: left-gone-back row' <<<"$reason"
fi
node "$audit" "$new" "$after" read "$second"
node "$pair" "$old" "$before" "$first" "$new" "$after" "$second" read "$cross"
node "$pictures" read "$old" "$before" "$first" "$plates"
```

The default requires no extra selection, no lost camera feed and no unrequested start. Only the exact old release can use `--witness`, which requires all three observed faults. A different failure is not confirmation. The [reader](tools/lib/held-read.mjs) checks the entry script, every local request, controller list, menu focus, physical buttons and poses, clock and eye readbacks. The [behaviour check](tools/lib/held-check.mjs) separately follows the active value, saved value, painted words, tablet motion, chosen feed and whether a night really began. The pair check matches the command, side and display before comparing the two sets of pixels.

### Record another comparison

Keep the checkouts, tools and shell settings above. Use unused names directly under `out/work`. Do not overwrite or patch an old visit. These checks run in local Chromium with IWER installed, using a new context per visit, seed 83, Quest graphics, sound off, and two 640 × 640 eyes. Run the tape without changing the poses, dither, display count or clock. To measure only the control, stop after writing its witness.

```bash
before=$w/heldControlRepeat
after=$w/heldTrialRepeat
first=$before.json
second=$after.json
cross=$w/heldPairRepeat.json
plates=$w/heldPicturesRepeat
live=tools/lib/held-live.mjs
for path in "$first" "$second" "$cross" "$plates"; do test ! -e "$path"; done
tape() {
  local game=$1 prefix=$2 control=${3-} id hand mode suffix
  local -a args
  id=$(git -C "$game" rev-parse HEAD)
  for hand in right left; do
    for mode in play double opposite; do
      suffix=-$hand
      if [[ "$mode" != play ]]; then suffix=$suffix-$mode; fi
      test ! -e "$prefix$suffix"
      args=()
      if [[ -n "$control" ]]; then args+=("$control$suffix"); fi
      node "$live" "$game" "$id" "$hand" "$prefix$suffix" "$mode" "${args[@]}"
    done
  done
}
tape "$old" "$before"
node "$audit" "$old" "$before" write "$first" --witness
tape "$new" "$after" "$before"
node "$audit" "$new" "$after" write "$second"
node "$pair" "$old" "$before" "$first" "$new" "$after" "$second" write "$cross"
node "$pictures" store "$old" "$before" "$first" "$plates"
```

The picture command rebuilds the four original comparisons in an unused proof directory. It does not allocate new status numbers. Check those outputs again using the read commands with the new variables. A trial image is captured independently before a byte-identical copy can share storage. When the trigger causes an early night, the two visits no longer represent the same moment of play. Compare their common input and the first step of each night separately.

In [the tape](tools/lib/held-controls.mjs), `play` changes the turn setting with each physical trigger, then raises the tablet with X or A, advances to Camera 4 using Y or B and repeats the comparisons with the tablet button. The gap can be an ordinary hold, a missing pose with live buttons, a missing controller returning released or held, or menu focus. `double` repeats the Settings selection with the free hand and keeps it down through two blurred displays. `opposite` uses the flashlight hand. Both paused displays have zero body steps. Check for a full 60 steps of continued hold before releasing once and pulling again. A single released sample must suffice even when there is no body step.

The final office view is not evidence of when the game started. After the free-hand pull, both games show the same stationary office even though they are at steps 120 and 60. After the flashlight-hand pull, the earlier start leaves the light off and the new start leaves it on. The comparison checks the states and pictures separately on each side.

Before release, also repeat [the flashlight check](#returning-to-a-flashlight-without-another-press-lead-964) in the candidate, including a normal trigger start with the flashlight hand. Passing the Settings and camera tapes alone is not a release decision.

## Controller return release checks

The [held-button comparison](#holding-a-vr-button-through-a-controller-interruption) tests the player's Settings, tablet and title. The release check adds the rest of the controls on the same two compiled games. It must pass on both. Do not use a missing camera tile, an input event or the office at a later time as a substitute for a specific pair of pictures. See [the decision and exact releases](kit/mail/lead-977-release.md).

### Read the held-button pictures and the separate controls

Use Bash at the repository root. Keep the production packages, the original twelve game visits with their frame dependencies, and the extra eighteen release visits under `out/work`. The build folders are separate checkouts with their own recorded commits, not a Vite development server. Use the project job slot, one process at a time. The following checks do not start a browser.

```bash
set -euo pipefail
w=out/work
old=$w/trial356
new=$w/trial358
before=$w/held358-203
after=$w/held358-261
first=$w/held358.json
second=$w/held358-261.json
cross=$w/paired358.json
plates=$w/proof269
args=("$old" "$before" "$first" "$new" "$after" "$second")
for game in "$old" "$new"; do node tools/lib/comfort-release.mjs "$game"; done
node tools/lib/held-pair.mjs "${args[@]}" read "$cross"
node tools/lib/held-plates.mjs read "${args[@]}" "$cross" "$plates"
node tools/lib/held-release.mjs "$old" "$new" 359 read "$w/release359.json"
```

To reconstruct the comparison sheets in an unused directory, change only `read` to `store` on the plates line and pass that directory instead of `$plates`. It recreates the numbered receipts, not a new export for delivery. All image pixels come from the existing lossless visits. The first sheet repeats each pixel in a 4 by 4 block for the enlarged value. The other game panels show both 640 by 640 eyes, side by side and at original exposure.

### Record another release check

Keep the preceding variables. Supply an unused numeric suffix as `RUN`. Check disk first and stop on any error. A check writes no game state: the local test page receives controller samples, recorded movement and menu events. Run each command with the normal time and disk guards, never against the public site. Do not repeat an existing visit to get another screenshot. Keep all of a visit's files together.

```bash
run=${RUN:?Choose an unused numeric suffix}
[[ "$run" =~ ^[0-9]+$ ]]
for name in torch title cover carry hide release; do
  if compgen -G "$w/$name$run-*" >/dev/null; then exit 1; fi
done
report=$w/release$run.json
test ! -e "$report"
for tag in 203 261; do
  if [[ "$tag" = 203 ]]; then game=$old; else game=$new; fi
  id=$(git -C "$game" rev-parse HEAD)
  for light in right left; do
    suffix=$run-$tag-$light
    node tools/lib/torch-live.mjs "$game" "$id" "$light" "$w/torch$suffix"
    node tools/lib/relay-title.mjs "$game" "$id" "$light" "$w/title$suffix.json.gz"
    node tools/lib/held-fallback.mjs "$game" "$id" "$light" "$w/carry$suffix.json.gz"
    node tools/lib/held-fallback.mjs "$game" "$id" "$light" "$w/cover$suffix.json.gz" --cover
  done
  node tools/lib/relay-hide.mjs "$game" "$id" enter "$w/hide$run-$tag.json.gz"
done
for pass in write read; do
  node tools/lib/held-release.mjs "$old" "$new" "$run" "$pass" "$report"
done
```

The suffix names the flashlight hand. The other hand carries the jar and uses the fallback trigger. The work-hand trigger also starts the shelf visit. Its start is separate from the normal flashlight-hand title test. Keep the events on the very first display after returning, including releases without a body step. Keep the held button distinct from both a disconnected device and a connected controller whose location is missing.

The [reader](tools/lib/held-release.mjs) pins every game response before comparing the traces. The entry file and index can differ between packages. The other delivery hashes, commands, game states, rule readings, eye measurements and image digests must agree. It compares the decoded full flashlight images too. The carry and cover checks retain the measurements and RGB digests, not a second archive of the images. Deliberately corrupted copies must fail. The older [flashlight failure witness](#returning-to-a-flashlight-without-another-press-lead-964) remains a separate check against its original game.

Before accepting a controller change, also exercise the desktop client, compare the three balance profiles, run Film determinism and the smoke tests on the isolated game and check the proposed merge. For Film and smoke, supply the same 24 local 2K textures as the control, not an expanded Play package. Remove only those test links afterwards. Keep every existing build record, check the game inputs against the compiled revision, run the kit gate, then verify the exact tree and parents after merging.

## Crouch and sprint when a controller returns

[R477 in the Sculpture court](kit/mail/lead-978-sticks.md) separates a stick click from a tilt. The player starts from the title and walks from the Security office to the same stretch of court floor with each flashlight assignment. This check never sets the player position or replaces the game input. It uses the accepted [VR 261 package](tools/lib/comfort-release.mjs) from the [previous release checks](#controller-return-release-checks). The fault in VR 261 is the control, not the required behaviour.

### Verify the saved visits

Use Bash from the repository root. Keep the clean, compiled checkout, both original visit directories with their lossless images and the receipt together. These are local test files, not game assets. Keep each job in the project slot with its disk and time checks. No browser is needed to verify the recordings.

```bash
set -euo pipefail
w=out/work
game=$w/trial358
id=b3425757d19f58f2aea04aa80298b4999976ed7f
test "$(git -C "$game" rev-parse HEAD)" = "$id"
node tools/lib/comfort-release.mjs "$game"
tape=$w/stick360-261
audit=$w/stick360.json
node tools/lib/stick-audit.mjs "$game" "$tape" read "$audit" --witness
node tools/lib/stick-replay.mjs "$game" "$tape" "$audit"
node tools/lib/stick-plates.mjs read "$game" "$tape" "$audit" "$w/proof270"
```

Omit `--witness` to require deliberate clicks alone. The original must fail at `kneel-gone-back command in game`, not on a packaging, input or network error. Only the pinned VR 261 game may use the witness flag. That mode checks each observed failure and all the unaffected controls. It never approves a release.

The [reader](tools/lib/stick-read.mjs) checks the served build, title, input sources, reported axes and buttons, glove visibility, menu events, body clock and both eye transforms. The [movement check](tools/lib/stick-check.mjs) derives new clicks from the reported button history. Neither an absent controller nor a covered menu reports a release. A missing pose can still report a button. The movement check integrates the route from the map and the game's configured speeds; it checks the player's feet separately from the interpolated camera. The rules use the fastest pace in their sample window. The [audit](tools/lib/stick-audit.mjs) compares the two visits and requires the deliberately damaged copies to fail.

The [source replay](tools/lib/stick-replay.mjs) takes the reported samples through the exact checked-out controller reader. It repeats each source loss with an input source still present but its gamepad null. That second case and the separate simultaneous-hand and tuning checks are synthetic. They are not additional headset visits.

### Record on a clean checkout

Retain the variables above. Use an unused numeric `RUN` and a clean, pinned production checkout. A capture is one uninterrupted title-to-court trip per hand, on local Chromium with IWER, Quest graphics, seed 83, sound off, two 640 × 640 eyes. The [route](tools/lib/stick-route.mjs) includes ordinary holds, tracking loss, blurred focus, a button already released on return, actual controller loss and the first new click. A separate three-step loss occurs during a sprint. Do not use a camera jump to line up the starts.

```bash
run=${RUN:?Choose an unused numeric suffix}
[[ "$run" =~ ^[0-9]+$ ]]
prefix=$w/stick$run-261
result=$w/stick$run.json
out=$w/stick$run-sheets
for path in "$prefix-right" "$prefix-left" "$result" "$out"; do test ! -e "$path"; done
for light in right left; do
  node tools/lib/stick-live.mjs "$game" "$id" "$light" "$prefix-$light"
done
node tools/lib/stick-audit.mjs "$game" "$prefix" write "$result" --witness
node tools/lib/stick-audit.mjs "$game" "$prefix" read "$result" --witness
node tools/lib/stick-replay.mjs "$game" "$prefix" "$result"
node tools/lib/stick-plates.mjs store "$game" "$prefix" "$result" "$out"
node tools/lib/stick-plates.mjs read "$game" "$prefix" "$result" "$out"
```

The [picture recipe](tools/lib/stick-plates.mjs) uses full unmodified stereo views. It inserts separate label rows, then encodes the JPEGs at the quality in the project config. This recreates the evidence sheets, not a fresh set of delivery numbers.

### Check a proposed correction

Inspect the source diff, commit, parent and tree first. Pass the isolated checkout and full commit as the last two arguments of `stick-replay.mjs`, after the original receipt. Only after that passes, compile and pin the candidate separately. Repeat the [live capture](tools/lib/stick-live.mjs) using its checkout, ID and two unused directories. The optional final argument is the corresponding original hand directory for storage reuse only after a complete pixel match. Require the ordinary audit, with no witness flag, on the candidate. Compare each return and the following genuine click against the original, including inputs that occur between steps. Keep the trigger, grip, tablet, keyboard, balance and Film checks separate.

## Paired stick return check

The [R477 comparison](kit/mail/lead-979-return.md) needs two different games and four separate recordings. Do not reuse the original data as the trial or treat the original failure as a pass. VR 261 is the [control](#crouch-and-sprint-when-a-controller-returns). VR 262 is its isolated stick trial on the same game code, with only the controller reader changed. This comparison does not install the trial.

### Verify the recordings

Run from the repository root in Bash, one command at a time with the usual space and time guards. The two pinned builds and the lossless recordings are local test inputs. Keep all files and links inside each visit together. The first replay reads the controller module from each validated checkout. No browser or audio playback is needed to verify saved observations.

```bash
set -euo pipefail
w=out/work
game=$w/trial358
testGame=$w/trial361
id=1ab14c94985096b6dee5687749739d462f3de04c
parent=b144e91f233368f17e16102ab5fa207cc29d025c
test "$(git -C "$game" rev-parse HEAD)" = b3425757d19f58f2aea04aa80298b4999976ed7f
test "$(git -C "$testGame" rev-parse HEAD)" = "$id"
test "$(git -C "$testGame" log -1 --format=%P)" = "$parent"
test "$(git -C "$testGame" diff --name-only "$parent" "$id")" = src/xr/input.js
for dir in "$game" "$testGame"; do node tools/lib/comfort-release.mjs "$dir"; done
before=("$game" "$w/stick360-261" "$w/stick360.json")
trial=("$testGame" "$w/stick361-262" "$w/stick361.json")
pair=$w/pair361.json
node tools/lib/stick-replay.mjs "${before[@]}" "$testGame" "$id"
node tools/lib/stick-audit.mjs "${trial[0]}" "${trial[1]}" read "${trial[2]}"
node tools/lib/stick-pair.mjs "${before[@]}" "${trial[@]}" read "$pair"
node tools/lib/stick-sheets.mjs read "${before[@]}" "${trial[@]}" "$pair" "$w/proof271"
node tools/lib/stick-keys.mjs read "$game" "$testGame" "$w/keys361" "$w/keys361.json"
```

The [paired check](tools/lib/stick-pair.mjs) authenticates both reports against the recordings. It uses fault-witness mode only for the original. It compares the exact controller inputs, step counts, commands unrelated to stance or pace, and the observed state of both hands. It checks stance, foot and camera positions and travel during the uninterrupted, pose-only, held-through-menu and released-return stretches. It also checks which stereo images must change and which must be identical before JPEG compression. The sound check compares requests at the same rule steps, not audio.

### Capture a new trial

Keep the original controls and variables. Choose a new numeric suffix and run locally on the same browser and renderer as the original. Stop on any failure. Do not restart a completed visit just to get another picture. The last argument of the recorder can share a lossless file only after an independently rendered frame matches byte for byte.

```bash
run=${RUN:?Choose an unused numeric suffix}
[[ "$run" =~ ^[0-9]+$ ]]
prefix=$w/stick$run-262
strict=$w/stick$run.json
paired=$w/pair$run.json
out=$w/stick$run-sheets
for path in "$prefix-right" "$prefix-left" "$strict" "$paired" "$out"; do test ! -e "$path"; done
for light in right left; do
  node tools/lib/stick-live.mjs "$testGame" "$id" "$light" "$prefix-$light" "${before[1]}-$light"
done
for op in write read; do
  node tools/lib/stick-audit.mjs "$testGame" "$prefix" "$op" "$strict"
done
both=("${before[@]}" "$testGame" "$prefix" "$strict")
for op in write read; do node tools/lib/stick-pair.mjs "${both[@]}" "$op" "$paired"; done
for op in store read; do node tools/lib/stick-sheets.mjs "$op" "${both[@]}" "$paired" "$out"; done
```

The [four-sheet layout](tools/lib/stick-sheets.mjs) keeps each complete 1280 × 640 stereo view intact. It adds separate 60-pixel strips with the game version and measured height, speed or distance. It uses the configured JPEG quality. These commands reproduce the numbered comparison, not a new set of delivery names. For acceptance, check the [independent controls](#controller-return-release-checks) and proposed merge separately.

### Check keyboard movement alongside VR

Keep the same two compiled games and the unused suffix chosen for this run. Use the [keyboard check](tools/lib/stick-keys.mjs) separately from the XR recorder. This visit runs on desktop graphics with real browser key events, not a replacement movement source.

```bash
keys=$w/keys$run
test ! -e "$keys" && test ! -e "$keys.json" || exit 1
for dir in "$game" "$testGame"; do
  node tools/lib/stick-keys.mjs record "$dir" "$keys"
done
for op in write read; do
  node tools/lib/stick-keys.mjs "$op" "$game" "$testGame" "$keys" "$keys.json"
done
```

Check the two images in each visit. At `release`, the guard has let go of C and is still crouching with Shift held. At `sneak`, the guard is upright and Z is held. Each must match the other build, not the other posture. The check also tests the fresh C press to stand, running with either Shift key, walking, reversing and stopping at the original mark. The rules report the previous interval's pace, not the current feet. These observations do not test a physical headset.

## Checking the other controls after the stick fix

[Release decision and visit IDs](kit/mail/lead-980-release.md). First run the [paired stick and keyboard checks](#paired-stick-return-check) against their original games. They are separate from the 15 comparison visits here. The control is the good VR 261 release, not the game with the older trigger fault.

### Verify the saved release

Use Bash at the repository root, in the project job slot. These commands read the archived visits without starting a browser. Keep the two compiled checkouts and their manifests under `out/work`, as well as all frame dependencies for the [previous controls](#controller-return-release-checks). Identical lossless frames can share storage, but session records must be distinct.

```bash
set -euo pipefail
w=out/work
control=$w/trial358
game=$w/trial361
id=$(git -C "$game" rev-parse HEAD)
test "$id" = 1ab14c94985096b6dee5687749739d462f3de04c
test "$(git -C "$control" rev-parse HEAD)" = b3425757d19f58f2aea04aa80298b4999976ed7f
for v in "$control" "$game"; do node tools/lib/comfort-release.mjs "$v"; done
node tools/lib/stick-equivalence.mjs baseline
node tools/lib/held-audit.mjs "$game" "$w/held362-262" read "$w/held362-262.json"
node tools/lib/stick-equivalence.mjs read 362 "$w/unchanged362.json"
node tools/lib/stick-release-sheets.mjs read 362 "$w/unchanged362.json" "$w/proof272"
```

The baseline checks only VR 261. The paired reader authenticates the local responses against each package, compares the 128 companion files, then compares recorded actions and display state. It checks complete pixels for the Settings, title-through-menu, tablet and flashlight captures. For carry and cover it checks each stored sample's digest and measurements. A screenshot alone cannot prove a fresh press. Do not use `--witness` on either of these releases.

### Record a new regression test only when necessary

Keep the preceding variables. Supply an unused numeric `RUN`, check headroom before each launch and run one process at a time. Do not recapture a successful visit to rebuild a picture. The command suffix names the flashlight hand. The other hand takes the jar or uses the trigger to leave hiding. The separate change to VR during entry uses the default hand setting.

```bash
run=${RUN:?Use an unused numeric suffix}
[[ "$run" =~ ^[0-9]+$ && ! "$run" =~ ^(358|359|360|361|362)$ ]]
for name in held torch title carry cover hide unchanged; do
  if compgen -G "$w/$name$run*" >/dev/null; then exit 1; fi
done
prefix=$w/held$run-262
report=$w/unchanged$run.json
for mode in play double opposite; do
  suffix=-$mode
  if [[ "$mode" = play ]]; then suffix=''; fi
  for light in right left; do
    tag=$light$suffix
    node tools/lib/held-live.mjs "$game" "$id" "$light" "$prefix-$tag" "$mode" "$w/held358-261-$tag"
  done
done
for op in write read; do
  node tools/lib/held-audit.mjs "$game" "$prefix" "$op" "$prefix.json"
done
for light in right left; do
  tag=$run-262-$light
  node tools/lib/torch-live.mjs "$game" "$id" "$light" "$w/torch$tag"
  node tools/lib/relay-title.mjs "$game" "$id" "$light" "$w/title$tag.json.gz"
  node tools/lib/held-fallback.mjs "$game" "$id" "$light" "$w/carry$tag.json.gz"
  node tools/lib/held-fallback.mjs "$game" "$id" "$light" "$w/cover$tag.json.gz" --cover
done
node tools/lib/relay-hide.mjs "$game" "$id" enter "$w/hide$run-262.json.gz"
for op in write read; do
  node tools/lib/stick-equivalence.mjs "$op" "$run" "$report"
done
```

To reconstruct the original layouts, use `stick-release-sheets.mjs store` with the run, its report and an unused local folder. Follow with `read`. The script reproduces the numbered sheets for inspection. Do not deliver a second set under existing names.

For a release also run the separate balance test, repeated Film frames, browser smoke tests and kit checks. The Film tests used the same local 2K textures as [the prior release](#controller-return-release-checks), not a different Play package. Check that the proposed merge changes only the reviewed file and keeps the newer records. Compare the actual merge tree to the proposal before accepting the game.

## Does the exit text cover the office locker handle?

Use [the H22 measurements and pictures](kit/mail/lead-981-escape.md) with the [original stick walk](#catching-a-moving-locker-handle-lead-954). This is a failing case in the accepted VR 262 game. It is not a test of human reading speed or a change to the game.

### Read the saved visits

From the repo root in Bash, use the original compiled checkout, its 130-file manifest and the pinned walk. Use one job slot at a time. This check does not launch Chromium. The first invocation should exit 2 without creating a passing file. Other nonzero returns mean the recording or test failed to verify. The second invocation explicitly verifies a record of the overlap. The third reconstructs the pictures and compares them with the saved exports.

```bash
set -euo pipefail
w=out/work
game=$w/trial361
id=1ab14c94985096b6dee5687749739d462f3de04c
walk=$w/walk315-b.json
views=$w/exit363
report=$w/witness363.json
passing=$w/pass363.json
test "$(git -C "$game" rev-parse HEAD)" = "$id"
node tools/lib/comfort-release.mjs "$game"
audit() { node tools/lib/escape-audit.mjs "$game" "$id" "$walk" "$views" "$@"; }
test ! -e "$passing"
rc=0
audit write "$passing" || rc=$?
test "$rc" = 2
test ! -e "$passing"
audit read "$report" --witness
node tools/lib/escape-sheets.mjs "$game" "$walk" "$views" "$report" read "$w/proof273"
```

The hand named in a visit is the grip hand. The other hand carries the flashlight. The two runs begin at the ordinary seed 1 office start. Only the names of four intermediate reach pictures differ from the original commands. The recorder reads the active eye before and after the handle draw and again before and after the prompt draw. It records the real text texture, eye matrices and previous RGB bytes at every pixel changed by the prompt. Do not substitute a second game frame for that control.

### Make a new recording only if needed

Keep the preceding variables and supply an unused numeric `RUN`. Use the project browser and IWER. Check free space before each launch. The walk, not a headset recording, supplies the original inputs. The two planning calls should return the same input digests as the [lead report](kit/mail/lead-981-escape.md#reproduction-record). Never overwrite or recapture a successful hand to repeat an analysis.

```bash
run=${RUN:?Supply an unused number}
[[ "$run" =~ ^[0-9]+$ && "$run" != 363 ]]
views=$w/exit$run
report=$w/witness$run.json
proof=$w/escapeProof$run
for item in "$views" "$report" "$proof"; do test ! -e "$item"; done
for grip in left right; do
  node tools/lib/escape-live.mjs "$game" "$id" "$walk" --plan "$grip"
done
for grip in left right; do
  node tools/lib/escape-live.mjs "$game" "$id" "$walk" "$views" "$grip"
done
for mode in write read; do audit "$mode" "$report" --witness; done
for mode in write read; do
  node tools/lib/escape-sheets.mjs "$game" "$walk" "$views" "$report" "$mode" "$proof"
done
```

Those commands reproduce only the recorded VR 262 failure and the original sheet layout. Do not send another set under these numbers. For a candidate, verify its pins separately and run the ordinary audit without `--witness` on its own visits and a fresh report path. The test requires both lines in each eye and a clear gap below the opening. It counts only pixels wholly inside the handle. Also inspect the silhouette and the rest of the view. A zero interior count alone cannot establish that the whole prompt, hand, handle and outside view are clear through a turn.

## Does the locker prompt stay put when the player turns?

Use the [straight-ahead failure](#does-the-exit-text-cover-the-office-locker-handle) and the [turn comparison](kit/mail/lead-982-glance.md) together. This uses the archived VR 262 package and a separate VR 263 trial, not a fresh build of today's branch. The second commit is a local, unmerged owner bundle. The scratch recordings are not in Git. In a restored workspace check both compiled manifests and the walk before analysing any image.

### Check the saved visits without opening a browser

In Bash at the repo root, use one job slot at a time. `pass364.json` is a result for the straight push only. A pass on that route cannot stand for the head turns. The ordinary sweep must either return 0 and write a new result or reject the trial with code 2 and write nothing. Unexpected errors are not evidence of a jump.

```bash
set -euo pipefail
w=out/work
old=$w/trial361
new=$w/trial364
a=1ab14c94985096b6dee5687749739d462f3de04c
b=46313b6356efb7ab8d3129eceba9d547960ea42b
walk=$w/walk315-b.json
base=$w/exit363
fail=$w/witness363.json
push=$w/exit364
pass=$w/pass364.json
pair=$w/pair364.json
first=$w/look364-control
second=$w/look364-trial
out=$w/steady364.json
bad=$w/jump364.json
pics=$w/proof274
test "$(git -C "$old" rev-parse HEAD)" = "$a"
test "$(git -C "$new" rev-parse HEAD)" = "$b"
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
check() { node tools/lib/escape-audit.mjs "$new" "$b" "$walk" "$push" "$1" "$pass"; }
match() { node tools/lib/escape-pair.mjs "$old" "$new" "$walk" "$base" "$push" "$fail" "$pass" "$1" "$pair"; }
sweep() { node tools/lib/escape-sweep.mjs "$old" "$new" "$walk" "$base" "$push" "$first" "$second" "$pair" "$@"; }
sheets() { node tools/lib/escape-glance-sheets.mjs "$base" "$push" "$first" "$second" "$pair" "$bad" "$1" "$pics"; }
node tools/lib/escape-audit.mjs "$old" "$a" "$walk" "$base" read "$fail" --witness
check read
match read
test ! -e "$out"
rc=0
sweep write "$out" || rc=$?
test "$rc" = 2
test ! -e "$out"
sweep read "$bad" --witness
sheets read
```

The pair check compares the game before the words are drawn, then tests the whole board and every pixel changed by the words against the handle outline. For the turn check each grip repeats the original walk to step 441. After that, keep the controller still at 149 mm. Change only the headset orientation, not the stick. Positive angles in the report are toward the grip, so the two hands turn in opposite directions. For the threshold test use only adjacent one-degree steps. A displacement wider than the entire board between steps fails this check. Smaller differences are not a general comfort pass.

### Capture a missing comparison

Reuse the original control and its failure record. Keep the functions and variables from the previous block. Supply an unused number for `RUN` and check available space before each launch. Use the project's Chromium and IWER with the same software renderer as the original. This recipe reproduces the isolated trial only. For a new source revision, first verify the new package independently and add a separate release identity. Do not change the archived identities or send these picture numbers again.

```bash
n=${RUN:?Supply an unused number}
[[ "$n" =~ ^[0-9]+$ ]]
push=$w/exit$n
pass=$w/pass$n.json
pair=$w/pair$n.json
first=$w/look$n-control
second=$w/look$n-trial
out=$w/steady$n.json
bad=$w/jump$n.json
pics=$w/glanceProof$n
for f in "$push" "$pass" "$pair" "$first" "$second" "$out" "$bad" "$pics"; do test ! -e "$f"; done
for h in left right; do
  node tools/lib/escape-live.mjs "$new" "$b" "$walk" --plan "$h"
  node tools/lib/escape-look.mjs "$old" "$a" "$walk" --plan "$h"
  node tools/lib/escape-look.mjs "$new" "$b" "$walk" --plan "$h"
done
for h in left right; do
  node tools/lib/escape-live.mjs "$new" "$b" "$walk" "$push" "$h"
done
for mode in write read; do check "$mode"; done
for mode in write read; do match "$mode"; done
for h in left right; do
  node tools/lib/escape-look.mjs "$new" "$b" "$walk" "$second" "$h"
  node tools/lib/escape-look.mjs "$old" "$a" "$walk" "$first" "$h"
done
rc=0
sweep write "$out" || rc=$?
test "$rc" = 2
test ! -e "$out"
for mode in write read; do sweep "$mode" "$bad" --witness; done
for mode in write read; do sheets "$mode"; done
```

Use the failure-record option only after the ordinary check has rejected the turn. The picture recipe additionally requires photographs of both ends of each observed change of side, with the same hands, steps and angles. Never rerun a successful visit to repair an analysis or layout error.

## Can either eye read the locker instruction when the player leans?

This is the [test of the repeated instruction](kit/mail/lead-983-repeat.md), not another build of the game. It uses the archived game, the separate VR 264 package, the original push and the control half of the earlier turn comparison. The older failed layout does not supply any of the new photographs. The trial revision came from an unmerged source bundle. Its files and the raw recordings are local, not in the public clone.

### Read the four visits

Use Bash in the repository root with the build slot reserved. Keep the original release identities, the walk, IWER and the two earlier failure records. If an earlier record is missing, use [the push check](#does-the-exit-text-cover-the-office-locker-handle) and [the turn check](#does-the-locker-prompt-stay-put-when-the-player-turns) to identify what must be recovered. Do not manufacture matching receipts.

```bash
set -euo pipefail
w=out/work
a=1ab14c94985096b6dee5687749739d462f3de04c
b=c2e7deb38f4fc4608679d3f32b2d353a3ca5a257
old=$w/trial361
new=$w/trial365
walk=$w/walk315-b.json
first=$w/dual365-control
second=$w/dual365-trial
out=$w/single365.json
bad=$w/dual365.json
pics=$w/proof275
test "$(git -C "$old" rev-parse HEAD)" = "$a"
test "$(git -C "$new" rev-parse HEAD)" = "$b"
node tools/lib/comfort-release.mjs "$old"
node tools/lib/comfort-release.mjs "$new"
dual() {
  node tools/lib/escape-dual-check.mjs "$old" "$new" "$walk" "$w/exit363" \
    "$w/look364-control" "$first" "$second" "$w/witness363.json" "$w/jump364.json" "$@"
}
sheets() {
  node tools/lib/escape-dual-sheets.mjs "$first" "$second" "$bad" "$1" "$pics"
}
refusal() {
  local rc=0
  test ! -e "$out"
  dual write "$out" || rc=$?
  test "$rc" = 2
  test ! -e "$out"
}
refusal
dual read "$bad" --witness
sheets read
```

An assertion, missing file or browser error is not a confirmed rejection. The ordinary check must return 2 without writing a success. The explicit witness additionally requires fill from two copies in all four straight views at 149 mm and a photographed view with letters cut from both copies. Count a copy as whole only if the entire nontransparent lettering fits. Count a hard cut only if a filled source pixel lies completely beyond a picture edge by more than two output pixels. The two categories are not complements.

### Record only a missing comparison

Use the setup and functions above. Reserve a new run number and enough storage for four visits. Run one job at a time, observing the normal time and space limits. If only the analysis changes, read the intact recordings instead. Do not overwrite an earlier result.

```bash
n=${RUN:?Supply an unused number}
[[ "$n" =~ ^[0-9]+$ ]]
first=$w/dual$n-control
second=$w/dual$n-trial
out=$w/single$n.json
bad=$w/dual$n.json
pics=$w/dualProof$n
for f in "$first" "$second" "$out" "$bad" "$pics"; do test ! -e "$f"; done
for h in left right; do
  node tools/lib/escape-dual.mjs "$new" "$b" "$walk" --plan "$h"
  node tools/lib/escape-dual.mjs "$old" "$a" "$walk" --plan "$h"
done
for h in left right; do
  node tools/lib/escape-dual.mjs "$new" "$b" "$walk" "$second" "$h"
  node tools/lib/escape-dual.mjs "$old" "$a" "$walk" "$first" "$h"
done
refusal
for mode in write read; do dual "$mode" "$bad" --witness; done
for mode in write read; do sheets "$mode"; done
```

The extra 60 body steps occur after the original 149 mm stop. The head rotates and translates in tracking space. The controller stays at the same tracking position, then finishes the push after the head returns. Check release and the return to free movement. These are not stick-turn trials, headset performance tests or permission to republish the numbered pictures.

## Did a real pull or a stick turn open the gallery curtain?

[Lead 984](kit/mail/lead-984-curtain.md) checks the accepted VR 262 game, not a curtain or lettering trial. Start with the two [lead 942 visits](#hiding-with-a-tracked-grip-lead-942) under `eyes324-a`, the recorded walk and the accepted [stick fix](#checking-the-other-controls-after-the-stick-fix). The historical pictures do not cover the same events. In the original deliberate visit, `out-short-by-mm` is a near miss, not the successful pull. In the original turn, `out-cross` is the request. Keep both archives untouched.

From the project root, run one job at a time. Use the normal free-space check, clock and job limit before each command. These are local workspace paths. The source in `tools/lib` contains the recorded identities. The controls use the original game in `clean311-a`, and the fresh visits use the VR 262 game in `trial361`. Do not rebuild either with a different script, edit their hard links, take over a partial recording or replace a missing receipt with a file of the same name.

```bash
set -euo pipefail
w=out/work
prior=$w/clean311-a
game=$w/trial361
walk=$w/walk315-b.json
bank=$w/eyes324-a
root=$w/curtain366
witness=$w/curtain366.json
pass=$w/pass366.json
sheets=$w/proof276
recorder=tools/lib/curtain-exit.mjs
test "$(git -C "$game" rev-parse HEAD)" = 1ab14c94985096b6dee5687749739d462f3de04c
node "$recorder" "$prior" "$walk" --history "$bank"
node "$recorder" "$game" "$walk" --plan
check() {
  node tools/lib/curtain-read.mjs "$prior" "$game" "$walk" "$bank" "$root" "$@"
}
pictures() {
  node tools/lib/curtain-sheets.mjs "$root" "$witness" "$1" "$sheets"
}
strict() {
  local rc=0
  test ! -e "$pass"
  check write "$pass" || rc=$?
  test "$rc" = 2
  test ! -e "$pass"
}
```

Read existing evidence first. The ordinary check must print both R425 and R463, exit 2 and leave no pass on this version. Any other error, including an assertion about a camera, test command, old release or image, is a replay error, not evidence of either defect. Only `--witness` can store the known failure. Reading it compares a full reconstruction, byte for byte.

```bash
strict
check read "$witness" --witness
pictures read
```

If an entire fresh pair must be collected elsewhere, start with the same historical records and two pinned packages. Set new, absent destinations directly under `out/work`. Record each missing visit once. The CWD must be the project root. The browser needs XR emulation, the existing IWER, WebGL2 and the original software renderer for comparisons. The game starts muted, with the Quest graphics setting, left flashlight, right free hand, seed 3 and normal stick movement. It walks from the desk; the player, night, hands, visibility and target are not teleported or rewritten. The extra observer records the meshes at draw time, not a modified game.

```bash
root=$w/curtain-fresh
witness=$w/curtain-fresh.json
pass=$w/curtain-fresh-pass.json
sheets=$w/curtain-fresh-pictures
for f in "$root" "$witness" "$pass" "$sheets"; do test ! -e "$f"; done
for kind in picture turn; do
  test "$(df -Pk . | awk 'END{print $4}')" -gt 2117632
  node "$recorder" "$game" "$walk" "$root" "$kind"
done
strict
check write "$witness" --witness
check read "$witness" --witness
pictures write
pictures read
```

`curtain-actions.mjs` checks the controller in tracking space, moves it through the current input rotation and independently checks the prior rotation used to draw the view. It follows the request, rule update, first free step and later clear view separately. `curtain-read.mjs` checks each eye's actual camera, projected handle, instruction draw, two text lines, clearance below the opening and contact with the handle. Only changed squares wholly inside the handle count toward contact. Pale text is a subset of those squares. A bounding box alone is not evidence of either. A monitor start check is not a substitute for this replay.

The JPGs use ImageMagick with DejaVu Sans for the headings, and Sharp for assembly. They reproduce the contents of 847–850. Do not issue those numbers again. Compare the saved view in each eye, not just the printed measurements. A changed build needs its own controls; the witness is specific to these two visits, not a pass condition for a correction.

## Which locker words cross the desk light?

[Lead 985](kit/mail/lead-985-desk.md) checks the invitation that appears after the guard has left the Security office locker. This is not the [push to get out](#does-the-exit-text-cover-the-office-locker-handle). The exit363 hand paths include releasing and taking the edge again. On that path step 496 is free, but the fade is still at 17/18. Compare the two settled views at 526. The shorter, earlier left-hand route was already clear at 496.

Use the same [VR 262 package](#checking-the-other-controls-after-the-stick-fix), original walk and both exit363 archives. Run from the project root under the normal job and space guards, one operation at a time. Existing paths are local working records, not a request to overwrite them. Do not rebuild a differently named entry script, edit a shared image or change a hash to fit a new file.

```bash
set -euo pipefail
w=out/work
game=$w/trial361
walk=$w/walk315-b.json
bank=$w/exit363
root=$w/desk367
witness=$w/desk367.json
pass=$w/pass367.json
sheets=$w/proof277
recorder=tools/lib/desk-live.mjs
test "$(git -C "$game" rev-parse HEAD)" = 1ab14c94985096b6dee5687749739d462f3de04c
node "$recorder" "$game" "$walk" --plan
check() {
  node tools/lib/desk-read.mjs "$game" "$walk" "$bank" "$root" "$@"
}
pictures() {
  node tools/lib/desk-sheets.mjs "$root" "$witness" "$1" "$sheets"
}
strict() {
  local rc=0
  test ! -e "$pass"
  check write "$pass" || rc=$?
  test "$rc" = 2
  test ! -e "$pass"
}
```

Read existing evidence first. On this package the ordinary check must say “R463: desk and prompt are not separated. No pass written.” and return 2. A validation error, a missing file or an unexpected exit is not that result. The explicit witness path stores contact without making a judgement about the legibility of words in a headset.

```bash
strict
check read "$witness" --witness
pictures read
```

Only for a new pair, keep both old archives and use unused, single-level names under `out/work`. The local game starts on seed 1 with Quest graphics, sound off and the flashlight assigned to the hand opposite the grip. Keep the original IWER Quest 3 profile and software renderer for the exact pixel comparison. Complete one hand before starting the other. Do not repeat a completed visit if a later step fails.

```bash
root=$w/desk-fresh
witness=$w/desk-fresh.json
pass=$w/desk-fresh-pass.json
sheets=$w/desk-fresh-pictures
for f in "$root" "$witness" "$pass" "$sheets"; do test ! -e "$f"; done
for hand in left right; do
  test "$(df -Pk . | awk 'END{print $4}')" -gt 2117632
  node "$recorder" "$game" "$walk" "$root" "$hand"
  cmp "$bank/escape-$hand/out-settle.png" "$root/desk-$hand/out-settle.png"
done
strict
check write "$witness" --witness
check read "$witness" --witness
pictures write
pictures read
```

[The recorder](tools/lib/desk-live.mjs) observes the two active desk triangles in the joined unlit mesh and the actual prompt canvas. [The pixel check](tools/lib/desk-pixels.mjs) uses the camera for each eye, the corners in the served room and colour changes at the two draws. Count only changed prompt pixels whose whole square is inside the strip, that changed at the joined draw and still had that same RGB just before the prompt. Report edge squares separately. Neither the size of a text box nor the colour of the final pixel alone proves this sequence.

[The reader](tools/lib/desk-read.mjs) compares each walk with its archived input and output, checks both draws again while holding the same step, and tries altered copies of the evidence. Removing the desk's contribution or overwriting it before the text draw must take contact to zero without moving the strip or the words. [The sheet maker](tools/lib/desk-sheets.mjs) reconstructs only the recorded pre-prompt pixels. It requires the two grips to have identical backgrounds in each crop before showing one shared background for that eye. Do not count from the JPEGs.

## Does a held trigger give away the hiding place?

[Lead 986, R471](kit/mail/lead-986-relay.md) compares an old grip test to the real change between keyboard and VR. It separately checks the first hidden read on the [compiled game](#checking-the-other-controls-after-the-stick-fix). Neither the original grip reports nor a screenshot during the black entry fade can establish whether the lamp switched off.

Use Bash at the repository root, one job at a time with the usual time and space guards. The Node test needs the pinned game sources, package dependencies and the map, navigation, free and sight data, not the all-pairs distance table. Use the accepted VR 262 package for the browser walks. Keep the original driver, saved reports and images intact. Do not rerun a completed walk to read a result.

```bash
set -euo pipefail
w=out/work
bench=$w/grip368
edge=$w/edge368
held=$w/held368
reading=$w/readings368.json
sheets=$w/proof278
read_eyes() {
  node tools/lib/grip-relay-eyes.mjs "$edge" "$held" "$bench" "$1" "$reading" "${@:2}"
}
pictures() {
  node tools/lib/grip-relay-sheets.mjs "$held" "$reading" "$1" "$sheets"
}
```

With the original local evidence, including the two older compressed grip reports and the earlier [H20 walks](#taking-a-dark-flashlight-into-vr-lead-958), read only. The pictures command also checks that every changed pixel is inside the enlarged crop. It requires Sharp, ImageMagick and the original DejaVu Sans fonts.

```bash
node tools/lib/grip-relay-check.mjs "$bench" "$w/old337-xredge.json.gz" "$w/new337-xredge.json.gz"
read_eyes read "$w/edge340"
pictures read
```

For a fresh comparison, start with unused names directly under `out/work`. [The driver](tools/lib/grip-relay.mjs) checks the full hashes of the old test and both source interfaces before substituting the current readers in memory. A mismatch requires reviewing the interface, not silently changing a pin. Run it in a clean tree for `src`, `config`, `data` and `tools/xredge.mjs`. The four reports are written compressed from the start. The first two contain the original cases without extra observation. The second pair uses [separate light and carry tests](tools/lib/grip-relay-cases.mjs).

```bash
bench=$w/grip-fresh
edge=$w/edge-fresh
held=$w/held-fresh
reading=$w/grip-fresh.json
sheets=$w/grip-fresh-pictures
room() { test "$(df -Pk . | awk 'END{print $4}')" -gt "$1"; }
for mode in old current old-light current-light; do
  room 2101248
  node tools/lib/grip-relay.mjs "$mode" "$bench-$mode.json.gz"
done
node tools/lib/grip-relay-check.mjs "$bench"
```

The [reader](tools/lib/grip-relay-check.mjs) allows the two earlier files only as an optional pair. It compares the entire original result after the two revision values, then reconstructs each handoff from the last actual read. It checks the complete matrix of hands, objects, grips, delays and lights. The stand names the **grip** hand, while [the running game test](tools/lib/grip-relay-live.mjs) names the **flashlight** hand. They are opposite.

For new browser visits use the same Chromium, SwiftShader and IWER 2.9.2 with the stereo Quest 3 profile. Use the saved, clean compiled checkout or an equivalent pinned build. The keyboard control never enters VR. The second control enters with triggers up. The third enters and leaves before the next body step. In the last two visits press the chosen trigger before the first pose, hold it until the cut clears, let it up for one picture without stepping, pull again, go back to the keyboard and use F twice. The recorder drives those actions.

```bash
game=$w/trial361
id=1ab14c94985096b6dee5687749739d462f3de04c
test "$(git -C "$game" rev-parse HEAD)" = "$id"
node tools/lib/comfort-release.mjs "$game"
for mode in keys enter bounce; do
  room 2117632
  test ! -e "$edge-$mode.json.gz"
  node tools/lib/relay-hide.mjs "$game" "$id" "$mode" "$edge-$mode.json.gz"
done
for hand in left right; do
  room 2117632
  test ! -e "$held-$hand"
  node tools/lib/grip-relay-live.mjs "$game" "$id" "$hand" "$held-$hand"
done
read_eyes write
read_eyes read
pictures write
pictures read
```

Without the earlier walks, leave the last argument to `read_eyes` absent on **both** calls. [The reader](tools/lib/grip-relay-eyes.mjs) still checks the route, game identity, rules history, button values, body and beam separately, the held and released images and the two F presses. To include the earlier walks, pass `"$w/edge340"` on both calls. The archived result and the portable result for the same visits differ only in the three archive identifiers.

[The picture builder](tools/lib/grip-relay-sheets.mjs) compares the signed change of each RGB channel in both hand assignments before cropping or JPEG compression. It requires the native held and released frames to match, not the full views from different hands. The grip marker and the grip name move with the free hand. These labels are not a signal from the flashlight.

## What does the headset speed test promise?

[Lead 987, R467](kit/mail/lead-987-intro.md) checks the words before the test starts. A target rate is not a measurement. The ordinary test cuts from one fixed view to the next under black. The developer comparison moves the view automatically and needs its own warning. Neither route is the player's way of moving through the game.

Run from the repository root in Bash, one operation at a time with the normal job and free-space limits. Use the tools in this revision against two separate clean checkouts under `out/work`. Build the actual VR commits, not a later records or merge commit with a different embedded stamp. Use the locked dependencies and only tracked public files. Neither package has the optional local Film textures or the all-pairs distance table. Do not regenerate evidence in place.

```bash
set -euo pipefail
w=out/work
old=$w/trial361
new=$w/trial369
test "$(git -C "$old" rev-parse HEAD)" = 1ab14c94985096b6dee5687749739d462f3de04c
test "$(git -C "$new" rev-parse HEAD)" = 2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d
for game in "$old" "$new"; do
  node tools/lib/comfort-release.mjs "$game"
  node tools/lib/probe-laps.mjs "$game"
  node tools/lib/probe-stops.mjs "$game"
done
before=$w/board369-control
after=$w/board369-test
first=$w/short369-control.json
second=$w/short369-test.json
report=$w/intro369.json
sheets=$w/proof279
compare_intro() {
  node tools/lib/probe-intro-check.mjs "$old" "$new" "$before" "$after" "$first" "$second" "$report" "$1"
}
show_intro() {
  node tools/lib/probe-intro-sheets.mjs "$before" "$after" "$report" "$1" "$sheets"
}
```

With the saved visits, check both independent timing records first. The [timing reader](tools/lib/probe-headset-read.mjs) recomputes lap intervals and checks that the text after leaving VR is the headset result. The pictures also require Sharp, ImageMagick and DejaVu Sans.

```bash
node tools/lib/probe-headset-read.mjs "$old" "$before" "$first" --read
node tools/lib/probe-headset-read.mjs "$new" "$after" "$second" --read
compare_intro read
show_intro read
```

To collect missing evidence, choose unused output names for the affected visits and derived reports. Use Chromium with the locked IWER emulator and the loopback harness. Keep existing recordings intact. Run the timed test without reading pixels during either lap. Then collect the opening at normal length, the moving comparison and a different short visit with blocking reads in both eyes.

```bash
record_intro() {
  node tools/lib/probe-headset.mjs "$1" "$2"
  node tools/lib/probe-headset-read.mjs "$1" "$2" "$3" --make
  node tools/lib/probe-headset-read.mjs "$1" "$2" "$3" --read
  for part in normal glide cuts; do
    node tools/lib/probe-intro.mjs "$1" "$2" "$part"
  done
}
# Use only for absent visits, after choosing fresh output paths.
record_intro "$old" "$before" "$first"
record_intro "$new" "$after" "$second"
compare_intro write
compare_intro read
show_intro write
show_intro read
```

- On the [normal visit](tools/lib/probe-intro.mjs), hold both triggers, release just the right one, then release both. Stop at the instructions. The [reader](tools/lib/probe-intro-check.mjs) separately exercises the production selector and fade calculation on all 3,600 scheduled frames from each source. This is not a full browser or hardware run.
- In the two shorter visual visits, pull the left trigger deliberately. Check the controller values, every recorded pose, both eye buffers, the rise from black, the result screen and the text on the page. The timed visit uses the right trigger. Do not compare elapsed times from blocking pixel reads with the timed visit.
- Compare decoded pixels, not the compressed files. For the normal view show complete eyes; for the detail keep the full changed area of each eye and double it without smoothing. The labels in the [sheets](tools/lib/probe-intro-sheets.mjs) sit outside the game. The optional zero-black override and physical headset comfort are not tested here.

## What happens if the last repair stays lit?

[Lead 988, R478](kit/mail/lead-988-beam.md) tests the same night twice from the title. On the second run only the last F tap is later. The [base inputs](tools/lib/last-beam-inputs.json) come from the earlier [full night](kit/mail/lead-938-sunrise.md). They contain key and mouse commands, not desired movements, actor positions or an ending. The new comparison does not depend on that run's archived files.

Use the tools from this revision with the compiled [VR 265 game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d). Use the locked dependencies, tracked public files, the ordinary build without extra local Film assets and the exact embedded commit. A merge with the same tree is not the same package. Keep the existing [package check](tools/lib/comfort-release.mjs) and normal project job limits. Run one operation at a time from the repository root.

```bash
set -euo pipefail
w=out/work
game=$w/trial369
visits=$w/beam370
pair=$w/read370.json
glance=$w/glance370.json
sheets=$w/proof280
motion=$w/motion370
check=$w/decode370.json
test "$(git -C "$game" rev-parse HEAD)" = 2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d
node tools/lib/comfort-release.mjs "$game"
audit_pair() { node tools/lib/last-beam-read.mjs "$game" "$visits" "$pair" "$@"; }
audit_turn() { node tools/lib/last-beam-review.mjs "$game" "$visits" "$pair" "$glance" "$@"; }
compare() { node tools/lib/last-beam-challenge.mjs "$game" "$visits" "$pair" "$glance"; }
pictures() { node tools/lib/last-beam-sheets.mjs "$visits" "$pair" "$glance" "$1" "$sheets"; }
playback() { node tools/lib/last-beam-decode.mjs "$visits" "$glance" "$motion" "$check" "$@"; }
```

With saved evidence, check it in place. The package, browser version and game settings matter. The [replay reader](tools/lib/last-beam-read.mjs) uses a blank Chromium page for arithmetic only. It does not load another game or take new pictures. The [refusal tests](tools/lib/last-beam-challenge.mjs) damage disposable copies, never the files. Picture checks need Sharp, ImageMagick and DejaVu Sans. Playback also needs FFmpeg and ffprobe.

```bash
audit_pair --verify
audit_turn --verify
compare
pictures read
playback --verify
```

Only for a new reproduction, point the output variables at new, unused names directly under `out/work`. Do not overwrite or rerender saved work. The [plan](tools/lib/last-beam-plan.mjs) and [turn](tools/lib/last-beam-glance.mjs) forecast what should happen. Only the [browser visit](tools/lib/last-beam-live.mjs) and the [motion capture](tools/lib/last-beam-motion.mjs) actually run the compiled game. The latter is a separate lower-resolution recording of the turned route, not interpolated stills.

```bash
node tools/lib/last-beam-plan.mjs "$game"
for key in 34245 34260; do
  node tools/lib/last-beam-live.mjs "$game" "$visits" "$key"
done
audit_pair
audit_pair --verify
node tools/lib/last-beam-glance.mjs "$game"
node tools/lib/last-beam-live.mjs "$game" "$visits" glance
audit_turn
audit_turn --verify
compare
pictures write
pictures read
# Only on a clean reproduction without an existing Preview 03 delivery.
node tools/lib/last-beam-motion.mjs "$game" "$visits" "$glance" "$motion"
playback --label
playback --verify
```

The first encode here left the H.264 transfer and primaries unspecified. On a fresh recording only, `playback --label` uses stream copy to set the BT.709 tags. It compares the compressed media and decoded RGB frame hashes, timestamps and durations before replacing the file. `colour.json` keeps the original prefix, both file hashes and the media hash. The verifier reconstructs the original in memory from that prefix and the unchanged bytes beginning with the four letters `mdat`. Keep it with `frames.json.gz` and the tagged MP4. Never apply the copy step to the shared, provenance-marked attachment.

- Start seed 32 with Enter on the muted desktop setting in the fixed-step harness. The input source must be keyboard and mouse, no brain. Enter is a browser key press. The following keys and mouse deltas are synthetic events dispatched to the game under pointer lock. This is not QA 17 by hand.
- Send each group after the rules callback and before the corresponding body step. At step 34,005 tap F on top of the original inputs. The second F tap comes at step 34,245 or 34,260. Those are input boundaries at 60 Hz, not render frame numbers. A group due after a catch must never run.
- Compare the two whole paths up to the catch, not the number of frames or the distance between the players at one instant. Keep the first off/on image pair from 570.75 s. At 571 s the last input already turned both pictures dark but the rules just saw two different beams.
- For the separate look back, keep Z down and turn with the mouse while changing W through W+D, D and S+D to S. Compare the new path and every detection with the later switch-off run. Check the actual amber pixels, not just the location of an object in memory. Camera-space exclusion, a draw call and a visible pixel are different things.
- The [movie check](tools/lib/last-beam-decode.mjs) compares the recorded path and game events with the turned visit, verifies timestamps, checks the blackout and compares every decoded frame with its own small RGB reference. The movie ends during the game's blackout. The still visits check the return to the title separately. No audio or device speed is measured.

For [R479](kit/mail/lead-988-beam.md#next-check), `node tools/lib/last-beam-sprint.mjs "$game"` computes three forecasts only. It does not drive the browser. Use the 576 s plan for a new visit from the title. Compare its first 34,560 steps to the saved look back, then check the sprint, tent entry, end of the hunt and final report. An input is sent at a boundary, so the first changed movement should be 34,561. Do not replay or replace the original catch to test a new escape.

## Can the guard still reach the tent after looking back?

[Lead 989, R479](kit/mail/lead-989-escape.md) compares a new sprint with the saved catch. Start with the package, environment and variables in [the last repair](#what-happens-if-the-last-repair-stays-lit). Keep the R478 turn, its original visit, the original movie directory and its colour record together. The two new visits start on the title screen. Neither loads game state from the old one.

```bash
run=$w/beam371
escape=$w/escape371.json
clip=$w/motion371
decoded=$w/decode371.json
stills=$w/proof281
route() { node tools/lib/last-beam-escape.mjs "$game" "$visits" "$glance" "$run" "$escape" "$@"; }
reject() { node tools/lib/last-beam-escape-test.mjs "$game" "$visits" "$glance" "$run" "$escape"; }
read_clip() { node tools/lib/last-beam-decode.mjs "$run" "$escape" "$clip" "$decoded" --sprint "$@"; }
fork() { node tools/lib/last-beam-split.mjs "$motion" "$clip" "$run" "$escape" "$decoded"; }
plates() { node tools/lib/last-beam-sheets.mjs "$run" "$glance" "$escape" "$1" "$stills" --sprint; }
```

For the saved evidence, check in place. The escape reader recomputes the night with browser arithmetic; it does not visit the museum. The refusal checks change single fields in memory, restore them and check both original records again.

```bash
audit_pair --verify
audit_turn --verify
route --verify
reject
playback --verify
pictures read
read_clip --verify
fork
plates read
```

Only for a clean reproduction with no existing Preview 04 delivery, choose unused names for the five new outputs directly under `out/work`. Keep the normal disk, one-job and timeout limits. Verify the saved R478 control first. A different ending is a result: keep the visit and investigate it before making any movie or caption.

```bash
node tools/lib/last-beam-live.mjs "$game" "$run" sprint
route
route --verify
reject
node tools/lib/last-beam-motion.mjs "$game" "$run" "$escape" "$clip" --sprint
read_clip
read_clip --verify
fork
plates write
plates read
```

- Use the [576 s input plan](tools/lib/last-beam-sprint.mjs), not the earlier two forecasts. The guard has already looked back. The rules read the old pose first. The new keys and mouse motion affect movement 34,561. Compare all common steps, inputs, detections and the final common rules reading before comparing the outcomes.
- Check the actual head and bulb draw calls and the original RGB patch while facing the pursuer. After turning away, check where the head projects rather than treating a creature behind the player as invisible. Check the tent offer on the last step **before** pressing E. Check the enter movement all the way to the first hidden step, then the search, chain, report and title controls.
- The movie is a second run, not a sequence of stills. The [observer](tools/lib/last-beam-page.mjs) records every body step, even between pictures. It batches the rest of the night after the last movie frame. Compare complete traces and both endings, not just the part in the movie.
- Video frames are numbered from zero. Compare the source RGB hashes and small images before encoding; compressed frames in two different movies need not be byte-identical. Verify each movie's own presentation times and decoded pictures separately. Preview 04 sets BT.709 at encode time. Do not use the Preview 03 header repair on it or compare a provenance-marked attachment by file size alone.

## Can the guard round the corner in one continuous turn?

[Lead 990, R480](kit/mail/lead-990-arc.md) compares two escapes and a catch. Use the compiled package, environment and directory variables in [the last repair](#what-happens-if-the-last-repair-stays-lit) and [the sprint](#can-the-guard-still-reach-the-tent-after-looking-back). Preserve those two visits as read-only controls. No preloaded game state or camera keyframes.

```bash
arc_run=$w/beam372
arc_report=$w/arc372.json
arc_clip=$w/motion372
arc_decode=$w/decode372.json
arc_stills=$w/proof282
arc_index=$w/night372.json
arc_check() { node tools/lib/last-beam-arc-check.mjs "$game" "$visits" "$glance" "$run" "$escape" "$arc_run" "$arc_report" "$@"; }
arc_negatives() { node tools/lib/last-beam-escape-test.mjs "$game" "$visits" "$glance" "$arc_run" "$arc_report" --arc "$run" "$escape"; }
arc_playback() { node tools/lib/last-beam-decode.mjs "$arc_run" "$arc_report" "$arc_clip" "$arc_decode" --arc "$@"; }
arc_compare() { node tools/lib/last-beam-split.mjs "$clip" "$arc_clip" "$arc_run" "$arc_report" "$arc_decode" --arc "$run"; }
arc_plates() { node tools/lib/last-beam-sheets.mjs "$arc_run" "$escape" "$arc_report" "$1" "$arc_stills" --arc; }
arc_night() { node tools/lib/last-beam-night.mjs "$arc_run" "$arc_report" "$arc_clip" "$arc_decode" "$arc_index" "$@"; }
```

For saved evidence, run each check once in its own slot. The check of the route uses a blank tab for arithmetic, not another playthrough. The negative tests restore each altered field before the next test. The recordings must still pass afterwards.

```bash
route --verify
reject
read_clip --verify
fork
plates read
arc_check --verify
arc_negatives
arc_playback --verify
arc_compare
arc_plates read
arc_night --verify
```

For a new reproduction only, select unused output names under `out/work` and make sure there is no Preview 05 delivery in that checkout. Keep the one-job, space and time limits. The [forecast](tools/lib/last-beam-arc.mjs) does not count as a playthrough. Inspect the actual visit and retain a loss or missed prompt if one occurs. The audit, recording and captions below check the observed winning route; they cannot make the game win.

```bash
node tools/lib/last-beam-arc.mjs "$game"
node tools/lib/last-beam-live.mjs "$game" "$arc_run" arc
arc_check
arc_check --verify
arc_negatives
node tools/lib/last-beam-motion.mjs "$game" "$arc_run" "$arc_report" "$arc_clip" --arc
arc_playback
arc_playback --verify
arc_compare
arc_plates write
arc_plates read
arc_night
arc_night --verify
```

- Reproduce seed 32 from Enter using the normal keyboard and mouse handlers. A command stamped with step K is consumed on K+1. The [observer](tools/lib/last-beam-page.mjs) sends groups on rule boundaries after the rule has sampled, and other groups after the preceding movement has returned. The [model](tools/lib/sunrise-route.mjs) applies the latter just before the next step. Neither changes the rule cadence.
- Require the same events, 34,560 movements and 2,305 rules readings as both saved visits. Verify the bulb against original pixels before the turn and on the first running step. Compare the guard's view, the pursuer's detection, its hunt and the nearby warning separately.
- Measure each turn from the trace. Verify all intervening steps with no mouse input too. Check the approach on foot, the on-screen offer before E, the single entry request, the search and the complete night report. The game turns the player to face out when entering cover. That part is not mouse travel.
- Compare Preview 05 with Preview 04 using source RGB hashes before encoding. Check each free-movement display matrix against the independent walk, including the preceding position used at zero interpolation. Count mouse events and displayed frames separately. Check all presentation times, decoded images and the remainder of the night through the title. No output from this test is a physical-headset measurement.
- The [night index](tools/lib/last-beam-night.mjs) checks the planned short capture against both visits. It does not draw pictures. Times are rule labels. A shot begins with the first step after the indicated rule. The source range `from` through `until` includes both ends, stepping by two. Add the page's `base` to get the game clock step. At dawn the body stops and only the clock advances. In the proposed edit, `output` is the first zero-based frame and `count` is its length. A marker between two frames maps to the first sample at or after the event. Preserve the 180-frame chase, including its colour tags and timing. The other windows are selections, not recorded footage.
- For capture, import `nightFrames` from that module and filter `nightFrames(index).filter(f => f.reuse === null)`. Compare the list's `digest` from `tools/lib/locker-night.mjs` with `index.captureList`. The remaining rows, including reuse index zero, point into the original Preview 05. A target is an absolute game clock reading to wait for, never a state to assign. Run the inputs through all gaps. Each night window also records how many scheduled poses have the tablet and flashlight on and the largest free turn between neighbouring samples. These are checks of the route, not of the appearance of uncaptured frames.

## Can the guard get from the first alarm to dawn?

[Lead 991, R481](kit/mail/lead-991-night.md) is a short gameplay capture, not the trailer or a real-time hand-play test. Run these commands from the repo root with the package and variables in [the last repair](#what-happens-if-the-last-repair-stays-lit) and [the continuous turn](#can-the-guard-round-the-corner-in-one-continuous-turn). Keep the same renderer, the checked input groups and the unmodified Preview 05. Do not use its signed sharing copy. One operation per slot, with the time and free-space guards.

```bash
take=$w/take373
observed=$w/audit373.json
night_clip=$w/motion373
night_decode=$w/decode373.json
night_stills=$w/proof283
night_source=("$game" "$arc_run" "$arc_report" "$arc_clip" "$arc_decode" "$arc_index" "$take")
night_record() { node tools/lib/last-beam-record.mjs "${night_source[@]}" "$@"; }
night_check() { node tools/lib/last-beam-night-check.mjs "${night_source[@]}" "$observed" "$@"; }
night_edit() { node tools/lib/last-beam-night-edit.mjs "$take" "$arc_clip" "$arc_decode" "$arc_index" "$observed" "$night_clip" "$night_decode" "$@"; }
night_test() { node tools/lib/last-beam-night-test.mjs "${night_source[@]}" "$observed" "$night_clip" "$night_decode"; }
night_plates() { node tools/lib/last-beam-night-stills.mjs "$night_clip" "$night_decode" "$observed" "$take" "$1" "$night_stills"; }
```

For saved evidence use the checks only. The two new source clips need not occupy separate files after verification. The edit stores their original media bytes; the decode record holds their exact headers, payload ranges and digests. When a new clip is absent, the verifier reconstructs it in memory and checks it against the original receipt. The original Preview 05 must still exist.

```bash
arc_night --verify
arc_playback --verify
night_check --verify
night_edit --verify
night_test
night_plates read
```

For a new reproduction only, first choose unused names under `out/work`, then define the array and functions with those names. Keep the previously verified inputs read-only. Check headroom for the capture, metadata, edit and any delivery copies before beginning. A failed or partial night is evidence, not a licence to stitch in a different result.

```bash
night_record --plan
night_record
night_check
night_check --verify
night_edit
night_edit --verify
night_test
night_plates write
night_plates read
```

- [Record](tools/lib/last-beam-record.mjs): start at the title. The [observer](tools/lib/last-beam-page.mjs) sends the same ordinary inputs through the gaps, advances two movement steps between adjacent exported frames and records every rule callback. The first shot of dawn uses the last night callback; the body then stops and the display clock continues. Record the subsequent title and report separately, not as extra footage.
- [Read the game](tools/lib/last-beam-night-check.mjs): check the compiled responses, button presses, lock, movement, views, prompts, tablet rows and camera tiles, hiding state, chain transforms and return to the title. Check the amphora and shards separately against the recorded camera. An event does not promise a visible object, and a point in the frustum does not prove an unobstructed view.
- [Join](tools/lib/last-beam-night-edit.mjs): frames 0–434 and 615–779 come from this visit. The middle 180 are the original chase. Concatenate the silent, compatible streams without re-encoding. Compare the entire media payload, packet order and times, colour tags, every decoded picture and each independent pre-encode thumbnail. Use the frame hashes, not thumbnails, for exact decoded equality.
- [Test the checks](tools/lib/last-beam-night-test.mjs): alter one field or byte in memory, require refusal, restore, and verify the original again. [Make the pictures](tools/lib/last-beam-night-stills.mjs) from presentation indices in the checked edit, never by a nearest-keyframe seek. Inspect the sequence and the native frames around each transition. Only the status sheets have labels outside the image.

## Can the guard restore power and hide between the boilers in VR?

[Lead 992, R482](kit/mail/lead-992-plant.md) starts at the title. Neither an E press nor a picture of a hiding prompt is evidence of getting in by hand. The test takes the room's moving lever, then slides the edge of the opening. It checks the request, the later rules decision and the final view separately.

Use this revision of the tools and the [compiled VR 265 package](#what-happens-if-the-last-repair-stays-lit). Keep the same game files in the working tree. The replay checks the source of the night and controls as well as the served files. Use the locked dependencies, Chromium with SwiftShader for this comparison, IWER 2.9.2, Sharp, ImageMagick and DejaVu Sans. Work serially under the project's usual time and disk guards. Set the following in Bash from the repo root:

```bash
set -euo pipefail
w=out/work
game=$w/trial369
test "$(git -C "$game" rev-parse HEAD)" = 2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d
node tools/lib/comfort-release.mjs "$game"
node tools/lib/plant-xr-steps.mjs
plant_check() { node tools/lib/plant-xr-check.mjs "$game" "$1" "$report" "${visits[@]}"; }
plant_test() { node tools/lib/plant-xr-test.mjs "$game" "$report" "${visits[@]}"; }
plant_pictures() { node tools/lib/plant-xr-stills.mjs "$game" "$report" "$1" "$sheets" "${visits[@]}"; }
```

For the recorded run, use the local files in place. Do not restart the game. The first directory holds the uninterrupted visit. Only three approach pictures come from the second directory. The [reader](tools/lib/plant-xr-replay.mjs) accepts that particular interrupted visit only if its hash, reason for stopping, controls, states, elapsed clocks and all the rules through arrival agree. It never resumes a saved player.

```bash
report=$w/audit374.json
sheets=$w/proof284
visits=("$w/lever374" "$w/plant374")
plant_check read
plant_test
plant_pictures read
```

For a fresh reproduction on a machine without those files, capture all eleven pairs on one visit. Use empty names directly under `out/work`. Do not copy earlier frames into a failed visit. If the recorder stops, keep its reason and inspect the evidence rather than claiming a repair or entry.

```bash
report=$w/plant-repro.json
sheets=$w/plant-repro-pictures
visits=("$w/plant-repro")
for name in "$report" "$sheets" "${visits[0]}"; do test ! -e "$name"; done
node tools/lib/plant-xr-live.mjs "$game" "${visits[0]}"
plant_check write
plant_check read
plant_test
plant_pictures write
plant_pictures read
```

- The [route model](tools/lib/plant-xr-steps.mjs) compares rushing to the wall, waiting in the office and stopping in the Service corridor. Only the stick, turn and button sequence goes to the [recorder](tools/lib/plant-xr-live.mjs). Start by trigger, not from a prepared game state. Keep the right flashlight and the left working hand.
- The [checks](tools/lib/plant-xr-check.mjs) compare a stationary hold with a new grip following the moving handle. Check actual work and the repair event, not the indicator alone. At the boilers compare controller, grip, moving edge and feet on each sample. A request must not grant instant cover. Check the view again after the automatic turn, entry fade and flashlight transition.
- The [negative tests](tools/lib/plant-xr-test.mjs) change one observation at a time in memory and require rejection. The three tests for a second approach apply only to the archived pair of visits. The [picture recipe](tools/lib/plant-xr-stills.mjs) uses the complete left and right colour buffers, unbrightened, with headings outside the captured image. Examine both eyes at full size. This is a scripted route, not a test of unassisted play, headset comfort or frame rate.

## Which hand lifts the breaker in VR?

[Lead 993, R483](kit/mail/lead-993-lever.md) compares two complete visits with the [R482 control](#can-the-guard-restore-power-and-hide-between-the-boilers-in-vr). The labels `right` and `left` name the hand holding the flashlight. The other hand does the work. Neither the word on the board nor a change to a URL proves that the other glove took the lever.

Use Bash from the checkout containing these tools. Build two separate clean packages in `out/work` at the exact commits below, with the locked dependencies, a seven-character Git abbreviation and only tracked public assets. Run the ordinary production build from each package root. Do not build a later merge or records commit: the stamp in the script matters. Keep Chromium, SwiftShader, the Quest 3 profile, IWER 2.9.2, Sharp, ImageMagick and DejaVu Sans the same as for R482. Use the usual time and disk checks and run one job at a time.

```bash
set -euo pipefail
w=out/work
old=$w/trial369
new=$w/trial375
test "$(git -C "$old" rev-parse HEAD)" = 2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d
test "$(git -C "$new" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
for game in "$old" "$new"; do node tools/lib/comfort-release.mjs "$game"; done
node tools/lib/lever-prompt-cases.mjs "$old" "$new"
lever_read() { node tools/lib/lever-prompt-check.mjs "$old" "$new" "$audit" "$1" "${visits[@]}"; }
lever_test() { node tools/lib/lever-prompt-test.mjs "$old" "$new" "$audit" "${visits[@]}"; }
lever_pictures() { node tools/lib/lever-prompt-stills.mjs "$old" "$new" "$audit" "$1" "$album" "${visits[@]}"; }
```

For the recorded comparison, use the existing folders. This path needs no new browser visit. It compares the saved lossless colour buffers, the per-eye WebGL samples and the corresponding frames of the night. It also rebuilds the annotated JPGs in memory and compares their bytes.

```bash
audit=$w/audit375.json
album=$w/proof285
visits=("$w/lever374" "$w/right375" "$w/left375")
lever_read read
lever_test
lever_pictures read
```

For a new reproduction on a machine without the recordings, make the **control** in a separate checkout at `08eedfbc32b34a7cac9163d68bc14c98f91ecb3a`. Its original recorder requires the unchanged game source in its working directory. Set `control_root` to that checkout's absolute path. Use `--hands` for the eight control pairs; it skips only the approach photographs. Both visits to the new build start at the title with the flashlight on the right. For the second one the recorder opens Settings with Y, moves down five rows, changes the hand with the trigger and closes with B. Do not set the hand in storage or skip to the cabinet.

```bash
audit=$w/lever-repro.json
album=$w/lever-repro-pictures
visits=("$w/lever-repro-control" "$w/lever-repro-right" "$w/lever-repro-left")
for name in "$audit" "$album" "${visits[@]}"; do test ! -e "$name"; done
test "$(git -C "${control_root:?}" rev-parse HEAD)" = 08eedfbc32b34a7cac9163d68bc14c98f91ecb3a
original=$(realpath "$old")
(cd "$control_root" && mkdir -p out/work && test ! -e "${visits[0]}" &&
  node tools/lib/plant-xr-live.mjs "$original" "${visits[0]}" --hands)
cp -a "$control_root/${visits[0]}" "${visits[0]}"
node tools/lib/lever-prompt-live.mjs "$new" "${visits[1]}" right
node tools/lib/lever-prompt-live.mjs "$new" "${visits[2]}" left
lever_read write
lever_read read
lever_test
lever_pictures write
lever_pictures read
```

- Check the [wording matrix](tools/lib/lever-prompt-cases.mjs) separately from live play. The only changed cases should be the two by-hand headset assignments for J1, sampled at three progress values. A generic hand input has no named side. The historical [QA 7 module test](tools/lib/fault-hand.mjs) still targets the older static night, not this build.
- Check [emulated controller inputs](tools/lib/lever-prompt-live.mjs) before comparing roles. The sticks stay put. The grip, tablet button and flashlight move to their respective sides. Compare a stationary grip with a release, a new squeeze and a moving hand. Require one instruction with the exact countdown, the actual repair, a cleared tablet and a new request to hide. The instruction may wrap on the board. Check entry only after the rules accept it.
- Use [replay](tools/lib/lever-prompt-check.mjs) to match the night tick by tick. Allow a different beam direction only when the light changes sides. For the default assignment also measure changes inside and outside the projected instruction in each eye. A projection check is not a reading test on a headset.
- [Test the reader](tools/lib/lever-prompt-test.mjs) by changing one fact at a time in memory and rechecking the originals. Inspect both complete eyes in the [pictures](tools/lib/lever-prompt-stills.mjs) at their recorded size. Only the headings outside the image are added.

## Can the guard leave the boilers and shut the tap in VR?

[Lead 994, R484](kit/mail/lead-994-tap.md) follows the default [breaker visit](#which-hand-lifts-the-breaker-in-vr) out of H7. The [recorder](tools/lib/second-xr-live.mjs) takes only head and controller inputs, labels and durations from the first trip. The game starts at its own title, not with an imported player or alarm. It can interrupt the route. Keep an interruption intact, including its last image. Do not use the completed-trip checks to turn it into a win.

Use the same locked dependencies and package as the right-flashlight run in R483. From a checkout with these tools, point `game` at a separate, clean production build of the exact commit shown. Keep the seven-character stamp, tracked assets, Chromium, SwiftShader, Quest 3 profile, IWER 2.9.2, Sharp, ImageMagick and DejaVu Sans unchanged. Use Bash and the usual disk and time limits, one job at a time.

```bash
set -euo pipefail
w=out/work
game=$w/trial375
test "$(git -C "$game" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
node tools/lib/comfort-release.mjs "$game"
inspect_second() { node tools/lib/second-xr-check.mjs "$game" "$first" "$visit" "$audit" "$1"; }
test_second() { node tools/lib/second-xr-test.mjs "$game" "$first" "$visit" "$audit"; }
pictures_second() { node tools/lib/second-xr-stills.mjs "$game" "$first" "$visit" "$audit" "$1" "$album"; }
```

For this saved visit only, use the 128 px replay alongside the pinned console and 640 px images. The original run stopped writing after its last image, before its visit file. Keep `out/work/second376/`, `saved376.sha`, `original376.mjs` and `checks376-live.out` intact. Read the report, change one fact at a time in memory to test the checks, and compare a fresh assembly of the pictures to the retained bytes. The four JPGs use eleven original stereo pairs plus one replay pair: the labelled middle row of 880 uses the 381 s view enlarged 5× by nearest neighbour. No browser or recapture for this path.

```bash
first=$w/right375
visit=$w/trace376
audit=$w/audit376.json
album=$w/proof286
inspect_second read
test_second
pictures_second read
```

For an independent reproduction without the recordings, use new names. The corrected recorder writes a telemetry backup before processing any images. In its default full-size mode it needs no original-run files. It includes two additional views on the turn. The checks describe the observed loss, not every possible playthrough. If you already have the matching right-hand flashlight recording, point `first` there and omit its creation. Neither visit uses a saved player state. A different game build is a new comparison, not a replacement for either record.

```bash
first=$w/second-repro-first
visit=$w/second-repro-long
audit=$w/second-repro.json
album=$w/second-repro-pictures
for name in "$first" "$visit" "$audit" "$album"; do test ! -e "$name"; done
node tools/lib/lever-prompt-live.mjs "$game" "$first" right
node tools/lib/second-xr-live.mjs "$game" "$first" "$visit"
inspect_second write
inspect_second read
test_second
pictures_second write
pictures_second read
```

- [Replay](tools/lib/second-xr-replay.mjs) matches the recorded opening to the control, excluding absolute page time and idle draw counts. Then it feeds the pads back through a separate rig, input reader, body and night. Contact decisions come from the recorded part sensors. Check the rules, events, intended and displayed positions and moving figures separately. A projected head and a clear line on the 2D sight grid are different observations. Neither is an image of a creature.
- [Check the hands](tools/lib/second-xr-check.mjs) against the room parts. A grip request, the rules accepting it, the end of an exit and the first stick movement need not be the same step. Check that the middle stall is offered but no grip, hide request or entry follows. Separate the last movement steps from the catch animation. Check the tap's grip, controller angle, handle pose, credited work, water and tablet. The distance from the tracked head to the grip is **not** an arm length or a comfort measurement.
- `floorOnly` takes the recorded grip at the start of the tap turn, not the tap's map pin. It tests straight forward increments against the body footprint on the free grid. It reports the first rejected increment and compares standing and crouched distances at the last unblocked point. This is geometry only. It neither changes nor plays the visit and does not check that the grip still works, the wrist clears the rim or a person can reach it.
- [Negative cases](tools/lib/second-xr-test.mjs) must fail an assertion for the changed observation, not just fail to read a file. Recheck the original after the changes. [Picture assembly](tools/lib/second-xr-stills.mjs) uses full stereo rows, left eye first, with a separate band above each. Inspect the JPGs at full size and phone width. Do not brighten the night or read a sound event as proof of audible playback.

## Can the guard reach the middle stall before the Statue?

[Lead 995, R485](kit/mail/lead-995-stall.md) keeps [the original loss](#can-the-guard-leave-the-boilers-and-shut-the-tap-in-vr) and tests two alternatives, all from the actual title. The first alternative moves sooner and switches the flashlight off. The second changes only the approach to the handle and stops after reading the tablet. Do not splice these visits together. None is a saved game.

Use the same Bash shell, locked dependencies, fonts, Chromium, SwiftShader and production build as R484. Run one job at a time under the time and disk guards. The production checkout must be at the game commit shown here, not the tip containing the new checks. All capture and report destinations are direct children of `out/work`.

```bash
set -euo pipefail
w=out/work
game=$w/trial375
test "$(git -C "$game" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
node tools/lib/comfort-release.mjs "$game"
measure_stall() { node tools/lib/stall-xr-check.mjs "$game" "$control" "$run" "$audit" "$1"; }
test_stall() { node tools/lib/stall-xr-test.mjs "$game" "$control" "$run" "$audit"; }
pictures_stall() { node tools/lib/stall-xr-stills.mjs "$game" "$control" "$run" "$audit" "$1" "$album"; }
```

With the retained files, reconstruct the comparisons and the JPGs without opening a browser. The recorder keeps lossless RGB, the original PNG hash and the per-eye WebGL readings. The report checks the restored RGB and readings, not the encoding of a discarded PNG. No archive needs expanding.

```bash
control=$w/trace376
run=$w/stall377
audit=$w/audit377.json
album=$w/proof287
measure_stall read
test_stall
pictures_stall read
```

For independent reproduction, first make the matching [right-flashlight recording and second visit](#can-the-guard-leave-the-boilers-and-shut-the-tap-in-vr) if not retained. Set `control` to that second visit, not to the report. The [recorder](tools/lib/stall-xr-live.mjs) checks the ordered input and rules digests. It imports no player positions, enemies, repairs or night state. Use fresh names. If any visit is interrupted, inspect the last observation and keep that outcome. Do not run an expected-result assertion as a substitute for finishing a visit.

```bash
run=$w/repro-stall
audit=$w/repro-stall.json
album=$w/repro-stall-pictures
for name in "$run"-{dark,low,late} "$audit" "$album"; do test ! -e "$name"; done
for kind in dark low late; do
  node tools/lib/stall-xr-live.mjs "$game" "$control" "$run-$kind" "$kind"
done
measure_stall write
measure_stall read
test_stall
pictures_stall write
pictures_stall read
```

- `dark`: through the tap release, use the same inputs. Switch off, skip the tablet, walk back and across, rotate with the right stick, sneak up and pull the middle stall open with the left grip. Retain the failed short pull, the request, acceptance and the game’s own fade. Distinguish the later patrol projections from the three saved views from cover.
- `low`: through arrival at the sink, use the same inputs. Spend 15 of the previously idle steps sneaking forward with one right stick click. Aim the light and turn the same tap with the left wrist. Compare both grip paths in world space, not the length of the controller ray. A nearer tap and a successful stall entry are separate results.
- `late`: split the original holds, without moving input edges. Check both sides of the first clear floor line, the turn at five-step intervals, the last four free movement steps and the catch. Keep recording the headset after the rules stop. A dark interval in the lunge is not the cut to black. Check the night report after the cut.
- [Replay](tools/lib/second-xr-replay.mjs) checks the body and game rules independently from the recorded controls and contact sensors. The [hand checks](tools/lib/second-xr-check.mjs) still use the original standing defaults for R484. [Encounter checks](tools/lib/stall-xr-check.mjs) keep rules time, body step and animation step separate.
- [Eye checks](tools/lib/stall-xr-pixels.mjs) compare whole, omitted and restored draws on the same step, with lights untouched. Reconstruct lossless differences before counting any changed RGB triplet and changes larger than three levels in mean RGB. Report both counts inside the projected head too. Intersecting a head ray does not prove visibility through a door, and changed pixels do not prove a person could identify a face.
- Compare `dark/turn-90` with `late/toward-stalls` only after checking the same rig, head pose and two controllers. The earlier input changes affect the time, speed and light together. This is a comparison of routes, not a test of the flashlight alone. Keep the gap in body steps separate from the difference between reported rule times.
- [Refusal tests](tools/lib/stall-xr-test.mjs) require assertion failures for altered observations, then restore and compare the unmodified measurements. [Picture assembly](tools/lib/stall-xr-stills.mjs) uses only the unmasked draws in time order within each visit. Check the complete JPGs at full size and phone width. Do not crop, brighten or hide a weak result.

## What can the guard see from the middle stall?

[Lead 996, R486](kit/mail/lead-996-watch.md) follows two different visits from the title. The short visit combines the crouched repair and the escape. The long visit repeats the standing escape and watches the Statue through the third alarm. The check imports controller inputs, not players, alarms, creatures or game state.

Use the same checkout, locked dependencies, Chromium, SwiftShader and fonts as [the first stall test](#can-the-guard-reach-the-middle-stall-before-the-statue). Work from the repo root. Use one job at a time with time and disk guards. To check the retained results without running a browser:

```bash
set -euo pipefail
w=out/work
game=$w/trial375
base=$w/trace376
stall=$w/stall377
run=$w/watch378
audit=$w/audit378.json
album=$w/proof288
test "$(git -C "$game" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
node tools/lib/comfort-release.mjs "$game"
measure_watch() { node tools/lib/watch-xr-check.mjs "$game" "$base" "$stall" "$run" "$audit" "$1"; }
test_watch() { node tools/lib/watch-xr-test.mjs "$game" "$base" "$stall" "$run" "$audit"; }
pictures_watch() { node tools/lib/watch-xr-stills.mjs "$game" "$base" "$stall" "$run" "$audit" "$1" "$album"; }
measure_watch read
test_watch
pictures_watch read
```

For new observations, make or retain the matching R484 and R485 controls first. Use fresh names and keep both visits separate. The [recorder](tools/lib/watch-xr-live.mjs) requires exact matching input tapes. It records interruptions as interruptions. Never substitute the desired outcome or import the end of a previous night.

```bash
run=$w/repro-watch
audit=$w/repro-watch.json
album=$w/repro-watch-pictures
for name in "$run"-{near,watch} "$audit" "$album"; do test ! -e "$name"; done
rc=0
node tools/lib/watch-xr-live.mjs "$game" "$base" "$stall" "$run-near" near || rc=$?
test "$rc" = 2
node --input-type=module -e '
  import fs from "node:fs"; import {gunzipSync} from "node:zlib";
  import assert from "node:assert/strict";
  const v=JSON.parse(gunzipSync(fs.readFileSync(process.argv[1])));
  assert.deepEqual([v.errors,v.failed,v.blocked],[[],[],[]]);
  assert.deepEqual([v.stop.phase,v.stop.t,v.stop.result.caughtBy,v.stop.player.hidden],
    ["caught",384,"statue","H23"]);
  console.log(v.stop);
' "$run-near/visit.json.gz"
node tools/lib/watch-xr-live.mjs "$game" "$base" "$stall" "$run-watch" watch
measure_watch write
measure_watch read
test_watch
pictures_watch write
pictures_watch read
```

- In `near`, replay the shorter tap reach to release. Switch off, stand by clicking the right stick and step back with the left. Check the path against the original standing escape, including the turn, the moving door handle, the last short pull and the delay between request and entry. Exit 2 means the recorder stopped early. Accept only the specific verified loss above, not a missing recording, a network failure or any other stop. Retain the last catch image. The checks must still reconstruct the entry, discovery, hunt and catch from the controllers and live door sensor.
- In `watch`, replay the standing escape. Split only neutral holds for stereo samples on steps 23176 through 23416, every five body steps. Match the original endpoints and rules. Wait for an actual fault and check the alert, X to raise the tablet, two separate Y presses if the sensor breaks, and X to put it away.
- [Input replay](tools/lib/second-xr-replay.mjs) checks each button edge and reconstructs camera changes from the previous selection. [Door checks](tools/lib/second-xr-check.mjs) and [prior visits](tools/lib/stall-xr-check.mjs) supply the independent controls. [Watch checks](tools/lib/watch-xr-check.mjs) keep a head projection separate from actual differences in each eye.
- [Decode](tools/lib/stall-xr-pixels.mjs) each stereo view, its same-step comparison with just the Statue omitted, and the restored view. Require identical complete draws before attributing any change to the Statue. Measure changes at native size before scaling or JPEG compression. The 4 × 4 brightness check from [the staged hiding test](tools/xrhides.mjs) is diagnostic on these moving, smaller images. It cannot establish recognition or a headset pass.
- Keep the three raised-tablet views (`third-alert`, `hall-feed`, `armour-feed`) out of that calculation. Verify all their buffers, the recorded screen bounds and the two identical repeats. Show only the original unmasked draw. Reject a changed restoration anywhere else, including all 49 patrol steps, the preceding alarm with the screen down, and the lowered tablet.
- [Altered-record tests](tools/lib/watch-xr-test.mjs) must reject bad observations and accept the originals again. [Picture selection](tools/lib/watch-xr-stills.mjs) and [assembly](tools/lib/stall-xr-stills.mjs) use the full unmasked stereo pairs. Inspect the complete JPG at full size and phone width. No crop, exposure change or added creature.

## Can the guard reset the motion sensor and reach dawn in VR?

[Lead 997, R487](kit/mail/lead-997-reset.md) continues the [standing route](#what-can-the-guard-see-from-the-middle-stall). The guard repaired all three faults but the Statue caught the guard outside the campaign tent at 5:13 AM. Start on the title. Feed the browser the 799 earlier batches of controller and headset inputs, not a save of the night at the third alarm. Keep the original R486 visit as a control. The input tape supplies no player placement, pursuit, repair credit, clock override or camera selection override.

From the repo root use the same built game, dependencies, Chromium, SwiftShader and fonts as R486. Use one guarded job at a time. The retained visit can be checked without running a new browser:

```bash
set -euo pipefail
w=out/work
game=$w/trial375
base=$w/watch378-watch
run=$w/reset379
audit=$w/audit379.json
album=$w/proof289
test "$(git -C "$game" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
node tools/lib/comfort-release.mjs "$game"
echo "2338d3fdc5ad947d0f2a58a1f5804d4f920ed0c0130de25144eeaeceb392aeff  $base/visit.json.gz" | sha256sum -c -
measure_reset() { node tools/lib/reset-xr-check.mjs "$game" "$base" "$run" "$audit" "$1"; }
test_reset() { node tools/lib/reset-xr-test.mjs "$game" "$base" "$run" "$audit"; }
pictures_reset() { node tools/lib/reset-xr-stills.mjs "$game" "$base" "$run" "$audit" "$1" "$album"; }
measure_reset read
test_reset
pictures_reset read
```

A fresh visit needs that exact R486 control, not the crouching loss or the earlier R485 escape. Do not overwrite any of them. Only run this part to record a new comparison:

```bash
run=$w/repro-reset
audit=$w/repro-reset.json
album=$w/repro-reset-pictures
for name in "$run" "$audit" "$album"; do test ! -e "$name"; done
node tools/lib/reset-xr-live.mjs "$game" "$base" "$run"
measure_reset write
measure_reset read
test_reset
pictures_reset write
pictures_reset read
```

- The [recorder](tools/lib/reset-xr-live.mjs) steers with the sticks, using a single click to start each sprint. Wait with the tablet down, push out of the stall, cross the Lobby and the Sculpture court, slow down past the horse and stop at the real reset panel. Continue the normal night, including the strobe and any actual pursuit. Keep a different outcome. A successful process exit alone is not proof of a win.
- The [input replay](tools/lib/second-xr-replay.mjs) checks the saved pad states, movement, room order, sounds and rules. At the sensor it reconstructs the open fingertip from the controller, glove and rig. Evaluate contact against the preceding drawn faces, not the next draw or the recorded use bit. The [door check](tools/lib/second-xr-check.mjs) checks the inside push, the delay to the rule decision and every exit step.
- The [visit check](tools/lib/reset-xr-check.mjs) verifies the opening, floor movement, independent panel dimensions, ordered presses, work timer, pursuit, interrupted walk and title report. The last 60-step request here is 47 steps on foot followed by 13 of the catch. The body still points at an available hiding place. Check the displayed words, grip, slide distance, hide request and actual entry separately. None occurred. The tablet stayed down after the earlier recording.
- Compare the two eye buffers at native resolution. Count changed pixels separately for each eye, without inferring creature visibility from a moving joint or a difference between times. Check the black state after the flash in the event record, not by reusing either black image from the stall exit. A different outcome in a new recording requires its own checks, not a change to this loss.
- The [negative cases](tools/lib/reset-xr-test.mjs) change one observation at a time in memory. Require an assertion, restore the value and recheck the original. The [selection](tools/lib/reset-xr-stills.mjs) and [assembly](tools/lib/stall-xr-stills.mjs) use both whole eyes, enlarged twice. No crop or relighting. Check the complete JPGs at full size and phone width. This is scripted emulation, not speed, comfort or unaided play on a headset.

### Planning the next attempt

This optional comparison measures only the existing [rules](src/sim/night.js), not the eyes or hands. Run from the repository root after verifying the retained R487 recording. Start a fresh simulation for each whole-second delay. Repeat the first stationary input after the reset release, before the turn. Stop at the last recorded rule input, even if the guard is alive. Do not manufacture a hide request or a win.

```bash
node --input-type=module <<'JS'
// Planning only. Repeat the recorded night from the beginning, adding
// neutral time at the keypad, never a hide or a change to game state.
import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {sim,rules,dt} from './tools/lib/listener-walk.mjs';
import {digest,sha} from './tools/lib/locker-night.mjs';
const buf=read('out/work/reset379/visit.json.gz'),raw=JSON.parse(gunzipSync(buf));
const {reset:r}=JSON.parse(read('out/work/audit379.json'));
const eq=assert.deepEqual,seq=raw.beats.map(b=>b.input),start=r.sensor.released.t;
eq(sha(buf),r.record);eq(digest(seq),r.run.input);
const split=raw.beats.findIndex(b=>b.t>start),stay=seq[split];
eq([raw.beats[split].t,stay.pace,stay.flash,stay.tablet,stay.fix,stay.hide],[619.25,'still',false,false,-1,-1]);
console.log('Hold at panel, rules only',stay);
// All body coordinates, including the last one before capture,
// come from the captured rule requests. Stop at the last such request.
const choices=[];
for(let seconds=0;seconds<=30;seconds++){
  const n=sim.openNight(structuredClone(rules),null,raw.first.seed,{tell:true,wish:false});
  const tape=[...seq.slice(0,split),...Array(seconds/dt).fill(stay),...seq.slice(split)];
  const events=[],closest=n.C.map(()=>Infinity);
  for(const [i,h] of tape.entries()){
    n.tick(h);
    if(i<split||!seconds)eq(n.told,raw.beats[i].events);
    if(i>=split){
      n.C.forEach((c,j)=>closest[j]=Math.min(c.eP,closest[j]));
      for(const ev of n.told)if(['hunt','found','caught'].includes(ev.type))events.push([n.t,ev.type,ev.who]);
    }
    if(n.done)break;
  }
  eq(n.jobs.map(j=>[j.code,j.fixedAt]),[['J1',46],['J12',376],['J6',618.75]]);
  eq(n.result.hides,2);
  if(!seconds)eq([n.t,n.result.reason,n.result.caughtBy],[626,'caught','statue']);
  if(!n.done)eq(n.t,626+seconds);
  const d=closest.map(x=>+x.toFixed(6)),row={seconds,until:n.t,stopped:n.done,events,closest:d};
  if(!n.done&&!events.length)choices.push(row);
  console.log('Window',JSON.stringify(row));
}
eq(digest(seq),r.run.input);
console.log('No subsequent hunt by the last recorded input',choices.length,choices[0]??null);
eq(choices,[{seconds:30,until:656,stopped:false,events:[],closest:[8.675437,9.779997,18.353338]}]);
JS
```

## Does waiting after the last repair change the night in VR?

[Lead 998, R488](kit/mail/lead-998-tent.md) tests one change to the [run that ended in a Statue catch](#can-the-guard-reset-the-motion-sensor-and-reach-dawn-in-vr). After withdrawing the hand from the reset panel, hold still in the dark for 30 more seconds. Do not pause the game or move a creature. Match the controls right through the input that straddled the earlier catch. Keep what the game does next.

### Replay both timings from a checkout

From the repo root with the locked dependencies installed, run:

```bash
node tools/lib/night-xr-tape.mjs
```

The [input file](tools/lib/night-xr-inputs.json) contains the startup seed, controller calibration, batch boundaries, head and pad poses, axes and button values, plus identifiers and checksums. It contains no player path, saved night, job progress, interaction requests or patrol state. The [replay](tools/lib/night-xr-tape.mjs) expands the input changes, runs from the title trigger twice and prints two `Controller replay` lines. For the immediate departure it removes only the extra stationary samples. It stops each trial when the rules end the night. The tape does not contain the closing sequence.

This is a CPU check of the game controls, not a substitute for the browser. It runs the XR input reader, rig, hand and hide interactions, six hashed repair meshes, collisions and night session. It uses the glove fingertip calibration, no skin or texture decoding. It does not render, emulate tracking loss, measure headset performance or test whether a human can make these reaches.

### Check the recorded views and events

The commands here require the retained browser files. They do not run the browser again. Use the same game build, dependencies and a single guarded job as for R487. Never overwrite an existing visit or album.

```bash
set -euo pipefail
w=out/work
game=$w/trial375
base=$w/reset379
run=$w/tent380
audit=$w/audit380.json
album=$w/proof290
test "$(git -C "$game" rev-parse HEAD)" = 30e34b47af0a4e04c843f08e938734beffccd640
node tools/lib/comfort-release.mjs "$game"
echo "aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1  $base/visit.json.gz" | sha256sum -c -
measure_tent() { node tools/lib/tent-xr-check.mjs "$game" "$base" "$run" "$audit" "$1"; }
test_tent() { node tools/lib/tent-xr-test.mjs "$game" "$base" "$run" "$audit"; }
pictures_tent() { node tools/lib/tent-xr-stills.mjs "$game" "$base" "$run" "$audit" "$1" "$album"; }
node tools/lib/night-xr-tape.mjs --encode "$base" "$run" | cmp - tools/lib/night-xr-inputs.json
node tools/lib/night-xr-tape.mjs --match "$base" "$run"
measure_tent read
test_tent
pictures_tent read
```

For a new recording only, set new output names and leave the control intact. Use Chromium and IWER as in R487. The [recorder](tools/lib/tent-xr-live.mjs) takes only timed input and labels from the first 1,013 batches, never starting the game at the panel. If a recording differs, preserve its observations and investigate rather than changing the control or substituting a successful outcome.

```bash
run=$w/repro-tent
audit=$w/repro-tent.json
album=$w/repro-tent-pictures
for name in "$run" "$audit" "$album"; do test ! -e "$name"; done
node tools/lib/tent-xr-live.mjs "$game" "$base" "$run"
measure_tent write
measure_tent read
test_tent
pictures_tent write
pictures_tent read
```

- The [browser audit](tools/lib/tent-xr-check.mjs) checks the build, request log, input, shared opening and rule replies. The [reset checks](tools/lib/reset-xr-check.mjs) still require the stall exit and all four keypad presses. The [floor and patrol replay](tools/lib/second-xr-replay.mjs) checks the extra wait, hand-off from a nearby object to the tent and the same floor position at the old catch. A batch of 60 steps can include both walking and the start of a catch.
- Check the [hand threshold](tools/lib/second-xr-check.mjs), actual game request, rule acceptance, entry, creature knowledge and the view from cover separately. Check the tablet state and both eyes. At dawn check the door assembly, the nine chain links and lock, the report and the return to the title. World distances and line-of-sight samples do not establish player visibility.
- The [negative tests](tools/lib/tent-xr-test.mjs) change one observation at a time in memory. Recheck the original. The [shot list](tools/lib/tent-xr-stills.mjs) and [sheet builder](tools/lib/stall-xr-stills.mjs) use complete left and right views. Check every full-size row and each phone-width copy. No relighting or crop.

## Does a closer tap repair leave time to hide?

[Lead 999](kit/mail/lead-999-early.md) follows the guard from the title, not from a save at the basin. Play seed 32 with the game bot off. Use the right trigger at the title and the left glove for the three repairs and the three hiding places. Compare the closer, crouched repair on the [earlier loss](kit/mail/lead-996-watch.md) with the [standing win](kit/mail/lead-998-tent.md). Change when the left stick reaches full tilt, not when the right stick clicks.

### Run the timing comparison from the repo

With the locked dependencies installed, run these from the repo root:

```bash
node tools/lib/night-xr-tape.mjs
node tools/lib/early-xr-replay.mjs
```

The [standing replay](tools/lib/night-xr-tape.mjs) checks the last sprint with and without the 30-second wait. The second prints one standing control and eight crouched routes. [The input reader](tools/lib/early-xr-route.mjs) uses [the original controls](tools/lib/night-xr-inputs.json) and [the changed interval](tools/lib/early-xr-inputs.json). It requires no previous visit, generated picture, saved state or network. The grip offset is calibration. The contacts come from the game's six real repair meshes. These two commands use the game's input, body and rule logic without drawing. They do not launch a headset or measure frame rate.

1. Let go once the two-second tap repair is complete. Switch off the flashlight. Click the right stick to stand on the first backward step. Hold half tilt for an odd number of steps from 1 to 15. Compensate with full tilt to back up exactly 1.45 m.
2. Strafe to the middle stall, turn by stick, approach and squeeze. Keep the same grip targets through the last short pull. Release after the first request. A shorter neutral hold reaches the next rule read. When already at the boundary there is no extra hold.
3. Follow the request, acceptance, movement and hidden flag separately. Test the Statue's actual position before it moves on the entry tick. Follow the discovery, pursuit and result, including an interrupted run. Never paste the final position into the test.
4. Compare all eight timings to the two outcomes. Only the two end cases and the separate standing control were recorded in the browser. For this seed, seven half-speed steps just make the earlier read and nine miss it.

### Recheck the captured game

The browser comparison also needs the pinned compiled game and the original R486 and R488 recordings under the local work folder. Do not replace or edit any recording. The following variables are examples for fresh output names. Use the project slot, an empty destination and the same browser as the controls. Skip the capture command if the visit already exists.

```bash
game=out/work/trial375
loss=out/work/watch378-near
win=out/work/tent380
visit=out/work/early381
report=out/work/audit381.json
pictures=out/work/proof291
node tools/lib/early-xr-live.mjs "$game" "$loss" "$win" "$visit"
node tools/lib/early-xr-replay.mjs --match "$loss" "$win" "$visit"
node tools/lib/early-xr-check.mjs "$game" "$loss" "$win" "$visit" "$report" write
node tools/lib/early-xr-check.mjs "$game" "$loss" "$win" "$visit" "$report" read
node tools/lib/early-xr-test.mjs "$game" "$loss" "$win" "$visit" "$report"
node tools/lib/early-xr-stills.mjs "$game" "$loss" "$win" "$visit" "$report" write "$pictures"
node tools/lib/early-xr-stills.mjs "$game" "$loss" "$win" "$visit" "$report" read "$pictures"
```

The read commands reconstruct and compare. [The two-source sheet builder](tools/lib/stall-xr-stills.mjs) keeps the control catch separate. The held draws show the complete picture, omit the Statue only, then restore it. Compare RGB and the two readbacks at the same step. Only the complete pictures are used in the JPGs. Pixel changes, a projected head and a person spotting a creature are different observations. This is neither the unaided play check nor a substitute for a physical Quest.

## Where does the Loading dock jar leave the glove?

[Lead 1000](kit/mail/lead-1000-dock.md) compares the throw that failed [the original VR check](kit/mail/lead-922-statue-light.md#the-first-vr-route-ended-with-one-failed-throw) with keeping the grip shut, opening a still hand and opening after a gap between poses. The game's name for N3 is “Crate of empty bottles”. The pickup mesh is one jar. This check keeps the old name, model, motion and strict 15 cm limit.

### Replay the four controller sequences

From the repo root with the locked dependencies installed, run:

```bash
node tools/lib/dock-throw-replay.mjs
```

The [input file](tools/lib/dock-throw-inputs.json) keeps only headset and pad readings, step counts, calibration, the seed and integrity checks. It uses the [same input format](tools/lib/night-xr-tape.mjs) as the night replays. The command reads the two jar models locally, not their textures. It needs no browser, prebuilt page, capture directory or network. Compare the reported grip, release, first position, contact and cue steps. The held control must still be in the glove. This is a check of the input, meshes, body and rules, not another headset recording.

1. Start Night 1 with the right trigger, seed 1. Move from the Security office to the Loading dock by stick. Do not place the guard or change the state to get past a failed pickup. [The route](tools/lib/dock-throw-route.mjs) approaches the same point as the old test. Check that the first, distant squeeze takes nothing. Bring the glove closer and squeeze again.
2. Keep the right flashlight and both eyes pointed the same way in the swing and the closed-grip run. Read the base of the jar from the closed grip at the end of the swing. A comparison with the previous pose would include hand motion.
3. [Calculate both paths](tools/lib/dock-throw-flight.mjs) with the recorded velocity, the same speed cap, gravity before movement and the existing sight grid. Back up one step from the first free body sample. The first drawing after the hand opens is later than that sample.
4. Check the last airborne step, the first floor step and the next rules event separately. Fixed horizontal coordinates are not ground contact. In the two drops, verify that the motion history produces zero speed. In the held run, there must be no flight, break or sound request.

### Check the recorded views

Use the compiled game from [the pinned commit](https://github.com/BrandonChurch93/Horror-VR-Game/commit/30e34b47af0a4e04c843f08e938734beffccd640) with its matched source tree, installed dependencies and the same capture environment. Run these comparisons in the project's single job slot. Paths here name the retained local evidence. When making a new recording use empty output paths under `out/work`. Do not overwrite a visit. With existing recordings, skip the capture loop and both write commands.

```bash
game=out/work/trial375
visits=out/work/dock382-match
report=out/work/audit382.json
pictures=out/work/proof292
for mode in swing hold drop late; do
  node tools/lib/dock-throw-live.mjs "$game" "$visits" "$mode" || exit 1
done
node tools/lib/dock-throw-replay.mjs --match "$visits"
node tools/lib/dock-throw-check.mjs "$game" "$visits" "$report" write
node tools/lib/dock-throw-check.mjs "$game" "$visits" "$report" read
node tools/lib/dock-throw-test.mjs "$game" "$visits" "$report"
node tools/lib/dock-throw-stills.mjs "$game" "$visits" "$report" write "$pictures"
node tools/lib/dock-throw-stills.mjs "$game" "$visits" "$report" read "$pictures"
```

The optional `--encode` in place of `--match` prints the input file to standard output. The read commands regenerate and compare without replacing anything. [The pixel check](tools/lib/dock-throw-pixels.mjs) reads the native views before JPEG compression. It counts every pixel that changed, including shadows, not a mask of the thrown model. The close-ups in picture 903 repeat the same two frames. They are not extra camera angles. This check does not replace `npm run xrtest` or establish physical Quest play.

## When does a dropped object reach the floor?

[Lead 1001](kit/mail/lead-1001-floor.md) checks the original three objects, not three versions of the same jar. The Loading dock jar breaks, the Workshop tins fall from a still hand and the cleaning cart bottles drop after a gap between poses. These test paths start at the title, use the sticks and never set the guard's position. They do not replace the full VR check.

### Replay three releases and three holds

With the locked dependencies installed, run this from the repo root:

```bash
node tools/lib/floor-replay.mjs
```

The [replay](tools/lib/floor-replay.mjs) reads the [jar inputs](tools/lib/dock-throw-inputs.json) and the [Workshop and cart inputs](tools/lib/floor-inputs.json). It needs the game source and local models, not a page, saved results, network or eye captures. Each pair shares the approach. The two recorded endings have identical head and hand motion but differ on the left grip. In the closed run the object must stay put in the hand, with no landing event.

1. Reach from too far away, squeeze and verify nothing was taken. Move closer and check the prompt, hand and identity of the pickup. For the jar, finish the swing as the glove opens. For the tins, open without moving. For the bottles, let the next pose arrive after 0.20 s.
2. Compare the base at release to the same item held at the end of the motion. Cross-check by reversing the first free step. Keep the controller-height prediction for comparison, not as the bottom of the jar. Do not change the game's velocity or gravity.
3. Require [floor contact](tools/lib/floor-contact.mjs) for the correct, released object. It must be in flight first, then out of flight at height zero and at the same point on a later step. An unmoving horizontal position at a wall is not enough. Neither is a prompt or a display label.
4. Check the jar's break and both other objects becoming available again. Check each noise and landing request at the next rules update, not at the previous picture. Throw distance must exceed 0.10 m and miss must be under 0.15 m. Each drop must land less than 0.05 m horizontally from the hand.

### Recheck both eyes and the failure cases

Use the pinned compiled game and matching sources from [the jar check](#where-does-the-loading-dock-jar-leave-the-glove). The names below are the retained evidence on the lead's machine. For a new recording, choose fresh empty output locations under `out/work` and repeat the swing and hold there first. Run in a single job slot. With existing recordings, omit the two capture loops and both write commands.

```bash
game=out/work/trial375
dock=out/work/dock382-match
drops=out/work/floor383
report=out/work/audit383.json
pictures=out/work/proof293
for mode in swing hold; do
  node tools/lib/dock-throw-live.mjs "$game" "$dock" "$mode" || exit 1
done
for mode in tins tins-held cart cart-held; do
  node tools/lib/dock-throw-live.mjs "$game" "$drops" "$mode" || exit 1
done
node tools/lib/floor-replay.mjs --match "$dock" "$drops"
node tools/lib/floor-check.mjs "$game" "$dock" "$drops" "$report" write
node tools/lib/floor-check.mjs "$game" "$dock" "$drops" "$report" read
node tools/lib/floor-test.mjs "$game" "$dock" "$drops" "$report"
node tools/lib/floor-stills.mjs "$game" "$dock" "$drops" "$report" write "$pictures"
node tools/lib/floor-stills.mjs "$game" "$dock" "$drops" "$report" read "$pictures"
```

The optional `node tools/lib/floor-replay.mjs --encode "$drops"` prints the four new controller sequences. The [comparison](tools/lib/floor-check.mjs) checks both members of each pair and the first free step separately. The [adverse cases](tools/lib/floor-test.mjs) include a separate wall throw, a stale grip, a premature pickup, a duplicated eye, an exact-limit miss and the old false landing. The [picture assembly](tools/lib/floor-stills.mjs) keeps the exposure fixed. Compare the two lower regions in picture 907 without moving the crop. [Pixel counts](tools/lib/dock-throw-pixels.mjs) include shadows and are not measures of whether someone can recognize the objects.

## Can the guard break the jar and get under the van?

MEASURED: [the Loading dock comparison](kit/mail/lead-1002-diversion.md#the-race-to-the-van) runs in Node against this revision's game modules. It does not draw the chase. Use the locked dependencies in the lead checkout. Run the commands one at a time.

```sh
node tools/lib/dock-diversion.mjs
node tools/lib/dock-diversion.mjs
```

Both runs must end with `Paired controller routes 6 50a5311e5e18e6b8e997dfca506ff6fe7db8179664b05e74f17d4c083f6ad9ac` on the tested sources. Inspect each `Dock Listener` row. A null outcome means the route reached its time limit without a catch, not a win. Times in the event lists are seconds since midnight in the game. The first two entries of `walk` give the number of sprint and full-tilt walking steps. The rest of the same 7.1 m line is at sneak speed. A null walk means no attempt to move or hide.

The [runner](tools/lib/dock-diversion.mjs) starts with the [recorded swing or closed grip](tools/lib/dock-throw-inputs.json). It repeats the still controller reading at step 1080 for 36 seconds. It does not set the clock. The head lowers and the left hand reaches for the van after the last stick input. A free hand squeezes the grip. An occupied hand presses the trigger. Check the game prompt and the single entry request, not just the guard's final coordinates. The comparison ends at the first catch or the end of the common interval. The guard's track must agree throughout. The only allowed change at the rules input is one throw at index 221. A second night simulation replays the same inputs to report what the Listener heard. It must match the game's patrol state on every rules read.

### Compare the hands and impacts

Use the six checked [visits and audit](#recheck-both-eyes-and-the-failure-cases). These are from the earlier, undelayed approaches. They do not show the Listener. Keep the original exposure. Run `write` only for a new empty destination. To verify a retained pair, use just `read`.

```sh
dock=out/work/dock382-match
drops=out/work/floor383
audit=out/work/audit383.json
pair=out/work/proof294
node tools/lib/release-pairs.mjs "$dock" "$drops" "$audit" write "$pair"
node tools/lib/release-pairs.mjs "$dock" "$drops" "$audit" read "$pair"
```

[Picture 908](kit/mail/lead-1002-diversion.md#what-the-pictures-show) compares matching hand positions. Picture 909 compares the same crop at a sampled airborne height and at first contact. Only the jar views in 909 are consecutive steps. Do not equate a sampled floor reading with the first contact step.

### Keep the new VR test separate

The [reviewed candidate](kit/mail/lead-1002-diversion.md#which-test-to-run) is local and unmerged. It is not the copy of `tools/xrtest.mjs` on this branch. For a fresh check use its verified source bundle, exact tree, locked dependencies and production build in isolation. Follow [the three-part procedure](#produce-the-three-reports) on that one checkout, substituting its revision, fresh shot paths and output directories. Do not mix reports. In this run the lead's checkout is `out/work/trial384`. The locked launcher checks `out/work/ready384.qa`, validates the sparse index and the served build, and refuses to overwrite reports or pictures. Keep each exit and use [the parts reader](tools/lib/xr-parts-read.mjs) against that checkout. A prefix can report progress only. [The older probe reader](tools/lib/xr-probe-read.mjs) is pinned to a different revision. Check the new probe on its own merits before any verdict.

## Read the replacement VR test

Use the [isolated R492 checkout](kit/mail/lead-1003-booth.md#which-results-belong-to-this-run), not this branch's owner test. Run from the lead root. Do not start a new browser for any of these reads. The earlier QA 18 failure and the [original three reports](#produce-the-three-reports) stay with their own revision. Keep the original order of parts and one heavy job at a time.

```sh
game=out/work/trial384
shots=out/work/384first
previous=out/work/accept301/out/work/302first
node tools/lib/xr-parts-read.mjs "$game" --prefix 1 out/work/checks384-first.out 17596
node tools/lib/xr-opening-read.mjs "$game" "$shots" "$previous"
node tools/lib/xr-opening-plates.mjs "$game" "$shots" "$previous" read out/work/proof295
```

The first line of output to trust is a complete log line, not a partially written verdict. Omit the length for the latest prefix. Wait for all five complete stereo PNGs before reading the opening. To make the same two sheets for the first time, replace `read out/work/proof295` with `write` and a new output directory. The [comparison](kit/mail/lead-1003-booth.md#look-from-cover) uses the unlit empty frame only for the two dark comparisons. The beam comparison changes the light with the figure present. It is not a lit figure-removal test.

Run each of the next commands **only after its owner part has closed**. Retain the original exit, stdout and report, including any failure or incomplete judgement. The [identity check](tools/lib/xr-split-evidence.mjs) binds the sparse game inputs, owner test, report settings and shot paths to the replacement. The last visit stores JPEG bytes with PNG names. Do not transcode them or use another run to replace a missing observation.

```sh
# Part 1: a calculation of first contact and two observed resting samples
node tools/lib/xr-landing-read.mjs "$game"
node tools/lib/xr-opening-read.mjs "$game" "$shots" "$previous" --complete
# Part 2: normal-speed catches and a separate control for near-plane cuts
node tools/lib/xr-impact-read.mjs "$game"
# Part 3: the short laps and the still-armed normal board
node tools/lib/xr-pace-read.mjs "$game"
# Full suite only: 84 distinct checks; require both page-error observations
node tools/lib/xr-parts-read.mjs "$game" --reports "$game"/out/work/xrtest-part-{1,2,3}-of-3.json
```

For reader controls only, run each of `node tools/lib/xr-landing-test.mjs`, `node tools/lib/xr-impact-test.mjs` and `node tools/lib/xr-pace-test.mjs`. Append `--archives` only with the preserved recordings from jobs 302, 369, 382, 383 and 384 and the saved catch metrics. Constructed inputs and earlier pictures never count toward the new pass total.

## Record the run to the van

Use the two [R493 input lists](kit/mail/lead-1003-booth.md#the-next-chase). The first two commands below check the inputs and test the recorder. The optional archived comparison reads the original six [throw and hold pairs](#can-the-guard-break-the-jar-and-get-under-the-van) and older captures, not an attempt on the van.

```sh
pairs=out/work/checks384-vanFlight.out
node tools/lib/van-xr-route.mjs "$pairs"
node tools/lib/van-xr-test.mjs --archives
```

After the three R492 visits, take one exclusive renderer slot at a time. The compiled game in `out/work/trial375` is the checked game at 30e34b47, not the VR owner's test checkout. Set the slot suffix to `vanSprint` for the sprint or `vanWalk` for the slower finish. Use fresh nonexistent output directories directly inside `out/work`. The recorder requires the numbered lead slot lock and checks disk, IWER, source, build and game identity. It has no command for moving the player to the dock.

```sh
# First, inside the vanSprint slot:
node tools/lib/van-xr-live.mjs out/work/trial375 out/work/van-sprint sprint
# Read when closed. Pass the original log to test the comparison:
node tools/lib/van-xr-read.mjs out/work/trial375 out/work/van-sprint sprint "$pairs"
# Separately, inside the vanWalk slot:
node tools/lib/van-xr-live.mjs out/work/trial375 out/work/van-walk run-walk
node tools/lib/van-xr-read.mjs out/work/trial375 out/work/van-walk run-walk "$pairs"
```

Read the actual controller samples and rules times first. A catch interrupts the packet list. Do not read a later prompt into an earlier step, resume the route or fabricate a first lunge view. Preserve `observations.json.gz`, `visit.json.gz`, all lossless eye data and the exit. The [pixel reader](tools/lib/van-xr-pixels.mjs) distinguishes head projection from changes after omitting the Listener. Require exact image restoration. Report tracking, request, timing, image or prior-result mismatches; the older comparison is optional and does not set the outcome.

## Check the view under the van

Use the [R492 checkout and first visit](#read-the-replacement-vr-test). These reads need no browser. Read only closed stereo pictures with their final PNG markers. Do not open an incomplete report or infer a verdict from the image checks.

```sh
game=out/work/trial384
shots=out/work/384first
previous=out/work/accept301/out/work/302first
node tools/lib/xr-cover-read.mjs "$game" "$shots" "$previous"
node tools/lib/xr-cover-plates.mjs "$game" "$shots" "$previous" actions
node tools/lib/xr-cover-plates.mjs "$game" "$shots" "$previous" read out/work/proof296
```

For a fresh reconstruction use `write` instead of `read` and a new directory. The [three sheets](kit/mail/lead-1004-van.md#screens-from-the-current-test) use the original exposure except the labelled left-eye detail in 912. The [field model](tools/lib/xr-cover-field.mjs) projects the opening, its edge, the exit grip and the instruction rectangle independently for each eye. Compare the original PNG pixels, not the JPEGs. The switch, jar and hoist pictures are not a recording of the chase.

Only after part 1 closes, retain the actual exit and run both commands with `--complete` as well as the existing landing and opening readers. These commands check the report's shot paths, order, digests, board positions and actions. The three full reports still decide the VR result.

```sh
node tools/lib/xr-cover-read.mjs "$game" "$shots" "$previous" --complete
node tools/lib/xr-cover-plates.mjs "$game" "$shots" "$previous" actions --complete
```

For the [separate van sightlines](kit/mail/lead-1004-van.md#looking-up-is-not-enough), use the original game and its dock mesh, not a candidate with a changed interior. The first two commands run without prior recordings. The last two also use the earlier game-logic routes, and the archive test needs the earlier failed report and pictures.

```sh
node tools/lib/van-xr-gaze.mjs
node tools/lib/xr-cover-test.mjs
node tools/lib/van-xr-gaze.mjs out/work/checks384-vanFlight.out
node tools/lib/xr-cover-test.mjs --archives
```

Use `views` for the front centre line at the two pitches. Use `side` for the nine points at eye height, `gap` for the right-turn pixel centres, `rim` for the stationary clearance and `lean` for the tracking limits. These are bounds on rays, not creature dimensions. The [fixed-opening proposal](kit/mail/lead-1004-van.md#a-fixed-side-opening-to-test) is not enabled by these commands. Keep the [compiled run to the van](#record-the-run-to-the-van) independent: do not put the pitch-only copy or the level quarter turn into either original visit.

## Check both eyes at the doors and on the turn

Use the [isolated part 1 checkout](#read-the-replacement-vr-test). The first command checks the completed doorway and settings PNGs without requiring the closing report. The next two check the reader on constructed data, then the original failed recording and the newest closed frames. None of those commands supplies a verdict on the replacement.

```sh
game=out/work/trial384
shots=out/work/384first
previous=out/work/accept301/out/work/302first
node tools/lib/xr-threshold-read.mjs "$game" "$shots" "$previous"
node tools/lib/xr-threshold-test.mjs
node tools/lib/xr-threshold-test.mjs --archives "$game" "$shots" "$previous"
```

Only after the first part closes, keep the exit and check the report, image paths, door offsets and room sets, settings changes, beam hold, extended catch and separate dawn. Compare the pictures to the recorded pixels. Use `write` instead of `read` with a fresh directory for a new copy of the [three sheets](kit/mail/lead-1005-opening.md#what-the-pictures-show).

```sh
node tools/lib/xr-threshold-read.mjs "$game" "$shots" "$previous" --complete
node tools/lib/xr-threshold-plates.mjs "$game" "$shots" "$previous" read out/work/proof297
```

The doorway views are held placements, not a walk. Compare each eye to the same eye on the other side, not the left side to the right eye. Do not use a turn toward a wall to judge enemy visibility. The Statue catch here uses extended timing; only the second part measures all three catches at normal speed.

## Check the fixed side opening under the van

This is a [proposal for H2](kit/mail/lead-1005-opening.md#the-gap-between-the-wheels), not part of the game on this branch. Use the original VR owner bundles and the verified local ref `refs/incoming/lead-387-h2-note` at ed6da38aa9c5b9eb2f81d8f14c4065003a038a15, with parent 683a93cbe33613f29a41ccac5d88951a06a9d21b. The local folder below has just `base/{hide,numbers}.js` from 1594064f27d89ff594438ed7c7235a6ddb646250 and `pane/{hide,numbers}.js` from the comment-only child. Neither pair is linked into the app. The reader checks both pairs before importing either. Do not extract these modules over the originals.

```sh
modules=out/work/words387
pairs=out/work/checks384-vanFlight.out
node tools/lib/van-xr-pane-test.mjs
node tools/lib/van-xr-pane-test.mjs "$modules"
node tools/lib/van-xr-pane.mjs "$modules" "$pairs"
node tools/lib/van-xr-motion-test.mjs
# In a free, exclusive work slot only:
node tools/lib/van-xr-motion.mjs "$modules" "$pairs"
```

The second and third commands need the exact modules. The last two tests of the proposal using `"$pairs"` need the six original controller comparisons. The uniform samples on the plane are not eye pixels. Use the separate count of projected pixel centres for the square 320 × 320 eye, and keep soft edges separate from the central pane.

The [moving check](kit/mail/lead-1005-opening.md#the-moving-listener) steps the normal controller route. It takes the first front-facing stand-in triangle along each candidate ray and tests the static dock in front of it, then both versions of the hiding interior. Do not splice either optical control into the [two original compiled visits](#record-the-run-to-the-van). Require those first, before a separate look to the right in the original and proposed game. Only actual eye images and a check without the stand-in can settle what was drawn. Keep hand overlap, floor leaks, prompts, lean limits, fading, getting out and neighbouring hides in that comparison.

## Check the three normal catches

Use the isolated [R492 test](kit/mail/lead-1006-catches.md#which-run-counts). Its first report is from the original part 1 visit. The first part 2 visit stopped at the disk guard, with pictures but **no report**. Keep it in `384second` for diagnosis. Only the replacement in `384secondAgain` can supply the second report. Borrow neither results nor pictures. Compare finished recordings on the renderer that made them.

```sh
game=out/work/trial384
jobs=out/work
# One closed report at a time. The transcript and the corresponding launch and exit must agree.
node tools/lib/xr-suite-read.mjs "$game" "$jobs" 1
node tools/lib/xr-suite-read.mjs "$game" "$jobs" 2
node tools/lib/xr-impact-read.mjs "$game"
node tools/lib/xr-strike-read.mjs "$game"
node tools/lib/xr-suite-test.mjs "$game" "$jobs" 1 2
# Read the existing comparison sheets. Use "write" only with a different, new directory.
node tools/lib/xr-strike-plates.mjs "$game" read out/work/proof298
```

The [upper strip](kit/mail/lead-1006-catches.md#approved-art-and-the-current-game) holds three entire approved targets. The two lower views are a single game moment in stereo, enlarged without brightening or smoothing. The recorded step is relative to the catch, not to the start of the night. Compare the same step in both eyes. The actor-removal count, head test and central contrast measure different things. Do not turn them into a score or a claim of recognition.

After the third part closes successfully, first read the [board and full report list](#read-the-replacement-vr-test), then:

```sh
node tools/lib/xr-suite-read.mjs "$game" "$jobs" 3
node tools/lib/xr-suite-read.mjs "$game" "$jobs"
node tools/lib/xr-suite-test.mjs "$game" "$jobs" 1 2 3
```

Only the invocation with no part number can produce a combined verdict. It requires the two separate page-error checks. The normal speed board awaiting a trigger is not the result of the short diagnostic laps. Neither measures a physical headset.

## Read both chases at the van

Start with the [two original controller visits](#record-the-run-to-the-van), not the separate [sightline model](kit/mail/lead-1005-opening.md#the-moving-listener). Each must have released its own slot and saved both archives with exit 0. Keep the recording and the reader's exit codes separate.

```sh
game=out/work/trial375
sprint=out/work/van-sprint
walk=out/work/van-walk
pairs=out/work/checks384-vanFlight.out
node tools/lib/van-xr-read.mjs "$game" "$sprint" sprint
node tools/lib/van-xr-read.mjs "$game" "$walk" run-walk
node tools/lib/van-xr-pair.mjs "$game" "$sprint" "$walk" "$pairs"
node tools/lib/van-xr-pair-test.mjs "$game" "$sprint" "$walk" "$pairs"
node tools/lib/van-xr-plates.mjs "$game" "$sprint" "$walk" "$pairs" read out/work/proof299b
```

The first two commands validate controller samples, time, tracking, assets, raw stereo pixels and restoration without an older run. Add `"$pairs"` to each to ask a stricter question: are the derived inputs byte-identical to the earlier module recording? Preserve its JSON **and** the exit code. A mismatch returns 2, not a crash or a reason to rerun the browser.

The [paired reader](tools/lib/van-xr-pair.mjs) reruns the original modules locally and checks their exact archived identifiers first. It lists differing fields and maximum deviations without changing the result of the exact check. Only the beam direction and horizontal landing point can differ, with the same strict vector bound as the earlier [throw comparison](tools/lib/dock-throw-replay.mjs). A discrepancy in the guard position, item identity, interaction, time, outcome or the Listener's recorded decisions fails the comparison. Changing a reference value to match the recording invalidates the check.

For the [measured outcome](kit/mail/lead-1007-van-chase.md), use rule updates for event times and the actual picture indices for visibility. A projected head, a changed pixel and a readable threat are different findings. The actor can be omitted temporarily for comparison, but only the original views go on the picture sheets. Each silent rerender must restore the original pixels and change no game state. The catch ends controller input. Never extrapolate an earlier impact or treat a view sampled after the catch as an image from the escape.

## Verify the finished emulator check

Use the [three closed reports](#check-the-three-normal-catches) from the same isolated test revision, then read the [two speed boards](kit/mail/lead-1007-van-chase.md#what-the-vr-test-passed). All commands read existing evidence. In either picture command use `write` only for a fresh output directory.

```sh
candidate=out/work/trial384
node tools/lib/xr-suite-read.mjs "$candidate" out/work
node tools/lib/xr-suite-test.mjs "$candidate" out/work 1 2 3
node tools/lib/xr-pace-read.mjs "$candidate"
node tools/lib/xr-board-plates.mjs "$candidate" read out/work/proof299a
```

Count each owned observation, including both page-error checks, but no transit rows. The first part 2 attempt has no report and supplies nothing to the verdict. The short diagnostic is not completion of the full speed run and neither board establishes the frame rate on a Quest.

## Compare the two VR views from under the van

The [earlier geometry check](#check-the-fixed-side-opening-under-the-van) describes the pre-merge checkout. The [paired VR record](kit/mail/lead-1008-van-view.md) distinguishes a projected ray from the effect of a moving Listener on the picture. This is not a test of recognition or comfort on a physical headset. The later R495 check is about the instruction on the way in, not the exit prompt inside.

Use two clean, isolated packages with local dependencies and no publishing credentials. Both are compiled with their own revision stamp, not a development server or a build of the latest branch. The hashes in `tools/lib/comfort-release.mjs` select 30e34b47af0a4e04c843f08e938734beffccd640 for the original and ed6da38aa9c5b9eb2f81d8f14c4065003a038a15 for the proposal. Require the 130-file packages, matching renderer and matching IWER. The versions below are the recorded ones. Keep all outputs local. Use the verified [original sprint](#record-the-run-to-the-van) as the downward control.

```sh
game=out/work/trial375
trial=out/work/trial390
sprint=out/work/van-sprint
old=out/work/right-old
new=out/work/right-new
# Input check only. No headset launched.
node tools/lib/van-right-route.mjs
# Historical captures only, NOT part of the readback. Never repeat a closed visit.
# Use a fresh destination and one numbered lead slot at a time for any new comparison.
# rightOld: node tools/lib/van-xr-live.mjs "$game" "$old" right-old
# rightNew: node tools/lib/van-xr-live.mjs "$trial" "$new" right-new
```

Both visits use the same head and controller packets. Keep the sprint through the squeeze, release and first entry packet. The extra head turn is a tracked input, not a change to the camera code or the guard's position. After the search, lean toward the sill, return, look toward the grip, move the left hand, squeeze once and release. Do not drive the enemy, trigger a scripted catch, move the light or extend the search. Each picture is a normal / omit the Listener / restore the Listener triplet while the game clock is stopped.

### Read the closed van visits

The first strict comparison failed at title packet 0. The old visit drew fallback blocks while the other already had gloves. The two recordings differ there in the glove identifier, the left glove minimum and two right finger values. The separate paired reader pins both visit hashes and all four original values in each. It checks every other field at packet 0, the complete next title packet, every night observation and all rule updates. It does not accept a later glove mismatch. Night begins at packet 2 and the first photograph is packet 165. To reproduce the original failure on these same archives, pass `{strictTitle:true}` to `together` in `tools/lib/van-right-pair.mjs` with the two inspected visits. Do not replace or retry a recording to make its title drawing match.

```sh
node tools/lib/van-xr-read.mjs "$game" "$sprint" sprint
node tools/lib/van-right-read.mjs "$game" "$old" right-old
node tools/lib/van-right-read.mjs "$trial" "$new" right-new
node tools/lib/van-right-pair.mjs "$game" "$trial" "$sprint" "$old" "$new"
node tools/lib/van-right-test.mjs "$game" "$trial" "$sprint" "$old" "$new"
node tools/lib/van-right-edges.mjs "$old" "$new"
node tools/lib/van-right-plates.mjs "$game" "$trial" "$sprint" "$old" "$new" read out/work/proof300
```

Use `write` only with a new empty path that does not yet exist. The proof reader regenerates the original rows from lossless data and requires every byte to match. Do not reuse the numbered filenames for another export. No adjusted exposure, interpolation or labels over a game frame. The omission is a measurement only. It must be named in the caption.

Keep `observations.json.gz`, `visit.json.gz`, the lossless WebP pictures, their difference files and the unedited logs. Read the measurements before looking at the JPEGs. `tools/lib/van-right-field.mjs` projects the board corners into both square eyes. It checks the footprint of every changed pixel against the soft border and the top of the prompt on the level search views. Test the other hiding spots with the separate geometry reader in the original checkout, not by loading newer owner files over its expected inputs.

Report the two-eye difference separately from contrast. Count a 4 × 4 cell only if the absolute difference in average luminance is greater than 12. The existing screen check requires at least 12 such cells with mean difference at least 16, per eye. Count a stereo pass only when both pass at the same sample. Do not infer continuous visibility between samples. Compare board crossings with the actual photographs: a missing corner is not necessarily a missing letter.

For the outside instruction, use the 21 poses from `van-right-edges.mjs`. From the placement at 3417, compare the current head with the head at the last placement, not with the previous packet. Reposition the board only when the absolute wrapped yaw difference exceeds 35° or the horizontal distance exceeds 0.4 m. The resets on the recorded turn are 3438 and 3453. The inclusive range 3423–3462 contains 15 saved poses, not 40 rendered frames. The VR loop can advance several rule steps before drawing one board. Treat any interpolation or denser schedule as a separate experiment. Compare the recorded strokes as well as the projected corners in each eye.

## Check the van instruction while approaching on foot

Use the [R495 comparison](kit/mail/lead-1009-van-entry.md) to distinguish a missing corner, a bright stroke at an edge and an actually cut word. It concerns the outside instruction, not the fixed viewing gap or the exit board under the van. The accepted game remains on the original outside threshold. These are emulated views and do not settle readability on a headset.

The two tests use different controller histories. Compare within each pair only. The sprint reuses the [closed right glance](#read-the-closed-van-visits) rather than a new control. The sidestep requires two separate visits. The [stick and head inputs](tools/lib/van-side-route.mjs) reproduce the first 219 controller packets, look down, run sideways for five single steps, stop for one and turn right in 2.5° increments. They contain no extra squeeze. If the Listener catches the player, keep the actual interruption, subsequent catch, blackout and title. The list of requested photographs is not a count of successful photographs.

```sh
game=out/work/trial390
original=out/work/right-new
trial=out/work/entry12
side=out/work/side-35
changed=out/work/side-12
node tools/lib/van-side-route.mjs
# Rebuild check only, with the pinned inputs, before any new visit:
node tools/lib/van-entry-build.mjs "$game"
# Historical commands, NOT instructions to repeat a finished visit.
# van12:   node tools/lib/van-entry-live.mjs "$game" "$original" "$trial"
# sweep35: node tools/lib/van-entry-live.mjs --side 35 "$game" "$original" "$side"
# sweep12: node tools/lib/van-entry-live.mjs --side 12 "$game" "$original" "$changed"
```

Use the same isolated 130-file package as R494 and the same browser, headset driver and software renderer. The [in-memory build](tools/lib/van-entry-build.mjs) verifies the public files, the two exact source versions, the unchanged build stamp and that only the threshold in the executable and its filename in the HTML differ. The optional fourth argument to the sprint recorder is the VR owner's uncommitted source file for a byte check. It is not needed to reconstruct the test. Do not edit the running game, publish the trial or substitute a new release.

Only use a fresh output directory for a new test under the numbered, exclusive lead slot. Require more than 2,117,696 KiB free at launch and more than 2,101,248 throughout. Keep the original observations, visit, WebP images, XOR files and all exits. Never use JPEG pixels for geometry, colour or exposure tests.

### Read both van approaches

```sh
node tools/lib/van-entry-read.mjs "$game" "$original" "$trial"
node tools/lib/van-entry-pair.mjs "$game" "$original" "$trial"
node tools/lib/van-side-read.mjs "$game" "$original" "$side" 35
node tools/lib/van-side-read.mjs "$game" "$original" "$changed" 12
node tools/lib/van-side-pair.mjs "$game" "$original" "$side" "$changed"
node tools/lib/van-entry-test.mjs "$game" "$original" "$trial" "$side" "$changed"
node tools/lib/van-entry-plates.mjs "$original" "$trial" "$side" "$changed" read out/work/proof301
```

The [field reader](tools/lib/van-entry-field.mjs) projects the four corners for each eye at each saved pose. It checks resets against the last placement, not the preceding draw. It projects the old and new centres at the same new head pose to measure a jump without counting head motion. Its bright-pixel test looks for all three channels at 109 or higher inside the projected bounds. This is neither OCR nor a glove silhouette. Inspect the original rasters. Only compare a grip point where that point is inside the eye.

For the Listener, subtract the omitted view from the normal view separately for every pixel and colour channel in each eye. Require a byte-identical restoration. The [paired reader](tools/lib/van-side-pair.mjs) compares the signed differences, both across the entire picture and inside the saved head rays, then checks the projected bounds of the moving text separately. A changed board with no Listener contribution does not test obstruction. Report shared steps, not an inference about the rest of the night.

The last sound the rules select is not a measurement of audio output. The side reader also feeds only the recorded step events into the [normal cue table](src/audio/table.js), with a log in place of the sound engine. Compare the nominal strike time to the rules contact, not to the first photographed lunge. Count the terminal batch once even though [the night stops](src/sim/night.js) before advancing its counter. Keep the separate [mixed-pace failure](kit/mail/lead-925-listener-memory.md) open.

Use the [negative controls](tools/lib/van-entry-test.mjs) on disposable copies only. Keep the sprint's failed strict comparison: packet zero used different drawing states for the gloves at the title. The bounded comparison checks the hashes of both recordings and both normalized first packets, permits only those drawing values and requires the next title pose and all gameplay to agree outside the measured board change. Do not discard a packet or transfer that exception to another recording. Use the sheet generator in `read` mode for existing pictures. The original `write` operation used a new directory for the whole set. Never reuse a delivery name.

## Check the Listener warning after a distraction

Use the [R441 results and game revision](kit/mail/lead-1010-listener.md). These are checks on gameplay and cue requests, not listening tests. Use the locked dependencies from the repository root. For current gameplay, the four commands below require neither a renderer nor an archived visit. Do not use the earlier control mode as a release test.

```sh
node tools/lib/dock-handoff-test.mjs
node tools/lib/dock-handoff-limits.mjs
node tools/lib/dock-handoff-cupboard.mjs
node tools/lib/listener-controls.mjs
```

The [route driver](tools/lib/dock-handoff.mjs) feeds head, hands, stick and elapsed steps from the title. The [parent seals](tools/lib/dock-handoff-records.mjs) cover those commands, rule inputs, movement, rule state and requests. The test strips precisely two game notices and two cue requests at a proved conversion. Its [dispatcher](tools/lib/dock-handoff-dispatch.mjs) uses the unmodified cue table and a logging sink. Check the earlier warning music separately. For the original omission, use the same readers with the parent game (1e0ea44) in an isolated tree and add `--before` to the test and cupboard commands. To compare six existing visits in either version, append `--records out/work` to the test command. Never feed observations into the player.

### Delayed sprint on the compiled game

Use the matching worktree and game files, not the current public address. [The input plan](tools/lib/dock-handoff-delay-live.mjs) adds only four one-second holds to the sprint. For already recorded evidence use the offline reader, not the recorder. The reader checks the script and resource hashes against an in-memory build of the tracked game and checks the full headset input, rule and cue sequences. It also decodes the stereo images, including the omitted and restored views at fixed times. It renders nothing.

```sh
node tools/lib/dock-handoff-delay-live.mjs
manifest=$(node --input-type=module -e 'import {compile} from "./tools/lib/dock-handoff-delay-live.mjs"; console.log((await compile()).summary.manifest)')
node tools/lib/dock-handoff-delay-read.mjs out/work/delay-search "$manifest"
```

If the delayed visit is not present, run the following once in a new directory, before the reader. The lead's exclusive renderer slot must be named `xrDelay`, with its live PID in `out/work/slot.lock/who.txt`. Require more than 2,117,696 KiB free at launch and more than 2,101,248 KiB throughout. Stop on a failed build or manifest check. Use Chromium, SwiftShader and IWER 2.9.2 in stereo, as in the closed comparison. No external requests. The recording uses the ordinary game URL on loopback with the Quest graphics setting, seed 1, right-hand light and sound output off. A contact at the end of a controller packet need not be the first frame drawn after the cut.

```sh
node tools/lib/dock-handoff-delay-live.mjs --record out/work/delay-search "$manifest"
```

Rebuild the pictures without starting a browser. The [first two sheets](tools/lib/dock-handoff-plates.mjs) use two earlier unaltered visits. The [three-sheet check](tools/lib/dock-handoff-delay-plates.mjs) also uses the new visit. Verify its hash against the recorded one, not just a name. Use a new output directory and repeat with `read` instead of `write` to require the same bytes. Keep the two van approaches, the delayed run and the separate desktop preview distinct.

```sh
visit=$(sha256sum out/work/delay-search/visit.json.gz | cut -c1-64)
node tools/lib/dock-handoff-delay-plates.mjs out/work/right-new out/work/side-35 out/work/delay-search "$visit" write out/work/rebuilt302
node tools/lib/dock-handoff-delay-plates.mjs out/work/right-new out/work/side-35 out/work/delay-search "$visit" read out/work/rebuilt302
```

## Check the last footfall before a Listener catch

Use the [R446 report and exact game tree](kit/mail/lead-1011-stride.md). For these checks, a sound is an event selected by the rules. A strike is a requested footfall. The time on that request is neither the time the browser plays it nor proof that someone can hear it.

### Game and cue checks

Use the locked dependencies in the repository root. The [route generator](tools/lib/stride-route.mjs) walks from the office. A letter is one rules interval: `w` for walk, `s` for sneak, `r` for run, `_` for no movement. Change the beginning of the walk to add a pause without moving the start of the sprint. The four seeds use the ordinary job, flood and wake schedule. These checks do not make a waveform or change a game value.

```sh
node tools/lib/stride-window.mjs --require-onset
node tools/lib/stride-edges.mjs --require-onset
node tools/lib/stride-grid.mjs
node tools/lib/listener-controls.mjs
node tools/lib/dock-handoff-test.mjs
```

The first check compares selection, place, warning, contact and the independent 40-part stride calculation. The second tests all twelve combinations of preceding pace and remainder that leave the last sprint update without a strike of its own. To count distinct runs, combine `all` with `out` on the pair of seed and **entire command hash**, not the route name. Compare trace hashes at the four overlaps. The third check is a dispatch test with dry, wet and alternating layers. Do not count those synthetic patterns as gameplay.

To test the old failure independently, use an isolated checkout of `4e538f9e7d4b2ce3ae690c3d436fc78ea8ef0272` with the four new stride route, window, edges and grid files only. Add `--before` to the first three commands. The first and second should report 16 and 24 late cases respectively and return 2, not 0. Do not replace the original [mixed-pace test](tools/lib/listener-cadence.mjs) in the old checkout. When the earlier visits are available, compare that test on both revisions. It must retain the original batch times and pass the stricter onset check on the new version. Check six saved dock visits separately.

```bash
node tools/lib/listener-cadence.mjs out/work/listener-{spare-b,edge-a,inside-a,h8-early,h8-late} --require-onset
node tools/lib/dock-handoff-test.mjs --records out/work
```

### Matched flat views of the corridor

These are not stereo or physical Quest recordings. Use the [compiled game recorder](tools/lib/stride-live.mjs), with the game revision, tree and package manifest in the report. Keep the game files untouched. The following commands read existing recordings, reject ten altered copies in memory, then rebuild and check the three sheets in a new folder. They do not open the browser. Do not regenerate a closed visit.

```bash
game=5a361b7c0e15edb5725749595380cab385f6b748
tree=578780cb7fd2340a0c6a064c8352b0f2829f4577
manifest=264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f
w=out/work
node tools/lib/stride-live.mjs plan "$game" "$tree"
node tools/lib/stride-read.mjs "$game" "$tree" "$manifest" "$w" --negatives
node tools/lib/stride-plates.mjs "$game" "$tree" "$manifest" "$w" write "$w/rebuilt303"
node tools/lib/stride-plates.mjs "$game" "$tree" "$manifest" "$w" read "$w/rebuilt303"
```

Only for a missing recording: check the plan and package manifest against the report first. With the matching Chromium and SwiftShader on loopback, an exclusive live lead slot named `browserPause`, `browserDry`, `browserEarly` or `browserWet` and its PID in `out/work/slot.lock/who.txt`, use `node tools/lib/stride-live.mjs record "$game" "$tree" "$name" "$manifest" "$w/stride-$name"` for the corresponding lowercase name. Run one at a time. Require more than 2,117,696 KiB free before launch and more than 2,101,248 KiB throughout. Save the recordings in a fresh directory. The recorder uses Enter and a programmed input source. It lowers only the display resolution for the approach and after the measured frames, not the number of input or simulation steps. Verify frame hashes against the individual visit. The reader compares the whole movement sequence, not just the final room or a file name.

## Test the cupboard escape in emulated VR

See the [R496 comparison and its limits](kit/mail/lead-1012-cupboard.md). Work from the repo root on the locked dependencies. Keep the game files at `5a361b7c0e15edb5725749595380cab385f6b748`, tree `578780cb7fd2340a0c6a064c8352b0f2829f4577`. The recorder pins the in-memory package to `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f`. Use the [matching controller inputs](tools/lib/cupboard-route.mjs) rather than putting the guard or the creature at an end point.

### Check the input boundary

```sh
node tools/lib/cupboard-test.mjs
node tools/lib/cupboard-live.mjs
```

The test runs 130 fresh title starts, including open-hand, kept-jar, later departure and nominal reach controls. With no arguments the second command checks both plans without launching a browser. Only the wait changes before the reach. Later still poses are grouped to hit the required observation times. The two pulls should be at 2130 and 2131 and their hiding requests at 35.50 and 35.75 seconds.

### Read the two saved visits

Use the original local folders. The [view checks](tools/lib/cupboard-view.mjs) distinguish black frames, the board, whole-figure pixel changes and measured head contrast. The sight check loads the three room meshes and replays the pose, not the renderer. The control test mutates copies only. Run the checks one at a time.

```sh
a=out/work/cupboard394-early
b=out/work/cupboard394-late
node tools/lib/cupboard-read.mjs "$a" "$b" --sealed
node tools/lib/cupboard-controls.mjs "$a" "$b"
node tools/lib/cupboard-sight.mjs "$a" "$b"
node tools/lib/cupboard-plates.mjs "$a" "$b" read out/work/proof304
```

The reader compiles the pinned game in memory but never opens a browser. Preserve the old dock-reader rejection and both distinct traces. Expect 74 rejected changes and no clear line to the moving figure in the 20 awake approach samples. Step 2206 of the earlier run is the positive control. The aimed comparison does not count as play. To rebuild just the sheets in an absent directory, use `write out/work/rebuilt304` instead of `read out/work/proof304`, then read back the new directory.

### Only if a visit is missing

The game recorder needs the project's Chromium with SwiftShader, IWER 2.9.2, the local loopback server, sufficient disk reserve and the lead's exclusive job slot. The running owner must hold the corresponding `xrEarly` or `xrLate` slot, including its live PID. In separate slots, for a missing run only, call `node tools/lib/cupboard-live.mjs early out/work/recovered-early` or `node tools/lib/cupboard-live.mjs late out/work/recovered-late`. The output folder must not exist. Never replace an original. Compare new recordings with the reader without `--sealed` first: the order of responses can affect a gzip digest without changing the rules trace. The original sight and picture checks only accept their pinned recordings. Do not relax the pins or call a new recording the original.

## Measure the cupboard cut and the approach on foot

[R497: the turn and the playable sight line](kit/mail/lead-1013-doorway.md) uses the unchanged game at `5a361b7c0e15edb5725749595380cab385f6b748`, tree `578780cb7fd2340a0c6a064c8352b0f2829f4577`, local package `264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f`. See [the earlier grip comparison](kit/mail/lead-1012-cupboard.md). Run at the repository root with the pinned dependencies. The four save directories are local evidence, not web assets. Use only one heavy process at a time.

### Check the inputs without a browser

```sh
node tools/lib/doorway-route.mjs
node tools/lib/doorway-peek.mjs study
node tools/lib/doorway-peek.mjs stops
node tools/lib/doorway-peek.mjs plan 2048 2280
```

The first command splits display intervals without changing the expanded head and pad inputs. The second tries three paces after a fixed sprint with and without the squeeze. The third maps six earlier braking points at half tilt. The last checks the selected half-tilt route and its no-squeeze control. The numbers are movement step indices at 60 steps per second, not a claim about the browser's frame rate. The night reads controls every 15 steps.

### Check existing recordings

```sh
base=out/work/doorway395
set -- "$base-early" "$base-late" "$base-control"
node tools/lib/doorway-observe.mjs early "$1"
node tools/lib/doorway-check.mjs "$@"
node tools/lib/doorway-sight.mjs "$@"
node tools/lib/doorway-guards.mjs "$@"
node tools/lib/doorway-escape.mjs "$base-clear" "$1"
node tools/lib/doorway-escape.mjs words "$base-clear"
node tools/lib/doorway-plates.mjs "$@" "$base-clear" read out/work/proof305
```

The observer compares held and moving views, then checks for uncovered head movement. The next three commands compare the same sprint and pull, check obstructions in both eyes and reject altered copies. The escape check compares the quieter approach against the shared start and left-hand pull. It reports geometry separately from actual changes to the image and a two-eye contrast test. Only the four original visits count as the recorded evidence. To reconstruct the three JPGs to a new, absent folder, replace `read out/work/proof305` with `write out/work/rebuilt305`, then check it with `read`.

The `words` check uses only the stationary pre-reach samples in the quieter run. It checks the original, omitted and restored images. For each eye, it keeps pixels within the prompt bounds with every RGB channel at least 109 in every omission, then counts which locations differ when the figure returns. The rows are [movement step, left count, right count]. This reports overlap, not missing letters, recognition, or the result of removing the prompt.

### Recover only missing evidence

Do not repeat a completed visit. For recovery only, use the project Chromium with SwiftShader and IWER 2.9.2. The local runner must hold the single launch slot with its actual live PID and the correct job name. Keep more than 2,117,696 KiB free before launching and more than 2,101,248 KiB free throughout. The capture refuses an existing directory. One missing run per job, in the corresponding xrEarly, xrLate, xrControl or xrClear slot:

```sh
# Historical invocation patterns, not a batch to run.
# node tools/lib/doorway-live.mjs early out/work/recovered-early
# node tools/lib/doorway-live.mjs late out/work/recovered-late
# node tools/lib/doorway-live.mjs control out/work/recovered-control
# node tools/lib/doorway-peek.mjs clear 2048 2280 out/work/recovered-clear
```

Read new observations as a separate run. A different request order can change a compressed visit hash without changing an image. Do not change the original hashes or pass a replacement off as the original. The clear visit uses the same recorder and a different input plan. No new deployment, game edit, mixer call or final render is needed.

## From the cupboard to the open case

R498, [record and limits](kit/mail/lead-1014-egress.md). An input-only continuation of R497. Start at the title on the same night. No save state, writes to the simulation, route following in the game or external site. Test code only.

Run the non-graphical checks first. They use the game body, the night, simulated controller poses and the real jar, door and key geometry. The loader reads only the four named local GLBs, verifies their hashes and substitutes blank textures. It draws nothing. A clean checkout also needs the standard generated navigation files.

```sh
node tools/lib/egress-controls.mjs
node tools/lib/egress-controls.mjs --still
```

- [Controller sequence](tools/lib/egress-route.mjs) uses the R497 approach, X to read the broken job inside the cupboard, a reach and a push. Stay uses the same hand motion with the grip open. The two exits keep the same input through the first free step. Look back while moving, with ordinary tilt or a sprint click.
- [Case grip and wrist](tools/lib/egress-case.mjs) sends only poses and buttons. Check the angle and identity of each actual body, credited work on the night's first broken job, the single completion event and the return to the list. Map index six is not the repair input.
- [Controls](tools/lib/egress-controls.mjs) also tests four metres west at both paces, stopping outside, closing without squeezing, and holding a still wrist at the lock. These are not five more headset visits.
- The separate `--still` test matches controller position, orientation, total time at the key and time squeezed. It compares one grip with six at three and five movement updates per pose. It observes the key after each real frame handler. Read the per-run work and completion events, not just the exit code: the checker reports the defect without requiring future versions to have it.

If the three recordings and the R497 starting visit are available, read them in place. One command at a time. Substitute paths if using a separate worktree. The last two commands generate a new review directory from the recorded pixels, then check it without writing. Do not overwrite the original review.

```sh
w=out/work
set -- "$w/egress396-stay" "$w/egress396-run" "$w/egress396-sneak"
base="$w/doorway395-clear"
node tools/lib/egress-read.mjs run "$2" "$base"
node tools/lib/egress-check.mjs "$base" "$@"
node tools/lib/egress-controls.mjs "$@"
node tools/lib/egress-plates.mjs "$base" "$@" write "$w/check-egress"
node tools/lib/egress-plates.mjs "$base" "$@" read "$w/check-egress"
```

The [reader](tools/lib/egress-read.mjs) verifies the commands against the recorder, the local responses against the pinned build, the prefix against R497, and the moving views against the saved RGB. The [checker](tools/lib/egress-check.mjs) rejects altered copies. The [plate builder](tools/lib/egress-plates.mjs) uses only unmasked game frames. These commands neither launch a browser nor change stored recordings.

[Recording](tools/lib/egress-live.mjs) is for recovery only. Do not redraw a completed visit. In a separate empty directory under out/work, use just the missing mode, under a single xrStay, xrRun or xrSneak slot with that runner's live PID. Use the project Chromium, IWER 2.9.2, SwiftShader, the same 130-file game, and at least the documented reserve: more than 2,117,696 KiB free before launch and more than 2,101,248 throughout. The recorder rejects existing directories. A new recording can have different byte order, browser metadata and hashes; keep it separate and verify the inputs, rules and pictures instead of overwriting a historical digest.

```sh
# Historical patterns, not a batch.
# node tools/lib/egress-live.mjs stay out/work/recovered-stay
# node tools/lib/egress-live.mjs run out/work/recovered-run
# node tools/lib/egress-live.mjs sneak out/work/recovered-sneak
```

## The Antiquities key after a second grip

[R499 and the new-night control](kit/mail/lead-1015-key.md). The route starts at the title. The guard leaves the Service corridor cupboard, sneaks to Antiquities and closes the case as in R498. Play the same six squeezes without turning, take the key again, rotate the wrist and check the tablet. This tests one repair, not a whole-night win or the feel of the real controller.

### Without a renderer

Run one at a time from the repo root. The checked game is **07d79ea88cc83de3125b38fb27ede7410f67080b**. These commands run the real hand, body, moving parts and night code. The controller records and E presses are synthetic. To check the older behaviour in a separate checkout of **92a08c042bda38ec3f40d6728d2c34857ef65dac**, supply these same support files and use `before` in place of `after` for the first three commands. Do not use `trial` on either: it describes a rejected revision only.

```sh
node tools/lib/case-key-controls.mjs after
node tools/lib/case-key-threshold.mjs after
node tools/lib/case-key-layout.mjs after
node tools/lib/case-key-last.mjs
node tools/lib/case-key-cadence.mjs observe
node tools/lib/restart-beam.mjs original
```

- [Controls](tools/lib/case-key-controls.mjs): check the unmodified full turn, equal time on and off, ninety short squeezes, reverse and partial turns, retaking, loss and return, following the picture, the keyboard and a new night. Compare the old and new genuine turns, not just the number of jobs left.
- [Wrist fixture](tools/lib/case-key-hands.mjs): rotate around the grip point, not the ray origin. Start the same body again without transplanting an old job. [Boundary](tools/lib/case-key-threshold.mjs): compare the extra work with the grip held, released or interrupted by E. Check the separate first-grip allowance and all five batches of unchanged poses. The cold-clock and half-step cases are intentionally different.
- [Both gloves](tools/lib/case-key-layout.mjs): leave the handed cupboard route unchanged and switch the controller roles with both grips open at the key. Compare the whole key input and motion histories, not the effort required to reach the grip.
- [Last count](tools/lib/case-key-last.mjs), corrected game only: after one still squeeze, hold E for either four or five rules updates. Compare the actual fix event with the key’s fully turned appearance. Test six more stationary squeezes before trying a real turn where work remains.
- [One late picture](tools/lib/case-key-cadence.mjs), corrected game only: vary the start of a single 30-step display gap across one rules interval. Compare a held grip with five releases at the same total time, then check the ordinary six five-step packets. The command above reports offsets that behave differently; use `clean` to require none, without mistaking a successful observation for a pass of that requirement.
- [New night](tools/lib/restart-beam.mjs): `original` asserts the specific open R500 fault, rather than approving it. Run `clean` to require fresh first inputs after a normal end. On this tree that assertion is expected to fail. Use a synthetic hand light with a real session here, not a forced catch. Neither mode establishes what the headset displays.

### With the saved visits

Use the already completed recordings. The reader checks both games against their own package, against each other, and against the prior uninterrupted turn. The next command checks the reader by damaging copies in memory. Make any replacement proof in a new directory. The commands do not draw a new game.

```sh
w=out/work
set -- "$w/egress396-sneak" "$w/key397-before" "$w/key397-after"
node tools/lib/case-key-read.mjs "$@"
node tools/lib/case-key-negative.mjs "$@"
node tools/lib/case-key-plates.mjs "$@" write "$w/check-case-key"
node tools/lib/case-key-plates.mjs "$@" read "$w/check-case-key"
```

For recovery of a missing recording only, see [the fixed commands](tools/lib/case-key-route.mjs) and [recorder](tools/lib/case-key-live.mjs). Use the matching game tree and the approved local Chromium, IWER 2.9.2 and SwiftShader. Under a single live `xrKeyBefore` or `xrKeyAfter` slot, supply a nonexistent direct child of `out/work`. Require more than 2,117,696 KiB free before launching and more than 2,101,248 throughout. Do not run both or redraw an intact recording. The visit records include browser metadata. Compare the input, rule, event and picture checks, not just the file size or one digest.

```sh
# Historical commands. Each belongs to its own checkout and matching slot.
# node tools/lib/case-key-live.mjs before 5a361b7c0e15edb5725749595380cab385f6b748 578780cb7fd2340a0c6a064c8352b0f2829f4577 264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f out/work/recovered-key-before
# node tools/lib/case-key-live.mjs after 07d79ea88cc83de3125b38fb27ede7410f67080b 34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084 12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522 out/work/recovered-key-after
```

## First flashlight after a catch

[R500: the first beam in the Security office](kit/mail/lead-1016-beam.md). Start in the office, walk into the Sculpture court and hold the Statue in the light. Turn the wrist away, let the Statue catch the guard, wait for the report and leave VR. With the title still up, press Enter. The next night should open with the light in the office, not five metres back in the court. Repeat without leaving VR, then repeat with the left hand and the previous light switched off. Do not restart the page between nights in these tests.

### Quick check without drawing

The older command in [the key investigation](#the-antiquities-key-after-a-second-grip) belongs to the earlier tree. On the corrected game, run:

```sh
node tools/lib/restart-beam.mjs clean
```

This [session check](tools/lib/restart-beam.mjs) drives the normal night until it ends. Four previous directions or light states, each followed by keyboard or hand input. It uses synthetic poses and compares a reused body to a fresh one before movement, after step one and through the first three rules inputs. Use `original` only for the original version: it requires the specific old fault, not a pass of the corrected behaviour.

### Compare existing recordings

Keep the original and corrected visits separate. Use the pinned game and package, not the record commit following the merge. Run the [lossless reader](tools/lib/restart-beam-read.mjs) without launching another browser. The [picture maker](tools/lib/restart-beam-plates.mjs) takes a new output directory in write mode and compares the same JPEGs in read mode. Use one local job at a time. The saved visits are working files, not assets included with a fresh clone.

```sh
w=out/work
set -- "$w/beam398-old" "$w/beam398-hands" "$w/beam398-new" 06c7a543af1f1e006b6d9faf4119502c331e39dc b282b297cc523b4ab1e8764d25bb491936085e28 547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239
node tools/lib/restart-beam-read.mjs original "$1" "$2"
node tools/lib/restart-beam-read.mjs clean "$@"
node tools/lib/restart-beam-plates.mjs "$@" write "$w/recheck-first-light"
node tools/lib/restart-beam-plates.mjs "$@" read "$w/recheck-first-light"
```

The [controller and keyboard script](tools/lib/restart-beam-page.mjs) chooses inputs and display times, not an outcome. It records the game's screen changes, rules, selected sound requests, body, actual spot, controller poses, pixels and GL probes. It does not move a creature, write a position into the player or call the start routine. Flat captures are the game canvas, not an image of browser controls or DOM text. The headset uses a simulated Quest 3, both eyes. Different page histories can produce different pixels at the same aim. Use the fresh starts for state comparisons. Use identical timing and actions on the two builds for pixel comparisons.

### If a recording is missing

Only then, in a separate matching checkout, use [the recorder](tools/lib/restart-beam-live.mjs) with the same QA modules, installed Chromium, IWER 2.9.2 and SwiftShader. The original game predates these QA modules; supply them without replacing game files. Use a live lead `xrBeam` slot, more than 2,117,696 KiB free before a browser starts, and more than 2,101,248 KiB throughout. Supply a nonexistent directory directly under `out/work`. Do not write into a sealed visit. The three historical commands are for two different builds and must not run together.

```sh
# Original checkout, two groups
# node tools/lib/restart-beam-live.mjs 07d79ea88cc83de3125b38fb27ede7410f67080b 34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084 12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522 out/work/recovered-flat switch flat
# node tools/lib/restart-beam-live.mjs 07d79ea88cc83de3125b38fb27ede7410f67080b 34e9ae10c3f55b9ded783c4ef8cc75f2df5f0084 12c12764c584463f81165d6fce2aec99c43634d33b6596bf9203bdd44f6fb522 out/work/recovered-hands right glove left other keys
# Corrected checkout
# node tools/lib/restart-beam-live.mjs 06c7a543af1f1e006b6d9faf4119502c331e39dc b282b297cc523b4ab1e8764d25bb491936085e28 547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239 out/work/recovered-next switch flat right glove left other keys
```

## Turning the tap, dial and latch

[R501: what changed and what did not](kit/mail/lead-1017-wrists.md). Start at the title. Use the sticks to approach a broken fixture. At the Gallery window first pull the leaf shut. In the Workshop hold the reset before touching the dial. For the tap, crouch and reach toward the handle. Keep the wrist still and squeeze and release repeatedly. In the old game the last squeeze alone could clear the alarm. In the corrected game a stationary grip can start the turn but repeated squeezes should not finish it. Let go, turn the wrist on the next grip and check for a cleared alarm. Also try a single continuous turn.

### Scripted hands without a browser

Use the same version of the QA files and dependencies for both games. Run on the clean game sources and their real room models, not on a bare substitute knob. The [routes](tools/lib/wrist-route.mjs) rejoin the previously recorded tap input, or walk from the office to the dial or window. No player, alarm or enemy state is inserted into the night. [Visit timing](tools/lib/wrist-visit.mjs) fixes the controller packets and stereo sample steps before either run. [The fixture](tools/lib/wrist-parts.mjs) uses the normal session, hand controls and room parts but does not render the room.

```sh
node tools/lib/wrist-visit.mjs
node tools/lib/wrist-controls.mjs after
node tools/lib/wrist-edges.mjs after
```

Use `before` on the predecessor. Keep each complete controls and edges log, in that order for each version. Pass the four paths to `node tools/lib/wrist-compare.mjs`. The [control cases](tools/lib/wrist-controls.mjs) include either glove, one stationary grip, short and rapid retakes, reversed and partial turns, a second fault and tracking loss. [Edge cases](tools/lib/wrist-edges.mjs) compare a second grip with a continuous one, with keyboard time added before or between them and at different intervals between displays. [The comparison](tools/lib/wrist-compare.mjs) checks reported actions, completion and progress. It does not use file length or a screenshot as a proxy for progress.

### Read a compiled repair

Use one renderer or heavy read at a time. Inspect saved visits instead of replaying a working one. In this workspace the two paired rooms are J8 and J3. The J12 tap has its original browser visit and corrected scripted check only. The visit files are local evidence, not in a fresh clone.

```sh
w=out/work
for id in J8 J3; do
  a="$w/wrist399-$id-before"; b="$w/wrist399-$id-after"
  node tools/lib/wrist-read.mjs "$id" "$a" "$b"
  # Match the corrected game here. Check the earlier one separately on its own version.
  node tools/lib/wrist-match.mjs "$id" "$b"
done
node tools/lib/wrist-read.mjs J12 "$w/wrist399-J12-before"
set -- "$w/wrist399-J8-before" "$w/wrist399-J8-after" "$w/wrist399-J3-before" "$w/wrist399-J3-after" "$w/wrist399-J12-before" -
node tools/lib/wrist-plates.mjs read "$w/proof309" 952 "$@"
```

Run [wrist-match](tools/lib/wrist-match.mjs) for each visit **on the matching version** of the product code. When checking both on one checkout, use separate worktrees for those two calls. [The reader](tools/lib/wrist-read.mjs) can read both visits on the newer tree. It checks button samples separately from the game's grip: finishing the repair can release the handle before the player opens the hand. [The pictures](tools/lib/wrist-plates.mjs) use only saved eye pairs. Use `write` only for a new set with a new directory and unused numbers. A dash in place of an after directory means original only.

### Recover only a missing visit

Use the [compiled recorder](tools/lib/wrist-live.mjs) on the specified game tree. A records commit with identical game inputs is fine. Restore the same QA files for old product sources without changing the product. Use Chromium 159.0.8154.6, IWER 2.9.2 and the same SwiftShader renderer and dependency lock. Require more than 2,117,696 KiB free before launch and more than 2,101,248 throughout. A live lead slot `xrJ12After`, `xrJ3After` or `xrJ8After` is required for the corrected visit. The older tag ends in `Before`. Use a new directory directly under `out/work`. For example, for the outstanding J12 pair, first check that no completed recording exists.

```sh
node tools/lib/wrist-live.mjs after J12 7a089a16c0e757d29a39eb2f8df902109ee341c2 0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb 3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c out/work/wrist400-J12-after
```

For a missing original use `before` with game `06c7a543af1f1e006b6d9faf4119502c331e39dc`, tree `b282b297cc523b4ab1e8764d25bb491936085e28`, manifest `547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239` and a different new directory. The executable asserts this identity. Preserve failed visits. Do not relabel an old game as a new visit, regenerate a finished recording, set a creature position, force a repair or create a second renderer. No sound playback or physical hardware timing is tested.

## From the tap to the middle stall

[R502: why the later entry was seen](kit/mail/lead-1018-tap-cover.md). This completes the compiled tap comparison left open by the preceding entry. The previous recovery example is not a request to record it again.

In the Restrooms, crouch by the basin. Grab the handle with the left hand. Squeezing eight times without turning should leave the tap running. Turn the wrist to finish. On another visit, turn continuously, switch the flashlight off, stand and back away. Step sideways, turn toward the middle stall, reach for the pull and draw it 20 cm toward you. The view closes briefly while you move into cover. Do not treat a pull as proof of safety. On a separate run, open the hand halfway through the turn at the tap and take it again at the same angle. Watch for the Statue on the way to cover. This is a timing comparison on one patrol, not a general rule that releasing the grip attracts a creature.

### Replay from a checkout

Use the locked dependencies and the product in `7a089a16c0e757d29a39eb2f8df902109ee341c2` or identical product files with these QA tools. No browser or prior recording is needed for the two commands here. The [controller route](tools/lib/tap-cover-route.mjs) uses seed 32 and starts at the title. [The replay](tools/lib/tap-cover-replay.mjs) uses the actual room models, controls, movement and rules. Compare the two turns with a hold of the same duration and with a retake followed by a one-metre sprint. These runs compute outcomes, not pixels, player perception, headset speed or comfort.

```sh
node tools/lib/tap-cover-route.mjs
node tools/lib/tap-cover-replay.mjs
```

### Check the recorded eyes

These are local evidence paths. Complete visits are not in a fresh checkout. Read them without opening a browser. The [reader](tools/lib/tap-cover-read.mjs) checks the planned and actual input, interrupted rows, network, displays, stereo samples, grip, pull, passage into cover and knowledge of the Statue. The [comparison](tools/lib/tap-cover-pair.mjs) separates the original and corrected stationary attempts from the two escape attempts on the correction.

```sh
w=out/work
old="$w/wrist399-J12-before"; new="$w/wrist400-J12-after"
fast="$w/cover400-turn"; late="$w/cover400-retake"
node tools/lib/wrist-read.mjs J12 "$old" "$new"
node tools/lib/wrist-match.mjs J12 "$new"
node tools/lib/tap-cover-read.mjs turn "$fast" "$w/early381"
node tools/lib/tap-cover-read.mjs retake "$late"
node tools/lib/tap-cover-replay.mjs "$fast" "$late"
node tools/lib/tap-cover-pair.mjs "$old" "$new" "$fast" "$late" "$w/early381"
node tools/lib/tap-cover-plates.mjs read "$w/proof310" 955 "$old" "$new" "$fast" "$late"
```

The last argument to the pair check and to the single turn check is optional. Omit it if the earlier control pictures are missing. That removes the old normal, Statue-omitted and restored comparison. It does not turn the current head projection into a visibility result. Require the original input, renderer, camera, step, actor states and both full RGB buffers to agree before carrying over a difference measurement. Do not transfer it to the later route. [The picture builder](tools/lib/tap-cover-plates.mjs) uses only unmasked pictures and writes captions outside both eye images. Use `write` instead of `read` only to make a new set at a new path with unused numbers.

### Missing recordings only

The [two-route recorder](tools/lib/tap-cover-live.mjs) checks game `7a089a16c0e757d29a39eb2f8df902109ee341c2`, tree `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb`, package `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c`. For an absent turn or retake, run `node tools/lib/tap-cover-live.mjs turn out/work/NEW_TURN` or `node tools/lib/tap-cover-live.mjs retake out/work/NEW_RETAKE`, respectively, under the lead's single recorded slot called `xrCoverTurn` or `xrCoverRetake`. Use a new direct child of `out/work`. For the missing stationary control only, use the preceding section: original manifest `547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239`, corrected manifest `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c`. Use Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2 for the matched comparison. Require more than 2,117,696 KiB free before starting a browser, more than 2,101,248 throughout. Keep failed observations and all working recordings intact. No state injection, skipped alarms, replacement patrol or new sound.

## A sprint and a flashlight sweep

[R503: what gives the guard away](kit/mail/lead-1019-stall-dash.md). Take the tap twice as in the previous check. Let go at 45°, take it again and finish turning. Switch off the flashlight. Stand, back away, then move left. Walk the first 40 cm and sprint the last metre on the stick. While turning toward the middle stall, look for the Statue. Pull the door 20 cm with the left grip. Watch from inside. Repeat on the same patrol. This time, click the right trigger as the doorway comes into view, release it and click again to put the light out. The light can hold the Statue still and reveal you at the same time.

### Reproduce the two nights without a browser

Use the locked dependencies and the game files from `7a089a16c0e757d29a39eb2f8df902109ee341c2` with these checks. [The controller plan](tools/lib/stall-dash-route.mjs) verifies the common seed, route, 45° regrip, identical movement, two trigger changes and their releases. [The replay](tools/lib/stall-dash-replay.mjs) uses the real body, hand contacts, rooms, enemies and rules to a win or a catch. It does not render, grant a repair, arrange the enemies or decide the outcome for the player.

```sh
node tools/lib/stall-dash-route.mjs
node tools/lib/stall-dash-replay.mjs
```

### Read the existing stereo recordings

Local evidence only. Full recordings are not in a clean checkout. Do not repeat finished visits. [The reader](tools/lib/stall-dash-read.mjs) reconciles the moving display with the ordinary held redraw, a separate redraw without the Statue's meshes and a restored redraw. It measures the change in each eye on the source RGB, not on status JPEGs. [The comparison](tools/lib/stall-dash-pair.mjs) checks both sight lines, the timing of the door pull and what the Statue knew at entry. Its third and fourth arguments check the earlier walk without and with a regrip, respectively. Omit the last path if the regrip control is absent. Omit both older paths if the one-grip control is absent. These checks are separate from the sweep.

```sh
w=out/work
a="$w/dash401-sprint"; b="$w/dash401-beam"
node tools/lib/stall-dash-read.mjs sprint "$a"
node tools/lib/stall-dash-read.mjs beam "$b"
node tools/lib/stall-dash-pair.mjs "$a" "$b" "$w/cover400-turn" "$w/cover400-retake"
node tools/lib/stall-dash-replay.mjs "$a" "$b"
node tools/lib/stall-dash-plates.mjs read "$w/proof311" 958 "$a" "$b"
```

[The picture builder](tools/lib/stall-dash-plates.mjs) uses only unmodified normal views. It doubles each pixel in both directions and puts labels outside the images. Use `write` only with a new path and unused numbers. Rule times label the latest decision, not the exact end of the displayed controller packet. A catch stops the body even if time remains in that packet.

For the two flashlight pictures the comparison also reports the [drawn light](src/xr/index.js#L357) separately from the [beam used by the rules](src/sim/night.js#L195). In each eye, check how many pixels changed between runs but had exactly the same RGB values in their respective views without the Statue. The guard and lamp poses match; the Statue need not. Judge contrast only against a separate, same-instant omission, never from the room getting brighter or from the total change between routes.

### Check a future visibility change

Keep the original rules and both controller histories. Start with the saved normal views of step 22,709 before the stall prompt and step 22,724 with the prompt. Compare the figure in each eye to its own omission at the same instant. Report both eyes on the fixed grid, even on a miss. The earlier count of 7 cells left and 10 right with the light on is below the required 12 per eye. The running step and light switch should still change the outcome as recorded. A brighter wall or a different patrol is not a visibility fix.

### If a recording is missing

The [recorder](tools/lib/stall-dash-live.mjs) checks game `7a089a16c0e757d29a39eb2f8df902109ee341c2`, tree `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb`, manifest `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c`. The page driver can be checked offline with `node tools/lib/stall-dash-live.mjs check`. Run `node tools/lib/stall-dash-live.mjs sprint out/work/NEW_SPRINT` or `node tools/lib/stall-dash-live.mjs beam out/work/NEW_BEAM` only for a missing visit, under the lead's single logged slot `xrSprint` or `xrBeam` respectively. Use an unused direct child of `out/work`. Match Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2 and 320 × 320 per eye. Require more than 2,117,696 KiB free before the browser and more than 2,101,248 throughout. No second game, new renderer, skipped approach, exposure change or creature override. The separate omission never runs a gameplay step.

## The last turn of the Antiquities key

[R504: what tells the player the case is locked](kit/mail/lead-1020-case-signal.md). From the title on seed 1, use the sticks and hands, throw the jar, escape into the cupboard, push out and sneak into Antiquities. Swing the case door shut. Begin turning the key with the left glove. Keep the flashlight in the right hand.

- Early release: open the glove just after the fifth paid key count. Move the open hand the rest of the way. Take the tablet out and check the fault list.
- Full turn: keep the grip down during the same last 14° of wrist travel. Release on the next count. Make every other movement, including the first X press, exactly the same.
- Both: lower the tablet, return to the same wrist pose as at the fifth count, squeeze and hold still for 0.75 s. Turn those 14° again, release and check the tablet a second time. Do not award credit by waiting or taking hold again.

### Check the controls without rendering

Use the running game sources from `7a089a16c0e757d29a39eb2f8df902109ee341c2`, the locked dependencies, data and the QA files here. These commands verify the plan and run [the controller fixture](tools/lib/case-finish-match.mjs) without stored browser files. It uses the actual model parts, title, input, physics of the hand actions and night rules. It stops at step 7,351 before the final flashlight change. It cannot show whether the light is visible.

```sh
node tools/lib/case-finish-route.mjs
node tools/lib/case-finish-match.mjs early
node tools/lib/case-finish-match.mjs full
```

### Read both visits without playing again

Local recordings, not part of a fresh checkout. Check [the two event histories](tools/lib/case-finish-check.mjs), including the completion sound request. [Match](tools/lib/case-finish-pair.mjs) the earlier sneak route, then compare all positions, control fields, paid counts, door and key angles. [Check the light](tools/lib/case-finish-signal.mjs) in each uncompressed eye. The two red intensities are phases of one blink. Check the camera tablet independently. [Failure controls](tools/lib/case-finish-faults.mjs) change copies only.

```sh
w=out/work
s="$w/egress396-sneak"; a="$w/key402-early"; b="$w/key402-full"
node tools/lib/case-finish-check.mjs early "$a"
node tools/lib/case-finish-check.mjs full "$b"
node tools/lib/case-finish-match.mjs early "$a"
node tools/lib/case-finish-match.mjs full "$b"
node tools/lib/case-finish-pair.mjs "$s" "$a" "$b"
node tools/lib/case-finish-signal.mjs "$s" "$a" "$b"
node tools/lib/case-finish-faults.mjs "$s" "$a" "$b"
node tools/lib/case-finish-plates.mjs "$s" "$a" "$b" read "$w/proof312"
```

The [picture builder](tools/lib/case-finish-plates.mjs) uses the first moving pair of eyes at each selected step, not a later stationary redraw. Repeat pixels to double the size, without exposure changes, crops or captions inside the game. Write only to a fresh evidence folder. Do not reuse picture numbers for a new delivery.

### If a visit is missing

Keep every intact recording. For missing R504 evidence only, use the [recorder](tools/lib/case-finish-live.mjs) with the original game and the two arguments `early NEW_DIRECTORY` or `full NEW_DIRECTORY`. Run the game from the repo root. Use its single renderer lock with the lead PID and job number followed by `xrEarly` or `xrFull` as appropriate. The new directory must be a direct child of `out/work`. Check the reserve before starting. The earlier [sneak recording](tools/lib/egress-live.mjs) is an independent input for comparison, not a substitute for either visit. Check [the game and package pins](tools/lib/case-finish-read.mjs) before comparing. Keep any wording trial separate from those pins and from the late-display cases in [R499](kit/mail/lead-1015-key.md#one-late-picture).

## When to stop turning the Antiquities key in VR

[R505: tell the player to look for green](kit/mail/lead-1021-case-words.md). Follow the [two routes in R504](#the-last-turn-of-the-antiquities-key). Do not move the player to the case in the browser or change a rule to force a result. Start with the left glove free and the flashlight in the right. Complete the door first. Watch the instruction, the remaining work, the hand and the small alarm lens. Do not confuse the work light or the end of the key's travel with a finished repair.

- Before the sixth door count, expect “Swing the case door shut and turn the key”. From that count, expect “Turn the key until the light is green”. The seconds belong to the whole repair.
- On an early release, use X to check the list, then lower the tablet, take hold and pause before turning farther. The pause should earn no work. On a full turn, follow the same motions, but keep gripping through the last count. Check the tablet at the same two instants.
- Keep the old recordings. Compare old early to new early and old full to new full. Comparing only early with full mixes up work credit and text.
- On closing the tablet, test its switch and live list separately from the visible model. On the first lowering step the switch is off and the list empty, but all four corners still project into both eyes. A missing list is not a clear view. The two saved, fully raised views alone cannot prove that the instruction stays clear during the transition.
- The separate Node component check uses the recorded on/off intervals and a canvas call recorder, not a headset. At these intervals the last label stays on the texture through 16 lowering steps. Compare the last enabled and first hidden steps (7,219 / 7,220 and 7,414 / 7,415) separately from the first sampled browser absences (7,230 and 7,444).

### Check the two input tables

Use the actual old sources at `7a089a16c0e757d29a39eb2f8df902109ee341c2` and the changed game at `b1be97053a753ba9d32fc46be25fbeccf928e597` with the dependencies installed. From the checkout containing the new tests, pass the two source roots to `node tools/lib/case-green-inputs.mjs OLD_TREE NEW_TREE`. This [unit test](tools/lib/case-green-inputs.mjs) stands at each job, reads both glove assignments, keyboard, drag, trigger and custom controls, and checks every quarter second before completion. It does not prove that either hand reached a repair in a headset.

### Check the compiled prompt

These local visits are not part of a fresh clone. The [recorder](tools/lib/case-green-live.mjs) uses the original R504 controller program and new build identity. Recover only a missing visit, never overwrite a directory. Use the locked dependencies, the same Chromium, IWER and SwiftShader, the single renderer slot and the free-space checks. Start it from the new game tree, with `early NEW_DIRECTORY` or `full NEW_DIRECTORY` and the lead lock for `xrEarly` or `xrFull`. The directory must be directly under its own `out/work`.

```sh
# From the checkout with the tests. Paths refer to the local evidence tree.
w=out/work
s="$w/egress396-sneak"; a="$w/key402-early"; b="$w/key402-full"
d="$w/trial403"
c="$d/$w/green403-early"; e="$d/$w/green403-full"
node tools/lib/case-green-read.mjs "$s" "$a" "$b" "$c" "$e"
node tools/lib/case-green-faults.mjs "$s" "$a" "$b" "$c" "$e"
replay="$PWD/tools/lib/case-green-replay.mjs"
(cd "$d" && node "$replay" early out/work/green403-early)
(cd "$d" && node "$replay" full out/work/green403-full)
node tools/lib/case-green-plates.mjs "$s" "$a" "$b" "$c" "$e" read "$w/proof313"
```

[Motion and image checks](tools/lib/case-green-read.mjs) compare the two games without changing the R504 expectations. [Replay](tools/lib/case-green-replay.mjs) reads the game modules from the current working directory. It observes each step of a separate controller fixture through the last look at the lens, not every frame of a human playthrough. [Negative controls](tools/lib/case-green-faults.mjs) alter copies, not recordings. The [picture builder](tools/lib/case-green-plates.mjs) doubles the original stereo pixels and places captions outside the picture. Keep the tablet overlap in [R506](kit/REQUESTS.md#L1049) separate from both the wording check and the late-display case.

## Reading the VR tablet in motion

[R506 and R507: two different paths to Camera 1](kit/mail/lead-1022-tablet-motion.md). Use the [accepted key route](#when-to-stop-turning-the-antiquities-key-in-vr) with the early release. Do not turn the key all the way the first time. Check the tablet with X, let it fall, turn again until the lens is green and check the tablet once more. The first view should still say Open case (Antiquities). Watch the picture as well as the camera numbers, header, job and timer, especially just after tapping X to lower the tablet.

For the short controls, use both flashlight assignments at the Storage wheel. In the Lobby try the empty rail, raise the tablet, turn away and lower it before the warning expires. Repeat after expiry. These two stands use controlled starts, not a journey from the office. The Storage test gives the burst pipe an earlier start and holds back the creatures. The rail test uses a closed spot. Neither is a played night, a difficulty result or a headset timing.

### Recovering the measurements

Use the locked dependencies. The [observer](tools/lib/tablet-motion-observer.mjs) records real moving displays, then separate controls with no intervening simulation step. The [lossless reader](tools/lib/tablet-motion-store.mjs) restores RGB deltas. The [two-eye measurement](tools/lib/tablet-motion-pixels.mjs) follows the shutter on each display and projects the actual meshes. It does not equate hiding the tablet data with the screen leaving the view. Never use the JPEGs to calculate coverage.

In the lead checkout the preserved folders are local, not part of a clone. Verify the hashes in the record first. To reconstruct only a missing visit, use the R505 application files from `b1be97053a753ba9d32fc46be25fbeccf928e597` and tree `cd1297cef965642c455139a42060e31db1d864c0` with the new QA tools available. From this checkout the application paths still match that revision. Use Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2. Take one live lead render lock at a time with the corresponding job name; the recorder checks its owner and space. Write to a new direct child of `out/work`, never over an existing folder.

| Visit | Slot | Command for a missing visit only |
| --- | --- | --- |
| Case | xrEarly | `node tools/lib/tablet-motion-live.mjs early out/work/lift404-early` |
| Left glove | xrLeft | `node tools/lib/tablet-motion-stand.mjs left out/work/lift404-left` |
| Right glove | xrRight | `node tools/lib/tablet-motion-stand.mjs right out/work/lift404-right` |
| Rail | xrRail | `node tools/lib/tablet-motion-stand.mjs rail out/work/lift404-rail` |
| Camera control | xrClose | `node tools/lib/tablet-motion-camera.mjs record out/work/lift404-omit` |

The last command runs the same rail controls with the prompt board left out of the security lens only. It is a diagnostic on the unchanged game, not a compiled trial of VR 281. For the earlier R505 recording see the preceding recipe. Read the retained evidence without a browser:

```sh
w=out/work
old="$w/trial403/out/work/green403-early"
a="$w/lift404-early"; l="$w/lift404-left"; r="$w/lift404-right"
h="$w/lift404-rail"; c="$w/lift404-omit"
node tools/lib/tablet-motion-read.mjs early "$old" "$a"
node tools/lib/tablet-motion-control.mjs left "$l"
node tools/lib/tablet-motion-control.mjs right "$r"
node tools/lib/tablet-motion-control.mjs rail "$h"
node tools/lib/tablet-motion-faults.mjs "$old" "$a" "$l" "$r" "$h"
node tools/lib/tablet-motion-height.mjs "$old" "$a" "$l" "$r"
node tools/lib/tablet-motion-camera.mjs read "$h" "$c"
node tools/lib/tablet-motion-plates.mjs "$old" "$a" "$l" "$r" "$h" read "$w/proof314"
```

To build the four plates into an empty destination use `write` instead of `read` and a fresh directory. One row in 967 is a labelled test redraw; all other rows use the moving images. The height sweep compares projected bounds including transparent margins, not letters or enemy visibility.

### Test the proposed camera change separately

The VR owner submission `b45566c4c095676138fdf5a17f200783388279bd` is not in this records commit. With the verified detached trial available under `out/work/switch404` and the original game at the repo root, run `node tools/lib/tablet-motion-switch.mjs . out/work/switch404 "$l" "$r" "$h"` after the variable assignments above. Compare returned state and scene visibility even if a simulated game frame throws. This uses an instrumented canvas without browser fonts. The [next compiled comparison](kit/mail/lead-1022-tablet-motion.md#next-playable-check) must check the actual eye pixels. Do not relax the old game's assertions to make the candidate pass.

## Keeping headset instructions out of the security camera

[R507, the camera pass](kit/mail/lead-1023-camera.md). In the Lobby, try the empty cloakroom rail, look away and bring up Camera 1. Keep watching the camera picture while the warning comes and goes. The instruction belongs in the player's eyes, not in the recorded view of the Lobby. A different problem, [R506](kit/mail/lead-1023-camera.md#what-still-crosses-the-tablet), is that a current instruction can overlap the tablet itself. Check both while lowering the tablet at the Antiquities key and with either hand at the Storage valve.

### Compare a moving view and a paused redraw

Use the [recording recipe](#reading-the-vr-tablet-in-motion) for the prior game and its separate camera-only omission. Preserve both. In particular, do not use a held redraw as the reference for a moving display at step 152 or 298. At those steps the security camera takes a new picture on the first held draw. A screenshot taken after the refresh can miss the earlier problem.

From the lead checkout, read the recorded inputs without launching a browser:

```sh
w=out/work
key="$w/trial403/out/work/green403-early"
old="$w/lift404"
now="$w/trial405/out/work/guard405"
node tools/lib/tablet-guard-read.mjs early "$old-early" "$now-early" "$key"
node tools/lib/tablet-guard-read.mjs left "$old-left" "$now-left"
node tools/lib/tablet-guard-read.mjs right "$old-right" "$now-right"
node tools/lib/tablet-guard-read.mjs rail "$old-rail" "$now-rail" "$old-omit"
node tools/lib/tablet-guard-read.mjs throw "$old-rail" "$now-throw"
node tools/lib/tablet-guard-series.mjs "$key" "$old" "$now"
node tools/lib/tablet-guard-plates.mjs "$key" "$old" "$now" read "$w/proof315"
```

The [cross-check](tools/lib/tablet-guard-check.mjs) binds the before and after visits to one time origin each. It checks the input, game state, board, shutter and raw pixels, not the final JPEG. Substitute `tablet-guard-faults.mjs` for `tablet-guard-read.mjs` with the same arguments to challenge one visit using disposable copies. The series performs those checks across all five tests. For new plates use `write` with a new directory. The yellow marks in 971 are an enlarged difference map, not a game overlay.

### Reconstruct only missing evidence

The folders, logs and renderer lock are local, not part of a clone. Use the locked dependencies, [pinned builds and inputs](tools/lib/tablet-guard-target.mjs) and a clean build with the application paths from game `a0bdaf5e1c4c3d09959a642442c97397a31e004d`, tree `4a6f70cbb41c52139d0683a9ef43a0492699db2c`. On that source run `node tools/xrboard.mjs` for the board check. For a missing recording use the new QA tools, Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2. Take the single lead renderer slot shown for each command and a new direct child of `out/work`. Do not change the renderer in an existing comparison.

| Slot | Command in the test checkout |
| --- | --- |
| xrEarly | `node tools/lib/tablet-guard-live.mjs early out/work/guard405-early` |
| xrLeft | `node tools/lib/tablet-guard-live.mjs left out/work/guard405-left` |
| xrRight | `node tools/lib/tablet-guard-live.mjs right out/work/guard405-right` |
| xrRail | `node tools/lib/tablet-guard-live.mjs rail out/work/guard405-rail` |
| xrThrow | `node tools/lib/tablet-guard-throw.mjs record out/work/guard405-throw` |

The last visit deliberately raises an exception at the shutter. Require exactly one catch of the same error and the exact warning state restored before the callback exits. It yields a state record, not a picture or evidence that a crashed browser can recover. The four regular visits must finish without an injected failure.

## Sprint or sneak from the locked case

[R508, the two outcomes](kit/mail/lead-1024-sarcophagus.md). On the first night, leave the repaired Antiquities case with the key released and the tablet and flashlight down. Use a half tilt on the left stick, keep moving toward the upright sarcophagus and turn back to look for the Listener. Try it once with a sprint click and once without. If you reach the door, take the grip with the left glove and pull it toward you. Keep looking after you get in. The entry makes noise even if you sneaked there.

### Check the route and both eyes

Use the recorded evidence if present. The folders are local; the JPEGs are not enough to perform these checks. From the repo root, run the commands separately, one at a time. The route and the controller replay also work without any recordings: omit both directory arguments on the replay command in that case.

```sh
prior=out/work/trial405/out/work/guard405-early
dash=out/work/sarcophagus406-dash
hush=out/work/sarcophagus406-hush
node tools/lib/sarcophagus-route.mjs
node tools/lib/sarcophagus-check.mjs "$prior" "$dash" "$hush"
node tools/lib/sarcophagus-sight.mjs "$prior" "$dash" "$hush"
node tools/lib/sarcophagus-faults.mjs "$prior" "$dash" "$hush"
node tools/lib/sarcophagus-replay.mjs "$dash" "$hush"
node tools/lib/sarcophagus-occlusion.mjs "$hush"
node tools/lib/sarcophagus-plates.mjs "$prior" "$dash" "$hush" read out/work/proof316
```

The [route](tools/lib/sarcophagus-route.mjs) changes one click at step 7,445. The head and both controller poses must otherwise match through the sprint's interruption. Do not match body positions after the click: one guard is running. Check the unscripted outcome against the original rule inputs, including the measured positions and footsteps. The separate controller replay starts five fresh sessions, including a pull without a squeeze, a stationary squeeze and a 199 mm pull. It does not draw pictures.

Require the original moving display and a lossless restored comparison in both eyes. A head ray can hit something behind an exhibit. Check the actual pixel difference with and without the Listener on the paused redraw, then check the head against the edges separately. Report a weak first view and a head reaching the edge even when later views pass. Do not count an intentionally black transition as a missing enemy. The JPEGs use the normal picture only, not the omission, a brighter redraw or an overlay.

The [wall check](tools/lib/sarcophagus-occlusion.mjs) rebuilds the Listener from controller inputs. It matches the recorded head masks and traces each eye to all nine meshes first without, then with, the fixed opaque Antiquities triangles. At 7,684 the in-room crossing must be clear of that geometry. At the six sampled views inside H17, nonempty projections must be completely behind plaster. This says nothing about intervening instants or the visibility of a Listener standing immediately outside the slit.

### Record a missing visit

Use the same versions as [the camera test](#keeping-headset-instructions-out-of-the-security-camera), with this QA code and the game files from `a0bdaf5e1c4c3d09959a642442c97397a31e004d`, tree `4a6f70cbb41c52139d0683a9ef43a0492699db2c`. Install the locked dependencies and keep the original Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader together. The live reader verifies package `1add07a775eeb3cc7a0de432f3518ac96ea5805d3c8a7f617ecaff184a5c2ea7` and reserves space before starting each visit. Use the existing exclusive lead renderer slot named for that visit and an unused direct child of `out/work`. Never run two visits together or reuse a recording directory.

| Slot | Command if the recording is missing |
| --- | --- |
| xrEarly | `node tools/lib/tablet-guard-live.mjs early out/work/r507-control` |
| xrDash | `node tools/lib/sarcophagus-live.mjs dash out/work/r508-sprint` |
| xrHush | `node tools/lib/sarcophagus-live.mjs hush out/work/r508-sneak` |

Set the variables in the checks to the new paths. A bare prior path requires the exact original R507 archive. For a newly recorded control, use `prior=replay:out/work/r507-control`. That form still checks the build, observer, requests, all 596 controller samples and eye readings, game state at the original relative times and all 497 rule decisions. It does not demand an identical absolute browser clock. Never replace the old archive with a new control. To make new proof sheets, change `read` to `write` and use a new directory. Do not export the same picture numbers again.

### Approach the amphora on foot

The next experiment is [R509](kit/mail/lead-1024-sarcophagus.md#the-next-playable-scene). Run `node tools/lib/amphora-inputs.mjs` to rehearse the four input sequences only. Start from the title, go around the exhibits, pass beside N22 from the north and head for H17. There is no hand pickup on this pot. The program does not render a break, prove a sight line or certify that anyone was safe. Check those claims in the compiled game.

Run `node tools/lib/amphora-inputs.mjs --grip` to inspect the three approaches that reach the handle, then compare two copies of the fast approach. Only the last held position changes. `pullPlan('fast',204)` and `pullPlan('fast',205)` return those inputs for a later browser run. Keep the original 201 mm miss. Compare the distance to the door's resting plane with the distance travelled by the hand. They are different when the grip starts off centre.

## Breaking the amphora and hiding in Antiquities

[R509 and the view from cover](kit/mail/lead-1025-amphora.md) extend [the case repair](#sprint-or-sneak-from-the-locked-case) in the first night. Do not start from inside the room. Lock the case, release the key, lower the tablet and leave the light off. Wait a minute, then walk west past the colossal head and between the cases. Brush the stand with the amphora on it. Do not pick it up. Get to the upright sarcophagus, grip the edge with the left hand, pull and look out while the Listener searches.

Try sneaking just past the pot instead. Then try walking into it and sprinting the length of the aisle to the sarcophagus. A pull that gets you inside after the walk can miss after the sprint. The game tests where the glove ends relative to the resting edge, not how far the glove moved.

### Read the five recorded routes

Use the original observations when available. These local folders are not part of the published game. Run each command separately from the repo root, with one job at a time. The five approach names are positional. The short sprint is not a shortened playthrough: it is the original 201 mm pull.

```sh
prior=out/work/trial405/out/work/guard405-early
walk=out/work/amphora407-slow
quiet=out/work/amphora407-soft
short=out/work/owner407-fast
middle=out/work/owner407-fast204
long=out/work/owner407-fast205
node tools/lib/amphora-live.mjs
node tools/lib/amphora-check.mjs "$prior" "$walk" "$quiet"
node tools/lib/amphora-sight.mjs "$prior" "$walk" "$quiet"
node tools/lib/amphora-faults.mjs "$prior" "$walk" "$quiet"
node tools/lib/amphora-pair.mjs "$prior" "$walk" "$quiet" "$short" "$middle" "$long"
node tools/lib/amphora-replay.mjs "$walk" "$quiet" "$short" "$middle" "$long"
node tools/lib/amphora-window.mjs --opening "$prior" "$walk"
node tools/lib/amphora-layout.mjs "$prior" "$walk"
node tools/lib/amphora-window.mjs "$prior" "$walk" "$quiet"
node tools/lib/amphora-plates.mjs "$prior" "$walk" "$quiet" "$short" "$middle" "$long" read out/work/proof317
```

The first command only checks the controller streams and the observer. The other commands check the bytes requested by the browser, the initial case repair, every recorded controller position, the visit before and after image extraction, and the night decisions. Compare walking and sneaking at matching positions, not matching seconds. The slower crossing takes two body steps to cover one walking step. Check feet separately from eyes: the displayed head follows the preceding position. For the four saved, matched views use the sneaking image one step before the floor match. The final view still pairs even though the final floor position does not. Compare the sprint grips at the same step instead. The one allowed difference is the last left hand position before release. Check the button, the H17 request on the next decision and whether the guard actually gets inside. A hand moving without a squeeze is a separate offline control.

For the two full recordings, keep the normal picture, the identical view without the Listener and the normal picture again. Compare both normal pictures before counting any change. The three sprint hand images are checked against the live eye readings, not treated as three additional sets of decoded scenes. To make the sheets again, change `read` to `write` and give a new folder. Do not use the JPEGs as input to a pixel test.

The window check follows all 1,201 body steps from first hidden to the end of each watch. Only the saved views have pixel counts. Trace the animated model, the opaque room and the hiding mask separately. Compare the full head projection to the bottom edge of the opening and the prompt rectangle. The rectangle is not a mask of the actual letters. A route distance of zero means a shared navigation node, not contact. A few changes outside the head are not proof the player can see a threat.

### Reproduce a missing recording

Use the locked dependencies, game `a0bdaf5e1c4c3d09959a642442c97397a31e004d`, tree `4a6f70cbb41c52139d0683a9ef43a0492699db2c`, and these QA scripts. Use the same Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2 as the control. The compiled package must match `1add07a775eeb3cc7a0de432f3518ac96ea5805d3c8a7f617ecaff184a5c2ea7`. From the lead's exclusive renderer slot, choose an unused direct child of `out/work`. No two launches share a slot. Keep the prior folder if present. For an absent prior, use [the earlier capture instructions](#sprint-or-sneak-from-the-locked-case) and pass `replay:` followed by the new path.

| Slot | Command only for a missing visit |
| --- | --- |
| xrSlow | `node tools/lib/amphora-live.mjs slow out/work/r509-walk` |
| xrSoft | `node tools/lib/amphora-live.mjs soft out/work/r509-quiet` |
| xrFast | `node tools/lib/amphora-live.mjs fast out/work/r509-201` |
| xrFast204 | `node tools/lib/amphora-live.mjs fast204 out/work/r509-204` |
| xrFast205 | `node tools/lib/amphora-live.mjs fast205 out/work/r509-205` |

### Continue to the burst pipe

[R511](kit/mail/lead-1025-amphora.md#leaving-cover-for-the-next-repair) starts with the walking inputs, not a saved pose. The first two commands below work without a browser or recordings. The third reads the boundary in the existing walking visit. All three continuations start at the title, but request only one previously saved view: the last frame of the walk. The remaining saves are new.

```sh
node tools/lib/amphora-after.mjs
node tools/lib/amphora-pipe.mjs
node tools/lib/amphora-return.mjs "$walk"
```

If a continuation is missing, the command is `node tools/lib/amphora-pipe.mjs push out/work/r511-pipe-push` in an exclusive xrSlow slot. For the other two substitute `short` or `open` for both occurrences of `push`. First check for recordings from the three owners. Do not repeat an intact visit. When all are present, supply the three actual directories, in order:

```sh
node tools/lib/amphora-return.mjs "$walk" out/work/record407-pipe-short out/work/record407-pipe-push out/work/record407-pipe-open
```

The short push differs only at the last held position. The open hand differs from the full push only at the grip button. Verify the new fault on the real tablet, the edge, the exit and both eyes before crediting this continuation. After leaving, one second of forward input should stop short of a metre at the mummy case. Check the floor grid, not a distance inferred from the stick setting.

The three recorded approaches from the mummy case to Storage can be verified without drawing with `node tools/lib/amphora-aisle.mjs`. It rebuilds the planner's controller packets from the same nine floor cells and matches the saved plan hashes before testing outcomes. All three guards were caught. Keep these controls; they are not a solution, footage or a request for another attempt. [R513](kit/mail/lead-1025-amphora.md#the-route-to-storage) records the results.

## Getting out of the sarcophagus and holding the Statue in the beam

[Lead 1026](kit/mail/lead-1026-beam.md) separates three questions. Can the guard see the alert and get out? Does a lower viewing slot help? Can the guard buy enough time with the flashlight to get past the Statue? No game settings change. Use the accepted game a0bdaf5e1c4c3d09959a642442c97397a31e004d and its dependencies. The outputs below are local evidence, not files needed to play. Work in the repo root. Each expensive command gets its own timed slot. Read the saved runs before considering a new recording.

### Read the three hand exits

```sh
w=out/work
walk="$w/amphora407-slow"
short="$w/record407-pipe-short"
push="$w/record407-pipe-push"
open="$w/record407-pipe-open"
node tools/lib/amphora-return.mjs "$walk" "$short" "$push" "$open"
node tools/lib/amphora-strip.mjs "$push"
node tools/lib/amphora-grip.mjs "$short" "$push" "$open"
node tools/lib/amphora-exit.mjs "$walk" "$short" "$push" "$open"
node tools/lib/amphora-exit-negatives.mjs "$walk" "$short" "$push" "$open"
node tools/lib/amphora-exit-plates.mjs "$walk" "$short" "$push" "$open" read "$w/proof318"
```

The preceding recipe gives the title-to-cover walk and the three continued visits. If recreating the sheets, substitute `write` and a new empty destination for `read` and the existing destination. Never replace a master or a linked file. Step 17,056 is deliberately in the sheet: the tablet is on, but the alert is still behind the lower edge of the opening. Do not turn a count of green pixels into a reading test. At step 17,245 check the bar against the actual open hand, not a mask painted over the picture. Keep the three attempted advances against the case in the movement check.

### Check the rejected H17 layouts

```sh
node tools/lib/amphora-lip.mjs "$walk" "$push"
node tools/lib/amphora-lip.mjs "$walk" "$push" "$w/owner408-lip" "$w/owner408-liprgb"
```

The first command projects an upper board at every recorded hidden pose. The second also reads the three preserved stereo captures of the lower edge trial. The last two arguments must come from the rejected trial, not from the game or a recreated head pose. The comparison fails on different control packets, rules, head runs, or restoration bytes. Neither layout is selected.

### Reproduce the flashlight test

```sh
node tools/lib/amphora-defend.mjs
node tools/lib/amphora-motion.mjs
. out/work/sources408.sh
node tools/lib/amphora-duel.mjs "$push" "$ward" "$dark" --challenge
node tools/lib/amphora-exit-plates.mjs --defence "$push" "$ward" "$dark" "$w/proof318" read "$w/proof318beam"
```

On the recording machine the private path list verifies both original archives. Elsewhere, instead of sourcing it, set `ward` and `dark` to the complete `hand408-statue-ward.tar.gz` and `sound408-statue-dark.tar.gz` from the [inventory](kit/mail/lead-1026-beam.md#verification-and-recovery) or their complete recording directories. Keep `w` and `push` as above. The small `record408-statue-*` caches omit unselected frames and are not sufficient. The last command requires the three original pictures and their record. Use `write` and a new empty folder only to make a missing sheet. The fourth picture shows one shared instant, then the catch in the beam run.

The first two commands require no recordings. `amphora-poses.json` stores the three fixed controller suffixes from the night builder, compressed by repeated pose. `amphora-defend.mjs` restores the original floats and requires exact packet hashes after the 1,057-packet R511 prefix. `ward` and `dark` differ only at two right-trigger samples, the second after the dark guard is caught. `withdraw` is an existing offline control only. Never add an extra route to replace a loss.

`amphora-beam.mjs` uses the place at the start of each rule decision. `amphora-motion.mjs` independently traces the session at every body step, including what happens to a part-traversed link on a reversal. `amphora-duel.mjs` reads the two compiled-game recordings. It checks inputs, control timing, saved displays, an independent replay, the Statue in and out of the image at the same instant, black and the title. The drawing position is compared before the catch, not against the hand-animated lunge after it. Compare the two Visibility rows by hold, using only actual saved views. Never infer that the Statue was visible because the beam stopped it. The challenge changes copies in memory only.

Only if missing, create a new visit through `node tools/lib/amphora-defend.mjs ward out/work/r514-statue-ward` inside an exclusive `xrWard` slot; use `dark`, `r514-statue-dark` and `xrDark` together for its control. Supply those new directories to the reader. The capture uses `amphora-live.mjs` with the original fixed browser, IWER and renderer. Never compare a new renderer against an old picture as if it were a matched test. Do not use the isolated H17 or navigation experiments as the game.

## The Statue turn, tablet and Listener

[R515, R506 and R510 findings](kit/mail/lead-1027-reversal.md). Run from the root, one command at a time in the recorded job slot. Use the game's dependencies and map data, including the original sight table. The simulation checks do not need the VR recordings. Use the game and controls pinned in the report. A changed hash is a different test.

```sh
node tools/lib/amphora-reversal.mjs
node tools/lib/amphora-balance.mjs --cold --audit-rows
node tools/lib/amphora-follow.mjs game
node tools/lib/amphora-follow.mjs return
node tools/lib/amphora-handoff.mjs game
node tools/lib/amphora-handoff.mjs return
```

The first command rebuilds the two controller tapes from the committed R514 controls. It compares plain and instrumented sessions and tests partial, exact, same-edge and whole returns separately. The QA loader `amphora-variant.mjs` reads `amphora-reversal.fixture.patch` as pinned data in a fresh process. Do not apply the diff to the game. The balance command requires the original balance reports. Without the lossless local `out/work/nav338.br` use the normal `data/dist.u16` and omit `--cold`. Without the two 1,500-row R515b inventories in `out/work/owner408-seeds`, omit `--audit-rows` and report only the 600 live comparisons. The other commands redirect the R89 summary to memory and compare every completed interval with the first step of each lunge. Keep the prior `out/follow.json` intact. The alternative drawing in the handoff test is an endpoint model, not an additional game run.

```sh
w=out/work
node tools/lib/tablet-return-areas.mjs "$w/poses405"
dash="$w/sarcophagus406-dash"
storage="$w/ears357/stereo"
report="$w/ears357.json.gz"
node tools/lib/listener-catch-eyes.mjs "$dash" "$storage" "$report"
node tools/lib/listener-catch-replay.mjs "$dash" --marks
node tools/lib/listener-catch-replay.mjs "$dash"
node tools/lib/listener-catch-clearance.mjs "$dash" "$storage" "$report"
. out/work/sources408.sh
node tools/lib/amphora-turn-plates.mjs "$push" "$ward" "$dark" read "$w/proof319"
```

Use the four original `poses-*.json.gz` files. The tablet test measures intersections of projected bounds, not text visibility. For the two Listener captures preserve the original poses, lenses, saved masks and paired images. The dash reconstruction fills gaps only for analysis. Do not report +24 in Antiquities as a submitted frame. The last command reads the unchanged complete R514 archives and successful R511 push as in [the preceding flow](#reproduce-the-flashlight-test). On another machine provide those three paths instead of the private path list. Use `write` with an empty destination only to replace a missing sheet. The last three rows are a separate no-light control, not a continuation of the first six.

## Fire panel by hand

[R516 results, limitations and evidence](kit/mail/lead-1028-alarm.md). Run at the repo root with this revision's tools, built map data and pinned game files. In fresh clones prepare the walking and sight tables as for the existing controller replay. Use the job limits and one slot at a time. These commands need no browser recordings:

```sh
node tools/lib/alarm-live.mjs
node tools/lib/alarm-replay.mjs
node tools/lib/night-xr-tape.mjs
```

The dry run prints the exact command and browser program hashes for both inputs from `alarm-route.mjs`. Replay tests seed 425 from the title twice per input, checks the desk control separately and samples again on every body step. The last command runs both legacy seed 32 controls without the optional fire observer. An end of input is not a win.

Use the original saved visits if available. For a missing capture only, use a fresh direct child of `out/work` and the matching live `xrHold` or `xrRetake` slot with the real process ID. Run the following inside those slots, never concurrently on one machine. The pinned SwiftShader comparison is not a headset test.

```sh
node tools/lib/alarm-live.mjs hold out/work/alarm-full-hold
node tools/lib/alarm-live.mjs retake out/work/alarm-full-retake
```

For complete folders pass the two paths in that order. The archive reader in `alarm-evidence.mjs` also accepts a gzip-compressed ordinary tar of the direct members, not an uncompressed tar. Preserve the originals. Read the checks separately from making a missing picture set:

```sh
node tools/lib/alarm-check.mjs out/work/alarm-full-hold out/work/alarm-full-retake
node tools/lib/alarm-plates.mjs out/work/alarm-full-hold out/work/alarm-full-retake write out/work/alarm-full-pictures
```

For the original two-machine job the recording hosts checked the complete folders. The lead has the two untouched compressed logs per visit, eleven WebPs and the two exact adjacent `.evidence` receipts. The `--samples` mode in `alarm-samples.mjs` checks these specific bytes, the full manifest, the executable, each response, the observation pair, every rules callback and each in-night display. The output separates original and locally decoded counts. The forty negative controls mutate private copies only.

```sh
w=out/work
node tools/lib/alarm-check.mjs --samples "$w/alarm410-hold" "$w/alarm410-retake"
node tools/lib/alarm-plates.mjs --samples "$w/alarm410-hold" "$w/alarm410-retake" read "$w/proof320"
```

The plates run checks the original RGB with `alarm-pixels.mjs` before cropping. It then checks all three sheets and the record. Use `write` with a new path only for missing outputs. Do not replace an intact reference or report a partial decode as a full local recording. For a changed build compare its independent evidence against the baseline rather than changing the hashes or expected prompts in R516.

## Reset instruction in VR

[R517, the two-button Lobby job](kit/mail/lead-1029-reset.md) compares the old game with the tested merge `780d0aae13bc7d6fe042b05f775e306348791653`. Run from the project root with the map and build inputs prepared, from the records revision containing these checks. It needs the merge object and its unchanged product paths. The pinned package is in `tools/lib/alarm-reset-target.mjs`. Start without a browser:

```sh
node tools/handpart.mjs
node tools/xrpart.mjs
node tools/lib/alarm-reset-live.mjs plan
node tools/lib/alarm-reset-cues.mjs
```

The first two are isolated game and VR controls, including the different fallback timing. The last command replays both routes at the recording cadence and on every body step. It does not launch a browser. The current instructions differ from R516, so do not use the old verifier on the current game or replace any old expected words.

Use the intact R516 and R517 records first. The following Bash commands are for the five pinned sample folders here. Each contains both compressed logs and six lossless stereo images. The exact, full recording-machine evidence line including its final newline sits next to each directory at `DIR.evidence`. The required files and receipt hashes are in `tools/lib/alarm-reset-pins.mjs`. The order matters.

```bash
w=out/work
visits=("$w"/reset411-{old-hold,old-retake,hold,retake,mirror})
node tools/lib/alarm-reset-check.mjs --samples "${visits[@]}"
node tools/lib/alarm-reset-plates.mjs --samples "${visits[@]}" read "$w/proof321"
```

With all five full folders instead, omit `--samples`. Use the full R516 hold and retake recordings from [the previous flow](#fire-panel-by-hand) for the first two paths and the complete R517 hold, retake and mirror for the last three. Full mode decodes every original rather than relying on the producer receipts. The full audit has a different digest because it records what was decoded. For missing sheets only, use `write` instead of `read` and a new output directory. Never overwrite a reference.

For a missing R517 capture only, use its own live renderer slot with the actual wrapper PID, `xrHold`, `xrRetake` or `xrMirror`, respectively. Keep one renderer per machine. Run only the corresponding pair of commands, the first with a fresh direct child of `out/work`. Keep the output of the second command intact. The mirrored control swaps the hands, not the movement sticks. Run prior captures only on the original R516 product and its own flow.

```sh
node tools/lib/alarm-reset-live.mjs record hold out/work/reset-full-hold
node tools/lib/alarm-reset-live.mjs evidence hold out/work/reset-full-hold
node tools/lib/alarm-reset-live.mjs record retake out/work/reset-full-retake
node tools/lib/alarm-reset-live.mjs evidence retake out/work/reset-full-retake
node tools/lib/alarm-reset-live.mjs record mirror out/work/reset-full-mirror
node tools/lib/alarm-reset-live.mjs evidence mirror out/work/reset-full-mirror
```

For separate merge checks run `npm run smoke` and `npm run determinism -- --samples 2` only on a clean isolated checkout with the ignored high-resolution texture inputs and adequate room. Do not treat a successful capture as a physical Quest or human play test.

## Staff room phone by hand

On the real wall phone, squeeze the grip on the receiver, tilt it upward and keep it up until the light turns green. The handset springs back if released. The timer keeps the work already done. After tracking returns with the grip closed, open your hand before squeezing again. Tilt through the saved point to restart the countdown. Carrying the phone to an ear is only the fallback action when the room handset is absent.

### Replaying the phone

[Lead 1030](kit/mail/lead-1030-phone.md) checked seed 44 on the desktop build in Quest emulation. Use the game at `e4151fdda66267d20ca90406c178357555b6011c` or its records-only child with the same product tree. Use the lockfile versions, the same local assets, Chromium 159.0.8154.6 and SwiftShader. Match the package to `tools/lib/phone-target.mjs`. Keep `tools/lib/night-xr-tape.mjs` with the phone tools. Use a separate checkout for older controls.

```sh
node tools/handpart.mjs
node tools/xrpart.mjs
node tools/xrspring.mjs
node tools/lib/phone-live.mjs --new plan
node tools/lib/phone-replay.mjs
```

`tools/lib/phone-route.mjs` drives both sticks, the flashlight, the tablet and the left grip from the title, without reading back positions to steer. The three recordings use a normal release, a controller reporting a squeeze with neither pose, and a disconnected controller. Keep their order. The replay also tries a lit route, the separate ear fallback, a still grip and two tilt speeds. These are not extra browser recordings.

Use intact recordings first. Each sample folder must hold `visit.json.gz`, `observations.json.gz` and the seven WebPs listed in `tools/lib/phone-pins.mjs`. Beside it keep the full decoder line including the newline as `DIR.evidence`. The pictures are side by side, not alternate views of one eye.

```bash
w=out/work
visits=("$w"/phone412-{release,pose,absent,new-release,new-pose,new-absent})
node tools/lib/phone-check.mjs --samples "${visits[@]}"
node tools/lib/phone-plates.mjs --samples "${visits[@]}" read "$w/proof322"
```

The sample audit should give `5c4f8f9f7df4976eb3d1bbc9fed2173846ab0f3670eb185ec8f271765fd4f5af`. `tools/lib/phone-pixels.mjs` checks the red and green indicator in each eye and bounds the changed pixels on the matched samples. All six recordings have matching controller programs in pairs. With six complete directories omit `--samples` on both commands. That decodes all 24 stereo pairs per recording instead of relying on the recording machines for the unsent frames. It produces a different audit record. Use `write` and a fresh directory only when generating missing sheets.

For missing captures only, run a single recording at a time. The lock in `out/work/slot.lock/who.txt` must name the live wrapper PID and the actual job followed by `xrRelease`, `xrPose` or `xrAbsent`, respectively. Use a fresh direct child of `out/work` and preserve the evidence command's exact stdout. These commands show one example, not a request to rerender.

```sh
node tools/lib/phone-live.mjs --new record pose out/work/phone-new-full-pose
node tools/lib/phone-live.mjs --new evidence pose out/work/phone-new-full-pose
```

The original three captures use `780d0aae13bc7d6fe042b05f775e306348791653` game files and the new QA reader and phone tools in an isolated checkout. Leave off `--new` when recording or obtaining evidence there. For that checkout only, use `node tools/lib/phone-replay.mjs --original` and `node tools/lib/phone-check.mjs --samples --original` followed by the first three directories. Keep the old instruction for that check. Do not run the earlier fire-panel audit against changed game files.

### Repair sound requests

Correction to the `fixing` row in [the sound guide](src/game/SOUNDS.md#L46) for hand play: count quarters of work, not wall time. A quiet job sends `fault fixed` instead of `fixing` on its final quarter. The phone gives 15 `fixing` requests for 16 quarters; the Lobby panel gives 19 for 20. The loud Storage valve and Loading dock hoist each give 24 for 24, with both requests on the final quarter. Neither a release nor continuing to hold a fixed job issues a new `fixing` request. These counts come from [session events](src/game/session.js#L80), not a listening test.

## Loading dock hoist by hand

Use the lower, ringed button beside the roller door. Press and hold until the alarm stops. The cap moves under a steady finger. Lifting the finger pauses the six seconds of work, not the alarm. The job is loud: watch the lane before starting. The roller door itself stays down. Check the tablet for any other faults.

### Replaying the hoist

[Lead 1031](kit/mail/lead-1031-hoist.md) used game `941b6284a23ceddfbfe5a76eee5d4e13493eaba3` or its records-only child with identical game files. Use the lockfile versions and the same local assets. Match `tools/lib/hoist-target.mjs`, Chromium 159.0.8154.6, IWER, SwiftShader and a 640 × 640 buffer per eye. The game is muted; these checks read requests to the sound system, not the sound.

```sh
node tools/handpart.mjs
node tools/xrpart.mjs
node tools/xrspring.mjs
node tools/lib/alarm-replay.mjs
node tools/lib/phone-replay.mjs
node tools/lib/hoist-live.mjs plan
node tools/lib/hoist-replay.mjs
```

`tools/lib/hoist-route.mjs` sets the same controller and head positions on each build. Seed 9 has three visits in order: hold at 12 mm, lift for one second midway at 12 mm, hold at 8 mm. Each first tries 5 mm. The hoist replay uses `tools/lib/night-xr-tape.mjs` to try three approaches on seed 10 with the Listener awake. These three are rule and input checks, not captured pictures.

Use the saved visits first. Each contains `visit.json.gz`, `observations.json.gz` and exactly the WebPs selected by `tools/lib/hoist-pins.mjs` in sample mode. The producer's exact evidence line with its newline sits beside each directory as `DIR.evidence`.

```bash
w=out/work
visits=("$w"/hoist413-{hold,lift,shallow,new-hold,new-lift,new-shallow})
node tools/lib/hoist-check.mjs --samples "${visits[@]}"
node tools/lib/hoist-plates.mjs --samples "${visits[@]}" read "$w/proof323"
```

The sample audit gives `791f6ba1a1a78e1400d6adff84513705d338c70ef59ce7eb92b33b062dd17b40`. `tools/lib/hoist-pixels.mjs` checks both eyes and measures how the instruction crosses the target. With all six full directories, omit `--samples` from both commands to decode every draw. The audit differs; use `write` with a fresh destination for missing sheets, never overwrite a prior proof.

Only if a recording is missing, use an isolated checkout and a fresh direct child of `out/work`. The live one-renderer wrapper must own `out/work/slot.lock/who.txt` with its PID and a job number followed by `xrHold`, `xrLift` or `xrShallow`. For example:

```sh
node tools/lib/hoist-live.mjs record shallow out/work/hoist-new-full-shallow --candidate
node tools/lib/hoist-live.mjs evidence shallow out/work/hoist-new-full-shallow --candidate
```

For the old control use the product at `e4151fdda66267d20ca90406c178357555b6011c`, the same hoist tools and QA readers, and no `--candidate`. Run `node tools/lib/hoist-replay.mjs --original` and `node tools/lib/hoist-check.mjs --samples --original` with only the three original folders for the latter. Expect the old 8 mm hold to miss work. Do not use the original wording to judge the current game.

## Security office recorder by hand

If the tablet says “No picture. The camera server is down.”, read the repair line under the camera number. Head back to the Security office. With the tablet down, look at the recorder rack and press the ringed button with your free index finger. Hold it for eight seconds of work. On a keyboard, hold E. Lifting the finger or letting go of E pauses the timer. Press again to finish from the time you saved. The panel turns green when you are done. Raise the tablet to check the picture and switch to the next camera.

### Replaying the recorder

[Lead 1032](kit/mail/lead-1032-recorder.md) used seed 132. These checks refer to game `b0adaf0ec11196af0052a6a0e4bfe8443d33d86a` or an identical game tree. Use the pinned lockfile, game assets and `tools/lib/recorder-target.mjs`. The original game was `941b6284a23ceddfbfe5a76eee5d4e13493eaba3`, pinned by `tools/lib/hoist-target.mjs`. Keep each product in its own checkout and run the same QA tools in both. For the older product, add `--original` to the input and replay commands. No edit to the map or an old recording is needed.

```sh
node tools/handpart.mjs
node tools/xrpart.mjs
node tools/xrspring.mjs
node tools/xrrest.mjs
node tools/lib/recorder-live.mjs plan
node tools/lib/recorder-input.mjs
node tools/lib/recorder-replay.mjs
node tools/lib/hoist-replay.mjs
node tools/lib/phone-replay.mjs
node tools/lib/alarm-replay.mjs
```

`tools/lib/recorder-route.mjs` defines two identical walks except for the left finger in five packets. The left hand lifts for one second in the second visit. `tools/lib/night-xr-tape.mjs` uses the loaded recorder button and lamp. The replay checks controller packets, then expands them to single steps. The input controls are separate walks. Their times need not match the VR route.

Use the saved visits first. Here each directory has the observations and visit as compressed JSON plus the samples listed in `tools/lib/recorder-pins.mjs`. Each corresponding `.evidence` file sits beside its directory. In the original checkout, check both original visits with the first command. In the new checkout, run the last two checks with all four directories in the order shown. Use absolute paths if the visits are in a separate checkout.

```bash
w=out/work
visits=("$w"/recorder414-{hold,lift,new-hold,new-lift})
node tools/lib/recorder-check.mjs --samples --original "${visits[@]:0:2}"
node tools/lib/recorder-check.mjs --samples "${visits[@]}"
node tools/lib/recorder-plates.mjs --samples "${visits[@]}" read "$w/proof324"
```

For a new independent test only, use the same Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader with 640 × 640 per eye. Use the project's `xrHold` or `xrLift` slot, one browser at a time. Run `node tools/lib/recorder-live.mjs record hold out/work/NEW_HOLD --candidate` and then `node tools/lib/recorder-live.mjs evidence hold out/work/NEW_HOLD --candidate`. Repeat for `lift` with a different unused name. Omit `--candidate` on the original product. For complete visits use the checks without `--samples`; for fresh sheets use `write` and a new destination. `tools/lib/recorder-pixels.mjs` checks the old and new instructions, the tell and the displayed tablet separately in each eye. No brightness correction is applied.

These are automated tests of ordinary controls, not tests of a physical headset or recorded audio. The separate always-raised tablet case still needs a check for a fresh camera frame on the first draw after a repair.

## First camera view after an outage

After the recorder repair, Camera 4 should show the Sculpture court as it is now, even if you never lowered the tablet. To see the physical completion light, lower the tablet before pressing. [Lead 1033](kit/mail/lead-1033-feed.md) records the remaining overlap with the camera buttons.

### Checking the timing

Use the new tests from records 356 with the pinned dependencies and built world data. From the root of the tested game, run:

```sh
node tools/lib/recorder-input.mjs
node tools/lib/tablet-outage-night.mjs
node tools/lib/tablet-outage-pace.mjs
node tools/lib/tablet-outage-record.mjs plan 248 again
```

The first command checks input and the ordinary refresh interval. The next two observe the tablet's render requests with numbered tags, not pixels. In a separate checkout of the pre-feed game `b0adaf0ec11196af0052a6a0e4bfe8443d33d86a`, bring over the same tests only. Use `--before-feed` on recorder-input and `--measure` on the night and pace tests to retain failing observations. The older `--original` option on recorder-input is reserved for the game before the recorder instruction changed.

### Checking the eyes

Use the archived visits first. In this workspace the following commands read the paired recordings and compare the decoded pictures without running a browser:

```sh
w=out/work
pair="$w/owner415-stereo"
node tools/lib/tablet-outage-record.mjs read "$pair/old"
node tools/lib/tablet-outage-record.mjs read "$pair/new"
node tools/lib/tablet-outage-eyes.mjs "$pair/old" "$pair/new"
node tools/lib/tablet-outage-plates.mjs "$pair/old" "$pair/new" read "$w/proof325"
```

To record independent evidence in a clean workspace, use the game's live `xrFeed` slot with just one renderer, Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader. Check out each pinned game separately, adding the same QA-only scripts as needed. In the old checkout run `node tools/lib/tablet-outage-record.mjs record out/work/OLD_FEED b0adaf0ec11196af0052a6a0e4bfe8443d33d86a 248 again`. In the updated checkout use `node tools/lib/tablet-outage-record.mjs record out/work/NEW_FEED f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1 248 again`. Each output folder must be new. Use those folders as the old and new arguments to the eyes and plates checks. For new pictures change the plates operation to `write` and supply a new folder.

The route leaves Camera 4 up. The recorder fails while the Statue is in the Sculpture court. The camera does not update while the message covers it. The guard returns and presses the button. After the first clear view is saved, two diagnostic draws use the same game step and no new input. The first view must already match both draws on the updated game. On the original game only, the old view must still differ. The two diagnostic draws themselves must always agree. Do not use this part of the visit to infer the natural frame cadence.

## Workshop reset and dial

R529 and R530, [test record](kit/mail/lead-1034-climate.md). This is a controller route through a live night, not a jump to the Workshop. Start at the title on seed 83, sound off, Quest tier. Raise the tablet, select Camera 4 and wait for haze. Lower it. Take the left stick past the mammoth, press Reset with the free index finger, lift it and take the dial. Squeeze and release twice without a turn. Turn on a third grip, let go, raise the tablet and switch to Camera 5. Do not replace the controller work with a use key or force the alarm to end.

### Repeat without a browser

On the tested game `5570f10d6836769bd7c989a2483bce42280c70b8` with these QA files installed, or on its records commit, run:

```sh
node tools/lib/climate-live.mjs plan
node tools/lib/climate-replay.mjs
node tools/lib/wrist-controls.mjs after J3
```

The replay checks the default and exchanged flashlight hands with both grouped samples and one sample per body step. It checks the work, not just the prompt. In particular, the second stationary grip must not buy another quarter second. The separate historical control uses seed 127. Do not compare that clock to seed 83.

### Check saved pictures

Use the archived visits first. In the original game `f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1`, with just the seven QA files from these records, run `node tools/lib/climate-replay.mjs --original` and `node tools/lib/climate-check.mjs --original /absolute/path/to/baseline/visit.json.gz`. The old instruction must persist there. In the current records checkout:

```sh
w=out/work
before="$w/climate416-baseline/visit.json.gz"
left="$w/trial416/out/work/climate416-default/visit.json.gz"
right="$w/climate416-swap/visit.json.gz"
node tools/lib/climate-check.mjs "$left" "$right"
node tools/lib/climate-frames.mjs "$before" "$left" "$right"
node tools/lib/climate-plates.mjs "$before" "$left" "$right" read "$w/proof326"
```

The six `tools/lib/climate-*.mjs` files and `tools/lib/night-xr-tape.mjs` are QA only. The check compiles the pinned game in memory and checks every recorded browser request against its bytes. It replays inputs and tests deliberate errors in copies. The frame check separately decodes the lossless images, repeats the GL readout, compares the old and new instruction areas and compares the first returning Camera 4 draw to a diagnostic redraw at the same step, before the tablet finishes rising. No brightness change. Use `write` with a new directory instead of `read` to make new presentation copies.

The frame check also measures which pixels inside the status light differ between the old and new versions. It identifies green pixels in the caption-free completion frame, then checks the head and both view transforms before using their locations on the earlier red panel. A different pose invalidates this comparison. The result is not a percentage of the light hidden by the text.

### Record only if evidence is missing

In separate clean checkouts of the two games with the same QA scripts, prepare a JSON package pin from the appropriate named export of `tools/lib/climate-check.mjs`: `previous` in the old checkout or `target` in the current one. Use the matching managed renderer slot (`xrBaseline`, `xrDefault`, `xrSwap`), one at a time, with Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2. Use an unused directory directly inside `out/work`. Run `node tools/lib/climate-live.mjs record baseline out/work/new-baseline PACKAGE_JSON` in the old checkout. Use mode `default`, then `swap`, each with a separate new directory and the current pin, in the new checkout. Pass the resulting three `visit.json.gz` paths in that order. Different controller cadence, renderer or game build is a different test.

## The window in Paintings

R531–532. [Measurements, controller paths and limits](kit/mail/lead-1035-window.md). Drive seed 38 from the title using the sticks. Select Camera 6, wait for the natural window alarm and lower the tablet. Keep both the caught sprint and the walking repair. In the walk, pull the east leaf, open the grip, look up and level, take the latch twice without a turn, then turn with the wrist and check the tablet. No moved player, forced state, hidden threat or direct call to complete a repair.

Run `node tools/lib/casement-live.mjs plan` to check the four programs. For the scripted controls run `node tools/lib/casement-replay.mjs` and `node tools/lib/wrist-controls.mjs after J8` on the corrected game. These are not browser recordings. Do not treat the separate seed 61 control as the route on 38.

### Check the four visits

Use separate, clean trees for 5570f10d6836769bd7c989a2483bce42280c70b8 and c61be2803b33afff7da183d275ba736f3f374616. Install only the six `tools/lib/casement-*.mjs` files and `tools/lib/night-xr-tape.mjs` from records 358 in each, with matching dependencies and required generated navigation data. The compiled check requires the exact source tree, including the older guide under src. Do not change the production checkout to satisfy it. The guide was updated separately after the tested game. Use absolute paths to the saved files, with W set to the archive root (the lead checkout's out/work):

```sh
base="$W/casement417-baseline/visit.json.gz"
left="$W/trial417/out/work/casement417-default/visit.json.gz"
right="$W/casement417-swap/visit.json.gz"
dash="$W/casement417-dash/visit.json.gz"
# Earlier game, old words
node tools/lib/casement-replay.mjs --original
node tools/lib/casement-check.mjs --original "$base" "$dash"
# New game, in its own checkout
node tools/lib/casement-check.mjs "$left" "$right"
node tools/lib/casement-frames.mjs "$base" "$left" "$right" "$dash"
node tools/lib/casement-plates.mjs "$base" "$left" "$right" "$dash" read "$W/proof327"
```

Each checker compiles the specified game in memory and checks recorded responses against it. The frame reader separately checks both eyes, stable comparisons and the held tablet redraws. Use `write` and a new directory in place of `read` and the proof path to reconstruct the four JPGs. The 2× details use the original pixels.

### Record only missing evidence

Use Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2 with the managed slot, one browser at a time. In the earlier tree export the JSON value of `previous` from `tools/lib/casement-check.mjs`; in the new tree use `target`. In each run `node tools/lib/casement-live.mjs record MODE NEW_DIR PACKAGE_JSON` with an unused direct child of out/work and the corresponding JSON file. Modes `baseline` and `dash` use the old package; `default` and `swap` use the new one. Retain the serialized visit, its complete output and its hashes before replay. Never pass the sprint off as a new browser capture. Do not rerun existing footage just to change the renderer.

## PA cupboard and the life of a setting

R534 and R535. [Reproduction and limits](kit/mail/lead-1036-grip.md). These checks distinguish a button still being pressed from a hand actually holding the part. They also distinguish another night from another page load. Do not call either a headset test.

Use clean, separate checkouts of c61be2803b33afff7da183d275ba736f3f374616 (before) and 1627d50ad687c403fc32c94c283d03b860a97338 (after). Use the dependency lock, generated navigation data and Play assets from the same build. Add just the three lead tools `tools/lib/pa-slip-live.mjs`, `tools/lib/visit-settings.mjs` and `tools/lib/pa-tab-stills.mjs` from records 359 in both. For the Node comparisons, also place the candidate's `tools/xrtab.mjs` and `tools/xrgrip.mjs` in the older checkout. Never change the production checkout for this. The earlier guide in the pinned source is significant. Keep a managed `out/work/slot.lock` while recording. Run one browser at a time. W below is the absolute path of an independent evidence directory. Inspect the saved recordings first and make new ones only if missing or the source has changed.

### No browser

Run `node tools/xrgrip.mjs --original --out "$W/before.json"` in the earlier tree. An original pass demonstrates the bad grip. Run `node tools/xrgrip.mjs --same "$W/before.json" --out "$W/after.json"` in the changed tree. The thirteen unchanged comparisons include the bad off-axis plug: they are not thirteen accepted behaviours. See R536. Run `node tools/xrtab.mjs` in each tree. Expect 27 failed assertions before and none after. Also run `node tools/lib/xr-edge-settings.mjs --require-truthful-save` in the new tree.

### Controller checks

Use Chromium 159.0.8154.6, IWER 2.9.2 and stereo output. Set REV to the corresponding full game ID above. Specify the hand that does the work, not the one holding the light. Give the program a new output path directly under out/work. Never re-use an output path. The runner compiles the game in memory, checks what was served and records the poses from the game. For example, for the new left-hand visit:

```sh
REV=1627d50ad687c403fc32c94c283d03b860a97338
node tools/lib/pa-slip-live.mjs "$REV" "$(git rev-parse "$REV^{tree}")" fixed left out/work/slip418-fixed-left
```

Use `fixed right` on the same build. Use `old left` and `old right` in the earlier checkout with its own REV. The plan mode stops after verifying the approach. Do not change the player position to shorten it. Compare the two motion records up to `miss4`: the exact body and hand inputs match for the same hand. A still-squeezed return must not take the door. After a fresh grip, the first hold and the halfway hold must leave work unchanged. A straight pull finishes the turn-and-pull job; it does not cover the separate off-axis case.

### Page lifetime

Build with `npm run build` and `node tools/lib/private-preview.mjs` only in disposable, isolated trees with fresh output directories. Do not run the packager on the working preview or on archived directories. Set REV to that checkout's full game ID. In the older package run `node tools/lib/visit-settings.mjs old out/work/play-preview "$REV" out/work/visit418-old`. In the changed checkout:

```sh
node tools/lib/visit-settings.mjs test out/work/play-preview "$REV" out/work/visit418-test
node tools/lib/visit-settings.mjs saved dist "$REV" out/work/visit418-saved
node tools/lib/visit-settings.mjs retry dist "$REV" out/work/visit418-retry
```

The first two package runs shorten the first night only. Leave the second night at normal length. Compare the board text, both views and actual selected hand on entry, after the change, during Night 2 and on reload. Only retry mode refuses a write. The initial flat page reports the default before Enter VR. Compare the reloaded values after session entry, when `settings.begin()` has run.

### Reassemble the pictures

Use the real paths to the earlier and later visit directories. Preserve the PA record.json.gz, the settings report.json, their images and the composition manifest. The image test reads the Settings canvas, not a typeset imitation. The following runs without a browser; only use write mode in a new destination.

```sh
node tools/lib/pa-tab-stills.mjs check 1627d50ad687c403fc32c94c283d03b860a97338 "$OLD_LEFT" "$LEFT" "$RIGHT" "$OLD_TAB" "$TAB" out/work/proof328
```

## PA plug slip and straight pull

R536 and R537. [Player view, timing and recording identifiers](kit/mail/lead-1037-plug.md). Compare the earlier game 1627d50ad687c403fc32c94c283d03b860a97338, which already has the door correction, against 351966c327fef760e57dac79214752362a14ee46. Do not use the earlier door defect as the plug control. These are different parts of the same job.

Use two isolated checkouts with their matching lockfile dependencies, generated navigation data and Play files. Add just the three `tools/lib/plug-slip-*.mjs` from records 360 to each. In the earlier checkout also use the candidate's `tools/handpart.mjs` and `tools/xrgrip.mjs`, not its game code. Keep an ordinary managed job slot in the working checkout, including `out/work/slot.lock/who.txt` for recordings and picture checks. Run only one browser at a time. Never replace existing evidence. Start with the recordings if present.

### Rules and words

W is an absolute, new evidence directory. Before: `node tools/xrgrip.mjs --parent --out "$W/before.json"` (104 checks; this expects the bad plug). Run `node tools/handpart.mjs` in that same disposable checkout; expect exit 1 with 26 failed checks out of 287. Save that report separately. In the new checkout:

```sh
node tools/xrgrip.mjs --same "$W/before.json" --out "$W/after.json"
node tools/handpart.mjs
node tools/xrtab.mjs
node tools/lib/xr-edge-settings.mjs --require-truthful-save
node tools/xrlatch.mjs
node tools/xrdial.mjs
node tools/xrpart.mjs
node tools/xrspring.mjs
node tools/xrrest.mjs
```

The first two now report 148 and 287 passes respectively. Do not use `--original`: that expects both the door and the plug to misbehave. Compare the 24 unaffected histories step by step, not just the end of the repair.

### Record from the title only when needed

Run the following in each checkout with the matching values. In the old checkout set `REV=1627d50ad687c403fc32c94c283d03b860a97338` and `MODE=old`. In the candidate set `REV=351966c327fef760e57dac79214752362a14ee46` and `MODE=fixed`. The packager compares the game's tracked files with REV and compiles in memory. Use Chromium 159.0.8154.6 and the same emulator and renderer on both sides. The hand argument is the working glove, not the light hand.

```sh
TREE=$(git rev-parse "$REV^{tree}")
for case in below side axial; do
  hand=left
  if test "$case" = side; then hand=right; fi
  node tools/lib/plug-slip-live.mjs "$REV" "$TREE" "$MODE" "$hand" "$case" "out/work/plug419-$MODE-$case" || exit 1
done
```

Match seed 54, title start, 2,664 flat movement steps, the transition into emulation, the cupboard swing, the two slip paths and the straight overrun. The left slip precedes any plug work. The right slip follows 60 mm of valid pulling. Do not clip the requested 270 mm straight pull to the 120 mm endpoint. Check the visual state and the rules timeline separately. At `p-proper4` the pose has been read and only 1.75 s credited. The rule at that count consumes the last held input before release. Require exactly one fixed event, then an empty prompt and no PA effect.

### Compare the saved pairs

Use real paths, not symbolic links. OLD and NEW are directory name prefixes, not the directories themselves. Supply the paths used for the two recordings. For the original lead layout:

```sh
OLD=out/work/plug419-old
NEW=out/work/trial419/out/work/plug419-fixed
GAME=351966c327fef760e57dac79214752362a14ee46
node tools/lib/plug-slip-stills.mjs pairs "$GAME" "$OLD" "$NEW" out/work/proof329
node tools/lib/plug-slip-stills.mjs check "$GAME" "$OLD" "$NEW" out/work/proof329
```

For a new destination only, run `write` between `pairs` and `check`. All three commands are offline. Keep each recording, its JPEGs and the composition manifest together. The historical left recording is checked by exact archive digest plus a full rules replay, not by accepting an arbitrary file without a success flag. The [Storage observations](kit/mail/lead-1037-plug.md#storage-valve) are independent of these six runs.

## Storage escape after the pipe repair

R539–541. [What happened and what the two eyes saw](kit/mail/lead-1038-storage.md). This is a regression test, not a change to the game. The two pace choices are paired within each night. The two nights have different starts and must not be treated as a single pursuit.

Use the game at `351966c327fef760e57dac79214752362a14ee46`, tree `d7c5733a93896f4e1a4e22f95bde148f14ea9ed2`, with the seven `tools/lib/storage-cover-*.mjs` files from records 361. Use its locked packages, generated navigation data and tracked Play assets. The packager checks for game changes, labels the executable with the game revision and builds in memory. Use Chromium 159.0.8154.6 with the same SwiftShader and emulator for the whole set. These draws are not Quest performance measurements.

### Replay the evidence first

From the repository root, use a single managed job slot. Set these four directories to the existing recordings. Supply a new JSON destination directly in `out/work` for the result. Do not overwrite the existing report. With the original paths:

```sh
D=out/work
L1=$D/cover420-lamp-full
L2=$D/cover420-lamp-sneak
E1=$D/cover420-listener-run
E2=$D/cover420-listener-sneak
A=$D/recheck-storage.json
node tools/lib/storage-cover-check.mjs "$A" "$L1" "$L2" "$E1" "$E2" &&
node tools/lib/storage-cover-stills.mjs check "$A" "$D/proof330" "$L1" "$L2" "$E1" "$E2"
```

These checks use no browser. The original four archives produce report SHA-256 `940346eb2865ec1cffc669c7f86a2183affe7be799660845401ee3661a36074f`. The image check rebuilds the four sheets in memory and compares them with the existing JPEGs and index. If the sheets are missing, use `write` once with a new directory in place of `check` and its destination, then `check` that directory. The abandoned early run called `cover420-lamp-run` stops with a queued entry. It cannot substitute for `cover420-lamp-full`.

### Record only missing visits

For a clean reproduction choose unused real paths directly under `out/work`, not links. Run the planning command and only the missing visits, in order, one at a time, under the project's limits with `out/work/slot.lock/who.txt` present. Allow space for each folder and the report. Never recreate an intact visit to make a prettier outcome.

```sh
node tools/lib/storage-cover-plan.mjs
node tools/lib/storage-cover-live.mjs lamp run "$L1"
node tools/lib/storage-cover-live.mjs lamp sneak "$L2"
node tools/lib/storage-cover-live.mjs listener run "$E1"
node tools/lib/storage-cover-live.mjs listener sneak "$E2"
```

Use the same order for the comparison. Fresh transport files need not have the original compressed bytes. Require the game manifest `17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567`, the game code, request hashes, common input histories, rules replays, eye controls and catch or cover outcomes, not just similar pictures.

### Controls and expected results

Start at the title in the compiled game, sound off, Quest graphics. Feed ordinary flat movement commands to the wheel and enter emulated VR there. Keep the pause after lowering the tablet at 24 s on seed 2 and 66 s on seed 666. Keep the half-turn release, the still grip after retaking the wheel, the light switch-off and the smooth turn to face east. Do not set player or creature positions, skip the repair or force a chase.

The intended stick path is 10.4 m east, 1.8 m south and 1.6 m east. Click the left stick once at full tilt for the run or use half tilt without clicking for the sneak. A catch can interrupt a leg. If the guard arrives, turn north and squeeze the left grip among the sheeted figures. The pulse precedes acceptance by the rules. Wait for actual entry, the hidden state and the end of the fade. On the quiet Listener run keep the grip closed, hold at the exit for four seconds, release, then squeeze again to leave.

Expect two opposite pairs: the Lamplighter catches the sneak but loses the sprint; the Listener catches the sprint but loses the sneak. Check that the Listener is behind the head at contact, that the prompt fits before contact, and that the head appears in both eyes by lunge sample 10. The rack sightline experiment runs only in a separate Node simulation. No output of that experiment is substituted for browser footage.

## Looking back during the Storage chase

R542–545. The [test report](kit/mail/lead-1039-turn.md) distinguishes a change in where you look from a different escape route. The [VR guide](src/xr/HOW-TO-PLAY-IN-VR.md#L42) explains how to steer without losing the run. Only the guide, test tools and evidence changed. No rule or control was added to make either outcome happen.

### Replay inputs

For an exact comparison start from game `351966c327fef760e57dac79214752362a14ee46`, tree `d7c5733a93896f4e1a4e22f95bde148f14ea9ed2`, in a separate build checkout with locked packages and generated navigation. Take the `tools/lib/storage-*.mjs` QA files from records 362. The packager compares the full product tree including the guide. On a later checkout, use the earlier product in that isolated copy rather than weakening the check or changing a shared file. Keep Chromium 159.0.8154.6, SwiftShader, Quest graphics and stereo emulation for the matched set. These are game steps at 60 Hz and rules updates at 4 Hz, not measured headset frames per second.

Reuse the existing [forward sprint and quiet escape](FLOWS.md#storage-escape-after-the-pipe-repair). The following commands assume the original visit directories. Choose unused report names and run one job at a time with the project disk and time guards. Reports and originals never overwrite.

```sh
D=out/work
A=$D/cover420-listener-run
B=$D/cover420-listener-sneak
C=$D/cover421-glance
E=$D/cover421-retry
T=$D/compare-turn.json
R=$D/compare-rack.json
P=$D/compare-escape.json
node tools/lib/storage-turn-guidance.mjs &&
node tools/lib/storage-turn-check.mjs "$T" "$A" "$B" "$C" &&
node tools/lib/storage-turn-rack.mjs "$R" "$T" "$C" &&
node tools/lib/storage-paced-check.mjs "$P" "$T" "$C" "$E" &&
node tools/lib/storage-turn-stills.mjs check "$P" "$D/proof331" "$C" "$E"
```

Use the original reports for the original recordings only. The SHA-256 values for T, R and P are `f4965609811a426dab185e25a4333b6c8bcff15db5e0889eb300e9f123ad1e96`, `416b5241e2b3fa53322e68b3ad70a96ec5ddc5b5f249b1f682bc608fd637e740` and `4821cb2c8a10d5ad175271f40e488c55ac7af030f27009e203d7af6fed966d0d`. If stills are missing, use `write` with an unused folder, then `check` with the same folder. These steps need no new browser session. A clean clone does not contain the local visit archives. If the two new visits are missing, use the prior instructions for A and B, then run only the missing commands with new C and E directories directly under `out/work`, in separate managed slots:

```sh
node tools/lib/storage-cover-live.mjs listener look "$C"
node tools/lib/storage-cover-live.mjs listener ease "$E"
```

Use the real browser and the same pack manifest `17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567`. Do not reuse a partial visit or require a newly compressed archive to match an earlier transport hash. Recheck the assets, input prefixes, poses, rules and visible changes instead.

### Expectations

- Both recordings start at the title on seed 666. The guard reaches the broken pipe under normal movement and takes the wheel in emulated VR. The fix ends at 125.75 s. Keep the flashlight off after the repair and the tablet down. The recordings agree through the fix, not through departure.
- In C, repeat the forward sprint from step 7699. Use the same full stick tilt with one click. Turn the head left in 10° increments every six body steps to 150° and countersteer around both corners. Check both eyes with and without the actor at the same instant. Separately suppress and restore only the prompt at the three recorded pre-contact moments when it is shown. Do not count a projection behind the rack as visible or a displayed instruction as an accepted grip. Expect contact at 7906 like the forward sprint.
- In E, leave earlier, at 7624. Walk for 160 steps, ease to a 0.65 tilt for 508, look right by 150° and face forward again. Do not click. Check the walking sound carried through the first sneak step, the two detections during travel and the switch from hunting to searching to patrol. Reach the figures, squeeze the left grip, wait until actually hidden, hold it closed at the exit for 12 s, release, and squeeze again. Check the first clear view outside. This short route is not a dawn test.
- Keep the separate measurement at the existing H4 grip. Do not move it to the fourth figure to reproduce the test. The proposed fold changed reach, not the grip threshold. No physical arm span, headset comfort or live-host result follows from these emulated inputs.

## Taking the cloth in Storage

R546–549. [Play and evidence](kit/mail/lead-1040-seam.md). The reach did not move: the new geometry comes to the same point. On an open night go north to the pale fold between the figures. With the flashlight in the other hand, close the free grip once at the upright edge. In flat play press E. Wait for the transition to finish. Holding through the transition should not bring you back out. Release, then squeeze the inside edge or press E again to leave. A boarded entrance must leave you outside with the warning. The test fixtures use first nights with different seeds, not a switch that opens a blocked hiding place.

### Checks without a browser

The room and its index are a pair. Use game `c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651`, tree `a144035236a794623077fb1ce7fc8e633657109e` with the QA tools from records 363. Keep the old commit `45adddf105b1fa1a037d0211114463d0f7a7c04b` in the local object database. Install locked packages and generate navigation as in the README. The following commands run from the game root in separate guarded slots. Use new output names. The geometry test reads the exported model against the old Git objects, not an image or the Blender recipe.

```sh
node pipeline/rooms.mjs --check
node tools/ownthings.mjs
node tools/lib/storage-seam-geometry.mjs out/work/measure-fold.json
node tools/lib/storage-seam-geometry.mjs boards out/work/check-planks.json
node tools/lib/storage-seam-grips.mjs
node tools/lib/storage-seam-keys.mjs
node tools/lib/first-fault-pace.mjs 666 --response
```

The board report describes intersections; it is **not** a demand for zero contacts. Expect the visual problem at the middle slat. The hand probe uses isolated real modules with artificial hand positions and both definitions of the marker. The keyboard walker uses normal rules and a planned path to the wheel. The final command is a separate straight-from-start probe: 22 routes, then 20 responses to the first request for Listener music on the walking route. It adds no sound, camera controls or state to the game. A signal in the session does not prove a person can hear it. It does not attempt the wheel repair.

### Matched recordings

Use separate checkouts for the old and paired builds. Keep Chromium 159.0.8154.6, SwiftShader, the pinned IWER driver and the same browser size. Run only one heavy job on each machine. The recording tools require the active job lock in the checkout at `out/work/slot.lock/who.txt`. Use the project slot owner, not a made-up lock. Untracked QA modules can be run from a separate checkout by absolute path. Keep the eight JSON fixtures in `tools/lib`. Pin the paired build summary in this checkout as follows, with a new name:

```sh
node --input-type=module -e '
  import {compile} from "./tools/lib/stride-live.mjs";
  import {writeFileSync} from "node:fs";
  const {summary}=await compile("c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651","a144035236a794623077fb1ce7fc8e633657109e");
  writeFileSync("out/work/seam-build.json",JSON.stringify(summary)+"\n",{flag:"wx"});
'
```

Require manifest `a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c`. The controls are the six approaches on the old build and the [signed sprint and walk](FLOWS.md#looking-back-during-the-storage-chase). Keep them. Fresh direct recordings, only if missing, use `node tools/lib/storage-seam-live.mjs original out/work/approach left:2 keys:2 right:2 left:1 right:1 keys:1` on the old checkout. On the paired checkout substitute the path to the summary JSON for `original`. A batch may be split into separate new folders; do not repeat a finished visit. The original chase records are pinned in `storage-seam-plan.mjs`. A different compressed recording is not that evidence. Local archives are deliberately not in Git.

For the commands here, set OLD to the absolute path to the old checkout's `out/work`. Use the two named prior chase folders there. In this example the six originals are under `$OLD/approach` and the six new ones under `out/work/approach`. The measured run kept the first two originals under `old422a`, the other four under `old422b`, and all six paired ones under `direct`. Point the arguments at the retained records rather than moving them. Run each command once in its own slot, in order. Skip both replay commands if the corresponding records already exist.

```sh
D=out/work
V=$D/seam-build.json
A=$OLD/approach
B=$D/approach
S=$OLD/cover421-glance
E=$OLD/cover421-retry
node tools/lib/storage-seam-check.mjs live "$V" "$D/new-live.json" \
  "$A/left2" "$B/left2" "$A/keys2" "$B/keys2" "$A/right2" "$B/right2" \
  "$A/left1" "$B/left1" "$A/right1" "$B/right1" "$A/keys1" "$B/keys1"
node tools/lib/storage-seam-replay.mjs "$V" "$S" "$D/new-run"
node tools/lib/storage-seam-replay.mjs "$V" "$E" "$D/new-ease"
node tools/lib/storage-seam-check.mjs chase "$V" "$D/new-chase.json" "$S" "$D/new-run" "$E" "$D/new-ease"
node tools/lib/storage-seam-geometry.mjs aperture "$D/new-rays.json" "$E" "$D/new-ease"
node tools/lib/storage-seam-stills.mjs write "$D/new-plates" "$D/new-live.json" "$A" "$B" "$D/new-chase.json" "$D/new-ease"
node tools/lib/storage-seam-stills.mjs check "$D/new-plates" "$D/new-live.json" "$A" "$B" "$D/new-chase.json" "$D/new-ease"
```

The chase check compares actual visitor commands, events, requested resources and unmasked/masked/unmasked pictures. The aperture report projects the previously visible pixels onto the new triangles and measures which pixels survive. It distinguishes blocking part of the body from losing the head region, not whether someone playing on a physical headset would spot the enemy. Five Film samples in both orders and on a new page check reproducibility, not an updated trailer or headset performance.

For [the separate room-light check](kit/mail/lead-1040-seam.md#looking-out-in-the-dark), use the complete `keys2/hidden.webp` in each set of approaches. Check step 1126, 18.75 s, H4, torch off and a level 1.62 m eye before comparing. Convert losslessly to PNG in memory and pass each to `roomShare` in [play-lib](tools/play-lib.mjs#L263). Compare `withTheGrainAveragedAway.withoutTheBarsAndTheWords`. For a breakdown by thirds, sum the same mask separately for rows 0–239, 240–479 and 480–719 after applying the filter to the entire image. Do not crop first or use the captioned JPEGs. A drop ending under twice the bar needs a separate ruling, not a change in the bar.

## The first pipe alarm

R550–552. [Start a night](README.md#start-a-night-on-your-computer) and [try both routes](README.md#try-the-same-first-alarm-twice). The [record of the five visits](kit/mail/lead-1041-pipe.md) distinguishes keyboard play with Quest graphics from headset input. The controls are at 60 body steps per second. The rules sample every 15 steps. A difference of one input step can put a press on the other side of a rules update.

Use the product files at `c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651` (tree `a144035236a794623077fb1ce7fc8e633657109e`) with the QA tools in records 364. The compiler checks the working product against that Git object. Use a separate checkout if the game has since moved on. Install locked packages and regenerate the navigation table for the local checks as in the README. The browser itself does not need the distance table. Run each command separately, inside the project's job and space limits, from the game root.

### Replay without a browser

```sh
node tools/lib/first-fault-keys-plan.mjs --check
node tools/lib/first-alarm-audio.mjs
node tools/lib/pipe-window-replay.mjs alarm quiet flee late return
node tools/lib/pipe-window-steps.mjs
node tools/lib/pipe-window-steps.mjs --edge
```

The first command replays the walker's recorded decisions without replanning. The second is a separate, uninterrupted walking control with a silent call recorder. It does not use the mouse turns in the other tests. The third runs the production keyboard parser against the browser plans. The fourth changes only E at the tree or adds a step after the repair. The last tries each delay from zero to one second in single body steps. Do not infer a headset reaction time from those results.

### Record only missing visits

Match Chromium 159.0.8154.6, SwiftShader and the locked build manifest `a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c`. The QA tool refuses a different game, renderer family or existing destination. Use a new prefix immediately inside `out/work`. Launch at most one browser at a time under the existing slot owner. Do not change lights, place creatures or jump the player to a mark. The command for each plan is shown separately so intact captures can be skipped.

```sh
P=out/work/pipe-new
node tools/lib/pipe-window-live.mjs alarm "$P-alarm"
node tools/lib/pipe-window-live.mjs quiet "$P-quiet"
node tools/lib/pipe-window-live.mjs flee "$P-flee"
node tools/lib/pipe-window-live.mjs late "$P-late"
node tools/lib/pipe-window-live.mjs return "$P-return"
```

### Read saved visits

Set P to the actual prefix. On the lead machine it is `out/work/pipe423`. These commands do not launch a new browser. The two stills commands write once to a new directory, then check every file there.

```sh
P=out/work/pipe423
node tools/lib/pipe-window-read.mjs alarm "$P-alarm" quiet "$P-quiet" flee "$P-flee" late "$P-late" return "$P-return"
node tools/lib/pipe-window-check.mjs "$P" --return
node tools/lib/pipe-window-sight.mjs "$P-quiet"
node tools/lib/pipe-window-voices.mjs "$P" --return
node tools/lib/pipe-window-stills.mjs "$P" write out/work/pipe-new-plates
node tools/lib/pipe-window-stills.mjs "$P" read out/work/pipe-new-plates
```

The check compares inputs, poses, events, requests, prompts and display samples. The fifth visit must replay the escape from the title before leaving cover. The sight test traces the saved camera rays against opaque pieces of the Great Hall. It does not brighten an image or treat a draw call as a visible creature. The last audio check compares the actual source starts to a silent, evenly paced replay using the recorded buffer lengths. Capture timing and audio counters may change between machines. Neither the silent control nor the muted browser measures audibility.

## The hollow tree with controllers

R553–555. See the [playing instructions](README.md#try-the-hollow-tree-with-controllers), the [headset walk](src/xr/FIRST-WALK-IN-VR.md#L26) and the [record of the chase](kit/mail/lead-1042-tree.md). These checks use a local game. They do not measure a physical headset or the version served by a live address.

### Match the game and the tests

Use the tests from records 365 and the product from `c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651` (tree `a144035236a794623077fb1ce7fc8e633657109e`). The compiler checks every tracked source file, including the VR guide. Records 365 already include the new instructions via `5e6480f178f2bef71461def082afe1aabd910008`. For historical comparisons only, use a fresh, disposable checkout of records 365 with that **one document** restored from the test pin before installing the locked packages. Do not change it back in an active checkout.

```sh
# In the separate checkout only. Check the single difference before restoring.
GAME=c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651
git diff --name-only "$GAME" HEAD -- src config data public index.html package.json package-lock.json vite.config.js
# Expected: src/xr/FIRST-WALK-IN-VR.md and nothing else.
git restore --source="$GAME" --worktree -- src/xr/FIRST-WALK-IN-VR.md
git diff --exit-code "$GAME" -- src config data public index.html package.json package-lock.json vite.config.js
npm ci
```

No all-pairs distance table is needed. Use the renderer from the recording (Chromium 159.0.8154.6, SwiftShader) and IWER 2.9.2. The compiled manifest is `a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c`. A different renderer is a separate test. Run one job at a time inside the space and time limits.

### Check the controls without a browser

```sh
node tools/lib/tree-xr-replay.mjs both 2535 2536
node tools/lib/tree-xr-guards.mjs
```

The first command runs the two adjacent finishes for both hands. The second runs the regular route and eight changes per hand through the game’s input reader. It tests the empty-hand trigger, a grip taken too early, no movement, movement the wrong way, a short slide, never letting go, the exit trigger and a short exit. Do not turn these into eighteen browser visits. The hands are specified in tracking space. Nothing sets the player’s world position after the ordinary night start.

### Record only missing controller visits

Use a fresh prefix inside `out/work`, the existing exclusive slot (`xrTree` followed by a distinct job name) and a separate command for each missing visit. The recorder requires the local owner PID in the live slot. Retain the visit, observation and original WebP files together. Do not run over a saved visit. Here left and right name the free hand, not the eye. Each visit records both eyes.

```sh
P=out/work/tree-new
node tools/lib/tree-xr-live.mjs left "$P-left"
node tools/lib/tree-xr-live.mjs later "$P-later"
node tools/lib/tree-xr-live.mjs right "$P-right"
node tools/lib/tree-xr-live.mjs right-later "$P-right-later"
```

### Read the saved controller visits

Use the prefix of the actual recordings. These commands read the data without a headset recording. The first compiles in memory but does not launch a browser. It checks the entire request log, replays the night’s rules from the controller plan and compares every marked eye pair with the saved readouts. The second checks the geometry against the recorded index fingertip. To check the other hand add `right "$P-right"` to both commands and, when recorded, `right-later "$P-right-later"`. The picture writer uses just the first two visits. Give it a new destination once, then switch to read mode.

```sh
P=out/work/tree424
node tools/lib/tree-xr-check.mjs left "$P-left" later "$P-later"
node tools/lib/tree-xr-surfaces.mjs left "$P-left" later "$P-later"
node tools/lib/tree-xr-surfaces.mjs --approach left "$P-left"
node tools/lib/tree-xr-stills.mjs "$P" write out/work/tree-plates-new
node tools/lib/tree-xr-stills.mjs "$P" read out/work/tree-plates-new
```

The approach command needs only the longer visit. It uses the emulator's square eye projection, the saved camera midpoint and the pixels that project onto the Listener's head. It compares the opaque north display and wall with a bound on how far the head can extend from the drawn root, not the next simulation position. It also checks an unobstructed sample. This is not a full depth buffer. A change when the Listener is omitted measures its effect on the image. It does not show whether a person can recognize the creature in motion. The hand test reconstructs sampled poses, not an uninterrupted sweep or a collision response. Check both before considering a change to the tree.

## From the hollow tree back to the valve

R556–559. [What happened in play](kit/mail/lead-1043-fold.md). The recordings are evidence from the original renderer, not predictions of Quest performance. Reuse the checked left-hand and earlier-step controls. Do not replace a historical visit, re-encode its images or alter a hash to make a different package pass.

### Compare the two hand assignments

The commands use two separate disposable directories. In the original-game directory follow [Match the game and the tests](#match-the-game-and-the-tests) on records 365 (`47c63ed0442bb280ebc15f5f0b2ccb11970df1df`), including the historical guide. The game pin is `c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651`, compiled manifest `a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c`. Use the corresponding test files from records 366 in tools/lib without changing game inputs. Install only from the root of that directory. A and B are absolute prefixes, not directories. A-left and A-later are the original R553 visits. Run a record command only for a missing visit, into an unused path, one job at a time with the space, time and renderer checks.

```sh
A="$PWD/out/work/tree424"
B="$PWD/out/work/tree425"
node tools/lib/tree-xr-live.mjs right "$B-right"
node tools/lib/tree-xr-live.mjs right-later "$B-right-later"
node tools/lib/tree-xr-device.mjs "$A" "$B"
node tools/lib/tree-xr-pair.mjs "$A" "$B"
node tools/lib/tree-xr-surfaces.mjs left "$A-left" later "$A-later" right "$B-right" right-later "$B-right-later"
node tools/lib/tree-xr-surfaces.mjs --approach left "$A-left" right "$B-right"
node tools/lib/tree-xr-reach.mjs left "$A-left" later "$A-later" right "$B-right" right-later "$B-right-later"
```

The upright grip centre comes from the physical controller profile for that hand, rounded to Float32. This is a test of these inputs only. The light switches hands. Compare mirrored directions and the image with the Listener removed and restored in the same eye, not two entire frames with different flashlight positions. The negative controls change a copy of a single input or observation. They never modify saved play.

### Check the fold and the return journey

Change to the second directory with the R558 game (`d9d7629dde5a469fff0023dd55ec667279d313fd`, tree `450e5adc7669e662aced7388a6092aabd4035a42`) and records 366 tests. Keep A and B pointing at the original visits. Check the game files against that commit first. Run the two browser commands with Chromium 159.0.8154.6 and SwiftShader. The second one reads the saved candidate and control. The original right-hand visit must match its recorded digest, including metadata. For new visits keep separate receipts. Do not substitute different recordings for these controls.

```sh
git diff --exit-code d9d7629dde5a469fff0023dd55ec667279d313fd -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/tree-xr-fold.mjs
node tools/lib/tree-xr-guards.mjs
node tools/lib/tree-xr-reach.mjs --meet left "$A-left" later "$A-later" right "$B-right" right-later "$B-right-later"
C="$PWD/out/work/cloth-right"
node tools/lib/tree-xr-fold-live.mjs record "$C"
node tools/lib/tree-xr-fold-live.mjs compare "$C" "$B-right"
node tools/lib/tree-xr-right-stills.mjs "$B" write out/work/tree-plates-335 "$C"
node tools/lib/tree-xr-right-stills.mjs "$B" read out/work/tree-plates-335 "$C"
node tools/lib/tree-xr-pipe.mjs both sneak dash still reverse open retake
PIPE_PATH=corners node tools/lib/tree-xr-pipe.mjs both quiet sneak still reverse open retake
node tools/lib/tree-xr-pipe-check.mjs
```

The last three commands do not draw pictures. They play controller packets from the title, not a saved player position. The exploratory commands use the original planning model. The last check uses the per-hand device offsets, the actual GLB wheel and fixed steps on the H15 to J4 route. A quiet visit to the valve is not a completed repair. Test a real turn, the repair signal, the noise it makes and the outcome separately. A successful turn is not the same as surviving the night.

## A search or a catch at the Storage valve

R560–563, records 367. See the [two browser visits and the controller route to dawn](kit/mail/lead-1044-valve.md). These checks test the playable mechanics, not hardware frame rate. They use the game at `d9d7629dde5a469fff0023dd55ec667279d313fd`, including the fold on the tree. Use a separate checkout of records 367 with its game history. Install the locked dependencies at the root and use the matching Chromium build. Do not change the current game files to run a historical comparison.

### Start with the input checks

```sh
git diff --exit-code d9d7629dde5a469fff0023dd55ec667279d313fd -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/tree-xr-withdraw.mjs
node tools/lib/tree-xr-armour.mjs
node tools/lib/tree-xr-chairs.mjs
node tools/lib/tree-xr-warning.mjs
node tools/lib/tree-xr-office.mjs
```

These commands start fresh nights in Node. The first compares continuing the turn with keeping the hand still, letting go, and letting go to run. The second keeps the first 282 inputs, waits for the next fault, then tests the approach and the reset keys against the room models. For one of the two repairs, use `node tools/lib/tree-xr-armour.mjs fast` (walk) or `keys` (sneak). A tablet toggle in these replays is not a reading of the screen.

The third crosses the stacked chairs at full stick, after an equal delay, and at half stick. The fourth slows down after the Great Hall warning. The last command plays through the resulting encounter with the Statue four ways. In order: caught near the donation box; alive with the recorder still down; a three-repair win; caught at the recorder after the last repair. Expect `Verified office approaches f2d4684ec1ffb30b117ae4b6acc4a6a5925862dad0198fdb07dea84863360228`. The untouched winning packet list is returned by `restart('press')` in [tree-xr-office.mjs](tools/lib/tree-xr-office.mjs). Its SHA-256 over JSON is 20394590a1eb91bd827c25b977504a51740a7f5d580a6f78e4b5c74b361f8e1a. The `off` version differs by one right-trigger value after lowering the tablet. Use the packets as planned, not the replay positions as input.

### Reuse existing browser visits first

Point V at the common path prefix of the saved `-ten` and `-short` directories. Do not put new files into either recording. Run one task at a time in the lead's slot and keep its reserve. Use a new, empty destination for the sheets. Only their second command reads the newly made set.

```sh
V="$PWD/out/work/valve"
node tools/lib/tree-xr-valve-check.mjs ten "$V-ten" short "$V-short"
node tools/lib/tree-xr-valve-stills.mjs "$V" write out/work/valve-plates-336
node tools/lib/tree-xr-valve-stills.mjs "$V" read out/work/valve-plates-336
```

For a genuinely missing visit, start the scheduled `xrPipe` job with an exclusive, live PID in `out/work/slot.lock/who.txt`. Use the same SwiftShader setup. Do not fabricate the lock or run a second browser. The individual commands for that runner are:

```sh
node tools/lib/tree-xr-valve-live.mjs ten out/work/valve-ten
node tools/lib/tree-xr-valve-live.mjs short out/work/valve-short
```

The optional `now` mode tests an immediate return. Add `now "$V-now"` to the checker only if that recording exists. It is not one of the two visits in records 367. The original 137 packets end outside the tree. The hands settle for 15 movement steps. Compare zero, 450 or 600 additional stationary steps before going back. No skip to a saved room, no change of seed, no repeated capture for a clearer view.

The checker rebuilds in memory, validates requests against the compiled files, replays the game, checks the wheel and tablet and rejects six altered observations per visit. It decodes the original, the difference without the Listener and the restoration before reporting contrast. Only the original frames go into the JPEGs.

## Three repairs and the last flashlight turn

R564–565, records 368. The [route and measured results](kit/mail/lead-1045-dawn.md) cover a full controller night in the browser and a catch after the third repair. Use a separate checkout of records 368 with the game history and locked packages. The tested game is `d9d7629dde5a469fff0023dd55ec667279d313fd`. The checker pins the game, build files, IWER 2.9.2 and controller inputs. Do not change a pin to make a different game pass.

### Check the controller inputs

```sh
git diff --exit-code d9d7629dde5a469fff0023dd55ec667279d313fd -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/tree-xr-face.mjs
node tools/lib/tree-xr-dawn-live.mjs plan
```

The first Node command compares the three endings from the title. Expect `Verified last turn ea298fc10ef1bcac11eacbb9299b6d7aebf04f8379a4419b6621397c9e81be29`. The second compiles and plans without a browser. The original `press` list has 1,100 inputs. The alternate `center` and `fixed` lists each plan 1,110. The first 1,006 are identical. In `fixed` the catch interrupts the list at index 1,011. The flashlight never switches off during the final turn. These are simulated hands, not directions to twist a real wrist that far.

### Read the stored visits

Use the fully drawn ten-second control from [the Storage test](#a-search-or-a-catch-at-the-storage-valve) for TEN. Set P, C and F to the existing press, center and fixed recordings. The original recording directories are local work files, not checked-in game assets. The commands read them without adding files. Run in order with the usual single-job lock and disk checks.

```sh
TEN="$PWD/out/work/lab426/out/work/valve-ten"
P="$PWD/out/work/dawn427"
C="$PWD/out/work/center427"
F="$PWD/out/work/fixed427"
node tools/lib/tree-xr-dawn-check.mjs "$P" "$TEN"
node tools/lib/tree-xr-turn-check.mjs "$P" "$C" "$F"
```

The first checks the fully drawn opening, game steps, raw controller poses, both later jobs, the restored camera, the falling chain and the report. The second compares the three recordings, validates the hand and beam on the turn, reads the recorder instruction at both eye edges and checks the two endings. It also feeds deliberately damaged copies to the checkers. The originals are never changed. Expect `Verified dawn visit 592d9db45a32b0998175c743fa07503b9633e539937de390667245966f32565d` and `Verified turns 9892eb267b070b86aa1c2188cedd41d9a74b5f69da1a9cf425c37ff04f3bb1ca` on the recorded visits.

### Reproduce only a missing capture

Use the original Chromium and SwiftShader for comparisons. Use the exclusive `xrDawn` runner, with a live owner PID in `out/work/slot.lock/who.txt`, the reserve plus space for a new visit, and a new directory directly under `out/work`. The runner is required; do not fake a lock. Run only the command for the missing recording and point the check at its actual output. For a missing TEN, follow the earlier `xrPipe` procedure.

```sh
node tools/lib/tree-xr-dawn-live.mjs press out/work/new-press
node tools/lib/tree-xr-dawn-live.mjs center out/work/new-center
node tools/lib/tree-xr-dawn-live.mjs fixed out/work/new-fixed
```

These are scheduled eye samples. All rules callbacks, camera feeds and shadow passes still run. No unsaved canvas draw is used as a photograph. No frame-rate claim, headset test or continuous movie follows from this command.

### Rebuild the four comparisons

Choose a new destination for `write`. Use `read` alone if the plates already exist. These commands select the original draw, not a diagnostic redraw. The numbered pictures in the repository are the reference copies. Do not overwrite them.

```sh
node tools/lib/tree-xr-dawn-stills.mjs "$P" "$C" "$F" write out/work/new-plates-337
node tools/lib/tree-xr-dawn-stills.mjs "$P" "$C" "$F" read out/work/new-plates-337
```

## Keeping the recorder instruction in view

R566–567, records 369. The [measurements and pictures](kit/mail/lead-1046-cue.md) compare the same two stick and wrist sequences before and after the change. Use the checkout at records 369, including the game commit `15b5f9892f469546638dbfee107a8e7b3bfb232f`, Git history and locked dependencies. Keep the three previous visits from [the last flashlight turn](#three-repairs-and-the-last-flashlight-turn). They are local check data, not runtime assets.

### Check placement without drawing

```sh
git diff --exit-code 15b5f9892f469546638dbfee107a8e7b3bfb232f -- src config public data index.html package.json package-lock.json vite.config.js
node tools/lib/tree-xr-cue-board.mjs
node tools/lib/tree-xr-cue-live.mjs plan
```

The board check uses the actual prompt code with a substitute pen. It tests placement, not legibility. Expect 60 cases, a 22° limit for J11, the normal 35° limit for other prompts, and 0.4 m for walking. The plan builds in memory, checks IWER 2.9.2 and lists the two input and observer digests. It does not play the game.

### Compare saved nights

Use an exclusive job and check free space. The first three arguments are the original press, center and fixed visits on the previous game. The last two are the new center and fixed visits on the tested game. These directories contain compressed readings and full-size lossless eye pairs. Do not use the status JPGs as inputs.

```sh
W="$PWD/out/work"
P="$W/dawn427"
C="$W/center427"
F="$W/fixed427"
A="$W/center428"
B="$W/fixed428"
node tools/lib/tree-xr-cue-check.mjs "$P" "$C" "$F" "$A" "$B"
```

The check rebuilds the tested game in memory. It compares the saved player state, rules, inputs, original pictures and ending of each visit, then checks the new eye masks independently. It also tests altered copies without touching the originals. Expect `Verified recorder and light 123e898618d44f28dfb858dca968f5edfd0d165a748dfa5307f72bf79c0bf4d6` for the stored files. A new capture can have a different launch clock. Compare normalized observations, not the time at which Chromium opened.

### If an input is missing

Recover previous inputs from the original evidence first. The three old visits have pinned byte digests. Repeating a night with a different clock does not recover those bytes. Do not relax a pin to admit a replacement. Only to make a new recording on this game, run one command at a time through the exclusive `xrCue` runner with its live process in `out/work/slot.lock/who.txt`. Keep the comparison renderer and enough room for a complete visit above the reserve. Each destination must be new. Point A or B at the actual new directory when checking it.

```sh
node tools/lib/tree-xr-cue-live.mjs center out/work/new-center
node tools/lib/tree-xr-cue-live.mjs fixed out/work/new-fixed
```

The observer takes extra pictures at existing movement steps. At 880 it suppresses only the drawn beam, removes the Statue stand-in, restores it, then restores the beam. At 952, 953, 954, 963 and 979 it removes the prompt, gloves and Statue separately and in pairs. All temporary switches must be restored. The diagnostic draws are not extra inputs, flashlight actions, rules updates or movie frames.

### Rebuild the four pictures

Choose a new folder for `write`. Use `read` alone to verify an existing set. Picture 1050 starts with the prior game. The top of 1052 shows the diagnostic dim view. All other rows are ordinary views from the new game.

```sh
node tools/lib/tree-xr-cue-stills.mjs "$C" "$A" "$B" write out/work/new-plates-338
node tools/lib/tree-xr-cue-stills.mjs "$C" "$A" "$B" read out/work/new-plates-338
```

### Recheck the two rejected lights locally

Only on the evidence machine, with the original `out/work/lobby428` packages, `center428` and the job 428 checks still present. These are read-only comparisons. A clean Git checkout does not contain either rejected lamp or the local measurement scripts. Do not install the trials into the game, change the room list or run Blender.

```sh
node out/work/lobby428.mjs check bare ae3999d7f8a6b98f3c5f5f47289d3ba9db0997faa72590a8d1df0f772afb5cf7
node out/work/lobby428.mjs check shade 81b1fc144583617f3537c9d7b677195ec2d1fbdec0a40e1e8d451d90ac93150f
node out/work/wall428.mjs game bare shade
```

Expect `Compared identical Lobby points 87667818492fc1da229ff334e336726e30b0116de24075c289ee3ecf59bac8d5`. The last check samples the same 638 plaster positions across all three versions, plus light at fixed positions in the room. It measures light, not the Statue's visibility. Use the original eye pairs from the recorder visits for that comparison.

## Repair buttons and the dark Lobby

R567–569, records 370. The [measured results and pictures](kit/mail/lead-1047-grip.md) cover two different questions. Does a missing controller grip position award work? Does each eye get usable contrast when the Statue is in view? The controller change does not change the lighting.

### Prepare the two game versions

Use separate, disposable game roots with their locked dependencies and Git history. The original game is `15b5f9892f469546638dbfee107a8e7b3bfb232f`. The corrected game is `508d5ce01f6937d57ec4cc018c102684fd459fd2`, whose parent is the original game's records commit `904a6509be1e5e98f13bd3224f0dc3a12f0b0ee2`. The only two changed game files are `src/xr/input.js` and `src/xr/fix.js`. Make the records 370 QA tools available under `tools/lib` in each root. In particular, keep the new scripts next to the version of `src` they test: some modules import by relative path. Do not change a retained checkout in place. Use an exclusive slot for heavy checks.

Run the following in the original root with the first assignment and then in the corrected root with the second. Set just one pair in each shell.

```sh
MODE=original; REV=15b5f9892f469546638dbfee107a8e7b3bfb232f
# In the other root instead:
# MODE=trial; REV=508d5ce01f6937d57ec4cc018c102684fd459fd2
git diff --exit-code "$REV" -- src public config data package.json package-lock.json index.html vite.config.js
node tools/lib/tree-xr-gap-live.mjs plan "$REV"
node tools/lib/tree-xr-gap-keys.mjs "$MODE"
node tools/lib/tree-xr-gap-check.mjs "$MODE"
```

The plan checks the package in memory, not in a browser. Expect 130 files, controller sequence `173acb1cedd56e2d5e02aa7e7bd7f9fcff18ab514b531085b163536ca7de3eb4`, observer `59a3d0b25a0998e5e7ea009968f5cef454655454d0dddeab1a61c7717c94595b`. The bench uses the room models and the actual input and repair code with the job stage held fixed. It covers 252 readings in each version. The night check plays 23 input sequences against the simulator and game objects. Use `node tools/lib/tree-xr-gap.mjs free edge repair` to read just the two false wins and the interrupted repair. The first two should lose in the new game. The third should finish the restart at 625.25 s and win.

### Check an interrupted night

Use the retained full-resolution data, not pictures 1054–1057. In both shells point W to the same absolute evidence directory. The names here are those on the lead's machine. The earlier [uninterrupted visit](#keeping-the-recorder-instruction-in-view) is the reference, not the old interrupted visit.

```sh
W=/home/user/workspace/horror-vr-game/out/work
C="$W/center428"
if [ "$MODE" = original ]; then D="$W/gapOld429"; else D="$W/gapNew429"; fi
node tools/lib/tree-xr-gap-verify.mjs "$MODE" "$C" "$D" "$REV"
```

Expected checked visits: `3586fea9d9c805c150f9904950424dc4b2326bd775e9ef1ee93bc3351bf7c1e2` and `f1d42382453ec380137a9510e67cbcb972cf01d2f1404fba2b8e0c405324fcc2`, respectively. The verifier compares all inputs with the tape, rebuilds the matching package and checks every rules update against replay, including the old version's early completion. It also tests altered observations without editing the stored records. The most useful samples are 963 (30 mm clear), 980 (lost reading halfway), 981 (return), 996 (completion) and 1004 (restored feed).

For a paired read on the evidence machine, from the records 370 root:

```sh
node out/work/compare429.mjs keysOld keysNew focusRead focusNew
```

Expect `Paired and checked on separate game roots a567dd326976fdcc640525214db198a2d1f75237532d90a96d8536ac7ac21010`. That local reader uses the stored logs of the two exact roots. For new evidence, use the exported `compare(original, trial)` in each of the keys, check and verify modules on its two JSON reports. Compare raw controls and the player route before interpreting the timer or pictures.

### Check the approach, turn and catch

Use the original recorder game root with the records 370 tools and the same W as before. The approach comes from the earlier press visit, the successful turn from center and the catch from fixed. The latter two include drawings with and without the figure. They are pinned by compressed-file digest. Restore lost evidence from its archive rather than weakening a pin.

```sh
P="$W/dawn427"; C="$W/center428"; F="$W/fixed428"
node tools/lib/tree-xr-bay-poses.mjs "$P" "$C" "$F"
node tools/lib/tree-xr-bay-check.mjs "$P" "$C" "$F"
```

Expect pose record `319bd8d11e2ef29d83c92ae417b092d6d99df7901f657531d8309448476a5883` and stereo record `6afbbfc068426f0e433cc0d1177b38e9102b64e382915291e2c9a996fc29bbfe`. At 880 the normal and omitted beam use the same pose. At 1010 the two wrists use the same head and simulation step. At 1014 the simulation has stopped but the lunge has continued for 18 steps. Keep the initial 4 × 4 grid and the requirement that both eyes pass. The separate architecture trace is explanatory; it does not replace the saved RGB.

### Recover the status pictures

Only use independent, new output folders directly under the current root's `out/work`. Run from the original game root with the QA tools, locked picture dependencies and both game commits in its Git history. To check a set already present, use only the read command with that set's actual directory. No browser needed.

```sh
A="$W/gapOld429"; B="$W/gapNew429"
node tools/lib/tree-xr-bay-stills.mjs "$P" "$C" "$F" write out/work/new-bay-339
node tools/lib/tree-xr-bay-stills.mjs "$P" "$C" "$F" read out/work/new-bay-339
node tools/lib/tree-xr-gap-stills.mjs "$A" "$B" write out/work/new-grip-339
node tools/lib/tree-xr-gap-stills.mjs "$A" "$B" read out/work/new-grip-339
```

The three maps are labeled separately from the nine original game views. The grip picture starts with the old version. The display JPGs are compressed, so all measurements use the originals.

### Only for a new browser comparison

A fresh checkout does not contain the locally saved visits, the joint reader or private testing data. To create a new interrupted visit rather than verify an old one, run this in each matching game root with the correct MODE and REV. Use a new directory, the exclusive `xrBay` runner with its live process in `out/work/slot.lock/who.txt`, sufficient space for the complete result above reserve, and the same renderer for both versions.

```sh
node tools/lib/tree-xr-gap-live.mjs "$MODE" "$REV" "out/work/new-gap-$MODE"
```

The driver omits the reported left grip pose twice. It changes neither the presence of the controller nor the other tracked spaces. Input 996 holds the press for one more quarter-second. A later browser launch may have a different clock; do not treat new bytes as the archived run. Neither this procedure nor the architecture trace is a physical headset test.

## Repair grips and the front panes

[Job 430 with the measurements](kit/mail/lead-1048-valve.md). R570 affects the repair hand only. The tests here distinguish a missing grip position from a missing controller, a lost ray and a device that never had a grip space. R569 is a rejected lighting trial, not a second part of the repair fix.

### Run both hand assignments

Use two independent roots with locked dependencies and the same room data. In the old root use game `508d5ce01f6937d57ec4cc018c102684fd459fd2` with these QA files available. In the new root use game `0d3350d7a002d8086687b072c8b1958b36276cd8` or records 371 with the same runtime files. For the checkout printed in the report the game change must be the only change from records 370. Point Q to the absolute directory containing the records 371 QA tools. All game imports that vary between versions come from the working directory.

```sh
Q=/home/user/workspace/horror-vr-game/tools/lib
W=/home/user/workspace/horror-vr-game/out/work
MODE=original; REV=508d5ce01f6937d57ec4cc018c102684fd459fd2; D="$W/wheelOriginal430"
# In the other game root instead:
# MODE=trial; REV=0d3350d7a002d8086687b072c8b1958b36276cd8; D="$W/wheelTrial430"
git diff --exit-code "$REV" -- src config public data index.html package.json package-lock.json vite.config.js
node "$Q/tree-xr-rim-live.mjs" plan "$REV"
node "$Q/tree-xr-rim.mjs"
node "$Q/tree-xr-grip-timing.mjs" "$MODE"
node "$Q/tree-xr-gap-keys.mjs" trial
```

The last command is intentionally `trial` on **both** roots. Both already contain the previous repair-button guard. The new change drops the whole repair hand instead of just invalidating the fingertip. Compare actions separately from diagnostic hashes containing hand coordinates. The valve command prints twenty JSON lines, one per pattern and working hand. To inspect the interrupted route alone, use `node "$Q/tree-xr-rim.mjs" resume`.

The timing check uses the actual input reader, fixed-step clock, repair code and prop locations. It fixes the body position and repair stage rather than playing a complete night. The direct sample is one movement interval. The split sample uses two shorter display updates around the next movement step. Check both a new squeeze and a previously acquired hold. Timing records for these versions: `8ef859319d6d5d765bb3cd425ac88ccd1eb71dcf7e0d1c780fdae70dc4c2d48b` and `f99015af56ea79cc10d33208d9b2b19593e5c9c09cb07a1c5aeedcf42c616257`. The two gaps between steps in R571 are **failures**, not intended behavior to preserve.

### Recheck the browser evidence

Use the same MODE, REV and D in each root. The plan and recheck do not start a browser. The recheck builds that root's package in memory and reads the corresponding saved controller visit, complete observations and ten lossless stereo views. It verifies the entire route against a separate run of the game logic. It does not set the player at the valve.

```sh
node "$Q/tree-xr-rim-check.mjs" "$MODE" "$D" "$REV"
```

Expect `920a16372add105eab74184d8773a2d852175371c93ec62e520ac53e71c5c79a` on the old and `668943147d41f48e8e8ea96ddeb0aaa3401dd7c9fdc06fd23ac5e7930f2204e5` on the new game. The check deliberately corrupts thirteen separate readings in memory to test rejection. The route common to both versions is `c9a7d5b8633e75d429396824337a790e235c3113cdf3159e1cbdb61619dc0c8a`. Keep the raw full reports from the valve, buttons and browser in that order. The local copies for the paired check are:

```sh
node "$Q/tree-xr-rim-pair.mjs" "$W"/checks430-{rimBase,rimCandidate,keyControls,keyCandidate,inspectionBase,inspectionTrial}.out
```

Use Bash for the list expansion. Each pair is old then new. The comparison rejects twelve altered inputs, including a fabricated completion, changed tablet and lost right hand. Expect `Paired valve checks 39977bdad323a9899a57a77178f71e4c451c03ccc1f9cd9bb7df8174290c7542`. The snapshots at the first squeeze and halfway are inputs 225 and 241. The tablet is input 266, not the end of the night.

### Verify the rejected light without installing it

The local, isolated material trial has tree `123669635eb2041f5142fa90d09e8f6aa3289888`. It is not on the game branch. This check requires that exact tree, the pinned tools and all five archived visits on the evidence machine. Do not switch the active checkout or recreate this result from a JPG. Keep the original renderer, observer, compiled runtime, eye order, omitted-figure backgrounds and 4 × 4 grid.

```sh
(cd "$W/trial430" && node "$Q/tree-xr-pane-check.mjs" \
  "$W/dawn427" "$W/center428" "$W/fixed428" "$W/paneCenter430" "$W/paneFixed430")
```

Expect `Complete comparison bcbc39222fb4257888f8728e52c2f5a573c23fc4f60de91b72dc37cfe9fedef9`, four failed views and two non-identical empty backgrounds. The control at input 880 omits only the flashlight at the same pose. The two ending paths preserve the turn and the fixed wrist. No rendering of the discarded material on additional flat settings is required to reject it.

The desktop baseline records `lobby430-base-desktop-{0,5,22}.gz` are separate. Each stores the source frame hashes, photometry, controller or keyboard state and selected lossless crops, not a full second set of room images. Read the measurements without re-running the browser:

```sh
for s in 0 5 22; do
  gzip -dc "$W/lobby430-base-desktop-$s.gz" | jq -c '.rows[] | [.id,.state.t,.state.player.room,.state.torch,.stat.cell,.stat.strong,.stat.mean,.stat.scene]'
done
```

Seed 0 enters H21 with E. Seed 5 compares the seam and board, then turns on S13 with E. Seed 22 waits for J10, enters the Lobby before the measured rules update, and checks Silence and Reset at both distances, beam states and blink halves. Here the figures are placed controls, not a played pursuit. Never compare the one-pixel button counts with the 4 × 4 figure counts.

### Recover the status views

From the records root with the archived evidence and its Git objects, verify the original delivery set. Use `write` only with a new folder directly under out/work. A routine repeat uses `read`:

```sh
node "$Q/tree-xr-rim-stills.mjs" "$W/wheelOriginal430" "$W/wheelTrial430" "$W/paneCenter430" read "$W/proof340"
```

Expected record `2f1ad6ee202efb23281c7ed6776508ddb40deb4135674c1655c84ac58c203947`. Every unscaled pair of eyes is 1280 × 640, with captions outside the game. The third comparison is explicitly rejected. The recordings are retained locally, not in a clean Git clone. Use archived inputs for recovery, not a second run at another brightness.

### Only when new browser evidence is needed

Use a new empty destination name directly under W. Use the live exclusive runner with the matching job prefix in out/work/slot.lock/who.txt: `xrWheel` for the valve, `xrPane` for the isolated light, `browserPane` for flat controls. Use one renderer at a time. Reserve space for full results above the disk floor and never write to a previous sample directory. Run each command separately in the matching game root.

```sh
node "$Q/tree-xr-rim-live.mjs" "$MODE" "$REV" "$W/new-wheel-$MODE"
# Only in the separate light trial: ANGLE=center or fixed.
node "$Q/tree-xr-pane-live.mjs" "$ANGLE" "$W/new-door-$ANGLE"
# Flat baseline example, in the old game with the tools in Q.
node "$Q/lobby-pane-live.mjs" base desktop 22 "$W/new-fire-22.gz"
```

For the next controller revision, add a new comparison input instead of changing any receipt for the old and accepted roots. A synthetic timing check or a software browser visit does not measure a physical headset.

## A grip lost between two movement steps

[Job 431: what passed and what did not](kit/mail/lead-1049-grip.md). The game uses 60 movement steps per second. A controller sample can change the input without advancing that clock. This is a different test from [missing a position at a movement step](#repair-grips-and-the-front-panes). The Statue trial is a separate checkout. Do not combine it with the VR change.

### Reproduce a short loss

Use the locked dependencies and two independent game roots. Point Q at the QA tools in records 372. Set W to that checkout's local evidence directory. The old game is `0d3350d7a002d8086687b072c8b1958b36276cd8` and the new one is `da59d968669581718a0afdad4e5338fae0230054`, whose only runtime changes from records 371 are in src/xr/input.js and src/xr/fix.js. Run one command at a time. The controller tests load the changing game modules from the working directory.

```sh
Q=/home/user/workspace/horror-vr-game/tools/lib
W=/home/user/workspace/horror-vr-game/out/work
MODE=original; REV=0d3350d7a002d8086687b072c8b1958b36276cd8; D="$W/splitOriginal431"
# In the second root instead:
# MODE=trial; REV=da59d968669581718a0afdad4e5338fae0230054; D="$W/splitTrial431"
git diff --exit-code "$REV" -- src config public data index.html package.json package-lock.json vite.config.js
node "$Q/tree-xr-split-live.mjs" plan "$REV"
node "$Q/tree-xr-split.mjs"
node "$Q/tree-xr-gap-keys.mjs" trial
node "$Q/tree-xr-rim.mjs"
node "$Q/tree-xr-split-cases.mjs" "$MODE"
node "$Q/tree-xr-split-cases.mjs" transitions
node "$Q/tree-xr-grip-timing.mjs" trial
```

Both earlier tests take `trial` in both roots: the previous button and direct-grip guards are already in the old game. Do not replace the timing data from R570. The last command should report 66 queued closures and 66 retained holds on the original, zero of both after the change. On the new game the two sets of valid controls still give 66 each. These are synthetic samples, not measured refresh rates. Compare the matrices separately: `3e02a812becf11d4d0e6e7d5eaed8aca528c3ab8ab62cac39927f69cb360793f, 75fb418e63f8601b8ab3382ef87e748aff6169b522ea7fb8270b1cfbb59e4365` in old, new order.

The first controller replay prints twenty rows. Use `node "$Q/tree-xr-split.mjs" displaced` for the two working hands on the exact interruption pattern used in the browser. At inputs 225 and 241, compare movement step, grip and credited work with the preceding sample. Then examine inputs 226 and 242, not just the two missing samples. A valid rapid open and close after the interruption must still work at the first eligible step.

### Compare the recorded visits

In each game root, run this with its own MODE, D and REV. The checker compiles the matching package, reads the full observations and eleven lossless stereo images, and replays the controller sequence without opening a browser.

```sh
node "$Q/tree-xr-split-check.mjs" "$MODE" "$D" "$REV"
```

Expect `6bb8367a412bfae7e620603b0b87710d00cbf792b00ef6109826664668cfc46c` and `a556c7e764ed558e19586e483af5e4536d0e84d18fe51fb2dd64c07b0a553cb1` respectively. The walking route is `0e202b16260c0ceffeced884206af39d6984e5d1cf24dc883e966449a932ffb0`. Each recording ends on the clear tablet, not at dawn. The checker must reject all fifteen altered copies. Run the paired check from the QA root in Bash. The arguments are fourteen text reports containing the raw JSON lines, one old/new pair per test, in the order shown. These are the original filenames on the evidence machine:

```sh
node "$Q/tree-xr-split-pair.mjs" "$W"/checks431-{splitBase,splitTrial,inspectionBase,inspectionTrial,keyControls,keyCandidate,directBefore,directAfter,baseCases,newCases,oldSources,newSources,timingBase,timingTrial}.out
```

Expect `Paired split checks 9feab0161e7b71ad9f43bb9a1d996c5254d17f59cc02e28f17681695fbefe4fe` and sixteen rejected changes. The two-hand comparisons check inputs, work intervals and valve angles, not identical hardware response. The four clean stereo controls are the hand before the squeeze, the first missing sample, the end of the turn and the last tablet view.

### Inspect the isolated Statue comparison

The separate trial uses local commit `9fe12d7bbcb56e89d338d2e0ec86dcaac7f5ff9b`, tree `ccdd058a40170e6cb41a2c68863800d3c25bb881`. Its only change from records 371 is the stand-in. Keep the original renderer, original R569 observer and checker, all eight controller tables from tools/lib and tools/xrtest.mjs. Use the matching game root and its original dependencies. The local recordings and rejected trial are not required to run the game and are not in a clean clone.

```sh
(cd "$W/trial431" && node "$Q/tree-xr-shirt.mjs" plan)
(cd "$W/trial431" && node "$Q/tree-xr-shirt.mjs" compare \
  "$W/dawn427" "$W/center428" "$W/fixed428" "$W/shirtCenter431" "$W/shirtFixed431")
```

The strict comparison must stop on `report control RGB`. Preserve its failure. The report on the fixed-wrist route differs in 13 left-eye and 14 right-eye pixels. Do not change the checker, substitute a report from another visit or use a tolerance. For the separate analysis of this rejected trial only:

```sh
(cd "$W/trial431" && node "$Q/tree-xr-shirt.mjs" diagnose \
  "$W/dawn427" "$W/center428" "$W/fixed428" "$W/shirtCenter431" "$W/shirtFixed431")
```

Expect `Complete comparison 922920551571a783e5c58f4b3f69adab388c75ad6de4e1c44f07c8499bec4558` with `eligible:false`. The analysis requires both exact report hashes and the measured differences, as well as exact equality on all four other controls. Completion means all eleven gameplay comparisons ran. It does not mean that both eyes passed. Inspect the veto list and the omitted-actor backgrounds. A qualifying change in one eye cannot compensate for a miss in the other. A different background cannot prove the clothing caused a gain. The beam-off redraw at input 880 is not a second walking route.

### Recover the three comparisons

Use the records checkout with access to both local trial objects. Use `read` for the existing files. Only use `write` with a new, unused directory directly under W.

```sh
node "$Q/tree-xr-split-stills.mjs" "$W"/{splitOriginal431,splitTrial431,shirtCenter431,shirtFixed431} \
  read "$W/proof341" 9fe12d7bbcb56e89d338d2e0ec86dcaac7f5ff9b
```

Expect `record.json read e129c7192e51e7d1d4dee6ade5acac596b00b4027615b178b2d6133aee7fddfe`. The nine pairs use the original 640 × 640 eyes, left then right. Captions are separate. Pictures 1061 and 1062 show the valve. Picture 1063 shows only the material test and must not be used to claim the accepted game has a new costume.

### Only for missing recordings

Use the exclusive job runner, an active PID in out/work/slot.lock/who.txt and a fresh destination directly under W. Reserve room for the full capture in addition to the disk floor. Keep the same Chromium, SwiftShader, IWER build and game. For `xrSplit` use the appropriate old or new game root. For `xrBriefShirt` use the isolated material checkout. These are alternative commands, not a batch. Do not recreate an intact visit.

```sh
node "$Q/tree-xr-split-live.mjs" "$MODE" "$REV" "$W/new-valve-$MODE"
# In the local shirt trial only, ANGLE=center or fixed:
node "$Q/tree-xr-shirt.mjs" "$ANGLE" "$W/new-shirt-$ANGLE"
```

Never add a passing game revision to the comparator just to bypass a mismatch. For a different build, make a new pair and retain the earlier results.

## A carried jar when tracking drops

R573 test plan, before the comparison. From the first title play the recorded Loading dock walk, miss a squeeze out of reach, get the offer and take N3. Keep the real hand, the visible model and the body's point for the base of the jar separate. Sample the headset's floor coordinates and apply the **rendered rig**, not the gaze, to predict a remembered point. The simulated foot is the maker's position, not the optional hand anchor. The visible foot is the held mesh centre less half the actual height. At release compare the last visible foot to the launch point, then account separately for gravity on the first step. Do not call all movement of the tracked hand a defect.

- Try no pose, no ray, no grip with live ray, and a disconnected pad. Stand, glance, walk, turn smoothly, reconnect closed and return open. Test both hand assignments, near, far and low holds, a late pose, a deliberate release, a second possession, a hand change, a session transition and a new night. Count a new squeeze, false hand, reach, swing, throw or buzz as a defect. Preserve pre-existing failures separately.
- Compare an isolated hands-only drawing proposal with the unchanged game. Reject if it splits drawing from simulation during loss, moves a jump to release, keeps a stale anchor, changes tracked controls or changes gameplay. Do not change the body, input, release, landing, haptics, controller rules or thresholds to get a passing picture. Keep the desktop body check, XR anchor, edge and join tests, and all four normal Dock replays.
- Use the same browser, cold Vite build and emulated headset for each visit. Keep complete input and event records, request hashes, lossless eye pairs and independent GL readbacks. Compare each pair at the same step. This does not test a physical headset or how quickly a person sees a change.

## Opening a still hand on the first missing grip

R574, separate input-only test plan. The R573 comparison found a launch even though the controller was still. Repeat the real approach to the Loading dock and take N3. Wait twelve movement steps, then open on the exact sample when the grip pose is missing but pointing is tracked. Compare both eyes, input, first velocity, launch position, flight, landing and the sound event in both games. The same opening must produce one release, this time with no invented force. Do not repair the location by moving the model or body.

Test either controller as the working hand. Check the first sample back, a gap between steps, an opening already recorded before a gap, an ordinary moving release and a real swing after reacquisition. Keep input for devices without a grip space and for the other hand. Replay the original pickup, hold, drop, throw, hiding and contact checks. Reject changes outside the swing estimate and its real consequences. Keep the rejected R573 drawing out of this comparison.

## Checking an interrupted carry

[Job 432: opening a still hand and the rejected drawing](kit/mail/lead-1050-throw.md). Two different trials share the same parent. R573 keeps a jar still in the picture but loses agreement with the simulation. R574 changes only the swing estimate. The original is the game before either trial. Do not use the drawing trial as the baseline for the drop.

### Select the game and the test tools

Use Bash, the pinned dependencies and an independent root for each game. The test scripts come from records 373. They read the game, the controller fixtures and some supporting test modules from the current directory. Include the records 373 tools/lib/carry-loss-input.mjs and carry-loss-steps.mjs in each test root along with the original supporting modules and JSON inputs. Do not substitute a different runtime, production assets or a mocked body.

```sh
Q=/home/user/workspace/horror-vr-game/tools/lib
W=/home/user/workspace/horror-vr-game/out/work
OLD=da59d968669581718a0afdad4e5338fae0230054
FIX=4e69c095ac7ce2bc8989786e81263ad2d3f5a7af
DRAW=591eb48a0808e201f478fef3192128b34d490380
# Choose REV for this root, then verify its runtime files:
git diff --exit-code "$REV" -- src config public data index.html package.json package-lock.json vite.config.js
node "$Q/carry-loss-cases.mjs"
```

Run that matrix for OLD, FIX and the local DRAW in separate roots. Expect 72 carry paths and seven reset controls in addition to the Dock route. The original and drawing trial have the same 80 gameplay histories (`9fc3557cabd37dd31cd38bbd10952ee551bdd7448388f5815a8524751b14ba67`). The input-only change has 61 identical histories. Each reader also checks the relevant source blob. The tests do not require a headset.

### Reproduce the release

In the original game root set REV to OLD and D to "$W/spill432a". In the fixed root use FIX and "$W/spill432b". Use the actual hashes, not a branch name. With the recorded visits present:

```sh
node "$Q/carry-swing-live.mjs" plan "$REV"
node "$Q/carry-swing-cases.mjs" "$REV"
node "$Q/carry-swing-check.mjs" "$D" "$REV"
```

The command digest is `76a7810a56e3905a832f05557310c5e335222453ddaf090c60ca312892c22654`. Expect 32 input cases, 20 throws or drops and 20 negative checks per visit. The release is at movement step 1093, not at the photographed step 1097. The old and new visit verifications are `28b435464c67895c2e61b1d117133066e969690438e21a2370c11b4afe49e1d6` and `dbcab3dadef17ba5298258aa1c03c0f8245bca2e990120f368ac8a2f1dc5858d`. For the paired check, use the two visits followed by six matching text reports in original/new order: visit checks, input and flight cases, carry matrices. Each report must contain its JSON line and its matching digest line. These are the retained paths on the test machine:

```sh
node "$Q/carry-swing-pair.mjs" "$W/spill432a" "$W/spill432b" \
  "$W"/checks432-{spillAudit,spillChecked,gestureBase,gestureTrial,gridBase,gridSwing}.out
```

Expect `Swing pair f286a14eb033ca68863c8fd35c3f7477931b9cbf520417612a92e1ef53cdf945 ACCEPT` and 22 negative checks. Opening after the hand moves is a separate control. Do not declare success by disabling all throws or by moving the launch point. Also check the undisturbed runs and [the four earlier repair reports](#a-grip-lost-between-two-movement-steps) on the fixed game:

```sh
node "$Q/dock-throw-replay.mjs"
node "$Q/tree-xr-split-cases.mjs" trial
node "$Q/tree-xr-split-cases.mjs" transitions
node "$Q/tree-xr-grip-timing.mjs" trial
node "$Q/tree-xr-gap-keys.mjs" trial
```

### Reproduce the rejected alternative

Use the original game root for MODE=original, REV=$OLD and D="$W/carry432a". Use the separate drawing root for MODE=trial, REV=$DRAW and D="$W/carry432b". It changes only hands.js, not input.js. [The drawing patch](kit/mail/lead-1050-throw.md#rejected-drawing-patch) was tested against records 372, `428e9d5219bed58f44537b5c35bec8f5f545357a`. The rejected object and saved observations are local evidence, not part of a clean clone.

```sh
node "$Q/carry-loss-live.mjs" plan "$REV"
node "$Q/carry-loss-check.mjs" "$MODE" "$D" "$REV"
# Once both visits and the original and drawing matrix reports are present:
node "$Q/carry-loss-pair.mjs" "$W/carry432a" "$W/carry432b" \
  "$W"/checks432-{auditBase,auditTrial,gridBase,gridTrial}.out
```

Expect commands `0696b7309215e02fa54ecd612e7bd7b98501da32853bbdd58788811c79eb2681` and `Carry verdict 84a427f48bd66efa0364fb3f91cabb0e39e04bdc0bd49561990fda478b892785 REJECT`. The drawing reader checks 16 bad records per visit. The comparison rejects 15 more. A successful execution of this diagnostic is not a passing game change. It must still report a split between picture and simulation. Do not change the trial or change the comparison to force a pass.

### Read the stills or recover a lost visit

In the records root with the four saved visits and access to both local objects, verify the three pictures without overwriting them:

```sh
node "$Q/carry-swing-stills.mjs" "$W"/{spill432a,spill432b,carry432a,carry432b} read "$W/proof342"
```

Expect `record.json read 9d6c0740b77f3827c54392586add0397995a3c7921d42272851c5202b5ecf8b4`. For recovery only, replace read with write and choose a new, unused directory directly under W. The stills are the two drop routes first, then the separate drawing comparison. Never label the drawing trial as the fix.

Only for a missing recording, run the appropriate live script in the corresponding game root, changing plan to original or trial and adding a fresh output directory directly under W. For example, for the fixed game:

```sh
node "$Q/carry-swing-live.mjs" trial "$FIX" "$W/new-fixed-drop"
```

Use the exclusive xrCarry runner with the active owner PID in the game root's out/work/slot.lock/who.txt and space for the visit above reserve. Use one browser at a time and the original comparison renderer. The plan command does not launch a browser. Do not rerender an intact visit. A new revision or renderer needs its own comparison; keep the existing verifiers pinned.

## Holding one jar through a gap in tracking

R575, before the comparison. Start at the title with the flashlight in the other hand, miss one squeeze out of reach, walk to the Loading dock, take the bottles and lift the jar. Compare with R574, not the earlier rejected R573 picture-only trial. The earlier tapes and checks remain pinned.

- With the grip held shut, lose both poses, just the ray, just the grip or the controller. Look aside, look back, walk, turn the stick, stop and recover at the same place. The jar should keep the last real grip in headset floor space. Measure its foot separately in the stepped game and the rendered view. Use the rig after the stick turn but before the walk for the movement step, and the picture's own interpolation for drawing. Neither point should follow the gaze or sink through the floor.
- While missing only the grip, open a stationary hand. The game must still see exactly one release. Measure any jump before applying gravity, check the first fall, follow the flight to floor contact and check the break and its one noise. No swing, but preserve a real swing already recorded before the gap. No fake tracking, button, reach or vibration. A controller with no grip space is different from a missing reading.
- While both poses are missing, move the hand and open it. When the real grip returns, release there, not at the remembered place. Report the distance rather than hiding it. Repeat with either working hand, near, far and close to the floor. Try a handoff, leaving and returning to VR, a new night and another pickup.
- Preserve ordinary throws, the repaired interruption cases, the desktop night and the five Film samples. Only the two owners' tested change may enter build. If unsafe, keep R574 and move on. No physical headset result follows from emulation.

## Replaying the shared grip check

R575. Use the [same two movements](#holding-one-jar-through-a-gap-in-tracking) and the [measured results](kit/mail/lead-1051-carry.md#one-position-for-the-picture-and-the-game). Hold the jar still, look aside and move with the stick. Then open the grip in a separate run. A grip that comes back elsewhere must take precedence over the last known place. One trace with a stationary grip cannot establish that.

### Reproduce a check without the original recordings

Run from the records 374 checkout with the project's pinned Node dependencies, map and test inputs. Read the runtime and the check scripts from the indicated revisions. Do not run in a tree with uncommitted game, asset or configuration changes. Bash notation:

```sh
Q="$PWD/tools/lib"
W="$PWD/out/work"
OLD=4e69c095ac7ce2bc8989786e81263ad2d3f5a7af
BASE=b10c4a61680d8b322c72a2170cdbfa401cfa7231
FIX=5c354f8b51512ca46b83d0f863e8bcfc5b71bdab
git diff --exit-code "$FIX" -- src config public data index.html package.json package-lock.json vite.config.js
node "$Q/carry-shared-cases.mjs" "$FIX"
node "$Q/carry-shared-edges.mjs" "$FIX"
node "$Q/dock-throw-replay.mjs"
```

Expect 79 histories with both hands and 32 input cases, 20 release routes, two denied pickups and 27 invalid messages. Four ordinary throws and drops must still match. For the control, use a separate root at BASE with its original runtime (identical to OLD). Keep Q and W pointed to records 374. Change FIX to OLD in the two carry commands. The old drawing-only trial is not the control. Both versions must have the same input signature `5b831ed64d70f2df96bd482a7c21ab7c32d48e9d797b0a4304fbb3eb864a3467`.

In the records root, check the new default and reproduce the old error using separate unused names. The test reads the body from disk. Supplying an XR commit is not a substitute for matching the rest of the runtime.

```sh
node tools/xranchor.mjs --name=carry-position --xr="$FIX"
rc=0
node tools/xranchor.mjs --name=carry-legacy --xr="$FIX" --legacy-carry || rc=$?
test "$rc" -eq 1
```

MEASURED: the default checks all three coordinates through the gap. In 40 cases, the last real grip is 1.20 m above the floor. The test box is 0.30 m high, so its foot stays at 0.90 m until the grip comes back. Twenty hands return closed and twenty open. Expect 17 passes, no failure and nine notes. The legacy command should have just one failure, the old height rule. Inspect the failure and the 40 records rather than accepting an arbitrary nonzero code.

The original side-by-side comparison ran with HEAD at FIX, using the two versions of the test separately. The raw report includes HEAD, so another commit changes the report hash even with identical game files. The XR results in [the report](kit/mail/lead-1051-carry.md#the-old-position-check) refer to that original comparison. Do not overwrite an existing record.

### Replay the saved visits

Local evidence only. In the BASE game root set REV to OLD, HOLD to "$W/hold433a" and DROP to "$W/spill432b". In the fixed game root use FIX, "$W/hold433b" and "$W/spill433b". Run in each root, keeping Q and W as above:

```sh
node "$Q/carry-shared-live.mjs" plan "$REV"
node "$Q/carry-shared-check.mjs" hold "$HOLD" "$REV"
node "$Q/carry-shared-check.mjs" drop "$DROP" "$REV"
```

Hold commands: `0696b7309215e02fa54ecd612e7bd7b98501da32853bbdd58788811c79eb2681`. Drop commands: `76a7810a56e3905a832f05557310c5e335222453ddaf090c60ca312892c22654`. The hold records include a turn, a same-place recovery and a separate release at a new grip. Check the position of the foot in the rendered rig and the movement step independently. Do not require that a picture partway through a turn have the final angle. On the still drop, measure at release, before adding the first fall of 2.725 mm. A slow or stopped launch is not sufficient if it starts at the wrong point.

In the records root, use four visits followed by eight text reports, each with the original JSON and its digest. The archived body and XR checks use the other order: all four control reports first, then all four R575 reports. Use the unchanged legacy failure as the second R575 report, not the corrected default.

```sh
D=("$W"/{hold433a,hold433b,spill432b,spill433b})
node "$Q/carry-shared-pair.mjs" "${D[@]}" \
  "$W"/checks433-{holdControl,holdJoined,dropControl,dropJoined,gridControl,gridCandidate,edgeControl,edgeJoined}.out
node "$Q/carry-shared-contract.mjs" \
  "$W"/{handanchor,xranchor,xrjoin,xredge}-433before.json.gz \
  "$W"/{handanchor,xranchor,xrjoin,xredge}-433joined.json.gz
node "$Q/carry-shared-stills.mjs" "${D[@]}" read "$W/proof343"
```

Expect `Shared pair 0fc6b2f953a2eb9855c7101c2fb505ef63a1e39e848f27622c7713f466a70926 ACCEPT`, `Loss contract 9966a739f4e81ca1d6859e54736e6209b0e4b544a4f6feaf07ec598253c6c0be MATCH` and `record.json read c6ad5f473b0d94d73d4dd1fa0715a7af35ccce993290533c7aba93200028869d`. The comparisons must reject 20 and eight changes respectively. To check the prior repairs, run the four commands under [the interrupted carry](#checking-an-interrupted-carry) for tree-xr-split-cases, tree-xr-grip-timing and tree-xr-gap-keys in the fixed game root.

Only if a recording is missing, replace plan with hold or drop, passing the same revision and a new, unused directory directly under W. Use the real exclusive xrCarry job with its active PID in the game root's out/work/slot.lock/who.txt. Allow space for the recording above reserve. Keep the original comparison renderer and one browser at a time. To recreate the pictures only, replace read with write and use a fresh output directory directly under W. Do not rerender an intact visit or publish these local test roots.

## Replaying the Sculpture court chase

R576, records 375. See the [bucket, the turn and the scaffold](kit/mail/lead-1052-court.md). These are mechanical checks in emulated VR, not a Quest speed or comfort test. Use a separate checkout of these records with the game history, the locked root dependencies and the matching Chromium. Keep the clock, hearing, room, cover, view and spawn settings as shipped in the comparison game.

### Controller route from the title

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/court-xr-play.mjs sneak clatter dash early
```

[The route](tools/lib/court-xr-route.mjs) sends only head and Touch Plus controller inputs. It starts the first night with the right trigger and runs west from the Security office. In the last two movement steps at N18, use one walking step and a stop or two short steps with half the stick tilt. The second option still has a walk cue in the quarter-second rules window. Do not mute the footsteps to build the control. For both sprints take the left grip on H13 and move it across the sheet. The early route removes 75 stationary steps before looking down. It does not change speed or jump the clock.

The [separate replay](tools/lib/court-xr-play.mjs) uses the game's input, body, grip, cover, room objects, navigation and night rules. It supplies predictions, not pixels. Neither those predictions nor enemy positions drive the recorder. In this run the quiet crossing ended the sample still alive, stopping after the knock led to a catch, the later sprint ended in a catch on entry, and starting sooner got the guard into cover. Surviving a sample is not winning the night.

### Read the saved visits first

Set V to the common path prefix of the four existing visit directories. Use one slot at a time, keep the disk reserve and use a fresh sheet directory. The first command rebuilds the pinned package, checks the requests, replays the controller tapes and checks the lossless original, omission and restoration at each live sample. The second and third commands write the four sheets once and verify them without overwriting. They use only the first, ordinary view. The last command is optional and needs the two recorded flat Quest-preset controls, not a new browser run.

```sh
V="$PWD/out/work/court434"
node tools/lib/court-xr-check.mjs clatter "$V-clatter" early "$V-early" sneak "$V-sneak" dash "$V-dash"
node tools/lib/court-xr-stills.mjs "$V" write out/work/new-court-sheets
node tools/lib/court-xr-stills.mjs "$V" read out/work/new-court-sheets
node tools/lib/court-xr-flat.mjs out/work/live317-a "$V-clatter" "$V-sneak"
```

Expect `Verified court XR 8996e9214fa089278e8d3661b6c7a34c03902b0dd5acfe37e2e2140ecf03dcbd` on the archived inputs and `Compared flat and stereo d6a6234b077d51bcfd4067124353545d5641cd018302ec4c009df105df4479ae` with the old pair. A different environment or an archive mismatch is a reason to investigate, not to replace a saved recording. Inspect both eyes independently. Movement ticks, rule callbacks and rendered packets are different clocks. Do not infer a catch time from the first picture of the lunge.

### Capture only a missing visit

Use the exclusive xrCourt job runner with a live owner in `out/work/slot.lock/who.txt`, the same renderer and a new, unused destination directly under `out/work`. For example, for a missing quiet control only:

```sh
node tools/lib/court-xr-live.mjs sneak out/work/new-court-sneak
```

The other mode names are `clatter`, `dash` and `early`. Use the appropriate directory in the checker. No browser is needed for an intact set. The clatter comparison draws every packet. The other three suppress only the canvas draws of complete motionless, unsaved one-second packets on the way to the patrol. All movement steps, offscreen draws, rules, hand poses, contact and recorded samples remain. The checker rejects a skipped draw at a saved picture. Its altered-input tests operate only on separate in-memory copies after the visit. The [original distance failure](kit/mail/lead-935-noise.md#what-the-rules-established) is still a failure; never replace path length from the last node with distance from the moving figure.

## From the scaffold to the Workshop

R577. [Results and capture details](kit/mail/lead-1053-scaffold.md). This is a continuation of [the early escape](#replaying-the-sculpture-court-chase), not a save at the scaffold. Use the checkout with the game history, locked dependencies, matching Chromium, original comparison renderer and enough disk for an unused output directory. The game tree and hearing rules must stay put.

### Try the controls without a renderer

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/scaffold-xr-route.mjs quiet rush mixed
```

The [fixed controller inputs](tools/lib/scaffold-xr-route.mjs) repeat the earlier night from its title. No step reads the Listener to steer. A rules-only replay supplies predictions, not a picture.

1. From cover check Camera 1, lower the tablet and take the edge with the left grip. Slide it 151 mm to the left, then release. Wait until the guard is free. Pull the right trigger once and turn east with the right stick.
2. Set out at the same time and turn at the same corners. For quiet, use half tilt throughout. For rush, use full tilt and click to run. For mixed, use full tilt without a click, then half tilt from the mounted knight. The mixed route passes the knight 6.6 seconds earlier than quiet.
3. When the guard reaches the Workshop, centre the stick and keep the torch in the right hand. Press the reset with the left index finger until the dial instruction appears. Move to the dial, squeeze the left grip and turn the wrist through −90° until the light goes green. Let go and check Camera 1 again. The two caught runs never reach these controls.

### Check the three archived visits

Use a single slot. Set V to the common prefix, not a visit directory. Use a new output folder for the sheets. A second read must match the first byte for byte.

```sh
V="$PWD/out/work/cross435"
node tools/lib/scaffold-xr-check.mjs "$V"
node tools/lib/scaffold-xr-stills.mjs "$V" write out/work/new-scaffold-sheets
node tools/lib/scaffold-xr-stills.mjs "$V" read out/work/new-scaffold-sheets
```

Expect `Verified scaffold XR ed44834b08b8244d05f9a2ce4cea0087fc124ad3f3e67354ca8261c403ebbc91` on this archive. The [checker](tools/lib/scaffold-xr-check.mjs) rebuilds the pinned package and replays the inputs independently, without launching a browser. It checks the prior run, each hand, the one exit, stick timing, the alarm, hearing before movement, contact after movement, reset, dial, green signal, feed, black frames, title reports and negative controls. Never infer the time of a catch from the first recorded lunge. The two eyes are separate. A change on the whole-figure grid does not prove that a face is visible. The [sheets](tools/lib/scaffold-xr-stills.mjs) contain the ordinary first view only.

### Record only a missing route

Keep the existing evidence intact. The [live recorder](tools/lib/scaffold-xr-live.mjs) requires an exclusive xrCross job with its live owner in `out/work/slot.lock/who.txt`. Example for a missing mixed route only, using a new directory:

```sh
node tools/lib/scaffold-xr-live.mjs mixed out/work/new-scaffold-mixed
node tools/lib/scaffold-xr-check.mjs out/work/new-scaffold mixed
```

Select quiet, rush or mixed. Run a single visit at a time. A new visit has its own receipt. Check all three together for the matched start and patrol. The repeated recording omits only the main canvas draws of packets 3 through 207; the original arrival, the live exit and all saved pictures remain available. No hardware speed, real tracking or full-rate video claim follows from those samples.

## From the Workshop to the trolley

R578. [Sprinting and sneaking to the same hiding place](kit/mail/lead-1054-trolley.md). This continues the mixed route in [the Workshop test](#from-the-scaffold-to-the-workshop). Start from the title each time. Do not load a position, set a patrol target or unlock a hiding place. The closed spray booth is part of this night.

### Take the same path at two speeds

Use the original game history, installed lockfile dependencies, the comparison Chromium and its original renderer. This first command checks the game tree. The next runs just the [controller plan](tools/lib/trolley-xr-route.mjs) through the [independent movement model](tools/lib/trolley-xr-play.mjs), without pictures.

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/trolley-xr-route.mjs
```

1. Repeat the first 383 input packets from the Workshop success. Lower Camera 1. Keep the flashlight on in the right hand. Turn with the stick, clear the worktable and the paint tins, and leave through the Workshop door into the Service corridor.
2. Turn west and aim for the trolley under the dust sheet. For rush, push the stick fully, click to sprint and click again after the stationary turn. For quiet, keep the tilt at half without clicking. Neither route steers from the current position of a creature.
3. If still alive, centre the stick, turn toward the trolley, crouch and look down. Close the left glove 160 mm short and move it to the grip without releasing. Let go, then squeeze in place. With the guard hidden, check Camera 1 before and after the next fault. Lower the tablet.

### Verify the two trolley visits

Use a single exclusive slot. V is the common prefix of two local recording folders. Supply an unused output directory for the first picture pass and that same directory for the second.

```sh
V="$PWD/out/work/trolley436"
node tools/lib/trolley-xr-check.mjs "$V"
node tools/lib/trolley-xr-stills.mjs "$V" write out/work/new-trolley-sheets
node tools/lib/trolley-xr-stills.mjs "$V" read out/work/new-trolley-sheets
```

Expected from this archive: `Verified trolley XR 7c92370899dea5428bc3b81214eb8a3c1c489eccc1be57ab218dcb8e308fc42a`. The [checker](tools/lib/trolley-xr-check.mjs) rebuilds the game package, replays the original controller stream, checks the previous repair, compares the two paths at equal distances and checks the guard, hands and three creatures against the recordings. Separate the earlier pass of the trolley on the way to the Workshop from its focus on the return. Check three independent signals: the movement step with focus, the first saved prompt, and a fresh grip. Only the last can request entry.

Hearing uses the previous position of the Listener. Contact uses its position after movement. The picture uses a separate interpolated position. The shortest direct distance while hidden and the shortest walkable path occur on different updates. For tablet range, use the hiding node and the Lamplighter's position before it moves. Compare both eyes with the ordinary view restored before treating a difference as visible. A projected head, a music request, a black frame or a lunge is not proof of a visible warning. The [JPGs](tools/lib/trolley-xr-stills.mjs) use the original view only.

### Record only if a trolley visit is missing

Run [the recorder](tools/lib/trolley-xr-live.mjs) once per missing visit, one browser at a time. An exclusive xrTrolley job must own `out/work/slot.lock/who.txt`. Select rush or quiet. Example for a missing quiet visit, not an instruction to overwrite the archive:

```sh
node tools/lib/trolley-xr-live.mjs quiet out/work/new-trolley-quiet
node tools/lib/trolley-xr-check.mjs out/work/new-trolley quiet
```

Keep every new receipt separately. Run the checker with just the prefix to compare both routes. In this replay only the main canvas draws for repeated packets 3 through 381 are omitted. All inputs, body and rules updates, camera targets, the end of the repair, both new routes and every saved eye pair retain their original order. The pictures are samples, not a continuous video or a physical Quest test.

## From the trolley to the Armour hall

R579. [Leaving cover, getting caught or resetting the motion sensor](kit/mail/lead-1055-armour.md). Continue [the quiet approach to the trolley](#from-the-workshop-to-the-trolley) with the two original patrols and the Workshop already fixed. Each run starts at the title, not in hiding. The fixed seed and game tree matter. Do not force a fault, a creature, a hiding place or the clock.

### Compare five departures

Use the lockfile dependencies and the original game history. The [controller itinerary](tools/lib/armour-xr-route.mjs) plays the movement, hands, props and simulation without launching a browser. The same first 501 input packets must take the guard to step 17192 on every route.

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/armour-xr-route.mjs
```

1. From under the dust sheet, squeeze with the left hand 160 mm from the grip and move the closed hand onto it. Release and squeeze again. Check the single exit, the black transition, the first free step and the later offer to hide again. Stand with a stick click and turn west. Leave the right flashlight off.
2. For `run`, `walk` and `sneak`, leave immediately. Take the same corridor line at full tilt with a click, full tilt without a click or half tilt. For `glance`, repeat the sprint and also look back as the stick turns at the north door. Compare the last two saved views before contact with the lunge, blackout, return to title and night report.
3. For `pass`, wait another 18 seconds under the sheet before reaching out. Walk down the corridor and through the north door. Stop beside the cannon, wait for the patrol and sprint in two legs. Ease off on the approach. Keep each hand open. Bring the left index finger to 1, 5, 9 and Enter, lifting between presses. Check Camera 1, then lower it. These changes act together. This is not a test of the delay alone.

### Check the two Armour hall visits

Use one exclusive job at a time. Set V to the common prefix of the two original folders, with `-glance` and `-pass` omitted. Use a new output folder for the first JPG command and the same folder for its exact reread.

```sh
V="$PWD/out/work/armour437"
node tools/lib/armour-xr-check.mjs "$V"
node tools/lib/armour-xr-stills.mjs "$V" write out/work/new-armour-sheets
node tools/lib/armour-xr-stills.mjs "$V" read out/work/new-armour-sheets
```

Expected from this archive: `Verified Armour XR d782baeae9bc35472113eee729bf381d9185aef79414f8e719b0eb9b0036d476`. The [checker](tools/lib/armour-xr-check.mjs) rebuilds the package and compares the inputs, two controllers, game, cue requests, four real keys, tablet and outcome. The [movement check](tools/lib/armour-xr-trace.mjs) compares every running step with every other walking step along the common path. Check hearing before movement, contact after movement and the displayed position between updates separately.

For the [stereo check](tools/lib/armour-xr-sight.mjs), compare the normal frame with the same instant without that creature's meshes, then check the restored frame. Room light alone does not count as seeing its head. Use the Listener on the sprint and the Lamplighter on the delayed route. The [stills](tools/lib/armour-xr-stills.mjs) use only the first ordinary view. These are samples, not a video, a physical headset test or a reaction-time measurement.

### Record a missing Armour hall visit

The [recorder](tools/lib/armour-xr-live.mjs) needs the original comparison Chromium and renderer, a fresh directory and an exclusive xrArmour job owning `out/work/slot.lock/who.txt`. Run one browser at a time. Example only for a missing `pass` visit:

```sh
node tools/lib/armour-xr-live.mjs pass out/work/new-armour-pass
node tools/lib/armour-xr-check.mjs out/work/new-armour pass
```

Keep both outputs. Do not overwrite an existing visit. Repeated packets 3 through 499 skip only the main canvas draws. The game still processes every input, body step, rule update and offscreen target. The continuation keeps all its draws.

## From the Armour hall keypad to the sentry box

R580. [Sprinting to the sentry box or waiting outside](kit/mail/lead-1056-sentry.md). Continue [the successful keypad visit](#from-the-trolley-to-the-armour-hall) from the original title input. Keep the Workshop and motion sensor repairs, the two patrols, the light switches and the night clock. The sentry box is available on this night. The campaign tent is not.

### Compare the approaches

Use the locked dependencies, original game history and [controller sequences](tools/lib/sentry-xr-route.mjs). The [input driver](tools/lib/sentry-xr-play.mjs) uses the actual body, hands, grips and night logic. It does not draw pictures or measure hardware.

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/sentry-xr-route.mjs
```

1. Start Night 1 with seed 19 from the title using the same 664 input packets through movement step 20827. Turn north after lowering the tablet. Leave the right flashlight off.
2. On `wall`, run straight ahead. Keep pressing forward after meeting the armour, then make the left-hand movements without correcting the approach. Wait outside. Raise the tablet with X, lower it with a second press and look back. Check the Statue's first sight, pursuit, catch and report. Compare with `dark`, the same controls minus those two presses.
3. On `dash`, step right before the run and step left again after passing all three suits. Look down and squeeze on the edge. Pull halfway, release and wait for it to return. Grip again and follow the arc through the 200 mm threshold. Check the single use, the fade, the view through the slit and the exit grip. Compare with `quiet`, the same path at half tilt without the run click.
4. From cover, raise the tablet before the next fault. Select Camera 3, watch it fail, then select Camera 4. Check the fault location, not just the camera number. Lower the tablet and keep both sticks neutral through the last sample. Leave the recorder broken.

### Check both sentry visits

Use one job at a time. Set V to the common prefix of the two original recording directories, omitting `-wall` and `-dash`. Use a fresh output folder for the first JPG command and the same folder for the reread.

```sh
V="$PWD/out/work/sentry438"
node tools/lib/sentry-xr-check.mjs "$V"
node tools/lib/sentry-xr-stills.mjs "$V" write out/work/new-sentry-sheets
node tools/lib/sentry-xr-stills.mjs "$V" read out/work/new-sentry-sheets
```

Expected from the archived pair: `Verified Sentry XR d1ecbec4b7691d7c6c0608e2b415749df67b1ac26fc1eecff270372f6a3f8856`. The [checker](tools/lib/sentry-xr-check.mjs) compares the local package, controls, hands, door, tablet, cue requests and night. [Reintegrate the sticks](tools/lib/sentry-xr-trace.mjs) on the walkable grid, including the commands that made no forward progress. Check the doorway against the hinge, not just the command sent by the hand.

The [eye check](tools/lib/sentry-xr-sight.mjs) uses an ordinary frame, a redraw with the Statue meshes left out and a restored frame. Camera 3 refreshed during the redraw at step 31894. Verify the changed area and retain all three frames, but exclude that comparison. Projection is not a sighting. No comparison proves a player had time to react. The [four JPGs](tools/lib/sentry-xr-stills.mjs) use only ordinary frames. They are not a video.

### Record a missing sentry visit

The [recorder](tools/lib/sentry-xr-live.mjs) requires the original comparison Chromium and renderer and an exclusive xrSentry job owning `out/work/slot.lock/who.txt`. Example for a missing `dash` visit only:

```sh
node tools/lib/sentry-xr-live.mjs dash out/work/new-sentry-dash
node tools/lib/sentry-xr-check.mjs out/work/new-sentry dash
```

Do not replace any existing visit. The recorder omits main-canvas draws only for unphotographed packets 3 through 662 and selected one-second waits at rest before the third wake. It preserves every game step, controller input, rules callback and offscreen target. No clock jumps, checkpoint loads, forced hiding, forced alarms or actor placement.

## From the sentry box to the Security office

R581. [Two ways out of the sentry box](kit/mail/lead-1057-return.md). Start from the title and keep every input of [the survivor in H11](#from-the-armour-hall-keypad-to-the-sentry-box). Compare leaving now with staying inside another 36 seconds. Neither route resets the clock, teleports the guard, moves a creature or sets a repair flag.

### Repeat the office routes

Use the locked dependencies and the same game files. Run the six [controller sequences](tools/lib/return-xr-route.mjs) with the unchanged [input driver](tools/lib/sentry-xr-play.mjs). These are game steps and rules callbacks, not pictures or a headset benchmark.

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public index.html package.json package-lock.json vite.config.js
node tools/lib/return-xr-route.mjs
```

1. Start Night 1 with seed 19. Keep all 914 packets through step 32521 at 542 s. The guard is hidden in H11, the Workshop and Armour hall repairs are complete, the office recorder is down and all three creatures are patrolling.
2. On `rush`, reach down for the inside edge with the left glove. Squeeze, push 149 mm, hold, then push to 151 mm and let go. As the exit finishes, step sideways and sprint with the light off. Follow the Statue with the head. Keep the catch, blackout and title.
3. On `wait`, stay still for 36 s before the identical inputs. Keep running past the suits and cannon, through D15 into the Sculpture court and D20 to the Security office. Turn to the recorder at the end of the desk. Use the left index finger, not the grip or trigger. Try a 5 mm press first, then hold 8 mm for eight seconds. Lift the finger. Raise the tablet with X. Check Camera 4, change to Camera 5 with Y, then lower the tablet with X.
4. Check three input-only controls. On `beam`, press the right trigger on the first moving step of `rush`. On `sooner`, shorten the rest to 24 seconds. On `short`, keep the 36-second rest but press just 5 mm throughout. Do not change anything else to make an attempt succeed.
5. For the last input-only control, `stay`, copy all 1,069 packets of `wait` and hold the last neutral pose until dawn or contact. Confirm the repair persists. This is not a third VR recording.

### Check both office visits

Use the common prefix of the saved `-rush` and `-wait` directories, one job at a time. Use a new output directory for the JPGs, then read it back.

```sh
V="$PWD/out/work/return439"
node tools/lib/return-xr-check.mjs "$V"
node tools/lib/return-xr-stills.mjs "$V" write out/work/new-office-sheets
node tools/lib/return-xr-stills.mjs "$V" read out/work/new-office-sheets
```

Expected for the archived pair: `Verified Return XR 65d25f7a58fd5c5a79446f9f7660c5be45257a26e97be502b261f81de94434f7`. The [route check](tools/lib/return-xr-trace.mjs) reconstructs individual strides on the walkable grid and checks both doorway margins. The [hand and camera check](tools/lib/return-xr-check.mjs) compares the hand with the moving grip, then the fingertip with the unpressed button. Check the work ticks, status light, alarm, tablet text and fresh render of each camera separately. A green signal alone is not a working picture.

The [sight check](tools/lib/return-xr-sight.mjs) compares the original eye pair, a redraw without the Statue and a restored pair. A projected head alone is not advance warning. Keep the last stride even though it misses the contrast target. The [four JPGs](tools/lib/return-xr-stills.mjs) use only first draws, not the diagnostic redraws.

Check the tablet refresh separately. At step 36266 the Camera 4 feed count goes 8, 8, 9, 9 and all three RGB images match. At 36327 Camera 5 goes 10, 10, 11, 11. The masked redraw updates the feed; restoring the Statue does not redraw the feed again. The last two images match each other, not the first. Keep the first picture for the player, verify the 763 / 705 changed pixels on the left / right tablet images, and exclude only this night sample from direct sight. Reject any other mismatch. Do not count a figure on a remote camera as visible in the office.

### Record a missing office visit

Keep existing visits intact. The [recorder](tools/lib/return-xr-live.mjs) requires the same comparison Chromium and renderer and an exclusive xrReturn job owning `out/work/slot.lock/who.txt`. For example, if only the waiting visit is missing:

```sh
node tools/lib/return-xr-live.mjs wait out/work/new-office-wait
node tools/lib/return-xr-check.mjs out/work/new-office wait
```

The recorder skips main-canvas draws for unphotographed packets indexed 3 through 912 of the shared history and the first 35 one-second rests on the waiting route. The original controls, offscreen targets, movement, patrols, clock and rules still run. This is an instrumented replay, not a frame-rate test or a continuous movie.

## From the Security office recorder to dawn

R582. [Play this night with controllers](README.md) using the spoiler walkthrough, or [inspect both endings](kit/mail/lead-1058-vigil.md). The same guard finishes the Workshop reset and dial, the Armour hall keypad and the Security office restart. The question is where to spend the last hour on the tablet clock.

### Replay the last choice

Keep the locked dependencies and the same game. These three [controller tapes](tools/lib/vigil-xr-route.mjs) run from the title, not a checkpoint. The separate [input replay](tools/lib/vigil-xr-play.mjs) runs the game rules and movement, not WebXR or a display benchmark.

```sh
git diff --exit-code 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab -- src config data public pipeline index.html package.json package-lock.json vite.config.js
node tools/lib/vigil-xr-route.mjs locker short stay
```

1. Start Night 1 on seed 19 with the right trigger. Keep [the delayed return to the recorder](#from-the-sentry-box-to-the-security-office) through the first 1,069 packets and 2,426 rules callbacks. The guard is free, with the tablet down, light off, all three faults fixed and six earlier uses of hiding places (three entries and three exits).
2. On `locker`, back away from the rack. Turn left and sneak west across the office. Turn left again and approach the middle locker. Squeeze 141 mm from the handle, bring the closed hand to it, then open and squeeze again. Follow the hinge to 199 mm. Wait through a rules check. Pull to 201 mm and let go. Look through the slat, turn the head 80° to the right at 685.5 s and look ahead again. Keep the last minute, dawn, front doors and report.
3. On `short`, stop at 199 mm instead. Keep every other input, including the head turn, on the same schedule. Compare the earlier body steps, the three patrols through the end, the hide count and the report. This is an input replay only. It is not a third captured visit.
4. On `stay`, do not leave the recorder. Keep the old neutral inputs, even their original packet lengths. Identify the start of pursuit and contact in the rules, not from the first catch image. Check the flicker, blackout, title and night report.

### Check the two endings

Use the common prefix of the saved `-locker` and `-stay` directories. Run one command at a time and choose a **new** empty output path for the JPGs. The writer creates the directory. The reader then reconstructs and compares its contents.

```sh
V="$PWD/out/work/watch440"
node tools/lib/vigil-xr-check.mjs "$V"
node tools/lib/vigil-xr-stills.mjs "$V" write out/work/new-vigil-sheets
node tools/lib/vigil-xr-stills.mjs "$V" read out/work/new-vigil-sheets
```

Expected on the original pair: `Verified Vigil XR 1eccf0eddc8e7887b114051bd164820a7708aefb611d08ce6503eb618b851145`. The [movement check](tools/lib/vigil-xr-trace.mjs) integrates every step on the walkable grid. The [locker check](tools/lib/vigil-xr-locker.mjs) follows the glove, moving handle, input request, entry and sight line from cover. It also checks the door chain and return to title. The [ending check](tools/lib/vigil-xr-check.mjs) verifies the lost night separately and rejects altered copies of the evidence.

The [sight check](tools/lib/vigil-xr-sight.mjs) compares the original draw, a redraw with the Statue removed and a restored draw in each eye. Count only a paired, contrasting head in night play as a two-eye warning. A patrol coordinate, an actor behind a wall or a lunge after contact is not a warning. The [four picture sheets](tools/lib/vigil-xr-stills.mjs) use first draws only.

### Record a missing ending

Never overwrite an intact visit. The [local recorder](tools/lib/vigil-xr-live.mjs) requires the original comparison browser, renderer and an exclusive `xrWatch` job with its live owner in `out/work/slot.lock/who.txt`. On a fresh pair, use one unused prefix and run sequentially. For a missing branch, run just its recording command with a fresh path. Give the checker a common prefix with both visits present.

```sh
node tools/lib/vigil-xr-live.mjs locker out/work/new-vigil-locker
node tools/lib/vigil-xr-live.mjs stay out/work/new-vigil-stay
node tools/lib/vigil-xr-check.mjs out/work/new-vigil
```

The recorder omits main-canvas draws for packets 3 through 1067 of the already checked route and selected unsampled still poses during the wait. The player inputs, rules, offscreen targets and movement still run. The first draw in each interrupted packet can already be partway into the ending. Keep its actual age. This is not continuous footage, an audio recording or a physical headset result.

## Office locker turn in both eyes

R583 changes where the entry instruction sits, not how the guard opens the door. See [what changed and what remains untested](kit/mail/lead-1059-locker.md) and [the original two endings](kit/mail/lead-1058-vigil.md). The playable controller route is in the [walkthrough](README.md). These checks use the earlier unmodified visits plus new captures of the same inputs. They are not a timed headset benchmark.

### Reproduce the turn

1. Use Night 1, seed 19. Follow the [original route](#from-the-security-office-recorder-to-dawn) through the third repair. Put the tablet and flashlight down. Back away from the recorder, sneak across the office, then turn toward the middle locker. Keep the turn and grip inputs even if the instruction moves.
2. Check the prompt during the turn at steps 36782, 36792, 36802 and 36812. Keep the approach at 36842. Compare the full edges of each eye separately. Do not treat the edge of a transparent board as a clipped word.
3. Miss the handle with the first squeeze. Hold the grip closed as the hand moves to the handle, then release and squeeze again. Pull the door toward you. Check the handle at 100 mm, the pause at 199 mm and the actual 201 mm pull. Keep the hide, fade, view from cover and report. The short pull is a separate controller-only test.
4. In the other visit leave the guard at the recorder. Keep pursuit, lunge, blackout and title. A visible lunge does not establish that the guard saw a threat before contact.

### Check saved visits

Run from the repository with the R583 game sources, installed dependencies and the private test directories. The two prefixes identify pairs of folders with `-locker` and `-stay` suffixes, not individual files. Use an unused output directory for the sheets. Run the commands one at a time.

```sh
A="$PWD/out/work/watch440"
B="$PWD/out/work/cue441"
P="$PWD/out/work/new-locker-plates"
node tools/lib/locker-cue-board.mjs
node tools/lib/locker-cue-check.mjs "$A" "$B"
node tools/lib/locker-cue-clearance.mjs "$A" "$B"
node tools/lib/locker-cue-stills.mjs "$A" "$B" write "$P"
node tools/lib/locker-cue-stills.mjs "$A" "$B" read "$P"
```

Expected for the saved pair: `Verified Locker Cue dc952104f9360dfc9e7a5c5008a02e5cb028bb5d890eaa87cf14005e6e82ecfa` and `Independent locker clearance ea2a86ee7911fabb647794d65b64105f423320be9a309e1a99eef0496f9971a4`. A fresh capture can have a different absolute display clock. Keep the old visits and compare the step sequence, inputs, results and pixels, not just a report hash.

The [placement test](tools/lib/locker-cue-board.mjs) drives the real prompt logic through turns in both directions and across wraparound. The [route comparison](tools/lib/locker-cue-check.mjs) validates the original picture counters before subtracting the cost of additional draws. The [pixel check](tools/lib/locker-cue-pixels.mjs) compares text and three sets of objects with each layer drawn and omitted. The [independent reader](tools/lib/locker-cue-clearance.mjs) measures distances using separate masks per eye. A missing subject has no distance, not a passing score. The [sheet writer](tools/lib/locker-cue-stills.mjs) never shows a diagnostic redraw in place of the player's view.

### Rebuild a missing candidate recording

The [recorder](tools/lib/locker-cue-live.mjs) requires the original saved visits and their exact hashes. It also requires a live, exclusive `xrCue` owner in `out/work/slot.lock/who.txt`. Start with a fresh prefix under `out/work`. Run only a missing visit. Never repeat an intact recording. Preserve the matching R582 directory: the new capture references exact matching WebPs there by name, never by appearance.

```sh
node tools/lib/locker-cue-live.mjs plan
node tools/lib/locker-cue-live.mjs locker "$A-locker" "$PWD/out/work/new-cue-locker"
node tools/lib/locker-cue-live.mjs stay "$A-stay" "$PWD/out/work/new-cue-stay"
```

Run the checks with a common prefix for both completed directories. Keep the comparison browser for these matched tests. Follow the [GPU rule](kit/addenda/02-cloud-gpu.md) on a render failure, recording the change of renderer rather than treating its pixels as the same control.

## Sentry box exit in both eyes

R584 moves the exit instruction away from the hand inside the Armour hall sentry box. The player still has to push. See [the measurements](kit/mail/lead-1060-sentry-exit.md), [the original run](#from-the-sentry-box-to-the-security-office) and [how to play](README.md).

### Reproduce the two departures

1. Start Night 1 with seed 19 and the flashlight assigned to the right hand. Repeat the route through the Workshop repair, trolley, keypad and sentry box. After the recorder fails, lower the tablet. Stay in the box with the light off. Do not move the guard, place the Statue or skip the patrol.
2. In the first visit, grip the inside edge with the left controller. Push 149 mm. The grip and lettering should be separate in both eyes. Continue to 151 mm. The edge stops at 150 mm and the exit request count should increase by one, not two. Check the last held picture separately from the first picture with the grip open.
3. Leave, turn and run past the armour. Keep the last steps before the Statue catches the guard, then the lunge, blackout and night report. Do not count the lunge as a warning.
4. In the second visit stay put for another 36 seconds before the same push. Leave the box, pass the cannon and cross the Sculpture court. Hold Restart in the office until the light turns green. Check Cameras 4 and 5. The test ends in the office, not at dawn.

### Check the saved sentry visits

Use the R584 game tree with dependencies and the private recordings. A, B and C are folder prefixes, each with a `-rush` and a `-wait` directory. Use a new directory for P. Run from the repository root, one command at a time.

```sh
A="$PWD/out/work/return439"
B="$PWD/out/work/before442"
C="$PWD/out/work/after442"
P="$PWD/out/work/new-sentry-plates"
G=d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15
T=b573f303743e5ccb7161dc06b2cd4bc1a98f8afd
node tools/lib/sentry-exit-board.mjs "$B-rush"
node tools/lib/sentry-exit-check.mjs "$A" "$B" "$C" "$G" "$T"
node tools/lib/sentry-exit-clearance.mjs "$A" "$B" "$C"
node tools/lib/sentry-exit-stills.mjs "$A" "$B" "$C" write "$P"
node tools/lib/sentry-exit-stills.mjs "$A" "$B" "$C" read "$P"
```

Saved results: `Verified sentry exit after 249be38d5f558fb16dad34cbbfad71fe597884f97ba2cb9446d68a15229ca6eb` and `Independent sentry clearance 4bf058ba7ba76f9cce1fc8defe69adc8aac0b2d88ccbfe5aaa9c5062d18b1037`. The [placement test](tools/lib/sentry-exit-board.mjs) covers both hand assignments. The [route comparison](tools/lib/sentry-exit-check.mjs) checks the actual left-hand controller inputs, simulation, timing and all the previously saved pictures. The [pixel reader](tools/lib/sentry-exit-pixels.mjs) and [independent check](tools/lib/sentry-exit-clearance.mjs) separate the words, grip, gloves and Statue. An absent subject has no distance measurement. The [picture writer](tools/lib/sentry-exit-stills.mjs) uses the original player view, never an omission test.

### If a sentry recording is missing

Keep the originals. Matching files are referenced by name and digest in A; they are not missing from B or C. Only rerun a missing visit. Use the same comparison browser, an exclusive `xrDoor` slot, an unused output directory under `out/work` and the [recorder](tools/lib/sentry-exit-live.mjs) from this revision. For a baseline, run from a checkout of game b810b1dfedf69a58e569bda02010f95368753e95 with its assets. For the changed visit, run from d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15. Set ROOT to the checkout containing these tools and use absolute paths for all the prefixes. Set M to `rush` or `wait` and NEW to the new prefix.

```sh
# Baseline only, stops just outside the box:
node "$ROOT/tools/lib/sentry-exit-live.mjs" "$M" before "$A-$M" "$NEW-$M"
# Changed game only, through the visit's original ending:
node "$ROOT/tools/lib/sentry-exit-live.mjs" "$M" after "$A-$M" "$NEW-$M" "$G" "$T"
```

Compare the recorded poses and outcomes, not only a digest: the absolute display clock can differ between sessions. Follow the [cloud GPU rule](kit/addenda/02-cloud-gpu.md) on a render failure. A change of renderer is a different comparison, not a substitute for the saved pixels.

## Statue catch after the sentry box sprint

R585 keeps the VR camera under the player's control. When the player looks up, the Statue now takes on that upward tilt as it lunges, instead of lifting its head a second time during the initial turn. Compare the [two-eye results](kit/mail/lead-1061-statue-return.md), [the previous push and release](#sentry-box-exit-in-both-eyes) and [the controller route](#from-the-sentry-box-to-the-security-office). The last warning and the catch are separate checks.

### Play the two exits

1. Follow the Night 1, seed 19 route with the flashlight in the right hand. Fix the Workshop controls and Armour hall keypad. In the sentry box, check the failed recorder on the tablet and lower it. Keep the flashlight off.
2. Push the inner handle with the left grip, moving from 149 to 151 mm. Let go and sprint past the armour. On the recorded path the Statue hunts at 544.5 s and catches the guard at 545.5 s. Watch the top of each eye on the last stride and the first flash. Do not count a flash after contact as advance warning.
3. Look for movement as the beam cuts out and a close head when it returns. The hit cue belongs to the end of the lunge. Check the cut to black and the report on the title screen. The two earlier repairs should still count.
4. In a separate run, spend 36 more seconds inside the sentry box before the same push. Run past the cannon and across the court. Hold the recorder button until the light turns green. Check the restored view on Camera 4 and switch to Camera 5. This check ends in the office, not at dawn.

### Verify the stored catch and escape

Use the R585 game tree with its dependencies. ROOT contains the checks from the records commit and the retained, private recordings. The [reader](tools/lib/statue-return-live.mjs) follows exact file references from `lunge443` to `after442` and then `return439`. Keep the `-rush` and `-wait` folders for all three. Work from the game root with only one heavy check at a time. Choose a new output folder for P.

```sh
G=56f06c8e38633a698564ca41e527f3b6e8b6d6dc
T=6ca0c8e9e959bb674f1bdc925e681e35252c1800
A="$ROOT/out/work/lunge443"
P="$ROOT/out/work/new-statue-plates"
node "$ROOT/tools/lib/statue-return-check.mjs" "$A" "$G" "$T"
# From ROOT, where the older recordings are kept:
node tools/lib/statue-return-contrast.mjs "$A"
node tools/lib/statue-return-stills.mjs "$A" write "$P"
node tools/lib/statue-return-stills.mjs "$A" read "$P"
node tools/lib/statue-return-sweep.mjs
```

The [route comparison](tools/lib/statue-return-check.mjs) produced `Verified Statue return both 4f2eac4b8e2509f3ab8cd7aff8bc7724748ab0261ae7e3bbd1939ba2cd526802`. It checks the traces against the original controls, the six simulated outcomes, both eyes and the game tree. The [pixel check](tools/lib/statue-return-pixels.mjs) keeps a missing head distinct from a weak signal or the tablet's refresh. The [independent count](tools/lib/statue-return-contrast.mjs) produced `Independent head contrast 519be6c3fe66310f7e6a11d0c409b0a6da16f036e8c0def5c0e1b5b6ca2dbd19`. It counts complete four-pixel squares inside the projected head without using the first reader. The [tilt sweep](tools/lib/statue-return-sweep.mjs) uses a rigid test object. The [picture writer](tools/lib/statue-return-stills.mjs) uses the normal eye images, not the omission tests.

### If a Statue visit is lost

Do not rerun an intact visit. From the original game tree, use the same comparison renderer, an exclusive `xrLunge` slot and an unused prefix NEW under `$ROOT/out/work`. Set M to `rush` or `wait`. Keep both earlier versions available for comparison.

```sh
node "$ROOT/tools/lib/statue-return-live.mjs" plan "$NEW" "$G" "$T"
node "$ROOT/tools/lib/statue-return-live.mjs" "$M" "$NEW" "$G" "$T"
```

Do not overwrite an existing record or use a redraw with the creature removed as a gameplay view. Compare recorded actions and relative timings rather than relying on a new file hash. A different display clock at startup can change that hash. Use the [cloud GPU rule](kit/addenda/02-cloud-gpu.md) for a failed render or work needing a card, without replacing the software baseline.
