// R672. Compare every browser callback to the physical controller
// replay, then independently observe the sense decision before movement.
// These hashes are from the original unsplit routes, not the browser.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,map,rules} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay,replay as approach} from './lattice-check.mjs';
import {lever,camera} from './fuse-check.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {plant} from './trolley-pass-play.mjs';
import {edge} from './trolley-cover.mjs';
import {release,pause,join} from './flue-route.mjs';
import {expectedFeeds,tablet} from './flue-live.mjs';
import {order,managed,controls,contact} from './chiller-live.mjs';
import {replay as decisions} from './chiller-sight.mjs';
const eq=assert.deepStrictEqual;
const near=(x,y,d,id)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=d,id+': '+x+' vs '+y);
const alive={sprint:true};
const outcomes={wait:'getting in',check:'getting in',lit:'getting in',miss:'idle'};

function pull(v,p){
  const at=k=>v.log.find(x=>x.game.steps===k-(alive[p.mode]?pause:0));
  // The concealment rule fires on a rule boundary, not a grip tick.
  const grab=p.mode!=='miss',ready=at(7344);
  eq([ready.game.focus,ready.cur.code,ready.cur.kind,ready.cur.mode,ready.cur.open,
    ready.cur.held,ready.cur.need,ready.cur.rest,ready.pulses],
    [{kind:'hide',i:6},'H7','soft','in',true,false,edge.need,edge.rest,2]);
  const slide=[];
  for(const [i,mm] of [0,20,40,60,80,100,120,140,160,180,199,201].entries()){
    const r=at(7345+i),f=r.cur,used=grab&&mm===201;
    const d=grab?Math.min(.2,mm/1000):0;
    eq([f.code,f.open,f.held,f.spent,r.pulses,r.intent.use,r.game.phase],
      ['H7',true,grab,used,2+Number(used),used,'free']);
    for(const [j,x] of edge.rest.entries()){
      near(r.hand[j],x+edge.way[j]*mm/1000,1e-6,'left hand '+mm);
      near(f.handle[j],x+edge.way[j]*d,1e-6,'edge '+mm);
    }
    near(f.d,d,1e-6,'draw '+mm);
    slide.push([r.game.steps,mm,f.d,f.spent,r.pulses]);
  }
  const entering=v.log.find(r=>r.game.steps===(alive[p.mode]?7291:7366));
  eq([at(7357).cur.held,entering.game.phase],[false,grab?'entering':'free']);
  if(alive[p.mode]){
    const hide=v.log.find(r=>r.game.steps===7366);
    eq([hide.game.phase,hide.hide.i,at(8041).game.phase],['hidden',6,'hidden']);
  }
  return {samples:slide.length,decisive:slide.slice(-2),all:hash(slide)};
}

const expectedRays={
  sprint:'6485ce2ff661a4962e8ab7fbc07d5f3dafd6ce080f5f6abe9b796e0d6f4cac39',
  wait:'c89d72fccbb91a2a261bb00a5f6de677f5500ef5f80a5c051eb47b9429e95fc8',
  check:'8d6a01ec8c44075e42b9e457d0bbc80a2e69dffd3ad973fe5e81534a1ea8cc0a',
  lit:'f4cb2a6bb13c0ecd19d871c09f72f7355bc8e88333f471a0883999df1ee69057',
  miss:'9a050f54ea029dbdc33831924f793b618337cb701e53d93c71a950835eeff892'
};
function sight(v,p,ref){
  const table=decisions(ref),m=p.mode,at=t=>table.find(q=>q.t===t);
  eq(hash(table),expectedRays[m],m+' pre-move rays differ from raw controller route');
  for(const q of table){
    const w=v.beats[q.t/dt].witness;
    eq([w.t,w.sees,w.mode,w.node,w.knows],[q.t,!!q.exact.length,q.after.mode,q.after.node,q.after.knows],m+' '+q.t);
    near(w.direct,q.after.range,1e-8,m+' after movement '+q.t);
  }
  const windows=table.filter((q,i)=>q.sees&&!table[i-1]?.sees).map(q=>q.t);
  eq(windows,[60.5,70.75,73.75,116,...['sprint','lit'].includes(m)?[]:[118.25,120.75,121.75]]);
  const corner=at(119.25),edge=[120,120.25,120.5].map(at);
  if(alive[m]){
    eq([corner.moving.chiller,corner.sees,corner.after.last,at(119.5).after.mode],
      [2.462517,false,781,'search']);
    eq([at(122.75).hidden,at(129.5).after.mode,table.at(-1).hidden,table.at(-1).t],[6,'patrol',6,132.5]);
  }else{
    eq([corner.moving.chiller,corner.sees,corner.after.last],[0,true,868]);
    for(const q of edge){
      assert(q.moving.chiller>0);eq(q.exact,m==='lit'?['glow']:[]);
      if(m!=='lit')eq(q.after.last,1260);
    }
    eq(table.at(-1).after.caught,true);
  }
  const pick=q=>[q.t,q.moving.chiller,q.exact,q.after.mode,q.after.last,q.range,q.after.range];
  return {rays:table.length,trace:hash(table),windows,
    turn:[at(118.25),corner,...edge,at(120.75),table.at(-1)].map(pick)};
}

export async function replay(v,p,e,expected){
  if(p.mode==='probe')return approach(v,p,e,expected);
  const stats=observe(v,p,expected),{log,beats,interruption:hit}=v;
  const ref=await traceLever(e.api,p,plant),s=ref.summary,m=p.mode,last=log.at(-1);
  eq([p.seed,p.cover,p.next,p.hand,p.last,p.cut,hz,per,dt],
    [12,'H20','H7','left',contact[m]??7964,308,60,15,.25]);
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length,s.offer,beats.length],
    [last.t,p.last,p.commands,beats.length,p.rows.length-2,4379,Math.ceil(p.last/per)]);
  const {clipped,errors,events,orders,motions}=matchPlay(v,p,ref);
  const take=m!=='miss',early=!!alive[m],start=early?7291:7366;
  eq(s.changes,[[4441,74,'entering'],[4516,75.25,'hidden'],[5851,97.5,'exiting'],[5896,98.25,'free'],
    ...take?[[start,(start-1)/hz,'entering']]:[],...early?[[7366,122.75,'hidden']]:[]]);
  eq(orders,[[4440,74,19],...take?[[start-1,(start-1)/hz,6]]:[]]);
  eq(s.uses.filter(x=>x[0]>release),take?[[early?7279:7356,'free']]:[]);
  const main=events.filter(x=>x.type!=='aware'&&x.t>=87).map(x=>[x.t,x.type,x.who??x.job??x.hide??null]);
  eq(main,[[98.25,'unhide',null],[116,'hunt','lamp'],[116.75,'fixed','J1'],
    ...hit?[[ (p.last-1)/hz,'caught','lamp']]:[[122.75,'hide','H7'],[129.5,'giveup','lamp']]]);
  const path=[];
  for(const [k,x,z] of p.legs){
    if(k>p.last)break;
    const g=log.find(q=>q.game.steps===k).game;
    near(g.x,x,1e-5,m+' east '+k);near(g.z,z,1e-5,m+' south '+k);
    eq(g.pace,'run');path.push([k,g.x,g.z]);
  }
  eq(path.map(x=>x[0]),m==='sprint'?[7113,7171,7226,7249]:[7190,7248,7303,7326]);
  for(const r of log.slice(p.cut,p.rows.length)){
    const k=r.game.steps;
    eq([r.game.torch,r.game.tablet],[m==='lit'||k<7074,tablet(p,k)],m+' controls '+k);
    if(k>p.depart&&k<=p.legs.at(-1)[0])eq(r.game.pace,'run',m+' run '+k);
  }
  if(hit){
    eq([hit.step,hit.t,hit.result.caughtBy,s.result.catchWhile,last.catch.steps,last.caught.black],
      [contact[m],(p.last-1)/hz,'lamp',outcomes[m],85,true]);
    eq(log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
    for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],key);
    for(const r of log.slice(hit.i))
      eq([r.game.steps,r.t,r.rule,r.result,r.reports],[hit.step,hit.t,last.rule,hit.result,last.reports]);
  }else{
    eq([s.result,last.phase,last.player.room,last.hide.i,last.game.tablet,last.game.torch],
      [null,'night','plant',6,false,false]);
    eq(events.find(x=>x.type==='hide'&&x.hide==='H7').forced,true);
  }
  const cabinet=lever(v,p,ref,{repair:true,through:release});
  const shutter=camera(v,p,{feedSteps:expectedFeeds,raised:tablet,clearAt:7006});
  return {...stats,callbacks:beats.length,through:s.t,body:s.body,sim:s.rules,actual:hash(beats),
    main,orders,motions,clipped,errors,path,slide:pull(v,p),sight:sight(v,p,ref),shutter,cabinet};
}

export function pairs(visits){
  const {sprint,wait,check,lit,miss}=visits;
  const list=Object.fromEntries(order.slice(1).map(m=>[m,managed(m)])),input=controls(list);
  const {through,offset,run}=input;
  const pos=r=>[r.game.x,r.game.z,r.game.yaw,r.game.pace];
  const along=(v,i,n)=>v.log.slice(i,i+n).map(pos);
  // The early start also levels the head on the run. Quaternion
  // readback at a different pitch can change the last bits of yaw,
  // even with identical sticks. Retain the measured drift separately.
  const drift={metres:0,degrees:0,free:0};
  for(let j=0;j<run;j++){
    const a=sprint.log[through+j],b=check.log[offset+j];
    const move=r=>[r.controls.n,r.controls.left.axes,r.controls.right.axes,
      r.controls.left.buttons[3],r.game.pace];
    eq(move(a),move(b),'run packet '+j);
    eq(b.game.steps-a.game.steps,pause);
    drift.degrees=Math.max(drift.degrees,Math.abs(a.game.yaw-b.game.yaw));
    const distance=(x,y)=>Math.hypot(x.x-y.x,x.z-y.z);
    if(j<run-1){
      eq([a.game.phase,b.game.phase],['free','free']);
      drift.metres=Math.max(drift.metres,distance(a.game,b.game));drift.free++;
      continue;
    }
    // The last equal stick command straddles a rule tick for only
    // the later run. Check both free poses and both first entry poses,
    // and the actual step toward H7, rather than dropping this sample.
    const c=sprint.log[through+j+1],d=miss.log[offset+j];
    eq([a.game.steps,b.game.steps,c.game.steps,d.game.steps],[7289,7366,7291,7366]);
    eq([a.game.phase,b.game.phase,c.game.phase,d.game.phase],['free','entering','entering','free']);
    eq([b.phase,c.phase,d.phase],['caught','night','night']);
    const h=map.hides[6],k=1/hz/rules.player.hideEnter;
    eq(h.code,'H7');
    const first=(v,i)=>{
      const p=v.log[i-1].game,q=v.log[i].game;
      eq([p.phase,q.phase],['free','entering']);
      near(q.x,p.x+(h.x-p.x)*k,1e-12,'entry east');
      near(q.z,p.z+(h.y-p.z)*k,1e-12,'entry south');
      return distance(p,q);
    };
    drift.entry={early:first(sprint,through+j+1),late:first(check,offset+j),
      unlike:distance(a.game,b.game),outside:distance(a.game,d.game),inside:distance(c.game,b.game)};
    assert(drift.entry.outside<1e-7&&drift.entry.inside<1e-7);
  }
  eq(drift.free,run-1);
  assert(drift.metres<1e-7&&drift.degrees<1e-5);
  const same=[];
  for(const [v,first] of [[sprint,7044],[wait,7089],[lit,7074],[miss,7345]]){
    const common=v.beats.filter(b=>b.step<first);
    eq(common,check.beats.slice(0,common.length),v.mode+' before split');
    const frames=[];
    for(const s of v.shots.filter(s=>!s.age&&s.step<first)){
      const t=check.shots.find(t=>t.step===s.step);
      if(t){eq(s.frames[0].rgb,t.frames[0].rgb);frames.push(s.step);}
    }
    assert(frames.includes(release));same.push([v.mode,common.length,frames]);
    if(v!==sprint){
      const path=v.log.slice(2,list[v.mode].rows.length).filter(r=>v!==miss||r.game.steps<7366);
      eq(path.map(pos),along(check,2,path.length));
    }
  }
  const exposed=[];
  for(const [i,b] of check.beats.entries()){
    const a=wait.beats[i];
    if(b.witness.sees!==a.witness.sees)
      exposed.push([b.witness.t,b.input.tablet,a.input.tablet,b.witness.sees,a.witness.sees]);
  }
  // The tablet is up, but this time the guard is already inside the
  // unlit sight range. It does not independently change the pursuit.
  eq(exposed,[]);
  const lamp=b=>{const w=b.witness;return [w.node,w.at,w.mode,w.sees,w.knows,w.direct,w.dist];};
  eq(check.beats.map(lamp),wait.beats.map(lamp));
  for(const t of [118.25,118.5]){
    const a=wait.beats[t/dt],b=check.beats[t/dt];
    eq([a.input.tablet,b.input.tablet,a.witness.sees,b.witness.sees],[false,true,true,true]);
  }
  eq([check.log[offset].game.steps,sprint.log[through].game.steps],[join+1,join+1-pause]);
  return {input,same,exposed,drift,sharedPursuit:hash(check.beats.map(lamp))};
}
