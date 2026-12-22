// R561. A retreat is a separate input test, NOT a fourth filmed visit.
// Drive the same session through half a turn. Do not move the hand back
// to the resting pose in one step. No player, clock or listener edits.
// node tools/lib/tree-xr-withdraw.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {device} from './tree-xr-device.mjs';
import {onward,apparatus,findings} from './tree-xr-pipe.mjs';
import {hash,rules,hz,per} from './listener-walk.mjs';

const eq=assert.deepEqual,first=7137;
export const cases=['held','open','run'];
const mix=(a,b,f)=>a.map((v,i)=>Math.fround(v+f*(b[i]-v))||0);
export function retreat(choice){
  assert(cases.includes(choice));
  const p=onward('left','sneak',{path:'corners'}),L=p.labels;
  eq([p.commands,L['half-turn-wheel'],rules.player.run,hz,per],
    ['90bffef264446fc78c165786d48fa9e6669e0c4db644299eca356896028b7911',first,4,60,15]);
  const timeline=p.timeline.filter(v=>v.k<=first),prefix=timeline.length;
  const rows=p.rows.slice(0,prefix),labels=Object.fromEntries(Object.entries(L).filter(([,k])=>k<=first));
  const start=rows.at(-1),rest=rows[timeline.find(t=>t.label==='leave').i];
  eq([timeline.at(-1).label,start.left.buttons[1]],['half-turn-wheel',1]);
  const run=choice==='run',closed=choice==='held';
  // Standard H4 approach: the north aisle ends at x=26.75, then
  // 1.8 m south past the rack and 1.6 m east to the H4 offer.
  // The player is already facing north. Keep the view that way.
  let k=first;
  function send(count,label,f=1,x=0,z=0){
    for(let n=count;n;){
      const c=structuredClone(start);
      c.n=Math.min(per,n);n-=c.n;
      if(!closed){
        c.left.buttons[1]=0;
        c.left.pos=mix(start.left.pos,rest.left.pos,f);
        const q=mix(start.head.slice(3),rest.head.slice(3),f),r=Math.hypot(...q);
        c.head.splice(3,4,...q.map(v=>Math.fround(v/r)||0));
      }
      if(run){
        c.left.axes.splice(2,2,x,z);
        c.left.buttons[3]=+(k===first);
      }
      k+=c.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(c);
    }
    if(label)labels[label]=k;
  }
  send(1,'next',0,1);
  for(let j=1;j<=6;j++)send(4,j===6?'clear':'',j/6,1);
  send(156-25,'aisle',1,1);
  send(27,'corner',1,0,1);
  send(24,'end',1,1);
  send(1,'stop');send(6*hz,'wait');
  eq(labels.end-first,207);
  eq(rows.slice(0,prefix),p.rows.slice(0,prefix));
  return {...p,rows,timeline,labels,prefix,choice,commands:hash(rows)};
}
export async function trial(){
  const {api}=await engine(),out=[];
  // Capture the shared half-turn from an unaltered through-turn first.
  // This one is a rules/controller control, never a claim of browser play.
  const original=onward('left','sneak',{path:'corners'});
  const playThrough=await apparatus({api:device(api,'left')});
  const through=playThrough(original),a=findings(through);
  eq([a.marks.valve.t,a.work,a.repaired,a.at,a.result.caughtBy,a.result.catchWhile,
    a.fixing,through.log.at(-1).wet],[115,5.5,-1,121.25,'listener','fix',[22,116,121.25],[1,5]]);
  const snap=r=>[hash(r.plan.rows.filter((_,i)=>r.plan.timeline[i].k<=first)),
    hash(r.steps.slice(0,first)),hash(r.beats.filter(b=>b.step<first)),hash(r.log.filter(o=>o.k<=first))];
  const prefix=snap(through);
  for(const name of cases){
    const p=retreat(name),play=await apparatus({api:device(api,'left')}),ref=play(p);
    const {beats,frames,events,summary:s,log}=ref;
    eq(snap(ref),prefix,name+' left the control before the halfway mark');
    const start=log.find(o=>o.k===first),next=log.find(o=>o.k===first+1);
    eq([start.worked,start.free.held,start.t,start.wet,start.focus],[3,true,118.75,[1,5],'J4']);
    eq([next.free.held,next.worked],[name==='held',3]);
    const here=log.filter(o=>o.k>=first),after=beats.filter(o=>o.step>=first);
    const F=frames.filter(o=>o.k>=first),g=F[0],last=F.at(-1);
    eq(F.length,here.length);
    assert(F.every(r=>!r.torch&&!r.tablet&&r.phase==='free'));
    assert(after.every(b=>!b.input.bumps.length&&!b.input.throws.length&&!b.input.lures.length));
    if(name!=='held'){
      assert(here.slice(1).every(o=>!o.free.held&&o.free.lets===1));
      eq(after.flatMap(b=>b.sounds.filter(e=>e.what==='fixing')),[]);
      for(const r of here)eq([r.wet,r.worked,r.job],[[1,5],3,-1]);
    }
    if(name==='run'){
      eq(F[1].pace,'run');assert(last.x>g.x);
      assert(ref.steps.slice(first,p.labels.end).every(r=>r[4]==='run'));
    }else for(const r of F)eq([r.x,r.z,r.pace],[g.x,g.z,'still']);
    const at=F.find(r=>r.cur?.code==='H4');
    const marks=F.flatMap((r,i)=>{
      const a=here[i];eq([r.k,r.t],[a.k,a.t]);
      if(!r.label&&r!==last&&r.focus===F[i-1]?.focus&&r.prompt===F[i-1]?.prompt)return [];
      return [{step:r.k,label:r.label,t:r.t,at:[r.x,r.z],focus:r.focus??null,word:r.prompt,held:a.free.held,
        let:a.let,used:a.request,work:a.worked,angle:a.angle,wet:a.wet,remaining:6-a.worked}];
    });
    out.push({name,commands:p.commands,prefix:p.prefix,planned:p.rows.length,used:F.length+p.prefix-1,
      body:s.body,rules:s.rules,wheel:hash(log),end:s.t,loss:s.result?.caughtBy??null,cause:s.result?.catchWhile??null,
      cover:at?{step:at.k,open:at.cur.open,near:at.near}:null,marks,events:events.filter(e=>e.step>=first),
      wetSteps:after.flatMap(b=>b.sounds.filter(e=>e.what==='steps'&&e.wet).map(e=>[b.t,e.pace])),
      heard:after.filter(b=>b.mode==='hunt').map(b=>[b.t,b.heard,b.dist])});
  }
  return {first,prefix,control:{commands:a.commands,steps:a.steps,work:a.work,at:a.at,
    body:a.body,rules:a.rules,wheel:a.wheel,who:a.result.caughtBy,why:a.result.catchWhile,
    wet:through.log.at(-1).wet,fixing:a.fixing},out};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=await trial();console.log(JSON.stringify(a));
  console.log('Verified withdrawal',hash(a));
}
