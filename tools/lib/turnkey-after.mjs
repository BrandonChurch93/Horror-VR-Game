// R721, controller rehearsal only. No off-screen continuation of the
// pictures: these are new title starts through the entire quiet visit.
// Stop the two approaches just before squeezing the third hiding place.
// node tools/lib/turnkey-after.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {cross,split,packets,dawn} from './effigy-route.mjs';
import {schedule} from './turnkey-live.mjs';
import {play} from './turnkey-play.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
export const first=958,start=38089;
const tape='7b344ea7f463a368c0a6ca030af67c06d59b57080c11cc4951e271fc26d074eb';
// The PA and phone now let go of use on the first step after credit,
// even when a single controller reading straddles the repair boundary.
export const movement='ecb3d9e3fb087626d867638e7528c8e6837d104f6e35776235f3e012e40a088f';
const calls='99678283aaf528b892653e6252f0b1eb5888c02ef8b7b62761fa9bb0e55be0ad';
const end=map.hides.find(x=>x.code==='H17');
eq([hz,per,split,dawn,end.ex,end.ey],[60,15,36259,43186,46.8,28.3]);
export const modes=['hold','run','sneak'];

export function afterCase(mode){
  assert(modes.includes(mode));
  const p=schedule('sneak'),{rows,timeline,labels,seed,query,hand,cover,next,opts}=p;
  const home=rows.at(-1);
  eq([rows.length,p.last,timeline.at(-1).k,hash(rows),seed],[first,start,start,tape,7]);
  for(const h of [home.left,home.right]){
    eq(h.axes.slice(2),[0,0]);assert(h.buttons.every(x=>!x));
  }
  let k=start;
  function send(row,label){
    assert(row.n>0&&row.n<=hz);
    k+=row.n;timeline.push({i:rows.length,k,label});rows.push(structuredClone(row));
    if(label){assert(!Object.hasOwn(labels,label));labels[label]=k;}
  }
  if(mode==='hold'){
    while(k<dawn)send({...home,n:Math.min(hz,dawn-k)},dawn-k<=hz?'hold-end':'');
  }else{
    // Import only the controls AFTER the earlier case, no seed, game
    // state, clock, saved player or pursuit data from the other night.
    const source=cross({pace:mode,light:false});
    eq({...source.rows[packets-1],n:home.n},home);
    const limit=source.labels['H17-ready'];
    for(const {i,k:at,label} of source.timeline.slice(packets)){
      if(at>limit)break;
      const row=source.rows[i];
      assert(!row.left.buttons[1]&&!row.left.buttons[4]&&!row.right.buttons[0]);
      send(row,label);eq(k-start,at-split);
    }
    eq(k,labels['H17-ready']);eq(k-start,limit-split);
  }
  eq(hash(rows.slice(0,first)),tape);
  return {rows,timeline,labels,seed,query,hand,cover,next,opts,mode,commands:hash(rows),last:k};
}

export function describe(v){
  const {plan:p,steps,events,beats,frames,summary:s}=v,{mode}=p;
  eq([s.tape,s.calls,s.steps,s.body,s.rules],[hash(p.rows),beats.length,steps.length,hash(steps),hash(beats)]);
  eq([hash(steps.slice(0,start)),hash(beats.filter(b=>b.step<start))],[movement,calls]);
  eq(events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),[['J9',314.5],['J2',359.5],['J7',632.75]]);
  const late=beats.filter(b=>b.step>=start),f=frames.at(-1),r=s.result;
  if(r){
    eq([r.endT,r.jobsFixed,r.faultsAtEnd,r.hides,r.win],[s.t,3,[],2,r.reason==='dawn']);
    eq([s.steps,s.t],[late.at(-1).step+1,late.at(-1).t]);
    if(r.win)eq([s.steps,s.t,r.caughtBy],[dawn,rules.night-rules.dt,null]);
    else eq(r.reason,'caught');
  }else eq(s.steps,p.last);
  let distance=0;
  for(let i=start;i<steps.length;i++){
    const [x,z,,,pace,phase,,flash,tablet,use]=steps[i],[px,pz]=steps[i-1];
    eq([phase,flash,tablet,!!use],['free',false,false,false]);
    if(pace!=='still')eq(pace,mode);
    const d=Math.hypot(x-px,z-pz);
    assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7);
    distance+=d;
  }
  if(mode==='hold')eq(distance,0);
  const closest=[];
  for(const [i,b] of late.entries()){
    eq([b.step,b.t,b.hidden,b.input.fix],[Math.ceil(start/per)*per+i*per,b.step/hz,-1,-1]);
    for(const [j,a] of b.actors.entries())if(!closest[j]||closest[j].d>a.direct)
      closest[j]={id:a.id,t:b.t,mode:a.mode,d:a.direct,path:a.path,sees:a.sees};
  }
  const offers=frames.filter(g=>g.k>start&&g.focus==='H17');
  return {mode,input:p.commands,packets:p.rows.length,target:p.last,steps:s.steps,t:s.t,meters:round(distance),
    end:[round(f.x),round(f.z),f.phase,f.focus??null,f.prompt??null],handle:f.cur?.code==='H17'?
      [f.cur.open,f.cur.held,f.cur.spent,round(f.cur.d)]:null,firstOffer:offers[0]?.k??null,
    outcome:r?.reason??'night',caughtBy:r?.caughtBy??null,win:r?.win??null,closest,
    events:events.filter(e=>e.step>=start&&e.type!=='aware'),
    body:s.body,rules:s.rules,late:late.length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const plans=modes.map(afterCase),{api}=await engine(),out=[];
  for(const p of plans){
    const a=describe(await play(api,p));out.push(a);console.log('Next',JSON.stringify(a));
  }
  console.log('Controller only',hash(out));
}
