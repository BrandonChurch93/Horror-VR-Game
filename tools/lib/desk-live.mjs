// R463. Repeat the saved open H22 walk, regrip and exit on VR 262.
// The only change to the visitor is which display gets photographed.
import assert from 'node:assert/strict';
import {mkdirSync,statfsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {stickReturn} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {loadNight,other} from './xr-shelter-stick.mjs';
import {planExit} from './escape-live.mjs';
import {run} from './xr-shelter-screen.mjs';

const eq=assert.deepEqual;
export const saved={
  left:'9cc1e22846c92c021b302029dd94011b392c9d60531fd05aa4877189507d7d98',
  right:'4ff344d2efc3f14a2bdab474ebdbad576f8f2abc922d53382c11353c336fea84'
};
export const office='5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b';
export function planDesk(lab,hand){
  eq(lab.identity.game,stickReturn.game);assert(Object.hasOwn(saved,hand));
  const p=planExit(lab,hand);
  eq(p.test,{seed:1,code:'H22',hand,method:'hinge'});
  eq(p.query,{mode:'live',tier:'quest',seed:1,sound:0,xrlight:other(hand)});
  eq(p.commands.slice(-2).map(k=>[k.label,k.step,k.phase]),[['out-end',496,'free'],['out-settle',526,'free']]);
  eq(lab.m.pkg.files.get('rooms/office.glb').hash,office);
  return {...p,key:'desk-'+hand,shots:['out-settle'],watch:['out-settle']};
}

// The desk is one quad in the joined unlit draw, NOT a separate draw
// named office_glow. Capture its active indices, plus both sides of that
// draw and of the real board. Never toggle a mesh, rerender or bind a GL
// target. Keep desk RGB pairs only at the pixels the prompt changes.
function observe(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),seen=new Set();
  hub.addEventListener('observe',({detail:m})=>{if(m.isScene||m.isWebGLRenderer)seen.add(m);});
  const ok=(v,why)=>{if(!v)throw Error('Desk: '+why);};
  const one=(a,why)=>{ok(a.length===1,why+' '+a.length);return a[0];};
  let serial=-1,rows=[],events=[],eyes=[],board,device;
  function attach(){
    ok(!board,'already attached');
    const renderer=one([...seen].filter(v=>v.isWebGLRenderer&&v.xr.isPresenting),'renderer');
    const scene=one([...seen].filter(v=>v.isScene&&v.getObjectByName('hiding by hand (headset only)')),'scene');
    board=scene.getObjectByName('xr words prompt');
    ok(board.isMesh&&board.geometry.type==='PlaneGeometry'&&board.material.map.isCanvasTexture,'words');
    const ctx=board.material.map.image.getContext('2d'),fill=ctx.fillText,clear=ctx.clearRect;
    ctx.clearRect=function(){rows=[];return clear.apply(this,arguments);};
    ctx.fillText=function(text,x,y){
      const width=t=>this.measureText(t).width,left=x-width(text)/2;
      const gaps=[];
      for(let i=0;i<text.length;i++)if(text[i]===' ')
        gaps.push(left+(width(text.slice(0,i))+width(text.slice(0,i+1)))/2);
      rows.push({text,x,y,gaps,font:this.font,fill:this.fillStyle,stroke:this.strokeStyle,
        weight:this.lineWidth,baseline:this.textBaseline,align:this.textAlign});
      return fill.apply(this,arguments);
    };
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    device=gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER);
    function pixels([x,y,w,h]){
      ok(w===640&&h===640&&y===0&&(x===0||x===w),'viewport');
      const buf=new Uint8Array(4*w*h);
      gl.readPixels(x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,buf);return buf;
    }
    function quad(mesh){
      const group=one(scene.userData.playJoined.across.filter(k=>k.mesh===mesh),'unlit group');
      const i=group.list.findIndex(m=>m.parent.name==='office'&&m.userData.part==='glow');
      ok(i>=0&&(group.bits&(1<<i)),'desk inactive');
      const part=group.list[i],indices=[...group.corners[i]];
      const {attributes:g,index,drawRange}=mesh.geometry;
      const active=[...index.array.slice(drawRange.start,drawRange.start+drawRange.count)];
      const at=active.indexOf(indices[0]);
      ok(indices.length===6&&at>=0&&at%3===0&&indices.every((v,k)=>active[at+k]===v),'desk not in draw');
      const points=a=>indices.map(k=>[a.getX(k),a.getY(k),a.getZ(k)]);
      return {part:part.name,indices,at,count:active.length,points:points(g.position),colors:points(g.color)};
    }
    function listen(mesh,isText){
      const prior=mesh.onBeforeRender,next=mesh.onAfterRender;
      let pending;
      mesh.onBeforeRender=function(r,room,cam){
        const ret=prior.apply(this,arguments);
        if(r!==renderer||room!==scene||!r.xr.enabled)return ret;
        const eye=r.xr.getCamera().cameras.indexOf(cam);
        if(eye<0)return ret;
        const s=window.__gameXR.state();
        if(s.game.steps!==526)return ret;
        ok(!s.hide.on&&s.game.phase==='free'&&s.veil.cut===0&&!pending,'not the clear room');
        if(s.counts.pictures!==serial){serial=s.counts.pictures;events=[];eyes=[{},{}];}
        const viewport=cam.viewport.toArray();
        const draw={name:mesh.name,step:s.game.steps,eye,order:mesh.renderOrder,viewport,
          matrix:mesh.matrixWorld.toArray(),view:cam.matrixWorldInverse.toArray(),
          projection:cam.projectionMatrix.toArray(),...(isText?{}:{quad:quad(mesh)})};
        pending={cam,draw,before:pixels(viewport)};
        return ret;
      };
      mesh.onAfterRender=function(r,room,cam){
        if(pending&&r===renderer&&room===scene&&pending.cam===cam){
          const {draw,before}=pending,side=eyes[draw.eye],key=isText?'text':'desk';
          ok(!side[key]&&(!isText||side.desk),'draw order');
          side[key]={before,after:pixels(draw.viewport)};
          events.push(draw);pending=null;
        }
        return next.apply(this,arguments);
      };
    }
    const holder=scene.getObjectByName('joined');
    const unlit=m=>{if(m.isMesh&&m.name==='rooms unlit: one mesh')listen(m,false);};
    if(holder){
      holder.children.forEach(unlit);
      holder.addEventListener('childadded',({child})=>unlit(child));
    }
    listen(board,true);
  }
  function compare({text,desk}){
    const rgb=(a,j)=>a[j]*65536+a[j+1]*256+a[j+2];
    const put=(a,v)=>a.push(v>>>16,v>>>8&255,v&255);
    const encode=a=>{
      let s='';for(let k=0;k<a.length;k+=16384)s+=String.fromCharCode(...a.slice(k,k+16384));
      return btoa(s);
    };
    const patch=[],light=[];let before=2166136261,after=before;
    for(let j=0;j<text.before.length;j+=4){
      const x=rgb(text.before,j),y=rgb(text.after,j);
      before=Math.imul(before^x,16777619);after=Math.imul(after^y,16777619);
      if(x===y)continue;
      put(patch,j/4);put(patch,x);
      put(light,rgb(desk.before,j));put(light,rgb(desk.after,j));
    }
    return {n:patch.length/6,before:before>>>0,after:after>>>0,patch:encode(patch),light:encode(light)};
  }
  function read(s){
    ok(s.game.steps===526&&s.views===2&&s.counts.pictures===serial&&events.length===4,'stale display');
    const map=board.material.map,g=board.geometry.parameters;
    return {serial,device,head:s.head,words:s.words,cut:s.veil.cut,tablet:s.game.tablet,shown:s.hands.tabletShown,
      light:s.settings.light,asked:s.asked,draws:events,rows,pairs:eyes.map(compare),
      board:[g.width,g.height,map.image.width,map.image.height,map.version],texture:map.image.toDataURL('image/png')};
  }
  window.__hinge={attach,read};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,out,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  const lab=await loadNight(dir,walk,stickReturn);
  try{
    for(const which of hand?[hand]:Object.keys(saved)){
      const plan=planDesk(lab,which);
      console.log(plan.key,digest(plan.commands),digest(plan),plan.commands.length,plan.shots);
      if(out==='--plan')continue;
      assert(hand,'one visit per command');
      const s=statfsSync('.');assert(s.bavail*s.bsize/1024>2101248+16384,'browser working space');
      mkdirSync(out,{recursive:true});await run(lab,plan.key,out,{plan,release:stickReturn,observer:observe});
      lab.m.pkg.site.clean();
    }
  }finally{await lab.close();}
  process.exit(0);
}
