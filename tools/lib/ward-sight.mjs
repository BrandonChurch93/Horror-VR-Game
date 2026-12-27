// R759. Fixed 90-degree eyes with a 63 mm separation. Sweep each
// input step at 160 square; independently check chosen frames at 640.
// No catch camera, post effects, game lights or recorded headset RGB.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {museum} from './strips-route.mjs';
import {trace} from './ward-route.mjs';
import {eyes,counts} from './ward-depth.mjs';

const eq=assert.deepStrictEqual;
const spans={
  sheets:[22722,22845],turn:[22722,22845],early:[23360,23580],
  late:[23360,23460],check:[23360,23475],lean:[23360,23475]
};
export const frames={
  sheets:[22722,22833,22845],turn:[22722,22833,22845],
  checkRun:[22685,22833,22950],
  early:[23220,23420,23460,23512,23580],late:[23220,23420,23460],
  check:[23430,23460,23475],lean:[23430,23460,23475]
};
const any=a=>a[0]>0,head=a=>a[1]>0,full=a=>a.every(Boolean);
function ranges(rows,test){
  const out=[];
  for(const [k,c] of rows)if(test(c)){
    if(out.at(-1)?.[1]===k-1)out.at(-1)[1]=k;
    else out.push([k,k]);
  }
  return out;
}
function compare(a,b,fields){
  for(const f of fields)eq(a[f],b[f],a.step+' '+f);
}
export async function inspect(hand){
  const pool=await museum({storage:true}),v=await eyes(),cache=v.batches(),out={},samples={};
  for(const [key,fine] of Object.entries(frames)){
    const rows=[],log=[],picks=samples[key]={},pair=[];
    const r=await trace(pool,hand,key,q=>{
      const {b}=q,k=b.steps,span=spans[key];
      if(span&&k>=span[0]&&k<=span[1]){
        const {notes:a}=v.frame(q,cache,160);
        const top=a.upper?.map(e=>e.max)??null;
        rows.push([k,counts(a),top,a.covered]);
        pair.push([k,a.guard,a.time,a.at,a.pose,a.mode]);
      }
      if(!fine.includes(k))return;
      const {notes:a,pixels}=v.frame(q,cache);
      eq(k,a.step);eq(a.phase,k===22950||k>=23360?'hidden':'free');
      const inside=a.phase==='hidden';
      if(inside){
        assert(a.marks.every(m=>m.count['way edge inside']>0));
        eq(!!a.pane,true);eq(a.upper.length,2);
      }else eq([a.pane,a.upper],[null,null]);
      picks[k]=a;
      log.push([k,counts(a),a.upper?.map(o=>o.max)??null,a.covered,a.grip,hash(a),sha(pixels)]);
    });
    eq(log.map(x=>x[0]),fine);
    if(spans[key]){
      const [start,end]=spans[key];
      eq(rows.map(a=>a[0]),Array.from({length:end-start+1},(_,i)=>i+start));
      if(key!=='early')eq(r.caught,end);
    }
    const item=out[key]={hand,key,route:hash(r),path:r.path,actor:r.actor,poses:hash(pair),
      span:spans[key]??null,grid:hash(rows),coarse:rows.length,
      any:ranges(rows,c=>c.every(any)),head:ranges(rows,c=>c.every(head)),full:ranges(rows,c=>c.every(full)),
      fine:log};
    console.log('Eyes',hand,key,hash(item),JSON.stringify(item));
  }
  const {sheets,turn,early,late,check,lean,checkRun}=samples;
  for(const [a,b] of [['sheets','turn'],['check','lean']])
    compare(out[a],out[b],['path','actor','poses']);
  eq(out.sheets.any,[]);
  eq(sheets[22722].grip.slice(0,4),['H4','in',true,true]);
  eq(sheets[22722],turn[22722]);
  for(const k of [22833,22845]){
    compare(sheets[k],turn[k],['guard','time','at','pose','mode']);
    assert(!counts(sheets[k]).some(any)&&counts(turn[k]).every(full));
    assert(hash(sheets[k].lenses)!==hash(turn[k].lenses));
  }
  eq(checkRun[22833].grip,['H3','in',true,true,.2]);
  eq(checkRun[22950].grip.slice(0,2),['H3','out']);
  const boundary=23220;
  compare(early[boundary],late[boundary],['guard','time','at','pose','mode','head','lenses']);
  eq(early[boundary].grip,['H3','in',true,true,.2]);
  eq(late[boundary].grip,['H3','in',true,false,.199]);
  assert(early[boundary].pad!==late[boundary].pad);
  for(const k of [23420,23460]){
    compare(early[k],late[k],['time','guard','head','pad','lenses','pane','mode']);
    assert(counts(early[k]).every(any)&&counts(late[k]).every(any));
  }
  for(const a of [early[23460],late[23460],check[23475]]){
    assert(a.marks.every(m=>m.projected>0&&m.overHead.mask>0));
    assert(!counts(a).some(head)&&a.upper.every(u=>!head(u.max)));
  }
  for(const k of [23430,23460,23475]){
    compare(check[k],lean[k],['guard','time','at','pose','mode','pane']);
    eq([check[k].lean,lean[k].lean],[0,.18]);
    assert(hash(check[k].lenses)!==hash(lean[k].lenses));
  }
  assert(counts(lean[23475]).every(head));
  assert(early[23580].marks.every(m=>m.all>0&&!m.through));
  assert(early[23580].upper.every(o=>!any(o.max)));
  console.log('Sight',hand,hash(out),'assets',hash(pool.assets));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);eq(extra,[]);await inspect(hand);
}
