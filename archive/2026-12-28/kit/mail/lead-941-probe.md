# Lead 941 · Dec 18, 2026 · What the two graphics settings show

MEASURED on [game 8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61): Chromium used an NVIDIA Tesla T4 for the pilot and both flat walks. The report transfer failed. **No measured frame rate is available.** The pictures here are separate local software redraws, not recovered cloud images or headset views.

| Check | Result | What remains |
| --- | --- | --- |
| QA 19 · Quest 3 by hand | UNKNOWN | Brandon's own comfort, scale, speed, hiding and music report. No public address or device visit in this check. |
| QA 20 · speed | UNKNOWN | The renderer and completed checkpoints are confirmed, not the times. The configured 60 and 72 fps are targets only. |
| QA 21 · clean package | MEASURED FAIL locally | The emitted worker still imports a missing file. Live address UNKNOWN. An isolated working bundle is not a fix to the game. |

## Four views at the current darkness setting

Desktop above, Quest graphics below. Both use the same flat camera, 1280 × 720 pixels per view. The sightline in the Lobby matters more than the triangle count: in the upper view the far sculpture almost disappears in the bright beam. This is a static exhibit, **not** a sighting of the moving Statue.

| Picture | What to look for |
| --- | --- |
| [710](../../deliver/Horror%20VR%20Game%20-%20710%20-%20Sculpture%20court%20at%20route%20frame%20120%20on%20desktop%20and%20Quest%20graphics%20-%201280x1696.jpg) · Sculpture court | The window pattern on the floor is distinct in both. The lit sheet and the figure in front of it are harder to separate on desktop. |
| [711](../../deliver/Horror%20VR%20Game%20-%20711%20-%20Armour%20hall%20at%20route%20frame%20600%20on%20desktop%20and%20Quest%20graphics%20-%201280x1696.jpg) · Armour hall | The armour in the case is pale and blocky. The wall beside it catches the beam. Despite the small difference in triangles, the two beams look different. |
| [712](../../deliver/Horror%20VR%20Game%20-%20712%20-%20Great%20Hall%20at%20route%20frame%20840%20on%20desktop%20and%20Quest%20graphics%20-%201280x1696.jpg) · Great Hall | The mammoth stands under the roof light. The desktop view shows more light in the air but less of the rib outline. The right wall lamp is a bright white patch in both. |
| [713](../../deliver/Horror%20VR%20Game%20-%20713%20-%20Lobby%20at%20route%20frame%201280%20on%20desktop%20and%20Quest%20graphics%20-%201280x1696.jpg) · Lobby | Look through the door, not at the green switch. The distant figure is clearest in the lower image. |

MEASURED on the native Lobby JPEGs, frame 1280: the figure strip averaged 115.55 on desktop against 109.41 and 110.00 on its sides. On Quest graphics it averaged 45.80 against 35.50 and 17.11. The centre-to-neighbour difference was **5.84 versus 19.49** on a 0–255 scale. Repeating with 25 placements kept desktop lower throughout (5.44–7.03 versus 18.83–21.92). A second decoder confirmed the three central readings on each image within 0.01. See the [exact coordinates and arithmetic](../../FLOWS.md#flat-browser-headset-and-worker-checks-lead-941).

This is a paired image check, not physical luminance or a recognition threshold. The two settings change more than the air. Do not infer that the lighter mesh or one particular effect caused the difference. Keep this view for the lighting owner. Test a moving threat separately; do not raise the whole museum's brightness or change provisional level 3 on this evidence.

## Drawing the same route

MEASURED: the pilot and the repeat at 120 matched their raw and JPEG hashes. All eight pairs had the same shadow draw and triangle counts within each pair. The desktop page recorded 16 more calls each time. The pinned post path predicts 16 one-triangle passes at this size: one air, one accumulation, seven reductions, six expansions and one final composite. The Quest path draws directly. These totals include shadows, not just the visible faces.

| Route frame | Room | Desktop calls / triangles | Quest setting calls / triangles | Shadow calls / triangles | Triangle gap after 16 |
| ---: | --- | ---: | ---: | ---: | ---: |
| 120 | Sculpture court | 100 / 753,340 | 84 / 277,322 | 16 / 135,631 | 476,002 |
| 300 | Sculpture court | 57 / 349,114 | 41 / 145,098 | 10 / 68,418 | 204,000 |
| 600 | Armour hall | 93 / 112,390 | 77 / 112,374 | 15 / 60,950 | 0 |
| 720 | Armour hall | 83 / 197,338 | 67 / 134,322 | 15 / 62,112 | 63,000 |
| 840 | Great Hall | 66 / 181,354 | 50 / 118,338 | 14 / 60,270 | 63,000 |
| 1020 | Great Hall | 65 / 161,978 | 49 / 98,962 | 12 / 41,110 | 63,000 |
| 1280 | Lobby | 115 / 435,654 | 99 / 231,638 | 19 / 112,588 | 204,000 |
| 1480 | Sculpture court | 86 / 836,974 | 70 / 318,456 | 19 / 153,139 | 518,502 |

The program read the indices of all 18 GLBs. The 63,000 residual matches the 75,000 versus 12,000 mammoth pair. The 204,000 residual fits 20 different subsets. Compatibility does not identify which models were drawn. Eight samples cannot bound the busiest frame, time the GPU or predict two-eye performance.

## Why there is no rate

MEASURED: the clean game and its 130 built files matched the QA 21 manifest (68,717,318 bytes). The task used one T4, with external network access blocked for the function. The in-page WebGL2 renderer at all three checkpoints was `ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA)`. The job checked the actual drawing size, visibility, context, pilot, warm-up and full lap lengths before the respective success messages. The two 1,800-frame laps per setting follow from those checks. They were not independently recounted. The pilot was separate. The [Chromium guidance](https://developer.chrome.com/blog/supercharge-web-ai-testing) informed the launch flags; the in-game renderer, not the flags, is the evidence.

The last success message came before a DNS failure in the runtime's result upload. Stop confirmed 4:47:17 PM MT. At 4:47:22 PM MT the one managed file read returned `Could not read managed GPU file: credential resolution denied (404)`. Partner was notified. No retry. No report bytes, raw intervals or GPU pictures were retrieved. The original private volume may still incur storage cost. Its identifiers and exact location stay in the private job record. No conclusion about Brandon's PC, headset, film render time or final resolution.

The revised return path leaves picture bodies on a different, new-run volume and compresses report bytes only. In an **offline synthetic** test, the 163,559-byte report became 72,721 bytes, excluding 1,925,750 image bytes. Both oversize cases returned just a locator; 26 altered envelopes were rejected. The 128 KiB cap is a local design limit. No live transfer of this version has been tried.

MEASURED separately: a warm SwiftShader control timed out. The smaller cold control used two short two-frame laps, then drew the selected positions on the full path. No readback during timing. The result was 17 software originals, including the pilot. The strict reader correctly returned 2, not a hardware pass. The real headset test needs `?mode=live&probe=1` and XR entry, not the flat route.

## The missing worker module · R449

MEASURED: rereading the four [original cold loads](../../FLOWS.md#loading-the-compiled-night-from-a-folder-lead-929) confirmed the same 404 for `assets/bank.js` at both mounts on both settings. All three local probe pages also requested the missing file. That error is inside the site; the absence of external calls does not make the package complete.

The separate Vite 8.4.2 fixture exercised the unmodified bank and actual module worker on Chromium 159.0.8154.6. Only the test entry used the explicit worker constructor. The original emitted module was 632 bytes; the bundled control was 43,717. No game files changed.

| Isolated case | Worker cue replies | Done message | Fallbacks | Ready at first completion |
| --- | ---: | ---: | ---: | ---: |
| Bundled, root | 216 | 1 | 0 | 216 |
| Bundled, subfolder with spaces | 216 | 1 | 0 | 216 |
| Raw module, missing dependency | 0 | 0 | 1 | 216 |
| No worker available | 0 | 0 | 1 | 216 |
| Constructor throws | 0 | 0 | 1 | 216 |

All five runs matched the cue order, lengths, loop, gain and byte hashes of 246 channels (30,857,960 samples at 48,000 Hz per set). The first reader classified the import as a script. Chromium actually sent `Sec-Fetch-Dest: worker` for both the worker and its imported module. The corrected reader accepted the unchanged recordings and rejected 32 altered copies. No playback, listening judgement, production repair or ElevenLabs call.

Keep R449 with Sound. On a new production build, require no missing import at either mount, cue replies and one completion without fallback on the happy path, then one fallback per controlled failure. Do not copy the one missing file or turn the fallback into the success criterion. The Phase 5 gate stays open.
