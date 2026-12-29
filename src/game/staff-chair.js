import { MathUtils } from 'three';
import { form, finish } from './pressed-metal.js';
import { animateKnock } from './knock.js';

// Pulled out from the west end of the staff table. The rear shoes and
// the backs of the stiles share a plane, so they also support the fall.
export function buildStaffChair(group, maker) {
  const walnut = 0x623526, oak = 0x98552f, wear = 0xce8950, brass = 0xc69651;
  const vinyl = 0x803a2e, welt = 0xc57649, rubber = 0x261f1c;
  const chair = form('N9 staff chair', finish(.58, .07), [0, 0, 0], ({ bar, pin }) => {
    for (const s of [-1, 1]) {
      const z = s * 203;
      for (const x of [-205, 197]) {
        bar('foot', rubber, x, 9, z, 40, 18, 40);
        bar('brass shoe', brass, x, 32, z, 39, 28, 39);
        bar('leg', oak, x, 233, z, 36, 380, 36);
        pin('rail pin', brass, [x, 395, z], [x, 395, z + s * 22], 7, 8);
      }
      bar('stretcher', walnut, -4, 177, z, 392, 28, 23);
      bar('apron', walnut, -4, 398, z, 389, 59, 34);
      bar('apron bead', wear, -4, 381, z + 17 * s, 377, 9, 5);
      bar('stile', oak, -205, 667, z, 36, 498, 36);
      bar('cap', wear, -205, 917, z, 40, 23, 40);
      bar('cap ring', brass, -205, 903, z, 39, 6, 39);
      for (const y of [573, 855]) pin('back pin', brass, [-225, y, z], [-183, y, z], 7);
    }
    bar('footrest', oak, 197, 154, 0, 30, 31, 401);
    bar('worn edge', wear, 208, 170, 0, 8, 3, 299);
    bar('front rail', oak, 197, 397, 0, 34, 57, 403);
    bar('seat', walnut, 21, 434, 0, 409, 26, 450);
    bar('piping', welt, 21, 449, 0, 402, 9, 443);
    bar('oxblood cushion', vinyl, 21, 466, 0, 398, 29, 439);
    pin('rolled lip', vinyl, [219, 466, -219], [219, 466, 219], 14);
    bar('bottom rail', oak, -205, 574, 0, 31, 43, 407);
    for (let j = -2; j <= 2; j++) {
      const a = j * 54, b = j * 74;
      pin('spindle', oak, [-205, 589, a], [-205, 833, b], 11);
      pin('turning', wear, [-205, 702, (a+b)/2], [-205, 739, a + .61*(b-a)], 15);
    }
    bar('crest', oak, -205, 859, 0, 34, 86, 404);
    bar('crest moulding', wear, -205, 897, 0, 39, 13, 403);
    bar('recess', walnut, -222, 856, 0, 4, 45, 317);
    bar('brass inlay', brass, -224, 856, 0, 2, 5, 286);
  });
  chair.userData.room = 'staff';
  group.add(chair);
  const heel = -.225;
  const motion = animateKnock({
    duration: 51,
    pose(frame) {
      const t = Math.min(1, frame / 30);
      const hop = (start, end) => {
        const u = MathUtils.clamp((frame - start) / (end - start), 0, 1);
        return 4 * u * (1 - u);
      };
      const a = Math.PI / 2 * t * (.28 + .72 * t) - .14 * hop(30, 43) - .03 * hop(43, 51);
      // Skid towards the table, then pivot away from it. Never move the
      // player's collision grid or fire an extra noise on the rebound.
      const skid = .22 * MathUtils.smoothstep(frame, 0, 32);
      chair.rotation.z = a;
      chair.position.set(maker.x + skid + heel * (1 - Math.cos(a)), -heel * Math.sin(a), maker.z);
    },
  }, maker.i);
  return { ...motion, tall: chair.geometry.boundingBox.max.y,
    state: () => ({ at: chair.position.toArray(), tilt: chair.rotation.z }) };
}
