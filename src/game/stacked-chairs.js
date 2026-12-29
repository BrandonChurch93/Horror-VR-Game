import * as T from 'three';
import { form, finish } from './pressed-metal.js';
import { animateKnock } from './knock.js';

// The porters have webbed three lecture chairs together for storage.
// They nest forwards, with each pair of legs outside the seat below.
// Local +Z faces the aisle. All measurements in the forms are mm.
const oak = 0x93562f, honey = 0xc8894c, umber = 0x542e20, wear = 0xd9a066;
const green = 0x22544c, welt = 0x649181, dark = 0x14282c;
const brass = 0xc18a42, gilt = 0xf3cf85, web = 0xd37829, edge = 0xfabe58;
const sides = [-1, 1];

function stack() {
  return form('N13 stacked chairs', finish(.58, .12), [0, 0, 0], ({ bar, pin, add }) => {
    for (let i = 0; i < 3; i++) {
      const y = 120 * i, z = (i - 1) * 60, wood = [0x814126, oak, 0xa26334][i];
      const block = (part, color, x, up, forward, w, h, d, lean) =>
        bar(part, color, x, y + up, z + forward, w, h, d, 0, lean);
      const rod = (part, color, a, b, r, n = 10) =>
        pin(part, color, [a[0], y + a[1], z + a[2]], [b[0], y + b[1], z + b[2]], r, n);
      for (const s of sides) {
        for (const end of [-192, 185]) {
          block('rubber shoe', dark, s * 367, 14, end, 40, 28, 43);
          block('ferrule', brass, s * 361, 39, end, 36, 24, 39, s * .295);
          block('splayed leg', wood, s * 306, 220, end, 30, 417, 36, s * .295);
          block('leg moulding', honey, s * 306, 221, end + 18, 10, 392, 3, s * .295);
          rod('peg', gilt, [s * 251, 401, end + 17], [s * 251, 401, end + 21], 7);
        }
        block('stretcher', wood, s * 312, 203, -4, 23, 30, 389);
        block('side rail', umber, s * 223, 405, 3, 35, 53, 403);
        block('beading', honey, s * 241, 410, 5, 7, 12, 355);
        add(new T.BoxGeometry(36, 546, 36).rotateX(-.107)
          .translate(s * 222, y + 684, z - 225), wood, 'raked stile');
        block('cap', honey, s * 222, 945, -253, 58, 30, 47);
        block('cap line', brass, s * 222, 938, -253, 59, 6, 48);
        rod('back peg', gilt, [s * 222, 894, -225], [s * 222, 894, -234], 8);
      }
      block('apron', wood, 0, 405, 199, 480, 48, 30);
      block('apron lip', honey, 0, 389, 213, 474, 8, 5);
      block('seat board', umber, 0, 435, 13, 486, 20, 412);
      block('seat piping', welt, 0, 446, 16, 480, 7, 403);
      block('leather', green, 0, 460, 12, 472, 26, 393);
      rod('rolled nose', green, [-236, 460, 208], [236, 460, 208], 13, 16);
      for (const s of sides) for (let j = 0; j < 4; j++) {
        const x = s * (45 + 53 * j);
        rod('tack', brass, [x, 427, 217], [x, 427, 222], 4, 6);
      }
      // A fan of turned spindles with open space behind it. The brass
      // sunburst is visible over the seats from either end of the hall.
      block('lower rail', wood, 0, 615, -217, 436, 37, 31);
      block('rail lip', honey, 0, 631, -217, 436, 9, 34);
      for (let j = -3; j <= 3; j++) {
        rod('spindle', honey, [j * 35, 629, -217], [j * 55, 867, -245], 10);
        rod('turning', wood, [j * 40, 688, -224], [j * 44, 735, -229], 14);
      }
      block('crest', wood, 0, 895, -249, 439, 92, 35);
      block('crest shadow', umber, 0, 894, -230, 393, 64, 4);
      block('crest field', green, 0, 894, -226, 380, 53, 5);
      for (const up of [855, 934]) block('gilding', wear, 0, up, -230, 412, 9, 7);
      for (const s of sides) block('inlay', brass, 103*s, 895, -221, 134, 5, 3);
      block('lozenge', gilt, 0, 895, -221, 32, 32, 5, Math.PI / 4);
      rod('boss', brass, [0, 895, -219], [0, 895, -214], 13, 12);
    }

    // Two binding straps with the buckles on top. Catch strips down
    // the sides make the stack conspicuous on a horizontal approach.
    for (const z of [-95, 100]) {
      for (const y of [374, 717]) bar('strap', web, 0, y, z, 527, 8, 50);
      for (const s of sides) {
        bar('strap return', web, s * 261, 545, z, 8, 350, 50);
        for (const d of [-19, 19]) {
          bar('selvedge', edge, s * 265, 545, z + d, 3, 350, 4);
          bar('selvedge', edge, 0, 721, z + d, 528, 2, 4);
        }
        for (let j = 0; j < 4; j++) add(new T.BoxGeometry(4, 30, 41)
          .rotateX(.4).translate(s * 267, 429 + j * 75, z), dark, 'caution stripe');
      }
      bar('buckle', brass, 95, 726, z, 65, 11, 67);
      bar('buckle recess', umber, 95, 732, z, 53, 4, 51);
      bar('buckle tongue', gilt, 95, 736, z, 13, 5, 58);
    }
    pin('tag hook', brass, [0, 654, 266], [0, 654, 301], 7);
  });
}

function warning() {
  const enamel = finish(.46, .18);
  // A little retroreflective enamel, not a light in the corridor.
  enamel.emissive.setHex(0x1e1205);
  return form('N13 loose caution tag', enamel, [0, 0, 0], ({ bar, pin }) => {
    bar('rim', dark, 0, -95, 0, 202, 203, 6);
    bar('enamel', 0xffbb32, 0, -95, 3, 192, 193, 3);
    for (const s of sides) bar('triangle', dark, s*41, -100, 5, 11, 167, 3, 0, s*.516);
    bar('base', dark, 0, -172, 5, 171, 11, 3);
    bar('mark', dark, 0, -101, 6, 17, 59, 3);
    pin('point', dark, [0, -148, 4], [0, -148, 9], 10);
    pin('eyelet', brass, [0, -5, 4], [0, -5, 8], 12);
    pin('rivet', gilt, [0, -5, 7], [0, -5, 13], 6);
  });
}

export function buildStackedChairs(group, maker) {
  const mesh = stack(), tag = warning();
  mesh.userData.room = tag.userData.room = 'corridor';
  mesh.add(tag);
  tag.position.set(0, .654, .293);
  group.add(mesh);
  // First the shoes slide out. Then the top chair rolls onto its
  // outside shoe and crest. The whole fall stays parallel to the wall.
  const shoe = .387, heel = .268, crown = .251, tall = 1.2;
  const rest = Math.PI / 2 + Math.atan2(shoe - crown, tall - heel);
  const motion = animateKnock({
    duration: 72,
    pose(frame) {
      const t = Math.min(1, frame / 40);
      const bounce = (start, end) => {
        const f = T.MathUtils.clamp((frame - start) / (end - start), 0, 1);
        return 4 * f * (1 - f);
      };
      const tilt = rest * t * (.29 + .71 * t) - .13 * bounce(40, 56) - .04 * bounce(56, 66);
      const c = Math.cos(tilt), s = Math.sin(tilt);
      const skid = .91 * T.MathUtils.smoothstep(frame, 3, 49);
      const lift = shoe * s - Math.min(0, heel * c);
      mesh.position.set(maker.x + shoe * (1 - c) - skid, lift, maker.z);
      mesh.rotation.z = -tilt;
      tag.rotation.z = .07 + tilt * .87 + .42 * Math.sin(frame * .35) * (1 - frame / this.duration);
    },
  }, maker.i);
  return { ...motion, tall, state: () => ({ at: mesh.position.toArray(), tilt: -mesh.rotation.z, tag: tag.rotation.z }) };
}
