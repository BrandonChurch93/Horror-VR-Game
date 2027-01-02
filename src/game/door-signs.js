import * as THREE from 'three';
import { HALL_COVER } from '../core/hall-runner.js';
import { CASE_SIGN } from '../core/service-sign.js';

// One enamel label per destination in two finishes. A single draw covers
// both approaches to every opening, with ordinary world depth and occlusion.
const W = 512, H = 96;
const span = r => r.stacked ? 2 : 1;
function makeAtlas(rooms) {
  const sheet = document.createElement('canvas');
  sheet.width = 2 * W;
  sheet.height = rooms.length * H;
  const g = sheet.getContext('2d');
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  for (const [i, label] of rooms.entries()) for (const lit of [false, true]) {
    const r = !lit && label?.idle ? label.idle : label;
    if (!r) continue; // second row of a tall plate
    const x = lit ? W : 0, y = i * H, h = H * span(r);
    const box = (pad, ink) => {
      g.fillStyle = ink;
      g.fillRect(x + pad, y + pad, W - 2 * pad, h - 2 * pad);
    };
    box(0, '#0b0e12');
    box(4, lit ? '#ffdc96' : '#846b47');
    box(8, '#221f18');
    box(11, r.cover ? '#135341' : r.runner ? '#761e2b' : lit ? '#ffb842' : '#111c22');
    // Inlaid brass rule, corner fixings and a stamped small-cap legend.
    g.fillStyle = r.cover ? '#e4c488' : lit ? '#724009' : '#735e40';
    for (const u of [23, W - 27]) for (const v of [21, h - 25]) g.fillRect(x + u, y + v, 4, 4);
    for (const v of [15, h - 17]) g.fillRect(x + 44, y + v, W - 88, 2);
    g.fillStyle = r.cover ? '#fff2d4' : r.runner ? '#ffdf99' : lit ? '#1c130c' : '#c2ad86';
    if (r.stacked) {
      // The end of the armour case is too narrow for a lintel. Keep
      // the arrow as tall as both lines so it reads from inside H11.
      g.font = 'bold 68px Georgia, "DejaVu Serif", serif';
      g.letterSpacing = '4px';
      const [top, bottom] = r.name.toUpperCase().split(' ');
      const centre = r.plain ? W / 2 : r.right ? W - 331 : 331;
      g.fillText(top, x + centre, y + 64, r.plain ? 392 : 276);
      g.fillText(bottom, x + centre, y + 134, r.plain ? 392 : 276);
      if (r.plain) continue;
      if (r.cover) g.fillStyle = '#83ffc1';
      g.beginPath();
      for (const [u,v] of [[35,96],[108,34],[108,79],[174,79],[164,96],[174,113],[108,113],[108,158]])
        g.lineTo(x + (r.right ? W - u : u), y + v);
      g.fill();
      continue;
    }
    g.font = 'bold 42px Georgia, "DejaVu Serif", serif';
    g.letterSpacing = r.name.length <= 10 ? '4px' : '1px';
    // Set the legend within its own column, clear of the arrow even if
    // the browser substitutes a wider serif face.
    const start = r.left ? 140 : 44, end = W - (r.right ? 140 : 44);
    g.fillText(r.name.toUpperCase(), x + (start + end) / 2, y + 50, end - start);
    if (r.left || r.right) {
      if (r.cover) g.fillStyle = '#83ffc1';
      g.beginPath();
      for (const [u, v] of [[48, 48], [78, 24], [78, 41], [124, 41], [124, 55], [78, 55], [78, 72]])
        g.lineTo(x + (r.right ? W - u : u), y + v);
      g.fill();
    } else if (lit) {
      // Two downward chevrons also distinguish the exit without colour.
      for (const u of [32, W - 32]) for (let k = 0; k < 8; k++) {
        g.fillRect(x + u - 13 + k, y + 39 + k, 26 - 2 * k, 3);
        g.fillRect(x + u - 13 + k, y + 51 + k, 26 - 2 * k, 3);
      }
    }
  }
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function buildDoorSigns(map, nav) {
  const vertices = [], triangles = [], uv = [], faces = new Map();
  const quad = (a, b, c, d) => {
    const i = vertices.length / 3;
    vertices.push(...a, ...b, ...c, ...d);
    triangles.push(i, i + 1, i + 2, i, i + 2, i + 3);
    // Sides sample the dark metal at the edge of the first plate.
    for (let n = 0; n < 4; n++) uv.push(0.002, 0.96);
    return i;
  };
  const labels = [...nav.rooms, { name: 'Valve' }, { name: 'Valve', left: true }];
  const serviceRow = labels.push({ name: 'Service', left: true }) - 1;
  const shopRow = labels.push({ name: 'Workshop', right: true }) - 1;
  const treeRow = labels.push({ name: HALL_COVER, left: true, runner: true }) - 1;
  const armourRow = labels.push({ name: 'Armour hall', right: true }) - 1;
  const dockArmourRow = labels.push({ name: 'Armour hall', left: true }) - 1;
  const eastRow = labels.push({ name: 'Antiquities', left: true }) - 1;
  const southRow = labels.push({ name: 'Antiquities', right: true }) - 1;
  const greatRow = labels.length;
  labels.push({ name: 'Great Hall', stacked: true }, null);
  const lobbyRow = labels.push({ name: 'Lobby', right: true }) - 1;
  const trolleyRow = labels.push({ name: 'Trolley 09', right: true, cover: true,
    idle: { name: 'Service corridor' } }) - 1;
  const guardRow = labels.length;
  labels.push({ name: 'Sentry box', right: true, stacked: true, cover: true,
    idle: { name: 'Foot guards', stacked: true, plain: true } }, null);
  const sentryRow = labels.push({ name: 'Sentry box', left: true, cover: true,
    idle: { name: 'Armour hall' } }) - 1;
  const rows = labels.length;
  function plate(front, back, to, reverse) {
    const i = quad(...front);
    const rear = quad(back[1], back[0], back[3], back[2]);
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4;
      quad(back[k], back[j], front[j], front[k]);
    }
    return { i, to, repeater: reverse == null ? undefined : { i: rear, to: reverse } };
  }
  for (const d of nav.doors) for (const node of [d.na, d.nb]) {
    const from = nav.rooms[nav.room[node]].id;
    const to = nav.rooms.findIndex((r) => r.id === (from === d.a ? d.b : d.a));
    const arch = d.kind === 'arch', horizontal = d.wall === 'h';
    const sign = horizontal ? Math.sign(nav.y[node] - d.y) : Math.sign(nav.x[node] - d.x);
    const nx = horizontal ? 0 : sign, nz = horizontal ? sign : 0;
    const high = arch ? map.arch_h + 0.46 : map.door_h + 0.34;
    const w = arch ? 1.23 : 0.8, h = w * H / W;
    const point = (u, v, away) => [d.x + nx * away + nz * u, high + v, d.y + nz * away - nx * u];
    const corners = (depth) => [point(-w, -h, depth), point(w, -h, depth), point(w, h, depth), point(-w, h, depth)];
    // The plaster above the doors projects 120 mm past the wall except
    // in the dock. The hall and the service turn have deeper surrounds.
    const proud = from === 'lobby' && d.code === 'D16' ? .193
      : from === 'hall' && d.code === 'D11' ? .158
      : from === 'corridor' && ['D2','D3','D10','D11','D12'].includes(d.code) ? .149
      : !arch && from !== 'dock' ? .129 : .083;
    faces.set(d.code + ':' + from, plate(corners(map.wall + proud), corners(map.wall - 0.003), to));
  }
  function wallPlate(x, y, z, width, depth, row) {
    // Reverse both winding and lettering on the south wall. To a guard
    // looking out of Storage, right is west (decreasing world X).
    const side = Math.sign(depth), w = side * width / 2, h = width / 2 * H / W * span(labels[row]);
    const corners = d => [[x - w, y - h, d], [x + w, y - h, d], [x + w, y + h, d], [x - w, y + h, d]];
    return plate(corners(z + depth), corners(z - side * .01), row);
  }
  // The crate is straight ahead of the Service corridor. Point left
  // along the wall, then mark both spans of the aisle and the pipe.
  const valve = [], pipe = map.jobs.find(j => j.code === 'J4');
  const pile = map.furn.find(f => f.id === 'crate_pile');
  if (pipe) {
    const tag = (x, y, z, width, left = false) =>
      valve.push(wallPlate(x, y, z, width, .04, nav.rooms.length + Number(left)));
    tag((pile.x0 + pile.x1) / 2, 1.44, pile.y1, 1.25, true);
    for (const id of ['rack_s0', 'rack_n0']) {
      const rack = map.furn.find(f => f.id === id);
      tag(pipe.wx, rack.h - 0.13, rack.y1, 2 * (pipe.wx - rack.x1) + 0.2);
    }
    tag(pipe.wx, 1.79, pipe.wy + 0.16, 0.72);
  }
  // From the spray booth the D2 lintel is hidden by two rows of
  // shelving. Put a repeater on the east face of the same crate pile.
  const service = faces.get('D2:storage');
  if (service && pile) {
    const z = (pile.y0 + pile.y1) / 2, w = (pile.y1 - pile.y0) / 2 - .08;
    const y = 1.53, h = w * H / W;
    const face = x => [[x,y-h,z+w], [x,y-h,z-w], [x,y+h,z-w], [x,y+h,z+w]];
    service.repeater = plate(face(pile.x1 + .043), face(pile.x1 - .03), serviceRow);
  }
  // D3 is edge-on from the Great Hall. Read the right turn through
  // the open D11 leaves, before reaching the switch or the trolley.
  const hall = nav.doors.find(d => d.code === 'D11');
  const shop = nav.doors.find(d => d.code === 'D3');
  const turnWidth = 1.7;
  const turn = hall && shop && wallPlate(hall.x, 1.69, shop.y + map.wall, turnWidth, .072, shopRow);
  // From the Workshop, west reads as right. Keep the arrow on the far
  // wall behind passing hunters, aligned with the turn in the floor stripe.
  // Just above the dado leaves room below D3's lintel for both VR lines.
  const trolley = hall && shop && wallPlate(shop.x, 1.4, hall.y - map.wall, 1.5, -.07, trolleyRow);
  // The fixed red leaf opposite D2 is 60 mm proud of the wall. Keep
  // the face on its casing, behind the player and any passing hunter.
  const storage = nav.doors.find(d => d.code === 'D2');
  const armour = nav.doors.find(d => d.code === 'D10');
  const west = storage && armour && wallPlate(storage.x - .3, 1.68, armour.y - map.wall, 1.28, -.13, armourRow);
  // Leaving the van, east reads as left. At the far end the Riser
  // cupboard hides the turn and the lintel is edge-on along the lane.
  // The hanging board points south on both approaches to the same door.
  const dock = nav.doors.find(d => d.code === 'D1');
  const gallery = nav.doors.find(d => d.code === 'D12');
  const east = dock && gallery && wallPlate(dock.x, 1.68, gallery.y - map.wall, 1.6, -.07, eastRow);
  // D10 is left from the dock but right from Storage. Reuse the
  // Antiquities plate at D1 rather than hanging two arrows together.
  const dockArmour = east && armour && { ...east, to: dockArmourRow };
  const entrance = faces.get('D12:corridor');
  if (entrance) {
    const { x, y, z, halfWidth:w } = CASE_SIGN, h = w * H / W;
    const face = u => [[u,y-h,z-w], [u,y-h,z+w], [u,y+h,z+w], [u,y+h,z-w]];
    entrance.repeater = plate(face(x - .044), face(x + .044), southRow, eastRow);
  }
  // Looking south through the sentry slit, east is left. Repeat D13
  // on the solid end panel; the nearer D15 sign leads to the court.
  const great = faces.get('D13:armour'), niche = map.furn.find(f => f.id === 'wsuit0');
  if (great && niche) {
    great.repeater = wallPlate((niche.x0 + niche.x1) / 2, 1.61, niche.y0,
      niche.x1 - niche.x0 - .06, -.02, greatRow);
  }
  // Keep each cue against solid scenery, never across the pursuit.
  // At the keys the first suit hides H11. At the bend the box itself
  // can be outside the left edge of both lenses.
  const guard = map.furn.find(f => f.id === 'wsuit2');
  const box = map.furn.find(f => f.id === 'sentry');
  const join = guard && wallPlate((guard.x0 + guard.x1) / 2, 1.61, guard.y1,
    guard.x1 - guard.x0 - .06, .02, guardRow);
  const sentry = box && armour && wallPlate(box.x1 + .85, 1.54, armour.y + map.wall, 1.38, .075, sentryRow);
  // The D19 lintel is hidden by the first partition from Antiquities.
  // Use the clear band above the shipwreck, not the painting or ropes.
  const lobby = faces.get('D19:paintings'), wreck = map.furn.find(f => f.id === 'part2');
  if (lobby && wreck) {
    lobby.repeater = wallPlate((wreck.x0 + wreck.x1) / 2, wreck.h - .21, wreck.y0, 1.6, -.04, lobbyRow);
  }
  // A permanent exhibit direction on the Lobby side, visible before
  // the carpet comes into view. Only the tree itself says HIDE or CLOSED.
  const arch = nav.doors.find(d => d.code === 'D16');
  let tree;
  if (arch) {
    const x = arch.x - arch.w / 2 - 1.26, y = 1.63, z = arch.y + map.wall;
    // Keep the last letters clear of the left pier when looking back
    // along the wall from under the arch.
    tree = wallPlate(x, y, z, 1.54, .15, treeRow);
  }
  const surface = new THREE.BufferGeometry();
  surface.setIndex(triangles);
  surface.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const coords = new THREE.Float32BufferAttribute(uv, 2);
  surface.setAttribute('uv', coords);
  function setFace({ i, to, repeater }, lit) {
    const u = lit ? 0.5 : 0, v = 1 - to / rows, bottom = v - span(labels[to]) / rows;
    coords.setXY(i, u, bottom);
    coords.setXY(i + 1, u + 0.5, bottom);
    coords.setXY(i + 2, u + 0.5, v);
    coords.setXY(i + 3, u, v);
    if (repeater) setFace(repeater, lit);
  }
  for (const face of faces.values()) setFace(face, false);
  for (const face of valve) setFace(face, false);
  if (turn) setFace(turn, false);
  if (trolley) setFace(trolley, false);
  if (join) setFace(join, false);
  if (sentry) setFace(sentry, false);
  if (west) setFace(west, false);
  if (east) setFace(east, false);
  if (tree) setFace(tree, false);
  const mesh = new THREE.Mesh(surface, new THREE.MeshBasicMaterial({
    map: makeAtlas(labels), color: new THREE.Color(0.38, 0.38, 0.38),
  }));
  mesh.name = 'Museum door signs';
  let active, pipeLit = false, corner, dockFace;
  function show(route, guardX = -Infinity) {
    const next = route?.door ? faces.get(route.door + ':' + route.room) : undefined;
    const leak = route?.code === 'J4';
    // The wall arrow is for the turn out of Great Hall. Beyond its east
    // edge, especially looking back from the trolley, light only D3.
    const climate = turn && route?.code === 'J3' && ((route.room === 'hall' && route.door === 'D11') ||
      (route.room === 'corridor' && route.door === 'D3' && guardX <= hall.x + turnWidth / 2));
    const fromDock = route?.room === 'dock' && route.door === 'D1';
    const toArmour = route?.code === 'J6' && route.room === 'corridor' && route.door === 'D10';
    const fromStorage = route?.code === 'J6' && route.room === 'storage' && route.door === 'D2';
    const openCase = route?.code === 'J7' && (fromDock ||
      (route.room === 'corridor' && route.door === 'D12'));
    const leg = route?.cover?.code === 'H11' ? route.cover.leg : null;
    const arrow = leg === 'join' ? join : leg === 'aisle' || leg === 'cross' ? sentry
      : route?.cover?.code === 'H9' ? trolley
      : climate ? turn : (fromStorage || toArmour) ? west : undefined;
    const dockArrow = toArmour || (fromDock && route.code === 'J6') ? dockArmour : openCase ? east : undefined;
    if (active === next && pipeLit === leak && corner === arrow && dockFace === dockArrow) return;
    if (active !== next) {
      if (active) setFace(active, false);
      if (next) setFace(next, true);
    }
    if (pipeLit !== leak) for (const face of valve) setFace(face, leak);
    if (corner !== arrow) {
      if (corner) setFace(corner, false);
      if (arrow) setFace(arrow, true);
    }
    if (east && dockFace !== dockArrow) setFace(dockArrow ?? east, !!dockArrow);
    coords.needsUpdate = true;
    active = next;
    pipeLit = leak;
    corner = arrow;
    dockFace = dockArrow;
  }
  return { mesh, show };
}
