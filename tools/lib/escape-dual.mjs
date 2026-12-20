// R463. Repeat the saved H22 approach and slow turn, then sample a
// wider glance and real tracked translations. One continuous visit.
import assert from 'node:assert/strict';
import {mkdirSync,statfsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {pins,stickReturn,exitPair} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {planExit,inside} from './escape-live.mjs';
import {angles,planLook} from './escape-look.mjs';
import {run} from './xr-shelter-screen.mjs';

const eq=assert.deepEqual;
// Toward the grip is positive. Positions in mm, pitch and yaw in degrees.
const group=(angles,pitch,mm)=>angles.map(turn=>({turn,pitch,mm}));
export const poses=[...group(angles,-20,0),...group([-25,-32,0,20,24,27,30,35],-20,0),
  ...group([0,8,10,14,18,20,24,32],0,0),
  ...[60,80,100].flatMap(mm=>group([0,8,10,12,14,18],0,mm)),
  ...[100,60,0].flatMap(mm=>group([10],-20,mm)),...group([0],-20,0)];
export const hold=441,delay=poses.length-1;
export const photos=[421,441,450,451,460,471,474,482,488,494,498,502];
export function planDual(lab,hand){
  const p=planExit(lab,hand),prefix=planLook(lab,hand).commands;
  eq([delay,delay%lab.m.period,poses[0],prefix.at(-1).step],[60,0,poses.at(-1),463]);
  const stop=prefix.find(k=>k.step===hold);
  eq(prefix.filter(k=>k.step<=hold),p.commands.filter(k=>k.step<=hold));
  const lean=poses.slice(angles.length).map(({turn,pitch,mm},j)=>{
    const i=j+angles.length,yaw=turn*(hand==='left'?1:-1);
    return {...stop,label:'out-pose-'+i,from:hold+i-1,step:hold+i,gaze:yaw||0,
      headPitch:pitch,headForward:mm/1000,look:stop.look+yaw*Math.PI/180};
  });
  // Return to the original pose before crossing. Insert complete rule
  // periods, so the wait from the exit signal to the next tick is unchanged.
  const tail=p.commands.filter(k=>k.step>hold).map(k=>({...k,from:k.from+delay,step:k.step+delay}));
  const commands=[...prefix,...lean,...tail],labels=steps=>commands.filter(k=>steps.includes(k.step)).map(k=>k.label);
  const watched=[...inside.filter(k=>k<hold),...poses.map((_,i)=>hold+i),...inside.filter(k=>k>hold).map(k=>k+delay)];
  const shots=labels(photos),watch=labels(watched);
  eq([commands.length,commands.at(-1).step,watch.length,shots.length],[119,586,75,photos.length]);
  eq(commands.filter(k=>watch.includes(k.label)).map(k=>k.step),watched);
  eq(commands.filter(k=>shots.includes(k.label)).map(k=>k.step),photos);
  eq(photos.slice(6,11).map(n=>poses[n-hold]),[...group([10],0,0),...group([10],0,60),
    ...group([10],0,80),...group([10],0,100),...group([10],-20,100)]);
  for(const [i,k] of commands.entries())eq(k.step,(commands[i-1]?.step??0)+k.count);
  return {...p,key:'dual-'+hand,test:{...p.test,method:'dual'},commands,shots,watch,
    expected:digest({path:p.expected,poses,photos})};
}

// Listen for the lazy mesh at insertion, before its first draw. Observe
// actual render order (the two planes can change order when yaw changes).
// No replacement geometry, masks, rerender, camera or framebuffer changes.
export function dualObserver(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),seen=new Set();
  hub.addEventListener('observe',({detail:m})=>{if(m.isScene||m.isWebGLRenderer)seen.add(m);});
  const ok=(v,why)=>{if(!v)throw Error('locker: '+why);};
  const one=(v,name)=>{ok(v.length===1,name);return v[0];};
  const edge='way edge inside',main='xr words prompt',echo=main+' again';
  let device,bar,board,again,serial=-1,step=-1,draws=[],pairs=[],rows=[],last=-1,version=-1;
  function changes(a,b,text){
    let n=0,before=2166136261,after=before,x0=640,x1=-1,y0=640,y1=-1;
    const patch=[];
    for(let i=0;i<a.length;i+=4){
      const x=a[i]*65536+a[i+1]*256+a[i+2],y=b[i]*65536+b[i+1]*256+b[i+2];
      before=Math.imul(before^x,16777619);after=Math.imul(after^y,16777619);
      if(x===y)continue;
      n++;
      const k=i/4,u=k%640,v=639-Math.floor(k/640);
      x0=Math.min(u,x0);x1=Math.max(u,x1);y0=Math.min(v,y0);y1=Math.max(v,y1);
      if(text)patch.push(k>>>16,(k>>>8)&255,k&255,a[i],a[i+1],a[i+2]);
    }
    let raw='';
    for(let j=0;j<patch.length;j+=16384)raw+=String.fromCharCode(...patch.slice(j,j+16384));
    return {n,before:before>>>0,after:after>>>0,bounds:n?[x0,x1,y0,y1]:null,...(text?{patch:btoa(raw)}:{})};
  }
  function attach(){
    ok(!board,'observer already attached');
    const renderer=one([...seen].filter(o=>o.isWebGLRenderer&&o.xr.isPresenting),'renderer');
    const scene=one([...seen].filter(o=>o.isScene&&o.getObjectByName('hiding by hand (headset only)')),'scene');
    const find=name=>{const a=[];scene.traverse(m=>{if(m.isMesh&&m.name===name)a.push(m);});return one(a,name);};
    bar=find(edge);board=find(main);
    ok(bar.geometry.type==='BoxGeometry'&&bar.geometry.index.count===36,'handle');
    ok(board.geometry.type==='PlaneGeometry'&&board.material.map.isCanvasTexture,'prompt');
    const ctx=board.material.map.image.getContext('2d'),clear=ctx.clearRect,fill=ctx.fillText;
    ctx.clearRect=function(){rows=[];return clear.apply(this,arguments);};
    ctx.fillText=function(text,x,y){
      rows.push({text,x,y,font:this.font,fill:this.fillStyle,baseline:this.textBaseline,align:this.textAlign});
      return fill.apply(this,arguments);
    };
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    device=gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER);
    function pixels([x,y,w,h]){
      ok(w===640&&h===640&&y===0&&(x===0||x===w),'eye dimensions');
      const b=new Uint8Array(w*h*4);gl.readPixels(x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b;
    }
    function listen(mesh){
      const before=mesh.onBeforeRender,after=mesh.onAfterRender;
      let pending;
      mesh.onBeforeRender=function(r,room,cam){
        const value=before.apply(this,arguments);
        if(r!==renderer||room!==scene||!r.xr.enabled)return value;
        const eye=r.xr.getCamera().cameras.indexOf(cam);
        if(eye<0)return value;
        const s=window.__gameXR.state();
        if(!s.hide.on||s.way.drawn?.mode!=='out'||s.veil.cut!==0)return value;
        if(serial!==s.counts.pictures){serial=s.counts.pictures;step=s.game.steps;draws=[];pairs=[];}
        ok(!pending&&step===s.game.steps&&cam.layers.test(mesh.layers),'stale draw');
        const viewport=cam.viewport.toArray();
        const item={eye,step,name:mesh.name,order:mesh.renderOrder,viewport,color:mesh.material.color.getHex(),
          view:cam.matrixWorldInverse.toArray(),projection:cam.projectionMatrix.toArray(),matrix:mesh.matrixWorld.toArray()};
        pending={cam,item,old:pixels(viewport)};return value;
      };
      mesh.onAfterRender=function(r,room,cam){
        if(pending&&r===renderer&&room===scene&&cam===pending.cam){
          const {item,old}=pending;
          draws.push(item);pairs.push(changes(old,pixels(item.viewport),mesh!==bar));pending=null;
        }
        return after.apply(this,arguments);
      };
    }
    const add=m=>{
      ok(!again&&m.isMesh&&m.geometry===board.geometry&&m.material===board.material,'second geometry or canvas');
      again=m;listen(m);
    };
    listen(bar);listen(board);
    const present=scene.getObjectByName(echo);
    if(present)add(present);
    scene.addEventListener('childadded',({child})=>{if(child.name===echo)add(child);});
  }
  function read(s){
    ok(s.counts.pictures===serial&&s.game.steps===step&&s.views===2,'stale stereo frame '+s.game.steps);
    ok(s.hide.on&&s.hands.gloves==='on'&&s.words.at.prompt&&board.visible,'no prompt');
    const copy=!!again?.visible;
    if(copy)ok(again.material===board.material&&again.geometry===board.geometry,'changed material');
    for(const i of [0,1]){
      const v=draws.filter(d=>d.eye===i).map(d=>d.name);
      ok(v[0]===edge&&v.includes(main)&&v.includes(echo)===copy&&v.length===(copy?3:2),'draw order '+v);
    }
    const photo=last===step;last=step;
    const map=board.material.map,g=board.geometry.parameters;
    let texture;
    if(photo&&map.version!==version){texture=map.image.toDataURL('image/png');version=map.version;}
    return {serial,device,head:s.head,hide:s.hide,words:s.words,asked:s.asked,move:s.intent.move,
      turn:s.wish.turn,tablet:s.game.tablet,rows,copy,draws,texture,
      board:[g.width,g.height,map.image.width,map.image.height,map.version],
      pairs:photo?pairs:pairs.map(({patch,...p})=>p)};
  }
  window.__hinge={attach,read};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,out,hand,...extra]=process.argv.slice(2);eq(extra,[]);
  assert([stickReturn.game,exitPair.game].includes(id));
  const release=pins(id),lab=await loadNight(dir,walk,release);
  try{
    const p=planDual(lab,hand);
    console.log(p.key,p.expected,digest(p),p.commands.length,p.watch.length,p.shots);
    if(out!=='--plan'){
      const s=statfsSync('.');assert(s.bavail*s.bsize/1024>2101248+16384,'browser working space');
      mkdirSync(out,{recursive:true});await run(lab,p.key,out,{plan:p,release,observer:dualObserver});
      lab.m.pkg.site.clean();
    }
  }finally{await lab.close();}
  process.exit(0);
}
