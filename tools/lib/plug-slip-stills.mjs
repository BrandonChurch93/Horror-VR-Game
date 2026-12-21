// R536–537. Check the existing six continuous recordings. Compose captions
// outside the original stereo pairs. Do not redraw gameplay, recolour or crop.
// node tools/lib/plug-slip-stills.mjs prior|pairs|write|check GAME BASE NEW OUTPUT
// Use the R535 hash as GAME for "prior", before the paired check is available.
// BASE and NEW are directories containing <...>-{below,side,axial}, e.g.
// out/work/plug419-old and out/work/trial419/out/work/plug419-fixed.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';

import {frame,trace,validateTake} from './plug-slip-path.mjs';
const [op,game,base,next,out,...extra]=process.argv.slice(2);
const sha=b=>createHash('sha256').update(b).digest('hex'),eq=assert.deepEqual;
const previous='1627d50ad687c403fc32c94c283d03b860a97338';
const cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality,width=1280;
const prior=op==='prior';
eq(extra,[]);assert(['prior','pairs','write','check'].includes(op)&&/^[a-f0-9]{40}$/.test(game));
eq(game===previous,prior);
eq(dirname(resolve(out)),resolve('out/work'));
eq(realpathSync('out/work'),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt'));
sharp.cache(false);sharp.concurrency(1);
const inputs={},reports={},outputs=[],results=[];
const open='Open the amp cupboard and pull the plug',pull='Take the plug and pull it straight out';
const get=(r,tag)=>{const s=r.samples.find(s=>s.tag===tag);assert(s,tag);return s;};
const source=(dir,file)=>{
 const p=join(dir,file);
 eq(realpathSync(p),resolve(p));eq(lstatSync(p).nlink,1);
 return read(p);
};
const small=(x,y)=>assert(Math.abs(x-y)<.5,x+' not within half a mm of '+y);
const common=['swing2','open','socket'];
for(const [which,hand] of [['below','left'],['side','right'],['axial','left']]){
 const side=which==='side',axial=which==='axial',earnt=side?1.5:1;
 const keys=[];
 for(const old of prior?[true]:[true,false]){
  const key=(old?'old-':'')+which,dir=(old?base:next)+'-'+which;
  eq(realpathSync(dir),resolve(dir));keys.push(key);
  const raw=source(dir,'record.json.gz'),a=JSON.parse(gunzipSync(raw));
  const {summary:z,frames,actions,samples}=a,mode=old?'old':'fixed';
  eq([z.game,a.hand,a.light,a.mode,a.which,a.errors],
    [old?previous:game,hand,side?'left':'right',mode,which,[]]);
  validateTake(a,sha(raw));
  eq([a.title,a.entry.device,a.entry.from,a.entry.to,a.history.moves,a.query.seed,a.size],
    [[true,'statue',true,0],'Meta Quest 3',2664,2684,2664,54,{width:1280,height:640}]);
  eq(a.sequence,'ae4510163f521d53a74b8a7419191b292e1405c09b7d39b88960de9e44bb6506');
  assert(a.requests.length&&a.requests.every(r=>r.status===200&&r.method==='GET'&&!r.rejected));
  eq(a.requests.filter(r=>r.key===z.asset).map(r=>r.hash),[z.js]);
  const plan=trace(hand,which,old,15),{target,project}=frame(a.parts[1]);
  for(const p of plan)if(p.part==='slide')p.target=target(p);
  // The record is JSON. Compare with an identical round-trip (not -0).
  eq(actions,JSON.parse(JSON.stringify(plan)));eq(samples.length,plan.length);
  let k=2731;
  for(const [i,{tag,q,h,t,pose}] of samples.entries()){
   const act=actions[i];k+=act.steps;
   eq([tag,q.k,h.k,t.k,q.grab,q.held],[act.tag,k,k,k,act.down,[h.held,t.held]]);
   const name=old||q.worked<1?open:pull;
   const words=q.worked===2?'':name+' ('+(2-q.worked).toFixed(1)+' s)';
   eq(t.message,words,key+' '+tag);
   if(act.part==='slide'){
    eq(project(q.grip),pose);
    small(pose.along,act.mm);small(pose.above,act.rise);small(pose.side,act.lateral??0);
   }
  }
  const s=tag=>get(a,tag),p=name=>s('p-'+name);
  eq(['miss4','closed4','wait','swing2','still','swing4','socket'].map(v=>s(v).q.worked),[0,0,0,.5,.5,1,1]);
  eq([s('open').q.k,s('socket').q.k,s('socket').t.takes,s('socket').t.held],[3103,3104,1,true]);
  eq(s('swing4').q.k,3093);eq(s('swing4').t.message,(old?open:pull)+' (1.0 s)');
  if(axial){
   const end=p('beyondEnd');small(end.pose.along,270);small(end.pose.past,150);small(end.pose.away,0);
   eq(['axis1','axis2','axis3','beyondEnd'].map(t=>p(t).q.worked),[1.25,1.5,1.75,2]);
  }else{
   const inside=p('inside'),outside=p('outside'),slip=p('slip'),away=p('detached4');
   small(inside.pose.away,119);small(outside.pose.away,121);small(slip.pose.away,150);small(away.pose.away,150);
   eq([inside.t.held,outside.t.held,slip.t.held,slip.q.worked,away.q.worked],[true,old,old,earnt,old?2:earnt]);
   if(!old){
    const released=samples.slice(samples.indexOf(outside),samples.indexOf(p('fresh')));
    assert(released.length>=6);
    for(const r of released)eq([r.t.takes,r.t.lets,r.t.held,r.q.worked,r.q.travel],[1,1,false,earnt,[1,earnt-1]],r.tag);
    eq([p('closed4').q.grab,p('release').q.grab,p('fresh').t.takes,p('fresh').t.held],[true,false,2,true]);
    eq([p('wait').q.k-p('fresh').q.k,p('wait').q.worked,p('proper4').q.worked,p('clear').q.worked],[60,earnt,1.75,2]);
   }
  }
  const end=frames.at(-1).state;
  eq([end.fx.pa,end.job.code,end.job.worked,end.message],[false,'J9',2,'']);assert(end.job.fixedAt>0);
  const selected=[...common,...(axial?['p-axis3','p-beyondEnd']:[
   ...(side?['p-paid2']:[]),'p-slip','p-detached4',...(old?[]:['p-closed4','p-wait',...(side?[]:['p-proper2']),'p-proper4'])]),'p-clear'];
  eq(frames.map(v=>v.tag),selected);
  for(const f of frames){
   eq([f.state.k,f.state.message,f.state.views.length,f.state.room],[s(f.tag).q.k,s(f.tag).t.message,2,'sculpture']);
   eq(f.state.job.worked,s(f.tag).q.worked);
   const b=source(dir,f.tag+'.jpg');eq(sha(b),f.jpg);
   const m=await sharp(b).metadata();eq([m.width,m.height,m.format],[1280,640,'jpeg']);
   assert(f.gl.length===2&&f.gl[0].hash!==f.gl[1].hash&&f.gl.every(e=>e.lit>.01));
  }
  inputs[key]={dir,a};reports[key]=sha(raw);
  results.push({key,game:z.game,tree:z.tree,manifest:z.manifest,actions:actions.length,frames:frames.length,
   replies:a.requests.length,atOpen:s('swing4').t.message,fixedAt:end.job.fixedAt,last:end.k,sha:reports[key]});
 }
 if(prior)continue;
 const [old,now]=keys.map(k=>inputs[k].a);
 for(const field of ['card','browser','driver','sequence','entry','query','parts','row'])eq(old[field],now[field],field);
 const n=old.actions.length-(axial?0:1);
 eq(old.actions.slice(0,n),now.actions.slice(0,n));
 for(const p of old.actions.slice(0,n)){
  const a=get(old,p.tag),b=get(now,p.tag);
  for(const field of ['k','grip','grab','hand','light','kinds'])eq(a.q[field],b.q[field],field+' '+p.tag);
  eq(a.pose,b.pose);
  const readHand=r=>r.history.hand.find(v=>v.tag===p.tag);
  for(const field of ['xyz','asked','body','lightAt'])eq(readHand(old)[field],readHand(now)[field],field+' '+p.tag);
  if(axial||p.tag==='p-inside'||!p.tag.startsWith('p-'))eq(a.q,b.q);
 }
 if(axial)eq(old.frames.at(-1).state.job,now.frames.at(-1).state.job);
}
for(const mode of prior?['old-']:['old-',''])for(const test of ['side','axial'])
 eq(inputs[mode+test].a.summary,inputs[mode+'below'].a.summary);
if(prior||op==='pairs'){console.log(JSON.stringify(results));process.exit(0);}
const choices=[
 [1017,'PA door and the old and new plug instructions in emulated VR',[
  ['side','swing2','The cupboard door is still moving','1.5 s left',false],
  ['old-side','p-paid2','Before: still told to open the door','Plug halfway out',true],
  ['side','p-paid2','Now: pull the plug straight out','Same right grip',false]]],
 [1018,'Left glove pulling below the plug before and after the fix in emulated VR',[
  ['below','p-slip','Left glove slips below the plug','15 cm below',true],
  ['old-below','p-detached4','Before: the missed pull counts','Green signal',true],
  ['below','p-detached4','Now: the plug stays in the socket','1.0 s left',false]]],
 [1019,'Right glove returning to the plug and finishing with a fresh grip in emulated VR',[
  ['side','p-slip','The right glove slips sideways','6 cm already pulled',true],
  ['side','p-closed4','Still squeezing on the way back','0.5 s left',true],
  ['side','p-clear','After a fresh squeeze and straight pull','Repair finished',false]]]
];
if(op==='write'){assert(!existsSync(out));mkdirSync(out);}
eq(realpathSync(out),resolve(out));
function put(name,b){
 const p=join(out,name);
 if(op==='write')write(p,b,{flag:'wx',flush:true});
 eq(lstatSync(p).nlink,1);eq(realpathSync(p),resolve(p));
 assert(b.equals(read(p)),name);outputs.push(name);console.log(name,b.length,sha(b));
}
const pictures=[];
for(const [n,title,rows] of choices){
 let height=0;const used=[],parts=[];
 for(const [key,tag,label,status,alarm] of rows){
   const {dir,a}=inputs[key],snap=a.frames.find(s=>s.tag===tag);
   const b=source(dir,tag+'.jpg');eq(sha(b),snap.jpg);
   const image=sharp(b),m=await image.metadata();
   eq([m.width,m.height,m.format],[1280,640,'jpeg']);
   const raw=await image.removeAlpha().raw().toBuffer();eq(raw.length,m.width*m.height*3);
   const x=(width-m.width)/2,px=Buffer.alloc(width*m.height*3,10);
   for(let j=0;j<m.height;j++)raw.copy(px,(j*width+x)*3,j*m.width*3,(j+1)*m.width*3);
   parts.push(heading(label,status,alarm),px);
   used.push({key,tag,label,status,alarm,x,y:height+60,step:snap.state.k,
     width:m.width,height:m.height,source:sha(b),pixels:sha(raw)});
   height+=m.height+60;
 }
 assert(height<=cfg.status.pictureMaxHeight&&width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]);
 const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg',master=Buffer.concat(parts);
 const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
 const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();eq(pixels.length,master.length);
 const metric=used.map(row=>{
  const k=(row.y-60)*width*3,end=(row.y+row.height)*width*3;
  let amount=0;for(let j=k;j<end;j++)amount+=Math.abs(master[j]-pixels[j]);
  const mean=amount/(end-k);assert(mean<8);
  return {y:row.y-60,height:row.height+60,mean:+mean.toFixed(5),rgb:sha(pixels.subarray(k,end))};
 });
 pictures.push({n,name,width,height,used,metric,bytes:jpg.length,sha:sha(jpg),master:sha(master),rgb:sha(pixels)});
 put(name,jpg);
}
put('record.json',Buffer.from(JSON.stringify({game,tree:inputs.below.a.summary.tree,previous,reports,results,quality,pictures})+'\n'));
eq(readdirSync(out).sort(),outputs.sort());
