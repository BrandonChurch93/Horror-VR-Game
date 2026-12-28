// R813 · Do not treat the last simulated contact sample as a glove.
// node --max-old-space-size=3900 tools/firstbell-run.mjs [left|right] [low|reach] [fresh escape chained nine14]
// This is an elapsed-time input test, not a GL capture or a headset clock.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Quaternion,Scene,Vector3} from 'three';
import {Clock} from '../src/core/time.js';
import {XR} from '../src/xr/numbers.js';
import {base,setup,free,museum} from './lib/crosshand-game.mjs';
import {hash,nav,map,hz,per} from './lib/listener-walk.mjs';
import {grip} from './lib/crosshand-live.mjs';
import {fixtures,play,series} from './pendulum-run.mjs';
import {units,unit,other} from './pendulum-tape.mjs';
import {verify} from './pendulum-check.mjs';

export {fixtures};
const eq=assert.deepStrictEqual,V=(...p)=>new Vector3(...p);
const sides=['left','right'],copy=structuredClone;
export const routes=['escape','chained','nine14'],modes=['low','reach'];
export const checks=['report','press','f1','f2','f18','f22'];
export const delta=(a,b)=>V(...a).distanceTo(V(...b)),round=x=>+x.toFixed(6);
const seed=426,rate=72,frames=24,interval=units/rate;
const count=frames*hz/rate,gate=15;
eq([hz,per,units,unit,interval,count,XR.dark.cut],[60,gate,720,12,10,20,.3]);
const neutral={
  left:'5705b1c1c886c9335a7c75e4f89f22a556023b24d5b8ebcb0e8d4bd8566164d7',
  right:'d7a35f01aaffb410368afea62dd09497fa66cf77926f256a341cbea1d626fa44'
};
// These came from unaltered R812 replays. 'prefix' excludes only the
// clock totals and the new night. It still covers the report, all
// movements, rule calls, effects, inputs, transitions and dawn/catch.
const references={
  left:{
    escape:['51074941251ffe261f341d1ef5063091eccb51bd90bc531956f6d0e0bb083c37','177f7b296866d196283eb151350b254ae6791511ae532594d84427a36d9da940'],
    chained:['45e9c5355bd178abaf066ba4fbfb1f8a22bc9241037dded6b179debd78d0d4f3','b1464eab0ced1f2af49fe05184d572a718a8b780525396a31edc594eb0b96e14'],
    nine14:['9c717fe115fa5f6a073b8b69e33a1a9665ea1c25f4d7020c0c0cd67c98775b55','0d387aa4e3b0ceec9015848987412a191408d684b6e0149fce5a60124a62124d']
  },
  right:{
    escape:['249ada49f911a6a05c93f0a78772b0c2703d20446c21ad1e1b799a182f8c7ee2','de06eed41f704fd45859795f4167573ac363d08dfc8c4a425a0e2afcef13cd8d'],
    chained:['8a049a5f54c0b2358f9761d73d68a982bb51a0b65d92e95bd1ffb3780225c6d3','3f893b683959e8d05534ae2a9f8d2aed4de156e065c5d45484cd474dc8b9ebba'],
    nine14:['47139473979050296552a033e1a24b6a136852a069b3f5c61af06551dddbb19e','eed37c94c8cfdda5d5c72e98a16f1c34ac240a6ff4f46c0dd481667bc5479459']
  }
};
function prefix({clocks,draws,clock,next,state,again,...before}){return hash(before);}
export async function reference(f,key,hand){
  const r=await verify(f,series(key,hand));
  eq([r.stamp,prefix(r.proof)],references[hand][key]);
  return r.proof;
}

// Low: the original raw poses (the right-working recording deliberately
// swaps sides), original physical left trigger, then release. Reach:
// lift the actual controls over the last title second, one on each side.
// Move both on every redraw including the first, release the physical
// right trigger. Derive ray origins from the Touch Plus grip offsets.
function poseAt(rest,hand,f,mode){
  const p=copy(rest);
  if(mode==='reach'){
    const t=Math.max(0,f)/frames,u=Math.min(1,(rate+f)/rate);
    for(const side of sides){
      const sign=side==='left'?-1:1,h=p[side];
      const target=side===hand?[sign*(.21-.105*t),1.398+.135*t,-.385-.085*t]:
        [sign*(.175+.077*t),1.47-.118*t,-.351-.057*t];
      const g=grip(h,side);
      h.pos=h.pos.map((v,j)=>Math.fround(v+(target[j]-g[j])*u));
      if(f>=0)assert(delta(grip(h,side),target)<1e-6);
    }
  }
  if(f===0)p[mode==='low'?'left':'right'].buttons[0]=1;
  return p;
}
export function plan(key,hand,mode){
  assert([...routes,'fresh'].includes(key)&&sides.includes(hand)&&modes.includes(mode));
  const p=series(key==='fresh'?'escape':key,hand),k=key==='nine14'?30931:43186;
  const rest=copy(p.draws.find(q=>q.at===k).pose);
  for(const h of sides){rest[h].axes.fill(0);rest[h].buttons.fill(0);}
  eq(hash(rest),neutral[hand]);eq([p.query.xrlight,p.seed],[other(hand),seed-1]);
  const pkt=(f,offset,ticks,mark)=>({pose:poseAt(rest,hand,f,mode),dt:ticks/units,loss:false,offset,mark});
  const tape=mode==='low'?[pkt(-36,-360,360),pkt(-1,0,360,'report')]:
    Array.from({length:rate},(_,i)=>pkt(i-rate,(i+1-rate)*interval,interval,i===rate-1?'report':undefined));
  // There is a draw on the trigger edge with no elapsed time, as in
  // R812. Every subsequent frame is presented at 72 Hz, not forced.
  tape.push(pkt(0,0,0,'press'));
  for(let f=1;f<=frames;f++)tape.push(pkt(f,f*interval,interval,'f'+f));
  const stamp=hash(tape);
  return {p,key,hand,mode,rest,tape,stamp,count};
}

// Cold start: no preceding session, no prior report or start button,
// no simulated Night 1. Let the real title reach its trigger threshold.
async function fresh({stock:{pool,lib,device}},run,inline){
  const {room,props}=pool,{p,tape,rest}=run,query={...p.query,seed};
  const scene=new Scene(),camera=new PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,sample,cameras}=device(camera);
  scene.add(camera,room.group,props.group,props.copies);
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:()=>null,setItem:()=>assert.fail('settings changed')}}});
  let game,vr,ctrl,torch,row;
  try{
    // The fixture uses a plain object for style. For the paired control
    // alone, read the inline opacity on the page's black div. Don't
    // supply a fallback value or change the game's veil calculation.
    const matches=[];
    if(inline){
      const make=document.createElement;
      document.createElement=(...args)=>{
        const e=make(...args);let text='';
        Object.defineProperty(e.style,'cssText',{get:()=>text,set(s){
          text=s;
          if(args[0]!=='div'||!s.includes('background:#000;'))return;
          const v=/(?:^|;)opacity:([^;]+)(?:;|$)/.exec(s);
          if(v){this.opacity=v[1];matches.push(s);}
        }});
        return e;
      };
    }
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state,screens=[];
    game.onScreen(ph=>screens.push([ph,b.steps]));
    const observed=Object.create(game,{step:{value(){
      const was=game.phase;game.step();
      if(was==='night')run.step({game,b,vr,ctrl,use:vr.source.last.use,row});
    }}});
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch=copy(v.torch);}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    for(const q of [{pose:rest,dt:1/units},...tape]){
      if(q.mark==='press')eq([game.session,game.phase,b.steps],[null,'title',0]);
      const was=clock.step;
      sample(row=q.pose);assert(vr.frame(q.dt));
      if(!q.mark)continue;
      run.frame({p,k:b.steps,phase:game.phase,scene,cameras,game,b,row,vr,state:ctrl.state(),torch,
        pool,n:clock.step-was,alpha:clock.alpha,mark:q.mark,offset:q.offset});
    }
    eq([screens,game.nights.length,b.steps,clock.step],[[['title',0],['night',0]],0,count,hz+count]);
    if(inline)eq(matches,['position:absolute;inset:0;background:#000;opacity:0']);
    const state=hash(game.session.state());assert(await ctrl.leave());
    eq([game.source.name,vr.session.presenting,hash(game.session.state())],['keyboard and mouse',false,state]);
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}

function contact(s){
  const list=Object.entries(s.fix.pieces);eq(list.length,12);
  return list.filter(([,v])=>v.use||v.pressed!==-1||v.parts.some(t=>t.held||t.L?.held||t.R?.held))
    .map(([code,v])=>[code,v.pressed,v.use]);
}
function sampleStep({game,b,vr,ctrl,use,row}){
  const s=ctrl.state(),a=vr.input.wish.hands.left;
  const at=V(...vr.hands.tip()).applyQuaternion(new Quaternion(...a.turn)).add(V(...a.grip));
  const {rx,ry,rz,yaw}=vr.body.state;
  const expected=at.applyAxisAngle(V(0,1,0),yaw).add(V(rx,ry,rz)).toArray();
  assert(delta(expected,s.fix.hand.tip)<1e-7);
  eq([a.gripLost,contact(s),use,b.holding,b.hidden,b.phase,game.session.state().faults],
    [false,[],false,-1,-1,'free',[]]);
  return {k:b.steps,input:hash(row),tip:s.fix.hand.tip,request:hash(vr.source.last),body:[
    b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,use]};
}
function frame(c){
  const {k,phase,scene,game,vr,state:s,row,b,p,torch,n,alpha,mark,offset}=c;
  const title=phase==='title',hand=p.hand,dark=scene.getObjectByName('xr dark'),m=dark.material;
  const left=vr.input.wish.hands.left,right=vr.input.wish.hands.right;
  const rig=vr.session.rig.matrixWorld,world=v=>V(...v).applyMatrix4(rig).toArray();
  const at=V(...vr.hands.tip()).applyQuaternion(new Quaternion(...left.turn)).add(V(...left.grip));
  const target=world(at.toArray()),draw=vr.hands.drawnAt(),shown=s.hands;
  const stored=s.fix.hand?.tip??null;
  eq([s.hold,s.views,s.presenting,s.source,s.settings.light,title],[0,2,true,'VR sticks and hands',other(hand),mark==='report']);
  eq([left.gripLost,right.gripLost,shown.gloves,draw.drawn,shown.leftShown,shown.rightShown],
    [false,false,'on','gloves',true,true]);
  eq([left.grip,right.grip],[grip(row[hand],hand),grip(row[other(hand)],other(hand))]);
  eq([vr.hands.shapes.left.scale.x,vr.hands.shapes.right.scale.x],Array(2).fill(hand==='left'?1:-1));
  eq([s.veil.edge,m.depthTest,m.depthWrite,m.transparent,m.opacity,dark.visible],
    [0,false,false,true,s.veil.dark,s.veil.dark>.001]);
  assert(delta(world(left.grip),shown.left)<1e-7);
  assert(delta(world(right.pos),shown.rightAt)<1e-7&&delta(shown.rightAt,torch.pos)<1e-7);
  assert(delta(world(right.pos.map((v,i)=>v+10*right.aim[i])),torch.aim)<1e-7);
  if(!title){
    const steps=Math.floor((1+offset)/unit),part=(1+offset)%unit;
    eq([game.session.seed,k,phase,s.hide.on,b.holding,b.hidden,s.hands.tabletShown,s.game.focus,
      s.wish.use,s.wish.grab,contact(s),game.session.state().faults,b.x,b.z],
      [seed,steps,'night',false,-1,-1,false,null,false,false,[],[],map.start.x,map.start.y]);
    assert(Math.abs(alpha*unit-part)<1e-7);
    assert(Math.abs(m.opacity-Math.max(0,1-offset/units/XR.dark.cut))<1e-7);
  }
  return {mark,k,n,offset,alpha:round(alpha),phase,asked:s.asked,raw:hash(row),stored,
    stale:s.intent?hash(s.intent):null,contact:contact(s),fix:[s.fix.hand,s.fix.right,s.fix.head],
    input:hash([left,right]),shown:{end:draw.end,work:shown.left,light:shown.rightAt,torch:shown.torch,
      beam:torch,seat:draw.torchInHand,mirror:vr.hands.shapes.left.scale.x,curls:shown.curls},
    target,shade:[round(m.opacity),dark.visible,round(s.veil.cut)],state:title?null:hash(game.session.state()),
    report:title?game.screens.text().last:null,eyes:hash(c.cameras.map(eye=>eye.matrixWorld.toArray()))};
}
export async function observe(f,key,hand,mode,visit,inline=false){
  const run=plan(key,hand,mode),steps=[],rows=[];
  run.step=c=>steps.push(sampleStep(c));
  run.frame=c=>{
    const r=copy(frame(c));
    if(c.phase==='night')eq([r.k,r.n],[steps.length,steps.length-(rows.at(-1)?.phase==='night'?rows.at(-1).k:0)]);
    rows.push(r);visit?.(c,r);
  };
  let proof=null,last=null;
  if(key==='fresh')await fresh(f,run,inline);
  else{
    assert(!inline);
    ({proof}=await play(f,run.p,false,({phase,age,state:s,k})=>{
      if(age!==0||!['caught','dawn'].includes(phase))return;
      eq(last,null);
      last=copy({k,asked:s.asked,fix:[s.fix.hand,s.fix.right,s.fix.head],stale:hash(s.intent)});
    },run));
    assert(last);
    eq(prefix(proof),references[hand][key][1]);
    eq(proof.next,hash(steps.map(s=>s.body)));
    eq(proof.report.line,rows[0].report);
  }
  eq(hash(run.tape),run.stamp);
  eq(rows.map(r=>r.mark),['report','press',...Array.from({length:frames},(_,i)=>'f'+(i+1))]);
  eq(steps.map(s=>s.k),Array.from({length:count},(_,i)=>i+1));
  const record={key,hand,mode,signal:run.stamp,start:hash(rows),steps:hash(steps),
    path:hash(steps.slice(0,gate).map(s=>s.body)),state:rows.find(r=>r.mark==='f18').state,
    proof:proof?hash(proof):null};
  return {rows,steps,last,record,stamp:hash(record)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand='left',mode='low',...keys]=process.argv.slice(2),f=await fixtures();
  for(const key of keys.length?keys:['fresh',...routes]){
    const r=await observe(f,key,hand,mode);
    console.log('Run',key,hand,mode,r.stamp,JSON.stringify(r.record));
    for(const q of r.rows.filter(a=>checks.includes(a.mark))){
      console.log(q.mark,JSON.stringify([q.k,q.n,q.asked,q.shade,q.stored,q.shown.end,q.target,
        q.shown.curls,q.shown.beam.on,q.contact,q.stored?round(delta(q.stored,q.target)):null]));
    }
  }
}
