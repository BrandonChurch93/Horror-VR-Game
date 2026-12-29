import * as T from 'three';
import { finish, form } from './pressed-metal.js';
import { animateKnock } from './knock.js';
import { buildSprayBottles } from './spray-bottles.js';

// The passage faces +Z. The whole chassis, wheels and linen rack draw
// together. Only the spray-bottle carrier comes off the cart.
const sea = 0x266668, deep = 0x164247, shade = 0x10282e, blue = 0x458483;
const bone = 0xe3d7b7, pearl = 0xf5ebd3, flax = 0xb69c76, amber = 0xedb548;
const steel = 0x96a7a6, bright = 0xd0d6c9, iron = 0x44545a, tyre = 0x20292c;
const brass = 0xab7542, gilt = 0xe4bd73;
const sides = [-1, 1];

function chassis() {
  return form('N12 cleaning cart', finish(.48, .22), [0, 0, 0], ({ bar, pin, add }) => {
    // Forks, swivels and wide rubber tyres. The outside of the tyre
    // touches the tile 300 mm in front of the axle line of the cart.
    for (const x of [-481, 481]) for (const side of sides) {
      const z = 270 * side;
      const disk = (name, color, r, half) =>
        pin(name, color, [x, 72, z - half], [x, 72, z + half], r, 20);
      disk('rubber', tyre, 72, 30);
      disk('rim', steel, 56, 31);
      disk('hub', deep, 44, 33);
      disk('bearing', brass, 23, 35);
      disk('axle', bright, 11, 48);
      for (const d of sides) {
        bar('fork', iron, x, 115, z + d * 39, 34, 90, 9);
        bar('fork cap', steel, x, 76, z + d * 39, 32, 28, 10);
      }
      bar('swivel', steel, x, 155, z, 72, 12, 90);
    }
    // Rolled tray bands. The dark wipe mat is flush with the steel lip.
    for (const h of [218, 1000]) {
      bar('bumper', tyre, 0, h - 36, 0, 1200, 44, 696);
      for (const s of sides) {
        bar('shoe', tyre, 0, h - 53, 348 * s, 1196, 10, 4);
        bar('rim', steel, 0, h - 32, 348 * s, 1160, 23, 4);
      }
      bar('trim', deep, 0, h - 12, 0, 1188, 20, 688);
      bar('mat', shade, 0, h - 1, 0, 1140, 2, 644);
      for (const s of sides) {
        bar('bead', bright, 0, h - 4, 339 * s, 1192, 8, 12);
        bar('handle lip', bright, 589 * s, h - 4, 0, 12, 8, 682);
      }
    }
    for (const x of [-535, 535]) {
      for (const z of [-300, 300]) {
        pin('upright', steel, [x, 207, z], [x, 957, z], 28);
        for (const h of [230, 900]) {
          pin('joint', brass, [x, h, z], [x, h + 36, z], 33);
          pin('lip', gilt, [x, h + 12, z], [x, h + 19, z], 34);
        }
        pin('push bar bracket', steel, [x, 832, z], [x * 1.08, 832, z], 16);
      }
      pin('push bar', bright, [x * 1.08, 832, -300], [x * 1.08, 832, 300], 18);
      pin('push grip', deep, [x * 1.08, 832, -205], [x * 1.08, 832, 205], 22);
      for (const z of [-207, 207]) pin('cuff', gilt, [x * 1.08, 832, z - 8], [x * 1.08, 832, z + 8], 22.2);
    }
    // The steel back catches the carrier when the cart goes over.
    bar('back', sea, 0, 580, -335, 1090, 730, 26);
    for (const x of [-451, -425, 425, 451]) bar('rear flutes', deep, x, 580, -344, 12, 670, 12);
    bar('locker', deep, -247, 580, 0, 528, 730, 592);
    for (const [h, height] of [[480, 492], [836, 197]]) {
      bar('drawer', sea, -247, h, 305, 492, height, 22);
      bar('pressed face', blue, -247, h, 317, 456, height - 40, 5);
      bar('inset', sea, -247, h + 2, 320, 446, height - 48, 4);
      const y = h + height / 2 - 64;
      for (const x of [-326, -168]) {
        pin('pull foot', brass, [x, y, 321], [x, y, 340], 10);
        pin('screw', bright, [x, y, 339], [x, y, 349], 5, 8);
      }
      pin('pull', gilt, [-326, y, 339], [-168, y, 339], 9);
    }
    for (let j = 0; j < 4; j++) {
      bar('vent', shade, -247, 311 + j * 30, 324, 265, 14, 6);
      bar('vent fold', blue, -247, 319 + j * 30, 329, 275, 8, 12);
    }
    // A black slip pictogram on a small enamel hazard plate. No text
    // texture to resolve at a distance, or in either eye during a turn.
    bar('sign frame', shade, -247, 522, 325, 202, 186, 6);
    bar('sign', amber, -247, 522, 329, 192, 176, 4);
    const mark = (a, b, r = 6) => pin('slip symbol', shade,
      [a[0] - 247, a[1] + 522, 335], [b[0] - 247, b[1] + 522, 335], r, 8);
    mark([-81, -68], [0, 70], 5); mark([0, 70], [81, -68], 5); mark([81, -68], [-81, -68], 5);
    pin('head', shade, [-263, 540, 334], [-263, 540, 340], 10);
    mark([-14, 4], [14, -23], 9); mark([-6, -4], [-30, -17]); mark([-3, -5], [13, 10]);
    mark([11, -22], [33, -14]); mark([33, -14], [50, -27]);
    mark([11, -22], [-7, -39]); mark([-7, -39], [9, -50]);
    mark([-52, -39], [-23, -39], 3); mark([-37, -50], [-16, -50], 3);

    bar('rack floor', steel, 266, 653, 0, 490, 26, 602);
    for (const [i, c] of [flax, bone, pearl, bone, pearl].entries()) {
      const y = 691 + i * 52, x = 267 + (i % 3 - 1) * 11;
      bar('linens', c, x, y, 19, 411, 50, 477);
      pin('fold', c, [x - 205, y, 257], [x + 205, y, 257], 25);
      for (const u of [-151, 151]) {
        bar('towel stripe', blue, x + u, y, 283, 12, 39, 2);
        bar('towel edging', sea, x + u + 11, y, 283, 4, 39, 2);
      }
    }
    // A zinc pail with a brass hoop and timber hand-rest.
    const section = (r, R, y, H, c) =>
      add(new T.CylinderGeometry(R, r, H - y, 24).translate(266, (y + H) / 2, 46), c, 'pail');
    section(145, 202, 218, 573, steel);
    section(145, 151, 218, 239, iron);
    section(200, 210, 551, 579, brass);
    section(208, 210, 573, 580, gilt);
    section(194, 194, 579, 581, iron);
    for (const s of sides) {
      pin('bail', brass, [266 + s * 204, 530, 46], [266 + s * 97, 346, 258], 7);
      pin('bail joint', gilt, [266 + s * 185, 530, 46], [266 + s * 214, 530, 46], 19);
    }
    pin('wood', 0x885333, [165, 346, 258], [367, 346, 258], 17);
    for (const h of [272, 617, 714])
      pin('guard rail', bright, [15, h, 298], [535, h, 298], 11);
  });
}

export function buildCleaningCart(group, maker, shelf) {
  const mesh = chassis(), bottles = buildSprayBottles(group);
  mesh.userData.room = shelf.room;
  group.add(mesh);
  const x = maker.x, z = maker.z, half = (shelf.y1 - shelf.y0) / 2;
  let peak, pivot, slide;
  const motion = animateKnock({
    duration: 34,
    pose(frame) {
      const t = frame / this.duration;
      const tilt = Math.PI / 2 * t * (.36 + .64 * t);
      const c = Math.cos(tilt), s = Math.sin(tilt);
      // As the castors roll back the lower bumper takes their weight.
      // The rear edge stays clear of the wall throughout the fall.
      const wheel = .30 * s, lip = half * s - .16 * c;
      const lift = Math.max(wheel, lip);
      pivot = wheel >= lip ? 'wheel' : 'bumper';
      mesh.rotation.x = tilt;
      mesh.position.set(x, lift, z - half * (1 - c));
      // The carrier skids to the high edge, tips over it, then slides
      // down the back. Keep the shoe on the metal, not suspended at
      // the height of a corner travelling away from it.
      const fromEdge = half * T.MathUtils.smoothstep(t, .16, .56);
      const along = shelf.h * (1 - .65 * T.MathUtils.smoothstep(t, .56, 1));
      peak = lift + along * c + fromEdge * s;
      slide = mesh.position.z + along * s - fromEdge * c;
    },
  }, maker.i);
  return {
    ...motion, bottles,
    show(alpha, seconds) {
      motion.show(alpha);
      bottles.show(seconds);
      // Only the untouched load rides over the rim. Once lifted, it
      // belongs to the hand/flight even while the cart is still moving.
      if (!maker.moved) bottles.load.position.set(x, peak, slide);
    },
    state: () => ({ at: mesh.position.toArray(), tilt: mesh.rotation.x, pivot, peak }),
  };
}
