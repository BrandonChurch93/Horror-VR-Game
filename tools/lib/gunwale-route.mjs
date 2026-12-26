// R717. The *installed* H2, not the rejected pose. Wait under the axles,
// take the inside edge and use the sticks to run for the west wall of
// Sculpture. No reads from the player, hunter or simulation to steer.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,rules,hash,hz,per} from './listener-walk.mjs';
import {route as approach,seed} from './amber-route.mjs';
import {pictures} from './amber-live.mjs';
import {tape} from './court-crate.mjs';
import {loadingBay,markPackets} from './trolley-pass-play.mjs';
const eq=assert.deepStrictEqual,h=map.hides[1];
const short=rules.hand.crouch,tall=rules.hand.eye;
const up=[-.2,1.21,-.24],low=[up[0],up[1]+short-tall,up[2]];
const blend=(a,b,f)=>a.map((v,j)=>v+f*(b[j]-v));
export function route(wait,{marks=[],light=false,screen=false,after=60,look=false}={}){
  eq([h.code,h.look,h.eye,h.x,h.y,h.ex,h.ey,seed,hz,per,short,tall],
    ['H2',[9.8,4.95],.3,3.8,4.95,3.8,6.45,7,60,15,1,1.62]);
  assert(Number.isSafeInteger(wait)&&wait>=3571&&wait%per===1);
  const until=look?3751:wait;
  const p=approach('dark',{marks:pictures.dark.filter(k=>k<=until),until});
  if(until>=4051)eq(hash(p.rows.slice(0,138)),'fe280d4f6d2680a40d0bdb1cc3f91cf44de4244465eb17dd2174f1fa8478996c');
  const tail=tape(seed),start=tail.rows.length;
  // Supply only the new controllers. The tape factory's title, first
  // trigger and first two body steps do not go into the suffix.
  eq(start,5);
  const send=(n,name,control={},height=short)=>{
    const i=tail.rows.length;
    tail.send(n,name,control);
    for(const r of tail.rows.slice(i))r.head[1]=Math.fround(height);
  };
  if(look){
    assert(wait>until);
    send(wait-until,'leave',{grip:low});
  }
  if(screen){
    send(1,'read',{tablet:true,grip:low});send(59,'alert',{grip:low});
    send(1,'close',{tablet:true,grip:low});send(29,'away',{grip:low});
  }
  // The opening faces east, not south. In the headset's floor space
  // east is -Z and south is +X. The glove follows the gaze, not a ray
  // fired at the world. The existing pad adapter accounts for its offset.
  const reach=[-.15,short-.15,-.35];
  const find=(f,grab=false)=>({grip:blend(low,reach,f),grab,glance:23*f,pitch:-21*f});
  for(let j=1;j<=6;j++)send(5,j===6?'edge':'',find(j/6));
  send(1,'push',find(1,true));send(1,'open',find(1));
  for(let j=1;j<=6;j++)send(5,j===6?'levelOut':'',find(1-j/6));
  send(29,'clear',{grip:low});
  for(let j=1;j<=6;j++)send(5,j===6?'rise':'',{grip:blend(low,up,j/6)},short+(tall-short)*j/6);
  const go=(n,name,ctrl)=>send(n,name,ctrl,tall);
  go(1,'go',{axes:[0,-1],click:true,trigger:light});
  go(32,'eastRun',{axes:[0,-1]});
  if(!look)go(76,'passage',{axes:[1,0]});
  else{
    // The headset, not the rig, sets stick forward. Counter-steer the
    // *scripted* glance so the feet still run due south. No aim assist.
    const glance=(n,d,label='')=>{
      const t=d*Math.PI/180;
      go(n,label,{glance:d,axes:[Math.cos(t),Math.sin(t)]});
    };
    // The first transverse component must also clear the per-axis
    // dead zone. Eight equal increments would discard it for four steps.
    for(let j=1;j<=7;j++)glance(5,68*j/7);
    glance(21,68,'backLook');
    for(let j=1;j<=5;j++)glance(4,68*(5-j)/5,j===5?'passage':'');
  }
  go(38,'armourDoor',{axes:[0,-1]});
  go(1,'south',{stick:1});go(59,'turnSouth',{stick:1});
  go(1,'second',{axes:[0,-1],click:true});go(70,'cases',{axes:[0,-1]});
  go(30,'aisle',{axes:[1,0]});go(122,'cannon',{axes:[0,-1]});
  go(30,'horse',{axes:[-1,0]});go(182,'court',{axes:[0,-1]});
  go(114,'amp',{axes:[1,0]});go(7,'stand',{axes:[0,-1]});
  go(60,'westWall',{stick:1});go(after,'hold',{});
  const rows=p.rows.slice(),timeline=p.timeline.slice(),labels={...p.labels};
  for(const {i,label} of tail.timeline.slice(start)){
    const r=tail.rows[i],k=timeline.at(-1).k+r.n;
    if(label){assert(!(label in labels),label);labels[label]=k;}
    timeline.push({i:rows.length,k,label});rows.push(r);
  }
  return markPackets({...p,rows,timeline,labels,commands:hash(rows),wait,light,screen,look},marks);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  for(const arg of process.argv.slice(2)){
    const [time,...opts]=arg.split(':'),wait=Number(time);
    const p=route(wait,{screen:opts.includes('screen'),light:opts.includes('light'),look:opts.includes('look')});
    const ref=loadingBay(api,p),{summary:s,frames,beats,events}=ref;
    console.log('Escape',arg,s.steps,s.t,s.result?.caughtBy,s.uses,s.changes,hash(p.rows));
    console.log('Events',JSON.stringify(events.filter(e=>e.step>=wait-30)));
    if(opts.includes('path'))for(const f of frames.filter(q=>q.k>=wait&&q.label))
      console.log(f.label,f.k,f.t,f.phase,f.x.toFixed(3),f.z.toFixed(3),f.yaw.toFixed(3),f.pace,f.pulses,f.prompt);
    if(opts.includes('watch'))for(const b of beats.filter(q=>q.step>=wait-1)){
      const c=b.actors[1];
      console.log(b.t,...b.guard.map(x=>x.toFixed(2)),c.mode,+c.sees,...c.at.map(x=>x.toFixed(2)),c.path.toFixed(2));
    }
  }
}
