// QA 20. An observer, not a replacement for requestAnimationFrame, WebGL or the walk.
// It starts before the page's scripts. Never read the canvas or take screenshots during a lap.
(() => {
  const trace = { stamps: [], hidden: document.hidden, lost: 0 };
  window.__walkWatch = trace;
  document.addEventListener('visibilitychange', () => { trace.hidden ||= document.hidden; });
  window.addEventListener('webglcontextlost', () => ++trace.lost, true);
  const observe = ms => {
    const facts = window.__play?.probe?.();
    if (facts?.done) return;
    if (facts) trace.stamps.push(ms);
    requestAnimationFrame(observe);
  };
  requestAnimationFrame(observe);
  window.__walkRead = () => {
    const info = window.__game.info(), facts = window.__play.probe();
    const c = document.querySelector('#view'), gl = c.getContext('webgl2');
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const field = document.querySelector('#probe');
    return { info, facts, trace, rawCard: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : null,
      webgl2: gl instanceof WebGL2RenderingContext, lost: gl.isContextLost(),
      words: field?.textContent === facts.text && field.getBoundingClientRect().height > 0,
      drawn: [gl.drawingBufferWidth,gl.drawingBufferHeight], maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE),
      page: [innerWidth,innerHeight,devicePixelRatio], focus: document.visibilityState };
  };
  // The browser clears non-preserved canvases at presentation. Redraw once, read and encode
  // synchronously in this task. This is not a screenshot of the text covering the finished walk.
  window.__walkPicture = async ({frame,frames,quality}) => {
    if (!window.__play.probe().done) throw Error('Would contaminate timing');
    const c = document.querySelector('#view'), gl = c.getContext('webgl2');
    const {width:w,height:h} = c, rgba = new Uint8Array(w*h*4);
    const counts = window.__play.probeDraw(frame,0,frames);
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
    const url = c.toDataURL('image/jpeg', quality/100);
    const error = gl.getError(), lost = gl.isContextLost();
    let lo=255,hi=0,black=0,nonzero=0,opaque=0;
    for(let i=0;i<rgba.length;i+=4) {
      const n = Math.max(rgba[i],rgba[i+1],rgba[i+2]);
      lo=Math.min(lo,n);hi=Math.max(hi,n);
      if(n===0)black++;else nonzero++;
      if(rgba[i+3]===255)opaque++;
    }
    const digest = await crypto.subtle.digest('SHA-256',rgba);
    const sha = Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
    return {frame,frames,w,h,quality,sha,lo,hi,black,nonzero,opaque,counts,error,lost,url};
  };
})();
