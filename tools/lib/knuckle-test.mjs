// R800. Title through report and fresh Night 2, not jumps to poses.
// node --max-old-space-size=3900 tools/lib/knuckle-test.mjs left|right|clear|hush|turn|heard|exitL|exitR|search
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {fixtures} from './firstlight-run.mjs';
import {take} from './firstlight-input.mjs';
import {verify} from './firstlight-check.mjs';
import {lab} from './matins-room.mjs';
import {replay as leave} from './evensong-run.mjs';
import {replay as divert} from './louvre-run.mjs';
import {mount,borrow,driver} from './knuckle-front.mjs';
import {scanner,ranges,report} from './knuckle-check.mjs';

const eq=assert.deepStrictEqual;
const {tapes,reference,reset,heads,clear,some}=await borrow('burst-test',
  'dc798842d871bf9977b79770b48df61e8eae4c599d1179cdf8005fde0fb7a1a6','tapes,reference,reset,heads,clear,some');
const exits={exitL:'f06e45aa4a58518d9d476e1e9be5507685a82b3a37de87751295a8f327743a27',
  exitR:'7fc3c966be085bc35d1121ed2761e10d2701e0a60fc070a59cffc432d34ca82c'};
const look=[42466,42493,42496,42511,42514,42526,42556,42946,43096];
const summary=rows=>Object.fromEntries(['steel','grip','other','room','frame','gear','lenses'].map(k=>[k,report(rows,k)]));
const spans=(rows,name)=>ranges(rows,r=>r.removed.includes(name));
// Exercise the one-step latch independently of the replay. Neither
// a refused use, leaving focus nor starting again may prime a fold.
function releaseTest(){
  let n=0;
  for(const mode of ['in','out'])for(const open of [true,false])
    for(const spent of [true,false])for(const reset of ['keep','away','restart']){
      const drive=driver(),entry=mode==='in',code='H22',body={hides:[{code}],
        state:entry?{hidden:-1,phase:'free'}:{hidden:0,phase:'hidden'}};
      const grip={open,mode,code,d:(entry?.2:.15)-(spent?0:.001),rest:[21.05,1.32,39.15]};
      const step=(k,held,phase='night')=>drive({k,phase,game:{body},
        state:{way:{drawn:held===null?null:{...grip,held,spent:held&&spent}}}}).fold;
      eq(step(0,true),0);eq(step(1,true),0);
      if(reset!=='keep')eq(step(2,null,reset==='restart'?'title':'night'),0);
      eq(Math.abs(step(3,false)),0); // the entry turn starts at -0
      const a=step(4,false);
      eq(a!==0,open&&spent&&reset==='keep');if(a)eq(Math.sign(a),entry?-1:1);
      n++;
    }
  return n;
}
eq(releaseTest(),24);
// Recheck the full takes without the private picture/transport scripts.
// Known bad contacts are positive controls, not clearance claims. In the
// draw list "left" is the working glove, regardless of controller side.
export function checkTake({key,proof,grip:g,caught:c},rim=false){
  if(rim){
    if(key==='exitL'){
      eq(Object.keys(g.steel),['hand: left/centre']);
      eq(g.steel['hand: left/centre'][0],[[42975,42975]]);
    }
    return;
  }
  eq(proof.stamp,'986d467e436bea58369af3b6ee540244ec89547d428ecf1b62e970a5fa7e5a13');
  for(const field of ['steel','other','frame','lenses','gear'])eq(g[field],{},key+' '+field);
  if(key==='search'){
    eq([g.grip,g.held,g.folded,g.distanceMM],[{},[],[],[0,0,0]]);
    return;
  }
  const exit=Object.hasOwn(exits,key),handle='hand: left/'+(exit?key==='exitL'?'push0':'push1':'pull');
  eq(Object.keys(g.grip),[handle]);eq(g.grip[handle][0].length,1);
  const [[a,b]]=g.grip[handle][0],[[take,last]]=g.held,[[first,end]]=g.folded;
  assert(a<take&&last<b&&last<first&&first<g.black[0][0]&&end<g.black[0][1]);
  if(exit)eq([a,take,last,b],[42925,42940,42966,42971]);
  if(!['heard','turn'].includes(key)){eq(c,null);return;}
  const turned=key==='turn';
  for(const field of ['steel','other','frame','grip'])eq(c[field],{},key+' catch '+field);
  eq([c.stereo,c.sweep[0],c.substepHits],[[[0,84]],84,[]]);
  eq(c.approach,[[turned?35883:35889,35895]]);
  eq(c.gear[turned?'jaw/hand: left':'jaw/torch'][0],turned?[[18,20]]:[[20,21]]);
}
function evidence(rows){
  const hold=rows.filter(r=>r.gripError!==null);
  const r={steps:[rows[0].step,rows.at(-1).step],count:rows.length,series:hash(rows),
    held:ranges(rows,r=>r.gripError!==null),maxErrorM:hold.length?Math.max(...hold.map(q=>q.gripError)):null,
    distanceMM:[0,1,2].map(i=>Math.max(...rows.map(r=>r.travel[i]))),
    removed:{panel:spans(rows,'way panel'),edge:spans(rows,'way edge'),inside:spans(rows,'way edge inside')},
    folded:ranges(rows,r=>r.fold!==0),full:ranges(rows,r=>Math.abs(r.fold)===72),
    black:ranges(rows,r=>r.fade===1),...summary(rows)};
  return r;
}
function catchRecord(key,rows,extra){
  const lead=rows.filter(r=>r.phase==='night'&&r.step>=35776);
  const burst=rows.filter(r=>r.phase==='caught'),live=burst.filter(r=>r.elapsed<85);
  const shaded=lead.filter(r=>!r.fade),series=[...lead,...burst];
  eq([lead.length,shaded.length,burst.length,live.length,extra.length],[120,28,86,85,84]);
  eq([hash(series.map(r=>r.view)),hash(series.map(r=>r.actor))],reference[key]);
  eq(lead.map(r=>r.step),Array.from({length:120},(_,i)=>35776+i));
  eq(burst.map(r=>r.elapsed),Array.from({length:86},(_,i)=>i));
  eq(burst.slice(0,13).filter((r,i)=>i%3===0).map(r=>r.burst),[0,14.0625,45,75.9375,90]);
  for(const r of burst)eq([r.fade,r.slot,r.removed,r.fold],[+(r.elapsed===85),false,[],0]);
  const record={series:hash(series),last:heads(lead.at(-1).eyes),approach:ranges(shaded,clear),
    stereo:ranges(live,clear),views:[0,3,6,9,12,18,21,84].map(j=>[j,...heads(live[j].eyes)]),
    sweep:[extra.length,hash(extra)],substepHits:extra.filter(v=>['frame','other','steel','grip'].some(k=>Object.keys(v[k]).length)),
    ...summary(burst)};
  eq(record.stereo,[[0,84]]);return record;
}
function diversionRecord(game,rows){
  const refs=[game.game,game.body,game.actors,hash(rows.map(r=>r.view)),game.sound,game.next];
  eq(refs,[
    '94d92f9108e2506733cc9df8da7487a8df2920331def30bfd1aef8b9f10c57ba',
    '5e30b7346bf42ca9ee4c09584ffbe414214b2fa8cef0906ececf0e25b95e511a',
    'ea1a6b9eda4ad33416b5a0a26ac4d7edb4f2c814fb58f3c71ec40ab42a478dfe',
    '037a24edca8867b09e4646392afb6490229eb009afa0d14b995c9abc09b12405',
    '731e5eb1a3ce96ad63b55165b4e322efd2f5e5ce916e396c755abdc53d37b900',
    'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8'
  ]);
  const pass=rows.filter(r=>r.step>=42481&&r.step<=42526);
  eq([pass.length,game.stop,ranges(pass,some)],[46,43186,[[42481,42526]]]);
  assert(rows.every(r=>!r.fold&&!r.burst&&!r.fade));
  return {refs,any:ranges(pass,some),both:ranges(pass,clear),
    sample:pass.find(r=>r.step===42496).eyes.map(e=>[e.visible,e.m.clear,e.leak])};
}
export async function run(key,save=()=>{},want=[],{rim=false,picturesOnly=false}={}){
  const exit=Object.hasOwn(exits,key),search=key==='search',catching=Object.hasOwn(reference,key);
  assert(exit||search||Object.hasOwn(tapes,key),key);
  if(picturesOnly)assert(!search&&want.length>0);
  const f=exit||search?await lab():await fixtures(),model=mount(f.stock??f,{rim});
  try{
    const scan=scanner(model),rows=[],stored=[];
    const p=exit||search?null:['left','right'].includes(key)?take('run',key):take(key);
    const first=exit?42940:p?.m.take,lo=first-32,hi=exit?43038:catching?35895:p?.m.hidden+18;
    function see(ctx){
      const {phase,k,elapsed}=ctx,night=phase==='night';
      if(search?(!night||!(k>=42481&&k<=42526||look.includes(k))):
        !(night&&k>=lo&&k<=hi||catching&&phase==='caught'&&elapsed<=85))return;
      const t=night?k-first:'c'+elapsed;
      // The picture pass still plays the entire tape. Step the drive
      // on every sample but only rebuild triangle sets at the selected
      // times. Its output is not a substitute for the dense test run.
      if(picturesOnly&&!want.includes(t)){model.drive(ctx);return;}
      const depth=search||catching&&(!night||k>=35868);
      const check=search?look.includes(k):depth&&[35868,35895].includes(k)&&night||
        !night&&[0,9,12,18,21,84].includes(elapsed);
      const data=scan.measure(ctx,{depth,check,pixels:!night&&want.includes(t),substeps:!picturesOnly});
      rows.push(data.row);
      if(want.includes(t)){stored.push(t);save(t,data);}
    }
    let game,path;
    if(exit){
      game=await leave(f,key==='exitL'?'left':'right','firm',see);
      const push=game.press.slice(1,3).map(r=>[r[0],r[1],r[2],Math.round(r[3]),r[4]]);
      eq(push,[[42963,true,false,149,7],[42964,true,true,150,8]]);
      eq([hash(game),game.free,game.firstClear,game.finish,game.stop],[exits[key],43021,hi,'dawn',43186]);
      path={full:hash(game),push,free:game.free,clear:game.firstClear,stop:game.stop,restart:game.next};
    }else if(search){
      game=await divert(f,'left','still',see);
      path=diversionRecord(game,rows);
    }else{
      game=await verify(f,p,see);
      eq([game.full,game.restart,game.finish,game.stop],
        [tapes[key],reset,catching?'caught':'dawn',catching?35896:43186]);
      eq(game.hidden,catching?35851:key==='clear'?35836:key==='hush'?36121:34246);
      path={full:game.full,hidden:game.hidden,out:game.out,stop:game.stop,finish:game.finish,restart:game.restart};
    }
    eq(stored,want);
    if(picturesOnly)return {key,proof:model.proof,path,selected:rows.map(({lenses,...pose})=>hash(pose))};
    const night=rows.filter(r=>r.phase==='night'),grip=evidence(night);
    if(!search){
      eq(night.length,hi-lo+1);
      for(const [i,r] of night.entries())eq(r.step,lo+i);
      eq(grip.distanceMM,exit?(key==='exitL'?[0,150,0]:[0,0,150]):[200,0,0]);
      assert(grip.removed.panel.length&&grip.removed.edge.length&&grip.removed.inside.length);
      assert(grip.held.length&&grip.maxErrorM<1e-8);
      eq(grip.black,exit?[[42976,43020]]:[[p.m.enter,p.m.hidden-1]]);
    }
    const caught=catching?catchRecord(key,rows,scan.extra):null;
    const frames=exit?[0,24,33,35]:[0,49,60,'c9','c20','c21'];
    const selected=Object.fromEntries(rows.flatMap(({lenses,...pose})=>{
      const tag=pose.phase==='night'?pose.step-first:'c'+pose.elapsed;
      return frames.includes(tag)?[[tag,hash(pose)]]:[];
    }));
    return {key,proof:model.proof,path,grip,caught,selected};
  }finally{model.restore();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,profile,...extra]=process.argv.slice(2);eq(extra,[]);assert(!profile||profile==='rim');
  const record=await run(key,undefined,[],{rim:profile==='rim'});
  checkTake(record,profile==='rim');
  console.log('Record',key,hash(record),JSON.stringify(record));
}
