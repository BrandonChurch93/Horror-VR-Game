// R488. Portable input-only regression for the last sprint. The browser
// comparison uses two complete captures, but this replay needs neither:
// node tools/lib/night-xr-tape.mjs
// Print the JSON with --encode LOSS_DIR DELAY_DIR, or check it
// against both original browser runs with --match LOSS_DIR DELAY_DIR.
// From the repo root. No WebXR renderer, title drawing or speed claim.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,nav,world,hz,per,rules,sha,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';
import {ownThings} from '../../src/game/own.js';

const eq=assert.deepEqual,json=f=>JSON.parse(read(f)),clean=o=>JSON.parse(JSON.stringify(o));
const names=['left','right'],fields=['pos','rot','axes','buttons'];
const values=({n,head,left,right})=>[n,...head,...[left,right].flatMap(p=>fields.flatMap(k=>p[k]))];
const pick=({n,head,left,right})=>({n,head,left,right});
const path='tools/lib/night-xr-inputs.json';
const losshash='aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1';
const visit=dir=>{
  const bytes=read(join(dir,'visit.json.gz'));
  return {...JSON.parse(gunzipSync(bytes)),record:sha(bytes)};
};

// A row is [repeat, changed index, value, ...]. Index 0 is duration
// in body steps, then the headset pose, then each pad's position,
// quaternion, four axes and seven buttons. Repeated reads are distinct
// calls: reducing a held stick to one long frame changes the behaviour.
function expand({rows}){
  const values=[],out=[];
  for(const [repeat,...delta] of rows){
    assert(Number.isSafeInteger(repeat)&&repeat>0&&repeat<=rules.night&&delta.length%2===0);
    assert(out.length+repeat<=hz*rules.night+3);
    let last=-1;
    for(let i=0;i<delta.length;i+=2){
      const at=delta[i],v=delta[i+1];
      assert(Number.isInteger(at)&&at>last&&at<44);last=at;
      assert(v===null||Number.isFinite(v));values[at]=v;
    }
    eq(Object.keys(values).length,44);
    let i=0;
    const take=n=>values.slice(i,(i+=n));
    const pad=()=>({pos:take(3),rot:take(4),axes:take(4),buttons:take(7)});
    const row={n:take(1)[0],head:take(7),left:pad(),right:pad()};
    assert(Number.isSafeInteger(row.n)&&row.n>=0&&row.n<=hz);
    assert(row.head.every(Number.isFinite));
    for(const p of names.map(k=>row[k])){
      eq(p.axes.slice(0,2),[null,null]);
      assert(p.axes.slice(2).every(x=>Number.isFinite(x)&&Math.abs(x)<=1));
      assert(p.buttons.every(x=>x===0||x===1));
      assert([...p.pos,...p.rot].every(Number.isFinite));
    }
    for(let j=0;j<repeat;j++)out.push(row);
  }
  return out;
}
export function compress(input){
  const rows=[];let last=[];
  for(const r of input){
    const a=values(r),d=[];
    for(const [i,x] of a.entries())if(x!==last[i])d.push(i,x);
    if(d.length)rows.push([1,...d]);else rows.at(-1)[0]++;
    last=a;
  }
  eq(expand({rows}),input);return rows;
}
function encode(a,b){
  eq([a.record,b.opening.record,a.mode,b.mode,a.offset],[losshash,losshash,'reset','tent',b.offset]);
  eq([a.first.seed,b.first.seed,a.first.brain,b.first.brain],[32,32,null,null]);
  const until=(v,label)=>{const i=v.rows.findIndex(r=>r.label===label);assert(i>0);return v.rows.slice(0,i+1).map(pick);};
  const before=until(a,'helmets'),after=until(b,'end-night'),cut=until(a,'reset-done').length;
  const seconds=b.delay,bound=cut+seconds;
  eq(seconds,30);
  // Only the 30 stationary samples may differ through the old loss.
  for(const r of after.slice(cut,bound))eq(r,{...after[cut-1],n:hz});
  eq([...after.slice(0,cut),...after.slice(bound,before.length+seconds)],before);
  const rows=compress(after);
  return {seed:b.first.seed,hz,offset:b.offset,cut,seconds,source:[a.record,b.record],
    controls:hash(after),rows};
}
function format({rows,...meta}){
  const lines=rows.map(r=>JSON.stringify(r));
  return JSON.stringify(meta).slice(0,-1)+',\n"rows":[\n  '+lines.join(',\n  ')+'\n]}';
}
export function readTape(){
  const tape=json(path),rows=expand(tape);
  eq(read(path,'utf8').trimEnd(),format(tape));
  eq(tape.offset.length,3);assert(tape.offset.every(Number.isFinite)&&Math.hypot(...tape.offset)<.2);
  eq([tape.hz,tape.seed,tape.cut,tape.seconds,tape.source[0],hash(rows)],[hz,32,1013,30,losshash,tape.controls]);
  return {tape,rows};
}
export {pick,visit,expand,format};

let registered=false;
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,loss,delay,...extra]=process.argv.slice(2);
  eq(extra,[]);
  assert(mode===undefined||(['--encode','--match'].includes(mode)&&loss&&delay));
  const visits=mode?[visit(loss),visit(delay)]:null;
  if(mode==='--encode'){
    console.log(format(encode(...visits)));
  }else{
    const {tape,rows}=readTape();
    if(visits)eq(tape,encode(...visits));
    await compare(tape,rows,visits);
  }
}

// Load the repair meshes from the checkout, with the same placements
// and moving grip surfaces as in the page. No texture decoding or live
// requests. No fallback to test shapes on missing geometry.
async function geometry(loadProps,alarm,phone,hoist,recorder,climate,gallery){
  const index=Object.fromEntries(Object.entries(json('data/props.json'))
    .filter(([,v])=>v.place?.some(p=>gallery?p.code==='J8':climate?p.code==='J3':recorder?p.code==='J11':hoist?p.code==='J5':phone?p.code==='J2':alarm?p.code==='J10':['J1','J12','J6'].includes(p.code))));
  if(gallery)eq(Object.keys(index).sort(),['window_latch','window_leaf']);
  else if(climate)eq(Object.keys(index).sort(),['climate_dial','climate_reset']);
  else if(recorder)eq(Object.keys(index).sort(),['recorder_lamp','recorder_restart']);
  else if(hoist)eq(Object.keys(index).sort(),['beacon_dome','hoist_button']);
  else if(phone)eq(Object.keys(index),['phone_handset']);
  else if(alarm)eq(Object.keys(index).sort(),['fire_reset','fire_silence']);
  else eq(Object.keys(index).length,6);
  const base='https://fixture.invalid/',files=new Map(Object.values(index).map(p=>[base+p.file,p]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const bytes=read('public/'+p.file);eq(sha(bytes),p.sha256);return new Response(bytes);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
    proto.loadAsync=async()=>new T.Texture();
    const models=await loadProps(index,base);eq(files.size,0);eq(models.standIns,[]);
    return models;
  }finally{
    globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;
  }
}
function controller(handedness,p,offset){
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const center=new T.Vector3(...offset).applyQuaternion(orientation).add(position);
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:center,orientation}},
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// All trials get new body, session, props and XR state from the title.
// Observers receive scalar copies only. There is no restore or use input.
export async function playNight(tape,list,v,observe){
  if(!registered)register('data:text/javascript,'+encodeURIComponent(
    'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  registered=true;
  const [{loadProps},{buildThings},{makeFix},{makeWay},{makeHide},{makeHands}]=await Promise.all(
    ['world/props','game/things','xr/fix','xr/way','xr/hide','xr/hands'].map(s=>import('../../src/'+s+'.js')));
  const {seed,offset}=tape;
  const finished=map.rooms.map(r=>r.id),own=ownThings(json('data/rooms.json'),finished,map,rules.stage.switchAt);
  eq(own.refused,[]);
  const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
  // R516 is a prefix of an ongoing night, not a shortened win test.
  const alarm=typeof observe?.alarm==='function';
  if(alarm)eq(seed,425);
  // R518: use the actual Staff room hinge, or, in a separate control,
  // leave that prop unloaded so only the fallback ear gesture is offered.
  const phone=typeof observe?.phone==='function',fallback=phone&&tape.standin===true;
  if(phone)eq([alarm,seed],[false,44]);
  // R521 includes the station's actual moving cap and the beacon.
  // A catch may end a proposed visit; never extend it past the catch.
  const hoist=typeof observe?.hoist==='function';
  if(hoist){eq([alarm,phone],[false,false]);assert([9,10].includes(seed));}
  // R525: use both parts of the office recorder. A dead feed is a rule
  // output; never force the camera or lamp to match a predicted result.
  const recorder=typeof observe?.recorder==='function';
  if(recorder)eq([alarm,phone,hoist,seed],[false,false,false,132]);
  // R529: each play begins with the chosen light hand. Use both
  // measured controller origins and the corresponding glove tip.
  const climate=typeof observe?.climate==='function';
  if(climate){
    eq([alarm,phone,hoist,recorder,seed],[false,false,false,false,83]);
    assert(['left','right'].includes(tape.light));
  }
  // R531 uses the actual hinged east leaf and the separate latch.
  // Keep the hearing events (before the mixer) distinct from cue requests.
  const gallery=typeof observe?.gallery==='function';
  if(gallery){
    eq([alarm,phone,hoist,recorder,climate,seed],[false,false,false,false,false,38]);
    assert(['left','right'].includes(tape.light));
  }
  const mirrored=v=>[-v[0],v[1],v[2]];
  const shortVisit=alarm||phone||hoist||recorder||climate||gallery;
  const models=await geometry(loadProps,alarm,phone&&!fallback,hoist,recorder,climate,gallery);
  const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
  const body=makeBody({map,nav,rules,sight,free}),b=body.state;
  const things=buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
  scene.add(rig,tablet.group,models.group,things.group);
  const r=makeRig({grid:nav,sight,free,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
  const {lookOut}=makeHide({scene,view:()=>assert.fail('no drawing here')}),way=makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  // The browser uses the loaded glove's measured tip. Here no hand
  // skin is drawn; supply that calibration, not a contact or use bit.
  eq(XR.hands.light,climate||gallery?tape.light:'right');
  const tip=()=>(climate||gallery)&&tape.light==='left'?mirrored(XR.fix.tipGlove):XR.fix.tipGlove;
  const source=makeSource({input,body:r,hands:{...hands,tip},fix,way,
    onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const rest=wish=>{
    const s=r.state;
    hands.rest(wish,Number.isFinite(XR.hide.handFloor)&&s.hideEye!==null&&s.lift<0?XR.hide.handFloor-s.ry:null);
  };
  const signals=[],events=[],seen=[];
  let session,ticks=0,title=0,previous=false,used=0;
  for(const [i,row] of list.entries()){
    const {head,n}=row,dt=n/hz;
    const pitch=2*Math.atan2(head[3],head[6]);
    eq(head.slice(4,6),[0,0]);r.setHead(...head.slice(0,3),0,pitch);
    const pads=names.map(k=>controller(k,row[k],(climate||gallery)&&k==='right'?mirrored(offset):offset));
    const loss=phone?row.loss:undefined;
    assert(loss===undefined||loss==='pose'||loss==='absent');
    const inputSources=loss==='absent'?pads.slice(1):pads;
    const getPose=p=>loss==='pose'&&(p===pads[0].gripSpace||p===pads[0].targetRaySpace)?null:p;
    const wish=input.read({inputSources},{getPose},{},dt);
    rest(wish);
    if(!session){
      if(!wish.trigger||previous||title<XR.words.startAfter*hz){
        title+=n;previous=wish.trigger;continue;
      }
      eq([i,n],[2,0]);
      session=game.session=openSession({sim:createSim(world),map,nav,rules,body,source,seed});
      session.onStep((sounds,told,s)=>{
        const time=s.night.t;
        for(const e of told)events.push([time,e.type,e.job??e.hide??e.who??null]);
        if(v){
          const h=v.beats[ticks];
          eq([time,b.steps,b.phase,clean(told),clean(sounds)],[h.t,h.step,h.prev,h.events,h.sounds],
            'browser events at '+time+' s');
          const input=clean(s.inputs.at(-1));
          for(const [key,value] of Object.entries(h.input)){
            if(typeof value==='number')assert(Math.abs(input[key]-value)<1e-5,key+' at '+time);
            else eq(input[key],value,key+' at '+time);
          }
          eq(Object.keys(input).sort(),Object.keys(h.input).sort());
        }
        if(observe){
          const n=s.night;
          if(shortVisit)observe.boundary?.(clean({t:time,rule:n.step,step:b.steps,prev:b.phase,x:b.x,z:b.z,
            input:s.inputs.at(-1),sounds,events:told,room:s.state().player.room,node:n.P.node,
            fixing:n.P.fixing,fire:n.F.fire,jobs:n.jobs,
            ...(recorder?{out:n.F.nocam,lure:n.F.lure}:{}),
            ...(climate?{out:n.F.nocam,haze:n.F.haze,lure:n.F.lure}:{}),
            ...(gallery?{mask:n.F.mask,lure:n.F.lure,noise:n.sounds,listener:n.C[2].last,
              loud:n.C[2].loud,distance:n.C[2].dP,direct:n.C[2].eP,position:n.posOf(n.C[2])}:{}),
            ...(hoist?{lure:n.F.lure,listener:n.C[2].last,loud:n.C[2].loud}:{}),
            actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees])}));
          observe.tick?.(clean({time,step:b.steps+1,input:s.inputs.at(-1),events:told,sounds,
            actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees])}));
        }
        ticks++;
      });
    }
    const was=b.phase;
    for(let j=0;j<n&&!session.over;j++){
      rest(wish);
      // finishEnter examines the Statue *before* movement on this tick.
      // A draw after stepping can already show a different node.
      const night=session.night;
      if(observe?.entry&&b.steps%per===0&&night.P.entering>0&&night.P.entering<=rules.dt){
        const c=night.C[0],h=nav.hides[night.P.hideIdx];
        observe.entry({step:b.steps+1,at:night.step*rules.dt,code:h.code,actor:c.node,
          awake:c.awake,mode:c.mode,lit:night.playerLit(),stall:h.node});
      }
      session.step();
      const h=b.phase==='free'?null:body.hides[b.hidden];
      r.after(b,wish.crouch,h&&{phase:b.phase,eye:h.eye,roof:h.roof});
      if(b.phase==='free')assert(body.ok(b.x,b.z));
    }
    if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)
      r.face(lookOut(body.hides[b.hidden]));
    const p=r.rig(0),hs=r.state;
    rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
    things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
    fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
    way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
    if(i===2&&phone)eq(fix.state().pieces.J2.real,!fallback);
    if(i===2&&!phone)for(const code of gallery?['J8']:climate?['J3']:recorder?['J11']:hoist?['J5']:alarm?['J10']:['J1','J12','J6'])assert(fix.state().pieces[code].real,code);
    if(shortVisit){
      const {pieces,hand}=fix.state();
      const id=gallery?'J8':climate?'J3':recorder?'J11':hoist?'J5':phone?'J2':'J10';
      const readout=gallery?observe.gallery:climate?observe.climate:recorder?observe.recorder:hoist?observe.hoist:phone?observe.phone:observe.alarm;
      readout(clean({i,step:b.steps,x:b.x,z:b.z,yaw:b.yaw,
        ...(climate||gallery?{tell:things.tellLight()}:{}),
        ...(hoist?{dome:things.dome()}:{}),
        ...(recorder?{boot:things.boots().find(r=>r.code===id),tell:things.tellLight()}:{}),
        rig:{x:p.x,y:p.y,z:p.z,yaw:p.yaw*180/Math.PI},hand,panel:pieces[id],
        grips:things.grips().filter(g=>g.code===id),prompt:b.prompt,night:session.state()}));
    }
    if(v){
      const a=v.rows[i],g=a.game;
      eq([b.steps,b.hidden,b.phase,b.pace,b.cam,b.torch,b.tablet,way.state().pulses],
        [g.steps,g.hidden,g.phase,g.pace,g.cam,g.torch,g.tablet,a.pulses],'body at '+i+' '+a.label);
      assert(Math.hypot(b.x-g.x,b.z-g.z)<1e-5);
    }
    if(observe?.batch)observe.batch({i,step:b.steps,t:session.night.t,x:b.x,z:b.z,pace:b.pace,
      phase:b.phase,pulses:way.state().pulses,crouch:wish.crouch,torch:b.torch,yaw:p.yaw});
    if(source.last?.use)signals.push(b.steps);
    seen.push([b.steps,b.phase,+b.x.toFixed(5),+b.z.toFixed(5),b.hidden,b.cam,b.torch,b.tablet]);
    used=i+1;
    if(session.over)break;
  }
  const end=session.state(),result=end.result;
  if(phone&&tape.lit===true)eq([session.over,result?.caughtBy,result?.endT],[true,'statue',53]);
  else if((hoist||recorder||gallery)&&session.over)assert(result?.caughtBy);
  else if(shortVisit)eq([session.over,result,used],[false,null,list.length]);
  else assert(session.over&&result);
  const fixed=events.filter(e=>e[1]==='fixed'),covers=events.filter(e=>e[1]==='hide');
  if(v){
    eq(v.beats.length,ticks);eq(end.result,v.final.result);
    eq(list.slice(0,used),v.rows.slice(0,used).map(pick));
  }
  return {used,steps:b.steps,ticks,fixed,covers,events,end,result,signals,seen};
}
async function compare(tape,rows,visits){
  const {cut,seconds}=tape;
  const first=rows.slice(0,cut),rest=rows.slice(cut+seconds);
  for(const r of rows.slice(cut,cut+seconds))eq(r,{...first.at(-1),n:hz});
  for(const [trial,list] of [[0,[...first,...rest]],[1,rows]]){
    const {used,steps,ticks,fixed,covers,end,result,signals,seen}=await playNight(tape,list,visits?.[trial]);
    console.log('Controller replay',JSON.stringify({wait:trial?seconds:0,used,steps,ticks,
      fixed,covers,end:end.t,reason:result.reason,who:result.caughtBy,won:result.win,signals:hash(signals),track:hash(seen)}));
    eq(fixed,[[46,'fixed','J1'],[376,'fixed','J12'],[618.75,'fixed','J6']]);
    eq(covers.slice(0,2),[[52.25,'hide','H7'],[381.75,'hide','H23']]);
    eq([result.jobsFixed,ticks],[3,Math.ceil(steps/per)]);
    if(trial){
      eq(used,rows.length);eq([result.win,result.reason,result.caughtBy],[true,'dawn',null]);
      eq([end.t,ticks,steps,covers.length,end.player.hidden],[rules.night-rules.dt,rules.night/rules.dt,(ticks-1)*per+1,3,'H12']);
    }else eq([result.win,result.caughtBy,end.t,covers.length],[false,'statue',626,2]);
  }
}
