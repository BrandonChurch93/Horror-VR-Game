// node tools/lib/patrol-read.mjs CHECKOUT WALK.json VISIT [--controls] [--report NEW.json]
// Verify the recorded live route separately from the actor-isolated sweep.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspect,worker,missing,entry,sight} from './static-night-package.mjs';
import {game,tree,js,sha,digest,atBody,size,small} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {crossing,room} from './first-repair-plan.mjs';
import {predict,query,stops,limits} from './patrol-trip.mjs';
import {survey} from './patrol-map.mjs';

const [dir,report,visit,...flags]=process.argv.slice(2),at=flags.indexOf('--report');
const controls=flags.includes('--controls'),eq=assert.deepEqual,copy=x=>JSON.parse(JSON.stringify(x));
eq(flags.length,+controls+(at>=0?2:0));
if(at>=0)assert(flags[at+1]&&!flags[at+1].startsWith('--'));
const bytes=read(report),walk=JSON.parse(bytes),tape=read(join(visit,'record.json.gz'));
const recorded=JSON.parse(gunzipSync(tape)),pkg=inspect(dir),data=await world(pkg.site);
const grid=survey(pkg.site,data),predicted=predict(data);
limits(predicted);
const {map,rules}=data;
function near(a,b,label){
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8,label+': '+a+' vs '+b);
}
function flat(a,b,where){
  eq(a.length,b.length,where);
  for(let i=0;i<a.length;i++)if(typeof b[i]==='number')near(a[i],b[i],where);else eq(a[i],b[i],where);
}
const count=list=>list.reduce((s,x)=>s+x,0);
function sweep(w){
  eq([w.game,w.tree,w.js,w.manifest,w.survey],[game,tree,js,pkg.summary.manifest,grid.summary]);
  const {all,reachable,edges,sides,pockets,meshes}=w.survey;
  const {legs,doors,ticks,steps,presses,back,side,mask,rest,paces,metres}=w.result;
  eq([all,reachable,mask.n,edges,sides,pockets.map(g=>g.length),count(meshes.map(f=>f.triangles))],
    [164166,164156,164156,642582,14042,[2,1,7],620]);
  eq([back+side,presses,steps,w.result.deskProjections,w.result.measuredProjections],
    [sides,18*sides,rest+presses+count(Object.values(paces)),2*legs.length,steps*2]);
  eq(Object.keys(doors),map.doors.map(d=>d.code));
  for(const [a,b] of Object.values(doors))assert(a>0&&a===b,'unreturned crossing');
  for(const [i,l] of legs.entries()){
    eq([l.initial,l.seed,l.rules,l.steps%15],[i?legs[i-1].cursor:0,i+1,Math.ceil(l.steps/15),1]);
    assert(l.steps<rules.night*60&&l.cursor>l.initial&&l.metres>=(l.cursor-l.initial)*.1-1e-6);
  }
  eq([legs.at(-1).cursor,count(legs.map(l=>l.steps)),count(legs.map(l=>l.rules))],[edges,steps,ticks]);
  assert(Math.abs(count(legs.map(l=>l.metres))-metres)<legs.length*5.1e-6);
  // Pinned to the two byte-identical passes of this specific accepted build.
  eq(digest(w),'b93713f5351109ee17d2b06aead40cbd22e8585f0fc7fbe03a602c15c6c3241d');
  return {inputs:sha(bytes),trace:w.result.trace,legs:legs.length,steps,ticks,metres,
    crossings:count(Object.values(doors).flat()),reachable,edges,sides,back,side,presses};
}
const sort=a=>a.slice().sort();
function checkLoad(r){
  eq([r.complete,r.game,r.query,r.script,r.info,r.fresh,r.manifest],
    [true,game,query,js,{...query,commit:game.slice(0,7)},{cookies:[],origins:[]},pkg.summary.manifest]);
  eq([r.problems,r.console,r.blocked,r.trace.loss,r.trace.phases],[[],[],[],0,['title','night']]);
  assert(r.elapsed>0&&Number.isSafeInteger(r.started)&&typeof r.version==='string'&&r.version.length);
  eq(r.workers,['/'+worker]);eq(r.failed,[['/'+missing,'net::ERR_ABORTED']]);
  const keys=r.requests.map(q=>q.key);
  eq(keys[0],'index.html');eq(keys.filter(k=>k===entry).length,1);
  eq(r.requests.filter(q=>q.status!==200).map(q=>q.key),[missing]);
  for(const {id,sha:hash} of grid.summary.meshes){
    eq(r.requests.filter(q=>q.key==='rooms/'+id+'.glb').map(q=>q.hash),[hash]);
  }
  const server=[];
  for(const q of r.requests){
    const url=q.key==='index.html'?'/?'+new URLSearchParams(query):'/'+q.key;
    const f=q.key===missing?{type:'text/plain',b:Buffer.alloc(0)}:pkg.files.get(q.key);
    assert(f);
    eq([q.url,q.method,q.status,q.n,q.hash,q.type,q.rejected],
      [url,'GET',q.key===missing?404:200,f.b.length,sha(f.b),f.type,null],q.key);
    server.push([url,q.status]);
  }
  eq(sort(r.records),sort(server));
  // Both boot paths fetch the same visibility table. Hash every response,
  // including that second request; reject any other repeated resource.
  eq(keys.filter((k,i)=>keys.indexOf(k)!==i),[sight]);
  return {requests:keys.length,missing,version:r.version,manifest:r.manifest};
}
function compare(a,b,label){
  const {pose,drawn,...observed}=a,{pose:p,drawn:d,...wanted}=b;
  flat(pose,p,label);flat(drawn,d,label+' eye');eq(observed,copy(wanted),label);
  eq([pose[5],pose[7],pose[8],a.awake],['free',false,true,[]]);
  grid.check(pose[1],pose[2],pose[10]);grid.check(drawn[0],drawn[2],drawn[1]);
}
// A callback is at the END of the previous set of body steps. Held
// pictures are one step later. Include both samples so no turn cuts a
// corner in the distance total. These chords are a lower bound, not an
// assertion that the browser recorded all the intervening body steps.
function observedPath(beats,views){
  const poses=[...beats,...Object.values(views)].map(v=>v.pose).sort((a,b)=>a[0]-b[0]);
  const passages=[];let length=0;
  eq([poses[0][0],poses[0][1],poses[0][2],poses.at(-1)[0]],
    [0,map.start.x,map.start.y,stops.at(-1).body]);
  for(let i=1;i<poses.length;i++){
    const [before,x,z]=poses[i-1],[after,x2,z2]=poses[i],span=after-before;
    const metres=Math.hypot(x2-x,z2-z);
    assert(span>0&&span<=15&&metres<=span*rules.player.run/60+1e-8);
    const gate=crossing(map,[x,z],[x2,z2],rules.hand.body);
    if(gate)passages.push({before,after,...gate});
    length+=metres;
  }
  eq(passages.map(d=>d.door),['D20','D15','D15','D20']);
  for(const [i,d] of passages.entries()){
    const e=predicted.head.doors[i];
    eq([d.from,d.to],[e.from,e.to]);
    assert(d.before<e.body&&e.body<=d.after);near(d.margin,e.margin,'door margin');
  }
  assert(length>59&&length<=predicted.head.metres+1e-6&&predicted.head.metres-length<.001);
  return {samples:poses.length,metres:length,passages};
}
function journey(r){
  const {base,trace:{keys,beats}}=r;
  eq(r.plan,predicted.head);assert(Number.isSafeInteger(base)&&base>=0);
  const key=(type,value,phase,locked,steps,y=0)=>({type,value,phase,locked,steps,y,repeat:false,trusted:true});
  assert(typeof keys[1].locked==='boolean');
  eq(keys,[key('keydown','Enter','title',false,base),key('keyup','Enter','night',keys[1].locked,base),
    ...stops.flatMap(s=>s.events.map(([type,v,y])=>key(type,v,'night',true,base+s.body,y)))]);
  eq(r.frames.map(f=>f.name),stops.map(s=>s.name));eq(beats.length,stops.at(-1).rule);
  for(const [i,v] of beats.entries()){
    const {seed,brain,speed,locked,steps,...measured}=v;
    eq([seed,brain,speed,locked,steps,v.rule,v.time,v.pose[0]],
      [query.seed,false,1,true,base+15*i,i+1,i*rules.dt,15*i]);
    compare(measured,predicted.beats[i],'callback '+(i+1));
  }
  const views={};let wide=false,lastMs=-1;
  for(const [i,{a,b,name,jpg}] of r.frames.entries()){
    const {rule,photo}=stops[i],p=predicted.frames[i];
    if(i&&rule-stops[i-1].rule>=2)wide=false;
    if(photo)wide=true;
    const {width,height}=wide?size:small;
    eq([a.phase,a.seed,a.rule,a.time,a.night,a.brain,a.speed,a.locked,a.clock.steps],
      ['night',query.seed,rule,rule?(rule-1)*rules.dt:0,1,false,1,true,base+atBody(rule)],name);
    eq(a.viewport,[width,height,width,height]);
    eq([a.player.hidden,a.player.holding,a.player.fixing,a.player.tablet,a.tablet],[null,null,null,false,false]);
    assert(a.ms>=lastMs);eq([!!b,!!jpg],[photo,photo]);lastMs=(b??a).ms;
    eq(a.order,['listener','statue','lamp']);
    if(!rule){
      eq([name,photo,a.point],['start',false,null]);assert(a.clock.alpha>=0&&a.clock.alpha<1);
      flat(a.camera,[map.start.x,rules.hand.eye,map.start.y],'start camera');
      grid.check(a.camera[0],a.camera[2],a.camera[1]);
      assert(a.floors.includes(map.start.room+'_floor'));continue;
    }
    compare(a.point,p,name);eq(a.clock.alpha,0);
    flat(a.camera,p.drawn,name+' actual camera');
    const prev=beats[rule-1].pose;
    flat(a.camera,[prev[1],prev[10],prev[2]],name+' previous body');
    eq(a.player.flashlight,true);
    const [x,h,z]=a.camera,where=room(map,x,z);grid.check(x,z,h);
    assert(a.floors.includes(where+'_floor'),name+' hidden floor '+where);
    const rounded=x=>+x.toFixed(3);
    eq([a.player.x,a.player.z,a.player.eye,a.player.room,a.player.crouch,a.prompt,a.events,a.sounds],
      [rounded(p.pose[1]),rounded(p.pose[2]),rounded(p.pose[10]),p.room,p.pose[9],p.prompt,
        beats[rule-1].events,beats[rule-1].sounds],name);
    if(b){
      const held=o=>{const {clock:{pictures,...clock},ms,...other}=o;return {clock,...other};};
      eq(held(b),held(a),name+' changed at hold');assert(b.ms>=a.ms&&b.clock.pictures>=a.clock.pictures);
    }
    views[name]={rule,t:a.time,where,camera:a.camera,pose:a.point.pose,photo,pace:a.point.pose[6]};
  }
  // A normal push can drift tangentially by a fraction of a mm because
  // an integer mouse delta does not give an exactly cardinal bearing.
  // Measure the blocked axis, not a rounded player position or a pace label.
  const recoveries=[];
  for(const [obstacle,from,to,axis,expect] of [['plinth4','pedestal','clear',1,1],['horse','press','back',2,2]]){
    const a=views[from],b=views[to],face=map.furn.find(f=>f.id===obstacle);
    const coordinate=axis===1?face.x1:face.y1;
    const clearance=a.pose[axis]-coordinate;
    near(a.pose[axis],a.camera[axis===1?0:2],'axis at impact');
    assert(clearance>rules.hand.body&&clearance<.5);eq([a.pace,b.pace],['still','run']);
    const retreat=Math.hypot(b.pose[1]-a.pose[1],b.pose[2]-a.pose[2]);
    near(retreat,expect,'reverse distance');assert(b.pose[axis]-a.pose[axis]>expect-.001);
    recoveries.push({obstacle,from,to,clearance,retreat,seconds:b.t-a.t});
  }
  near(views.contact.pose[2],views.press.pose[2],'continued pressure on horse');
  eq([views.slow.pace,views.pause.pace,views.turnEast.pace,views.home.pace],['run','still','walk','still']);
  eq([views.crouched.where,views.officeDoor.where,views.home.where],['armour','sculpture','office']);
  assert(views.crouched.camera[1]<1.02&&views.home.camera[1]>1.61);
  const observed=observedPath(beats,views);
  for(const [from,to] of [['slow','pause'],['stop','home']]){
    const a=views[from],b=views[to];eq(a.pose.slice(1,3),b.pose.slice(1,3));
  }
  return {frames:r.frames.length,keys:keys.length,callbacks:beats.length,recoveries,observed,views,
    elapsed:views.home.t,deskGap:Math.hypot(views.home.camera[0]-map.start.x,views.home.camera[2]-map.start.y)};
}
async function photos(r){
  const images={};sharp.cache(false);
  for(const f of r.frames.filter(f=>f.jpg)){
    const {key,hash,n}=f.jpg;eq(key,f.name+'.jpg');assert(/^[a-f0-9]{64}$/.test(f.original));
    const raw=read(join(visit,key));eq([sha(raw),raw.length],[hash,n]);
    const pic=sharp(raw),meta=await pic.metadata();
    eq([meta.format,meta.width,meta.height,meta.channels],['jpeg',size.width,size.height,3]);
    const px=await pic.removeAlpha().raw().toBuffer();let lo=255,hi=0;
    for(const v of px){if(v<lo)lo=v;if(v>hi)hi=v;}
    assert(hi>lo);images[key]={sha:hash,raw:sha(px),range:[lo,hi]};
  }
  eq(new Set(Object.values(images).map(f=>f.raw)).size,stops.filter(s=>s.photo).length);
  eq(sort(readdirSync(visit)),sort(['record.json.gz',...Object.keys(images)]));
  return images;
}
function negative(){
  let n=0;
  function exercise(original,check,mutations){
    for(const fn of mutations){const v=copy(original);fn(v);assert.throws(()=>check(v));n++;}
  }
  exercise(walk,sweep,[w=>w.result.legs.pop(),w=>w.result.legs[3].initial++,
    w=>w.result.doors.D20[1]--,w=>w.result.back--,w=>w.survey.pockets.pop(),
    w=>w.result.deskProjections++,w=>w.result.steps--,w=>w.result.trace='no']);
  exercise(recorded,checkLoad,[r=>r.script='',r=>r.trace.loss++,r=>r.complete=false,r=>r.requests.pop(),
    r=>r.requests.find(q=>q.key==='rooms/armour.glb').hash='bogus',r=>r.blocked.push('outside')]);
  const at=(r,name)=>r.frames.find(f=>f.name===name);
  exercise(recorded,journey,[r=>r.trace.keys[4].trusted=false,r=>r.trace.keys.pop(),
    r=>r.trace.beats.splice(8,1),r=>r.trace.beats[8].pose[2]-=.1,r=>r.trace.beats[10].speed=2,
    r=>r.trace.beats[10].awake=['listener'],r=>at(r,'horse').a.camera[1]=-.1,
    r=>at(r,'crouched').a.point.pose[10]=1.62,r=>at(r,'pedestal').a.floors=[],
    r=>at(r,'arch').a.clock.alpha=.5,r=>at(r,'home').b.point.pose[1]=25,
    r=>at(r,'press').a.point.pose[2]-=.1,r=>at(r,'back').a.point.pose[2]-=.2,
    r=>at(r,'intoCourt').a.viewport[1]=360,r=>r.plan.doors.reverse(),r=>r.frames.pop(),
    r=>at(r,'start').a.camera[0]++,r=>at(r,'desk').a.order.reverse(),r=>at(r,'start').a.clock.alpha=1,
    r=>at(r,'horse').a.camera[2]=at(r,'horse').a.point.pose[2]]);
  return n;
}
const result={game,tree,js,localOnly:true,playedByHand:false,physicalHeadset:false,
  floor:grid.wholeFloor(controls),
  sweep:sweep(walk),record:sha(tape),load:checkLoad(recorded),live:journey(recorded),images:await photos(recorded),
  rejected:controls?negative():0};
pkg.site.clean();
if(at>=0)write(flags[at+1],JSON.stringify(result)+'\n',{flag:'wx'});
const {views,...totals}=result.live;
console.log(JSON.stringify({floor:result.floor,sweep:result.sweep,load:result.load,live:totals,pictures:Object.keys(result.images).length,
  rejected:result.rejected,report:digest(result)}));
