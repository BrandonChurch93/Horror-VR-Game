// R614. No world edits. The first control is the literal R613 prefix.
// Two more visits walk to the same switch and turn the stick in both
// directions, one sample per step, once for each trigger assignment.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {prefix,record} from './glance-ink.mjs';
import {build} from './glance-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify,copy=structuredClone;
export const original='1f5ecad1227c0d4033b46841a449b5b26a7c39602145640d188d8354513c024e';
export const modes=['prefix','right','left']; // flashlight hand
export const marks=[4559,4560,4569,4592,4593,4619,4621,4845];
export const cue=[4544,4619]; // three 24-step turns, each ending with one released step

// Compiled into the existing observer, not into the game. Use the
// original display first. Switch layers ONLY on held, zero-time draws.
// Separating the two masks distinguishes a lost hand from a lost actor.
async function photograph(r,label,shot,probe){
  const state=G.night(),step=r.game.steps;
  const s={index:log.length-1,label,clock:r.clock,step,frames:[]};
  check(t.phase==='night'&&!r.draws.omit&&r.draws.canvas>0,'no live frame');
  check(state.creatures.map(c=>c.id).join(',')==='statue,lamp,listener','rig order');
  const packet=(f,p,mask,draws)=>{
    const a=f.state;
    for(const v of [a,p.state])check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
      v.game.steps===step&&v.game.phase===r.game.phase&&v.phase===r.phase&&v.views===2&&
      v.words.prompt===r.prompt&&v.way.pulses===r.pulses,'drift '+label);
    return {mask,draws,url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,rig:a.rig,
      torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines};
  };
  const live=packet(shot,probe,'live',r.draws);
  check(live.frame===r.count,'not the player view');
  s.frames.push(live);
  const off=(which,on)=>which==='actors'?[0,1,2].map(i=>X.leaveOut(i,on)):[X.handsOut(on)];
  const redraw=async mask=>{
    counter.begin(false);
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    return packet(f,p,mask,counter.read());
  };
  for(const key of ['actors','hands']){
    try{
      s[key]=off(key,true);
      check(s[key].every(n=>n>0),'empty '+key);
      s.frames.push(await redraw(key));
    }finally{
      check(JSON.stringify(s[key])===JSON.stringify(off(key,false)),'lost parts');
    }
  }
  const back=await redraw('restored');
  check(back.url===live.url&&JSON.stringify(back.gl)===JSON.stringify(live.gl),'restoration '+label);
  check(JSON.stringify(G.night())===JSON.stringify(state),'night advanced '+label);
  delete back.url;s.back=back;
  s.display={frame:r.count,gl:live.gl,identical:true};
  shots.push(s);
}

function steps(rows){
  let k=-60;
  return rows.map(({n})=>(k+=n));
}
function weave(p,light){
  const rows=copy(p.rows),[turn,stop]=rows.splice(95,2),tail=rows.splice(95);
  eq([turn.n,stop.n,turn.right.axes[2],stop.right.axes[2]],[24,1,-0.9603391885757446,0]);
  const stroke=direction=>{
    for(let tick=0;tick<turn.n;tick++){
      const q=copy(turn);q.n=1;q.right.axes[2]*=direction;
      rows.push(q);
    }
    rows.push(copy(stop));
  };
  stroke(1);stroke(-1);stroke(1);
  const use=copy(stop);use.left.buttons[0]=1;
  rows.push(use,copy(stop),...tail);
  // Physical hand poses, stick axes and stick clicks stay on their
  // original controllers. Only the trigger and grip roles swap.
  if(light==='left')for(const {left:l,right:r} of rows)for(const i of [0,1])
    [l.buttons[i],r.buttons[i]]=[r.buttons[i],l.buttons[i]];
  const times=steps(rows);
  eq([rows.length,times[2],times[94],times[169],times[170],times.at(-1)],[196,0,4544,4619,4620,4854]);
  eq(times.slice(94,172),Array.from({length:78},(_,i)=>4544+i));
  return rows;
}
export async function planFor(mode){
  assert(modes.includes(mode));
  const p=await prefix();
  if(mode==='prefix')return {...p,mode,marks:p.liveAt.map(i=>p.full.timeline[i].k)};
  const rows=weave(p,mode),times=steps(rows),liveAt=marks.map(k=>times.indexOf(k));
  assert(liveAt.every(i=>i>=94));
  const {full}=p,commands=hash(rows);
  const oldMarks=p.liveAt.map(i=>full.timeline[i].k);
  const from={...full.payload,rows:p.rows,marks:oldMarks,liveAt:p.liveAt,after:[]};
  const to={...from,rows,marks,liveAt};
  // Suppress repeated canvas writes only before this approach. The
  // switch, trigger, walking off and trolley are all drawn normally.
  const omit=p.omit.filter(i=>i<94);
  let code=p.code;
  const swap=(a,b)=>{eq(code.split(a).length,2,a.slice(0,75));code=code.replace(a,()=>b);};
  swap(j(from),j(to));
  swap('idle=new Set('+j(p.omit)+')','idle=new Set('+j(omit)+')');
  swap('r.light==="right"','r.light==='+j(mode));
  const start=code.indexOf('async function photograph('),end=code.indexOf('// As in the game session',start);
  assert(start>0&&end>start&&end<code.indexOf('async function frame('));
  code=code.slice(0,start)+photograph.toString()+'\n  const materials=new Map();\n  '+code.slice(end);
  // Keep the source PNG once per unique canvas, and the actual position
  // and scale every time. A new letter, even in one texel, makes a new key.
  swap('if(live&&r.board&&r.board.wall===null)r.ink=window.__readPrompt();',`
    if(i>=94&&r.board&&r.board.wall===null){
      const u=window.__readPrompt(),key=u.url;
      if(!materials.has(key)){materials.set(key,b.steps);r.ink=u;}
      const {url,...place}=u;
      r.material={step:materials.get(key),...place};
    }`);
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|hideEye|lightOut|feedAgain)\(/.test(code));
  return {mode,code,rows,commands,liveAt,omit,marks,full:{...full,query:{...full.query,xrlight:mode}}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,root,rev,...extra]=process.argv.slice(2);eq(extra,[]);
  const p=await planFor(mode);
  console.log('Service plan',mode,p.commands,sha(p.code),p.rows.length,p.liveAt,p.omit.length);
  if(op==='plan')assert(!dir&&!root&&!rev);
  else{
    assert(op==='record'&&dir&&!!root===!!rev);
    const b=root?await (await import('./service-build.mjs')).compile(root,rev):await build();
    console.log('Package',j(b.summary));
    await record(dir,p,b);
  }
}
