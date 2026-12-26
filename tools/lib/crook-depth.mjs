// R737. Paired eyes in the *same* uninstalled C locker. Vary only the
// actor. A depth sample is not evidence of brightness or recognition.
// node tools/lib/crook-depth.mjs full|marks [24030 24060]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {stage} from './tambour-visit.mjs';
import {reader,id,marks} from './tambour-depth.mjs';
import {span} from './tambour-path.mjs';
import {check,anchors} from './crook-pass.mjs';

const eq=assert.deepStrictEqual;
const tags=['all','body','head','bulb','jaw','maw','stalk','neck','left','right','torch'];
const N=640;
// Retain the R736 anchors including the one-step gap; add the actual
// last patrol pose, the turn past the post, and both fade boundaries.
export const samples=[-1,...new Set([...marks('24030'),1,5,16,17,19,20,21,25,51].sort((a,b)=>a-b))];
export function count({out,mask}){
  const bins=new Uint32Array(Object.keys(id).length);
  for(let i=0;i<mask.length;i++)bins[mask[i]]++;
  eq(mask.length,N*N);eq(sha(mask),out.mask);
  eq(bins.slice(id.body,id['leg 1']+1).reduce((v,x)=>v+x,0),out.all);
  for(const k of ['body','head','bulb','torch','shutter','pull','push'])eq(bins[id[k]],out[k]);
  eq([bins[id['hand: left']],bins[id['hand: right']]],[out.left,out.right]);
  eq(out.inPane,out.all);
  return {...out,jaw:bins[id.jaw],maw:bins[id.maw],stalk:bins[id.stalk],
    neck:bins[id['lower neck']]+bins[id['upper neck']]};
}
function sequence(){
  const seen=[{},{}],both={},clear={},totals=[{},{}],max=[{},{}],minClear=[{},{}];
  const trace=createHash('sha256');
  function add(t,fade,pair){
    for(const tag of tags){
      for(const [eye,sample] of pair.entries()){
        const v=sample[tag];assert(Number.isInteger(v)&&v>=0);
        if(v)span(seen[eye][tag]??=[],t);
        totals[eye][tag]=(totals[eye][tag]??0)+v;
        if(!max[eye][tag]||v>max[eye][tag][0])max[eye][tag]=[v,t];
        if(t>=0&&!fade&&(!minClear[eye][tag]||v<minClear[eye][tag][0]))minClear[eye][tag]=[v,t];
      }
      if(pair.every(m=>m[tag]>0)){
        span(both[tag]??=[],t);
        if(t>=0&&!fade)span(clear[tag]??=[],t);
      }
    }
    trace.update(JSON.stringify([t,fade,pair.map(e=>[...tags.map(tag=>e[tag]),e.mask,e.behind,e.hiddenBy])]));
  }
  return {add,finish:()=>({seen,both,clear,totals,max,minClear,trace:trace.digest('hex')})};
}

export async function compare(f,name,mode='full',save){
  assert(['full','marks'].includes(mode));
  const whole=mode==='full',readers=[reader(N),reader(N)],old=sequence(),turn=sequence();
  const rows=[],joint={},changes=[{},{}],saved=new Set(samples);
  let frames=0,rays=0,ties=0;
  const safety=await check(f,name,'C',({q,shot,t,age,fade,evidence})=>{
    const proof=saved.has(t);
    if(!whole&&!proof)return;
    // In reader, index 0 is the installed metal front. Use index 1
    // for BOTH figures here. The other pass is not an A/B variable.
    const changed={...q,actor:shot.actor};
    const data=readers.map((fn,e)=>[fn(q,e,null,proof)[1],fn(changed,e,null,proof)[1]]);
    const eyes=data.map(pair=>pair.map(s=>{
      if(proof){rays+=s.out.rays.length;ties+=s.out.ties;}
      return count(s);
    }));
    if(t===-1)for(const [a,b] of eyes)eq(a,b);
    if(whole){
      eq(t,frames-151);
      old.add(t,fade,eyes.map(e=>e[0]));
      turn.add(t,fade,eyes.map(e=>e[1]));
      for(const [e,[a,b]] of eyes.entries())for(const tag of tags){
        if(!!a[tag]!==!!b[tag])span(changes[e][(b[tag]?'gained ':'lost ')+tag]??=[],t);
      }
      for(const [type,field] of [['old',0],['turn',1]]){
        const both=eyes.map(x=>x[field]);
        for(const [key,keys] of [['face',['head','jaw','maw']],['face and bulb',['head','jaw','maw','bulb']]]){
          if(t>=0&&fade===0&&both.every(o=>keys.every(k=>o[k])))span(joint[type+' '+key]??=[],t);
        }
      }
    }
    frames++;
    if(!proof)return;
    const {k,travel}=q.now;
    const row={t,k,age,travel,fade,at:q.at.toArray(),views:hash(q.lenses),
      old:evidence.old.collisions,changed:evidence.trialTouch.collisions,eyes};
    rows.push(row);save?.(name,t,row,data,q,shot);
  });
  eq(rows.map(r=>r.t),samples);
  eq(frames,whole?237:samples.length);
  const result={name,mode,N,frames,rows,proof:hash(rows),safety:hash(safety),controller:safety.replay,
    locked:safety.locked,moves:safety.moves,rays,ties};
  if(whole)Object.assign(result,{old:old.finish(),turn:turn.finish(),joint,changes});
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...names]=process.argv.slice(2),f=await stage();
  for(const name of names.length?names:Object.keys(anchors)){
    const r=await compare(f,name,mode);
    console.log('Compare',name,hash(r),JSON.stringify(r));
  }
}
