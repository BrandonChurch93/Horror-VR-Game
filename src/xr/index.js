import * as THREE from 'three';
import { makeSession } from './session.js';
import { makeInput } from './input.js';
import { makeBody } from './body.js';
import { makeHands } from './hands.js';
import { XR, readOptions } from './numbers.js';
import sightUrl from '../../data/sight.u8?url';

// The game in VR. src/main.js calls installXR() once in live play and asks frame() at the top of its loop:
// while a headset session runs, frame() draws both eyes and answers true, and the flat game's own drawing is skipped.
// Nothing here runs in capture mode: a recorded frame never passes through this file.
//
// game: what main.js hands over (see the HOOK lines there):
//   renderer, scene, camera, clock     three's renderer, the scene, the flat game's camera, the fixed-step clock
//   setTier(name), tier()              the Play setting: VR is drawn by the path `direct` (the setting `quest`)
//   applyView(view)                    places the flashlight and the dust for one instant
//   player, free, grid, speeds         the flat walker, the free grid and its size, the paces from the rules
//   note                               the line of text at the foot of the page

export function installXR(game) {
  const { renderer, scene, camera } = game;
  const session = makeSession({ renderer, scene, camera });
  let tierBefore = null;
  readOptions();
  const input = makeInput(), wish = input.wish;
  const body = makeBody({ free: game.free, sight: null, grid: game.grid, speeds: game.speeds });
  // which things cannot be seen over (walls, tall cases); until it is read, whatever is not free to walk counts as a wall
  fetch(sightUrl).then((r) => r.arrayBuffer()).then((b) => body.setSight(new Uint8Array(b))).catch(() => {});
  const hands = makeHands({ rig: session.rig, scene, solid: body.solid });
  const torch = scene.children.find((o) => o.isSpotLight);   // the game's flashlight, read back by the check only

  // the darkness: a small black ball about the head, clear until the head goes where the body cannot (body.js)
  const dark = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  dark.renderOrder = 999; dark.frustumCulled = false; dark.visible = false; dark.name = 'xr dark';
  camera.add(dark);

  let placed = false;
  session.on('before', () => {
    tierBefore = game.tier();
    if (tierBefore !== 'quest') game.setTier('quest');     // straight to the headset, graded inside the materials
  });
  session.on('enter', () => {
    input.reset(); hands.reset(); placed = false;
    wish.flashlight = !!game.player.state.torch;
  });
  session.on('leave', () => {
    if (tierBefore && tierBefore !== 'quest') game.setTier(tierBefore);
    tierBefore = null;
    button.textContent = 'Enter VR';
    dark.visible = false; hands.reset();
    // the flat player goes on from where the VR body stands, facing the way the head faced
    const p = game.player.state, b = body.state;
    if (placed) { p.x = p.px = b.x; p.z = p.pz = b.z; p.yaw = b.look; p.pitch = 0; p.torch = wish.flashlight; }
    session.rig.position.set(0, 0, 0); session.rig.rotation.set(0, 0, 0);
  });

  // the way in from the page; the title screen's own button comes with the night builder's flow
  const button = document.createElement('button');
  button.id = 'enter-vr';
  button.textContent = 'Enter VR';
  button.style.cssText = 'position:fixed;right:16px;bottom:14px;padding:10px 16px;font:inherit;color:#d8d2c4;background:#1c1a17;border:1px solid #6b6557;border-radius:4px;cursor:pointer;display:none';
  button.addEventListener('click', () => {
    if (session.presenting) session.leave();
    else session.enter().then(() => { button.textContent = 'Leave VR'; }).catch((e) => { if (game.note) game.note.textContent = 'Could not enter VR: ' + e.message; });
  });
  document.body.appendChild(button);
  session.supported().then((yes) => { if (yes) button.style.display = 'block'; });

  // one frame in the headset
  const _hq = new THREE.Quaternion(), _he = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), _w = new THREE.Vector3();
  function frame(dt) {
    if (!session.presenting) return false;
    const f = renderer.xr.getFrame(), space = renderer.xr.getReferenceSpace();
    const pose = f && space ? f.getViewerPose(space) : null;
    if (pose) {
      const t = pose.transform;
      _he.setFromQuaternion(_hq.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w));
      body.setHead(t.position.x, t.position.y, t.position.z, _he.y, _he.x);
      if (!placed) { const p = game.player.state; body.place(p.x, p.z, p.yaw); placed = true; }
    }
    if (placed) {
      input.read(session.session, f, space);
      game.clock.feed(dt, () => { body.step(wish); hands.step(wish); });
      const r = body.rig(game.clock.alpha);
      session.rig.position.set(r.x, r.y, r.z);
      session.rig.rotation.set(0, r.yaw, 0);
      session.rig.updateMatrixWorld(true);
      hands.frame(wish, game.clock.seconds + game.clock.alpha / 60);
      flashlight();
      const d = body.state.dark;
      dark.visible = d > 0.001; dark.material.opacity = d;
    }
    renderer.info.reset();
    renderer.clear();
    renderer.render(scene, camera);
    if (probeWanted) { const done = probeWanted; probeWanted = null; done(readEyes()); }
    return true;
  }

  // The game's own flashlight, held where the right hand is and pointed where it points.
  // With no right controller it sits beside the head as in the flat game.
  function flashlight() {
    const h = wish.hands.right, b = body.state;
    let pos, aim;
    if (h) {
      pos = _v.set(h.pos[0], h.pos[1], h.pos[2]).applyMatrix4(session.rig.matrixWorld).toArray();
      aim = _w.set(h.pos[0] + h.aim[0] * 10, h.pos[1] + h.aim[1] * 10, h.pos[2] + h.aim[2] * 10).applyMatrix4(session.rig.matrixWorld).toArray();
    } else {
      const e = _he.set(b.head.pitch, b.head.yaw, 0);
      pos = _v.set(0.22, -0.2, -0.1).applyEuler(e).add(_w.set(b.head.x, b.head.y, b.head.z)).applyMatrix4(session.rig.matrixWorld).toArray();
      aim = _w.set(0, 0, -10).applyEuler(e).add(_v.set(b.head.x + 0.22, b.head.y - 0.2, b.head.z)).applyMatrix4(session.rig.matrixWorld).toArray();
    }
    // applyView also writes the camera; three.js puts the camera back on the head when it draws, so the camera is handed its own numbers
    game.applyView({ t: game.clock.seconds + game.clock.alpha / 60, pos: camera.position.toArray(), pitch: camera.rotation.x, yaw: camera.rotation.y, fov: camera.fov, torch: { on: wish.flashlight, pos, aim } });
  }

  // ---- for the check `npm run xrtest`: what the headset was given, in numbers ----
  let probeWanted = null;
  const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
  function readEyes() {
    const gl = renderer.getContext(), s = session.session;
    const layer = s.renderState.baseLayer, pose = renderer.xr.getFrame().getViewerPose(renderer.xr.getReferenceSpace());
    renderer.state.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
    const eyes = pose.views.map((view) => {
      const vp = layer.getViewport(view);
      const px = new Uint8Array(vp.width * vp.height * 4);
      gl.readPixels(vp.x, vp.y, vp.width, vp.height, gl.RGBA, gl.UNSIGNED_BYTE, px);
      let sum = 0, lit = 0, h = 2166136261 >>> 0;
      for (let i = 0; i < px.length; i += 4) {
        const v = px[i] + px[i + 1] + px[i + 2];
        sum += v; if (v > 24) lit++;
        h ^= v; h = Math.imul(h, 16777619);
      }
      return { eye: view.eye, x: vp.x, y: vp.y, width: vp.width, height: vp.height, mean: sum / (px.length / 4) / 3, lit: lit / (px.length / 4), hash: (h >>> 0).toString(16), px };
    });
    // how unlike the two pictures are: the mean difference of the same pixel in each eye, 0..255
    let unlike = null;
    if (eyes.length === 2 && eyes[0].px.length === eyes[1].px.length) {
      let d = 0; const a = eyes[0].px, b = eyes[1].px;
      for (let i = 0; i < a.length; i += 4) d += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
      unlike = d / (a.length / 4) / 3;
    }
    for (const e of eyes) delete e.px;
    return { eyes, unlike };
  }
  // The head is read from the two eye cameras the pictures are drawn from: half way between them.
  // three.js keeps the game's one camera a little behind the head in VR (so that its view holds both eyes' views,
  // for culling); `behind` is that distance. Anything that needs the head's place must not read camera.position.
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _s = new THREE.Vector3();
  function head() {
    const cams = session.presenting ? renderer.xr.getCamera().cameras : [];
    if (cams.length === 2) {
      _a.setFromMatrixPosition(cams[0].matrixWorld); _b.setFromMatrixPosition(cams[1].matrixWorld);
      cams[0].matrixWorld.decompose(_p, _q, _s);
      _p.addVectors(_a, _b).multiplyScalar(0.5);
    } else { camera.getWorldPosition(_p); camera.getWorldQuaternion(_q); _a.copy(_p); _b.copy(_p); }
    _e.setFromQuaternion(_q);
    return { x: _p.x, y: _p.y, z: _p.z, yaw: THREE.MathUtils.radToDeg(_e.y), pitch: THREE.MathUtils.radToDeg(_e.x), roll: THREE.MathUtils.radToDeg(_e.z), eyesApart: _a.distanceTo(_b), behind: camera.getWorldPosition(_s).distanceTo(_p) };
  }
  function state() {
    const b = body.state;
    return {
      presenting: session.presenting, views: session.presenting ? renderer.xr.getCamera().cameras.length : 0, tier: game.tier(), step: game.clock.step,
      head: head(),
      rig: { x: session.rig.position.x, y: session.rig.position.y, z: session.rig.position.z, yaw: THREE.MathUtils.radToDeg(session.rig.rotation.y) },
      body: { x: b.x, z: b.z, shownX: b.px + (b.x - b.px) * game.clock.alpha, shownZ: b.pz + (b.z - b.pz) * game.clock.alpha, eye: b.eye, standing: b.standing, crouched: b.crouched, pace: b.pace, moving: b.moving, stepped: b.stepped, lean: b.lean, dark: b.dark, look: THREE.MathUtils.radToDeg(b.look), turned: THREE.MathUtils.radToDeg(b.turned), free: body.ok(b.x, b.z) },
      wish: { pace: wish.pace, turn: wish.turn, crouch: wish.crouch, flashlight: wish.flashlight, grab: wish.grab, use: wish.use, tablet: wish.tablet, hands: (wish.hands.left ? 1 : 0) + (wish.hands.right ? 1 : 0) },
      hands: { near: hands.state.near, held: hands.state.held, flying: !!hands.state.flying, last: hands.state.last, fixFor: hands.state.fixFor, left: hands.state.hand, tabletShown: hands.shapes.tablet.visible, leftShown: hands.shapes.left.visible, rightShown: hands.shapes.right.visible },
      acts: JSON.parse(JSON.stringify(wish.acts)),
      torch: torch ? { on: torch.visible, pos: torch.position.toArray(), aim: torch.target.position.toArray() } : null,
      flat: { x: game.player.state.x, z: game.player.state.z, yaw: THREE.MathUtils.radToDeg(game.player.state.yaw) },
      canvas: { width: renderer.domElement.width, height: renderer.domElement.height },
    };
  }
  window.__gameXR = {
    enter: () => session.enter(), leave: () => session.leave(), state,
    probe: () => new Promise((res, rej) => { probeWanted = res; setTimeout(() => rej(new Error('no headset frame was drawn in 60 s')), 60000); }),
    // resolves once the game has gone on `steps` steps of 1/60 s (the check measures speeds against the game's own time)
    after: (steps) => new Promise((res) => { const to = game.clock.step + steps; const t = setInterval(() => { if (game.clock.step >= to) { clearInterval(t); res(state()); } }, 5); }),
    place: (x, z, lookDeg = 180) => { body.place(x, z, THREE.MathUtils.degToRad(lookDeg)); return state(); },
    numbers: XR,
    things: (list) => hands.setThings(list),      // the things a hand can take or use; the game hands its own list over
    take: () => input.take(),
  };

  return { frame, session, input, body, hands, setThings: (list) => hands.setThings(list) };
}
