import * as THREE from 'three';
import MEASURE from '../../config/measure.json';
import SHOW from '../../config/showcase.json';
import { makeProbe } from '../core/probe.js';

// The probe in the headset (R62). On a probe page (?mode=live&probe=1) the page walks the probe's fixed walk on the
// screen (src/core/probe.js, src/core/start.js). When a headset is put on there, the same walk is walked in the headset:
// the head is stood at each picture's place, both eyes are drawn, the time the headset gave that frame is counted, and
// at the end the probe's own words are shown on a board in the world (words.js) and, after the headset is off, on the page.
// The sums and the words are the probe's own (makeProbe): nothing is counted or worded a second time here.
//
// What differs from the walk on the screen:
//   - The counts are of a whole headset frame (both eyes and the shadow maps), so the budget is read with eyesDrawn: 2.
//   - The size named is both eyes side by side, as the session sizes them.
//   - The display's time is the picture rate the session states, if it states one. Nothing is timed here.
//   - The loading step's line is shown only if the page was loaded for the setting the headset is drawn with. A page
//     started on another setting was loaded for that one (start.js), and the line would be said of the wrong setting.
//   - Holding the pace is not told of these frames, so the size drawn is the size named (as on the screen).
//
// Comfort: THE WALK MOVES THE VIEW BY ITSELF, for as long as it takes (3,600 pictures: 50 s at 72 a second), through
// corners. The game never does that; the probe is a measuring tool and is to be watched sitting down. The place and the
// facing of the head are taken once, at the first picture: a head held still sees the pictures the screen sees, and
// a head that turns still turns its own view. How it feels is UNKNOWN: nobody on the build has a headset.

export const probing = (params) => params.get('probe') === '1' || params.get('mode') === 'probe';

// o: renderer, scene, camera, session (session.js), words (words.js), applyView (the page's), tier() (the setting's
// name), drawn() (called after each picture: the check's doors)
export function makeHeadsetProbe(o) {
  const { renderer, scene, camera, session, words } = o;
  const params = new URLSearchParams(globalThis.location?.search ?? '');
  const cfg = MEASURE.probe, frames = Number(params.get('frames')) || cfg.frames;      // ?frames=N: a short walk, for tests (as on the screen)
  const programs = () => renderer.info.programs?.length ?? 0;
  const state = { page: probing(params), on: false, done: false, n: 0, total: frames * 2, text: '', lines: [], flat: null, loadedFor: null };
  let probe = null, base = null, p0 = 0, p1 = 0;
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), _w = new THREE.Vector3();

  function start(s) {
    const flat = globalThis.__play?.probe?.() ?? null;       // the page's own walk, as far as it got
    const info = globalThis.__game?.info?.() ?? {}, name = o.tier(), tier = SHOW.tiers[name];
    state.flat = flat ? { done: !!flat.done, setting: flat.setting, programs: flat.programs ?? null } : null;
    state.loadedFor = flat?.loaded?.ran ? flat.setting : null;
    probe = makeProbe({ cfg, tier, name, commit: info.commit ?? '', card: info.gl?.card ?? '', frames,
      display: s.frameRate ? 1000 / s.frameRate : null, loaded: state.loadedFor === name ? flat.loaded : null });
    base = null;
    Object.assign(state, { on: true, done: false, n: 0, text: '', lines: [] });
    words.hide();
    renderer.setAnimationLoop(loop);                         // in place of the page's own walk, if it was still walking
  }

  function loop(ms, f) {
    if (!session.presenting || !probe) return;
    const space = renderer.xr.getReferenceSpace(), pose = f && space ? f.getViewerPose(space) : null;
    if (!pose) return;
    const t = pose.transform;
    _e.setFromQuaternion(_q.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w));
    if (!base) base = { x: t.position.x, y: t.position.y, z: t.position.z, yaw: _e.y };
    const walking = !probe.done, n = probe.n;
    if (walking && n === 0) p0 = programs();
    if (walking && n === probe.frames) p1 = programs();
    // the head as it was at the first picture stands at the walk's place and looks the walk's way
    const v = probe.view(walking ? n : probe.total - 1), turn = v.yaw - base.yaw, c = Math.cos(turn), sn = Math.sin(turn);
    session.rig.position.set(v.pos[0] - (c * base.x + sn * base.z), v.pos[1] - base.y, v.pos[2] - (-sn * base.x + c * base.z));
    session.rig.rotation.set(0, turn, 0);
    session.rig.updateMatrixWorld(true);
    // the flashlight goes with the walk, beside the walker's head as in the flat game: its shadow map is drawn from where the screen's is
    _e.set(0, v.yaw, 0);
    const pos = _v.set(0.22, -0.2, -0.1).applyEuler(_e).add(_w.set(v.pos[0], v.pos[1], v.pos[2])).toArray();
    const aim = _w.set(0, 0, -10).applyEuler(_e).add(_v).toArray();
    o.applyView({ t: v.t, pos: camera.position.toArray(), pitch: camera.rotation.x, yaw: camera.rotation.y, fov: camera.fov, torch: { on: true, pos, aim } });
    if (!walking) {
      const head = _v.set(t.position.x, t.position.y, t.position.z).applyMatrix4(session.rig.matrixWorld);
      _e.setFromQuaternion(_q);
      words.frame({ screen: { key: 'probe', long: true, lines: state.lines.map((text) => ({ text, size: 0.05, gap: 0.5 })) }, prompt: null, head: [head.x, head.y, head.z], yaw: turn + _e.y });
    }
    renderer.info.reset();
    renderer.clear();
    renderer.render(scene, camera);
    if (walking) {
      const r = renderer.info.render;
      state.n = n + 1;
      if (probe.took(ms, r.triangles, r.calls)) finish();
    }
    o.drawn?.();
  }

  function finish() {
    const eyes = renderer.xr.getCamera().cameras;
    const size = [eyes.reduce((w, e) => w + e.viewport.z, 0), eyes[0]?.viewport.w ?? 0];
    const facts = probe.finish({ size, programs: [p0, p1, programs()], eyesDrawn: 2 });
    state.done = true; state.text = facts.text;
    state.lines = facts.text.split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter(Boolean);
  }

  // the headset is off: the walk stops; a finished walk's words stay on the page, to be read and copied there
  function stop() {
    if (!state.on) return;
    state.on = false; probe = null;
    renderer.setAnimationLoop(null);
    words.hide();
    if (!state.done || !globalThis.document) return;
    let el = document.getElementById('probe');
    if (!el) {
      el = document.createElement('pre'); el.id = 'probe';
      el.style.cssText = 'position:fixed;inset:0;z-index:900;margin:0;padding:4vh 4vw;background:#02040a;color:#dfe8ff;font:3vh/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;user-select:text;overflow:auto';
      document.body.appendChild(el);
    }
    el.textContent = state.text;
  }

  return { start, stop, state };
}
