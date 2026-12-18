// Read-only QA 1 (the losing dawn) / QA 17 (automated evidence only).
// node tools/lib/locker-read.mjs GAME RECORD_DIR [--test] [--report NEW_FILE] [--strict-clock]
// Never use a truncated route as a completed visit, or this as a by-hand pass.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {checkout,game,js,query,sha,digest,size,small,stops,predict,atBody} from './locker-night.mjs';
import {inventory,requests} from './locker-assets.mjs';

const eq=assert.deepEqual, copy=x=>JSON.parse(JSON.stringify(x));
const loss='6 AM. The doors stay chained: something is still broken.';
const short={J4:'Burst pipe',J7:'Open case',J6:'Motion sensor'};
const lesser=new Set(['half-past','two-thirty','four-thirty','last-look']);
const span=({width,height})=>[width,height,width,height];
const ms=x=>Number.isSafeInteger(x)&&x>=0;

function visible(dom,text,view) {
  eq([dom?.text,dom?.visible,dom?.inside],[text,true,true],text);
  const [x,y,w,h]=dom.rect;
  assert(w>0&&h>0&&x>=0&&y>=0&&x+w<=view[0]&&y+h<=view[1],text);
}

// Derive all 10 seated transforms independently. Comparing just the
// 'front door chain' group's coordinates would verify an empty group.
function door(map) {
  const r=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const x=(r[0]+r[2])/2,z=r[3]-map.wall-0.06,m=[];
  for(let i=0;i<10;i++){
    const lock=i===9,a=!lock&&i%2?.6:0,c=Math.cos(a),s=Math.sin(a);
    const h=lock?.2:.07;
    const dx=lock?0:(i-4)*.17,dy=lock?-.3:-.18*Math.sin(i*Math.PI/8);
    m.push(.16*c,.16*s,0,0, -h*s,h*c,0,0, 0,0,lock?.09:.07,0, x+dx,1.15+dy,z,1);
  }
  return {at:[x,1.15,z],rx:0,group:true,visible:true,count:337,m:m.map(v=>Math.fround(v)||0)};
}

function checkTablet(sample,map) {
  const {name,clock,words,tiles,player,faults,tablet}=sample;
  if(!player.tablet) {
    eq([tablet,words,tiles],[false,null,null],name+' lowered');
    return;
  }
  const i=player.cam, cam=map.cams[i], n=map.cams.length;
  const jobs=faults.map(({code,room},k)=>{
    const where=map.rooms.find(r=>r.id===room).name;
    const what=map.jobs.find(j=>j.code===code).what;
    return {code,words:short[code]+' ('+where+')',row:k+2,full:what+' ('+where+')'};
  });
  const sheet=jobs.length?'Broken: '+jobs.map(j=>j.full).join('; '):'Nothing broken yet.';
  const head=clock+'    Camera '+(i+1)+' of '+n+': '+cam.name;
  const lines=jobs.length?jobs.map((j,k)=>(k?'        ':'Broken: ')+j.words):[sheet];
  eq(tablet,true,name);
  eq(words,{clock,camera:i+1,cameras:n,name:cam.name,sheet,lines:[head,...lines],noPicture:null,
    jobs:jobs.map(({full,...job})=>job)},name+' job sheet');
  eq(tiles.map(t=>[t.cam,t.number,t.name,t.shown]),map.cams.map((c,k)=>[k,k+1,c.name,k===i]),name+' buttons');
}

// Replay agreement alone cannot catch a clock formatter bug shared by
// the page and Node. Compare against whole minutes counted from integer
// rule indices, not hours obtained by dividing seconds into fractions.
function minuteCheck(beats,samples,rules) {
  const minutes=6*60, per=rules.night/rules.dt/minutes;
  assert(Number.isInteger(per)&&per>1);
  eq(beats.length,minutes*per);
  const show=n=>(Math.floor(n/60)||12)+':'+String(n%60).padStart(2,'0')+' AM';
  // The final rule, unlike the other rules, ends the night at six.
  const number=i=>i===beats.length-1?minutes:Math.floor(i/per);
  const late=[],withTablet=[],breaks=[],byHour=Array(6).fill(0);
  for(const [i,b] of beats.entries()){
    const n=number(i),expected=show(n);
    if(b.clock===expected)continue;
    // Report exactly the observed signature. Any different failure must
    // not be absorbed into this count of one-rule-late minutes.
    assert(i>0&&i<beats.length-1);
    eq([i%per,b.clock,beats[i-1].clock,beats[i+1].clock],[0,show(n-1),show(n-1),expected]);
    late.push(n);byHour[Math.floor(n/60)]++;
    if(b.tablet)withTablet.push(n);
    for(const e of b.events)if(e.type==='break')breaks.push({
      job:e.job,t:b.t,step:b.step,actual:b.clock,expected,next:beats[i+1].clock,tablet:b.tablet});
  }
  const photographed=samples.filter(s=>s.words).map(s=>({
    name:s.name,actual:s.words.clock,expected:show(number(s.step-1))
  }));
  return {ok:!late.length,checked:beats.length,perMinute:per,delaySeconds:rules.dt,
    count:late.length,byHour,late,withTablet,breaks,photographed};
}

function checkNight(r,plan,context) {
  const {map,rules,clockText,chain}=context;
  const {base,phases,samples,holds,keys,beats}=r;
  const {count,steps}=plan.head;
  eq([r.complete,r.failure,r.bad,r.errors,r.loss,r.release],[true,undefined,[],[],0,null]);
  eq([r.served,r.asset,r.query,r.info],[js,context.asset,query,{...query,commit:game.slice(0,7)}]);
  eq(r.prediction,plan.head);
  eq(r.requests.filter(f=>f===r.asset||!f),['',r.asset]);
  const distribution=requests(r.requests,context.assets);
  for(const room of map.rooms)assert(r.requests.includes('rooms/'+room.id+'.glb'),room.id);
  eq(phases.map(p=>p.phase),['title','night','dawn','title']);
  const [title,night,dawn,back]=phases;
  for(const [i,p] of phases.entries()){
    assert(ms(p.ms)&&ms(p.pictures)&&ms(p.run));
    if(i)assert(phases[i-1].ms<=p.ms&&phases[i-1].pictures<=p.pictures);
  }
  const {doors,words}=rules.stage.dawn;
  eq([night.run,dawn.run,back.run],[base,base+steps-1,base+steps-1+60*(doors+words)]);
  const s=r.start;
  eq([s.phase,s.title,s.night,s.last,s.history,s.speed,s.starts,s.viewport,s.chain],
    ['title',true,0,'',[],1,{click:true,key:true},span(size),chain]);
  assert(title.ms<=s.ts&&s.ts<=night.ms&&s.page.steps<=base);
  eq(keys,[['keydown','title',false],['keyup','night',true]]
    .map(([type,phase,locked])=>({type,value:'Enter',step:base,phase,repeat:false,locked,trusted:true}))
    .concat(stops.flatMap(row=>row.events.map(([type,value])=>({type,value,step:base+row.steps,
      phase:'night',repeat:false,locked:true,trusted:true})))));
  eq(holds.length,stops.length-1);
  eq(samples.map(s=>s.name),[...stops.map(row=>row.name),'doors','words','back']);
  eq(beats.length,count);
  // night.tick() returns finish() before step++ at dawn. The last two
  // callbacks have the same counter, not the same time or body step.
  eq([rules.exit,count,plan.final.step,plan.final.t],[false,rules.night/rules.dt,count-1,rules.night-rules.dt]);
  const ticks=[],cues=[],events=[];
  let before=night;
  for(const [i,b] of beats.entries()) {
    const {run,pictures,ms:wall,clock,seed,speed,brain,locked,...tick}=b;
    eq(tick,plan.beats[i],'rule '+(i+1));
    eq([b.t,b.step,run,seed,speed,brain,locked,clock],
      [i*rules.dt,i===count-1?i:i+1,base+15*i,1,1,false,true,clockText(i===count-1?rules.night:b.t,rules.night)],'clock '+(i+1));
    assert(ms(wall)&&wall>=before.ms&&wall<=dawn.ms);
    assert(ms(pictures)&&pictures>=before.pictures&&pictures<=dawn.pictures);
    ticks.push(tick);
    for(const e of b.events)events.push([b.t,e]);
    for(const c of b.cues)if(['hour','dawn','doors unchain','catch'].includes(c.what))cues.push([b.t,c]);
    before=b;
  }
  eq(digest(ticks),plan.head.rules);
  eq(cues,[...[1,2,3,4,5].map(hour=>[hour*rules.night/6,{what:'hour',hour}]),
    [rules.night-rules.dt,{what:'dawn',chain:false}]]);
  eq([beats.at(-1).run,beats.at(-1).pictures],[dawn.run,dawn.pictures]);
  const quiet=map.hides.find(h=>h.code==='H22');
  const tablets=[];
  for(const [i,row] of stops.entries()){
    const a=samples[i],p=plan.points[i],b=beats[row.rule-1],prior=samples[i-1];
    const v=span(lesser.has(row.name)?small:size);
    assert(ms(a.ts)&&a.ts>=(prior?.ts??night.ms)&&a.ts<=dawn.ms,row.name+' time');
    eq([a.phase,a.night,a.seed,a.step,a.t,a.brain,a.speed,a.mouse.locked,a.page.steps,a.viewport],
      ['night',1,1,row.rule,b?.t??0,false,1,true,base+atBody(row.rule),v],row.name+' checkpoint');
    eq([a.title,a.black,a.closing,a.clock,a.history,a.result,a.order,a.chain],
      [false,0,'',p.clock,[],null,plan.head.order,chain],row.name+' session');
    eq(a.faults,plan.head.faults.filter(j=>j.brokeAt<=a.t),row.name+' broken');
    if(i){
      const [n,was,at]=holds[i-1];
      eq([n,was,a.page.alpha,a.pose],[row.rule,prior.page.steps,0,p.pose],row.name+' hold');
      assert(ms(at)&&at>=prior.ts&&at<=beats[stops[i-1].rule].ms&&b.ms<=a.ts);
      assert(a.page.pictures>=b.pictures&&a.page.pictures>prior.page.pictures);
      eq([a.player.flashlight,a.player.tablet,a.player.hidden,a.player.cam,a.player.room,a.player.fixing],
        [b.flash,b.tablet,b.hidden<0?null:quiet.code,p.pose[9],'office',null],row.name+' guard');
      eq([a.player.x,a.player.z],p.pose.slice(1,3).map(t=>+t.toFixed(3)));
    } else eq(a.pose,null); // sound callback has not yet supplied the session
    const hidden=p.pose[5]==='hidden';
    eq(a.mask,hidden?1:p.pose[5]==='entering'?.6:0,row.name+' cover');
    eq(Number(a.opacity),a.mask);
    eq(a.prompt,a.player.tablet?'':p.prompt,row.name+' prompt');
    if(a.prompt&&row.photo)visible(a.dom,a.prompt,v);
    checkTablet(a,map);
    if(a.words)tablets.push([row.name,a.clock,a.words.camera,a.words.jobs.map(j=>j.code)]);
  }
  eq([plan.head.walked,plan.head.changes,plan.head.order,plan.head.result.reason,plan.head.result.jobsFixed],
    [1.75,[[331,'entering'],[406,'hidden']],['listener','statue','lamp'],'jobs left broken',0]);
  eq(tablets.map(t=>[t[2],t[3].length]),[[1,0],[1,0],[8,1],[2,2],[1,3],[1,3]]);
  return {cues,tablets,events,distribution,minutes:minuteCheck(beats,samples,rules)};
}

function checkEnding(r,plan,{map,chain,rules}) {
  const [,,dawn,back]=r.phases, end=r.end;
  const {result,order,clock,faults}=plan.head;
  const list=result.faultsAtEnd.map(code=>{
    const w=map.jobs.find(j=>j.code===code).what;
    return w[0].toLowerCase()+w.slice(1);
  });
  const line='Night 1: 6 AM came with 0 of 3 faults fixed. Still broken: '+list.join(', ')+'. The doors stayed chained.';
  const history=[{night:1,seed:1,win:false,reason:result.reason,caughtBy:null,endT:result.endT,
    clock,jobs:result.jobs,jobsFixed:0,order,shut:plan.final.hides.shut,line}];
  eq(clock,'6:00 AM');
  const doors=r.samples.at(-3),words=r.samples.at(-2),last=r.samples.at(-1);
  for(const a of [doors,words,last]){
    eq([a.night,a.seed,a.speed,a.brain,a.clock,a.t,a.step,a.history,a.result,a.faults,a.viewport,a.chain],
      [1,1,1,false,clock,result.endT,plan.final.step,history,result,faults,span(size),chain],a.name);
    eq([a.mask,a.prompt,a.tablet,a.words],[0,'',false,null]);
  }
  eq([doors.phase,last.phase,last.last,last.title,last.starts,last.black,last.closing],
    ['dawn','title',line,true,{key:true,click:true},0,'']);
  assert(doors.ts>=dawn.ms&&words.ts>=doors.ts&&last.ts>=words.ts&&last.ts>=back.ms);
  if(words.phase==='dawn')eq(words.closing,loss);else eq(words.phase,'title');
  visible(last.dom,line,last.viewport);
  let prev=dawn,spoken=0,dim=0;
  const anchor=rules.stage.dawn.doors*60;
  for(const [i,e] of end.entries()) {
    const title=i===end.length-1, age=e.run-dawn.run-1;
    assert(ms(e.ms)&&ms(e.pictures)&&ms(e.run)&&e.ms>=prev.ms&&e.run>=prev.run);
    assert(e.pictures>=prev.pictures&&e.pictures<=prev.pictures+1);
    eq([e.phase,e.title,e.step,e.t,e.clock,e.mask,e.chain],
      [title?'title':'dawn',title,plan.final.step,result.endT,clock,0,chain],'end sample '+i);
    if(title) {
      assert(e.run>=back.run);
      eq([e.closing,e.words,e.last,e.black],[false,'',line,0]);
      visible(e.dom,line,span(size));
    } else {
      assert(age>=0&&e.run<=back.run);
      // A displayed frame interpolates by less than a body step.
      if(age>anchor*.35)assert(e.closing);
      if(age+1<=anchor*.35)assert(!e.closing);
      eq(e.words,e.closing?loss:'');
      if(e.closing){visible(e.dom,loss,span(size));spoken++;}
      else eq(spoken,0);
      if(age+1<=anchor)eq(e.black,0);
      if(age>=anchor+36)eq(e.black,.85);
      assert(e.black>=dim&&e.black<=.85);
      dim=e.black;
    }
    prev=e;
  }
  assert(spoken>0&&spoken<end.length-1&&dim===.85);
  return {line,spoken,observations:end.length,stageSteps:back.run-dawn.run,doorsBeforeWords:end.length-spoken-1};
}

function photos(r,inventory) {
  const names=stops.filter(s=>s.photo).map(s=>s.name).concat('doors');
  if(r.samples.at(-2).phase==='dawn')names.push('words');
  names.push('back');
  eq(Object.keys(r.shots).sort(),[...names].sort());
  eq(Object.keys(inventory).sort(),[...names].sort());
  for(const name of names){
    const s=r.samples.find(x=>x.name===name),p=r.shots[name];
    eq([p.sha,p.bytes],inventory[name],name+' JPEG');
    eq([p.before,p.from,p.words[0],p.dark[0]],[s.page,s.phase,s.closing,s.black],name+' shutter');
    assert(p.after.pictures>=p.before.pictures&&p.after.steps>=p.before.steps);
    if(p.from==='night')eq([p.to,p.after.steps,p.words[1],p.dark[1]],['night',p.before.steps,'',0]);
    if(p.from==='title')eq([p.to,p.words[1],p.dark[1]],['title','',0]);
    if(p.from==='dawn')assert(['dawn','title'].includes(p.to)); // no hold during the live ending
  }
  return names;
}

function controls(r,verify) {
  const tests={
    incomplete:a=>a.complete=false, missing:a=>a.beats.pop(), clock:a=>a.beats[4].clock='later',
    direction:a=>a.keys.find(e=>e.type==='mousemove').value[0]++,
    untrusted:a=>a.keys[0].trusted=false, step:a=>a.holds[1][1]++,
    shift:a=>a.beats[35].pose[1]+=.1, warp:a=>a.beats[31].run+=3,
    speed:a=>a.beats[101].speed=240, bot:a=>a.beats[206].brain=true,
    chase:a=>a.beats[264].actors[1][2]='chase', guard:a=>a.samples[7].player.room='hall',
    tile:a=>a.samples[2].tiles[3].shown=true, room:a=>a.samples.find(s=>s.name==='third').words.lines.pop(),
    falseWin:a=>a.samples.at(-1).result.win=true, lostKey:a=>a.samples.at(-1).starts.key=false,
    movedLink:a=>a.end[0].chain.m[13]-=.2, movedLock:a=>a.end[1].chain.m[157]-=.1,
    message:a=>a.end.find(e=>e.closing).words='win', hidden:a=>a.samples.at(-1).dom.visible=false,
    silent:a=>a.beats.at(-1).cues.find(c=>c.what==='dawn').chain=true,
    hour:a=>a.beats.find(b=>b.cues.some(c=>c.what==='hour')).cues=[],
    error:a=>a.bad.push(['room',404]), jpeg:a=>a.shots.desk.sha='bad',
    extraAsset:a=>a.requests.push('assets/other.js'),
    omitFailure:a=>a.requests=a.requests.filter(f=>f!=='assets/bank.js'),
    omitWorker:a=>a.requests=a.requests.filter(f=>!f.startsWith('assets/bank-worker-'))
  };
  const original=digest(r);
  for(const [label,edit] of Object.entries(tests)){
    const a=copy(r);edit(a);
    assert.throws(()=>verify(a),{name:'AssertionError'},label+' accepted');
  }
  eq(digest(r),original);
  return Object.keys(tests).length;
}

export async function audit(gameDir,folder,{test=false}={}) {
  const site=checkout(gameDir),plan=copy(await predict(site));
  eq(plan.head.rules,'9cc5e4532d00933f8096b82b26fa9746a11f9033681df77df252ca9fdd5fb14e');
  eq(plan.head.stops,'c88fc1b7557e04891a21f1130433b6372cbb4f4f34e5619e58f0c81dd21a2d93');
  eq(plan.head.trace,'39045ca593839ddc58d362efe124560b690c9202ffe11b5b246cf6d3b18201e8');
  const map=JSON.parse(site.read('data/map.json')),rules=JSON.parse(site.read('config/rules.json'));
  const {clockText}=await site.load('src/game/session.js');
  const raw=fs.readFileSync(join(folder,'record.json.gz')),r=JSON.parse(gunzipSync(raw));
  assert.equal(r.complete,true,'interrupted; keep the prefix, not a full-night result');
  const context={asset:site.asset,map,rules,clockText,chain:door(map),assets:inventory(site)};
  const pictures={};
  for(const f of fs.readdirSync(folder)){
    if(f==='record.json.gz')continue;
    assert(/^[a-z-]+\.jpg$/.test(f));
    const image=fs.readFileSync(join(folder,f)),jpeg=sharp(image,{failOn:'warning'});
    const info=await jpeg.metadata(),rgb=await jpeg.removeAlpha().raw().toBuffer();
    eq([info.format,info.width,info.height,rgb.length],['jpeg',size.width,size.height,3*size.width*size.height]);
    pictures[f.slice(0,-4)]=[sha(image),image.length];
  }
  const verify=a=>({...checkNight(a,plan,context),ending:checkEnding(a,plan,context),photos:photos(a,pictures)});
  const result=verify(r);
  if(test)console.log('Rejected',controls(r,verify),'altered copies, original unchanged.');
  site.clean();
  const summary={record:sha(raw),game,script:r.served,version:r.version,requests:r.requests.length,
    unique:new Set(r.requests).size,inputs:r.keys.length,checkpoints:r.samples.length-3,ruleDigest:plan.head.rules,
    count:r.beats.length,range:[r.beats[0].t,r.beats.at(-1).t],steps:r.phases[2].run-r.base+1,
    pageMs:r.phases.at(-1).ms-r.phases[1].ms,wallToDawnMs:r.phases[2].ms-r.phases[1].ms,
    picturesToDawn:r.phases[2].pictures-r.phases[1].pictures,
    hidden:r.beats.filter(b=>b.hidden>=0).length,distances:[plan.head.walked,plan.head.maximum],
    faults:r.samples.at(-1).faults,result:r.samples.at(-1).result,chain:digest(context.chain),...result,pictures};
  return {summary,record:r};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,folder,...args]=process.argv.slice(2);
  const strict=args.at(-1)==='--strict-clock'&&args.pop();
  const test=args[0]==='--test';
  if(test)args.shift();
  assert(dir&&folder&&(!args.length||args.length===2&&args[0]==='--report'&&args[1]));
  const {summary}=await audit(dir,folder,{test});
  const data=JSON.stringify(summary,null,2)+'\n';
  if(args.length)fs.writeFileSync(args[1],data,{flag:'wx'});
  const {pictures,events,minutes:{late,...minutes},...shorter}=summary;
  console.log(JSON.stringify({...shorter,minutes},null,2));
  if(!summary.distribution.packaged)console.log('R449 package FAIL, unresolved:',...summary.distribution.missing);
  if(!minutes.ok){
    console.log('R450 clock FAIL:',minutes.count,'minute changes one rule step late');
    if(strict)process.exitCode=2;
  }
  console.log('Report SHA-256',sha(data));
}
