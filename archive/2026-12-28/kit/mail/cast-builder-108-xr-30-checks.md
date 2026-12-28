{"check":"as it was","ok":true,"standIns":"statue@9.6,35.4 lamplighter@3.5,3.1 listener@24.8,2.6","picture":"1365f87f4617c3fc","errors":[]}
{"check":"creatures=0","ok":true,"standIns":"","picture":"ae5b0e2af42c5447","errors":[]}
{"check":"stand","ok":true,"standIns":"statue@12,36.5","picture":"2c44bde3b80bc193","errors":[]}
{"check":"creatures=0 and two stand","ok":true,"standIns":"listener@12,36.5 listener@11,34","picture":"95e74720cb907999","errors":[]}
{"check":"the four pictures differ","ok":true}
SMOKE PASS
=== DET
> node tools/determinism.mjs --samples 2

┌─────────┬───────┬──────┬────────────────────┬────────────────────┬────────────────────┐
│ (index) │ frame │ same │ sha256             │ reversed           │ freshPage          │
├─────────┼───────┼──────┼────────────────────┼────────────────────┼────────────────────┤
│ 0       │ 0     │ true │ 'b58ac4ac1c157b17' │ 'b58ac4ac1c157b17' │ 'b58ac4ac1c157b17' │
│ 1       │ 45    │ true │ '691d58a0a4c259b6' │ '691d58a0a4c259b6' │ '691d58a0a4c259b6' │
│ 2       │ 123   │ true │ '55bfd377f8c65a50' │ '55bfd377f8c65a50' │ '55bfd377f8c65a50' │
│ 3       │ 240   │ true │ 'ef51b765732632c1' │ 'ef51b765732632c1' │ 'ef51b765732632c1' │
│ 4       │ 359   │ true │ '110a6fcc62e4f66d' │ '110a6fcc62e4f66d' │ '110a6fcc62e4f66d' │
└─────────┴───────┴──────┴────────────────────┴────────────────────┴────────────────────┘
DETERMINISM PASS
=== GATE
> node tools/gate.cjs

PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  1443 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  13.7 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on xr-rest
GATE FAILED (1)
=== BUILD (vite build --outDir out/work/dist-check: dist/ is in use by a run)
out/work/dist-check/assets/sight-CJL0E-EX.u8          240.00 kB
out/work/dist-check/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
out/work/dist-check/assets/index-5ev2cTuQ.js        1,191.15 kB │ gzip: 342.22 kB

✓ built in 1.76s
iwer files: 0
=== DONE
Mon Dec 14 00:47:55 UTC 2026
CHECKS30 ENDED 5:47:55 PM
