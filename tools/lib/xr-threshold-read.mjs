// R492: held doorway placements, tablet choices, comfort settings and
// the deliberately extended catch. Never call a pair of placements a walk.
// node tools/lib/xr-threshold-read.mjs CHECKOUT SHOTS PRIOR [--complete]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {candidate} from './xr-split-evidence.mjs';
import {load} from './xr-cover-read.mjs';
import {delta} from './xr-cover-plates.mjs';

const eq=assert.deepEqual;
const near=(a,b,tol=1e-8)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,a+' vs '+b);
const json=p=>JSON.parse(read(p)),map=json('data/map.json'),units=json('src/world/visible.json');
const rules=json('config/rules.json'),table=Buffer.from(units.table,'base64');
const codes=['D1','D6','D11'],turns=['tuning','snap-row','edge-on','comfort-rows'];
const ending=['catch','ended','dawn'],offsets=[-.5,-.1,.1,.5];
const names=codes.flatMap(c=>['before','past'].map(p=>'door-'+c+'-'+p));
export const tags=[...names,...turns,...ending];
const original=[
  'c18ad8c0df23f709a30e37676a401f2bca3c7336593eac8b8c84558cad95b0f2',
  'fb7d9da07433780a7e81bb367b0f567ffa64eb11fed65fde5e4831a7301e97c4',
  '652aca16b8e8b95f6703eb729ef9a4f5e4db7dbf0ae8d23863cdf1fdc91ad80a',
  'b99a7ab0711c830095aa63994126a75923e77c251190b7cb0a3449c4ccd623ef',
  'd7e8b72f10d0b68aca9a9758f0eb93bbaf255f9f8967ecb3534a5dc573457434',
  'c06fa8bd50b50a0b9673634c71e4caaa2325f8e2ac2026aca52ca4b1807750c8',
  '767a5d3df2425191fa37b43dd4482da09e745f1fe90be070d82867f2a4138cf0',
  '77ad8f4b8c555f1603436991b48f24deb0c3ec1f88e2f7033214ae576979331e',
  '3f6df4d15eb25ad1cf327fcaead9dac632230b2c97cd46448a872f0c224cbf50',
  '308c2e91937e3270d87daa66516c5f10605ee4a93d34d7c33ac3a4134b62b09c',
  'cd39c567ed9af40c40a10ba2d170a540d8edd11eea826c4e5cdbe7d6ad2e1652',
  '1370985fdea42a8c41dcf8749c86ab2821a012d749e8952438233c23a29802e0',
  '11a0ece279af941cb6f0947c111b5ff913a03b91348fe76233732555018e8c66'
];
eq(original.length,tags.length);
const door=code=>map.doors.find(d=>d.code===code);
const where=(d,offset)=>[d.x+(d.wall==='v'?offset:0),d.y+(d.wall==='h'?offset:0)];
function room([x,z]){
  const here=map.rooms.filter(r=>r.rects.some(([a,b,c,d])=>a<x&&x<c&&b<z&&z<d));
  eq(here.length,1);return here[0].id;
}

// 'a to b' in the test summary is the order in the map. The actual
// camera looks along increasing coordinates, not always from a to b.
export const doors=codes.map((code,i)=>{
  const d=door(code),ends=[room(where(d,-.1)),room(where(d,.1))];
  eq([...ends].sort(),[d.a,d.b].sort());
  const cam=i+3;
  return {code,ends,cam,feed:map.cams[cam-1].name};
});

// This calibration is for the fixed hand pose and square 320 px eyes
// here only. Glyphs are sparse. The selected tile has a broad near-white
// green fill. Count filled columns, then infer which of nine tiles won.
export function selected(buf,eye){
  assert(eye===0||eye===1);eq(buf.length,640*320*3);
  const cols=[],left=eye?74:100;
  for(let x=left;x<left+98;x++){
    let total=0;
    for(let y=165;y<178;y++){
      const j=3*(640*y+320*eye+x),r=buf[j],g=buf[j+1],b=buf[j+2];
      if(g>=180&&g>r+6&&g>b+6)total++;
    }
    if(total>=4)cols.push(x);
  }
  assert(cols.length>=8&&cols.length<=12,'not one lit camera tile');
  const first=cols[0],last=cols.at(-1),width=1+last-first;
  assert(width<=12&&width-cols.length<=1,'split camera tile');
  const centre=((first+last+1)/2-left)*9/98;
  const number=Math.floor(centre)+1;
  near(centre,number-.5,.22);
  return {first,last,columns:cols.length,number};
}

// Count all-black RGB triplets in the original paired PNGs. The small
// circle is just a registration control; it cannot establish that the
// whole scenes or their game versions are otherwise the same.
export function turning(now,old,i) {
  assert(i===0||i===1);eq([now.length,old.length],[614400,614400]);
  let oldBlack=0,newBlack=0,opened=0,above8=0;
  const centre=[.35,XR.edge.open].map(radius=>({radius,count:0,changed:0,peak:0}));
  for(let y=0;y<320;y++)for(let x=0;x<320;x++){
    const k=3*(640*y+x+320*i);
    const before=old[k]|old[k+1]|old[k+2],after=Math.max(now[k],now[k+1],now[k+2]);
    if(!before){oldBlack++;if(after)opened++;if(after>8)above8++;}
    if(!after)newBlack++;
    const d2=(x-159.5)**2+(y-159.5)**2;
    for(const a of centre)if(d2<(160*a.radius)**2){
      a.count++;
      const peak=Math.max(...[0,1,2].map(j=>Math.abs(now[k+j]-old[k+j])));
      if(peak)a.changed++;
      a.peak=Math.max(a.peak,peak);
    }
  }
  return {eye:i,oldBlack,newBlack,opened,above8,centre};
}

function deviations(rows) {
  eq(rows.length,2);
  return rows.map(({share,max})=>{
    const count=Math.round(share*320*320);
    near(count,share*320*320);
    assert(count>=0&&count<=320*320&&Number.isSafeInteger(max)&&max>=0&&max<=255);
    eq(count>0,max>8,'fraction counts differences strictly greater than 8');
    return {count,max};
  });
}
export function positions(r){
  const {spots,doors:listed}=r.doorways;
  eq(listed,codes.map(c=>{const d=door(c);return c+' ('+d.a+' to '+d.b+')';}));
  eq([spots.length,table.length,units.cell],[12,units.nx*units.nz*4,.5]);
  const comparisons=[];
  for(const [i,s] of spots.entries()){
    const {code,ends,cam}=doors[Math.floor(i/4)],off=offsets[i%4];
    eq([s.door,s.off,s.put,s.cam+1,s.tablet],[code,off,true,cam,true]);
    assert(Number.isSafeInteger(s.leftOut)&&s.leftOut>0);
    const point=where(door(code),off);
    eq(room(point),ends[off<0?0:1]);
    eq(s.cell.length,2);
    for(const [k,x] of s.cell.entries()){
      assert(Number.isSafeInteger(x)&&x>=0&&x<(k?units.nz:units.nx));
      // A camera exactly at the cell edge can round to either neighbour.
      const lo=Math.floor((point[k]-1e-6)/units.cell),hi=Math.floor((point[k]+1e-6)/units.cell);
      assert(x===lo||x===hi,'wrong visibility cell');
    }
    const bits=table.readUInt32LE(4*(units.nx*s.cell[1]+s.cell[0]));
    for(const id of ends){
      const n=units.units.indexOf('room:'+id);
      assert(n>=0&&n<32&&(bits>>>n&1),'visibility table excluded '+id);
    }
    const all=deviations(s.all),again=deviations(s.again);
    comparisons.push({code,off,cell:s.cell,omitted:s.leftOut,all,again});
  }
  const omit=comparisons.map(a=>a.omitted);
  const eye=(name,i)=>comparisons.map(a=>a[name][i]);
  const stats=q=>({over8:q.reduce((a,b)=>a+b.count,0),peak:Math.max(...q.map(a=>a.max))});
  return {doors,positions:comparisons.length,omitted:[Math.min(...omit),Math.max(...omit)],
    all:[0,1].map(i=>stats(eye('all',i))),again:[0,1].map(i=>stats(eye('again',i))),
    excess:Math.max(...comparisons.flatMap(a=>a.all.map((v,i)=>v.count-a.again[i].count))),
    allowance:Math.floor(.0005*320*320),comparisons};
}
export function settings(r){
  const {tuning:t,comfort:c,buzz:b}=r,states=[b.a0,b.a1,b.a2,b.a3,b.a4,b.a5];
  eq([XR.turn.mode,XR.edge.on,t.labels.length,t.rows],['smooth',false,45,45]);
  eq(t.labels.slice(6,11),['Snap turn (the right stick turns in steps of 30 degrees)','Snap step, degrees',
    'Smooth turn, degrees a second','Darkened edge while a stick moves the view','Buzz in the left hand when it reaches a thing']);
  near(c.snap,XR.turn.snap+XR.settings.snap.step);
  near(c.smooth,XR.turn.smooth+XR.settings.smooth.step);near(c.edge,1);
  eq([b.room,b.has,b.off,b.on],['dock',true,false,true]);
  eq(states.map(a=>a.near),[null,'switch','switch',null,'switch','switch']);
  const asks=states.map(a=>a.asked-states[0].asked);
  eq(asks,[0,1,1,1,2,2]);
  for(const [i,a] of states.entries()){
    assert(Number.isSafeInteger(a.step)&&a.step>(states[i-1]?.step??0));
    assert(Number.isSafeInteger(a.asked)&&a.asked>=0);
    eq([a.given,a.none,a.refused,a.can],[a.asked,0,0,1]);
  }
  for(const [i,s] of [b.r0,b.r1,b.r2].entries())eq([s.kind,s.label,s.value],['check',t.labels[10],i!==1]);
  return {snap:[XR.turn.snap,c.snap],smooth:[XR.turn.smooth,c.smooth],edge:c.edge,buzz:asks};
}
export function finish(r) {
  const s=r.statue,c=r.catch;
  eq([s.room,s.roomLit,s.flashlight,s.torchOn,s.phases,s.on.length],['sculpture',false,true,true,['night'],3]);
  const [q]=s.on;
  for(const a of [...s.on,s.from]){
    eq([a.lit,a.mode,a.phase],[true,'chase','night']);near(a.x,q.x);near(a.z,q.z);
    near(Math.hypot(a.x-s.stood.x,a.z-s.stood.z),a.far);
  }
  eq(s.turned.map(a=>[a.by,a.lit,a.moved,a.phase]),[60,90,120].map(by=>[by,true,0,'night']));
  const {from:a,offLast:b,stoodAt:t,last:u}=s;
  assert(a.step<b.step&&b.step<t.step&&t.step<u.step);
  eq([b.lit,t.lit,u.lit],[false,true,true]);
  for(const f of [b,t,u]){
    near(Math.hypot(f.x-s.stood.x,f.z-s.stood.z),f.far);near(f.head,a.head);
  }
  near(s.came,a.far-b.far);assert(s.came>0);
  near(t.x,u.x);near(t.z,u.z);eq(s.stoodFor,u.step-t.step);
  eq([c.by,c.faces.length],['statue',3]);
  for(const [i,p] of c.faces.entries()){
    assert(Number.isSafeInteger(p.steps)&&p.steps>(c.faces[i-1]?.steps??0));
    assert(Number.isFinite(p.off)&&p.off>=0&&p.off<12&&p.dark===0);
    near(p.far,rules.stage.catch.reach,.12);
    assert(Number.isFinite(p.headYaw)&&Number.isFinite(p.headPitch));
  }
  const line=key=>{const v=r.checks.filter(x=>x.check.startsWith(key));eq(v.length,1);return v[0].measured;};
  const black=line('after the catch:'),dawn=line('a night to 6 AM:');
  assert(black.startsWith('black: darkness 1, mean level 0 of 255'));
  assert(dawn.startsWith('a night of 12 s for the check'));
  return {ready:a.far,near:b.far,closed:s.came,still:u.step-t.step,who:c.by,
    extended:c.faces.map(p=>[p.steps,p.far,p.off]),black,dawn};
}
export function audit(r,folder){
  eq([r.part.part,r.window.width,r.window.height,r.seed],[1,640,320,1]);
  const pictures=r.pictures.filter(a=>tags.includes(a.tag));
  eq(pictures.map(p=>p.tag),tags);
  for(const [j,p] of pictures.entries()){
    eq(p.file,folder+'/eye-'+p.tag+'.png');
    eq(p.phase,['caught','title','dawn'][j-10]??'night');
    const last=pictures[j-1]?.step??0;
    assert(Number.isSafeInteger(p.step)&&p.step>0);
    if(j<6&&j%2)eq(p.step,last,'same held step, not two walking frames');else assert(p.step>last);
    if(p.tag==='catch')assert(Number.isSafeInteger(p.catchStep)&&p.catchStep>0);else eq(p.catchStep,null);
  }
  const doorways=positions(r),controls=settings(r),ending=finish(r);
  return {steps:pictures.map(p=>p.step),doorways,controls,ending};
}

export async function inspect(root,folder,previous,complete=false) {
  assert(/^out\/work\/[A-Za-z0-9-]+$/.test(folder));
  const trial=candidate(root),frames={},rgb={};
  const roster=complete?tags:tags.slice(0,10);
  for(const [i,tag] of roster.entries()){
    const file='eye-'+tag+'.png',path=folder+'/'+file,old=await load(join(previous,file));
    eq(old.file,original[i]);
    const {rgb:current,...im}=await load(join(root,path));
    frames[tag]={tag,path,...im,prior:old.file,eyes:[0,1].map(k=>delta(current,old.rgb,k))};
    if(tag==='edge-on')frames[tag].turn=[0,1].map(k=>turning(current,old.rgb,k));
    if(i<6){
      const tiles=frames[tag].tiles=[0,1].map(k=>selected(current,k));
      eq(tiles.map(t=>t.number),[0,1].map(()=>doors[Math.floor(i/2)].cam));
    }
    rgb[tag]=current;
    if(tag==='edge-on')rgb['older-edge-on']=old.rgb;
  }
  eq(new Set(Object.values(frames).map(v=>v.decoded)).size,roster.length);
  const summary={identity:trial.identity,scope:'closed pictures only',doors,frames};
  if(complete){
    const {result,runs:[report],pictures}=trial.reports(1);
    for(const f of Object.values(frames))eq(pictures.find(p=>p.path===f.path)?.sha256,f.file);
    summary.scope='part 1 only';summary.report=result.readings[0].sha256;
    summary.visit=audit(report,folder);
  }
  return {summary,rgb};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,dir,prior,flag,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(!flag||flag==='--complete');
  const {summary:s}=await inspect(game,dir,prior,!!flag);
  for(const d of s.doors)console.log(d.code,d.ends.join(' to '),'tablet:',d.cam,d.feed);
  for(const f of Object.values(s.frames))console.log(f.tag,f.eyes.map(e=>[e.changed,e.max]),f.tiles?.map(a=>a.number)??'');
  if(s.visit){
    const {doorways:d,controls:c,ending:e}=s.visit;
    console.log('Held',d.positions,'omitted range',d.omitted,'all',d.all,'repeat',d.again);
    console.log('Controls',c,'extended Statue pose',e.who,'closing distance',e.closed);
  }
  console.log(JSON.stringify(s));
}
