// R507. Eight moving stereo frames plus one diagnostic map. Read the
// live (not held) view for each. Measure the original unscaled RGB bytes.
// node tools/lib/tablet-guard-plates.mjs R505_EARLY R506_PREFIX NEW_PREFIX write|read DEST
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {series} from './tablet-guard-series.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual;
export const layout=[
  ['Cloakroom prompt and Camera 1 with a map of the changed pixels in emulated VR',[
    ['rail',253,'Facing the empty rail','Prompt in both eyes',true],
    ['rail',298,'Looking away','Camera 1   /   live view',false],
    ['rail',298,'Test map   /   16x detail','Yellow: 11 left, 10 right',true,true]
  ]],
  ['Key countdown crossing the camera buttons and the green signal after repair in emulated VR',[
    ['early',7183,'Case not locked','Tablet rising   /   0.3 s left',true],
    ['early',7205,'Lowering the tablet','Words on the camera buttons',true],
    ['early',7401,'After the last turn','Case locked   /   light off',false]
  ]],
  ['Turning the Storage valve with the right glove from the first turn to the green signal in emulated VR',[
    ['right',229,'First turn','Tablet up   /   5.8 s left',true],
    ['right',395,'Halfway through','Tablet down   /   3.0 s left',true],
    ['right',575,'Pipe fixed','Right grip   /   timer gone',false]
  ]]
];
const cfg=JSON.parse(read('config/showcase.json'));
export function validate(mode,k,v,r,d){
  eq([v.mode,r.game.steps,d.mode,d.step,r.game.phase],[mode,k,'moving',k,'free']);
  if(mode==='rail'){
    const up=k===298;
    eq([r.until,r.game.tablet,d.drawn,r.prompt,r.game.torch],
       [187,up,up,up?null:'Cloakroom rail: rail empty',true]);
    if(up)eq([d.board,v.cams[d.camera].step,v.cams[d.camera].calls,r.words.camera],[null,254,[],1]);
  }else if(mode==='early'){
    const done=k===7401;
    eq([r.player.room,r.game.tablet,r.tablet,r.game.torch,r.faults[0].worked,r.prompt],
       ['antiq',k===7183,true,!done,done?3:2.75,done?null:'Turn the key until the light is green (0.3 s)']);
    eq(d.tiles,Array.from({length:9},(_,i)=>String(i+1)));
  }else{
    const [id,work,sec]={229:['turn-1',.25,'5.8'],395:['turn-12',3,'3.0'],575:['finish',6,null]}[k];
    eq([r.label,r.wheel.fault.worked,r.game.tablet,d.drawn,r.light,r.wheel.submitted,r.prompt],
       [id,work,k===229,k===229,'left',[0,1],sec?'Turn the wheel valve shut ('+sec+' s)':null]);
  }
}
function detail(a,b,info){
  const rgb=Buffer.from(a),n=320,region=[];
  for(let eye=0;eye<2;eye++){
    const {box,count}=info.eyes[eye];
    let hits=0;
    for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+eye);x<n;x++,i+=3){
      if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
      assert(x>=box[0]&&x<box[2]&&y>=box[1]&&y<box[3]);
      rgb[i]=255;rgb[i+1]=231;rgb[i+2]=0;hits++;
    }
    eq(hits,count);eq(hits,[11,10][eye]);
    const [x,y,u,t]=box;
    region.push({left:n*eye+Math.floor((x+u)/2)-20,top:Math.floor((y+t)/2)-20,width:40,height:40});
  }
  return {rgb,region};
}
async function band(rgb,crops){
  const tiles=[];
  for(const [eye,rect] of crops.entries()){
    const input=await sharp(rgb,{raw:{width:640,height:320,channels:3}}).extract(rect)
      .resize(640,640,{kernel:'nearest'}).raw().toBuffer();
    tiles.push({input,left:eye*640,top:0,raw:{width:640,height:640,channels:3}});
  }
  return sharp({create:{width:1280,height:640,channels:3,background:'#000'}})
    .composite(tiles).removeAlpha().raw().toBuffer();
}
export async function plates(...paths){
  sharp.cache(false);sharp.concurrency(1);
  const {runs,signature}=await series(...paths);
  const visits=Object.entries(runs).map(([id,r])=>({id,game:r.v.summary.game,visit:r.visit,
    observations:r.obs,commands:r.v.commands}));
  const quality=cfg.status.jpgQuality,width=1280,height=2100,pictures=[],files=[];
  const [lo,hi]=cfg.status.pictureWidth;assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=971+index,used=[],stack=[];
    for(const [i,[mode,k,left,right,alarm,map=false]] of rows.entries()){
      const {v,proof,pixels}=runs[mode],idx=v.shots.findIndex(s=>s.step===k);
      assert(idx>=0);const s=v.shots[idx],r=v.log[s.index],f=s.frames[0];
      validate(mode,k,v,r,f.draw);
      const pair=pixels[idx][0],source=sha(pair);
      eq(source,f.image.rgb);eq(f.frame,r.count);
      let region=[0,320].map(x=>({left:x,top:0,width:320,height:320})),rgb=pair,previous=null;
      if(map){
        eq([mode,k],['rail',298]);
        const b=runs.before;eq(b.v.shots[idx].step,k);
        const prior=b.pixels[idx][0];previous=sha(prior);eq(previous,b.v.shots[idx].frames[0].image.rgb);
        const hit=proof.images.changes.find(z=>z.step===k&&z.mode==='moving');
        eq(hit.at,254);({region,rgb}=detail(pair,prior,hit));
      }
      const b=await band(rgb,region);
      stack.push(heading(left,right,alarm),b);
      used.push({mode,id:s.label,index:idx,packet:s.index,frame:0,left,right,alarm,step:k,t:r.t,
        scale:map?16:2,map,previous,region,y:i*700+60,height:640,source,sha:sha(b)});
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{signature,quality,visits,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,5);
  store(await plates(...args.slice(0,3)),args[3],args[4]);
}
