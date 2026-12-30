import SHOW from '../../config/showcase.json';
import MEASURE from '../../config/measure.json';
import { warmUp, loadingScreen, loadingStage, loadingLost, displayMs } from './loading.js';
import { holdPace } from './pace.js';
import { runProbe, probeView } from './probe.js';

// The start of the page on the Play settings: one call from src/main.js, last of the hooks: after the game is made and
// the other helpers have put their things in the scene, and before the game's loop starts.
//   - Behind a loading screen prepare the full night or just Security on limited desktop graphics (loading.js).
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
// Cover the page immediately. Wait to sample the display until the museum
// has loaded: unpacking models and building reflections can block frames.
if (globalThis.document && mode0 !== 'capture' && mode0 !== 'autopilot' && wanted(tier0, params0)) {
  loadingScreen(true);
}

// R415: a graphics context that was lost while the page loaded is not started on, whether or not it has come back:
// what was drawn once and kept, and everything the loading step built, went with it. The page's own start then says
// "Could not start: ..." with these words (src/main.js), the loading screen stays up under them, no picture of the game
// is drawn and the page never says it is ready. MEASURED before this: the page went on, said "Could not start" under a
// running game with a cryptic line, or, when the context came back inside the loading step, said it was ready.
const LOST = 'the graphics were lost while the game was loading. Reload the page to try again.';
const lostSince = (renderer) => renderer.getContext().isContextLost() || (renderer.contextLosses ?? 0) > 0;
// the follow-up (the lead's mail 728): before the page is told, the stale "Loading" is taken off and the page's line
// is made the main instruction (loading.js, loadingLost); the words are still written by the page, once
const lost = () => { loadingLost(); return new Error(LOST); };

async function load({ renderer, scene, camera, app, params, drawView, applyView, pipeline, prepareCover }) {
  if (lostSince(renderer)) throw lost();
  // what is built on the graphics card now: for a test to read at the start and again after a night
  (globalThis.__play ??= {}).built = () => ({ programs: renderer.info.programs?.length ?? 0, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries });
  const info = app.info(), tier = SHOW.tiers[info.tier];
  if (!wanted(tier, params)) { loadingScreen(false); return { tier, display: null, loaded: null }; }
  loadingScreen(true);
  const officeOnly = info.lightDesktop && params.get('warm') !== '1';
  loadingStage('Checking the display…');
  const display = await displayMs(tier.draw.warm.pictures);
  if (lostSince(renderer)) throw lost();
  const view = probing(params) ? probeView(MEASURE.probe, 0) : app.game.body.view(0, 0);
  const loaded = await warmUp({ renderer, scene, camera, drawView, applyView, pipeline, view, tier, officeOnly,
    prepareLunge: app.game.creatures.prepareLunge, prepareCover });
  return { tier, display, loaded };
}

export async function startPlay(o) {
  const { tier, display, loaded } = await load(o);
  if (lostSince(o.renderer)) throw lost();
  if (!probing(o.params)) {
    holdPace({ renderer: o.renderer, scene: o.scene, params: o.params, display,
      paused: () => !!o.app.game?.screens.desktopPaused });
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
