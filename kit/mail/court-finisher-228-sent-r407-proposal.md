# R407 (lead 587, 594): a switched lamp's light on walls it cannot reach. PROPOSAL ONLY, Dec 16, 3:45 PM MT

Play settings builder to the lead. Nothing built, nothing run, no file changed for this. Every line is READ (in a file), STATED (someone's word, named) or UNKNOWN; nothing here is MEASURED by me.

## What happens today (READ)

- The night's lamps are a pool of 8 point lights, 70 cd, reach 13 m, decay 2, no shadow (`src/game/things.js` 82; `config/rules.json` stage.lamp). The beacon, the strobe and the tell-tale lamp are point lights of decay 2 as well (lines 144, 155).
- `src/core/play.js`, `ownStandIns`: a ROUGH room's surfaces take a stand-in light (decay under 1.9) only when the light stands inside the room's own rectangles of the map: one bit a light, worked out at the corners of a triangle, free at the pixel. Lights of decay 1.9 and more pass that test on purpose. A finished room has no test at all.
- So a room's surface takes every lit lamp within 13 m, whatever stands between. STATED by room builder B (164) and MEASURED by you (lead 594): the two office points have four built surfaces on the line to Lobby fitting 1 [25, 5, 32.5] (the wall above the office and the office's roof and ceiling: the Lobby is 6 m high, the office 3 m); the two Lobby samples have none.

## Proposed: way A, "own room or through the room's own opening"

A surface of a room takes a switched lamp (a point light of decay 1.9 or more) when one of these holds:

1. the lamp stands inside that room's rectangles (the bit there is today, extended to these lamps);
2. the straight line from the lamp to the pixel passes through one of that room's OWN openings: a door or arch of `data/map.json` (width `w`, height `door_h` 2.1 or `arch_h` 3.5, in the wall's middle plane), or an inner window cut of the room's record (the office's window onto the Lobby, x 21.5 to 24.5 at z 35, 1.0 to 2.2 m up: STATED by room builder B);
3. for a pixel inside an opening's own slab (its sides, head and sill, through the 0.15 m of the wall), the line enters the slab through the opening's mouth on the side of the lamp's room. So a door's edge is lit by a lamp that looks into the doorway, on both halves, and not by one whose line comes down through a wall or a ceiling: your point [200, 270], the office's half of D21's south side, has four built surfaces on its line to Lobby fitting 1 and loses that lamp.

Otherwise that lamp gives that pixel nothing. The decay, the strength, the colour and the reach of every lamp stay as they are.

How it stays bounded:

- Room surfaces only (the materials of `src/world/rooms.js` and `joined.js`, mine). Props, loose door leaves, creatures, hands, the copies and the night's boxes are not touched: they take the lamps as today, so what a player recognises a creature or a thing by does not change. (That also means a creature behind a wall keeps a far lamp's light as today: not cured here, on purpose.)
- No new draw call, no shadow map, no texture, no bake: a few lines in the program each room surface already has, fed by numbers. The probe's count cannot move by it (to be MEASURED, T5).
- The lamps hang at the fixed spots of `data/lampspots.json`. For each room and each spot the page works out ONCE, at load, in plain code: "in this room" (takes), "no opening of this room faces it within 13 m" (takes none), or "through opening j" (at most the few openings on the lamp's side). The pixel then tests only the openings named for a lit lamp: one rectangle for most pairs. A lamp that is dark or out of reach costs nothing at the pixel.
- Play settings only, switched by one number under `look` in `config/showcase.json`; the Film setting never loads these lines (five hashes, T6).

## What it does not do (limits, said now)

- An opening counts as open always. Where a door's leaf is shut the lamp still passes its rectangle (the leaf itself is lit as today). READ needed before building: which doors can be shut in a night.
- Only the surface's own room is asked. A lamp two rooms away passes if its line crosses the last opening; the walls of the room between are not tested.
- Inside one room nothing changes: a lamp still lights that room's surfaces behind its own furniture (no shadows, as today).
- The Lobby's own surfaces keep the Lobby's lamps in full (rule 1). So the Lobby's half of the doorway's south side, which fitting 1 reaches only through the walls above (8,370 rays, 2.316 of the fall, STATED by room builder B), stays lit: a leak inside one room, not cured by way A.
- A prop standing against a wall keeps a lamp the wall has lost. If that reads wrong in a picture it is a second step (a prop by the room it stands in), not part of this.
- The office will be darker when only the Lobby is lit, and the "both lit" pictures of S14 darker than today: WORKED OUT from room builder B's STATED numbers, about 11.7 of 255 on that view's mean (8.034 from fitting 1 and 3.700 from fitting 3). That is the true darkness coming back, not a lamp lowered. Whether switch 14 or another switch then stands under its bar of R398 is UNKNOWN until T4; if one does, I report it and nothing is raised to make up for it.

## Ways set aside

- B, own room only, no openings: the cheapest, but it removes real light through doorways (fitting 3: 14,310 office rays with a clear line carry 0.851, STATED).
- C, a baked mask for each lamp spot and room: exact, also for furniture, but a new bake of every room and more texture memory; "no full rebake".
- D, shadow maps for the lamps: draw calls the probe does not have (185 of 200, 194 with the cupboard open).
- E, shorter reach or lower strength for some spots: forbidden (no lamp lowered to hide it), and it would dim the true light as well.

## The test that can tell (to run only when you say so)

All on the Quest and the Desktop setting, on room builder B's view at S14 [25.55, 38.05] and its record (the same file marks first, so it is the picture you measured), the night held on one step.

- T1, the leak is gone: both rooms lit; Lobby fitting 1 at 70 and at 0. On the pixels that show an office surface whose line to the lamp meets a built surface (108,270 of 108,270 rays, STATED), 0 pixels differ between the two. Today: 17,898 and 906 pixels fall by more than 12 (STATED). Your two points are read by name: [780, 200] and [200, 270] must not move with fitting 1; the two Lobby samples must move exactly as today.
- T2, real light kept: the pixels that show the Lobby through D21 on a clear line (9,115 and 3,845 rays, STATED) are the same pixel for pixel with the change on and off. For fitting 3: office pixels with a clear line (14,310) the same on and off; office pixels with a solid line (93,960) no longer move when fitting 3 is switched.
- T3, the control: the number set to 0 gives today's pictures byte for byte (T1 then fails as today), so the test is shown to be able to fail.
- T4, nothing hidden: the 16 switches of R398 measured before and after with the bars as they are; every switch that falls is reported with both numbers. Switch 14 before and after by mail 407.
- T5, cost: the probe's count and the program count the same; the time of a picture before and after at three places (this machine draws in software: it can say "not worse here", nothing about a Quest 3); crops of a creature, a prop and a door leaf in a lit room pixel-equal before and after.
- T6, Film: the five hashes.
- T7, door edges: the faces of D21's opening and of one arch, with a lamp that looks into the opening from either side: the same as today on both halves. With a lamp that does not (fitting 1 at your point [200, 270]): no change when it is switched.

## UNKNOWN

- The cost at the pixel on a Quest 3 (everything on a headset is UNKNOWN here).
- How many openings the busiest room and spot pair needs (READ: the Service corridor has 8 doors, the Lobby 5; the inner window cuts are not counted yet).
- Whether the program count holds (one more number block for each room material; T5 says).
- Whether any other view than S14 shows a visible loss that a player would call wrong.

## Needs a ruling

1. Way A as written, or own-room-only for a first trial (cheaper, loses the doorway light)?
2. May the first build be the Lobby and the office alone (two rooms, one number), with T1 to T7, before all 14 rooms?
3. Shut door leaves: leave as "open always" for now?

## Other

- Lead 630 read: 77 is the control, R399 stays open, no light or cure for the plug.
- play-78 is in flight: rooms-c-44 merged as its one owner commit (6f54b012), the five Storage files READ equal to 932bbc5 blob for blob, the fold 1a3c6c3b changes only Storage's entry (its hung night light at [18.6, 3, 5] gone from the lamps; the line of J4 the same), props `HOLD 39 files`; the checks began at 3:44 PM MT.
- No REQUEST line.
