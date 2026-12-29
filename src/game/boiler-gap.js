import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';
import { trackedSlide } from './sliding-handles.js';

const gunmetal = 0x243337, rust = 0x754027, copper = 0xbe723c;
const edge = 0x94aaa5, brass = 0xe1a753, soot = 0x121a1e;
const sides = [-1, 1];

// The two boilers are already solid. Hang the guides on their existing
// faces. Nothing new spans the view out below the overhead track.
function manifold(root, front) {
  const p = hardware(root);
  p.box(gunmetal, 0, 2.128, front, 1.07, .225, .104);
  p.box(soot, 0, 2.012, front, .84, .042, .122);
  for (const s of sides) {
    p.box(copper, s * .445, 2.13, front + .056, .038, .218, .015);
    for (const y of [2.053, 2.202]) p.barrel(brass, s * .445, y, front + .064, .013, .021);
    for (const [y,z] of [[1.32,.383], [1.05,front+.017]]) {
      p.box(gunmetal, .4 * s, y, z, .051, .301, .068);
      for (const dy of [-.104, .104]) p.box(brass, .4 * s, y + dy, z, .06, .043, .077);
    }
    const x = .509 * s;
    p.barrel(rust, x, 1.11, front+.03, .032, 2.22, true);
    for (const y of [.21, .99, 1.23, 1.94]) {
      p.barrel(copper, x, y, front+.03, .042, .087, true);
      p.barrel(brass, x, y+.036, front+.03, .044, .009, true);
    }
    // Dress the two blank gauge bosses on each baked boiler (plant.py).
    for (const y of [1.45, 1.75]) {
      const cx = s * 1.30 + .46;
      p.barrel(brass, cx, y, front-.023, .076, .018);
      p.barrel(soot, cx, y, front-.013, .069, .004);
      p.barrel(0xe0ceb0, cx, y, front-.01, .063, .004);
      for (let i = -5; i <= 5; i++) {
        const a = i * .43;
        p.add(new T.BoxGeometry(.004, .011, .003).rotateZ(-a), i > 3 ? rust : soot,
          cx + Math.sin(a)*.053, y + Math.cos(a)*.053, front-.007);
      }
      const turn = s * (y > 1.6 ? .38 : -.89);
      p.add(new T.BoxGeometry(.007, .061, .003).translate(0,.016,0).rotateZ(turn), 0x9c271a, cx, y, front-.004);
      p.barrel(gunmetal, cx, y, front-.002, .009, .004);
    }
  }
  const metal = p.finish('Boiler gap · gauges and steam manifold', { metalness: .34 });
  floorLit(metal.material);
  metal.receiveShadow = true;
}

// Short and long hoses travel in pairs. Stagger the bights in depth as
// the hangers bunch against the casings, clear of the inside handhold.
function hoses(front, gather) {
  const p = hardware();
  for (const s of sides) for (let j = 0; j < 2; j++) {
    const x = (.10 + j * .188) * (1-gather) + .344 * gather;
    const z = front - .046 - j * (.042 + .18 * gather);
    const low = .19 + j * .23 + (s === 1 ? .095 : 0) + gather * .035;
    const width = .064 - .036 * gather;
    const point = (k, y, dz = 0) => new T.Vector3(s * (x + k * width), y, z + dz);
    const path = new T.CatmullRomCurve3([
      point(-1, 1.965), point(-1, 1.22, .015), point(-1, low + .09),
      point(-.75, low + .02), point(0, low), point(.75, low + .02),
      point(1, low + .09), point(1, 1.34, -.015), point(1, 1.965),
    ]);
    p.add(new T.TubeGeometry(path, 26, .024, 9), j ? 0x8a3d25 : 0x244342, 0, 0, 0);
    for (const k of sides) {
      const a = s * (x + width * k);
      p.box(gunmetal, a, 1.98, (front + z)/2, .05, .059, front - z + .046);
      for (const [y,r,len,c] of [[1.906,.031,.108,copper], [1.94,.035,.028,brass],
        [1.85,.032,.022,soot], [1.778,.026,.035,edge], [1.717,.026,.035,brass]]) {
        p.add(new T.CylinderGeometry(r,r,len,10), c, a, y, z);
      }
    }
  }
  return p.finish('Boiler gap · steam hoses', { roughness: .69, metalness: .1 });
}

export function buildBoilerGap(group, metal, h) {
  if (!metal?.attributes?.position || group.getObjectByName(h.name)) return null;
  const root = new T.Group(), front = h.ez - h.z - .5;
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  group.add(root);
  manifold(root, front);
  const curtain = hoses(front, 0), poses = [hoses(front, 1), hoses(front, .92)];
  for (const k of ['position','normal']) {
    curtain.geometry.morphAttributes[k] = poses.map(p => p.geometry.attributes[k]);
  }
  curtain.updateMorphTargets();
  floorLit(curtain.material);
  curtain.receiveShadow = true;
  root.add(curtain);
  return trackedSlide(root, h, curtain, .4, 2.13);
}
