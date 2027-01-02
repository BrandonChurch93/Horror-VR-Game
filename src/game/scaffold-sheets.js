import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';
import { lowSlideStay, trackedSlide } from './sliding-handles.js';

// The continuous wrap in room.py has an open seam down the east face.
// Gather both skins there, not a second curtain in front of the old one.
// The upper ties, returns, UV sets and existing rip stay on the room mesh.
const span = 1.02;

// The lower east rail in the baked court bisects a crawling Listener.
// Drop the complete tube and both couplers to the foot of the standards.
// The cross rails end in the same area: match the rings and clamp corners,
// not a bounding box that would stretch the ends of the other tubes.
function lowerRail(cloth, h) {
  const steel = cloth.parent?.getObjectByName('sculpture_steel')?.geometry;
  const p = steel?.attributes.position;
  if (!p || p.count !== 4012 || steel.index?.count !== 6018) return;
  const tube = [], ends = [[], []], near = (a, b) => Math.abs(a - b) < .0001;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - h.x, y = p.getY(i) - .998, z = p.getZ(i) - h.z;
    if (near(Math.abs(z), 1.078) && near(Math.hypot(x - 1.076, y), .024)) tube.push(i);
    else if (near(Math.abs(x - 1.052), .036) && near(Math.abs(y), .034) &&
        near(Math.abs(Math.abs(z) - 1.028), .034)) ends[Number(z > 0)].push(i);
  }
  if (tube.length !== 56 || ends.some(end => end.length !== 24)) return;
  for (const i of [...tube, ...ends[0], ...ends[1]]) p.setY(i, p.getY(i) - .6);
  p.needsUpdate = true;
  steel.computeBoundingBox();
  steel.computeBoundingSphere();
}

function fold(geometry, h, pass) {
  const { position, normal } = geometry.attributes;
  const p = position.clone(), n = normal.clone(), v = new T.Vector3();
  const smooth = T.MathUtils.smoothstep;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i) - h.z;
    if (x < h.x + 1.09 || Math.abs(z) >= span) continue;
    // Gather the low right fold around the Listener's pass. Leave the
    // hem, shoulder-height tear and overhead ties in place. The passage
    // must open at least as far as the tear during an exit slide.
    const gap = height => {
      const low = z > 0 ? 1 - smooth(height, .96, 1.44) : 0;
      return pass
        ? (.86 + .11 * low) * (1 - smooth(height, 1.89, 2.74))
        : (z > 0 ? .79 + .18 * low : .49) * smooth(height, .31, .57) * (1 - smooth(height, 1.75, 2.16));
    };
    const draw = gap(y), along = Math.sign(z) - z / span;
    p.setZ(i, p.getZ(i) + draw * along);
    // Inverse transpose of the gathered surface. Retain the smooth
    // normals across the separately light-mapped quads and the two lips.
    const squeeze = 1 - draw / span, slope = along * (gap(y + .001) - gap(y - .001)) / .002;
    v.fromBufferAttribute(normal, i);
    v.set(v.x * squeeze, v.y * squeeze - slope * v.z, v.z).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return { position: p, normal: n };
}

function fittings(root, oak) {
  const timber = hardware(root), pins = hardware(root), rail = hardware(root);
  const iron = 0x2a373b, steel = 0x9b998e;
  // Catches for the telescoping stays and a fixed top plate for the
  // HIDE/CLOSED sign, independent of the two banks of loose canvas.
  rail.box(iron, 1.303, 1.948, 0, .026, .189, .62);
  for (const side of [-1, 1]) {
    rail.box(iron, 1.202, 1.948, .268 * side, .202, .041, .026);
    for (const y of [.946, 1.154]) {
      rail.box(iron, 1.176, y, 1.02 * side, .228, .047, .052);
      rail.box(steel, 1.272, y, 1.02 * side, .045, .06, .064);
    }
    // Cross the aisle above the grip and below the sign. Give the
    // boards separate faces and nail heads, visible from either approach.
    const x = side > 0 ? 1.305 : 1.34, angle = side * .59;
    timber.add(new T.BoxGeometry(.034, .166, 2.59).rotateX(angle),
      side > 0 ? 0xc99563 : 0xe3b784, x, 1.57, 0);
    for (const u of [-1.20, 1.20]) {
      const z = u * Math.cos(angle), y = 1.57 - u * Math.sin(angle);
      pins.box(iron, x + .018, y, z, .006, .084, .067);
      for (const dy of [-.024, .024])
        pins.add(new T.CylinderGeometry(.011, .011, .014, 8).rotateZ(Math.PI/2), steel, x + .025, y + dy, z);
    }
  }
  const brackets = rail.finish('Scaffold · grip stops'), boards = new T.Group();
  boards.name = 'Scaffold · crossed boards';
  root.add(boards);
  const wood = timber.finish('Scaffold · blocking timbers', { map: oak, metalness: 0, roughness: .87 });
  const { position, uv } = wood.geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getZ(i), position.getY(i));
  const nails = pins.finish('Scaffold · fasteners');
  boards.add(wood, nails);
  for (const mesh of [brackets, wood, nails]) {
    floorLit(mesh.material);
    mesh.receiveShadow = true;
  }
  return boards;
}

// Echo the HIDE plate just above the top socket. The bar itself can
// sit below the guard's view on the turn from the PA. Local -Z faces
// the aisle, even when the flashlight hand reverses the slide.
function gripTab(frame) {
  const tab = hardware(frame);
  tab.box(0x75512e, 0, .126, .016, .029, .028, .016);
  tab.box(0x433424, 0, .182, .016, .096, .110, .011);
  tab.box(0xb09057, 0, .182, .010, .092, .106, .004);
  tab.box(0x0c3a30, 0, .182, .007, .086, .100, .003);
  for (const x of [-.035, .035]) {
    tab.barrel(0xbda16e, x, .222, .005, .0035, .003);
    tab.box(0x392a1c, x, .222, .003, .005, .001, .002);
  }
  for (const y of [.173, .207]) {
    const v = new T.PlaneGeometry(.062, .014, 2, 1).rotateY(Math.PI);
    const p = v.attributes.position;
    for (const i of [1, 4]) p.setY(i, p.getY(i) - .022);
    tab.add(v, 0x73dca8, 0, y, .004);
  }
  return tab.finish('Scaffold · grip chevrons', new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
}

// The seam and the HIDE sign are edge-on from the amp cupboard. Bolt
// the matching right arrows to the fixed return, not the sliding grip.
function turnPlate(root) {
  const plate = hardware(root);
  plate.box(0x493725, 0, 0, 0, .396, .218, .023);
  plate.box(0xad8d54, 0, 0, .012, .388, .210, .008);
  plate.box(0x0c3a30, 0, 0, .017, .372, .194, .004);
  for (const x of [-.16, .16]) {
    plate.barrel(0x382b1f, x, 0, -.056, .022, .102);
    plate.barrel(0xbda16e, x, 0, .02, .011, .006);
    plate.box(0x483523, x, 0, .023, .014, .003, .001);
  }
  for (const x of [-.098, .024]) {
    const arrow = new T.PlaneGeometry(.048, .148, 1, 2);
    const p = arrow.attributes.position;
    for (const i of [2, 3]) p.setX(i, p.getX(i) + .074);
    plate.add(arrow, 0x73dca8, x, 0, .02);
  }
  const sign = plate.finish('Scaffold · turn chevrons', new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  sign.position.set(-.36, 1.67, 1.286);
  return sign;
}

export function buildScaffoldSheets(group, cloth, h, oak) {
  const g = cloth?.geometry;
  // Two skins of 146 columns by 22 rows. Fall back to the ordinary
  // hiding view if another room file doesn't provide this wrap.
  if (!cloth?.isMesh || g.index?.count !== 38544 || g.attributes.position.count !== 25696 ||
      !g.attributes.normal || g.morphAttributes.position) return null;
  lowerRail(cloth, h);
  const poses = [fold(g, h, true), fold(g, h, false)];
  for (const key of ['position', 'normal']) g.morphAttributes[key] = poses.map(pose => pose[key]);
  cloth.updateMorphTargets();
  const root = new T.Group();
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  group.add(root);
  // The exit faces across the search path. A full-height upper rail
  // crosses the Listener's head at the near end of its pass.
  return trackedSlide(root, h, cloth, span, 1.948, {
    braces: fittings(root, oak), insideStay: lowSlideStay, outsideMarker: gripTab, approachMarker: turnPlate(root),
  });
}
