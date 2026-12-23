// R603 job 461. Seed 20, H9: the 57 s departure of tools/lib/trolley-pass.mjs (caught), with 4 m of each of the first
// two legs sprinted (left stick click) and the rest walked. Row surgery on that tape: every row from the end of leg b
// through `inside` is the original's own row (the same turns, walk, kneel and grip), and the tape ends at the same step.
// first: sprint the first 4 m of each leg, then let the stick go for one step (a run lasts until the stick is let go,
// src/xr/input.js) and walk on; else walk first and sprint the last 4 m, where the turn lets the stick go anyway.
// node tools/lib/trolley-sprint.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,rules,hash} from './listener-walk.mjs';
import {route} from './trolley-pass.mjs';
const eq=assert.deepStrictEqual,copy=a=>JSON.parse(JSON.stringify(a)),J=JSON.stringify;
export const wait=3420,metres=4;
export function sprint({first=true}={}){
  const late=route({leave:wait}),{rows:R,timeline:L}=late,at=l=>L.findIndex(q=>q.label===l);
  const legs=['a','b'].map(l=>[at(l+'-turn')+2,at(l)]);
  assert(legs.every(([a,b])=>a>1+5+wait/hz&&b>=a));
  const ran=hz*metres/rules.player.run,walked=hz*metres/rules.player.walk,rows=[],names=[];
  eq([ran,walked,R.at(-2).n,L.at(-1).label,L.at(-1).k],[60,120,hz,'end',6015]);
  R.forEach((q,i)=>{
    const leg=legs.find(([a,b])=>i>=a&&i<=b);
    if(!leg){rows.push(q);names.push(L[i].label);return;}
    if(i!==leg[0])return;
    const part=R.slice(leg[0],leg[1]+1),total=part.reduce((s,r)=>s+r.n,0),name=L[leg[1]].label;
    for(const r of part)eq([r.left.axes,r.left.buttons[3],{...r,n:0}],[[null,null,0,-1],0,{...part[0],n:0}]);
    const row=(n,y,click)=>{const r=copy(part[0]);r.n=n;r.left.axes[3]=y;r.left.buttons[3]=+click;return r;};
    const walk=[];for(let m=total-walked;m>0;m-=hz)walk.push(row(Math.min(hz,m),-1,false));
    const seq=first?[[row(ran,-1,true),name+'-run'],[row(1,0,false),name+'-ease'],...walk.map((r,j)=>[r,j===walk.length-1?name:''])]
      :[...walk.map(r=>[r,'']),[row(ran,-1,true),name]];
    for(const [r,l] of seq){rows.push(r);names.push(l);}
  });
  // the steps earned are stood still under the trolley, so the tape ends where the originals end
  const sum=()=>rows.reduce((s,r,i)=>s+(i>2?r.n:0),0);
  while(sum()<6015){rows.splice(-1,0,{...R.at(-2),n:Math.min(hz,6015-sum())});names.splice(-1,0,'');}
  let k=0;const timeline=rows.map((q,i)=>({i,k:k+=i>2?q.n:0,label:names[i]})),labels={waits:late.labels.waits};
  for(const q of timeline)if(q.label)labels[q.label]=q.k;
  const from=timeline.findIndex(q=>q.label==='b')+1,to=timeline.findIndex(q=>q.label==='inside')+1;
  eq(rows.slice(from,to),R.slice(at('b')+1,at('inside')+1));
  eq([k,rows.filter(r=>r.left.buttons[3]).length,rows.filter(r=>r.right.buttons[3]).length],[6015,2,0]);
  // slide is a label for the reader, not an input. Do not inherit the
  // 4,912 value of the late walk after replacing the first two legs.
  return {...late,rows,timeline,labels,slide:labels.take,opts:{...late.opts,sprint:first?'first':'last',metres:2*metres},commands:hash(rows)};
}

// Rules and body replay of the two originals and the sprint, with tools/lib/trolley-pass-play.mjs. No renderer.
export async function check(){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),r2=x=>Math.round(100*x)/100;
  const v={safe:run(api,route({leave:3300})),late:run(api,route({leave:wait})),first:run(api,sprint()),last:run(api,sprint({first:false}))};
  const lamp=q=>q.actors.find(c=>c.id==='lamp'),out={};
  for(const [name,x] of Object.entries(v)){
    const s=x.summary,hid=x.beats.filter(q=>q.hidden===8&&lamp(q).awake).sort((a,b)=>lamp(a).fromCover-lamp(b).fromCover)[0];
    const paces={};for(const q of x.steps)paces[q[4]]=(paces[q[4]]??0)+1;
    out[name]={tape:x.plan.commands,rows:x.plan.rows.length,labels:['a','b','stand','take','inside','end'].map(l=>x.plan.labels[l]),
      result:s.result&&[s.result.caughtBy,s.result.catchWhile,s.result.tCatch],t:s.t,offer:s.offer,uses:s.uses,changes:s.changes,paces,
      events:x.events.filter(e=>e.type!=='break').map(({step,...e})=>e),
      sounds:x.beats.flatMap(q=>q.sounds).reduce((n,e)=>({...n,[e.what]:(n[e.what]??0)+1}),{}),
      ranAt:x.beats.filter(q=>q.sounds.some(e=>e.what==='steps'&&e.pace==='run')).map(q=>q.t),
      senses:x.beats.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears'])),
      nearest:hid&&[hid.t,r2(lamp(hid).fromCover),lamp(hid).at.map(r2),lamp(hid).mode],
      modes:[...new Set(x.beats.flatMap(q=>q.actors.map(c=>c.id+':'+c.mode)))],body:s.body,rules:s.rules};
  }
  // against the safe original: the Lamp beat for beat, and the guard step for step
  for(const name of ['late','first','last']){
    const a=v.safe,b=v[name],n=Math.min(a.beats.length,b.beats.length);let far=0,when=null,same=null;
    for(let i=0;i<n;i++){
      const p=lamp(a.beats[i]),q=lamp(b.beats[i]),dd=Math.hypot(p.at[0]-q.at[0],p.at[1]-q.at[1]);
      if(dd>far)far=dd;
      if(when===null&&J(a.beats[i].actors)!==J(b.beats[i].actors))when=a.beats[i].t;
    }
    for(let i=Math.min(a.steps.length,b.steps.length)-1;i>=0&&J(a.steps[i])===J(b.steps[i]);i--)same=i+1;
    // from the end of leg b to the grip: where the guard is (m) and everything else of the body, `shift` steps apart
    const at=l=>b.plan.labels[l],shift=at('take')-a.plan.labels.take;let apart=0,other=[];
    for(let i=at('b');i<at('take');i++){
      const p=b.steps[i-1],q=a.steps[i-1-shift];
      apart=Math.max(apart,Math.hypot(p[0]-q[0],p[1]-q[1]));
      if(J(p.slice(2))!==J(q.slice(2)))other.push([i,p.map((v,j)=>J(v)===J(q[j])?null:j).filter(j=>j!==null)]);
    }
    out[name].againstSafe={lampFarthest:far,actorsFirstDiffer:when,guardSameFromStep:same,shift,guardApart:apart,bodyOtherwiseOff:other.length,bodyOffAt:other.slice(0,3),
      beatsEqualFrom:(()=>{let s=null;for(let i=n-1;i>=0&&J({...a.beats[i],input:0})===J({...b.beats[i],input:0});i--)s=a.beats[i].t;return s;})()};
  }
  // MEASURED Dec 22, build c817a31a: both sprints are safe, and the Lamp walks the safe original's own path
  eq([out.safe.result,out.late.result,out.first.tape,out.last.tape],[null,['lamp','hidden',83.75],
    'a4e263505e0423c3a2040d90a97f6032ab16a4a6519a99338cc8279a0511a4b7','08b6835923fe995476f39ae31406fd7a27f5691be59697326a694d687e6dd4ea']);
  for(const name of ['first','last']){
    const x=out[name],s=out.safe;
    eq([x.result,x.changes,x.nearest,x.senses,x.modes,x.againstSafe.lampFarthest,x.againstSafe.beatsEqualFrom],
      [null,s.changes,s.nearest,[],s.modes,0,81.25]);
    assert(x.events.every(e=>['wake','aware','hide'].includes(e.type)));
  }
  eq(out.last.events,out.safe.events);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  for(const [k,x] of Object.entries(await check()))console.log('Trolley sprint',k,J(x));
