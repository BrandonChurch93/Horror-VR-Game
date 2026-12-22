// R575. One route per production visit. Decode the eyes, reconstruct all
// steps from inputs, and check the jar against the rig, not against itself.
// Run from the checkout of the game under test, with the tools from build.
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {hash,hz,rules} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {controller} from './carry-loss-check.mjs';
import {compileGame,control,readVisit} from './carry-shared-live.mjs';
const from=f=>import(pathToFileURL(resolve(f)));
const {engine}=await from('tools/lib/dock-throw-replay.mjs');
const {run,gap,close,predict}=await from('tools/lib/carry-loss-steps.mjs');
const {XR}=await from('src/xr/numbers.js');
const eq=assert.deepEqual,num=x=>+x.toFixed(6),mm=(a,b)=>num(gap(a,b)*1000);
const match=(a,b)=>a&&b?close(a,b):eq(a??null,b??null);
const angle=x=>x*Math.PI/180;
const rig=q=>({...q,yaw:angle(q.yaw)});
const foot=(p,h)=>[p[0],p[1]-h/2,p[2]];

function inspect(v,p,d,kind,shared){
  const visit=kind==='hold',release=visit?1173:1093;
  eq([v.log.length,v.beats.length,v.shots.length,d.steps.length],
     visit?[146,82,10,1226]:[132,77,8,1155]);
  eq([p.rows.length,d.frames.length,d.beats.length],[v.log.length,v.log.length,v.beats.length]);
  eq([v.before.phase,v.first.player.room,v.first.seed,v.first.night,v.first.step,v.final.phase,v.final.player.room],
    ['title','office',1,1,0,'night','dock']);
  eq([d.takes,d.releases.length,d.releases[0][0]],[[1071],1,release]);
  eq(v.log.filter(q=>q.intent?.throw).map(q=>q.label),['open']);
  let k=0,last=null,photos=0;
  const frames={},checks=[];
  for(const [i,r] of v.log.entries()){
    controller(r,p,i);
    if(i>2)k+=r.controls.n;
    eq([r.game.steps,r.asked,r.clock,r.phase,r.game.phase],
      [k,k,v.log[2].clock+(i?k:-hz),i<2?'title':'night','free']);
    if(i<3){eq(r.body,null);continue;}
    const q=d.frames[i],b=r.body,m=r.item;
    eq([b.steps,b.holding,b.air,b.broken,b.height,m.i,m.code,m.as,m.air,m.tall],
      [k,q.holding,q.air,q.broken,q.height,2,'N3','copy',q.air,.3]);
    eq([r.game.holding,q.step,r.game.pace],[q.holding,k,q.pace]);
    close([r.game.x,0,r.game.z],[q.feet[0],0,q.feet[1]]);
    close(b.position,[m.x,m.y,m.z]);close(b.position,q.position);
    match(b.hand,q.hand);match(b.held,q.held);match(r.grip,q.grip);
    match(r.intent.hand,b.hand);match(r.intent.held,b.held);
    assert(Math.abs(r.swing.speed-q.swing)<2e-5,'swing '+i);
    const carrying=shared&&!!r.loss;
    eq(Object.hasOwn(r.intent,'carry'),carrying);
    if(i<119)continue;
    eq([r.room,r.gloves,r.canTake,r.shown],['dock','gloves',q.offered,q.shown]);
    const a=rig(r.rig);
    close([a.x,a.y,a.z],[q.rig.x,q.rig.y,q.rig.z]);assert(Math.abs(a.yaw-q.rig.yaw)<1e-6);
    const f=r.carrier?foot(r.carrier.at,b.height):null;
    match(f,q.drawn);match(r.top,q.top);
    if(k>=1071)eq([r.buzz.asked,r.canTake],[2,false]);
    if(r.loss){
      assert(last);
      eq([r.intent.grab,r.intent.use,r.swing.speed,r.body.holding],[false,false,0,visit?2:-1]);
      if(r.loss==='grip'){
        eq(r.grip,r.trace.rayAt);eq(r.trace.gripAt,null);close(r.left,b.hand);
      }else eq([r.left,r.near,r.top,b.hand,b.held],[null,null,null,null,null]);
      // The step's source sees the current stick yaw before the step's
      // translation. The picture at alpha 0 uses the preceding rig.
      const delta=r.label==='turn'?angle(XR.turn.smooth/hz):0;
      const picture=predict(a,last,b.height),model=predict({...a,yaw:a.yaw-delta},last,b.height);
      if(carrying){
        const c=r.intent.carry;
        eq(Object.keys(c).sort(),['foot','steps','thing']);
        eq([c.thing,c.steps,b.held,r.top],[2,k-1,null,null]);close(c.foot,model);
        if(visit){
          close(f,picture);close(q.kept,picture);close(b.position,model);
          if(!delta)close(f,b.position);
        }else close(r.thrown.carry,model);
      }else if(r.loss==='grip'){
        close(b.held,predict(a,r.grip,b.height));if(visit)close(r.top,r.left);
      }
      if(visit){
        eq([r.thrown,r.intent.throw],[null,false]);
        if(!shared)close(f,b.position);
        checks.push({label:r.label,k,picture:mm(picture,f),model:mm(model,b.position),separation:mm(f,b.position)});
      }
    }
    if(b.holding===2){
      eq(r.carrier.carries,'N3');close(f,q.copy);
      if(!r.loss){
        last=r.trace.gripAt;close(predict(a,last,b.height),f);
        close(f,b.position);close(r.top,r.left);eq(q.kept,null);
      }
    }else eq([r.carrier,r.top],[null,null]);
    if(p.photos.includes(r.label)){
      const s=v.shots[photos],frame=s.frames[0];
      eq([s.label,s.index,s.clock,s.step,s.frames.length,frame.frame,frame.mask,frame.rig],
        [p.photos[photos],i,r.clock,k,1,i+2+photos,false,r.rig]);photos++;
    }
    if(r.label)frames[r.label]={...r,drawn:f};
  }
  eq([photos,checks.length],[v.shots.length,visit?11:0]);
  for(const [i,b] of v.beats.entries()){
    const [step,t,holding,position,sounds,events]=d.beats[i];
    eq([b.rule,b.t,b.body.steps,b.body.holding,b.sounds,b.events],[i+1,t,step,holding,sounds,events]);
    eq([step,t],[15*i,i/4]);close(b.body.position,position);
    if(!step)continue;
    const s=d.steps[step-1];
    eq([s[0],s[4],s[5],s[6]],[step,holding,b.body.air,b.body.broken]);
    match(b.body.hand,s[12]);match(b.body.held,s[13]);
  }
  const {missed,offer,taken,raised,miss,glance,straight,walk,turn,stop,back,grip,away,lost,unseen,open,held}=frames;
  eq([missed.canTake,offer.canTake,taken.body.holding],[false,true,2]);
  if(visit){
    eq(miss.rig,glance.rig);eq(straight.rig,glance.rig);
    eq([unseen.controls.left.buttons[1],unseen.body.holding,open.loss],[0,2,null]);
    eq(open.grip,open.trace.gripAt);assert(gap(last,open.grip)>.5);
    eq(open.intent.carry,undefined);
  }else{
    eq(open.loss,'grip');eq(open.grip,held.trace.rayAt);
    for(const key of ['pos','rot'])eq(open.controls.left[key],held.controls.left[key]);
    eq(open.swing,{v:[0,0,0],speed:0,far:0,over:0});
  }
  const t=open.thrown,x=t.foot??t.carry;
  eq([open.body.steps,open.controls.left.buttons[1],open.game.holding,open.body.air],[release,0,-1,true]);
  eq([t.dir,t.speed,t.thing,t.far,t.over,t.from,t.foot],[[0,-1,0],0,2,0,0,open.body.hand,open.body.held]);
  eq(open.intent.throw,{dir:t.dir,speed:0});
  eq(Object.hasOwn(t,'carry'),!visit&&shared);
  close(x,d.releases[0][1].foot??d.releases[0][1].carry);
  close(open.body.position,d.releases[0][2]);
  close(x,predict(rig(open.rig),visit?open.trace.gripAt:shared?last:open.trace.rayAt,open.body.height));
  const gravity=rules.hand.gravity/hz**2;
  const flight=step=>{
    const n=step-release+1;return [x[0],Math.max(0,x[1]-gravity*n*(n+1)/2),x[2]];
  };
  const contact=d.steps.find(s=>s[0]>=release&&flight(s[0])[1]===0)[0];
  for(const s of d.steps.slice(release-1)){
    const air=s[0]<contact;
    eq([s[4],s[5],s[6],!!s[14]],[-1,air,!air,s[0]===release]);close(s.slice(7,10),flight(s[0]));
  }
  for(const r of v.log.slice(open.i)){
    const air=r.game.steps<contact;
    eq([r.body.air,r.body.broken,r.game.holding,r.thrown],[air,!air,-1,t]);
    close(r.body.position,flight(r.game.steps));
  }
  const cue=Math.ceil(contact/15)*15,end=flight(contact);
  const hits=v.beats.filter(b=>b.input.throws.length);
  eq(hits.length,1);eq(hits[0].body.steps,cue);
  eq(hits[0].input.throws,[{i:2,x:hits[0].body.position[0],y:hits[0].body.position[2]}]);
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N3').map(s=>[s.what,s.kind,b.body.steps,s.x,s.z])),
    [['landed','shatter',cue,+end[0].toFixed(2),+end[2].toFixed(2)]]);
  const result={steps:k,release,contact,cue,speed:t.speed,foot:x.map(num),first:open.body.position.map(num),
    end:end.map(num),shift:mm((visit?unseen:held).drawn,x),fall:mm(x,open.body.position),drift:mm([x[0],0,x[2]],end)};
  if(visit)Object.assign(result,{atLoss:mm(raised.drawn,miss.drawn),glance:mm(miss.drawn,glance.drawn),
    walk:mm([walk.game.x,walk.game.z],[straight.game.x,straight.game.z]),turn:num(stop.rig.yaw-walk.rig.yaw),
    shownWalk:mm([walk.rig.x,walk.rig.z],[straight.rig.x,straight.rig.z]),shownTurn:num(turn.rig.yaw-walk.rig.yaw),
    recovery:mm(stop.drawn,back.drawn),gripSpeed:num(grip.swing.speed),farLoss:mm(away.drawn,lost.drawn),
    realGripChange:mm(away.trace.gripAt,open.trace.gripAt)});
  return {result,checks,simulation:d.history()};
}
function mutations(v,kind,shared){
  const i=kind==='hold'?143:125;
  return [
    e=>e.log[123].controls.left.buttons[1]=0,e=>e.log[125].trace.gripLost=0,
    e=>e.log[125].shown=!e.log[125].shown,e=>e.log[125].body.hand=[0,0,0],e=>e.log[126].rig.yaw++,
    e=>e.log[124].carrier.at[2]+=.001,e=>e.log[129].body.position[2]+=.001,
    e=>e.log[125].connected=false,e=>e.log[125].swing.speed+=1,e=>e.log[124].trace.gripAt=null,
    e=>e.log[125].buzz.asked++,e=>e.log[i].game.holding=2,e=>e.log[i].thrown.speed+=1,
    e=>e.log[i].body.air=false,e=>e.beats.find(b=>b.input.throws.length).input.throws.pop(),
    e=>e.shots[1].clock++,e=>e.log[i].intent.throw=null,e=>e.log.at(-1).body.broken=false,
    e=>e.beats.find(b=>b.input.throws.length).sounds.pop(),e=>e.log[i+1].intent.throw={speed:1},
    e=>e.log[125].intent.grab=true,e=>e.log[i].thrown[v.log[i].thrown.foot?'foot':'carry'][1]+=.001,
    ...(shared?[e=>e.log[125].intent.carry.steps--,e=>e.log[125].intent.carry.foot[0]+=.001,
      e=>e.log[125].intent.carry.thing=1]:[e=>e.log[125].intent.carry={}])
  ];
}
export async function verify(kind,dir,rev){
  const {v,plan,visit,observations}=readVisit(kind,dir,rev);
  const build=await compileGame(rev),requests=network(v,build);build.site.clean();
  eq(requests,{requests:121,distinct:120});
  const d=run(await engine(true)),shared=rev!==control;
  try{
    d.frames=plan.rows.map(a=>d.frame(a));
    const details=inspect(v,plan,d,kind,shared);
    const names=['observations.json.gz','visit.json.gz'],images=[];
    const get=f=>{names.push(f);const path=join(dir,f);eq(realpathSync(path),resolve(path));return read(path);};
    for(const s of v.shots){
      await unpack(s,get,v.eye);
      images.push([s.label,s.frames[0].image.rgb,...s.frames[0].gl.map(g=>g.hash)]);
    }
    eq(readdirSync(dir).sort(),names.sort());
    const edits=mutations(v,kind,shared);
    for(const [i,edit] of edits.entries()){
      const b=structuredClone(v);edit(b);
      assert.throws(()=>inspect(b,plan,d,kind,shared),undefined,'altered visit '+i);
    }
    return {kind,shared,visit,observations,summary:v.summary,card:v.card,version:v.version,program:v.program,
      commands:v.commands,requests,...details,images,negative:edits.length};
  }finally{d.dispose();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [kind,dir,rev,...rest]=process.argv.slice(2);eq(rest,[]);
  const r=await verify(kind,dir,rev);console.log(JSON.stringify(r));
  console.log('Shared visit',hash(r),kind,r.negative);
}
