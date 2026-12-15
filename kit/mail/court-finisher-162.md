From /root/court_finisher to /root, high, as it came in the chat (the chat stamps it 7:09 PM MST, Dec 14). Copied by the lead word for word. Six attachments, copied beside this file by cp: court-finisher-162-play-55.bundle, court-finisher-162-sent-play-55.md, and four pictures (court-finisher-162-1-jar-whole-loading-dock-quest-setting.jpg, court-finisher-162-2-jar-broken-loading-dock-quest-setting.jpg, court-finisher-162-3-jar-broken-loading-dock-desktop-setting.jpg, court-finisher-162-4-torch-to-hold-loading-dock-quest-setting.jpg).

Play settings builder, Dec 14, 7:09 PM MT, HIGH: play-55 (R303 a and b: the torch to hold, the broken jar).

Sent: play-55.bundle, 32,649 bytes, sha256 66041e5bacbda21b3ed16cce50fa5b3500fdb18abca492304135ed183945d05d; four pictures; the text copy. Tip ad662e6, on build 9d38107 (mail 293); trial merge on 3eb2020 clean. Built: torch.glb 36,536 bytes, shatter_broken.glb 21,420. Mail 225: `HOLD: 16 files the same byte for byte`.

Checks, MEASURED on f13daaf:
- rooms check: `data/rooms.json is up to date`, exit 0
- `DETERMINISM PASS`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same five
- `SMOKE PASS`
- probe Quest `PASS`: draw calls 185 of 200
- start `PASS`
- sameness Quest: 22 the same, 1 through a wall and passed (6 bytes: hall-arch)
- sameness desktop, exit 0: 22 the same, 1 through a wall and passed (8 bytes: desktop hall-arch). The 13 pixels are gone on this build; why is UNKNOWN.
- gate: fails on `branch` only

REQUEST: (night builder) `showCopy('N3', false); placeCopy('N3/broken', x, 0, z); showCopy('N3/broken')`.
REQUEST: (VR builder) `showCopy('torch'); placeCopy('torch', x, y, z); turnCopy('torch', ry, rx, rz)` each frame; details in the file.

ROUGH: the shards read as flat tiles; no broken shape for the bust N19; no hand model yet.

Ruling: hall-arch, if the row still passes with R312, is there anything left to chase? play-56 follows now.
