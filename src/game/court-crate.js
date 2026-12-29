import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';

export const courtCrate = {
  name: 'The crate the bronze came in', depth: .775, hinge: .707, offset: .18, pull: .90,
  shadow: '#291e1b', metal: '#956836', rim: '#efc487', patina: '#544a34',
};

// The baked crate shares sculpture_boards with other exhibits. Only take
// the long quads across the front. Keep the corner posts, skids, lid,
// floor, outer cleats and every other wall exactly where they were.
export function cutCourtCrate(mesh, h) {
  const g = mesh?.geometry, index = g?.index, a = g?.attributes;
  if (!mesh?.isMesh || index?.count !== 8238 || g.groups.length ||
      !a.position || !a.normal || !a.uv || !a.uv1) return null;
  const p = a.position, keep = [], faces = [];
  let removed = 0;
  for (let i = 0; i < index.count; i += 6) {
    const tri = index.array.subarray(i, i + 6);
    const xs = Array.from(tri, k => p.getX(k) - h.x);
    const front = Math.min(...xs) < -.70 && Math.max(...xs) > .70 && tri.every(k =>
      Math.abs(p.getX(k) - h.x) < .779 && p.getY(k) > .089 &&
      h.z - p.getZ(k) > .757 && h.z - p.getZ(k) < .801);
    const rail = front && Math.abs(xs[0]) < .711;
    if (!front || (!rail && tri.some(k => p.getY(k) > 3.259))) {
      keep.push(...tri);
      continue;
    }
    // Extend the existing missing boards upwards so the Statue's face
    // passes through the opening, not behind the middle shipping rail.
    const middle = p.getY(tri[0]) > 1.59 && p.getY(tri[0]) < 2.10;
    if (middle && !rail) { removed++; continue; }
    const quad = [...new Set(tri)];
    const mates = quad.map(k => quad.find(j => k !== j &&
      p.getY(j) === p.getY(k) && p.getZ(j) === p.getZ(k)));
    if (quad.length !== 4 || mates.includes(undefined)) return null;
    faces.push({ quad, mates, order: Array.from(tri, k => quad.indexOf(k)), lift: middle ? .50 : 0 });
  }
  // Never cut a second time or partially dismantle an unfamiliar GLB.
  if (faces.length !== 119 || removed !== 24) return null;
  g.setIndex(keep);
  return faces;
}

// The two hinges face north: +X and +Z here are -X and -Z in the room.
// Interpolate both the wood grain and the baked light at the two cuts.
function boards(mesh, faces, h, side) {
  const { position:p, normal:n, uv, uv1 } = mesh.geometry.attributes;
  const pos = [], norm = [], grain = [], light = [], index = [];
  const { hinge, depth } = courtCrate;
  for (const { quad, mates, order, lift } of faces) {
    const base = pos.length / 3;
    index.push(...order.map(j => j + base));
    for (const [i, k] of quad.entries()) {
      const j = mates[i], u = side * (h.x - p.getX(k)) > 0 ? .703 : .005;
      const t = (h.x - side * u - p.getX(k)) / (p.getX(j) - p.getX(k));
      pos.push(side * (u - hinge), p.getY(k) + lift, h.z - p.getZ(k) - depth);
      norm.push(-n.getX(k), n.getY(k), -n.getZ(k));
      const slice = a => [T.MathUtils.lerp(a.getX(k), a.getX(j), t), T.MathUtils.lerp(a.getY(k), a.getY(j), t)];
      grain.push(...slice(uv));
      light.push(...slice(uv1));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(norm, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(grain, 2));
  g.setAttribute('uv1', new T.Float32BufferAttribute(light, 2));
  g.setIndex(index);
  const m = new T.Mesh(g, mesh.material);
  m.name = 'Bronze crate · slatted front';
  m.castShadow = mesh.castShadow;
  m.receiveShadow = mesh.receiveShadow;
  return m;
}

const iron = 0x383838, worn = 0x95846b, brass = 0xb88d50, sides = [-1, 1];
function finish(parts, name, oak) {
  const m = parts.finish('Bronze crate · ' + name, {
    map: oak ?? null, metalness: oak ? 0 : .35, roughness: oak ? .88 : .55,
  });
  if (oak) {
    const { position:p, uv } = m.geometry.attributes;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i));
  }
  floorLit(m.material);
  m.receiveShadow = true;
  return m;
}

export function buildCourtCrate(root, mesh, faces, h, oak) {
  const { hinge, depth } = courtCrate;
  const leaves = sides.map(side => {
    const pivot = new T.Group(), x = u => side * (u - hinge);
    pivot.position.set(side * hinge, 0, depth);
    root.add(pivot);
    pivot.add(boards(mesh, faces, h, side));
    const metal = hardware(pivot);
    // Steel channels close the cut ends. The long straps join each
    // upper and lower panel outside the view through the missing slats.
    for (const [y, height] of [[.582, .985], [2.69, 1.174]])
      metal.box(iron, x(.021), y, .002, .034, height, .052);
    metal.box(iron, x(.684), 1.681, .002, .046, 3.18, .051);
    for (const y of [.155, .99, 2.178, 3.214]) {
      metal.box(iron, x(.553), y, .031, .303, .06, .011);
      metal.barrel(worn, 0, y, .038, .018, .138, true);
      for (const u of [.432, .565, .675]) metal.barrel(brass, x(u), y, .04, .01, .009);
    }
    // Separate sockets for the outside pull and the lower return bar.
    metal.box(iron, x(.18), 1.034, .014, .082, .297, .024);
    metal.box(iron, x(.15), 1.121, -.012, .074, .304, .028);
    for (const y of [.904, 1.014]) metal.barrel(worn, x(.18), y, .028, .01, .009);
    finish(metal, 'straps and hinge pins');
    return pivot;
  });
  // On sealed nights the braces are screwed to the stationary posts.
  const bolt = new T.Group(), timber = hardware(bolt), screws = hardware(bolt);
  root.add(bolt);
  for (const side of sides) {
    const tilt = side * .43, z = .86 + side * .021;
    timber.add(new T.BoxGeometry(1.76, .144, .04).rotateZ(tilt), side < 0 ? 0xba8551 : 0xd1a26e, 0, 1.55, z);
    for (const u of [-.751, .751]) {
      const y = 1.55 + u * Math.tan(tilt);
      screws.box(iron, u, y, z + .022, .058, .092, .008);
      for (const dy of [-.026, .026]) screws.barrel(worn, u, y + dy, z + .029, .012, .009);
    }
  }
  finish(timber, 'sealed braces', oak);
  finish(screws, 'screw plates');
  bolt.visible = false;
  return { leaves, bolt };
}
