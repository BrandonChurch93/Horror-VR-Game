// R481. Read the compiled game's observations, not a predicted night.
// node tools/lib/last-beam-night-check.mjs GAME VISITS ARC CHASE DECODE INDEX TAKE REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Euler,Matrix4,PerspectiveCamera,Vector4} from 'three';
import {digest,sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {arc,arcDigest} from './last-beam-arc.mjs';
import {hz,period,seed,speed,model} from './last-beam-plan.mjs';
import {indexNight,nightFrames} from './last-beam-night.mjs';
import {load,pageCheck} from './last-beam-read.mjs';
import {chain} from './last-beam-view.mjs';

const eq=assert.deepEqual;
const words='6 AM. The chain drops from the front doors.';
const jobs={J1:'Breaker',J12:'Tap',J6:'Motion sensor'};
const near=(a,b)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8,a+' != '+b);
const unpack=b=>JSON.parse(gunzipSync(b));

// One clock, including all of the gaps. At the first draw of each shot
// the real hold stops on a rule boundary. Subsequent draws use step.
// After the last export the title interrupts a normal six-step display.
export function auditClock(index,take,r,prior,limit){
  const {width,step,frames,visit,end}=take,{base}=index;
  const rows=nightFrames(index),need=rows.filter(t=>t.reuse===null);
  eq([digest(need),need.length,frames.length],[index.captureList,600,600]);
  const tape=arc(),events=tape.commands.flatMap(([k,g])=>g.map(e=>[k,e,false,false,true]));
  eq([tape.commands.length,events.length,digest(tape.commands)],[265,322,arcDigest]);
  const lock=r.keys[1][4];eq(typeof lock,'boolean');
  eq(r.keys,[[null,['keydown','Enter'],true,false,false],[null,['keyup','Enter'],true,false,lock],...events]);
  eq([visit.entry.clock,visit.start],[prior.v.entry.clock,prior.v.start]);
  eq([r.traces.length,r.beats.length,r.ticks.length,r.inputs.length],[43186,2880,2880,2880]);
  const dawn=base+r.traces.length,back=dawn+limit;
  let at=base,reading=0,draw=0;
  function advance(to,batch,w){
    const pic=draw+3,phase=to<dawn?'night':to<back?'dawn':'title';
    eq(r.draws[draw++],[pic,at,to,batch,w,phase],'display '+pic);
    assert(to>at&&to-at<=batch);
    while(reading<r.beats.length&&base+reading*period<to){
      const k=reading*period;
      assert(base+k>=at);
      eq(r.ticks[reading++],[base+k,pic,k,seed,null,'keyboard and mouse',true,batch]);
    }
    at=to;
    return {steps:at,pictures:pic,alpha:0};
  }
  const selected=[];
  for(const [i,f] of frames.entries()){
    const row=need[i],shot=index.shots.find(s=>s.name===row.shot),first=shot.output===row.output;
    const batch=first?speed:step;
    if(first)while(at+speed<row.clock)advance(at+speed,speed,width/4);
    else eq(row.clock,at+step);
    const clock=advance(row.clock,batch,width);
    const b=r.beats[Math.floor((row.body-1)/period)];
    eq([f.output,f.shot,f.phase,f.body,f.clock,f.t,f.step,f.gameClock],
      [row.output,row.shot,shot.phase,row.body,clock,b.t,b.step,b.clock],'capture '+row.output);
    selected.push(clock.pictures);
  }
  const through=at;
  while(at<back)advance(Math.min(back,at+6),speed,width/4);
  eq(end.clock,advance(at+6,speed,width/4));
  eq([reading,draw,r.ending,at],[r.beats.length,r.draws.length,end.clock,prior.r.ending.steps]);
  eq(r.phases.map(p=>p.slice(0,2)),[['title',base],['night',base],['dawn',dawn-1],['title',back-1]]);
  eq(r.phases[2].slice(1),r.ticks.at(-1).slice(0,2));
  eq([r.phases[3][2],end.phase,end.screen.title,end.screen.black,end.screen.starts,end.screen.last],
    [draw+1,'title',true,0,{key:true,click:true},index.reportAfterCut]);
  eq([end.dom?.text,end.dom?.visible],[index.reportAfterCut,true]);
  return {groups:tape.commands.length,keys:events.length,steps:r.traces.length,readings:reading,
    draws:draw,full:selected.length,reduced:draw-selected.length,selected:digest(selected),
    dawn,through,back,ending:end.clock,phases:r.phases,report:end.dom};
}

// A visible HTML element is not proof of useful on-screen lettering.
// Preserve its bounds (including any overflow) for the picture check.
function bounds(dom,label,width,height){
  if(!label){eq(dom,null);return null;}
  eq([dom?.text,dom?.visible],[label,true]);
  const [x,y,r,b]=dom.rect;
  assert(x<r&&y<b&&dom.rect.every(Number.isFinite));
  return x>=0&&y>=0&&r<=width&&b<=height;
}
function spans(a){
  const rows=[];
  for(const [frame,label] of a){
    const last=rows.at(-1);
    if(last&&last[2]===label&&last[1]+1===frame)last[1]=frame;
    else rows.push([frame,frame,label]);
  }
  return rows;
}
function tablet(f,b,data){
  const t=f.tablet,cam=data.map.cams[t.camera-1];
  eq([f.screen.tablet,f.screen.prompt,f.tiles.length,t.cameras,t.clock,t.name,t.noPicture],
    [true,'',9,9,b.clock,cam.name,null]);
  eq(f.tiles.filter(v=>v.shown).map(v=>[v.number,v.name]),[[t.camera,t.name]]);
  const codes=b.jobs.filter(j=>j[3]===-1).map(j=>j[0]);
  const names=codes.map(code=>{
    const place=data.map.jobs.find(j=>j.code===code).room;
    return jobs[code]+' ('+data.map.rooms.find(q=>q.id===place).name+')';
  });
  assert(codes.length<=1&&f.feed.drawn>0);
  eq(t.jobs,codes.map((code,i)=>({code,words:names[i],row:i+2})));
  eq(t.lines,[t.clock+'    Camera '+t.camera+' of '+t.cameras+': '+cam.name,
    names.length?'Broken: '+names[0]:'Nothing broken right now.']);
  return t.lines.join(' / ');
}

// A noise cue does not prove its cause made it into the picture. Use
// the two actual shipped shapes at the map's standing and broken heights
// (not the default height of the unplaced shard copy). A common outside
// plane excludes a mesh. The reverse cannot prove visibility or contrast.
function amphora(r,take,m,parts){
  const {data,pkg}=m,{width,height,frames}=take;
  const maker=data.makeBody(data).makers.find(v=>v.code==='N22');
  const mark=data.map.noise.find(v=>v.code===maker.code),props=JSON.parse(read('data/props.json'));
  eq([maker.kind,maker.canThrow,maker.x,maker.z],['shatter',false,mark.x,mark.y]);
  const lens=new PerspectiveCamera(data.rules.hand.fov,width/height,.05,140);
  const events=parts.find(t=>t.name==='amphora').markers;
  const bump=events.find(t=>t.label==='knocked N22'),k=(bump.body-1)/period;
  eq(r.inputs.flatMap((p,i)=>p.bumps.includes(maker.i)?[i]:[]),[k]);
  eq([r.inputs[k].pace,r.inputs[k-1].pace],['run','run']);
  const touched=r.traces.find(p=>Math.hypot(maker.x-p[1],maker.z-p[2])<=maker.knock);
  assert(touched&&touched[0]>=bump.body-period&&touched[0]<bump.body);
  const strip=frames.filter(f=>f.shot==='amphora');
  const first=strip.find(f=>f.body>=touched[0]).output;
  const planes=['left','right','bottom','top','near','far'];
  function shape(prop,code,y){
    const a=prop.place.find(v=>v.code===code),b=pkg.files.get(prop.file).b;
    eq([a.x,a.z,a.room,sha(b)],[maker.x,maker.z,mark.room,prop.sha256]);
    eq(take.visit.requests.find(q=>q.key===prop.file).hash,sha(b));
    // These two GLBs each contain one static, untransformed mesh and
    // one accessor of plain XYZ floats. Reject other packing or skinning.
    eq([b.toString('ascii',0,4),b.readUInt32LE(4),b.readUInt32LE(8)],['glTF',2,b.length]);
    const end=20+b.readUInt32LE(12),g=JSON.parse(b.toString('utf8',20,end));
    eq([g.nodes.length,g.nodes[0],g.meshes.length,g.meshes[0].primitives.length],
      [1,{mesh:0,name:g.nodes[0].name},1,1]);
    const p=g.accessors[g.meshes[0].primitives[0].attributes.POSITION],v=g.bufferViews[p.bufferView];
    eq([p.type,p.componentType,p.sparse,v.buffer,v.byteStride??12],['VEC3',5126,undefined,0,12]);
    const off=end+8+(v.byteOffset??0)+(p.byteOffset??0);
    assert(off+12*p.count<=b.length&&p.count>0);
    const move=new Matrix4().makeRotationY(a.rot*Math.PI/180).setPosition(a.x,y,a.z);
    move.elements=move.elements.map(Math.fround); // instance attribute
    const points=Array.from({length:p.count},(_,i)=>{
      const start=off+i*12;
      return new Vector4(b.readFloatLE(start),b.readFloatLE(start+4),b.readFloatLE(start+8),1).applyMatrix4(move);
    });
    const checks=strip.map(f=>{
      const view=lens.projectionMatrix.clone().multiply(new Matrix4().fromArray(f.viewMatrix));
      const margins=planes.map(()=>-Infinity);
      let inside=0,top=Infinity;
      for(const pt of points){
        const {x,y,z,w}=pt.clone().applyMatrix4(view);
        const d=[w+x,w-x,w+y,w-y,w+z,w-z];
        if(d.every(v=>v>=0))inside++;
        if(w>=lens.near)top=Math.min(top,height*(1-y/w)/2);
        d.forEach((v,i)=>{margins[i]=Math.max(margins[i],v);});
      }
      return {output:f.output,inside,out:planes.filter((_,i)=>margins[i]<-1e-5),
        highestForward:top===Infinity?null:+top.toFixed(2)};
    });
    const outside=checks.filter(t=>t.out.length);
    return {code,sha:sha(b),vertices:p.count,y,checks,
      lastInside:checks.findLast(t=>t.inside)?.output??null,
      excludedFrom:checks.findLast(t=>!t.out.length)?.output+1||strip[0].output,
      outside:outside.length};
  }
  const intact=shape(props.shatter,mark.code,mark.on);
  const shards=shape(props.shatter_broken,mark.code+'/broken',mark.shards??mark.on);
  return {reach:maker.knock,touched:touched[0],first,cue:bump.frame,intact,shards};
}
export function screens(index,take,r,data,chase,compared){
  const {width,height,frames}=take,{map,rules}=data;
  const supplied=new Map(frames.map(f=>[f.output,f]));
  const rows=nightFrames(index),visible=[],overflow=[],links=[],turns=[],parts=[];
  const fix=data.makeBody(data).jobs;
  const sampled=new Set(),drawn=new Set();
  for(const shot of index.shots){
    const prompts=[],notices=[],lines=[],shown=[],wordsAt=[],spots=[],beams=[],mask=[];
    const checks=rows.slice(shot.output,shot.output+shot.count);
    const items=checks.map(t=>t.reuse===null?supplied.get(t.output):chase.frames[t.reuse]);
    for(const [j,row] of checks.entries()){
      const f=items[j],i=row.output,b=r.beats[Math.floor((row.body-1)/period)],p=r.traces[row.body-1];
      eq([f.clock.steps,f.body,f.phase,f.t],[row.clock,row.body,shot.phase,b.t]);
      assert(/^[a-f0-9]{64}$/.test(f.rgb)&&Buffer.from(f.thumb,'base64').length===64*36*3);
      sampled.add(f.rgb);
      if(row.reuse!==null){
        eq([i,f.i,f.torch,p[8],f.cover],[435+j,j,p[7],false,{free:0,entering:.6,hidden:1}[p[6]]]);
        eq([compared.summary.video,compared.hashes.length],[chase.sha,180]);
      }else{
        const s=f.screen;
        eq([s.black,s.title,s.starts],[0,false,{click:false,key:false}]);
        if(s.said)notices.push([i,s.said]);
        if(s.tablet)shown.push(i);
        if(shot.phase==='night'){
          eq([s.hidden,f.torch,!!f.tablet,s.words,f.links],
            [{free:0,entering:.6,hidden:1}[p[6]],p[7],p[8],'',null]);
          if(f.tablet){
            lines.push([i,tablet(f,b,data)]);drawn.add(f.feed.drawn);
          }
          // In bot mode alpha is zero. Position is the previous step,
          // but the look already includes this step's mouse input.
          const prev=r.traces[row.body-2];
          if(prev&&p[6]==='free'&&prev[6]==='free')eq(f.eye,[prev[1],prev[3],prev[2]]);
          const matrix=new Matrix4().makeRotationFromEuler(new Euler(p[5],p[4],0,'YXZ'))
            .setPosition(...f.eye).invert().elements;
          eq(f.viewMatrix.length,16);
          matrix.forEach((v,k)=>near(v,f.viewMatrix[k]));
          if(j&&p[6]==='free'&&r.traces[checks[j-1].body-1][6]==='free'){
            const change=Math.abs(p[4]-r.traces[checks[j-1].body-1][4])*180/Math.PI;
            if(change>0)turns.push({output:i,degrees:change,from:items[j-1].body,to:f.body});
          }
        }else{
          const age=f.clock.steps-index.base-r.traces.length;
          eq(age,j*index.step);eq([s.prompt,f.tablet,f.gameClock,f.torch],['',null,'6:00 AM',true]);
          eq(s.words,age/hz>rules.stage.dawn.doors*.35?words:'');
          if(s.words)wordsAt.push(i);
          links.push(chain(f,age,{map,rules}));
        }
      }
      const prompt=row.reuse===null?f.screen.prompt:f.prompt;
      const label=prompt||(f.screen?.words??'');
      if(bounds(f.dom,label,width,height)===false)overflow.push([i,f.dom]);
      if(prompt)prompts.push([i,prompt]);
      if(label)visible.push(i);
      if(f.torch)beams.push(i);
      if(shot.phase==='night'){
        if(p[6]==='hidden'){
          eq(f.spot,'H'+(p[9]+1));spots.push([i,f.spot]);
          if(!p[8])eq(prompt,'E: get out');
        }
        mask.push([i,p[6]]);
      }
    }
    if(shot.profile)eq([lines.length,beams.length],[shot.profile.tablet,shot.profile.torch]);
    const at=i=>items[i-shot.output];
    for(const m of shot.markers){
      const f=at(m.frame);
      eq([f.body,f.clock.steps],[m.sample,index.base+m.sample]);
      const hide=m.label.match(/^in hiding (H\d+)$/),repair=m.label.match(/^fault fixed (J\d+)$/);
      if(hide)eq([f.spot,f.screen?.prompt??f.prompt],[hide[1],'E: get out']);
      if(repair){
        const job=fix.find(j=>j.code===repair[1]),prev=at(m.frame-1);
        assert(prev.screen.prompt.includes(job.fix)&&!f.screen.prompt.includes(job.fix),job.fix);
        eq(r.final.faults.find(j=>j.code===job.code).fixedAt,m.t);
      }
      if(shot.name.endsWith('-tablet'))eq(f.tablet.jobs.map(j=>j.code),m.label==='all fixed'?[]:[m.label]);
    }
    const part={name:shot.name,first:shot.output,last:checks.at(-1).output,markers:shot.markers,
      torch:beams.length,tablet:lines.length,slab:shown.length,lines:spans(lines),prompts:spans(prompts),
      notices:spans(notices),spots:spans(spots),posture:spans(mask),words:spans(wordsAt.map(i=>[i,words]))};
    parts.push(part);
  }
  eq(parts.filter(a=>a.tablet).map(a=>a.tablet),[38,38,38,53]);
  const peak=turns.sort((a,b)=>b.degrees-a.degrees)[0];
  eq(peak.output,90);near(peak.degrees,index.shots.find(s=>s.name==='amphora').profile.peakFreeYaw.degrees);
  eq(links.length,105);eq([links[0][1],links.at(-1)[1]],[1.15,.05]);
  const falling=links.flatMap(([age,y],i)=>i&&y<links[i-1][1]?[675+i]:[]);
  return {parts,overflow,visible:visible.length,feeds:drawn.size,distinct:sampled.size,peak,
    chain:{pictures:links.length,hash:digest(links),sample:[links[0],links[54],links[90],links.at(-1)],
      moves:[falling[0],falling.at(-1)]}};
}

export async function check(dir,visits,report,clip,decoded,file,takeDir){
  local(visits,report,clip,decoded,file,takeDir);
  const prior=load(visits,'arc'),a=read(report),proof=JSON.parse(a),z=read(join(clip,'frames.json.gz'));
  const chase=unpack(z),d=read(decoded),compared=JSON.parse(d),w=read(file),index=JSON.parse(w);
  eq(index,{...indexNight(prior,proof,chase,compared),walk:sha(a),motion:sha(z),decode:sha(d)});
  eq(sha(read(join(clip,chase.name))),index.reuse);
  const q=read(join(takeDir,'screens.gz')),log=read(join(takeDir,'page.gz')),take=unpack(q),r=unpack(log);
  assert(!Object.hasOwn(take,'problem'),'incomplete visit: '+take.problem);
  eq([take.index,take.source,take.captureList,take.log,take.commands],[sha(w),chase.sha,index.captureList,sha(log),arcDigest]);
  eq([take.width,take.height,take.silent,take.fps,take.step,take.args],
    [chase.width,chase.height,true,index.fps,index.step,chase.args]);
  eq(take.segments.map(s=>[s.name,s.n]),[['before.mp4',435],['after.mp4',165]]);
  eq([take.visit.identity,take.result,take.same],[chase.identity,chase.result,chase.same]);
  eq(r.history,[take.result]);eq(r.rig,prior.r.rig);
  for(const k of ['traces','beats','inputs','senses','story','history','final'])eq(digest(r[k]),chase.same[k],k);
  const m=await model(dir);
  try{
    const page=pageCheck(m,{r,v:take.visit},arc());eq(page,proof.measured.replies);
    const clock=auditClock(index,take,r,prior,proof.measured.ending.limit);
    const view=screens(index,take,r,m.data,chase,compared);
    const jar=amphora(r,take,m,view.parts);
    return {game:index.game,input:index.commands,index:sha(w),chase:chase.sha,decode:sha(d),
      screens:sha(q),log:sha(log),same:take.same,segments:take.segments,page,clock,view,jar,result:take.result};
  }finally{m.pkg.site.clean();}
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,visits,report,clip,decoded,file,takeDir,out,mode,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(!mode||mode==='--verify');local(out);
  const q=await check(dir,visits,report,clip,decoded,file,takeDir);
  for(const p of q.view.parts)console.log(p.first,p.name,JSON.stringify([p.lines,p.prompts,p.notices,p.spots,p.words]));
  for(const s of [q.jar.intact,q.jar.shards])console.log(s.code,'contact, cue, last in, wholly out thereafter',
    q.jar.first,q.jar.cue,s.lastInside,s.excludedFrom,s.checks.filter(t=>[q.jar.first,q.jar.cue].includes(t.output)));
  console.log('Clock',q.clock,'turn',q.view.peak,'chain',q.view.chain,'overflow',q.view.overflow.length);
  receipt(mode?'read':'write',out,q,'R481 observed night');
}
