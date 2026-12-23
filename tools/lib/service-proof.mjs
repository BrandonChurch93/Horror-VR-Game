// R614. Verify the same original walk and two reversible stick sweeps on
// the stock and candidate games. No gameplay state is set by this test.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {basename,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {network} from './tree-xr-valve-live.mjs';
import {packed} from './tree-xr-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {eye} from './court-crate.mjs';
import {build} from './glance-live.mjs';
import {modes,original,planFor} from './service-turn.mjs';
import {compile,compare} from './service-build.mjs';
import {letters,exposures,comparePhotos,summarize} from './service-eyes.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,j=JSON.stringify;
const control={right:'18aaaefd165865057e3a299064db76a82525dfac9741f178c4bab0539b2dc59f',
  left:'91a62ab86de41fb406fd3ab43a25f96c91883ee00092b63600614018abc95dc4',
  prefix:'e16c3f04b0c672c98bd8c592565f64d5115c41e34ed00e91f25afa05ec5462e9'};
const route=mode=>mode!=='prefix';
export function load(dir){
  const used=new Set(),get=name=>{
    eq(basename(name),name);assert(!used.has(name));used.add(name);
    const p=join(dir,name);eq(realpathSync(p),resolve(p));return read(p);
  };
  const bytes=get('visit.json.gz'),v=JSON.parse(gunzipSync(bytes));
  assert(packed(v).equals(bytes));
  return {v,visit:sha(bytes),get,done:()=>eq([...used].sort(),readdirSync(dir).sort())};
}
const switchLine=light=>(light==='left'?'Right':'Left')+' trigger: light switch (the breaker is out)';
// The trigger checks distance on the floor. The grip uses all three
// coordinates. Both are measured from the recorded active glove.
export function reach(v,key){
  assert(modes.includes(key));
  const get=(v,k)=>v.log.find(s=>s.game.steps===k);
  const sw=JSON.parse(read('data/map.json')).switches[6];
  eq(sw,{room:'corridor',x:31,y:12.8});
  eq([XR.hand.reach,XR.way.grip],[.35,.14]);
  const small=key==='prefix',works=key!=='left',at=small?4793:4845;
  const g=get(v,at);
  eq([g.game.focus,g.cur.code,g.wish.grab,g.near,g.pulses,g.game.phase],
    [{kind:'hide',i:8},'H9',true,works,+works,'free']);
  eq(v.log.filter(q=>q.pulses&&q.game.phase==='free').map(q=>q.pulses).every(n=>n===1),true);
  const d=Math.hypot(...g.hand.map((x,i)=>x-g.cur.rest[i]));
  eq(g.near,d<=XR.way.grip);
  eq(g.last,works?{code:'H9',mode:'in',kind:'take',open:true,step:at-2}:null);
  const enter=v.log.find(q=>q.game.phase==='entering')?.game.steps??null;
  // The grip request is consumed on a rules tick, not the next display.
  // Keep the two observed spacings (and refusal with the wrong hand).
  eq(get(v,at-1).intent.use,works);
  eq(enter,small?4801:works?4846:null);eq(v.log.at(-1).game.phase,works?'entering':'free');
  let trigger=null;
  if(!small){
    const t=get(v,4620);
    eq([t.game.focus,t.game.phase,t.wish.use,t.intent.use,t.breaker.dark],
      [{kind:'switch',i:6},'free',true,false,true]);
    for(let i=0;i<3;i++)assert(Math.abs(t.hand[i]-t.intent.hand[i])<1e-9);
    const metres=Math.hypot(t.hand[0]-sw.x,t.hand[2]-sw.y);
    assert(metres>XR.hand.reach);
    const sweep=v.log.filter(q=>q.game.steps>=4544&&q.game.steps<=4621);
    eq(sweep.length,78);
    eq(sweep.filter(q=>q.wish.use).map(q=>q.game.steps),[4620]);
    assert(sweep.every(q=>!q.intent.use&&q.breaker.dark&&q.game.phase==='free'));
    // 4544 ends the incoming stride; from 4545 there is no translation.
    eq(sweep[0].intent.move,[0,1]);
    const origin=sweep[1].head;
    for(const q of sweep.slice(1)){
      eq(q.intent.move,[0,0]);
      for(const x of ['x','y','z'])assert(Math.abs(q.head[x]-origin[x])<1e-5);
    }
    const yaw=[4544,4569,4594,4619].map(k=>get(v,k).head.yaw);
    for(const i of [0,1])assert(Math.abs(yaw[i]-yaw[i+2])<1e-5);
    trigger={hand:t.hand,metres,allowed:XR.hand.reach,used:t.intent.use,yaw};
  }
  const cues=v.beats.flatMap(b=>b.sounds);
  eq(cues.length,small?777:788);
  return {key,packets:v.log.length,last:v.log.at(-1).game.steps,beats:v.beats.length,sounds:cues.length,
    events:hash(cues),trigger,grip:{step:at,hand:g.hand,edge:g.cur.rest,metres:d,allowed:XR.way.grip,pulses:g.pulses,enter}};
}
export async function inspect(dir,plan,b){
  const {mode,liveAt,marks,omit,rows,code}=plan,dense=route(mode);
  const item=load(dir),{v,visit,get}=item;
  eq(network(v,b),{requests:123,distinct:122});
  eq([v.version,v.iwer,v.eye,v.query,v.program,v.commands,v.interruption],
    ['159.0.8154.6',driver,eye,plan.full.query,sha(code),control[mode],null]);
  assert(v.card.includes('SwiftShader'));eq(hash(rows),v.commands);
  eq(v.log.map(r=>r.controls),rows);
  eq(v.log.filter(r=>r.draws.omit).map(r=>r.i),omit);
  eq(v.shots.map(s=>s.index),liveAt);eq(v.shots.map(s=>s.step),marks);
  eq([v.log.length,v.beats.length,v.log.at(-1).game.steps],dense?[196,324,4854]:[121,321,4802]);
  const origin=v.log[2].clock;assert(Number.isSafeInteger(origin)&&origin>=60);
  let elapsed=-60,redraws=0;
  for(const [i,r] of v.log.entries()){
    elapsed+=rows[i].n;
    const k=Math.max(0,elapsed);
    eq([r.i,r.clock-origin,r.asked,r.nightSteps,r.game.steps,r.count,r.phase],
      [i,elapsed,k,k,k,v.log[0].count+i+redraws,i<2?'title':'night'],'clock '+i);
    if(liveAt.includes(i))redraws+=3;
    if(dense&&i>=94){
      assert(!r.draws.omit&&r.draws.canvas>0&&r.draws.error===0);
      eq(!!r.material,r.board?.wall===null);
      if(k<=4621){
        eq([k,r.prompt,r.light,r.wish.use,r.breaker.dark,r.controls[mode==='right'?'left':'right'].buttons[0]],
          [4544+i-94,switchLine(mode),mode,k===4620,true,+(k===4620)]);
      }
    }else if(!dense)eq(!!r.ink,liveAt.includes(i)&&r.board?.wall===null);
  }
  const ink=await letters(v,get),pictures=await exposures(v,get,dense);
  item.done();
  if(dense){
    eq(ink.filter(r=>r.k<=4621).length,78);
    assert(ink.some(r=>r.prompt.includes('Trolley under a dust sheet')));
  }else eq(ink.length,9);
  const metric=summarize(ink,eye);
  console.log('Distances',j(reach(v,mode)));
  console.log('Ink',mode,visit,j(metric));
  return {v,ink,pictures,metric,visit,origin};
}
export function yawSteps(v,dense,limit){
  const frames=v.log.filter(r=>r.game.steps>=4544&&r.game.steps<=4621);
  // In the original sparse visit the player has already walked out of
  // focus at 4587. Require that blank, not a fourth turn of the board.
  eq(frames.map(r=>r.game.steps),dense?Array.from({length:78},(_,i)=>4544+i):[4544,4568,4569,4587]);
  eq(frames.filter(r=>!r.board).map(r=>[r.game.steps,r.prompt,r.inside]),dense?[]:[[4587,null,null]]);
  const shifts=[];
  for(const [i,r] of frames.entries()){
    if(!i||!r.board)continue;
    const previous=frames[i-1],b=previous.board;
    // words.frame reads b.look at the current simulation step. The
    // displayed rig interpolates the previous and current step. The
    // player in this test has no independent headset yaw. Check both:
    // placement against the current look, clipping against the actual
    // displayed eyes in letters(). Neither changes the camera.
    const degrees=a=>Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*180/Math.PI;
    const look=r.game.yaw*Math.PI/180;
    const placement=degrees(look-b.yaw);
    const screen=degrees(r.head.yaw*Math.PI/180-b.yaw);
    eq(r.board.yaw!==b.yaw,placement>limit,'placement at '+r.game.steps);
    if(r.board.yaw!==b.yaw){
      assert(degrees(look-r.board.yaw)<1e-8);
      if(dense)console.log('Placement',r.game.steps,placement,'display',screen);
      shifts.push([r.game.steps,screen]);
    }
  }
  return shifts;
}
// XR launch may take different numbers of title frames. Normalize only
// that origin and the prompt's pose. All controls and all rules must match.
function stable(r,v){
  const {clock,count,board,inside,ink,material,...rest}=r;
  return {...rest,clock:clock-v.log[2].clock,count:count-v.log[0].count};
}
// The original acceptance run uses the exact R613 visit. For a repeat
// from a fresh checkout the title can last a different number of frames.
// Pin the normalized gameplay, every measured letter and all original
// and corrected photo bytes rather than requiring an archived .gz.
export function sameApproach(p){
  eq(p.mode,'prefix');
  eq(p.commands,control.prefix);
  eq(p.rules,'505516f8bfe55f1280fd51adea26e56b6d9a3a2118124f7f0fd14920b42f2c47');
  eq(p.inputs,'cbdd096f55cfaca900eaa074c69f83fd9ef0a781f977c715c69973c9e93e07e1');
  eq(p.stock.hash,'2b45e924ab89210d91a3e9f03fa069bb90c664d60ac6abded0591d1745ee8711');
  eq(p.candidate.hash,'d2d465c0942419fd662749fa965b6700b4f681f3693eb3446b80254316bf6bfc');
  eq(p.images,'eebba0a8e3a7cb3cef815ea032efa1e7ac357c6793f6905b1af8692d3a90998c');
}
export function pair(mode,a,b,repeat=false){
  if(repeat)eq(mode,'prefix');
  const dense=route(mode),test=s=>s.prompt===switchLine(mode);
  for(const key of ['device','before','first','final','query','card','commands','program','locator','beats'])
    eq(b.v[key],a.v[key],mode+' '+key);
  const changed=[];
  for(const [i,t] of b.v.log.entries()){
    const s=a.v.log[i];
    eq(stable(t,b.v),stable(s,a.v),mode+' controller packet '+i);
    if(j(s.board)!==j(t.board)||j(s.inside)!==j(t.inside)){
      assert(test(s)&&test(t)&&s.board&&t.board,'unexpected prompt movement at '+t.game.steps);
      for(const key of ['fits','wide','high','wall','small'])eq(t.board[key],s.board[key]);
      changed.push(t.game.steps);
    }
  }
  const poses=[yawSteps(a.v,dense,35),yawSteps(b.v,dense,22)];
  console.log('Turn',mode,j({poses,changed}));
  eq(b.ink.map(s=>[s.k,s.prompt,s.texture]),a.ink.map(s=>[s.k,s.prompt,s.texture]));
  eq(a.ink.filter(s=>!test(s)),b.ink.filter(s=>!test(s)));
  eq(b.metric.cuts,[]);eq(b.metric.ink,[]);
  assert(b.metric.eyes.every(q=>q.inkMargin>.001*eye));
  if(!dense){
    if(!repeat)eq(a.visit,original);
    eq(a.metric.cuts,[4568,4569]);
    eq(changed,[4568,4569]);eq(poses.map(p=>p.map(s=>s[0])),[[],[4568]]);
  }else{
    assert(a.metric.cuts.includes(4569)&&a.metric.cuts.includes(4619));
    eq(poses[0],[]);eq(poses[1].map(s=>s[0]),[4560,4593,4610]);
    for(const [,d] of poses[1])assert(d>21&&d<22);
  }
  const images=comparePhotos(a.pictures,b.pictures,eye,dense);
  const subset=a.ink.map((r,i)=>[r,b.ink[i]]).filter(([r])=>[4544,4559,4560,4568,4569,4592,4593,4619,4620,4621,4791,4845].includes(r.k));
  for(const [p,q] of subset)console.log('Margins',mode,p.k,j([p,q].map(r=>r.eyes.map(t=>[t.cut,t.inkOutside,t.margin*eye,t.inkMargin*eye]))));
  const proof={mode,before:a.visit,after:b.visit,commands:a.v.commands,program:a.v.program,
    packets:b.v.log.length,body:b.v.log.at(-1).game.steps,beats:b.v.beats.length,rules:hash(b.v.beats),
    inputs:hash(b.v.log.map(r=>stable(r,b.v))),origins:[a.origin,b.origin],poses,changed,
    stock:a.metric,candidate:b.metric,frames:images.length,identical:images.filter(s=>!s.moved).length,
    images:hash(images),imageChanges:images.filter(s=>s.moved).map(s=>s.k)};
  if(!dense)sameApproach(proof);
  console.log('Paired',mode,hash(proof),j(proof));return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,first,second,root,game,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(modes.includes(mode)&&['stock','pair','repeat'].includes(op));
  const plan=await planFor(mode),stock=await build(),a=await inspect(first,plan,stock);
  if(op!=='stock'){
    const next=await compile(root,game);
    eq(compare(stock,next),'068e8f13d9753d6415214b22dfb7091c4e6cb085bde2926c2f8271181d064bd8');
    const b=await inspect(second,plan,next);
    pair(mode,a,b,op==='repeat');
  }
}
