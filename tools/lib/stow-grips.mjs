// R730. Two controller programs, not two recordings. Switch working hands
// with both grips open and feet stopped. The recorded visit supplies the
// starting rig, not a stream of prescribed player positions.
// node tools/lib/stow-grips.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Quaternion,Vector3} from 'three';
import {mat4} from 'gl-matrix';
import {metaQuestTouchPlus as kit} from 'iwer/lib/device/configs/controller/meta.js';
import {hash,hz,map,rules} from './listener-walk.mjs';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {schedule,rehearsal,ends} from './clasp-live.mjs';
import {recorded,contact,folder} from './rush-replay.mjs';

const eq=assert.deepStrictEqual,f=Math.fround;
const near=(a,b,d=1e-6)=>assert(Math.abs(a-b)<d,a+' vs '+b);
const spot=map.hides.find(h=>h.code==='H17');
const swap=38403;
export const entry=ends.run.entry;
export const trigger=38438,release=38441;
const offset=side=>new Float32Array(kit.layout[side].gripOffsetMatrix);

function mirrored(p,run){
  const stop=run.v.log.find(r=>r.game.steps===swap);
  const {x,yaw}=stop.rig;
  near(Math.sin(yaw*Math.PI/180),1);
  eq([stop.game.pace,stop.game.focus.i,stop.cur.rest[0]],['still',16,spot.x]);
  const centre=spot.x-x; // map +X is local +Z at this turn
  const rows=structuredClone(p.rows);
  for(const {i,k} of p.timeline){
    if(k<=swap)continue;
    const a=rows[i],{left:l,right:r}=a;
    eq([l.axes,r.axes],[[null,null,0,0],[null,null,0,0]]);
    assert(!r.buttons.some(Boolean)&&l.buttons.every((b,j)=>j===1||!b));
    // Reflect the *grip*, then solve for the right target-ray origin
    // with the right Touch Plus offset. Mirroring just pos would miss.
    const ray=mat4.fromRotationTranslation(mat4.create(),l.rot,l.pos);
    const g=mat4.multiply(mat4.create(),ray,offset('left'));
    const m=new Matrix4().makeScale(1,1,-1).multiply(new Matrix4().fromArray(ray))
      .multiply(new Matrix4().makeScale(-1,1,1));
    const rot=new Quaternion().setFromRotationMatrix(m).normalize();
    const off=new Vector3().fromArray(offset('right'),12).applyQuaternion(rot);
    const pos=new Vector3(g[12],g[13],2*centre-g[14]).sub(off);
    a.left=r;a.right={...l,pos:pos.toArray().map(f),rot:rot.toArray().map(f)};
    // The hands have changed places, not the two stick assignments.
    eq([a.head,a.left.axes,a.right.axes,a.left.pos,a.left.rot],
      [p.rows[i].head,p.rows[i].left.axes,p.rows[i].right.axes,p.rows[i].right.pos,p.rows[i].right.rot]);
  }
  return {...p,rows};
}

async function replay(api,plan,hand){
  const changed=hand==='right',trail=[],switches=[],light=[];
  const sensors=new Map();
  const prev=XR.hands.light;
  const {v,u}=await rehearsal({...api,makeHands(o){
    const hands=api.makeHands(o);
    return {...hands,rest(wish,...args){
      const value=hands.rest(wish,...args),k=o.game.body.state.steps+1;
      if(k>swap&&k<=contact){
        const {pos,aim,turn,gripLost}=wish.hands.right;
        assert(!gripLost);
        light.push([k,pos.slice(),aim.slice(),turn.slice()]);
        if(k>=release){
          assert(o.game.body.state.holding<0);
          const {left,right}=wish.hands;
          sensors.set(k,{turn:left.turn.slice(),ray:turn.slice(),
            offset:pos.map((v,i)=>v-right.grip[i]),curl:structuredClone(wish.curl)});
        }
      }
      return value;
    }};
  },makeWay(o){
    const way=api.makeWay(o);
    return {...way,frame(arg){
      way.frame(arg);
      if(changed&&arg.b.steps===swap){
        const {cur}=way.state();
        eq([cur.code,cur.d,cur.held,XR.hands.light],['H17',0,false,'right']);
        readOptions('?xrlight=left');switches.push(arg.b.steps);
      }
    },step(b,h,flags){
      const used=way.step(b,h,flags),k=b.steps+1;
      if(k>swap&&k<=contact){
        eq(XR.hands.light,changed?'left':'right');
        assert(h&&!h.left.gripLost&&h.right);
        trail.push({k,head:h.head,working:h.left.grip,lamp:h.right.grip,
          grab:flags.grab,closed:flags.closed,used:!!used});
      }
      return used;
    }};
  }},plan);
  eq([XR.hands.light,switches],[prev,changed?[swap]:[]]);
  eq(trail.map(t=>t.k),Array.from({length:contact-swap},(_,i)=>swap+i+1));
  eq(trail.filter(t=>t.used).map(t=>t.k),[trigger]);
  eq(trail.filter(t=>t.closed).map(t=>t.k),[38425]);
  eq(trail.filter(t=>t.grab).map(t=>t.k),Array.from({length:release-38425},(_,i)=>38425+i));
  eq(v.frames.find(t=>t.k===release).cur.held,false);
  const pulses=v.frames.filter(t=>t.k>swap&&t.cur?.code==='H17'&&t.cur.held);
  const grips=pulses.map(t=>[t.k,Math.round(t.cur.d*1000),t.cur.spent]);
  eq(grips,[[38425,0,false],[38428,50,false],[38431,100,false],[38434,150,false],
    [38437,199,false],[trigger,200,true],[38440,200,true]]);
  for(const t of pulses){
    const row=plan.rows[t.i];
    eq([row[hand].buttons[1],t.cur.need,t.cur.open,t.panel.wide],[1,XR.way.pull,true,2*XR.way.aside]);
    const g=trail.find(s=>s.k===t.k).working;
    assert(Math.hypot(...t.cur.handle.map((x,i)=>x-g[i]))<.002);
  }
  const last=pulses.at(-1).cur.handle;
  assert((last[0]-spot.x)*(changed?1:-1)>0);
  const track=v.steps.slice(trigger-1).map(([x,z,,,pace,phase,hidden,torch,tablet,use],i)=>{
    const k=trigger+i,t=trail.find(s=>s.k===k);
    eq([phase,hidden,torch,tablet,!!use],[k<entry?'free':'entering',k<entry?-1:16,false,false,k===trigger]);
    return {k,x,z,pace,phase,head:t.head,working:t.working,lamp:t.lamp};
  });
  eq(track.length,contact-trigger+1);
  const repairs=v.events.filter(t=>t.type==='fixed').map(t=>[t.job,t.t]);
  eq(repairs,[['J9',314.5],['J2',359.5],['J7',632.75]]);
  eq([...sensors.keys()],track.filter(t=>t.k>=release).map(t=>t.k));
  assert(light.length>=trail.length);
  return {track,trail,pulses,light,sensors,proof:{hand,switches,program:hash(plan.rows),inputs:hash(trail),grips,
    handle:last,body:u.body,rules:u.rules,outcome:u.result,poses:hash(track),repairs,light:hash(light),
    sensors:hash([...sensors])}};
}

export async function grips(run=recorded()){
  const {api}=await engine(),p=schedule('run');
  const left=await replay(api,p,'left'),right=await replay(api,mirrored(p,run),'right');
  eq(left.proof.outcome,right.proof.outcome);
  eq([left.proof.body,left.proof.rules],[right.proof.body,right.proof.rules]);
  eq(left.proof.grips,right.proof.grips);
  eq(left.light,right.light);eq(left.proof.repairs,right.proof.repairs);
  const base=left.track[0],frames=run.v.log.filter(t=>t.night===1&&t.game.steps>=trigger);
  const start=frames[0],last=frames.find(t=>t.phase==='caught');
  eq([start.game.steps,start.light,start.intent.use,start.cur.handle],[trigger,'right',true,left.proof.handle]);
  eq([last.game.steps,last.game.hidden,last.game.phase,last.caught.who],[contact,16,'entering','listener']);
  const {eye,body}=rules.hand,ipd=start.head.eyesApart;
  eq([contact,entry,hz,body,eye,rules.stage.catch.clear],[38461,38446,60,.04,1.62,.11]);
  let mirrorError=0;
  for(const [i,t] of left.trail.entries()){
    const r=right.trail[i];eq([r.head,r.grab,r.closed,r.used],[t.head,t.grab,t.closed,t.used]);
    near(r.head[1],eye);
    if(t.k<=entry)near(t.working[0]+r.working[0],spot.x*2);
    const err=Math.hypot(t.working[1]-r.working[1],t.working[2]-r.working[2]);
    mirrorError=Math.max(mirrorError,err);assert(err<1e-6);
  }
  for(const [i,t] of left.track.entries()){
    eq([t.x,t.z],[right.track[i].x,right.track[i].z]);
    const k=Math.max(0,t.k-entry+1)/(rules.player.hideEnter*hz);
    near(t.x,base.x+(spot.x-base.x)*k);near(t.z,base.z+(spot.y-base.z)*k);
    const shown=left.track[Math.max(0,i-1)];
    near(t.head[0],shown.x);near(t.head[2],shown.z);
  }
  for(const r of frames.filter(r=>r.i<=last.i)){
    const t=left.track[r.game.steps-trigger];
    near(r.game.x,t.x);near(r.game.z,t.z);near(r.head.eyesApart,ipd);
    near(r.head.y,eye);eq([r.controls.head[0],r.controls.head[2]],[0,0]);
    if(t.k>=release){
      const a=left.sensors.get(t.k);
      const s=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),r.rig.yaw*Math.PI/180);
      const origin=new Vector3(...a.offset).applyQuaternion(s).add(new Vector3(...t.lamp));
      near(Math.sin(r.rig.yaw*Math.PI/180),1);
      near(origin.distanceTo(new Vector3(...r.fit.rightAt)),0);
      near(new Vector3(...t.working).distanceTo(new Vector3(...r.hand)),0);
      eq([r.fit.curls.left,r.fit.curls.right],[[0,0],[XR.torch.finger,XR.torch.fist]]);
    }
  }
  const proof={left:left.proof,right:right.proof,mirrorError,eye,ipd,body,trigger,release,entry,contact,
    check:rules.stage.catch.clear,atPull:[base.x,base.z],atCatch:[last.game.x,last.game.z]};
  return {left,right,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof}=await grips(recorded(process.argv[2]??folder));
  console.log('Grips',hash(proof),JSON.stringify(proof));
}
