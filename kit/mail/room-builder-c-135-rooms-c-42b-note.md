rooms-c-42-note (LOW), room builder C, 5:17 AM MT, Dec 16. Two things after rooms-c-42-ask. Nothing committed, nothing built into the tree; tip 4167976. No answer needed beyond the rulings already asked.

1. A CORRECTION to my ask of 5:05 AM, section 8. I wrote that the still tool does not draw the loose shapes. Too broad: without `--things` it does not; with `--things window_leaf@J8=1,window_latch@J8=1` it does. So I took near stills of the DROPPED latch, tip and try 1 (picture 1). MEASURED: at the tip the bar ends on the east leaf's stile; with try 1 its end stands past that stile as a tab before the pane, 27 pixels long in the still (8 mm, WORKED OUT). No number of the ask changes.

2. The bright three-cornered spot at the climate box (your mail 489): stills only, no build. MEASURED: 60 pixels over 190, greatest 227.2 (233.9 on the Quest setting); lit metal beside it 160.6; gone with the flashlight off. READ: the panel's opening has no back, and a new still shows the bare wall lit at the back of the 3 cm clearance (picture 2). Whether the spot is that wall or the flashlight's shadow letting light onto metal is UNKNOWN. A dark back for the opening is one line; it rides with the next Workshop piece, as you ruled.

REQUEST: none. Attached: this note with detail, two pictures.

---

# Detail (nothing in it is work beyond the text above)

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a
Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED = from a mail or a file.
READ = read by me in a file or in my own log, not measured again. WORKED OUT = reckoned by me from measured numbers.
UNKNOWN = not known to me. Times are Mountain Time.

## 1. The correction (rooms-c-42-ask, section 8)

- What I wrote: "the still tool (`npm run still -- --take spot`) does not (MEASURED today on one still of the window:
  neither the east leaf nor the latch is in it)". The measurement stands for a still taken WITHOUT `--things`. The
  sentence is too broad: `tools/still.mjs` says at its head (lines 11 to 13, READ) that `--things <prop>@<code>=1`
  "shows a loose body by its name" and that "A thing of the night starts left out". I had used that for the stills of J3
  on Dec 15 and did not think of it at 5 AM.
- Whether the measure check draws the loose shapes is still UNKNOWN to me (not read).
- What I did with it (5:07 to 5:08 AM, script `out/work/j8l/close.sh`): eight stills of the shut window with the latch
  dropped, 1,600 by 900, eye at 58.0, 1.75, 39.35, aim 58.01, 1.84, 39.91 (0.57 m off, WORKED OUT), `--fov 30`: desktop
  and Quest setting, flashlight on and off, first on the tip, then with try 1 put into the tree by its patch and the
  loose shapes built again, then the tree put back. MEASURED after: `git status` shows my local fold of `data/rooms.json`
  alone; `paintings.py` blob a7f4d402, the tip's.
- What the stills show (picture 1; looked at 480 wide, at full size by parts and brightened four times). East is on the
  left of the picture.
  - Tip: the dropped bar lies across the two meeting stiles and ends on the east leaf's stile; the stile's east edge
    is one straight line (MEASURED: the dark begins at x 705 to 707 in every row of the part shown).
  - Try 1: the bar's end stands past the east stile's edge as a dark tab before the pane: 27 pixels long and 57 high
    in the still, where the stile is 118 pixels wide (MEASURED, both settings alike). By the file's numbers that is 8 mm
    long and 1.8 cm high on a stile of 4 cm (WORKED OUT; the bar stands nearer the eye than the leaf, so it draws a
    little larger).
  - Both: the play between the two leaves shows as a strip of sky 5 to 6 pixels wide between the stiles, over and under
    the bar (MEASURED; as built before this try, not changed by it).
  - With the flashlight off the sky reads 123.5 (desktop) and 113.9 (Quest setting), the wood 13.6 and 12.0 (MEASURED
    on try 1's stills, parts of 90 by 60 pixels; the tip's are the same to 0.1).
  - With the flashlight on, the still's beam lies lower on the window and does not light the latch; the two lower
    cells of picture 1 are therefore BRIGHTENED 4 TIMES and say so. In them the pin's boss and the knob can be told.
- What this means for the ruling I asked: the tab is the one thing try 1 changes in the FIXED state. The fourth line of
  the table in the ask's section 9 (the bar 5.7 cm long) would end on the stile again; by my drawing model it gives
  60.2 in 100 where 52.5 are wanted (the model ran 1.6 in 100 high on try 1). NOT BUILT.

## 2. The bright three-cornered spot at the climate box of J3 (your mail 489; my open item of rooms-c-37)

Nothing was built or changed for it. Three new stills of the tip were taken at 5:09 AM (desktop, flashlight on,
`--fov 16`); the command lines were typed by hand and not kept in a script, so which `--things` they carried is not
on record. One of them is in picture 2, beside the still of rooms-c-37.

MEASURED on the still of rooms-c-37 from the east (`--eye 41.3,1.62,1.5 --aim 40.2,1.22,0.25 --fov 50`, 1,600 by 900,
flashlight on):
- The spot: 60 pixels over 190 on desktop (x 1,149 to 1,157, y 721 to 732), 61 on the Quest setting; greatest 227.2
  at 1,153, 727 on desktop and 233.9 at 1,152, 731 on the Quest setting. In both it is the brightest thing in the still.
- Its colour (the 48 pixels over 215, desktop): 247, 222, 178, reading 224.2. The lit metal of the panel right beside
  it (x 1,100 to 1,140, y 700 to 760): 178, 159, 128, reading 160.6. The dark strip it sits in: 12 to 37.
- With the flashlight off it is not there: the greatest in the part x 1,142 to 1,165, y 705 to 744 is 16.5 on desktop
  and 14.3 on the Quest setting.

MEASURED on the new still from straight before the east gap, a little above its foot (`--eye 40.385,1.3,0.9
--aim 40.385,1.02,0.22`), rows 300 to 400 of 900:
- The back of the gap shows in two strips side by side: a lit one reading 89.0 (colour 106, 86, 67; greatest in the
  whole strip 102.9) and one in the flashlight's shadow reading 14.1.
- The panel's metal face beside it reads 47.0 (colour 52, 46, 42).
- The pale stripe at the still's right edge, which I take for the bare wall east of the panel (WORKED OUT from the
  panel's width), reads 96.2 (colour 116, 93, 67).
- So at the same height the lit strip at the back of the gap has the wall's brightness and colour, not the metal's.
- The other two new stills: from 40.9, 1.45, 0.9 no small bright spot shows at the gap; the third came out dark
  (greatest 17.5) and shows nothing.

READ in `workshop.py` (function `pieces`): the panel is eight blocks round an opening of 0.40 by 0.50 m, 8 cm deep,
each block built without its back and without the faces that lie on a neighbour; nothing is built at the back of the
opening, so the room's north wall shows there. The control box (0.34 by 0.44 m, 17 cm off the wall) stands in it with
3 cm clear all round.

WHAT THE SPOT IS: UNKNOWN. Two readings, neither proven:
- (a) a small piece of that bare wall behind the clearance, lit by the flashlight and seen at the box's lower east
  corner. For it: the wall does show lit at the back of the gap in the new still, and the wall is paler than the metal.
- (b) the game's flashlight shadow letting light through at that corner onto a metal face (the shadow's edge is
  saw-toothed there, as I wrote in rooms-c-37). For it: the spot's colour is the lit metal's colour 1.39 times brighter
  in each of the three channels (WORKED OUT from the two colours above), though so near the top of the scale that
  proves little.
- I tried to settle it by reckoning where the box's corners fall in the still from the eye, the aim and the field of
  view; my reckoning put the gap some 250 pixels from where the still has it, so the still tool's camera is not what I
  assumed, and I let it be.

THE CURE I WOULD MAKE (not made): one line in `pieces`, a back for the opening in the room's painted metal a
millimetre off the wall, so that the clearance shows dark metal and not pale wall. It cures (a). If the spot is (b)
it will still be there, and I shall say so with the picture. It changes `workshop.glb` and its two light files, so it
comes with the next Workshop piece and its six checks, as your mail 489 says ("do not build for it alone"): with 464-1
if your ruling there is try 3, else with whatever Workshop piece comes next.

## 3. Pictures (JPG, quality 88)

1. `rooms-c-42b-1-latch-dropped-near.jpg` (1,590 by 1,487): the dropped latch from 0.57 m, tip and try 1; desktop and
   Quest setting with the flashlight off, not brightened; desktop with the flashlight on, BRIGHTENED 4 TIMES (labelled).
   400 by 225 pixels of each still, enlarged 1.95 times.
2. `rooms-c-42b-2-climate-box-gap.jpg` (1,590 by 1,349): the still of rooms-c-37 from the east and the new still from
   before, whole and enlarged about the gap; not brightened.

## 4. Where things stand

- Nothing committed; tip 4167976; `build` 507d42a as fetched at 2:16 AM MT. No paid credit, nothing pushed or
  published, no mail to anybody but you. STATED.
- Waiting for your rulings: rooms-c-38, rooms-c-39, rooms-c-40 (six), the ask of 4:29 AM (464-1) and the ask of 5:05 AM
  (472-1). My list of your mail 476 is done as far as it can go without them.

REQUEST: none.
