import * as THREE from 'three';
import { BODY_DT, DAWN_CUE_MINUTE } from '../core/time.js';
import { floorLit } from '../core/play.js';
import { CASE_SIGN } from '../core/service-sign.js';
import { ARMOUR_STOP } from '../core/armour-patrol.js';
import { statue } from './statue.js';
import { lamplighter } from './lamplighter.js';
import { listener } from './listener.js';

// The night creatures move between the rules' steps
// (the Statue holds perfectly still while a light is on it, and stands as a statue until it wakes).
// Heights come from data/map.json (creatures[].tall). Local forward is -z.
const TAU = Math.PI * 2;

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
  const lowDoors = (map.doors ?? []).filter(d => d.kind === 'door' && map.door_h < tall.statue &&
    (d.a === 'office' || d.b === 'office' || d.code === 'D1' || d.code === 'D12'));
  const hasSign = lowDoors.some(d => d.code === 'D12');
  const stall = map.hides?.find(h => h.obj === 'stalls');
  const sentry = map.hides?.find(h => h.obj === 'sentry');
  const van = map.hides?.find(h => h.obj === 'van');
  const crate = map.hides?.find(h => h.obj === 'crate_hide');
  let vanOpen = true, crateOpen = false;
  const aisle = stall && map.doors?.find(d => d.wall === 'v' && d.x > stall.x && (d.a === stall.room || d.b === stall.room));
  // how each one faces before it has taken a step: on its plinth the Statue faces into the court (R95), from the moment it is
  // built or set back, so that a picture taken before the game's first body step has it facing as every later one does
  const faces0 = (i) => (i === 0 ? yawTo(...rules.stage.plinthFaces) : 0);
  const rest = i => ({ yaw: faces0(i), phase: 0, t: 0, moving: 0, ear: 0, rise: 0, listen: 0, fold: 0, brace: 0, glance: 0, sweep: 0, peek: 0, watch: 0, bow: 0, has: false });
  const st = rigs.map((_, i) => rest(i));
  rigs.forEach((r, i) => { r.root.name = ['statue', 'lamp', 'listener'][i]; group.add(r.root); });
  // R87: the two pale ones take the floor of light the walls take on the Play settings (src/core/play.js; black on Film, where it
  // adds nothing): in a dark room a pale body then stands out from a darker wall by being pale, not by shining. Not the
  // Lamplighter's bulb, which is drawn as it is. The Statue's foundry
  // material handles bronze and cloth in a single skinned draw.
  for (const r of [rigs[1], rigs[2]]) r.root.traverse((o) => { if (o.material?.isMeshStandardMaterial) floorLit(o.material); });
  // the flashlight's spill at a catch: what a flashlight held this close throws wide of its beam (stage.catch.spill). It is here from
  // the start, dark, so that the picture's shaders are the same before a catch and in it; it burns only while a creature is in the face.
  const spill = new THREE.PointLight(rules.stage.catch.spill.color, 0, rules.stage.catch.spill.reach, rules.stage.catch.spill.fall); spill.name = 'flashlight spill at a catch'; spill.position.set(0, -50, 0); group.add(spill);
  let beamScale = 1;
  // A catch follows the guard's gaze, even looking into a cabinet or down
  // at the van grip. Dim the room and start a fresh depth layer per eye
  // before the XR fades. The figure still tests against its own depth, so
  // teeth, ears and reaching hands occlude each other in stereo.
  const closeups = [rigs[0], rigs[2]];
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { shade: { value: 0 } },
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: 'uniform float shade; void main() { gl_FragColor = vec4(0., 0., 0., shade); }',
    transparent: true, depthTest: true, depthFunc: THREE.AlwaysDepth, depthWrite: true, toneMapped: false,
  }));
  backdrop.name = 'Catch • room fade';
  backdrop.renderOrder = 995;
  backdrop.visible = backdrop.frustumCulled = false;
  group.add(backdrop);
  function focusCatch(rig = null, progress = 0) {
    const active = progress > 0 && closeups.includes(rig);
    backdrop.material.uniforms.shade.value = active ? .94 * Math.sqrt(progress) : 0;
    backdrop.visible = active;
    for (const subject of closeups) late(subject, active && subject === rig);
  }
  // Each rig shares a single opaque material. Queue all its parts together
  // only on the switch into or out of a close-up, not on every frame.
  function late({ root, mat }, active) {
    if (active === mat.transparent) return;
    root.traverse(o => { if (o.isMesh && o.material === mat) o.renderOrder = active ? 996 : 0; });
    mat.transparent = active;
    mat.blending = active ? THREE.NoBlending : THREE.NormalBlending;
    mat.needsUpdate = true;
  }
  // Compile both the rigid and skinned parts without starting a catch.
  async function prepareLunge(compile) {
    for (const rig of closeups) {
      const wasLate = rig.mat.transparent;
      late(rig, true);
      try { await compile(rig.root); } finally { late(rig, wasLate); }
    }
  }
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
  // The path from the Lobby runs along a jamb before it turns. Start
  // turning the shoulders sooner so the leading mask goes between the
  // posts. The usual turn limit still applies; the footpath is untouched.
  function throughDoor(d, c, yaw) {
    const horizontal = d.wall === 'h', dx = d.x - c.x, dz = d.y - c.z;
    const across = horizontal ? dz : dx, offset = horizontal ? dx : dz;
    const forward = horizontal ? -Math.cos(yaw) : -Math.sin(yaw);
    const smooth = THREE.MathUtils.smoothstep;
    const aim = smooth(across * forward, 0, .75) * smooth(Math.abs(forward), .45, .85)
      * (1 - smooth(Math.abs(across), 1.2, 2.4)) * (1 - smooth(Math.abs(offset), d.w / 2, d.w));
    const lead = Math.sign(forward) * Math.max(.95, Math.abs(across));
    const turn = (horizontal ? yawTo(dx, lead) : yawTo(lead, dz)) - yaw;
    return yaw + Math.atan2(Math.sin(turn), Math.cos(turn)) * aim;
  }
  function duck(r, s, c, door, sway, eye) {
    const bySign = hasSign && Math.abs(c.x - CASE_SIGN.x) < 3 && Math.abs(c.z - CASE_SIGN.z) < 4;
    if (!door && !bySign) return 0;
    const smooth = THREE.MathUtils.smoothstep;
    // Watch the space between the feet and the leading shoulders, not
    // the room ID. Stay low until the back has cleared the architrave.
    const x = c.x - .65 * Math.sin(s.yaw), z = c.z - .65 * Math.cos(s.yaw);
    let fold = 0;
    if (door) {
      const horizontal = door.wall === 'h';
      const across = horizontal ? z - door.y : x - door.x;
      const offset = horizontal ? c.x - door.x : c.z - door.y;
      fold = (1 - smooth(Math.abs(across), .85, 2.25)) *
        (1 - smooth(Math.abs(offset), door.w / 2, door.w));
    }
    if (bySign) {
      // Duck on either approach along the corridor. On a turn into
      // Antiquities keep the deeper bend; don't rise between the two.
      const beyond = Math.max(0, Math.abs(z - CASE_SIGN.z) - CASE_SIGN.halfWidth);
      const distance = Math.hypot(x - CASE_SIGN.x, beyond);
      fold = Math.max(fold, 1 - smooth(distance, .72, 2.15));
    }
    if (!fold) return 0;
    const mix = (a, b) => a + (b - a) * fold;
    // Rock back about the ankles as the chest comes forward. If the
    // guard is right in the opening, take more of the reach out of the
    // spine. Lift the shoulders by the same amount the hips drop.
    const far = Array.isArray(eye) && eye.length === 3 && eye.every(Number.isFinite)
      ? Math.hypot(eye[0] - c.x, eye[2] - c.z) : Infinity;
    const brace = .25 + .58 * (1 - smooth(far, .35, 1.7));
    const drop = r.body.position.y * (1 - Math.cos(brace));
    const pitch = -Math.acos(drop / r.neck.position.y) + .025 * sway;
    s.brace = fold * brace;
    for (const leg of r.legs) leg.rotation.x *= 1 - s.brace;
    r.body.rotation.x = mix(r.body.rotation.x, pitch - brace);
    r.neck.rotation.x = mix(r.neck.rotation.x, .11 - pitch);
    // Sweep the long sleeves back past the knees rather than drag
    // the fingertips through the floor or swing them into the posts.
    r.arms[0].rotation.x = mix(r.arms[0].rotation.x, -.82 - pitch - .08 * sway);
    r.arms[1].rotation.x = mix(r.arms[1].rotation.x, -.82 - pitch + .08 * sway);
    return fold;
  }
  // The first walk towards Paintings stays upright. Near dawn rock back
  // over the heels so the mask hangs in the gap while the feet walk on.
  // Roll the mask sideways there, then let it follow the rest of the body.
  function lastLook(r, s, x, gap, sway) {
    const mix = (from, to) => from + (to - from) * s.peek;
    const turn = THREE.MathUtils.smoothstep(x, -.49, -.02);
    const brace = .55 + .096 * turn, pitch = -1.464 + .118 * turn;
    s.brace = s.peek * brace;
    for (const leg of r.legs) leg.rotation.x *= 1 - s.brace;
    r.body.rotation.x = mix(r.body.rotation.x, pitch - brace);
    r.body.rotation.z = mix(r.body.rotation.z, -.335);
    // The head starts ahead of the ankles. Its lead shortens as it tips.
    const lead = .33 - .295 * turn;
    r.neck.rotation.x = mix(r.neck.rotation.x, .1 - pitch);
    r.neck.rotation.y = mix(r.neck.rotation.y, -1.247 - Math.atan2(x + lead, gap - .37));
    r.neck.rotation.z = mix(r.neck.rotation.z, .28 - .79 * turn);
    // Trail the fingertips clear of the tile, outside the passing knees.
    r.arms[0].rotation.x = mix(r.arms[0].rotation.x, -.9 - pitch - .07 * sway);
    r.arms[1].rotation.x = mix(r.arms[1].rotation.x, -.98 - pitch + .06 * sway);
    r.arms[1].rotation.z = .23 * s.peek;
    return s.peek;
  }
  // Both gestures aim at the stall, occupied or not. The return from
  // Paintings still leads with the mask, more than a stride ahead.
  function inspectStall(r, s, c, sway, minute) {
    if (!aisle) return 0;
    const x = c.x - stall.x, ahead = x - r.neck.position.y;
    const side = Math.abs(c.z - aisle.y);
    const smooth = THREE.MathUtils.smoothstep;
    let want = 0, outbound = 0;
    if (c.mode === 'patrol' && side < .24 && x > -1.65 && ahead < 1.8) {
      const along = Math.sin(s.yaw), walk = (1 - smooth(side, .08, .24)) * s.moving;
      want = (1 - smooth(Math.abs(ahead), .46, 1.8)) * smooth(along, .98, 1) * walk;
      if (minute >= DAWN_CUE_MINUTE)
        outbound = smooth(x, -1.65, -.72) * (1 - smooth(x, .4, 1.45)) * smooth(-along, .98, 1) * walk;
    }
    // Ease back up if the patrol breaks into a hunt. The light hold skips
    // this step entirely, and a catch inherits the last pose via contactPose.
    const reach = 4 * BODY_DT;
    s.peek += THREE.MathUtils.clamp(outbound - s.peek, -reach, reach);
    const k = s.glance += THREE.MathUtils.clamp(want - s.glance, -reach, reach);
    if (s.peek) return lastLook(r, s, x, stall.y - c.z, sway);
    if (!k) return 0;
    const mix = (from, to) => from + (to - from) * k;
    const pitch = -1.60 + .023 * sway;
    const turn = THREE.MathUtils.smoothstep(.55 - ahead, 0, .46);
    r.body.rotation.x = mix(r.body.rotation.x, pitch);
    r.body.rotation.z = mix(r.body.rotation.z, .18);
    r.neck.rotation.x = mix(r.neck.rotation.x, -pitch - .06);
    r.neck.rotation.y = mix(r.neck.rotation.y, .38 + turn * (1 - THREE.MathUtils.clamp(ahead, -.21, .36)));
    r.neck.rotation.z = mix(r.neck.rotation.z, .16 - .31 * turn);
    // Let the sleeves swing out in front. Hanging vertically here would
    // drag the long bronze fingertips through the tile.
    r.arms[0].rotation.x = mix(r.arms[0].rotation.x, .71 - pitch - .11 * sway);
    r.arms[1].rotation.x = mix(r.arms[1].rotation.x, .71 - pitch + .11 * sway);
    return k;
  }
  // The casting is taller than the slot. When the patrol stops between
  // the suits, dip the mask, cant it slowly and straighten before leaving.
  // A light holds the whole gesture. A chase can interrupt it at any point.
  function inspectBox(r, s, stopped) {
    if (!stopped && !s.bow) { s.watch = 0; return 0; }
    if (stopped) s.watch += BODY_DT;
    const smooth = THREE.MathUtils.smoothstep;
    const want = stopped ? smooth(s.watch, .13, 1.33) * (1 - smooth(s.watch, 4.1, 5.6)) : 0;
    const k = s.bow = Math.max(want, s.bow - 5 * BODY_DT);
    if (!k) return 0;
    const mix = (from, to) => from + (to - from) * k;
    const turn = smooth(s.watch, 1.35, 3.62);
    const pitch = -1.59 - .062 * turn;
    r.body.rotation.x = mix(r.body.rotation.x, pitch);
    r.body.rotation.z = mix(r.body.rotation.z, .13);
    r.neck.rotation.x = mix(r.neck.rotation.x, .12 - pitch);
    r.neck.rotation.y = mix(r.neck.rotation.y, .09 - .38 * turn);
    r.neck.rotation.z = mix(r.neck.rotation.z, .22 - .39 * turn);
    // Sweep the sleeves behind the shoulders so the long fingers clear
    // both the tile and the oak niche beside the opening.
    r.arms[0].rotation.x = mix(r.arms[0].rotation.x, -.79 - pitch);
    r.arms[1].rotation.x = mix(r.arms[1].rotation.x, -.88 - pitch);
    return k;
  }
  // The last free pose belongs to this catch, not to the most recently drawn picture.
  // Capture on the body step even if the next few display frames are skipped.
  function contactPose() {
    const r = rigs[0], s = st[0];
    if (!s.fold) return null;
    return { yaw: s.yaw, brace: s.brace, body: r.body.rotation.clone(), neck: r.neck.rotation.clone(),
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
  // Eastbound across the dock: the lure checks the boards, then the
  // face holds on the gap for another stride. This uses the crate, not
  // the guard's position, and never changes the feet or the hunt.
  function inspectCrate(r, s, c) {
    if (!crateOpen || !crate || !c.awake) return;
    const x = c.x - crate.x, z = c.z - crate.y, smooth = THREE.MathUtils.smoothstep;
    const lane = c.mode === 'patrol' ? smooth(c.vx, .15, .85)
      * smooth(z, 1.75, 2.55) * (1 - smooth(z, 3.85, 4.6)) : 0;
    const lamp = lane * smooth(x, -3.92, -2.89) * (1 - smooth(x, -.31, 1.13));
    const face = lane * smooth(x, -2.48, -.86) * (1 - smooth(x, .28, 1.79));
    // Let a new pursuit interrupt the glance without snapping upright.
    const ease = (from, to) => from + THREE.MathUtils.clamp(to - from, -4 * BODY_DT, 3 * BODY_DT);
    s.sweep = ease(s.sweep, lamp);
    s.glance = ease(s.glance, face);
    if (!s.sweep && !s.glance) return;
    const across = smooth(x, -3.56, .82) * 1.58 - .79;
    const yaw = turnTo(s.yaw, yawTo(-x, .60 - z), 2.04) - s.yaw;
    r.inspect(yaw, s.glance, s.sweep, across, s.t);
    // The target is a child of the root, which place() turns only at draw time.
    craneAt.set(across - x, 1.30, .60 - z).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -s.yaw);
    r.glow.target.position.lerp(craneAt, s.sweep);
    r.crateSweep.set(crate.x + across, crate.y + .60, s.sweep * r.glow.intensity);
  }
  // One body step. `at` is the three creatures as the night gives them: { awake, mode, lit, x, z, vx, vz }; hear: where the Listener's ears turn (x, z) or null.
  function step(at, hear, eye = null, minute = 0) {
    at.forEach((c, i) => {
      const r = rigs[i], s = st[i], speed = Math.hypot(c.vx, c.vz);
      if (!s.has) { s.has = true; s.yaw = faces0(i); }                // read again at the first step, so the tuning panel's number holds
      if (i === 0 && (c.lit || !c.awake)) return;                         // the Statue under a light, or not yet awake: nothing moves
      s.t += BODY_DT;
      s.moving += ((speed > 0.05 ? 1 : 0) - s.moving) * 0.15;
      const walking = speed > 0.05;
      let facing = walking ? yawTo(c.vx, c.vz) : s.yaw, focus = 0;
      const door = i === 0 && lowDoors.find(d => d.wall === 'h'
        ? Math.abs(c.x - d.x) < d.w && Math.abs(c.z - d.y) < 3
        : Math.abs(c.x - d.x) < 3 && Math.abs(c.z - d.y) < d.w);
      if (door && walking) facing = throughDoor(door, c, facing);
      const byBox = i === 0 && sentry && !walking && c.mode === 'patrol'
        && Math.hypot(c.x - ARMOUR_STOP.x, c.z - ARMOUR_STOP.z) < .025;
      if (byBox) {
        facing = yawTo(sentry.x - c.x, sentry.y - c.z);
        focus = 1;
      }
      // The last path segment can run past the guard's shoulder. The
      // Lamplighter's long neck magnifies that error. As it closes, turn
      // from following the path to facing the guard, not the camera aim.
      // Keep the same turn speed, footfalls and actual path.
      if (i === 1 && c.mode === 'chase' && Array.isArray(eye) && eye.length === 3 && eye.every(Number.isFinite)) {
        const dx = eye[0] - c.x, dz = eye[2] - c.z, d = Math.hypot(dx, dz);
        if (d > 1e-6) {
          focus = 1 - THREE.MathUtils.smoothstep(d, 2 * r.stride, 4 * r.stride);
          const turn = yawTo(dx, dz) - facing;
          facing += Math.atan2(Math.sin(turn), Math.cos(turn)) * focus;
        }
      }
      if (i === 2) {
        let rise = 0, listen = 0;
        if (c.bell) {
          // N27 rings above the Listener's normal crawl.
          const dx = c.bell.x - c.x, dz = c.bell.z - c.z, d = Math.hypot(dx, dz);
          // Let it turn away before its muzzle drops below the worktop.
          focus = 1 - THREE.MathUtils.smoothstep(d, 1.02, 1.3);
          const turn = yawTo(dx, dz) - facing;
          facing += Math.atan2(Math.sin(turn), Math.cos(turn)) * focus;
          rise = 1 - THREE.MathUtils.smoothstep(d, 1.55, 2.25);
        } else if (vanOpen && van && c.awake && c.mode === 'search' && c.z > van.y) {
          // Check the gap even if the van is empty. Turn only partway
          // off the path and let the head finish the turn. Don't spin
          // around to check it again on the outbound stride.
          const d = Math.hypot(c.x - van.ex, c.z - van.ey);
          const towardGap = yawTo(van.x - c.x, van.y - c.z);
          listen = (1 - THREE.MathUtils.smoothstep(d, .46, 1.26))
            * THREE.MathUtils.smoothstep(Math.cos(towardGap - facing), -.36, .15);
          focus = listen;
          facing = turnTo(facing, towardGap, .86 * listen);
        }
        s.rise += THREE.MathUtils.clamp(rise - s.rise, -2.6 * BODY_DT, 3.3 * BODY_DT);
        s.listen += THREE.MathUtils.clamp(listen - s.listen, -1.95 * BODY_DT, 2.65 * BODY_DT);
      }
      if (walking || focus) s.yaw = turnTo(s.yaw, facing, 6 * BODY_DT);
      if (walking) s.phase += (speed * BODY_DT / r.stride) * TAU;
      const w = Math.sin(s.phase), w2 = Math.sin(s.phase * 2), m = s.moving, idle = 1 - m, t = s.t;
      const hunting = c.mode === 'chase' || c.mode === 'hunt' || c.mode === 'open' ? 1 : 0;
      if (i === 0) {
        r.legs[0].rotation.x = w * 0.55 * m; r.legs[1].rotation.x = -w * 0.55 * m;
        r.arms[0].rotation.x = -w * 0.3 * m + Math.sin(t * 0.9) * 0.05 * idle + hunting * 0.43 * m;
        r.arms[1].rotation.x = w * 0.3 * m + Math.sin(t * 0.9 + 1.3) * 0.05 * idle + hunting * 0.43 * m;
        r.arms[1].rotation.z = 0;
        r.body.rotation.x = -0.08 * m - hunting * 0.12 + Math.sin(t * 0.7) * 0.025 * idle; r.body.rotation.z = Math.sin(t * 0.45) * 0.03 * idle + w * 0.03 * m;
        r.neck.rotation.y = Math.sin(t * 0.6) * 0.5 * idle; r.neck.rotation.z = Math.sin(t * 0.37 + 0.6) * 0.16 * idle + 0.1 * hunting; r.neck.rotation.x = 0.1 + w2 * 0.03 * m;
        if (eye && (c.mode === 'chase' || c.mode === 'hunt')) rear(r, s, c, eye);                 // R586: it rears as it closes
        s.brace = 0;
        s.fold = duck(r, s, c, door, w * m, eye) || stoop(r, s, c, w * m, eye)
          || inspectStall(r, s, c, w * m, minute) || inspectBox(r, s, byBox);
        r.plant(s.brace);
      } else if (i === 1) {
        r.legs[0].rotation.x = w * 0.6 * m; r.legs[1].rotation.x = -w * 0.6 * m;
        r.swing(w * m, t);
        r.body.rotation.set(-0.12 - 0.1 * hunting + Math.sin(t * 1.1) * 0.03, 0, 0);
        r.body.position.y = r.legs[0].position.y + Math.abs(w) * 0.03 * m + Math.sin(t * 1.6) * 0.012;
        // Stalk with a sideways weave, then steady the jaws for the bite.
        const weave = 1 - focus;
        r.neck.rotation.set(-0.5 - 0.25 * hunting + Math.sin(t * 0.9) * 0.1, Math.sin(t * 0.55) * (0.45 - 0.2 * hunting) * weave, 0);
        r.n2.rotation.set(-0.55 + Math.sin(t * 0.9 + 0.8) * 0.12, Math.sin(t * 0.55 + 0.7) * 0.3 * weave, 0);
        r.n3.rotation.set(-0.35 + Math.sin(t * 1.4) * 0.12, 0, 0);
        r.stalk.rotation.set(Math.sin(t * 2.1) * 0.25 + w2 * 0.1 * m, 0, Math.sin(t * 1.7) * 0.2);
        r.restLure();
        r.glow.intensity = rules.stage.lantern.candela * (1 + Math.sin(t * 5.3) * 0.11 + Math.sin(t * 13.1) * 0.055);
        r.jaw.scale.setScalar(1);
        inspectCrate(r, s, c);
        r.expression(.37 * s.glance,t);
        if (eye && (c.mode === 'chase' || c.mode === 'hunt')) crane(r, s, c, eye);                // R625B: its neck lifts as it closes
      } else {
        const rise = THREE.MathUtils.smoothstep(s.rise, 0, 1);
        const low = THREE.MathUtils.smoothstep(s.listen, 0, 1);
        r.animate(s.phase, t, m, hunting, c.mode === 'search' ? 1 : 0, 0, rise, low);
        // the ears turn to a sound before the body does; with nothing to hear they sweep
        let want = Math.sin(t * 0.8) * 0.9;
        if (hear) { let d = yawTo(hear[0] - c.x, hear[1] - c.z) - s.yaw; d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI; want = Math.max(-1.4, Math.min(1.4, d)); }
        s.ear += (want * (1 - focus) - s.ear) * 0.2;
        const nod = Math.sin(t * 1.3) * .08 + .13 * hunting;
        r.neck.rotation.set(THREE.MathUtils.lerp(nod, -1.09 + .085 * Math.sin(t*6), rise),
          s.ear * .6 + Math.sin(t * 1.9) * .06, .055 * Math.sin(t*1.7) + .26 * rise);
        r.ears[0].rotation.set(Math.sin(t * 4.3) * .08, s.ear * .5 + Math.sin(t * 3.1) * .15, 0);
        r.ears[1].rotation.set(Math.sin(t * 3.9 + .5) * .08, s.ear * .5 + Math.sin(t * 2.7 + 1) * .15, 0);
        if (low) {
          // On the way out the opening can cross directly behind the
          // skull. Fade through centre instead of flipping from ear to ear.
          const aim = THREE.MathUtils.clamp(1.15 * Math.sin(yawTo(van.x - c.x, van.y - c.z) - s.yaw), -.84, .84);
          r.neck.rotation.x = THREE.MathUtils.lerp(r.neck.rotation.x, -.66, low);
          r.neck.rotation.y = THREE.MathUtils.lerp(r.neck.rotation.y, .36 * aim, low);
          r.head.rotation.y = .64 * aim * low;
          // Cup the low ear forward and fold the high one below the sill.
          r.ears[0].rotation.y -= .47 * low;
          r.ears[0].rotation.z = .19 * low;
          r.ears[1].rotation.x += .72 * low;
          r.ears[1].rotation.z = -1.12 * low;
        }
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
    rigs[0].onCamera(on); // infrared replaces the player's sky and beam reflections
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
  function place(at, statueHold = null) {
    // A room or strobe can stop it too. Never infer a hit from stillness.
    rigs[0].heldByBeam(statueHold === 'beam' && at[0].awake && at[0].lit);
    glow();
    at.forEach((c, i) => {
      const r = rigs[i], s = st[i];
      r.root.visible = (c.awake || i === 0) && !out.has(i);                 // the other two wait in their crates until they wake
      r.root.position.set(c.x, i === 0 ? plinth * (c.awake ? c.up ?? 0 : 1) : 0, c.z);       // up: how much of the step down from the plinth is still to come
      if (i === 0) r.root.rotation.set(s.brace, s.yaw, 0, 'YXZ');
      else r.root.rotation.set(0, s.yaw, 0);
    });
  }
  // the catch: creature i comes to the face. eye: [x, y, z] of the player's eyes; k: 0 to 1 through the lunge; t: seconds, for the shake.
  // It ends at the player's head (R79): the middle of its head stage.catch.reach from the eyes, drawn stage.catch.loom times its size
  // and it does not hold still there: its head weaves
  // stage.catch.weave to either side, the Lamplighter's turns on its neck, the Listener's jaw works.
  // beam: is the flashlight on (the Statue's gutters): its spill lights what the beam's narrow cone passes by, this close.
  // weave: how far the head sways (m); the game gives stage.catch.weave, and stage.catch.weaveHeadset in a headset.
  // lead: 0 to 1 through the time before the lunge starts (the first half of the turn), in which a body that stands too near backs off
  // (the Statue's is not read: see below).
  function lunge(i, from, eye, yawToPlayer, k, t, beam = true, weave = rules.stage.catch.weave, lead = 1, pose = null) {
    rigs[0].heldByBeam(false);
    const C = rules.stage.catch, r = rigs[i], e = k * k * (3 - 2 * k);
    focusCatch(r, e);
    // Feather the torch as the faces fill the view. Preserve the darkness
    // of the Statue's flicker and restore full output after every catch.
    beamScale = 1 - (i === 0 ? .855 : .85) * e;
    spill.position.set(eye[0], eye[1], eye[2]);
    spill.distance = C.spill.reach;
    spill.decay = C.spill.fall;
    spill.intensity = beam ? C.spill.candela * (1 - (i === 0 ? .65 : .72) * e) : 0;
    const dx = eye[0] - from[0], dz = eye[2] - from[1], d = Math.hypot(dx, dz) || 1;     // from: [x, z] on the map
    r.root.visible = true;
    r.root.rotation.set(0, yawToPlayer, 0);
    r.root.scale.setScalar(1 + ((C.loom?.[i] ?? 1) - 1) * e);
    st[i].yaw = yawToPlayer;
    if (i === 0) {
      r.body.rotation.set(-0.5 * e, 0, 0);
      r.neck.rotation.set(-0.3 * e, 0, Math.sin(t * 40) * 0.06 * e);
      r.expression(e);
    }
    if (i === 0 && pose) {
      // No pop upright at the first flash. As it advances between flashes it can
      // unfold into the ordinary reach: its head is already dropping to eye height.
      const turn = yawToPlayer - pose.yaw;
      r.root.rotation.set(pose.brace * (1 - e), pose.yaw + Math.atan2(Math.sin(turn), Math.cos(turn)) * e, 0, 'YXZ');
      r.body.rotation.set(pose.body.x * (1 - e) - 0.5 * e, 0, pose.body.z * (1 - e));
      r.neck.rotation.set(pose.neck.x * (1 - e) - 0.3 * e, pose.neck.y * (1 - e), pose.neck.z * (1 - e) + Math.sin(t * 40) * 0.06 * e);
      r.legs.forEach((l, j) => { l.rotation.x = pose.legs[j] * (1 - e); });
      r.plant(r.root.rotation.x);
    }
    if (i === 1) {
      r.restLure();
      r.body.rotation.y = r.body.rotation.z = 0;
      r.stalk.rotation.y = 0;
      r.neck.rotation.set(-.9, 0, 0);
      r.n2.rotation.set(-.3, 0, Math.sin(t * 40) * .08 * e);
      r.n3.rotation.set(-.1, Math.sin(t * 6.1) * .18 * e, 0);
      r.lean.rotation.x = (C.lampBack ?? 0) * e;
    }
    if (i === 1 && eye.every(Number.isFinite) && t < C.turn) { const nod = r.neck.rotation.x, tip = r.n3.rotation.x, g = Math.max(0, t / C.turn), up = craned(r, d, 0, eye[1]) * (1 - g * g * (3 - 2 * g)); r.neck.rotation.x = nod + up; r.n3.rotation.x = tip - up; }   // R625B: the lunge starts with the neck as lifted as it came, and lets it go
    if (i === 2) {
      // Rear onto the hind legs but keep the open mouth aimed at the
      // guard. The ear tips flare apart rather than turning with a noise.
      r.animate(0, t, 0, 1, 0, e);
      r.neck.rotation.set(.12 - .505 * e, .086 * Math.sin(t*7) * e, Math.sin(t * 21) * .075 * e);
      r.ears.forEach((ear,j) => ear.rotation.set(.18 * e, (j ? 1 : -1) * .15 * e, 0));
    }
    // the head ends at the eyes, whatever the pose: measure where the head is, then move the whole creature.
    // Interpolate the head from its true-size pose, not the root: the creature grows as it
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
    // Bend around the existing bite path, not the player's line of sight.
    // Measure its starting point first; put() anchors the bent rig to it.
    if (i === 1) {
      r.coil(e, t, st[i]);
      r.expression(e,t);
    }
    const short = (eye[0] - headTrue.x) * (dx / d) + (eye[2] - headTrue.z) * (dz / d), room = Math.max(0, C.reach - short), stood = from, hx0 = headTrue.x, hz0 = headTrue.z;
    const face = C.reach, w = (weave ?? 0) * e, sx = Math.sin(t * 7.3) * w, sy = Math.sin(t * 9.7) * w * 0.6;   // the weave: across the view, and up and down
    const tx = eye[0] - (dx / d) * face - (dz / d) * sx, ty = eye[1] + sy + (i === 2 ? .055 : 0), tz = eye[2] - (dz / d) * face + (dx / d) * sx;   // centre the Listener's mouth rather than its crown
    // the whole creature, put where it is this far through its backing off (lead, 0 to 1)
    const put = (lead) => {
      const back = room * lead * lead * (3 - 2 * lead);
      from = [stood[0] - (dx / d) * back, stood[1] - (dz / d) * back]; headTrue.x = hx0 - (dx / d) * back; headTrue.z = hz0 - (dz / d) * back;
      r.root.position.set(from[0], 0, from[1]);
      r.root.scale.setScalar(grown); r.root.updateWorldMatrix(true, true); r.head.getWorldPosition(headAt);
      // The tall Statue ducks before it reaches. Bring the sockets into
      // view as the jaw opens, still moving only between flashes. A mask
      // already below the eyes rises normally out of its inspection pose.
      const drop = i === 0 && headTrue.y > ty ? 1 - (1 - e) ** 3 : e;
      const hx = headTrue.x + (tx - headTrue.x) * e - headAt.x;
      const hy = headTrue.y + (ty - headTrue.y) * drop - headAt.y;
      const hz = headTrue.z + (tz - headTrue.z) * e - headAt.z;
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
    // The Lamplighter's lips, teeth and throat now share one hinge.
    // Fit at the hinge, leaving the expression's own stretch untouched.
    if (i === 1) keepClear(r.jaw, eye, C.clear);
    if (i === 0) reachOut(r, e, t, pose);
  }
  // C3: the wrists stay back beside the shoulders. Turn each palm toward
  // the other so the hooked fingers reach past the jaw, not up in a wave.
  // Palm centres are relative to the head, in metres independent of loom.
  const REACH = { out: .365, down: .078, fore: .003, pitch: -.68, yaw: 1.52, roll: 2, works: .024 };
  const DOWN = new THREE.Vector3(0, -1, 0), palm = new THREE.Vector3(), angles = new THREE.Euler(0, 0, 0, 'YXZ');
  const headIn = new THREE.Vector3(), wristAt = new THREE.Vector3(), hangs = new THREE.Vector3(), toFigure = new THREE.Matrix4(), toBody = new THREE.Matrix4();
  const turned = new THREE.Quaternion(), ends = new THREE.Quaternion(), sleeveTurn = new THREE.Quaternion();
  const untwisted = new THREE.Quaternion();
  function reachOut(r, e, t, pose) {
    const shape = r.shapes.find((s) => s.name === 'hands 0'), long = shape.box[1], wrist = shape.at[1] + long / 2;   // wrist: where the hand starts, below the shoulder (negative)
    r.root.updateWorldMatrix(true, true);
    const g = r.root.scale.x;
    r.head.getWorldPosition(headIn).applyMatrix4(toFigure.copy(r.root.matrixWorld).invert());       // the middle of its head, in the figure's own frame (its -z is toward the player)
    toBody.copy(r.body.matrix).invert();
    r.arms.forEach((arm, k) => {
      const side = k ? 1 : -1, hand = arm.children[0], span = long / g;     // span: the hand's own length, in the figure's frame (the figure is drawn g times its size, the hand is not)
      const roll = REACH.roll + Math.sin(t * 11 + k * 1.7) * REACH.works;
      ends.setFromEuler(angles.set(REACH.pitch, side * REACH.yaw, side * roll));
      // Back out half a hand along its actual rotated axis. Moving the wrist
      // with the turn keeps the sleeve attached and the fingertips off the mask.
      palm.copy(DOWN).applyQuaternion(ends);
      wristAt.set(headIn.x + side * REACH.out / g, headIn.y - (REACH.down + side * .024) / g, headIn.z - REACH.fore / g)
        .addScaledVector(palm, -span / 2).applyMatrix4(toBody).sub(arm.position);
      if (wristAt.length() > -wrist) wristAt.setLength(-wrist);                                    // no further than the sleeve reaches
      hangs.set(0, wrist, 0); turned.copy(r.body.quaternion);
      if (pose) { hangs.applyQuaternion(pose.arms[k]); turned.multiply(pose.arms[k]); }
      wristAt.sub(hangs).multiplyScalar(e).add(hangs);                                           // from where it hangs, in a straight line
      const far = wristAt.length();
      arm.quaternion.setFromUnitVectors(DOWN, wristAt.divideScalar(far || 1));
      // A wrist direction alone loses the sleeve's twist when the arm
      // swings out to the side at the stall. Unwind it during the reach.
      if (pose && pose.arms[k].y) {
        sleeveTurn.setFromUnitVectors(DOWN, hangs.normalize()).invert().multiply(pose.arms[k]);
        arm.quaternion.multiply(sleeveTurn.slerp(untwisted, e));
      }
      // The wrist almost meets the shoulder mid-lunge. Compress the cloth
      // along its length only; a uniform scale turns the sleeve into a wire.
      r.sleeves[k].scale.y = far / -wrist;
      // The hand is a sibling of the sleeve, so it stays rigid when turned.
      turned.slerp(ends, e).premultiply(sleeveTurn.copy(r.body.quaternion).invert()).premultiply(sleeveTurn.copy(arm.quaternion).invert());
      hand.quaternion.copy(turned); hand.scale.setScalar(span / long);
      hand.position.set(0, wrist, 0).applyQuaternion(turned).multiplyScalar(-hand.scale.x);
      hand.position.y -= far;
    });
  }
  // R475: the boxes and balls of a creature that do not swing on a joint of their own in a catch (not its lamp, lip or mouth)
  function hard(r) {
    if (!r.hard) { const own = new Set(); for (const j of [r.stalk, r.jaw, r.maw]) j?.traverse((m) => own.add(m)); r.hard = []; r.root.traverse((m) => { if (m.isMesh && !own.has(m)) r.hard.push(m); }); }
    return r.hard;
  }
  function armsBack(r) {
    r.arms.forEach((arm, k) => {
      const hand = arm.children[0];
      arm.rotation.set(0, 0, 0);
      r.sleeves[k].scale.y = 1;
      hand.position.set(0, 0, 0);
      hand.quaternion.identity();
      hand.scale.setScalar(1);
    });
  }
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
      } else if (m.geometry.type === 'SphereGeometry') {
        best = Math.min(best, m.getWorldPosition(onPart).distanceTo(eyeAt) - g.radius * m.matrixWorld.getMaxScaleOnAxis());
      } else {
        // Sculpted meshes have no primitive radius. A conservative bound
        // in the part's own frame also follows the two independent jaws.
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        inPart.copy(eyeAt).applyMatrix4(toPart.copy(m.matrixWorld).invert());
        const box = m.isSkinnedMesh && m.boundingBox ? m.boundingBox : m.geometry.boundingBox;
        box.clampPoint(inPart, onPart).applyMatrix4(m.matrixWorld);
        best = Math.min(best, onPart.distanceTo(eyeAt));
      }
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
  function reset({ vanOpen: open = true, crateOpen: loose = false } = {}) {
    vanOpen = open;
    crateOpen = loose;
    rigs[0].heldByBeam(false);
    st.forEach((s, i) => Object.assign(s, rest(i)));
    for (const r of rigs) {
      r.body.rotation.set(0, 0, 0);
      r.jaw?.rotation.set(0, 0, 0);
      r.jaw?.scale.setScalar(1);
      r.stalk?.scale.setScalar(1);
      r.lean?.rotation.set(0, 0, 0);
      r.root.scale.setScalar(1);
    }
    armsBack(rigs[0]);
    rigs[0].root.rotation.set(0, faces0(0), 0, 'YXZ');
    rigs[0].plant(0);
    rigs[0].neck.rotation.set(0, 0, 0);
    for (const leg of rigs[0].legs) leg.rotation.x = 0;
    rigs[0].expression();
    const lamp = rigs[1];
    for (const joint of [lamp.neck, lamp.n2, lamp.n3, lamp.stalk, ...lamp.arms]) joint.rotation.set(0, 0, 0);
    lamp.restLure();
    lamp.expression();
    rigs[2].resetPose();
    dark();
  }
  // the catch is over, or the picture has gone black: the spill is put out
  function dark() { focusCatch(); beamScale = 1; spill.intensity = 0; spill.position.set(0, -50, 0); }
  // The spill is the flashlight's own light: it burns only while the flashlight that is drawn is on. The picture tells it, after the
  // lunge has set it (applyView in src/main.js). In the flat game the two are always the same; in a headset a check can leave the
  // flashlight out of a picture, and the spill then goes with it.
  function flashlightDrawn(on) { if (!on) spill.intensity = 0; return beamScale; }
  return { group, rigs, step, place, contactPose, lunge, prepareLunge, dark, flashlightDrawn, reset, leaveOut, face, keep, onCamera, heights: [0, 1, 2].map(tallOf) };
}
