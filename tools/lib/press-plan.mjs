// Lead 955, R469. Rerun the old S14 case without altering its test. This
// independent bench uses real plain-switch reach and a fixed synthetic rig;
// press-xr.mjs is the separate stick walk in the compiled game.
// node tools/lib/press-plan.mjs CHECKOUT COMMIT --save|--read OUTPUT.json.gz
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {createServer} from 'vite';
import {Group} from 'three';
import {world} from './tablet-watch-plan.mjs';
import {atBody,sha,digest} from './locker-night.mjs';
import {inspectBuild,hinged,triggered,cased,relayed} from './comfort-release.mjs';

const [dir,id,op,file,...extras]=process.argv.slice(2),eq=assert.deepEqual;
assert(['--save','--read'].includes(op)&&!extras.length);
eq(dirname(resolve(file)),resolve('out/work'));
const {site,summary}=inspectBuild(dir),prior=id===hinged.game;
eq(id,summary.game);
if(id===relayed.game){
  eq(site.git('rev-parse','HEAD^'),'f0f9fdde87bc03a0dfdcbfccb29eaf8a94fe0875');
  eq(site.git('rev-parse','HEAD^^'),'1fb837acd76a7646f37f95d27914aac15cd82f05');
  eq(site.git('rev-parse','HEAD^^^'),cased.game);
  eq(site.git('diff','--name-only','HEAD^',id),'src/xr/input.js');
  eq(site.git('diff','--name-only','HEAD^^','HEAD^'),'src/game/game.js\nsrc/game/input.js');
  eq(site.git('diff','--name-only',cased.game,id,'--','src','config','data','public'),
    'src/game/game.js\nsrc/game/input.js\nsrc/xr/input.js');
}else if(!prior){
  eq(id,triggered.game);
  eq(site.git('rev-parse','HEAD^'),'5bd018aa01a484534bec757076b9c2e91f0b8e8c');
  eq(site.git('diff','--name-only',hinged.game,id,'--','src','config','data','public'),'src/xr/input.js');
}
const data=await world(site),{rules,makeBody,openSession}=data;
const {wordsOf}=await site.load('src/game/input.js');
const server=await createServer({root:site.root,configFile:false,appType:'custom',publicDir:false,
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
const names=['numbers','input','hands'].map(x=>'src/xr/'+x+'.js');
const pin=Object.fromEntries([...names,'src/game/body.js','src/game/session.js','config/rules.json'].map(f=>[f,sha(site.read(f))]));

function bench({XR,makeInput,makeSource,makeHands},hand){
  XR.hands.light=hand==='left'?'right':'left';
  const input=makeInput(),body=makeBody(data),b=body.state;
  const game={body,live:rules,tablet:{group:new Group()},things:{group:new Group()}};
  const hands=makeHands({rig:new Group(),game});
  const rig={state:{rx:0,ry:0,rz:0,yaw:0},ask:()=>({move:[0,0],turn:[0,0],pace:'still',crouch:false})};
  const source=makeSource({input,body:rig,hands});
  const s=openSession({...data,seed:14,body,source}),r=s.R.office;
  body.words(wordsOf(source));
  assert(body.put(24.85317743429671,38.15215250914539,25.8,38.5));
  eq([body.switches[13].x,body.switches[13].z,XR.hand.reach],[25.8,38.5,.35]);
  input.wish.flashlight=false;
  const pad={axes:[0,0,0,0],buttons:[]},position={x:25.71,y:1.25,z:38.46};
  const pose={transform:{position,orientation:{x:0,y:0,z:0,w:1}}};
  const controller={handedness:hand,gamepad:pad,gripSpace:pose,targetRaySpace:pose};
  const sample=[],steps=[],beats=[];
  s.onStep((sounds,events)=>{
    const n=s.night;
    beats.push({sw:s.inputs.at(-1).sw,events,sounds:sounds.filter(x=>x.room==='office'),
      t:n.t,dark:n.F.dark,latched:!!n.roomLit[r],lit:n.roomLitEff(r),until:n.litUntil[r],cool:n.coolUntil[r],
      jobs:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt])});
  });
  // 'lost' means a missing pose, NOT a disconnected controller. Zero steps
  // is one more controller picture, as when the headset outpaces the body.
  function slice(down,n,place='near',panel=false){
    assert(Number.isInteger(n)&&n>=0);
    const before=b.steps,there=place!=='gone';
    position.x=place==='far'?25.449:place==='edge'?25.451:25.71;
    position.z=['far','edge'].includes(place)?38.5:38.46;
    pad.buttons[0]={pressed:down,value:Number(down)};
    input.wish.panel.on=panel;
    const w=input.read({inputSources:there?[controller]:[]},{getPose:p=>place==='lost'?null:p},{},1/60);
    eq(!!w.hands.left,there&&place!=='lost');
    sample.push({before,down:there?down:null,n,place,panel,use:w.use,armed:input.armedUse,edge:w.panel.press});
    const use=[];
    for(let i=0;i<n;i++){
      s.step();eq([b.steps,s.over,b.focus?.kind,b.focus.i,b.holding],[before+i+1,false,'switch',13,-1]);
      eq(source.last.grab,false);
      use.push(source.last.use);
    }
    steps.push(...use);return use;
  }
  const to=(down,rule,where)=>slice(down,atBody(rule)-b.steps,where);
  const trace=()=>digest(beats.map(({sw,events})=>({sw,events})));
  const commands=()=>beats.flatMap((v,i)=>v.sw<0?[]:[[i+1,v.sw]]);
  return {hand,slice,to,sample,steps,beats,trace,commands};
}

// A full independent run for every gap, not six different times passed
// off as one identical deadline. The final 15 steps start at 1637.
function repeat(api,hand,extra,gap){
  const p=bench(api,hand),{to,slice,sample,steps,beats}=p;
  to(false,40);to(true,41);to(false,109);to(true,110);
  for(let k=0;k<Number(extra);k++)slice(true,0);
  slice(false,gap);
  to(true,111);
  const held=steps.slice(atBody(110)),oldBridge=prior&&!!extra;
  const missed=oldBridge&&gap===1;
  eq(held,Array.from({length:15},(_,i)=>i>=gap||(i===0&&oldBridge)));
  eq(sample.map(r=>r.use),sample.map(r=>r.down));
  // The night takes its pending switches BEFORE reading the next body
  // intent. A pull on 1650 makes update 111, one on 1651 makes 112.
  const due=gap===14?112:111;
  if(due===112){
    eq(p.commands(),[[41,13],[110,13]]);
    eq(beats[110].events,[]);eq(beats[110].sounds.filter(x=>x.what==='dead switch'),[]);
    to(false,due);
  }
  eq(p.commands(),[[41,13],[110,13],...missed?[]:[[due,13]]]);
  for(let i=0;i<beats.length;i++){
    const v=beats[i],t=i/4;
    eq([v.t,v.dark,v.latched,v.lit,v.until,v.cool,v.jobs],
      [t,t>=27,t>=10&&t<27.25,t>=10&&t<27,t>=10?35:0,t>=27.25?72.25:0,t>=27?[['J1',27,-1]]:[]]);
  }
  eq(beats[109].events,[{type:'lightout',room:'office',by:'hand'}]);
  eq(beats[due-1].events,missed?[]:[{type:'click',room:'office',why:'breaker'}]);
  eq(beats[due-1].sounds.filter(e=>e.what==='dead switch'),missed?[]:[{what:'dead switch',room:'office',why:'breaker'}]);
  const row={hand,extra,gap,held,missed,trace:p.trace()};
  return {row,sample,commands:p.commands(),last:beats.slice(-3)};
}

function controls(api,hand){
  const rows=[];
  function test(label,run,want){
    const b=bench(api,hand);run(b);
    const commands=b.commands();eq(commands,want.map(i=>[i,13]),label);
    rows.push({label,hand,commands,inputs:b.sample,body:digest(b.steps),trace:b.trace()});
  }
  test('continuous hold',({slice,to,steps})=>{
    to(false,40);to(true,41);
    for(let i=42;i<=115;i++){slice(true,0);to(true,i);}
    assert(steps.slice(atBody(40)).every(Boolean));
  },[41]);
  test('one trigger through start',({to,slice,sample})=>{
    to(true,41);eq(sample[0].use,false);slice(false,1);to(true,42);
  },[42]);
  for(const [on,off,ok] of [['near','near',true],['edge','far',true],['far','edge',false],
    ['near','lost',true],['lost','near',false],['near','gone',false]]){
    test('short tap '+on+' to '+off,({to,slice})=>{
      to(false,40);slice(true,0,on);
      eq(slice(false,1,off),[ok]);eq(to(false,41),Array(14).fill(false));
    },ok?[41]:[]);
  }
  test('disconnect before step and return down',({to,slice,sample})=>{
    to(false,40);slice(true,0);slice(false,0,'gone');to(true,41);
    eq(sample.at(-1).use,false);slice(false,0);to(true,42);
  },[42]);
  test('disconnect after use and return down',({to,slice})=>{
    to(false,40);to(true,41);slice(true,1,'gone');to(true,42);slice(false,1);to(true,43);
  },[41,43]);
  test('panel has the press',({to,slice,sample})=>{
    to(false,40);slice(true,15,'near',true);slice(true,15,'near',true);slice(false,1);to(true,43);
    eq(sample.filter(v=>v.panel).map(v=>[v.edge,v.use]),[[true,false],[false,false]]);
  },[43]);
  test('release entirely between steps',({to,slice})=>{
    to(false,40);to(true,41);slice(false,0);to(true,42);
    slice(false,1);to(true,43);
  },[41,43]);
  // The rest deadline is not a promise that the breaker has been repaired.
  // Test the automatic shutoff itself and one pull after it, not a relight.
  for(const manual of [false,true]){
    const p=bench(api,hand);p.to(false,40);p.to(true,41);p.to(false,109);
    if(manual)p.to(true,110);
    const until=manual?72.25:80;
    p.to(false,141);p.to(true,142);
    const v=p.beats;
    eq([v[139].t,v[139].latched,v[140].t,v[140].latched,v[140].cool,v[141].t,v[141].cool,v[141].lit],
      [34.75,!manual,35,false,until,35.25,until,false]);
    eq(v[140].events.filter(x=>x.type==='lightout'),manual?[]:[{type:'lightout',room:'office'}]);
    eq(v[141].events.filter(x=>x.type==='click'),[{type:'click',room:'office',why:'breaker'}]);
    eq(p.commands(),[[41,13],...manual?[[110,13]]:[],[142,13]]);
    rows.push({label:manual?'manual timer':'automatic timer',hand,commands:p.commands(),
      inputs:p.sample,body:digest(p.steps),trace:p.trace(),until,last:v.slice(-2)});
  }
  return rows;
}

try{
  const api=Object.assign({},...await Promise.all(names.map(n=>server.ssrLoadModule('/'+n))));
  const cases=[],guards=[],boundary=[];
  for(const hand of ['left','right']){
    for(const extra of [false,true])for(const gap of [1,2,6])cases.push(repeat(api,hand,extra,gap));
    // Vary intervening held pictures, including either side of the update.
    for(const pictures of [0,1,3])for(const gap of [1,2,6,13,14])boundary.push(repeat(api,hand,pictures,gap));
    guards.push(...controls(api,hand));
  }
  const hash=digest(cases.map(c=>c.row)),fail=cases.filter(c=>c.row.missed).map(c=>c.row.hand);
  eq(fail,prior?['left','right']:[]);
  if(prior)eq(hash,'2415272ec8abae2e3834936e3ee003a570c93b81469db90c966ab02222048ee6');
  else eq(hash,'1b7889195001f441d6ba7fc2c77db29d503c36340c9f0be0cfc626c6630e091a');
  const outcome={summary,pin,cases,hash,boundary,guards};
  const raw=JSON.stringify(outcome)+'\n';
  if(op==='--save')write(file,gzipSync(raw,{level:9}),{flag:'wx'});
  const bytes=read(file);eq(gunzipSync(bytes).toString(),raw);
  console.log('Game',id,'switch sample digest',hash,'report',sha(bytes));
  for(const {row:r} of cases)console.log(r.hand,r.extra,r.gap,r.held.map(Number).join(''),r.missed?'MISS':'click');
  const missed=boundary.filter(c=>c.row.missed);
  eq(missed.length,prior?4:0);
  console.log('S14',12-fail.length,'of',cases.length,'clicked; extended',boundary.length-missed.length,'of',boundary.length,'clicked;',guards.length,'guards');
  if(fail.length){console.log('R469: missed second pull on both hands.');process.exitCode=2;}
}finally{await server.close();site.clean();}
