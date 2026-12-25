// R697. Each test starts with a passing capture. Only a private copy
// is changed. A false result must fail for an assertion, not a crash.
// node tools/lib/valance-guards.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {order,schedule,panel,targets} from './valance-live.mjs';
import {pair} from './valance-run.mjs';
import {baseline,compare,anchors} from './valance-check.mjs';
import {match,obstruction,safe,measure} from './valance-eyes.mjs';
import {depths,exposed} from './valance-lcd.mjs';
import {report} from './recess-run.mjs';
import {current} from './valance-build.mjs';

const eq=assert.deepStrictEqual;
function altered(v,key,i,fn){
  const a=v[key].slice(),piece=structuredClone(a[i]),was=hash(piece);
  fn(piece);assert.notEqual(hash(piece),was,'ineffective test edit');
  a[i]=piece;return {...v,[key]:a};
}
export async function guards(){
  const prior=baseline(),{before:a,after:b}=await pair(),rejected=[];
  for(const mode of order){
    const old=a.result[mode],now=b.result[mode],{v,observations}=now;
    const t=targets[mode],p=schedule(mode,'after'),at=k=>observations.find(o=>o.s.step===k);
    const start=hash(v),x=at(t[0]),y=at(t[1]);
    const reject=(label,fn)=>{
      assert.throws(fn,{code:'ERR_ASSERTION'},mode+' missed '+label);
      rejected.push(mode+': '+label);
    };
    const control=await measure(old,'before',mode);
    const trial=await measure(now,'after',mode,old);
    safe(control.rows,trial.rows,mode);
    report(v,p,current);compare(prior[mode],v,'after');
    const metadata=(name,o,f)=>reject(name,()=>report(altered(v,'shots',v.shots.indexOf(o.s),f),p,current));
    metadata('lost cast mask',x,s=>{s.frames=s.frames.filter(f=>f.mode!=='bareCast');});
    metadata('missing rig',y,s=>{s.rigs[0]=0;});
    metadata('reversed eyes',x,s=>{s.frames[0].gl.reverse();});
    reject('stale anchor',()=>anchors(altered(v,'log',x.s.index,r=>{r.board.yaw-=.1;}),'after'));
    reject('changed hands',()=>compare(prior[mode],altered(v,'log',x.s.index,
      r=>{r.controls.left.buttons[1]=1;}),'after'));
    reject('changed report',()=>compare(prior[mode],altered(v,'log',
      v.log.findIndex(r=>r.night===1&&r.phase==='title'),r=>{r.summaryLine='Wrong result';}),'after'));
    for(const [e,label] of ['left','right'].entries()){
      function fake(reason,edit){
        const q=structuredClone(trial.rows),r=q.find(row=>row.k===t[e]),seal=hash(r);
        edit(r.box[e]);assert.notEqual(hash(r),seal);
        reject(label+' '+reason,()=>safe(control.rows,q,mode));
      }
      fake('clipped fill',box=>{box.clipped=1;});
      fake('lost final word',box=>{box.ends.at(-1)[1]=0;});
      for(const [i,piece] of ['glove','grip','hunter'].entries())fake('obscured '+piece,box=>{box.over[i]=1;});
      const reference=old.observations.find(o=>o.s.step===t[e]),o=at(t[e]);
      for(const layer of ['bare','live']){
        const bytes=Buffer.from(o.b[layer]);bytes[3*640*e]^=1;
        reject(label+' wrong '+layer+' corner',()=>match(reference,{...o,b:{...o.b,[layer]:bytes}}));
      }
    }
    if(mode==='sneak'){
      const o=at(panel);
      metadata('missing grip transform',o,s=>{s.innerWorld.pop();});
      metadata('missing blanked message',o,s=>{s.frames=s.frames.filter(f=>f.mode!=='noRow');});
      for(const [e,label] of ['left','right'].entries()){
        depths(o.s,e);
        reject(label+' handle at the strip',()=>depths({...o.s,innerWorld:o.s.draw.faces.strip.world},e));
        const {first}=exposed(o,e),j=3*640*(2*first+e);
        const absent=Buffer.from(o.b.noInner);o.b.live.copy(absent,j,j,j+3*640);
        reject(label+' lost lower grip row',()=>exposed({...o,b:{...o.b,noInner:absent}},e));
        const probe=(name,edit)=>reject(label+' '+name,()=>obstruction({...o,b:{...o.b,...edit}},e));
        probe('grip never omitted',{noInner:o.b.live});
        probe('row never omitted',{noRow:o.b.live,noInnerRow:o.b.noInner});
        probe('omitted tablet instead',{noInner:o.b.noTablet});
      }
    }
    eq(hash(v),start);
  }
  eq(new Set(rejected).size,rejected.length);
  return {before:hash(a.store),after:hash(b.store),rejected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.cache(false);sharp.concurrency(1);
  const q=await guards();
  console.log('Challenges',q.rejected.length,hash(q),JSON.stringify(q));
}
