// R469 · read a complete, captured stereo visit, including the unmodified
// game's controller, last body intent and rule messages. A correctly
// reproduced miss on the old game is a failure (exit 2), not a pass.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {inspectBuild,pins,hinged} from './comfort-release.mjs';
import {sha,digest,atBody} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual;
const timings=[[1,true],[2,true],[6,true],[1,false],[2,false],[6,false]];
const labels=['ready','on','before','trip','off','click','held','tap','beam','return'];
const rules=[40,41,108,109,110,111,118,120,122,130];
const photos=['before','trip','off','click','beam','return'];
const plate={kind:'switch',i:13};
const eps=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' vs '+y);

function checkRun(r,old,use,light){
  const {feed,beats,gaps,views}=r;
  eq([r.before,r.first.phase,r.first.night,r.first.step,r.first.seed,r.first.player.room,r.first.faults],
    [{phase:'title',night:0},'night',1,0,14,'office',[]]);
  eq([r.start.steps,r.start.x,r.start.z,r.start.torch],[20,23,37.4,true]);
  eq(gaps.map(g=>[g.up,g.extra]),timings);
  eq(r.presses,[[light,1,0],[light,0,0],[light,1,20],[light,0,21],
    [use,1,atBody(40)],[use,0,atBody(41)],[use,1,atBody(109)],
    ...timings.flatMap(([up],i)=>[[use,0,atBody(110+i)],[use,1,atBody(110+i)+up]]),
    [use,0,atBody(118)],[use,1,atBody(119)],[use,0,atBody(119)],
    [light,1,atBody(121)],[light,0,atBody(121)+1]]);
  const count=test=>feed.filter(test).reduce((n,x)=>n+x.n,0);
  eq([count(x=>x.phase==='title'),count(x=>x.phase==='night'),count(x=>x.left[1]===-1),
    count(x=>x.right[0]===-1),count(x=>x.right[0]===1)],[60,atBody(130),60,104,104]);
  let step=0,prev=0;
  for(const f of feed){
    assert(Number.isInteger(f.n)&&f.n>=0&&f.n<=60&&f.frame>prev);
    if(f.phase==='night')step+=f.n;
    eq([f.step,f.asked,f.pressed,f.left[0],f.right[1]],[step,step,f.button,0,0]);
    assert([0,-1].includes(f.left[1])&&[0,-1,1].includes(f.right[0]));prev=f.frame;
  }
  const log=[];
  for(const [i,g] of gaps.entries()){
    const a=feed[g.start],b=feed[g.end],up=atBody(110+i),extra=a.frame-g.held-1;
    const prior=feed.find(x=>x.frame===g.held);assert(prior);
    eq([prior.step,prior.intent,prior.button,prior.focus],[up,true,true,plate]);
    eq(extra,Number(g.extra),'unexpected idle pictures in release '+i);
    eq([a.n,a.step,a.focus,a.button,a.pressed,a.intent],[1,up+1,plate,false,false,old&&g.extra]);
    eq(feed.slice(g.start,g.end).map(v=>[v.n,v.step,v.intent,v.button]),
      [[1,up+1,old&&g.extra,false],...g.up===1?[]:[[g.up-1,up+g.up,false,false]]]);
    eq([b.n,b.step,b.focus,b.pressed,b.button,b.intent],[15-g.up,up+15,plate,true,true,true]);
    eq(a.grip,b.grip);eq(a.grip,prior.grip);
    const v=beats[110+i];
    log.push({t:v.t,extra,up:g.up,releasedStep:a.step,controller:a.button,body:a.intent,
      nextStep:b.step,command:v.sw,response:v.events.filter(e=>e.type==='click').length});
  }
  const tap=feed.findIndex(f=>f.step===atBody(119)&&f.n===0);
  assert(tap>0);
  eq(feed.slice(tap-1,tap+3).map(f=>[f.n,f.pressed,f.intent]),
    [[15,false,false],[0,true,false],[1,false,true],[14,false,false]]);
  // Firing happens before the body's next step, hence the -1 in b.steps.
  eq(beats.length,130);
  const clicks=[...old?[]:[111],112,113,114,115,116,120];
  for(const [i,v] of beats.entries()){
    const t=i/4,cut=t>=27,press=clicks.includes(i+1);
    eq([v.rule,v.t,v.steps,v.sw,v.dark,v.latch,v.lit,v.until,v.cool,v.jobs],
      [i+1,t,i*15,press||i===40||i===109?13:-1,cut,t>=10&&t<27.25,t>=10&&t<27,
        t>=10?35:0,t>=27.25?72.25:0,cut?[['J1',27,-1]]:[]]);
    eq(v.events.filter(e=>['light','lightout','click'].includes(e.type)),
      i===40?[{type:'light',room:'office'}]:i===109?[{type:'lightout',room:'office',by:'hand'}]:
      press?[{type:'click',room:'office',why:'breaker'}]:[]);
    eq(v.sounds.filter(e=>e.what==='dead switch'),press?[{what:'dead switch',room:'office',why:'breaker'}]:[]);
  }
  const key=(use==='left'?'Left':'Right')+' trigger: ',message=key+'light switch (the breaker is out)';
  const prompts=[key+'light on',key+'light off',key+'light off','Power out · '+key+'switch off',...Array(5).fill(message)];
  eq(views.map(v=>v.label),labels);eq(views.map(v=>v.rule),rules);
  eq(views.filter(v=>v.image).map(v=>v.label),photos);
  for(const [i,v] of views.entries()){
    const g=v.game,b=beats[v.rule-1];
    eq([v.phase,v.t,v.light,v.seen,v.room,v.said,g.torch,g.steps,v.dark,v.lit,v.resting,v.veil.dark],
      ['night',b.t,light,'visible','office','',i>=8,atBody(v.rule),b.dark,b.lit?['office']:[],b.cool?['office']:[],0]);
    eps(Math.hypot(g.x-r.start.x,g.z-r.start.z),2);
    eq([v.events,v.sounds],[b.events,b.sounds]);
    const c=feed.find(f=>f.frame===v.frame);
    eq([c.step,c.x,c.z],[g.steps,g.x,g.z]);
    if(v.image){
      eq([v.photoAsked,v.photoPressed,v.picture],[g.steps,c.pressed,c.frame+1]);
      eq(v.gl.length,2);assert(v.gl[0].hash!==v.gl[1].hash);
    }
    if(v.label==='return'){assert(g.focus?.kind!=='switch');continue;}
    eq([g.focus,v.near.kind,v.near.i],[plate,'switch',13]);eps(v.near.far,.1);
    eq([v.words.promptLines,v.words.prompt,g.prompt,v.prompt,v.words.at.prompt.fits],
      [[prompts[i]],prompts[i],prompts[i],prompts[i],true]);
    assert(v.inside.length===2&&v.inside.every(p=>p.whole&&p.ahead));
  }
  return log;
}

function rejectAltered(r,old,use,light){
  const changes=[
    x=>x.presses[8][2]++,
    x=>x.gaps[0].held--,
    x=>x.feed[x.gaps[0].start].button=true,
    x=>x.feed[x.gaps[0].start].intent=!old,
    x=>x.feed[x.gaps[1].end].grip[0]+=.001,
    x=>x.beats[110].sw=old?13:-1,
    x=>x.beats[111].events=[],
    x=>x.beats[110].cool+=.25,
    x=>x.beats[117].sw=13,
    x=>x.beats[119].sounds=[],
    x=>x.views[4].photoPressed=false,
    x=>x.views[5].inside[1].whole=false,
    x=>x.views[5].words.prompt='Light on',
    x=>x.views[5].game.torch=true,
  ];
  for(const [i,f] of changes.entries()){
    const copy=structuredClone(r);f(copy);
    assert.throws(()=>checkRun(copy,old,use,light),assert.AssertionError,'accepted control '+i);
  }
  return changes.length;
}

export async function audit(dir,id,use,folder){
  assert(['left','right'].includes(use));
  const {site,summary,files}=inspectBuild(dir),release=pins(id);
  const old=id===hinged.game,light=use==='left'?'right':'left',eye=640;
  eq(summary.game,id);
  if(!old){
    eq(site.git('rev-parse','HEAD^'),'5bd018aa01a484534bec757076b9c2e91f0b8e8c');
    eq(site.git('diff','--name-only','HEAD^',id),'src/xr/input.js');
  }
  const load=f=>read(join(folder,f));
  const bytes=load('visit.json.gz'),r=JSON.parse(gunzipSync(bytes,{maxOutputLength:4e6}));
  const query={mode:'live',tier:'quest',seed:14,sound:0,xrlight:light};
  eq([r.summary,r.script,r.device,r.name,r.eye,r.query,r.use,r.light,r.errors,r.blocked,r.failed],
    [summary,release.js,sha(read('node_modules/iwer/build/iwer.min.js')),'Meta Quest 3',eye,query,use,light,[],[],[]]);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(r.card.includes('SwiftShader')&&r.version);
  eq(r.requests.filter(q=>q.key===site.asset).length,1);
  for(const req of r.requests){
    const f=files.get(req.key);
    eq([req.method,req.status,req.hash,req.rejected,req.n],['GET',200,f.hash,null,f.b.length]);
  }
  eq(readdirSync(folder).sort(),[...photos.map(p=>p+'.webp'),'visit.json.gz'].sort());
  const log=checkRun(r,old,use,light),rejected=rejectAltered(r,old,use,light),images={};
  for(const v of r.views.filter(v=>v.image)){
    const bytes=load(v.label+'.webp'),im=sharp(bytes),m=await im.metadata();
    eq([sha(bytes),m.format,m.width,m.height],[v.image.lossless,'webp',2*eye,eye]);
    const rgb=await im.removeAlpha().raw().toBuffer();
    eq(sha(rgb),v.image.rgb);eq(v.gl,[gl(rgb,eye,0),gl(rgb,eye,1)]);
    const ink=[];
    if(v.label!=='return')for(const [k,p] of v.inside.entries()){
      let bright=0;
      for(let y=Math.ceil(eye*p.down[0]);y<eye*p.down[1];y++)
        for(let x=Math.ceil(eye*p.across[0]);x<eye*p.across[1];x++){
          const i=3*((2*y+k)*eye+x);
          if(Math.min(rgb[i],rgb[i+1],rgb[i+2])>125)bright++;
        }
      assert(bright>30);ink.push(bright);
    }
    images[v.label]={step:v.game.steps,raw:v.image.rgb,ink};
  }
  site.clean();
  const data={id,use,sha:sha(bytes),version:r.version,card:r.card,requests:r.requests.length,
    steps:r.feed.at(-1).step,beats:r.beats.length,images,log,rejected,
    input:digest({presses:r.presses,feed:r.feed.map(({frame,intent,...rest})=>rest)})};
  return {r,data};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,use,folder,...args]=process.argv.slice(2);assert(!args.length);
  const {data}=await audit(dir,id,use,folder);
  console.log('Stereo audit',data.id,use,data.version,data.card,data.requests,'requests',data.steps,'steps',data.beats,'updates');
  console.table(data.log);
  console.log(data.sha,data.input,data.rejected,'alterations rejected. All eye buffers and RGB files matched.');
  if(data.log.some(p=>!p.response)){console.log('R469: second pull missing in compiled game.');process.exitCode=2;}
}
