// R659. Reuse all 721 title-to-recorder packets on night 1180. Control
// streams are constructed in full before opening the simulation. This
// check does not render a frame or claim the last job is repaired.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {rules,hz,per,map,hash} from './listener-walk.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {XR} from '../../src/xr/numbers.js';
import {relay} from './relay-route.mjs';
import {play} from './relay-replay.mjs';
const eq=assert.deepStrictEqual,f=v=>Math.fround(v)||0,r=v=>+v.toFixed(6);
const h=map.hides.find(v=>v.code==='H22'),g=JSON.parse(readFileSync('data/rooms.json'))
  .office.own_things.find(v=>v.code===h.code).grip;
const W=XR.way,at=(rules.night-rules.jobs.tail+rules.jobs.jitter+1)*hz;
const pin='3f3ba44fcffb6576cbcd2cc3bb4843828473cc8d71e7847df91522baa45a1e69';
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
eq([h.x,h.y,h.ex,h.ey,h.kind,g,W.grip,W.pull,W.aside],
   [21.2,39.5,21.2,38.7,'shut',[21.38,1.02,39.15],.14,.2,.18]);
eq([hz,per,rules.player.sneak,XR.turn.smooth,at],[60,15,1,90,32160]);
export function cover(mode){
  assert(['short','locker'].includes(mode));
  const p=relay({clear:60}),{labels,rows,timeline}=p,base=rows.at(-1),start=rows.length;
  eq([p.commands,start,p.last,base.left.rot],[pin,721,21722,[0,0,0,1]]);
  const off=gripOffset('left'),home=base.left.pos.map((x,i)=>x+off[i]);
  let k=p.last;
  function send(n,label='',{hand=home,hold=false,pitch=-8,move=0,turn=0,tablet=false}={}){
    if(label)label='H22-'+label;
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(labels,label)));
    while(n>0){
      const row=structuredClone(base),a=pitch*Math.PI/360;
      row.n=Math.min(n,hz);k+=row.n;n-=row.n;
      row.left.axes[3]=move;row.right.axes[2]=turn;
      row.left.buttons[1]=+hold;row.left.buttons[4]=+tablet;
      row.left.pos=hand.map((x,i)=>f(x-off[i]));
      row.head.splice(3,4,f(Math.sin(a)),0,0,f(Math.cos(a)));
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(row);
    }
    if(label)labels[label]=k;
  }
  function left(name){
    for(let i=1;i<=6;i++)send(10,i===6?name:i===3?name+'-half':'',{turn:-1});
  }
  send(hz,'back',{move:.5});left('west');
  send(252,'cross',{move:-.5});left('south');
  send(30,'approach',{move:-.5,pitch:-18});send(27,'stand',{move:-.5,pitch:-28});
  // Trace the swinging door in local grip space. The body is expected
  // to stop at the exit mark facing south, not set there by the test.
  const width=2*W.aside,reach=d=>[h.ex-g[0]+width-Math.sqrt(width*width-d*d),g[1],h.ey-g[2]+d];
  const handle=reach(0);
  for(let i=1;i<=6;i++)send(5,i===6?'hover':'',{hand:mix(home,handle,i/6),pitch:-28-3*i});
  const take=(n,name,d,hold=true)=>send(n,name,{hand:reach(d),hold,pitch:-46});
  take(1,'squeeze',0);
  for(const mm of [50,100,150,199])take(6,'pull-'+mm,mm/1000);
  take(per-k%per+3,'hold',.199);
  const d=mode==='short'?.199:.201;
  take(1,'limit',d);take(2,'keep',d);take(1,'release',d,false);
  take(per-k%per,'before',d,false);take(1,'begin',d,false);
  for(let i=1;i<=6;i++)send(5,i===6?'middle':'',{hand:mix(reach(d),home,i/6),pitch:-46*(1-i/6)});
  send(30,'approaching-cover',{pitch:0});send(hz,'settled',{pitch:0});
  send(at-k,'wait',{pitch:0});send(1,'up',{pitch:0,tablet:true});send(hz,'read',{pitch:0});
  send(1,'down',{pitch:0,tablet:true});send(hz,'end',{pitch:0});
  return {...p,start,afterRecorder:true,mode,last:k,commands:hash(rows)};
}
function record(plan,a){
  const {summary,events,beats,steps,frames,panels,observed}=a;
  const {mode,labels:L}=plan;
  eq(hash(steps.slice(0,21722)),'e0ad544f8318d1529f015573603597fc2bc0d210e4671dc1b2d6677735a4647a');
  eq(hash(beats.filter(b=>b.step<=21720)),'1f42802701d9312d84c7dfb9da7a806284bc5a94566eaac639939e5dc9fae2f7');
  eq(hash(plan.rows.slice(0,721)),pin);
  const body=steps.slice(21722);
  let travel=0;
  for(const [i,[x,z,,,pace,phase]] of body.entries()){
    if(phase!=='free')continue;
    const [x0,z0]=steps[21721+i],dist=Math.hypot(x-x0,z-z0);
    assert(dist<=(pace==='still'?0:rules.player.sneak/hz)+1e-7);
    travel+=dist;
  }
  assert(panels.filter(v=>v.k>21722).every(q=>!q.use&&!q.outage&&q.fixed===358.25));
  const moments=frames.filter(v=>v.k>21722&&v.label&&plan.labels[v.label]===v.k).map(v=>[v.label,v.k,v.t,r(v.x),r(v.z),
    r(v.yaw*180/Math.PI),v.phase,v.focus??null,v.cur?.held??false,v.pulses,v.tablet]);
  const third=beats.find(v=>v.jobs.length===3);
  const end=frames.at(-1),start=L['H22-limit'];
  const post=observed.filter(v=>v.k>21722);
  const closest=post[0].who.map(([name],i)=>{
    const seen=post.filter(v=>v.who[i][1]!=='dormant');
    if(!seen.length)return [name,null];
    const best=seen.reduce((l,u)=>l.who[i][5]<u.who[i][5]?l:u);
    return [name,best.k,best.t,best.who[i][5],best.who[i][1]];
  });
  return {mode,commands:plan.commands,body:summary.body,rules:summary.rules,steps:summary.steps,
    t:summary.t,travel:r(travel),before:hash(steps.slice(0,start-1)),moments,closest,
    events:events.filter(v=>v.step>21722),changes:summary.changes.filter(z=>z[0]>21722),
    uses:summary.uses.filter(z=>z[0]>21722),alarm:third?[third.step,third.t,third.jobs]:null,
    last:[end.phase,end.tablet,end.torch],caught:summary.result?.caughtBy??null};
}
export async function shelter(){
  const paths=['short','locker'].map(cover);
  const [a,b]=paths,cut=a.timeline.findIndex(v=>v.label==='H22-limit');
  assert(cut>721);eq(a.rows.slice(0,cut),b.rows.slice(0,cut));
  eq(a.timeline,b.timeline);
  const {api}=await engine(),out=[];
  for(const p of paths){
    const row=record(p,await play(api,p));
    console.log('H22',JSON.stringify(row));out.push(row);
  }
  eq(out[0].before,out[1].before);
  const [short,locker]=out,events=q=>q.events.filter(v=>v.type!=='aware');
  for(const row of out){
    eq(row.travel,6.15);
    const at=tag=>row.moments.find(v=>v[0]==='H22-'+tag);
    eq(at('stand').slice(1,9),[22211,370,21.2,38.7,-180,'free','H22',false]);
    eq(at('squeeze').slice(6),['free','H22',true,4,false]);
    eq(at('hold').slice(6),['free','H22',true,4,false]);
    eq(at('limit').slice(6),['free','H22',true,row===short?4:5,false]);
    eq(at('release').slice(6),['free','H22',false,row===short?4:5,false]);
  }
  eq([short.uses,short.changes,short.steps,short.alarm,short.caught,short.t,short.last],
     [[],[],26656,null,'statue',444.25,['free',false,false]]);
  eq(events(short).map(v=>[v.step,v.type,v.who]),[[26550,'hunt','statue'],[26655,'caught','statue']]);
  eq([locker.uses,locker.changes,locker.steps,locker.caught,locker.t,locker.last],
     [[[22279,'free']],[[22291,371.5,'entering'],[22366,372.75,'hidden']],32282,null,538,['hidden',false,false]]);
  eq(events(locker).map(v=>[v.step,v.type,v.hide??v.who??v.job]),
     [[22365,'hide','H22'],[30600,'wake','lamp'],[31020,'break','J7']]);
  eq(events(locker)[0].forced,false);
  eq(locker.alarm,[31020,517,[['J4',125.25],['J11',358.25],['J7',-1]]]);
  eq(locker.closest[0],['statue',26835,447.25,1.2296,'patrol']);
  eq(locker.moments.filter(v=>v[10]).map(v=>[v[1],v[6]]),[[32161,'hidden'],[32221,'hidden']]);
  console.log('Office cover',hash(out));return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await shelter();
