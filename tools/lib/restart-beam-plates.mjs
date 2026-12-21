// R500. Use the exact same catch, report and display clock for both
// flat frames. A fresh page is an input control, NOT the before picture.
// node tools/lib/restart-beam-plates.mjs OLD HANDS NEW GAME TREE MANIFEST write|read DIR
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {changed,inspect,study,control} from './restart-beam-read.mjs';
import {old} from './restart-beam-live.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
const cfg=JSON.parse(readFileSync('config/showcase.json'));
export const layout=[
 ['First flashlight view after leaving VR and pressing Enter before and after the fix',[
  ['original','switch','restart','Before','Beam left in the court',true],
  ['clean','switch','restart','Now','Beam starts in the office',false]
 ]],
 ['Statue stand-in held in the beam and closing in after the wrist turns in emulated VR',[
  ['clean','switch','held','Hold the beam','Statue stays still',false],
  ['clean','switch','approach-3526','Turn the wrist away','Statue closes in',true],
  ['clean','switch','catch-24','Caught','In the Sculpture court',true]
 ]],
 ['Starting the next night with the flashlight in either hand in emulated VR',[
  ['clean','right','three','Right hand','Previous light on',false],
  ['clean','left','three','Left hand','Previous light off',false]
 ]]
];

export async function plates(flat,hands,folder,ids){
  sharp.cache(false);sharp.concurrency(1);
  const pairs=[],visits=[],data={original:{},clean:{}};
  for(const name of ['switch','right','left','flat','glove','other']){
    for(const mode of Object.keys(data)){
      const original=mode==='original',dir=original?(['switch','flat'].includes(name)?flat:hands):folder;
      const a=data[mode][name]=await inspect(dir,name);
      const {game,tree,manifest}=a.v.summary;
      eq([game,tree,manifest],original?old:ids);
      const {visit,observations,signature,stale}=study(a,mode);
      visits.push({name,mode,visit,observations,signature,stale});
    }
    pairs.push(changed(data.original[name],data.clean[name]));
  }
  for(const mode of Object.keys(data)){
    const q=data[mode];
    for(const [n,c] of [['switch','flat'],['right','glove'],['left','other']])control(q[n],q[c],mode);
  }
  const [cmp]=pairs;
  eq(cmp.frames.map(([k])=>k),['restart']);assert(cmp.frames[0][1].changed>0);
  const files=[],pictures=[],quality=cfg.status.jpgQuality,width=1280;
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]);
  for(const [i,[desc,rows]] of layout.entries()){
    const n=949+i,used=[],stack=[];
    let height=0;
    for(const [mode,name,id,left,note,alarm] of rows){
      const {v,frames}=data[mode][name],s=v.shots.find(q=>q.label===id),r=v.rows[s.index];
      const stereo=i!==0,scale=stereo?2:1,w=stereo?640:1280,h=stereo?320:720,kind=stereo?'xr':'flat';
      eq([s.kind,s.label,r.label,r.phase,r.spot.on],[kind,id,id,id==='catch-24'?'caught':'night',true]);
      eq([r.seed,r.night],i===1?[8,1]:[9,2]);
      if(i===0){
        eq([r.person.steps,r.source,s.width,s.height],[0,'keyboard and mouse',w,h]);
        eq(r.spot.pos,mode==='original'?v.changes.at(-2).person.torch.pos:v.rows[s.index+1].spot.pos);
      }else{
        eq([s.frames.length,r.xr.views,v.setup.eye],[1,2,w/2]);
        eq([r.xr.light,r.xr.veil.dark],[i===1?'right':name,0]);
        if(i===1){
          eq([r.person.steps,r.t],({held:[3360,55.75],'approach-3526':[3526,58.75],'catch-24':[3541,59]})[id]);
          if(id==='catch-24')eq([r.xr.catch.steps,r.xr.catch.who],[24,0]);
        }else{
          eq([r.person.steps,r.t,v.changes.at(-2).person.torch.on],[31,.5,name==='right']);
          assert(Math.hypot(...r.person.from.map((x,k)=>x-r.spot.pos[k]))<1e-6);
        }
      }
      const b=frames.get(id),source=sha(b);
      eq([b.length,source],[w*h*3,(stereo?s.frames[0]:s).image.rgb]);
      const image=stereo?await sharp(b,{raw:{width:w,height:h,channels:3}})
        .resize(width,h*scale,{kernel:'nearest'}).raw().toBuffer():b;
      const right=stereo?'Both eyes at 2x   /   '+note:note;
      stack.push(heading(left,right,alarm),image);
      used.push({mode,name,id,left,right,alarm,kind,t:r.t,step:r.person.steps,scale,
        y:height+60,height:h*scale,source,sha:sha(image)});
      height+=60+h*scale;
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    assert(height<=cfg.status.pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',desc)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,summary:{visits,pairs},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [flat,hands,folder,game,tree,manifest,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(flat,hands,folder,[game,tree,manifest]),op,dir);
}
