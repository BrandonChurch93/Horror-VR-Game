// R698. Verify the rejected observation as a negative fixture. First
// require an unmodified recording to pass each *diagnostic*, including
// its expected failure pattern. Do not rely on the pre-existing failure
// of the installation gate as a reason to reject a private mutation.
// DIORAMA=out/work/diorama532 node tools/lib/bezel-guards.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {report} from './recess-run.mjs';
import {source,exposed} from './valance-lcd.mjs';
import {current} from './bezel-build.mjs';
import {order,panel,lift,schedule} from './bezel-live.mjs';
import {pair} from './bezel-run.mjs';
import {compare,shutter} from './bezel-check.mjs';
import {measure,inspectPair,message,stamped} from './bezel-eyes.mjs';

const eq=assert.deepStrictEqual,n=640;
function alter(v,key,index,edit){
  assert(index>=0&&index<v[key].length);
  const list=v[key].slice(),copy=structuredClone(list[index]),seal=hash(copy);
  edit(copy);assert.notEqual(hash(copy),seal,'ineffective edit');
  list[index]=copy;return {...v,[key]:list};
}
function replace(o,key,replacement){
  assert(!o.b[key].equals(replacement),'unchanged '+key);
  return {...o,b:{...o.b,[key]:replacement}};
}
function copyEye(a,b,e,first=0,last=n){
  const bytes=Buffer.from(a);
  for(let y=first;y<last;y++){
    const j=(2*y+e)*3*n;b.copy(bytes,j,j,j+n*3);
  }
  return bytes;
}
export async function guards(captures=null,checked=null){
  const sets=captures??await pair(),views=checked??await inspectPair(sets),rejected=[];
  for(const mode of order){
    const {v,observations}=sets.after.result[mode],p=schedule(mode),old=sets.before.result[mode];
    const seal=hash(v),at=(k,age=0)=>observations.find(o=>o.s.step===k&&(o.s.age??0)===age);
    const reject=(label,fn)=>{
      assert.throws(fn,{code:'ERR_ASSERTION'},mode+' passed '+label);
      rejected.push(mode+': '+label);
    };
    const check=value=>compare(old.v,value,!p.caught);
    report(v,p,current);check(v);shutter(old.v,v,p,!p.caught);
    const shot=(label,o,edit)=>reject(label,()=>report(alter(v,'shots',v.shots.indexOf(o.s),edit),p,current));
    const log=(label,index,edit)=>reject(label,()=>check(alter(v,'log',index,edit)));
    const turn=at(p.valance.inspect[0]),stop=v.interruption.i;
    shot('lost entry guard',turn,s=>{s.frames=s.frames.filter(f=>f.mode!=='bareCast');});
    shot('shifted display',turn,s=>{s.frames[0].frame++;});
    log('moved hand',turn.s.index,r=>{r.hand[0]+=.001;});
    log('moved prompt',turn.s.index,r=>{r.board.yaw+=.01;});
    log('changed ending',stop,r=>{r.result.jobsFixed--;});
    log('stale report',v.log.findIndex(r=>r.night===1&&r.phase==='title'),r=>{r.summaryLine='Wrong night';});
    log('wrong next seed',v.log.length-1,r=>{r.seed++;});
    const [k,a]=views.output[mode].route.visible.at(-1),hunter=at(k,a);
    const layers=hunter.s.frames;
    assert(layers.some(f=>f.mode==='pursuer')&&!hunter.b.live.equals(hunter.b.pursuer));
    reject('lost hunter',()=>check(alter(v,'shots',v.shots.indexOf(hunter.s),
      s=>{s.frames[0].rgb=layers.find(f=>f.mode==='pursuer').rgb;})));
    const feed=(label,index)=>reject(label,()=>shutter(old.v,alter(v,'cameras',index,
      c=>{c.hash=(c.hash[0]==='0'?'1':'0')+c.hash.slice(1);}),p,!p.caught));
    feed('different feed',0);
    if(mode==='sneak'){
      const o=at(panel),base=old.observations.find(x=>x.s.step===panel),{cells}=await source(o.s);
      const {b}=o;
      for(const key of ['noRow','noInnerRow','noInner','noTablet','oldGrip','oldDry','noBoth']){
        shot('missing '+key,o,s=>{s.frames=s.frames.filter(f=>f.mode!==key);});
      }
      for(const step of lift){
        const x=at(step);stamped(x);
        const depth={...x.s.depth,test:!x.s.depth.test};
        reject('wrong depth '+step,()=>stamped({...x,s:{...x.s,depth}}));
      }
      reject('shifted grip',()=>stamped({...o,r:{...o.r,inner:o.r.inner.map(x=>x+.001)}}));
      reject('old frame at restore',()=>stamped(replace(o,'again',b.oldGrip)));
      reject('no lower transition',()=>shutter(old.v,alter(v,'log',at(33061).s.index,
        r=>{r.tablet=false;}),p,true));
      for(const c of views.output[mode].motion.filter(q=>q.k===33021||q.k===33041)){
        const i=v.cameras.findIndex(q=>q.step===c.k);assert(i>=0);feed('wrong new feed '+c.k,i);
      }
      for(const [e,label] of ['left','right'].entries()){
        message(base,o,e,cells,true);measure(o,e);
        const probe=(reason,fake)=>reject(label+' '+reason,()=>message(base,fake,e,cells,true));
        const scene=(reason,fake)=>reject(label+' '+reason,()=>measure(fake,e));
        const swap=(key,f)=>replace(o,key,copyEye(b[key],f,e));
        probe('old text overlap',swap('live',b.oldGrip));
        probe('no message',swap('live',b.noRow));
        probe('omitted row still printed',swap('noRow',b.live));
        probe('changed source row',{...o,s:{...o.s,draw:{...o.s.draw,strip:['','Stale repair']}}});
        probe('missing old depth control',swap('oldGrip',b.live));
        scene('whole grip hidden',swap('live',b.noInner));
        scene('grip hidden off screen',swap('noTablet',b.noBoth));
        const {first}=exposed(o,e);
        const partial=replace(o,'live',copyEye(b.live,b.noInner,e,first,first+1));
        probe('lost lower row',partial);
        const baseline=measure(o,e);
        reject(label+' changed below tablet',()=>eq(measure(partial,e),baseline));
        const corner=Buffer.from(b.live);corner[e*n*3]^=1;
        scene('edited background',replace(o,'live',corner));
      }
    }
    eq(hash(v),seal);
  }
  eq(new Set(rejected).size,rejected.length);
  return {before:views.before,after:views.after,views:hash(views),rejected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.cache(false);sharp.concurrency(1);
  const q=await guards();
  console.log('Challenges',q.rejected.length,hash(q),JSON.stringify(q));
}
