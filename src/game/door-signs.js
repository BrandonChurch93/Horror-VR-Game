import * as THREE from 'three';

// One enamel label per destination in two finishes. A single draw covers
// both approaches to every opening, with ordinary world depth and occlusion.
const W = 512, H = 96;
function makeAtlas(rooms) {
  const sheet = document.createElement('canvas');
  sheet.width = 2 * W;
  sheet.height = rooms.length * H;
  const g = sheet.getContext('2d');
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  for (const [i, r] of rooms.entries()) for (const lit of [false, true]) {
    const x = lit ? W : 0, y = i * H;
    const box = (pad, ink) => {
      g.fillStyle = ink;
      g.fillRect(x + pad, y + pad, W - 2 * pad, H - 2 * pad);
    };
    box(0, '#0b0e12');
    box(4, lit ? '#ffdc96' : '#846b47');
    box(8, '#221f18');
    box(11, lit ? '#ffb842' : '#111c22');
    // Inlaid brass rule, corner fixings and a stamped small-cap legend.
    g.fillStyle = lit ? '#724009' : '#735e40';
    for (const u of [23, W - 27]) for (const v of [21, H - 25]) g.fillRect(x + u, y + v, 4, 4);
    for (const v of [15, H - 17]) g.fillRect(x + 44, y + v, W - 88, 2);
    g.fillStyle = lit ? '#1c130c' : '#c2ad86';
    g.font = 'bold 42px Georgia, "DejaVu Serif", serif';
    g.letterSpacing = r.name.length <= 10 ? '4px' : '1px';
    g.fillText(r.name.toUpperCase(), x + W / 2, y + 50, W - 88);
    if (lit) {
      // Two downward chevrons also distinguish the exit without colour.
      for (const u of [32, W - 32]) for (let k = 0; k < 8; k++) {
        g.fillRect(x + u - 13 + k, y + 39 + k, 26 - 2 * k, 3);
        g.fillRect(x + u - 13 + k, y + 51 + k, 26 - 2 * k, 3);
      }
    }
  }
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function buildDoorSigns(map, nav) {
  const vertices = [], triangles = [], uv = [], faces = new Map();
  const quad = (a, b, c, d) => {
    const i = vertices.length / 3;
    vertices.push(...a, ...b, ...c, ...d);
    triangles.push(i, i + 1, i + 2, i, i + 2, i + 3);
    // Sides sample the dark metal at the edge of the first plate.
    for (let n = 0; n < 4; n++) uv.push(0.002, 0.96);
    return i;
  };
  const rows = nav.rooms.length;
  for (const d of nav.doors) for (const node of [d.na, d.nb]) {
    const from = nav.rooms[nav.room[node]].id;
    const to = nav.rooms.findIndex((r) => r.id === (from === d.a ? d.b : d.a));
    const arch = d.kind === 'arch', horizontal = d.wall === 'h';
    const sign = horizontal ? Math.sign(nav.y[node] - d.y) : Math.sign(nav.x[node] - d.x);
    const nx = horizontal ? 0 : sign, nz = horizontal ? sign : 0;
    const high = arch ? map.arch_h + 0.46 : map.door_h + 0.34;
    const w = arch ? 1.23 : 0.8, h = w * H / W;
    const point = (u, v, away) => [d.x + nx * away + nz * u, high + v, d.y + nz * away - nx * u];
    const corners = (depth) => [point(-w, -h, depth), point(w, -h, depth), point(w, h, depth), point(-w, h, depth)];
    const front = corners(map.wall + 0.083), back = corners(map.wall - 0.003);
    const i = quad(...front);
    faces.set(d.code + ':' + from, { i, to });
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4;
      quad(back[k], back[j], front[j], front[k]);
    }
  }
  const surface = new THREE.BufferGeometry();
  surface.setIndex(triangles);
  surface.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const coords = new THREE.Float32BufferAttribute(uv, 2);
  surface.setAttribute('uv', coords);
  function setFace({ i, to }, lit) {
    const u = lit ? 0.5 : 0, v = 1 - to / rows;
    coords.setXY(i, u, v - 1 / rows);
    coords.setXY(i + 1, u + 0.5, v - 1 / rows);
    coords.setXY(i + 2, u + 0.5, v);
    coords.setXY(i + 3, u, v);
  }
  for (const face of faces.values()) setFace(face, false);
  const mesh = new THREE.Mesh(surface, new THREE.MeshBasicMaterial({
    map: makeAtlas(nav.rooms), color: new THREE.Color(0.38, 0.38, 0.38),
  }));
  mesh.name = 'Museum door signs';
  let active;
  function show(route) {
    const next = route?.door ? faces.get(route.door + ':' + route.room) : undefined;
    if (active === next) return;
    if (active) setFace(active, false);
    if (next) setFace(next, true);
    coords.needsUpdate = true;
    active = next;
  }
  return { mesh, show };
}
