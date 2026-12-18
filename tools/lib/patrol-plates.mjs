// node tools/lib/patrol-plates.mjs WALK.json VISIT READ.json out/work/NEW_DIR
// The photos are full, unbrightened frames. All annotations stay outside
// them. The map compares the two tests; it is not an in-game overlay.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,sha,size,atBody,digest} from './locker-night.mjs';
import {query} from './patrol-trip.mjs';
import {room} from './first-repair-plan.mjs';

const [tour,visit,report,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(!extra.length&&dirname(resolve(out))===resolve('out/work'));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const walkBytes=read(tour),walk=JSON.parse(walkBytes),study=read(report),summary=JSON.parse(study);
const record=read(join(visit,'record.json.gz')),r=JSON.parse(gunzipSync(record));
eq([summary.game,summary.localOnly,summary.physicalHeadset,summary.playedByHand],
  [game,true,false,false]);
eq([r.game,walk.game,r.query,r.complete,sha(record),sha(walkBytes),r.trace.beats.length],
  [game,game,query,true,summary.record,summary.sweep.inputs,summary.live.callbacks]);
eq(summary.live.recoveries.map(c=>[c.obstacle,Math.round(c.retreat)]),[['plinth4',1],['horse',2]]);
assert(summary.live.deskGap<.23);
const {views}=summary.live;
const paper='#0f1a24',slate='#1a303e',white='#faf6eb',cool='#a1e3df',amber='#ffd29a';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:5e6});
const header=104,width=size.width,row=80+size.height,pictures=[],inputs={},selections=[];
eq([width,row],[1280,800]);
const sec=t=>t.toFixed(2)+' s';
const label=(txt,pt=36,colour=white,bold=true,align='West')=>({txt,pt,colour,bold,align});
const right=(txt,colour=cool,pt=32)=>label(txt,pt,colour,false,'East');
mkdirSync(out);sharp.cache(false);

function sheet(n,caption,height=header+row*2){
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const layers=[],selection=[];
  function place(input,left,top,w,h){
    eq(input.length,w*h*3);
    assert(left>=0&&top>=0&&left+w<=width&&top+h<=height);
    for(const v of layers)assert(left+w<=v.left||top+h<=v.top||left>=v.left+v.raw.width||top>=v.top+v.raw.height);
    layers.push({input,left,top,raw:{width:w,height:h,channels:3}});
  }
  function bar(y,h,background,...lines){
    const cmd=['-size',width+'x'+h,'xc:'+background],margin=32;
    let space=width-2*margin;
    for(const {txt,pt,colour,bold,align} of lines){
      const args=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [tw,th]=mag([...args,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      space-=tw;assert(space>=(lines.length===2?24:0)&&th<=h-6,'label bounds: '+txt);
      cmd.push(...args,'-gravity',align,'-fill',colour,'-annotate','+'+margin+'+0',txt);
    }
    place(mag([...cmd,'-depth','8','rgb:-']),0,y,width,h);
  }
  const title=(left,text)=>bar(0,header,paper,label(left,48),right(text,cool,34));
  async function photo(i,key,action,where,pace){
    const {a,b,jpg}=r.frames.find(f=>f.name===key),test=views[key],path=join(visit,jpg.key);
    eq([test.photo,test.where,test.pace,a.clock.steps,b.clock.steps,a.rule,a.player.flashlight,b.player.flashlight],
      [true,where,pace,r.base+atBody(test.rule),a.clock.steps,test.rule,true,true]);
    eq([a.camera,b.camera,a.point.pose,a.time],[test.camera,test.camera,test.pose,test.t]);
    const bytes=read(path),file=summary.images[jpg.key];
    eq([file.sha,sha(bytes),bytes.length],[jpg.hash,jpg.hash,jpg.n]);
    assert(!inputs[path]);inputs[path]=file.sha;
    const pix=await sharp(bytes).removeAlpha().raw().toBuffer();
    eq(sha(pix),file.raw);
    const y=header+row*i;
    bar(y,80,slate,label(action),right(sec(a.time)));
    place(pix,0,y+80,width,size.height);
    selection.push({path,original:jpg.hash,key,step:a.rule,seconds:a.time,where,pace,before:a.clock.steps,
      after:b.clock.steps,camera:a.camera,x:0,y:y+80,w:width,h:size.height});
  }
  async function finish(){
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
      .replace('<width>',width).replace('<height>',height);
    eq(basename(name),name);assert(name.endsWith('.jpg'));
    const data=await sharp({create:{width,height,channels:3,background:paper}}).composite(layers)
      .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    write(join(out,name),data,{flag:'wx'});
    pictures.push({n,name,width,height,sha:sha(data),bytes:data.length});
    selections.push({n,selection});console.log(name,sha(data),data.length);
  }
  return {place,bar,title,photo,finish};
}

async function floorPlan(){
  const mapBytes=read('data/map.json'),map=JSON.parse(mapBytes);
  const free=read('data/free.u8'),mask=Buffer.from(free);
  eq(sha(free),walk.survey.grid);
  for(const pocket of walk.survey.pockets)for(const k of pocket){eq(mask[k],1);mask[k]=0;}
  eq(sha(mask),walk.result.mask.visits);
  const roomNames=map.rooms.map(r=>r.id);
  eq(Object.keys(walk.survey.rooms),roomNames);
  for(const d of map.doors){
    const [a,b]=walk.result.doors[d.code];assert(a>0&&a===b);
  }
  eq([mask.length,mask.reduce((n,a)=>n+a,0),roomNames.length,map.doors.length],
    [600*400,summary.sweep.reachable,14,23]);
  // One 2 x 2 patch per actually visited cell, no interpolation of the mask.
  const base=Buffer.alloc(3*mask.length);
  for(let i=0;i<mask.length;i++)base.writeUIntBE(mask[i]?0x36686e:0x101b27,3*i,3);
  const background=await sharp(base,{raw:{width:600,height:400,channels:3}})
    .resize(1200,800,{kernel:'nearest'}).png().toBuffer();
  // These are the actual callback and hold positions, not the Node prediction.
  const trace=[...r.trace.beats,...r.frames.slice(1).map(f=>f.a.point)].map(f=>f.pose)
    .sort((a,b)=>a[0]-b[0]).map(([step,x,z])=>[step,x,z]);
  eq(trace.length,summary.live.observed.samples);
  const point=([,x,z])=>(x*20).toFixed(3)+','+(z*20).toFixed(3);
  const positions=trace.map(point).join(' ');
  const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">',
    '<g stroke-linejoin="round" stroke-linecap="round" fill="none">',
    '<polyline points="'+positions+'" stroke="#101b27" stroke-width="12"/>',
    '<polyline points="'+positions+'" stroke="#ffbf68" stroke-width="7"/></g>'];
  for(const key of ['desk','pedestal','press']){
    const [,x,z]=views[key].pose;
    svg.push('<circle cx="'+x*20+'" cy="'+z*20+'" r="10" stroke="#101b27" stroke-width="4" fill="#ffcf89"/>');
  }
  const labels=[
    ['dock',6,5,'Loading dock'],['storage',21,5,'Storage'],['workshop',36,5,'Workshop'],
    ['staff',46,5,'Staff|room'],['plant',55,5,'Plant room'],['corridor',30,11.5,'Service corridor'],
    ['armour',8.5,17.5,'Armour hall'],['hall',30,21.5,'Great Hall'],['antiq',51.5,21.5,'Antiquities'],
    ['sculpture',4.6,35,'Sculpture|court',25],['lobby',30,32.5,'Lobby'],['office',23,36,'Office',22],
    ['rest',37,37.5,'Toilets',23],['paintings',50,35,'Paintings']
  ];
  eq(labels.map(l=>l[0]),roomNames);
  for(const [id,x,z,caption,pt=28] of labels){
    eq(room(map,x,z),id);
    const lines=caption.split('|');
    const text=lines.map((value,i)=>{
      const y=z*20+pt*.34+(i-(lines.length-1)/2)*(pt+4);
      return '<text x="'+x*20+'" y="'+y+'" font-size="'+pt+'">'+value+'</text>';
    }).join('');
    svg.push('<g text-anchor="middle" font-weight="bold" font-family="DejaVu Sans" stroke-linejoin="round">',
      '<g stroke="#101b27" stroke-width="7">'+text+'</g><g fill="#faf6eb">'+text+'</g></g>');
  }
  svg.push('</svg>');
  const rgb=await sharp(background).composite([{input:Buffer.from(svg.join(''))}]).removeAlpha().raw().toBuffer();
  return {rgb,info:{grid:sha(free),mask:sha(mask),map:sha(mapBytes),trace:digest(trace),
    samples:trace.length,pixels:sha(rgb),scale:20,legend:'teal = visited centres; amber = browser samples'}};
}

{
  const s=sheet(674,'Running into the Sculpture court and stopping at the plinth');
  s.title('Sculpture court','Flashlight on');
  await s.photo(0,'intoCourt','Running in from the office','sculpture','run');
  await s.photo(1,'pedestal','Stopped by the stone plinth','sculpture','still');
  await s.finish();
}
{
  const s=sheet(675,'Passing the Statue stand-in on the way to the Armour hall');
  s.title('Past the plinth','Still running');
  await s.photo(0,'bronze','Crossing the Sculpture court','sculpture','run');
  await s.photo(1,'intoArmour','Inside the Armour hall','armour','run');
  await s.finish();
}
{
  const s=sheet(676,'At the mounted knight and crouching two metres back');
  s.title('Armour hall','Rough model');
  await s.photo(0,'contact','Stopped at the mounted knight','armour','still');
  await s.photo(1,'crouched','Crouching two metres back','armour','still');
  await s.finish();
}
const plan=await floorPlan();
{
  const s=sheet(677,'Back at the office and the route across the tested floor',1922);
  s.title('Back at the desk','Security office');
  await s.photo(0,'home','Looking back into the court','office','still');
  s.bar(904,88,slate,label('Floor covered by the walker',34,cool),right('Browser run and return',amber,33));
  s.place(plan.rgb,40,1020,1200,800);
  s.bar(1840,82,paper,label('14 rooms',34),right('23 doorways in both directions',cool,34));
  await s.finish();
}
eq(Object.keys(inputs).length,7);
const ledger=JSON.stringify({study:sha(study),records:{visit:sha(record),tour:sha(walkBytes)},
  map:plan.info,inputs,selections,pictures},null,2)+'\n';
write(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
