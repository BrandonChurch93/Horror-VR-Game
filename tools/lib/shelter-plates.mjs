// node tools/lib/shelter-plates.mjs WALK.json READ.json out/work/NEW_DIR VISITS... [--watch DIR]
// Local QA 6. Keep whole frames at native size, including every prompt.
// Compare the same approach in different layouts, not two levels of a
// lighting trial. After use the camera and time may of course diverge.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,existsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,js,sha} from './locker-night.mjs';
import {size,tours} from './shelter-route.mjs';

const [walk,report,out,...roots]=process.argv.slice(2),eq=assert.deepEqual;
const folder=roots.at(-2)==='--watch'?roots.splice(-2)[1]:null;
assert(roots.length&&dirname(resolve(out))===resolve('out/work'));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const raw=read(report),study=JSON.parse(raw),survey=JSON.parse(read(walk));
eq(study.pin,survey.pin);eq([study.pin.game,study.pin.js,study.walk],[game,js,sha(read(walk))]);
eq([study.totals.pictures,study.totals.codes,study.totals.pairs],[76,15,38]);
const records={},inputs={},visits=new Map(),pictures=[],selections=[];
for(const root of roots)for(const id of readdirSync(root)){
  const dir=join(root,id),file=read(join(dir,'record.json.gz')),run=JSON.parse(gunzipSync(file));
  const tour=tours.find(t=>t.name===id),v=study.visits[id];
  assert(tour&&v&&!visits.has(id)&&run.complete);
  eq([sha(file),run.script,run.head.tour,v.seed,run.info.tier],[v.record,js,tour,tour.seed,'quest']);
  visits.set(id,{dir,run,v});records[id]=v.record;
}
eq([...visits.keys()].sort(),tours.map(t=>t.name).sort());
const watch={},pairRuns=[];
const edge=!!folder&&existsSync(join(folder,'early.json.gz'));
if(folder)for(const id of edge?['early','late']:['down','up']){
  const file=read(join(folder,id+'.json.gz')),run=JSON.parse(gunzipSync(file));
  eq([run.id,run.pin,run.script,run.seed,run.code,run.errors,run.size],[id,study.pin,js,2,'H4',[],size]);
  eq([run.at,run.found,run.hit,run.query.tier,run.query.sound],[17,50.25,51.25,'quest',0]);
  eq(run.edge,edge);if(edge)eq(run.difference,[3015,3015,1]);
  watch[id]=sha(file);pairRuns.push(run);
}
const paper='#0f1a24',slate='#1a303e',white='#faf6eb',cool='#a1e3df',amber='#ffd29a';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:3e6});
const header=80,width=size.width*2,gap=44,row=size.height+gap;
eq([width,row],[1280,404]);
const line=(txt,align='West',pt=29,colour=white,bold=true)=>({txt,align,pt,colour,bold});
const torch=lit=>line('Flashlight '+(lit?'on':'off'),'East',29,cool,false);
const show=new Set();
mkdirSync(out);sharp.cache(false);

async function sheet(n,title,caption,rows){
  const height=header+row*rows.length,layers=[],selection=[];
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  function place(input,left,top,w,h){
    eq(input.length,w*h*3);assert(left>=0&&top>=0&&left+w<=width&&top+h<=height);
    for(const v of layers)assert(left+w<=v.left||top+h<=v.top||left>=v.left+v.raw.width||top>=v.top+v.raw.height);
    layers.push({input,left,top,raw:{width:w,height:h,channels:3}});
  }
  function bar(y,h,background,...lines){
    const cmd=['-size',width+'x'+h,'xc:'+background],pad=24,bounds=[];
    for(const {txt,pt,colour,bold,align} of lines){
      const args=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,th]=mag([...args,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const offset=align==='Center'?0:pad;
      const x=align==='Center'?(width-w)/2:align==='East'?width-w-pad:pad;
      assert(x>=pad&&x+w<=width-pad&&th<=h-3&&bounds.every(([l,r])=>x>=r+24||x+w+24<=l),txt);
      bounds.push([x,x+w]);
      cmd.push(...args,'-gravity',align,'-fill',colour,'-annotate','+'+offset+'+0',txt);
    }
    place(mag([...cmd,'-depth','8','rgb:-']),0,y,width,h);
  }
  async function photo(id,key,code,col,y){
    const {dir,run,v}=visits.get(id),f=run.frames.find(f=>f.name===key),view=v.photos.find(p=>p.name===key);
    const {a,b,jpg}=f,path=join(dir,jpg.file),data=read(path),left=col*size.width;
    eq([view.code,view.open,view.time,view.light,view.phase,view.prompt,view.said],
      [code,col===0,a.pose[16],a.pose[9],a.pose[7],a.prompt,a.said]);
    eq([view.jpg,view.raw,sha(data),data.length],[jpg.sha,f.raw,jpg.sha,jpg.bytes]);
    eq([a.camera,a.clock.steps,a.rule],[b.camera,b.clock.steps,b.rule]);
    eq(view.open,!v.shut.includes(code));assert(!inputs[path]);inputs[path]=view.jpg;
    const rgb=await sharp(data).removeAlpha().raw().toBuffer();
    place(rgb,left,y,size.width,size.height);
    selection.push({path,original:view.jpg,rgb:sha(rgb),id,key,code,step:a.rule,seconds:view.time,
      open:view.open,light:view.light,phase:view.phase,x:left,y,w:size.width,h:size.height});
    return a;
  }
  const compare=!!folder&&n===678;
  const lhs=edge?'Lower earlier':'Tablet down',rhs=edge?'Lower later':'Tablet up';
  bar(0,header,paper,line(compare?lhs:'Open','West',40,cool),line(title,'Center',37),line(compare?rhs:'Shut','East',40,amber));
  for(const [i,[code,label,kind]] of rows.entries()){
    const across=kind==='inside',offer=kind==='offer',light=kind!=='dark',y=header+i*row;
    if(compare){
      const [base,test]=pairRuns.map(r=>r.frames.find(s=>s.name===code));
      eq(base.k,test.k);eq(base.state.phase,'night');eq(base.state.player.hidden,'H4');
      eq(test.state.phase,code==='outcome'?'caught':'night');
      if(code!=='outcome')eq(base.state.camera,test.state.camera);
      else eq([test.state.action,test.state.result.caughtBy],['hidden','lamp']);
      for(const [col,f] of [base,test].entries()){
        const id=pairRuns[col].id,x=col*size.width,path=join(folder,f.path),data=read(path);
        const raised=edge?(code==='before'||(code==='seen'&&!!col)):!!col;
        eq([f.path,sha(data),f.state.player.tablet],[id+'-'+code+'.jpg',f.jpg,raised]);
        assert(!inputs[path]);inputs[path]=f.jpg;
        const rgb=await sharp(data).removeAlpha().raw().toBuffer();
        place(rgb,x,y+gap,size.width,size.height);
        selection.push({path,original:f.jpg,rgb:sha(rgb),watch:basename(folder),id,key:code,k:f.k,
          phase:f.state.phase,seconds:f.state.t,x,y:y+gap,w:size.width,h:size.height});
      }
      bar(y,gap,slate,line(label),line(kind,'East',29,amber));
      continue;
    }
    assert(['dark','beam','offer','inside'].includes(kind));
    const pair=study.pairs.find(q=>q.code===code&&q.light===light);
    assert(pair&&!pair.sameState);
    const suffix=offer?'Offer':light?'Beam':'Dark';
    const left=await photo(pair.first,code+(across?'Look':suffix),code,0,y+gap);
    const right=await photo(pair.second,code+(across?'Refused':suffix),code,1,y+gap);
    eq([left.pose[9],right.pose[9]],[light,light]);
    if(across){
      eq([code,left.pose[7],right.pose[7],left.prompt,right.prompt],
        ['H14','hidden','free','E: get out',survey.faces.H14.name+': '+survey.faces.H14.reason]);
      bar(y,gap,slate,line('After E: looking out from inside'),line('After E: still outside','East',29,amber));
    }else{
      eq([left.camera,left.rule,left.pose[7]],[right.camera,right.rule,'free']);
      if(offer){
        assert(code==='H14'&&left.prompt.includes('hide in here')&&right.prompt.includes('lid screwed down'));
      }else{
        eq([left.prompt,left.said,left.pose[16]],[right.prompt,right.said,pair.time]);show.add(code);
      }
      bar(y,gap,slate,line(label),torch(light));
    }
  }
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
    .replace('<width>',width).replace('<height>',height);
  eq(basename(name),name);assert(name.endsWith('.jpg'));
  const data=await sharp({create:{width,height,channels:3,background:paper}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  write(join(out,name),data,{flag:'wx'});
  pictures.push({n,name,width,height,sha:sha(data),bytes:data.length});
  selections.push({n,selection});console.log(name,sha(data),data.length);
}

if(edge)await sheet(678,'Hiding in Storage','Lowering the tablet one step apart before the Lamplighter catches the guard',[
  ['before','Same spot among the figures','Both tablets up'],
  ['seen','Tablet lowered in time','The glow gives the guard away'],
  ['half','Both tablets down','Half a second to the catch'],
  ['final','Still hidden','Last step before the catch'],
  ['outcome','Still hidden','Caught inside']
]);
else if(folder)await sheet(678,'Hiding in Storage','Lamplighter approaching the sheeted figures with the tablet down and up',[
  ['before','Same hiding spot','Before discovery'],
  ['seen','Still hidden','The Lamplighter spots the glow'],
  ['half','Still hidden','Half a second to the catch'],
  ['final','Still hidden','Last step before the catch'],
  ['outcome','Still hidden','Caught inside']
]);
else await sheet(678,'Sculpture court crate','Sculpture court crate before and after pressing E on two nights',[
  ['H14','Before the hide prompt','beam'],['H14','From the same spot','dark'],
  ['H14','A step closer','offer'],['H14',null,'inside']
]);
await sheet(679,'West wing','Scaffold, tent, sentry box and two Loading dock hiding places',[
  ['H13','Sculpture court  /  Sheeted scaffold','dark'],
  ['H12','Armour hall  /  Campaign tent','beam'],
  ['H11','Armour hall  /  Sentry box','dark'],
  ['H1','Loading dock  /  Crate','beam'],
  ['H2','Loading dock  /  Under the van','dark']
]);
await sheet(680,'Storage to the Lobby','Storage wardrobe and figures, spray booth, trolley and cloakroom rail',[
  ['H3','Storage  /  Wardrobe','beam'],
  ['H4','Storage  /  Sheeted figures','dark'],
  ['H5','Workshop  /  Spray booth','beam'],
  ['H9','Service corridor  /  Trolley','dark'],
  ['H21','Lobby  /  Cloakroom rail','beam']
]);
await sheet(681,folder?'Court to Paintings':'East wing',(folder?'Court crate, sarcophagus':'Sarcophagus')+', shrine, curtain and confessional open and shut',[
  ...(folder?[['H14','Sculpture court  /  Crate','dark']]:[]),
  ['H17','Antiquities  /  Sarcophagus','beam'],
  ['H18','Antiquities  /  Shrine','dark'],
  ['H19','Paintings gallery  /  Curtain','beam'],
  ['H20','Paintings gallery  /  Confessional','dark']
]);
eq([...show].sort(),survey.summary.mayClose.slice().sort());
eq(Object.keys(inputs).length,folder?40:36);
const ledger=JSON.stringify({study:sha(raw),walk:study.walk,records,watch,inputs,selections,pictures},null,2)+'\n';
write(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
