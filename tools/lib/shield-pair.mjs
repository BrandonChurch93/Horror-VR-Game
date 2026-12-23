// R636. Compare the pail and the shield from title to shelter. The
// emulated sticks and the keyboard are two independent controls, not
// interchangeable captures. No time or device rates inferred from these.
// node tools/lib/shield-pair.mjs ROOT WORK [xr]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {readXR,stock,pictures} from './shield-live.mjs';
import {readDesk} from './shield-desktop.mjs';
import {trial} from './shield-build.mjs';
import {inspect} from './shield-contact.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha,hash,per,hz,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const near=(a,b,eps=1e-5)=>assert(Math.abs(a-b)<eps,a+' vs '+b);
const by=(list,key)=>list.find(o=>o.k===key);
export async function eyes(dir,s){
  eq(s.frames.length,1);
  const f=s.frames[0],b=read(join(dir,s.label+'.webp'));
  eq(sha(b),f.image.webp);eq(f.mask,0);
  const im=sharp(b,{failOn:'warning',limitInputPixels:1280*640}),m=await im.metadata();
  eq([m.format,m.width,m.height],['webp',1280,640]);
  const raw=await im.removeAlpha().raw().toBuffer();
  eq(sha(raw),f.image.rgb);eq([gl(raw,640,0),gl(raw,640,1)],f.gl);
  eq([f.draws.error,f.draws.omit,f.draws.skipped],[0,false,0]);
  assert(f.draws.canvas>0);
  return raw;
}
function difference(a,b){
  eq([a.length,b.length],[640*1280*3,640*1280*3]);
  return [0,1].map(e=>{
    let count=0,over9=0,left=640,top=640,right=-1,bottom=-1;
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const i=3*(y*1280+e*640+x);
      const d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
      if(!d)continue;
      count++;over9+=Number(d>9);
      left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
    }
    return {count,over9,bounds:count?[left,top,right,bottom]:null};
  });
}
// Exclude only the instance representation and its reported height.
// Check the excluded values separately against the model and its pose.
function snapshot(row,current,hit,states){
  const {parts,copy:{kind,at,turn,...copy},item:{tall,...item},...rest}=row;
  const flat=hit&&rest.k>2460;
  eq([copy.code,copy.shown,copy.room,kind,item.code,item.kind,item.canThrow,item.knock,item.drawn],
    ['N17',true,'armour',current?'shield':'clang','N17','clang',false,.45,flat?'fallen':'standing']);
  eq([at,turn],[[6.7,flat?(current?.030041:.139):0,14.1],[79*Math.PI/180,0,flat?(current?2.305362:Math.PI/2):0]]);
  eq(tall,current?.9932:.3632);
  eq(rest.adjacent.map(x=>[x.code,x.kind]),[1,2,6,14,15,16,33].map(i=>['N'+i,i===16?'gauntlet':'clang']));
  if(current){
    const key=flat?'flat':'up';states[key]??=parts;eq(parts,states[key]);
  }else eq(parts.map(a=>a.slice(0,3)),[['metal',7,624]]);
  return {...rest,copy,item};
}
function hearing(beats,hit){
  eq([per,hz,rules.hand.bump,rules.noise.next,beats.length],[15,60,.45,25,234]);
  for(const [i,b] of beats.entries()){
    eq([b.k,b.t,b.step,b.trigger,b.open,b.held],[i*per,i*per/hz,i+1,.45,1,-1]);
    eq(b.hidden,b.t>=44.5?10:-1);
    eq(b.mode,b.t<30?'dormant':!hit||b.t<41||b.t>=56.5?'patrol':b.t<46.5?'hunt':'search');
    eq(b.phase,b.t<43.5?'free':b.t<44.75?'entering':'hidden');
  }
  const bumps=beats.filter(q=>q.bumps.length).map(b=>[b.t,b.bumps]);
  const sounds=beats.flatMap(q=>q.sounds.filter(s=>s.thing).map(s=>[q.t,s.what,s.kind,s.thing,s.x,s.z]));
  eq(bumps,hit?[[41,[16]]]:[]);eq(sounds,hit?[[41,'knocked','clang','N17',6.7,14.1]]:[]);
  const x=by(beats,2460),after=by(beats,2565);
  const triggers=x.signal.map(s=>[s.r,s.node,s.what??'impact']);
  eq(triggers,hit?[[25,2705,'impact'],[20,2705,'run']]:[[20,2789,'run']]);
  eq(x.events.filter(s=>s.type==='bump'||s.type==='hunt'),hit?
    [{type:'bump',what:'N17'},{type:'hunt',who:'listener'}]:[]);
  if(hit){
    eq([x.target,x.heard,x.loud,after.target,after.heard],[2705,41,true,2865,42.75]);
    eq(by(beats,2550).target,2866);
    assert(x.distance>20&&x.distance<25);
  }
  const nearest=beats.filter(b=>b.t>=41).reduce((a,b)=>a.physical<=b.physical?a:b);
  if(hit){eq(nearest.t,47);near(nearest.physical,1.05119);}
  const changes=beats.filter((q,i)=>!i||['mode','phase','hidden'].some(k=>q[k]!==beats[i-1][k]))
    .map(q=>[q.t,q.mode,q.phase,q.hidden]);
  return {bumps,sounds,triggers,changes,nearest:[nearest.t,nearest.physical],impact:[x.target,x.distance],feet:[after.heard,after.target]};
}
function route(rows,hit){
  const at=k=>by(rows,k),d=Math.hypot(at(2458).at[0]-6.7,at(2458).at[1]-14.1);
  near(d,hit?.4:8/15);
  eq(d<rules.hand.bump,hit);
  for(const k of [2431,2458,2461,2470,2485,2504,2519,2554])eq(at(k).pace,'run');
  for(const [k,expected] of [[2554,[.9,15.1]],[3510,[.9,13.9]]])at(k).at.forEach((v,i)=>near(v,expected[i]));
  eq([at(1282).torch,at(1313).torch,at(2555).torch,at(3510).inside,at(3510).phase,at(3510).mode],
    [false,true,false,10,'hidden','patrol']);
  return d;
}
function hands(log){
  const before=by(log,2584),after=by(log,2585);
  for(const [i,q] of [before,after].entries()){
    eq([q.grip.code,q.grip.need,q.grip.held,q.grip.spent,q.pulses],['H11',.2,true,!!i,i]);
    near(q.hand[2]-q.grip.rest[2],i?.201:.199);
  }
  eq(after.last.code,'H11');eq(log.at(-1).pulses,1);
  return [before.hand[2]-14.5,after.hand[2]-14.5];
}
export async function pair(root,w,xrOnly=false){
  const states={},summary=[];
  for(const mode of ['knock','miss']){
    const hit=mode==='knock',sides=['stock','trial'],pin=[stock,trial];
    const [a,b]=sides.map((id,i)=>readXR(join(w,'shield483-'+id+'-'+mode),mode,pin[i]));
    eq(a.v.beats,b.v.beats);eq(a.v.version,b.v.version);eq(a.v.card,b.v.card);
    eq(a.v.log.length,121);
    const scrub=(v,current)=>v.log.map(({draws,now,...other})=>({...other,now:now&&snapshot(now,current,hit,states)}));
    eq(scrub(a.v,false),scrub(b.v,true));
    const rows=b.v.log.filter(l=>l.now).map(l=>l.now);
    const xr={old:a.visit,now:b.visit,packets:b.v.log.length,samples:rows.length,beats:hash(b.v.beats),
      d:route(rows,hit),grip:hands(b.v.log),hearing:hearing(b.v.beats,hit),views:{}};
    for(const [i,key] of pictures.entries()){
      const [x,y]=await Promise.all([a,b].map(r=>eyes(r.dir,r.v.shots[i])));
      const diff=xr.views[key]=difference(x,y);
      if(['front','closest','passed'].includes(key))assert(diff.every(r=>r.over9>0),key);
    }
    const row={mode,xr};summary.push(row);
    if(!xrOnly){
      const dirs=['desk483-stock-'+(hit?'paced':'miss'),'desk483-trial-'+mode].map(k=>join(w,k));
      const [old,now]=dirs.map((dir,i)=>readDesk(dir,mode,pin[i]));
      eq(old.beats,now.beats);eq(old.keys,now.keys);eq(old.switches,now.switches);eq(old.read,now.read);eq(old.version,now.version);
      const screen=(d,current)=>d.frames.map(q=>[q.label,q.k,q.room,q.prompt,q.viewport,q.audio.count,snapshot(q.now,current,hit,states)]);
      eq(screen(old,false),screen(now,true));
      for(const d of [old,now]){
        eq(d.pulses.map(q=>[q.k,q.t,q.count]),hit?[[2460,41,1]]:[]);
        eq([d.audio.missing,d.audio.unknown],[[],[]]);
        const drops=d.frames.filter(f=>f.k>=2408).map(f=>f.audio.dropped);
        assert(drops.every(n=>n===drops[0]),'audio slot drops during live sprint or cover');
        if(hit)eq(d.pulses[0].sounds,by(d.beats,2460).sounds);
      }
      const desk=row.desk={old:sha(read(join(dirs[0],'desktop.json.gz'))),now:sha(read(join(dirs[1],'desktop.json.gz'))),
        samples:now.frames.length,d:route(now.frames.map(f=>f.now),hit),beats:hash(now.beats),
        hearing:hearing(now.beats,hit),audio:[old.audio,now.audio],pictures:now.frames.filter(f=>f.jpg).map(f=>[f.label,f.jpg])};
      eq(desk.hearing.changes,xr.hearing.changes);eq(desk.hearing.sounds,xr.hearing.sounds);near(desk.d,xr.d);
      eq(now.audio.dropped,0);
    }
    console.log('Pair',JSON.stringify(row));
  }
  const contact=await inspect(root,states.up,states.flat);
  console.log('Contact',JSON.stringify(contact));
  const seal=hash({summary,contact});console.log('Verified',xrOnly?'XR':'XR+desktop',seal);
  return {summary,contact,seal};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,w,op,...rest]=process.argv.slice(2);eq(rest,[]);assert(!op||op==='xr');
  await pair(root,w,op==='xr');
}
