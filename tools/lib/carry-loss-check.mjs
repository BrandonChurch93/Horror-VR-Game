// R573. Reconstruct the saved headset visit with the corresponding game.
// From that game's root: node PATH/carry-loss-check.mjs MODE DIR REV
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {Vector3,Quaternion} from 'three';
import {hash,hz,rules} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate,load,original} from './carry-loss-live.mjs';
import {tape} from './carry-loss-input.mjs';
const from=f=>import(pathToFileURL(resolve('tools/lib/'+f+'.mjs')));
const {engine}=await from('dock-throw-replay');
const {dock,gap,close,predict}=await from('carry-loss-steps');
const eq=assert.deepEqual,json=x=>JSON.parse(JSON.stringify(x));
const round=x=>+x.toFixed(6),mm=(a,b)=>round(gap(a,b)*1000);
const deg=d=>d*Math.PI/180,rig=q=>({...q,yaw:deg(q.yaw)});
const footoff=(p,h)=>[p[0],p[1]-h/2,p[2]];
function match(a,b){
  if(!a||!b)eq(a,b);
  else close(a,b);
}
export function controller(r,p,i){
  const {loss,...literal}=p.rows[i],x=r.trace,kind=loss?.kind??null,connected=kind!=='pad';
  // Disconnection clears the IWER gamepad, not the physical squeeze
  // in the input sequence. Check that exact one-sample difference.
  const expected=json(literal);
  if(!connected){eq([i,expected.left.buttons[1]],[133,1]);expected.left.buttons[1]=0;}
  eq(r.controls,expected,'physical inputs '+i);
  eq([r.i,r.label,r.loss,r.connected,r.views,r.tier,r.light,r.present,r.source,r.seen],
    [i,p.labels[i]??null,kind,connected,2,'quest','right',true,'VR sticks and hands','visible']);
  const badRay=kind==='ray'||kind==='both',badGrip=kind==='grip'||kind==='both';
  eq([x.grip,x.ray,x.gripLost,x.rayLost],[+connected,+connected,+badGrip,+badRay]);
  const a=literal.left,calibrated=new Vector3(...tape.offset).applyQuaternion(new Quaternion(...a.rot))
    .add(new Vector3(...a.pos)).toArray();
  match(x.gripAt,connected&&!badGrip?calibrated:null);
  match(x.rayAt,connected&&!badRay?a.pos:null);
  eq(r.shown,connected&&!badRay);eq(r.grip,x.rayAt?(x.gripAt??x.rayAt):null);
}
export function inspect(v,p,d,trial){
  eq([v.log.length,v.beats.length,v.shots.length,p.rows.length,d.frames.length,d.steps.length],
    [146,82,10,146,146,1226]);
  eq([v.before.phase,v.first.player.room,v.first.seed,v.first.night,v.first.step,v.final.phase,v.final.player.room],
    ['title','office',1,1,0,'night','dock']);
  eq([d.takes,d.releases.length,d.releases[0][0]],[ [1071],1,1173 ]);
  const frames={},checkpoints=[];
  let k=0,kept=null,photos=0;
  for(const [i,r] of v.log.entries()){
    controller(r,p,i);
    if(i>2)k+=r.controls.n;
    eq([r.game.steps,r.asked,r.clock,r.phase,r.game.phase],[k,k,v.log[2].clock+(i?k:-hz),i<2?'title':'night','free']);
    if(i<3){eq(r.body,null);continue;}
    const q=d.frames[i],b=r.body,m=r.item;
    eq([b.steps,b.holding,b.air,b.broken,b.height,m.i,m.code,m.as,m.air,m.tall],
      [k,q.holding,q.air,q.broken,q.height,2,'N3','copy',q.air,.3]);
    eq([r.game.holding,q.step,r.game.pace],[q.holding,k,q.pace]);
    close([r.game.x,0,r.game.z],[q.feet[0],0,q.feet[1]]);
    close(b.position,[m.x,m.y,m.z]);close(b.position,q.position);
    match(b.hand,q.hand);match(b.held,q.held);match(r.grip,q.grip);
    assert(Math.abs(r.swing.speed-q.swing)<2e-5,'swing '+i);
    if(i<119)continue;
    eq(r.room,'dock');eq(r.gloves,'gloves');eq(r.canTake,q.offered);
    const a=rig(r.rig);close([a.x,a.y,a.z],[q.rig.x,q.rig.y,q.rig.z]);
    assert(Math.abs(a.yaw-q.rig.yaw)<1e-6);
    const f=r.carrier?footoff(r.carrier.at,b.height):null;
    match(f,q.drawn);match(r.top,q.top);
    if(b.holding===2){
      eq(r.carrier.carries,'N3');close(f,q.copy);
      if(!r.loss)kept=r.trace.gripAt;
      assert(kept);
      const anchor=predict(a,kept,b.height);
      if(r.loss){
        eq([r.canTake,r.buzz.asked,r.thrown,r.intent.grab,r.intent.throw],[false,2,null,false,false]);
        if(r.loss!=='grip')eq([r.left,r.near,r.top,b.hand,b.held,r.swing.speed],[null,null,null,null,null,0]);
        else{
          eq(r.grip,r.trace.rayAt);eq(r.trace.gripAt,null);
          assert(r.swing.speed>0);close(predict(a,r.grip,b.height),b.position);
          if(trial)eq(r.top,null);else close(r.top,r.left);
        }
        close(f,trial?anchor:b.position);
        checkpoints.push({label:r.label,k,split:mm(f,b.position),offset:mm(f,anchor)});
      }else{close(anchor,f);close(f,b.position);close(r.top,r.left);}
    }else{eq([r.carrier,r.top],[null,null]);kept=null;}
    if(p.photos.includes(r.label)){
      const s=v.shots[photos],frame=s.frames[0];
      eq([s.label,s.index,s.clock,s.step,s.frames.length,frame.frame,frame.mask,frame.rig],
        [p.photos[photos],i,r.clock,k,1,i+2+photos,false,r.rig]);photos++;
    }
    if(r.label)frames[r.label]={...r,drawn:f};
  }
  eq([photos,checkpoints.length,d.beats.length],[10,11,v.beats.length]);
  for(const [i,b] of v.beats.entries()){
    const [step,t,holding,position,sounds,events]=d.beats[i];
    eq([b.rule,b.t,b.body.steps,b.body.holding,b.sounds,b.events],[i+1,t,step,holding,sounds,events]);
    eq([step,t],[15*i,i/4]);close(b.body.position,position);
    if(step){
      const s=d.steps[step-1];eq([s[0],s[4],s[5],s[6]],[step,holding,b.body.air,b.body.broken]);
      // steps keeps optional position?.slice() in memory, whereas
      // the game's missing positions in the observation are explicit nulls.
      eq(s.length,17);match(b.body.hand,s[12]??null);match(b.body.held,s[13]??null);
    }
  }
  eq(v.beats.filter(b=>b.sounds.some(s=>s.thing==='N3')).map(b=>b.t),[20.25]);
  const {missed,offer,taken,raised,miss,glance,straight,walk,turn,stop,back,grip,away,lost,unseen,open,fall,land}=frames;
  eq([missed.canTake,offer.canTake,taken.body.holding],[false,true,2]);
  eq(miss.rig,glance.rig);eq(straight.rig,glance.rig);
  eq([unseen.controls.left.buttons[1],unseen.body.holding,open.game.holding,open.thrown.speed,open.thrown.thing],
    [0,2,-1,0,2]);
  eq([open.body.air,fall.body.air,land.body.air,land.body.broken],[true,true,false,true]);
  eq(open.thrown.dir,[0,-1,0]);eq(open.thrown.from,open.body.hand);eq(open.thrown.foot,open.body.held);
  close(open.thrown.foot,d.releases[0][1].foot);
  const [x,y,z]=open.thrown.foot,drop=rules.hand.gravity/hz**2;
  close(open.body.position,[x,y-drop,z]);close(fall.body.position,[x,y-45*drop,z]);
  close(land.body.position,[x,0,z]);
  const hit=d.steps.find(s=>s[0]>=open.body.steps&&!s[5]&&s[6]);assert(hit);
  const details={atLoss:mm(raised.drawn,miss.drawn),glance:mm(miss.drawn,glance.drawn),
    walk:mm([walk.game.x,walk.game.z],[straight.game.x,straight.game.z]),turn:round(stop.rig.yaw-walk.rig.yaw),
    shownWalk:mm([walk.rig.x,walk.rig.z],[straight.rig.x,straight.rig.z]),shownTurn:round(turn.rig.yaw-walk.rig.yaw),
    recovery:mm(stop.drawn,back.drawn),gripSpeed:round(grip.swing.speed),farLoss:mm(away.drawn,lost.drawn),
    release:mm(unseen.drawn,open.thrown.foot),firstFall:mm(open.thrown.foot,open.body.position),
    contactStep:hit[0],landed:land.body.position.map(round)};
  const independent=hash({beats:v.beats,log:v.log.map(({carrier,top,...x})=>x),first:v.first,final:v.final});
  return {details,checkpoints,independent,simulation:d.history};
}
const changes=[
  v=>v.log[123].controls.left.buttons[1]=0,v=>v.log[125].trace.gripLost=0,
  v=>v.log[125].shown=true,v=>v.log[125].body.hand=[0,0,0],v=>v.log[126].rig.yaw++,
  v=>v.log[128].carrier.at[2]+=.001,v=>v.log[129].body.position[2]+=.001,
  v=>v.log[133].connected=true,v=>v.log[136].swing.speed=0,v=>v.log[138].trace.gripAt=null,
  v=>v.log[141].buzz.asked++,v=>v.log[142].game.holding=-1,v=>v.log[143].thrown.speed=1,
  v=>v.log[144].body.air=false,v=>v.beats.at(-1).sounds.pop(),v=>v.shots[1].clock++
];
export async function verify(mode,dir,rev){
  const trial=rev!==original;eq(mode,trial?'trial':'original');
  const {v,plan,visit,observations}=load(dir,rev);
  const build=await candidate(rev),requests=network(v,build);build.site.clean();
  eq(requests,{requests:121,distinct:120});
  const d=dock(await engine(true)),result=inspect(v,plan,d,trial);
  const names=['observations.json.gz','visit.json.gz'];
  const get=f=>{names.push(f);const path=join(dir,f);eq(realpathSync(path),resolve(path));return read(path);};
  const images=[];
  for(const s of v.shots){
    await unpack(s,get,v.eye);
    images.push([s.label,s.frames[0].image.rgb,...s.frames[0].gl.map(g=>g.hash)]);
  }
  eq(readdirSync(dir).sort(),names.sort());
  for(const [i,edit] of changes.entries()){
    const b=structuredClone(v);edit(b);
    assert.throws(()=>inspect(b,plan,d,trial),undefined,'altered visit '+i);
  }
  return {mode,visit,observations,summary:v.summary,card:v.card,version:v.version,program:v.program,
    commands:v.commands,requests,...result,images,negative:changes.length};
}
if(pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,rev,...extra]=process.argv.slice(2);eq(extra,[]);
  const result=await verify(mode,dir,rev);console.log(JSON.stringify(result));
  console.log('Verified carry',hash(result),mode,result.negative);
}
