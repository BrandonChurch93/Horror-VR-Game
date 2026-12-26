// R717. Exit under a searching Lamplighter, or one beat later. The
// same controls through contact; re-read the game only for witnesses.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,per,hz,rules} from './listener-walk.mjs';
import {driver,init,record} from './valve-glance-live.mjs';
import {watchLamp} from './lattice-live.mjs';
import {followCatch} from './impact-live.mjs';
import {route} from './gunwale-route.mjs';
const eq=assert.deepStrictEqual;
export const order=['rush','slip'];
const end=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const ages=[6,22,end-2,end+1];
const common=[3452,3571],same=[3797,3916,3946,3976,4081];
export function schedule(mode){
  assert(order.includes(mode));
  const caught=mode==='rush',delay=caught?0:per,wait=3766+delay;
  const marks=[...common,...same.map(k=>k+delay),...caught?[]:[4260,4470,4785]];
  const tape=route(wait,{look:true,marks});
  const {labels:l}=tape;
  eq([end,l.take,l.stop,l.leave,l.push,l.backLook,l.armourDoor,l.hold],
     [84,3452,3751,wait,wait+31,wait+210,wait+268,wait+1004]);
  const a=record({...tape,lattice:true},mode,marks,true,false,caught,{eye:640,letters:true});
  eq(a.timeline.at(-1).k,a.last);
  const observed=watchLamp(a);
  let code=observed.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('first.seed===12','first.seed==='+tape.seed);
  once('open:n.hideOpen[19],',`open:n.hideOpen[1],other:n.hideOpen[0],
      flash:n.P.flash,tablet:n.P.tablet,own:n.P.own,dockLight:n.roomLitEff(s.R.dock),
      grace:c.graceUntil,ray:[c.px,c.py,n.P.px,n.P.py],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),`);
  once('inner:w.inner,','inner:w.inner,van:w.grips.given.H2,');
  once("list.push('again');","s.source.visible=root.visible;list.push('again');");
  new Function('return '+code);
  const points=[[l.take,3.8,4+37/15],[l.push,3.8,4.95],[l.rise,3.8,6.45],[l.eastRun,6,6.45],
    [l.backLook,6,6.45+56/15],[l.armourDoor,6+38/15,6.45+76/15]];
  if(!caught)points.push([l.stand,6-76/15,6.45+(76+71+122+182+7)/15]);
  const p={...observed,points,delay,code,program:sha(code),spot:[]};
  return caught?followCatch(p,ages):p;
}
export function isolate(a,b){
  eq([a.mode,b.mode,a.last,b.last,a.wait,b.wait],['rush','slip',4081,4785,3766,3781]);
  eq(a.query,b.query);
  const changes=[];
  for(const {i,k,label} of a.timeline){
    const x=a.rows[i],y=b.rows[i];
    if(label==='leave'){
      eq([k,x.n,y.n,x.left.buttons[1]],[3766,per,per*2,0]);
      eq({...y,n:x.n},x);changes.push(i);
    }else eq(x,y,'control '+i);
    eq({...b.timeline[i],k:b.timeline[i].k-(k>=a.wait?per:0)},{i,k,label});
  }
  eq(changes.length,1);
  return changes[0];
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.rush,list.slip);
  return {driver,init,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const {loadingBay}=await import('./trolley-pass-play.mjs');
  for(const [m,q] of Object.entries(doc.cases)){
    const p=schedule(m),{summary:s,frames,events}=loadingBay(api,p);
    eq([s.steps,s.result?.caughtBy],[p.last,p.caught?'lamp':undefined]);
    for(const [k,x,z] of p.points){
      const f=frames.find(q=>q.k===k);
      assert(Math.hypot(x-f.x,z-f.z)<1e-5,m+' missed '+k+' '+f.x+' '+f.z);
    }
    console.log(m,q.packets,q.marks,q.commands,q.program,JSON.stringify(events.slice(-5)));
  }
  console.log('Programs',hash(doc));
}
