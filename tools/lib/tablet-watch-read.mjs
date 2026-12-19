// QA 9: where did each image actually come from? R450: which minute
// made it to the screen? No page here, and no modification of the game.
// node tools/lib/tablet-watch-read.mjs GAME VISIT [--controls] [--strict]
//   [--locker OLD_REPORT OLD_VISIT_GZ] [--report NEW_FILE]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,js,tree,sha,digest,size,atBody} from './locker-night.mjs';
import {inspect,missing,entry,worker} from './static-night-package.mjs';
import {crossing} from './first-repair-plan.mjs';
import {world,stops,edges,seed,forecast,expected,locker} from './tablet-watch-plan.mjs';

const eq=assert.deepEqual,copy=o=>JSON.parse(JSON.stringify(o));
const manifest='6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e';
const live=[1,2,3,5,6,7,8,9,4],lost=[4,1,2,3,5,6,7,8,9];
const full=['lobby','hall','corridor','before','down4','down9','lowered'];
const empty={cookies:[],origins:[]},query={mode:'live',tier:'quest',seed};
const near=(a,b,tol=1e-9)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,a+' vs '+b);
const round=x=>+x.toFixed(6);
const sorted=xs=>xs.slice().sort();
const samePose=(a,b)=>{
  eq([a[0],...a.slice(5)],[b[0],...b.slice(5)]);
  for(const i of [1,2,3,4])near(a[i],b[i]);
};

function packageCheck(r,p){
  eq([r.complete,r.game,r.query,r.script,r.info,r.fresh,r.manifest,p.summary.manifest],
    [true,game,query,js,{...query,commit:game.slice(0,7)},empty,manifest,manifest]);
  eq([r.problems,r.console,r.blocked,r.trace.loss,r.trace.phases],[[],[],[],0,['title','night']]);
  eq(r.workers,['/'+worker]);eq(r.failed,[['/'+missing,'net::ERR_ABORTED']]);
  const keys=r.requests.map(q=>q.key);
  // Multiset of the ordinary Quest graphics requests (no glove probes).
  eq(digest(sorted(keys)),'57adc43a5db593533dc043e3b021fac027d0e979122ddf4b61bda99736d0cc88');
  eq(keys[0],'index.html');eq(keys.filter(k=>k===entry).length,1);
  eq(r.requests.filter(q=>q.status!==200).map(q=>q.key),[missing]);
  const server=[];
  for(const q of r.requests){
    const url=q.key==='index.html'?'/?'+new URLSearchParams(query):'/'+q.key;
    const file=q.key===missing?{type:'text/plain',b:Buffer.alloc(0)}:p.files.get(q.key);
    eq([q.url,q.method,q.status,q.n,q.hash,q.type,q.rejected],
      [url,'GET',q.key===missing?404:200,file.b.length,sha(file.b),file.type,null],q.key);
    server.push([url,q.status]);
  }
  eq(sorted(r.records),sorted(server));
  return {requests:keys.length,missing,manifest};
}

// The observer gets each 4 Hz callback immediately before its 60 Hz
// body step. Each hold is one step later. Include both: then no segment
// straddles a turn, and a chord cannot cut a corner off this distance.
function route(r,{map,rules},plan){
  eq(r.plan,plan.head);
  eq(plan.head.stops,'8f51311d88bb9d5919df6f1503af275bf699cc0098705a317a36006f42b23d52');
  eq(plan.head.callbacks,'8229d0b2de0cbeda8338114fc3060a0ab310ec521755ad6f30ceefd35785cad4');
  const {base,trace:{keys,beats}}=r;
  assert(Number.isSafeInteger(base)&&base>=0);
  const event=(type,value,phase,locked,steps)=>({type,value,y:0,repeat:false,trusted:true,locked,phase,steps});
  // Pointer lock can finish either side of the Enter release. It must
  // be complete before the first rules step and every subsequent input.
  assert(typeof keys[1].locked==='boolean');
  eq(keys,[event('keydown','Enter','title',false,base),event('keyup','Enter','night',keys[1].locked,base),
    ...stops.flatMap(s=>s.events.map(([type,value])=>event(type,value,'night',true,base+s.body)))]);
  eq(r.frames.map(x=>x.name),stops.map(s=>s.name));eq(beats.length,plan.beats.length);
  const path=[],late=[];
  for(const [i,v] of beats.entries()){
    const {seed:used,brain,speed,locked,steps,pose,...measured}=v;
    const {pose:predicted,...pred}=plan.beats[i];
    eq([used,brain,speed,locked,steps,v.step,v.t,pose[0]],
      [seed,false,1,true,base+15*i,i+1,rules.dt*i,15*i]);
    samePose(pose,predicted);eq(measured,copy(pred),'callback '+(i+1));
    if(v.clock!==expected(i))late.push(v.step);
    path.push(pose);
  }
  const broken=beats.filter(b=>b.events.some(e=>e.type==='break'));
  eq(broken.map(b=>[b.step,b.t,b.events.find(e=>e.type==='break').job]),[[119,29.5,'J11']]);
  eq(beats.filter(b=>b.out).map(b=>b.step),Array.from({length:12},(_,i)=>i+119));
  eq(beats.find(b=>b.awake.length)?.t,rules.wakes[0]);
  let ms=-1;
  for(const [i,row] of r.frames.entries()){
    const {name,a,b}=row,s=stops[i],point=plan.points[i],k=s.rule;
    eq([a.phase,a.seed,a.rule,a.night,a.brain,a.speed,a.locked,a.clock.steps,a.clock.alpha],
      ['night',seed,k,1,false,1,true,base+atBody(k),0],name);
    eq(a.viewport,k<7?[480,270,480,270]:[size.width,size.height,size.width,size.height]);
    eq([a.order,a.time,a.word,a.player.room,a.effects.camerasOut,a.effects.haze,a.jobs],
      [plan.head.order,Math.max(0,k-1)*rules.dt,point.clock,point.room,k>=119,false,k>=119?plan.head.jobs:[]],name);
    if(i){
      samePose(a.pose,point.pose);path.push(a.pose);
      const u=a.player;
      eq([u.x,u.z,u.flashlight,u.tablet,u.cam,u.hidden,u.holding,u.fixing],
        [...a.pose.slice(1,3).map(x=>+x.toFixed(3)),true,a.pose[7],a.pose[8],null,null,null],name);
    }else eq(a.pose,null);
    assert(a.ms>=ms);
    eq(!!b,!!a.panel||full.includes(name));eq(!!row.view,full.includes(name));
    eq(!!row.crop,!!a.panel);eq(!!a.panel,k>=45&&k<=128);
    if(b){
      const state=v=>{const {ms,clock:{pictures,...clock},feed,panel,...other}=v;
        return {...other,clock,visible:panel?.visible,strip:panel?.strip,ink:panel?.ink,corners:panel?.corners};};
      eq(state(b),state(a),name+' during exposure');
      assert(b.ms>=a.ms&&b.clock.pictures>=a.clock.pictures);
      assert(/^[a-f0-9]{64}$/.test(row.whole));
    }
    ms=(b??a).ms;
  }
  path.sort((a,b)=>a[0]-b[0]);
  let walked=0;const doors=[];
  for(let i=1;i<path.length;i++){
    const [was,x,z]=path[i-1],[now,X,Z]=path[i];
    assert(was<now);
    const d=Math.hypot(X-x,Z-z),moving=was>=atBody(2)&&now<=atBody(37);
    near(d,moving?(now-was)*rules.player.run/60:0);
    const door=crossing(map,[x,z],[X,Z],rules.hand.body);
    if(door)doors.push(door);
    walked+=d;
  }
  near(walked,35);eq(doors.map(d=>d.door),['D21','D16','D11']);
  for(const [i,d] of doors.entries()){
    near(d.margin,plan.head.doors[i].margin);assert(d.margin>0);
  }
  return {keys:keys.length,callbacks:beats.length,stops:r.frames.length,body:path.at(-1)[0],
    samples:path.length,walked:round(walked),doors,late,break:broken[0].t,
    firstAwake:beats.find(b=>b.awake.length).t};
}

// Decode the lens, not the indicated camera. Match the optical centre
// to exactly one room and project its forward ray down to the target
// height. The horizontal angle comes from the projection, not feed.cost.
function optical(lens,{map,rules}){
  const {origin:o,forward:f,p00,size,visible}=lens;
  eq([size,visible],[[rules.stage.feed.width,rules.stage.feed.height],false]);
  const angle=2*Math.atan(1/p00)*180/Math.PI;
  near(angle,map.cam_fov);near(Math.hypot(...f),1);
  const hits=map.cams.filter(c=>Math.hypot(c.x-o[0],c.y-o[2])<.21&&Math.abs(c.h-o[1])<.11);
  eq(hits.length,1);
  const c=hits[0],room=map.rooms.find(v=>v.id===c.room);
  assert(room.rects.some(([x,z,X,Z])=>x<o[0]&&o[0]<X&&z<o[2]&&o[2]<Z));
  const a=c.dir*Math.PI/180,along=(map.cam_target-o[1])/f[1];
  assert(along>0);near(o[1],c.h-.1);
  for(const [k,start,v] of [[0,c.x,Math.cos(a)],[2,c.y,Math.sin(a)]]){
    near(o[k],start+.2*v);near(o[k]+along*f[k],start+7*v);
  }
  return {number:map.cams.indexOf(c)+1,room:room.id,name:room.name,angle:round(angle)};
}

function feeds(r,data){
  const {map}=data,{lenses}=r.trace,draws=[],sequence=[];
  const job=map.jobs.find(j=>j.code==='J11');
  const at=k=>stops.findIndex(v=>v.rule>=k);
  for(const [i,l] of lenses.entries()){
    const info=optical(l,data);
    assert(l.step>39&&l.step<119&&l.at>(lenses[i-1]?.at??0));
    eq(l.step,Math.ceil((l.body-r.base)/15));
    const end=r.frames[at(l.step)].a;
    eq(info.number,end.player.cam+1,'lens at '+l.step);
    if(sequence.at(-1)!==info.number)sequence.push(info.number);
    draws.push({...info,step:l.step,at:l.at});
  }
  eq(sequence,live);
  const outages=[],seen=[],stale=[];
  for(const {name,a,b} of r.frames){
    for(const v of [a,b].filter(Boolean)){
      const total=draws.filter(d=>d.at<=v.clock.pictures).length;
      eq(v.feed.drawn,total,name+' draw count');
      if(!v.panel){
        eq([v.words,v.buttons,v.tablet,v.player.tablet],[null,null,false,false]);
        continue;
      }
      const n=v.player.cam+1,c=map.cams[n-1],off=v.effects.camerasOut;
      const issue='Cameras ('+job.place+')';
      const sheet=off?'Broken: '+job.what+' ('+job.place+')':'Nothing broken yet.';
      eq([v.tablet,v.player.tablet,v.panel.lenses,v.feed.across],[true,true,total,map.cam_fov]);
      eq(v.panel.visible,[true,true,!off,true,off,true],name+' drawn parts');
      eq(v.panel.strip.slice(0,2),[1024,128]);assert(v.feed.calls>0&&v.feed.triangles>0);
      eq(v.words,{clock:v.word,camera:n,cameras:map.cams.length,name:c.name,sheet,
        lines:[v.word+'    Camera '+n+' of '+map.cams.length+': '+c.name,off?'Broken: '+issue:sheet],
        jobs:off?[{code:'J11',words:issue,row:2}]:[],
        noPicture:off?['No picture.','The camera server is down.']:null},name);
      eq(v.buttons.map(t=>[t.number,t.cam,t.name]),map.cams.map((c,i)=>[i+1,i,c.name]));
      const selected=v.buttons.filter(t=>t.shown).map(t=>t.number);
      const last=draws[total-1];
      // shown is evidence of the last live feed, not the on-screen
      // highlight. Read the latter separately from the screenshot.
      eq(selected,[last.number]);
      if(off)eq([last.number,total],[4,lenses.length]);
      else eq([last.number,last.room],[n,c.room]);
      if(v===a){
        if(name.startsWith('cam'))seen.push(n);
        if(off)outages.push(n);
        if(selected[0]!==n)stale.push([n,selected[0]]);
      }
    }
  }
  eq([seen,outages],[live,lost]);
  return {sequence,outages,stale,count:draws.length,trace:digest(lenses),last:draws.at(-1),
    byCamera:map.cams.map((c,i)=>({number:i+1,room:c.room,angle:map.cam_fov,
      draws:draws.filter(d=>d.number===i+1).length}))};
}

const rect=(row,part)=>{
  const [[x,y],[x1,Y],[X,y1],[x2,y2]]=row.a.panel.corners[part];
  for(const [a,b] of [[x,x2],[y,Y],[x1,X],[y1,y2]])near(a,b,1e-4);
  assert(x1>x&&y1>y);
  return {x:x-row.box.left,y:y-row.box.top,w:x1-x,h:y1-y};
};
const bounds=(row)=>{
  const thin=edges.includes(row.a.rule),pad=thin?4:10;
  const p=row.a.panel.corners[thin?2:0],x=p.map(q=>q[0]),y=p.map(q=>q[1]);
  const left=Math.floor(Math.min(...x))-pad,top=Math.floor(Math.min(...y))-pad;
  return {left,top,width:Math.ceil(Math.max(...x))+pad-left,height:Math.ceil(Math.max(...y))+pad-top};
};

async function decode(dir,r){
  const images={},files={};
  for(const row of r.frames){
    for(const t of ['view','crop']){
      const item=row[t];if(!item)continue;
      const crop=t==='crop',name=row.name+(crop?'.webp':'.jpg');
      eq(item.name,name);assert(!files[name]);
      const raw=read(join(dir,name)),meta=await sharp(raw).metadata();
      eq(item,{name,sha:sha(raw),n:raw.length,width:meta.width,height:meta.height,format:crop?'webp':'jpeg'});
      eq(meta.format,item.format);files[name]=item.sha;
      if(!crop){eq([meta.width,meta.height],[size.width,size.height]);continue;}
      eq(row.box,bounds(row));
      const {left,top,width,height}=row.box;
      assert(left>=0&&top>=0&&left+width<=size.width&&top+height<=size.height);
      eq([meta.width,meta.height],[width,height]);
      // VP8L lossless and an independent re-decode to the exact original RGB.
      eq(raw.subarray(12,16).toString(),'VP8L');
      const rgb=await sharp(raw).removeAlpha().raw().toBuffer();
      eq(rgb.length,width*height*3);eq(sha(rgb),row.rgb);
      images[row.name]={row,rgb,width,height};
    }
  }
  eq(sorted(readdirSync(dir)),sorted(['record.json.gz',...Object.keys(files)]));
  return {files,images};
}

// All region coordinates use physical screenshot pixels. Do not look
// outside a crop or include a neighbouring tile, label or the border.
const region=(im,x,y,w,h)=>{
  const x0=Math.ceil(x),y0=Math.ceil(y),x1=Math.floor(x+w),y1=Math.floor(y+h);
  assert(x0>=0&&y0>=0&&x1<=im.width&&y1<=im.height&&x1>x0&&y1>y0);
  const bytes=Buffer.alloc(3*(x1-x0)*(y1-y0));
  for(let j=y0;j<y1;j++)
    im.rgb.copy(bytes,(j-y0)*3*(x1-x0),3*(j*im.width+x0),3*(j*im.width+x1));
  return bytes;
};
function distance(a,b){
  eq(a.length,b.length);
  let sum=0;
  for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i]);
  return sum/a.length;
}
function button(im){
  const {x,y,w,h}=rect(im.row,4),cell=w/9;
  const green=Array.from({length:9},(_,i)=>{
    // Left patch inside the tile, off the centred numeral.
    const rgb=region(im,x+(i+.13)*cell,y+h*.21,cell*.14,h*.58);
    let sum=0;for(let j=1;j<rgb.length;j+=3)sum+=rgb[j];
    return sum*3/rgb.length;
  });
  const [hi,next]=green.slice().sort((a,b)=>b-a);
  assert(hi-next>30,'indistinct selection: '+green);
  return {number:green.indexOf(hi)+1,contrast:round(hi-next)};
}
function cameraPixels(images){
  const frames=[],cards=[],picks=[],detail=[];
  for(let n=1;n<=9;n++){
    for(const mode of ['cam','down']){
      const im=images[mode+n],pick=button(im);
      eq(pick.number,n,'highlight '+mode+n);picks.push({mode,...pick});
      // Shared inside rectangle for both the live screen and outage
      // card. Neither the text strip nor the number row can contribute.
      const {x,y,w,h}=rect(im.row,1);
      const buf=region(im,x+6,y+6,w-12,h-12);
      (mode==='cam'?frames:cards).push(buf);
    }
  }
  eq(button(images.before).number,4);
  const minLive=[],maxCard=[];
  for(let i=0;i<9;i++){
    const other=frames.map((b,j)=>j===i?Infinity:distance(b,frames[i]));
    const spread=cards.map(b=>distance(b,cards[i]));
    const change=distance(frames[i],cards[i]);
    minLive.push(Math.min(...other));maxCard.push(Math.max(...spread));
    detail.push({n:i+1,live:sha(frames[i]),out:sha(cards[i]),nearest:round(minLive[i]),
      toOut:round(change),blankSpread:round(maxCard[i])});
  }
  // Require separation much larger than grain. Even two different,
  // non-black hashes would not suffice to rule out a repeated feed.
  const max=Math.max(...maxCard),min=Math.min(...minLive,...detail.map(x=>x.toOut));
  assert(max<4&&min>Math.max(4,3*max),'live/card MAE '+min+' / '+max);
  return {picks,detail,pixels:frames[0].length/3,min:round(min),max:round(max)};
}

const sum=a=>a.reduce((v,k)=>v+k,0);
function correlation(left,right){
  const centred=a=>{const m=sum(a)/a.length;return a.map(x=>x-m);};
  const a=centred(left),b=centred(right);
  const r=sum(a.map((x,i)=>x*b[i]))/(Math.hypot(...a)*Math.hypot(...b));
  assert(Number.isFinite(r));return r;
}

// Integrate an independent glyph over each screen pixel's projected
// source footprint. No text, rule number or expected minute is passed
// into this classifier. Use the final digit *only* to rank 0 through 9.
export function classify(im,alphabet){
  const {x,y,w,h}=rect(im.row,2),sx=w/1024,sy=h/128;
  near(sx,sy,1e-6);
  const cell=(start,end)=>Array.from({length:Math.ceil(end)-Math.floor(start)},(_,j)=>{
    const p=Math.floor(start)+j;
    return [p,Math.min(end,p+1)-Math.max(start,p)];
  });
  const ref=alphabet.map(()=>[]),green=[];
  const left=Math.floor(x+90*sx),right=Math.ceil(x+108*sx);
  const top=Math.ceil(y),bottom=Math.floor(y+30*sy);
  assert(left>=0&&right<=im.width&&top>=0&&bottom<=im.height);
  for(let j=top;j<bottom;j++)for(let i=left;i<right;i++){
    green.push(im.rgb[3*(j*im.width+i)+1]);
    const xx=cell((i-x)/sx,(i+1-x)/sx),yy=cell((j-y)/sy,(j+1-y)/sy);
    for(const [k,letters] of alphabet.entries()){
      let norm=0;
      for(const [a,dx] of xx)for(const [b,dy] of yy)norm+=dx*dy*letters[184*b+a];
      ref[k].push(norm*sx*sy);
    }
  }
  const ranked=ref.map((v,i)=>[i,correlation(green,v)]).sort((a,b)=>b[1]-a[1]);
  const [[digit,score],[next,runner]]=ranked;
  assert(score>.7&&score-runner>.02,'ambiguous minute: '+ranked.slice(0,3));
  return {digit,score:round(score),next,margin:round(score-runner),green:Buffer.from(green),
    box:[left,top,right-left,bottom-top]};
}

// The detached text and a reused WebGL source canvas can differ by
// one or two green codes at an antialiased edge even for the same
// letters. Check all 5,888 samples, not a thresholded silhouette.
// A rival must miss by at least 200 codes somewhere in its glyph.
export function inkDigit(ink,alphabet){
  const pixels=Buffer.from(ink,'base64');
  eq(pixels.toString('base64'),ink);eq(pixels.length,184*32);
  const scores=alphabet.map((ref,i)=>{
    let peak=0;
    for(let j=0;j<ref.length;j++)peak=Math.max(peak,Math.abs(pixels[j]-ref[j]));
    return {i,peak,mean:distance(pixels,ref)};
  }).sort((a,b)=>a.mean-b.mean);
  const [first,...others]=scores;
  assert(first.peak<=2&&first.mean<.1&&others.every(v=>v.peak>=200),
    'unrecognised strip: '+JSON.stringify(scores.slice(0,2)));
  return {texture:first.i,inkPeak:first.peak,inkMean:round(first.mean)};
}

function times(r,images){
  // The alphabet was made off screen in this pinned browser. Validate
  // the alphabet before touching the real texture or the WebP samples.
  eq(digest(r.alphabet),'9d2e51346d8929dfd25fc12093c9b5dac68b54bf86409ea8da65e2169a35ab3d');
  const alphabet=r.alphabet.map(s=>Buffer.from(s,'base64'));
  eq(new Set(alphabet.map(sha)).size,10);
  for(const a of alphabet)eq(a.length,184*32);
  const samples=[],glyphs=[];
  for(const step of edges){
    const im=images['tick'+step],{a}=im.row;
    const {green,...readout}=classify(im,alphabet);
    const ink=inkDigit(a.panel.ink,alphabet);
    eq(readout.digit,ink.texture,'rendered digit vs texture at '+step);
    const drawn='12:1'+readout.digit+' AM',beat=r.trace.beats[step-1];
    eq([a.word,a.words.clock,beat.clock,a.player.cam,beat.tablet,beat.out,beat.awake],
      [drawn,drawn,drawn,3,true,false,[]]);
    const due=expected(step-1);
    samples.push({step,t:beat.t,due,drawn,...ink,version:a.panel.strip[2],hash:sha(green),...readout});
    glyphs.push(green);
  }
  // A second test comparing actual pixels to actual pixels. Check that
  // equal digits really repeat, including across the disputed boundary.
  const same=[],different=[];
  for(let i=0;i<glyphs.length;i++)for(let j=0;j<i;j++)
    (samples[i].digit===samples[j].digit?same:different).push(distance(glyphs[i],glyphs[j]));
  const within=Math.max(...same),between=Math.min(...different);
  assert(between>Math.max(3,3*within),'digit separation '+within+' / '+between);
  const late=samples.filter(s=>s.drawn!==s.due);
  for(const s of late){
    eq(s.drawn,expected(s.step-2));eq(samples.find(v=>v.step===s.step+1)?.drawn,s.due);
  }
  eq(expected(2879,'dawn'),'6:00 AM');eq(expected(2879,'caught'),'5:59 AM');
  return {ok:!late.length,late:late.map(s=>s.step),within:round(within),between:round(between),
    equalPairs:same.length,differentPairs:different.length,samples};
}

function controls(r,p,data,plan,images){
  const rejected=[];
  const mustFail=(why,trial)=>{
    assert.throws(trial,{name:'AssertionError'},'did not reject '+why);
    rejected.push(why);
  };
  const meta=(why,edit,test)=>{
    const t=copy(r);edit(t);mustFail(why,()=>test(t));
  };
  const net=t=>packageCheck(t,p),walk=t=>route(t,data,plan),views=t=>feeds(t,data);
  meta('partial visit',t=>{t.complete=false;},net);
  meta('script replaced',t=>{t.script='';},net);
  meta('missing room',t=>{t.requests.splice(t.requests.findIndex(q=>q.key==='rooms/hall.glb'),1);},net);
  meta('lost sound worker failure',t=>{t.failed=[];},net);
  meta('unreported page error',t=>{t.problems.push('control');},net);
  meta('untrusted key',t=>{t.trace.keys.at(-3).trusted=false;},walk);
  meta('extra mouse movement',t=>{t.trace.keys.push(t.trace.keys[2]);},walk);
  meta('step skipped',t=>{t.trace.beats.splice(104,1);},walk);
  meta('position changed',t=>{t.trace.beats[23].pose[1]+=.001;},walk);
  meta('speed changed',t=>{t.trace.beats[41].speed=2;},walk);
  meta('outage early',t=>{t.trace.beats[117].out=true;},walk);
  meta('shutter slipped',t=>{t.frames.find(f=>f.name==='tick105').b.clock.steps++;},walk);
  meta('wrong room',t=>{t.trace.lenses[0].origin=[0,0,0];},views);
  meta('wrong direction',t=>{t.trace.lenses[0].forward[0]*=-1;},views);
  meta('wrong lens',t=>{t.trace.lenses[0].p00+=.01;},views);
  meta('draw during outage',t=>{t.trace.lenses.at(-1).step=119;},views);
  meta('no blank card',t=>{t.frames.find(f=>f.name==='down4').a.panel.visible[4]=false;},views);
  meta('different alphabet',t=>{t.alphabet.reverse();},t=>times(t,images));
  const swap=(why,dest,source,part,check)=>{
    const a=images[dest],b=images[source];eq(a.row.box,b.row.box);
    const rgb=Buffer.from(a.rgb);
    if(part===null)b.rgb.copy(rgb);
    else{
      const {x,y,w,h}=rect(a.row,part);
      for(let j=Math.ceil(y);j<Math.floor(y+h);j++){
        const k=3*(j*a.width+Math.ceil(x));
        b.rgb.copy(rgb,k,k,3*(j*a.width+Math.floor(x+w)));
      }
    }
    assert(!rgb.equals(a.rgb));
    mustFail(why,()=>check({...images,[dest]:{...a,rgb}}));
  };
  // These bypass file digests. Selection stays intact when changing a
  // picture; the clock string and the source canvas stay untouched when
  // changing a composited time. Rejection must come from actual pixels.
  swap('identical live views','cam3','cam2',1,cameraPixels);
  swap('blank live picture','cam2','down2',1,cameraPixels);
  swap('live during outage','down6','cam6',1,cameraPixels);
  swap('stuck highlight','down9','down4',4,cameraPixels);
  swap('screen minute only','tick105','tick106',null,m=>times(r,m));
  const original=images.tick105;
  const row=copy(original.row);row.a.panel.ink=r.alphabet[3];
  mustFail('texture minute only',()=>times(r,{...images,tick105:{...original,row}}));
  const altered=Buffer.from(original.row.a.panel.ink,'base64');
  altered[0]+=3;
  row.a.panel.ink=altered.toString('base64');
  mustFail('three-code texture error',()=>times(r,{...images,tick105:{...original,row}}));
  return rejected;
}

export async function audit(gameDir,dir,{test=false,prior=null}={}){
  sharp.cache(false);
  const p=inspect(gameDir),data=await world(p.site),plan=forecast(data);
  const filename=join(dir,'record.json.gz'),bytes=read(filename),r=JSON.parse(gunzipSync(bytes));
  const original=digest(r),http=packageCheck(r,p),journey=route(r,data,plan),lenses=feeds(r,data);
  const {images,files}=await decode(dir,r);
  const cameras=cameraPixels(images),clock=times(r,images);
  eq(clock.late,journey.late);
  const old=prior?locker(prior[0],prior[1],data.clockText):null;
  if(old){
    eq(old.adjacent.flat(),clock.samples.map(s=>[s.t,s.due,s.drawn]));
    eq(old.last,'6:00 AM');
  }
  const rejected=test?controls(r,p,data,plan,images):[];
  eq(digest(r),original);
  assert(read(filename).equals(bytes));
  for(const [name,id] of Object.entries(files))eq(sha(read(join(dir,name))),id);
  for(const im of Object.values(images))eq(sha(im.rgb),im.row.rgb);
  p.site.clean();
  return {game,tree,script:js,record:sha(bytes),version:r.version,query,localOnly:true,
    http,journey,lenses,cameras,clock,prior:old,rejected,files};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,visit,...args]=process.argv.slice(2);
  const option=(key,n)=>{
    const i=args.indexOf(key);
    if(i<0)return null;
    const values=args.splice(i,n+1).slice(1);eq(values.length,n);return values;
  };
  const test=!!option('--controls',0),strict=!!option('--strict',0);
  const prior=option('--locker',2),report=option('--report',1)?.[0];
  eq(args,[]);
  const result=await audit(dir,visit,{test,prior}),{journey,lenses,cameras,clock}=result;
  console.log('Evidence only',result.record,result.version,result.http);
  console.log('Trusted inputs, holds and crossings',JSON.stringify(journey));
  console.log('Actual render target',JSON.stringify(lenses));
  console.log('Live and outage pictures',JSON.stringify(cameras));
  for(const v of clock.samples)console.log('Minute',v.step,v.t,v.due,v.drawn,'texture',v.texture,
    'screen',v.digit,'correlation',v.score,'margin',v.margin);
  console.log('Glyph MAE, same maximum and different minimum',clock.within,clock.between);
  console.log('Rejected',result.rejected.length,result.rejected.join(', '));
  console.log('QA 9 local flat sample only; R450 late steps',clock.late);
  const out=JSON.stringify(result,null,2)+'\n';
  if(report)write(report,out,{flag:'wx'});
  console.log('Report SHA-256',sha(out));
  if(strict&&!clock.ok)process.exitCode=2;
}
