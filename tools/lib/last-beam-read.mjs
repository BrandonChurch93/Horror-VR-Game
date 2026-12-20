// R478/479/480: analyse, do not resume or re-record, complete visits.
// node tools/lib/last-beam-read.mjs GAME FOLDER REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,digest,size} from './locker-night.mjs';
import {introGame as pin} from './comfort-release.mjs';
import {seed,hz,period,first,speed,query,model,schedules,arithmetic,sameWalk} from './last-beam-plan.mjs';
import {project,chain,inWindow} from './last-beam-view.mjs';

const eq=assert.deepEqual,plain=a=>JSON.parse(JSON.stringify(a));
const clock={steps:12,pictures:2,alpha:0},base=clock.steps;
const step=t=>t*hz/period;
const words='6 AM. The chain drops from the front doors.';
const cmp=(a,b,why)=>{
  eq(a.length,b.length,why+' length');
  for(let i=0;i<a.length;i++){
    if(JSON.stringify(a[i])!==JSON.stringify(b[i]))eq(a[i],plain(b[i]),why+' '+i);
  }
};
export function load(folder,id){
  const dir=join(folder,String(id));
  const zip=name=>{
    const bytes=readFileSync(join(dir,name+'.gz'));
    return [JSON.parse(gunzipSync(bytes)),sha(bytes)];
  };
  const [r,page]=zip('page'),[v,views]=zip('views');
  eq([v.id,v.archive],[String(id),page]);
  eq(readdirSync(dir).sort(),['views.gz','page.gz',...v.photos.map(p=>p.filename)].sort());
  return {dir,v,r,page,views};
}
export function pageCheck(m,{r,v},tape){
  const a=v.identity;
  eq([a.game,a.manifest,a.html,a.js,a.commit,a.mode,a.seed,a.tier],
    [pin.game,pin.manifest,pin.html,pin.js,pin.game.slice(0,7),query.mode,seed,query.tier]);
  eq([v.commands,v.query,v.start],[digest(tape.commands),query,[clock,0,null,seed,speed,'office',true]]);
  eq([v.entry.base,v.entry.clock,v.entry.title,v.entry.keys],[base,clock,true,{click:true,key:true}]);
  eq([r.losses,v.bad,v.errors],[0,[],[]]);
  const assets=new Set();
  for(const q of v.requests){
    const asset=m.pkg.files.get(q.key);assert(asset,'not a compiled asset: '+q.key);
    eq([q.method,q.status,q.rejected,q.type,q.n,q.hash],['GET',200,null,asset.type,asset.b.length,asset.hash]);
    assets.add(q.key);
  }
  for(const file of ['index.html',pin.asset])assert(assets.has(file));
  eq([assets.size,v.requests.length],[127,127]);
  return {responses:v.requests.length,files:assets.size,list:digest([...assets].sort())};
}
export function controls({r,v},s){
  const events=s.commands.flatMap(([n,g])=>g.map(c=>[n,c,false,false,true]));
  // An asynchronous pointer lock can arrive on either side of Enter UP.
  // The start above, every actual movement and every sampler require it.
  const lockedOnEnterUp=r.keys[1]?.[4];
  eq(typeof lockedOnEnterUp,'boolean');
  eq(r.keys.slice(0,2),[[null,['keydown','Enter'],true,false,false],
    [null,['keyup','Enter'],true,false,lockedOnEnterUp]]);
  cmp(r.keys.slice(2),events,'locked command');
  const {body,t,result}=s.summary;
  const end=base+body,phase=result.reason;
  const ticks=r.ticks;
  eq([ticks.length,r.traces.length,body],[step(t)+1,body,t*hz+1]);
  // Each tail draws only the 14 remaining movements. It must NOT
  // advance to the rules callback that sends the next input group.
  const tails=['sprint','arc'].includes(v.id)?[575.75,577,578.5]:[577];
  let count=0,cursor=base;
  for(const [i,d] of r.draws.entries()){
    const [picture,from,to,cap,width,name]=d;
    eq([picture,from],[i+3,cursor]);
    eq(cap,tails.some(t=>from===base+t*hz+1)?period-1:speed);
    assert([size.width,size.width/4].includes(width));
    assert(to>from&&to<=from+(from<end?cap:6));
    if(from<end){
      assert(to<=end);
      eq(name,to<end?'night':phase);
      while(base+count*period<to){
        const k=count*period;
        assert(base+k>=from);
        eq(ticks[count],[base+k,picture,k,seed,null,'keyboard and mouse',true,speed]);
        count++;
      }
    }else eq(to-from,6);
    cursor=to;
  }
  eq([count,cursor,r.ending.pictures],[ticks.length,r.ending.steps,r.draws.length+2]);
  eq(r.phases.map(p=>p[0]),['title','night',phase,'title']);
  eq(r.phases.map(p=>p[1]),[base,base,end-1,r.ending.steps-7]);
  eq(r.phases[2].slice(1),ticks.at(-1).slice(0,2));
  cmp(r.traces,s.traces,'movement');cmp(r.inputs,s.raw,'rule input');
  cmp(r.beats,s.beats,'rule stamp');cmp(r.senses,s.senses,'light, detection, range, cues');
  cmp(r.story,s.story,'events');eq(r.final,plain(s.final));
  eq(digest(r.inputs),s.summary.inputs);eq(digest(r.traces),s.steps);
  for(const [i,b] of r.beats.entries()){
    eq([b.t,b.body,b.step],[i*period/hz,i*period,i+Number(i<r.beats.length-1)]);
    eq(b.near,r.senses[i].sounds.find(a=>a.what==='music').near);
    eq(b.human[3],r.senses[i].flash);
  }
  let prev=2;
  const seen=new Set();
  for(const f of v.frames){
    const {steps,pictures,alpha}=f.clock;
    assert(pictures>prev&&!seen.has(f.name));prev=pictures;seen.add(f.name);
    const [, ,stop,,width,name]=r.draws[pictures-3];
    eq([name,stop,alpha,f.body],[f.phase,steps,0,Math.min(body,stop-base)],f.name);
    eq(width,v.photos.some(x=>x.name===f.name)?size.width:size.width/4);
    const b=r.beats[Math.floor((f.body-1)/period)];
    eq([f.t,f.step,f.gameClock],[b.t,b.step,b.clock],f.name);
  }
  eq(r.ending,v.frames.at(-1).clock);
  return {lockedOnEnterUp,groups:s.commands.length,sent:events.length,mouse:events.filter(e=>e[1][0]==='mousemove').length,
    commands:digest(s.commands),ticks:count,steps:body,draws:r.draws.length,
    inputs:digest(r.inputs),beats:digest(r.beats),senses:digest(r.senses),path:digest(r.traces)};
}
export function sequence(r){
  const signal=t=>r.senses[step(t)],row=t=>r.beats[step(t)];
  const after=first/hz;
  const lit=r.senses.flatMap((x,i)=>i>step(after)&&x.flash?[i*period/hz]:[]);
  const warnings=[],alerts=[],detect=[],triggers=[];
  const add=(list,t,yes)=>{
    if(!yes)return;
    if(list.at(-1)?.[1]===t-period/hz)list.at(-1)[1]=t;
    else list.push([t,t]);
  };
  for(const [i,s] of r.senses.entries()){
    const {t,near}=r.beats[i];if(t<520.75)continue;
    add(warnings,t,near.some(v=>v.who==='lamp'));
    add(detect,t,!!s.seen);
    add(alerts,t,s.sounds.some(q=>q.what==='heartbeat'&&q.hunted));
    for(const q of s.sounds)if(['sting','hunt starts','hunt ends','fault fixed','scream','catch hit',
      'in hiding','doors unchain','dawn'].includes(q.what))triggers.push([t,q]);
  }
  const fixing=r.beats.filter((v,i)=>v.t>after&&v.jobs[2][2]!==r.beats[i-1].jobs[2][2]);
  eq(fixing.map(b=>b.t),Array.from({length:16},(_,i)=>567.75+i/4));
  eq(fixing.at(-1).jobs[2],['J6',520.75,4,571.5]);
  eq(row(570.75).pose.slice(0,2),row(571).pose.slice(0,2));
  eq(signal(570.75).player,signal(571).player);
  return {lit:[lit[0],lit.at(-1),lit.length],repairs:r.final.faults,
    warnings,alerts,detect,triggers,result:r.final.result,
    detail:[570.5,570.75,571,571.25,571.5,575.25,575.5,577,577.25].map(t=>{
      const {direct,path,seen,mode,flash}=signal(t);
      return {t,seen,mode,flash,direct,path,warning:row(t).near.find(n=>n.who==='lamp')??null};
    })};
}
export function finish({r,v},data){
  const {result,clock:label,hides,order}=r.final,{stage}=data.rules;
  const {win,caughtBy,jobs,jobsFixed,reason,endT}=result;
  const line=win?'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    'Night 1: '+data.map.creatures[1].name+' caught you at '+label+', with 3 of 3 faults fixed.';
  eq(r.history,[{night:1,seed,win,reason,caughtBy,endT,clock:label,jobs,jobsFixed,order,shut:hides.shut,line}]);
  const frames=v.frames.filter(f=>f.phase!=='night');
  const stop=frames[0].clock.steps,delay=win?stage.dawn.doors+stage.dawn.words:
    stage.catch.turn+stage.catch.face+stage.catch.black;
  const limit=Math.round(delay*hz);
  eq([stop,frames.length],[base+r.traces.length,limit/6+2]);
  const links=[],dark=[],text=[];
  for(const [k,f] of frames.entries()){
    const age=f.clock.steps-stop,title=age>=limit;
    eq([age,f.phase,f.screen.title,f.t,f.gameClock],[k*6,title?'title':reason,title,endT,label]);
    links.push(chain(f,win&&!title?age:0,data));
    if(title){
      // R421: click is armed immediately. Keys need a second uncovered
      // title picture. Neither drawing a title nor ending a night is a key.
      eq([f.screen.last,f.screen.black,f.screen.starts],[line,0,{click:true,key:age>limit}]);
      inWindow(f.dom,line);
    }else if(win){
      if(age/hz>stage.dawn.doors*.35){
        eq(f.screen.words,words);inWindow(f.dom,words);text.push(age);
      }
    }else{
      eq(f.caught.who,'lamp');
      eq(f.screen.black,Number(age/hz>stage.catch.turn+stage.catch.face));
      if(f.screen.black)dark.push(age);
    }
  }
  eq(frames.at(-1).name,'report');
  return {line,label,limit,checks:links.length,boxes:frames[0].links.count,
    links:links.filter((_,i)=>[0,18,30,limit/6].includes(i)),dark,text};
}
export async function pictures({dir,v}){
  const result={};
  for(const p of v.photos){
    const bytes=readFileSync(join(dir,p.filename)),photo=sharp(bytes).removeAlpha();
    const {width,height,format}=await photo.metadata();
    const exact=['switch','black'].includes(p.name);
    eq([p.stored,p.bytes,width,height,format],[sha(bytes),bytes.length,size.width,size.height,exact?'webp':'jpeg']);
    const rgb=await photo.raw().toBuffer();
    const nonzero=rgb.reduce((n,v)=>n+(v!==0),0);
    if(exact)eq([sha(rgb),nonzero],[p.rgb,p.nonzero]);
    eq([p.nonzero===0,nonzero===0],[p.name==='black',p.name==='black']);
    assert(!Object.hasOwn(result,p.name));
    result[p.name]={filename:p.filename,sha:p.stored,rgb:p.rgb};
  }
  return result;
}

export async function measure(m,x,tape,browser){
  const {r,v}=x;
  const replies=pageCheck(m,x,tape);
  eq(browser.version(),v.identity.version);
  const tab=await browser.newPage();
  let ref;
  try{
    eq(tab.url(),'about:blank');
    ref=await arithmetic(m,tape,(kind,values)=>kind==='angles'?
      tab.evaluate(a=>a.map(([y,x])=>Math.atan2(y,x)),values):
      tab.evaluate(a=>a.map(x=>[Math.sin(x),Math.cos(x)]),values));
    eq(tab.url(),'about:blank');
  }finally{await tab.close();}
  const {result:s,math}=ref;
  const walked=controls(x,s);
  const order=sequence(r),ending=finish(x,m.data);
  const photos=await pictures(x);
  const projections=v.frames.filter(f=>f.view&&!f.screen.black).map(f=>project(f,r,m.data.rules.hand));
  const frame=name=>v.frames.find(f=>f.name===name);
  const switchOff=frame('switch'),decision=frame('decision'),fixed=frame('fixed');
  const prefix='Keep E held, stand still, look anywhere: Key in the reset on the wall panel (';
  inWindow(switchOff.dom,prefix+'0.8 s)');inWindow(decision.dom,prefix+'0.5 s)');
  eq([frame('held').torch,switchOff.torch,decision.torch,fixed.torch],[true,tape.off===34260,false,false]);
  eq([switchOff.body,decision.body,fixed.body],[34246,34261,34291]);
  eq(fixed.screen.prompt,'');
  eq([frame('last').body,frame('last').phase,frame('next').body],[34635,'night',34636]);
  const lit=r.traces.flatMap(y=>y[0]>first&&y[7]?[y[0]]:[]);
  eq(lit,Array.from({length:tape.off-first},(_,i)=>first+1+i));
  eq(order.lit,[(first+period)/hz,tape.off/hz,(tape.off-first)/period]);
  const close=projections.filter(f=>f.body>=571*hz+1&&f.body<34636);
  const expected=[...Array.from({length:25},(_,i)=>571*hz+i*period+1),34635];
  // The sprint also stops immediately BEFORE the 576 s callback.
  if(['sprint','arc'].includes(v.id))expected.splice(20,0,576*hz);
  eq(close.map(f=>f.body),expected);
  const record={page:x.page,views:x.views,identity:v.identity,replies,walked,math,order,ending,
    photos,rig:digest(r.rig),projections,story:s.summary.story,metres:s.summary.metres,rooms:s.summary.rooms};
  console.log('Confirmed',tape.off,walked.steps,'movements',walked.ticks,'updates',ending.line);
  return record;
}

export function paired(a,b,views){
  const [early,late]=views;
  eq(early.identity,late.identity);eq(early.replies,late.replies);eq(early.rig,late.rig);
  eq([early.walked.groups,late.walked.groups,early.walked.sent],[191,183,236]);
  eq(early.order.repairs,late.order.repairs);eq(early.order.repairs.map(j=>j.fixedAt),[47.25,341.25,571.5]);
  eq([early.order.result.win,late.order.result.win,late.order.result.caughtBy],[true,false,'lamp']);
  eq([early.order.result.jobsFixed,late.order.result.jobsFixed],[3,3]);
  eq(early.order.detect,[]);eq(late.order.detect,[[571,571],[575.5,577.25]]);
  eq(early.order.alerts,[]);eq(late.order.alerts,[[571,577.25]]);
  eq(early.order.warnings.at(-1),[568.75,571.5]);eq(late.order.warnings.at(-1),[568.75,577.25]);
  eq(early.story.filter(q=>q.t>571.5),[{t:588,type:'hide',hide:'H12',forced:true}]);
  eq(late.story.filter(q=>q.t>=571),[{t:571,type:'hunt',who:'lamp'},{t:571.5,type:'fixed',job:'J6'},
    {t:577.25,type:'caught',who:'lamp'}]);
  const at=(x,name)=>x.v.frames.find(f=>f.name===name);
  inWindow(at(a,'offer').dom,'E: hide in here (Campaign tent)');
  inWindow(at(a,'tent').dom,'E: get out');
  eq([at(a,'tent').player.hidden,at(a,'tent').screen.hidden],['H12',1]);
  eq([at(b,'next').caught.who,at(b,'black').screen.black],['lamp',1]);
  const path=sameWalk(a.r.traces,b.r.traces);
  eq(path.common,34636);
  eq(a.r.senses.slice(0,step(571)),b.r.senses.slice(0,step(571)));
  eq(a.r.beats.slice(0,step(571)),b.r.beats.slice(0,step(571)));
  const common=a.v.frames.filter(f=>f.body<=34635);
  for(const f of common){
    const g=at(b,f.name);
    eq([f.t,f.body,f.clock,f.screen],[g.t,g.body,g.clock,g.screen]);
    if(f.view)eq([f.view.eye,f.view.view,f.view.projection],[g.view.eye,g.view.view,g.view.projection]);
  }
  const p=late.projections.filter(o=>o.body>=571*hz+1&&o.body<34636);
  eq(p.length,26);
  assert(p.every(o=>o.behind&&o.excluded&&o.shown&&!o.inside&&!o.calls));
  const onTurn=late.projections.filter(o=>o.body===34636).slice(0,2);
  eq(onTurn.map(o=>[o.name,o.excluded,o.calls]),[['next',true,0],['end6',true,0]]);
  for(const name of ['turn','impact']){
    const v=late.projections.find(o=>o.name===name);
    // The catch pulls the lamp back (R162). Measure the head and the
    // bulb independently: the glow on the wall isn't the bulb itself.
    assert(v.shown&&v.head.inside&&v.head.calls&&!v.excluded);
    eq([v.bulb.inside,v.bulb.calls,v.bulb.clip],[0,0,['bottom']]);
    assert(v.bulb.xy[1]>size.height);
  }
  for(const k of ['held','decision','fixed'])eq(early.photos[k].rgb,late.photos[k].rgb);
  for(const k of ['switch','aisle','last'])assert.notEqual(early.photos[k].rgb,late.photos[k].rgb);
  return {path,cameras:common.filter(x=>x.view).length,hidden:p.length,
    behind:p.filter(o=>o.behind).length,head:p.at(-1).head,callouts:late.order.triggers};
}

async function light(a,b){
  // The adjacent rule update is NOT an image of the extra light: both
  // torches are already off by then. Use the lossless same-step pair.
  const get=async x=>sharp(readFileSync(join(x.dir,'switch.webp'))).removeAlpha().raw().toBuffer();
  const left=await get(a),right=await get(b);
  const sums=[0,0],n=size.width*size.height;
  let changed=0;
  for(let i=0;i<n;i++){
    if(left[3*i]!==right[3*i]||left[3*i+1]!==right[3*i+1]||left[3*i+2]!==right[3*i+2])changed++;
    for(let k=0;k<3;k++){
      sums[0]+=left[3*i+k];sums[1]+=right[3*i+k];
    }
  }
  assert(changed&&sums[1]>sums[0]);
  return {pixels:n,changed,mean:sums.map(x=>x/(3*n))};
}
export async function prove(game,folder){
  const m=await model(game),tapes=schedules(),visits=tapes.map(t=>load(folder,t.off));
  const {launch}=await m.pkg.site.load('tools/lib/harness.mjs'),browser=await launch();
  const views=[];
  try{
    for(const [i,x] of visits.entries())views.push(await measure(m,x,tapes[i],browser));
  }finally{await browser.close();}
  const proof=paired(...visits,views),difference=await light(...visits);
  m.pkg.site.clean();
  return {pin:m.pin,views,proof,difference};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [game,folder,report,option,...rest]=process.argv.slice(2);
  assert(report&&(!option||option==='--verify')&&!rest.length);
  eq(dirname(resolve(report)),resolve('out/work'));
  const result=await prove(game,folder),json=JSON.stringify(result)+'\n';
  if(!option)writeFileSync(report,json,{flag:'wx'});
  eq(readFileSync(report,'utf8'),json);
  console.log('R478 audit',sha(json),result.proof,result.difference);
}
