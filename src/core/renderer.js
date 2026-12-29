import * as THREE from 'three';

export function makeRenderer(canvas, { capture, antialias = false }) {
  const r = new THREE.WebGLRenderer({
    canvas, antialias, alpha: false, stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: !!capture, // a capture reads the picture back after drawing it
  });
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.autoClear = false; // the drawing path clears what it needs to
  r.info.autoReset = false; // and counts a whole frame, every pass and sample
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  // R415: how many times this page's graphics context has been lost. three.js takes a lost context back by itself, but
  // what the page drew once and kept is gone with it (MEASURED Dec 16, 2026: the night's picture after a loss and a
  // return differs from the same picture without one), so the start of the page refuses a context that was lost while
  // it loaded even if it has come back (start.js), and a reader of info().gl can see that it happened.
  r.contextLosses = 0;
  r.domElement.addEventListener('webglcontextlost', () => { r.contextLosses++; });
  return r;
}

function rendererName(gl) {
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
}

// The heavyweight post path lost its context on a UHD 630 while drawing every
// room behind the title. Pick the existing direct path before fetching models,
// with no second GL context. Unknown cards keep the desktop look.
export function lightDesktop(renderer, mode, params, metaBrowser) {
  if (mode !== 'live' || metaBrowser || params.has('tier') || params.get('probe') === '1') return false;
  const gl = renderer.getContext();
  return !gl.isContextLost() && /Intel.*\bU?HD Graphics\b|SwiftShader|llvmpipe|softpipe|Microsoft Basic Render Driver/i.test(rendererName(gl) ?? '');
}

// Keep the canvas at its CSS size and the controls at native resolution.
// This caps only the 3D backing buffer, never an XR eye or a film frame.
export function desktopRatio(width, height, ratio) {
  return Math.min(ratio, Math.sqrt((1280 * 720) / Math.max(1, width * height)));
}

// What the graphics card says of itself. R415: a lost context answers every question with null. It is not described
// as if it were there: the read fails in plain words, so a page that asks at its start (main.js: ready) does not say it
// is ready on a context that draws nothing. A single answer that is null on a context that is not lost is given as null.
// losses: how many times the context has been lost since the page opened. After a loss the counts of a frame are not
// given (null): three.js starts new counters with the context that comes back, and counts.js holds the first ones.
export function glFacts(renderer) {
  const gl = renderer.getContext();
  if (gl.isContextLost()) throw new Error('the graphics were lost. Reload the page to try again.');
  const dims = gl.getParameter(gl.MAX_VIEWPORT_DIMS), losses = renderer.contextLosses ?? 0;
  return {
    lost: false, losses,
    webgl2: typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext,
    card: rendererName(gl),
    maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    maxRenderbuffer: gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    maxViewport: dims ? Array.from(dims) : null,
    maxSamples: gl.getParameter(gl.MAX_SAMPLES ?? 0x8D57),
    floatTargets: !!gl.getExtension('EXT_color_buffer_float'),
    halfFloatTargets: !!gl.getExtension('EXT_color_buffer_half_float') || !!gl.getExtension('EXT_color_buffer_float'),
    frame: losses ? null : renderer.counts?.() ?? null,   // what the last frame cost, in counts (counts.js)
    anisotropy: (() => { const e = gl.getExtension('EXT_texture_filter_anisotropic'); return e ? gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0; })(),
  };
}
