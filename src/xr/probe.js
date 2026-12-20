import * as THREE from 'three';
import MEASURE from '../../config/measure.json';
import SHOW from '../../config/showcase.json';
import { makeProbe } from '../core/probe.js';
import { XR } from './numbers.js';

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
// Comfort. Nothing moves the view while it can be seen (the lead's decision, Dec 11): the head is stood at a few fixed
// places of the probe's own walk, each held for a fixed count of pictures, and the change from one place to the next is a
// cut under black, as getting into a hiding spot is. The scene is drawn under the black all the same, so every picture
// is counted as before (the black itself is drawn after the count is read, and is in none). What is counted is what each place costs to draw, each for as long as it is held. Where the
// screen's walk on this page found its heaviest picture and its busiest, those two are among the places.
// A picture's place: the pictures of a lap are cut into holds of XR.probe.hold; every picture of a hold is drawn from the
// hold's one place, and the line PLACES under the probe's words names them, so "at picture N" can be read back to a place.
// It does not start by itself: a board says what happens, and a trigger starts it.
// The place and the facing of the head are taken once, at the first picture: a head held still sees each place as the
// screen's walk saw it, and a head that turns still turns its own view. How the cuts feel is UNKNOWN: nobody on the build
// has a headset.
// (?xrprobeglide=1: the walk as the screen walks it, every picture from its own place, the view moving by itself for the
// whole of it. For comparing counts only; it is not for a person in a headset.)

export const probing = (params) => params.get('probe') === '1' || params.get('mode') === 'probe';

// The places of one lap: `hold` pictures from each, the last hold taking what is left over. heavy: pictures of the lap
// that must be among them (the screen's heaviest and busiest), each in place of its hold's first picture.
// One of them that is a hold's first picture already keeps that hold, whichever of the two is named first: the other is
// never put in its place (R466: with 1800 pictures in holds of 200, [0, 1] lost 0, [200, 201] lost 200, [1600, 1799] lost 1600).
export function probePlaces(frames, hold, heavy = []) {
  const count = Math.max(1, Math.floor(frames / hold)), at = Array.from({ length: count }, (_, h) => h * hold), taken = new Set();
  const holdOf = (i) => Math.min(count - 1, Math.floor(i / hold));
  for (const m of heavy) { const h = Number.isInteger(m) ? at.indexOf(m) : -1; if (h >= 0) taken.add(h); }
  for (const m of heavy) {
    if (!Number.isInteger(m) || m < 0 || m >= frames || at.includes(m)) continue;
    // its own hold, or where that is taken by the other one, the nearest hold that is free
    const own = holdOf(m), free = at.map((_, h) => h).filter((h) => !taken.has(h)).sort((a, b) => Math.abs(a - own) - Math.abs(b - own))[0];
    if (free === undefined) continue;
    taken.add(free); at[free] = m;
  }
  return { count, at, holdOf };
}

// o: renderer, scene, camera, session (session.js), words (words.js), applyView (the page's), tier()
// (the setting's name), drawn() (called after each picture: the check's doors)
export function makeHeadsetProbe(o) {
  const { renderer, scene, camera, session, words } = o;
  const params = new URLSearchParams(globalThis.location?.search ?? '');
  const cfg = MEASURE.probe, frames = Number(params.get('frames')) || cfg.frames;      // ?frames=N: a short walk, for tests (as on the screen)
  const trail = params.get('xrprobetrail') === '1';          // for the check: where the view stood at every picture
  const programs = () => renderer.info.programs?.length ?? 0;
  // phase: null (no headset), 'board' (the words before it, waiting for a trigger), 'walk', 'done'
  const state = { page: probing(params), on: false, phase: null, done: false, n: 0, total: frames * 2, text: '', lines: [], flat: null, loadedFor: null,
    glide: false, hold: 0, black: 0, rise: 0, dark: 0, places: [], heavy: [], cuts: 0, seconds: 0, entered: 0, started: 0, armed: false, startLines: [], trail: [] };
  let probe = null, base = null, xrs = null, plan = null, p0 = 0, p1 = 0, t0 = 0, lastPlace = -1;
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), _w = new THREE.Vector3();
  // The black of a cut is drawn after the building, by itself: one flat sheet close in front of the head. What the building
  // took to draw is read before it, so the black is in no count; the building under it is drawn in full all the same.
  // (Made at the first cut: a probe that glides has nothing of it.)
  let sheet = null;
  function blackOut(dark) {
    if (!sheet) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 1, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
      mesh.frustumCulled = false;
      const holder = new THREE.Group(); holder.matrixAutoUpdate = false; holder.add(mesh);
      sheet = { scene: new THREE.Scene(), holder, mesh }; sheet.scene.add(holder);
    }
    // in front of the left eye as it was drawn, and wide enough to cover the right eye's view as well
    // (the page's one camera stands a little behind the eyes in a headset, so it is not measured from that)
    const eye = renderer.xr.getCamera().cameras[0] ?? camera, far = Math.max(0.2, camera.near * 2);
    sheet.mesh.position.set(0, 0, -far); sheet.mesh.scale.set(far * 100, far * 100, 1); sheet.mesh.material.opacity = dark;
    sheet.holder.matrix.copy(eye.matrixWorld); sheet.holder.matrixWorldNeedsUpdate = true;
    const was = renderer.autoClear; renderer.autoClear = false;
    renderer.render(sheet.scene, camera);
    renderer.autoClear = was;
  }

  function start(s) {
    const flat = globalThis.__play?.probe?.() ?? null;       // the page's own walk, as far as it got
    const info = globalThis.__game?.info?.() ?? {}, name = o.tier(), tier = SHOW.tiers[name];
    state.flat = flat ? { done: !!flat.done, setting: flat.setting, programs: flat.programs ?? null } : null;
    state.loadedFor = flat?.loaded?.ran ? flat.setting : null;
    probe = makeProbe({ cfg, tier, name, commit: info.commit ?? '', card: info.gl?.card ?? '', frames,
      display: s.frameRate ? 1000 / s.frameRate : null, loaded: state.loadedFor === name ? flat.loaded : null });
    const P = XR.probe, glide = !!P.glide, hold = glide ? 1 : Math.max(1, Math.round(P.hold));
    // the heaviest picture of the screen's second lap and its busiest, if this page's own walk ended
    const heavy = !glide && flat?.done && flat.second ? [flat.second.atPicture, flat.second.callsAtPicture] : [];
    plan = probePlaces(frames, hold, heavy);
    const rate = s.frameRate || tier.targetFps || 72, secs = Math.max(1, Math.round(frames * 2 / rate));
    Object.assign(state, { on: true, phase: 'board', done: false, n: 0, text: '', lines: [], glide, hold, black: glide ? 0 : Math.max(0, Math.round(P.black)), rise: glide ? 0 : Math.max(0, Math.round(P.rise)),
      places: glide ? [] : plan.at.slice(), heavy: heavy.filter((m, i) => heavy.indexOf(m) === i && plan.at.includes(m)), cuts: 0, seconds: secs, entered: programs(), started: 0, armed: false, dark: 0, trail: [] });
    const say = (text, size = 0.058, gap = 0.7) => ({ text, size, gap });       // on the larger board (words.js): a share of its height
    // (R467) No time is promised here: how long it takes, and how long a view stands, depend on how fast the headset draws.
    // `rate` is a setting or a target, not a time that was seen (MEASURED by the lead, lead 947: the short run's board said
    // "about 1 seconds"; first to last picture took 87.558 s on software graphics). state.seconds stays as it was; no board shows it.
    state.startLines = [
      say('This page measures what the building costs to draw in this headset.', 0.07, 0.9),
      say('Keep your head still while it runs.'),
      glide ? say('The view is moved through the building by itself the whole time.')
        : say('You see one still view after another. The screen goes black between them.'),
      say('How long it takes depends on the drawing speed. The result follows.', 0.058, 1.0),
      say('Pull a trigger to start.', 0.07),
    ];
    base = null; xrs = s; t0 = 0; lastPlace = -1;
    words.hide();
    renderer.setAnimationLoop(loop);                         // in place of the page's own walk, if it was still walking
  }

  const pulled = () => { for (const src of xrs?.inputSources ?? []) if (src.gamepad?.buttons[0]?.pressed) return true; return false; };
  // the place picture n is drawn from, and how black the picture is (1: black)
  function at(n) {
    const i = n % frames, h = plan.holdOf(i), j = i - h * state.hold;
    const dark = j < state.black ? 1 : j < state.black + state.rise ? 1 - (j - state.black + 1) / (state.rise + 1) : 0;
    return { place: n - i + plan.at[h], dark: state.glide ? 0 : dark };
  }

  function loop(ms, f) {
    if (!session.presenting || !probe) return;
    const space = renderer.xr.getReferenceSpace(), pose = f && space ? f.getViewerPose(space) : null;
    if (!pose) return;
    const t = pose.transform;
    _e.setFromQuaternion(_q.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w));
    const headYaw = _e.y;
    if (!base) { base = { x: t.position.x, y: t.position.y, z: t.position.z, yaw: headYaw }; t0 = ms; }
    // the words before the walk: up for a moment, every trigger let go, then a pull starts it
    if (state.phase === 'board') {
      const down = pulled();
      if (!state.armed) state.armed = !down && ms - t0 >= XR.words.startAfter * 1000;
      else if (down) { state.phase = 'walk'; state.started = programs(); }
    }
    const walking = state.phase === 'walk', n = probe.n;
    if (walking && n === 0) p0 = programs();
    if (walking && n === probe.frames) p1 = programs();
    const now = at(walking ? n : state.phase === 'done' ? probe.total - 1 : 0), black = walking ? now.dark : 0;
    if (walking && now.place !== lastPlace) { if (lastPlace >= 0) state.cuts++; lastPlace = now.place; }
    // the head as it was at the first picture stands at the place and looks the walk's way there
    const v = probe.view(now.place), turn = v.yaw - base.yaw, c = Math.cos(turn), sn = Math.sin(turn);
    session.rig.position.set(v.pos[0] - (c * base.x + sn * base.z), v.pos[1] - base.y, v.pos[2] - (-sn * base.x + c * base.z));
    session.rig.rotation.set(0, turn, 0);
    session.rig.updateMatrixWorld(true);
    // the flashlight stands with the place, beside the walker's head as in the flat game: its shadow map is drawn from where the screen's is
    _e.set(0, v.yaw, 0);
    const pos = _v.set(0.22, -0.2, -0.1).applyEuler(_e).add(_w.set(v.pos[0], v.pos[1], v.pos[2])).toArray();
    const aim = _w.set(0, 0, -10).applyEuler(_e).add(_v).toArray();
    o.applyView({ t: v.t, pos: camera.position.toArray(), pitch: camera.rotation.x, yaw: camera.rotation.y, fov: camera.fov, torch: { on: true, pos, aim } });
    const head = _v.set(t.position.x, t.position.y, t.position.z).applyMatrix4(session.rig.matrixWorld);
    const lines = state.phase === 'board' ? state.startLines : state.phase === 'done' ? state.lines.map((text) => ({ text, size: 0.05, gap: 0.5 })) : null;
    words.frame({ screen: lines ? { key: state.phase === 'done' ? 'probe' : 'probe-start', long: true, lines } : null, prompt: null, head: [head.x, head.y, head.z], yaw: turn + headYaw });
    renderer.info.reset();
    renderer.clear();
    renderer.render(scene, camera);
    const triangles = renderer.info.render.triangles, calls = renderer.info.render.calls;      // of the building, before the black
    if (black > 0) blackOut(black);
    state.dark = black;
    if (trail) {
      const m = renderer.xr.getCamera().matrixWorld.elements;      // where the view stood in the world as it was drawn
      state.trail.push([walking ? n : -1, +black.toFixed(3), +m[12].toFixed(4), +m[13].toFixed(4), +m[14].toFixed(4), +(Math.atan2(m[8], m[10]) * 180 / Math.PI).toFixed(3)]);
    }
    if (walking) {
      state.n = n + 1;
      if (probe.took(ms, triangles, calls)) finish();
    }
    o.drawn?.();
  }

  function finish() {
    const eyes = renderer.xr.getCamera().cameras;
    const size = [eyes.reduce((w, e) => w + e.viewport.z, 0), eyes[0]?.viewport.w ?? 0];
    const facts = probe.finish({ size, programs: [p0, p1, programs()], eyesDrawn: 2 });
    // one line of this file's own under the probe's words: the places, so that "at picture N" can be read back to one
    const mine = state.glide ? '' : `\nPLACES  ${plan.count} a lap, ${state.hold} pictures from each, black for ${state.black} at each change: the walk's pictures ${plan.at.join(', ')}`;
    state.done = true; state.phase = 'done'; state.text = facts.text + mine;
    state.lines = state.text.split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter(Boolean);
  }

  // the headset is off: it stops; a finished walk's words stay on the page, to be read and copied there
  function stop() {
    if (!state.on) return;
    state.on = false; state.phase = null; probe = null; xrs = null;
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
