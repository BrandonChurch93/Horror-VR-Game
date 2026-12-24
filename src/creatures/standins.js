import * as THREE from 'three';
import { BODY_DT } from '../core/time.js';
import { floorLit } from '../core/play.js';

// The three creature stand-ins for the grey-box night: true size, jointed boxes, moving between the rules' steps and never still
// (the Statue holds perfectly still while a light is on it, and stands as a statue until it wakes).
// Heights come from data/map.json (creatures[].tall). Local forward is -z.
const TAU = Math.PI * 2;

function part(w, h, d, color, glow = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.75, emissive: color, emissiveIntensity: glow }));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
// a limb that hangs from a joint: the joint is the group's origin, the box hangs below it
function limb(w, len, d, color, glow) {
  const g = new THREE.Group(), b = part(w, len, d, color, glow);
  b.position.y = -len / 2; g.add(b);
  return g;
}
function ball(rx, ry, rz, color, glow = 0) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshStandardMaterial({ color, roughness: 0.6, emissive: color, emissiveIntensity: glow }));
  m.scale.set(rx, ry, rz); m.castShadow = true;
  return m;
}

// several shapes as one: each is given in the frame of the whole figure, with the joint it hangs from and what its part is
// (four numbers for each corner)
function joined(shapes) {
  const count = shapes.reduce((n, s) => n + s.geo.attributes.position.count, 0);
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), uv = new Float32Array(count * 2), part = new Float32Array(count * 4);
  const bone = new Uint16Array(count * 4), weight = new Float32Array(count * 4), index = [];
  let at = 0;
  for (const s of shapes) {
    const g = s.geo, n = g.attributes.position.count;
    pos.set(g.attributes.position.array, at * 3); nor.set(g.attributes.normal.array, at * 3); uv.set(g.attributes.uv.array, at * 2);
    for (let k = 0; k < n; k++) { bone[(at + k) * 4] = s.joint; weight[(at + k) * 4] = 1; part.set(s.part, (at + k) * 4); }
    for (const i of g.index.array) index.push(at + i);
    at += n; g.dispose();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(bone, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4)); geo.setAttribute('part', new THREE.BufferAttribute(part, 4));
  geo.setIndex(index);
  return geo;
}

// 3.0 m and far too thin: dark suit, bronze egg head, long bronze hands that end at the knees.
// It is one mesh with one material (R137): its eight shapes are joined, each hanging from its joint (a bone), so it is one
// picture call an eye and one shadow call where it was eight of each. The suit and the bronze are two colours of the one
// material, told apart by four numbers each corner carries (`part`: what it gives off, how rough it is, 0 for cloth and 1
// for metal, 1 where a shadow falls on it and 0 where none does: the head took no shadow as a mesh of its own and takes none now).
// S: config/rules.json stage.statue: the suit's and the bronze's colour and the size of a hand (R135). The finger tips stay
// where they were: a longer hand takes its length from the sleeve. floor: the bronze takes the floor of light, the suit not.
function statue(H, S) {
  const root = new THREE.Group(), hip = H * 0.485, sh = H * 0.84, reach = H * 0.47 + 0.22, sleeve = reach - S.hand[1] + 0.02;   // reach: shoulder to finger tips
  const joints = [], joint = (name, x, y, z, parent) => { const j = new THREE.Bone(); j.name = name; j.position.set(x, y, z); parent.add(j); joints.push(j); return j; };
  // shapes: what hangs from which joint, for the mesh and for whoever measures the figure (tools/eyeclear.mjs, the VR check):
  // its name, its joint's name (`joint`) and the joint itself (`on`), a box's width, height and depth or a ball's three half
  // widths, and where its middle is from the joint. One shape to a joint (nine joints: the neck carries none). Each shape is a
  // closed skin of its own; the eight are not welded into one.
  const shapes = [], CLOTH = [0.05, 0.75, 0, 1], METAL = [0.18, 0.75, 1, 1], HEAD = [0.18, 0.6, 1, 0];
  const box = (name, j, w, h, d, y, part) => shapes.push({ name, on: j, box: [w, h, d], at: [0, y, 0], geo: new THREE.BoxGeometry(w, h, d).translate(0, y, 0), part });
  const body = joint('body', 0, hip, 0, root);                                              // leans and sways from the hips
  box('body', body, 0.36, sh - hip + 0.04, 0.2, (sh - hip) / 2, CLOTH);
  const neck = joint('neck', 0, sh - hip + 0.04, 0, body), head = joint('head', 0, H - sh - 0.24, 0, neck);
  shapes.push({ name: 'head', on: head, ball: [0.13, 0.2, 0.15], at: [0, 0, 0], geo: new THREE.SphereGeometry(1, 16, 12).scale(0.13, 0.2, 0.15), part: HEAD });
  const arms = [-1, 1].map((sx, k) => { const a = joint('arms ' + k, sx * 0.225, sh - hip - 0.03, 0, body); box('arms ' + k, a, 0.075, sleeve, 0.09, -sleeve / 2, CLOTH); box('hands ' + k, joint('hands ' + k, 0, 0, 0, a), S.hand[0], S.hand[1], S.hand[2], -reach + S.hand[1] / 2, METAL); return a; });   // a hand has a joint of its own, at the shoulder and never turned, so each joint carries one shape and gives it its name
  const legs = [-1, 1].map((sx, k) => { const l = joint('legs ' + k, sx * 0.085, hip, 0, root); box('legs ' + k, l, 0.11, hip, 0.13, -hip / 2, CLOTH); return l; });
  // as it stands at rest: every shape is moved from its joint's frame into the figure's, and the joints are bound as they stand
  root.updateMatrixWorld(true);
  for (const s of shapes) { s.geo.applyMatrix4(s.on.matrixWorld); s.joint = joints.indexOf(s.on); }
  const cloth = { value: new THREE.Color(S.suit) }, metal = { value: new THREE.Color(S.bronze) };
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.75, emissive: '#ffffff', emissiveIntensity: 1 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uStatueCloth = cloth; sh.uniforms.uStatueMetal = metal;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 part;\nvarying vec4 vPart;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = part;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uStatueCloth;\nuniform vec3 uStatueMetal;\nvarying vec4 vPart;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 statueOwn = mix( uStatueCloth, uStatueMetal, vPart.z );\ndiffuseColor.rgb *= statueOwn;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = vPart.y;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= statueOwn * vPart.x;');
    // a light's shadow falls on a corner only where its fourth number says so (three's own lines, with that one word widened)
    const lights = '#include <lights_fragment_begin>', word = '&& receiveShadow )', chunk = THREE.ShaderChunk.lights_fragment_begin;
    if (!sh.fragmentShader.includes(lights) || !chunk.includes(word)) throw new Error('the Statue\'s shadows do not fit this version of three: missing "' + lights + '" or "' + word + '"');
    sh.fragmentShader = sh.fragmentShader.replace(lights, chunk.replaceAll(word, '&& receiveShadow && vPart.w > 0.5 )'));
  };
  mat.customProgramCacheKey = () => 'the Statue stand-in';
  // R135: the floor of light the walls take on the Play settings (src/core/play.js floorLit) reaches the bronze and not the suit:
  // the line floorLit writes is kept as it is and counted by the corner's third number (0 on cloth)
  if (S.floor) {
    floorLit(mat);
    const withFloor = mat.onBeforeCompile, line = 'irradiance += uPlayFloor';
    mat.onBeforeCompile = (sh, renderer) => {
      withFloor(sh, renderer);
      if (!sh.fragmentShader.includes(line)) throw new Error('the Statue\'s floor of light does not fit src/core/play.js: missing "' + line + '"');
      sh.fragmentShader = sh.fragmentShader.replace(line, 'irradiance += vPart.z * uPlayFloor');
    };
  }
  const mesh = new THREE.SkinnedMesh(joined(shapes), mat); mesh.name = 'the Statue, one mesh'; mesh.castShadow = true; mesh.receiveShadow = true;
  root.add(mesh); mesh.bind(new THREE.Skeleton(joints));
  // what it is tested against before it is drawn: a ball round the hips that holds it in every pose (three would measure it once, as it stands at rest)
  mesh.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, hip, 0), H); mesh.boundingSphere = mesh.geometry.boundingSphere.clone();
  // cloth, metal: what a camera's picture draws lighter (see onCamera below); each holds the colour the material draws that part in
  return { root, body, neck, head, arms, legs, cloth: [{ color: cloth.value }], metal: [{ color: metal.value }], shapes: shapes.map(({ name, on, box, ball, at }) => ({ name, joint: on.name, on, box, ball, at })), mat, stride: 1.5 };
}

// R447: the Lamplighter's mouth. Its head hangs from the end of the neck with its face along the neck's last link (+y of that
// link, n3) and its chin down (-z of it). At a catch the head ends level with the player's eyes and so near that only the
// middle of the face is in the picture, so the mouth is in the middle of the face, not under it. The lower jaw is a lip on a
// hinge inside the front of the head (`jaw`), its tip proud of the face: with no turn the mouth hangs a little open (M47-A;
// rest: how far the lip's tip is tilted up, radians), and at a catch the lip swings down by scream, works to and fro by works
// and the mouth widens by wide of its width (C6). The dark of the mouth is a thin skin on the face, hung from a joint under
// the skin (`maw`) and drawn down to the lip as the lip is now (gape): the head is above it and beside it, the lip is its
// lower edge. dark: the dark's length as it is made; to: how far along the lip from its hinge the dark ends (m).
// Both joints are inside the head, so a part made smaller about its joint to stay clear of the eyes (R162) goes into the head.
const JAW = { rest: 0.14, scream: 0.31, works: 0.04, wide: 0.15, dark: 0.1, to: 0.073 }, ACROSS = new THREE.Vector3(1, 0, 0), jawAt = new THREE.Vector3();
function gape(r, wide = 0) {
  const dark = r.maw.children[0], lip = r.jaw.children[0];
  r.jaw.updateMatrix();
  jawAt.set(0, JAW.to, 0).applyAxisAngle(ACROSS, JAW.rest).applyMatrix4(r.jaw.matrix).sub(r.maw.position);   // a place on the top of the lip as it is now, from the maw's joint
  const long = Math.max(0.004, jawAt.length());
  r.maw.rotation.x = Math.atan2(jawAt.z, jawAt.y);
  dark.scale.set(1 + wide, long / JAW.dark, 1); dark.position.y = long / 2; lip.scale.x = 1 + wide;
}
// 1.7 m, pale and hunched; the neck leads, the bulb sways in front
function lamplighter(H, lampR, L) {
  const root = new THREE.Group(), pale = '#c9c6c0', hip = H * 0.5;
  const body = new THREE.Group(); body.position.y = hip; root.add(body);
  const torso = part(0.36, H * 0.3, 0.24, pale, 0.07); torso.position.set(0, H * 0.13, -0.06); torso.rotation.x = -0.35; body.add(torso);
  // the neck: three links arching up and forward
  const n1 = new THREE.Group(); n1.position.set(0, H * 0.27, -0.14); body.add(n1);
  const s1 = part(0.13, 0.3, 0.13, pale, 0.07); s1.position.y = 0.15; n1.add(s1);
  const n2 = new THREE.Group(); n2.position.y = 0.3; n1.add(n2);
  const s2 = part(0.12, 0.3, 0.12, pale, 0.07); s2.position.y = 0.15; n2.add(s2);
  const n3 = new THREE.Group(); n3.position.y = 0.3; n2.add(n3);
  const head = ball(0.1, 0.11, 0.13, pale, 0.1); head.position.set(0, 0.06, -0.08); n3.add(head);
  const jaw = new THREE.Group(); jaw.position.set(0, 0.1, -0.075); n3.add(jaw);                     // the mouth hangs open (R447, above)
  const lip = part(0.055, 0.08, 0.01, '#8f8a86', 0.05); lip.name = 'lower jaw'; lip.rotation.x = JAW.rest; lip.position.set(0, 0.04, -0.005).applyAxisAngle(ACROSS, JAW.rest); jaw.add(lip);
  const maw = new THREE.Group(); maw.position.set(0, 0.1687, -0.044); n3.add(maw);
  const dark = part(0.04, JAW.dark, 0.012, '#2a0b0d', 0); dark.name = 'mouth'; dark.position.z = -0.006; maw.add(dark);
  gape({ jaw, maw });
  // lean: the joint the stalk swings on hangs from this one, which a catch turns to hold the lamp back from the player's face (R162)
  const lean = new THREE.Group(); lean.position.set(0, 0.15, -0.1); n3.add(lean);
  const stalk = new THREE.Group(); lean.add(stalk);
  const rod = part(0.025, 0.3, 0.025, pale, 0.07); rod.position.set(0, 0.1, -0.1); rod.rotation.x = -0.9; stalk.add(rod);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffb54a' })); bulb.position.set(0, 0.13, -0.27); stalk.add(bulb);
  // its lamp is hooded: it lights what is in front of it and not the body that carries it (a creature is seen, it does not shine)
  const glow = new THREE.SpotLight('#ffb54a', L.candela, lampR * 2, L.hood, L.soft, 2); glow.position.copy(bulb.position); stalk.add(glow);
  glow.target.position.set(0, 0, -L.ahead); root.add(glow.target);          // aimed at the floor ahead of its feet, wherever the neck swings
  const arms = [-1, 1].map((sx) => { const a = limb(0.06, H * 0.42, 0.06, pale, 0.07); a.position.set(sx * 0.22, H * 0.24, -0.1); body.add(a); return a; });
  const legs = [-1, 1].map((sx) => { const l = limb(0.1, hip, 0.11, pale, 0.07); l.position.set(sx * 0.1, hip, 0); root.add(l); return l; });
  return { root, body, neck: n1, n2, n3, head, jaw, maw, lean, stalk, arms, legs, glow, stride: 0.95 };
}
// 1.0 m to the tips of the ears, on all fours, no eyes
function listener(H) {
  const root = new THREE.Group(), pale = '#c9c6c0', back = H * 0.56;
  const body = new THREE.Group(); body.position.y = back; root.add(body);
  const trunk = part(0.44, 0.24, 0.95, pale, 0.07); body.add(trunk);
  const neck = new THREE.Group(); neck.position.set(0, 0.04, -0.5); body.add(neck);
  const head = ball(0.16, 0.14, 0.19, pale, 0.1); head.position.set(0, 0.06, -0.14); neck.add(head);
  const jaw = new THREE.Group(); jaw.position.set(0, 0, -0.14); neck.add(jaw);                     // shut until it has you
  const mouth = part(0.2, 0.05, 0.2, '#3a1012', 0.25); mouth.position.set(0, -0.04, -0.1); jaw.add(mouth);
  const ears = [-1, 1].map((sx) => { const e = new THREE.Group(); e.position.set(sx * 0.13, 0.14, -0.1); const flap = part(0.05, H * 0.3, 0.16, '#d9a7a7', 0.1); flap.position.y = H * 0.15; e.add(flap); e.rotation.z = -sx * 0.35; neck.add(e); return e; });
  const legs = [[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]].map(([sx, z]) => { const l = limb(0.07, back, 0.07, pale, 0.07); l.position.set(sx * 0.24, 0, z); l.rotation.z = sx * 0.18; body.add(l); return l; });
  return { root, body, neck, head, jaw, ears, legs, stride: 0.7 };
}

const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
const turnTo = (from, to, most) => { let d = (to - from) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return from + Math.max(-most, Math.min(most, d)); };

// map: data/map.json; rules: config/rules.json
export function buildCreatures(map, rules) {
  const group = new THREE.Group(); group.name = 'night creatures';
  const tall = Object.fromEntries(map.creatures.map((c) => [c.id, c.tall]));
  const rigs = [statue(tall.statue, rules.stage.statue), lamplighter(tall.lamplighter ?? tall.lamp, rules.lamp.lampR, rules.stage.lantern), listener(tall.listener)];
  // the Statue stands on its plinth until it wakes: the height of whatever it was set on
  const wake = map.creatures.find((c) => c.id === 'statue').wake;
  const plinth = map.furn.filter((f) => f.shape === 'rect' && wake.x >= f.x0 && wake.x <= f.x1 && wake.y >= f.y0 && wake.y <= f.y1).reduce((h, f) => Math.max(h, f.h), 0);
  const roof = map.furn.find(f => f.id === 'tomb_roof' && f.roof && f.shape === 'rect');
  // how each one faces before it has taken a step: on its plinth the Statue faces into the court (R95), from the moment it is
  // built or set back, so that a picture taken before the game's first body step has it facing as every later one does
  const faces0 = (i) => (i === 0 ? yawTo(...rules.stage.plinthFaces) : 0);
  const st = rigs.map((_, i) => ({ yaw: faces0(i), phase: 0, t: 0, moving: 0, ear: 0, fold: 0, has: false }));
  rigs.forEach((r, i) => { r.root.name = ['statue', 'lamp', 'listener'][i]; group.add(r.root); });
  // R87: the two pale ones take the floor of light the walls take on the Play settings (src/core/play.js; black on Film, where it
  // adds nothing): in a dark room a pale body then stands out from a darker wall by being pale, not by shining. Not the
  // Lamplighter's bulb, which is drawn as it is. Of the Statue the bronze takes it, the head and the hands (R135), and the suit
  // does not: it stays a dark figure, and where nothing is lit behind it the bronze is what is seen of it (see statue above).
  for (const r of [rigs[1], rigs[2]]) r.root.traverse((o) => { if (o.material?.isMeshStandardMaterial) floorLit(o.material); });
  // the flashlight's spill at a catch: what a flashlight held this close throws wide of its beam (stage.catch.spill). It is here from
  // the start, dark, so that the picture's shaders are the same before a catch and in it; it burns only while a creature is in the face.
  const spill = new THREE.PointLight(rules.stage.catch.spill.color, 0, rules.stage.catch.spill.reach, rules.stage.catch.spill.fall); spill.name = 'flashlight spill at a catch'; spill.position.set(0, -50, 0); group.add(spill);
  // What a part gives off by itself is written above as its share; config/rules.json stage.glow scales it for each creature
  // (kit/REQUESTS.md R16: a creature is seen, it does not shine). Read again for every picture, so the tuning panel can change it.
  const shares = rigs.map((r) => { const l = []; r.root.traverse((o) => { if (o.material?.emissiveIntensity > 0) l.push([o.material, o.material.emissiveIntensity]); }); return l; });
  const glow = () => rigs.forEach((r, i) => { const k = rules.stage.glow[r.root.name]; for (const [m, share] of shares[i]) m.emissiveIntensity = share * k; });

  // R586 (lead 1061, a trial; the stand-in's own pose, no number of the kit): the Statue as it closes on the player in the dark.
  // It ran on leant forward, and inside a metre its head went over the player's own: from the eyes it was nearly straight
  // overhead, and what they saw of it was its coat. Now, while it chases or hunts and the line from the eyes up to the middle
  // of its head would be steeper than REAR.look (rad), it rears: it leans back from the hips by the least that brings that
  // line down to REAR.look, and never further back than REAR.most (rad), so its feet come on as they did and its head stays
  // where the eyes can find it. Each sleeve is turned forward by as much as the hips lean back, so it points where it pointed.
  // It is told from where the figure is at this body step and where the eyes are (eye: [x, y, z], from whoever steps the
  // creatures), not from the rules' range; with no eye given, or anything but three numbers, or the eyes not ahead of it,
  // nothing is changed. Not while a light is on it (it holds still: step() never comes here), not on patrol, at a search or
  // at a hiding spot's door, and not in a catch (the lunge sets the hips, the neck and the sleeves itself). Nothing is kept:
  // the lean is worked out again at every step, after the lean the figure had without it (r.body.rotation.x as step() set it).
  const REAR = { look: 1.13, most: 0.45 };
  function rear(r, s, c, eye) {
    if (!Array.isArray(eye) || eye.length !== 3 || !eye.every(Number.isFinite)) return;
    const ex = eye[0] - c.x, ez = eye[2] - c.z, fore = -ex * Math.sin(s.yaw) - ez * Math.cos(s.yaw), side = ex * Math.cos(s.yaw) - ez * Math.sin(s.yaw);   // the eyes from its feet: ahead of it, and to its side
    const hip = r.body.position.y, torso = r.neck.position.y, crown = r.head.position.y, nod = r.neck.rotation.x, now = r.body.rotation.x;
    // how steeply the eyes look up at the middle of its head with the hips turned a (rad, back is positive)
    const steep = (a) => Math.atan2(hip + torso * Math.cos(a) + crown * Math.cos(a + nod) - eye[1], Math.hypot(fore + torso * Math.sin(a) + crown * Math.sin(a + nod), side));
    if (!(fore > 0) || steep(now) <= REAR.look) return;
    let lo = now, hi = Math.max(now, REAR.most);
    if (steep(hi) > REAR.look) { if (steep(hi) >= steep(now)) return; }             // as far back as it goes, where that is still too steep
    else for (let n = 0; n < 20; n++) { const mid = (lo + hi) / 2; if (steep(mid) > REAR.look) lo = mid; else hi = mid; }
    r.body.rotation.x = hi; for (const arm of r.arms) arm.rotation.x -= hi - now;
  }
  // R665: the bronze head leads the feet under the low stone in Antiquities. Follow a point
  // between the upright and folded crown, not a room flag: it leads on entry and clears first
  // on the way out. A rounded margin covers the head's arc, sway and a step of interpolation.
  // No dependence on travel direction, elapsed frames or whether the player is looking.
  function stoop(r, s, c, sway, eye) {
    if (!roof || roof.h >= tall.statue) return 0;
    const x = c.x - 0.72 * Math.sin(s.yaw), z = c.z - 0.72 * Math.cos(s.yaw);
    const d = Math.hypot(Math.max(0, roof.x0 - x, x - roof.x1), Math.max(0, roof.y0 - z, z - roof.y1));
    if (d >= 2.1) return 0;
    const a = Math.min(1, (2.1 - d) / 1.48), fold = a * a * (3 - 2 * a);
    const mix = (x, y) => x + (y - x) * fold;
    // Hinge at the hips. Lift the face against the bend; let the sleeves pendulum
    // ahead of the shoulders rather than trail behind the torso as it tips.
    // In the last metre don't put a shoulder through the player's eyes. Draw
    // the chest back and tuck the chin down instead, still below the stone.
    const far = Array.isArray(eye) && eye.length === 3 && eye.every(Number.isFinite)
      ? Math.hypot(eye[0] - c.x, eye[2] - c.z) : Infinity;
    const t = Math.max(0, Math.min(1, 1.4 - far)), close = t * t * (3 - 2 * t);
    const pitch = -1.07 + 0.52 * close + 0.018 * sway;
    r.body.rotation.x = mix(r.body.rotation.x, pitch);
    r.neck.rotation.x = mix(r.neck.rotation.x, 0.68 - 1.86 * close - 0.035 * sway);
    r.arms[0].rotation.x = mix(r.arms[0].rotation.x, 0.38 - pitch - 0.19 * sway);
    r.arms[1].rotation.x = mix(r.arms[1].rotation.x, 0.38 - pitch + 0.19 * sway);
    return fold;
  }
  // The last free pose belongs to this catch, not to the most recently drawn picture.
  // Capture on the body step even if the next few display frames are skipped.
  function contactPose() {
    const r = rigs[0], s = st[0];
    if (!s.fold) return null;
    return { yaw: s.yaw, body: r.body.rotation.clone(), neck: r.neck.rotation.clone(),
      arms: r.arms.map(a => a.quaternion.clone()), legs: r.legs.map(l => l.rotation.x) };
  }
  // R625B (lead 1094, a trial; the stand-in's own pose, no number of the kit): the Lamplighter as it closes on a player who
  // stands, and as its lunge starts. Its head rides low and far out ahead of its feet, and in the last strides of a chase it
  // went under the player's eyes: they looked level and its face was below the picture, and it stayed there through the
  // first steps of the catch. Now, wherever the line from the eyes down to the middle of its head would be steeper than
  // CRANE.look (rad), its neck lifts: the first link turns back by the least that brings that line up to CRANE.look, and
  // never further than CRANE.most (rad), so the head comes up and back, away from the eyes, and its feet and hips are where
  // they were. The last link turns forward by as much as the first turns back, so the face, the lip and the lamp point where
  // they pointed and the lamp does not swing up at the player. It is told from where the figure stands and where the eyes
  // are and from nothing else, and it is asked in two places by the same rule, so that one runs into the other:
  //   as it closes   in step(), while it chases or hunts, with the eyes whoever steps the creatures gives (R586's), and only
  //                  when they are ahead of it; not on patrol, at a search or at a hiding spot's door;
  //   as it lunges   in lunge(), on the neck the lunge sets, from where it stood when it caught: the lift it would have there
  //                  is all there at the start and is let go, eased, through the turn to the face (stage.catch.turn, t the
  //                  seconds into the catch), so from the end of the turn on every joint is as the lunge always had it and
  //                  the head goes to the same place in the same time.
  // Eyes that do not look down at it that steeply (a player who crouches, a catch from further off) change nothing in either
  // place. Nothing is kept: the lift is worked out again at every step and every picture.
  // craned(r, fore, side, high): the eyes are fore ahead of its feet, side to its side and high above the floor (m); it leaves
  // the neck lifted and gives the lift (rad).
  const CRANE = { look: 0.2, most: 0.75 }, craneAt = new THREE.Vector3();
  function craned(r, fore, side, high) {
    const nod = r.neck.rotation.x, tip = r.n3.rotation.x;
    r.body.updateMatrix(); r.n2.updateMatrix();
    // how steeply the eyes look down at the middle of its head with the neck lifted a (rad); it leaves the neck so lifted
    const steep = (a) => {
      r.neck.rotation.x = nod + a; r.n3.rotation.x = tip - a; r.neck.updateMatrix(); r.n3.updateMatrix();
      craneAt.copy(r.head.position).applyMatrix4(r.n3.matrix).applyMatrix4(r.n2.matrix).applyMatrix4(r.neck.matrix).applyMatrix4(r.body.matrix);   // the middle of its head from its feet
      return Math.atan2(high - craneAt.y, Math.hypot(fore + craneAt.z, side - craneAt.x));
    };
    const low = steep(0);
    if (low <= CRANE.look) return 0;
    let lo = 0, hi = CRANE.most;
    if (steep(hi) > CRANE.look) { if (steep(hi) >= low) hi = 0; }                    // as far as it lifts, where that is still too steep
    else for (let n = 0; n < 20; n++) { const mid = (lo + hi) / 2; if (steep(mid) > CRANE.look) lo = mid; else hi = mid; }
    steep(hi);
    return hi;
  }
  function crane(r, s, c, eye) {
    if (!Array.isArray(eye) || eye.length !== 3 || !eye.every(Number.isFinite)) return;
    const ex = eye[0] - c.x, ez = eye[2] - c.z, fore = -ex * Math.sin(s.yaw) - ez * Math.cos(s.yaw), side = ex * Math.cos(s.yaw) - ez * Math.sin(s.yaw);   // the eyes from its feet: ahead of it, and to its side
    if (fore > 0) craned(r, fore, side, eye[1]);
  }
  // One body step. `at` is the three creatures as the night gives them: { awake, mode, lit, x, z, vx, vz }; hear: where the Listener's ears turn (x, z) or null.
  function step(at, hear, eye = null) {
    at.forEach((c, i) => {
      const r = rigs[i], s = st[i], speed = Math.hypot(c.vx, c.vz);
      if (!s.has) { s.has = true; s.yaw = faces0(i); }                // read again at the first step, so the tuning panel's number holds
      if (i === 0 && (c.lit || !c.awake)) return;                         // the Statue under a light, or not yet awake: nothing moves
      s.t += BODY_DT;
      s.moving += ((speed > 0.05 ? 1 : 0) - s.moving) * 0.15;
      if (speed > 0.05) { s.yaw = turnTo(s.yaw, yawTo(c.vx, c.vz), 6 * BODY_DT); s.phase += (speed * BODY_DT / r.stride) * TAU; }
      const w = Math.sin(s.phase), w2 = Math.sin(s.phase * 2), m = s.moving, idle = 1 - m, t = s.t;
      const hunting = c.mode === 'chase' || c.mode === 'hunt' || c.mode === 'open' ? 1 : 0;
      if (i === 0) {
        r.legs[0].rotation.x = w * 0.55 * m; r.legs[1].rotation.x = -w * 0.55 * m;
        r.arms[0].rotation.x = -w * 0.3 * m + Math.sin(t * 0.9) * 0.05 * idle - hunting * 0.9 * m; r.arms[1].rotation.x = w * 0.3 * m + Math.sin(t * 0.9 + 1.3) * 0.05 * idle - hunting * 0.9 * m;
        r.body.rotation.x = -0.08 * m - hunting * 0.12 + Math.sin(t * 0.7) * 0.025 * idle; r.body.rotation.z = Math.sin(t * 0.45) * 0.03 * idle + w * 0.03 * m;
        r.neck.rotation.y = Math.sin(t * 0.6) * 0.5 * idle; r.neck.rotation.z = Math.sin(t * 0.37 + 0.6) * 0.16 * idle + 0.1 * hunting; r.neck.rotation.x = 0.1 + w2 * 0.03 * m;
        if (eye && (c.mode === 'chase' || c.mode === 'hunt')) rear(r, s, c, eye);                 // R586: it rears as it closes
        s.fold = stoop(r, s, c, w * m, eye);
      } else if (i === 1) {
        r.legs[0].rotation.x = w * 0.6 * m; r.legs[1].rotation.x = -w * 0.6 * m;
        r.arms[0].rotation.x = -w * 0.4 * m - 0.2 + Math.sin(t * 1.3) * 0.08; r.arms[1].rotation.x = w * 0.4 * m - 0.2 + Math.sin(t * 1.3 + 2) * 0.08;
        r.body.rotation.x = -0.12 - 0.1 * hunting + Math.sin(t * 1.1) * 0.03; r.body.position.y = r.legs[0].position.y + Math.abs(w) * 0.03 * m + Math.sin(t * 1.6) * 0.012;
        // the neck leads: it reaches forward and weaves, more when it hunts
        r.neck.rotation.x = -0.5 - 0.25 * hunting + Math.sin(t * 0.9) * 0.1; r.neck.rotation.y = Math.sin(t * 0.55) * (0.45 - 0.2 * hunting);
        r.n2.rotation.x = -0.55 + Math.sin(t * 0.9 + 0.8) * 0.12; r.n2.rotation.y = Math.sin(t * 0.55 + 0.7) * 0.3;
        r.n3.rotation.x = -0.35 + Math.sin(t * 1.4) * 0.12; r.stalk.rotation.x = Math.sin(t * 2.1) * 0.25 + w2 * 0.1 * m; r.stalk.rotation.z = Math.sin(t * 1.7) * 0.2;
        r.glow.intensity = rules.stage.lantern.candela * (1 + Math.sin(t * 5.3) * 0.11 + Math.sin(t * 13.1) * 0.055);
        r.jaw.rotation.x = 0; r.jaw.scale.setScalar(1); r.maw.scale.setScalar(1); gape(r);          // the mouth hangs open, no more (R447): a catch's scream is the lunge's alone
        if (eye && (c.mode === 'chase' || c.mode === 'hunt')) crane(r, s, c, eye);                // R625B: its neck lifts as it closes
      } else {
        const a = 0.7 * m;
        r.legs[0].rotation.x = w * a; r.legs[3].rotation.x = w * a; r.legs[1].rotation.x = -w * a; r.legs[2].rotation.x = -w * a;
        r.body.position.y = r.legs[0].children[0].geometry.parameters.height + Math.abs(w2) * 0.025 * m + Math.sin(t * 2.2) * 0.012 - (c.mode === 'search' ? 0.06 : 0);
        r.body.rotation.z = w * 0.05 * m + Math.sin(t * 0.8) * 0.03 * idle; r.body.rotation.x = Math.sin(t * 1.1) * 0.03;
        // the ears turn to a sound before the body does; with nothing to hear they sweep
        let want = Math.sin(t * 0.8) * 0.9;
        if (hear) { let d = yawTo(hear[0] - c.x, hear[1] - c.z) - s.yaw; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI; want = Math.max(-1.4, Math.min(1.4, d)); }
        s.ear += (want - s.ear) * 0.2;
        r.neck.rotation.y = s.ear * 0.6 + Math.sin(t * 1.9) * 0.06; r.neck.rotation.x = Math.sin(t * 1.3) * 0.1 - 0.1 * hunting;
        r.ears[0].rotation.y = s.ear * 0.5 + Math.sin(t * 3.1) * 0.15; r.ears[1].rotation.y = s.ear * 0.5 + Math.sin(t * 2.7 + 1) * 0.15;
        r.ears[0].rotation.x = Math.sin(t * 4.3) * 0.08; r.ears[1].rotation.x = Math.sin(t * 3.9 + 0.5) * 0.08;
      }
    });
  }
  // A camera's picture (kit/REQUESTS.md R72, R95). The Statue's suit is near black, and in a dark room a camera's picture showed
  // the bronze head and hands and no body. A security camera sees by infrared, in which dark cloth is pale and nothing has a
  // colour: while a camera's picture is drawn (on true) the suit is the grey of config/rules.json stage.feed.cloth and the head
  // and hands the grey of stage.feed.metal (0 leaves either as the eyes have it), and after it (on false) their own again.
  // tint: the colour of the light the cameras see by (src/game/tablet.js). A grey gives back the light's own colour, which is a
  // pale green, and the figure came out green (R95): so each grey is divided by the tint, colour by colour, and as bright as it
  // was. It is still lit only by the camera's plain light: it gives off nothing, and the eyes' own view, the capture frames and
  // the rules never have it. Any creature's model can carry it: its dark cloth goes in `cloth`, its metal in `metal`.
  const feedParts = rigs.flatMap((r) => [...(r.cloth ?? []).map((m) => [m, 'cloth']), ...(r.metal ?? []).map((m) => [m, 'metal'])]), own = feedParts.map(([m]) => m.color.clone());
  function onCamera(on, tint = null) {
    const lum = tint ? 0.2126 * tint.r + 0.7152 * tint.g + 0.0722 * tint.b : 1;
    feedParts.forEach(([m, key], i) => {
      const k = on ? rules.stage.feed[key] ?? 0 : 0;
      if (k > 0) { if (tint) m.color.setRGB(k * lum / Math.max(tint.r, 1e-3), k * lum / Math.max(tint.g, 1e-3), k * lum / Math.max(tint.b, 1e-3)); else m.color.setScalar(k); }
      else m.color.copy(own[i]);
    });
  }
  // for tests only (R111; ruled Dec 14, 4:28 AM MT): how creature i is drawn now (its turn, its time, where every joint is), kept so
  // that a test which stands it somewhere can put it back as the night had it. Gives the function that puts it back.
  const keep = (i) => {
    const s = { ...st[i] }, parts = [];
    rigs[i].root.traverse((o) => parts.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]));
    return () => { Object.assign(st[i], s); for (const [o, at, turn, size] of parts) { o.position.copy(at); o.quaternion.copy(turn); o.scale.copy(size); } };
  };
  // for tests only (R111): turns creature i to face along dx, dz, where it stands
  const face = (i, dx, dz) => { if (Math.hypot(dx, dz) > 1e-6) { st[i].yaw = yawTo(dx, dz); st[i].has = true; } };
  const out = new Set();                                  // for tests only: creatures left out of the picture (leaveOut)
  const leaveOut = (i, off) => { if (off) out.add(i); else out.delete(i); return true; };
  // puts each one where it is for this picture
  function place(at) {
    glow();
    at.forEach((c, i) => {
      const r = rigs[i], s = st[i];
      r.root.visible = (c.awake || i === 0) && !out.has(i);                 // the other two wait in their crates until they wake
      r.root.position.set(c.x, i === 0 ? plinth * (c.awake ? c.up ?? 0 : 1) : 0, c.z);       // up: how much of the step down from the plinth is still to come
      r.root.rotation.set(0, s.yaw, 0);
    });
  }
  // the catch: creature i comes to the face. eye: [x, y, z] of the player's eyes; k: 0 to 1 through the lunge; t: seconds, for the shake.
  // It ends at the player's head (R79): the middle of its head stage.catch.reach from the eyes, drawn stage.catch.loom times its size
  // (a stand-in's box of a body is thin; the real creatures bring their own catch), and it does not hold still there: its head weaves
  // stage.catch.weave to either side, the Lamplighter's turns on its neck, the Listener's jaw works.
  // beam: is the flashlight on (the Statue's gutters): its spill lights what the beam's narrow cone passes by, this close.
  // weave: how far the head sways (m); the game gives stage.catch.weave, and stage.catch.weaveHeadset in a headset.
  // lead: 0 to 1 through the time before the lunge starts (the first half of the turn), in which a body that stands too near backs off
  // (the Statue's is not read: see below).
  function lunge(i, from, eye, yawToPlayer, k, t, beam = true, weave = rules.stage.catch.weave, lead = 1, pose = null) {
    const C = rules.stage.catch, r = rigs[i], e = k * k * (3 - 2 * k);
    spill.position.set(eye[0], eye[1], eye[2]); spill.distance = C.spill.reach; spill.decay = C.spill.fall; spill.intensity = beam ? C.spill.candela : 0;      // at the eyes, on while the flashlight is
    const dx = eye[0] - from[0], dz = eye[2] - from[1], d = Math.hypot(dx, dz) || 1;     // from: [x, z] on the map
    r.root.visible = true;
    r.root.rotation.set(0, yawToPlayer, 0);
    r.root.scale.setScalar(1 + ((C.loom?.[i] ?? 1) - 1) * e);
    st[i].yaw = yawToPlayer;
    if (i === 0) { r.body.rotation.set(-0.5 * e, 0, 0); r.neck.rotation.set(-0.3 * e, 0, Math.sin(t * 40) * 0.06 * e); }   // it bends down to you (its arms: reachOut, once it is placed)
    if (i === 0 && pose) {
      // No pop upright at the first flash. As it advances between flashes it can
      // unfold into the ordinary reach: its head is already dropping to eye height.
      const turn = yawToPlayer - pose.yaw;
      r.root.rotation.y = pose.yaw + Math.atan2(Math.sin(turn), Math.cos(turn)) * e;
      r.body.rotation.set(pose.body.x * (1 - e) - 0.5 * e, 0, pose.body.z * (1 - e));
      r.neck.rotation.set(pose.neck.x * (1 - e) - 0.3 * e, pose.neck.y * (1 - e), pose.neck.z * (1 - e) + Math.sin(t * 40) * 0.06 * e);
      r.legs.forEach((l, j) => { l.rotation.x = pose.legs[j] * (1 - e); });
    }
    if (i === 1) { r.neck.rotation.set(-0.9, 0, 0); r.n2.rotation.set(-0.3, 0, Math.sin(t * 40) * 0.08 * e); r.n3.rotation.set(-0.1, Math.sin(t * 6.1) * 0.3 * e, 0); r.lean.rotation.x = (C.lampBack ?? 0) * e; r.jaw.rotation.x = -(JAW.scream + Math.sin(t * 13) * JAW.works) * e; }                     // the head turns from side to side on its neck
    if (i === 1 && eye.every(Number.isFinite) && t < C.turn) { const nod = r.neck.rotation.x, tip = r.n3.rotation.x, g = Math.max(0, t / C.turn), up = craned(r, d, 0, eye[1]) * (1 - g * g * (3 - 2 * g)); r.neck.rotation.x = nod + up; r.n3.rotation.x = tip - up; }   // R625B: the lunge starts with the neck as lifted as it came, and lets it go
    if (i === 2) { r.neck.rotation.set(0.5 * e, 0, Math.sin(t * 40) * 0.08 * e); r.body.rotation.set(0.5 * e, 0, 0); r.jaw.rotation.x = (-0.9 + 0.25 * Math.sin(t * 13)) * e; }               // it rears, the mouth opens and works
    // the head ends at the eyes, whatever the pose: measure where the head is, then move the whole creature.
    // The head goes in a straight line from where it is at its true size to its end place (R126): the creature grows as it
    // comes, and a head carried on a neck that grows swings out ahead of the body, past the player's own head and back, when
    // only the body's place is moved. So the head is measured twice, at its true size and at the size it is drawn at now.
    // A catch can come from very near (the rules catch inside a metre), and a head that reaches out ahead of its body (the
    // Lamplighter's) then stands at the player's eyes or behind them before the lunge starts: a line from there to its end place
    // would pass through the eyes. So before it lunges the body backs off, straight away from the player, until its head at its
    // true size is no nearer along that line than where it ends (stage.catch.reach); lead: 0 to 1 through that backing off.
    if (i === 0) lead = Math.min(1, e * 4);       // the Statue moves only in the dark (kit/13 item 5): its backing off goes with its lunge, which does
    const grown = r.root.scale.x;
    r.root.position.set(from[0], 0, from[1]);
    r.root.scale.setScalar(1); r.root.updateWorldMatrix(true, true); r.head.getWorldPosition(headTrue);
    const short = (eye[0] - headTrue.x) * (dx / d) + (eye[2] - headTrue.z) * (dz / d), room = Math.max(0, C.reach - short), stood = from, hx0 = headTrue.x, hz0 = headTrue.z;
    const face = C.reach, w = (weave ?? 0) * e, sx = Math.sin(t * 7.3) * w, sy = Math.sin(t * 9.7) * w * 0.6;   // the weave: across the view, and up and down
    const tx = eye[0] - (dx / d) * face - (dz / d) * sx, ty = eye[1] + sy, tz = eye[2] - (dz / d) * face + (dx / d) * sx;   // where the middle of the head ends
    // the whole creature, put where it is this far through its backing off (lead, 0 to 1)
    const put = (lead) => {
      const back = room * lead * lead * (3 - 2 * lead);
      from = [stood[0] - (dx / d) * back, stood[1] - (dz / d) * back]; headTrue.x = hx0 - (dx / d) * back; headTrue.z = hz0 - (dz / d) * back;
      r.root.position.set(from[0], 0, from[1]);
      r.root.scale.setScalar(grown); r.root.updateWorldMatrix(true, true); r.head.getWorldPosition(headAt);
      const hx = headTrue.x + (tx - headTrue.x) * e - headAt.x, hy = headTrue.y + (ty - headTrue.y) * e - headAt.y, hz = headTrue.z + (tz - headTrue.z) * e - headAt.z;
      r.root.position.set(from[0] + hx + Math.sin(t * 71) * 0.012 * e, hy + Math.sin(t * 53) * 0.012 * e, from[1] + hz);
    };
    put(lead);
    // R475: the Lamplighter's head reaches out ahead of its body at eye height for a player who is low (crouched), and while
    // the body backs off the head is drawn back through the place of the eyes, or stands in it. So its backing off is never
    // behind the least that takes its body, neck and head past the eyes and stage.catch.clear from the middle of them (the
    // lamp, the lip and the dark of the mouth are kept clear by their own joints, below): the body is put that far back at
    // once, waits there for the ordinary backing off to come up with it, and goes on with it. Where the ordinary backing off
    // never comes that near (a player who stands), nothing is changed. Worked out from this picture and from nothing else.
    if (i === 1 && lead < 1) {
      const N = 24, at = (n) => lead + (1 - lead) * n / N, near = (L) => { put(L); r.root.updateWorldMatrix(true, true); eyeAt.set(eye[0], eye[1], eye[2]); let best = Infinity; for (const m of hard(r)) best = Math.min(best, nearest(m)); return best < C.clear; };
      let n = N; while (n >= 0 && !near(at(n))) n--;                     // the last place of the backing off that is too near
      if (n < 0 || n === N) put(lead);
      else { let lo = at(n), hi = at(n + 1); for (let k = 0; k < 12; k++) { const mid = (lo + hi) / 2; if (near(mid)) lo = mid; else hi = mid; } put(hi); }
    }
    // R162: no part of it comes to the eyes. Two parts swing on a joint of their own while it is in the face, the Listener's
    // mouth on its jaw and the Lamplighter's lamp on its stalk, and either could swing through the place of the eyes. Each is
    // drawn smaller about its joint by as little as keeps it stage.catch.clear from the middle of the eyes, and at its own size
    // wherever it is clear of them. (A headset's eyes are 0.032 m to either side of the middle, whichever way the head is
    // turned, and draw from 0.05 m.) It is worked out from where the parts are in this picture and from nothing else.
    const swings = i === 1 ? r.stalk : i === 2 ? r.jaw : null;
    if (swings) { r.root.updateWorldMatrix(true, true); keepClear(swings, eye, C.clear); }
    if (i === 1) { keepClear(r.jaw, eye, C.clear); gape(r, JAW.wide * e); keepClear(r.maw, eye, C.clear); }       // R447: its lip and the dark of its mouth, the same
    if (i === 0) reachOut(r, e, t, pose);
  }
  // R461: the Statue's reach at a catch. Its arms hung from the shoulders and swung back, behind it, as it came (they turned
  // the wrong way), and at the face the head covered both hands. Now the hands come up and out at its sides and end one to
  // either side of its own jaw, between its face and the player's, the fingers up and a little apart. Where the middle of
  // each hand ends is told from the middle of its head, in metres as it is drawn: REACH.out to the side, REACH.down below
  // and REACH.fore toward the player. The head ends stage.catch.reach from the eyes and the hands go where the head goes,
  // weave and all, so they end where they are clear of the eyes and of its own head in every catch, at any height of eye.
  // It is the rig it was: each sleeve still hangs from its shoulder and each hand from its sleeve's end. The shoulders end
  // nearer the eyes than a sleeve is long (it is drawn stage.catch.loom times its size) and a sleeve has no elbow, so in
  // the catch a sleeve is drawn as long as the way from its shoulder to its wrist (its joint is made smaller, as R162 does
  // a jaw; never longer than it is), pointing at the player, and a hand is drawn the size a hand is, not grown with the
  // rest, and turns on the sleeve's end. Through the lunge the wrist goes in a straight line from where it hangs to where
  // it ends, and the hand turns outward and up, never through pointing at the eyes. The fingers work a little while the
  // creature's own time runs (it holds as still as the rest of it while a light is on it). e: 0 to 1 through the lunge.
  const REACH = { out: 0.31, down: 0.22, fore: 0.08, apart: 0.3, works: 0.06 };
  const DOWN = new THREE.Vector3(0, -1, 0), ALONG = new THREE.Vector3(0, 0, 1);
  const headIn = new THREE.Vector3(), wristAt = new THREE.Vector3(), hangs = new THREE.Vector3(), toFigure = new THREE.Matrix4(), toBody = new THREE.Matrix4();
  const turned = new THREE.Quaternion(), ends = new THREE.Quaternion(), sleeveTurn = new THREE.Quaternion();
  function reachOut(r, e, t, pose) {
    const shape = r.shapes.find((s) => s.name === 'hands 0'), long = shape.box[1], wrist = shape.at[1] + long / 2;   // wrist: where the hand starts, below the shoulder (negative)
    r.root.updateWorldMatrix(true, true);
    const g = r.root.scale.x;
    r.head.getWorldPosition(headIn).applyMatrix4(toFigure.copy(r.root.matrixWorld).invert());       // the middle of its head, in the figure's own frame (its -z is toward the player)
    toBody.copy(r.body.matrix).invert();
    r.arms.forEach((arm, k) => {
      const side = k ? 1 : -1, hand = arm.children[0], span = long / g;     // span: the hand's own length, in the figure's frame (the figure is drawn g times its size, the hand is not)
      // how the hand ends, in the figure's frame: turned about the line to the player until its fingers are up and a little out
      const turn = side * (Math.PI - REACH.apart + Math.sin(t * 11 + k * 1.7) * REACH.works);
      ends.setFromAxisAngle(ALONG, turn);
      // where its wrist ends: the middle of the hand is told from the head, the wrist is half a hand back down from it
      wristAt.set(headIn.x + side * REACH.out / g - Math.sin(turn) * span / 2, headIn.y - REACH.down / g + Math.cos(turn) * span / 2, headIn.z - REACH.fore / g).applyMatrix4(toBody).sub(arm.position);
      if (wristAt.length() > -wrist) wristAt.setLength(-wrist);                                    // no further than the sleeve reaches
      hangs.set(0, wrist, 0); turned.copy(r.body.quaternion);
      if (pose) { hangs.applyQuaternion(pose.arms[k]); turned.multiply(pose.arms[k]); }
      wristAt.sub(hangs).multiplyScalar(e).add(hangs);                                           // from where it hangs, in a straight line
      const far = wristAt.length(), size = far / -wrist;
      arm.quaternion.setFromUnitVectors(DOWN, wristAt.divideScalar(far || 1)); arm.scale.setScalar(size);
      // the hand: from as it hangs on the body to as it ends, then into the sleeve's frame, and its size
      turned.slerp(ends, e).premultiply(sleeveTurn.copy(r.body.quaternion).invert()).premultiply(sleeveTurn.copy(arm.quaternion).invert());
      hand.quaternion.copy(turned); hand.scale.setScalar(span / long / size);
      hand.position.set(0, wrist, 0).applyQuaternion(turned).multiplyScalar(-hand.scale.x); hand.position.y += wrist;   // it stays on the sleeve's end
    });
  }
  // the Statue's arms as they are outside a catch: the sleeves hang at their own length, each hand on its sleeve's end
  // R475: the boxes and balls of a creature that do not swing on a joint of their own in a catch (not its lamp, lip or mouth)
  function hard(r) {
    if (!r.hard) { const own = new Set(); for (const j of [r.stalk, r.jaw, r.maw]) j?.traverse((m) => own.add(m)); r.hard = []; r.root.traverse((m) => { if (m.isMesh && !own.has(m)) r.hard.push(m); }); }
    return r.hard;
  }
  function armsBack(r) { for (const arm of r.arms) { const hand = arm.children[0]; arm.rotation.set(0, 0, 0); arm.scale.setScalar(1); hand.position.set(0, 0, 0); hand.quaternion.identity(); hand.scale.setScalar(1); } }
  const eyeAt = new THREE.Vector3(), toPart = new THREE.Matrix4(), inPart = new THREE.Vector3(), onPart = new THREE.Vector3();
  // metres from the eyes (eyeAt) to the nearest point of the boxes and balls that hang from a joint, as they are drawn now
  function nearest(joint) {
    let best = Infinity;
    joint.updateWorldMatrix(false, true);
    joint.traverse((m) => {
      if (!m.isMesh) return;
      const g = m.geometry.parameters;
      if (m.geometry.type === 'BoxGeometry') {
        inPart.copy(eyeAt).applyMatrix4(toPart.copy(m.matrixWorld).invert());
        onPart.set(Math.max(-g.width / 2, Math.min(g.width / 2, inPart.x)), Math.max(-g.height / 2, Math.min(g.height / 2, inPart.y)), Math.max(-g.depth / 2, Math.min(g.depth / 2, inPart.z))).applyMatrix4(m.matrixWorld);
        best = Math.min(best, onPart.distanceTo(eyeAt));
      } else best = Math.min(best, m.getWorldPosition(onPart).distanceTo(eyeAt) - g.radius * m.matrixWorld.getMaxScaleOnAxis());   // a round ball (the lamp)
    });
    return best;
  }
  function keepClear(joint, eye, clear) {
    eyeAt.set(eye[0], eye[1], eye[2]); joint.scale.setScalar(1);
    if (!(clear > 0) || nearest(joint) >= clear) return;
    let fits = 0, tooBig = 1;
    for (let n = 0; n < 10; n++) { const f = (fits + tooBig) / 2; joint.scale.setScalar(f); if (nearest(joint) >= clear) fits = f; else tooBig = f; }
    joint.scale.setScalar(fits);
  }
  const headAt = new THREE.Vector3(), headTrue = new THREE.Vector3();
  const tallOf = (i) => [tall.statue, tall.lamplighter ?? tall.lamp, tall.listener][i];
  function reset() { st.forEach((s, i) => Object.assign(s, { yaw: faces0(i), phase: 0, t: 0, moving: 0, ear: 0, fold: 0, has: false })); rigs.forEach((r) => { r.body.rotation.set(0, 0, 0); r.jaw?.rotation.set(0, 0, 0); r.jaw?.scale.setScalar(1); r.stalk?.scale.setScalar(1); r.lean?.rotation.set(0, 0, 0); r.root.scale.setScalar(1); }); armsBack(rigs[0]); rigs[0].neck.rotation.set(0, 0, 0); for (const leg of rigs[0].legs) leg.rotation.set(0, 0, 0); rigs[1].maw.scale.setScalar(1); gape(rigs[1]); rigs[1].n2.rotation.z = 0; rigs[1].n3.rotation.y = 0; rigs[2].neck.rotation.z = 0; dark(); }   // R474: the Statue's neck and legs as they were made too: a catch's turn of the neck and a stride's swing of the legs stayed on it asleep on its plinth, and under a light, in the next night. And the two turns only a catch gives the Lamplighter's neck (the shake of its second link, its head from side to side): its walk never writes them, so they stayed on it all the next night. And the shake a catch gives the Listener's neck, the same
  // the catch is over, or the picture has gone black: the spill is put out
  function dark() { spill.intensity = 0; spill.position.set(0, -50, 0); }
  // The spill is the flashlight's own light: it burns only while the flashlight that is drawn is on. The picture tells it, after the
  // lunge has set it (applyView in src/main.js). In the flat game the two are always the same; in a headset a check can leave the
  // flashlight out of a picture, and the spill then goes with it.
  function flashlightDrawn(on) { if (!on) spill.intensity = 0; }
  return { group, rigs, step, place, contactPose, lunge, dark, flashlightDrawn, reset, leaveOut, face, keep, onCamera, heights: [0, 1, 2].map(tallOf) };
}
