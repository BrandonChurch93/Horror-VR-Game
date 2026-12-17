// The frame interface: the one way tests, stills and the film recorder talk to the game.
// window.__game: ready, info(), setTier(), setFormat(), loadTake(), renderFrame(n), film(), filmState(n), night(),
// screen(), start(), nights(), tuning(), things(), put(), stand(), leaveOut(), feedAgain(), holdAt(), set(), look(), mouse(), titleFor(), panel(), hideTurn(), hideLightOff(), byHand(), saveLog() (the game, in live
// and bot mode),
// plus hash() and png() so a helper can read the picture back.

async function sha256(bytes) {
  if (globalThis.crypto?.subtle) {
    const d = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    return Array.from(d, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261 >>> 0;
  for (let i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 16777619); }
  return 'fnv' + (h >>> 0).toString(16).padStart(8, '0');
}

export function installInterface(app) {
  let resolveReady;
  const api = {
    ready: new Promise((r) => (resolveReady = r)),
    info: () => app.info(),
    setTier: (name) => app.setTier(name),
    setFormat: (f) => app.setFormat(f),
    loadTake: (name) => app.loadTake(name),
    setSamples: (n) => app.setSamples(n), // samples averaged per frame in the Film setting
    film: () => app.film(),
    filmState: (n) => app.filmState(n),
    night: () => app.night(),
    // live and bot mode only (null in capture): what is on the screen in words, start the night from the title, the tuning log
    screen: () => app.game?.screen() ?? null,
    start: () => { app.game?.start(); return app.game?.phase ?? null; },
    nights: () => app.game?.nights ?? null,
    tuning: () => app.game?.log() ?? null,
    things: () => app.game?.places() ?? null,          // where every switch, hiding spot, fault and noise maker is
    put: (x, z, faceX, faceZ, faceY) => app.game?.put(x, z, faceX, faceZ, faceY) ?? false,   // for tests only: stands the player at a place, facing a point (faceY: the point's height, to look up or down at it)
    leaveOut: (i, out = true) => app.game?.leaveOut(i, out) ?? false,          // for tests only: leaves a creature out of every picture, or puts it back
    tileAt: (x, y) => app.game?.tablet?.tileAt(x, y) ?? -1,   // for tests only (R306): the camera whose tile holds a point of the tablet's face, or -1
    feedAgain: () => app.game?.feedAgain() ?? false,   // for tests only: the tablet's camera picture is drawn again with the next picture, in a held night too
    // for tests only (R111): stands a creature's stand-in (0, 1, 2 or 'statue', 'lamp', 'listener') at a place, facing a point, drawn as in the
    // night; it does not hunt or catch. Only one the rules have not woken yet can be stood. stand(id) alone lets it go. true when done.
    stand: (id, x, z, faceX, faceZ) => app.game?.stand(id, x, z, faceX, faceZ) ?? false,
    // for tests only (R301, R305): a made-up source takes the intent as a headset's does (game.setSource: it may carry byHand and tell
    // where its hands are); source(null) gives the intent back to the keyboard and mouse. true when taken.
    source: (next) => app.game?.setSource(next) ?? false,
    boxes: () => app.game?.boxes() ?? null,            // for tests only: every number of the night's boxes as drawn now (place, colour and glow of each copy)
    own: (lines) => app.game?.own(lines) ?? null,      // for tests only: what the night leaves to the rooms to draw (src/game/own.js); own(lines) sets it, own(null) to nothing
    set: (path, value) => app.game?.set(path, value) ?? false,   // for tests only: one rules number, before or during a night (written in the tuning log)
    look: () => app.game?.look() ?? null,              // for tests only: where the view points, { yaw, pitch } in radians
    // for tests only (R393): the keyboard and mouse's own account of the mouse: { free (the page may not take the mouse: the view
    // is turned by a drag with the left button), can, had, refused, locked, dragging }, or null (a scripted player, capture)
    mouse: () => app.game?.mouse ?? null,
    // for tests only (R394): at the title, puts a line of a night before on it and opens or shuts the list of the settings
    // without a click, so that the title can be measured as it stands after a night; false where there is no title up
    titleFor: (line, open) => { const g = app.game; if (!g || g.phase !== 'title') return false; g.screens.title(line, () => g.start()); g.screens.settingsOpen(!!open); return true; },
    panel: () => app.game?.tuning?.rows() ?? null,     // for tests only: what the tuning panel shows, read from the numbers in force
    hideTurn: (on) => app.game?.tuning?.hideTurn(on) ?? null,   // for tests only: the panel's row "Turn to the way out on hiding", set as a click sets it
    hideLightOff: (on) => app.game?.tuning?.hideLightOff(on) ?? null,   // for tests only: the panel's row "Flashlight off once hidden"
    byHand: (path, value) => { const t = app.game?.tuning; if (!t) return null; t.apply(path, value); return t.rows().preset; },   // for tests only: one number of the panel set as a hand sets it (game.tuning.apply, the headset's way in); gives back the preset then in force
    saveLog: () => app.game?.tuning?.save() ?? null,   // for tests only: the panel's save button, by the way the headset's board presses it; gives back the line under the button
    onScreen: (fn) => app.game?.onScreen(fn),          // fn(phase) at every change of screen, and once at once
    onSounds: (fn) => app.game?.onSounds(fn),          // fn(sounds, told, session) after every step of the rules (src/game/SOUNDS.md)
    clock: () => app.clock(),                          // { steps, pictures }: body steps since the page opened (60 to a second of game time) and pictures drawn in live and bot mode
    speed: (k) => app.speed(k),                        // bot mode: body steps to a picture
    // for tests only (R199): holds the night at the rules step n (night().step) while pictures are taken; holdAt() lets it go on
    holdAt: (n) => app.holdAt(n),
    // draws frame n of the loaded take and nothing else
    renderFrame(n) { app.drawFrame(n); return { frame: n, calls: app.renderer.info.render.calls, triangles: app.renderer.info.render.triangles }; },
    async hash() {
      const gl = app.renderer.getContext();
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      const px = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
      return { width: w, height: h, sha256: await sha256(px) };
    },
    png: () => new Promise((res, rej) => app.renderer.domElement.toBlob((b) => {
      if (!b) return rej(new Error('no picture'));
      const fr = new FileReader();
      fr.onload = () => res(String(fr.result).split(',')[1]);
      fr.onerror = () => rej(fr.error);
      fr.readAsDataURL(b);
    }, 'image/png')),
    // forces the graphics card to finish, so a timing is honest
    finish() { const gl = app.renderer.getContext(); const p = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); return p[0]; },
  };
  window.__game = api;
  return () => resolveReady(api.info());
}
