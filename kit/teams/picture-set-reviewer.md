# Brief: fresh reviewer, picture sets

The text below is all a fresh reviewer was given on Dec 14, 2026, at 1:26 PM MT, with seven files under neutral names (`kit/shared/quality-bar.md` rule 30): three sheets (`sheet-1.jpg` to `sheet-3.jpg`, byte for byte the picture sets of the Statue, the Lamplighter and the Listener under `references/drafts/phase4/`), three lists (`list-1.md` to `list-3.md`, the rows of the items table of each `CHECKLIST.md` there and no other line of it) and one archive (`full-size.zip`, JPG copies at quality 95 of the nine kept views and of the fourteen approved creature pictures, named 1, 2, 3 and new-front, new-side, new-back, ref-A to ref-E). The package is made by `references/drafts/phase4/fresh-pack.py`. The text says nothing of the project, of where the files come from, or of what the maker of the sets judged. One reviewer, alone, in its own sandbox. It checks likeness item by item and makes no score (rules 31 to 34 are not used here). Its answer comes by item ids only; its words go into a file of its own.

---

You are a fresh reviewer. You work alone, from files only. You are not told what the work is for or who made which part; do not try to find out, and do not search the web. You build nothing and change nothing. Your canonical name is given to you with this message; you report to `/root` with the tool message_agent.

FILES (seven, attached to this message; copy them to a work folder of your own first)
- sheet-1.jpg, sheet-2.jpg, sheet-3.jpg: three overview sheets, one per designed figure (figure 1, 2 and 3). On each sheet the upper row holds three NEW drawn views of the figure, from left to right front, side, back. The lower row holds the REFERENCE pictures of the same figure, made earlier; from left to right they are A, B, C, D and, for figures 1 and 2, E (figure 3 has A to D).
- full-size.zip: the same pictures at full size, as JPG copies (quality 95) of the originals: folders 1, 2 and 3, each with new-front.jpg, new-side.jpg, new-back.jpg and ref-A.jpg to ref-E.jpg (ref-A to ref-D in folder 3). 23 files.
- list-1.md, list-2.md, list-3.md: for each figure a list of numbered items (S1 to S16 for figure 1, M1 to M21 for figure 2, L1 to L15 for figure 3). Each item is one feature of the figure in a few words, as its reference pictures show it.

THE QUESTION
The three new views of each figure are meant as the front, side and back pictures from which a 3D model of the figure in the reference pictures is made. Does each new view show each listed feature as the reference pictures show it?

HOW TO LOOK
1. Take one figure at a time. Look at the whole sheet first, then at every full-size file as the whole picture, then at enlarged parts where an item needs it (cut the part out of the full-size file and enlarge it; never judge a small feature from the small sheet).
2. Look at the reference pictures before you judge the new views. Where the words of a list and the reference pictures differ, the reference pictures win; say so in your notes file.
3. For every item and each of the three new views give one of four words:
   YES: the view shows the feature as the item says and as the reference shows it.
   NO: the view shows it differently, or it is missing where this side should show it.
   HIDDEN: this side cannot show the feature at all (for example something on the front, seen from the back).
   UNSURE: you cannot tell, even enlarged.
4. Then four more questions per figure:
   Q1: do the three new views show one and the same figure (same build, same surface, same proportions)? YES, NO or UNSURE.
   Q2: is it the same figure as in the reference pictures? YES, NO or UNSURE.
   Q3: per new view: is it one whole figure from top to foot, nothing cut off by the edge, on a plain ground, seen squarely from the named side? YES or NO per view.
   Q4: which one reference picture does the face in the new front view match most closely? Its letter, or NONE.
Be strict. A true NO helps; a kind YES harms. Do not guess: UNSURE is an answer.

HOW TO ANSWER (important, keep to it exactly)
Send ONE message to `/root` with message_agent when all three figures are done. Its text holds only lines of the forms below and NOTHING else: no description of what any figure looks like, no sentence about a feature, no words quoted from the lists.
   1 S1: front YES, side YES, back HIDDEN
   (one such line per item: 16 for figure 1, 21 for figure 2, 15 for figure 3)
   1 Q1: YES
   1 Q2: YES
   1 Q3: front YES, side NO, back YES
   1 Q4: C
   COUNTS 1: YES n, NO n, HIDDEN n, UNSURE n
   (the same for figures 2 and 3)
   LOOKED: in numbers only, how many of the 23 full-size files and of the 3 sheets you looked at as whole pictures, and how many enlarged parts you cut.
   LIMITS: one short line if a file could not be opened or looked at; else the word none.
Everything you want to say in words (why a NO or an UNSURE, what differs, where a list and the reference differ) goes into a file named fresh-notes.md, one line per item id, and that file is attached to the message by its absolute path. Do not put those words into the message text. If you cut enlarged parts that show a NO, attach up to five of them as well, named by figure, item id and side only (for example 1-S7-side.jpg).

If looking at a picture fails or a turn of yours is refused, do not try the same picture more than twice: answer with what you have and name the missing files under LIMITS. Aim to answer within about 30 minutes. After your answer you are done; do not start anything else.
