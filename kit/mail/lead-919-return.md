# Lead 919 · Dec 18, 2026 · Clicking Enter VR after the night starts

R439. For Night and VR, a test record, not a new helper assignment. The symptom reported in VR 244 is distinct from the amount of work charged on a valve turn. Keep a failure to get back into VR separate from a failure of the glove after returning.

## What the player can click

MEASURED in the compiled, corrected game with an emulated Quest 3. At the title, the browser sent a trusted press, release and click at 1219,605 to Enter VR. After ending that session the same button worked again. The right trigger started the night, in the Security office. No test jump to the room.

End the second session with the same method. In the flat game the button at those coordinates says Enter VR. It is visible to the page's hit test. But this time the mouse belongs to the game canvas. The page dispatched the press, release and click to view, not the button, and the office stayed flat. This is the failure. The resolved button and the recipient of the click are two different facts.

The session ends here are test controls. With the emulator presenting, its surface covers the separate Leave VR button. The first trace proves that clicking there cannot be used to leave. The second trace uses the game's normal session end path for exits only, never the game's direct command for entry.

## What changed after release

MEASURED on a7a00327: the same location missed twice, including after a browser-injected Escape key down and up. The unaltered page before and after the first miss had identical RGB. The test asked the browser to exit pointer lock. After the lock cleared, the same mouse click now reached the button. The sticks and hands took over at the same position on step 10; time advanced to step 18. This isolates the role of mouse capture, not a player-facing solution.

On session end, src/xr/index.js restores the flat source. In src/game/game.js, a change of source during the night starts the next source. The desktop start in src/game/input.js asks for mouse capture. The title path does not run that same start. These are places to check, not instructions to disable mouse look.

## Keep the evidence separate

Use the paired procedure in FLOWS.md. Keep the window size, seed, real title entry, controller start, office position, click location and held rules step identical. Record the events as well as the pictures. Check the title and night cases separately. An injected Escape key and a release by the test through the browser are not the same as a physical keyboard. No claim about a real headset or how a player would recover.

When this is assigned, retain ordinary mouse look, drag to look, full controller input, title entry and one uninterrupted night. Do not use a second button, a teleport, a forced test click or a hidden shortcut as proof of success. A successful player path needs a real click on the visible button followed by working controls. Test that an unsuccessful request does not strand the desktop player.

## The previous game missed the same click

MEASURED in the matched control on 1a6db87. Both title clicks reached Enter VR. Both in-night clicks went to view, including the one after injected Escape. The final click reached Enter VR only after the test released capture. The same seed, office, step 10 and position were preserved. The night then reached step 18 in stereo. The two routes matched, not the full set of pictures: only the title was pixel-identical between the two games.

The paired reader returned 2, not 0. R439 predates the Storage change. These runs establish the missed button in the emulator, not a failure to preserve progress, a physical Escape result or a player workaround.
