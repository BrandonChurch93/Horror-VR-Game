// R575. Start with an actual squeeze at the dock, never a preloaded
// inventory. The body and the picture may be at different interpolation
// times. Compare each with the grip in its own coordinate system.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {control,revision} from './carry-shared-live.mjs';
import {hash,hz,rules} from './listener-walk.mjs';
import {packet,near,far,low,home,lossKinds,tape} from './carry-loss-input.mjs';

const eq=assert.deepEqual,here=f=>import(pathToFileURL(resolve(f)));
const {XR}=await here('src/xr/numbers.js');
const {engine}=await here('tools/lib/dock-throw-replay.mjs');
const {run,gap,close,predict}=await here('tools/lib/carry-loss-steps.mjs');
const {readPair}=await here('tools/lib/floor-replay.mjs');
const sides=['left','right'],heights={near,far,low};
const mm=(p,q)=>Math.round(gap(p,q)*1e6)/1000;
const other=s=>sides[Number(s==='left')];
const fit=(row,grip)=>predict(row.rig,grip,row.height);

// Observe the source's intent before the body consumes it. Don't add a
// field, move either hand or replace the output of a single game step.
function observe(lab,side,code){
  const intents=[];
  const api={...lab.api,makeHands(args){
    const b=args.game.body,step=b.step;
    b.step=function(i,...args){
      const {carry,held,...ordinary}=i;
      const {steps,holding}=b.state;
      intents.push({carry:carry&&structuredClone(carry),held,ordinary,steps,holding});
      return step.call(this,i,...args);
    };
    return lab.api.makeHands(args);
  }};
  const r=run({...lab,api},side,code);
  const summary=()=>{
    eq(intents.length,r.steps.length);
    for(const [k,t] of intents.entries()){
      const a=r.steps[k];
      eq(a[0],t.steps+1);eq(t.ordinary.hand??null,a[12]??null);
      if(t.carry){
        eq([t.carry.thing,t.carry.steps,t.held,t.ordinary.grab],[t.holding,t.steps,null,false]);
        assert(t.holding>=0&&t.carry.foot.every(Number.isFinite)&&t.carry.foot[1]>=0);
        if(t.ordinary.throw){
          const release=r.releases.find(x=>x[0]===a[0])[1];
          eq(release.foot,null);close(release.carry,t.carry.foot);
        }
        else close(a.slice(7,10),t.carry.foot);
      }
    }
    // No exceptions for the real contact point of a hand, a button, a
    // swing, the beam, haptics, a request to use, reach or possession.
    return {steps:intents.length,carried:intents.filter(t=>t.carry).length,
      actions:hash(intents.map(({ordinary,steps,holding})=>[steps,holding,ordinary])),
      hands:hash(r.log.map(({position,copy,drawn,air,broken,held,top,foot,kept,...q})=>q)),
      body:hash(r.steps.map(a=>[...a.slice(0,5),...a.slice(10,13),...a.slice(14)]))};
  };
  return Object.assign(r,{intents,summary});
}
function tracked(q){
  eq([q.gripLost,q.shown],[false,true]);
  close(q.drawn,fit(q,q.grip));close(q.foot,q.drawn);
  close(q.position,q.held);close(q.position,q.drawn);
}
function lossFrame(r,q,base,loss,n,turning,shared){
  const ray=loss==='grip';
  eq([q.holding,q.shown,q.gripLost,q.offered,q.buzz,q.swing],
    [base.holding,ray,ray?true:null,false,base.buzz,0]);
  if(!ray)eq([q.hand,q.grip,q.near],[null,null,null]);
  const expected=fit(q,base.grip);
  // The right stick belongs to the physical right controller, even
  // with left-handed flashlight controls. Removing it also removes turn.
  const turnPresent=loss!=='pad'||base.actualLeft;
  const angle=turning&&turnPresent?XR.turn.smooth*Math.PI/(180*hz):0;
  const model=predict({...q.rig,yaw:q.rig.yaw-angle},base.grip,q.height);
  if(shared){
    close(q.drawn,expected);close(q.position,model);
    close(q.position,r.intents.at(-1).carry.foot);
    for(const t of r.intents.slice(-n))eq(t.carry.thing,base.holding);
    if(!angle)close(q.drawn,q.position);
  }else{
    close(q.drawn,ray?fit(q,q.grip):q.position);
    eq(r.intents.at(-1).carry,undefined);
  }
  return [mm(q.drawn,expected),mm(q.position,model),mm(q.position,q.drawn)];
}

function flight(r,previous){
  eq(r.releases.length,1);
  const [step,t,first]=r.releases[0];
  const {speed,dir}=t,foot=t.foot??t.carry;
  eq(!!t.foot!==!!t.carry,true);
  const nrm=Math.hypot(...dir),v=Math.min(speed,rules.hand.throwMax)/(nrm*hz);
  const land=r.steps.find(q=>q[0]>=step&&!q[5]);assert(land&&land[6]&&land[8]===0);
  const end=land.slice(7,10);
  for(let k=step;k<=land[0];k++){
    const n=k-step+1,p=foot.map((x,j)=>x+dir[j]*n*v);
    p[1]=Math.max(0,p[1]-rules.hand.gravity*n*(n+1)/(2*hz**2));
    close(r.steps[k-1].slice(7,10),p);
    eq(r.steps[k-1][5],p[1]>0);
  }
  if(!speed)close(end,[foot[0],0,foot[2]]);
  const alerts=r.beats.flatMap(([k,,,p,s])=>s.filter(e=>e.thing==='N3').map(e=>[k,e.what,e.kind,e.x,e.z]));
  eq(alerts,[[Math.ceil(land[0]/15)*15,'landed','shatter',+end[0].toFixed(2),+end[2].toFixed(2)]]);
  return {step,speed,foot,first,land:land[0],end,shift:mm(previous.drawn,foot)};
}
function grid(r,side,height,loss,key,shared){
  const pos=heights[height],f=x=>r.frame(packet({side,pos,...x}));
  r.begin();const a=f({n:12});tracked(a);
  eq(a.actualLeft,side==='left');if(height==='low')eq(a.drawn[1],0);
  if(key==='closed'){
    const samples=[],rows=[];
    for(const e of [{},{n:4,yaw:152},{n:4},{n:6,walk:1},{n:12,turn:1},{}]){
      const q=f({loss,...e});rows.push(q);
      samples.push(lossFrame(r,q,a,loss,e.n??1,!!e.turn,shared));
    }
    const [first,look,straight,walk,turn,last]=rows;
    eq(first.rig,look.rig);eq(first.rig,straight.rig);
    const dxmm=loss==='pad'&&side==='left'?0:1000*rules.player.walk*6/hz;
    const degrees=loss==='pad'&&side==='right'?0:-XR.turn.smooth*12/hz;
    eq(mm(walk.feet,straight.feet),dxmm);
    assert(Math.abs((last.rig.yaw-walk.rig.yaw)*180/Math.PI-degrees)<1e-6);
    const back=f({});tracked(back);
    eq([r.releases.length,r.takes,back.buzz],[0,[1071],a.buzz]);
    const wait=f({n:12});tracked(wait);eq(wait.swing,0);
    const dx=x=>[pos[0]+x,pos[1],pos[2]];
    const raised=f({pos:dx(.02)});tracked(raised);
    f({pos:dx(.04),closed:false});f({pos:dx(.04),closed:false,n:65});
    const drop=flight(r,raised);assert(drop.speed>0);
    return {samples,jump:mm(a.drawn,first.drawn),glance:mm(first.drawn,look.drawn),
      back:mm(back.drawn,last.drawn),walk:mm(walk.feet,straight.feet),
      turn:(last.rig.yaw-walk.rig.yaw)*180/Math.PI,drop};
  }
  const at=key==='open'?pos:home;
  const gone=f({loss,closed:false});
  if(loss==='grip')eq([gone.holding,gone.shown,gone.gripLost,gone.swing],[-1,true,true,0]);
  else{lossFrame(r,gone,a,loss,1,false,shared);eq(r.releases.length,0);}
  const back=f({pos:at,closed:false,n:key==='late'?12:1});
  eq([back.holding,back.gripLost],[-1,false]);f({pos:at,closed:false,n:65});
  const drop=flight(r,loss==='grip'?a:gone);
  eq([drop.step,drop.speed],[a.step+(loss==='grip'?1:2),0]);
  // A pose that returns with the hand elsewhere is authoritative, even if
  // the movement before the first reported point is completely unknown.
  const launch=loss==='grip'?fit(a,shared?a.grip:gone.grip):fit(back,back.grip);
  close(drop.foot,launch);
  return {drop,fromTracked:mm(drop.foot,a.drawn)};
}
function transition(r,side,mode,shared){
  r.begin();
  const before=r.frame(packet({side,pos:far,n:12}));tracked(before);
  lossFrame(r,r.frame(packet({side,loss:'both'})),before,'both',1,false,shared);
  if(mode==='session')r.again();
  if(mode==='handoff'){XR.hands.light=side;side=other(side);}
  if(mode==='night')r.start(tape.seed+1);
  const q=r.frame(packet({side,loss:'both',closed:mode!=='night'}));
  eq([q.shown,q.top,q.foot,q.hand,q.held,r.intents.at(-1).carry],[false,null,null,null,null,undefined]);
  if(mode==='night')eq([q.holding,q.step,q.drawn],[-1,1,null]);
  else{
    eq(q.holding,2);close(q.drawn,q.position);
    const back=r.frame(packet({side,pos:home,n:12}));tracked(back);
    lossFrame(r,r.frame(packet({side,loss:'both'})),back,'both',1,false,shared);
  }
  eq(r.releases.length,0);
  return {step:q.step,holding:q.holding,side};
}
function tins(r,shared){
  const rows=readPair(JSON.parse(read('tools/lib/floor-inputs.json')),'N7').tins;
  const first=r.begin(rows.slice(0,111));tracked(first);
  for(const a of rows.slice(111))r.frame(a);
  const ground=r.log.at(-1);
  eq([ground.step,ground.air,ground.broken,ground.holding,ground.drawn],[1125,false,false,-1,null]);
  eq([r.releases.length,r.releases[0][0]],[1,1050]);
  const press=structuredClone(rows.at(-1));press.left.buttons[1]=1;press.n=1;
  const second=r.frame(press);eq(r.takes,[1021,1126]);tracked(second);
  assert(mm(first.drawn,second.drawn)>100);
  press.loss={kind:'both',side:'left'};
  const off=r.frame(press);lossFrame(r,off,second,'both',1,false,shared);
  return {taken:r.takes,apart:mm(first.drawn,second.drawn),fromNew:mm(off.drawn,second.drawn)};
}
export async function cases(rev){
  revision(rev);const saved=XR.hands.light,lab=await engine(true),results=[],shared=rev!==control;
  const one=(name,side,work,code='N3')=>{
    const r=observe(lab,side,code);
    try{results.push({name,...work(r),...r.summary()});}
    catch(e){console.error('At',name);throw e;}finally{r.dispose();}
  };
  try{
    for(const side of sides){
      for(const h of Object.keys(heights))for(const loss of lossKinds)for(const kind of ['closed','open','late'])
        one([side,h,loss,kind].join('/'),side,r=>grid(r,side,h,loss,kind,shared));
      for(const mode of ['session','handoff','night'])one(side+'/'+mode,side,r=>transition(r,side,mode,shared));
    }
    one('tins','left',r=>tins(r,shared),'N7');
    eq(results.length,79);
    return {rev,results};
  }finally{XR.hands.light=saved;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [rev,...rest]=process.argv.slice(2);eq(rest,[]);
  const data=await cases(rev);console.log(JSON.stringify(data));
  console.log('Shared matrix',hash(data),data.results.length);
}
