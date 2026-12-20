// R491. One change at a time to in-memory copies of the recorded data.
// A separate controller run into a wall is an actual game, not a fixture.
// node tools/lib/floor-test.mjs GAME DOCK DROPS REPORT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';
import {open,plan} from './dock-throw-route.mjs';
import {load,walk,land} from './dock-throw-check.mjs';
import {eyes,contact} from './dock-throw-pixels.mjs';
import {drive} from './throw-controls.mjs';
import {items,anchor,range,settle,within} from './floor-contact.mjs';
import {inspect,compare,motion,twins} from './floor-check.mjs';
import {encodeDrops,readPair} from './floor-replay.mjs';

const [game,dock,dir,report,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);
const audit=await inspect(game,dock,dir);
receipt('read',report,audit,'Floor audit');
const tape=JSON.parse(read('tools/lib/floor-inputs.json'));
eq(tape,encodeDrops(dir));
const all=Object.fromEntries(Object.keys(audit.visits).map(k=>
  [k,load(k==='swing'||k==='hold'?dock:dir,k).v]));
const frame=(v,k)=>v.rows.find(r=>r.label===k),tick=(v,n)=>v.beats.find(b=>b.step===n);
const before=digest([tape,all]),names=[];
function reject(label,f,pattern){
  assert(!names.includes(label),label);
  assert.throws(f,pattern??{code:'ERR_ASSERTION'},label);
  names.push(label);
}
function change(label,f,obj,key,bad,pattern){
  assert(Object.hasOwn(obj,key),label);
  const good=obj[key];assert.notDeepEqual(good,bad,label);
  try{obj[key]=bad;reject(label,f,pattern);}
  finally{obj[key]=good;}
}
const lab=await open(game);
try{
  const wall=drive(lab,{method:'left',kind:'wall',code:'N3',quiet:false});
  const {mark,floor,i,code}=wall.row;
  const path=wall.states.filter(q=>q.step>=mark).map(({step,holding,air,point:[x,y,z]})=>
    ({step,holding,item:{i,code,air,x,y,z}}));
  const pause=path.find(r=>r.step===mark+wall.command.path.stop-1);
  assert(pause.item.air&&pause.step<floor-1&&pause.item.y>0);
  const prior=path[path.indexOf(pause)-1];
  eq([pause.item.x,pause.item.z],[prior.item.x,prior.item.z]);
  assert(pause.item.y!==prior.item.y);
  reject('wall stop accepted as contact',()=>settle(code,path.filter(r=>r.step<=pause.step)),/missing contact/);
  const rest=settle(code,path);
  eq([rest.pause,rest.step,rest.confirmed],[pause.step,floor,path.at(-1).step]);
  console.log('Wall control',JSON.stringify({mark,pause,rest,flight:wall.row.flight.length,
    events:wall.row.events.length,voices:wall.row.voices.length}));

  for(const [code,spec] of Object.entries(items)){
    const {mode,hold,before:release,flight}=spec,a=all[mode],h=all[hold];
    const expected=audit.checked[code],key=code+' ',late=code==='N12';
    const at=k=>frame(a,'at-'+k),first=late?12:3,r=at(first),c=frame(h,r.label);
    const t=r.thrown,base=()=>anchor(code,r,c),gesture=()=>motion(lab,code,a);
    const p=plan(lab,mode),route=()=>walk(lab,a,p),same=()=>twins(code,a,h);
    const pair=()=>compare(lab,code,a,h),read=()=>land(lab,a,expected.step,expected.point);
    const silent=()=>land(lab,h,null,null);
    const {grip,change:impact,still,...out}=expected;
    eq(pair(),out);eq(same(),out.pair);eq(base(),out.base);eq(gesture(),out.gesture);
    eq(route(),audit.visits[mode].route);eq(read(),out.cue);eq(silent(),null);
    const released=a.rows.filter(r=>r.game.steps>release).map(({game,item})=>
      ({step:game.steps,holding:game.holding,item}));
    const detect=()=>settle(code,released);
    eq(detect().step,expected.step);
    const short=n=>()=>settle(code,released.filter(r=>r.step<=release+n));
    reject(key+'last airborne sample',short(flight-1),/missing contact/);
    reject(key+'no later observation',short(flight),/no later stationary/);
    change(key+'airborne at floor',detect,at(flight).item,'air',true,/air after contact or invalid height/);
    change(key+'still above floor',detect,at(flight).item,'y',.001,/no floor/);
    change(key+'coincident timestamps',detect,released.at(-1),'step',released.at(-2).step,/stale step/);
    change(key+'slide after contact',detect,at(flight+1).item,'z',0,/moved after/);
    change(key+'still holding',detect,released[0],'holding',spec.i,/held item/);
    change(key+'other object landed',detect,at(flight).item,'code','N31',/wrong or held/);
    change(key+'wrong height',base,r.item,'tall',.24);
    change(key+'missing bottom',base,t,'foot',null,/missing release/);
    change(key+'used controller',base,t,'foot',t.from,/wrong release/);
    change(key+'used centre',base,t,'foot',c.carrier.at,/wrong release/);
    change(key+'stale hold',base,c.game,'steps',release,/stale hold/);
    change(key+'wrong reference hand',base,c.left,0,0,/wrong controller/);
    reject(key+'no independent hold',()=>anchor(code,r,null),/stale hold/);
    change(key+'grip opened in control',same,c.controls.left.buttons,1,0);
    change(key+'different head',same,c.head,'x',-1);
    change(key+'started in room',route,a.first.player,'x',spec.mark[0]);
    change(key+'out of reach accepted',gesture,frame(a,'far'),'canTake',true);
    change(key+'offer missing',gesture,frame(a,'offer'),'canTake',false);
    change(key+'glove missed',gesture,frame(a,'taken').heldAt,1,-1);
    change(key+'wrong target',gesture,t,'thing',-1);
    change(key+'speed changed',gesture,t,'speed',4);
    change(key+'angle changed',gesture,t,'dir',[1,0,0]);
    change(key+'wrong timing',gesture,r,'clock',r.clock-1);
    change(key+'first step moved',pair,tick(a,release+1).item,1,t.foot[1]);
    change(key+'released after hold',pair,frame(h,'at-45').game,'holding',-1);
    const b=tick(a,out.cue.step),quiet=tick(h,b.step);
    change(key+'no input',read,b.input,'throws',[]);
    change(key+'no event',read,b,'events',[]);
    change(key+'duplicate event',read,b,'events',[...b.events,b.events[0]]);
    change(key+'no noise',read,b,'loud',[]);
    change(key+'wrong noise radius',read,b.loud[0],'r',0);
    change(key+'no cue',read,b,'sounds',b.sounds.filter(s=>!s.thing));
    change(key+'early cue',read,tick(a,b.step-lab.m.period),'sounds',b.sounds);
    change(key+'held object made noise',silent,quiet,'loud',b.loud);
    const limit=code==='N3'?.15:.05;
    eq([limit-Number.EPSILON,limit,limit+Number.EPSILON,-1,NaN,Infinity].map(n=>within(code,n)),
      [true,false,false,false,false,false]);
    const edge=d=>range(code,[-1,1,0],[d,0,0],[0,0]);
    eq(edge(limit-Number.EPSILON).off,limit-Number.EPSILON);
    reject(key+'exact miss limit',()=>edge(limit),/strict limit/);
    if(code==='N3'){
      const endpoint=d=>range(code,[0,1,0],[d,0,0],[d,0]);
      reject(key+'short throw with zero miss',()=>endpoint(.1),/short throw/);
      eq(endpoint(.1+Number.EPSILON).off,0);
      change(key+'shards missing',pair,at(flight).item,'pieces',null);
      change(key+'stale launch point',base,t,'foot',frame(a,'aim-3').intent.held,/wrong release/);
    }else{
      const rows=()=>readPair(tape,code);rows();
      const {tails}=tape.cases[code];
      change(key+'grip-shut tail substituted',rows,tails[mode],'rows',tails[hold].rows);
      change(key+'offered in flight',pair,at(flight-1),'canTake',true);
      change(key+'not offered at rest',pair,at(flight),'canTake',false);
      if(late)change(key+'swing history retained',gesture,t,'over',.1);
      else{
        const old=at(23).item;eq([old.y,old.air],[.14434218425750744,true]);
        eq([old.x,old.z],[at(12).item.x,at(12).item.z]);
        reject(key+'old step 23 receipt',short(23),/missing contact/);
      }
    }
    const root=code==='N3'?dock:dir,image=()=>eyes(a,join(root,mode));
    const photo=a.views.find(f=>f.label==='at-'+flight);
    eq(await image(),audit.visits[mode].pixels);eq(await contact(root,a,flight),impact);
    eq(await contact(root,h,flight,true),still);
    const priorGl=photo.gl;
    try{
      photo.gl=[priorGl[0],priorGl[0]];
      await assert.rejects(image,{code:'ERR_ASSERTION'});names.push(key+'one eye duplicated');
    }finally{photo.gl=priorGl;}
    eq(pair(),out);
  }
  eq(digest([tape,all]),before);eq(names.length,new Set(names).size);
  console.log('R491 refusals',names.length,digest(names),JSON.stringify(names));
}finally{await lab.close();}
