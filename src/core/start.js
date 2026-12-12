import SHOW from '../../config/showcase.json';
import MEASURE from '../../config/measure.json';
import { warmUp, loadingScreen, displayMs } from './loading.js';
import { holdPace } from './pace.js';
import { runProbe, probeView } from './probe.js';

// The start of the page on the Play settings: one call from src/main.js, last of the hooks: after the game is made and
// the other helpers have put their things in the scene, and before the game's loop starts.
//   - Behind a loading screen everything a night can show is drawn once (loading.js).
//   - Then, in the game (live and bot modes), holding the pace begins (pace.js) and the answer is false: the page
//     starts its loop.
//   - On a probe page the probe's fixed walk runs in place of the game's loop (probe.js) and the answer is true: the
//     page starts nothing else. The game is made but never stepped, so the night's own things are in the scene and
//     the walk draws them; the game's title and words are put away.
//     A probe page is ?mode=probe once the page lets that mode come this far, and ?mode=live&probe=1 always.
// The Film setting names neither step, and capture mode never reaches this file.
// What it needs from the page: renderer, scene, camera, app (window.__game), params, and drawView(view, n), the
// page's own way of drawing a view.
//
// The loading screen goes up the moment the page's code is read, not when the game is made: the files of the rooms
// are still coming then, and that is most of the wait.
// A page driven by a test tool (navigator.webdriver) leaves the loading step out, because the tools open many pages on
// a machine that draws in software, where the step is a wait of its own for each; ?warm=1 asks for it there
// (npm run measure -- --start does), and ?warm=0 leaves it out anywhere.
const params0 = new URLSearchParams(globalThis.location?.search ?? '');
const mode0 = params0.get('mode') ?? 'live';
const probing = (params) => (params.get('mode') ?? 'live') === 'probe' || params.get('probe') === '1';
const tier0 = SHOW.tiers[params0.get('tier')] ?? SHOW.tiers.desktop;
const wanted = (tier, params) => !!tier?.draw?.warm && params.get('warm') !== '0' && (params.get('warm') === '1' || !globalThis.navigator?.webdriver);
if (globalThis.document && mode0 !== 'capture' && mode0 !== 'autopilot' && wanted(tier0, params0)) loadingScreen(true);

async function load({ renderer, scene, camera, app, params, drawView }) {
  // what is built on the graphics card now: for a test to read at the start and again after a night
  (globalThis.__play ??= {}).built = () => ({ programs: renderer.info.programs?.length ?? 0, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries });
  const tier = SHOW.tiers[app.info().tier];
  if (!wanted(tier, params)) { loadingScreen(false); return { tier, display: null, loaded: null }; }
  loadingScreen(true);
  const display = await displayMs(tier.draw.warm.pictures);   // read while nothing is drawn
  const loaded = await warmUp({ renderer, scene, camera, drawView, view: probeView(MEASURE.probe, 0), tier });
  return { tier, display, loaded };
}

export async function startPlay(o) {
  const { tier, display, loaded } = await load(o);
  if (!probing(o.params)) {
    holdPace({ renderer: o.renderer, scene: o.scene, params: o.params, display });
    loadingScreen(false);
    return false;
  }
  loadingScreen(false);
  const screens = document.getElementById('screens');   // the game's title and words (src/game/screens.js)
  if (screens) screens.style.display = 'none';
  const info = o.app.info(), frames = Number(o.params.get('frames')) || MEASURE.probe.frames;   // ?frames=N: a short walk, for tests
  runProbe({ renderer: o.renderer, drawView: o.drawView, cfg: MEASURE.probe, tier, name: info.tier, commit: info.commit, card: info.gl?.card ?? '', display, loaded, frames });
  return true;
}
