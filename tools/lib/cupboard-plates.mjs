// R496. Only normal, restored, whole stereo pictures from the two visits.
// The first label is a body step; seconds in the heading are rule reads,
// not interpolated clock time. Keep captions outside the view.
// node tools/lib/cupboard-plates.mjs EARLY_DIR LATE_DIR write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {get,original} from './van-entry-read.mjs';
import {unpack,examine} from './van-xr-pixels.mjs';
import {game,tree,pin} from './cupboard-live.mjs';
import {visitPlan} from './cupboard-route.mjs';
import {audit,paired,pins} from './cupboard-read.mjs';
import {exposure} from './cupboard-view.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const layout=[
  ['early','Taking the jar, throwing it and sprinting for the cupboard in emulated VR',[
    ['step-1581',26.25,'Jar in the left glove','Before the throw','free','dormant'],
    ['step-1935',32,'Jar in flight','Before the break','free','patrol'],
    ['step-2040',33.75,'Run for the cupboard','The hunt is on','free','hunt',true]
  ]],
  ['early','Pulling the cupboard open and watching the Listener stand-in search in emulated VR',[
    ['step-2130',35.25,'Earlier pull','Step 2130','free','hunt',true],
    ['step-2206',36.75,'Inside, unheard','36.75 s','hidden','hunt'],
    ['step-2311',38.5,'The Listener searches','38.50 s','hidden','search']
  ]],
  ['late','Pulling one step later and getting caught inside the cupboard in emulated VR',[
    ['step-2131',35.5,'One step later','Step 2131','free','hunt',true],
    ['interrupted',37,'Heard and caught inside','37.00 s','hidden','hunt',true],
    ['end-18',37,'The Listener lunges','0.30 s into catch','hidden','hunt',true]
  ]]
];
export async function plates(early,late){
  const visits=[],loaded={},pictures=[],files=[];
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [mode,dir] of Object.entries({early,late})){
    const {data:v,record:visit}=get(dir,'visit'),obs=get(dir,'observations');
    eq([v.mode,visit,obs.record],[mode,pins[mode].record,pins[mode].observations]);
    eq([v.summary.game,v.summary.tree,v.summary.manifest,v.eye],[game,tree,pin,320]);
    eq(original(v),obs.data);eq([v.errors,v.failed,v.blocked],[[],[],[]]);
    const {action,hearing}=audit(v,visitPlan(mode)),photos=await examine(v,dir);
    const view=exposure(v,photos);
    visits.push({mode,visit,action,hearing,first:view.emerging});
    loaded[mode]={dir,v,photos};
  }
  const pair=paired(loaded.early.v,loaded.late.v);
  eq(pair.stepDelta,1);eq(hz,60);
  for(const [index,[folder,title,rows]] of layout.entries()){
    const n=937+index,{dir,v,photos}=loaded[folder],used=[],stack=[];
    for(const [i,[id,t,left,subtitle,body,actor,alarm=false]] of rows.entries()){
      const s=v.shots.find(q=>q.label===id),r=v.log[s.index],p=photos.find(q=>q.label===id);
      eq([r.t,r.game.phase,r.views,r.actors[2].mode,p.black],[t,body,2,actor,false]);
      eq(r.phase,n===939&&i?'caught':'night');
      if(n===937){
        if(!i)eq([r.player.holding,r.jar.drawn],['N3','in the hand']);
        if(i===1)eq([r.game.holding,r.jar.air],[-1,true]);
        if(i===2)eq([r.game.pace,r.jar.drawn],['run','broken']);
      }else if(!i){
        eq([r.cur.code,r.cur.spent,r.cur.held,r.pulses,s.step],['H8',true,true,1,n===938?2130:2131]);
      }else{
        eq(r.game.hidden,7);
        assert(p.eyes.every(e=>e.changed&&e.inside&&e.grid.clears));
        if(i===1)eq(id,visits[n===939?1:0].first.label);
        if(n===939)eq(r.catch.steps/hz,i===1?0:.3);
      }
      const [normal,,restored]=await unpack(s,f=>read(join(dir,f)),v.eye);
      assert(normal.equals(restored));
      const source=sha(normal);eq(source,s.frames[0].image.rgb);
      const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+subtitle;
      stack.push(heading(left,right,alarm),b);
      used.push({folder,id,frame:0,left,right,alarm,step:s.step,t,kind:'stereo',scale:2,region,
        y:i*700+60,height:640,source,sha:sha(b)});
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,summary:{visits,pair},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [early,late,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(early,late),op,out);
}
