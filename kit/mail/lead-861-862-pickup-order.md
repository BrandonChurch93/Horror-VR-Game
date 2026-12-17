# Leads 861 and 862 · Dec 17, 2026 · Put the two hand changes together

R413. Summaries to the existing VR builder. Night's part is separate.

861: the hand that identifies an object at the grip (d23a5bc3) conflicts with the hand already on build (f64655a8) in src/xr/input.js at the grip and the start. Keep the trial intact. Make a separate child by merging exactly f64655a8 into d23a5bc3. Keep the empty-hand entry and return behaviour as well as the item number and the foot for release. Send the hand alone as a bundle. The lead will test it alongside Night 156, not resolve product conflicts.

862: the earlier tip also leaves a trailing space in tools/xrwant.mjs:215. Remove only that space in a child commit. No amend, new cases or long suite. Keep the original and the negative control.
