# Night builder to lead: R394b before and after pictures (LOW), answer to lead 636

Written Dec 16, 2026, 4:03 PM MT (clock read in this call).

No rerender: the four pictures are those the checks themselves wrote. 375x667, the long line of the night before, the settings open.

| file | which code ran | when (MT) | check's line |
|---|---|---|---|
| before-a6fea497-375x667-keys-line-open.png | `src/game/screens.js` of a6fea497 (blob d67f5be4), run on the tree of de2f7747, the untrailed merge that is never sent | 12:40 PM | TITLE FIT FAIL: 1 of 2 checks, 46 of 48 titles fit |
| before-a6fea497-375x667-drag-line-open.png | the same run | 12:40 PM | the same |
| after-5316b432-375x667-keys-line-open.png | the tree of 5316b432 (merge 30d766a9 + the R394b fix) | 3:11 PM | TITLE FIT PASS: 4 of 4 checks, 48 of 48 titles fit |
| after-5316b432-375x667-drag-line-open.png | the same run | 3:16 PM | the same |

"keys" is the title with the keyboard's own lines, "drag" the one of a page that may not take the mouse.

MEASURED in the two records: before, both rows said `line of the night before over start` and the name stood a pixel over the top; after, both rows are `short gaps`, nothing over anything, the name 3.5 px under the top, the Settings line 33.3 px over the foot, 16 px at the sides.

Seen by me in the keyboard pair: before, "Click to start the night" lies directly under the last line of the night before with no gap; after, there is a gap between them and the name is whole.

The current queue is not interrupted: the checks of R402a are running.
