// R506. The actual moving picture except for the one explicitly marked
// inspection redraw. Magnifications are nearest-neighbour; all captions
// are in their own bands. The JPEG files are NOT the measurement input.
// node tools/lib/tablet-motion-plates.mjs R505_EARLY EARLY LEFT RIGHT RAIL write|read DEST
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {readCase} from './tablet-motion-read.mjs';
import {readControl} from './tablet-motion-control.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
export const layout=[
 ['Camera 1 with the key instruction and with only the timer left in a test redraw in emulated VR',[
  ['early',7203,0,2,'Case not locked','Both eyes   /   0.3 s left',true],
  ['early',7203,0,4,'Camera label','Same frame   /   4x detail',true],
  ['early',7203,2,4,'Test only: action hidden','Same timer   /   4x detail',false]
 ]],
 ['Lowering the tablet before the last key turn and checking the locked case in emulated VR',[
  ['early',7204,0,2,'First step down','Live list off   /   screen still up',true],
  ['early',7220,0,2,'Tablet out of sight','Turn the key again',true],
  ['early',7398,0,2,'Case locked   /   light off','Camera 1   /   no repairs left',false]
 ]],
 ['Left and right grips on the Storage wheel with the flashlight in the other hand in emulated VR',[
  ['left','inspect',0,2,'Left glove on the valve','Right light   /   5.5 s left',true],
  ['right','inspect',0,2,'Right glove on the valve','Left light   /   5.5 s left',true],
  ['right','checked',0,2,'After turning the wheel','Camera 1   /   no repairs left',false]
 ]],
 ['Looking away from the cloakroom rail as the tablet drops and the warning expires in emulated VR',[
  ['rail','held',0,2,'Facing the empty rail','Tablet up   /   no warning',false],
  ['rail','lower-away',0,2,'Looking away','Tablet lowering   /   step 163',true],
  ['rail','expiry',0,2,'Warning expires','Original deadline   /   step 187',false]
 ]]
];
const clamp=x=>Math.max(0,Math.min(160,Math.round(x)-80));
function crops(s,scale){
  return [0,1].map(e=>{
    const {across,down}=s.inside?.[e]??{};
    const size=640/scale,zoom=scale===4;
    const x=zoom?clamp((across[0]+across[1])*160):0;
    const y=zoom?clamp((down[0]+down[1])*160):0;
    if(zoom){
      assert(across[0]*320>=x&&across[1]*320<=x+size);
      assert(down[0]*320>=y&&down[1]*320<=y+size);
    }
    return {left:320*e+x,top:y,width:size,height:size};
  });
}
async function pair(rgb,regions){
  const canvas={width:640,height:320,channels:3},screen={width:640,height:640,channels:3};
  const tiles=[];
  for(const [eye,crop] of regions.entries()){
    const input=await sharp(rgb,{raw:canvas}).extract(crop).resize(640,640,{kernel:'nearest'}).raw().toBuffer();
    tiles.push({input,raw:screen,left:640*eye,top:0});
  }
  return sharp({create:{...screen,width:1280,background:'#000'}}).composite(tiles).removeAlpha().raw().toBuffer();
}
export async function plates(old,early,left,right,rail){
  sharp.cache(false);sharp.concurrency(1);
  const runs={early:await readCase('early',old,early)};
  for(const [id,dir] of Object.entries({left,right,rail}))runs[id]=await readControl(id,dir);
  const visits=Object.entries(runs).map(([id,r])=>({id,game:r.v.summary.game,visit:r.visit,observations:r.obs,commands:r.v.commands}));
  const quality=cfg.status.jpgQuality,width=1280,height=2100,pictures=[],files=[];
  const [lo,hi]=cfg.status.pictureWidth;assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=967+index,used=[],stack=[];
    for(const [i,[mode,which,frame,scale,left,right,alarm]] of rows.entries()){
      const {v,pixels,rows:saved}=runs[mode];
      const idx=v.shots.findIndex(s=>typeof which==='number'?s.step===which:s.label===which);assert(idx>=0);
      const s=v.shots[idx],r=v.log[s.index],f=s.frames[frame],row=saved[idx];
      const lit=mode!=='early'||which!==7398;
      eq([v.eye,s.step,r.game.torch,f.draw.mode,f.gl.length],[320,r.game.steps,lit,frame?'action':'moving',2]);
      if(mode==='early'){
        // The third band of 967 has a neutral caption for a control
        // redraw, not a completed job. Derive work only from the route.
        const locked=which===7398;
        eq([r.game.phase,r.player.room,r.veil.cut,r.faults[0].worked,!!r.prompt],
          ['free','antiq',0,locked?3:2.75,!locked]);
        eq(alarm,!locked&&frame===0);
        if(which===7203){
          eq([r.t,r.game.tablet,r.words.jobs[0].code],[120,true,'J7']);
          assert(row.moving);assert(row.eyes.every(e=>e.action.strip>0&&e.seconds.changed>0));
          eq(f.draw.prompt.join(' '),'Turn the key until the light is green (0.3 s)');
          if(frame)eq(f.draw.paint.parts.at(-1).text,'(0.3 s)');
        }
        if(which===7204||which===7220)eq([r.game.tablet,r.tablet,r.words],[false,which===7204,null]);
        if(which===7398)eq(r.words.jobs,[]);
      }else if(mode==='rail'){
        eq([r.until,r.game.steps,!!r.prompt],[187,{held:84,'lower-away':163,expiry:187}[which],alarm]);
      }else{
        eq([r.wheel.fault.worked,r.light,r.game.tablet],[alarm?.5:6,mode==='left'?'right':'left',true]);
        if(alarm)eq(r.prompt,'Turn the wheel valve shut (5.5 s)');else eq(r.words.jobs,[]);
      }
      const rgb=pixels[idx][frame],source=sha(rgb);eq(source,f.image.rgb);
      const region=crops(r,scale),b=await pair(rgb,region);
      stack.push(heading(left,right,alarm),b);
      used.push({mode,id:s.label,index:idx,packet:s.index,frame,left,right,alarm,step:s.step,t:r.t,
        scale,region,y:i*700+60,height:640,source,sha:sha(b)});
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,visits,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,7);
  store(await plates(...paths.slice(0,5)),paths[5],paths[6]);
}
