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
