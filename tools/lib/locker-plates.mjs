// The office locker route, as drawn. Crops, with enlargement on the
// tablet details only. All explanatory type sits outside the game views.
// node tools/lib/locker-plates.mjs GAME RECORD_DIR FRESH_OUTPUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {basename,join,resolve} from 'node:path';
import sharp from 'sharp';
import {audit} from './locker-read.mjs';
import {size,sha} from './locker-night.mjs';

const [game,folder,out,...extra]=process.argv.slice(2);
assert(game&&folder&&out&&!extra.length);
const {summary,record}=await audit(game,folder);
const cfg=JSON.parse(fs.readFileSync('config/showcase.json'));
const {status}=cfg,w=size.width;
assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]);
const fresh=name=>!fs.existsSync(join(out,name));
assert(!fs.existsSync(out)&&resolve(out).startsWith(resolve('out/work')+'/'));
fs.mkdirSync(out);

const map=JSON.parse(fs.readFileSync(join(game,'data/map.json')));
const frameFor=name=>record.samples.find(x=>x.name===name);
const full=(name,note,top=0,height=size.height)=>({name,note,crop:{left:0,top,width:w,height},width:w});
const camera=name=>({name,crop:{left:412,top:204,width:456,height:366},width:704});
const rows=[
  [658,'Finding the office locker at midnight','Finding the locker',[
    full('desk','The guard faces the Sculpture court',94,578),
    full('lockers','A turn to the left reveals the locker',86,578),
    full('offer','After a 1.75 m sneak, E offers a hiding place',70,578)]],
  [659,'Entering the locker and checking the Lobby camera from hiding','Inside the office locker',[
    full('entry','The flashlight stays on as the guard steps in',72,578),
    full('slit','The beam goes out and the exit prompt appears',130,578),
    full('inside','Tab brings up the Lobby camera',96,578)]],
  [660,'Burst pipe, open case and motion sensor appearing on the tablet','Three faults on the tablet',[
    camera('first'),camera('second'),camera('third')]],
  [661,'The final minute, chained doors and the night report','Surviving until dawn',[
    {name:'last-list',note:'All three faults still on the tablet',width:w,crop:{left:400,top:476,width:480,height:102}},
    full('doors','The chain stays on the front doors'),
    full('back','Back at the title with no repairs complete')]]
];

const ink='#101b24',bar='#1a303e',white='#f8f6eb',blue='#9ee0db',sand='#f8d59b';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:4e6});
function strip(layers,top,h,bg,labels,left=0,width=w) {
  const cmd=['-size',width+'x'+h,'xc:'+bg];
  const occupied=[];
  for(const [text,x,y,pt,color,bold=false] of labels) {
    const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [tw,th]=mag([...style,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
    const u=x<0?width-tw+x:x,v=y-Math.floor(th/2);
    assert(u>=0&&v>=0&&u+tw<=width&&v+th<=h,'text outside strip: '+text);
    for(const b of occupied)assert(u>=b.r+12||u+tw+12<=b.l||v>=b.b+6||v+th+6<=b.t,'collision: '+text);
    occupied.push({l:u,r:u+tw,t:v,b:v+th});
    const dy=y-Math.floor(h/2);
    cmd.push(...style,'-gravity','West','-fill',color,'-annotate','+'+u+(dy<0?'':'+')+dy,text);
  }
  const input=mag([...cmd,'-depth','8','rgb:-']);
  assert.equal(input.length,width*h*3);
  layers.push({input,raw:{width,height:h,channels:3},left,top});
}
const inputs={},selections=[],pictures=[];
for(const [n,caption,heading,panels] of rows){
  const selection=[],layers=[];
  strip(layers,0,106,ink,[[heading,32,53,48,white,true],['Desktop   /   Night 1',-32,53,32,blue]]);
  let height=106;
  for(const [idx,{name,crop,width,note}] of panels.entries()) {
    const file=join(folder,name+'.jpg'),data=fs.readFileSync(file);
    const shot=record.shots[name];
    assert.equal(sha(data),shot.sha);inputs[file]=shot.sha;
    const frame=frameFor(name);
    assert.deepEqual(frame.viewport,[w,size.height,w,size.height]);
    let piece=sharp(data).extract(crop);
    if(crop.width!==width)piece=piece.resize({width,kernel:'lanczos3'});
    const {data:input,info}=await piece.removeAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,width);
    let left=0;
    if(n===660) {
      const j=frame.words.jobs.at(-1),job=map.jobs.find(a=>a.code===j.code);
      const place=map.rooms.find(a=>a.id===job.room).name;
      assert.equal(frame.words.jobs.length,idx+1);
      assert(j.words.endsWith(' ('+place+')'));
      const change=j.words.slice(0,-place.length-3);
      const line=idx===0?'1 repair needed':(idx+1)+' repairs needed';
      left=22;height+=18;
      strip(layers,height,info.height,idx===1?bar:ink,[
        [frame.clock,38,132,44,blue],[change,38,242,48,white,true],
        [place,38,306,42,white],[line,38,438,38,sand]
      ],left+width,w-left-width);
    } else {
      strip(layers,height,76,bar,[[frame.clock,32,38,32,blue,true],[note,256,38,36,white]]);
      height+=76;
    }
    const raw={width,height:info.height,channels:3};
    layers.push({input,raw,top:height,left});
    selection.push({name,crop,width,left,at:height,h:info.height,step:frame.step,clock:frame.clock,from:shot.from,
      to:shot.to,before:shot.before.steps,after:shot.after.steps,original:shot.sha});
    height+=info.height+(n===660?18:0);
  }
  if(n===660){
    strip(layers,height,92,bar,[['Enlarged views. Times show when the guard checked the tablet.',32,46,34,white]]);
    height+=92;
  }
  assert(height<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
    .replace('<width>',w).replace('<height>',height);
  assert(fresh(name)&&basename(name)===name&&name.endsWith('.jpg'));
  const data=await sharp({create:{width:w,height,channels:3,background:ink}}).composite(layers).removeAlpha()
    .jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  fs.writeFileSync(join(out,name),data,{flag:'wx'});
  pictures.push({n,name,width:w,height,sha:sha(data),bytes:data.length});
  selections.push({n,selection});
  console.log(name,sha(data),data.length);
}
const ledger=JSON.stringify({study:summary.record,inputs,selections,pictures},null,2)+'\n';
fs.writeFileSync(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
