import * as THREE from 'three';

// The VR session: in and out of the headset, and the rig the headset's view hangs from.
// The headset reports the head (and later the hands) in its own floor space: 1 unit is 1 metre, y up, the floor at 0.
// `rig` is that floor space stood in the museum. In VR the game's camera is a child of the rig, so three.js places
// both eyes from the headset's own numbers; out of VR the camera goes back to where it was, a child of the scene.

export function makeSession({ renderer, scene, camera }) {
  const rig = new THREE.Group();
  rig.name = 'xr rig';
  scene.add(rig);
  let session = null, wanted = false;
  const listeners = { before: [], enter: [], leave: [] };

  const supported = async () => {
    // A cross-origin preview can expose navigator.xr but withhold tracking.
    // Don't ask it for VR when the browser already knows the answer.
    try {
      const policy = document.permissionsPolicy ?? document.featurePolicy;
      const tracking = 'xr-spatial-tracking';
      if (policy?.features?.().includes(tracking) && policy.allowsFeature?.(tracking) === false) return false;
      return !!navigator.xr && await navigator.xr.isSessionSupported('immersive-vr');
    } catch { return false; }
  };

  function ended() {
    session = null; wanted = false;
    scene.add(camera);                      // back to the flat game's camera
    camera.position.set(0, 0, 0); camera.quaternion.identity(); camera.scale.set(1, 1, 1);
    for (const f of listeners.leave) f();
  }

  async function enter() {
    if (session || wanted) return false;
    wanted = true;
    try {
      // floor-level tracking: the headset's own height above the real floor is the player's eye height
      const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
      for (const f of listeners.before) f(s);   // the last moment the drawing size may still be changed
      renderer.xr.enabled = true;
      renderer.xr.setReferenceSpaceType('local-floor');
      await renderer.xr.setSession(s);
      session = s;
      s.addEventListener('end', ended);
      rig.add(camera);
      for (const f of listeners.enter) f(s);
      return true;
    } catch (e) {
      wanted = false;
      throw e;
    }
  }

  async function leave() {
    if (session) await session.end();       // `ended` runs on the session's own end event, however it ends
    return true;
  }

  return {
    rig, supported, enter, leave,
    get presenting() { return !!session && renderer.xr.isPresenting; },
    get session() { return session; },
    on(what, f) { listeners[what].push(f); },
  };
}
