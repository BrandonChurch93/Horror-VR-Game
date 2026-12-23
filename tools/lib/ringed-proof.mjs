// R612. Run with the original and revised full-night visits, not a panel
// fixture. Keep the old words as an independent reference. No replacement
// of a live packet: only the three verified text fields may differ in play.
// node tools/lib/ringed-proof.mjs BEFORE AFTER
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {WORDS} from '../../src/game/input.js';
import {walk,saved,tree} from './ringed-live.mjs';
import {dt,per,hash,map} from './listener-walk.mjs';
import {packets,alarm,compare,keypad,sentry,dawn} from './trolley-armour-proof.mjs';
import {visit} from './trolley-sentry.mjs';
import {names} from './trolley-keys.mjs';
import {engine} from './dock-throw-replay.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {corners} from './van-right-field.mjs';

const eq=assert.deepStrictEqual;
export const build={"game":"0329b06f159e291c17c8ebcc8d8a8c6a845f1753","tree":"86ae0cfd0549d55d838b253a58215d46930c0009","asset":"assets/index-D8md7UOa.js","js":"4b3a72a956f7e2de6356d68fbef21beacc4646e66724f20f9933d46da988bad0","html":"8f89cf2021add4e78502a2a8a40ef15a41582eef3494c8c5e2424f11fe7c3e20","files":132,"manifest":"ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701"};
eq(build.tree,tree);
const labels=['1','5','9','Enter'],job=map.jobs.find(a=>a.code==='J6');
eq([names,job.secs,job.fix,dt,per],[labels.map(k=>'reset_key_'+k.toLowerCase()),4,'Key in the reset on the wall panel',.25,15]);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
export function guide(v){
  const paid=v.beats.filter(b=>b.input.fix===2).map(b=>b.step);
  eq(paid.length,16);
  const lines=[],changes=[],seen=new Set(),cornersInView=[];
  for(const r of v.log){
    const k=r.game.steps;
    if(k<31893||k>=32401){
      for(const line of [r.game.prompt,r.prompt,...r.lines])
        assert(!line?.includes('ringed key'),'lingering keypad instruction at '+k);
      continue;
    }
    const due=paid.filter(s=>s<k).length,a=r.alerts[2],p=r.keys.panel;
    const rings=p.parts.flatMap((q,i)=>q.ring?[i]:[]),part=Math.floor(due/4);
    eq([p.turn,rings,a.code,a.worked,a.secs],[part,[part],'J6',due*dt,4],'ring at '+k);
    const left=(a.secs-a.worked).toFixed(1);
    const text='Hold the ringed key: '+(part+1)+' of 4 ('+left+' s)';
    const old=job.fix+' ('+left+' s)';
    eq([r.prompt,r.lines,r.game.prompt],[text,[text],text],'instruction at '+k);
    eq([r.phase,r.board.fits,r.tabletState,r.boardState.shown],['night',true,false,-1]);
    const edge=[0,1].map(e=>corners(r,e).within);
    assert(edge.every(m=>m>=0));cornersInView.push(...edge);
    const row={i:r.i,k,due,ring:labels[part],pressed:labels[p.pressed]??null,text,old,cd:r.keys.light.intensity};
    lines.push(row);seen.add(due);
    if(row.ring!==changes.at(-1)?.ring)changes.push(row);
  }
  eq(changes.map(q=>[q.k,q.ring,q.pressed,q.due]),
    [[31893,'1',null,0],[32176,'5','1',4],[32251,'9','5',8],[32326,'Enter','9',12]]);
  eq([lines.length,lines.at(-1).k,lines.at(-1).text],[49,32386,'Hold the ringed key: 4 of 4 (0.3 s)']);
  eq([...seen],Array.from({length:16},(_,i)=>i));
  const green=[32401,32435].map(k=>{
    const r=at(v,k),{keys:{panel:q,signal:s,strobe},prompt,lines}=r;
    eq([s.set,strobe,r.alerts[2].worked,r.alerts[2].fixedAt,q.turn,q.parts.some(c=>c.ring),
      q.pressed,q.use,prompt,lines],['#30d060',false,4,540,-1,false,k===32401?3:-1,k===32401,null,[]],'end at '+k);
    return {k,pressed:labels[q.pressed]??null,signal:s.set,words:prompt,t:r.t};
  });
  return {lines,changes,green,paid,nearestEdge:Math.min(...cornersInView)};
}

// Absolute times and frame numbers depend on loading. Even on the two
// title frames, only the known loading hand pose and draw cost may vary.
function title(r){
  const {gloves,drawn,draws,fit:{lowest:{left,...lowest},curls:{right,...curls},...fit},...other}=r;
  const {canvas,...remaining}=draws;
  eq(canvas,(gloves==='blocks'?64:62)-2*r.i);
  return {model:{gloves,drawn,left,right},frame:{...other,draws:remaining,fit:{...fit,lowest,curls}}};
}
export function displays(a,b,guide){
  const old=a.log,now=b.log,lines=new Map(guide.lines.map(q=>[q.i,q]));
  eq([old.length,now.length],[1340,1340]);
  const clock=now[2].clock-old[2].clock,count=now[2].count-old[2].count;
  const bases=old.slice(0,2).map(title);
  eq(bases.map(t=>t.model.gloves),['blocks','gloves']);
  const loading=now.slice(0,3).map(q=>q.gloves);
  assert(loading[2]==='gloves'&&!(loading[0]==='gloves'&&loading[1]==='blocks'));
  const different=[];
  for(const [i,r] of now.entries()){
    const q={...r,clock:r.clock-clock,count:r.count-count},u=old[i],row=lines.get(i);
    if(i<2){
      const t=title(q);
      eq(t.model,bases.find(p=>p.model.gloves===q.gloves)?.model,'title model '+i);
      eq(t.frame,bases[i].frame,'title frame '+i);
      continue;
    }
    if(q.prompt!==u.prompt)different.push(i);
    if(row){
      eq([q.game.prompt,q.prompt,q.lines],[row.text,row.text,[row.text]]);
      eq([u.game.prompt,u.prompt,u.lines],[row.old,row.old,[row.old]]);
      // Normalize a private object, not either observation.
      Object.assign(q,{prompt:row.old,lines:[row.old],game:{...q.game,prompt:row.old}});
    }
    eq(q,u,'display '+i+' step '+u.game.steps);
  }
  eq(different,[...lines.keys()]);
  eq({...b.interruption,clock:b.interruption.clock-clock},a.interruption);
  eq(b.beats.length,2880);
  for(const [i,r] of b.beats.entries())eq(r,a.beats[i],'rule '+i);
  const sounds=b.beats.flatMap(q=>q.sounds);eq(sounds.length,13239);
  const rest=({log,beats,interruption,requests,shots,summary,script,...r})=>r;
  eq(rest(a),rest(b),'session results');
  const tablet=now.filter(q=>q.tabletState).map(q=>q.i);
  return {count:now.length,changed:different.length,loading,clock,frame:count,tablet:tablet.length,
    beats:b.beats.length,callbacks:hash(b.beats),sounds:sounds.length,soundLog:hash(sounds)};
}

function replies(a,b){
  function checked(v){
    const keys=v.requests.map(r=>{
      eq([r.method,r.status,r.rejected],['GET',200,null]);
      if(r.key==='index.html'||r.key===v.summary.asset){
        const code=r.key!== 'index.html';
        eq(r.hash,code?v.summary.js:v.summary.html);return code?'script':'page';
      }
      return hash(r);
    });
    eq([keys.length,new Set(keys).size,keys.filter(q=>q==='page').length,keys.filter(q=>q==='script').length],[123,122,1,1]);
    return keys.sort();
  }
  const baseline=checked(a);eq(checked(b),baseline);return {received:baseline.length,common:baseline.length-2};
}
export async function pair(before,after){
  const a=await walk(before),b=saved(after,a.plan,build),p=a.plan;
  const timing=packets(b.v,p),head=tracking(b.v),hands=rawGrips(b.v,p);
  const sensor=alarm(b.v),box=sentry(b.v),end=dawn(b.v),network=replies(a.v,b.v);
  eq(head,tracking(a.v));eq(hands,rawGrips(a.v,p));eq(sensor,alarm(a.v));
  eq(box,sentry(a.v));eq(end,dawn(a.v));
  const cues=guide(b.v),all=displays(a.v,b.v,cues);
  return {a:{...a,dir:before},b:{...b,dir:after},timing,head,hands,sensor,box,end,network,cues,all};
}
async function run(before,after){
  const {a,b,timing,hands,sensor,box,end,network,cues,all}=await pair(before,after);
  const {api}=await engine(),heights=[];
  const ref=await visit({...api,makeWay(o){
    const way=api.makeWay(o);
    return {...way,frame(args){
      const f=way.frame(args),s=o.game.session;
      heights.push(s.over?null:s.creature(0,0).up);return f;
    }};
  }},a.plan);
  const revised=!!WORDS.headset.byHand.J6;
  const route=compare(revised?b.v:a.v,a.plan,{...ref,heights});
  const hand=keypad(a.v,ref); // J6 text assertions in the old test stay historical.
  eq([route.steps,route.rules,route.body,route.reference,hand.physical,hand.touched,hand.n],
    [43186,2880,'1adca436adb029fb93ff26143d27cf40a0a7f23e092f496aee7ecd165220d582',
     '0950b30b3be0e0836a404db53f23b37b18bd62f273cb69a2ce41dd88e1839f79',
     'b2e1e5c47abe7d0481de2766cb6f3c91cdc9e1fea27eaaca34d4fdbf708845d7',239,54]);
  eq(route.callbacks,all.callbacks);eq(route.credits,cues.paid);
  const edit=(k,f)=>({...b.v,log:b.v.log.map(r=>r.game.steps===k?f(r):r)});
  for(const [i,row] of cues.changes.entries()){
    const old=i?cues.changes[i-1].text:row.old;
    const stale=edit(row.k,r=>({...r,game:{...r.game,prompt:old},prompt:old,lines:[old]}));
    assert.throws(()=>guide(stale),/instruction/);
  }
  assert.throws(()=>guide(edit(32251,r=>({...r,keys:{...r.keys,panel:{...r.keys.panel,turn:1}}}))),/ring at/);
  assert.throws(()=>guide(edit(32401,r=>({...r,prompt:cues.lines.at(-1).text}))),/lingering/);
  assert.throws(()=>displays(a.v,edit(32176,r=>({...r,tabletState:true})),cues),/display/);
  const first=b.v.beats[0],changed={...b.v,beats:[{...first,sounds:[...first.sounds,{what:'extra'}]},...b.v.beats.slice(1)]};
  assert.throws(()=>displays(a.v,changed,cues),/rule 0/);
  const {lines,...guideSummary}=cues;
  const report={old:a.visit,visit:b.visit,observations:b.observations,build,network,all,timing,hands,guide:guideSummary,
    lineHash:hash(lines),flash:sensor.flash,box:box.views,won:end.report,physical:hand.physical,contacts:hand.touched,
    panels:hand.n,route:{body:route.body,rules:route.reference,steps:route.steps,clipped:route.clipped}};
  console.log('Independent hand words',revised?'revised':'original');
  console.log('Ring controls',JSON.stringify(report));console.log('Ring proof',hash(report));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);await run(...process.argv.slice(2));
}
