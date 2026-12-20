// R483. The full completed R482 visit is a control, never a source of
// inputs for the two new pages. Inspect the hands before comparing roles.
// node tools/lib/lever-prompt-check.mjs ORIGINAL CANDIDATE OUT write|read CONTROL RIGHT LEFT
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspectBuild,introGame,breakerGame} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {eye,query,walk} from './plant-xr-steps.mjs';
import {point,near,gap,network,replay,pairs} from './plant-xr-replay.mjs';
import {controls,checks} from './plant-xr-check.mjs';
import {matrix} from './lever-prompt-cases.mjs';
import {map,hz,per,dt} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
const other={right:'left',left:'right'};
const sign=light=>light==='right'?1:-1;
const oldLine=map.jobs.find(q=>q.code==='J1').fix;
const phrase=light=>'Lift the lever with your '+other[light]+' hand';
const at=(v,k)=>{
  const found=v.rows.filter(r=>r.label===k);eq(found.length,1,k);return found[0];
};
const range=(v,a,b)=>{
  const i=v.rows.indexOf(at(v,a)),j=v.rows.indexOf(at(v,b));assert(j>=i);return v.rows.slice(i,j+1);
};
function fits(r){
  eq(r.inside.length,2,r.label);
  for(const {ahead,whole,across,down} of r.inside){
    assert(ahead&&whole,r.label);
    for(const [lo,hi] of [across,down])assert(0<=lo&&lo<hi&&hi<=1,r.label);
  }
}
export function load(game,dir,light){
  local(dir);
  const expected=light?breakerGame:introGame;
  const {site,summary,files}=inspectBuild(game);
  const raw=read(join(dir,'visit.json.gz')),v=JSON.parse(gunzipSync(raw));
  eq(summary.game,expected.game);eq(v.summary,summary);
  eq([v.script,v.eye,v.query,v.plan],[expected.js,eye,query,digest(walk())]);
  eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq([v.device,v.stop,v.before],['Meta Quest 3',null,{phase:'title',night:0}]);
  assert(v.card&&v.version);eq(v.light,light);
  const served=network(v,files);
  site.clean();
  return {v,record:sha(raw),served,dir};
}

// Both pages start with the same query. One receives an actual Y press,
// five stick deflections, a trigger and B. No injected light override.
export function menu(v,light){
  const start=at(v,'start'),title=at(v,'title');
  eq([v.light,v.query.xrlight,title.light,start.light],[light,'right','right',light]);
  eq([title.phase,title.n,start.phase,start.game.steps,start.right.buttons[0]],['title',hz,'night',0,1]);
  eq(v.rows.slice(0,3).map(r=>r.label),['','title','start']);
  const steps=['open','open-up',...Array.from({length:5},(_,i)=>['down-'+(i+1),'centre-'+(i+1)]).flat(),
    'swap','swap-up','close','close-up'];
  const keep=light==='left'?steps:[];
  eq(v.menu.map(s=>s.label),keep);
  for(const [i,r] of v.menu.entries()){
    const b=r.board,opened=i<14,swap=i>=12,sel=Math.min(5,Math.floor(i/2)),hand=swap?'left':'right';
    eq([r.n,r.phase,r.game.steps,r.eyes,r.present,r.seen,r.source,r.wish.hands,r.light],
      [1,'title',0,2,true,'visible','VR sticks and hands',2,hand]);
    eq(r.left.buttons,[0,0,0,0,0,+(i===0),0]);
    eq(r.right.buttons,[+(i===12),0,0,0,0,+(i===14),0]);
    eq(r.left.axes,[null,null,0,+r.label.startsWith('down-')]);
    eq(r.right.axes,[null,null,0,0]);
    eq([b.open,b.shown,b.sel,b.changes,b.now.light],[opened,opened,sel,+swap,hand]);
    eq(b.now,{...v.menu[0].board.now,light:hand});
    if(opened&&sel===5)eq([b.row.key,b.row.value],['light','the '+hand+' hand']);
    if(!opened)eq(b.row,null);
  }
  const last=v.menu.at(-1)?.board;
  eq(start.clock-title.clock,keep.length);
  return {initial:title.light,samples:keep.length,changes:last?.changes??0,light,works:other[light],
    writes:last?.writes??0,save:last?.save??null,stored:last?.kept.light??null};
}

// Check the actual button arrays before any comparisons of world motion.
// Sticks stay on their physical sides. Only grip, light and tablet swap.
function pads(r,c,light){
  const a=other[light],swapped=light==='left',s=sign(light);
  eq([r.left.axes,r.right.axes],[c.left.axes,c.right.axes]);
  for(const h of ['left','right']){
    const aim=c[h].buttons.slice();
    for(const k of [1,4])aim[k]=c[swapped?other[h]:h].buttons[k];
    eq(r[h].buttons,aim,r.label+' '+h+' buttons');
  }
  eq(r.wish,c.wish);
  if(r.phase!=='night')return;
  eq([r.light,r.mirrored,r[a].buttons[1],r[light].buttons[1]],[light,[s,s],+r.wish.grab,0]);
  if(r.game.steps)eq([r[a].buttons[0],r[light].buttons[0]],[0,0]);
}
function wording(r,c,light){
  const hand=other[light],name=hand[0].toUpperCase()+hand.slice(1);
  const job=c.game.focus?.kind==='job';
  let expected=c.prompt?.replace(/^Left /,name+' ')??null;
  if(job){
    eq([r.game.focus,r.player.room,r.game.phase,r.fault.code,r.fault.fixedAt,r.dark],
      [{kind:'job',i:0},'plant','free','J1',-1,true]);
    const suffix=' ('+(r.fault.secs-r.fault.worked).toFixed(1)+' s)';
    eq(c.prompt,oldLine+suffix);
    expected=phrase(light)+suffix;
    assert(!/panel|grip|trigger|button|\b[ABXYE]\b/i.test(expected));
  }
  eq([r.prompt,r.game.prompt,r.lines],[expected,expected??'',expected?[expected]:[]],r.label+' at '+r.game.steps);
  if(job){
    fits(r);eq([r.boardAt.fits,r.boardAt.wall],[true,null]);assert(r.boardAt.small>0&&r.boardAt.small<=1);
  }else if(!expected)eq([r.inside,r.boardAt],[null,null]);
  if(r.label&&r.player){
    eq([r.words,r.said],[r.lines,c.said]);
    if(expected)fits(r);
  }
  return job;
}

// Independent controller -> grip -> world projection. IWER applies
// a local, handed offset to the controller's grip pose.
function hand(v,r,light){
  const use=r[other[light]],torch=r[light],a=r.rig.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  point(use.rot,[0,0,0,1]);point(r.raw,use.pos.map((n,i)=>n+v.offset[i]));
  const [x,y,z]=r.raw;
  point(r.grip,[r.rig.x+c*x+s*z,r.rig.y+y,r.rig.z-s*x+c*z]);point(r.grip,r.intent.hand);
  point([r.rig.x,r.rig.z,r.rig.yaw],[r.game.x,r.game.z,r.game.yaw]);near(r.game.speed,0);
  const [u,j,w]=torch.pos,[i,h,k,l]=torch.rot;
  const dx=-2*(i*k+h*l),dy=2*(i*l-h*k),dz=2*(i*i+h*h)-1;
  near(Math.hypot(i,h,k,l),1);
  point(r.intent.beam.from,[r.rig.x+c*u+s*w,r.rig.y+j,r.rig.z-s*u+c*w]);
  point(r.intent.beam.dir,[c*dx+s*dz,dy,-s*dx+c*dz]);
}
export function timeline(v,old,light){
  eq([v.card,v.version,v.iwer,v.device,v.first],[old.card,old.version,old.iwer,old.device,old.first]);
  eq([v.stop,v.rows.length,v.beats.length],[null,old.rows.length,old.beats.length]);
  const baseline=at(old,'start').clock,start=at(v,'start').clock;
  const words=[],fit=[];
  for(const [i,r] of v.rows.entries()){
    const c=old.rows[i];
    eq([r.label,r.phase,r.n,r.source,r.seen,r.present,r.eyes,r.head],[c.label,c.phase,c.n,c.source,c.seen,c.present,c.eyes,c.head]);
    if(i)assert(r.count>v.rows[i-1].count);
    if(i>=2)eq(r.clock-start,c.clock-baseline);
    for(const k of ['asked','t','rule','rig','body','dark','player','fault','shell','veil','tabletWords','attached','pulses','last'])
      eq(r[k],c[k],k+' at '+r.game.steps);
    const {prompt,...state}=r.game,{prompt:was,...before}=c.game;
    eq(state,before,'body at '+r.game.steps);
    pads(r,c,light);
    if(wording(r,c,light)){
      words.push([r.game.steps,r.fault.worked,r.prompt,r.boardAt.small,r.inside]);
      if(r.label)fit.push({label:r.label,step:r.game.steps,prompt:r.prompt,eyes:r.inside});
    }
  }
  // The reflected flashlight points from the other side of the guard.
  // All rule inputs but beam direction, events and actor paths must agree.
  for(const [i,b] of v.beats.entries()){
    const c=old.beats[i];
    const strip=({input,...row})=>{const {fx,fy,fup,...rest}=input;return {...row,rest};};
    eq(strip(b),strip(c),'rules except beam at '+b.t);
    if(light==='right')eq(b.input,c.input,'control input at '+b.t);
  }
  const labels=['at-wall','warning','rest','take','still','let-go','reach','retake','lift'];
  eq(fit.map(f=>f.label),labels);
  eq([...new Set(words.map(w=>w[1]))],Array.from({length:at(v,'rest').fault.secs/dt},(_,i)=>i*dt));
  assert(!at(v,'release').prompt&&!at(v,'green').prompt);
  return {batches:v.rows.length,focus:words.length,wordDigest:digest(words),samples:fit,
    minFontScale:Math.min(...words.map(w=>w[3])),
    steps:v.rows.at(-1).game.steps,beamChanged:v.beats.filter((b,i)=>digest(b.input)!==digest(old.beats[i].input)).length};
}

export function lever(v,old,light){
  const h=other[light],wall=at(v,'at-wall'),rest=at(v,'rest'),still=at(v,'still'),again=at(v,'retake');
  const hold=range(v,'take','still'),rise=range(v,'retake','release').slice(1,-1);
  const end=at(v,'green'),out=at(v,'let-go');
  eq(v.offset,wall.raw.map((n,i)=>n-wall[h].pos[i]));assert(Math.hypot(...v.offset)<.2);
  for(const r of range(v,'at-wall','green'))hand(v,r,light);
  for(const [i,r] of v.rows.entries()){
    const a=r.piece,b=old.rows[i].piece;
    eq([a.real,a.drawn,a.broken,a.use,a.target],[true,false,b.broken,b.use,b.target]);
    // Use the reference room mesh and angles, not a yellow test bar.
    const part=({far,under,off,...movement})=>movement;
    eq(part(a.part),part(b.part),'lever geometry and timing at '+r.game.steps);
    if(a.part.held){
      const last=v.rows[i-1].piece.part.handle;
      near(a.part.under,last[1]-r.grip[1]);near(a.part.far,gap(last,r.grip));
      assert(a.part.off<=XR.fix.hold);eq(a.use,a.part.under<=XR.fix.slack);eq(r.intent.use,a.use);
    }
  }
  point(rest.grip,rest.piece.part.handle);
  for(const r of hold){
    eq([r.n,r[h].buttons[1],r.piece.part.held,r.dark],[5,1,true,true]);
    point(r[h].pos,rest[h].pos);point(r.grip,rest.grip);
  }
  eq(still.game.steps-rest.game.steps,hz*rest.fault.secs);
  eq([still.piece.use,still.fault.worked,still.fault.fixedAt],[false,dt,-1]);
  eq([out.piece.part.held,out[h].buttons[1],out.fault.worked,again.fault.worked],[false,0,dt,dt]);
  point(again.grip,out.piece.part.handle);
  let prev=again;
  for(const r of rise){
    const [x,y,z]=prev.piece.part.handle;
    point(r.grip,[x,y+.02,z]);point(r.grip,old.rows[v.rows.indexOf(r)].grip);
    assert(r.grip[1]>=prev.grip[1]-1e-6&&r[h].buttons[1]===1);prev=r;
  }
  point(end.piece.part.handle,rest.piece.part.top);
  eq([end.piece.broken,end.piece.part.held,end.fault.worked,end.dark,end.game.focus],
    [false,false,rest.fault.secs,false,null]);
  const work=v.beats.filter(b=>b.input.fix>=0);
  eq([work.length*dt,work.at(-1).t],[end.fault.secs,end.fault.fixedAt]);
  return {stationary:(still.game.steps-rest.game.steps)/hz,credited:still.fault.worked,
    dropped:out.t,retake:again.t,moving:end.fault.worked-still.fault.worked,
    handRise:prev.grip[1]-again.grip[1],fixed:end.fault.fixedAt,work:work.map(b=>b.t),
    prompts:['warning','still','let-go','retake','lift','green'].map(k=>at(v,k).prompt)};
}
export function cover(v,light){
  const s=sign(light),h=other[light],W=XR.way,spot=map.hides.find(x=>x.code==='H7');
  const rest=[spot.ex+W.aside*s,W.high,spot.ey-W.in],way=[-s,0,0];
  const squeeze=at(v,'squeeze'),request=at(v,'request'),reply=at(v,'reply'),done=at(v,'inside');
  for(const r of range(v,'boilers','outside')){
    hand(v,r,light);
    const e=r.edge;eq(e,r.drawn);
    eq([e.code,e.mode,e.given,e.kind,e.open,e.need,r.intent.use],['H7','in',false,'soft',true,W.pull,r===request]);
    point(e.rest,rest);point(e.way,way);
    eq([r.player.hidden,r.game.phase,r.player.gettingIn],[null,'free',false]);
  }
  const mm=[0,40,80,120,160,199,202],slide=range(v,'squeeze','request');
  eq(slide.length,mm.length);
  for(const [i,r] of slide.entries()){
    const d=mm[i]/1000,bound=Math.min(d,W.pull),e=r.edge;
    point(r.grip,rest.map((n,j)=>n+way[j]*d));point(e.handle,rest.map((n,j)=>n+way[j]*bound));
    near(gap(r[h].pos,squeeze[h].pos),d);near(e.d,bound);
    eq([r.pulses,e.spent,e.held],[+(r===request),r===request,true]);
  }
  const yes=v.beats.filter(b=>b.input.hide>=0),hidden=v.beats.find(b=>b.hidden>=0);
  eq(yes.length,1);eq([yes[0].t,reply.game.phase,reply.player.gettingIn,hidden.t-reply.t],
    [reply.t,'entering',true,Math.ceil(yes[0].enter/dt)*dt]);
  assert(request.game.steps<yes[0].step&&reply.game.steps===yes[0].step+1);
  eq([done.shell,done.edge.mode,done.edge.code,done.game.phase,done.player.hidden,done.game.torch,done.player.flashlight,done.veil.cut],
    [true,'out','H7','hidden','H7',false,false,0]);
  eq(v.final.player,done.player);point([done.game.x,done.game.z],[spot.x,spot.y]);
  return {prompt:at(v,'offer').prompt,rest,way,mm,need:W.pull*1000,request:request.game.steps,
    accepted:reply.t,hidden:hidden.t,settled:done.t,torch:done.game.torch,exit:done.prompt};
}

export function compare(v,old,light){
  const setting=menu(v,light),path=timeline(v,old,light);
  const tablet=checks.tablet(v,walk()),repair=lever(v,old,light),hide=cover(v,light);
  return {setting,path,tablet,repair,hide};
}

// Compare the unlabelled, lossless frames, not JPEGs. Only the default
// hand has a like-for-like control: switching the light also moves the
// shadows. promptIn() reports the projected corners to the nearest .001.
// Bound that rounding explicitly, count changed pixels, not channels.
async function changedEyes(before,now){
  const out=[];
  for(const label of ['warning','still','lift']){
    const r=at(now.v,label),c=at(before.v,label);
    eq([r.game.steps,r.inside,r.left,r.right,r.rig,r.intent],[c.game.steps,c.inside,c.left,c.right,c.rig,c.intent]);
    const bytes=async x=>{
      const b=await sharp(read(join(x.dir,label+'.webp'))).removeAlpha().raw().toBuffer();
      eq([b.length,sha(b)],[eye*eye*6,x.v.shots.find(s=>s.label===label).image.rgb]);return b;
    };
    const a=await bytes(before),b=await bytes(now);
    const eyes=r.inside.map(({across,down},k)=>{
      const bounds=([l,h])=>[Math.floor((l-.0005)*eye),Math.ceil((h+.0005)*eye)];
      const [x0,x1]=bounds(across),[y0,y1]=bounds(down);
      let inside=0,outside=0,peak=0,outerPeak=0;
      for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
        const i=3*((2*y+k)*eye+x);
        const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
        if(!d)continue;
        if(x>=x0&&x<x1&&y>=y0&&y<y1){inside++;peak=Math.max(peak,d);}
        else{outside++;outerPeak=Math.max(outerPeak,d);}
      }
      assert(inside>0,'no change at the instruction in eye '+k);
      return {x0,x1,y0,y1,inside,outside,peak,outerPeak};
    });
    out.push({label,step:r.game.steps,eyes});
  }
  return out;
}
export async function inspect(original,candidate,control,right,left){
  const cases=await matrix(original,candidate);
  const a=load(original,control),old=a.v,p=walk();
  eq(old.approach,false);
  eq(old.shots.map(s=>s.label),['warning','still','lift','green','cleared','offer','short','inside']);
  const base=controls(old,p);
  const verify=async x=>({record:x.record,network:x.served,night:replay(x.v),photos:await pairs(x.v,x.dir)});
  const before=await verify(a),out={};
  for(const [light,dir] of [['right',right],['left',left]]){
    const x=load(candidate,dir,light),v=x.v;
    eq(v.shots.map(s=>s.label),light==='right'?['warning','still','lift']:['warning','still','lift','green','cleared','inside']);
    const current=await verify(x);
    for(const key of ['ticks','t','events','rooms','poses'])eq(current.night[key],before.night[key],key);
    const result=compare(v,old,light);
    eq(result.repair.work,base.lever.work);
    eq([result.hide.accepted,result.hide.hidden,result.hide.settled],[base.cover.reply.t,base.cover.entered.t,base.cover.after.t]);
    if(light==='right'){
      eq(current.night,before.night);
      current.pixels=await changedEyes(a,x);
    }
    out[light]={...current,...result};
  }
  const all=[...before.photos,...out.right.photos,...out.left.photos];
  eq(new Set(all.flatMap(f=>f.eyes)).size,all.length*2);
  return {game:breakerGame,control:introGame,version:old.version,renderer:old.card,device:old.device,
    iwer:old.iwer,query,plan:digest(p),eye,cases,reference:{...before,trace:base.trace,prompts:base.lever.prompts},...out};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  const [original,candidate,file,mode,control,right,left,...extra]=process.argv.slice(2);
  eq(extra,[]);local(file);
  const audit=await inspect(original,candidate,control,right,left);
  receipt(mode,file,audit,'Lever prompt');
  for(const key of ['right','left']){
    const {setting,path,repair,hide,night,network}=audit[key];
    console.log('Matched',setting,path.focus,'live J1 prompts',path.samples.length,'paired samples',path.beamChanged,
      'changed light directions',night.ticks,'rules',network,repair,hide);
  }
}
