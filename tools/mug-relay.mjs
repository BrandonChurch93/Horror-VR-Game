// R806. One headset visit: office shelf -> sprint -> ending -> title
// Settings -> fresh night -> same shelf. Only controller packets are
// supplied. Two eye transforms, not a browser, GPU or headset recording.
// node --max-old-space-size=3900 tools/mug-relay.mjs left|right keep|cast|short [case ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {Scene,PerspectiveCamera,Vector3} from 'three';
import {metaQuestTouchPlus as kit} from 'iwer/lib/device/configs/controller/meta.js';
import {Clock} from '../src/core/time.js';
import {XR} from '../src/xr/numbers.js';
import {setup,base,museum,free} from './lib/crosshand-game.mjs';
import {grip} from './lib/crosshand-live.mjs';
import {map,nav,rules,hz,per,hash,sha} from './lib/listener-walk.mjs';
import {lab,bodyRow,ruleRow} from './lib/matins-room.mjs';
import {plan,seed,dawn} from './lib/clink-input.mjs';
import {flight} from './lib/clink-flight.mjs';
import {hearing} from './lib/clink-hearing.mjs';
import {swap} from './lib/tins-route.mjs';
import {endAge} from './lib/daybreak-live.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180,round=x=>+x.toFixed(6);
const sides=['left','right'],other=h=>h==='left'?'right':'left';
const endings={keep:41896,short:42376,cast:dawn};
const cases={plain:[false,false],press:[true,false],change:[false,true],both:[true,true]};
eq([seed,dawn,hz,per,XR.words.startAfter,XR.turn.smooth,map.noise[30].code],[19,43186,60,15,1,90,'N31']);
for(const [file,seal] of Object.entries({
  'input':'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3',
  'hands':'eebb279e08b76e55a4d8641b42d78a40c99d0a3080c03bf2f950963e4e48ea81',
  'index':'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569',
  'settings':'177dcc50221a259e5628d7ab0e05bc7e4be927bca2bd7ebd25bd4ae848b80d95'
}))eq(sha(readFileSync('src/xr/'+file+'.js')),seal,file);

function pose(row,h,grip){
  const off=kit.layout[h].gripOffsetMatrix.slice(12,15);
  row[h].pos=grip.map((v,i)=>v-off[i]);row[h].rot=[0,0,0,1];
}
// Walk from spawn, not from a test stand. R802's route without the
// initial out-and-back. Both hands end within reach; try the light
// grip alone before a fresh squeeze of the other one.
function shelf(packet,work){
  const {x,y:z}=map.start,m=map.noise[30],door=map.doors.find(d=>d.a==='office'&&d.b==='sculpture');
  const yaw=Math.atan2(x-m.x,z-m.y),start=Math.atan2(x-door.x,z-door.y);
  const turn=(yaw-start+3*Math.PI)%(2*Math.PI)-Math.PI;
  const n=Math.ceil(Math.abs(turn)*hz/(rad*XR.turn.smooth));
  for(let i=0;i<n;i++)packet('turn').right.axes[2]=-turn*hz/(n*rad*XR.turn.smooth);
  const gaze=label=>{
    const r=packet(label);r.head.splice(3,4,Math.sin(-14*rad),0,0,Math.cos(-14*rad));return r;
  };
  const steps=119,c=Math.cos(yaw),s=Math.sin(yaw),d=steps*rules.player.sneak/hz;
  for(let i=0;i<steps;i++)gaze('sneak').left.axes[3]=-.5;
  const dx=m.x-.19-x+s*d,dz=m.y-.19-z+c*d;
  for(const label of ['offer','light','open','take',...Array(8).fill('hold'),'let',...Array(hz).fill('fall')]){
    const r=gaze(label);
    for(const h of sides)pose(r,h,[c*dx-s*dz+(h==='left'?-.04:.04),1.19,s*dx+c*dz]);
    if(label==='light')r[other(work)].buttons[1]=1;
    if(label==='take'||label==='hold')r[work].buttons[1]=1;
  }
}

// Factorial comparison: two Y/B presses with the tablet down versus
// neither, crossed with choosing the SAME flashlight side versus the
// other one. Never edit a replay after observing the game's response.
export function tape(hand,key,name){
  assert(sides.includes(hand)&&Object.hasOwn(endings,key)&&Object.hasOwn(cases,name));
  const [press,change]=cases[name],work=change?other(hand):hand;
  const p=plan(hand,key),m=p.marks,stop=endings[key],finish=stop===dawn?'dawn':'caught';
  eq([m.grab,m.lift,m.go,m.brake,m.release],[40972,41002,41760,41775,41805]);
  eq(hash(p.rows),p.commands);
  let k=0;
  const cut=p.rows.findIndex((r,i)=>i>=2&&(k+=r.n)>=stop);eq(k,stop);
  const original=p.rows.slice(0,cut+1),rows=hand==='left'?structuredClone(original):original.map(swap);
  const edges=[m.grab+1,m.go+1];
  k=0;
  for(const row of rows.slice(2)){
    k+=row.n;
    if((k>m.grab&&k<=m.lift)||(k>m.go&&k<=m.release+1)){
      eq([row.n,row[hand].buttons[5]],[1,0]);
      row[hand].buttons[5]=+press;
    }
  }
  eq(k,stop);
  const post=[],next=[],last=rows.at(-1),keep=key==='keep';
  eq(last[hand].buttons[1],+keep);
  function packet(list,label,n=1){
    const r=structuredClone(last);r.n=n;
    for(const h of sides){r[h].buttons.fill(0);r[h].axes.fill(0);}
    list.push({label,row:r});return r;
  }
  // Keep the original grip closed through the catch if N31 was still
  // in it. Stop both sticks. Neither the ending nor the ready report
  // gets a trigger. The controller poses are fixed across the choice.
  const title=(label,n)=>{
    const r=packet(post,label,n);if(keep)r[hand].buttons[1]=1;return r;
  };
  for(let i=1;i<=endAge[finish];i++)title(i===endAge[finish]?'report':'end');
  title('ready',hz);
  title('board')[hand].buttons[5]=1;
  title('center');
  for(let i=1;i<=5;i++){
    title('row'+i).left.axes[3]=1;title('center'+i);
  }
  title('select').left.axes[2]=other(work)==='left'?1:-1;
  title('bind');
  title('close')[work].buttons[5]=1;
  packet(post,'release');
  const neutral=(label,n)=>{
    const r=packet(next,label,n);r.head.splice(3,4,0,0,0,1);return r;
  };
  neutral('start',0)[work].buttons[0]=1;
  shelf(neutral,work);
  return {...p,rows,post,next,hand,work,name,press,change,stop,finish,edges:press?edges:[],
    controls:hash([rows,post,next])};
}

function mapped(vr){
  const pads=vr.input.wish.pads,inputs=Array.from(vr.session.session.inputSources);
  return sides.map(h=>inputs.find(x=>x.gamepad===pads[h])?.handedness);
}
function object(game,api){
  const item=game.body.makers[30],held=game.things.hand(),m=api.copyAt('N31'),pieces=api.copyAt('N31/broken');
  return [game.body.state.holding,held?.carries??null,!!item.broken,m.shown,pieces.shown,
    m.shown?m.at.map(round):null];
}
// Characterise the unmodified game's title, not the desired behaviour.
// The last body is frozen. The display is not: Settings writes after
// hands.frame, so the physical pads change on bind, not on select.
function titleObject(ctx,keep,original){
  const {game,api,state:s,hand,row,label}=ctx;
  const obj=object(game,api),tip=s.hands.heldAt;
  eq([s.wish.grab,row[hand].buttons[1]],[keep&&original===hand&&label!=='release',+s.wish.grab]);
  if(!keep){
    eq(obj,[-1,null,true,false,true,null]);eq(tip,null);return;
  }
  eq(obj.slice(0,5),[30,'N31',false,true,false]);
  // The two Touch Plus grips are not centred on their rays. Rebuild
  // the physical grip independently for the controller actually read.
  const rig=ctx.scene.getObjectByName('xr rig');
  const point=new Vector3(...grip(row[hand],hand)).applyMatrix4(rig.matrixWorld);
  assert(point.distanceTo(new Vector3(...tip))<1e-6,label+' grip');
  point.y-=game.body.makers[30].tall;
  assert(point.distanceTo(new Vector3(...obj[5]))<1e-6,label+' mug foot');
  eq(tip.map(round),s.hands.left.map(round));
}
// The older route fixture only needs rectangles and text. The Settings
// board also sends triangle paths to its canvas. Accept those calls in
// this visit's disposable document; don't simulate any graphics output.
function boardPaths(doc){
  const create=doc.createElement,noop=()=>{};
  doc.createElement=tag=>{
    const el=create(tag);
    if(tag==='canvas'){
      const get=el.getContext;
      el.getContext=kind=>Object.assign(get(kind),{
        beginPath:noop,moveTo:noop,lineTo:noop,closePath:noop,fill:noop
      });
    }
    return el;
  };
}
export async function replay({lib,device,pool},p,inspect=()=>{}){
  const {hand,work,key,marks:m,stop,finish}=p;
  const scene=new Scene(),camera=new PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,sample,cameras}=device(camera),{room,props,api}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const query={mode:'live',tier:'quest',xrlight:other(hand),seed};
  const writes=[],store=new Map();
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(query)},
    window:{__headset:true,localStorage:{getItem:k=>store.get(k)??null,
      setItem(k,v){eq(k,XR.settings.key);writes.push(JSON.parse(v));store.set(k,v);}}}});
  let game,vr,ctrl,serial=0,total=0,torch;
  const a=flight(p),h=hearing(p);
  const screens=[],starts=[],steps=[],beats=[],events=[],calls=[],edges=[],carry=[],title=[],second=[],after=[],drops=[];
  const debug=process.env.RELAY_TRACE==='1';
  try{
    boardPaths(document);
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state;
    const seen=Object.create(game,{step:{value(){
      const phase=game.phase;game.step();
      if(phase==='night'&&serial===1)steps.push(bodyRow(b,vr.source.last.use));
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night'){serial++;starts.push([game.session.seed,b.steps,b.x,b.z]);}
    });
    game.onSounds((sounds,told,s)=>{
      (serial===1?beats:second).push(ruleRow(b,s.night,told,sounds));
      if(serial===1)for(const e of told)if(e.type!=='aware')events.push([b.steps,e.type,e.job??e.hide??e.who??null]);
    });
    vr=lib.installXR({game:seen,renderer:d,scene,camera,clock,tier:()=>query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    async function frame(row,label,elapsed=0){
      const {n}=row;assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const state=await ready;
      total+=n;
      const phase=game.phase,k=b.steps;
      eq([state.step,state.counts.steps,state.phase,state.source,state.presenting,state.views],
        [total,total,phase,'VR sticks and hands',true,2]);
      const ctx={k,phase,row,elapsed,state,game,scene,cameras,api,torch,rig:game.creatures.rigs[2],
        hand:mapped(vr)[0],label,serial};
      if(label!=='route'||k>=m.offer)inspect(ctx);
      return ctx;
    }
    for(const [i,row] of p.rows.entries()){
      const ctx=await frame(row,'route'),{state:s,k,phase}=ctx,w=s.way;
      eq([ctx.hand,s.settings.light,s.settings.open,s.settings.writes],[hand,other(hand),false,0]);
      if(w.pulses!==calls.length){eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);}
      if(i===p.rows.length-1)eq([k,phase],[stop,finish]);
      else if(i>=2)eq(phase,'night');
      if(k<m.offer)continue;
      a.watch(ctx);h.watch(ctx);
      if(vr.input.wish.settings)edges.push(k);
      if(k<=m.release){
        const full=k>=m.grab&&(k<m.release||key==='keep');
        eq([row[hand].buttons[1],s.wish.grab,b.holding,b.tablet],[+full,full,full?30:-1,false]);
        if(full){
          // The moving rig is redrawn after body.step. Use the hand in
          // that same picture, not the previous rig's physics sample.
          const tip=s.hands.heldAt,foot=api.copyAt('N31').at;
          assert(Math.hypot(...tip.map((v,j)=>v-s.hands.left[j]))<1e-6,'glove '+k);
          assert(Math.hypot(...tip.map((v,j)=>v-foot[j]-(j===1?.3:0)))<1e-6,'mugs '+k);
          if([m.grab,m.lift,m.swing,m.release-1].includes(k))
            assert(Math.hypot(...tip.map((v,j)=>v-b.hand[j]))<1e-6,'stationary '+k);
        }
        carry.push([k,object(game,api),s.hands.heldAt,b.pace]);
      }
    }
    eq(edges,p.edges);
    eq([steps.length,beats.length,game.nights.length],[stop,Math.ceil(stop/per),1]);
    eq(events.filter(e=>e[1]==='fixed'),[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']]);
    for(const step of steps.slice(m.go,m.brake))eq(step[3],'run');
    const air=a.finish(),heard=h.finish(air,beats,{stop,events,calls});
    eq([air.release,air.floor?.[0],heard.impact?.k,heard.contact?.k],
      [key==='keep'?undefined:m.release,key==='keep'?undefined:41860,key==='keep'?undefined:41865,
       key==='cast'?undefined:stop-1]);
    if(key!=='keep')assert(air.door.clear);
    const report=game.nights[0],first=game.session;
    eq([report.seed,report.jobsFixed,report.win,report.caughtBy,calls.length],
      [seed,3,key==='cast',key==='cast'?null:'listener',key==='keep'?6:7]);
    const run=hash([steps,beats,events,calls,carry,air,heard,report]);
    let open=false,sel=0,active=hand,age=0;
    // Preserve a full trace if a check of the board or shelf fails.
    const checks=[];
    function check(actual,expected,where){
      if(debug)checks.push([structuredClone(actual),structuredClone(expected),where]);
      else eq(actual,expected,where);
    }
    for(const {label,row} of p.post){
      age+=row.n;
      const ctx=await frame(row,label,age),s=ctx.state,t=s.settings;
      assert(first===game.session);eq([serial,b.steps,ctx.phase],[1,stop,label==='end'?finish:'title']);
      check(mapped(vr),[active,other(active)],label+' pads');
      if(label==='board')open=true;
      if(label.startsWith('row'))sel++;
      if(label==='select')active=work;
      if(label==='close')open=false;
      check([t.open,t.shown,t.light,t.changes,t.writes],[open,open,other(active),+(active!==hand),+(active!==hand)],label);
      if(open)check(t.sel,sel,label);
      if(open&&sel===5)check([t.row?.key,t.row?.value],['light','the '+other(active)+' hand'],label);
      if(label==='end')continue;
      eq(game.screens.text().last,report.line);
      titleObject(ctx,key==='keep',hand);
      const q=[label,ctx.hand,t.light,s.wish.grab,t.open,t.sel,object(game,api),s.hands.heldAt?.map(round)??null];
      if(debug&&!label.startsWith('center'))console.log('Title',JSON.stringify(q));
      title.push(q);
    }
    check(writes,p.change?[{light:hand}]:[],'storage');
    let fall;
    for(const [i,{label,row}] of p.next.entries()){
      const ctx=await frame(row,label),s=ctx.state,k=b.steps;
      eq([serial,ctx.phase,k,game.session.seed,s.settings.open,s.settings.light,b.hidden,b.tablet],
        [2,'night',i,seed+1,false,other(work),-1,false]);
      assert(first!==game.session);eq(mapped(vr),[work,other(work)]);
      const obj=object(game,api),q=[label,k,s.wish.grab,!!s.intent?.grab,!!s.intent?.throw,b.offer,s.hands.canTake,obj];
      if(debug&&(!['turn','hold','sneak','fall'].includes(label)||obj[2]&&!fall))console.log('New',JSON.stringify(q));
      if(label==='start')eq([b.x,b.z,obj,s.hands.heldAt],[map.start.x,map.start.y,
        [-1,null,false,true,false,[25.1,.9,39.5]],null]);
      if(label==='sneak')eq(b.pace,'sneak');
      if(['offer','light','open'].includes(label))check([b.offer,s.hands.canTake,s.wish.grab],[30,true,false],label);
      const full=label==='take'||label==='hold';
      check([b.holding,obj[1]],[full?30:-1,full?'N31':null],label);
      if(i)check([!!s.intent?.grab,!!s.intent?.throw],[label==='take',label==='let'],label);
      if(label==='let')check([s.thrown?.thing,s.thrown?.speed,obj[2]],[30,0,false],label);
      if(obj[2]&&!fall)fall=k;
      if(['light','take','let'].includes(label))drops.push(k);
      after.push(q);
    }
    const land=second.flatMap(([k,,,,,,,,,sounds])=>sounds.filter(e=>e.what==='landed').map(e=>[k,e.thing]));
    if(debug)console.log('Result',JSON.stringify({writes,starts,screens,drops,fall,land}));
    for(const args of checks)eq(...args);
    eq([...drops,fall],[210,212,221,246]);
    eq(land,[[Math.ceil(fall/per)*per,'N31']]);
    eq(starts,[seed,seed+1].map(n=>[n,0,map.start.x,map.start.y]));
    eq(screens,[['title',0],['night',0],[finish,stop],['title',stop],['night',0]]);
    eq([game.nights.length,second.length],[1,Math.ceil(b.steps/per)]);
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state())],
      ['keyboard and mouse',true,false,state]);
    eq(hash([p.rows,p.post,p.next]),p.controls);
    return {name:p.name,hand,work,key,stop,finish,controls:p.controls,run,edges,writes,
      report:report.line,flight:air.floor??null,impact:heard.impact?.k??null,title:hash(title),
      onChoice:title.slice(-4).map(q=>[q[0],q[1],q[3],q[6][5]]),
      pickup:[...drops,fall,land[0][0]],restart:hash([after,second,state])};
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,...args]=process.argv.slice(2);
  const list=args.length?args:Object.keys(cases),runs=[];
  assert(sides.includes(hand)&&Object.hasOwn(endings,key)&&list.every(n=>Object.hasOwn(cases,n)));
  eq(new Set(list).size,list.length);
  const f=await lab();
  for(const name of list){
    const r=await replay(f,tape(hand,key,name));
    for(const prior of runs){
      eq([r.run,r.pickup],[prior.run,prior.pickup]);
      if(r.work===prior.work)eq([r.title,r.restart],[prior.title,prior.restart]);
    }
    console.log('R806',JSON.stringify(r));runs.push(r);
  }
  console.log('Relay suite',hand,key,runs.length,hash(runs));
}
