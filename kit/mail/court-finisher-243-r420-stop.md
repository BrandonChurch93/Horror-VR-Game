# Play 243 (low): R420 note: when the graphics are lost AFTER the page said ready. A note only, no change. Clock read: 10:13 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Answer to leads 714, 715, 717. Kept apart from R415: nothing of this is in r415-only (5ed8471c) or in r415-start.

Labels: MEASURED = by me in the test browser here (software drawing, 960 by 540, seed 5, loss made with WEBGL_lose_context, given back 30 pictures later). LEAD = measured by you, stated to me in leads 715 and 717. READ = read in the code of build 52852f6e, not run. WORKED OUT = reasoned from what was read, not measured. UNKNOWN = not known.

## 1. What happens today
While the context is lost:
- LEAD 717: the page is still shown, black, with only the aiming dot. The next 60 callbacks moved the body 1041 to 1101; rules and sound steps 21 to 25; the sound's context running; no letGo; graphics inactive; no return.
- MEASURED (agrees): on the title the context was lost at the page's picture 36 and given back at picture 68, on both settings: the page counted those 32 pictures and stepped on with nothing drawn. game.clock() read while lost: desktop steps 1652 at picture 46; after the return steps 2565 at picture 88. Quest: steps 994 at picture 46; 1650 at picture 89. The page's line stayed empty: the player is told nothing.
- READ: three.js stops its own drawing while lost (WebGLRenderer.render returns at once) but goes on calling the page's loop. The loop in src/main.js (line 361) counts a picture, feeds the clock and steps the game before it draws; nothing in it looks at the context. So the night runs on unseen: the player can be caught on a black page.
- READ: the sound is rested only on the page being hidden (visibilitychange, src/audio/index.js line 62) or by rest(true), which the VR code calls when the headset is taken off. A lost context does neither.

If the browser gives the context back (three.js asks for that itself: READ, its onContextLost calls preventDefault):
- LEAD 715: 517,114 of 518,400 pixels changed, mean 19.2943 of 255.
- MEASURED (agrees): desktop, night held at step 40: mean 19.29 of 255, 517,114 of 518,400 pixels. Quest: mean 12.89, 320,764 pixels. Spread of this test between two untouched pages: 54 to 83 pixels, mean 0.000.
- MEASURED: the programs are built again in play, with no loading step: desktop 250 before, 28 on the title after, 31 in the night; Quest 441 before, 19 and 26 after. Each is a stall in play; the stall's length was not measured.
- MEASURED: my frame counts are gone after the return (calls 0, triangles 0 on build today; null with the R415 piece).
- The console holds "THREE.WebGLRenderer: Context Lost." and "... Context Restored." (MEASURED).

Why the picture is wrong after a return (WORKED OUT from READ, not measured one by one):
- three.js builds a new info, a new shadowMap and new properties on a return (READ: initGLContext). My hooks sit on the OLD shadowMap.render (src/core/pipeline.js line 212: the light copies and the joined bodies in the shadow maps; src/core/counts.js) and counts.js holds the OLD info. They are dropped without a word.
- The moon's shadow map is drawn once and kept (src/main.js line 120: moon.shadow.autoUpdate = false). Nobody asks for it again.
- The rooms' mirror pictures are drawn once at the start (src/world/mirror.js).
- Other owners' drawn-once pictures: UNKNOWN.
Which of these gives how much of the 19.29: UNKNOWN.

In a headset: UNKNOWN (not measured: what the player sees in VR when the context goes, whether the session ends, whether the loop goes on). The page's HTML is not seen inside VR unless the session shows it (WORKED OUT).
Film: a context lost during a capture: UNKNOWN, not measured, not touched.

## 2. The smallest safe options (none is automatic recovery, none is a silent reboot)

### Option 1: an honest stop (the smallest)
On the first loss after ready, once and for good:
a. the night and its body stop being stepped;
b. the sound is rested;
c. a plain HTML line stands over the still shown page: that the graphics were lost and that reloading the page starts again;
d. nothing is drawn again on that page, also when the browser gives the context back (because the picture then is MEASURED wrong).
Who would have to do what:
- (a) is the loop's. The loop is src/main.js's: one line at its head, or setAnimationLoop(null) on the loss. NOT mine. I could stop the loop from my own src/core/renderer.js (renderer.setAnimationLoop(null)), but that reaches into another owner's loop from behind: I flag it and do not do it.
- (b) is one call that exists already: sound.rest(true) (src/audio/index.js, written for "whoever knows the game has stopped when its state does not say so"). The call would stand in src/main.js or in Night's code. NOT mine.
- (c) the line #note is src/main.js's and the game's screens are Night's; the words are yours or Night's. HTML over a lost canvas is seen: MEASURED for the start (picture 1 of Play 241), not measured after ready.
- (d) is mine and I can give it alone: my drawing path (src/core/pipeline.js) draws nothing once renderer.contextLosses is above 0 (the counter is in the R415 piece). Fail-closed: a wrong picture is never shown. On its own it leaves a black page with a night still running, so it is only safe together with (a) to (c).
- What I can offer the others, in my files: one read, for example window.__play.lost() (true from the first loss on), and one place to be told, for example renderer.onLost(fn), called once. Names open; no second switch.
- In a headset: the VR code would have to end the session or show the words in VR. Night/XR's. UNKNOWN what happens today.
Cost: no draw call, no program, no triangle. Film: no line of it.

### Option 2: option 1 with a way back chosen by the player
The same stop, and the line offers the reload: a button or a named key that calls location.reload(). Never by itself, never timed.
- Needs from Night: the words, the screen or button, and letting the pointer go so that a button can be pressed (the keys and the pointer are Night's; I add no key handling).
- What a reload loses of the night in play: UNKNOWN to me (READ: the settings are kept in localStorage; whether a night in play is kept, I have not read). Night can say.
- The plainest form needs nothing new at all: the words say "reload the page" and the browser's own reload does it. That is option 1.

### Not proposed: carrying on in place after the browser gives the context back
Listed so that its size is seen. It would need, each proved by a picture within the test's spread on both settings: my hooks put again on the new shadowMap and info; the moon's shadow map asked for again; the mirror pictures drawn again; every other owner's drawn-once picture found and drawn again; the loading step run again behind its screen (42 s desktop, 71 s Quest in the software browser here, MEASURED at start; on a headset UNKNOWN) or else stalls in play; the night held meanwhile. Touches at least src/main.js, src/world/mirror.js, three of my files and Night's hold. Not small, not safe to do blind.

## 3. Handoff
- Dependencies if you rule for option 1: the owner of src/main.js (stop of the loop, the line, the call of sound.rest(true)); Night (words, screen; the headset's case; what a reload loses); mine: (d) and the read/tell pair, as one separate bundle on build, default behaviour unchanged while no context is lost.
- A test for it exists in my scratch (cases E and F of out/work/r415/t.mjs: loss on the title and in the held night); your own tools of 52852f6e can be the independent check.
- Nothing is built, changed or queued for this until you rule.

## 4. Needs a ruling
- Option 1, option 2, or neither for now.
- Whether (d) alone may go in before (a) to (c) exist. My reading: no, together only.

## REQUEST lines
None yet (they follow a ruling: one HOOK line in src/main.js, and Night's part).

## State of the other work (so this note stands alone)
- r415-only (5ed8471c) sent in Play 242, 10:09 PM MT. Its checks wait for the old Quest loading-step job, still running at this clock reading; last line so far: "quest: the night is at 94 s of the game after 121 s here".
- Open items under my name: as in Play 241.
