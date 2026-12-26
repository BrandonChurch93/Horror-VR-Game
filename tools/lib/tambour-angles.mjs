// R736. Verify the late patrol where the eye-level opening becomes
// narrower than the guard's view. No new path, rotation or lighting.
// node tools/lib/tambour-angles.mjs full|marks [left|right ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {hash} from './listener-walk.mjs';
import {inspect,stage} from './tambour-visit.mjs';
import {openRoom} from './tambour-scene.mjs';
import {span} from './tambour-path.mjs';
import {paneOf,reader,id} from './tambour-depth.mjs';

const eq=assert.deepStrictEqual;
const first=32678,last=33086;
const marks=[31696,32678,32682,32711,32784,32877,32942,32958,33000,33002,33046,33059,33086];
const probe=()=>({head:[],body:[],bulb:[],any:[]});
const active=({headIn,bodyIn,bulbIn,inPane})=>({head:headIn,body:bodyIn,bulb:bulbIn,any:inPane});
const sum=arr=>arr.reduce((n,[a,b])=>n+b-a+1,0);

// For each centre sample occupied by the original head in the clear
// part of the hide mask, record what actually replaces it in the trial.
// No part gets excluded because it also covers something else.
function explain([stock,trial]){
  const what={},bounds=[640,640,-1,-1];
  let total=0,absent=0;
  for(let i=0;i<stock.mask.length;i++)if(stock.mask[i]===id.head&&stock.band[i]){
    assert(trial.band[i]);total++;
    const x=i%640,y=Math.floor(i/640);
    bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
    bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    if(trial.mask[i]===id.head)continue;
    const label=Object.keys(id)[trial.mask[i]];
    assert(trial.depth[i]>stock.depth[i],label);
    what[label]=(what[label]??0)+1;absent++;
  }
  eq(total,stock.out.headIn);eq(total-absent,trial.out.headIn);
  return {what,bounds:total?bounds:null};
}
export async function angles(f,hand,mode,save=null){
  assert(['left','right'].includes(hand));assert(['full','marks'].includes(mode));
  const panel=paneOf(),room=openRoom(hand),scan=[reader(640),reader(640)];
  const missing=[probe(),probe()],both=probe(),lost=[{},{}],rows=[],times=[];
  const tape=createHash('sha256');
  let fixed;
  const replay=await inspect(f,hand,ctx=>{
    const {state:s}=ctx,t=s.game.steps;
    const proof=marks.includes(t),inside=t>=first&&t<=last;
    // Complete the actual pull, close and stow cycle before skipping
    // to the late pass. Each controller display still goes to the game.
    if(t<=22016){room.snapshot(ctx);return;}
    if(!proof&&!(inside&&mode==='full'))return;
    const q=room.snapshot(ctx),pane=panel(ctx);
    eq([s.game.phase,s.hide.on,!!pane,s.veil.dark,q.now.active,q.now.travel],
       ['hidden',true,true,0,null,0]);
    const views=hash(q.lenses);
    if(!fixed)fixed=views;
    eq(views,fixed);
    const data=scan.map((fn,e)=>fn(q,e,pane,proof)),eyes=data.map(pair=>pair.map(a=>a.out));
    if(inside){
      times.push(t);
      tape.update(JSON.stringify([t,views,eyes.map(pair=>pair.map(o=>o.mask))]));
      const masked=eyes.map(([old,door],e)=>{
        const a=active(old),b=active(door),out={};
        for(const key of Object.keys(a)){
          out[key]=a[key]>0&&b[key]===0;
          if(out[key])span(missing[e][key],t);
        }
        if(out.head)for(const [label,n] of Object.entries(door.hiddenBy))
          lost[e][label]=(lost[e][label]??0)+n;
        return out;
      });
      for(const key of Object.keys(both))if(masked.every(q=>q[key]))span(both[key],t);
    }
    if(!proof)return;
    const row={t,k:t,age:null,travel:q.now.travel,fade:s.veil.dark,pane:true,views,
      phase:s.game.phase,at:q.at.toArray(),eyes,occlusion:data.map(explain)};
    rows.push(row);save?.(hand,t,row,data);
  },'full');
  eq(rows.map(r=>r.t),marks);eq(replay.observed,13214);
  eq(room.intact(),{events:[[21904,'in']],removed:14,built:37});
  if(mode==='full')eq(times,Array.from({length:last-first+1},(_,i)=>first+i));
  const totals=[...missing,both].map(o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,sum(v)])));
  const rays=rows.flatMap(r=>r.eyes.flatMap(pair=>pair.flatMap(o=>o.rays)));
  return {hand,mode,first,last,frames:times.length,controller:hash(replay),proof:hash(rows),rows,
    missing,both,totals,lost,trace:tape.digest('hex'),rays:rays.length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...hands]=process.argv.slice(2),f=await stage();
  for(const hand of hands.length?hands:['left']){
    const r=await angles(f,hand,mode);
    console.log('Angles',hand,hash(r),JSON.stringify(r));
  }
}
