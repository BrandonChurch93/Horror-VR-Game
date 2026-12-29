import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { POT_OFFSETS } from '../core/pottery-stands.js';
import { BODY_HZ } from '../core/time.js';
import { hardware } from './repair-hardware.js';

const tau = Math.PI * 2, black = '#2d2220', cream = '#e6bd83', red = '#b95733';
const unit = new THREE.Quaternion(), spin = new THREE.Quaternion(), v = new THREE.Vector3();

// Build the vessel out of its actual pieces. Even mid-break the painted
// bands, turned lips and handles are the ones that were on the stand.
function pots(group, maker, record) {
  const table = maker.code === 'N23', p = hardware(group), parts = [];
  const top = record.on, landing = record.shards ?? top;
  let vertices = 0;
  function add(g, color, x = 0, z = 0) {
    vertices += g.attributes.position.count;
    p.add(g, color, x, 0, z);
  }
  function part(x, z, a, type, size) {
    const j = parts.length, sign = j % 2 ? 1 : -1;
    const tilt = type === 'wall' ? -Math.PI / 2 : type === 'lip' ? Math.PI : type === 'handle' ? Math.PI / 2 : 0;
    // The small pots shed their sections on the table. The large
    // amphora clears the oak drum before falling all the way to stone.
    const r = table ? .108 + .015 * (j % 3) : .325 + .081 * (j % 4);
    const to = new THREE.Vector3(x + r * Math.sin(a), landing, z + r * Math.cos(a) * (table ? 1.42 : 1));
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, 0, sign * .35, 'ZXY'));
    if (type === 'wall') q.multiply(new THREE.Quaternion().setFromAxisAngle(THREE.Object3D.DEFAULT_UP, -a));
    q.premultiply(new THREE.Quaternion().setFromAxisAngle(THREE.Object3D.DEFAULT_UP, a + sign * .6));
    parts.push({ start: vertices, q, to, size, type, delay: table ? (x + .30) * .09 : 0 });
  }
  function make(x, z, height, width, clay, accent, amphora = false) {
    const n = amphora ? 8 : 6, segments = amphora ? 32 : 24;
    // Radii and heights in mm on the full-size amphora.
    const turn = (profile, color, sector, wave = false) => {
      const slice = sector !== undefined;
      const g = new THREE.LatheGeometry(profile.map(([r,y]) => new THREE.Vector2(r*width/220, y*height/300)),
        slice ? segments/n : segments, slice ? tau*sector/n : 0, slice ? tau/n : tau);
      if (wave) {
        const pos = g.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const y = pos.getY(i) / height;
          if (y > .43 && y < .53) pos.setY(i, pos.getY(i) + (Math.floor(i/profile.length) % 2 ? 1 : -1) * height * .045);
        }
        g.computeVertexNormals();
      }
      add(g, color, x, z);
    };
    part(x, z, -.45, 'foot', height);
    turn([[0,0],[51,0],[53,7],[49,13],[49,24],[42,24],[41,12],[0,12]], black);
    for (let i = 0; i < n; i++) {
      part(x, z, tau*(i+.5)/n, 'wall', height);
      turn([[49,24],[80,56],[99,85],[107,107]], clay, i);
      turn([[107,107],[110,118],[110,136]], black, i, true);
      turn([[110,136],[110,155]], accent, i, true);
      turn([[110,155],[110,172],[107,181]], black, i, true);
      turn([[107,181],[97,196],[79,210],[56,220],[46,228],[42,240]], clay, i);
      turn([[42,240],[35,240],[51,214],[99,180],[101,121],[94,88],[42,24],[49,24]], '#703c2a', i);
    }
    part(x, z, 2.34, 'lip', height);
    turn([[42,240],[42,263],[46,276],[58,285]], clay);
    turn([[58,285],[59,294],[55,300],[44,300],[40,286],[35,271],[35,240],[42,240]], black);
    if (amphora) for (const side of [-1,1]) {
      part(x, z, side * 1.53, 'handle', height);
      const path = [[.042,.262],[.094,.269],[.124,.232],[.119,.183],[.104,.165]]
        .map(([r,y]) => new THREE.Vector3(side * r, y, 0));
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 12, .011, 7, false), black, x, z);
    }
  }
  if (table) {
    make(POT_OFFSETS[0], .021, .152, .17, '#bc7444', cream);
    make(POT_OFFSETS[1], -.041, .245, .193, '#dda864', red);
    make(POT_OFFSETS[2], .033, .192, .153, red, cream);
  } else make(0, 0, .30, .22, '#c86839', cream, true);
  const mesh = p.finish(record.name + ' · fired clay', { roughness: .68, metalness: .04, side: THREE.DoubleSide });
  mesh.position.set(maker.x, top, maker.z);
  floorLit(mesh.material);
  mesh.receiveShadow = true;
  const g = mesh.geometry, { position, normal } = g.attributes;
  const rest = position.clone(), normals = normal.clone();
  g.computeBoundingBox();
  const tall = g.boundingBox.max.y;
  // Include the whole flight in the bound so a falling piece cannot
  // disappear at the edge of either eye. Only upload while it moves.
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, (landing - top)/2, 0), table ? .84 : 1.06);
  for (let i = 0; i < parts.length; i++) {
    const a = parts[i], box = new THREE.Box3();
    a.end = parts[i+1]?.start ?? vertices;
    for (let j = a.start; j < a.end; j++) box.expandByPoint(v.fromBufferAttribute(rest, j));
    a.from = box.getCenter(new THREE.Vector3());
    let min = Infinity;
    for (let j = a.start; j < a.end; j++) min = Math.min(min, v.fromBufferAttribute(rest, j).sub(a.from).applyQuaternion(a.q).y);
    a.to.y += .001 - top - min;
    a.duration = (table ? .225 : .52) + .014 * (i%4);
  }
  let impact = null, frame = -1;
  function pose(t) {
    if (t === frame) return;
    frame = t;
    if (t < 0) {
      position.copyArray(rest.array);
      normal.copyArray(normals.array);
    } else for (const a of parts) {
      const u = THREE.MathUtils.clamp((t - a.delay) / a.duration, 0, 1);
      const lateral = 1 - (1 - u) ** (table ? 1.6 : 3);
      const x = THREE.MathUtils.lerp(a.from.x, a.to.x, lateral);
      const z = THREE.MathUtils.lerp(a.from.z, a.to.z, lateral);
      const y = THREE.MathUtils.lerp(a.from.y, a.to.y, u*u) + a.size * u*(1-u) * (table ? 1 : 2.1);
      spin.slerpQuaternions(unit, a.q, THREE.MathUtils.smoothstep(u, 0, .96));
      for (let j = a.start; j < a.end; j++) {
        v.fromBufferAttribute(rest, j).sub(a.from).applyQuaternion(spin);
        position.setXYZ(j, x + v.x, y + v.y, z + v.z);
        v.fromBufferAttribute(normals, j).applyQuaternion(spin);
        normal.setXYZ(j, v.x, v.y, v.z);
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
  }
  const duration = Math.max(...parts.map(a => a.delay + a.duration));
  return { tall, count: parts.length, mesh,
    reset() { impact = null; pose(-1); },
    step(steps) { if (maker.broken && impact === null) impact = steps; },
    show(steps) { pose(impact === null ? -1 : Math.min(duration, Math.max(0, (steps - impact)/BODY_HZ))); },
    state: () => ({ intact: impact === null, moving: impact !== null && frame < duration, pieces: impact === null ? 0 : parts.length,
      surface: table ? 'table' : 'floor', impact }),
  };
}

export function buildPottery(group, makers, map) {
  const list = makers.filter(m => m.code === 'N22' || m.code === 'N23')
    .map(m => [m.code, pots(group, m, map.noise.find(n => n.code === m.code))]);
  const byCode = Object.fromEntries(list);
  return { byCode,
    reset() { for (const [,p] of list) p.reset(); },
    step(steps) { for (const [,p] of list) p.step(steps); },
    show(steps) { for (const [,p] of list) p.show(steps); },
    state: () => Object.fromEntries(list.map(([code,p]) => [code, p.state()])),
  };
}
