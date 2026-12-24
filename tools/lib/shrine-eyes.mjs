// R666. Each live pair is sampled from the player draw. The stationary
// comparisons are diagnostics only. Do not call a projected head visible
// or treat a word fitting in the viewport as proof that it can be read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector4} from 'three';
import {sha,hash,hz} from './listener-walk.mjs';
import {sampleCover} from './daybreak-eyes.mjs';
import {endAge} from './daybreak-live.mjs';
import {dawn,split} from './daybreak-route.mjs';
import {cloud} from './shrine-run.mjs';
import {times} from './shrine-check.mjs';
import {order,ends} from './shrine-live.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(4);
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const project=({proj,view},n,at)=>{
  const clip=new Matrix4().fromArray(proj).multiply(new Matrix4().fromArray(view).invert());
  const v=new Vector4(...at,1).applyMatrix4(clip);
  const x=n*(1+v.x/v.w)/2,y=n*(1-v.y/v.w)/2;
  return {x:round(x),y:round(y),front:v.w>0&&Math.abs(v.z)<v.w&&Math.min(x,y)>=0&&Math.max(x,y)<n};
};
// Independent masks are not a four-way comparison. Count only pixels
// that actually change, not speculative signal behind opaque letters.
export function ink(b,e,n){
  if(!b.bare)return null;
  let changed=0,bright=0,overlap=0;
  for(let y=0;y<n;y++){
    const first=3*n*(2*y+e);
    for(let i=first;i<first+3*n;i+=3){
      if(!different(b.live,b.bare,i))continue;
      changed++;
      bright+=+(Math.min(...b.live.subarray(i,i+3))>=128);
      if(b.pursuer)overlap+=+different(b.live,b.pursuer,i);
    }
  }
  return {changed,bright,overlap};
}
export async function sample(p,s,r,b){
  if(p.mode==='probe')return sampleCover(p,s,r,b,'free');
  const [, ,grab,spent,entry,inside]=times[p.mode],k=s.step;
  const cover=k<entry?'free':inside===null||k<inside?'entering':'hidden';
  const q=await sampleCover(p,s,r,b,cover);
  eq([q.cover,q.actor,q.same===false],[cover,'statue',false]);
  if(k>split&&r.phase==='night')eq([q.torch,q.room,q.tablet],[false,'antiq',false]);
  const handle=r.edge?.code==='H18'&&r.edge.mode==='in';
  const pulling=k>=grab&&k<=spent;
  if(pulling)eq([handle,r.edge.held,r.bar,r.edge.spent],[true,true,r.edge.handle,k===spent]);
  for(const [e,eye] of q.eyes.entries()){
    eye.ink=ink(b,e,p.eye);
    if(handle){
      eye.bar=project(s.draw.eyes[e],p.eye,r.bar);
      eye.grip=project(s.draw.eyes[e],p.eye,r.grasp.grip);
    }
    if(pulling)eq([eye.bar.front,eye.grip.front],[true,true],p.mode+' '+k+' grip '+e);
    if(q.dark===1&&q.screen==='title')assert(q.range[e].bright>0);
    else if(q.dark===1||q.black)eq([q.range[e].peak,eye.body?.changed??0],[0,0]);
  }
  const face=r.figures[0];
  return {...q,player:r.player.hidden,shown:face.shown,root:face.at,rule:r.actors[0],
    turn:[r.head.yaw,r.head.pitch].map(round),pull:handle?round(r.edge.d):null,
    grip:handle?{held:r.edge.held,spent:r.edge.spent,near:r.near,closed:r.controls.left.buttons[1]}:null};
}

export function evaluate(views,stats){
  const key=(m,k,a)=>[m,k,a].join(':'),group=new Map(views.map(q=>[key(q.m,q.k,q.age),q]));
  eq([views.length,group.size],[132,132]);
  const at=(m,k,a=0)=>{const id=key(m,k,a);assert(group.has(id),id);return group.get(id);};
  const first={},crops=[],bars=[],cuts=[],dark=[],encounter=[],outcome=[],prompts=[],matched=[],boards=[];
  for(const m of order.slice(1)){
    const log=stats.find(v=>v.mode===m),end=ends[m],life=m==='save',limit=endAge[life?'dawn':'caught'];
    const row=views.filter(v=>v.m===m),last=at(m,end-1),contact=at(m,end);
    const home=at(m,end,limit+hz),press=at(m,0,limit+hz),fresh=at(m,15,limit+hz+15);
    eq(row.length,log.shots);eq([last.phase,contact.phase,home.phase,home.screen,home.dark,press.night,fresh.night],
      ['night',life?'dawn':'caught','title','title',0,2,2]);
    eq([home.summaryLine,home.report,fresh.report],[log.line,log.line,log.line]);
    for(const q of [home,fresh])assert(q.range.every(a=>a.lit>0));
    if(life){
      eq([end,last.nightClock,contact.nightClock,contact.dark,last.player],[dawn,'5:59 AM','6:00 AM',1,'H18']);
      for(const age of [60,90,120,180,210,240])assert(at(m,end,age).range.every(a=>a.lit>0));
    }else{
      // Entering, unlike already being hidden, changed the rig height
      // on the contact image. This is not the final catch blackout.
      const during=m!=='seen',after=at(m,end,22);
      eq([contact.dark,contact.cut,contact.black,after.dark,after.black],
        [+during,+during,false,0,false]);
      assert(after.range.every(r=>r.lit>0));
      for(const a of [0,22,72,85,145,179])eq(at(m,end,a).black,a>84);
      for(const a of [85,145,179])eq(at(m,end,a).range.map(r=>r.peak),[0,0]);
    }
    const [, ,grab,spent,entry,inside]=times[m];
    eq([at(m,grab).grip.held,at(m,spent).grip.spent,at(m,spent).pull],[true,true,.2]);
    if(inside){
      const open=at(m,log.clear);
      eq([at(m,entry).dark,at(m,inside).cut,open.dark,open.player,open.action],[1,.944444,0,'H18',life?'patrol':'open']);
      assert(open.eyes.every(a=>a.words&&a.ink.changed>0));
    }else eq([entry,contact.cover,contact.player],[end,'entering',null]);
    outcome.push([m,contact.phase,contact.cover,contact.nightClock,home.summaryLine,home.range.map(a=>a.bright)]);
    first[m]={};
    for(const q of row){
      const {k,age,eyes}=q;
      if(q.dark===1&&q.screen==='title')boards.push([m,k,age,...q.range.map(a=>a.bright)]);
      else if(q.black||q.dark===1)cuts.push([m,k,age]);
      else if(q.dark)dark.push([m,k,age,q.dark]);
      if(q.prompt){
        prompts.push([m,k,age,...eyes.map(a=>[a.ink.changed,a.ink.bright,a.ink.overlap])]);
        for(const [e,a] of eyes.entries())if(a.words.out)crops.push([m,k,age,e,a.words.out,a.words.all]);
      }
      if(q.grip)bars.push([m,k,q.pull,q.grip,...eyes.map(a=>[a.bar.x,a.bar.y,a.grip.x,a.grip.y])]);
      if(!eyes[0].body||k<=split)continue;
      const pair=eyes.map(({body:b})=>[b.projected,b.changed,b.strong,b.headStrong]);
      encounter.push([m,k,age,q.cover,q.action,q.dark,...pair]);
      for(const field of ['changed','strong','headStrong']){
        if(eyes.every(a=>a.body[field]>0)){
          const phase=q.phase==='caught'?'caught':q.cover;
          const record=first[m][phase]??={};
          record[field]??=[k,age,...eyes.map(a=>a.body[field])];
        }
      }
    }
  }
  // These views share head pose, aperture, location, and rule clock.
  // The late arm sample did not steer the view to aim at the threat.
  for(const k of [41812,41835,41865,41880,41895,41910]){
    const a=at('save',k),b=at('seen',k);
    const lens=q=>[q.lens,q.turn,q.position,q.prompt,q.cover,q.dark,q.t,q.nightClock,q.player];
    eq(lens(a),lens(b));eq([a.action,b.action,a.dark,a.cover],['patrol','open',0,'hidden']);
    matched.push([k,a.live===b.live,a.eyes.map(e=>e.body.strong),b.eyes.map(e=>e.body.strong)]);
  }
  eq(boards.map(a=>a.slice(0,3)),['early','miss','seen'].map(m=>[m,ends[m],endAge.caught]));
  // These are sample bounds, not the exact first instant a player
  // could recognise the pursuer. Four matched draws still agree even
  // though the rules already know whether the Statue saw the entry.
  eq(matched.map(a=>a[1]),[true,true,true,true,false,false]);
  eq([first.save.hidden.strong[0],first.seen.hidden.strong[0]],[42045,41895]);
  eq([first.early.caught.strong[1],first.miss.caught.strong[1],first.seen.caught.strong[1]],[22,22,0]);
  for(const [,same,saved,found] of matched){
    eq(saved,[0,0]);eq(found.every(v=>v>0),!same);
  }
  eq(crops.map(a=>a.slice(0,4)),[41921,41922,41925].flatMap(k=>[0,1].map(e=>['miss',k,0,e])));
  const findings={first,crops,bars,cuts,dark,encounter,outcome,prompts,matched,boards};
  for(const [name,value] of Object.entries(findings))console.log(name,JSON.stringify(value));
  return findings;
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);eq(Object.keys(visits),order);
  const findings=evaluate(views,record.stats);console.log('Findings',hash(findings));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const b=Buffer.from(JSON.stringify(await audit())+'\n'),file='out/work/pixels513.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length);
}
