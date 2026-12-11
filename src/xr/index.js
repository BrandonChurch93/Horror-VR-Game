import * as THREE from 'three';
import { makeSession } from './session.js';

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

  session.on('enter', () => {
    tierBefore = game.tier();
    if (tierBefore !== 'quest') game.setTier('quest');     // straight to the headset, graded inside the materials
    // the headset's floor is stood where the flat player stands, facing the way the flat player faces
    const b = game.player.state;
    session.rig.position.set(b.x, 0, b.z);
    session.rig.rotation.set(0, b.yaw, 0);
  });
  session.on('leave', () => {
    if (tierBefore && tierBefore !== 'quest') game.setTier(tierBefore);
    tierBefore = null;
    button.textContent = 'Enter VR';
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
  function frame() {
    if (!session.presenting) return false;
    renderer.info.reset();
    renderer.clear();
    renderer.render(scene, camera);
    if (probeWanted) { const done = probeWanted; probeWanted = null; done(readEyes()); }
    return true;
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
    return {
      presenting: session.presenting, views: session.presenting ? renderer.xr.getCamera().cameras.length : 0, tier: game.tier(), step: game.clock.step,
      head: head(),
      rig: { x: session.rig.position.x, y: session.rig.position.y, z: session.rig.position.z, yaw: THREE.MathUtils.radToDeg(session.rig.rotation.y) },
      canvas: { width: renderer.domElement.width, height: renderer.domElement.height },
    };
  }
  window.__gameXR = {
    enter: () => session.enter(), leave: () => session.leave(), state,
    probe: () => new Promise((res, rej) => { probeWanted = res; setTimeout(() => rej(new Error('no headset frame was drawn in 60 s')), 60000); }),
  };

  return { frame, session };
}
