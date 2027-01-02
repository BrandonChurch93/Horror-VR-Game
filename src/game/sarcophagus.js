import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';

const bronze = '#92673b', gilt = '#e4b76a', lip = '#ffe0a1', blue = '#244969', blueBlack = '#19252e';
const glaze = '#3f8b86', wood = '#573326', vermilion = '#9d4126', dark = '#302723', sides = [-1, 1];
const pin = .54, face = -.42, sweep = Math.PI * .49;
const ease = t => THREE.MathUtils.smoothstep(t, 0, 1);
const axis = new THREE.Vector3(0, 1, 0);

// The case shares a baked mesh with the other exhibits. Keep every
// index outside this one object, or the entire original if it changes.
function removeShell(g, h) {
  const p = g?.attributes?.position, idx = g?.index;
  if (!p || idx?.count !== 858 || g.groups.length) return false;
  const keep = [];
  let front = 0;
  for (let i = 0; i < idx.count; i += 3) {
    let inside = true, flat = true;
    for (let j = i; j < i+3; j++) {
      const k = idx.getX(j), x = p.getX(k) - h.x, y = p.getY(k), z = p.getZ(k) - h.z;
      inside &&= Math.abs(x) <= .601 && y >= -.001 && y <= 2.101 && z >= -.501 && z <= .551;
      flat &&= Math.abs(z + .50) < .001;
    }
    if (!inside) keep.push(idx.getX(i), idx.getX(i+1), idx.getX(i+2));
    else if (flat) front++;
  }
  if (idx.count - keep.length !== 58*3 || front !== 18) return false;
  g.setIndex(keep);
  return true;
}

// Broken leaf and rubbed streaks on the outside of the case. Share one
// small mipmapped field across the brow, moving mask and fittings.
function patina() {
  const random = mulberry32(0x1717), data = new Uint8Array(128*128);
  for (let i = 0; i < data.length; i++) data[i] = random()*256;
  const grain = new THREE.DataTexture(data, 128, 128, THREE.RedFormat);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.magFilter = THREE.LinearFilter;
  grain.minFilter = THREE.LinearMipmapLinearFilter;
  grain.generateMipmaps = grain.needsUpdate = true;
  return grain;
}

// Local -Z faces the pottery aisle. Rake the relief from high on one
// side, not from the eye. Recesses, the back of the leaf and the lining
// keep their old light. Neither a room light nor an extra pass per eye.
function gilding(material, { grain, front, gain = 1, lift = 0 }) {
  material.customProgramCacheKey = () => 'antiq-gilding';
  material.onBeforeCompile = shader => {
    shader.uniforms.uPatina = { value: grain };
    shader.uniforms.uRelief = { value: new THREE.Vector3(front, gain, lift) };
    shader.vertexShader = 'varying vec4 vRelief; uniform vec3 uRelief;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float rake = max(0., dot(normal, vec3(.54, .62, -.57)));
        float sheen = (.019 + .093 * rake + .047 * pow(rake, 8.)) * uRelief.y;
        vRelief = vec4(position.x + .24 * position.z, position.y + uRelief.z,
          uRelief.x - position.z, sheen * (1. - smoothstep(.0, .6, normal.z)));`);
    shader.fragmentShader = 'varying vec4 vRelief; uniform sampler2D uPatina;\n' + shader.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float worn = texture2D(uPatina, vRelief.xy * .44).r;
        float streak = texture2D(uPatina, vRelief.xy * vec2(2.2, .16)).r;
        float flake = texture2D(uPatina, vRelief.xy * 3.7).r;
        float leaf = .49 + .42 * worn + .25 * streak + .33 * flake;
        float falloff = .24 + .76 * smoothstep(.21, 1.38, vRelief.y + .08 * worn);
        float outside = smoothstep(.003, .028, vRelief.z) * vRelief.w;
        totalEmissiveRadiance += diffuseColor.rgb * (outside * falloff * leaf);`);
  };
}

function finish(p, name, metalness = .26, exterior = null) {
  const m = p.finish(name, { metalness, roughness: .52, emissive: '#100d09' });
  m.receiveShadow = true;
  if (exterior) gilding(m.material, exterior);
  floorLit(m.material);
  return m;
}

function line(p, color, points, radius) {
  const path = new THREE.CatmullRomCurve3(points.map(v => new THREE.Vector3(...v)));
  p.add(new THREE.TubeGeometry(path, 13, radius, 6, false), color, 0,0,0);
}

function casework(root, name, grain) {
  const p = hardware(root);
  // End both side rails where the canopy starts to taper. The old
  // square corner cut diagonally across the face of a passing hunter.
  const shoulder = .035, rail = .49 - shoulder;
  p.box(wood, 0, 1.05, .507, 1.16, 2.10, .084);
  p.box(blueBlack, 0, 1.06, .459, 1.03, 1.90, .017);
  for (const s of sides) {
    // The visor continues round the sides. No upright at the front
    // corner: the hunter crosses that exact sightline from the case.
    const x = s * .561;
    p.box(wood, x, .678, .03, .077, 1.35, .92);
    p.box(bronze, x, 1.695, .327, .073, .71, .11);
    for (const [y, w] of [[.12,.06],[.29,.025],[1.32,.04]]) {
      p.box(bronze, x, y, .03, .081, w, .92);
      p.box(gilt, x, y+.012, .03, .083, .007, .923);
    }
    p.box(bronze, x, 2.06, shoulder+rail/2, .081, .04, rail);
    p.box(gilt, x, 2.072, shoulder+rail/2, .083, .007, rail);
    for (const y of [.26,.86,1.24]) p.barrel(bronze, s*pin, y, face, .036, .13, true);
    for (let i = 0; i < 9; i++) {
      p.box(i%2 ? bronze : blue, x, .812, -.36 + i*.098, .08, .954, .067);
    }
  }
  p.box(wood, 0, .046, .022, 1.2, .092, 1.02);
  p.box(bronze, 0, .097, .022, 1.2, .022, 1.02);
  // Cut both front corners, including the gold underside. Keep the
  // back full width and the stepped brow attached at the narrow end.
  function canopy(color, y, height, front, half) {
    const depth = shoulder - front;
    p.box(color, 0, y, (shoulder+.53)/2, 1.2, height, .53-shoulder);
    const g = new THREE.BoxGeometry(1.2, height, depth);
    const v = g.attributes.position;
    for (let i = 0; i < v.count; i++) {
      if (v.getZ(i) < 0) v.setX(i, Math.sign(v.getX(i))*half);
    }
    g.computeVertexNormals();
    p.add(g, color, 0, y, front+depth/2);
  }
  canopy(wood, 2.07, .06, -.49, .23);
  canopy(gilt, 2.043, .012, -.498, .237);
  for (let i = 0; i < 5; i++) {
    const y = 1.837 + i*.046, w = .37 + i*.037;
    p.box(blue, 0,y,face, w,.047,.07);
    p.box(i%2 ? bronze : gilt, 0,y,face-.043, w+.01,.029,.018);
  }
  p.barrel(bronze, 0,1.932,face-.069, .082,.034);
  p.barrel(vermilion, 0,1.932,face-.09, .062,.014);
  p.add(new THREE.SphereGeometry(1,20,12).scale(.022,.07,.019), gilt, 0,1.879,face-.103);
  for (const s of sides) {
    line(p,gilt, [[s*.015,1.796,face-.078],[s*.104,1.834,face-.082],
      [s*.18,1.831,face-.064],[s*.237,1.864,face-.043]],.025);
    line(p,blueBlack, [[s*.02,1.791,face-.095],[s*.102,1.819,face-.103],
      [s*.18,1.816,face-.089],[s*.237,1.853,face-.063]],.009);
  }
  const shell = finish(p, name + ' · lined case', .09, { grain, front: face, gain: .73 });
  shell.material.addEventListener('dispose', () => grain.dispose());
}

// The dark eye band is open geometry, not a see-through shader.
function paintedLid(parent, name, grain) {
  const p = hardware(parent);
  const oval = (color, x,y,z, w,h,d) => p.add(new THREE.SphereGeometry(1, 20, 12).scale(w,h,d), color,x,y,z);
  const stripe = (color, x,y,z, w,h,angle,depth = .012) =>
    p.add(new THREE.BoxGeometry(w,h,depth).rotateZ(angle), color,x,y,z);
  // Rebate the lining behind the inside bar. The fingers curl back
  // toward the lid, especially at the far end of the push.
  p.box(blueBlack, 0,.755,-.009, 1.064,1.285,.04);
  p.box(wood, 0,.736,.012, .977,1.212,.008);
  p.box(bronze, 0,1.382,.016, 1.032,.025,.021);
  for (const s of sides) {
    // The top pin sits just above the rim. Tie its foot to the lining
    // under either cheek without carrying a post across the eye slit.
    p.box(bronze, s*.15,1.396,.006, .058,.106,.019);
    p.box(bronze, s*.505,.754,-.03, .036,1.279,.026);
    p.box(gilt, s*.475,.754,-.039, .008,1.274,.012);
    // Flared, striped lappets and a fine edge on the inside.
    for (let i = 0; i < 9; i++) {
      const y = 1.286 + .023*i;
      stripe(i%2 ? gilt : blue, s*(.325-.004*i), y, -.054, .156, .022, s*.09, .044);
    }
    for (let i = 0; i < 6; i++) {
      stripe(i%2 ? bronze : gilt, s*(.156+i*.052), .665,-.043, .016,.993,s*.071);
    }
    for (const y of [.213, .74, .855]) {
      p.box(gilt, s*.284,y,-.054, .352,.025,.016);
      p.box(glaze, s*.284,y+.028,-.055, .352,.016,.016);
    }
  }
  // Central inlay: alternating reeds, wings and sun discs.
  p.box(bronze, 0,.529,-.04, .208,.793,.021);
  p.box(blue, 0,.529,-.055, .169,.784,.014);
  for (let i = 0; i < 5; i++) {
    const y = .225 + i*.138;
    p.barrel(i%2 ? glaze : vermilion, 0,y+.02,-.068, .028,.016);
    for (const s of sides) stripe(gilt, s*.034, y-.013, -.07, .085,.016, s*.58);
    p.box(gilt, 0,y-.05,-.067, .083,.009,.01);
  }
  // A broad, multi-row faience collar. Orient each bead tangentially.
  for (const [row, color] of [gilt,glaze,blue,gilt,vermilion,glaze,gilt].entries()) {
    const r = .232 + row*.031;
    for (let i = -11; i <= 11; i++) {
      const a = .103*i;
      // Inlay the centre of the collar flush in the hand well. Leave
      // the relief and alternating colours on the wings of the mask.
      const x = r*Math.sin(a), inlay = Math.abs(x) < .14;
      stripe(i%4 === 0 ? bronze : color, x, 1.424-r*Math.cos(a), inlay ? -.027 : -.064,
        r*.095,.028,a,inlay ? .007 : .023);
    }
  }
  // Gold death mask, cheekbones and lower lids; the bridge stops
  // beneath the opening so the player can see straight down the aisle.
  const mask = new THREE.SphereGeometry(1, 40, 24);
  const v = mask.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i), y = v.getY(i), z = v.getZ(i);
    const jaw = 1 - .36 * ease(-y);
    const cheek = Math.exp(-14*((Math.abs(x)-.53)**2 + (y-.17)**2));
    v.setXYZ(i, x*.205*jaw, y*.142, z*(.077 + .023*cheek));
  }
  mask.computeVertexNormals();
  p.add(mask, gilt, 0,1.362,-.061);
  // Recessed mouth seam, raised lip and a narrow bridge below the slit.
  oval(bronze, 0,1.293,-.121, .069,.015,.018);
  oval(lip, 0,1.286,-.124, .053,.008,.016);
  line(p, dark, [[-.064,1.296,-.123],[-.03,1.293,-.138],[0,1.292,-.14],
    [.03,1.293,-.138],[.064,1.296,-.123]], .003);
  oval(gilt, 0,1.423,-.13, .023,.084,.031);
  oval(gilt, 0,1.358,-.145, .032,.02,.022);
  p.box(blue, 0,1.225,-.111, .068,.082,.062);
  for (let j = 0; j < 5; j++) p.box(gilt, 0,1.19 + j*.017,-.142, .072,.007,.007);
  for (const s of sides) {
    oval(bronze, s*.196,1.428,-.042, .045,.068,.027);
    oval(bronze, s*.023,1.347,-.151, .01,.004,.008);
    line(p,blueBlack, [[s*.018,1.493,-.093],[s*.102,1.449,-.124],[s*.177,1.465,-.108],[s*.262,1.51,-.064]],.012);
    line(p,blue, [[s*.113,1.445,-.124],[s*.122,1.416,-.14],[s*.14,1.396,-.128]],.005);
  }
  finish(p, name + ' · painted mask', .26, { grain, front: 0 });
}

function grip(parent, name, direction, grain) {
  const p = hardware(parent), socket = hardware(parent);
  // Match the live ribbed bar, leaving room for a closed fist between
  // the pins. The shaft swaps out on approach, the mounts stay put.
  p.barrel(gilt, 0,0,0, .0175,.239,true);
  for (const s of sides) {
    p.barrel(glaze, 0,s*.104,0, .021,.014,true);
    socket.barrel(bronze, 0,s*.104, -direction*.029, .014,.073);
    socket.barrel(gilt, 0,s*.104, -direction*.056, .021,.018);
  }
  const outside = direction < 0 ? { grain, front: .1, lift: 1.05, gain: 2.5 } : null;
  const bar = finish(p, name + ' grip', .26, outside);
  const mount = finish(socket, name + ' pins', .26, outside);
  return (where, live) => {
    mount.position.copy(where);
    bar.position.copy(where);
    bar.visible = !live;
  };
}

export function buildSarcophagus(group, mesh, h) {
  if (!removeShell(mesh, h)) return null;
  const root = new THREE.Group(), hinge = new THREE.Group(), leaf = new THREE.Group();
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  group.add(root);
  root.add(hinge);
  hinge.add(leaf);
  const grain = patina();
  casework(root, h.name, grain);
  paintedLid(leaf, h.name, grain);
  const pull = grip(leaf, h.name + ' · pull', -1, grain), push = grip(leaf, h.name + ' · push', 1);
  const lock = hardware(root);
  for (const s of sides) {
    lock.add(new THREE.BoxGeometry(1.31,.082,.036).rotateZ(s*.528), dark, 0,1.03,-.608);
    lock.add(new THREE.BoxGeometry(1.29,.023,.014).rotateZ(s*.528), '#cf8562', 0,1.03,-.631);
  }
  lock.barrel(bronze, 0,1.03,-.65,.096,.034);
  lock.barrel('#b72c20', 0,1.03,-.669,.085,.018);
  for (const s of sides) lock.add(new THREE.BoxGeometry(.131,.019,.01).rotateZ(s*.785), lip, 0,1.03,-.68);
  const seal = finish(lock, h.name + ' · seal', .16, { grain, front: face, gain: 2.4 });
  seal.visible = false;
  const point = new THREE.Vector3(), pad = new THREE.Vector3();
  let outer = 1, opening = 0, previous = 'free', held = 0;
  function localGrip() {
    return pad.copy(point).sub(hinge.position).applyAxisAngle(axis,-hinge.rotation.y).sub(leaf.position);
  }
  function set(amount, contact) {
    opening = seal.visible ? 0 : THREE.MathUtils.clamp(amount, 0, 1);
    hinge.position.set(-outer*pin,0,face);
    hinge.rotation.y = outer * opening * sweep;
    leaf.position.x = outer * pin;
    pull(contact === 'in' ? localGrip() : pad.set(0,1.05,-.08), contact === 'in');
    push(contact === 'out' ? localGrip() : pad.set(-outer*.15,h.eye-.30,.07), contact === 'out');
  }
  function show(b, elapsed = 0, caught = false, light = 'right') {
    const phase = b?.hidden !== h.i ? 'free' : caught ? 'caught' : b.phase;
    if (phase !== previous) { held = opening; previous = phase; }
    if (phase === 'free' || phase === 'hidden') outer = light === 'right' ? 1 : -1;
    if (phase === 'free') set(0);
    else if (caught) set(1);
    else if (phase === 'hidden') set(held * (1 - ease(elapsed/.34)));
    else set(held + (1-held) * ease(elapsed/.19));
  }
  function follow(c, p, panel) {
    point.fromArray(p).sub(root.position);
    outer = Math.sign(c.left2[0]) * (c.mode === 'out' ? -1 : 1) || outer;
    // The glove travels on the game's short crank, not the full radius
    // of the lid. Move the fittings on their mounts to match exactly.
    const rest = Math.atan2(face - (c.rest[2]-h.z), pin + outer*(c.rest[0]-h.x));
    const now = Math.atan2(face-point.z, pin + outer*point.x);
    set(c.open && c.d > 0 ? (now-rest)/sweep : 0, c.mode);
    if (c.mode === 'out') return;
    panel.position.set(leaf.position.x - outer*.181, 1.05, -.092)
      .applyQuaternion(hinge.quaternion).add(hinge.position).add(root.position);
    panel.rotation.set(0, hinge.rotation.y, 0);
    panel.scale.set(.174,.219,.012);
    panel.visible = true;
  }
  set(0);
  return { code: h.code, i: h.i, show, follow, crown: 2, fittedPush: true,
    get fittedEntry() { return !seal.visible; },
    block(locked) { seal.visible = locked; if (locked) set(0); },
    state: () => ({ opening, outside: outer, inside: -outer, sealed: seal.visible }) };
}
