// R760. Run the actual controller streams all the way to the last
// free stride or the checked tablet. Sample both eyes *before* the
// catch trigger. A later reaction shot cannot rescue a missed chase.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,per} from './listener-walk.mjs';
import {trace,load} from './sally-route.mjs';
import {stereo,counts,panel} from './sally-depth.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const spans={
  search:[23526,23595],rush:[31626,31665],
  early:[32460,32580],behind:[32460,32580],
  late:[32475,32595],reverse:[32475,32595]
};
export const frames={
  rush:[31546,31559,31626,31645,31665],
  search:[23453,23526,23565,23595],
  early:[32460,32520,32550,32580],
  behind:[32460,32520,32550,32580],
  late:[32475,32535,32565,32595,32728,32755,32827,32866,32900,33088,33135,33316,33420,33421],
  reverse:[32475,32535,32565,32595],
  halt:[33316,33420,33421],
  sneak:[31559,34785,34786]
};
const any=a=>a[0]>0,head=a=>a[1]>0,full=a=>a.every(Boolean);
function ranges(rows,test){
  const out=[];
  for(const [k,c] of rows)if(c.every(test)){
    if(out.at(-1)?.[1]===k-1)out.at(-1)[1]=k;
    else out.push([k,k]);
  }
  return out;
}
const rounded=a=>a.map(round);
function match(a,b,fields){
  for(const f of fields)eq(a[f],b[f],a.step+' '+b.step+' '+f);
}
function compare(out,samples){
  const {rush,search,early,behind,late,reverse,halt,sneak}=samples;
  for(const a of [rush[31559],search[23453],sneak[31559]]){
    eq(a.grip,['H3','out',true,true,.15]);
    assert(a.marks.every(m=>m.count['way edge inside']>0));
  }
  eq(rush[31559],sneak[31559]);
  for(const [a,b] of [['early','behind'],['late','reverse']]){
    match(out[a],out[b],['path','actor','poses']);
    for(const k of frames[b]){
      const x=samples[a][k],y=samples[b][k];
      match(x,y,['time','at','mode','pose']);
      eq(rounded(x.guard),rounded(y.guard));
      assert(hash(x.lenses)!==hash(y.lenses));
    }
  }
  for(const k of frames.behind){
    const a=behind[k],b=reverse[k+per];
    eq(rounded(a.guard),rounded(b.guard));
    eq(a.lenses,b.lenses);eq([a.mode,b.mode],['hunt','patrol']);
    assert.notDeepEqual(a.at,b.at);
  }
  eq(halt[33316],late[33316]);
  for(const k of [33420,33421]){
    const s=halt[k],v=late[k];match(s,v,['time','guard','at','pose','head','mode','lenses','crop']);
    eq([s.progress,s.turn,s.pressed],[3,3,-1]);
    assert(['dim','red'].includes(s.signal));
    if(k===33421){
      match(s,v,['hand','tip','pad']);
      eq([v.progress,v.turn,v.pressed,v.signal],[4,-1,-1,'green']);
      assert(panel(s).every(c=>c[4]&&c[5]+c[6]&&!c[7]));
      assert(panel(v).every(c=>!c[4]&&!c[5]&&!c[6]&&c[7]));
    }
  }
  eq([sneak[34786].progress,sneak[34786].signal],[4,'green']);
  assert(!counts(early[32580]).some(any));
}

export async function inspect(hand){
  const pool=await load(),frame=await stereo(),out={},samples={};
  for(const [key,fine] of Object.entries(frames)){
    const rows=[],log=[],picks=samples[key]={},pose=[];
    const r=await trace(pool,hand,key,(q,p)=>{
      const k=q.b.steps,span=spans[key];
      if(span&&k>=span[0]&&k<=span[1]){
        const a=frame(q,p,160).notes;
        rows.push([k,counts(a),a.marks.map(m=>m.mask)]);
        pose.push([k,rounded(a.guard),a.time,a.at,a.pose,a.mode]);
      }
      if(!fine.includes(k))return;
      const {notes:a,pixels}=frame(q,p);
      eq(k,a.step);eq(a.phase,k<p.marks.free?'hidden':'free');
      picks[k]=a;
      log.push([k,counts(a),panel(a),a.grip??null,a.signal??null,hash(a),sha(pixels)]);
    });
    eq(log.map(x=>x[0]),fine);
    if(spans[key]){
      const [start,end]=spans[key];
      eq(rows.map(a=>a[0]),Array.from({length:end-start+1},(_,i)=>i+start));
      if(r.caught)eq(r.caught,end);
    }
    const item=out[key]={hand,key,route:hash(r),path:r.path,actor:r.actor,poses:hash(pose),
      span:spans[key]??null,grid:hash(rows),coarse:rows.length,
      any:ranges(rows,any),head:ranges(rows,head),full:ranges(rows,full),fine:log};
    console.log('Eyes',hand,key,hash(item),JSON.stringify(item));
  }
  compare(out,samples);
  console.log('Sight',hand,hash(out),'assets',hash(pool.assets));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);eq(extra,[]);await inspect(hand);
}
