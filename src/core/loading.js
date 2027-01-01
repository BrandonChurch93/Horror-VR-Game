import * as THREE from 'three';
import { unseenFacts } from '../world/visible.js';

// Play only. Prepare each output format once, then draw the real start
// view. Switching the flashlight and waking the Lamplighter no longer
// changes the light count (play.js). A loading pass never steps the night.
export function loadingStage(words) {
  const line = globalThis.document?.querySelector?.('#opening:not([data-error]) p');
  if (line) line.textContent = words;
  else if (screen && screen.textContent) screen.textContent = words;
}
let screen = null, noteWas = null;
export function loadingScreen(on, words = 'Loading') {
  const note = document.getElementById('note');
  if (on && !screen) {
    screen = document.createElement('div');
    screen.id = 'loading';
    screen.textContent = words;
    screen.style.cssText = 'position:fixed;inset:0;z-index:1000;background:#020308;color:#9fb0d8;display:flex;align-items:center;justify-content:center;font:28px ui-monospace,Menlo,Consolas,monospace;letter-spacing:0.2em';
    document.body.appendChild(screen);
    // the page's own line of words stays readable above it: if the page cannot start, that is where it says so
    if (note) { noteWas = note.style.zIndex; note.style.zIndex = '1001'; }
  } else if (!on && screen) {
    screen.remove(); screen = null;
    if (note) note.style.zIndex = noteWas ?? '';
  }
}
// R415, the follow-up (the lead's mail 728): the graphics were truly lost while the page loaded (start.js). The word on
// the loading screen is stale then, nothing is loading any more: it is taken off, the screen stays as the dark ground.
// The page's own line (#note, where src/main.js writes "Could not start: ... Reload the page to try again.") is the one
// instruction, and it is shown as one: in the middle, large, on a ground of its own (so it reads over whatever is under
// it, with or without the loading screen), and wrapped inside a narrow window (never wider than the window less 16 px a
// side; the letters shrink with the window down to 16 px). The words stay the page's own and are written once, there:
// a wrapper that reads #note reads what it read before. Nothing reloads by itself. Any other start is left as it is.
export function loadingLost() {
  if (screen) screen.textContent = '';
  const note = document.getElementById('note');
  if (!note) return;
  Object.assign(note.style, { left: '50%', top: '50%', bottom: 'auto', transform: 'translate(-50%, -50%)', boxSizing: 'border-box',
    width: 'min(36ch, calc(100vw - 32px))', maxWidth: 'none', padding: '1.1em 1.2em', textAlign: 'center', overflowWrap: 'break-word',
    font: '600 clamp(16px, 4.6vw, 22px)/1.45 system-ui, sans-serif', color: '#e9edf8', background: '#020308', border: '1px solid #6f7fa8',
    borderRadius: '6px', textShadow: 'none', zIndex: '1001' });
  note.setAttribute('role', 'alert');
}
const nextPicture = () => new Promise((done) => requestAnimationFrame((ms) => done(ms)));

// DOM changes in the next animation callback still precede the same paint.
// Leave one paint between the message and the long task it describes.
export async function paintStage(words) {
  loadingStage(words);
  if (!screen) return;
  await nextPicture();
  return nextPicture();
}

// How long the display itself takes between pictures, in ms: the middle of `pictures` gaps between the times the
// browser hands out while nothing is being drawn (the loading screen is up). Holding the pace needs it: no drawing
// size brings pictures faster than the display shows them.
export async function displayMs(pictures = 20) {
  const gaps = []; let last = await nextPicture();
  for (let i = 0; i < pictures; i++) { const ms = await nextPicture(); gaps.push(ms - last); last = ms; }
  gaps.sort((a, b) => a - b);
  return gaps[gaps.length >> 1];
}

// compileAsync does not upload geometry or build the depth passes. Do a
// single draw with the room switches open, then replace the moon shadow
// with one that contains only what the first-time player is meant to see.
export async function warmUp({ renderer, scene, camera, drawView, applyView, pipeline, view, tier, officeOnly = false, prepareLunge, prepareCover }) {
  const facts = { ran: false };
  (globalThis.__play ??= {}).loaded = () => facts;
  if (!tier?.draw?.warm) return facts;
  const lost = () => renderer.getContext().isContextLost() || (renderer.contextLosses ?? 0) > 0;
  const began = await paintStage(officeOnly ? 'Opening the Security office…' : 'Preparing the exhibits…');
  const before = { programs: renderer.info.programs?.length ?? 0, ...renderer.info.memory };
  let passes = 0;
  if (!officeOnly && !lost()) {
    const was = [], kept = [];
    const lit = { ...view, torch: { ...view.torch, on: true } };
    const tablet = tier.draw.path === 'direct'
      ? new THREE.WebGLRenderTarget(32, 32, { type: THREE.HalfFloatType }) : null;
    const previous = renderer.getRenderTarget();
    scene.traverse(o => {
      if (o.isLight) {
        if (o.shadow?.autoUpdate === false) kept.push(o.shadow);
        return;
      }
      was.push([o, o.visible, o.frustumCulled, o.layers.mask]);
      o.visible = true;
      o.frustumCulled = false;
      if (o.userData.shape) o.layers.mask = 1;
    });
    unseenFacts.test(false);
    try {
      applyView(lit);
      await pipeline.compile(scene, camera);
      // The Statue and Listener close-ups use the main view, never the
      // tablet. Compile just those subtrees; don't draw the museum again.
      if (!lost()) await prepareLunge?.(root => !lost() && pipeline.compile(scene, camera, undefined, root));
      // The in-cover tablet draws over the hiding-place mask. Its live
      // feed and outage card need this ordering only on the VR display.
      if (tablet && !lost()) await prepareCover?.(group => pipeline.compile(scene, camera, null, group));
      if (!lost()) {
        await paintStage('Setting the gallery lights…');
        for (const shadow of kept) shadow.needsUpdate = true;
        drawView(lit, 0);
        passes++;
      }
      // Quest grades the screen but draws the security feed into a linear
      // target. Desktop already draws the museum into a linear target.
      if (tablet && !lost()) {
        await paintStage('Connecting the security cameras…');
        await pipeline.compile(scene, camera, tablet);
        if (!lost()) {
          renderer.setRenderTarget(tablet);
          renderer.clear();
          renderer.render(scene, camera);
          passes++;
        }
      }
    } finally {
      renderer.setRenderTarget(previous);
      unseenFacts.test(true);
      for (const [o, visible, culled, mask] of was) {
        o.visible = visible;
        o.frustumCulled = culled;
        o.layers.mask = mask;
      }
      for (const shadow of kept) shadow.needsUpdate = true;
      tablet?.dispose();
    }
    if (!lost()) await paintStage('Opening the Security office…');
  }
  if (!lost()) { drawView(view, 0); passes++; }
  const ended = await nextPicture();
  const failed = lost();
  return Object.assign(facts, { ran: !failed, lost: failed, scope: officeOnly ? 'office' : 'museum',
    ms: Math.round(ended - began), passes, programsBefore: before.programs, programs: renderer.info.programs?.length ?? 0,
    texturesBefore: before.textures, textures: renderer.info.memory.textures,
    geometriesBefore: before.geometries, geometries: renderer.info.memory.geometries });
}
