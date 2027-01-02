import * as THREE from 'three';
import { hardware } from './repair-hardware.js';
import { floorLit } from '../core/play.js';
import { slidingCover } from './sliding-cover.js';
import { insideGripUnder } from '../xr/numbers.js';

// The scaffold and coats look down on a low patrol. Space the compact
// sockets beyond the full glove without raising the rail into that view.
export const lowSlideStay = .08;

// The two stays telescope to the post on the slide side. They stop at
// the handle so the player can look straight out between the two banks.
function runner(root, h, inside, width, offset, halfHeight = .104, inset = .45) {
  const frame = new THREE.Group(), car = hardware(frame), rods = hardware(frame), grip = hardware(frame);
  root.add(frame);
  // Local +Z faces the way in from the outside, the sightline from
  // inside. At the scaffold these are two different headings (way.edgeOf).
  const dx = (inside ? h.lx ?? h.ex : h.ex) - h.x, dz = (inside ? h.lz ?? h.ez : h.ez) - h.z;
  const length = Math.hypot(dx, dz), fx = dx / length, fz = dz / length;
  const reach = inside ? .35 : length - inset;
  frame.rotation.y = Math.atan2(fx, fz);
  const iron = '#233035', rim = '#85958d', brass = '#b47638', yellow = '#efac55';
  const finish = (parts, label) => {
    const mesh = parts.finish(root.name + ' · ' + label, { emissive: '#090c10', roughness: 0.57 });
    floorLit(mesh.material);
    mesh.receiveShadow = true;
    return mesh;
  };
  const label = inside ? 'inside' : 'outside';
  for (const dy of [-halfHeight, halfHeight]) {
    rods.add(new THREE.CylinderGeometry(0.009, 0.009, 1, 10).rotateZ(Math.PI / 2), rim, 0.5, dy, 0.033);
    car.barrel(brass, 0, dy, 0.016, 0.017, 0.043);
    car.box(yellow, 0.023, dy, 0.033, 0.071, 0.032, 0.032);
  }
  // Leave room for the guard's knuckles between the stays.
  // The narrower return tucks behind the direction plate on the outside.
  car.box(iron, .057, 0, .041, .018, halfHeight * 2 - .002, .013);
  grip.barrel(iron, 0, 0, 0, 0.018, halfHeight * 2, true);
  finish(car, label + ' slide');
  const rail = finish(rods, label + ' rails'), bar = finish(grip, label + ' grip');
  function place(side, hand) {
    frame.visible = true;
    const x = side * (inside ? .15 : offset);
    if (hand) frame.position.set(hand[0] - h.x, hand[1], hand[2] - h.z);
    else frame.position.set(fx * reach + fz * x, inside ? h.eye - insideGripUnder(h.code) : 1.05, fz * reach - fx * x);
    const sign = inside ? side : -side;
    frame.scale.set(sign, 1, inside ? 1 : -1);
    rail.scale.x = width - sign * (fz * frame.position.x - fx * frame.position.z);
    bar.visible = !hand;
  }
  function follow(c, p) {
    const along = fz * c.way[0] - fx * c.way[2];
    place(inside ? along : -along, p);
  }
  return { frame, place, follow };
}

// H4 and H12 supply centre grips. The cloakroom has a single off-centre
// grip: changing flashlight hands swaps only the inside slide.
export function trackedSlide(root, h, curtain, width, crown, {
  shutter, braces, offset = .18, insideStay, inset, outsideSide, outsideMarker, approachMarker, removable = false,
} = {}) {
  const slide = slidingCover(h, curtain.morphTargetInfluences);
  const inside = runner(root, h, true, width, offset, insideStay), outside = runner(root, h, false, width, offset, undefined, inset);
  const marker = outsideMarker?.(outside.frame);
  let locked = false;
  function block(shut) {
    locked = shut;
    if (marker) marker.visible = !locked;
    if (approachMarker) approachMarker.visible = !locked;
    if (shutter) { shutter.visible = shut; curtain.visible = !shut; }
    if (removable) {
      curtain.visible = !shut;
      if (shut) inside.frame.visible = outside.frame.visible = false;
    }
    if (braces) braces.visible = shut;
    if (shut) slide.show(null);
  }
  function show(b, elapsed, caught, light) {
    slide.show(locked ? null : b, elapsed, caught);
    const here = b?.hidden === h.i && b.phase !== 'free';
    // Match way.edgeOf even before the player is close enough to see
    // the live grip. Changing flashlight hands mirrors both tracks.
    const side = light === 'left' ? -1 : 1;
    inside.frame.visible = outside.frame.visible = false;
    if (marker) marker.visible = !locked && !here;
    if (approachMarker) approachMarker.visible = !locked && !here;
    if (locked && removable) return;
    if (!here) outside.place(outsideSide ?? side);
    else if (!caught && b.phase === 'hidden') inside.place(side);
  }
  function follow(c, p, panel) {
    if (locked && removable) return;
    const exit = c.mode === 'out';
    if (c.open && !locked && curtain.visible) slide.slide(c.d / c.need, exit);
    (exit ? inside : outside).follow(c, p);
    if (exit) return;
    if (marker) marker.visible = c.open && !locked;
    panel.position.set(p[0] + c.way[0] * .135 - c.out2[0] * .03, p[1], p[2] + c.way[2] * .135 - c.out2[1] * .03);
    // The plate marks a slide along its local +X, away from the grip.
    panel.rotation.set(0, Math.atan2(-c.way[2], c.way[0]), 0);
    panel.scale.set(0.17, 0.236, 0.012);
    panel.visible = true;
  }
  block(false);
  show(null);
  return { i: h.i, code: h.code, crown, show, follow, block: shutter || braces || removable ? block : null,
    get fittedEntry() { return !!marker && !locked; },
    insideBar: insideStay && (insideStay + .016) * 2,
    state: () => ({ ...slide.state(), shutter: !!shutter?.visible, ...(braces ? { locked } : {}),
      ...(removable ? { hung: curtain.visible } : {}) }) };
}
