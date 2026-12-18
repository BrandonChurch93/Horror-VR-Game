// node tools/lib/shelter-read.mjs BUILT_CHECKOUT WALK.json VISIT... [--part] [--controls] [--report NEW.json]
// Check the recorded visits offline. No restart, modified game or artwork.
// Only pair ordinary nights at the same position, angle, time and light.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {PerspectiveCamera} from 'three';
import {worker,entry,missing,sight} from './static-night-package.mjs';
import {game,js,sha,digest,atBody} from './locker-night.mjs';
import {museum,plan,tours,walker,size} from './shelter-route.mjs';
import {validate} from './shelter-walk.mjs';
import {pixels,verifyFrames} from './shelter-markers.mjs';

const [dir,walk,...args]=process.argv.slice(2);
const roots=args.splice(0,args.findIndex(s=>s.startsWith('--'))<0?args.length:args.findIndex(s=>s.startsWith('--')));
const controls=args.includes('--controls'),part=args.includes('--part'),at=args.indexOf('--report');
assert(roots.length&&(!part||at<0)&&args.length===+part+(+controls)+(at<0?0:2));
if(at>=0)assert(args[at+1]&&!args[at+1].startsWith('--'));
const eq=assert.deepEqual,copy=o=>JSON.parse(JSON.stringify(o)),sort=a=>a.slice().sort();
const near=(x,y,id)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-8,id+': '+x+' vs '+y);
function compare(a,b,id){
  eq(a.length,b.length,id);
  for(let i=0;i<a.length;i++){
    if(typeof b[i]==='number')near(a[i],b[i],id+' column '+i);
    else eq(a[i],b[i],id+' column '+i);
  }
}
const m=await museum(dir),{pkg,g,data,faces}=m,{width,height}=size;
const file=read(walk),test=JSON.parse(file);
eq(test.pin,m.pin);eq(test.faces,copy(faces));eq(test.summary,validate(m,test.nights,test.rows));
assert(test.summary.trips===92&&test.summary.entered===64&&test.summary.refused===28);
const lookup=new Map();
for(const root of roots)for(const f of readdirSync(root)){
  assert(tours.some(t=>t.name===f)&&!lookup.has(f),f);
  lookup.set(f,join(root,f));
}
if(!part)eq(sort([...lookup.keys()]),sort(tours.map(t=>t.name)));
const names=tours.filter(t=>lookup.has(t.name));
sharp.cache(false);

function load(r,t){
  eq([r.complete,r.info,r.script,r.fresh],[true,{...t.query,commit:game.slice(0,7)},js,{cookies:[],origins:[]}]);
  eq([r.problems,r.console,r.blocked,r.trace.loss,r.trace.phases],[[],[],[],0,['title','night']]);
  eq(r.trace.keys,[['keydown','Enter',true],['keyup','Enter',true]]);
  assert(Number.isSafeInteger(r.started)&&Number.isSafeInteger(r.base)&&r.base>=0&&r.elapsed>0&&r.version);
  eq(r.workers,['/'+worker]);eq(r.failed,[['/'+missing,'net::ERR_ABORTED']]);
  const keys=r.requests.map(q=>q.key);
  eq(keys[0],'index.html');eq(keys.filter(k=>k===entry).length,1);
  eq(r.requests.filter(q=>q.status!==200).map(q=>q.key),[missing]);
  eq(keys.filter((k,i)=>keys.indexOf(k)!==i),[sight]);
  for(const {id,sha:hash} of g.summary.meshes)
    eq(r.requests.filter(q=>q.key==='rooms/'+id+'.glb').map(q=>q.hash),[hash]);
  const log=r.requests.map(q=>{
    const url=q.key==='index.html'?'/?'+new URLSearchParams(t.query):'/'+q.key;
    const f=q.key===missing?{type:'text/plain',b:Buffer.alloc(0),hash:sha('')}:pkg.files.get(q.key);
    assert(f&&f.hash);
    eq([q.url,q.method,q.status,q.n,q.hash,q.type,q.rejected],
      [url,'GET',q.key===missing?404:200,f.b.length,f.hash,f.type,null],q.key);
    return [url,q.status];
  });
  eq(sort(r.records),sort(log));return log.length;
}

function replay(t){
  const p=plan(m,t),w=walker(m,t.seed),{b}=w,steps=[],states=[],notes=[];
  const holds=new Map(p.frames.map(f=>[f.pose[0],f.name]));
  for(const input of p.commands){
    steps.push([b.steps,b.x,b.z,b.eye,b.phase,b.hidden,b.torch]);
    w.step({...input,screen:input.tablet});
    if(holds.has(b.steps)){
      states.push(w.s.state().player);
      notes.push(b.steps<b.saidUntil&&b.said!==b.prompt&&b.said!==b.prompt+'.'?b.said:'');
    }
  }
  eq(w.stats(),p.head.stats);
  eq(p.head.shut,test.nights.find(n=>n.seed===t.seed).shut);
  return {...p,steps,states,notes};
}
function travel(r,p){
  eq(r.head,copy(p.head));eq(r.inputHash,p.head.stats.commands);
  eq(r.trace.path.length,p.steps.length);eq(r.trace.beats.length,p.beats.length);
  for(const [i,row] of r.trace.path.entries())compare(row,p.steps[i],'input '+i);
  for(const [i,[pose,cues,events]] of r.trace.beats.entries()){
    const [expected,a,b]=p.beats[i];compare(pose,expected,'callback '+i);
    eq([pose[0],pose[15],pose[16],pose[23],pose[24]],[i*m.period,i+1,i*data.rules.dt,[false,false,false],0]);
    eq([cues,events],copy([a,b]));
  }
  eq(r.frames.map(f=>f.name),p.frames.map(f=>f.name));
}
// Centres in the two mapped pieces of furniture. Check the placement
// too: a non-empty list alone would not prove where a cover went.
function covers(actual,shut){
  const alcove=data.map.furn.find(r=>r.id==='alcove'),rail=data.map.furn.find(r=>r.id==='coats');
  const w=(alcove.x1-alcove.x0-.2-.72)/2;
  const curtain=[alcove.x0+.1+w/2,alcove.x1-.1-w/2].map(x=>[x,(alcove.h-.14)/2+.02,alcove.y0+.04]);
  const coats=[.33,.49].map(z=>[rail.x0+.2,rail.h-.08-1.15/2,faces.H21.exit[1]-z]);
  const want=[['H19','curtain',curtain],['H21','coats',coats]];
  eq(actual.length,want.length);
  for(const [i,[code,kind,points]] of want.entries()){
    const a=actual[i];
    eq([a.code,a.cover,a.pieces,a.drawn.length],[code,kind,2,shut.includes(code)?0:2]);
    for(const [j,v] of a.drawn.entries())compare(v,points[j],code+' cover');
  }
}
function frame(row,i,p,base){
  const {a,b,name,markers}=row,f=p.frames[i],{code,rule,pose}=f,shut=p.head.shut;
  eq([name,a.phase,a.rule,a.night,a.brain,a.speed,a.clock.alpha,a.clock.steps-base,a.inputs,a.viewport],
    [f.name,'night',rule,1,false,1,0,atBody(rule),pose[0],[width,height,width,height]],name);
  compare(a.pose,pose,name);eq([a.player,a.prompt,a.said],[p.states[i],pose[11],p.notes[i]],name);
  const fixed=({clock:{pictures,...clock},msec,covers,...rest})=>({clock,...rest});
  eq(fixed(a),fixed(b),name+' changed at hold');
  assert(a.msec>0&&b.msec>=a.msec&&b.clock.pictures>=a.clock.pictures);
  const {camera}=a,c=new PerspectiveCamera(data.rules.hand.fov,width/height,.05,140);
  c.position.fromArray(f.camera);c.rotation.set(pose[5],pose[4],0,'YXZ');c.updateMatrixWorld(true);
  compare(camera.position,f.camera,name+' eye');compare(camera.projection,c.projectionMatrix.toArray(),name+' lens');
  compare(camera.inverse,c.matrixWorldInverse.toArray(),name+' direction');
  verifyFrames(faces,markers,shut,a.player.hidden);covers(a.covers,shut);
  const outside=name.endsWith('Beam')||name.endsWith('Dark');
  eq(!!row.samples,outside);
  if(outside){
    const [x,y,z]=camera.position,[u,v]=faces[code].exit;
    near(Math.hypot(x-u,z-v),faces[code].far.distance,code+' mouth');
    assert(faces[code].far.distance>data.rules.hand.use&&!(a.prompt+a.said).includes(faces[code].name));
    eq([pose[7],pose[18],pose[9],pose[21],pose[22]],['free',-1,name.endsWith('Beam'),name.endsWith('Beam'),false]);
    g.check(x,z,y);
  }
}
const hash=s=>assert(/^[a-f0-9]{64}$/.test(s));
const sum=a=>a.reduce((n,x)=>n+x,0),round=x=>+x.toFixed(4);
// Lossless 3x3 pixel patches were recorded before JPEG encoding.
// Reproject independently and check their locations and proximity to
// the *saved* frame. Never use a JPEG difference as the original signal.
function samples(row,f,rgb){
  const actual=row.samples,expected=pixels(rgb,faces[f.code],row.a.camera);
  eq(actual.length,3);let error=0,bytes=0;
  for(const [k,line] of expected.entries()){
    eq(actual[k].length,line.length);
    for(const [i,[x,y,block]] of line.entries()){
      const [xx,yy,data]=actual[k][i],b=Buffer.from(data,'base64'),jpg=Buffer.from(block,'base64');
      eq([xx,yy,b.length,b.toString('base64')],[x,y,27,data]);
      for(let j=0;j<b.length;j++){error+=Math.abs(b[j]-jpg[j]);bytes++;}
    }
  }
  // Check gross file mix-ups, not player visibility. Lossy JPEG error
  // and the raw open/shut difference are reported separately.
  assert(error/bytes<10,row.name+' sample/JPEG discrepancy');
  return round(error/bytes);
}
function match(x,y){
  const a=x.row.a,b=y.row.a;
  eq([a.camera,a.pose.slice(0,-1),a.rule,a.viewport,a.prompt,a.said,a.player],
     [b.camera,b.pose.slice(0,-1),b.rule,b.viewport,b.prompt,b.said,b.player],x.row.name);
  eq(x.row.name,y.row.name);assert(x.t.seed!==y.t.seed);
  const lines=x.row.samples.map((line,k)=>{
    let changed=0,total=0,diff=0,pixels=0;
    const patch=[];
    eq(line.length,y.row.samples[k].length);
    for(const [i,[u,v,data]] of line.entries()){
      const [xx,yy,other]=y.row.samples[k][i];eq([xx,yy],[u,v]);
      const l=Buffer.from(data,'base64'),r=Buffer.from(other,'base64');eq([l.length,r.length],[27,27]);
      let delta=0;
      for(let j=0;j<27;j+=3){
        const d=Math.abs(l[j]-r[j])+Math.abs(l[j+1]-r[j+1])+Math.abs(l[j+2]-r[j+2]);
        changed+=+(d!==0);diff+=d;delta+=d;pixels++;
      }
      total+=+(delta!==0);patch.push(round(delta/27));
    }
    return {n:line.length,changed:total,pixels,changedRGB:changed,mean:round(diff/(3*pixels)),patch};
  });
  return {code:x.f.code,light:a.pose[9],first:x.t.name,second:y.t.name,
    sameState:x.f.open===y.f.open,time:a.pose[16],lines,identical:x.row.raw===y.row.raw};
}
let rejected=0;
function reject(orig,check,mutations){
  for(const fn of mutations){const v=copy(orig);fn(v);assert.throws(()=>check(v));rejected++;}
}
const seen=new Map(),visits={},pairs=[],like=[];
for(const t of names){
  const root=lookup.get(t.name),bytes=read(join(root,'record.json.gz'));
  const r=JSON.parse(gunzipSync(bytes)),n=load(r,t),p=replay(t);
  travel(r,p);const photos=[];let end=-1;
  eq(sort(readdirSync(root)),sort(['record.json.gz',...p.frames.map(f=>f.name+'.jpg')]));
  for(const [i,row] of r.frames.entries()){
    const f=p.frames[i],{a,b,name,jpg}=row;
    frame(row,i,p,r.base);assert(a.msec>=end);end=b.msec;
    eq(jpg.file,name+'.jpg');hash(row.raw);hash(row.png);
    const buf=read(join(root,jpg.file));eq([sha(buf),buf.length],[jpg.sha,jpg.bytes]);
    const pic=sharp(buf),meta=await pic.metadata();
    eq([meta.format,meta.width,meta.height,meta.channels],['jpeg',width,height,3]);
    const rgb=await pic.raw().toBuffer(),photo={name,code:f.code,open:f.open,time:a.pose[16],
      light:a.pose[9],prompt:a.prompt,said:a.said,phase:a.pose[7],jpg:jpg.sha,raw:row.raw};
    if(row.samples){
      photo.jpegError=samples(row,f,rgb);
      if(!seen.has(name))seen.set(name,[]);
      seen.get(name).push({t,row,f});
    }
    photos.push(photo);
  }
  if(controls&&t.name==='court2'){
    reject(r,v=>load(v,t),[v=>v.trace.keys[0][2]=false,v=>v.blocked.push('outside'),v=>v.requests.pop(),
      v=>v.requests.find(q=>q.key==='rooms/armour.glb').hash='',v=>v.trace.loss++,v=>v.script='']);
    reject(r,v=>travel(v,p),[v=>v.trace.path[15][1]+=.1,v=>v.trace.beats[0][0][18]=0,
      v=>v.trace.beats.pop(),v=>v.trace.beats[20][1]=[],v=>v.frames.pop(),v=>v.head.shut.pop()]);
    reject(r.frames[0],v=>frame(v,0,p,r.base),[v=>v.a.covers[1].drawn.pop(),v=>v.markers[13].fill(0),
      v=>v.a.camera.inverse[1]+=.05,v=>v.a.clock.alpha=.1,v=>v.b.clock.steps++,v=>v.a.pose[9]=false,
      v=>v.a.player.hidden='H14',v=>v.a.prompt='hide',v=>v.a.speed=2,v=>v.a.viewport[0]++]);
    const rgb=await sharp(read(join(root,r.frames[0].jpg.file))).raw().toBuffer();
    reject(r.frames[0],v=>samples(v,p.frames[0],rgb),[v=>v.samples[1][0][0]++,v=>v.samples[0].pop(),
      v=>v.samples[2][0][2]='!',v=>{for(const line of v.samples)for(const b of line)b[2]=Buffer.alloc(27,255).toString('base64');}]);
  }
  visits[t.name]={seed:t.seed,version:r.version,requests:n,record:sha(bytes),stats:r.head.stats,shut:r.head.shut,photos};
}
for(const [key,list] of seen){
  if(part&&list.length===1)continue;
  const open=list.filter(v=>v.f.open),closed=list.filter(v=>!v.f.open);
  assert(open.length&&closed.length,key+' needs opposite nights');
  for(const a of open)for(const b of closed)pairs.push(match(a,b));
  for(const group of [open,closed])if(group.length>1)like.push(match(group[0],group[1]));
}
const codes=sort([...new Set(pairs.map(v=>v.code))]),photos=Object.values(visits).flatMap(v=>v.photos);
const totals={visits:names.length,pictures:photos.length,frames:photos.length*Object.keys(faces).length,
  inputs:sum(Object.values(visits).map(v=>v.stats.steps)),rules:sum(Object.values(visits).map(v=>v.stats.rules)),
  requests:sum(Object.values(visits).map(v=>v.requests)),pairs:pairs.length,controls:like.length,
  codes:codes.length,patches:sum(pairs.flatMap(r=>r.lines.map(l=>l.n))),
  noPixelChange:sum(pairs.flatMap(r=>r.lines.map(l=>l.n-l.changed))),
  blankRows:pairs.filter(r=>r.lines.some(l=>!l.changed)).map(v=>[v.code,v.light]),
  identicalControls:like.filter(l=>l.identical).length,
  controlPatchesChanged:sum(like.flatMap(r=>r.lines.map(l=>l.changed))),
  maxJpegError:Math.max(...photos.map(p=>p.jpegError??0)),rejected};
if(!part){
  eq(codes,sort(test.summary.mayClose));eq([names.length,pairs.length,like.length],[9,38,8]);
  eq(new Set(names.map(t=>visits[t.name].version)).size,1);
  for(const code of codes)for(const light of [true,false])assert(pairs.some(r=>r.code===code&&r.light===light));
  eq(visits.court2.photos.map(v=>v.phase),['free','free','free','entering','hidden','hidden','free']);
  eq(visits.court1.photos[2].raw,visits.court1.photos[3].raw);
  eq(visits.court1.photos[3].prompt+'.',visits.court1.photos[4].said);
}
const result={pin:m.pin,walk:sha(file),visits,pairs,like,totals};
pkg.site.clean();
console.log(JSON.stringify(totals));
for(const q of [...pairs,...like])console.log(q.code,q.light?'on':'off',q.first,q.second,q.sameState?'same':'open-shut',
  q.lines.map(l=>l.changed+'/'+l.n+' mean '+l.mean).join(' | '));
console.log('report',digest(result));
if(at>=0)write(args[at+1],JSON.stringify(result)+'\n',{flag:'wx'});
