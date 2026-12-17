# VR 219 · Dec 17 · Receipt of the two R417 comparisons

Lead's record of the two supplemental bundles for VR 218, not a second test report. They are held under out/work/incoming280/vr-219. The original trial and six recordings remain under vr-218. No trial is merged or published.

MEASURED: file size and SHA-256, each bundle verified against its actual prerequisites before use:

- xr-team-84fafb30.bundle: 74,165 bytes, 00f9f5eb807c5b7c5b2137ee8e481a60acaf549096d87c65b445b162fe3a3a1b.
- xr-66-partwork.bundle (VR 218): 14,861 bytes, f1aef24f4ea4240a50df71a9d83ceb085834fec58df72809f5238f46c59cbe62.
- xr-66-pair-merges.bundle: 1,841 bytes, 35df50471096aa412c92344825bbbe6ba5d8c86c6703dce6cd242d68fa3c89fb.

MEASURED from the commit objects, in parent order. This corrects the rebuild direction in section 2 of the VR 218 note. Use the exact objects, not a merge made from the prose:

- Pose 9a91a7b072d8d8df99abed2d358e09cf3c473dcf: first 2bde95b597d5c690a134d1f55d04a0ec186897c9 (Night), then 84fafb308a254016ea1712e666d75c1b65f40829 (XR).
- Count 558b5f4050d86bc6528a716bf9aad8f5e5bb9d2e: first that pose pair, then 341b6152b7a93d22a9d62ea5bf1a49b90ddccf6d (trial).

MEASURED: 44 commits beyond 1e330c4c in the count comparison have the required final trailer once. Night's src/game, src/sim, src/creatures and config/rules.json are unchanged in the pose pair. Of the XR modules only way.js differs between team and pose. From pose to count the entire difference is src/xr/fix.js, src/xr/numbers.js and tools/xrwork.mjs. The latter three match the trial tip. The four local references under refs/incoming/lead-280-66/ are team, partwork, pose and count.

The pose measurements did not run a second independent build of the entire pose tree. Their recorded base is the count pair and the test loads body, fix, hands, input, numbers and way from the pose pair's src/xr. The lone trial has no Night reader. The absent-tap controls omit tap_handle@J12; that is different from running with no reader. See lead-855-repair-follow.md and FLOWS.md for the independent check.
