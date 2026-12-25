// R691. Bind the Staff room's actual handset to the isolated replay.
// The browser loads this mesh normally. No fallback part or desk spawn.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {campaign} from './trolley-pass-play.mjs';
import {mount} from './tree-xr-armour.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {close,point,site} from './crossing-play.mjs';
import {tent} from './awning-route.mjs';
import {contacts,from,job,order,route,isolate,delayAt} from './bellwire-route.mjs';

const eq=assert.deepStrictEqual;
export const outcomes={
  now:['lamp','fix',333,298.5],later:['statue','idle',5550,308.75],clear:['statue','travel',3565,345.25]
};
export async function play(api,p){
  return replayPhone(api,p,p.mode==='now'?17752:Infinity);
}
// A later route may finish the repair. Sample the same physical mesh
// after completion, including its return to the hook.
export async function replayPhone(api,p,start,done=Infinity){
  return observePhone(api,p,start,done,campaign);
}
// Keep the R691/692 entry point specific to the tent. Longer walks
// supply their own checked observer without replacing the prop.
export async function observePhone(api,p,start,done,walk){
  const props=await mount(api,['phone_handset']),receiver=[];
  const night=walk({...api,makeFix(o){
    o.scene.add(props);
    const f=api.makeFix(o),{game}=o;
    return {...f,frame(a){
      f.frame(a);
      const k=game.body.state.steps;
      if(k<start)return;
      const n=game.session.night,j=n.jobs[1],s=f.state(),q=s.pieces.J2;
      const obj=api.propBody('phone_handset@J2');
      assert(obj.parent===props);
      obj.updateWorldMatrix(true,false);
      eq([j.code,j.fixedAt,q.real,q.adopted,q.told,q.drawn],['J2',k>=done?(done-1)/hz:-1,true,true,true,false]);
      receiver.push({k,t:n.t,worked:j.prog,grip:s.hand.grip,angle:q.angle,held:q.held,use:q.use,
        pose:obj.matrixWorld.elements.slice(),signal:game.things.tellLight().tells.find(t=>t.code==='J2')});
    }};
  }},p);
  return {...night,receiver};
}

// Check the straight line to the free floor separately. Do not charge
// those 45 steps, stationary turns, or time in hiding as stick travel.
export function travel(ref){
  const {mode:id,last}=ref.plan;
  return passage(ref,id,outcomes[id],id==='now'?[17807,last]:null);
}
export function passage({steps,summary:s,beats,frames,plan:p},id,outcome,grip,screen=null){
  const {last,opts:{route:legs,depart:d}}=p;
  const [enemy,action,node]=outcome,exit=d+60,free=d+105,end=steps.at(-1);
  eq([p.seed,p.hand,p.cover,p.next,d,p.opts.delay,last,s.steps,steps.length,s.t,s.calls,frames.length],
    [9,'left','H16','H12',delayAt[id],d-from,contacts[id],last,last,(last-1)/hz,Math.ceil(last/per),p.rows.length-2]);
  eq([s.tape,hash(p.rows),hash(steps),hash(beats),beats.length],[p.commands,p.commands,s.body,s.rules,s.calls]);
  eq([s.result.caughtBy,s.result.catchWhile,s.result.catchMode,s.result.catchNode,s.result.tCatch],
    [enemy,action,'chase',node,s.t]);
  eq(s.changes,[[4201,70,'entering'],[4276,71.25,'hidden'],[5296,88.25,'exiting'],[5341,89,'free'],
    [7741,129,'entering'],[7816,130.25,'hidden'],[exit,(exit-1)/hz,'exiting'],[free,(free-1)/hz,'free']]);
  const use=s.uses.filter(([k])=>k>from);
  eq(use,[[d+50,'hidden'],...grip?Array.from({length:1+grip[1]-grip[0]},(_,j)=>[grip[0]+j,'free']):[]]);
  eq(beats.filter(b=>b.input.leave).map(b=>b.step),[5295,exit-1]);
  eq(free-exit,(Math.ceil(rules.player.hideExit/rules.dt)-1)*per);
  let metres=0,moving=0,running=0;
  const rooms=[],crossings=[],walked=[];
  const passage=['D13','D11','D4'].map(k=>map.doors.find(o=>o.code===k));
  for(let k=from;k<=last;k++){
    const a=steps[k-2],b=steps[k-1],tag=id+' '+k,phase=k<exit?'hidden':k<free?'exiting':'free';
    const up=!!screen&&k>=screen[0]&&k<screen[1];
    eq([b[5],b[6],b[7],b[8]],[phase,phase==='free'?-1:11,false,up],tag);
    if(k<free){
      const u=Math.max(0,k-exit+1)/(free-exit);
      eq(b[4],'still',tag);
      close(b[0],tent.x+u*(tent.ex-tent.x),tag+' exit');close(b[1],tent.y,tag+' aisle');
      continue;
    }
    const leg=legs.find(q=>q.start<=k&&k<=q.last),delta=point(b.slice(0,2),a);
    eq(b[4],leg?(leg.speed===rules.player.run?'run':'walk'):'still',tag);
    close(delta,(leg?.speed??0)/hz,tag+' length',1e-9);
    if(!leg)continue;
    const {axis:i,speed,sign,label}=leg;
    close(b[i]-a[i],sign*speed/hz,tag+' axis',1e-9);
    metres+=delta;moving++;running+=Number(b[4]==='run');
    if(k===leg.last||k===last)walked.push([label,k,b[0],b[1]]);
    const door=passage[crossings.length];
    if(!door||i!==(door.wall==='v'?0:1))continue;
    const centre=[door.x,door.y],t=(centre[i]-a[i])/(b[i]-a[i]);
    if(t<=0||t>1)continue;
    const off=a[1-i]+t*(b[1-i]-a[1-i])-centre[1-i];
    assert(Math.abs(off)<door.w/2,tag+' outside '+door.code);
    crossings.push([door.code,k,off]);
  }
  for(const b of beats.filter(b=>b.step>=free-1)){
    const r=site(b.guardNode);
    if(r!==rooms.at(-1)?.[1])rooms.push([b.t,r]);
  }
  const n={now:3,later:0,clear:1}[id];
  eq(crossings.map(([code])=>code),['D13','D11','D4'].slice(0,n));
  eq(rooms.map(([,r])=>r),['armour','hall','corridor','staff'].slice(0,n+1));
  eq(moving,legs.reduce((a,q)=>a+Math.max(0,Math.min(q.last,last)-q.start+1),0));
  if(id==='now')close(point(end.slice(0,2),[job.x,job.y]),0,'phone stop',1e-6);
  return {steps:s.steps,t:s.t,calls:s.calls,exit,free,stopped:end.slice(0,2),moving,running,metres,
    rooms,crossings,walked,uses:use.length,body:s.body,rules:s.rules};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  console.log('Inputs',JSON.stringify(isolate()));
  for(const k of order)console.log('Physical',k,JSON.stringify(travel(await play(api,route(k)))));
}
