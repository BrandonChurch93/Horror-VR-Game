// R463. Follow the original H22 hinge route, including the regrip and
// both withdrawals. Record the two eyes at the actual draws, without a
// second render, hidden object, substituted texture or extra body step.
import assert from 'node:assert/strict';
import {mkdirSync,statfsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {pins} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {planHinge} from './hinge-path.mjs';
import {run} from './xr-shelter-screen.mjs';

export const inside=[421,423,425,427,429,431,432,434,436,438,440,441,442,445,446];
export const exposures=[307,...inside,496,526];
export function planExit(lab,hand){
  assert(['left','right'].includes(hand));
  const p=planHinge(lab,hand),commands=p.commands.map(c=>c.label==='out-reach'?
    {...c,label:c.label+'-'+c.step}:c);
  const labels=steps=>commands.filter(c=>steps.includes(c.step)).map(c=>c.label);
  const shots=labels(exposures),watch=labels(inside);
  assert.deepEqual(commands.filter(c=>shots.includes(c.label)).map(c=>c.step),exposures);
  assert.deepEqual(commands.filter(c=>watch.includes(c.label)).map(c=>c.step),inside);
  assert.equal(new Set(shots).size,shots.length);
  // Restore only the repeated filename labels and require the original
  // commands, including the grip pose and stick values, byte for byte.
  assert.equal(digest(commands.map(c=>({...c,label:c.label.replace(/^out-reach-\d+$/,'out-reach')}))),digest(p.commands));
  return {...p,commands,shots,watch,key:'escape-'+hand};
}

// Installed before the game. Hooks delegate to the original functions
// and read the active XR framebuffer. No rebinding or scene writes.
function observe(){
  const seen=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene||o.isWebGLRenderer)seen.add(o);});
  const must=(ok,why)=>{if(!ok)throw Error('Locker draw: '+why);};
  const one=(a,k)=>{must(a.length===1,k+' '+a.length);return a[0];};
  let armed=false,serial=-1,step=-1,rows=[],draws=[],pairs=[],last=-1,board,device,version=-1;
  const bits=a=>{
    let s='';
    for(let i=0;i<a.length;i+=16384)s+=String.fromCharCode(...a.subarray(i,i+16384));
    return btoa(s);
  };
  // Store the old RGB at each changed pixel in order, not a processed
  // screenshot. Three bytes of lower-left pixel index and three of RGB.
  function compare(a,b,record){
    let n=0,before=2166136261,after=2166136261;
    const patch=record?new Uint8Array(a.length/4*6):null;
    for(let j=0;j<a.length;j+=4){
      const x=a[j]*65536+a[j+1]*256+a[j+2],y=b[j]*65536+b[j+1]*256+b[j+2];
      before=Math.imul(before^x,16777619);after=Math.imul(after^y,16777619);
      if(x===y)continue;
      if(patch){
        const k=n*6,i=j/4;
        patch[k]=i>>>16;patch[k+1]=i>>>8;patch[k+2]=i;
        patch[k+3]=a[j];patch[k+4]=a[j+1];patch[k+5]=a[j+2];
      }
      n++;
    }
    return {n,before:before>>>0,after:after>>>0,...(record?{patch:bits(patch.subarray(0,n*6))}:{})};
  }
  function attach(){
    must(!armed,'duplicate observer');armed=true;
    const renderer=one([...seen].filter(r=>r.isWebGLRenderer&&r.xr.isPresenting),'XR renderer');
    const root=new Set();
    for(const scene of seen)if(scene.isScene)scene.traverse(m=>{
      if(m.name==='hiding by hand (headset only)')root.add(scene);
    });
    const scene=one([...root],'game scene'),find=name=>{
      const list=[];scene.traverse(m=>{if(m.name===name&&m.isMesh)list.push(m);});return one(list,name);
    };
    const inner=find('way edge inside');board=find('xr words prompt');
    must(inner.geometry.type==='BoxGeometry'&&inner.geometry.index.count===36,'bar');
    must(board.geometry.type==='PlaneGeometry'&&board.material.map.isCanvasTexture,'prompt');
    const ctx=board.material.map.image.getContext('2d'),clear=ctx.clearRect,fill=ctx.fillText;
    ctx.clearRect=function(){rows=[];return clear.apply(this,arguments);};
    ctx.fillText=function(text,x,y){
      rows.push({text,x,y,font:this.font,fill:this.fillStyle,baseline:this.textBaseline,align:this.textAlign});
      return fill.apply(this,arguments);
    };
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    device=gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER);
    function pixels(vp){
      const [x,y,w,h]=vp;must(w===640&&h===640&&y===0&&(x===0||x===w),'viewport');
      const b=new Uint8Array(w*h*4);
      gl.readPixels(x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);
      return b;
    }
    for(const mesh of [inner,board]){
      const before=mesh.onBeforeRender,after=mesh.onAfterRender;
      let pending=null;
      mesh.onBeforeRender=function(r,room,cam){
        const ret=before.apply(this,arguments);
        if(r!==renderer||!r.xr.enabled||room!==scene)return ret;
        const eye=r.xr.getCamera().cameras.indexOf(cam);
        if(eye<0)return ret;
        const s=window.__gameXR.state();
        if(!s.hide.on||s.way.drawn?.mode!=='out'||s.veil.cut!==0)return ret;
        if(serial!==s.counts.pictures){
          serial=s.counts.pictures;step=s.game.steps;draws=[];pairs=[];
        }
        must(!pending&&step===s.game.steps&&cam.layers.test(mesh.layers),'wrong frame');
        const viewport=cam.viewport.toArray();
        const item={name:mesh.name,order:mesh.renderOrder,eye,step,viewport,
          view:cam.matrixWorldInverse.toArray(),projection:cam.projectionMatrix.toArray(),
          matrix:mesh.matrixWorld.toArray(),color:mesh.material.color.getHex()};
        pending={cam,item,old:pixels(viewport)};
        return ret;
      };
      mesh.onAfterRender=function(r,room,cam){
        if(pending&&r===renderer&&room===scene&&cam===pending.cam){
          const {item,old}=pending,now=pixels(item.viewport);
          draws.push(item);
          pairs.push(compare(old,now,mesh===board));
          pending=null;
        }
        return after.apply(this,arguments);
      };
    }
  }
  function read(s){
    must(armed&&s.counts.pictures===serial&&s.game.steps===step&&s.views===2,'wrong display '+s.game.steps);
    must(s.hands.gloves==='on'&&s.hide.on&&s.way.drawn.mode==='out'&&s.words.at.prompt,'not hidden');
    must(draws.length===4&&pairs.length===4,'draw count '+draws.length);
    for(const eye of [0,1]){
      const a=draws.filter(d=>d.eye===eye);
      must(a.length===2&&a[0].name==='way edge inside'&&a[1].name==='xr words prompt','draw order');
    }
    // The first read describes the step. The second describes the held
    // stereo photograph, with its own independently sampled change list.
    const photo=last===step;last=step;
    const map=board.material.map,g=board.geometry.parameters;
    let texture;
    if(photo&&map.version!==version){texture=map.image.toDataURL('image/png');version=map.version;}
    return {serial,device,draws,edge:s.way.drawn,hide:s.hide,words:s.words,rows,
      board:[g.width,g.height,map.image.width,map.image.height,map.version],texture,
      pairs:photo?pairs:pairs.map(({n,before,after})=>({n,before,after}))};
  }
  window.__hinge={attach,read};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,out,hand,...extra]=process.argv.slice(2);
  assert.deepEqual(extra,[]);
  const release=pins(id),lab=await loadNight(dir,walk,release);
  try{
    const plan=planExit(lab,hand);
    console.log(plan.key,plan.expected,digest(plan),plan.commands.length,plan.shots);
    if(out!=='--plan'){
      const stat=statfsSync('.');
      assert(stat.bavail*stat.bsize/1024>2101248+16384,'Allow for browser profile and saved images');
      mkdirSync(out,{recursive:true});await run(lab,plan.key,out,{plan,release,observer:observe});
      lab.m.pkg.site.clean();
    }
  }finally{await lab.close();}
  // openGame has a 90 second guard. Once the visit has closed, it needn't
  // keep Node alive. All captured files have been written synchronously.
  process.exit(0);
}
