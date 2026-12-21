// R521–523. Recreate three J5 visits, without a browser or saved logs.
// node tools/lib/hoist-replay.mjs [--original]
// The original option requires the pre-R522 and pre-R523 product sources.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {dt,hz,per,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {playNight} from './night-xr-tape.mjs';
import {modes,offset,route} from './hoist-route.mjs';
import {near,point} from './alarm-replay.mjs';

const eq=assert.deepEqual;
export const door='Hold the hoist button until the door is down';
export const alarm='Hold the hoist button until the alarm stops';
const hold='9e4861561c14d6b81bbbf426b4e4cec7183b87306fb0210db19598bab9fa7b99';
const lift='34398694b7d166c7e3a713b455551fcf65ebd223b089cfe0b17dd1a2293d7de0';
const shared='e647436f315115a42c97cd10f9e24a13e0d03aa034252b0ae20f0e399831a507';
const longer='aa558ca52d04702f612ef856dbab55ff325e67bdf8e715674b922fe5cbc542d3';
// One-based missing requests in the recorded baseline. The display
// packets and a poll per 60 Hz step hit different phases of the spring.
const gaps=(...miss)=>Array.from({length:24+miss.length},(_,i)=>miss.includes(i+1)?'-':'+').join('');
const early=[
  [gaps(12,14,16,18,20,22,24,25,27,30,32,34,36),'22cd9565d1836bf87f1dd1fbe92f19deb07ba6818c1ae76bbce90bac30e60ae8'],
  [gaps(11,13,15,17,19,21,23,25,27,29,31,33,35,37),'9bbf40fae8293653db5e173c441cf295483aee1372bb42777d2ca077782d93dc']
];
const rooms=[[0,'office'],[30.5,'lobby'],[34.25,'hall'],[40.5,'corridor'],[48.25,'dock']];
const paths={sprint:'84715dc44054b831862637d7aae6a560cdc2fc904de94d3c78b02f41c5834ab0',
  walk:'bf766b368e966579322d77252fd9bbaa04500b070b7a7a013837a0ef19bf106e',
  sneak:'ac9c13c79f1c460a79d9d91f89eb71cb002f206345ea331d691c2f1137cd76c6'};

function schedule(mode,old,fine){
  if(mode==='lift')return ['+'.repeat(12)+'----'+'+'.repeat(12),lift];
  if(mode==='shallow'&&old)return early[+fine];
  return ['+'.repeat(24),mode==='shallow'?longer:hold];
}
function checkBeats(a,mode,old,fine){
  const [cadence,control]=schedule(mode,old,fine),first=54.5,fixed=first+(cadence.length-1)*dt;
  eq([dt,per,hz,cadence.replaceAll('-','').length],[.25,15,60,24]);
  const changes=[],paid=[],events=[],cue=what=>({what,job:'J5',x:.9,z:7.7});
  let siren=0;
  for(const [i,b] of a.entries()){
    const t=i*dt,on=t>=26.5&&t<fixed,work=cadence[(t-first)/dt]==='+';
    if(changes.at(-1)?.[1]!==b.room)changes.push([t,b.room]);
    if(work)paid.push(t);
    eq([b.t,b.rule,b.step,b.prev,b.fire,b.input.fix,b.fixing],
      [t,i+1,i*per,'free',false,work?0:-1,work&&on?0:-1],'rule at '+t);
    eq(b.jobs,t<26.5?[]:[{idx:0,code:'J5',node:1367,secs:6,loud:true,brokeAt:26.5,
      fixedAt:on?-1:fixed,prog:paid.length*dt,walk:43.61}],'progress at '+t);
    eq(b.lure,on?[null,[0,1,5],[0,1,5]]:[null,null,null],'alarm lure at '+t);
    eq(b.actors.map(c=>c.slice(0,3)),[['statue',t>=32.25,t>=32.25?'patrol':'dormant'],
      ['lamp',false,'dormant'],['listener',false,'dormant']]);
    const request=[];
    if(work)request.push({...cue('fixing'),loud:true});
    if(on){request.push(cue('fault'));siren++;}
    if(t===26.5)request.push(cue('fault starts'));
    if(t===fixed)request.push(cue('fault fixed'));
    eq(b.sounds.filter(s=>s.job||s.what==='fixing'||s.what.startsWith('fault')),request,'requests at '+t);
    eq(b.sounds.filter(s=>s.what==='knocked'),t===43?
      [{what:'knocked',thing:'N13',kind:'clatter',name:'Stacked chairs',x:25.8,z:10.55}]:[]);
    for(const e of b.events)events.push([t,e]);
  }
  eq(changes,rooms);
  eq(events,[[26.5,{type:'break',job:'J5',walk:43.6}],[32.25,{type:'wake',who:'statue'}],
    [32.75,{type:'aware',who:'statue',d:19.3,mr:16,seen:true,sting:false}],
    [43,{type:'bump',what:'N13'}],[fixed,{type:'fixed',job:'J5'}]]);
  // Both steady presses must agree through the shared tick 28 at
  // 61.25 s. After that, the shallow visit looks up and lifts its
  // tablet three seconds later. Pin both complete traces separately.
  if(mode==='hold'||mode==='shallow'&&!old){
    eq(a[245].t,61.25);eq(hash(a.slice(0,246)),shared);
    eq(a.filter(b=>b.input.tablet&&b.t>60).map(b=>b.t),
      mode==='hold'?[61.75,62]:[64.75,65]);
  }
  eq(hash(a),control);
  return {first,fixed,paid:paid.length,missed:cadence.length-paid.length,siren,cadence,rules:hash(a)};
}

function inspect(frames,p,old,fine,fixed){
  const end=fixed*hz+1,lifted=s=>p.mode==='lift'&&s>=3437&&s<3497;
  const shallow=p.mode==='shallow',chatter=shallow&&old;
  const changes=[],samples=[],steady=new Set();
  let ring=0;
  for(const r of frames){
    const {step:s,night:n,panel:h,dome:d}=r,button=h.buttons[0],broken=s>=1591&&s<end;
    const a=n.faults[0],cap=r.grips[0],on=s>=3257&&s<=end&&!lifted(s);
    eq([h.kind,h.real,h.parts,h.buttons.length,h.drawn,h.broken],['buttons',true,h.buttons,1,false,broken]);
    eq([button.body,button.measured,button.back,cap.kind,cap.code,cap.body,cap.back],
      ['hoist_button@J5',true,true,'slide','J5',button.body,true]);
    near(button.face[0],.268+cap.value,'drawn cap');near(button.push,-cap.value);
    near(button.value,cap.value);near(h.ringR,.024);
    assert(cap.value>=-.00501&&cap.value<=1e-7);
    eq([d.shown,d.at,d.lightAt,d.material,d.glows,d.light>0,d.glow>0,d.alsoWornBy],
      [true,[.9,2.52,7.7],[.9,2.6,7.7],'prop_signyellow',broken?'#ff9a1f':'#000000',broken,broken,[]]);
    if(!broken)eq([d.strength,d.light,d.glow],[1,0,0]);
    eq(button.ring,broken&&s>=(fine?2847:2867),'aim ring '+s);
    if(button.ring)ring++;
    eq(h.pressed,h.use?0:-1);
    if(!chatter||!on)eq(h.use,on,'accepted press at '+s);
    if(s>=3257&&s<=end){
      const target=lifted(s)?.298:shallow?.260:.256;
      point(r.hand.tip,[target,1.25,7.7],'tip at '+s);
      if(!old)near(button.fromRest,.268-target,'depth from rest at '+s);
      if(!lifted(s))steady.add(hash(r.hand));
      if(lifted(s))eq(a.worked,3);
    }
    if(s===3256){point(r.hand.tip,[.263,1.25,7.7]);eq([h.use,a.worked],[false,0]);}
    if(changes.at(-1)?.[1]!==h.use)changes.push([s,h.use]);
    if(!fine){
      const k=p.labels[r.i],line=s>=3080&&s<end?(old?door:alarm)+' ('+(6-a.worked).toFixed(1)+' s)':
        k==='threshold'?'Left trigger: light on':'';
      eq(r.prompt,line,'prompt '+s);
      if(k.startsWith('tick-')||k==='clear')samples.push([k,s,n.t,a.worked,h.use,button.ring,d.glow]);
    }
  }
  eq(steady.size,1);
  if(chatter)eq(changes.length,fine?31:27);
  else eq(changes,[[0,false],[3257,true],...(p.mode==='lift'?[[3437,false],[3497,true]]:[]),
    [end+(fine?1:per),false]]);
  if(!fine){
    const row=k=>frames[p.labels.indexOf(k)-2];
    eq([row('alert').night.player.tablet,row('alert').night.faults[0].fixedAt,
      row('clear').night.player.tablet,row('clear').night.faults[0].fixedAt],[true,-1,true,fixed]);
    eq(['beacon-1','beacon-3','dark-2','dark-4','beam-2','beam-4'].map(k=>row(k).dome.glow),
      [.88531,.21218,.89521,.20237,.90002,.19762]);
    if(p.mode==='lift')eq(['tick-12','away','tick-13','tick-16','back','tick-17'].map(k=>row(k).night.faults[0].worked),[3,3,3,3,3,3.25]);
  }
  return {ring,changes,samples};
}

export async function replay(mode,old=false,fine=false){
  const p=route(mode),a=[],frames=[];
  const rows=fine?p.rows.flatMap((r,i)=>i<3?[r]:Array.from({length:r.n},()=>({...r,n:1}))):p.rows;
  const run=await playNight({seed:9,offset},rows,null,{hoist:r=>frames.push(r),boundary:q=>a.push(q),
    batch:({i,pace})=>{const r=frames.at(-1);eq(r.i,i);r.pace=pace;}});
  const shallow=mode==='shallow',steps=shallow?3933:3753;
  eq([run.used,run.steps,run.ticks,frames.length,run.covers,run.result],[rows.length,steps,shallow?263:251,rows.length-2,[],null]);
  eq([run.end.faultsToCome,run.end.over],[2,false]);
  const beats=checkBeats(a,mode,old,fine);
  eq(run.fixed,[[beats.fixed,'fixed','J5']]);
  const contacts=inspect(frames,p,old,fine,beats.fixed);
  return {p,a,frames,report:{mode,fine,steps,...beats,...contacts}};
}

// From the same title input on a Listener-first night, change pace once
// at the mammoth, before the first hearing. No enemy or director overrides.
export function approach(mode){
  assert(Object.hasOwn(paths,mode));
  const p=route('hold'),rows=[],at=p.labels.indexOf('mammoth'),stop=p.labels.indexOf('bracket');
  for(const [i,v] of p.rows.entries()){
    const r=structuredClone(v);
    if(i>at&&i<=stop&&mode!=='sprint'){
      if(i===at+1){
        const shift=structuredClone(r);shift.n=1;shift.left.axes[2]=0;
        if(mode==='sneak')shift.right.buttons[3]=1;
        rows.push(shift);
      }
      r.left.buttons[3]=0;
      if(Math.hypot(...r.left.axes.slice(2)))r.n*=rules.player.run/rules.player[mode];
      assert(Number.isInteger(r.n));
      while(r.n>hz){rows.push({...r,n:hz});r.n-=hz;}
    }
    if(p.labels[i]==='slow'&&mode==='sneak')r.right.buttons[3]=1;
    rows.push(r);
  }
  return rows;
}

export async function listener(mode){
  const a=[],rows=approach(mode);
  const run=await playNight({seed:10,offset},rows,null,{hoist:()=>{},boundary:r=>a.push(r)});
  const hunts=a.filter(r=>r.events.some(e=>e.type==='hunt'&&e.who==='listener')).map(r=>r.t);
  eq(hash(a),paths[mode]);eq(run.end.faults[0].brokeAt,25.25);
  const dock=a.find(r=>r.room==='dock')?.t??null;
  if(mode!=='sneak'){
    eq([dock,run.fixed,run.result.caughtBy],[null,[],'listener']);
    eq([hunts,run.result.endT,run.steps],mode==='sprint'?[[37.5],39.75,2386]:[[42],44,2641]);
  }else{
    eq([run.result,hunts,run.steps,dock,run.fixed],[null,[95.5],6220,85,[[101.25,'fixed','J5']]]);
    const noise=a.filter(q=>q.sounds.some(s=>s.what==='fixing'&&s.loud&&s.job==='J5'));
    eq([noise.length,noise[0].t,noise.at(-1).t],[24,95.5,101.25]);
    for(const b of noise)eq([b.actors[2][2],b.actors[2][6],b.listener,b.loud],['hunt',b.t,1367,false]);
    eq([a.at(-1).actors[2][2],a.at(-1).actors[2][6]],['hunt',101.25]);
  }
  return {mode,hunts,dock,fixed:run.fixed,caught:run.result?.endT??null,steps:run.steps,rules:hash(a)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const opts=process.argv.slice(2),old=opts[0]==='--original';eq(opts,old?['--original']:[]);
  eq([XR.fix.in,XR.fix.press],[.006,.05]);
  for(const mode of modes){
    const normal=await replay(mode,old),fine=await replay(mode,old,true);
    if(!old||mode!=='shallow')eq(normal.a,fine.a);
    for(const {report:{samples,changes,...r}} of [normal,fine])
      console.log('Hoist',JSON.stringify({...r,edges:changes.length,samples:hash(samples)}));
  }
  for(const pace of Object.keys(paths))console.log('Listener',JSON.stringify(await listener(pace)));
}
