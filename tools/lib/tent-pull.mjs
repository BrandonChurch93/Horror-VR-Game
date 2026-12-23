// R633: same hand path either side of the Listener's search. Turn no
// cameras. A rule can interrupt a packet: end the input exactly there.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {tentOut} from './tent-out-inputs.mjs';
import {program,run,stock} from './tent-sight.mjs';
import {plan as thrown} from './gauntlet-lure.mjs';
import {compile} from './gauntlet-build.mjs';
import {hz,sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const exits=['before','after','soon','late'];
export function pull(key){
  assert(exits.includes(key));
  const early=['before','soon'].includes(key),lost=['before','after'].includes(key);
  const begin=early?39541:40321,style=lost?'reach':'short';
  const p=thrown(style),input=tentOut(style,begin);
  const {steps:t}=input,contact=lost?41356:p.contact;
  eq([p.commands,input.commands],[input.base,hash(input.rows)]);
  eq([t.closes,t.full,t.opens,t.back],[30,49,57,80].map(d=>begin+d));
  const request=begin+60,free=request+45;
  const marks=[39338,39406,39481,begin-1,t.closes-1,t.closes,t.draws+8,t.full-1,
    t.full,t.opens,request,request+30,free,free+30,free+90,40636,41341,contact];
  // Keep both throws on identical packets through the first catch,
  // including the last two instants the guard can act. The shorter
  // throw continues until the same end-of-night report as the control.
  if(!lost)marks.splice(-1,0,41356);
  const rows=[];let k=-hz;
  for(const r of input.rows){
    const end=k+r.n;
    for(const at of [...marks.filter(m=>m>k&&m<end),end]){
      rows.push({...structuredClone(r),n:at-k});k=at;
    }
  }
  eq(k,p.contact);
  // Grip check is before the use pulse: the hand is still on the flap.
  const study=lost?[early?t.full-1:t.closes]:[];
  const out=program(key,p,rows,marks,study,true,{step:contact,who:lost?'statue':null});
  return {...out,begin,request,free,t,style,inputHash:input.commands};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,key,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='plan'){
    for(const k of exits){const p=pull(k);
      console.log(k,p.commands,sha(p.code),p.inputHash,p.request,p.free,p.contact,p.study);}
  }else{
    eq(op,'record');const b=await compile(root,stock.game);eq(b.summary,stock);
    await run(dir,pull(key),b);
  }
}
