// Is the H22 instruction stable under a slow head turn? Distinguish the
// board's motion on the wall from the movement of the player's eyes.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector3,Vector4} from 'three';
import {digest,sha} from './locker-night.mjs';
import {stickReturn,exitTrial} from './comfort-release.mjs';
import {hands,local,receipt} from './inset-saved.mjs';
import {loadNight,wrap,near,distance} from './xr-shelter-stick.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {gl} from './xr-edge-pair.mjs';
import {angles,pictures,planLook} from './escape-look.mjs';
import {at,fit} from './escape-pair.mjs';

const eq=assert.deepEqual,prec=x=>+x.toFixed(6),rad=Math.PI/180;
const same=(a,b,eps=1e-6)=>{eq(a.length,b.length);near(distance(a,b),0,eps);};
const withoutDraw=({render,near,...v})=>v;
const comparable=({serial,...v})=>v;
const pose=o=>[o.x,o.y,o.z];
const matrix=d=>new Matrix4().fromArray(d);
const xyz=d=>d.matrix.slice(12,15);
const size=d=>new Vector3().setFromMatrixScale(matrix(d.matrix)).toArray();

// One display at a time. Reconstruct both eye origins from the actual
// cameras, not just the orientation that the harness asked IWER to use.
function frame(q,j,first,lab,hand){
  const t=q.render,k=t.head,a=angles[j]*(hand==='left'?1:-1),p=t.words.at.prompt;
  const {words,way,hide}=lab.api.XR,b=t.hide;
  const prompt=(hand==='left'?'Left':'Right')+' grip on the edge, pushed open: get out';
  eq([q.step,t.asked,q.phase,q.grab,q.trigger,q.use,q.pulses,q.pace,t.turn,t.move,t.tablet],
    [441+j,441+j,'hidden',true,false,false,1,'still',0,[0,0],false]);
  eq([q.code,q.room,q.shell,q.cut,q.torch,q.gloves,q.entering,q.exiting],['H22','office',true,0,false,'on',false,false]);
  eq([q.edge.kind,q.edge.mode,q.edge.need,q.edge.held,q.edge.spent,q.edge.code],['shut','out',way.inside.push,true,false,'H22']);
  eq(q.edge,q.drawn);near(q.edge.d,.149,1e-6);same(q.world,q.edge.handle);
  for(const f of ['raw','pad','world','rig','edge','last','x','z','eye','near'])eq(q[f],first[f],f);
  near(wrap(q.look*rad-a*rad),0,1e-5);near(wrap(k.yaw*rad-a*rad),0,1e-5);
  near(k.pitch,-20,1e-4);near(k.roll,0,1e-4);near(k.eyesApart,.063,1e-6);
  same(pose(k),[q.x,q.eye,q.z]);same(b.place,pose(k));eq(b.look,0);
  eq([q.prompt,t.words.prompt,t.words.promptLines,t.words.screen,b.on,p.wall,p.fits,p.small],
     [prompt,prompt,[prompt],null,true,'front',true,1]);
  eq(t.size,[words.prompt.width,words.prompt.height]);eq(t.draws.length,4);
  near(k.z-p.z,hide.far);near(p.yaw,0);
  const opening=k.y-b.under-b.soft.under-p.y-p.high/2;
  assert(opening>0&&opening+1e-7>=words.inSpot.gap);
  const eyes=[];
  for(const i of [0,1]){
    const [bar,board]=t.draws.filter(d=>d.eye===i);
    eq([bar.step,board.step,bar.color,board.color],[q.step,q.step,0xe6a23c,0xffffff]);
    same(xyz(bar),q.edge.handle);same(size(bar),[way.bar.thick,way.bar.long,way.bar.thick]);
    same(xyz(board),pose(p));const [sx,sy]=size(board);same([sx*t.size[0],sy*t.size[1]],[p.wide,p.high]);
    same(board.matrix.slice(0,3),[sx,0,0]);same(board.matrix.slice(4,7),[0,sy,0]);
    const camera=matrix(bar.view).invert(),origin=new Vector3().setFromMatrixPosition(camera);
    const side=(i-.5)*k.eyesApart;
    same(origin.toArray(),[k.x+side*Math.cos(a*rad),k.y,k.z-side*Math.sin(a*rad)],2e-6);
    const front=new Vector3(0,0,-1).transformDirection(camera);
    near(wrap(Math.atan2(-front.x,-front.z)-a*rad),0,1e-5);
    near(Math.asin(front.y),-20*rad,1e-5);
    eyes.push(fit(t.draws,t.size,i));
  }
  return {step:q.step,angle:angles[j],yaw:prec(k.yaw),wallMM:prec(1000*(p.x-k.x)),openingMM:prec(opening*1000),eyes};
}

function verify(v,lab,plan,straight){
  const {m}=lab,{test,commands}=plan,trial=lab.identity.game===exitTrial.game;
  const target=trial?exitTrial:stickReturn;
  eq([v.key,v.test,v.query,v.eye,v.plan,v.identity,v.served,v.bad,v.errors,v.margin],
    [plan.key,test,plan.query,eye,digest(plan),lab.identity,target.js,[],[],0]);
  eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(v.requests.filter(r=>r.key===target.asset).map(r=>r.hash),[target.js]);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  for(const r of v.requests){
    const f=m.pkg.files.get(r.key);assert(f);
    eq([r.method,r.rejected,r.status,r.hash,r.n,r.type],['GET',null,200,f.hash,f.b.length,f.type]);
  }
  eq([straight.start,straight.identity,straight.served,straight.offset],[v.start,v.identity,v.served,v.offset]);
  eq([v.start.game.steps,v.start.first.player.room,v.start.first.seed,v.start.eyes,v.start.hand],[0,'office',1,2,plan.query.xrlight]);
  eq(v.trace.length,commands.length);
  const prefix=v.trace.filter(q=>q.step<=441),controls=straight.trace.filter(q=>q.step<=441);
  eq(prefix.map(withoutDraw),controls.map(withoutDraw),'not the original walk and regrip');
  const events=v.trace.filter(q=>q.use).map(q=>[q.step,q.last.mode,q.last.code]);
  eq(events,[[307,'in','H22']]);
  eq(v.trace.filter((q,i)=>i&&q.phase!==v.trace[i-1].phase).map(q=>[q.step,q.phase]),[[316,'entering'],[391,'hidden']]);
  eq([v.finish.room,v.finish.hidden,v.finish.gettingIn,v.finish.gettingOut,v.finish.flashlight,v.finish.tablet],
     ['office','H22',false,false,false,false]);
  for(const [i,k] of commands.entries()){
    const q=v.trace[i];
    eq([q.label,q.step,q.phase,q.pace,q.grab,q.trigger,q.pulses,q.torch],[k.label,k.step,k.phase,k.pace,k.grab,k.trigger,k.pulses,k.lit]);
    eq(q.t,Math.floor((k.step-1)/m.period)*m.data.rules.dt);same(q.raw,k.raw,1e-5);
    same([q.x,q.z],[k.x,k.z],1e-5);near(wrap(q.look*rad-k.look),0,1e-5);
  }
  const held=v.trace.filter(q=>q.render);
  eq(held.map(q=>q.label),plan.watch);eq(held.length,angles.length);
  eq(v.views.map(f=>f.label),plan.shots);eq(v.views.map(f=>f.step),pictures.map(i=>441+i));
  let serial=-1;
  const frames=held.map((q,j)=>{
    assert(q.render.serial>serial);serial=q.render.serial;
    const it=frame(q,j,held[0],lab,test.hand);
    if(pictures.includes(j)){
      const f=at(v.views,q.step);
      eq([f.label,f.head,f.prompt,f.rig],[q.label,q.render.head,q.prompt,q.rig]);
      eq(comparable(f.render),comparable(q.render));assert(f.frame>serial&&f.frame===f.render.serial);
      serial=f.frame;
    }
    return it;
  });
  const ref=at(straight.views,441),one=v.views[0];
  eq([one.rgb,one.head,one.render.draws],[ref.rgb,ref.head,ref.render.draws]);
  eq([frames[0].wallMM,frames[0].eyes],[frames.at(-1).wallMM,frames.at(-1).eyes]);
  return frames;
}

async function saved(dir,release,walk,root,prior,hand){
  const lab=await loadNight(dir,walk,release);
  try{
    const plan=planLook(lab,hand),folder=join(root,plan.key),bytes=read(join(folder,'visit.json')),v=JSON.parse(bytes);
    const old=read(join(prior,'escape-'+hand,'visit.json')),straight=JSON.parse(old);
    const frames=verify(v,lab,plan,straight);
    eq(readdirSync(folder).sort(),['visit.json',...plan.shots.map(s=>s+'.png')].sort());
    const images=new Map(),photos=[];
    for(const f of v.views){
      const b=read(join(folder,f.label+'.png'));eq(sha(b),f.stored);
      const {data,info}=await sharp(b).raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels,sha(data)],[eye*2,eye,3,f.rgb]);
      eq(f.gl,[0,1].map(i=>gl(data,eye,i)));assert(f.gl.every(g=>g.lit>0)&&f.unlike>0);
      let d=0;
      for(let y=0;y<eye;y++)for(let x=0;x<3*eye;x++){
        const n=6*eye*y+x;d+=Math.abs(data[n]-data[n+3*eye]);
      }
      eq(d/(eye*eye)/3,f.unlike);images.set(f.step,data);photos.push([f.step,f.stored,f.rgb]);
    }
    const dev=[...new Set(v.trace.filter(q=>q.render).map(q=>q.render.device))];eq(dev.length,1);assert(dev[0]);
    const tests=[
      q=>q.trace.at(-1).raw[0]+=.01,q=>q.trace.at(-1).use=true,q=>q.trace.at(-1).render.head.yaw=7,
      q=>q.trace.at(-2).render.draws.pop(),q=>q.views[0].render.words.at.prompt.wide-=.01,
      q=>q.trace.at(-1).render.draws[0].matrix[14]+=.01,q=>q.requests[0].hash='altered'
    ];
    for(const edit of tests){const x=structuredClone(v);edit(x);assert.throws(()=>verify(x,lab,plan,straight),assert.AssertionError);}
    const record={hand,game:release.game,device:dev[0],visit:sha(bytes),straight:sha(old),plan:v.plan,commands:v.trace.length,
      requests:v.requests.length,frames,photos,checks:tests.length};
    return {record,v,images};
  }finally{await lab.close();}
}

function matches(a,b){
  for(const k of ['start','offset','eye','plan','finish','test','query','margin','bad','errors','iwer'])eq(a[k],b[k],k);
  const clean=v=>v.trace.map(({render,...t})=>t);
  eq(clean(a),clean(b),'different walk or controller response');
  for(const [j,q] of a.trace.entries()){
    if(!q.render)continue;
    const x=comparable(q.render),y=structuredClone(comparable(b.trace[j].render));
    // No changes to the eye, bar, shell, board dimensions, words or height.
    y.words.at.prompt.x=x.words.at.prompt.x;
    for(const [i,d] of x.draws.entries())if(d.name==='xr words prompt')y.draws[i].matrix[12]=d.matrix[12];
    eq(x,y);
  }
  return digest(clean(a));
}

// Check the photographs, not only the reported mesh centres. Work in
// the coordinates of one eye. Under the two matched cameras a changed
// RGB sample must belong to one of the projected prompt rectangles.
function halves(render,i){
  const [,d]=render.draws.filter(v=>v.eye===i);
  const m=matrix(d.projection).multiply(matrix(d.view)).multiply(matrix(d.matrix));
  const point=(x,y)=>{
    const v=new Vector4(x*render.size[0],y*render.size[1],0,1).applyMatrix4(m);
    assert(v.w>0);
    return [(1+v.x/v.w)*eye/2,(1-v.y/v.w)*eye/2];
  };
  const row=v=>[point(-.5,v),point(.5,v)];
  const [a,b]=row(.5),[c,dn]=row(-.5),[e,f]=row(0);
  const line=([u,v],[r,s])=>(x,y)=>(r-u)*(y-v)-(s-v)*(x-u);
  const edges=[line(a,b),line(b,dn),line(dn,c),line(c,a)],middle=line(e,f);
  return (x,y)=>edges.every(t=>t(x,y)>=0)?Number(middle(x,y)>=0):-1;
}
function comparePhoto(first,second,i,x,y){
  const aa=halves(first,i),bb=halves(second,i);
  const pale=[[0,0],[0,0]],pixels=eye*eye;
  const amberBlue=first.draws.find(d=>d.eye===i&&d.name==='way edge inside').color&255;
  let changed=0;
  for(let v=0;v<eye;v++)for(let u=0,j=(2*v+i)*3*eye;u<eye;u++,j+=3){
    if(x[j]===y[j]&&x[j+1]===y[j+1]&&x[j+2]===y[j+2])continue;
    const old=aa(u+.5,v+.5),now=bb(u+.5,v+.5);
    assert(old>=0||now>=0,'the view changed outside both prompts');changed++;
    // The black wall and the amber grip have at most this much blue.
    // A rise above both it and the other picture is evidence of pale
    // ink, not a count of all the letters or a test of legibility.
    if(old>=0&&x[j+2]>amberBlue&&x[j+2]>y[j+2])pale[0][old]++;
    if(now>=0&&y[j+2]>amberBlue&&y[j+2]>x[j+2])pale[1][now]++;
  }
  const moved=first.words.at.prompt.x!==second.words.at.prompt.x;
  eq(changed>0,moved);
  if(moved)assert(pale.flat().every(n=>n>0),'no photographed ink signal in a half');
  return {changed,same:pixels-changed,pale};
}
function photographs(a,b){
  return pictures.map(j=>{
    const step=441+j,A=at(a.v.views,step),B=at(b.v.views,step);
    eq(A.head,B.head);
    const x=a.images.get(step),y=b.images.get(step);
    const test=(i,z)=>comparePhoto(A.render,B.render,i,x,z);
    if(!j){
      const wrong=Buffer.from(y);wrong[0]^=1;
      assert.throws(()=>test(0,wrong),/outside both prompts/);
    }
    return {step,degrees:angles[j],eyes:[test(0,y),test(1,y)]};
  });
}
function shifts(record,width){
  const {frames}=record,turns=[],jumps=[];
  for(const [j,next] of frames.entries()){
    if(j===0)continue;
    const old=frames[j-1];if(Math.abs(next.angle-old.angle)!==1)continue;
    const deltaMM=prec(Math.abs(old.wallMM-next.wallMM));
    const pixels=old.eyes.map((e,i)=>prec(distance(e.center,next.eyes[i].center)));
    const pair={steps:[old.step,next.step],degrees:[old.angle,next.angle],deltaMM,pixels};
    turns.push(pair);
    if(deltaMM>width)jumps.push(pair);
  }
  const eyes=frames.flatMap(q=>q.eyes);
  eq(turns.length,18);
  return {turns:turns.length,maxMM:Math.max(...turns.map(f=>f.deltaMM)),maxPixels:Math.max(...turns.flatMap(f=>f.pixels)),
    minMargin:Math.min(...eyes.map(e=>e.inset)),minGap:Math.min(...eyes.map(e=>e.axisGap)),jumps};
}

export async function sweep(control,trial,walk,old,newer,aRoot,bRoot,paired,only=null){
  local(old,newer,aRoot,bRoot,paired);const bytes=read(paired),proof=JSON.parse(bytes);
  const records=[],data={};
  if(only)assert(hands.includes(only));
  for(const h of only?[only]:hands){
    const a=await saved(control,stickReturn,walk,aRoot,old,h),b=await saved(trial,exitTrial,walk,bRoot,newer,h);
    const prior=proof.matched.find(r=>r.hand===h);
    eq([a.record.straight,b.record.straight],[prior.old,prior.trial]);
    const trace=matches(a.v,b.v),widthMM=prec(at(a.v.trace,441).render.words.at.prompt.wide*1000);
    const original=shifts(a.record,widthMM),candidate=shifts(b.record,widthMM);
    eq(original.jumps,[]);assert(original.minMargin>0&&original.minGap<0);
    const row={hand:h,trace,widthMM,original,candidate,pixelPairs:photographs(a,b)};
    records.push({...row,control:a.record,trial:b.record});data[h]={a,b};
  }
  const results=records.map(({hand,widthMM,original,candidate})=>({hand,widthMM,original,candidate}));
  return {data,record:{paired:sha(bytes),angles,pictures,results,records}};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [a,b,w,o,n,r,s,p,mode,name,flag,...ex]=process.argv.slice(2);
  eq(ex,[]);assert(!flag||flag==='--witness');
  const {record}=await sweep(a,b,w,o,n,r,s,p);
  console.log('H22 head turns',JSON.stringify(record.results));
  const refused=record.results.some(({candidate:c})=>c.jumps.length||c.minMargin<=0||c.minGap<=0);
  if(flag){
    assert(refused);assert(record.results.every(t=>t.candidate.jumps.length));
    for(const {candidate:t} of record.results)for(const jump of t.jumps)
      assert(jump.steps.every(step=>pictures.includes(step-441)),'missing photograph at a jump');
    receipt(mode,name,record,'H22 discontinuity witness only');
  }else if(refused){
    console.error('R463: board changes sides, clips or touches the handle. No pass written.');process.exitCode=2;
  }else receipt(mode,name,record,'H22 held sweeps only');
}
