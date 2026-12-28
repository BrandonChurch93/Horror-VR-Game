// R799. Keep the whole controller route and night, both head movements
// and the prior front. Change only the steel in the disposable scene.
// node --max-old-space-size=3900 tools/lib/burst-test.mjs turn|heard|solid
// ... escape|pull|push|search
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {fixtures} from './firstlight-run.mjs';
import {take} from './firstlight-input.mjs';
import {verify} from './firstlight-check.mjs';
import {lab} from './matins-room.mjs';
import {replay as exit} from './evensong-run.mjs';
import {replay as diversion} from './louvre-run.mjs';
import {mount,breach} from './burst-front.mjs';

const {scanner,ranges,report}=await import('./burst-check.mjs');
const eq=assert.deepStrictEqual,reset='d6582a2b01814ddc22dfb17804fc8d3f6d70fa2e87210b6b17fc652a18e64f56';
const tapes={
  heard:'4357f47bbaaad01d6b3ed5046b66b4dd806a366a786dfa40dce0c40b1b06802b',
  turn:'208c5d90b49c65f51c494396116bb3397e1f3283afb4de9d02bddd4a76074334',
  clear:'c9939536d0c88400a9fce150808f83601831da44f62fe28c5737985427b0962b',
  hush:'5a2dcd5da57bf9a168d308f0dd6ecc92625ef31fec5a2d5d3ac2f9fe75b4b8fc',
  right:'785c53a72324bb286b3a70fb1187e47b9d8b5c2260be68e5001ab45f0459095c',
  left:'f46bd607f59e0ae150f459a4921e98dc9535f2d1fab5579d807158e5a4f3cb1f'
};
const reference={
  turn:['a8344f7e93f713a9d2097e9cd42486e027c0c2a76f6ed7747645b77a1379c937',
    'a349167302048295d1dc907a653a5b0d8794f12d56679580f52544008fcabf73'],
  heard:['fd3ed61344bbc72875440e15d96745e8af507564471ec79a2820a2372d2004fd',
    '5438ba40d68e5eea47b1c006001c2b7ee0dd8b44b7d5b2af58e5b64fee0b6bb4']
};
const stamp='af042dda8a531046ab3b865ed57b9e87f2fd475ea7c8b17e6bd28371862d7548';
const anchor=[35895,'c0','c3','c6','c9','c12','c18','c21','c84'];
const mark=ctx=>ctx.phase==='night'?ctx.k:'c'+ctx.elapsed;
const heads=eyes=>eyes.map(e=>e.m.clear-(e.leak.head??0));
const clear=r=>heads(r.eyes).every(Boolean);
const some=r=>r.eyes.every(e=>e.visible>Object.values(e.leak).reduce((a,b)=>a+b,0));
const witnesses=rows=>Object.fromEntries(['contacts','room','prop','control'].map(k=>[k,report(rows,k)]));
const lenses=rows=>({box:ranges(rows,r=>r.envelope.length),mesh:report(rows,'lenses'),
  exposed:ranges(rows,r=>!r.covered&&Object.keys(r.lenses).length)});

// Separate trigger truth table, including interrupted entry, other
// lockers, unhidden guard and the wrong pursuer. No game edits.
function gate(){
  let n=0;
  for(const phase of ['night','caught','dawn','title'])for(const code of ['H22','H23'])
    for(const mode of ['hidden','entering','free','exiting'])for(const who of ['listener','lamp','statue']){
      const game={body:{state:{phase:mode,hidden:0},hides:[{code}]},caught:()=>({who})};
      if(breach({phase,game})){
        eq([phase,mode,code,who],['caught','hidden','H22','listener']);n++;
      }
    }
  eq(n,1);
}
gate();
function evidence(key,model,scan,rows,prior,pull){
  const night=rows.filter(r=>r.phase==='night'),caught=rows.filter(r=>r.phase==='caught'),live=caught.slice(0,85);
  const hidden=night.filter(r=>r.slot),open=hidden.filter(r=>!r.fade),turn=key==='turn';
  const shots=Object.fromEntries(prior.map(([tag,old])=>{
    const r=rows.find(r=>(r.phase==='night'?r.step:'c'+r.elapsed)===tag);
    return [tag,[heads(old),heads(r.eyes),r.eyes.map(e=>e.m.steel),r.eyes.map(e=>e.leak.head??0)]];
  }));
  eq([model.proof.stamp,model.proof.counts,model.proof.probes],[stamp,[481,700,406],102]);
  eq([night.length,hidden.length,open.length,caught.length,hz],[120,45,28,86,60]);
  eq([hash(rows.map(r=>r.view)),hash(rows.map(r=>r.actor))],reference[key]);
  eq([scan.arc.length,scan.between.length,prior.length],[13,84,anchor.length]);
  eq(scan.arc.filter((_,i)=>i%3===0).map(r=>r[1]),[0,14.0625,45,75.9375,90]);
  for(const [i,r] of night.entries()){
    eq([r.step,!!r.slot,r.angle],[35776+i,i>=75,0]);
    if(r.slot)eq(r.slot.slice(0,2),[1.22,1.24]);
  }
  for(const [i,r] of caught.entries()){
    eq([r.elapsed,r.fade,r.slot,r.grips],[i,+(i>=85),null,[]]);
    if(i>=12)eq(r.angle,90);
  }
  const detail=witnesses(live);
  const record={key,series:hash(rows),inputGrip:pull,entry:report(night,'contacts'),lenses:lenses(night),black:ranges(night,r=>r.fade===1),
    partial:ranges(night,r=>r.fade>0&&r.fade<1),approach:ranges(open,clear),any:ranges(open,some),
    blocked:ranges(open,r=>r.eyes.some(e=>e.m.grip)),shots,
    stereo:ranges(live,clear),obscured:ranges(live,r=>r.eyes.some(e=>e.m.steel)),
    reverse:ranges(live,r=>r.eyes.some(e=>e.leak.head)),sweep:hash(scan.between),arc:hash(scan.arc),
    extra:report(caught,'adjacent'),near:[...new Set(caught.map(r=>JSON.stringify(r.neighbours)))],...detail};
  eq(record.black,[[35776,35850]]);eq(record.partial,[[35851,35867]]);
  eq(shots[35895][0],turn?[972,1236]:[1977,2568]);
  eq(shots.c18.slice(0,2),[turn?[19480,18413]:[24200,24212],[27596,27618]]);
  eq(record.stereo,[[0,84]]);
  eq(record.control['head/front'][0],[[turn?20:21,84]]);
  eq(record.control['hand: left/front'][0],[[0,84]]);
  eq(report(caught,'contacts'),{});eq(record.extra,{});
  eq(scan.between.filter(([,c,a])=>Object.keys(c).length||Object.keys(a).length),[]);
  return record;
}
export async function track(f,key,save=()=>{},want=[]){
  assert(['turn','heard'].includes(key));
  const plan=take(key),rows=[],prior=[],pre=[],model=mount(f.stock);
  try{
    const scan=scanner(model);
    const result=await verify(f,plan,ctx=>{
      const {k,phase,elapsed}=ctx;
      if(phase==='night'&&k>=plan.m.take&&k<plan.m.enter){
        pre.push(scan.measure(ctx,{depth:false}).row);return;
      }
      if(!(phase==='night'&&k>=plan.m.enter||phase==='caught'&&elapsed<=85)){
        model.drive(ctx);return;
      }
      const tag=mark(ctx),pixels=want.includes(tag),before=anchor.includes(tag);
      const data=scan.measure(ctx,{check:before||[35776,35851,35868,35881].includes(k),before,pixels});
      rows.push(data.row);
      if(before)prior.push([tag,data.original.eyes]);
      if(pixels)save(tag,data);
    });
    eq([result.full,result.restart,result.finish,result.stop],[tapes[key],reset,'caught',35896]);
    eq(pre.length,plan.m.enter-plan.m.take);
    const record=evidence(key,model,scan,rows,prior,report(pre,'contacts'));
    return {record,result,proof:model.proof,arc:scan.arc,rows};
  }finally{model.restore();}
}
async function solidFront(){
  const f=await fixtures(),model=mount(f.stock,{slot:false}),rows=[];
  try{
    const scan=scanner(model),q=await verify(f,take('turn'),ctx=>{
      if(ctx.phase==='caught'&&ctx.elapsed<=85)rows.push(scan.measure(ctx,{depth:false}).row);
    });
    const mid=scan.between.filter(([,c])=>Object.keys(c).length);
    const hit=report(rows,'contacts');
    eq([q.full,q.restart,rows.length,scan.between.length,mid.length],[tapes.turn,reset,86,84,16]);
    eq(Object.keys(hit),['hand: left/linked']);eq(hit['hand: left/linked'][0],[[0,2]]);
    eq([mid[0][0],mid.at(-1)[0]],[.125,2.25]);
    eq(report(rows,'adjacent'),{});
    console.log('No opening',model.proof.stamp,JSON.stringify(hit),JSON.stringify(mid.map(r=>r[0])));
  }finally{model.restore();}
}
// Both grips and the extra hand panel are meshes, not evidence of a
// second steel front. Report intersections with the steel separately
// inside and outside, and don't count presses from a projected image.
function control(model,scan,ctx,rows,marks){
  eq(model.drive(ctx),0);
  if(ctx.phase!=='night'||ctx.k<marks[0]||ctx.k>marks.at(-1))return;
  const {row}=scan.measure(ctx,{depth:false});
  eq(row.angle,0);rows.push(row);
}
function gripProof(rows,lo,hi){
  eq(rows.length,hi-lo+1);
  for(const [i,r] of rows.entries())eq(r.step,i+lo);
  const arc=name=>ranges(rows,r=>r.grips.includes(name));
  return {series:hash(rows),range:[lo,hi],outside:arc('way panel'),edge:arc('way edge'),
    inside:arc('way edge inside'),black:ranges(rows,r=>r.fade===1),
    contact:report(rows,'contacts'),lenses:lenses(rows),control:report(rows,'control')};
}
async function entry(mode){
  const f=await fixtures(),model=mount(f.stock);
  try{
    for(const code of mode==='escape'?['clear','hush']:['left','right']){
      const p=mode==='escape'?take(code):take('run',code),rows=[],scan=scanner(model);
      const {take:lo,hidden}=p.m,hi=hidden+18;
      const q=await verify(f,p,ctx=>control(model,scan,ctx,rows,[lo,hi]));
      eq([q.full,q.restart,q.finish,q.stop],[tapes[code],reset,'dawn',43186]);
      eq(q.hidden,code==='clear'?35836:code==='hush'?36121:34246);
      eq(q.ear,[[43185,-1,-60000000000,21,15.289758,19.4904,[]]]);
      const sample=gripProof(rows,lo,hi);
      assert(sample.outside.length&&sample.edge.length&&sample.inside.length);
      console.log('Survivor',code,q.out,q.full,q.hidden,q.stop,q.restart,JSON.stringify(sample));
    }
  }finally{model.restore();}
}
async function push(){
  const pool=await lab(),model=mount(pool);
  const refs={left:'f06e45aa4a58518d9d476e1e9be5507685a82b3a37de87751295a8f327743a27',
    right:'7fc3c966be085bc35d1121ed2761e10d2701e0a60fc070a59cffc432d34ca82c'};
  try{
    for(const hand of ['left','right']){
      const scan=scanner(model),rows=[],lo=42940,hi=43038;
      const q=await exit(pool,hand,'firm',ctx=>control(model,scan,ctx,rows,[lo,hi]));
      eq(q.press.slice(1,3).map(r=>[r[0],r[1],r[2],Math.round(r[3]),r[4]]),
        [[42963,true,false,149,7],[42964,true,true,150,8]]);
      eq([hash(q),q.free,q.firstClear,q.finish,q.stop],[refs[hand],43021,hi,'dawn',43186]);
      const sample=gripProof(rows,lo,hi);assert(sample.inside.length);
      console.log('Exit',hand,hash(q),JSON.stringify(q.press),q.free,q.firstClear,q.next,JSON.stringify(sample));
    }
  }finally{model.restore();}
}
async function search(){
  const pool=await lab(),model=mount(pool);
  try{
    const scan=scanner(model),rows=[],marks=[42466,42493,42496,42511,42514,42526,42556,42946,43096];
    const game=await diversion(pool,'left','still',ctx=>{
      eq(model.drive(ctx),0);
      const {k,phase}=ctx;
      if(phase!=='night'||!(k>=42481&&k<=42526||marks.includes(k)))return;
      const {row}=scan.measure(ctx,{check:marks.includes(k)});eq(row.fade,0);rows.push(row);
    });
    const pass=rows.filter(r=>r.step>=42481&&r.step<=42526);
    const refs=[game.game,game.body,game.actors,hash(rows.map(r=>r.view)),game.sound,game.next];
    eq(refs,[
      '94d92f9108e2506733cc9df8da7487a8df2920331def30bfd1aef8b9f10c57ba',
      '5e30b7346bf42ca9ee4c09584ffbe414214b2fa8cef0906ececf0e25b95e511a',
      'ea1a6b9eda4ad33416b5a0a26ac4d7edb4f2c814fb58f3c71ec40ab42a478dfe',
      '037a24edca8867b09e4646392afb6490229eb009afa0d14b995c9abc09b12405',
      '731e5eb1a3ce96ad63b55165b4e322efd2f5e5ce916e396c755abdc53d37b900',
      'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8'
    ]);
    eq([pass.length,game.stop],[46,43186]);
    const result={refs,series:hash(rows),any:ranges(pass,some),both:ranges(pass,clear),
      contact:report(pass,'contacts'),sample:pass.find(r=>r.step===42496).eyes.map(e=>[e.visible,e.m.clear,e.leak])};
    console.log('Diversion',JSON.stringify(result));eq(result.any,[[42481,42526]]);
  }finally{model.restore();}
}
async function gameplay(mode){
  if(mode==='search')return search();
  if(mode==='push')return push();
  assert(['escape','pull'].includes(mode));return entry(mode);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...extra]=process.argv.slice(2);eq(extra,[]);
  if(key==='solid')await solidFront();
  else if(['turn','heard'].includes(key)){
    const q=await track(await fixtures(),key);
    console.log('Verified',q.result.full,q.result.restart,JSON.stringify(q.proof));
    console.log('Summary',JSON.stringify(q.record));
  }else await gameplay(key);
}
