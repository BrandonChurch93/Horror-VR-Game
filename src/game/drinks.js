import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { onHallRunner, TROLLEY_INSET, WOOL_HEIGHT } from '../core/hall-runner.js';
import { hardware } from './repair-hardware.js';
import { handledLoad } from './handled-load.js';

const brass = '#cf9454', gilt = '#ffda8d', oak = '#61301d', wine = '#8a2230';
const green = '#168269', amber = '#c16025', blue = '#26758b', crystal = '#b1dedf';
const sides = [-1, 1];
const lathe = (points, n = 16) => new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), n);
const rod = (r, h) => new THREE.CylinderGeometry(r, r, h, 12);
const along = (r, h) => rod(r, h).rotateZ(Math.PI / 2);
const across = (r, h) => rod(r, h).rotateX(Math.PI / 2);

// One draw for the cart, one for its load OR the spill. The painted
// edges of the glass catch the blue room light even with the torch off.
function finish(parts, name, roughness) {
  const mesh = parts.finish(name, { roughness, metalness: 0.12, emissive: '#0b0908' });
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  return mesh;
}

// The end of the serving shelf is just under the load. Park the long
// axis towards the wall (+Z), leaving the other side of the runner free.
function trolley(group, { x, y: z, on }) {
  const p = hardware(group), centre = TROLLEY_INSET, rear = centre + 0.51;
  for (const h of [0.245, on]) {
    p.box(oak, 0, h - 0.034, centre, 0.574, 0.06, 1.092);
    p.box(brass, 0, h - 0.018, centre, 0.586, 0.018, 1.104);
    p.box(wine, 0, h - 0.003, centre, 0.542, 0.006, 1.061);
    for (const s of sides) {
      p.add(across(0.009, 1.02), gilt, s * 0.268, h + 0.058, centre);
      p.add(along(0.009, 0.54), brass, 0, h + 0.058, centre + s * 0.51);
      for (const d of [-0.11, rear]) p.add(rod(0.03, 0.081), brass, s * 0.268, h - 0.029, d);
    }
  }
  for (const s of sides) for (const d of [-0.11, rear]) {
    const u = s * 0.268;
    const top = d < 0 ? on + 0.064 : on + 0.208;
    p.add(rod(0.019, top - 0.092), brass, u, (top + 0.092) / 2, d);
    p.add(new THREE.SphereGeometry(0.032, 10, 7), gilt, u, top, d);
    for (const h of [0.33, on - 0.12]) p.add(rod(0.024, 0.024), gilt, u, h, d);
    const cy = 0.08 + (d < 0 ? WOOL_HEIGHT : 0);
    p.add(along(0.08, 0.039), '#241e20', u, cy, d);
    p.add(along(0.061, 0.043), brass, u, cy, d);
    p.add(along(0.046, 0.045), oak, u, cy, d);
    p.add(along(0.017, 0.052), gilt, u, cy, d);
  }
  p.add(along(0.02, 0.536), brass, 0, on + 0.208, rear);
  p.add(along(0.026, 0.362), oak, 0, on + 0.208, rear);
  // Reception linen on the lower tier and a stack of gold-rimmed saucers.
  for (let i = 0; i < 4; i++) {
    p.add(new THREE.BoxGeometry(0.41, 0.044, 0.37).rotateY(0.04 * i), i % 2 ? '#cdb497' : '#f1dfbb', 0, 0.269 + i * 0.046, 0.36);
    p.add(new THREE.CylinderGeometry(0.121, 0.078, 0.019, 20), '#c7bc9f', 0, on + 0.0095 + i * 0.019, 0.62);
    p.add(rod(0.122, 0.004), gilt, 0, on + 0.019 + i * 0.019, 0.62);
  }
  p.add(rod(0.115, 0.005), '#f2e8cf', 0, on + 0.078, 0.62);
  const fixed = finish(p, 'Great Hall · reception trolley', 0.44);
  fixed.position.set(x, 0, z);
  return fixed;
}

function bottle(p, x, z, ink, foil, h, r) {
  const shape = lathe([[0, 0], [0.85, 0], [1, 0.04], [1, 0.56], [0.94, 0.61],
    [0.75, 0.66], [0.43, 0.71], [0.36, 0.76], [0.36, 1], [0, 1]]);
  p.add(shape.scale(r, h, r), ink, x, 0.016, z);
  const band = (a, b, w, color) => p.add(rod(r * w, h * (b - a)), color, x, 0.016 + h * (a + b) / 2, z);
  band(0.10, 0.15, 1.028, foil);
  band(0.22, 0.49, 1.029, '#ffe8be');
  band(0.25, 0.27, 1.038, brass);
  band(0.45, 0.47, 1.038, brass);
  band(0.78, 0.98, 0.39, foil);
  band(0.94, 1.01, 0.49, gilt);
  band(0.99, 1.015, 0.38, wine);
  for (const s of sides) {
    p.add(along(0.016, 0.005), wine, x + s * r * 1.029, 0.016 + h * 0.36, z);
    p.add(along(0.009, 0.006), gilt, x + s * r * 1.032, 0.016 + h * 0.36, z);
    p.add(rod(0.0023, h * 0.31), crystal, x + s * r * 0.76, 0.016 + h * 0.43, z - r * 0.65);
  }
}

function carrier(parent) {
  const p = hardware(parent);
  p.box(oak, 0, 0.008, 0, 0.332, 0.016, 0.232);
  for (const s of sides) {
    p.box(brass, s * 0.16, 0.043, 0, 0.012, 0.068, 0.23);
    p.box(gilt, 0, 0.07, s * 0.11, 0.327, 0.014, 0.011);
    p.add(rod(0.007, 0.404), brass, 0, 0.21, s * 0.11);
  }
  p.add(across(0.009, 0.232), gilt, 0, 0.41, 0);
  p.add(across(0.014, 0.146), '#ad6732', 0, 0.41, 0);
  bottle(p, 0.096, -0.048, green, gilt, 0.328, 0.047);
  bottle(p, 0.081, 0.055, amber, wine, 0.279, 0.043);
  bottle(p, -0.082, 0.05, blue, gilt, 0.313, 0.046);
  for (const x of [-0.116, -0.038]) {
    p.add(lathe([[0, 0], [0.031, 0], [0.029, 0.005], [0.005, 0.01], [0.005, 0.082],
      [0.03, 0.1], [0.036, 0.124], [0.032, 0.184], [0.029, 0.184], [0.028, 0.127], [0, 0.104]], 12),
    crystal, x, 0.016, -0.052);
    p.add(new THREE.TorusGeometry(0.031, 0.0025, 5, 12).rotateX(Math.PI / 2), gilt, x, 0.2, -0.052);
  }
  return finish(p, 'N21 · bottles and stemware', 0.21);
}

function spill(parent) {
  const p = hardware(parent), random = mulberry32(21);
  // A snapped handle and the foil necks survive the impact. Scatter
  // irregular, sharp faces instead of drawing a disc on top of the rug.
  p.add(new THREE.BoxGeometry(0.332, 0.016, 0.232).rotateY(0.43), oak, 0.07, 0.009, 0.014);
  p.add(across(0.009, 0.226).rotateY(-0.48), gilt, -0.16, 0.014, -0.18);
  for (const s of sides) {
    p.add(across(0.017, 0.094).rotateY(s), s > 0 ? green : amber, s * 0.23, 0.021, s * 0.145);
    p.add(across(0.021, 0.053).rotateY(s), gilt, s * 0.284, 0.022, s * 0.145 + 0.035);
  }
  for (let i = 0; i < 46; i++) {
    const angle = i * 2.4, radius = 0.07 + 0.47 * random(), size = 0.014 + 0.046 * random();
    const chip = new THREE.ConeGeometry(size, size * 0.48, 3).scale(1.4, 1, 0.55).rotateY(random() * 6.28);
    p.add(chip, [green, crystal, amber, '#fff7cf', blue, '#8ce8ec'][i % 6],
      Math.cos(angle) * radius, 0.006 + size * 0.24, Math.sin(angle) * radius * 0.76);
  }
  return finish(p, 'N21 · broken glass', 0.18);
}

export function buildDrinks(group, home) {
  const cart = trolley(group, home);
  const load = carrier(group), pieces = spill(group);
  pieces.visible = false;
  load.geometry.computeBoundingBox();
  const tall = load.geometry.boundingBox.max.y;
  const spillPose = { as: 'glass', at: [0, 0, 0] };
  let hit = null, floor = 0, bumped = false;
  function place(q, held, seconds) {
    const parent = q.inHand ? held : group;
    if (load.parent !== parent) parent.add(load);
    // In XR the grip is corrected again after the body step. Parenting
    // the carrier to the held mesh makes the handle follow that last pose.
    if (q.inHand) load.position.set(0, -tall / 2, 0);
    else load.position.set(q.x, q.y, q.z);
    load.visible = !q.broken;
    if (!q.broken) {
      hit = null;
      cart.position.z = home.y;
      pieces.visible = false;
      return null;
    }
    if (!pieces.visible) {
      hit = seconds;
      bumped = q.home;
      floor = onHallRunner(q.x, q.z) ? WOOL_HEIGHT : 0;
      pieces.position.set(q.x, floor, q.z);
      pieces.visible = true;
      scatter(seconds);
    }
    return spillPose;
  }
  function scatter(seconds) {
    if (hit === null) return;
    const t = THREE.MathUtils.clamp((seconds - hit) / (bumped ? 0.43 : 0.22), 0, 1);
    const open = 1 - (1 - t) ** 2;
    pieces.scale.set(0.26 + 0.74 * open, 1, 0.26 + 0.74 * open);
    if (bumped) {
      cart.position.z = home.y + 0.22 * open;
      pieces.position.z = home.y - 0.32 * open;
    }
    pieces.position.y = floor + (bumped ? home.on * (1 - t * t) : 0.16 * t * (1 - t));
    pieces.position.toArray(spillPose.at);
    if (t === 1) hit = null;
  }
  return { tall, place, scatter };
}

// The four coupes come off the linen together. Leave the bowls clear:
// the wine level, stems and thin gold rims are visible from above and
// below, even with the flashlight looking through one glass at another.
function salver(group) {
  const p = hardware(null), gripHeight = .286;
  const ring = (r, t) => new THREE.TorusGeometry(r, t, 5, 32).rotateX(Math.PI/2);
  const oval = g => g.scale(1, 1, .77);
  p.add(oval(lathe([[0,0],[.145,0],[.182,.011],[.196,.028],[.193,.031],
    [.181,.018],[.167,.014],[0,.014]], 32)), brass, 0,0,0);
  p.add(oval(ring(.195,.004)), gilt, 0,.03,0);
  p.add(oval(rod(.167,.004)), '#642236', 0,.015,0);
  p.add(oval(ring(.159,.002)), gilt, 0,.018,0);
  for (const s of sides) {
    const z = s*.125;
    p.add(rod(.006,.267), brass, 0,.15,z);
    p.add(rod(.014,.02), gilt, 0,.028,z);
    p.add(new THREE.SphereGeometry(.012,10,6), gilt, 0,gripHeight,z);
    p.add(across(.016,.012), gilt, 0,gripHeight,s*.077);
  }
  p.add(across(.009,.25), brass, 0,gripHeight,0);
  p.add(across(.015,.15), '#78352a', 0,gripHeight,0);
  for (let j=-4; j<=4; j++) p.add(across(.0156,.002), '#ae7345', 0,gripHeight,j*.016);
  const load = p.finish('N26 · reception salver', { metalness:.38, roughness:.33, emissive:'#100907' });
  load.geometry.computeBoundingBox();
  load.receiveShadow = true;
  const frame = new THREE.Group();
  load.add(frame);
  const stems = hardware(frame), glass = hardware(frame), feet = [];
  for (const sx of sides) for (const sz of sides) {
    const x = .086*sx, z = .054*sz;
    feet.push([x,z]);
    stems.add(lathe([[0,0],[.035,0],[.035,.003],[.022,.006],[.008,.012],
      [.004,.022],[.004,.077],[.008,.087],[.018,.094],[0,.094]],12), crystal, x,.017,z);
    stems.add(ring(.033,.002), gilt, x,.02,z);
    stems.add(rod(.008,.008), brass, x,.087,z);
    glass.add(lathe([[.005,.103],[.023,.11],[.037,.124],[.045,.145],[.047,.17],[.045,.196]],14),
      '#90d9df', x,0,z);
    const full = sx===sz;
    stems.add(lathe([[0,.109],[.02,.111],[.035,.125],[.042,.145],
      [full?.045:.042,full?.166:.146],[0,full?.166:.146]],14), full ? '#9c1236' : '#ed8b36', x,0,z);
    stems.add(ring(.045,.0023), gilt, x,.196,z);
    // Slender cuts on the bowl catch the beam as the load turns.
    for (let j=0; j<7; j++) {
      const a = j*2*Math.PI/7;
      stems.add(new THREE.BoxGeometry(.002,.027,.002).rotateX(.45).rotateY(a),
        crystal, x+.041*Math.sin(a),.134,z+.041*Math.cos(a));
    }
  }
  finish(stems, 'N26 · gilt rims and crystal stems', .21);
  const bowls = finish(glass, 'N26 · cut glass', .14);
  Object.assign(bowls.material, { transparent:true, opacity:.38, depthWrite:false, side:THREE.DoubleSide });
  const carried = handledLoad(group, load, .12, .148);
  return { load, frame, feet, carried, gripHeight };
}

export function buildGlasses(group, maker) {
  const { load, frame, feet, carried, gripHeight } = salver(group);
  const random = mulberry32(26), count = 36;
  const glass = new THREE.MeshStandardMaterial({ roughness:.19, metalness:.21, emissive:'#0b1011' });
  floorLit(glass);
  const chips = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1), glass, count);
  chips.name = 'N26 · shattered coupes';
  chips.visible = false;
  group.add(chips);
  const dummy = new THREE.Object3D(), pieces = { as:'stemware', count, at:[0,0,0] };
  const shards = Array.from({ length:count }, (_, i) => {
    const [x,z] = feet[i%4], angle = i*2.4, reach = .12+.33*random();
    const a = .014+.022*random(), b = .008+.009*random();
    chips.setColorAt(i, new THREE.Color([crystal, '#90c2d0', '#edfaff', gilt, '#5da3bb'][i%5]));
    return { x, z, u:Math.cos(angle)*reach, v:Math.sin(angle)*reach, a, b, angle };
  });
  let hit = null;
  function show(seconds) {
    carried.show(seconds);
    if (hit === null) return;
    const t = THREE.MathUtils.clamp((seconds-hit)/.64,0,1);
    const open = 1-(1-Math.min(1,t*1.8))**2;
    for (let i=0; i<count; i++) {
      const {x,z,u,v,a,b,angle} = shards[i];
      const dx = x+(u-x)*open, dz = z+(v-z)*open;
      // The cloth stops a fragment, not an entire disc of fragments:
      // the ones that clear the edge fall to the gallery floor.
      const surface = maker.support(load.position.x+dx,load.position.z+dz);
      const rim = Math.hypot(dx,dz/.77)<.21 ? .029 : 0;
      const up = Math.max(surface+rim,load.position.y+.14+.22*t-1.35*t*t);
      dummy.position.set(dx,up-load.position.y+.005,dz);
      dummy.rotation.set((1-t)*angle,angle+open*3,.07);
      dummy.scale.set(a,.004,b);
      dummy.updateMatrix();
      chips.setMatrixAt(i,dummy.matrix);
    }
    chips.instanceMatrix.needsUpdate = true;
    if (t===1) hit = null;
  }
  function place(q, held, seconds) {
    carried.place(q,held,seconds);
    frame.visible = !q.broken;
    if (!q.broken) {
      chips.visible = false;
      hit = null;
      return null;
    }
    if (!chips.visible) {
      chips.visible = true;
      chips.position.copy(load.position).toArray(pieces.at);
      chips.boundingSphere ??= new THREE.Sphere(new THREE.Vector3(),1.3);
      hit = seconds;
      show(seconds);
    }
    return pieces;
  }
  return { tall:carried.tall, gripHeight, show, place };
}
