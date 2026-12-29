import * as T from 'three';

// In order along the walls, then both faces of each partition. Hang the
// wreck behind the ropes; keep portraits in narrow frames, not stretched
// to fill landscape openings. Each of the 25 studies is used once.
const hang = [
  11, 0, 21, 18, 13, 3, 6, 10, 12, 24, 2, 5, 9, 4,
  23, 19, 17, 14, 1, 7, 20, 8, 16, 15, 22,
];

// paintings.py::picture gives each canvas its own metre-UV origin.
// Split just those quads out of the plaster after the GLTF V flip.
// Reuse their actual positions, facing and lightmap (no overlaid cards,
// z-fighting or second row of shadows). A changed bake can fall back to
// intact plaster rather than losing unrelated faces of the gallery.
export function takeCanvases(geo) {
  const { position: p, normal: n, uv, uv1 } = geo.attributes, ix = geo.index;
  if (!p || !n || !uv || !uv1 || !ix || geo.groups.length) return null;
  function panel(k) {
    const along = Math.abs(n.getZ(k)) > .99 ? p.getX(k) : p.getZ(k);
    const i = Math.round((uv.getY(k) - p.getY(k)) / .61);
    // The first panel has no offset, like the surrounding wall. It is
    // recessed inside the frame, 15 mm proud of the north plaster.
    if (i === 0 && Math.abs(p.getZ(k) - 30.165) > 1e-4) return -1;
    return i >= 0 && i < hang.length && Math.abs(uv.getX(k) - along - .37*i) < 1e-4 &&
      Math.abs(uv.getY(k) - p.getY(k) - .61*i) < 1e-4 && Math.abs(n.getY(k)) < .01 ? i : -1;
  }
  const keep = [], faces = hang.map(() => []);
  for (let j = 0; j < ix.count; j += 3) {
    const a = ix.getX(j), b = ix.getX(j+1), c = ix.getX(j+2), i = panel(a);
    if (i >= 0 && panel(b) === i && panel(c) === i) faces[i].push(a, b, c);
    else keep.push(a, b, c);
  }
  if (faces.some(f => f.length !== 6 || new Set(f).size !== 4)) return null;
  const pos = [], normals = [], paint = [], light = [], index = [];
  for (const [i, face] of faces.entries()) {
    const v = [...new Set(face)], cell = hang[i];
    const right = k => p.getX(k)*n.getZ(k) - p.getZ(k)*n.getX(k);
    const left = Math.min(...v.map(right)), bottom = Math.min(...v.map(k => p.getY(k)));
    const w = Math.max(...v.map(right)) - left, h = Math.max(...v.map(k => p.getY(k))) - bottom;
    if (Math.min(w,h) < .7 || Math.max(w,h) > 2.5) return null;
    const scale = .94 / Math.max(w, h); // leave a gutter for mip filtering
    for (const k of v) {
      pos.push(p.getX(k), p.getY(k), p.getZ(k));
      normals.push(n.getX(k), n.getY(k), n.getZ(k));
      paint.push((cell%5 + .5 + (right(k) - left - w/2)*scale)/5,
        (4.5 - Math.floor(cell/5) + (p.getY(k) - bottom - h/2)*scale)/5);
      light.push(uv1.getX(k), uv1.getY(k));
    }
    for (const k of face) index.push(i*4 + v.indexOf(k));
  }
  const g = new T.BufferGeometry();
  for (const [key, data, size] of [['position',pos,3], ['normal',normals,3], ['uv',paint,2], ['uv1',light,2]])
    g.setAttribute(key, new T.Float32BufferAttribute(data, size));
  g.setIndex(index);
  geo.setIndex(keep);
  return g;
}
