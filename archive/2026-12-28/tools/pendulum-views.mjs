// R812. Inspect the FIRST redraw to reach a mark in the unheld clock.
// The field of view, draw intervals and number of steps stay untouched.
// node --max-old-space-size=3900 tools/pendulum-views.mjs probe
// node --max-old-space-size=3900 tools/pendulum-views.mjs labels
// node --max-old-space-size=3900 tools/pendulum-views.mjs write|check out/work/pendulum569
import assert from 'node:assert/strict';
import {fixtures,series,verify} from './pendulum-check.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {mark} from './crossfire-run.mjs';
import {measure,margins,size as n} from './crossfire-depth.mjs';
import {plates} from './crossfire-views.mjs';
import {hash} from './lib/listener-walk.mjs';
const {details}=await borrow('../daybreak-depth',
  '9e14f15294ae7ed406038667aecf0d4d6a1bdbb4a17e577e13aba6febdcc0643','details');
const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const counts=(d,k)=>d.marks.map(m=>m.count[k]??0);
const near=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const features=/^(J6:|J11:|lamp:head|lamp:bulb|hand: left)/;
const shot=({p,k,phase,age})=>p.key+'/'+mark({k,phase,age});
const catchMarks=Array.from({length:19},(_,i)=>'c'+i);
const expected={
  nine15:'1c9b85b906fd118f6c19878263152452b36f7774aa1f8bfde1c86aa2ce01cd7a',
  nine14:'47139473979050296552a033e1a24b6a136852a069b3f5c61af06551dddbb19e',
  lost:'432c723b88305769865e882bc1a2ca056eb17f5b4d5ea2e284daca360334407e',
  outage:'a59f87dd36826b82d126d73eef127a5abd014d00bbe7ffffd31a0456f4c51a3a',
  pause:'1df4fdb7a24234fc6d39325309c6ce8120e685ca80be88e89d24c9ea1f1aa4d8',
  full:'8983a2b00a06ace3e2eb3c3700dfad942bb0b9635f0e3e35f271b744b4faea73'
};

async function inspect(f,key,marks,scan=false){
  const p=series(key,'right'),wanted=new Set(marks.map(m=>key+'/'+m));
  const read=measure(),test=margins(),found=new Map(),edges=[];
  eq([p.hand,p.query.xrlight,wanted.size],['right','left',marks.length]);
  const run=await verify(f,p,false,ctx=>{
    const {phase,age,state:s,game,vr}=ctx;
    if(scan&&phase==='caught'&&age<=18){
      const a=test(ctx,'lamp');
      edges.push([age,...a.map(({headPlane:h})=>h.max[1])]);
    }
    const id=shot(ctx);
    if(!wanted.delete(id))return;
    // The metal reader takes its outcome from the actual report.
    if(phase==='dawn')p.win=game.nights[0].win;
    const r=read({...ctx,details:details(ctx)}),d=r.notes;
    for(const role of ['lamp','listener'])eq(test(ctx,role),d.marks.map(m=>{
      const {rigPlane,headPlane}=m[role];return {rigPlane,headPlane};
    }));
    d.mark=id;d.advance=ctx.n;d.alpha=round(ctx.alpha);
    d.buttons=['J6','J11'].map(code=>{
      const v=s.fix.pieces[code];return [v.turn,v.pressed,v.target,v.use];
    });
    // Logical 'left' is the working glove, mirrored when the physical
    // right hand works. Its drawn bone need not equal the contact tip.
    eq([vr.hands.shapes.left.scale.x,s.hands.leftShown],[-1,true]);
    const input=vr.input.wish.hands.left;
    d.lost=input.gripLost;d.drawn=vr.hands.drawnAt().end.map(round);
    d.tip=s.fix.hand?.tip?.map(round)??null;
    d.delta=d.tip?round(near(d.drawn,d.tip)*1000):null;
    if(d.lost){
      eq(input.grip,input.pos);eq(d.tip,null);
      const [,pressed,,use]=d.buttons[ctx.k>31980?1:0];
      eq([pressed,use],[-1,false]);
    }
    found.set(id,r);
    if(phase==='caught'){
      console.log('Return',age,JSON.stringify(d.marks.map(m=>[
        m.lamp.shown,m.lamp.head[2],m.count['lamp:bulb']??0,m.bounds['lamp:head']??null])));
      return;
    }
    const parts=[...new Set(d.marks.flatMap(m=>Object.keys(m.count).filter(k=>features.test(k))))];
    console.log('View',id,JSON.stringify([d.advance,d.alpha,d.time,d.buttons,d.lost,d.drawn,d.tip,
      Object.fromEntries(parts.map(k=>[k,counts(d,k)])),d.marks.map(m=>m.lamp.shown)]));
  });
  eq([...wanted],[]);eq(run.stamp,expected[key]);
  const frames=[...found.values()].map(x=>x.notes);
  const rays=frames.reduce((a,d)=>a+d.marks.reduce((b,m)=>b+m.rays.length,0),0);
  if(edges.length){
    eq(edges.map(([age])=>'c'+age),catchMarks);
    // Only the negative margins prove exclusion. Use the sampled
    // geometry, not a positive margin, to prove the head's return.
    for(const [age,l,r] of edges){
      if(age<4)assert(Math.max(l,r)<-1e-6);
      else assert(Math.min(l,r)>1e-6);
    }
    console.log('Right plane',JSON.stringify(edges));
  }
  console.log('Depth',key,run.stamp,hash(frames),rays);
  return {found,rays,run,edges};
}

async function probe(){
  const f=await fixtures();
  for(const [key,marks] of Object.entries({
    nine15:[25410,25411,25497],nine14:[25409,25410,25411,25497,30916,30930,...catchMarks],
    lost:[25449,25455,25465,25501],outage:[32259,32265,32320,32551],
    pause:[32265],full:[25455,32265]
  }))await inspect(f,key,marks,true);
}
// First compare the raw recording, the world pose and both lenses.
// Grip tracking is deliberately not inferred from the ray or the glove.
function matched(a,b){
  for(const name of ['step','time','alpha','guard','heading','head','control','eyes','drawn','tip','lost'])
    eq(a[name],b[name],a.mark+' / '+b.mark+' '+name);
}
function identical(a,b){
  matched(a,b);
  const surface=d=>d.marks.map(m=>[m.mask,m.depth,m.raw]);
  eq(surface(a),surface(b));
}

// A 160 by 160, integer-aligned cut from the same coordinate in each
// measured eye. Only duplicate samples. Retain the whole signal, ring
// and all visible button samples; no crop for the approaching creature.
function detail(pair,d,number){
  eq(pair.length,6*n*n);
  if(number===1813)return pair;
  const [x,y,prefix]=number===1812?[224,456,'J11:']:[240,396,'J6:'];
  const w=160,z=4,stride=n*6,out=Buffer.alloc(pair.length);
  eq(w*z,n);assert(x>=0&&x+w<=n&&y>=0&&y+w<=n);
  for(const [eye,m] of d.marks.entries()){
    const tags=Object.keys(m.count).filter(k=>k.startsWith(prefix));
    assert(tags.length>=2);
    for(const k of tags){
      const [l,t,r,b]=m.bounds[k];
      assert(m.count[k]>0&&l>=x&&r<x+w&&t>=y&&b<y+w,d.mark+' '+k);
    }
    for(let j=0;j<w;j++){
      const s=(y+j)*stride+3*(x+eye*n),row=j*z*stride+3*eye*n;
      for(let i=0;i<w;i++){
        const p=s+3*i,start=row+3*z*i;
        out.fill(pair.subarray(p,p+3),start,start+3*z);
      }
      for(let q=1;q<z;q++)out.copy(out,row+q*stride,row,row+3*n);
    }
  }
  return out;
}

const spec=[
  [1810,'Right finger on 9 and the result of one extra redraw on the keypad in stereo depth at 4x',[
    ['nine15/25410','Finger on 9   /   Ring on Enter','Stereo depth 4×   ·   25410',true],
    ['nine15/25497','250 ms gap   /   Alarm off','Stereo depth 4×   ·   25497',true],
    ['nine14/25497','One more redraw   /   Alarm on','Stereo depth 4×   ·   25497',false]]],
  [1811,'Right hand losing tracking on Enter and finishing the repair in stereo depth at 4x',[
    ['lost/25449','Holding Enter','Stereo depth 4×   ·   25449',false],
    ['lost/25455','Grip lost   /   Count paused','Stereo depth 4×   ·   25455',true],
    ['lost/25501','Tracking back   /   Alarm off','Stereo depth 4×   ·   25501',false]]],
  [1812,'Lifting the right finger or losing tracking on Restart in stereo depth at 4x',[
    ['pause/32265','Finger lifted   /   Halfway','Stereo depth 4×   ·   32265',false],
    ['outage/32265','Grip lost   /   Halfway','Stereo depth 4×   ·   32265',true],
    ['outage/32551','Cameras restored','Stereo depth 4×   ·   32551',false]]],
  [1813,'The Lamplighter returning from the right after contact in stereo depth',[
    ['nine14/c0','Caught   /   Out of view','Stereo depth   ·   Contact',true],
    ['nine14/c4','First glimpse   /   Right edge','Stereo depth   ·   +4 steps',true],
    ['nine14/c17','Closing in','Stereo depth   ·   +17 steps',false]]]
];

const picks=spec.flatMap(([,,rows])=>rows.map(([s])=>s));
const takes=spec.map(([number,,rows])=>[number,hash(rows.map(([s])=>[s,expected[s.split('/')[0]]]))]);

// Read the same frame from both runs even when only one of two
// identical pictures will be printed. Never force an extra draw for
// observation: doing that is precisely what would change the result.
async function collect(){
  eq(new Set(picks).size,12);
  const f=await fixtures(),pool=new Map(),stamps=new Map();
  const controls=['nine14/25409','nine14/25410','nine14/25411','nine15/25411',
    'full/25455','full/32265','lost/25465','outage/32320',
    'nine14/30930','nine14/c1','nine14/c2','nine14/c3'];
  let rays=0;
  for(const key of Object.keys(expected)){
    const marks=[...picks,...controls].filter(s=>s.startsWith(key+'/')).map(s=>s.split('/')[1]);
    const pass=await inspect(f,key,marks,key==='nine14');
    stamps.set(key,pass.run.stamp);rays+=pass.rays;
    for(const [id,r] of pass.found){assert(!pool.has(id));pool.set(id,r);}
  }
  const read=id=>pool.get(id).notes;
  const a=read('nine15/25410'),b=read('nine14/25410');
  identical(a,b);matched(read('nine15/25411'),read('nine14/25411'));
  const extra=read('nine14/25409');
  eq([extra.advance,extra.alpha,extra.buttons[0]],[14,.25,[3,2,12/16,true]]);
  eq([extra.eyes,extra.control,extra.drawn,extra.tip],[b.eyes,b.control,b.drawn,b.tip]);
  eq([a.advance,b.advance],[15,1]);
  eq([a.buttons[0],b.buttons[0]],[[3,2,.75,true],[3,2,.75,false]]);
  eq([read('nine15/25411'),read('nine14/25411')].map(d=>[d.buttons[0][2],counts(d,'J6:ring')]),
    [[13/16,[59,59]],[12/16,[58,60]]]);
  for(const mark of ['30930','c0','c1','c2','c3']){
    const d=read('nine14/'+mark);
    eq(d.marks.map(m=>m.lamp.shown),[0,0]);
    for(const m of d.marks)eq(m.lamp.head[0],0);
  }
  for(const [id,normal,back,i] of [['lost/25455','full/25455','lost/25465',0],
    ['outage/32265','full/32265','outage/32320',1]]){
    const u=read(id),v=read(normal),w=read(back);
    eq([u.lost,v.lost,w.lost],[true,false,false]);
    eq([u.eyes,u.heading,u.guard,u.control],[v.eyes,v.heading,v.guard,v.control]);
    eq([u.buttons[i][2],w.buttons[i][2]],[v.buttons[i][2],v.buttons[i][2]]);
    eq([u.buttons[i][3],v.buttons[i][3],w.buttons[i][3]],[false,true,true]);
    eq([u.tip,w.drawn,w.tip],[null,v.drawn,v.tip]);
    eq([round(1000*near(u.drawn,v.drawn)),v.delta,w.delta],[52.265139,.352768,.352768]);
    console.log('Grip',id,JSON.stringify([u.drawn,v.drawn,w.drawn,
      round(1000*near(u.drawn,v.drawn)),v.delta,w.delta]));
  }
  for(const id of controls)assert(pool.delete(id));
  eq(pool.size,picks.length);
  console.log('Pairs',pool.size,'controls',controls.length,'rays',rays);
  return {pool,stamps};
}
async function page({pool,stamps},number,marks,accept){
  const frames=[],seen=[];
  for(const id of marks){
    const r=pool.get(id);assert(r&&pool.delete(id));
    const {notes:d}=r;eq(d.key,id.split('/')[0]);
    accept(r);frames.push(d);seen.push([id,stamps.get(d.key)]);
  }
  if(number===spec.at(-1)[0])eq(pool.size,0);
  return {stamp:hash(seen),frames};
}
function confirm(number,frames){
  const [a,b,c]=frames;
  const pixels=k=>frames.map(d=>counts(d,k));
  if(number===1810){
    matched(b,c);
    eq(frames.map(d=>d.buttons[0]),[[3,2,12/16,true],[-1,-1,1,false],[3,-1,15/16,false]]);
    eq(pixels('J6:9'),[[37,41],[56,63],[56,63]]);
    eq(pixels('J6:ring'),[[58,60],[0,0],[49,50]]);
    eq(pixels('J6:dim'),[[480,480],[0,0],[507,512]]);
    eq(pixels('J6:green'),[[0,0],[512,517],[0,0]]);
  }else if(number===1811){
    eq(frames.map(d=>d.lost),[false,true,false]);
    eq(frames.map(d=>d.buttons[0]),[[3,3,13/16,true],[3,-1,13/16,false],[-1,3,1,true]]);
    eq(pixels('J6:enter'),[[25,28],[0,0],[34,37]]);
    eq(pixels('J6:ring'),[[21,26],[16,11],[0,0]]);
    eq(pixels('J6:green'),[[0,0],[0,0],[486,499]]);
  }else if(number===1812){
    eq([a.step,a.time,a.eyes,a.heading,a.guard],[b.step,b.time,b.eyes,b.heading,b.guard]);
    eq(frames.map(d=>d.lost),[false,true,false]);
    eq(frames.map(d=>d.buttons[1]),[[0,-1,.5,false],[0,-1,.5,false],[-1,0,1,true]]);
    eq(pixels('J11:restart'),[[224,224],[14,28],[135,146]]);
    eq(pixels('J11:ring'),[[123,123],[46,24],[0,0]]);
    eq(pixels('J11:green'),[[0,0],[0,0],[1785,1786]]);
  }else{
    eq(number,1813);
    for(const d of frames)eq([d.phase,d.step,d.time,d.shell],['caught',30931,515.5,false]);
    eq(frames.map(d=>d.age),[0,4,17]);
    eq(frames.map(d=>d.marks.map(m=>m.lamp.shown)),[[0,0],[5110,9290],[54561,55583]]);
    eq(pixels('lamp:head'),[[0,0],[165,1778],[32916,32752]]);
    eq(pixels('lamp:bulb'),[[0,0],[0,833],[512,793]]);
    eq(b.marks.map(m=>m.bounds['lamp:head']),[[634,373,n-1,414],[611,353,n-1,441]]);
  }
}
if(process.argv[2]==='probe')await probe();
else await plates(spec,takes,collect,page,confirm,detail);
