// R776. Keep the guard's view, including every wall and the desk.
// node tools/lib/portent-plates.mjs labels
// node tools/lib/portent-plates.mjs write|read|delivered out/work/plates533
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,sha} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {lab} from './matins-room.mjs';
import {test} from './portent-check.mjs';
import {counts} from './portent-depth.mjs';
import {leave} from './portent-input.mjs';
const eq=assert.deepStrictEqual;
export const renderer='Seed 19. Opaque stereo depth, not the lit game or a headset recording. The Listener is a stand-in.';
export const spec=[
  [1719,'The Listener stand-in before and after a quiet sidestep at the office window in stereo depth',[
    ['desk','By the recorder   /   View blocked','Stereo depth   ·   41884',true],
    ['glass','Three metres left   /   Same instant','Stereo depth   ·   41884',false],
    ['detail','Through the office window','Depth 4x   ·   41884',false]]],
  [1720,'The Listener on patrol and in pursuit after one change of pace in stereo depth',[
    ['soft','One walking step   /   Patrol','Stereo depth   ·   41944',false],
    ['loud','Running step   /   Hunts out of view','Stereo depth   ·   41944',true],
    ['lunge','After the running step   /   Caught','Depth   ·   0.30 s into catch',true]]]
];
// Both eyes use the same fixed-size square, locked by the union of
// the surviving projected parts. Nothing behind the wall is restored.
function detail({pixels,notes}){
  const n=640,zoom=4,edge=n/zoom;
  const boxes=notes.marks.flatMap(m=>Object.keys(m.seen).map(k=>m.bounds[k]));
  const [x,y]=[0,1].map(i=>{
    const a=Math.min(...boxes.map(b=>b[i])),b=Math.max(...boxes.map(b=>b[i+2]));
    const d=Math.max(0,Math.min(n-edge,Math.floor((a+b+1-edge)/2)));
    assert(a>=d&&b<d+edge);return d;
  });
  const crop=[x,y,edge,edge,zoom],out=Buffer.alloc(pixels.length);
  eq([pixels.length,sha(pixels)],[n*n*6,notes.full]);
  for(let j=0;j<n;j++)for(let i=0;i<n*2;i++){
    const a=3*((y+Math.floor(j/zoom))*2*n+x+(i>=n?n:0)+Math.floor(i%n/zoom));
    const b=3*(j*2*n+i);
    out[b]=pixels[a];out[b+1]=pixels[a+1];out[b+2]=pixels[a+2];
    if(!(i%zoom||j%zoom))assert(pixels.subarray(a,a+3).equals(out.subarray(b,b+3)));
  }
  return {pixels:out,notes:{...notes,crop}};
}
const takes=[
  ['walk',[['41884','desk']]],
  ['step',[['41709'],['41710'],['41884','glass'],['41944','soft'],['41955'],['42454'],['42541'],['42601']]],
  ['risk',[['41884'],['41944','loud'],['41955'],['41985'],['c0'],['c18','lunge'],['c84'],['c85']]]
];
function compare(frames,runs){
  const get=(k,m)=>frames.get(k+':'+m),walk=get('walk',leave);
  const step=m=>get('step',m),risk=m=>get('risk',m),s=step(leave);
  for(const k of ['hand','actor','time','pose','head','pad','yaw','pitch','mode','job'])eq(walk[k],s[k],k);
  // Compare raw coordinates, not rounded notes. Accumulating 180
  // steps at 1/60 m introduces a sub-picometre difference on x.
  const same=(x,y)=>assert(Math.abs(x-y)<1e-10,x+' vs '+y);
  same(walk.guard[0]-s.guard[0],3);same(walk.guard[1],s.guard[1]);
  eq(counts(walk),[[3002,0,0,0,0],[3010,0,0,0,0]]);
  eq(counts(s),[[3362,3208,446,652,96],[3365,3212,442,649,94]]);
  eq(counts(step(41709)).map(v=>v.slice(1)),[[1,0,0,1],[3,0,0,3]]);
  eq(counts(step(41710)).map(v=>v[2]),[8,10]);
  for(const m of [leave,leave+hz,41955]){
    const a=step(m),b=risk(m);
    for(const k of ['head','pitch','yaw','step','time','pace','pad','job'])eq(a[k],b[k],k);
    a.guard.forEach((v,i)=>same(v,b.guard[i]));
    a.lenses.forEach((eye,i)=>{
      eq(eye.proj,b.lenses[i].proj);
      eye.view.forEach((v,j)=>same(v,b.lenses[i].view[j]));
    });
    if(m===leave){
      for(const k of ['pose','actor','marks','mode'])eq(a[k],b[k],k);
    }else{
      eq([a.mode,b.mode],['patrol','hunt']);
      assert(a.marks.every(x=>x.seen.head>0));
      eq(counts(b),[[0,0,0,0,0],[0,0,0,0,0]]);
      assert(a.distance>b.distance);assert.notEqual(a.pose,b.pose);
    }
  }
  eq(step(42454).grip.slice(0,4),['H22','in',true,true]);
  eq([step(42541).body,step(42601).body,step(42601).dark],['hidden','hidden',0]);
  eq([risk('c0').step,risk('c18').elapsed/hz,risk('c84').dark,risk('c85').dark],[41986,.3,0,1]);
  assert(risk('c18').marks.every(m=>m.seen.head>0));
  eq(runs.map(u=>[u.key,u.stop,u.finish]),[['walk',42001,'caught'],['step',43186,'dawn'],['risk',41986,'caught']]);
  eq(new Set(runs.map(u=>u.next)).size,1);
}
async function record(){
  const f=await lab(),make=await stereo(),images=new Map(),frames=new Map(),runs=[];
  const hand='left';
  for(const [key,rows] of takes){
    const read=make(),want=new Map(rows);
    const watch=ctx=>{
      const m=mark(ctx);if(!want.has(m))return;
      const name=want.get(m);want.delete(m);
      const view=read(ctx,key,{pixels:!!name}),d=view.notes;
      d.lenses=ctx.cameras.map(c=>({view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)}));
      eq(hash(d.lenses),d.eyes);
      eq([d.hand,d.key,d.mark],[hand,key,m]);frames.set(key+':'+m,d);
      console.log('Seen',key,name??'-',JSON.stringify(short(d)));
      if(name){assert(!images.has(name));images.set(name,view);}
    };
    // Cold direct comparisons live in portent-check. Store the
    // device digest so the independently made records must agree.
    const {pad,body,rules,events,replay,warning,stop,finish,next}=await test(f,hand,key,watch,false);
    runs.push({hand,key,pad,body,rules,events,replay,sound:warning.cues,stop,finish,next});
    eq(want.size,0);
  }
  compare(frames,runs);
  images.set('detail',detail(images.get('glass')));
  const proof=hash([...frames]),evidence={renderer,takes,runs,proof,views:frames.size};
  console.log('Measured',frames.size,images.size,proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates533'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  return assemble(op,dest,spec,record);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
