// R687. Inject failures in memory only. Start with a passing control,
// require a changed input and reject failures caused just by a JS error.
// node tools/lib/sill-guards.mjs [recording] [R686 directory]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './diorama-route.mjs';
import {control,open} from './sill-run.mjs';
import {aligned} from './sill-check.mjs';
import {sameWorld,comparePlanes,visit,accept} from './sill-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export async function challenge(base,next){
  const names=[],rows=[];
  for(const mode of order){
    const a=base.result[mode],b=next.result[mode];
    aligned(a.v,b.v);
    rows.push(await visit(a,b));
  }
  const stats=accept(rows);
  function reject(name,fn){
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    names.push(name);
  }
  function route(mode,name,change,read=aligned){
    const a=base.result[mode].v,b=next.result[mode].v,v=structuredClone(b);
    change(v);assert.notEqual(hash(v),hash(b),name);
    reject(name,()=>read(a,v));
  }
  const at=(v,k)=>v.log.find(q=>q.game.steps===k);
  const shot=(v,k)=>v.shots.find(q=>q.step===k);
  route('still','unrelated switch prompt moved',v=>{at(v,184).board.x+=.001;});
  route('still','changed initial controller',v=>{v.log[0].controls=null;});
  route('still','wrong pull',v=>{at(v,4189).bar[0]+=.001;});
  route('still','double squeeze',v=>{at(v,4190).pulses++;});
  route('still','entry instruction shortened',v=>{shot(v,4189).draw.prompt.pop();});
  route('still','running sample removed',v=>{v.shots.splice(v.shots.indexOf(shot(v,4179)),1);});
  route('still','grip diagnostic missing',v=>{shot(v,4189).frames.splice(-2,1);});
  route('still','upper glass lowered',v=>{at(v,5041).hide.over-=.001;});
  route('still','sill raised into the soft edge',v=>{at(v,5041).board.y+=.003;},comparePlanes);
  route('stick','stick translated the guard',v=>{at(v,5041).head.x+=.001;});
  route('lean','second lens moved',v=>{shot(v,5041).draw.eyes[1].view[12]+=.001;});
  route('lean','lean too small',v=>{at(v,5041).fit.body.lean-=.01;});
  route('lean','no safety fade',v=>{at(v,5154).veil.dark=0;});
  route('lean','moved exit timing',v=>{at(v,5281).pulses--;});
  route('seen','changed discovery',v=>{v.beats.pop();});
  route('early','missing last black frame',v=>{v.shots.pop();});
  const find=(record,mode,k)=>record.result[mode].observations.find(q=>q.s.step===k);
  function pixel(name,mode,k,layer,e,x,y){
    const a=find(base,mode,k),b=find(next,mode,k);
    sameWorld(a,b);
    const data=Buffer.from(b.b[layer]);
    data[3*(640*(2*y+e)+x)]^=1;assert.notEqual(sha(data),sha(b.b[layer]));
    reject(name,()=>sameWorld(a,{...b,b:{...b.b,[layer]:data}}));
  }
  pixel('left glass changed','lean',5041,'bare',0,320,320);
  pixel('right unlabelled room changed','still',5041,'barePursuer',1,320,620);
  pixel('light leak with lining removed','still',4801,'slot',0,320,45);
  pixel('empty hallway changed','still',4801,'slotPursuer',1,320,45);
  pixel('outside view changed','still',5425,'live',1,120,300);
  pixel('catch changed','seen',4321,'live',0,320,320);
  const stamp=hash(rows);
  function reading(name,change){
    const copy=structuredClone(rows),lean=copy.find(r=>r.mode==='lean');
    change(lean.frames.find(f=>f.k===5041).box,lean.range);
    assert.notEqual(hash(copy),stamp,name);
    reject(name,()=>accept(copy));
  }
  reading('bottom edge cut',(eyes,range)=>{range.find(q=>q.k===5041).now=1;});
  reading('lost rightmost letters',eyes=>{eyes[1].ends[0][1]=0;});
  reading('lost leftmost letters',eyes=>{eyes[0].ends[0][0]=0;});
  reading('offscreen canvas fill',eyes=>{eyes[0].out=1;});
  reading('mark on the border',eyes=>{eyes[1].extreme=1;});
  for(const [j,name] of ['glove','keeper pull','Statue'].entries())
    reading('writing on the '+name,eyes=>{eyes[j%2].over[j]++;});
  eq(stats,accept(rows));eq(hash(rows),stamp);eq(new Set(names).size,names.length);
  return names;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,from,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  const a=await control(from),b=await open(dir,a);
  const names=await challenge(a,b);
  for(const name of names)console.log('Rejected',name);
  console.log('Refused',names.length,'changes',hash(names));
}
