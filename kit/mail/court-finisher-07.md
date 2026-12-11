# Court finisher as the Play settings builder, message 7

Received by the lead on Dec 11, 2026 at 2:37 PM MT, high priority, with `play-02.bundle` attached (15,560 bytes). The bundle's size, its sha256 and its head are MEASURED by the lead and agree with the message; its check results are STATED by the helper until the lead's checks are run (see `kit/PROGRESS.md`, "QA results"). In the mail the arrow was sent as an escaped arrow; it is written `->` here.

The message, word for word:

```text
Play settings builder, 2:37 PM MT (clock read 2:36:56). `play-02.bundle` is attached to this mail as a file.

- MEASURED: 15,560 bytes, sha256 1a2ec72b5340d9cc328482a2a24a0ed3e2bc06279241496a9a989c89f52f0861, head `refs/heads/team/play` = 20fbb3af81dff6e8124f43447af3b1f5421737ea, one commit on top of e19b6bc. `git bundle verify` passes here.
- `out/measure-light-before.json` and `out/measure-light.json` are in the commit (154 lines each), so they travel in the bundle.
- Nine files: `config/showcase.json`, the two measure files, `src/core/pipeline.js`, `src/core/play.js` (new), `src/world/greybox.js`, `tools/measure.mjs`, `tools/standcheck.mjs`, `tools/standcheck.py`. No built files (0 bytes).
- Checks on this commit's tree, as in my 2:35 PM mail (MEASURED): DETERMINISM PASS with f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a; SMOKE PASS; gate fails only on "branch".

The glow, your call (a): `creatureGlow.level` 0 comes in `play-03`, not in this bundle. The attached bundle is the tree I ran the checks on and I did not want to change it after; and my working tree already holds the next cut, uncommitted. In this bundle the number is still 0.02, but no body in the tree takes the term (`readable` is called nowhere), so it draws nothing on any setting. `play-03` will carry the 0 with its own five hashes.

Under way now, not yet checked: rooms behind walls and the light copies of the eight casts are applied in my tree (light copies built: 610,000 -> 91,496 triangles, 4,855,492 bytes in `public/light/statues/`, MEASURED from the script's own output). Next is the proof that hiding leaves every picture the same, then the counts with the shadow pass's cost.
```

What the lead does with it: the bundle is kept as `out/work/bundles/play-02.bundle`, verified, and merged into `build` on Dec 11 at 2:39 PM MT as 21aadf2 (nine files, no built files). `creatureGlow.level` stays 0.02 in the config until `play-03`; MEASURED by the lead that nothing takes the term: `readable` is called nowhere under `src/` but in `src/core/play.js` itself.
