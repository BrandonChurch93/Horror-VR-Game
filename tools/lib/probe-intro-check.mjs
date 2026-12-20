// R467. Pair the untouched timed visits with separate, blocking readbacks.
// The normal visit ends at the instructions. No performance or comfort
// claim can be made from either the IWER or the software renderer.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {stickReturn,introGame,inspectBuild} from './comfort-release.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha,digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';

const [oldGame,newGame,oldRun,newRun,oldShort,newShort,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,keys=['normal','glide','cuts','probe'];
eq(extra,[]);local(oldGame,newGame,oldRun,newRun,oldShort,newShort,out);
assert(['write','read'].includes(mode));
const device=sha(read('node_modules/iwer/build/iwer.min.js'));
const cfg=JSON.parse(read('config/measure.json')).probe,tier=JSON.parse(read('config/showcase.json')).tiers.quest;
const size={width:1280,height:640};
const words={
  still:'You see one still view after another. The screen goes black between them.',
  moving:'The view is moved through the building by itself the whole time.',
  duration:'How long it takes depends on the drawing speed. The result follows.'
};
const start='This page measures what the building costs to draw in this headset.';
const head='Keep your head still while it runs.',pull='Pull a trigger to start.';
const script=(key,old,rate)=>{
  const normal=key==='normal',glide=key==='glide',frames=normal?cfg.frames:glide?6:12;
  const hold=normal?200:glide?1:4,black=normal?12:glide?0:1,rise=normal?22:glide?0:1;
  const places=normal?Array.from({length:9},(_,k)=>200*k):glide?[]:[0,9,10];
  const secs=n=>Math.max(1,Math.round(n/rate));
  const change='The view changes place about every '+(secs(hold)===1?'second':secs(hold)+' seconds')+
    '. The picture goes black for a moment each time.';
  const duration='It takes about '+secs(frames*2)+' seconds. The result is shown at the end.';
  const texts=[start,head,glide?words.moving:old?change:words.still,old?duration:words.duration,pull];
  return {texts,hold,black,rise,places,frames,glide,seconds:secs(frames*2)};
};

function board(r,key,old){
  const s=r.start,p=s.probe,w=s.words,at=w.at.screen,timed=key==='probe';
  const {advertised,ink}=timed?r.trigger:r;
  const a=script(key,old,advertised||tier.targetFps);
  eq([s.tier,s.views,s.presenting,s.step,w.screen,w.prompt,p.on,p.phase,p.n,p.armed,p.cuts,p.dark,p.started],
    ['quest',2,true,0,'probe-start',null,true,'board',0,true,0,0,0]);
  eq([p.total,p.glide,p.hold,p.black,p.rise,p.places,p.seconds],
    [2*a.frames,a.glide,a.hold,a.black,a.rise,a.places,a.seconds]);
  eq(p.startLines,a.texts.map((text,i)=>({text,size:[0,4].includes(i)?.07:.058,gap:[.9,.7,.7,1,.7][i]})));
  eq(w.screenLines,a.texts);eq([at.fits,at.small,at.wide,at.high],[true,1,2.4,1.6]);
  assert(Math.abs(s.head.eyesApart-.063)<1e-6);
  if(!old)assert(!/\d|second|minute|about every/i.test(w.screenLines.join(' ')));
  // Check the actual wrapped glyph extents, not estimates from string length.
  let row=0,lower=0,margin=[Infinity,Infinity,Infinity,Infinity],gap=Infinity;
  for(const line of p.startLines){
    let hit='';
    do{
      const entry=ink[row++];assert(entry);
      const {text,width,height,box:[x,y,right,bottom],font}=entry;
      eq([width,height,parseInt(font)],[2048,1365,Math.round(1365*line.size)]);
      assert(x>0&&right<width&&x<right&&y>lower&&bottom<height&&y<bottom);
      margin=[x,y,width-right,height-bottom].map((v,i)=>Math.min(margin[i],v));
      if(lower)gap=Math.min(gap,y-lower);lower=bottom;
      hit+=(hit?' ':'')+text;assert(line.text.startsWith(hit)&&text.length);
    }while(hit!==line.text);
  }
  eq(row,ink.length);
  return {texts:a.texts,rows:row,scale:at.small,margin,gap,ink:digest(ink),places:p.places};
}

function guard(r){
  const b=r.board,count=b.findIndex(v=>!v.down[1]);
  assert(count>=3&&b[count-1].t-b[0].t>=1100);
  for(const [k,v] of b.entries()){
    if(k)assert(v.t>b[k-1].t);
    eq([v.phase,v.n,v.cuts,v.dark,v.down,v.armed],['board',0,0,0,[k<=count,k<count],k===b.length-1]);
  }
  eq(b.at(-1).down,[false,false]);
  return {held:count,rightUp:1,bothUp:b.length-count-1};
}

// Exercise the production selector and the nested at() directly, not a
// second implementation of the route. The normal browser visit never pulls
// the trigger. This verifies the entire schedule, not headset performance.
async function schedule(pkg,start){
  const js=pkg.site.read('src/xr/probe.js').toString(),s=start.probe;
  const a=js.indexOf('export function probePlaces('),b=js.indexOf('// o: renderer',a);
  const c=js.indexOf('  function at(n) {',b),d=js.indexOf('  function loop(',c);
  assert(a>=0&&b>a&&c>b&&d>c);
  const body=js.slice(a,b)+'\nexport function test(frames,state){\n'+
    'const plan=probePlaces(frames,state.hold,state.heavy);\n'+js.slice(c,d)+'\nreturn at;\n}';
  const {test}=await import('data:text/javascript;base64,'+Buffer.from(body).toString('base64'));
  const {XR}=await pkg.site.load('src/xr/numbers.js');
  const {black,rise,hold,glide}=XR.probe;
  eq([s.total,s.black,s.rise,s.hold,s.glide,s.heavy],[cfg.frames*2,black,rise,hold,glide,[]]);
  const at=test(cfg.frames,s),frames=[];
  let changes=0,blackFrames=0,rising=0;
  for(let k=0;k<s.total;k++){
    const {place,dark}=at(k),j=k%hold,lap=Math.floor(k/cfg.frames);
    eq(place,lap*cfg.frames+s.places[Math.floor(k%cfg.frames/hold)]);
    if(k&&frames.at(-1)[0]!==place){eq(dark,1);eq(j,0);changes++;}
    if(j<black){eq(dark,1);blackFrames++;}
    else if(j<black+rise){
      assert(dark>0&&dark<frames.at(-1)[1]);
      assert(Math.abs(dark-(rise-(j-black))/(rise+1))<1e-12);rising++;
    }else eq(dark,0);
    frames.push([place,dark]);
  }
  eq([changes,blackFrames,rising],[s.places.length*2-1,s.places.length*2*black,s.places.length*2*rise]);
  return {source:sha(body),total:s.total,changes,blackFrames,rising,sequence:digest(frames)};
}

function route(r,key,view){
  const {frames,start,last,result,after}=r,p=start.probe;
  if(key==='normal'){
    eq([last.probe.phase,last.probe.n,last.probe.dark,last.words.screen,frames,last.probe.done],
      ['board',0,0,'probe-start',[],false]);
    assert(last.probe.trail.every(t=>t[0]===-1&&t[1]===0));
    return {started:false};
  }
  const end=result.probe,g=key==='glide',n=g?6:12;
  const path=end.trail.filter(([k])=>k>=0);
  eq([end.phase,end.n,end.cuts,end.done,end.places,frames.length,path.length,result.step,result.words.screen],
    ['done',2*n,g?11:5,true,p.places,2*n,2*n,0,'probe']);
  eq(last.probe.text,end.text);eq(after,end.text);
  eq(result.words.screenLines,end.lines);
  eq(end.lines,end.text.split('\n').map(v=>v.trim().replace(/\s+/g,' ')).filter(Boolean));
  eq(/\bPLACES\b/.test(after),!g);
  for(const word of ['TARGET pace','LAP 1   MEASURED','LAP 2   MEASURED','two eyes, COUNTED'])
    assert(after.includes(word));
  const changed=[],black=[],rise=[];
  for(const [k,v] of frames.entries()){
    const [j,alpha,x,y,z,yaw]=path[k],d=g?0:[1,.5,0,0][k%4];
    eq([j,alpha,v.n,v.phase,v.down,v.dark,v.cuts,v.words],
      [k,d,k+1,k+1===2*n?'done':'walk',[!k,false],d,g?k:Math.floor(k/4),null]);
    const a=view(cfg,g?k%n:p.places[Math.floor(k%n/4)],n);
    assert(Math.hypot(x-a.pos[0]+Math.cos(a.yaw)*.0315,y-a.pos[1],z-a.pos[2]-Math.sin(a.yaw)*.0315)<.00009);
    assert(Math.abs(((yaw-a.yaw*180/Math.PI+540)%360)-180)<.0006);
    if(k&&path[k].slice(2).some((c,l)=>c!==path[k-1][l+2])){
      changed.push(k);if(!g)eq(d,1);
    }
    eq(v.eyes.map(e=>[e.eye,e.x,e.y,e.width,e.height]),[['left',0,0,640,640],['right',640,0,640,640]]);
    for(const eye of v.eyes){
      if(d===1)eq([eye.lit,eye.mean],[0,0]);
      else assert(eye.mean>0&&eye.lit>0);
    }
    if(d===1)black.push(k);
    if(d===.5)rise.push(k);
  }
  eq(changed,g?Array.from({length:11},(_,k)=>k+1):[4,8,12,16,20]);
  eq(black,g?[]:[0,...changed]);eq(rise,black.map(k=>k+1));
  for(const k of rise)for(const eye of [0,1])assert(frames[k].eyes[eye].mean<frames[k+1].eyes[eye].mean);
  return {started:true,frames:frames.length,changed,black,rise,path:digest(path),eyes:digest(frames),returned:true};
}

async function inspect(folder,pkg,pin,key,short,old,view){
  const dir=join(folder,key),bin=read(join(dir,'visit.json.gz')),r=JSON.parse(gunzipSync(bin));
  const timed=key==='probe',i=r.identity,shaVisit=sha(bin);
  const query={mode:'live',probe:1,tier:'quest',sound:0,seed:1,warm:0,xrprobetrail:1};
  if(timed||key==='cuts')Object.assign(query,{frames:12,xrprobehold:4,xrprobeblack:1,xrproberise:1});
  if(key==='glide')Object.assign(query,{frames:6,xrprobeglide:1});
  eq([r.device,r.key,r.query,r.size,r.bad,r.errors],[device,key,query,size,[],[]]);
  eq([i.game,i.served,i.manifest,i.files],[pin.game,pin.js,pin.manifest,pin.files]);
  assert(i.version&&i.card.includes('SwiftShader'));
  eq(r.requests[0].url,'/?'+new URLSearchParams(r.query));
  eq(r.requests.filter(v=>v.key===pin.asset).map(v=>v.hash),[pin.js]);
  for(const v of r.requests){
    const f=pkg.files.get(v.key);assert(f);
    eq([v.n,v.hash,v.status,v.method,v.type,v.rejected],[f.b.length,f.hash,200,'GET',f.type,null]);
  }
  const photos=timed?['flat','start','result','after']:['start'];
  eq(r.photos.map(p=>p.name),photos);
  eq(readdirSync(dir).sort(),['visit.json.gz',...photos.map(n=>n+'.webp')].sort());
  const p=r.photos.find(v=>v.name==='start'),buf=read(join(dir,'start.webp'));
  const {data:rgb,info}=await sharp(buf,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,buf.length,sha(buf),sha(rgb),p.full,p.crop],
    [1280,640,3,p.length,p.stored,p.rgb,p.rgb,null]);
  const eyes=[gl(rgb,640,0),gl(rgb,640,1)];assert(eyes[0].hash!==eyes[1].hash);
  const intro=board(r,key,old);
  const data={key,receipt:shaVisit,rgb:p.rgb,eyes,intro,requests:r.requests.length};
  if(timed){
    eq([short.receipt,short.identity,short.negative,short.stats.cuts,short.stats.afterText],
      [shaVisit,i,14,5,true]);
    const span=r.xr.stamps.at(-1)[0]-r.xr.stamps[0][0];assert(span>0);
    data.timed={span,held:short.stats.held,report:short.stats.result,callbacks:r.xr.stamps.length,
      path:digest(r.finish.probe.trail.filter(([k])=>k>=0)),budget:r.xr.facts.budget};
  }else{
    eq(eyes,r.eyes);data.guard=guard(r);data.route=route(r,key,view);
  }
  return {r,rgb,data};
}

// Expect a change in the letters of both eyes, never in the rest of the
// scene. The rectangle includes the entire long board in this fixed pose.
function compare(a,b){
  eq(a.r.start.words.at,b.r.start.words.at);eq(a.r.start.head,b.r.start.head);
  const results=[];
  for(let e=0;e<2;e++){
    let count=0;const box=[640,640,-1,-1];
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const i=3*(1280*y+e*640+x);
      if(a.rgb[i]===b.rgb[i]&&a.rgb[i+1]===b.rgb[i+1]&&a.rgb[i+2]===b.rgb[i+2])continue;
      count++;
      box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
      box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
    }
    assert(count>0&&box[0]>=140&&box[1]>=201&&box[2]<500&&box[3]<439,JSON.stringify({e,count,box}));
    results.push({eye:e?'right':'left',count,box});
  }
  return results;
}

const report={device,builds:[],changed:{},rejected:[],limit:'Software IWER only. Normal introduction, not a complete normal run.'};
const all=[];
for(const [game,folder,file,pin] of [[oldGame,oldRun,oldShort,stickReturn],[newGame,newRun,newShort,introGame]]){
  const pkg=inspectBuild(game),view=(await pkg.site.load('src/core/probe.js')).probeView;
  const bytes=read(file),short=JSON.parse(bytes),visits={};
  for(const key of keys)visits[key]=await inspect(folder,pkg,pin,key,short,pin===stickReturn,view);
  const {cuts,probe,glide,normal}=visits;
  normal.data.route.schedule=await schedule(pkg,normal.r.start);
  eq(cuts.data.intro,probe.data.intro);eq(cuts.data.rgb,probe.data.rgb);
  eq(cuts.data.route.path,probe.data.timed.path);
  for(const v of Object.values(visits))eq(v.r.identity,probe.r.identity);
  if(pin===introGame){
    eq(normal.data.intro.texts,cuts.data.intro.texts);
    eq(normal.data.intro.ink,cuts.data.intro.ink);
    eq(normal.data.rgb,cuts.data.rgb);
    assert(normal.data.rgb!==glide.data.rgb);
    const reject=(label,key,edit,check)=>{
      const z=structuredClone(visits[key].r);edit(z);
      assert.throws(()=>check(z),assert.AssertionError,label);report.rejected.push(label);
    };
    const txt=z=>board(z,'normal',false),walk=z=>route(z,'cuts',view);
    reject('fixed time','normal',z=>z.start.probe.startLines[3].text='One second.',txt);
    reject('moving warning on fixed','normal',z=>z.start.probe.startLines[2].text=words.moving,txt);
    reject('fixed warning on glide','glide',z=>z.start.probe.startLines[2].text=words.still,z=>board(z,'glide',false));
    reject('missing pull','normal',z=>z.ink.pop(),txt);
    reject('off canvas','normal',z=>z.ink[0].box[0]=-1,txt);
    reject('row collision','normal',z=>z.ink[2].box[1]=1,txt);
    reject('smaller type','normal',z=>z.start.words.at.screen.small=.9,txt);
    reject('only one trigger up','normal',z=>z.board.find(v=>!v.down[1]).armed=true,guard);
    reject('early start','normal',z=>z.board[0].n=1,guard);
    reject('no fresh pull','cuts',z=>z.frames[0].down[0]=false,walk);
    reject('missing frame','cuts',z=>z.frames.pop(),walk);
    reject('view slipped','cuts',z=>z.result.probe.trail.find(t=>t[0]===5)[2]+=.1,walk);
    for(const e of [0,1])reject('visible at cut '+e,'cuts',z=>z.frames[4].eyes[e].mean=1,walk);
    reject('no fade up','cuts',z=>z.frames[5].dark=0,walk);
    reject('lost result','cuts',z=>z.after='',walk);
    reject('black during glide','glide',z=>z.frames[2].dark=1,z=>route(z,'glide',view));
  }
  pkg.site.clean();all.push(visits);
  report.builds.push({pin,short:sha(bytes),visits:keys.map(k=>visits[k].data)});
}
for(const key of keys){
  const [a,b]=all.map(group=>group[key]);report.changed[key]=compare(a,b);
  eq(a.r.identity.card,b.r.identity.card);eq(a.r.identity.version,b.r.identity.version);
  eq(a.data.route,b.data.route);
  if(key==='probe')eq(a.data.timed.budget,b.data.timed.budget);
}
receipt(mode,out,report,'R467 two-eye instructions');
console.log('BOARD CHECK',JSON.stringify({changed:report.changed,negative:report.rejected.length,
  visited:report.builds.map(b=>b.visits.map(v=>[v.key,v.intro.rows,v.requests,v.timed?.span??null]))}));
