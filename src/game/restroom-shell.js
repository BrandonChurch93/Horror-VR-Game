// Restrooms. Work around the retained plaster mouldings and both real
// openings of rest.glb. In mm from the centre, looking out at each wall.
import { inlaidDoor, panelCeiling, trimMaterial } from './small-room.js';
import { form } from './pressed-metal.js';

const ink = 0x132328, green = 0x254844, jade = 0x456861, lip = 0x859a8d;
const sides = [-1, 1], quarter = Math.PI / 2;

function walls(bar) {
  for (const s of sides) {
    // Stop the rails at the architraves. The high rail passes just over
    // the vanity frame. Neither rail crosses the tap's signal plate.
    for (const [y, h, c, depth] of [[1997, 28, green, 24], [2020, 17, lip, 30], [343, 28, jade, 36]]) {
      bar('tile rail', c, 0, y, s*(2350-depth/2), 5700, h, depth);
      for (const k of sides) bar('tile rail', c, s*(2850-depth/2), y, k*(1625-depth/2), depth, h, 1450-depth);
    }
    inlaidDoor(bar, s*quarter, s === 1);
  }
  // Extraction grille offset over the locked bay, not another sign
  // over the middle stall. Each blade has a dark return underneath.
  bar('grille rim', jade, 990, 2500, 2330, 740, 296, 38);
  bar('grille recess', ink, 990, 2500, 2308, 700, 258, 12);
  for (let j = -3; j <= 3; j++) bar('grille blade', lip, 990, 2500+35*j, 2298, 684, 13, 16);
  for (const s of sides) bar('grille brace', green, 990+s*166, 2500, 2288, 17, 256, 12);
}

export function buildRestroomShell(parent, room) {
  const material = trimMaterial(room);
  const trim = form('Restrooms trim', material, [0, 0, 0], ({ bar }) => {
    walls(bar);
    panelCeiling(bar);
  });
  trim.userData.room = room.id;
  trim.position.set(37, 0, 37.5);
  parent.add(trim);
}
