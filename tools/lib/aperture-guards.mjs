// R699. Each private alteration starts with passing original data.
// DIORAMA=out/work/diorama532 node tools/lib/aperture-guards.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {report} from './recess-run.mjs';
import {source,exposed} from './valance-lcd.mjs';
import {current} from './aperture-build.mjs';
import {order,panel,lift,schedule} from './bezel-live.mjs';
import {pair} from './aperture-run.mjs';
import {compare,shutter} from './aperture-check.mjs';
import {contact,message,stamped} from './bezel-eyes.mjs';
import {inspectPair,handle} from './aperture-eyes.mjs';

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
    const check=value=>compare(old.v,value);
    report(v,p,current);check(v);shutter(old.v,v,p);
    const shot=(label,o,edit)=>reject(label,()=>report(alter(v,'shots',v.shots.indexOf(o.s),edit),p,current));
    const log=(label,index,edit)=>reject(label,()=>check(alter(v,'log',index,edit)));
    const turn=at(p.valance.inspect[0]),stop=v.interruption.i;
    log('extra first title draw',0,r=>{r.draws.canvas++;});
    log('different title grip',0,r=>{r.hand[1]+=.001;});
    log('different glove tip',0,r=>{r.drawn.end[0]+=.001;});
    log('changed second title draw',1,r=>{r.draws.canvas--;});
    log('changed first night draw',2,r=>{r.draws.canvas--;});
    reject('corrupted control title',()=>compare(alter(old.v,'log',0,r=>{r.drawn.end[1]+=.002;}),v));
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
      c=>{c.hash=(c.hash[0]==='0'?'1':'0')+c.hash.slice(1);}),p));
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
      for(const step of [33001,33061]){
        const x=at(step),control=old.observations.find(o=>o.s.step===step);
        handle(control,x);
        for(const [e,label] of ['left','right'].entries()){
          const {b}=x,cut=copyEye(b.live,b.noInner,e,590,620);
          const fake=replace(x,'live',cut);
          reject(label+' unbacked gap '+step,()=>contact(fake,e));
        }
      }
      log('skip a draw',o.s.index,r=>{r.count--;});
      log('extra render',o.s.index,r=>{r.draws.canvas++;});
      reject('shifted grip',()=>stamped({...o,r:{...o.r,inner:o.r.inner.map(x=>x+.001)}}));
      reject('old frame at restore',()=>stamped(replace(o,'again',b.oldGrip)));
      reject('no lower transition',()=>shutter(old.v,alter(v,'log',at(33061).s.index,
        r=>{r.tablet=false;}),p));
      for(const c of views.output[mode].motion.filter(q=>q.k===33021||q.k===33041)){
        const i=v.cameras.findIndex(q=>q.step===c.k);assert(i>=0);feed('wrong new feed '+c.k,i);
      }
      for(const [e,label] of ['left','right'].entries()){
        message(base,o,e,cells);contact(o,e);
        const probe=(reason,fake)=>reject(label+' '+reason,()=>message(base,fake,e,cells));
        const scene=(reason,fake)=>reject(label+' '+reason,()=>contact(fake,e));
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
        const baseline=contact(o,e);
        reject(label+' changed below tablet',()=>eq(contact(partial,e),baseline));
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
