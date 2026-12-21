// R501. A fixed tape per alarm. Repeated squeezes, the open hand
// pulled away so the result can be seen, then a genuine turn whether
// or not the old game already accepted the repair. No feedback.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {eye,query} from './van-xr-route.mjs';
import {first,group,motion,codes} from './wrist-route.mjs';
import {expanded} from './doorway-route.mjs';
const eq=assert.deepEqual,copy=structuredClone;

export function plan(code){
  const p=first(code),{turn,seed,span}=p;
  const stopped=turn+2*span,again=stopped+4*per;
  const rows=copy(p.approach),contact=rows.at(-1),still=group(p,5,true);
  rows.push(...still);
  const lower=(u,n=3)=>{
    const r=copy(contact);r.n=n;
    r.left.pos=r.left.pos.map((x,j)=>Math.fround(x+u*([-.38,1.03,-.29][j]-x)));
    rows.push(r);
  };
  for(let i=1;i<=5;i++)lower(i/5);
  lower(1,per);lower(1,per);
  for(let i=4;i>=0;i--)lower(i/5);
  const twist=motion(p).slice(0,-2);
  rows.push(...twist,{...twist.at(-1),n:2*per});
  for(let i=0;i<=5;i++)lower(i/5,i?3:1);
  lower(1,per);
  const end=again+1+span+2*per+1+2*per;
  const marks=[code==='J12'?turn-4:p.arrived+5*per,turn+per,stopped,stopped+2*per,
    again+1,again+1+span/2,again+1+span,end];
  let k=-hz;
  const timeline=rows.map(t=>({k:k+=t.n,sample:marks.includes(k)}));
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq([k,hz,per,eye],[end,60,15,320]);
  const payload=JSON.parse(JSON.stringify({rows,marks,eye,handsAndFloor:true,
    after:[3,9,18,33,54,72,84,85,120,179,180]}));
  const all=expanded(payload.rows);
  eq(all.length,end);eq(all.slice(0,turn),expanded(p.approach));
  eq(all.slice(turn,stopped).filter(r=>r.left.buttons[1]).length,span);
  for(const r of all.slice(turn,stopped)){
    eq([r.left.pos,r.left.rot,r.head,r.right],[contact.left.pos,contact.left.rot,contact.head,contact.right]);
  }
  return {code,seed,turn,stopped,again,span,end,payload,timeline,query:{...query,seed},
    commands:hash(payload.rows),held:hash(all)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {fixture}=await import('./wrist-parts.mjs');
  for(const code of codes){
    const p=first(code),v=plan(code),f=await fixture(),s=f.start(p),samples=[];
    for(const r of v.payload.rows.slice(p.approach.length)){
      const q=f.send(r);
      if(v.payload.marks.includes(q.k))samples.push([q.k,q.degrees,q.done,q.work,q.turned]);
    }
    console.log('Route',code,JSON.stringify({samples,commands:v.commands,held:v.held,prefix:s.inputs,
      end:v.end,display:v.payload.rows.length,report:f.report()}));
    eq(f.report().fixed.length,1);
  }
}
