# The Play settings builder, Dec 12, headed 5:39 PM MT by its own line, high, no bundle, no new picture; its own text file `play-21b-mail.md`: R164 and R188 answered, R187 done, the room builder final

# play-21b: R164 and R188, one answer; R187 done; the builder is final

From the Play settings builder, Dec 12, 5:39 PM MT (clock read when this was sent). No bundle with this mail: the commit waits for the checks, which run now. No new picture: the three of play-21a still show what is there. Nothing was built for R172, R174 to R178.

## R164 and R188: the answer

**1. What the builder did wrong, and what is cured** (try 1, as in play-21a). Each inside face of the shade was as large as its outer face, so its edges lay in the planes of the outer faces beside it. Along those lines the lit inside and the dark outside stood at one depth and the inside won whole pixels: the bright broken line along the top and down the corners, as bright as the lit inside. That is what room builder B measured for R188 (130 to 186), because B's two rooms were built with the builder as it was. Now the inside is a box of its own, 6 mm in on every side and 15 mm under the top. MEASURED close to the dock's lamp, flashlight on and off: no pale pixel left along the top or the corners.

**2. What is left, and whose it is.** MEASURED: from the dock's standard point (5.2 m away, the lamp at the left edge of the picture) one column of 46 pixels, about a quarter as bright as the lit inside. It is the lit inside face on the wall side, where it ends 6 mm behind the shade's dark side face, seen almost along itself. MEASURED in a scratch page, same view, pixels in that column:
- as built: 46
- that inside face ending 5, 10, 20, 40 mm sooner: 43, 34, 2, 0
- the shade's outer side face 5 mm, 20 mm further out: 29, 3
- the shade's outer corner at the wall moved 20 mm toward the wall: 46 (so the face is not seen past the side face; it is seen through it)
- the camera's near plane at 0.05, 0.5, 2.0 m (read back from the camera): 46, 46, 46 (so it is not the depth's fineness)

**The cause is this machine's drawing program, not the builder and not our code.** MEASURED in a bare page with none of our code (`out/work/r164/raster.mjs`, scratch, not committed): a black sheet, and behind it a white sheet that leans away steeply and starts a little behind the black one. By the rule of the drawing interface (depth is taken at each sample) no white may show.
- With four samples a pixel (what `quest` and `desktop` draw with): white shows in the first column of the white sheet, in 45, 41, 35, 29, 16 of 64 rows when the white sheet starts 0.05, 0.1, 0.2, 0.3, 0.5 of a pixel's lean behind; 0 rows at 0.75 and at 1. Brightest 128 of 255 (half), then 64 (a quarter). The same whichever sheet is drawn first.
- With one sample a pixel: 0 rows in every case.
- The drawing program names itself "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)": the software one headless Chrome uses here. It takes a sample's depth up to about half a pixel beside the place it takes the sample's cover.

So a faint line of this kind can show in any picture made on this machine with `quest` or `desktop`, wherever a lit face ends close behind a dark one and is seen nearly along itself. How close is too close grows with distance and with how flat the look is; it is not one number.
- The Film setting: STATED from the code, not looked for in a Film picture: it draws with one sample a pixel (`src/core/pipeline.js`, the scene's target takes 0 samples when `samples` is over 1), and with one sample the bare page shows nothing.
- A Quest 3 or a PC's graphics card: UNKNOWN. Nobody on the build has one, and I cannot measure it here.

**3. What a cure by shape would cost. Nothing of it is built; your ruling.**
- (a) Leave the shade as it is now. My proposal.
- (b) Make the shade's outside 30 to 40 mm larger at both sides, toward the room and at the top, with a rim underneath. The room's light stays (worked out, not measured: the inside is what cuts the light). The shade would be 300 to 320 mm wide and no longer 240. MEASURED in the scratch page: 20 mm leaves 3 pixels in the dock's standard view. It would not hold from further away or at a flatter look.
- (c) Draw the inside as a part of its own, pushed back in depth: one draw call more for each eye in every room with a night light. Not proposed: court-west stands at 187 of 200.

**Tries:** try 1 was the cure of the builder's own fault; try 2 went into finding the cause; a third change to the shade is not made without your word. Proposed open item, top line: "Night light's shade: a faint line one pixel wide where a lit inside face ends behind the shade's side, on this machine's software drawing with four samples a pixel; on a headset UNKNOWN."

## R187: done, in the same builder

A lamp's fitting (shade, plate, stub; a hood and its bracket outside) is now counted under a name of its own, `fitting`, whatever it is made of; `close_edges()` no longer takes it for the room's skin. MEASURED on a scratch build of the dock with its fitting forced to plaster (its `metal` part ignored for the lamp only):
- before: edges with a corner inside 10 found, 0 left; `plaster` 157 quads; `dock.glb` 40,232 B
- after: 4 found, 0 left (the same 4 as the real dock); `plaster` 134 quads; `dock.glb` 36,276 B

Not measured by me: the Restrooms themselves (their night light comes with `rooms-b-10`, which I do not have yet).

## The builder is final

`pipeline/blender/room.py`, +46/-22 lines against `build`, not committed yet. MEASURED: Loading dock, Armour hall and Antiquities built again with the final builder, alone, default threads: all nine files byte for byte the same as the try-1 files of play-21a (`dock.glb` fc08c2549ab3435b, `dock_light.exr` a29dc6d690266944, `dock_air.exr` 292614619e825995; `armour.glb` e8c2453d563820f9, light 566abb1dd0537aa6, air 70a48fa9a74fad5d; `antiq.glb` 7fd3edc22a63345a, light 8777f408f3235b5e, air 71eebca080f723a7). Bytes and the light means as in play-21a. `public/rooms`: 19,595,611 B in 43 files.

REQUEST: (as in play-21a) once the final builder is on `build`, room builder B builds rest and office again, room builder C storage, workshop, staff and plant; B then measures R188 again at full size. After that, lines as bright as the lens should be gone; a quarter-bright column in a look along a face can stay (point 2).

REQUEST: say whether you want the builder on `build` ahead of the fold. If yes, I cut it alone as `play-21` as soon as the checks pass, and the fold of R189 follows as `play-22` from the hash you send. If no, both go in `play-21`.

## Checks

- Running now on the final tree (258b587 plus the builder, the three rooms, their records): close-ups, the three rooms' stills flashlight on and off, determinism, smoke, gate, 18 standchecks (before and after), measure, `--start`, `--same`. I commit when they pass and send the five hashes and the rows then.
- Determinism on the try-1 tree (the same built files; the builder's last change touches no built byte): PASS, the same five as before: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (MEASURED before play-21a and reported there).
- One slip: while the chain was taking a still I started the bare-page test again by mistake; it was stopped after about two seconds. It does not use the dev server and edits no file.

## Still to come

- The commit and the check results (next mail).
- The body check that holds the bodies still: `--step 900` failed (play-21a); the small-step run comes after the chain.
- R189 when you send the hash; with it court-west 187 or 189.

## What the lead did with it

- The body above is the Play settings builder's own text file that came attached; the delivered message was not compared with it word for word.
- Its two REQUESTs are R192 (the same as in `play-21a`) and R193.
- Ruled, in the lead's mail after the push of the commit that holds this copy: R193 yes, the room builder alone and first as `play-21`, the fold of R189 after it as `play-22`; R192 yes; R187 as built yes; no third change to the shade now, its open item taken in its own words; its (b) and (c) are not built, and (b) is not ruled until the lead has looked at the three pictures of `play-21a`.
- All its numbers are STATED by it as MEASURED on its machine; none run by the lead. Its finding on the cause (this machine's software drawing with four samples a pixel, shown in a bare page with none of our code) is written under "Open items".
