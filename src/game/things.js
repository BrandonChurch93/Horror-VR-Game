import * as THREE from 'three';

// Grey-box stand-ins for everything the night's rules name that the plain rooms do not draw: the 16 light switches and the room
// lights, the 12 faults, the 23 hiding spots (the shut ones boarded), the 33 noise makers, the 9 cameras, and the chain on the
// front doors. Drawn in a night only; never in capture frames.
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const flat = (color) => new THREE.MeshBasicMaterial({ color });
const solid = (color, glow = 0) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, emissive: color, emissiveIntensity: glow });

export function buildThings({ map, nav, rules, body }) {
  const group = new THREE.Group(); group.name = 'night things';
  const st = rules.stage, roomOf = Object.fromEntries(map.rooms.map((r) => [r.id, r]));
  const topAt = (x, z) => map.furn.reduce((h, f) => (f.shape === 'rect' ? x >= f.x0 && x <= f.x1 && z >= f.y0 && z <= f.y1 : Math.hypot(x - f.cx, z - f.cy) <= f.r) ? Math.max(h, f.h) : h, 0);

  // ---- light switches: a plate on the wall with a small green tell-tale, so it can be found in the dark
  const switches = nav.switches.map((s) => {
    const g = new THREE.Group(); g.position.set(s.x, 1.25, s.y);
    g.add(box(0.14, 0.2, 0.14, solid('#8d8a82', 0.04)));
    const dot = box(0.045, 0.045, 0.16, flat('#3dff7a')); dot.position.y = 0.05; g.add(dot);
    group.add(g);
    return { g, dot, room: s.room };
  });

  // ---- room lights: a pool of plain lamps, moved to the rooms that are lit (a fixed number, so the picture's shaders never change)
  const lampSpots = {};
  for (const r of map.rooms) {
    lampSpots[r.id] = [];
    for (const [x0, z0, x1, z1] of r.rects) {
      const nx = Math.max(1, Math.round((x1 - x0) / st.lamp.span)), nz = Math.max(1, Math.round((z1 - z0) / st.lamp.span));
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) lampSpots[r.id].push([x0 + (x1 - x0) * (i + 0.5) / nx, Math.min(r.ceil - 0.5, 5), z0 + (z1 - z0) * (j + 0.5) / nz]);
    }
  }
  const pool = [];
  for (let i = 0; i < st.lamp.pool; i++) { const p = new THREE.PointLight(st.lamp.color, 0, st.lamp.reach, 2); p.position.set(0, -50, 0); group.add(p); pool.push(p); }
  const fittings = [];      // a glowing fitting under every lamp spot, so a lit room shows as lit from far off
  const fittingOn = flat('#ffe9c4'), fittingOff = solid('#3a3835');
  for (const id of Object.keys(lampSpots)) for (const [x, y, z] of lampSpots[id]) { const f = box(0.9, 0.06, 0.25, fittingOff); f.position.set(x, Math.min(roomOf[id].ceil - 0.05, y + 0.45), z); group.add(f); fittings.push({ f, room: id }); }

  // ---- faults: a box where the hand works; red and blinking while broken. Two faults are lights of their own.
  const faults = nav.jobs.map((j) => {
    const q = map.jobs.find((m) => m.code === j.code), g = new THREE.Group(); g.position.set(q.wx ?? j.x, 1.25, q.wy ?? j.y);
    const mat = solid('#4a4640', 0.03), b = box(0.34, 0.44, 0.34, mat); g.add(b);
    const tell = box(0.1, 0.1, 0.36, flat('#200000')); tell.position.y = 0.12; g.add(tell);
    group.add(g);
    return { code: j.code, g, tell };
  });
  const beacon = new THREE.PointLight('#ff9a1f', 0, 16, 2), strobe = new THREE.PointLight('#e8f0ff', 0, 24, 2);
  { const d = nav.jobs.find((j) => j.code === 'J5'); beacon.position.set(d.x, 2.6, d.y); const a = roomOf.armour.rects[0]; strobe.position.set((a[0] + a[2]) / 2, roomOf.armour.ceil - 0.6, (a[1] + a[3]) / 2); }
  group.add(beacon, strobe);
  // water on the floor of the rooms a burst pipe or a running tap floods
  const water = {};
  for (const r of map.rooms) {
    const g = new THREE.Group(); g.visible = false;
    for (const [x0, z0, x1, z1] of r.rects) { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.3, z1 - z0 - 0.3), new THREE.MeshStandardMaterial({ color: '#2a4a66', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.45, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); g.add(m); }
    group.add(g); water[r.id] = g;
  }

  // ---- hiding spots: a frame at the way in. Open: a dull green mark. Shut tonight: boards nailed across.
  const hides = body.hides.map((h) => {
    const g = new THREE.Group(), dx = h.x - h.ex, dz = h.z - h.ez, d = Math.hypot(dx, dz) || 1;
    g.position.set(h.ex + (dx / d) * Math.min(0.5, d * 0.5), 0, h.ez + (dz / d) * Math.min(0.5, d * 0.5)); g.rotation.y = Math.atan2(dx, dz);
    const tall = h.posture === 'crouch' ? 0.9 : 1.9;
    const open = new THREE.Group(), shut = new THREE.Group();
    const frame = solid('#2f5a3a', 0.25);
    for (const sx of [-0.4, 0.4]) { const p = box(0.06, tall, 0.06, frame); p.position.set(sx, tall / 2, 0); open.add(p); }
    { const p = box(0.86, 0.06, 0.06, frame); p.position.set(0, tall, 0); open.add(p); }
    const wood = solid('#7a5a36', 0.06);
    for (const [y, tilt] of [[tall * 0.3, 0.22], [tall * 0.55, -0.18], [tall * 0.8, 0.12]]) { const p = box(1.0, 0.14, 0.05, wood); p.position.set(0, y, 0); p.rotation.z = tilt; shut.add(p); }
    for (const sx of [-0.4, 0.4]) { const p = box(0.06, tall, 0.06, wood); p.position.set(sx, tall / 2, 0); shut.add(p); }
    shut.visible = false; g.add(open, shut); group.add(g);
    return { g, open, shut };
  });

  // ---- noise makers: a small block where the thing stands (on its furniture, or on the floor)
  const tint = { shatter: '#b9d4e6', clang: '#8c949c', clatter: '#8a6a48', lure: '#d8c040', auto: '#5a6068' };
  const makers = body.makers.map((m) => {
    const base = topAt(m.x, m.z), size = m.kind === 'auto' ? [0.7, 0.04, 0.7] : m.kind === 'lure' ? [0.26, 0.2, 0.18] : [0.26, 0.3, 0.26];
    const mesh = box(...size, solid(tint[m.kind], 0.06)); mesh.castShadow = true;
    const shards = box(0.5, 0.03, 0.5, solid(tint[m.kind], 0.04)); shards.visible = false;
    mesh.position.set(m.x, base + size[1] / 2, m.z); group.add(mesh, shards);
    return { mesh, shards, base, half: size[1] / 2 };
  });

  // ---- cameras: a small box high on the wall with a red light that blinks while it records
  const cams = map.cams.map((c) => {
    const g = new THREE.Group(); g.position.set(c.x, c.h, c.y);
    g.add(box(0.2, 0.14, 0.2, solid('#2c2c30', 0.03)));
    const led = box(0.05, 0.05, 0.22, flat('#ff2020')); led.position.y = -0.03; g.add(led);
    group.add(g);
    return { g, led };
  });

  // ---- the chain on the front doors
  const chain = new THREE.Group(); chain.name = 'front door chain';
  { const l = map.rooms.find((r) => r.id === 'lobby').rects.reduce((a, b) => (b[3] > a[3] ? b : a)); chain.userData.at = [(l[0] + l[2]) / 2, l[3] - map.wall - 0.06];
    for (let i = 0; i < 9; i++) { const link = box(0.16, 0.07, 0.07, solid('#9a9aa0', 0.12)); link.position.set((i - 4) * 0.17, Math.sin(i / 8 * Math.PI) * -0.18, 0); link.rotation.z = (i % 2) * 0.6; chain.add(link); }
    const lock = box(0.16, 0.2, 0.09, solid('#b08d3c', 0.15)); lock.position.set(0, -0.3, 0); chain.add(lock);
    chain.position.set(chain.userData.at[0], 1.15, chain.userData.at[1]); group.add(chain); }

  // The state of the night onto the stand-ins. s: the session; t: seconds of the night; drop: 0 to 1, how far the chain has fallen
  function show(s, t, drop = 0) {
    const night = s.night, F = night.F, R = s.R;
    const blink = (t * 2) % 1 < 0.5;
    switches.forEach((w) => { const r = R[w.room], on = night.roomLitEff(r), rest = !night.roomLit[r] && t < night.coolUntil[r]; w.dot.material.color.set(on ? '#fff2c0' : F.dark ? '#301010' : rest ? '#ff8a20' : '#3dff7a'); });
    // lamps to the lit rooms nearest the player first
    const b = body.state, lit = [];
    for (const r of map.rooms) if (night.roomLitEff(R[r.id])) for (const p of lampSpots[r.id]) lit.push([Math.hypot(p[0] - b.x, p[2] - b.z), p]);
    lit.sort((a, c) => a[0] - c[0]);
    pool.forEach((p, i) => { if (i < lit.length) { p.position.set(...lit[i][1]); p.intensity = st.lamp.candela; } else if (p.intensity) { p.intensity = 0; p.position.set(0, -50, 0); } });
    for (const f of fittings) f.f.material = night.roomLitEff(R[f.room]) ? fittingOn : fittingOff;
    const broken = new Set(night.jobs.filter((j) => j.fixedAt < 0).map((j) => j.code)), fixed = new Set(night.jobs.filter((j) => j.fixedAt >= 0).map((j) => j.code));
    for (const f of faults) f.tell.material.color.set(broken.has(f.code) ? (blink ? '#ff2a1a' : '#400000') : fixed.has(f.code) ? '#30d060' : '#200000');
    beacon.intensity = broken.has('J5') ? 10 * (0.55 + 0.45 * Math.sin(t * 6.3)) : 0;
    strobe.intensity = F.strobe && (t % 1.2) < 0.6 ? 90 : 0;         // the rules light the Armour hall for the same 0.6 s of every 1.2
    for (const r of map.rooms) water[r.id].visible = !!(F.water && F.water.includes(R[r.id]));
    hides.forEach((h, i) => { h.open.visible = night.hideOpen[i] === 1; h.shut.visible = !h.open.visible; });
    body.makers.forEach((m, i) => {
      const v = makers[i], home = !m.moved;
      v.mesh.visible = !m.broken; v.shards.visible = m.broken;
      v.mesh.position.set(m.x, (home ? v.base : m.y) + v.half, m.z); v.shards.position.set(m.x, (home ? v.base : 0) + 0.02, m.z);
    });
    for (const c of cams) c.led.visible = !F.nocam && (t % 2) < 1.6;
    const e = drop * drop; chain.position.y = 1.15 - 1.1 * e; chain.rotation.x = e * 1.3;
  }
  return { group, show };
}
