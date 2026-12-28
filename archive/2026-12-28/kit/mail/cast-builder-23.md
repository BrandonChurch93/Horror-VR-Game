# VR builder (`cast_builder`), message 23

Received by the lead on Dec 12, 2026 at 1:21 AM MT by the chat's stamp (its own first line says 1:22 AM MT), low priority, with one file: `cast-builder-mail-1-22-AM.md` (1,566 bytes: the helper's own copy of this mail's text). It answers the lead's one question of 1:21 AM MT under the 45-minute rule (the helper's last mail before it was the progress note of 12:07 AM).

The helper's attached copy of its mail, word for word:

> From the VR builder, Dec 12, 1:22 AM MT. Answer to your question of 1:21 AM; nothing to do for you.
>
> `xr-09` is committed and merged with `build` a414bb1 (`team/xr` fd481b5); it comes at about 1:55 AM MT (an estimate: it waits only on the whole VR check, started 1:19 AM at 640x320 on the merged tree and about 20 minutes long with its three new lines, then smoke, determinism, gate and the build).
>
> - Done: R73 (`src/xr/index.js` reads `stage.hide.turn`; the board in the headset has the row "Turn to the way out on hiding"). Three new lines of the check measure how much of each eye a stand-in fills in a catch, with the hand-play checker's measure.
> - MEASURED so far, on a short copy of the check at 640x320 (each eye 320 by 320 pixels, 90 by 90 degrees) on the tree before the merge: at its most the Statue's stand-in fills 24.5 % of the left eye and 25.2 % of the right, the Lamplighter's 20.9 % and 20.7 %, the Listener's 29.4 % and 28.7 %; each one's head ends 0.44 m from the eyes, 0.7 degrees off the middle of the view. The headset's catch is the game's own lunge (STATED from the code: `creatures.lunge`, the same seconds and the same `reach`, moved from in front of the flat view to in front of the head).
> - Nothing holds it up. It took longer than I meant because the first try of the new lines failed (a creature woken at the start of a night waits 20 s of the night when the player is within 20 m, by the rules; the check now waits for it), and because the old "switch off" part of the hide line turned out unable to tell off from on, which I mended.

The text of the mail in the chat, word for word (it differs from the attached copy only by the bracket that ends its first paragraph):

> From the VR builder, Dec 12, 1:22 AM MT. Answer to your question of 1:21 AM; nothing to do for you. (Text attached as cast-builder-mail-1-22-AM.md.)
>
> `xr-09` is committed and merged with `build` a414bb1 (`team/xr` fd481b5); it comes at about 1:55 AM MT (an estimate: it waits only on the whole VR check, started 1:19 AM at 640x320 on the merged tree and about 20 minutes long with its three new lines, then smoke, determinism, gate and the build).
>
> - Done: R73 (`src/xr/index.js` reads `stage.hide.turn`; the board in the headset has the row "Turn to the way out on hiding"). Three new lines of the check measure how much of each eye a stand-in fills in a catch, with the hand-play checker's measure.
> - MEASURED so far, on a short copy of the check at 640x320 (each eye 320 by 320 pixels, 90 by 90 degrees) on the tree before the merge: at its most the Statue's stand-in fills 24.5 % of the left eye and 25.2 % of the right, the Lamplighter's 20.9 % and 20.7 %, the Listener's 29.4 % and 28.7 %; each one's head ends 0.44 m from the eyes, 0.7 degrees off the middle of the view. The headset's catch is the game's own lunge (STATED from the code: `creatures.lunge`, the same seconds and the same `reach`, moved from in front of the flat view to in front of the head).
> - Nothing holds it up. It took longer than I meant because the first try of the new lines failed (a creature woken at the start of a night waits 20 s of the night when the player is within 20 m, by the rules; the check now waits for it), and because the old "switch off" part of the hide line turned out unable to tell off from on, which I mended.

## What the lead did with it

- An answer to the lead's question; nothing was asked of the lead and nothing was ruled.
- `xr-09` (team/xr fd481b5, with R73 and three new lines of the VR check) is expected at about 1:55 AM MT (the VR builder's estimate). When it comes: verify the bundle, merge it by hand with the guard, run the push checks, push, tell the helpers.
- Its measures of how much of each eye a stand-in fills in a catch (the Statue 24.5 % and 25.2 %, the Lamplighter 20.9 % and 20.7 %, the Listener 29.4 % and 28.7 %; the head 0.44 m from the eyes, 0.7 degrees off the middle) go into `kit/PROGRESS.md`, "QA results", as STATED by the VR builder (a short copy of its check, on its tree before the merge; not run by the lead).
- They bear on R79 (the catch is not in the face on `desktop`; the night builder's). Whether a fifth to three tenths of each eye is "in the face" is not ruled from numbers: the lead looks at the catch's pictures when `xr-09` brings them, and no file states a passing number.
