// QA 13. Reconstruct the seed, input and movement without using poses
// recorded by Chromium as inputs. This checks the correspondence between
// two sessions; it is NOT an independent implementation of the game.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {BODY_HZ as hz,BODY_PER_RULE as per,RULES_DT as dt} from '../../src/core/time.js';
import {makeBody} from '../../src/game/body.js';
import {blankIntent} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {loadWorld} from './world-node.mjs';

const json=p=>JSON.parse(read(p)),rules=json('config/rules.json'),map=json('data/map.json');
const first=rules.wakes[0]+rules.wakeWait,normal=first+rules.wakeTell;
const w=first*hz,active=normal*hz,release=active+hz,back=release+2*per;
const cfg=json('config/showcase.json'),lamp=rules.stage.lamp;
const lamps=json('data/lampspots.json').spots.filter(p=>p.room==='sculpture')
  .map(p=>[p.x,p.lamp,p.z,lamp.candelaOf[p.code]??lamp.candela]);
const plinth=map.furn.find(o=>o.id==='home_plinth').h;
const door=map.doors.find(d=>d.code==='D20');
const epsilon=1e-8;
function near(a,b,id){
  if(Array.isArray(b)){
    assert.equal(a.length,b.length,id);
    return b.forEach((v,i)=>near(a[i],v,id+'['+i+']'));
  }
  assert(Number.isFinite(a) && Math.abs(a-b)<epsilon,id+': '+a+' vs '+b);
}

export function schedule(which,segment){
  assert(['beam','room','moon'].includes(which));
  if(segment!==undefined){
    assert.equal(which,'beam');assert.equal(segment,'return');
    const steps=[];for(let i=back+1;i<=back+per+2;i++)steps.push(i);
    return steps;
  }
  if(which==='moon')return [0,1,6,7,8,9,10,15,30,45,60,66,75,105,150,180].map(x=>active+x);
  const waking=[w,w+1,w+per,w+2*per,w+3*per,w+hz,w+hz+1,active-1,active,active+1,active+per,active+3*per];
  return which==='room'?waking:waking.concat([release+1,release+per+1,back,back+1,back+per+1,back+2*per,back+3*per]);
}

export function replay(study){
  const {which,rows,route,end}=study,steps=schedule(which,study.segment),last=steps.at(-1);
  assert.deepEqual([hz,per,dt,w,active,release,back],[60,15,.25,3000,3300,3360,3390]);
  assert.deepEqual([study.seed,study.per,study.w,study.active,study.plinth,study.lamps,study.moon,study.torch],
    [8,per,w,active,plinth,lamps,cfg.look.moon,cfg.look.torch]);
  assert.deepEqual(rows.map(r=>r.pose.step),steps,'incomplete or reordered study');
  assert.deepEqual([end.count,end.clock.steps],[last,last]);
  near(end.clock.alpha,.5,'last interpolation');
  const world=loadWorld('data',{losTable:false,keep:1500}),{nav,sight}=world,sim=createSim(world);
  const body=makeBody({map,nav,sight,free:read('data/free.u8'),rules}),b=body.state,intent=blankIntent();
  const actors=buildCreatures(map,rules),rig=actors.rigs[0];
  const skin=rig.root.getObjectByName('the Statue, one mesh');
  const s=openSession({seed:8,sim,nav,map,rules,body,source:{read:()=>intent}}),n=s.night,c=n.C[0];
  const sw=nav.switches.find(p=>p.room==='sculpture'),node=nav.creatures[0].node;
  const wall=which==='room',stop=wall?223:5*hz/rules.player.walk,aim=wall?w-2*hz:stop;
  assert.deepEqual([route.which,route.hz,route.stop,route.look,route.press,route.start,route.breakAt,
    route.resumeAt,route.door,route.target,route.sw],[which,hz,stop,aim,w-3*hz,w-2*hz,release,back,
    door,[nav.x[node],nav.y[node]],[sw.x,sw.y]]);
  assert.equal(c.wakeAt,rules.wakes[0]);assert.equal(c.id,'statue');
  const here=()=>[b.x,b.z,b.yaw],face=(x,z)=>Math.atan2(b.x-x,b.z-z)-b.yaw;
  near(end.start,here(),'start');
  let cross,watching,at=0;
  for(let k=0;k<last;k++){
    assert(!s.over && b.steps===k);
    intent.move[1]=+(k<stop);
    intent.turn[0]=k===aim?face(nav.x[node],nav.y[node]):wall&&k===126?-b.yaw:wall&&k===stop?face(sw.x,sw.y):0;
    intent.use=wall && k===w-3*hz;
    if(intent.use)assert.deepEqual([b.focus?.kind,b.prompt,end.prompt],['switch','E: light on','E: light on']);
    intent.flashlight=which==='beam' && k>=w-2*hz && !(release<=k && k<back);
    s.step();
    if(b.px>door.x && b.x<=door.x){
      assert(!cross && Math.abs(b.z-door.y)<door.w/2);cross=[b.steps,b.x,b.z];
    }
    if(k===aim)watching=here();
    if(watching)assert.deepEqual(here(),watching);
    actors.step([0,1,2].map(i=>s.creature(i,1)),null);
    if(b.steps!==steps[at])continue;
    const {pose:p,moonNode}=rows[at++],id=which+' '+p.step;
    near(p.alpha,.5,id+' interpolation');
    assert.equal(p.t,Math.floor((b.steps-1)/per)*dt);
    assert.equal(nav.room[c.node],sim.R.sculpture);
    assert.deepEqual([p.t,p.rule,p.awake,p.mode,p.grace,p.node,moonNode,p.torch,p.beam,p.room,p.lit],
      [n.t,n.step,c.awake,c.mode,c.graceUntil,c.node,nav.moon[c.node],b.torch,n.beamOn(c),
        n.roomLitEff(sim.R.sculpture),!!c.lit],id+' game state');
    assert.equal(p.room,wall);
    // Pool order isn't its physical location; require the exact set.
    const sorted=a=>[...a].sort((u,v)=>u[0]-v[0]||u[1]-v[1]||u[2]-v[2]);
    assert.deepEqual(sorted(p.lamps),wall?sorted(lamps.map(a=>a.slice(0,3))):[]);
    near(p.rulePosition,n.posOf(c),id+' rule position');
    actors.place([0,1,2].map(i=>s.creature(i,.5)));
    near(p.drawn,rig.root.position.toArray(),id+' root');
    near(p.expected,p.drawn,id+' displayed');
    near(p.yaw,rig.root.rotation.y,id+' yaw');
    near(p.joints,skin.skeleton.bones.map(o=>o.quaternion.toArray()),id+' joints');
  }
  near(end.cross,cross,'door');near(end.watching,watching,'observer');
  assert.equal(at,steps.length);
  const history=s.story.filter(e=>e.type==='wake'||e.type==='light');
  assert.deepEqual(end.history,history);
  assert(history.some(e=>e.type==='wake' && e.t===first && e.who==='statue'));
  assert.deepEqual(history.filter(e=>e.type==='light'),wall?[{t:first-3+dt,type:'light',room:'sculpture'}]:[]);
  return {cross,watching,history,verified:at,bodySteps:last};
}
