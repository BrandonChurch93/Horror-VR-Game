// R662. Separate the AI's hunt, player warning and catch. A mask comparison
// is an attribution test, not a guarantee a person can recognise the figure.
// Use after daybreak-eyes write and the independent --daybreak recount.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {choices,split} from './daybreak-route.mjs';

const eq=assert.deepStrictEqual,w='out/work/',base=w+'daybreak509-cloud/';
const data=JSON.parse(read(w+'pixels509.json')),receipt=read(base+'receipt.json'),raw=JSON.parse(receipt);
eq([sha(receipt),raw.ok,raw.errors],[data.receipt,true,[]]);
const evidence=(m,file)=>{
  const k=m+'/'+file,b=read(base+k);
  eq(raw.entries[k],[b.length,sha(b)]);
  return b;
};
const point=q=>q&&[q.k,q.age,...q.eyes.map(a=>[a.body.projected,a.body.changed,a.body.strong,a.body.headStrong])];
const round=x=>+x.toFixed(6);
function tell(m,rows){
  const u=data.stats.find(a=>a.mode===m),event=u.events.find(e=>e[1]==='hunt');
  const first=rows.find(q=>q.k===split),last=rows.find(q=>q.k===u.steps-1);
  const at=rows.find(q=>q.k===u.steps&&q.age===0);
  eq([first.phase,last.phase,at.phase,at.nightClock],['night','night',u.end,u.clock]);
  const visible=rows.filter(q=>q.eyes[0].body);
  assert(visible.every(q=>q.night===1&&!q.tablet&&!q.torch&&q.eyes.length===2&&q.same));
  const before=visible.filter(q=>q.phase==='night');
  assert(before.at(-1)===last&&before.every((q,i)=>q.age===0&&q.k<u.steps&&(!i||q.k>before[i-1].k)));
  const two=(q,f)=>q.eyes.every(a=>a.body[f]>0);
  const firstBoth=before.find(q=>two(q,'strong'));
  const firstHead=before.find(q=>two(q,'headStrong'));
  const pause=before.filter(q=>q.eyes.some(a=>a.body.projected>0&&!a.body.changed));
  const onlyOne=before.filter(q=>q.eyes.filter(a=>a.body.strong>0).length===1);
  const start=event&&before.find(q=>q.k>event[0]);
  const after=visible.find(q=>q.phase==='caught'&&two(q,'strong'));
  const alert=q=>q&&[...point(q),round((u.steps-q.k)/hz)];
  if(m==='bull')eq([at.phase,event,after],['dawn',undefined,undefined]);
  else{
    eq([u.steps-1,event[2],at.phase,at.actor],[u.events.at(-1)[0],u.caughtBy,'caught',u.caughtBy]);
    eq(u.events.at(-1).slice(1),['caught',u.caughtBy]);
  }
  return {m,actor:last.actor,before:before.length,hunt:event?.[0]??null,afterHunt:point(start)??null,
    any:point(before.find(q=>two(q,'changed')))??null,first:alert(firstBoth)??null,head:alert(firstHead)??null,
    projectionOnly:pause.map(q=>q.k),oneEye:onlyOne.map(q=>q.k),stride:point(last),
    contact:at.phase==='caught'?point(at):null,after:point(after)??null,
    late:before.filter(q=>q.k>=(event?.[0]??u.steps-1)).map(q=>[q.k,...q.eyes.map(a=>a.body.strong)])};
}
// Count lit rows in the actual settled title image, not the much larger
// canvas drawn in memory. This window contains the heading, report and
// start instruction for this recorded pose only. The dim help follows.
function bands(rgb,e){
  const out=[];
  for(let y=212;y<282;y++){
    let count=0;
    for(let x=192;x<448;x++){
      const i=3*(y*1280+e*640+x);
      if(Math.min(rgb[i],rgb[i+1],rgb[i+2])>90)count++;
    }
    if(!count)continue;
    if(out.at(-1)?.[1]!==y-1)out.push([y,y,0]);
    const line=out.at(-1);line[1]=y;line[2]+=count;
  }
  return out.map(([a,b,n])=>[a,b,b-a+1,n]);
}
const reset=[],titles=[];
sharp.cache(false);sharp.concurrency(1);
for(const m of choices){
  const v=JSON.parse(gunzipSync(evidence(m,'visit.json.gz')));
  const [wait,press,release]=v.log.slice(-3);
  const title=v.shots.at(-3),ref=title.frames[0];
  eq([title.index,wait.phase,wait.veil.dark,wait.titleSteps,wait.title[1],ref.mode,ref.frame],
     [v.log.length-3,'title',0,61,wait.reports[0].line,'live',wait.count]);
  eq([title.frames.length,ref.image.file,ref.image.delta],
     [1,'step-'+(title.step+title.age)+'-live.webp',false]);
  const view=await sharp(evidence(m,ref.image.file)).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([view.info.width,view.info.height,view.info.channels,sha(view.data)],[1280,640,3,ref.rgb]);
  eq(data.views.find(q=>q.m===m&&q.k===title.step&&q.age===title.age).live,ref.rgb);
  const poseKey=hash([wait.head,title.draw.eyes]);
  // Waiting by the case preserves the tilted head. Only compare the
  // other six titles in the common straight-ahead view.
  if(m!=='hold'){
    assert.notEqual(poseKey,titles[0].poseKey);
    eq(poseKey,titles[1]?.poseKey??poseKey);
  }
  const rows=[0,1].map(e=>bands(view.data,e));
  titles.push({m,poseKey,rows});
  const [zero,go]=v.shots.slice(-2);
  eq([press.clock,press.game.steps,release.clock,release.game.steps],[wait.clock,0,wait.clock+15,15]);
  eq([press.seed,release.seed,release.screen,release.title,release.result,release.wheel.work],[1181,1181,null,[],null,null]);
  eq([release.reports,release.summaryLine],[wait.reports,wait.summaryLine]);
  const [a,b]=data.views.filter(q=>q.m===m&&q.night===2);
  eq([a.k,a.age,b.k,b.age,a.live,b.live],[0,zero.age,15,go.age,zero.frames[0].rgb,go.frames[0].rgb]);
  const file='step-'+(b.k+b.age)+'-live.webp';
  eq([go.frames[0].image.file,go.frames.length],[file,1]);
  const {data:rgb,info}=await sharp(evidence(m,file)).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(rgb)],[1280,640,3,b.live]);
  const {game,actors,player,controls,rig,fit,head,screen,alerts,recorder,signal,veil,grasp}=release;
  // A physical head tilt is not a reset error; compare matched final
  // controller poses only. Cumulative turn travel is a history counter.
  const state=hash([game,actors,player,screen,alerts,recorder,signal,veil,grasp,v.nextBeats]);
  const pose=hash([controls,rig,head]);
  reset.push({m,pose,state,turn:round(fit.body.turned),rgb});
}
function difference(a,b,e){
  let changed=0,above=0,peak=0;
  for(let y=0;y<640;y++){
    const start=(1280*y+640*e)*3;
    for(let i=start;i<start+640*3;i+=3){
      const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
      changed+=+(d>0);above+=+(d>3);peak=Math.max(peak,d);
    }
  }
  return [changed,above,peak];
}
const poses=reset.map(({m,pose,state,turn,rgb})=>{
  const base=reset.find(a=>a.pose===pose);
  eq(state,base.state,m);
  return [m,base.m,state,turn,...[0,1].map(e=>difference(rgb,base.rgb,e))];
});
const warnings=choices.map(m=>tell(m,data.views.filter(r=>r.m===m)));
for(const row of warnings)console.log('Warning',JSON.stringify(row));
console.log('Fresh',JSON.stringify(poses));
console.log('Title bands',JSON.stringify(titles));
console.log('Title digest',hash(titles));
console.log('Visibility and restart',hash([warnings,poses]));
