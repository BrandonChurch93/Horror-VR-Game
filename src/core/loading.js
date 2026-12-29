import * as THREE from 'three';
import { unseenFacts } from '../world/visible.js';

// The loading step of the Play settings (tiers.<setting>.draw.warm; the Film setting names none, and capture mode never
// reaches this file). Before the page says it is ready, behind a loading screen, everything a night can show is drawn
// once, so that every material's program is built, every picture is on the graphics card and every model's points are
// there: nothing is left to be built the first time it comes into view in the middle of a night, which in a headset
// is a hitch the player feels.
//
// What is drawn, each once, with every thing in the scene shown and nothing left out for being out of view:
//   - the view with the flashlight on and with it off, for every case of the lights that can come and go. three.js
//     builds a material's program again whenever the count of lights that are shown changes, and a light comes and
//     goes by being hidden: the flashlight when it is switched off, a creature's lamp while the creature has not
//     woken. The lights that come and go are taken to be: every spot light (the kind a lamp or a second flashlight
//     is), every light found hidden when the page starts (itself, or inside something hidden), and every light that
//     says so itself (`userData.comesAndGoes = true`); the flashlight is the one the view switches. With `most` of
//     them or fewer every case of on and off is drawn; with more, only all off and all on
//     (tiers.<setting>.draw.warm.most). A light that is dimmed to nothing instead of hidden needs none of this;
//   - on a setting that draws straight to the screen (path "direct"), each case again into a small picture, because a
//     material drawn into a picture (the tablet's camera) is a different program from the same material on the screen.
//   - in every case every shadow map is drawn again, the ones that are drawn once and kept (the moon's) too, because a
//     kept one is drawn again in play whenever the page asks, under whichever lights are shown then;
//   - and while the step draws, every material is asked for its program again at every thing it is drawn on. three.js
//     only asks again when it sees a reason, and the one material it draws every shadow with has no such reason when
//     the lights change: its program is then picked by whichever thing happens to come first after an instanced one,
//     which in play is not the thing it was here (MEASURED: two shadow programs were built 74 s into a night, for
//     'ceilings' and 'night things: noise makers', with the creature's lamp and the flashlight both on).
// A room's piece that the game shows and leaves out (world/rooms.js) is left out by its layer and not by `visible`: it
// is put on the drawn layer for the length of this step, so its program is built here and not when it is first shown.
// Then everything is put back as it was found, and every shadow map that is drawn once and kept (the moon's) is asked
// for again, because the one drawn here had things in it that are not shown in play.
// No clock, nothing random; it draws no frame a recording keeps.
// What it found is kept for a test to read (__play.loaded()): ran is false and lost is true where the graphics context
// was lost at any time up to the end of the step (R415); the page is then not started (start.js).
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

// How long the display itself takes between pictures, in ms: the middle of `pictures` gaps between the times the
// browser hands out while nothing is being drawn (the loading screen is up). Holding the pace needs it: no drawing
// size brings pictures faster than the display shows them.
export async function displayMs(pictures = 20) {
  const gaps = []; let last = await nextPicture();
  for (let i = 0; i < pictures; i++) { const ms = await nextPicture(); gaps.push(ms - last); last = ms; }
  gaps.sort((a, b) => a - b);
  return gaps[gaps.length >> 1];
}

// view: a view as drawView takes it; drawView(view, n): draws it through the drawing path. tier: the setting's entry.
export async function warmUp({ renderer, scene, camera, drawView, view, tier, officeOnly = false }) {
  const facts = { ran: false };
  (globalThis.__play ??= {}).loaded = () => facts;
  if (!tier?.draw?.warm) return facts;
  await nextPicture(); const began = await nextPicture();   // let the loading screen be seen before the work starts
  if (officeOnly) {
    // Compile the player's first view under the still, with normal culling.
    // Do not start the shift or expose every hidden room and light at once.
    drawView(view, 0);
    const ended = await nextPicture();
    const lost = renderer.getContext().isContextLost() || (renderer.contextLosses ?? 0) > 0;
    return Object.assign(facts, { ran: !lost, lost, scope: 'office', passes: 1, ms: Math.round(ended - began) });
  }
  const was = [], lights = [];
  const shownAsFound = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  scene.traverse((o) => { was.push([o, o.visible, o.frustumCulled]); if (o.isLight) lights.push([o, shownAsFound(o)]); });
  const pieces = was.filter(([o]) => o.userData.shape).map(([o]) => [o, o.layers.mask]);
  const before = { programs: renderer.info.programs?.length ?? 0, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries };
  // the flashlight: the light the view switches
  const seen = (on) => { drawView({ ...view, torch: { ...view.torch, on } }, 0); return lights.map(([o]) => o.visible); };
  const lit = seen(true), dark = seen(false);
  const comers = lights.filter(([o, shown], i) => lit[i] === dark[i] && (o.isSpotLight || !shown || o.userData.comesAndGoes)).map(([o]) => o);
  // every thing shown; a light that comes and goes is shown in the cases whose bit names it; the other lights stay as found
  const show = (bits) => {
    for (const [o, visible] of was) { o.visible = o.isLight ? visible : true; o.frustumCulled = false; }
    for (const [o] of pieces) o.layers.mask = 1;
    comers.forEach((o, i) => { o.visible = !!(bits & (1 << i)); });
  };
  const all = (1 << comers.length) - 1, cases = [];
  if (comers.length <= (tier.draw.warm.most ?? 3)) for (let b = 0; b <= all; b++) cases.push(b); else cases.push(0, all);
  const small = tier.draw.path === 'direct' ? new THREE.WebGLRenderTarget(32, 32, { type: THREE.HalfFloatType, depthBuffer: true }) : null;
  unseenFacts.test(false);                         // nothing is left out for being behind a wall either
  const kept = lights.map(([o]) => o).filter((o) => o.shadow && o.shadow.autoUpdate === false);
  const drawThing = renderer.renderBufferDirect;   // every thing's own program, in every case, the shadow passes too
  renderer.renderBufferDirect = function (cam, sc, geometry, material, object, group) { material.needsUpdate = true; return drawThing.call(this, cam, sc, geometry, material, object, group); };
  let passes = 2;
  try {
    for (const bits of cases) for (const on of [true, false]) {
      show(bits);
      for (const o of kept) o.shadow.needsUpdate = true;
      const v = { ...view, torch: { ...view.torch, on } };
      drawView(v, 0); passes++;
      if (small) {
        // the same case into a picture. drawView has switched the flashlight as the view says; its other switches
        // may have hidden a thing again, so the things are shown once more and the lights are left as it set them
        for (const [o] of was) if (!o.isLight) o.visible = true;
        const keep = renderer.getRenderTarget();
        renderer.setRenderTarget(small); renderer.render(scene, camera); renderer.setRenderTarget(keep); passes++;
      }
      await nextPicture();
    }
  } finally {
    renderer.renderBufferDirect = drawThing;
    unseenFacts.test(true);
    for (const [o, visible, culled] of was) { o.visible = visible; o.frustumCulled = culled; }
    for (const [o, mask] of pieces) o.layers.mask = mask;
    for (const o of kept) o.shadow.needsUpdate = true;
    small?.dispose();
  }
  drawView(view, 0);                               // the view as it should be, under the loading screen
  const ended = await nextPicture();               // how long the step took, by the times the browser hands out (no clock is read)
  // R415: a step during which the graphics context was lost has built nothing that is still there: it does not say it ran
  const lost = renderer.getContext().isContextLost() || (renderer.contextLosses ?? 0) > 0;
  Object.assign(facts, { ran: !lost, lost, ms: Math.round(ended - began), passes, lightsThatComeAndGo: comers.length, cases: cases.length, programsBefore: before.programs, programs: renderer.info.programs?.length ?? 0,
    texturesBefore: before.textures, textures: renderer.info.memory.textures, geometriesBefore: before.geometries, geometries: renderer.info.memory.geometries });
  return facts;                                    // the caller takes the loading screen down (start.js)
}
