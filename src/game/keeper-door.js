import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

// North jamb to the centre of the upright brass pull. The live grip
// and the visible handle travel on the same circle in either hand.
export const keeperRadius = .61;
const hingeX = 40.548, north = 13.65, south = 14.35, end = 38.08;
const iron = 0x423632, brass = 0xba844b, worn = 0xedc486, dark = 0x2b211c;
const smooth = t => T.MathUtils.smoothstep(t, 0, 1);
const full = Math.PI * .49;

// Only open the recessed east panel. The tree, the adjacent stiles,
// the wolves' dais and the north wall share this same baked mesh.
function cut(g) {
  const a = g?.attributes, idx = g?.index?.array, p = a?.position;
  if (!idx || idx.length % 6 || !p || !a.uv || !a.uv1 || g.groups.length) return false;
  const keep = [], cuts = [0,0,0], deck = [];
  const near = (x,y) => Math.abs(x-y) < .0001;
  for (let j = 0; j < idx.length; j += 6) {
    const q = idx.subarray(j, j + 6);
    if (q.every(k => p.getZ(k) >= north-.0001 && p.getZ(k) <= south+.0001)) {
      const across = q.some(k => near(p.getZ(k),north)) && q.some(k => near(p.getZ(k),south));
      if (across && q.every(k => near(p.getX(k),40.54) && p.getY(k) >= 0 && p.getY(k) <= 2)) {
        cuts[0]++; continue;
      }
      if (across && q.every(k => near(p.getX(k),40.5) && p.getY(k) >= .8999 && p.getY(k) <= 2)) {
        cuts[1]++; continue;
      }
      if (q.every(k => p.getX(k) >= 40.5399 && p.getX(k) <= 40.5481 &&
          Math.abs(p.getZ(k)-14.26) < .0121 && Math.abs(p.getY(k)-1.02) < .0701)) {
        cuts[2]++; continue;
      }
      if (across && q.every(k => near(p.getY(k),.9) && (near(p.getX(k),32.64) || near(p.getX(k),40.5))))
        deck.push(...q);
    }
    keep.push(...q);
  }
  // Verify the exact three panels, pull and floor before touching anything.
  // Shorten one existing quad, including both sets of texture coordinates,
  // so the guard stands in a real passage, not waist deep in the platform.
  if (cuts[0] !== 2 || cuts[1] !== 1 || cuts[2] !== 5 || deck.length !== 6) return false;
  const edge = [...new Set(deck)].filter(k => near(p.getX(k),40.5));
  const mates = edge.map(k => deck.find(i => near(p.getX(i),32.64) && p.getZ(i) === p.getZ(k)));
  if (edge.length !== 2 || mates.includes(undefined) ||
      edge.some(k => idx.filter(i => i === k).length !== deck.filter(i => i === k).length)) return false;
  for (const [j,k] of edge.entries()) {
    const m = mates[j], t = (end-p.getX(m))/(p.getX(k)-p.getX(m));
    for (const uv of [a.uv,a.uv1]) {
      uv.setXY(k, T.MathUtils.lerp(uv.getX(m),uv.getX(k),t), T.MathUtils.lerp(uv.getY(m),uv.getY(k),t));
      uv.needsUpdate = true;
    }
    p.setX(k,end);
  }
  p.needsUpdate = true;
  g.setIndex(keep);
  return true;
}

function finish(parts, name, oak = null) {
  const mesh = parts.finish('Wolf diorama · ' + name, {
    map: oak, metalness: oak ? 0 : .31, roughness: oak ? .84 : .54,
  });
  if (oak) {
    const { position:p, normal:n, uv } = mesh.geometry.attributes;
    for (let k = 0; k < p.count; k++) {
      const x = Math.abs(n.getX(k)) > .5 ? p.getZ(k) : p.getX(k);
      uv.setXY(k, x, Math.abs(n.getY(k)) > .5 ? p.getZ(k) : p.getY(k));
    }
  }
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

function passage(root, oak) {
  const timber = hardware(root), fittings = hardware(root);
  const length = hingeX - end, centre = end + length/2;
  timber.box(0x80513b, centre, .01, 14, length, .02, .70);
  timber.box(0x81523a, end, .45, 14, .024, .9, .7);
  for (const z of [north,south]) {
    timber.box(0x87583b, centre, .448, z, length, .896, .025);
    fittings.box(brass, centre, .9, z, length, .012, .027);
    // Lining returns to the jamb, including the uncovered inside edge.
    timber.box(0x89553a, 40.52, 1.44, z, .047, 1.12, .014);
    timber.box(0xa4764e, 40.607, 1, z + Math.sign(z-14)*.038, .036, 2, .078);
    fittings.box(worn, 40.627, 1, z + Math.sign(z-14)*.017, .006, 1.994, .007);
  }
  timber.box(0x89553a, 40.52, 2.006, 14, .044, .018, .70);
  timber.box(0xa4764e, 40.606, 2.056, 14, .04, .112, .89);
  fittings.box(brass, 40.562, .018, 14, .118, .025, .70);
  finish(timber, 'keeper passage', oak);
  finish(fittings, 'threshold and edging');
}

function doorLeaf(root, oak) {
  const pivot = new T.Group();
  pivot.position.set(hingeX,0,north);
  pivot.name = 'Keeper door';
  root.add(pivot);
  const timber = hardware(pivot), metal = hardware(pivot), pull = hardware(pivot);
  // Local -x goes south along the leaf, +z faces the aisle. A deep
  // recess behind the handle gives the fingers room even at rest.
  timber.box(0x855131,-.35,1.009,-.092,.676,1.951,.039);
  for (const x of [-.06,-.64]) timber.box(0xb18155,x,1.009,-.067,.094,1.95,.021);
  for (const y of [.109,1.02,1.91]) timber.box(0xab7750,-.35,y,-.067,.49,.145,.021);
  for (const y of [.565,1.465]) {
    timber.box(0x996942,-.35,y,-.072,.43,.675,.016);
    for (const dx of [-.231,.231]) timber.box(0xd1a06b,dx-.35,y,-.062,.016,.741,.019);
    for (const dy of [-.369,.369]) timber.box(0xbc8856,-.35,y+dy,-.062,.48,.019,.019);
  }
  for (const y of [.22,1.02,1.78]) {
    metal.barrel(brass,0,y,0,.017,.131,true);
    for (const dy of [-.055,.055]) metal.barrel(worn,0,y+dy,0,.02,.012,true);
    metal.box(iron,-.018,y,-.029,.036,.052,.063);
    metal.box(iron,-.082,y,-.05,.158,.047,.014);
    for (const u of [.048,.129]) metal.barrel(worn,-u,y,-.04,.009,.008);
  }
  // Recess the backplate into the oak so curled fingers can pass
  // behind the pull. Keep the shaft and hinge radius fixed.
  metal.box(iron,-keeperRadius,1.02,-.058,.093,.321,.016);
  for (const dy of [-.1,.1]) {
    metal.barrel(brass,-keeperRadius,1.02+dy,-.047,.032,.01);
    metal.barrel(worn,-keeperRadius,1.02+dy,-.0215,.012,.049);
    pull.barrel(worn,0,dy,0,.021,.017,true);
  }
  pull.barrel(brass,0,0,0,.0175,.231,true);
  // A brass paw-print escutcheon distinguishes this door from the
  // adjacent flat-backed displays, even without a floating VR cue.
  metal.barrel(iron,-.35,1.514,-.059,.123,.014);
  metal.add(new T.TorusGeometry(.112,.005,6,40),worn,-.35,1.514,-.05);
  for (const side of [-1,1]) {
    metal.barrel(brass,-.35+side*.018,1.48,-.048,.031,.011);
    for (const [u,y] of [[.021,1.566],[.063,1.535]])
      metal.add(new T.SphereGeometry(.017,10,7).scale(1,1.55,.5).rotateZ(-side*.32),worn,-.35+side*u,y,-.049);
  }
  metal.barrel(brass,-.35,1.502,-.047,.029,.011);
  finish(timber,'panelled oak door',oak);
  finish(metal,'hinges and paw medallion');
  const grip = finish(pull,'outside grip');
  grip.position.set(-keeperRadius,1.02,0);
  return { pivot, grip };
}

// The guard faces the glass, nearly two metres from the door. Mount a
// spring release on the inside sill, rather than stretching a handle
// across the exhibit from the door to the guard's palm.
function release(root, h) {
  const mount = new T.Group(), rod = new T.Group();
  mount.position.set(h.x,h.eye-.30,h.z);
  mount.rotation.y = Math.atan2(h.lx-h.x,h.lz-h.z);
  root.add(mount);
  mount.add(rod);
  const rail = hardware(mount), fitting = hardware(rod), grip = hardware(rod);
  rail.box(iron,0,-.297,.603,.069,.307,.069);
  rail.box(brass,0,-.41,.603,.135,.024,.132);
  rail.box(iron,0,-.104,.603,.057,.099,.065);
  rail.barrel(brass,0,-.095,.56,.033,.127);
  rail.barrel(worn,0,-.095,.502,.035,.012);
  fitting.barrel(brass,0,-.095,.091,.016,.182);
  fitting.barrel(worn,0,-.095,0,.023,.032,true);
  grip.barrel(brass,0,0,0,.0175,.224,true);
  for (const y of [-.107,.107]) grip.barrel(worn,0,y,0,.02,.013,true);
  const pedestal = finish(rail,'inside release pedestal');
  finish(fitting,'push rod');
  const bar = finish(grip,'inside grip');
  return (side, d, active) => {
    rod.position.set(side*.15,0,.35+d);
    pedestal.position.x = rod.position.x;
    bar.visible = !active;
  };
}

export function buildKeeperDoor(group, wood, h, oak) {
  if (!cut(wood)) return null;
  const root = new T.Group();
  root.name = 'Wolf diorama';
  group.add(root);
  passage(root,oak);
  const {pivot, grip} = doorLeaf(root,oak), push = release(root,h);
  let opening = 0, last = 'free', held = 0, side = 1;
  function turn(k) {
    opening = k;
    pivot.rotation.y = Math.PI/2 + k*full;
  }
  function show(b, elapsed = 0, caught = false, light = 'right') {
    const phase = b?.hidden !== h.i || b.phase === 'free' ? 'free' : caught ? 'caught' : b.phase;
    if (last !== phase) { held = opening; last = phase; }
    side = light === 'right' ? 1 : -1;
    grip.visible = true;
    push(side,0,false);
    if (phase === 'free') turn(0);
    else if (phase === 'hidden') turn(held*(1-smooth(elapsed/.32)));
    else if (phase === 'caught') turn(1);
    else turn(held+(1-held)*smooth(elapsed/.19));
  }
  function follow(c, p, panel) {
    if (c.mode === 'out') {
      push(side,c.d,true);
      turn(Math.max(opening,c.d/c.need*.24));
      return;
    }
    turn(c.open ? Math.asin(c.d/keeperRadius)/full : 0);
    grip.visible = false;
    panel.position.set(-.35,p[1],-.046).applyQuaternion(pivot.quaternion).add(pivot.position);
    panel.rotation.copy(pivot.rotation);
    panel.scale.set(.164,.222,.012);
    panel.visible = true;
  }
  show(null);
  return { code:h.code, i:h.i, show, follow, crown:2.13, fittedPush:true, state:() => ({ opening, inside:side }) };
}
