// R573. Run from the game being examined. No pre-positioned bodies or
// injected intents. All paths start at the title. Output is evidence, not
// a claim that the drawing-only candidate is suitable to merge.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const here=f=>import(pathToFileURL(resolve(f)));
const {XR}=await here('src/xr/numbers.js');
const {run,dock,gap,close,predict}=await here('tools/lib/carry-loss-steps.mjs');
const {packet,near,far,low,home,lossKinds,tape}=await here('tools/lib/carry-loss-input.mjs');
const {hash,hz,rules}=await here('tools/lib/listener-walk.mjs');
const {engine}=await here('tools/lib/dock-throw-replay.mjs');
const {readPair}=await here('tools/lib/floor-replay.mjs');
const eq=assert.deepEqual,mm=x=>Math.round(x*1e6)/1000;
const id=f=>exec('git',['hash-object',f],{encoding:'utf8'}).trim();
const hands=id('src/xr/hands.js'),trial=hands==='8266c70451a875009d9f937efe3f2fd6bab7209a';
if(!trial)eq(hands,'90635f5b48ed0c1c8f7c156ec6c05ba9a49bed19');
const input=id('src/xr/input.js'),swingOnly=input==='684a9ab9c9c1fb592144c6a9dcb5c944f3cfde5d';
if(swingOnly)eq(trial,false);
else eq(input,'6d06e29d7a6ed3064b2d65c1a81c370bea693075');
eq([hz,rules.hand.gravity,XR.swing.late],[60,9.81,.1]);
const heights={near,far,low},handsUsed=['left','right'];
const other=s=>s==='left'?'right':'left';
const diff=(a,b)=>mm(gap(a,b));
const offset=Math.hypot(...tape.offset);
const fit=(row,grip)=>predict(row.rig,grip,row.height);
function tracked(row){
  eq([row.gripLost,row.shown,row.kept],[false,true,null]);
  close(row.drawn,fit(row,row.grip));close(row.foot,row.drawn);
  close(row.held,row.position);close(row.position,row.drawn);
}
function missing(row,previous,kind,turning=false){
  const rayOnly=kind==='grip';
  eq([row.holding,row.shown,row.gripLost,row.offered,row.buzz],
    [previous.holding,rayOnly,rayOnly?true:null,false,previous.buzz]);
  if(!rayOnly)eq([row.hand,row.grip,row.held,row.swing,row.near],[null,null,null,0,null]);
  else{
    // The source asks for a grip after applying the last smooth turn.
    // The picture at alpha zero uses the previous rig. At this station
    // the head is at the floor origin: yaw changes but x and z do not.
    const yaw=row.rig.yaw-(turning?XR.turn.smooth*Math.PI/(180*hz):0);
    close(row.position,predict({...row.rig,yaw},row.grip,row.height));
    close(row.held,row.position);
  }
  const expected=fit(row,previous.grip);
  if(trial){
    close(row.kept,expected);close(row.drawn,expected);
    eq([row.top,row.foot],[null,null]);
  }else{
    eq(row.kept,null);close(row.drawn,rayOnly?fit(row,row.grip):row.position);
    if(rayOnly)close(row.foot,row.drawn);
  }
  return {step:row.step,offset:diff(row.drawn,expected),split:diff(row.drawn,row.position),
    predicted:diff(expected,row.position)};
}
function flight(r,last){
  eq(r.releases.length,1);
  const [step,t,first]=r.releases[0];
  const {dir,speed,foot}=t,scale=Math.min(speed,rules.hand.throwMax)/(Math.hypot(...dir)*hz);
  const p=foot.map((x,i)=>x+dir[i]*scale);
  p[1]=Math.max(0,p[1]-rules.hand.gravity/hz**2);
  close(first,p);
  const land=r.steps.find(q=>q[0]>=step&&!q[5]);assert(land&&land[6]&&land[8]===0);
  if(!speed)close(land.slice(7,10),[foot[0],0,foot[2]]);
  return {step,speed,launch:foot,first,contact:land[0],jump:diff(last.drawn,foot),
    end:land.slice(7,10),from:diff(last.position,foot)};
}
// Exercise 24 independent starts at three heights/ranges with both roles.
// A missing pad can also remove a physical stick. Use the actual rig, not
// the commanded movement, for both the expected location and the report.
function grid(r,side,height,loss,kind){
  const pos=heights[height],f=x=>r.frame(packet({pos,side,...x}));
  r.begin();const raised=f({n:12});tracked(raised);
  eq(raised.actualLeft,side==='left');if(height==='low')eq(raised.drawn[1],0);
  const out={side,height,loss,kind};
  if(kind==='closed'){
    const rows=[{},{n:4,yaw:152},{n:4},{n:6,walk:1},{n:12,turn:1},{}].map(o=>f({loss,...o}));
    const points=rows.map((a,i)=>missing(a,raised,loss,i===4));
    const [first,glance,straight,walk,turn,last]=rows;
    eq(first.rig,glance.rig);eq(first.rig,straight.rig);
    const back=f({});tracked(back);
    eq([r.releases.length,r.takes,back.buzz],[0,[1071],raised.buzz]);
    const still=f({n:12});tracked(still);eq(still.swing,0);
    const dx=n=>[pos[0]+n,pos[1],pos[2]];
    tracked(f({pos:dx(.02)}));
    const a=r.log.at(-1);
    f({pos:dx(.04),closed:false});f({pos:dx(.04),closed:false,n:65});
    const drop=flight(r,a);assert(drop.speed>0);
    Object.assign(out,{jump:diff(first.drawn,raised.drawn),glance:diff(glance.drawn,first.drawn),
      walk:diff(walk.feet,straight.feet),turn:(last.rig.yaw-walk.rig.yaw)*180/Math.PI,
      recovery:diff(last.drawn,back.drawn),swing:first.swing,points,drop});
  }else{
    // No movement of the actual controller on the open edge. A position can
    // first change on return, or return at exactly the original location.
    const at=kind==='open'?pos:home;
    const gone=f({loss,closed:false});
    if(loss==='grip'){
      eq([gone.holding,gone.shown,gone.gripLost],[-1,true,true]);
      if(swingOnly)eq(gone.swing,0);
      else assert(Math.abs(gone.swing-offset*hz)<2e-5);
    }else{
      missing(gone,raised,loss);eq(r.releases.length,0);
    }
    const back=f({pos:at,closed:false,n:kind==='late'?12:1});
    eq([back.holding,back.gripLost],[-1,false]);f({pos:at,closed:false,n:65});
    const last=gone.holding<0?raised:gone;
    const drop=flight(r,last);
    eq(drop.step,raised.step+(loss==='grip'?1:2));
    if(loss==='grip')eq(drop.speed,gone.swing*XR.swing.gain);
    else{eq(drop.speed,0);close(drop.launch,fit(back,back.grip));}
    Object.assign(out,{swing:gone.swing,handMoved:kind==='late',drop});
  }
  return out;
}
function transition(r,side,mode){
  r.begin();
  const before=r.frame(packet({side,pos:far,n:12}));tracked(before);
  missing(r.frame(packet({side,loss:'both'})),before,'both');
  if(mode==='session')r.again();
  if(mode==='handoff'){XR.hands.light=side;side=other(side);}
  if(mode==='night')r.start(tape.seed+1);
  const no=r.frame(packet({side,loss:'both',closed:mode!=='night'}));
  eq([no.kept,no.shown,no.top,no.foot,no.hand,no.held],[null,false,null,null,null,null]);
  if(mode==='night')eq([no.holding,no.step,no.drawn],[-1,1,null]);
  else{
    eq(no.holding,2);close(no.drawn,no.position);
    const back=r.frame(packet({side,pos:home,n:12}));tracked(back);
    missing(r.frame(packet({side,loss:'both'})),back,'both');
  }
  eq(r.releases.length,0);
  return {mode,working:side,step:no.step,holding:no.holding};
}
function tins(r){
  const rows=readPair(JSON.parse(read('tools/lib/floor-inputs.json')),'N7').tins;
  const first=r.begin(rows.slice(0,111));tracked(first);
  for(const a of rows.slice(111))r.frame(a);
  const ground=r.log.at(-1);
  eq([ground.step,ground.air,ground.broken,ground.holding,ground.kept,ground.drawn],
    [1125,false,false,-1,null,null]);
  eq([r.releases.length,r.releases[0][0]],[1,1050]);
  const press=structuredClone(rows.at(-1));press.left.buttons[1]=1;press.n=1;
  const second=r.frame(press);eq(r.takes,[1021,1126]);tracked(second);
  assert(diff(first.drawn,second.drawn)>100);
  press.loss={kind:'both',side:'left'};
  const off=r.frame(press);missing(off,second,'both');
  return {mode:'tins',takes:r.takes,released:r.releases[0][0],separation:diff(first.drawn,second.drawn),
    split:diff(off.drawn,off.position),fromNew:diff(off.drawn,second.drawn)};
}
export async function matrix(){
  const saved=XR.hands.light,lab=await engine(true),histories=[],rows=[],resets=[];
  const check=(key,side,code,work)=>{
    const r=run(lab,side,code);
    try{
      const result=work(r);
      histories.push([key,r.steps.length,r.beats.length,r.history()]);
      return result;
    }catch(e){console.error('Failed carry path',key);throw e;}finally{r.dispose();}
  };
  try{
    const visit=dock(lab);
    histories.push(['dock',visit.steps.length,visit.beats.length,visit.history]);
    for(const side of handsUsed){
      for(const height of Object.keys(heights))for(const loss of lossKinds)
        for(const kind of ['closed','open','late']){
          const key=[side,height,loss,kind].join('/');
          rows.push(check(key,side,'N3',r=>grid(r,side,height,loss,kind)));
        }
      for(const mode of ['session','handoff','night'])
        resets.push(check(side+'/'+mode,side,'N3',r=>transition(r,side,mode)));
    }
    resets.push(check('tins','left','N7',tins));
    eq([rows.length,resets.length,histories.length],[72,7,80]);
    return {hands,trial,history:hash(histories),histories,rows,resets,...(swingOnly?{input}:{})};
  }finally{XR.hands.light=saved;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const data=await matrix();
  console.log(JSON.stringify(data));
  console.log('Carry matrix',hash(data),data.history,data.rows.length,data.resets.length);
}
