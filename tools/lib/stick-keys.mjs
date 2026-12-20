// R477. A flat keyboard control for the two compiled games. A held
// physical stick is not a keyboard repeat. Check both, not one for both.
// node tools/lib/stick-keys.mjs record GAME OUT
// node tools/lib/stick-keys.mjs write|read CONTROL TRIAL OUT REPORT
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {heldReturn,stickReturn,inspectBuild} from './comfort-release.mjs';
import {limits,near} from './stick-read.mjs';
import {replies} from './mist-check.mjs';
import {sha,digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';

const eq=assert.deepEqual,games=[heldReturn,stickReturn];
const size={width:640,height:360},query={mode:'live',tier:'desktop',seed:83,sound:0};
// One rule interval per row. Positives and negatives here mean forward
// and backward, not a sign inferred from the measured displacement.
const route=[
  ['walk','+KeyW','walk',1,false],
  ['low','+KeyC','sneak',1,true],
  ['repeat','=KeyC','sneak',1,true],
  ['lowShift','+ShiftLeft','sneak',1,true],
  ['release','-KeyC','sneak',1,true],
  ['stand','+KeyC -KeyC','run',1,false],
  ['ease','-ShiftLeft','walk',1,false],
  ['sneak','+KeyZ','sneak',1,false],
  ['reverse','-KeyW +KeyS','sneak',-1,false],
  ['back','-KeyZ','walk',-1,false],
  ['sprint','+ShiftRight','run',-1,false],
  ['hold','','run',-1,false],
  ['home','-ShiftRight','walk',-1,false],
  ['stop','-KeyS','still',0,false]
];
const photos=['release','sneak'];
const tokens=s=>s?s.split(' '):[];
const tag=release=>release===heldReturn?'control':'trial';

function watch(){
  const d=window.__court,g=window.__game;
  d.events=[];d.rules=[];
  for(const type of ['keydown','keyup'])addEventListener(type,e=>{
    d.events.push([g.clock().steps,(e.type==='keyup'?'-':e.repeat?'=':'+')+e.code,e.isTrusted]);
  },true);
  g.onSounds((_sounds,_told,session)=>{
    if(d.session&&d.session!==session)throw Error('night restarted');
    d.session=session;
    const b=session.body.state;
    d.rules.push([b.steps,b.x,b.z,b.pace,b.crouch,session.night.P.mode,session.night.t]);
  });
}
function advance({step,hz}){
  const d=window.__court,g=window.__game,r=d.renderers[0];
  d.loops[0](1000+(step+.5)*1000/hz);
  const b=d.session.body.state,c=g.clock(),n=g.night();
  if(c.steps!==step||Math.abs(c.alpha-.5)>1e-7||r.getContext().isContextLost()||
    r.xr.isPresenting||!g.mouse().locked||g.speed()!==1||n.brain||n.phase!=='night'||
    n.night!==1||n.seed!==83||b.phase!=='free')throw Error('bad draw at '+step);
  return {step:b.steps,x:b.x,z:b.z,yaw:b.yaw,eye:b.eye,low:b.crouch,pace:b.pace,
    rules:n.step,t:n.t,player:n.player,picture:c.pictures};
}
async function record(dir,out){
  local(dir,out);
  const pkg=inspectBuild(dir),release=games.find(g=>g.game===pkg.summary.game);
  assert(release);const cfg=await limits(pkg),{per,hz}=cfg;
  pkg.site.clean();
  await visit({dir,out,key:tag(release),query,size,init:observePage,async run(page,store){
    eq(await page.evaluate(title),[true,'statue',true,0]);
    await page.evaluate(watch);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.mouse().locked,null,{timeout:10000});
    const rows=[];
    for(const [id,keys] of route){
      for(const s of tokens(keys))await page.keyboard[s[0]==='-'?'up':'down'](s.slice(1));
      const step=(rows.length+1)*per;
      const sample=await page.evaluate(advance,{step,hz});rows.push({id,...sample});
      if(photos.includes(id)){
        await store(id,await page.screenshot({type:'png',timeout:60000}));
        eq(await page.evaluate(()=>window.__game.clock().steps),step);
      }
      console.log(id,step,sample.pace,sample.low,sample.x,sample.z,sample.eye);
    }
    return {cfg,rows,...await page.evaluate(()=>({events:window.__court.events,rules:window.__court.rules}))};
  }});
}

function movement(a,cfg){
  eq(a.cfg,cfg);const {x,z,yaw,hz,per,eye,crouch,speeds}=cfg;
  const expected=[[0,'+Enter',true],[0,'-Enter',true]];
  for(const [i,[,s]] of route.entries())for(const k of tokens(s))expected.push([i*per,k,true]);
  eq(a.events,expected,'trusted presses, repeat and releases');
  eq([a.rows.length,a.rules.length],[route.length,route.length]);
  let h=eye,d=0,m=0,last='still',low=false;
  const pos=()=>[x-Math.sin(yaw)*d,z-Math.cos(yaw)*d];
  for(const [i,[id,,pace,direction,down]] of route.entries()){
    const [k,rx,rz,now,c,mode,t]=a.rules[i],v=a.rows[i],p=v.player;
    eq([k,now,c,mode,t],[i*per,last,low,last,i*per/hz],id+' prior rule');
    near(rx,pos()[0],id+' rule X');near(rz,pos()[1],id+' rule Z');
    d+=direction*speeds[pace]*per/hz;m+=speeds[pace]*per/hz;
    h=(down?crouch:eye)+(h-(down?crouch:eye))*.75**per;
    eq([v.id,v.step,v.pace,v.low,v.rules,v.t,p.pace,p.crouch,p.tablet,p.hidden,p.holding],
      [id,k+per,pace,down,i+1,t,last,down,false,null,null],id);
    near(v.x,pos()[0],id+' X');near(v.z,pos()[1],id+' Z');
    near(v.yaw,yaw,id+' direction');near(v.eye,h,id+' height');
    for(const name of ['x','z','eye'])near(p[name],v[name],id+' reported '+name,.000501);
    if(i)eq(v.picture,a.rows[i-1].picture+1);
    low=down;last=pace;
  }
  eq([d,m,a.rows.at(-1).player.room],[0,6.5,'office']);
  return {steps:a.rows.at(-1).step,metres:m,events:expected.length,displays:route.length};
}

async function check(dir,out,release){
  const pkg=inspectBuild(dir),where=join(out,tag(release));
  eq(pkg.summary.game,release.game);
  const b=read(join(where,'visit.json.gz')),a=JSON.parse(gunzipSync(b,{maxOutputLength:2e6}));
  const {identity:v,requests,key,...data}=a;
  eq([v.game,v.manifest,v.files,v.served],[release.game,release.manifest,release.files,release.js]);
  eq([key,a.query,a.size,a.errors,a.bad],[tag(release),query,size,[],[]]);
  assert(v.card.includes('SwiftShader')&&v.version);
  replies(requests,{release,m:{pkg}});
  const cfg=await limits(pkg),summary=movement(a,cfg);
  const guards=[
    x=>x.events.find(e=>e[1]==='=KeyC')[1]='+KeyC',x=>x.events[2][2]=false,
    x=>x.rows[2].low=false,x=>x.rows[3].pace='run',x=>x.rows[4].eye=cfg.eye,
    x=>x.rows[5].pace='walk',x=>x.rows[8].z+=.01,x=>x.rules[9][3]='walk',
    x=>x.rows.at(-1).player.x+=.1,x=>x.rows.at(-1).step--
  ];
  for(const edit of guards){
    const q=structuredClone(a);edit(q);assert.throws(()=>movement(q,cfg),assert.AssertionError);
  }
  eq(a.photos.map(p=>p.name),photos);
  eq(readdirSync(where).sort(),['visit.json.gz',...photos.map(id=>id+'.webp')].sort());
  const frames=[];
  for(const p of a.photos){
    const bytes=read(join(where,p.name+'.webp'));
    eq([p.stored,p.length,p.size,p.crop],[sha(bytes),bytes.length,size,null]);
    const rgb=await sharp(bytes).removeAlpha().raw().toBuffer();
    eq([sha(rgb),p.full,rgb.length],[p.rgb,p.rgb,size.width*size.height*3]);
    assert(rgb.some(x=>x>0));frames.push(rgb);
  }
  assert(!frames[0].equals(frames[1]));
  const shared=requests.filter(q=>q.key!==release.asset&&q.key!=='index.html')
    .map(q=>[q.key,q.hash,q.n,q.type]).sort(([u],[v])=>u.localeCompare(v));
  pkg.site.clean();
  return {session:sha(b),frames,trace:{data,shared,card:v.card,version:v.version},
    summary:{...summary,requests:requests.length,guards:guards.length,photos:frames.length}};
}
const [op,...args]=process.argv.slice(2);
if(op==='record'){
  eq(args.length,2);await record(...args);
  process.exit(0); // openGame's pending 90-second watchdog is not another check.
}else{
  assert(['read','write'].includes(op));eq(args.length,4);local(...args);
  const [before,trial,out,dest]=args;
  const a=await check(before,out,heldReturn),b=await check(trial,out,stickReturn);
  assert.notEqual(a.session,b.session);eq(a.summary,b.summary);eq(a.trace,b.trace);
  a.frames.forEach((rgb,i)=>assert(rgb.equals(b.frames[i]),photos[i]));
  const report={games:games.map(g=>g.game),sessions:[a.session,b.session],perVisit:a.summary,
    trace:digest(a.trace),pictures:a.frames.map(sha)};
  receipt(op,dest,report,'R477 desktop SHA-256');
  console.log('SAME DESKTOP MOVEMENT',JSON.stringify(a.summary));
}
