// Review sheets from the two nested visits. Leave every scene at the
// game's brightness. Only the tablet details are cropped and enlarged.
// node tools/lib/static-night-plates.mjs REPORT NEST_D NEST_Q out/work/NEW_DIR
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,sha,size,atBody} from './locker-night.mjs';

const [report,desktop,quest,out,...extra]=process.argv.slice(2);
assert(!extra.length&&dirname(resolve(out))===resolve('out/work')&&!existsSync(out));
const study=read(report),summary=JSON.parse(study);
const cfg=JSON.parse(read('config/showcase.json')),w=size.width,{status}=cfg;
const eq=assert.deepEqual;
eq([summary.localOnly,summary.game,summary.packageOK,summary.dependency.path],[true,game,false,'assets/bank.js']);
assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]);
const folders=[desktop,quest];
const runs=folders.map((dir,i)=>{
  const b=read(join(dir,'record.json.gz')),r=JSON.parse(gunzipSync(b)),s=summary.results[i+2];
  eq([r.complete,r.where,r.mount,r.game,r.tier,sha(b)],[true,'nested','/portfolio/Horror%20VR%20Game/',game,i?'quest':'desktop',s.hash]);
  eq([s.play.metres,s.play.lastRoom,s.play.number],[6,'sculpture',i?6:3]);
  eq(r.pictures.length,i?3:5);
  return r;
});
const sample=(i,key)=>runs[i].samples.find(s=>s.label===key);
for(const i of [0,1]){
  const a=sample(i,'moon'),b=sample(i,'beam');
  eq([a.player.flashlight,b.player.flashlight],[false,true]);
  eq([a.player.x,a.player.z],[b.player.x,b.player.z]);
  eq(runs[i].trace.ticks.slice(-6).map(t=>[t.x,t.z,t.yaw,t.pitch]),
    Array(6).fill(runs[0].trace.ticks.slice(-1).map(t=>[t.x,t.z,t.yaw,t.pitch])[0]));
}
eq(sample(0,'lowered').player.flashlight,true);
eq(sample(0,'threshold').player.flashlight,true);
const labels=['Desktop','Quest graphics'];
const rows=[
  [662,'Camera 3 in the Armour hall and Camera 6 in Paintings','Security cameras','Tablet detail  /  12:00 AM',
    [0,1].map(i=>{
      const s=sample(i,'camera');eq(s.words.clock,'12:00 AM');
      return [i,'camera','Camera '+s.words.camera+'    '+s.words.name,labels[i]];
    })],
  [663,'From the Security office to the Sculpture court doorway','Leaving the office','Desktop  /  Flashlight on',
    [[0,'lowered','Facing the court','Starting position'],[0,'threshold','In the doorway','After running 3 m']]],
  ...['moon','beam'].map((key,i)=>{
    const setting='Flashlight '+(i?'on':'off');
    return [664+i,'Sculpture court with the '+setting.toLowerCase()+' on desktop and Quest graphics',
      'Sculpture court',setting,[0,1].map(j=>[j,key,labels[j],j?'Browser view, not a headset':'6 m from the starting point'])];
  })
];
const ink='#0f1a24',strip='#1a303e',white='#faf6eb',blue='#a1e3df';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:3e6});
function line(top,title,left,right){
  const height=title?104:76;
  const cmd=['-size',w+'x'+height,'xc:'+(title?ink:strip)];
  let space=w-64;
  for(const [text,side,pt,color,style] of [[left,'West',title?48:36,white,'-Bold'],[right,'East',title?34:32,blue,'']]){
    const arg=['-font',font+style+'.ttf','-pointsize',String(pt)];
    const [tw,th]=mag([...arg,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
    space-=tw;assert(space>=28&&th<=height-10,'caption overflow: '+text);
    cmd.push(...arg,'-gravity',side,'-fill',color,'-annotate','+32+0',text);
  }
  const input=mag([...cmd,'-depth','8','rgb:-']);
  eq(input.length,w*height*3);
  return {input,raw:{width:w,height,channels:3},left:0,top};
}

const inputs={},selections=[],pictures=[];
mkdirSync(out);
for(const [n,caption,heading,sub,panels] of rows){
  const layers=[line(0,true,heading,sub)],selection=[];
  let h=layers[0].raw.height;
  for(const [i,key,left,right] of panels){
    const shot=runs[i].pictures.find(s=>s.label===key),frame=sample(i,key);
    const path=join(folders[i],key+'.jpg'),b=read(path);
    eq([sha(b),b.length],summary.results[2+i].pictures[key]);
    eq([shot.hash,shot.before,shot.after,shot.rule],[sha(b),frame.page.steps,frame.page.steps,frame.step]);
    eq(shot.before-runs[i].samples[1].page.steps,atBody(shot.rule));
    assert(!inputs[path]);inputs[path]=shot.hash;
    const bar=line(h,false,left,right);layers.push(bar);h+=bar.raw.height;
    const crop=n===662?{left:352,top:183,width:576,height:396}:null;
    let pic=sharp(b);
    if(crop)pic=pic.extract(crop).resize({width:w});
    const {data:input,info}=await pic.removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[w,crop?880:size.height,3]);
    layers.push({input,raw:{width:w,height:info.height,channels:3},left:0,top:h});
    selection.push({path,original:shot.hash,at:h,crop,height:info.height,tier:frame.tier,
      room:frame.player.room,step:shot.rule,before:shot.before,after:shot.after});
    h+=info.height;
  }
  assert(h<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
    .replace('<width>',w).replace('<height>',h);
  eq(basename(name),name);assert(name.endsWith('.jpg'));
  const data=await sharp({create:{width:w,height:h,channels:3,background:ink}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  write(join(out,name),data,{flag:'wx'});
  pictures.push({n,name,width:w,height:h,sha:sha(data),bytes:data.length});
  selections.push({n,selection});
  console.log(name,sha(data),data.length);
}
eq(Object.keys(inputs).length,8);
const ledger=JSON.stringify({study:sha(study),inputs,selections,pictures},null,2)+'\n';
write(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
