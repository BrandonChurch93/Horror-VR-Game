// R613. Input-only rehearsal for the two losses on the way to the keypad.
// The original turn stick, clicks, grips, target poses and timings stay put.
// Turn the tracked orientation about its own vertical and steer with the left
// stick. The schedules are fixed before playback. No actor data enters them.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz} from './listener-walk.mjs';
import {onward,repaired,from} from './trolley-third.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const pins={
  run:['c4cdbc6ed554620901bb97145d7bf23685fc416fa363bece32b07590bf06ea4e',
    'ddd77109455ed279aba64b3ddfa87e0c5f650e88961760e6b8c84eb4d0ae2c70',
    'b002467a2d160f26859b28d608b84ea9d60998dcfd228bd9b7ed81bdf435f288'],
  sneak:['e40c75c969991ca422a66d5051a3806d9de88c8187ab4ec6d664c41537557895',
    '144df5d2aa3072d6923539856054631257e5c94c41cad4ca4f81ba795a6ecf00',
    '5b954b0f4973b4fd61298cbd6127fee138dfd299feda09f54237f2caffe26739']
};
// Step boundaries on the route. Cross the stick dead bands while stopped
// on the existing turns. These are synthetic tracking samples, not a
// recommendation that anyone twist their neck or play facing backwards.
export const turns={
  run:[[30863,0],[30888,-45],[30939,-80],[30947,-100],[31008,-150]],
  sneak:[[31675,0],[31688,20],[31748,74],[31922,74],[31949,110],[32009,135]]
};
// Original first non-playable steps on these routes. These do not stop
// a replay. They set sampling times, never a turn, pose or input.
const contacts={run:31111,sneak:32191};
export const finalSteps=mode=>[90,75,60,45,30,15,8,4,2,1].map(i=>contacts[mode]-i);
export function angle(mode,k){
  let [t,a]=turns[mode][0];if(k<=t)return 0;
  for(const [u,b] of turns[mode].slice(1)){
    if(k<=u)return a+(b-a)*(k-t)/(u-t);
    t=u;a=b;
  }
  return a;
}
// Only changing orientations need extra controller samples. Keep all
// original packet ends so the actual displays can be paired by body step.
export function look(p,turn=true,close=false){
  const mode=p.pace,steps=turns[mode],rows=[],timeline=[];
  eq([hz,XR.stick.dead,XR.stick.walkAt],[60,.15,.7]);
  eq([p.commands,hash(p.rows)],[pins[mode][0],pins[mode][0]]);
  const start=steps[0][0],ends=new Set(p.timeline.map(t=>t.k));
  const extra=close?finalSteps(mode):[];
  assert(extra.every(t=>t>steps.at(-1)[0]));
  for(const [k] of steps)assert(ends.has(k),'not an original boundary: '+k);
  for(const {i,k,label} of p.timeline){
    const old=p.rows[i];
    if(k<=start){
      eq(i,rows.length);rows.push(old);timeline.push(p.timeline[i]);continue;
    }
    eq(old.head,[0,Math.fround(1.62),0,0,0,0,1]);
    const tilt=-old.left.axes[3];
    assert(old.left.axes[2]===0&&(tilt===0||tilt===(mode==='run'?1:.6)));
    if(old.left.buttons[3])eq(old.n,1);
    const stride=angle(mode,k-old.n)===angle(mode,k)?old.n:3;
    for(let prev=k-old.n;prev<k;){
      const stop=Math.min(prev+stride,k,extra.find(t=>t>prev)??k),q=structuredClone(old);
      q.n=stop-prev;
      if(turn){
        const d=angle(mode,stop)*rad;
        q.head.splice(3,4,0,f(Math.sin(.5*d)),0,f(Math.cos(.5*d)));
        if(tilt){
          const x=f(tilt*Math.sin(d)),y=f(-tilt*Math.cos(d));
          assert([x,y].every(v=>v===0||Math.abs(v)>=XR.stick.dead),'dead axis at '+stop);
          assert(Math.abs(Math.hypot(x,y)-tilt)<1e-7);
          q.left.axes.splice(2,2,x,y);
        }
      }
      timeline.push({i:rows.length,k:stop,label:stop===k?label:''});rows.push(q);
      prev=stop;
    }
  }
  eq(hash(p.rows),pins[mode][0]);
  eq(timeline.filter(t=>ends.has(t.k)).map(t=>[t.k,t.label]),p.timeline.map(t=>[t.k,t.label]));
  if(close){
    eq(timeline.filter(q=>extra.includes(q.k)).map(q=>q.k),extra);
    // At these extra displays the controls must simply continue, with
    // no new action or angle. Check every original interval, not just
    // the total length and the last pose.
    const base=look(p,turn,false);
    let i=0;
    for(const {k,i:j} of base.timeline){
      let total=0;
      do{
        const q=rows[i];
        if(timeline[i].k!==k)assert(extra.includes(timeline[i].k)&&!q.left.buttons.some(Boolean)&&!q.right.buttons.some(Boolean));
        eq({...q,n:base.rows[j].n},base.rows[j]);
        total+=q.n;
      }while(timeline[i++].k!==k);
      eq(total,base.rows[j].n);
    }
    eq(i,rows.length);
  }
  return {...p,mode,rows,timeline,commands:hash(rows)};
}
export async function schedules(close=false){
  const base=await repaired(),set={};
  for(const pace of ['run','sneak']){
    const original=onward(base,{pace}),straight=look(original,false,close),turned=look(original,true,close);
    eq(straight.timeline,turned.timeline);assert.notEqual(straight.commands,turned.commands);
    for(const [i,r] of straight.rows.entries()){
      const t=turned.rows[i],k=turned.timeline[i].k;
      if(k<=turns[pace][0][0])eq(r,t);
      else{
        eq({...t,head:r.head,left:{...t.left,axes:r.left.axes}},r);
        eq(t.head.slice(0,3),r.head.slice(0,3));
        eq(t.left.axes.slice(0,2),r.left.axes.slice(0,2));
        const d=2*Math.atan2(t.head[4],t.head[6]);
        assert(Math.abs(d/rad-angle(pace,k))<1e-5);
        const x=t.left.axes[2],y=-t.left.axes[3];
        assert(Math.abs(x*Math.cos(d)-y*Math.sin(d))<2e-7);
        assert(Math.abs(y*Math.cos(d)+x*Math.sin(d)+r.left.axes[3])<2e-7);
      }
    }
    set[pace]={original,straight,turned};
  }
  return set;
}
// A bearing is only a candidate for a real two-eye test. Do not infer
// brightness, occlusion, or whether a player recognised a figure from it.
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))/rad;
function bearings(x){
  const id=x.summary.result?.caughtBy;
  const at=x.events.find(e=>e.step>=from&&e.type==='hunt'&&e.who===id)?.t;
  if(at===undefined)return [];
  return x.frames.flatMap(({k,t,x:px,z:pz,yaw,pace},j)=>{
    if(t<at||k>=x.summary.steps||!x.roots[j])return [];
    const q=x.roots[j].find(y=>y.id===id);
    assert(q?.awake);
    const d=wrap(Math.atan2(px-q.x,pz-q.z)-yaw);
    return [[k,t,pace,+Math.hypot(q.x-px,q.z-pz).toFixed(3),+d.toFixed(3)]];
  });
}
function story(x){
  const beats=x.beats.filter(q=>q.step>=from);
  const all=(fn)=>beats.flatMap(q=>q.actors.filter(c=>fn(c,q)).map(c=>[q.t,c.id]));
  const h=all((c,q)=>c.awake&&c.heard===q.t),v=all(c=>c.awake&&c.sees);
  const cues=beats.flatMap(q=>q.sounds.filter(s=>['sting','scream','catch hit'].includes(s.what))
    .map(s=>[q.t,s.what,s.who,s.after??null]));
  const chase=x.events.filter(e=>e.step>=from&&['hunt','caught'].includes(e.type)).map(e=>[e.type,e.who,e.t]);
  const short=a=>a.length?[a.length,a[0],a.at(-1)]:[0];
  return {heard:short(h),seen:short(v),chase,cues,lightOrTablet:beats.filter(q=>q.input.flash||q.input.tablet).length,
    jobs:x.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t])};
}
export function compare(mode,a,b,c){
  const sig=q=>[q.summary.body,q.summary.rules];
  eq(sig(a),pins[mode].slice(1));eq(sig(b),sig(a),'resampling changed the untwisted route');
  const cut=turns[mode][0][0],n=Math.min(a.steps.length,c.steps.length);
  eq(hash(a.steps.slice(0,cut)),hash(c.steps.slice(0,cut)));
  const events=x=>x.events.filter(e=>e.step>=from);
  const senses=x=>x.beats.flatMap(y=>y.step<from?[]:y.actors.map(z=>[
    y.step,z.id,z.awake,z.mode,z.node,z.sees,z.heard,z.heardHide,z.knows
  ]));
  const sounds=x=>x.beats.map(y=>y.sounds);
  const result=x=>[x.summary.steps,x.summary.result?.caughtBy,x.summary.result?.tCatch,x.summary.result?.catchWhile];
  const who=mode==='run'?'listener':'statue';
  const actual=[a,c].map(x=>({result:result(x),story:story(x),
    sensors:hash(senses(x)),sounds:hash(sounds(x)),events:hash(events(x)),hashes:sig(x)}));
  eq(actual[0].story.chase,[['hunt',who,mode==='run'?512.5:535],['caught',who,mode==='run'?518.5:536.5]]);
  eq(actual[0].story.jobs,[['J1',116.5],['J11',410.5]]);
  const plain=bearings(b),turned=bearings(c);
  eq(b.plan.timeline,c.plan.timeline);
  const base=new Map(plain.map(q=>[q[0],q]));
  assert(plain.length>0);
  const shared=turned.filter(q=>base.has(q[0])).map(q=>[...q,base.get(q[0])[4]]);
  const nearest=shared.reduce((keep,q)=>!keep||Math.abs(q[4])<Math.abs(keep[4])?q:keep,null);
  const last=shared.filter(q=>finalSteps(mode).includes(q[0]));
  const stride=(s,i)=>Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);
  let position=0,heading=0,changed=0,paceOrAction=0,speed=0;
  for(let i=cut;i<n;i++){
    const x=a.steps[i],y=c.steps[i],diff=y[2]-x[2];
    position=Math.max(position,Math.hypot(x[0]-y[0],x[1]-y[1]));
    speed=Math.max(speed,Math.abs(stride(a.steps,i)-stride(c.steps,i))*hz);
    heading=Math.max(heading,Math.abs(wrap(diff)));
    if(Math.abs(wrap(diff))>1e-5)changed++;
    if(x.slice(3).some((v,j)=>v!==y[j+3]))paceOrAction++;
  }
  const same=k=>JSON.stringify(actual[0][k])===JSON.stringify(actual[1][k]);
  return {mode,n,position,speed,heading,changed,paceOrAction,sensors:same('sensors'),sounds:same('sounds'),
    events:same('events'),outcome:same('result'),story:same('story'),actual,
    close:last,angles:{pairs:shared.length,nearest,first:shared.find(q=>Math.abs(q[4])<=40)??null,last:shared.at(-1)??null,
      within40:shared.filter(q=>Math.abs(q[4])<=40).length,straight40:shared.filter(q=>Math.abs(q[5])<=40).length}};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [cmd,...extra]=process.argv.slice(2);eq(extra,[]);assert(['inputs','check'].includes(cmd));
  const set=await schedules(cmd==='check');
  for(const [mode,list] of Object.entries(set))console.log('Glance inputs',mode,JSON.stringify(
    Object.entries(list).map(([k,q])=>[k,q.rows.length,q.commands])));
  if(cmd==='check'){
    const {engine}=await import('./dock-throw-replay.mjs');
    const {replay}=await import('./trolley-return-check.mjs');
    const {api}=await engine();
    for(const [mode,{original,straight,turned}] of Object.entries(set)){
      const a=await replay(api,original),b=await replay(api,straight),c=await replay(api,turned);
      const row=compare(mode,a,b,c);console.log('Glance comparison',JSON.stringify(row));
      assert(row.heading>100&&row.changed>0);
      if(row.outcome)eq(row.close.map(q=>q[0]),finalSteps(mode));
    }
  }
}
