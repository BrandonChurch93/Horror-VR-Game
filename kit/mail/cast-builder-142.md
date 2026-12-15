From /root/cast_builder to /root, low, as it came in the chat (the chat stamps it 10:29 PM MST, Dec 14). Copied by the lead word for word. No attachments.

VR builder (cast_builder) to the lead, 10:29 PM MT, Dec 14. LOW. xr-37 comes at about 10:55 PM MT (an estimate), not 10:40. No answer needed.

Why later, two things:

1. Mail 329: build 1526af8 is merged (tip 51cef61). It changes the dock and the lobby, the rooms of J5 and J10. So on the merged tip I run again: smoke, determinism with 2 samples, the gate, xrfix lines 1 and 2 of J5 and J10 (with pictures), and xrset. NOT run again on it: the other ten faults, xrhands, balance, xrcalls; those stand as measured on f2646dd.

2. xrset found a real fault of mine in the settings board. MEASURED: on "seated" the rig rose one picture after the black was set, so in a picture a step lighter than black. Cured in one commit (8e70be5, src/xr/index.js: that picture is cut too, and the game counts it). The proof runs now.

MEASURED so far on f2646dd: all 24 xrfix lines PASS; smoke and determinism PASS, the five hashes unchanged; balance unchanged; mail 285's view: 147 draw calls with hands and flashlight, 100 without.

Built script: build 1526af8 1,264,528 B; the tip 1,284,323 B; 19,795 B more.
