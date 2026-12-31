import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { finish, form } from './pressed-metal.js';

const READY = '#3dff7a', LIT = '#fff2c0', OUT = '#301010', COOLING = '#ff8a20';
const LENS = [.068, .026, .014], MARK = [.05, .03, .012];
const TILT = T.MathUtils.degToRad(16), TRAVEL = .10;

// Local +Z faces the guard. Use the rectangle that actually contains
// the switch: the Lobby entrance is narrower than the rest of the room.
function mount({ x, y }, room, height) {
  const [west, north, east, south] = room.rects.find(([l, t, r, b]) => l <= x && x <= r && t <= y && y <= b);
  const walls = [[x - west, Math.PI / 2], [east - x, -Math.PI / 2], [y - north, 0], [south - y, Math.PI]];
  const [, yaw] = walls.reduce((a, b) => a[0] <= b[0] ? a : b);
  return new T.Matrix4().makeRotationY(yaw).setPosition(x, height, y);
}

function surround() {
  const brass = 0xc59255, edge = 0xf2c686, bronze = 0x745037, enamel = 0x233536, ink = 0x0e1416;
  return form('Room light bezels', finish(.46, .26), [0, 0, 0], ({ bar, pin }) => {
    // One stepped casting. The lip stands clear of the raised arch trim.
    bar('rolled rim', bronze, 0, 0, 26, 152, 220, 6);
    bar('brass edge', brass, 0, 0, 29, 148, 216, 4);
    bar('enamel', enamel, 0, 0, 32, 142, 210, 5);
    bar('pilot collar', brass, 0, 75, 36, 82, 39, 5);
    bar('rubber seal', ink, 0, 75, 39, 74, 32, 4);
    bar('well rim', bronze, 0, -17, 36, 104, 140, 6);
    bar('well', ink, 0, -17, 39, 96, 132, 5);
    for (const side of [-1, 1]) {
      bar('hinge cheek', brass, 48 * side, -17, 42, 6, 130, 8);
      bar('filet', edge, 47 * side, -17, 46, 2, 116, 1);
      for (const end of [-1, 1]) {
        const x = side * 57, y = end * 90;
        pin('slotted screw', brass, [x, y, 34], [x, y, 38], 6, 8);
        bar('slot', ink, x, y, 38, 10, 2, 1, 0, side * .4 + end * .25);
      }
    }
    bar('maker line', brass, 0, -96, 35, 57, 2, 2);
    bar('diamond', edge, 0, -96, 36, 7, 7, 2, 0, Math.PI / 4);
  });
}

// A single porcelain key with the lettering printed on its moving face.
// Recess the sides in the border colour, never repeat the type on top.
function key() {
  const w = .082, h = .116, d = .036;
  const geometry = new RoundedBoxGeometry(w, h, d, 1, .006);
  const material = finish(.52, .04);
  material.vertexColors = false;
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = 246; canvas.height = 348;
    const g = canvas.getContext('2d');
    g.fillStyle = '#9f815d'; g.fillRect(0, 0, 246, 348);
    const ivory = g.createLinearGradient(0, 0, 0, 348);
    ivory.addColorStop(0, '#fff5d6'); ivory.addColorStop(.6, '#ebd9b7'); ivory.addColorStop(1, '#c7ad85');
    g.fillStyle = ivory; g.fillRect(8, 8, 230, 332);
    g.fillStyle = '#141d1c'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 84px "DejaVu Sans", sans-serif';
    g.fillText('ON', 123, 87, 180); g.fillText('OFF', 123, 267, 184);
    for (const y of [160, 174, 188]) {
      g.fillStyle = '#967c59'; g.fillRect(27, y, 192, 5);
      g.fillStyle = '#fff5db'; g.fillRect(27, y - 4, 192, 4);
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
    material.map = material.emissiveMap = map;
    material.emissive.setScalar(.12);
    const { position: p, uv } = geometry.attributes;
    for (let i = 0; i < p.count; i++) {
      if (p.getZ(i) < 0) uv.setXY(i, 0, 0);
      else uv.setXY(i, .5 + p.getX(i) / w, .5 + p.getY(i) / h);
    }
  }
  const mesh = new T.Mesh(geometry, material);
  mesh.name = 'Room light rockers';
  return mesh;
}

// Two shared draws for the whole museum. The mounting box and the pilot
// still belong to the night's box batch, including a room's own flat mark.
export function buildLightSwitches(group, boxes, places, rooms, height) {
  function batch(part) {
    const mesh = new T.InstancedMesh(part.geometry, part.material, places.length);
    mesh.name = part.name;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }
  const trim = batch(surround()), caps = batch(key());
  const none = new T.Matrix4().makeScale(0, 0, 0), pose = new T.Matrix4();
  const nth = {};
  const list = places.map((s, i) => {
    const room = s.room;
    nth[room] = (nth[room] ?? 0) + 1;
    return { i, room, code: room + ' switch ' + nth[room], frame: mount(s, rooms[room], height),
      plate: boxes.add([.144, .212, .076], '#242925', .04), dot: boxes.add(LENS, READY, 1),
      color: READY, hidden: false, angle: TILT, from: TILT, to: TILT, start: 0 };
  });
  function tilt(w) {
    pose.makeRotationX(w.angle).setPosition(0, -.017, .043).premultiply(w.frame);
    caps.setMatrixAt(w.i, w.hidden ? none : pose);
    caps.instanceMatrix.needsUpdate = true;
  }
  function place(by, flat) {
    for (const w of list) {
      const owner = by.get(w.code);
      w.hidden = !!owner;
      boxes.place(w.plate, 0, 0, -.013, { frame: w.frame, shown: !owner });
      if (owner) flat(w.dot, MARK, owner);
      else {
        boxes.size[w.dot] = LENS;
        boxes.place(w.dot, 0, .075, .047, { frame: w.frame });
      }
      trim.setMatrixAt(w.i, owner ? none : w.frame);
      tilt(w);
    }
    trim.instanceMatrix.needsUpdate = true;
  }
  let previous, last;
  function show(night, R, t, now) {
    const snap = night !== previous || now === undefined || last === undefined || now < last;
    for (const w of list) {
      const r = R[w.room], latched = !!night.roomLit[r];
      // A tripped breaker kills the pilot, not the mechanical latch.
      // The timeout, a hand or the Lamplighter can release that latch.
      const color = night.roomLitEff(r) ? LIT : night.F.dark ? OUT :
        !latched && t < night.coolUntil[r] ? COOLING : READY;
      if (color !== w.color) { boxes.tint(w.dot, color); w.color = color; }
      const target = latched ? -TILT : TILT;
      if (target !== w.to || snap) {
        w.start = now; w.from = w.angle; w.to = target;
      }
      if (w.angle === target) continue;
      const u = snap ? 1 : T.MathUtils.smoothstep(now - w.start, 0, TRAVEL);
      w.angle = u === 1 ? target : T.MathUtils.lerp(w.from, target, u);
      tilt(w);
    }
    previous = night; last = now;
  }
  return { place, show };
}
