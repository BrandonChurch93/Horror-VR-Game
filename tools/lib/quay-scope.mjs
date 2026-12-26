// R715. Unit checks of the *pinned module text* for the installed and
// trial step, hide choice and final veil. No night or GPU is involved.
// node tools/lib/quay-scope.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Box2,Vector2,Vector3,Object3D} from 'three';
import {makeBody as gameBody} from '../../src/game/body.js';
import {makeBody as headset} from '../../src/xr/body.js';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,map,nav,world,rules,hz} from './listener-walk.mjs';
import {original,proposal} from './quay-source.mjs';
import {current} from './quay-build.mjs';

const eq=assert.deepStrictEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-10,a+' vs '+b);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
const hides=gameBody({nav,free,sight,map,rules}).hides;
const van=hides[1],piece=van.piece,{hand,player}=rules;
const start={x:van.ex,z:van.ez};
const actor='lamp',first='entering';
const fresh=()=>headset({grid:nav,sight,free,speeds:player,share:hand.crouch/hand.eye});

// Keep the actual before/after ordering, including multiple steps per
// picture. The stub only delivers a desired phase edge; tests below are
// not a claim that each combination is reachable by a live player.
function machine(trial){
  const s=trial?proposal():read('src/xr/index.js','utf8');
  eq(sha(s),trial?current.trial:original);
  const between=(a,b)=>{
    const at=s.indexOf(a),end=s.indexOf(b,at);
    assert(at>=0&&end>at&&at===s.lastIndexOf(a),a);
    return s.slice(at,end);
  };
  const start=between('  const eyeOf = (i)','  function frame(dt)');
  const step=between('      let galleryContact = false;','      if (fed >= 0) { for');
  const black=between('      const black = Math.max(b.dark','      if (lifted)');
  const extra=trial?s.slice(s.indexOf('function vanGap(')):'';
  // Only the exact, allow-listed hashes above may be evaluated.
  return new Function('G','gb','body','XR','wish','live',[
    '"use strict";',extra,'let stoppedAtVan=null, caughtFrom=null;',
    'const test={eyes:[],roofs:[]}, n={steps:0,nightSteps:0,caughtSteps:0,titleSteps:0},',
    'hands={rest(){}},source={},handFloor=()=>null,galleryExit=()=>false;',start,step,
    'return {step1,spotNow,stopped:()=>stoppedAtVan,black:(pose,r,cut=0,w={black:0})=>{',
    'const b=body.state,ph=G.phase;',black,'return black;}};'
  ].join('\n'));
}

function setUp(make,opts={}){
  const {x,z}=opts.where??start;
  const gb={hides,state:{x,z,phase:'free',hidden:-1}},body=fresh();
  const wish={turn:0,snaps:0,crouch:!!opts.stick};
  body.setHead(0,hand.eye,0,0,0);body.place(x,z,0);
  if(opts.seat)body.seat(opts.seat);
  body.setHead(0,opts.height??hand.crouch,0,0,0);
  for(let i=0;i<=Math.ceil(XR.crouch.time*hz);i++)body.after(gb.state,wish.crouch);
  let next;
  const G={phase:'night',caught:()=>G.phase==='caught'?{who:next.who}:null,step(){
    G.phase=next.phase;gb.state.phase=next.b;gb.state.hidden=next.i;
  }};
  const m=make(G,gb,body,XR,wish,rules);
  const go=(phase='caught',b=first,who=actor,i=1)=>{
    next={phase,b,who,i};m.step1();
    return structuredClone({spot:m.spotNow(),stopped:m.stopped()?.id??null,state:body.state});
  };
  return {go,body,m,wish};
}

function limits(trial){
  const {go,body,m}=setUp(trial);
  eq(go().stopped,'van');eq(body.state.hideEye,null);
  const box=new Box2(new Vector2(piece.x0,piece.y0),new Vector2(piece.x1,piece.y1));
  const edge=XR.hide.clear,outer=XR.dark.wallFrom;
  eq([edge,XR.dark.wallTo,van.roof,van.eye],[.07,.07,.5,.3]);
  let probes=0,dark=0,partial=0,open=0;
  // One eye approaches the floor, each side and a corner of the box.
  // Invert a Three rig independently. Supply the nearer lens in either
  // order. Sweeps deliberately include heights under, in and over the van.
  const away=new Vector3(start.x,hand.crouch,start.z);
  const view=p=>({transform:{position:p}});
  for(const yaw of [0,.79,-Math.PI/2,Math.PI]){
    const rig={x:start.x-.071,z:start.z+.024,y:-.39,yaw};
    const frame=new Object3D();frame.position.set(rig.x,rig.y,rig.z);frame.rotation.y=yaw;
    const lens=p=>view(frame.worldToLocal(p.clone())),far=lens(away);
    for(const gap of [-.1,0,.049,.069,.07,.071,.11,.159,.16,.161,.45]){
      const eyes=[new Vector3(start.x,gap,start.z)];
      for(const h of [.3,.5,1,2.4])eyes.push(
        new Vector3(start.x,h,piece.y1+gap),new Vector3(start.x,h,piece.y0-gap),
        new Vector3(piece.x0-gap,h,5),new Vector3(piece.x1+gap,h,5),
        new Vector3(piece.x0-gap/Math.SQRT2,h,piece.y1+gap/Math.SQRT2));
      for(const p of eyes){
        const clearance=Math.min(p.y,box.distanceToPoint(new Vector2(p.x,p.z)));
        const need=Math.min(1,Math.max(0,(outer-clearance)/(outer-edge)));
        const one=lens(p);
        for(const views of [[one,far],[far,one]]){
          const pose={views},before=hash([pose,rig,body.state]);
          const value=m.black(pose,rig);near(value,need);
          if(clearance<edge-1e-9)eq(value,1);
          near(m.black(pose,rig,.6),Math.max(.6,need));eq(m.black(pose,rig,0,{black:1}),1);
          eq(hash([pose,rig,body.state]),before);probes++;
          if(need<1e-9)open++;else if(need>1-1e-9)dark++;else partial++;
        }
      }
    }
    eq([m.black(null,rig),m.black({views:[]},rig)],[1,1]);
  }
  assert(open>0&&partial>0&&dark>0);
  eq(go('title').stopped,null);eq(m.black(null,body.rig(0)),0);
  return {probes,dark,partial,open};
}

export function scope(){
  const old=machine(false),next=machine(true);
  eq([hides.length,van.code,piece.id],[23,'H2','van']);
  let same=0,chosen=0,later=0;
  for(const h of hides)for(const who of ['statue','lamp','listener'])for(const phase of ['night','caught','dawn']){
    const a=setUp(old),b=setUp(next);
    const before=a.go(phase,first,who,h.i),after=b.go(phase,first,who,h.i);
    if(h.i===1&&who==='lamp'&&phase==='caught'){
      eq([before.state.hideEye,after.spot,after.stopped,after.state.hideEye,after.state.lift],
        [van.eye,null,'van',null,0]);chosen++;
    }else{eq(after,before);same++;}
    if(phase!=='night')continue;
    // Entry already took the lift. Keep it even if the simulated body
    // would still be outside on the following tick.
    for(const state of ['entering','hidden','exiting']){
      const x=setUp(old),y=setUp(next);
      eq(y.go('night',state,who,h.i),x.go('night',state,who,h.i));
      eq(y.go('caught',state,who,h.i),x.go('caught',state,who,h.i));later++;
    }
  }
  eq(chosen,1);
  for(const z of [piece.y1-1,piece.y1,piece.y1+.069]){
    const where={x:start.x,z};
    eq(setUp(next,{where}).go(),setUp(old,{where}).go());
  }
  const floor=[];
  for(const make of [old,next]){
    const rows=[];
    for(const h of [.069,.3,.431]){
      const a=setUp(make);a.go('night');
      a.body.setHead(0,h-a.body.state.lift,0,0,0);
      const {state}=a.go();near(state.eye,h);eq(state.hideEye,.3);
      eq(state.dark,h===.3?0:1);rows.push([h,state.dark]);
    }
    floor.push(rows);
  }
  eq(floor[0],floor[1]);
  const heights=[];
  for(const opts of [{height:hand.eye},{height:hand.crouch},{height:1.23,seat:.39},{height:hand.eye,stick:true}]){
    const {body,go,wish}=setUp(next,opts);
    const height=body.state.eye,rigY=body.rig(1).y;
    go();near(body.state.eye,height);
    for(let i=0;i<=85;i++){
      const d=i/1000;
      // Dip rather than adding to the headset's standing high-water mark.
      body.setHead(d,opts.height-d,0,-d,d/2);wish.turn=i===3?.5:0;
      const {state,stopped}=go();
      eq([stopped,state.hideEye,state.lift],['van',null,0]);
      near(body.rig(.5).y,rigY);near(state.eye,height-d);
      near(state.look,state.yaw-d);near(state.head.pitch,d/2);
      if(i>3)assert(state.turned<0);
    }
    eq(go('title').stopped,null);eq(go('night','free',null,-1).stopped,null);
    eq(go('night').state.hideEye,van.eye);heights.push(+height.toFixed(6));
  }
  return {same,chosen,later,heights,normalFloorAndRoof:floor[0],guard:limits(next)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const v=scope();console.log('Scope',hash(v),JSON.stringify(v));
}
