import * as THREE from 'three';
import { hardware } from './repair-hardware.js';
import { floorLit } from '../core/play.js';
import { slidingCover } from './sliding-cover.js';

// The two stays telescope to the post on the slide side. They stop at
// the handle so the player can look straight out between the two banks.
function runner(root, inside, out, reach, width) {
  const frame = new THREE.Group(), car = hardware(frame), rods = hardware(frame), grip = hardware(frame);
  root.add(frame);
  const iron = '#233035', rim = '#85958d', brass = '#b47638', yellow = '#efac55';
  const finish = (parts, label) => {
    const mesh = parts.finish(root.name + ' · ' + label, { emissive: '#090c10', roughness: 0.57 });
    floorLit(mesh.material);
    mesh.receiveShadow = true;
    return mesh;
  };
  const label = inside ? 'inside' : 'outside';
  for (const dy of [-0.104, 0.104]) {
    rods.add(new THREE.CylinderGeometry(0.009, 0.009, 1, 10).rotateZ(Math.PI / 2), rim, 0.5, dy, 0.033);
    car.barrel(brass, 0, dy, 0.016, 0.017, 0.043);
    car.box(yellow, 0.023, dy, 0.033, 0.071, 0.032, 0.032);
  }
  car.box(iron, 0.035, 0, 0.033, 0.032, 0.206, 0.033);
  grip.barrel(iron, 0, 0, 0, 0.018, 0.208, true);
  finish(car, label + ' slide');
  const rail = finish(rods, label + ' rails'), bar = finish(grip, label + ' grip');
  function place(x, sign, hand) {
    frame.visible = true;
    if (hand) frame.position.set(x, hand[1], hand[2] - root.position.z);
    else frame.position.set(x, inside ? 1.32 : 1.05, out * (inside ? 0.35 : reach));
    frame.scale.set(sign, 1, inside ? out : -out);
    rail.scale.x = width - sign * x;
    bar.visible = !hand;
  }
  return { frame, place };
}

// The covers slide along X. Aisles can face either direction. At H4 the
// room supplies one centre grip instead of two mirrored starting points.
export function trackedSlide(root, h, curtain, width, crown, { shutter, offset = .18 } = {}) {
  const out = Math.sign(h.ez - h.z), reach = Math.abs(h.ez - h.z) - .45;
  const slide = slidingCover(h, curtain.morphTargetInfluences);
  const inside = runner(root, true, out, reach, width), outside = runner(root, false, out, reach, width);
  function block(shut) {
    if (shutter) shutter.visible = shut;
    curtain.visible = !shut;
  }
  function show(b, elapsed, caught, light) {
    slide.show(b, elapsed, caught);
    const here = b?.hidden === h.i && b.phase !== 'free';
    // Match way.edgeOf even before the player is close enough to see
    // the live grip. Changing flashlight hands mirrors both tracks.
    const side = light === 'left' ? -out : out;
    inside.frame.visible = outside.frame.visible = false;
    if (!here) outside.place(side * offset, -side, null);
    else if (!caught && b.phase === 'hidden') inside.place(side * 0.15, side, null);
  }
  function follow(c, p, panel) {
    const exit = c.mode === 'out', sign = c.way[0];
    if (c.open && curtain.visible) slide.slide(c.d / c.need, exit);
    (exit ? inside : outside).place(p[0] - h.x, sign, p);
    if (exit) return;
    panel.position.set(p[0] + sign * 0.135, p[1], p[2] - out * 0.03);
    // The plate marks a slide along its local +X, away from the grip.
    panel.rotation.set(0, sign > 0 ? 0 : Math.PI, 0);
    panel.scale.set(0.17, 0.236, 0.012);
    panel.visible = true;
  }
  block(false);
  show(null);
  return { i: h.i, code: h.code, crown, show, follow, block: shutter ? block : null,
    state: () => ({ ...slide.state(), shutter: !!shutter?.visible }) };
}
