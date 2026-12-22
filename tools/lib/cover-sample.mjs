// R593. The original page program is retained unchanged. In state-only
// samples we may skip the unsaved colour buffer, never any input, game
// or offscreen pass. See court-xr-live. All saved eye pairs, including
// diagnostic draws, must prove both normal drawing and GL readback.
import assert from 'node:assert/strict';
import {play} from './cover-page.mjs';
import {sha} from './listener-walk.mjs';
export function meter(){
  const gl=document.getElementById('view').getContext('webgl2');
  let bound=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING),draws;
  const begin=omit=>{draws={omit,canvas:0,other:0,skipped:0};};
  begin(false);
  const bind=gl.bindFramebuffer;
  gl.bindFramebuffer=function(target,frame){
    if(target!==gl.READ_FRAMEBUFFER)bound=frame;
    return bind.call(this,target,frame);
  };
  for(const key of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
    const native=gl[key];
    gl[key]=function(...args){
      if(bound==null&&draws.omit){draws.skipped++;return;}
      if(bound==null)draws.canvas++;else draws.other++;
      return native.apply(this,args);
    };
  }
  return {begin,read:()=>{
    const d={...draws,error:gl.getError()};
    if(d.error||d.omit&&(d.canvas||!d.skipped)||!d.omit&&(d.skipped||!d.canvas))
      throw Error('canvas proof '+JSON.stringify(d));
    return d;
  }};
}
export function program(config){
  let code=play.toString();
  assert.equal(sha(code),'71f1327f99bf81211ec4210900600e9edd112ca625dfe1ca8bbc05be9db3bed1');
  const once=(a,b)=>{assert.equal(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once('const C=H.controllers[hand]', 'const draw=('+meter.toString()+')(),views=[];const C=H.controllers[hand]');
  once('X.hold(true,n||1);','draw.begin(!take);X.hold(true,n||1);');
  once('key,step:g.steps,n,frame:', 'key,draws:draw.read(),step:g.steps,n,frame:');
  once('visits,events,shots,stop:', 'visits,events,shots,views,stop:');
  if(config.suite==='matrix'){
    // The half-travel spring is back at rest within a single rule
    // period. Keep the last of the six opens and five denials before
    // the real wake time. Do not shorten either loss experiment.
    once("await call('cancel',2*times.period,{at});\n    }else if(kind!=='plain')",
      "await call('cancel',times.period,{at});\n    }else if(kind!=='plain')");
    once("await go('clear',finish+times.fade+1);",
      "if(!inside)await go('fading',finish+times.fade-2);\n"+
      "    await go('clear',finish+times.fade+(inside?1:-1));");
    once('if(r.open)await attemptAt(r,true,r.kindOut);',
      "if(r.open){views.push(await window.__coverView(r,q.game.steps,"+config.eye+",draw));await attemptAt(r,true,r.kindOut);}");
  }
  return code;
}
