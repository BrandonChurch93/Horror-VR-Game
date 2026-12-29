// The drip is a landmark, not a lure. Only a real knock can make
// the pail ring. The wire bail folds as the rim hits the lino.
import * as T from 'three';
import { finish, form } from './pressed-metal.js';
import { animateKnock } from './knock.js';

const ink = 0x191f22, tin = 0xa5b4b6, lip = 0xe3ebde, zinc = 0x56666b;
const gold = 0xffb126, brass = 0xd6994d, oxide = 0x704431;
const tau = Math.PI * 2, smooth = T.MathUtils.smoothstep;

function pail() {
  const enamel = finish(.36, .31);
  return form('N14 striped bucket', enamel, [0, 0, 0], ({ sheet, add, pin }) => {
    sheet('rolled foot', [0, 6], [143, 6, zinc], [145, 0, ink], [151, 0, tin],
      [152, 5, lip], [152, 14, zinc], [146, 16, tin]);
    sheet('galvanised steel', [146, 16], [151, 60, tin], [157, 64, zinc], [157, 70, lip],
      [152, 73, tin], [156, 108, tin], [158, 115, ink], [171, 239, gold],
      [171, 246, ink], [174, 271, tin], [179, 275, zinc], [179, 281, lip],
      [175, 284, tin], [182, 352, tin], [190, 355, zinc], [192, 360, tin],
      [192, 366, lip], [188, 371, lip], [178, 371, tin], [174, 366, zinc],
      [174, 359, ink], [179, 351, tin], [142, 13, zinc], [0, 13, tin]);
    // Wrap the diagonal tape around the cone. It reads from either end
    // of the corridor, including on the side left facing up after impact.
    for (let i = 0; i < 9; i++) {
      const stripe = new T.CylinderGeometry(172, 159, 124, 4, 3, true, i*tau/9, tau/20);
      const { position: p, normal: n } = stripe.attributes;
      for (let j = 0; j < p.count; j++) {
        const a = .005 * p.getY(j);
        for (const v of [p, n]) v.setXYZ(j, v.getX(j)*Math.cos(a) + v.getZ(j)*Math.sin(a),
          v.getY(j), v.getZ(j)*Math.cos(a) - v.getX(j)*Math.sin(a));
      }
      add(stripe.translate(0, 177, 0), ink, 'hazard tape');
    }
    for (const side of [-1, 1]) {
      const stud = (name, color, a, b, r) => pin(name, color, [0, 316, side*a], [0, 316, side*b], r);
      stud('pressed ear', zinc, 174, 187, 29);
      stud('rivet', brass, 187, 205, 13);
      stud('button', lip, 205, 209, 8);
    }
  });
}

function handle() {
  return form('N14 wire bail', finish(.33, .45), [0, 0, 0], ({ pin }) => {
    for (const s of [-1, 1]) {
      const points = [[0, 0, s*195], [0, 96, s*197], [0, 151, s*175],
        [0, 198, s*124], [0, 210, s*71]];
      for (let i = 1; i < points.length; i++) pin('wire', tin, points[i-1], points[i], 6, 8);
      pin('ferrule', brass, [0, 210, s*76], [0, 210, s*64], 17);
    }
    pin('rubber grip', ink, [0, 210, -64], [0, 210, 64], 16);
  });
}

function pipe() {
  const iron = finish(.52, .24);
  return form('N14 leaking pipe', iron, [0, 0, 0], ({ add, bar, pin }) => {
    pin('riser', zinc, [0, 2160, -310], [0, 3000, -310], 48, 18);
    pin('branch', zinc, [0, 2180, -326], [0, 2180, 0], 47, 18);
    for (const y of [2200, 2435, 2470, 2850, 2955]) {
      pin('joint', oxide, [0, y, -310], [0, y+26, -310], 67, 16);
      pin('joint edge', brass, [0, y+22, -310], [0, y+29, -310], 68, 16);
      if (y > 2400) bar('stand-off', ink, 0, y+10, -397, 137, 36, 108);
    }
    pin('downspout', oxide, [0, 2050, 0], [0, 2180, 0], 49, 16);
    add(new T.SphereGeometry(51, 16, 8).translate(0, 2180, 0), oxide, 'elbow');
    pin('stop nut', brass, [0, 2051, 0], [0, 2092, 0], 63, 8);
    pin('mouth', ink, [0, 2045, 0], [0, 2051, 0], 36);
    // A double-sided enamel warning hangs across the wall, high enough
    // to spot before looking down. No floating marker or extra light.
    bar('bracket', zinc, 0, 1790, -284, 26, 31, 337);
    bar('wall plate', ink, 0, 1790, -442, 92, 107, 22);
    for (const z of [-368, -172]) pin('hanger', brass, [0, 1680, z], [0, 1780, z], 6);
    bar('sign', ink, 0, 1515, -270, 16, 363, 304);
    bar('enamel', gold, 0, 1515, -270, 19, 341, 283);
    for (const s of [-1, 1]) {
      for (const d of [-1, 1]) {
        add(new T.BoxGeometry(3, 222, 14).rotateX(d*.49)
          .translate(11*s, 1527, -270-d*52), ink, 'triangle');
        for (const y of [1370, 1660]) pin('screw', zinc, [s*9, y, -270+112*d], [s*14, y, -270+112*d], 7);
      }
      bar('line', ink, 11*s, 1428, -270, 3, 14, 225);
      bar('warning', ink, 11*s, 1526, -270, 3, 78, 20);
      pin('stop', ink, [s*10, 1462, -270], [s*13, 1462, -270], 11);
    }
  });
}

function spill() {
  const g = new T.CircleGeometry(1, 48);
  const p = g.attributes.position;
  for (let i = 1; i < p.count; i++) {
    const a = (i-1)*tau/48;
    const f = 1 + .13*Math.cos(3*a) + .085*Math.sin(7*a) + .041*Math.cos(11*a);
    p.setXY(i, f * Math.cos(a), f * Math.sin(a));
  }
  return g.rotateX(-Math.PI/2);
}

export function buildDripBucket(group, maker) {
  const root = new T.Group(), bucket = pail(), bail = handle();
  root.name = 'N14 bucket under a drip';
  root.position.set(maker.x, 0, maker.z);
  group.add(root);
  bucket.add(bail);
  bail.position.y = .316;
  const water = new T.MeshStandardMaterial({ color: 0x355e68, roughness: .11, metalness: .18, emissive: 0x07161e });
  const shine = new T.MeshStandardMaterial({ color: 0xaad5de, roughness: .09, emissive: 0x405969 });
  const drop = new T.Mesh(new T.SphereGeometry(.011, 8, 6), shine);
  const ring = new T.Mesh(new T.RingGeometry(.9, 1, 28).rotateX(-Math.PI/2), shine);
  const pool = new T.Mesh(spill(), water);
  const fill = new T.Mesh(new T.CircleGeometry(.167, 32).rotateX(-Math.PI/2), water);
  fill.position.y = .272;
  bucket.add(fill);
  root.add(pipe(), bucket, pool, ring, drop);
  root.traverse(o => { o.userData.room = 'corridor'; });

  const foot = .152, rest = Math.atan2(.36, .192 - foot);
  let level = 0;
  const motion = animateKnock({
    duration: 65,
    pose(frame) {
      const t = Math.min(1, frame/26);
      const arc = (a, b) => {
        const u = T.MathUtils.clamp((frame-a)/(b-a), 0, 1);
        return 4*u*(1-u);
      };
      const tilt = rest*t*(.67 + .33*t) - .19*arc(26, 40) - .058*arc(40, 49);
      const s = Math.sin(tilt), c = Math.cos(tilt);
      const skid = .22 * smooth(frame, 0, 40);
      bucket.position.set(foot*(1-c) + skid, foot*s, 0);
      bucket.rotation.z = -tilt;
      bail.rotation.z = .53 + 1.23 * smooth(frame, 7, 35) + .25*arc(35, 46) + .09*arc(46, 53);
      const draining = smooth(frame, 5, 24);
      fill.visible = frame < 24;
      fill.position.y = .272 - .245*draining;
      fill.scale.setScalar(1 - .16*draining);
      level = Math.max(.006, .272 - .266*smooth(frame, 3, 17));
      const spread = smooth(frame, 13, this.duration);
      pool.visible = spread > 0;
      pool.position.set(.52 - .08*spread, .004, .11*spread);
      pool.scale.set(.655*spread, 1, .34*spread);
    },
  }, maker.i);
  // Use game time for both eyes. The drip keeps falling onto the wet
  // floor after the bucket slides away rather than following the rim.
  function show(alpha, seconds = 0) {
    motion.show(alpha);
    const t = seconds % 1.12, hit = Math.sqrt((2.045-level)/4.905);
    drop.visible = t < hit;
    drop.position.y = 2.045 - 4.905*t*t;
    drop.scale.y = 1.1 + 5*t;
    ring.visible = t >= hit && t < hit+.36 && (level >= .27 || pool.scale.x > .58);
    ring.position.y = level + .002;
    ring.scale.setScalar(.012 + .119*smooth(t, hit, hit+.36));
  }
  function reset() { motion.reset(); show(1); }
  reset();
  return { reset, step: motion.step, show, tall: .316 + .210*Math.cos(.53) + .017, state: () => ({
    at: bucket.getWorldPosition(new T.Vector3()).toArray(), tilt: -bucket.rotation.z,
    bail: bail.rotation.z, spill: pool.scale.x, level, drip: drop.visible ? drop.position.y : null,
    ripple: ring.visible ? ring.scale.x : 0,
  }) };
}
