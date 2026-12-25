// R688. Independent 60 Hz body and 4 Hz night. The observer only adds
// the actual room props, as on the earlier keypad walks. It cannot
// choose a path or the next controller pose in response to a reading.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {wolves} from './trolley-pass-play.mjs';
import {mount} from './tree-xr-armour.mjs';
import {faces,names} from './trolley-keys.mjs';
import {XR} from '../../src/xr/numbers.js';
import {hash,dt,hz,per,rules,map,sim,world} from './listener-walk.mjs';
import {order,route,isolate,code,from,start,ordinal,prefix,stands,caughtAt} from './crossing-route.mjs';

const eq=assert.deepStrictEqual,copy=v=>JSON.parse(JSON.stringify(v));
const box=map.hides[10],door=map.doors.find(q=>q.code==='D13'),job=map.jobs.find(q=>q.code===code);
eq([hz,per,dt,job.loud,job.secs,XR.fix.in,box.code,box.blocked,door.kind],
  [60,15,.25,false,4,.006,'H11','roped off and padlocked','arch']);
export const keySteps=[6435,6450,6465,6480,6510,6525,6540,6555,6585,6600,6615,6630,6660,6675,6690,6705];
export const point=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
export const close=(a,b,note,e=2**-37)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=e,note+': '+a+' vs '+b);
export const site=node=>world.nav.rooms[world.ROOM[node]].id;
const last=[.8910133863985299,15.067483098597023];
const sneak=[40.691013427184224,17.4174824078585];
export function landmarks(k){
  const h=map.hides[15],base=[[4189,41+1/6,14+1/30],[4276,h.x,h.y],[5341,h.ex,h.ey],[from,...start.slice(0,2)]];
  if(k==='quiet')return [...base,[5656,...sneak]];
  base.push([6381,...stands.run.slice(0,2)]);
  if(k!=='dash')base.push([7034,...last]);
  return base;
}
export async function play(api,p){
  const panel=[],props=await mount(api);
  const night=wolves({...api,makeFix(o){
    o.scene.add(props);
    const f=api.makeFix(o),{game}=o;
    return {...f,frame(a){
      f.frame(a);
      const k=game.body.state.steps;
      if(k<6381||k>6710)return;
      const n=game.session.night,j=n.jobs[0],state=f.state(),q=state.pieces[code];
      eq([j.code,q.real,q.adopted,q.told,q.drawn,q.parts.map(t=>t.body)],
         [code,true,false,true,false,names.map(name=>name+'@'+code)]);
      const values=[];
      for(const [i,c] of q.parts.entries()){
        const obj=api.propBody(c.body),[x,y,z]=faces[i];
        eq(obj.parent,props);
        eq([c.back,c.kind,c.measured,c.to],[true,'button',true,(i+1)/4]);
        close(point(c.face,[x+c.value,y,z]),0,'centre '+k,2e-7);
        close(c.value,-.002*c.local,'travel '+k,1e-9);
        values.push(c.value);
      }
      const light=game.things.group.children.filter(t=>t.isPointLight&&t.distance===24&&t.color.getHexString()==='e8f0ff');
      eq(light.length,1);eq(light[0].intensity,n.F.strobe&&n.t%1.2<.6?90:0);
      const lamp=game.things.tellLight().tells.find(t=>t.code===code);
      eq(lamp.set,j.fixedAt>=0?'#30d060':n.t*2%1<.5?'#ff2a1a':'#400000');
      eq(lamp.colour,lamp.set);
      panel.push(copy({k,t:n.t,turn:q.turn,pressed:q.pressed,use:q.use,tip:state.hand?.tip,
        values,work:j.prog,fixed:j.fixedAt,broken:q.broken,strobe:n.F.strobe,signal:lamp.set}));
    }};
  }},p);
  return {...night,panel};
}

// Sight samples are against the PRE-move Statue and the guard's new
// position. Contact uses the AFTER-move direct AND path distance. A
// flash can prevent contact even when both distances would allow it.
// Never interpret sees as the number of pixels visible to the player.
export function chase(beats,mode){
  const rows=[],events=[],changes=[],frozen=[],sight=[],contacts=[],rooms=[];
  // The night decrements a positive timer by dt, with no clamp at zero.
  // Preserve its exact last value through the entire walk after H16.
  const spent=t=>t-dt*Math.ceil(t/dt);
  const entered=spent(rules.player.hideEnter),left=spent(rules.player.hideExit);
  for(const [i,b] of beats.entries()){
    if(b.step<=from)continue;
    const w=b.witness,u=beats[i-1].witness,id=mode+' '+w.t;
    const {flash,tablet,x,y}=b.input;
    eq([w.hidden,w.entering,flash,w.knows,w.exit,b.phase],[-1,entered,false,-1,left,'free'],id);
    close(point([x,y],w.guard),0,id+' input');
    const moon=!!world.MOON[w.guardNode],lit=moon||tablet;
    const radius=lit?rules.statue.seeLit:rules.statue.seeDark;
    const air=point(u.at,w.guard),los=sim.los(u.node,w.guardNode),seen=air<=radius&&los;
    const freeze=b.sensor.strobe&&site(u.node)==='armour'&&w.t%1.2<.6;
    eq([w.lit,w.sees,w.freeze],[lit,seen,freeze],id+' light or sight');
    close(w.direct,point(w.at,w.guard),id+' body');
    if(freeze){eq(w.at,u.at,id+' Statue moved in flash');frozen.push(w.t);}
    const caught=!freeze&&seen&&w.direct<=rules.catchR&&w.dist<=rules.catchR+1.2;
    if(caught)contacts.push([w.t,w.direct,w.dist,w.guard]);
    eq(b.events.some(e=>e.type==='caught'),caught,id+' contact');
    const room=site(w.guardNode);
    if(rooms.at(-1)?.[1]!==room)rooms.push([w.t,room,w.guard]);
    if(changes.at(-1)?.[1]!==w.mode)changes.push([w.t,w.mode]);
    if(seen&&(sight.length===0||sight.at(-1).to+dt!==w.t))
      sight.push({t:w.t,to:w.t,guard:w.guard,room,moon,tablet,before:u.at,air,radius,los});
    if(seen)sight.at(-1).to=w.t;
    for(const e of b.events)events.push([w.t,e.type,e.job??e.who]);
    rows.push([w.t,room,w.guard,moon,tablet,radius,air,los,seen,w.freeze,w.direct,w.dist,caught]);
  }
  const quiet=mode==='quiet',early=quiet||mode==='dash',t=early?91.5:95.5;
  eq(events,[[t,'hunt','statue'],...quiet?[]:[[111.75,'fixed',code]],
    mode==='clear'?[119.5,'giveup','statue']:[caughtAt[mode],'caught','statue']]);
  eq([sight[0].t,sight[0].tablet,sight[0].moon,sight[0].room],[t,early,!early,'hall']);
  eq(rooms.map(x=>x[1]),quiet?['hall']:['hall','armour']);
  eq(contacts.map(q=>q[0]),mode==='clear'?[]:[caughtAt[mode]]);
  if(mode==='again')assert(sight.some(q=>q.t===112.5&&q.tablet&&!q.moon));
  if(mode==='clear')eq(changes.slice(-2),[[107.5,'search'],[119.5,'patrol']]);
  return {n:rows.length,events,changes,rooms,sight,frozen,contacts,trace:hash(rows)};
}
export function physical(ref,miss=false){
  const {summary:s,steps,beats,panel,plan:p,events}=ref,mode=p.mode;
  const quiet=mode==='quiet',paid=!miss&&!quiet;
  eq([p.seed,p.cover,p.hand,p.timeline[ordinal-1].k,hash(p.rows.slice(0,ordinal))],
    [9,'H16','left',from,prefix]);
  eq([s.tape,s.steps,s.t,s.calls,s.offer],[p.commands,p.last,caughtAt[mode]??121,Math.ceil(p.last/per),4110]);
  eq(s.changes,[[4201,70,'entering'],[4276,71.25,'hidden'],[5296,88.25,'exiting'],[5341,89,'free']]);
  eq(s.uses.slice(0,2),[[4189,'free'],[5281,'hidden']]);
  eq(s.result?.catchWhile??null,quiet?'travel':mode==='clear'?null:'idle');
  eq(s.result?.caughtBy??null,mode==='clear'?null:'statue');
  eq(steps[from-1].slice(0,3),start);
  const used=s.uses.slice(2).map(([k,f])=>{eq(f,'free');return k;});
  eq(used.filter(k=>k%per===0),paid?keySteps:[]);
  eq(beats.filter(b=>b.input.fix>=0).map(b=>[b.step,b.input.fix]),paid?keySteps.map(k=>[k,0]):[]);
  eq(events.filter(e=>e.type==='fixed'),paid?[{step:6705,t:111.75,type:'fixed',job:code}]:[]);
  let distance=0,arch=null;
  for(let k=from+1;k<=steps.length;k++){
    const a=steps[k-2],q=steps[k-1],d=point(q.slice(0,2),a);
    eq(q.slice(5,8),['free',-1,false]);
    if(d>1e-10)eq(q[4],quiet?'sneak':'run');
    assert(d<=rules.player[quiet?'sneak':'run']/hz+1e-10);
    distance+=d;
    if(a[0]>door.x&&q[0]<=door.x){
      assert(!arch&&Math.abs(q[1]-door.y)<door.w/2);
      arch=[k,...q.slice(0,2)];
    }
  }
  eq(!arch,quiet);
  if(!quiet){
    eq(steps[6380].slice(0,3),stands.run);
    assert(panel.length>0);
    for(const q of panel){
      eq(q.work,paid?dt*keySteps.filter(k=>k<q.k).length:0,'at '+q.k);
      eq(q.fixed,paid&&q.k>6705?111.75:-1);
      eq(q.strobe,q.fixed<0);
    }
    if(miss){eq(used,[]);assert(panel.every(q=>!q.use&&q.pressed===-1&&q.turn===0));}
    if(mode!=='dash'){
      eq(steps.at(-1).slice(0,2),last);
      assert(point(last,[box.ex,box.ey])<.021);
      eq(ref.frames.at(-1).focus,'H11');
    }
  }else eq(panel,[]);
  return {calls:s.calls,body:s.body,rules:s.rules,uses:used.length,credited:used.filter(k=>k%per===0),
    path:distance,arch,end:steps.at(-1),panel:hash(panel),positions:hash(steps.map(q=>q.slice(0,8)))};
}
export async function shortPress(api,full){
  const p=route('clear',.005),ref=await play(api,p);
  const a=physical(ref,true),b=physical(full);
  const changes=[];
  for(const [i,r] of p.rows.entries()){
    const normal=full.plan.rows[i];
    eq({...r,left:{...r.left,pos:normal.left.pos}},normal);
    const diff=point(r.left.pos,normal.left.pos);
    if(diff){assert(diff<=.005001);changes.push(p.timeline[i].k);}
  }
  eq([a.positions,a.arch],[b.positions,b.arch]);assert(changes.length>0);
  for(const [i,face] of faces.entries()){
    const label='touch'+names[i].slice('reset_key_'.length);
    const q=ref.panel.find(x=>x.k===p.labels[label]);assert(q);
    close(face[0]-q.tip[0],.005,label,2e-7);
  }
  return {...a,changes,commands:p.commands};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();console.log('Isolated',JSON.stringify(isolate()));
  for(const k of order){
    const ref=await play(api,route(k));
    console.log('Walk',k,JSON.stringify(physical(ref)));
    if(k==='clear')console.log('Shallow',JSON.stringify(await shortPress(api,ref)));
  }
}
