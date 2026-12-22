// R587. A rule hold, a projected oval, and visible light are different
// measurements. Compare actual stereo RGB at a stopped clock. Never use
// the dark diagnostic in the ordinary sequence or as a gameplay input.
import assert from 'node:assert/strict';
import {inventory,measurements} from './statue-return-pixels.mjs';
import {hash} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {apart} from './xr-booth-meter.mjs';
import {eye as n} from './hand-beam-route.mjs';
const eq=assert.deepEqual;
eq(n,640);

function space(s,m){
  eq(s.clearance.length,2);
  for(const [e,x] of s.clearance.entries()){
    eq([x.inside,x.cut,x.cutPart,x.lines,x.parts,s.parts],[[],0,null,144,8,11],s.label+' eye '+e);
    eq(x.joints,{meshes:1,triangles:436,corners:389,inside:'skin',shapes:8});
    assert(x.near>0&&x.nearest>x.near);
    if(x.nearest<m.closest){m.closest=x.nearest;m.at=[s.label,e,x.part];}
    m.lines+=x.lines;
  }
  m.groups++;
}

// At an identical pose and exposure require the normal draw to be
// restored both times. A changed pixel can be background or shadow.
// Count where the Statue's removal changes BOTH images by more than
// nine RGB-sum levels and also changes the response to the lamp.
export function lamp(s,d,b,r,on,dim,back){
  const {step:k,index,clock}=s;
  eq([s.label,r.torch.on,r.game.torch,r.phase,r.game.tablet,r.veil.dark],
    ['step-'+k,true,true,'night',false,0]);
  eq([d.step,d.index,d.clock,d.label,d.head,d.clearance,d.parts],
    [k,index,clock,'dim-'+k,s.head,s.clearance,s.parts]);
  eq([b.step,b.index,b.clock,b.label,b.head,b.clearance,b.parts,b.frames.length],
    [k,index,clock,'relit-'+k,undefined,undefined,undefined,1]);
  const dark=measurements(d,{...r,count:r.count+3,torch:{...r.torch,on:false}},dim);
  const a=s.frames[0],z=b.frames[0];
  eq([z.frame,z.mask,z.head,z.rig,z.torch,z.veil,z.catch,z.hide,z.edge,z.words,z.image.rgb,z.gl],
     [a.frame+6,false,a.head,a.rig,a.torch,a.veil,a.catch,a.hide,a.edge,a.words,a.image.rgb,a.gl]);
  eq([on.length,dim.length,back.length],[3,3,1]);
  assert(on[0].equals(back[0])&&on[0].equals(on[2])&&dim[0].equals(dim[2]));
  const change=apart(on[0],dim[0],n,[on[1],dim[1]]);
  const head=s.head.map((runs,e)=>{
    let overlap=0,distinct=0,lit=0;
    for(const [start,len] of runs)for(let j=start;j<start+len;j++){
      const k=3*((2*Math.floor(j/n)+e)*n+j%n);
      const sum=p=>p[k]+p[k+1]+p[k+2];
      const A=sum(on[0]),B=sum(dim[0]),C=sum(on[1]),D=sum(dim[1]);
      if(A-B<=9)continue;
      lit++;
      if(Math.abs(A-C)<=9||Math.abs(B-D)<=9)continue;
      overlap++;if(Math.abs((A-B)-(C-D))>9)distinct++;
    }
    assert(distinct<=change[e].distinct&&overlap<=change[e].overlap&&lit<=change[e].bright);
    return {lit,overlap,distinct};
  });
  return {step:k,clock,dark,change,head,restored:z.image.rgb};
}

export async function pixels({dir,v,part,plan}){
  const files=inventory(dir,v),list=[],clearance={closest:Infinity,at:null,lines:0,groups:0};
  let diff=null;
  const probe=plan.name==='away'?32730:32760;
  for(let j=0;j<v.shots.length;j++){
    const s=v.shots[j],r=v.log[s.index],imgs=await unpack(s,part,n);
    assert(!/^(dim|relit)-/.test(s.label));
    const obs=measurements(s,r,imgs);
    if(obs.eyes)space(s,clearance);
    list.push(obs);
    if(s.step===probe){
      eq(diff,null);
      const d=v.shots[++j],b=v.shots[++j];
      diff=lamp(s,d,b,r,imgs,await unpack(d,part,n),await unpack(b,part,n));
    }
  }
  eq(list.map(s=>s.label),[...plan.payload.marks.map(k=>'step-'+k),
    'interrupted','end-50','end-85','end-240']);
  eq(list.slice(-4).map(s=>[s.phase,s.k,s.black]),
    [['caught',0,false],['caught',50,false],['caught',85,true],['title',null,false]]);
  const run=list.filter(s=>s.phase==='night'),signal=run.filter(s=>s.eyes.every(e=>e.signal)).map(s=>s.step);
  eq(run.map(s=>s.beam),plan.payload.marks.map(k=>k<32806));
  eq(clearance.groups,run.length+2);
  assert(diff?.change.every(e=>e.distinct>0),'no independent response to light in one eye');
  return {files,signal,clearance,diff,list,sha:hash({list,diff,clearance})};
}
