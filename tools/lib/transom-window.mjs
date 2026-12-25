// R695. The whole sprint is a new visit, including the time in H6.
// Verify both the player's uninterrupted inputs and the moving, lit
// meshes. A job receipt is not sufficient evidence of either.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {Color,Matrix4,Vector3} from 'three';
import {hash,sha,rules} from './listener-walk.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {current,candidate} from './sill-build.mjs';
import {engine} from './dock-throw-replay.mjs';
import {witness} from './diorama-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {close,point,landmarks} from './crossing-play.mjs';
import {difference,stereo} from './awning-eyes.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {out} from './transom-route.mjs';
import {simulate} from './transom-gallery.mjs';
import {repair} from './transom-repair.mjs';
import {schedule,levelSchedule} from './transom-live.mjs';
import {open,folder} from './transom-run.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1],rad=Math.PI/180;
const room=JSON.parse(readFileSync('data/rooms.json')).paintings.own_things.find(t=>t.code==='J8');
const awake=t=>['statue','lamp','listener'].filter((_,j)=>t>=rules.wakes[j]);
const near=(a,b,id)=>close(point(a,b),0,id,2e-7);

// The earlier exit was photographed at 28 stops. The sprint requires
// only its last picture. Compare the logical draws, NOT their ordinals.
export function common(v,dir){
  const {visits:[w],records}=JSON.parse(gunzipSync(readFileSync(dir+'/room.json.gz')));
  eq([w.mode,sha(JSON.stringify(w)+'\n')],['wait',records.wait]);
  observe(w,schedule('wait'),current);
  const packets=a=>{
    const drawn=new Set(a.shots.map(s=>s.index));
    return a.log.slice(0,w.log.length).map(({count,draws,...r})=>{
      const {canvas,skipped,other,omit,error}=draws;
      eq([omit,canvas>0,skipped>0,error],[r.i>=5&&!drawn.has(r.i),!omit,omit,0],a.mode+' draw '+r.i);
      return {...r,draws:{requests:canvas+skipped,other,error}};
    });
  };
  const earlier=packets(w),same=packets(v);
  eq(hash(same),hash(earlier),'H6 history');
  eq(hash(v.beats.slice(0,w.beats.length)),hash(w.beats),'H6 rules');
  eq(v.cameras,w.cameras,'H6 camera feeds');
  const a=v.shots[0],b=w.shots.at(-1);
  eq([a.step,b.step,a.index,b.index],[out,out,w.log.length-1,w.log.length-1]);
  const before=s=>[s.clock,s.draw.eyes,s.head,s.drawnPose,s.frames.map(f=>[f.mode,f.rgb,f.gl])];
  eq(before(a),before(b),'same clear view in Staff');
  return {packets:same.length,calls:w.beats.length,signature:hash(same),view:a.frames[0].rgb};
}

// The position in rooms.json is the grip at the broken angle, not the
// mesh's local grip at rest. Undo that angle before the world transform.
function grip(q,s,j,home){
  const spec=room.move[j],t=q.windowPart.parts[j],g=q.windowGrip[j],key=j?'noLatch':'noLeaf';
  const axis=new Vector3();axis[spec.axis]=1;
  const reference=new Matrix4().fromArray(home[key]);
  const posed=new Matrix4().fromArray(s[key]);
  const expected=reference.multiply(new Matrix4().makeRotationAxis(axis,rad*t.value));
  near(posed.elements,expected.elements,key+' rotation '+s.step);
  const at=new Vector3().fromArray(spec.grip).applyAxisAngle(axis,-spec.from*rad).applyMatrix4(posed).toArray();
  near(at,g.at,key+' grip '+s.step);near(at,j?t.at:t.handle,key+' hand target '+s.step);
  return [t.value,t.held,+point(at,q.grasp.grip).toFixed(6)];
}

// Verify the signal's own instance colour, then independently count
// its central pixels in each unmodified eye. Keep dim, occluded and
// off-screen samples distinct from a green confirmation.
function indicator({s,r,b}){
  const {matrix,rgb,j}=s.indicator,[x,y,z]=room.tell;
  eq(room.face,[0,-1]);assert(Number.isSafeInteger(j)&&j>=0);
  const box=new Matrix4().makeRotationY(Math.PI).scale({x:.12,y:.05,z:.012}).setPosition(x,y,z-.006);
  near(matrix,box.elements.map(Math.fround),'window light '+s.step);
  const colour=r.windowSignal.set;
  eq(rgb,new Color(colour).toArray().map(Math.fround));
  const world=new Matrix4().fromArray(matrix).multiply(new Matrix4().makeTranslation(0,0,.5)).elements;
  const readings=eyes.map(e=>{
    const lens=s.draw.eyes[e];eq(lens.vp,[e*n,0,n,n]);
    const {inside,box:[l,t,u,d],worst}=plane(lens,{size:[1,1],world},n);
    let count=0,red=0,green=0,blocked=0;
    for(let y=Math.max(0,Math.floor(t));y<Math.min(n,d);y++)
      for(let x=Math.max(0,Math.floor(l));x<Math.min(n,u);x++){
        const uv=inside(x,y);if(!uv||uv.some(v=>v<.25||v>=.75))continue;
        const i=3*((2*y+e)*n+x),R=b.live[i],G=b.live[i+1],B=b.live[i+2];
        count++;
        if(R>100&&R>2*G&&B<80)red++;
        if(G>215&&G>2*R&&B>120)green++;
        if(b.bare&&(b.bare[i]!==R||b.bare[i+1]!==G||b.bare[i+2]!==B))blocked++;
      }
    if(colour!=='#30d060')eq(green,0,'premature green');
    return [worst<=1,count,red,green,blocked,t,d];
  });
  return {j,colour,readings};
}
// A green instance outside the eye, one green eye, or a single green
// pixel next to a red light must not be accepted as visual confirmation.
function confirm(signal,k){
  eq(signal.colour,'#30d060');
  eq(signal.readings.length,2);
  assert(signal.readings.every(([whole,count,red,green,blocked])=>
    whole&&count>0&&!red&&!blocked&&green===count),'live green '+k);
}
export function sight(a,p,log=false){
  const last=a.observations.at(-1).s,ids=new Set(),frames=[],work=[];
  for(const o of a.observations){
    const {s,r,b}=o,k=s.step,q=stereo(o,p,p.windows);
    eq([q.phase,q.light,q.cover,q.dark,q.black,r.player.holding],['night',false,'free',0,false,null]);
    const measured=p.galleryMasks.includes(k);
    eq([!!s.indicator,!!b.noLeaf,!!b.noLatch,!!b.noGloves],Array(4).fill(measured));
    const masks=eyes.map(e=>['pursuer','noLamp',...measured?['noLeaf','noLatch','noGloves']:[]]
      .map(key=>difference(b.live,b[key],e).pixels));
    const shot=[k,r.t,r.player.room,r.game.pace,q.prompt,q.corners,masks,q.live];
    frames.push(shot);
    if(log)console.log(p.level?'Level view':'View',JSON.stringify(shot));
    if(!measured)continue;
    const signal=indicator(o),parts=[0,1].map(j=>grip(r,s,j,last));
    ids.add(signal.j);
    work.push({k,signal,parts,masks});
    if(log)console.log(p.level?'Level contact':'Contact',JSON.stringify(work.at(-1)));
  }
  eq(work.map(q=>q.k),p.galleryMasks);eq(ids.size,1);
  eq(frames.map(q=>q[2]),['staff','corridor','antiq',...Array(9).fill('paintings')]);
  const at=k=>work.find(q=>q.k===k),l=p.labels;
  for(const {k,signal} of work){
    for(const [whole,count,red,green,blocked,top,bottom] of signal.readings){
      if(p.level)assert(whole&&count>0&&top>=0&&bottom<=n,'level signal '+k);
      else{
        eq([whole,count,red,green,blocked],[false,0,0,0,0]);
        assert(bottom>top&&top>n,'raised view must miss the signal '+k);
      }
    }
  }
  for(const k of [l.swingLeaf12,l.takeLatch,l.twistLatch11]){
    const {parts,masks}=at(k),j=Number(k!==l.swingLeaf12);
    eq(parts.map(p=>p[1]),[j===0,j===1]);
    assert(masks.every(m=>m[2]>0&&m[4]>0),'leaf and gloves '+k);
  }
  for(const k of [l.twistLatch12,l.settleLatch]){
    const {signal,masks}=at(k);eq(signal.colour,'#30d060');
    if(p.level){
      confirm(signal,k);
      for(const eye of eyes){
        const wrong=structuredClone(signal);
        wrong.readings[eye][3]--;
        assert.throws(()=>confirm(wrong,k),assert.AssertionError);
      }
    }else assert.throws(()=>confirm(signal,k),assert.AssertionError);
    assert(masks.every(m=>m[3]>0),'latch '+k);
  }
  return {frames,work};
}

export function mechanism(v,ref){
  const paid=ref.beats.filter(b=>b.step>=out&&b.input.fix>=0).map(b=>b.step);
  const frames=v.log.filter(r=>r.game.steps>=out);
  eq(frames.length,ref.window.length);
  const history=[];
  for(const [i,r] of frames.entries()){
    const k=r.game.steps,id='J8 '+k,q=ref.window[i],a=r.alerts[2],t=r.windowPart;
    eq([k,r.t,a.code,a.worked,a.fixedAt,r.windowSignal],[q.k,q.t,'J8',q.worked,q.fixed,q.signal],id);
    eq([t.kind,t.real,t.adopted,t.told,t.drawn,t.use,t.turn,t.broken],
      ['moves',true,true,true,false,q.state.use,q.state.turn,q.fixed<0],id);
    eq(r.windowGrip.length,2);
    for(const [j,part] of t.parts.entries()){
      const ctrl=q.state.parts[j],g=r.windowGrip[j];
      eq([part.kind,part.body,part.held,part.takes,part.lets,g.code,g.body,g.kind],
        [ctrl.kind,ctrl.body,ctrl.held,ctrl.takes,ctrl.lets,'J8',ctrl.body,'turn'],id);
      close(g.value,part.value,id);close(part.value,ctrl.value,id);
      const at=x=>j?x.at:x.handle;
      near(g.at,at(part),id);near(at(ctrl),at(part),id);
      if(j)close(part.turned,ctrl.turned,id,1e-7);
    }
    history.push([k,t.turn,t.use,t.parts.map(q=>[q.value,q.held]),a.worked,a.fixedAt,r.windowSignal.set]);
  }
  eq(v.beats.filter(b=>b.step>=out&&b.input.fix>=0).map(b=>b.step),paid);
  eq(v.beats.at(-1).jobs,[['J6',111.75],['J2',296.75],['J8',528]]);
  eq(v.beats.at(-1).progress,[['J6',4],['J2',4],['J8',3]]);
  eq([v.final.phase,v.final.t,v.final.result,v.final.player.room],['night',528.5,null,'paintings']);
  return {packets:history.length,trace:hash(history),paid};
}
export async function check(dir=folder('run'),previous=folder('wait'),log=false,id='run'){
  assert(['run','level'].includes(id));
  const a=await open(id,dir),{v,visit}=a,p=(id==='run'?schedule:levelSchedule)('run');
  eq(!!p.level,id==='level');
  const stats=observe(v,p,current),anchor=common(v,previous);
  const build=await candidate();
  let net;
  try{net=network(v,build);}finally{build.site.clean();}
  const {api}=await engine(),ref=await simulate(api,p),path=repair(ref);
  const match=matchPlay(v,{...p,points:landmarks('clear')},ref,awake),actors=witness(v,ref);
  eq(match.orders,[[4200,70,15],[7740,129,11],[17925,298.75,5]]);
  const action=mechanism(v,ref);
  const game={...stats,visit,storage:hash(a.store),net,anchor,path,actors,action,errors:match.errors,clipped:match.clipped};
  // observe() already checked every complete controller packet. Sign
  // the two tracks without look rotation as an additional cross-check.
  game.hands=hash(v.log.map(({controls:{head,...hands}})=>[head.slice(0,3),hands]));
  game.before=hash(v.log.filter(r=>r.game.steps<=p.labels.faceWindow));
  if(log)console.log(p.level?'Level run':'Uninterrupted',JSON.stringify(game));
  return {...game,...sight(a,p,log)};
}
export async function both(dir,previous,level=folder('level'),log=false){
  const up=await check(dir,previous,log),flat=await check(level,previous,log,'level');
  const compare=({anchor,packets,steps,shots,actors,action,hands,before,frames,work,
    path:{tape,body,rules,...path}})=>({
    anchor,packets,steps,shots,actors,action,hands,before,path,
    approach:frames.slice(0,5),route:frames.map(a=>a.slice(0,5)),
    positions:work.map(({k,parts,signal:{j,colour}})=>[k,parts,j,colour])
  });
  eq(compare(up),compare(flat),'same approach, hands, enemies, timing, signals and mechanism');
  const a=schedule('run'),b=levelSchedule('run');
  eq(a.timeline,b.timeline);
  const changes=[];
  for(const {i,k} of a.timeline){
    const {head,...left}=a.rows[i],{head:other,...right}=b.rows[i];
    eq(left,right);eq(head.slice(0,3),other.slice(0,3));
    if(k<=a.labels.faceWindow)eq(head,other);
    else{
      eq(other.slice(3),[0,0,0,1]);
      close(2*Math.atan2(head[3],head[6])/rad,18,'gaze '+k,1e-5);
      changes.push(k);
    }
  }
  eq([changes.length,changes[0],changes.at(-1)],[42,a.labels.freeEdge,a.labels.settleLatch]);
  const compareViews=r=>[r.clipped.filter(k=>k>=a.labels.freeEdge).length,
    r.work.map(({k,signal:s})=>[k,s.readings.map(([whole,n,r,g,x,t,d])=>[whole,n,r,g,x,+t.toFixed(2),+d.toFixed(2)])])];
  const result={up:compareViews(up),flat:compareViews(flat),changes:changes.length,controls:hash(compare(up))};
  if(log)console.log('Gaze comparison',JSON.stringify(result));
  return {up,flat,result};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [dir,previous,level,...rest]=process.argv.slice(2);eq(rest,[]);
  const result=await both(dir,previous,level,true);
  console.log('Window',hash(result));
}
