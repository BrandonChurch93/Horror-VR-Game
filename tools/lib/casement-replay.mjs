// R531–532. Exercise the real 4 Hz night and 60 Hz body from title inputs,
// with no captured data, user-position injection or simulated calls to "fix".
// Run from a checkout of the game under test. --original checks the old words.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,dt,per,hash,rules,map} from './listener-walk.mjs';
import {route,offset,seed,code,alarm} from './casement-route.mjs';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {playNight} from './night-xr-tape.mjs';
import {near,point} from './alarm-replay.mjs';

const eq=assert.deepEqual;
export const original='Reach up, pull it shut, drop the latch';
export const turn='Turn the latch until the light is green';
const reference={
  right:['a5a472ec04008cffbcaef39aadfdd7d776eb85e69188f21e7eeaffb4861e0f64',
    '95c69f94a239e3d7847074f74cca03d6fdb0fc12c9ac34306e9c27325435a923'],
  left:['d36574e7bea1a31944f3370f98dbdd01b7f3aed784202f4c6517dc389ee7f287',
    'bf8d53560ccd945717e775ed60a3899482c7b97a24f8ee0c5b6c917803106ec6'],
  dash:'85eae93080f0950c4b6d350805943e42a0a5c4e37a2decf5ff547eb2a9a8150b'
};
function rulesCheck(a,dash,light,fine){
  const payments=dash?[]:[77.5,77.75,78,78.25,78.5,78.75,79,79.25,80,81,fine?81.5:81.25,81.75];
  const paid=[],events=[],path=[],heard=[],banging=[],fixing=[];
  const cue=what=>({what,job:code,x:58,z:39.2});
  for(const [i,b] of a.entries()){
    const t=dt*i,broken=t>=alarm&&t<81.75,use=payments.includes(t);
    if(use)paid.push(t);
    if(path.at(-1)?.[1]!==b.room)path.push([t,b.room]);
    // openNight finishes the catch before step++. The final boundary is
    // still observed, but the clock does not start a new rule interval.
    const next=dash&&t===64.25?i:i+1;
    eq([b.t,b.rule,b.step,b.prev,b.mask,b.input.fix,b.fixing],
      [t,next,i*per,'free',broken,use?0:-1,use&&broken?0:-1],'clock '+t);
    eq(b.jobs,t<alarm?[]:[{idx:0,code,node:7979,secs:3,loud:false,brokeAt:alarm,
      fixedAt:broken?-1:81.75,prog:paid.length*dt,walk:35.28}],'progress '+t);
    const asks=[];
    if(use&&broken){asks.push({...cue('fixing'),loud:false});fixing.push(t);}
    if(broken){asks.push(cue('fault'));banging.push(t);}
    if(t===alarm)asks.push(cue('fault starts'));
    if(t===81.75)asks.push(cue('fault fixed'));
    eq(b.sounds.filter(s=>s.job||s.what.startsWith('fault')),asks,'cue requests '+t);
    const li=b.actors[2];eq(b.actors.map(c=>c.slice(0,2)),[['statue',false],['lamp',false],['listener',t>=30]]);
    if(li[6]===t)heard.push(t);
    eq(li[2],t<30?'dormant':dash&&t>=58.25?t===64.25?'search':'hunt':'patrol','Listener '+t);
    if(dash&&t===58.25){
      eq([b.input.pace,b.loud,b.noise.map(n=>[n.what,n.r,n.byPlayer])],['run',true,[['run',20,true]]]);
      assert(b.distance<9);
    }
    for(const event of b.events)events.push([t,event]);
  }
  eq(path,dash?[[0,'office'],[58.25,'lobby'],[60.25,'rest'],[61.75,'paintings']]:
    [[0,'office'],[59,'lobby'],[63,'rest'],[66,'paintings']]);
  eq(heard,dash?Array.from({length:25},(_,i)=>58.25+i*dt):[]);
  eq(events,[[30,{type:'wake',who:'listener'}],[52.25,{type:'aware',who:'listener',d:15.6,mr:16,seen:false,sting:false}],
    [alarm,{type:'break',job:code,walk:35.3}],...(dash?
      [[58.25,{type:'hunt',who:'listener'}],[64.25,{type:'caught',who:'listener'}]]:
      [[79.25,{type:'aware',who:'listener',d:16,mr:16,seen:false,sting:false}],[81.75,{type:'fixed',job:code}]])]);
  eq([paid,fixing,banging.length],[payments,paid.slice(0,-1),dash?41:110]);
  eq(hash(a),dash?reference.dash:reference[light][+fine],'whole rules transcript');
  return {rules:hash(a),path,paid,heard:heard.length,requests:banging.length,lastRequest:banging.at(-1)};
}
export function words(s,work,old,light,dash=false){
  const hand=light==='right'?'Left':'Right';
  if(dash?s===3798:s===4156)return hand+' grip on the edge, drawn aside: hide in here (Curtained drawings alcove)';
  if(s<4563||work===3)return '';
  return (work<2||old?original:turn)+' ('+(3-work).toFixed(1)+' s)';
}
function windowCheck(frames,p,old,fine,dash){
  const light=p.query.xrlight,captions=[],contacts=[],use=[];
  for(const r of frames){
    const s=r.step,n=r.night,h=r.panel,[leaf,latch]=h.parts,work=n.faults[0]?.worked;
    const [a,b]=r.grips,broken=s>=3256&&s<4906,part=broken?work<2?0:1:-1;
    eq([h.real,h.adopted,h.told,h.drawn,h.kind,h.out,h.broken,h.turn],
      [true,true,true,false,'moves',[0,-1],broken,part],'actual window '+s);
    eq([leaf.kind,leaf.body,leaf.to,leaf.sweep,latch.kind,latch.body,latch.to,latch.sweep],
      ['handle','window_leaf@J8',2/3,50,'knob','window_latch@J8',1,-75]);
    eq([a.kind,a.body,a.lo,a.hi,b.kind,b.body,b.lo,b.hi],['turn',leaf.body,0,2/3,'turn',latch.body,2/3,1]);
    near(leaf.value,a.value);near(latch.value,b.value);
    point(a.at,leaf.handle);point(b.at,latch.at);
    if(s>=4635&&s<=4755)eq(leaf.held,s>4635,'grip on leaf '+s);
    if(s>=4756&&s<=4771)near(leaf.value,-6.25*(4771-s)/per,'leaf still moving '+s);
    if(s>=4771)near(leaf.value,0);
    eq(latch.held,s>4785&&s<=4800||s>4815&&s<=4830||s>4845&&s<=4906,'latch grip '+s);
    if(s>=4801&&s<=4860)eq(work,2.25,'a second stationary grip must not earn work '+s);
    if(s>=4785&&s<=4846)near(latch.turned,0);
    if(s>=4906)eq([work,latch.value,h.turn],[3,0,-1]);
    const colour=broken?((n.t/dt)%2===0?'#ff2a1a':'#400000'):s>=4906?'#30d060':'#200000';
    eq(r.tell.tells.find(t=>t.code===code),{code,colour,set:colour},'window indicator '+s);
    if(!fine||s>=4563){
      const expected=words(s,work,old,light,dash);
      eq(r.prompt,expected,'words '+s);
      if(expected)captions.push([s,expected]);
    }
    if(s>=4635)contacts.push([s,h.turn,h.use,leaf.held,a.value,latch.held,latch.turned,b.value,work,colour]);
    if(!use.length||use.at(-1)[1]!==h.use)use.push([s,h.use]);
  }
  if(dash)eq(use,[[0,false]]);
  else{
    const get=s=>frames.find(r=>r.step===s),at=s=>get(s).panel.parts[1];
    eq(get(4756).panel.parts[0].value,-6.25);
    if(fine)eq(get(4771).panel.parts[0].value,0);
    eq([at(4830).takes,at(4830).lets,at(4830).turned,get(4830).panel.use],[2,1,0,false]);
    near(at(4876).turned,-37.5);near(at(4906).turned,-75);
    eq([at(4906).takes,at(4906).lets],[3,2]);
    eq(captions.find(([s])=>s>=4756),[4756,(old?original:turn)+' (1.0 s)']);
    if(!fine)eq([captions.length,new Set(captions.map(x=>x[1])).size],[51,13]);
  }
  return {use,captions:captions.length,words:hash(captions),contacts:hash(contacts)};
}
export async function replay(mode,old=mode==='baseline',fine=false){
  const p=route(mode),light=p.query.xrlight,dash=mode==='dash',a=[],frames=[],previous=XR.hands.light;
  eq([dt,hz,per,rules.dt,seed,code,map.jobs[7].fix,alarm],[.25,60,15,.25,38,'J8',original,54.25]);
  const rows=fine?p.rows.flatMap((r,i)=>i<3?[r]:Array.from({length:r.n},()=>({...r,n:1}))):p.rows;
  let run;
  try{
    readOptions('?xrlight='+light);eq(XR.hands.light,light);
    run=await playNight({seed,offset,light},rows,null,{gallery:r=>frames.push(r),boundary:b=>a.push(b),
      batch:({i,pace})=>{eq(i,frames.at(-1).i);frames.at(-1).pace=pace;}});
  }finally{readOptions('?xrlight='+previous);}
  eq([run.used,run.steps,run.ticks,frames.length,run.covers],[dash?fine?3859:85:rows.length,
    dash?3856:5029,dash?258:336,run.used-2,[]]);
  eq([run.end.over,run.end.t,run.result?.caughtBy??null],[dash,dash?64.25:83.75,dash?'listener':null]);
  eq(run.fixed,dash?[]:[[81.75,'fixed',code]]);
  const report={mode,old,fine,steps:run.steps,...rulesCheck(a,dash,light,fine),...windowCheck(frames,p,old,fine,dash)};
  return {p,a,frames,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),old=args[0]==='--original';eq(args,old?['--original']:[]);
  for(const mode of [old?'baseline':'default','swap','dash']){
    const normal=await replay(mode,old),fine=await replay(mode,old,true);
    for(const {report} of [normal,fine])console.log('Window',JSON.stringify(report));
    if(mode==='dash')eq(normal.a,fine.a);
    else{
      // The penultimate payment depends on the controller sampling,
      // but not on the new words. Both must finish at the same tick.
      eq([normal.a[325].input.fix,fine.a[325].input.fix],[0,-1]);
      eq([normal.a[326].input.fix,fine.a[326].input.fix],[-1,0]);
      eq(normal.report.paid.at(-1),fine.report.paid.at(-1));
    }
  }
}
