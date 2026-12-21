// R507 control, NOT a replacement game. Remove one mesh only inside
// the actual security camera render. Keep the primary headset draw.
// node tools/lib/tablet-motion-camera.mjs record FRESH
// node tools/lib/tablet-motion-camera.mjs read R506_RAIL FRESH
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {control} from './tablet-motion-stand.mjs';
import {record} from './tablet-motion-live.mjs';
import {assets} from './tablet-motion-read.mjs';
import {load} from './tablet-motion-store.mjs';
import {readControl} from './tablet-motion-control.mjs';
import {plane,feeds,shot} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
export function omitCamera(){
  const p=control('rail');
  const after=(line,instruction)=>{
    eq(p.code.split(line).length,2,line);
    p.code=p.code.replace(line,()=>line+'\n'+instruction);
  };
  after("check(!renderer.xr.enabled&&camera.isPerspectiveCamera,'security camera');",
    'active.removed=board.visible?mesh(board):null;board.visible=false;');
  after('if(active.feed){',
    "check(!board.visible&&!renderer.xr.enabled,'unexpected eye exclusion');board.visible=!!active.removed;");
  return {...p,slot:'xrClose'};
}

function compare(a,b){
  const {v}=a,w=b.v;
  assets(w);eq(w.program,sha(omitCamera().code));
  for(const key of ['mode','summary','script','card','iwer','init','query','eye','commands',
    'device','opening','events','final','stop'])eq(w[key],v[key],key);
  // The emulator can spend a different number of steps at the title.
  // Bind every absolute clock in each visit to ONE origin. Compare all
  // body steps, rule ticks, display counters and packets without retiming.
  const origin=x=>x.log[0].clock-x.log[0].game.steps;
  const origins=[origin(v),origin(w)];
  assert(origins.every(n=>Number.isSafeInteger(n)&&n>=0));
  function aligned({clock,...record},side){
    eq(clock,origins[side]+(record.game?.steps??record.step),'clock drift');
    return record;
  }
  eq(w.log.length,v.log.length);
  for(const [i,r] of v.log.entries())eq(aligned(w.log[i],1),aligned(r,0),'packet '+i);
  eq(w.requests.map(r=>r.key).sort(),v.requests.map(r=>r.key).sort());
  eq(feeds(w,[]),a.feedSteps);
  eq(w.shots.length,v.shots.length);
  const exposures=[],changed=[];
  for(const [i,c] of v.cams.entries()){
    const {calls,hash:original,lit,...rest}=c;
    const {calls:omitted,hash:masked,lit:bright,removed,...same}=w.cams[i];
    eq(same,rest);eq(omitted,[]);eq(!!removed,!!calls.length);
    if(!removed)eq([masked,bright],[original,lit],'non-target camera '+c.step);
    if(removed){
      // The previous visible board, not the words drawn after G.frame.
      const old=v.shots.findLast(s=>s.step<c.step);
      assert(old&&old.frames[0].draw.board);eq(removed,old.frames[0].draw.board);
    }
    exposures.push({step:c.step,excluded:!!removed,changed:original!==masked});
  }
  assert(exposures.some(q=>q.excluded));
  let pairs=0;
  for(const [i,s] of v.shots.entries()){
    const row=shot(w,b.pixels,i);
    const {frames,...base}=s,{frames:other,...masked}=w.shots[i];
    eq(aligned(masked,1),aligned(base,0));eq(other.length,frames.length);
    for(const [j,f] of frames.entries()){
      const d=f.draw,h=other[j];
      eq([h.frame,h.draw],[f.frame,d]);
      const rgb=a.pixels[i][j],alt=b.pixels[i][j],n=v.eye;pairs++;
      if(rgb.equals(alt)){eq(f.gl,h.gl);continue;}
      const exp=exposures[d.camera];
      assert(d.drawn&&exp?.changed,'unexpected alteration at '+s.step);
      const eyes=d.eyes.map((e,side)=>{
        const face=plane(e,d.faces.picture,n);
        const shutter=w.cams[d.camera];
        // Map the changed pixel centre into actual Camera 1 UV, then
        // invert the security lens into the briefly omitted mesh. Lens
        // NDC is already aspect corrected. The common n cancels.
        const image=plane(shutter,shutter.removed,n);
        const direct=d.board&&plane(e,d.board,n);
        let count=0,onMesh=0,alsoDirect=0;
        for(let y=0;y<n;y++)for(let x=0,k=3*(2*y+side)*n;x<n;x++,k+=3){
          if(rgb[k]===alt[k]&&rgb[k+1]===alt[k+1]&&rgb[k+2]===alt[k+2])continue;
          const uv=face.inside(x,y);
          assert(uv,'outside Camera 1 at '+s.step+' / '+side+' / '+x+','+y);
          if(image.inside(uv[0]*n-.5,uv[1]*n-.5))onMesh++;
          if(direct?.inside(x,y))alsoDirect++;
          count++;
        }
        return {count,onMesh,alsoDirect};
      });
      changed.push({step:s.step,mode:d.mode,at:exp.step,eyes,notice:!!row.eyes[0].notice});
    }
  }
  // A board draw alone is not enough. Demand an actual change on
  // both eyes in a live picture where not even a direct board exists.
  assert(changed.some(c=>c.mode==='moving'&&!c.notice&&c.eyes.every(e=>e.onMesh>0&&e.alsoDirect===0)),
    'no two-eye camera-only difference');
  return {visit:b.visit,obs:b.obs,reference:a.visit,commands:v.commands,requests:w.requests.length,
    origins,samples:v.shots.length,pairs,exposures,changed,live:changed.filter(x=>x.mode==='moving')};
}
export async function camera(old,dir){
  const a=await readControl('rail',old),b=await load(dir),proof=compare(a,b);
  // A changed step, a stolen eye, or a feed change when there was no
  // board has to be rejected, even with a readable recording.
  const reject=(obj,k,value)=>{
    const good=obj[k];assert.notDeepEqual(good,value);
    try{obj[k]=value;assert.throws(()=>compare(a,b),{code:'ERR_ASSERTION'});}
    finally{obj[k]=good;}
  };
  reject(b.v.log[0].game,'steps',0);
  reject(b.v.log.at(-1),'clock',b.v.log.at(-1).clock+1);
  reject(b.v.shots.at(-1),'clock',b.v.shots.at(-1).clock+1);
  reject(b.v.cams.find(c=>!c.removed),'hash','0'.repeat(64));
  reject(b.v.shots[0].frames[0].draw.eyes,1,b.v.shots[0].frames[0].draw.eyes[0]);
  eq(proof,compare(a,b));
  return {...proof,denied:5,signature:hash(proof)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,dest,...more]=process.argv.slice(2);eq(more,[]);
  if(op==='record'){
    assert(dir&&!dest);
    await record({...omitCamera(),out:dir});
  }else{
    eq(op,'read');assert(dir&&dest);
    console.log('Camera',JSON.stringify(await camera(dir,dest)));
  }
}
