// QA 2. First run night-window read. Each cell is a native-scale crop of
// one verified browser capture. Labels go entirely outside the crops.
// node tools/lib/night-plates.mjs LEDGER TAP LIVE --write|--verify OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,tree,js,sha,size,digest} from './locker-night.mjs';
import {summarize} from './night-ledger.mjs';

const [ledger,tap,root,op,out]=process.argv.slice(2),eq=assert.deepEqual;
assert(['--write','--verify'].includes(op));
for(const path of [ledger,tap,root,out])eq(dirname(resolve(path)),resolve('out/work'));
const study=JSON.parse(read(ledger)),sprints=JSON.parse(read(tap)),{pin}=study;
const {status,export:naming}=JSON.parse(read('config/showcase.json'));
const {width:W,height:H}=size;
eq([W,H,pin.game,pin.tree,pin.js,study.summary],[1280,720,game,tree,js,summarize(study.rows)]);
eq([sprints.ledger,sprints.pin],[sha(read(ledger)),pin]);
const ids=['court1912','court1913','office1912','office1913','plant1912','escape1914'];
const [shut,open,alarm,pipe,sensor,run]=ids;
const records={},reports={},inputs={},pictures=[],selections=[],files=[];
const totals={commands:0,callbacks:0,requests:0,photos:0};
for(const id of ids){
  const bytes=read(join(root,id+'.json.gz')),z=JSON.parse(gunzipSync(bytes));
  const {header:h,record:t}=z;
  eq([h.ledger,h.pin,h.id,h.size,z.script,z.errors,z.failed,z.workers],
    [sprints.ledger,pin,id,size,js,[],[],[]]);
  eq(h.query,{mode:'live',tier:'quest',sound:0,seed:+id.slice(-4)});
  eq([t.reads,digest(t.rules)],[h.end,h.trace]);
  totals.commands+=t.reads;totals.callbacks+=t.rules.length;
  totals.requests+=z.requests.length;totals.photos+=z.frames.filter(f=>f.picture).length;
  records[id]=sha(bytes);reports[id]=z;
}
const frame=(id,label)=>reports[id].frames.find(f=>f.label===label);
const at=(id,label)=>frame(id,label).a;
const samePose=(a,b)=>eq([a.k,a.t,a.body,a.view,a.projection],[b.k,b.t,b.body,b.view,b.projection]);
for(const [a,b] of [[shut,open],[alarm,pipe]])eq(reports[a].header.intent,reports[b].header.intent);
for(const f of reports[shut].frames){
  const g=frame(open,f.label);
  if(f.label!=='outcome')samePose(f.a,g.a);
  if(f.picture)assert.notEqual(f.png,g.png);
}
eq([at(shut,'offer').prompt,at(open,'offer').prompt,at(open,'offer').t],
  ['Sheeted scaffold: boarded up','E: hide in here (Sheeted scaffold)',6.75]);
eq([at(shut,'moving').actors[0].mode,at(open,'moving').actors[0].mode],
  ['dormant','chase']);
eq([at(open,'moving').t,at(open,'near').t,at(open,'outcome').result.caughtBy,
  at(open,'outcome').t,at(shut,'outcome').result],[55.5,56,'statue',56.25,null]);
samePose(at(alarm,'tablet'),at(pipe,'tablet'));
for(const [id,spot,code] of [[alarm,'H22','J3'],[pipe,'H22','J4'],[sensor,'H7','J6']]){
  const t=at(id,'tablet');
  eq([t.t,t.time,t.player.hidden,t.words.camera,t.words.jobs.map(j=>j.code),!!t.words.noPicture],
    [57,'12:28 AM',spot,4,[code],id===alarm]);
}
eq(at(alarm,'tablet').hides,at(sensor,'tablet').hides);
eq(at(alarm,'tablet').order,at(sensor,'tablet').order);
eq(at(alarm,'first').t,at(sensor,'first').t);
const route=reports[run].header.sprint;
eq(route,sprints.results.find(x=>x.seed===1914&&!x.control));
eq([route.chosen.cm,route.metres,route.doors.map(d=>d.door)],[2442,24.008202,['D20','D21','D22']]);
eq(['break','office','lobby','door','prompt'].map(k=>at(run,k).player.room),
  ['sculpture','office','lobby','rest','rest']);
eq([at(run,'break').t,at(run,'prompt').t,at(run,'light').player.flashlight,
  at(run,'list').words.jobs.map(j=>j.code)],[533.5,540.25,true,['J7','J5','J12']]);
eq(at(run,'prompt').prompt,'E, held: Turn the tap off (2.0 s)');
const still=study.rows.find(x=>x.route==='court'&&x.seed===route.seed);
eq([still.end.caughtBy,still.end.endT-at(run,'break').t],['statue',2.75]);
const last=at(run,'list');
eq([last.time,last.words.camera,last.actors[0].id,last.actors[0].room,last.actors[0].mode],
  ['4:31 AM',4,'statue','sculpture','search']);
const feet=reports[run].record.foot,ix=feet.findIndex(v=>v[5]===at(run,'prompt').prompt);
assert(ix>=0&&feet.slice(ix).every(v=>v[5]===at(run,'prompt').prompt));
const firstTap={step:feet[ix][0],sinceBreak:ix+1,
  metres:+feet.slice(0,ix+1).reduce((s,v)=>s+v[4],0).toFixed(6)};
eq(firstTap,{step:32397,sinceBreak:386,metres:23.675001});
// Two chances to turn aside on this particular sprint. These are
// focus offers, not evidence that either press would have been safe.
const offers=[];
for(const [k,,,,,prompt] of feet){
  if(!prompt.startsWith('E: hide in here'))continue;
  const previous=offers.at(-1);
  if(previous?.prompt===prompt&&previous.end+1===k)previous.end=k;
  else offers.push({prompt,start:k,end:k});
}
eq(offers,[
  {prompt:'E: hide in here (The crate the bronze came in) · Opens loudly',start:32077,end:32078},
  {prompt:'E: hide in here (Middle stall)',start:32379,end:32386}
]);
eq(route.doors.map(d=>d.k),[32142,32232,32352]);
eq([at(run,'break').k,feet.at(-1)[0]],[32011,32417]);
console.log('first tap prompt in browser',firstTap,'measured stop',feet.at(-1)[0],route.metres);

const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const full=(a,b,id,key,y=0,h=H)=>({labels:[a,b],h,shots:[{id,key,x:0,y}]});
const half=(key,x,y)=>({id:run,key,x,y});
const pair=(a,b,h,left,right)=>({labels:[a,b],h,shots:[left,right]});
const ink='#f5f3eb',mint='#aae4d6',gold='#f6c884',night='#0d171f',bar='#1b2c37';
sharp.cache(false);
async function make(n,title,section,description,rows){
  const head=86,strip=64,height=head+rows.reduce((s,r)=>s+strip+r.h,0);
  const layers=[],crops=[];
  assert(W>=status.pictureWidth[0]&&W<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  function put(input,left,top,w,h){
    eq(input.length,w*h*3);assert(left>=0&&left+w<=W&&top>=0&&top+h<=height);
    for(const p of layers)assert(left+w<=p.left||p.left+p.raw.width<=left||
      top+h<=p.top||p.top+p.raw.height<=top);
    layers.push({input,left,top,raw:{width:w,height:h,channels:3}});
  }
  function line(top,words,twin=false){
    const h=top?strip:head,pad=24,labels=[];
    const args=['-size',W+'x'+h,'xc:'+(top?bar:night)];
    let edge=0;
    for(const [i,word] of words.entries()){
      const face=font+(i&&!twin?'':'-Bold')+'.ttf',pt=top?(twin?29:30):(i?24:37);
      const style=['-font',face,'-pointsize',String(pt)];
      const [w,hh]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const x=!i?pad:twin?W/2+pad:W-w-pad;
      assert(x>=edge+pad&&x+w<=W-pad&&hh<=h-4&&(!twin||i||x+w<=W/2-pad),word);
      edge=x+w;
      labels.push(...style,'-fill',i?(twin?ink:mint):top?ink:gold,
        '-gravity','West','-annotate','+'+x+'+0',word);
    }
    put(mag([...args,...labels,'-depth','8','rgb:-']),0,top,W,h);
  }
  line(0,[title,section+'   /   '+n]);
  let top=head;
  for(const r of rows){
    const w=W/r.shots.length;
    line(top,r.labels,r.shots.length>1);top+=strip;
    for(const [i,{id,key,x,y}] of r.shots.entries()){
      const f=frame(id,key),path=join(root,f.path),crop={left:x,top:y,width:w,height:r.h};
      eq([f.picture,f.path,f.a.viewport],[true,id+'-'+key+'.jpg',[W,H,W,H]]);
      assert(!inputs[path]);const original=read(path);eq(sha(original),f.hash);inputs[path]=f.hash;
      const b=await sharp(original).extract(crop).removeAlpha().raw().toBuffer();
      put(b,i*w,top,w,r.h);
      crops.push({id,key,path,crop,rgb:sha(b),png:f.png,original:f.hash,k:f.k,t:f.a.t,left:i*w,top});
    }
    top+=r.h;
  }
  eq(top,height);eq(layers.reduce((s,p)=>s+p.raw.width*p.raw.height,0),W*height);
  const jpeg=await sharp({create:{width:W,height,channels:3,background:night}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const name=naming.statusPicture.replace('NN',n).replace('<what it shows>',description)
    .replace('<width>',W).replace('<height>',height);
  assert(Buffer.byteLength(name)<245&&name.endsWith('.jpg')&&!name.includes('/'));
  pictures.push({n,name,width:W,height,bytes:jpeg.length,sha:sha(jpeg)});
  selections.push({n,title,section,rows,crops});files.push([name,jpeg]);
  console.log(n,sha(jpeg),jpeg.length,name);
}
await make(690,'One hiding place, two nights','Sculpture court',
  'Sheeted scaffold boarded up and open on consecutive nights',[
    full('Seed 1912: boards block the entrance.','6.75 s',shut,'offer'),
    full('Seed 1913: the guard can hide here.','6.75 s',open,'offer')
  ]);
await make(691,'When the Statue wakes first','Sculpture court',
  'Statue stand-in on the plinth and closing in from the same viewpoint',[
    full('Seed 1912: the stand-in stays on the plinth.','55.50 s',shut,'moving',54,558),
    full('Seed 1913: it is already chasing the guard.','55.50 s',open,'moving',54,558),
    full('Seed 1913: a quarter second before the catch.','56.00 s',open,'near',0,690)
  ]);
await make(692,'Three first alerts on Camera 4','12:28 AM',
  'Camera 4 from the office locker and between the boilers',[
    full('Office locker, seed 1912','Climate alarm in the Workshop',alarm,'tablet',94,540),
    full('Office locker, seed 1913','Burst pipe in Storage',pipe,'tablet',94,540),
    full('Between the boilers, seed 1912','Motion sensor in the Armour hall',sensor,'tablet',94,540)
  ]);
await make(693,'A run past the chained doors','Seed 1914',
  'Running through the office and Lobby to the tap after the third alert',[
    full('Stay here and the Statue catches you in 2.75 s.','The tap breaks',run,'break',90,510),
    pair('Run through the Security office','Cross the Lobby',335,half('office',200,240),half('lobby',472,235)),
    pair('At the tap in the dark','Look down with the flashlight on',500,half('prompt',320,210),half('light',320,170)),
    full('Statue searching the court. Three jobs left.','4:31 AM   /   Camera 4',run,'list',190,390)
  ]);
const receipt=Buffer.from(JSON.stringify({pin,study:sprints.ledger,tap:sha(read(tap)),root,
  totals,firstTap,offers,records,inputs,selections,pictures},null,2)+'\n');
files.push(['record.json',receipt]);
if(op==='--write'){
  const space=statfsSync('.'),size=files.reduce((s,[,b])=>s+b.length+space.bsize,0);
  assert(space.bsize*space.bavail>2101248*1024+size+65536);
  mkdirSync(out);
  for(const [path,b] of files)write(join(out,path),b,{flag:'wx'});
}
for(const [path,b] of files)eq(read(join(out,path)).equals(b),true,path);
console.log(op,totals,'inputs',Object.keys(inputs).length,'receipt',sha(receipt));
