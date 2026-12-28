// R798. Test the loaded GLB in a new game each time, before and after
// fitting the same vent bank with two different divider widths.
// node --max-old-space-size=3900 tools/lib/grille-test.mjs turn 12
// ... heard|turn 0|80|12   or   ... escape|push|pull|search
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {fixtures} from './firstlight-run.mjs';
import {take} from './firstlight-input.mjs';
import {verify} from './firstlight-check.mjs';
import {lab} from './matins-room.mjs';
import {replay as exit} from './evensong-run.mjs';
import {replay as diversion} from './louvre-run.mjs';
import {reader as louvre} from './louvre-sight.mjs';
import {fit} from './grille-front.mjs';
import {scanner,ranges} from './grille-sight.mjs';

const eq=assert.deepStrictEqual;
const controls={
  heard:'4357f47bbaaad01d6b3ed5046b66b4dd806a366a786dfa40dce0c40b1b06802b',
  turn:'208c5d90b49c65f51c494396116bb3397e1f3283afb4de9d02bddd4a76074334',
  clear:'c9939536d0c88400a9fce150808f83601831da44f62fe28c5737985427b0962b',
  hush:'5a2dcd5da57bf9a168d308f0dd6ecc92625ef31fec5a2d5d3ac2f9fe75b4b8fc',
  right:'785c53a72324bb286b3a70fb1187e47b9d8b5c2260be68e5001ab45f0459095c',
  left:'f46bd607f59e0ae150f459a4921e98dc9535f2d1fab5579d807158e5a4f3cb1f'
};
const refs=[35851,35868,35881,35895,'c0','c18','c84'];
const label=ctx=>ctx.phase==='night'?ctx.k:'c'+ctx.elapsed;
const heads=r=>r.eyes.map(e=>e.m.clear);
const mix=r=>r.eyes.map(e=>[e.visible,e.m.solo,e.m.clear,e.m.fringe,e.m.steel,e.m.other,e.m.grip,e.m.black,e.leak.head??0]);
function summarize(rows,plan,mm){
  const night=rows.filter(r=>r.phase==='night'),catching=rows.filter(r=>r.phase==='caught');
  const hidden=night.filter(r=>r.slot),clear=hidden.filter(r=>!r.fade);
  eq([night.length,hidden.length,clear.length,catching.length],[120,45,28,86]);
  for(const [i,r] of night.entries()){
    eq([r.step,!!r.slot],[35776+i,i>=75]);
    if(r.slot)eq(r.slot.slice(0,2),mm?[1.22,1.24]:[1.328416,1.374455]);
  }
  for(const [i,r] of catching.entries())eq([r.elapsed,r.fade,r.slot],[i,+(i>=85),null]);
  eq([clear[0].step,clear.at(-1).step,hz],[35868,35895,60]);
  if(!mm){
    eq(heads(clear.at(-1)),plan.key==='turn'?[36,0]:[7,7]);
    eq(heads(catching[0]),plan.key==='turn'?[1875,1855]:[658,1414]);
    eq(heads(catching[18]),[27596,27618]);
  }else{
    // An opening is not a license to see through the back of the
    // front. This accounts for both faces even in the real-time pose.
    const turn=plan.key==='turn',narrow=mm===12;
    eq(heads(clear.at(-1)),turn?(narrow?[972,1236]:[211,599]):(narrow?[1977,2568]:[209,1069]));
    eq(heads(catching[18]),turn?(narrow?[19480,18413]:[17978,15887]):[24200,24212]);
  }
  const contact={};
  for(const k of new Set(catching.slice(0,85).flatMap(r=>Object.keys(r.contacts)))){
    const where=ranges(catching.slice(0,85),r=>r.contacts[k]);
    contact[k]=[where,catching[where[0][0]].contacts[k]];
  }
  const key=fn=>ranges(clear,r=>r.eyes.every(fn)),last=clear.at(-1);
  const record={look:plan.key,mm,series:hash(rows),cameras:hash(rows.map(r=>r.view)),
    motion:hash(rows.map(r=>r.actor)),black:ranges(night,r=>r.fade===1),
    partial:ranges(night,r=>r.fade>0&&r.fade<1),inFrame:key(e=>e.m.solo),
    glimpse:key(e=>e.m.clear||e.m.fringe),unobstructed:key(e=>e.m.clear),
    honest:key(e=>e.m.clear>(e.leak.head??0)),any:key(e=>e.visible),
    approachGrip:ranges(clear,r=>r.eyes.some(e=>e.m.grip)),
    last:last.eyes.map(e=>[e.m,e.seen.ear0??0,e.seen.ear1??0,e.seen.jaw??0,e.leak.head??0]),
    pose0:mix(catching[0]),lunge:mix(catching[18]),final:mix(catching[84]),
    catchHead:ranges(catching.slice(0,85),r=>heads(r).every(Boolean)),contact};
  eq(record.honest,mm?[[plan.key==='turn'?35883:mm===12?35889:35895,35895]]:[]);
  eq(record.approachGrip,[]);
  eq(record.catchHead,[[0,84]]);
  // Known failures, not a ship gate. Keep a positive control on the
  // intersection test: the static steel cuts the head on both paths.
  eq(contact['head/front'][0],[[plan.key==='turn'?20:21,84]]);
  eq(contact['hand: left/front'][0],[[0,84]]);
  return record;
}
export async function track(f,key,mm,save=()=>{},want=[]){
  assert(['heard','turn'].includes(key)&&[0,12,80].includes(mm));
  const p=take(key),rows=[],scan=scanner(),front=mm?fit(f.stock,mm/1000):null;
  try{
    const result=await verify(f,p,ctx=>{
      const {phase,k,elapsed}=ctx;
      if(!(phase==='night'&&k>=p.m.enter||phase==='caught'&&elapsed<=85))return;
      const tag=label(ctx),pixels=want.includes(tag);
      const data=scan(ctx,{pixels,check:refs.includes(tag)});
      rows.push(data.row);
      if(pixels)save(tag,data);
    });
    eq(result.full,controls[key]);
    const record=summarize(rows,p,mm);
    return {result,record,rows};
  }finally{front?.restore();}
}
// Do not use the catch to predict what is visible on a successful
// diversion. Replay the long throw on its own seed-19 route from title.
export async function search(pool,mm,save=()=>{},want=[]){
  assert([0,12].includes(mm));
  const scan=scanner(),front=mm?fit(pool,mm/1000):null,rows=[];
  const marks=[42466,42493,42496,42511,42514,42526,42556,42946,43096];
  try{
    // The earlier survey used 160 per eye AND included the partial
    // edge. Keep that measurement independent of the clear 640 grid.
    const read=await louvre(),survey=[],fringes=[];
    const game=await diversion(pool,'left','still',ctx=>{
      const {phase,k}=ctx;
      if(phase!=='night'||!(k>=42481&&k<=42526||marks.includes(k)))return;
      const d=scan(ctx,{pixels:want.includes(k),check:marks.includes(k)});
      eq(d.row.fade,0);rows.push(d.row);
      const coarse=read(ctx,160).notes;
      survey.push({phase,step:k,eyes:coarse.eyes.map(e=>[e.total,e.faded])});
      fringes.push({phase,step:k,eyes:d.row.eyes.map(e=>[e.visible,e.lost.rim??0])});
      if(marks.includes(k)){
        const q=read(ctx,640).notes;
        eq(q.eyes.map(e=>[e.total,e.faded]),fringes.at(-1).eyes);
        eq(q.view,d.row.view);
      }
      if(d.pair)save(k,d);
    });
    const pass=rows.filter(r=>r.step>=42481&&r.step<=42526);
    eq(pass.length,46);eq(game.stop,43186);
    const absent=ranges(pass,r=>r.eyes.every(e=>!e.visible));
    const honest=ranges(pass,r=>r.eyes.every(e=>e.m.clear>(e.leak.head??0)));
    const any=ranges(pass,r=>r.eyes.every(e=>e.visible));
    const blind=rs=>ranges(rs,r=>r.step>=42481&&r.step<=42526&&
      r.eyes.every(([core,rim])=>!core&&!rim));
    const oldGrid=blind(survey),fullGrid=blind(fringes);
    if(!mm){
      eq(oldGrid,[[42494,42513]]);
      eq(absent,[[42483,42514]]);
      eq(fringes.find(x=>x.step===42496).eyes,[[0,0],[0,0]]);
    }
    const contact=ranges(pass,r=>Object.keys(r.contacts).length);
    const proof={mm,absent,oldGrid,fullGrid,any,honest,contact,series:hash(rows),route:game.game,body:game.body,
      actor:game.actors,cameras:hash(rows.map(r=>r.view)),sound:game.sound,reset:game.next};
    return {proof,rows,samples:rows.filter(r=>marks.includes(r.step)).map(r=>[r.step,...mix(r)])};
  }finally{front?.restore();}
}
async function gameplay(mode){
  if(mode==='search'){
    const pool=await lab(),before=await search(pool,0),after=await search(pool,12);
    for(const k of ['route','body','actor','cameras','sound','reset'])eq(after.proof[k],before.proof[k],k);
    for(const r of [before,after]){
      console.log('Diversion',JSON.stringify(r.proof));
      console.log('Samples',JSON.stringify(r.samples));
    }
    return;
  }
  if(mode==='push'){
    const pool=await lab(),front=fit(pool);
    try{
      for(const hand of ['left','right']){
        const q=await exit(pool,hand,'firm');
        eq(q.press.slice(1,3).map(r=>[r[1],r[2],Math.round(r[3]),r[4]]),
          [[true,false,149,7],[true,true,150,8]]);
        eq([q.finish,q.stop],['dawn',43186]);
        console.log('Exit',hand,hash(q),JSON.stringify(q.press),q.free,q.firstClear,q.finish,q.next);
      }
    }finally{front.restore();}
    return;
  }
  assert(['escape','pull'].includes(mode));
  const f=await fixtures(),front=fit(f.stock);
  try{
    for(const code of mode==='escape'?['clear','hush']:['left','right']){
      const p=mode==='escape'?take(code):take('run',code),q=await verify(f,p);
      eq(q.full,controls[code]);
      eq([q.finish,q.stop],['dawn',43186]);
      // The recorder stores the very last rule tick even when the
      // Listener heard nothing. Do not confuse it with a noise event.
      eq(q.ear,[[43185,-1,-60000000000,21,15.289758,19.4904,[]]]);
      console.log('Survivor',code,q.full,q.hidden,q.stop,q.report,q.restart);
    }
  }finally{front.restore();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [k,width,...extra]=process.argv.slice(2);eq(extra,[]);
  if(width===undefined)await gameplay(k);
  else{
    const {result,record,rows}=await track(await fixtures(),k,Number(width));
    console.log('Verified',result.full,result.restart);
    console.log('Summary',JSON.stringify(record));
    console.log('Steps',JSON.stringify(rows.filter(r=>r.phase==='night'&&[35868,35881,35890].includes(r.step)).map(r=>[r.step,...mix(r)])));
  }
}
