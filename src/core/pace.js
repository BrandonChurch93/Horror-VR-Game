import SHOW from '../../config/showcase.json';
import { made } from './pipeline.js';
import { makeSteps } from './pacesteps.js';

// Holding the pace, on the Play settings only (tiers.<setting>.draw.pace; the Film setting names none, and capture mode
// never reaches this file). When the pictures come slower than the setting's pace, the drawing size steps down; when
// the pace has been held for a while, it steps up again (pacesteps.js). Nothing else changes: the same room at the
// same light level, drawn with fewer pixels and stretched to the same window.
//
// The pace is read from the times the browser gives each picture (the number requestAnimationFrame hands over), never
// from a clock call, and it reaches no capture frame.
//   - A page driven by a test tool (navigator.webdriver) never changes its drawing size, so every tool's picture keeps
//     the size it asked for and a slow test machine does not shrink it. ?pace=1 turns it on there, ?pace=0 off anywhere.
//   - It follows the setting in force: when the page changes setting (a headset coming on changes it to `quest`), the
//     steps start again from the full size of the new setting.
//   - In a headset the browser's own picture times stop and the window's size cannot change. The headset's code calls
//     tick(ms) with the time the headset gives each frame and reads share() to size each eye.
const state = { wanted: false, steps: null, draw: null, goal: 0, last: null, base: 0, applied: 0, renderer: null, scene: null, display: null, xrRate: null, changes: 0 };
const size = { x: 0, y: 0, set(x, y) { this.x = x; this.y = y; return this; } };

// the setting in force: the pipeline knows which `draw` entry it was last given
function follow() {
  const draw = made.pipeline?.draws ?? null;
  // Meta Browser already uses Quest graphics on the flat menu. Its window
  // and immersive session still have independent clocks. Zero means an
  // immersive display with no reported rate; null means the flat window.
  const xr = state.renderer?.xr;
  const hz = xr?.isPresenting ? xr.getSession?.()?.frameRate : null;
  const rate = xr?.isPresenting ? (Number.isFinite(hz) && hz > 0 ? hz : 0) : null;
  if (draw === state.draw && rate === state.xrRate) return;
  state.draw = draw;
  state.xrRate = rate;
  state.last = null;
  const tier = Object.values(SHOW.tiers).find((t) => t.draw === draw);
  if (state.steps) state.changes += state.steps.changes;
  state.steps = null;
  if (!tier?.draw?.pace || !tier.targetFps) return;
  state.goal = rate === null ? Math.max(1000 / tier.targetFps, state.display ?? 0) : 1000 / (rate || tier.targetFps);
  state.steps = makeSteps(tier.draw.pace, state.goal);
}

function apply() {
  const r = state.renderer;
  if (!r || r.xr?.isPresenting) return;          // a headset sizes its own eyes from share()
  const now = r.getPixelRatio();
  if (now !== state.applied) state.base = now;   // someone else set the size (the window changed, the setting changed): that is the new full size
  state.applied = state.base * share();
  if (state.applied === now) return;
  r.getSize(size);
  r.setPixelRatio(state.applied);
  r.setSize(size.x, size.y, false);
  // what else in the page is sized in drawn pixels: the pipeline's own pictures, and the dust's points
  const w = r.domElement.width, h = r.domElement.height;
  made.pipeline?.setSize(w, h);
  const dust = state.scene?.getObjectByName('dust');
  if (dust?.material?.uniforms?.uPx) dust.material.uniforms.uPx.value = h;
}

// ms: the time of this picture, as the browser or the headset gives it
export function tick(ms) {
  if (!state.wanted) return;
  follow();
  if (state.last !== null) state.steps?.feed(ms - state.last);
  state.last = ms;
  apply();
}
export const share = () => (state.wanted && state.steps ? state.steps.share : 1);
export const paceFacts = () => ({ on: state.wanted && !!state.steps, share: share(), step: state.steps?.at ?? 0, steps: state.draw?.pace?.steps ?? [1],
  changes: state.changes + (state.steps?.changes ?? 0), waitsFor: state.steps?.waitsFor ?? null, paceMs: state.steps ? state.goal : null, displayMs: state.display });

// Called once when the page starts (start.js). display: the display's own time between pictures in ms (loading.js
// displayMs), if it was read: no drawing size brings pictures faster than the display shows them.
export function holdPace({ renderer, scene = null, params = new URLSearchParams(globalThis.location?.search ?? ''), display = null, paused = () => false }) {
  const asked = params.get('pace');
  state.wanted = asked !== '0' && (asked === '1' || !globalThis.navigator?.webdriver);
  (globalThis.__play ??= {}).pace = paceFacts;
  // tests only (tools/measure.mjs --pace): n pictures of dt ms each, as if the display had handed them out
  globalThis.__play.paceFeed = (dt, n = 1) => { if (state.wanted && !paused()) { follow(); for (let i = 0; i < n; i++) state.steps?.feed(dt); apply(); } return paceFacts(); };
  if (!state.wanted) return paceFacts();
  Object.assign(state, { renderer, scene, display, last: null, base: renderer.getPixelRatio(), applied: renderer.getPixelRatio() });
  follow();
  const loop = (ms) => {
    // The pause menu is cheap to draw. Its frames can't tell us how
    // fast play runs, and a resolution change would erase the last view.
    if (paused()) state.last = null;
    else if (!renderer.xr?.isPresenting) tick(ms);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return paceFacts();
}
