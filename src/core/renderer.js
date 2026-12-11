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
  return r;
}

export function glFacts(renderer) {
  const gl = renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return {
    webgl2: typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext,
    card: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
    maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    maxRenderbuffer: gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    maxViewport: Array.from(gl.getParameter(gl.MAX_VIEWPORT_DIMS)),
    maxSamples: gl.getParameter(gl.MAX_SAMPLES ?? 0x8D57),
    floatTargets: !!gl.getExtension('EXT_color_buffer_float'),
    halfFloatTargets: !!gl.getExtension('EXT_color_buffer_half_float') || !!gl.getExtension('EXT_color_buffer_float'),
    frame: renderer.counts?.() ?? null,   // what the last frame cost, in counts (counts.js)
    anisotropy: (() => { const e = gl.getExtension('EXT_texture_filter_anisotropic'); return e ? gl.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0; })(),
  };
}
