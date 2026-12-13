# R242: what the capture page's own figure adds to a count, and the cure in the tool

Play settings builder, 11:00 AM MT, Dec 13. Words and numbers only: no change to the game, no bundle, nothing built. Tree `team/play` 6d54e89 (= `play-32`). Scratch files in `out/work/r242/` and `out/work/h14/`; the scratch side tree is removed at the end of the runs.

## 1. What draws the patch: found (MEASURED)

It is the **moon shadow of the capture page's own figure**. The figure that `stand=` stands is the grey box's stand-in (`buildStandIns`, `src/world/greybox.js` line 346; line 371 `castShadow = true`), and the moon's shadow picture is drawn when the page loads with that figure already in place (`src/main.js` lines 85 to 97, then 136).

- Trial: a scratch tree with line 371 set to `castShadow = false`, nothing else changed. H14, setting `quest`, Statue at 3 m, band 88, 94: the squares in the crate's opening go from 31, 74 and 78 (eyes 1.62, 1.70, 1.80 m) to **0, 0 and 0**. The "as it stands" stills are from the tree before the merge of 9b43fd6 (06e3884), the trial's from 6d54e89: their empty pictures differ in 11 to 14 pixels of 518,400, by 1 of 255 each, so the comparison holds; a clean pair on one tree follows with the low note.
- What is left is the figure through the two thin gaps: 12 by 22.3, **7 by 20.5**, 9 by 16.3. The headset's 7 and 8 at 1.70 m (STATED by the VR builder) agree.
- My 10:24 AM trial changed `src/creatures/standins.js`, the night's bodies, which the capture page hides (`src/main.js` line 341); that is why it showed nothing.
- The moon (`look.moon.dir` -0.22, -1, -0.16) is steep: a figure 2.98 m tall throws a shadow 0.66 m west and 0.48 m north of its feet (COMPUTED). So the patch is short and lies beside the feet.
- One more thing the trial shows: with the shadow off the figure no longer shades itself either, and the pale figures change (Lamplighter at 1.62 m: 4 squares with its shadow, 53 without). So "shadow off" is a proof, not a cure.

## 2. Which measures on the capture page with `stand=` can count it

| Measure | Counts where | Can it count the shadow? |
|---|---|---|
| `npm run standcheck` (default mode), `tools/standcheck.mjs` and `.py`, mine | only inside the figure's box (feet to head, 0.3 m or 0.5 m each side), every pixel that differs by 3 of 255 at fifteen times the exposure | Yes, the part of the shadow that lies inside the box |
| My H14 pre-screen `out/work/h14/screen.mjs` (scratch, today) | the whole picture | Yes, all of it. This is the count I withdrew at 10:24 AM |
| `tools/still.mjs` and `tools/clip.mjs` with `--stand` | pictures only, no count | A reader's eye can take the shadow for the figure |
| `npm run standcheck -- --body` | the night's own body in a night | Not this figure. READ: nothing in `src/` draws the moon's shadow again during a night (only `src/main.js` 136, 153, 245, `src/world/mirror.js` 108, `src/core/loading.js` 89 and 105) |
| `npm run judge` | always `creatures=0` | No |
| `npm run smoke` | names of the figures only | No |
| The checker's `hides`, `hidesee`, `madeout`, `dock`, `armour`, `antiq`; the VR builder's `xrhides` | the game's page, the night's own bodies (READ; not mine, not run by me) | Not this figure |

"The stills of the hides": none of mine with a count but the H14 pre-screen. The checker's hide measures are on the game's page.

## 3. Does a pass that stands today rest on squares off the figure?

**None found.** `npm run standcheck` gives measures, no verdict and no passing number; these are its lines as they stand, run again today both ways (as the tree stands, and in the scratch tree without the shadow), setting `quest`, 960 by 540, 6 samples:

| Line | Place | As it stands | Without the shadow | Pixels fewer |
|---|---|---|---|---|
| Court, view dark, Statue | (4.5, 38.5) | 1,123 px, mean 2.86 | 1,123 px, mean 2.86 | 0 |
| Court, dark, Lamplighter | same | 375 px, 7.87 | same | 0 |
| Court, dark, Listener | same | 267 px, 7.73 | same | 0 |
| Court, view match, Statue | (17.5, 37.5) | 7,487 px, 1.56 | same | 0 |
| Court, match, Lamplighter | same | 3,672 px, 12.74 | same | 0 |
| Court, match, Listener | same | 3,003 px, 12.72 | same | 0 |
| Court, view wide, Statue | (16.5, 37.5) | 9,731 px, 4.16 | same | 0 |
| Court, wide, Lamplighter | same | 3,612 px, 13.06 | same | 0 |
| Court, wide, Listener | same | 3,755 px, 14.96 | same | 0 |
| Dock, Statue | (8, 5) | 5,754 px, 5.01 | same | 0 |
| Armour hall, Statue | (12, 18) | 4,220 px, 3.48 | same | 0 |
| Antiquities, Statue | (45.5, 22) | 2,947 px, 29.02 | same | 0 |
| Corridor, Statue | (7, 11.5) | 3,914 px, 2.76 | same | 0 |

For five of the court's pictures I also compared the whole picture between the two trees: 0 pixels differ. The reason is in the tool: it stands the figure at the **darkest** place of the view, which is out of the moon's light, so there is no shadow to count.

The worst case I could make, to see how much it can be (not a line on record): the court, eye (19.5, 1.62, 36) looking west, figure at (16.2, 36) in the moon's light, 3.3 m away:

| Kind | As it stands, in the box | Inside the figure's own outline | In the box but off the figure | Scratch tree without the shadow |
|---|---|---|---|---|
| Statue | 14,141 px, mean 16.44 | 13,788 px, mean 16.29 | 466 px (3.3%) | 13,668 px, mean 16.27 |
| Lamplighter | 5,963 px, 22.37 | 6,194 px, 21.51 | 110 px (1.8%) | 5,848 px, 22.61 |
| Listener | 6,210 px, 25.16 | 6,306 px, 23.95 | 526 px (8.5%) | 5,605 px, 25.99 |

So in the standcheck the shadow can add up to about one pixel in twelve and move the mean by about 1 of 255: small, because the box is narrow. In a whole-picture count it is large (H14: 74 of 81 squares).

Not run again today (UNKNOWN whether they hold a shadow; the eight runs of the Lamplighter and the Listener in the four rooms are running as I write and follow in a low note): the standcheck lines of the Great Hall (Dec 11, before its rough room), Paintings, Storage, the three "pool" places, the `desktop` lines. READ in `data/map.json` (`moon`): the moon comes in only through the Great Hall's glass roof, the court's three skylights, the glass in the Lobby's front doors, the Paintings window and the two corridor windows. Dock, Armour hall, Antiquities and Storage have no moon at all.

## 4. The cheapest cure, in the tool only

**Count only what lies inside the figure's own outline.** Tried in scratch today (`out/work/r242/outline.py`, 70 lines): the stand-in's own boxes, rods and balls (the numbers of `buildStandIns`) are put into the picture with the view's eye, aim and lens, each part's hull filled, one pixel added for the soft edge.

- H14, Statue at 3 m, band 88, 94, as the tree stands: whole picture 43, 81, 88 squares; inside the outline **12, 7, 10**; the scratch tree without the shadow 12, 7, 9. With the shadow off, 0 squares lie off the outline, so the outline loses nothing of the figure.
- Court worst case: table above, column three.

In the tools, if you rule yes:

1. `tools/standcheck.py`: `mask_of` takes the outline and counts inside it; the box stays for the picture's corner ticks; a new field says how many pixels in the box were left out, so that a reader sees it.
2. `tools/standcheck.mjs`: makes the outline with the camera it already builds for the box (`px()`). No new still, no page word, same run time.
3. The shapes: one list exported from `src/world/greybox.js` (mine) and read by both the page and the tool, so that they cannot drift apart. That file draws in the Film setting too, so the five hashes are checked before and after; the change moves no vertex. The cheaper way, the numbers copied into the tool, can drift; I would not.
4. About 50 lines in all. The measures of every line above stay the same (0 pixels off the figure today); only a figure stood in the moon's light changes, by the table's column four.

Not in the tool only, for the record: a page word that turns the stand-in's shadow off would need `src/main.js` (not mine) and changes the pale figures themselves (point 1, last line). I do not propose it.

## 5. A finding by the way (READ; for your records, no request)

`src/main.js` line 126 says of the moon's shadow: "It is drawn once and kept; it is drawn again only when something that moves stands in the moonlight." READ: no line in `src/` does the second half during a night. MEASURED at H14 only (the checker's R216 pictures): the night's Statue at 3 m throws no moon shadow. Whether a creature should throw one in the moon's light is not mine to say; I name it because the capture page and the night differ here, and any picture made with `stand=` shows a shadow the night will not.

## 6. The light-blue wedge in the lid picture (your point 3)

It is the **glass in the Lobby's front doors**. COMPUTED from the picture's eye (30.6, 2.95, 32.0), aim and 50 degree lens: the sight lines through the wedge pass over the urn and meet the south wall (z 40) between x 28.6 and 29.7, from 0.86 m up to 1.07 m at the picture's corner; its lower edge is level, about 0.87 m above the floor, and its right edge stands at x about 28.6. So it is the lower west corner of a pane that begins about 0.87 m up. READ in `data/map.json`: the front doors are at x 28.5 to 31.5 on z 40 ("Front doors, chained until 6 AM"), with a moon entry "Glass in the front doors". It is flat because the glass is drawn as one even moon-blue pane, the same before and after. UNKNOWN: which mesh draws it (not read).

## Files

`out/work/r242/`: `both.sh`, `both2.sh`, `both3.sh` (the runs), `*-M.json` and `*-S.json` (each line as it stands and without the shadow), `table.mjs`, `outline.py`, `court-along-statue-M.jpg`. `out/work/h14/noshadow3/` (the trial's stills), `split.py`. `out/standcheck/` put back as it was before the runs.
