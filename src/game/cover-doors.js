import * as THREE from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';
import { cutLockerFront, locker, lockerFront, staffLocker, staffFront } from './office-locker.js';
import { buildSprayBooth } from './spray-booth.js';
import { buildBoilerGap } from './boiler-gap.js';
import { buildCleanersCupboard } from './cleaners-cupboard.js';
import { buildSarcophagus } from './sarcophagus.js';
import { gildedShrine, cutGildedShrine, buildGildedShrine } from './gilded-shrine.js';
import { buildGalleryCurtain } from './gallery-curtain.js';
import { confessional, cutConfessional, buildConfessional } from './confessional.js';
import { wardrobe, cutWardrobe, buildWardrobe } from './wardrobe.js';
import { buildStorageSheets } from './storage-sheets.js';
import { buildCampaignTent } from './campaign-tent.js';
import { buildCloakroom } from './cloakroom.js';
import { buildScaffoldSheets } from './scaffold-sheets.js';
import { looseCrate, cutLooseCrate, buildLooseCrate } from './loose-crate.js';
import { courtCrate, cutCourtCrate, buildCourtCrate } from './court-crate.js';
import { buildKeeperDoor } from './keeper-door.js';
import { buildStallFront } from './stall-front.js';

// Replace the solid skin only in the two room meshes we know. Keep the
// roof, adjoining partitions, head rail, and all their baked lighting.
// If the room is missing or has been rebuilt, keep the old cover intact.
function cutDoor(g, box) {
  const pos = g?.attributes?.position, idx = g?.index;
  if (!pos || !idx || g.groups.length) return false;
  const keep = [];
  let front = 0, side = 0;
  for (let i = 0; i < idx.count; i += 3) {
    let a = true, b = box;
    for (let j = i; j < i + 3; j++) {
      const k = idx.getX(j), x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k);
      if (box) {
        const within = y >= -0.001 && y <= 2.051;
        a &&= within && Math.abs(z - 14.5) < 0.001 && x >= 0.299 && x <= 1.501;
        b &&= within && Math.abs(x - 0.3) < 0.001 && z >= 13.299 && z <= 14.501;
      } else {
        a &&= x >= 36.139 && x <= 36.861 && z >= 38.399 && z <= 38.429 && y >= -0.001 && y <= 1.951;
      }
    }
    if (a) front++;
    else if (b) side++;
    else keep.push(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
  }
  if (box ? front !== 2 || side !== 2 : front !== 38) return false;
  g.setIndex(keep);
  return true;
}

const watch = {
  name: 'Sentry box', depth: 0.515, base: 0.018, crown: 2.55, signWidth: 0.94,
  stile: '#865336', shade: '#372523', paint: '#752832', inset: '#521d27',
  metal: '#9d7142', rim: '#ecc17c', shadow: '#382422', patina: '#59412e',
};
const stall = {
  name: 'Middle stall', depth: 0.604, base: 0.15,
  stile: '#3a5956', shade: '#142a2a', paint: '#46716a', inset: '#345954',
  metal: '#81908c', rim: '#cbd0c4', shadow: '#1f2d32', patina: '#455b58',
};
const radius = 0.36, sill = 1.395, brow = 1.83;
const sides = [-1, 1];

function finish(p, name, grain = null, trim = false) {
  const m = p.finish(name, {
    metalness: trim ? 0.37 : 0, roughness: trim ? 0.41 : grain ? 0.84 : 0.63,
    emissive: trim ? '#130f09' : '#080909', map: grain,
  });
  if (grain) {
    const { position: v, uv } = m.geometry.attributes;
    for (let i = 0; i < v.count; i++) uv.setXY(i, v.getX(i) + v.getZ(i) + 0.52, v.getY(i) + 0.24);
  }
  floorLit(m.material);
  m.receiveShadow = true;
  return m;
}

// Small fittings are seen mainly in silhouette. Keep the full round
// profile for what the player actually takes in their palm.
function stud(p, color, x, y, z, r, length, upright = false) {
  const g = new THREE.CylinderGeometry(r, r, length, 8);
  if (!upright) g.rotateX(Math.PI / 2);
  p.add(g, color, x, y, z);
}

// The last niche is two metres tall. Mount the legend on two straps
// above the gable to clear it on the run. The green lamps sit on the
// fixed stiles, outside both the door swing and the low corner slit.
function watchLamps(root) {
  const brass = hardware(root), glass = hardware(root);
  for (const side of sides) {
    const x = side * .468;
    brass.box(watch.patina, x, 1.54, .615, .121, .854, .044);
    brass.box(watch.metal, x, 1.54, .64, .088, .791, .017);
    brass.box(watch.shadow, x, 1.54, .651, .069, .66, .018);
    glass.add(new THREE.CylinderGeometry(.024, .024, .522, 8), '#7ec59e', x, 1.54, .669);
    for (const s of sides) {
      stud(brass, watch.metal, x, 1.54 + s * .278, .669, .039, .048, true);
      stud(brass, watch.rim, x, 1.54 + s * .26, .669, .041, .011, true);
      stud(brass, watch.rim, x, 1.54 + s * .362, .65, .016, .019);
      stud(brass, watch.patina, x, 1.54 + s * .17, .669, .028, .014, true);
    }
    brass.box(watch.patina, x, 2.199, .615, .084, .48, .044);
    brass.box(watch.metal, x, 2.199, .64, .046, .48, .018);
    for (const y of [2.025, 2.342]) stud(brass, watch.rim, x, y, .65, .015, .017);
    brass.box(watch.rim, 0, watch.crown + side * .145, .695, .998, .014, .052);
  }
  finish(brass, 'Sentry box · lamp cages', null, true);
  const lamps = finish(glass, 'Sentry box · lamps');
  return on => lamps.material.emissive.setHex(on ? 0x499b77 : 0x080909);
}

// Local +Z points out of cover. In the box the low opening wraps around
// the guard's right: a crawling Listener can pass close to this corner.
function lining(root, s, oak) {
  const p = hardware(root), d = s.depth;
  if (s === watch) {
    const board = (x, y, z, w, h, depth) => p.box(s.stile, x, y, z, w, h, depth);
    board(0, 1.02, -0.58, 1.18, 2.04, 0.034);
    board(0.58, 1.02, 0, 0.034, 2.04, 1.18);
    board(0, 2.03, 0, 1.2, 0.04, 1.2);
    board(0.48, 1.025, 0.55, 0.24, 2.05, 0.1);
    board(-0.58, 1.025, -0.15, 0.04, 2.05, 0.9);
    for (const [bottom, top] of [[0, 0.47], [1, 2.05]]) {
      board(-0.58, (bottom + top) / 2, 0.447, 0.04, top - bottom, 0.306);
      board(-0.48, (bottom + top) / 2, 0.55, 0.24, top - bottom, 0.1);
    }
    for (const y of [0.46, 1.01]) {
      p.box(s.shade, -0.566, y, 0.439, 0.068, 0.027, 0.32);
      p.box(s.shade, -0.466, y, 0.544, 0.21, 0.027, 0.124);
    }
    for (const sign of sides) {
      for (let i = 0; i < 5; i++) {
        const z = i * 0.196 - 0.54;
        p.box(s.shade, sign * 0.554, 1.018, z, 0.023, 2.036, 0.017);
      }
      for (const x of [0.392, 0.543]) {
        p.box(s.shade, x * sign, 1.53, 0.596, 0.036, 1.04, 0.035);
        p.box(s.stile, x * sign, 1.53, 0.616, 0.024, 1.04, 0.014);
      }
    }
    for (let i = -2; i <= 2; i++) p.box(s.shade, i * 0.19, 1.018, -0.553, 0.018, 2.036, 0.024);
    p.box(s.shade, 0, 2, 0.55, 1.2, 0.1, 0.145);
    p.box(s.stile, 0, 1.953, 0.55, 1.18, 0.02, 0.16);
    p.box(s.shade, 0, s.crown, .658, s.signWidth + .046, .294, .124);
  }
  for (const sign of sides) {
    p.box(s.shade, sign * 0.366, 1.035, d - 0.012, 0.031, 1.84, 0.066);
    p.box(s.stile, sign * 0.372, 1.035, d + 0.02, 0.026, 1.84, 0.04);
  }
  if (s === stall) {
    // Returns close the recess from the old front to the moving leaves.
    for (const sign of sides) {
      p.box(s.stile, sign * 0.373, 1.05, 0.65, 0.032, 1.80, 0.102);
      p.box(s.inset, sign * 0.401, 1.05, -0.043, 0.028, 1.80, 1.35);
      for (const y of [0.168, 1.932]) p.box(s.patina, sign * 0.399, y, -0.043, 0.039, 0.034, 1.35);
      for (const z of [-0.68, 0.578]) p.box(s.stile, sign * 0.386, 1.05, z, 0.024, 1.8, 0.044);
    }
    p.box(s.stile, 0, 1.05, -0.704, 0.80, 1.8, 0.026);
    p.box(s.shade, 0, 1.956, 0.646, 0.756, 0.036, 0.122);
    p.box(s.shade, 0, 2.006, 0.704, 0.594, 0.178, 0.032);
  }
  finish(p, s.name + ' · lining', s === watch ? oak : null);
}

function makeLeaf(root, s, side, oak, paint) {
  const pivot = new THREE.Group();
  pivot.name = s.name + (side < 0 ? ' · west hinge' : ' · east hinge');
  pivot.position.set(side * radius, 0, s.depth);
  root.add(pivot);
  const x = -side * radius / 2, top = 1.94;
  const p = hardware(pivot), trim = hardware(pivot), w = radius - 0.004;
  // Neither a centre post nor a fake transparent plane crosses the
  // sightline. The two rails join around the hinge, not at eye height.
  p.box(s.shade, x, (sill + s.base) / 2, 0, w, sill - s.base, 0.034);
  p.box(s.stile, x, (top + brow) / 2, 0, w, top - brow, 0.041);
  p.box(s.stile, -side * 0.019, (sill + brow) / 2, 0, 0.034, brow - sill, 0.041);
  for (const face of sides) {
    for (const [bottom, end] of [[s.base + 0.064, 0.843], [0.886, sill - 0.036]]) {
      const y = (bottom + end) / 2, h = end - bottom;
      p.box(s.paint, x, y, face * 0.019, w - 0.03, h, 0.011);
      p.box(s.inset, x, y, face * 0.025, w - 0.095, h - 0.075, 0.009);
      for (const sign of sides) {
        p.box(s.stile, x + sign * 0.15, y, face * 0.025, 0.02, h, 0.02);
        p.box(s.stile, x, y + sign * (h / 2 - 0.012), face * 0.026, 0.28, 0.024, 0.018);
        if (s === watch) {
          trim.box(s.metal, x + sign * 0.133, y, face * 0.03, 0.005, h - 0.044, 0.006);
          trim.box(s.metal, x, y + sign * (h / 2 - 0.026), face * 0.03, 0.27, 0.005, 0.006);
        }
      }
    }
    if (s === stall) for (let i = 0; i < 5; i++) {
      const y = 0.42 + i * 0.052;
      p.box(s.shade, x, y, face * 0.03, 0.195, 0.022, 0.006);
      p.add(new THREE.BoxGeometry(0.21, 0.029, 0.012).rotateX(-face * 0.46), s.paint, x, y + 0.012, face * 0.039);
    }
    for (const y of [s.base + 0.034, 0.864, sill - 0.018, brow + 0.016]) {
      trim.box(s.patina, x, y, face * 0.024, w, 0.033, 0.025);
      trim.box(s.rim, x, y + 0.012, face * 0.037, w - 0.004, 0.005, 0.004);
      for (const dx of [-0.142, 0.142]) stud(trim, s.metal, x + dx, y - 0.003, face * 0.039, 0.007, 0.007);
    }
  }
  for (const y of [s.base + 0.14, 1.202, 1.889]) {
    stud(trim, s.metal, 0, y, 0.035, 0.018, 0.093, true);
    for (const sign of sides) stud(trim, s.rim, 0, y + sign * 0.043, 0.035, 0.02, 0.009, true);
    trim.box(s.patina, -side * 0.056, y, 0.032, 0.103, 0.034, 0.016);
    stud(trim, s.rim, -side * 0.093, y, 0.043, 0.007, 0.007);
  }
  if (paint) p.finish(pivot.name + ' · panels', paint).receiveShadow = true;
  else finish(p, pivot.name + ' · panels', oak);
  finish(trim, pivot.name + ' · fittings', null, true);
  return pivot;
}

// These doors take the same full-length grip on both faces. The
// shorter returns on other doors put the upper stay across the palm.
const fullPush = s => s === wardrobe || s === confessional || s === locker || s === gildedShrine;

// Both grips are real objects on the door, including on the flat page.
// When the headset supplies a live grip we keep the sockets, move the two
// stays to the actual hand target, and let way.js draw the one lit bar.
function handle(s, inside, y) {
  const root = new THREE.Group();
  const plate = hardware(root), stays = hardware(root), grip = hardware(root);
  const name = s.name + (inside ? ' · push' : ' · pull');
  const face = inside ? -1 : 1;
  const ends = inside && !fullPush(s) ? [-0.091, 0.060] : [-0.094, 0.094];
  for (const dy of ends) {
    stud(plate, s.shadow, 0, dy, face * 0.032, 0.032, 0.018);
    stud(plate, s.metal, 0, dy, face * 0.044, 0.026, 0.011);
    stud(plate, s.rim, 0, dy, face * 0.051, 0.017, 0.006);
    stud(stays, s.metal, 0, dy, 0.5, 0.011, 1);
    stud(stays, s.rim, 0, dy, 0.89, 0.014, 0.085);
  }
  grip.barrel(s.metal, 0, 0, 0, 0.0175, 0.239, true);
  for (const sign of sides) {
    grip.barrel(s.rim, 0, sign * 0.102, 0, 0.021, 0.015, true);
    grip.barrel(s.patina, 0, sign * 0.116, 0, 0.018, 0.009, true);
  }
  const sockets = finish(plate, name + ' sockets', null, true);
  const link = finish(stays, name + ' stays', null, true);
  const bar = finish(grip, name + ' grip', null, true);
  if (!inside && (s === watch || s === stall || s === confessional || s === wardrobe || s === gildedShrine)) {
    // Pale brass on the outside of the door, visible before the headset
    // replaces the bar with its moving grip. The sockets stay on the leaf.
    place.mark = open => {
      bar.material.emissive.setHex(open ? 0x948465 : 0x130f09);
      sockets.material.emissive.setHex(open ? 0x6a4e2f : 0x130f09);
    };
  }
  const target = new THREE.Vector3();
  function place(pivot, side, open, point) {
    if (root.parent !== pivot) pivot.add(root);
    const at = inside ? 0.15 : s === watch ? 0.039 : s.recess ? 0.18 : s.offset ?? 0.205;
    root.position.set(side * (at - (s.hinge ?? radius)), y, -face * (s.recess ?? 0));
    // The accepted pull follows an arc, the push a straight line. Transform
    // either point back into the moving leaf's local frame before fitting.
    if (point) {
      target.copy(point).sub(pivot.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -pivot.rotation.y).sub(root.position);
    } else {
      const length = s.recess ? s.recess + (!inside && s.pull ? s.pull - s.depth : 0)
        : inside ? s.depth - 0.35 : (s.pull ?? (s === watch ? 0.60 : 0.693)) - s.depth;
      target.set(!inside && s === watch ? -side * at : 0, 0, face * (length + (0.08 - length) * open));
    }
    bar.visible = !point;
    bar.position.copy(target);
    link.scale.z = Math.hypot(target.x, target.z);
    link.rotation.y = Math.atan2(target.x, target.z);
  }
  return place;
}

const smooth = (k) => THREE.MathUtils.smoothstep(k, 0, 1);
const full = Math.PI * 0.49;

export function buildCoverDoor(group, mesh, h, oak = null) {
  if (h?.code === 'H21') return buildCloakroom(group, mesh, h);
  if (h?.code === 'H12') return buildCampaignTent(group, mesh, h);
  if (h?.code === 'H16') return buildKeeperDoor(group, mesh, h, oak);
  if (h?.code === 'H13') return buildScaffoldSheets(group, mesh, h, oak);
  if (h?.code === 'H4') return buildStorageSheets(group, mesh, h);
  if (h?.code === 'H19') return buildGalleryCurtain(group, mesh, h);
  if (h?.code === 'H17') return buildSarcophagus(group, mesh, h);
  if (h?.code === 'H5') return buildSprayBooth(group, mesh, h);
  if (h?.code === 'H7') return buildBoilerGap(group, mesh, h);
  if (h?.code === 'H8' || h?.code === 'H10') return buildCleanersCupboard(group, mesh, h);
  const s = { H1: looseCrate, H3: wardrobe, H6: staffLocker, H11: watch, H14: courtCrate, H18: gildedShrine,
    H20: confessional, H22: locker, H23: stall }[h?.code];
  if (!s) return null;
  const box = s === watch, staff = s === staffLocker, isLocker = staff || s === locker;
  const court = s === courtCrate, crate = s === looseCrate, cabinet = s === wardrobe, lattice = s === confessional;
  const shrine = s === gildedShrine, lockable = court || crate || cabinet || lattice || shrine;
  const cut = shrine ? cutGildedShrine(mesh, h)
    : court ? cutCourtCrate(mesh, h) : crate ? cutLooseCrate(mesh, h) : cabinet ? cutWardrobe(mesh, h) : lattice ? cutConfessional(mesh, h)
    : isLocker ? cutLockerFront(mesh, staff) : cutDoor(mesh, box);
  if (!cut) return null;
  const root = new THREE.Group();
  root.name = s.name;
  root.position.set(h.x, 0, h.z);
  root.rotation.y = Math.atan2(h.ex - h.x, h.ez - h.z);
  group.add(root);
  if (!isLocker && !lockable) lining(root, s, oak);
  const light = box && watchLamps(root);
  const paint = s === stall ? buildStallFront(root) : null;
  const bank = shrine ? buildGildedShrine(root) : court ? buildCourtCrate(root, mesh, cut, h, oak)
    : crate ? buildLooseCrate(root, oak) : cabinet ? buildWardrobe(root, oak) : lattice ? buildConfessional(root, oak)
    : staff ? staffFront(root) : isLocker ? lockerFront(root) : null;
  const leaves = bank?.leaves ?? sides.map(side => makeLeaf(root, s, side, oak, paint));
  const leaf = side => leaves[side > 0 ? 1 : 0];
  const pull = handle(s, false, box || staff || lockable ? 1.05 : isLocker ? 1.02 : 1.015), push = handle(s, true, h.eye - 0.30);
  const local = new THREE.Vector3(), badge = new THREE.Vector3();
  let opening = 0, last = 'free', held = 0;
  let outer = box ? 1 : -1, inner = 1;
  function set(k, outsideContact = null, insideContact = null, impact = 0) {
    if (bank?.bolt?.visible) k = 0;
    opening = k;
    const angle = k * full + (bank?.fold?.(impact) ?? 0);
    leaves[0].rotation.y = -angle;
    leaves[1].rotation.y = angle;
    pull(leaf(outer), outer, k, outsideContact);
    push(leaf(inner), inner, k, insideContact);
  }
  function show(b, elapsed = 0, caught = false, light = 'right') {
    if (staff || lockable) {
      outer = light === 'right' ? -1 : 1;
      inner = -outer;
    } else if (s === stall || s === locker) {
      // The pull stays on the room's fixed mark. Put the push bar on
      // the free hand's side even before the headset draws a live grip.
      inner = light === 'right' ? 1 : -1;
    }
    const phase = b?.hidden !== h.i || b.phase === 'free' ? 'free' : caught ? 'caught' : b.phase;
    if (phase !== last) { held = opening; last = phase; }
    if (phase === 'free') set(0);
    else if (caught && isLocker) set(held + (1 - held) * smooth(elapsed / 0.12), null, null, smooth(elapsed / 0.17));
    else if (caught) set(1);
    else if (phase === 'hidden') set(held * (1 - smooth(elapsed / 0.32)));
    else set(held + (1 - held) * smooth(elapsed / 0.19));
  }
  function follow(c, p, panel) {
    const inside = c.mode === 'out';
    local.fromArray(p).sub(root.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -root.rotation.y);
    if (inside) inner = Math.sign(local.x) || inner;
    // The dock and shrine pulls start on the seam. Follow the hand's hinge,
    // not the sign of a near-zero x as the player takes the grip.
    else if (box || crate || shrine) outer = Math.sign(c.pivot[0] - h.x) || outer;
    else if (staff || lockable) outer = Math.sign(local.x) || outer;
    // The locker push is straight out, not around the outside crank.
    // Turn the return leaf far enough to keep the palm inside its channel.
    // The broad wardrobe has a longer moment arm than the grip's
    // short pull arc. Keep its panel behind the player's knuckles.
    const angle = cabinet || crate || court || shrine ? Math.atan2(c.d, s.hinge - Math.abs(local.x))
      : inside && s.hinge ? Math.atan2(c.d, s.hinge - 0.15) : Math.asin(Math.min(1, c.d / radius));
    const arc = c.open ? angle / full : 0;
    set(inside ? Math.max(opening, arc) : arc, inside ? null : local, inside ? local : null);
    if (inside) return;
    // Stamp the moving panel, not a second leaf in front of the glove.
    const pivot = leaf(bank ? -outer : outer);
    if (court) badge.set(outer * (s.hinge-.325), p[1], .03);
    else if (shrine) badge.set(outer * (s.hinge-.27), p[1], .061);
    else if (crate) badge.set(outer * (s.hinge-.234), p[1], .054);
    else if (cabinet) badge.set(outer * (s.hinge-.414), p[1], .054);
    else if (lattice) badge.set(outer * (s.hinge-.17), p[1], .042);
    else if (isLocker) badge.set(outer * s.hinge / 2, p[1], 0.025 - s.recess);
    else badge.set(-outer * (box ? 0.195 : 0.263), p[1], 0.042);
    badge.applyQuaternion(pivot.quaternion).add(pivot.position);
    panel.position.copy(badge).applyQuaternion(root.quaternion).add(root.position);
    panel.rotation.set(0, root.rotation.y + pivot.rotation.y, 0);
    panel.scale.set(box ? 0.218 : 0.164, box ? 0.298 : 0.222, 0.012);
    panel.visible = true;
  }
  set(0);
  return { code: h.code, i: h.i, show, follow, crown: shrine ? 2.025 : court ? 2.185 : crate ? 2.013 : cabinet ? 2.095 : lattice ? 2.265 : box ? s.crown : isLocker ? 1.96 : 2.006,
    signWidth: s.signWidth, fittedPush: fullPush(s),
    mark: box ? (open, inside) => { pull.mark(open); light(open && !inside); } : pull.mark,
    block: lockable ? locked => { bank.bolt.visible = locked; if (locked) set(0); } : undefined,
    state: () => ({ opening, inside: inner, outside: outer, ...(lockable ? { locked: bank.bolt.visible } : {}) }) };
}
