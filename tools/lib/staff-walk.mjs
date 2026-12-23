// R618. Walk to the Staff room on a fresh title start. This is a stick
// tape, NOT a list of player coordinates or a saved state. Compare the
// exact same throw on the installed and isolated packages, in both hands.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,existsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {sha,hash,hz} from './listener-walk.mjs';
import {home} from './xr-door-route.mjs';
import {XR} from '../../src/xr/numbers.js';
import {mix,begin,end} from './throw-line.mjs';
import {hook as office} from './rim-live.mjs';
import {record,card} from './locker-gap-live.mjs';
import {meter} from './cover-sample.mjs';
import {launch} from './harness.mjs';
import {driver,space} from './van-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {build as installed,manifest} from './trolley-right-live.mjs';
import {compile} from './staff-build.mjs';

const eq=assert.deepStrictEqual,root=resolve('out/work');
const turn=XR.turn.smooth/hz,rad=Math.PI/180;
const settings=JSON.parse(read('config/rules.json'));
const tape=[
  'WE1 SE1 WS1 SS1 RE82 B WE1 RN78 RE1 B WE1 RN4 B WN1 RE1 B WE1 RN3 RE1 B',
  'WE1 RN28 B WN1 RW1 B WW1 RN3 RW3 RN1 B WN1 RW34 B WW1 RN150 RE1 B',
  'WE1 RN3 RE3 RN1 B WN1 RE57 RN96 RE1 B WE1 RN3 RE3 RN1 B WN1 RE225 RN40',
  'B WN1 RW1 B WW1 RN3 RW3 RN50 B SN4'
].join(' ');
// The N10 model is read through the same actual instanced-mesh and
// skinning path as the N31 observer. Keep a second independent list
// of the other ceramic props including the two N31 instances.
eq(office.split('N31').length,4);
export const hook=office.replaceAll('N31','N10');
export const pictures=['ready','take','held','release','early','blocked','floor'];
export function plan(hand,name){
  assert(['left','right'].includes(hand)&&/^[a-z][a-z0-9-]+$/.test(name));
  const torch=hand==='left'?'right':'left',seed=425;
  eq([hz,turn,settings.hand.eye],[60,1.5,1.62]);
  const rows=[];let step=0,pose=home[hand],pitch=0,grip=false;
  const push=(label,n=1,opts={})=>{
    const {axes=[0,0],pace='still',click=false,steer=0}=opts;
    assert(Math.hypot(...axes)<=1&&Math.abs(steer)<=1&&Number.isInteger(n)&&n>0);
    step+=n;rows.push({label,n,step,click,axes,grip,pose,pitch,pace,steer});
  };
  push('start');push('turn',62,{steer:91.90915243299641/(62*turn)});
  let running=false;
  for(const key of tape.split(' ')){
    if(key==='B'){push('brake');running=false;continue;}
    const [,k,d,n]=key.match(/^([WSR])([EWNS])(\d+)$/);
    const pace={W:'walk',S:'sneak',R:'run'}[k];
    const direction={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[d];
    const axes=direction.map(x=>x*(k==='S'?.45:1));
    push('walk',+n,{pace,axes,click:!running&&k==='R'});running=k==='R';
  }
  push('stop',2);eq(step,985);
  const yaw=-Math.atan2(.65,1.25)/rad;
  push('turn',19,{steer:-yaw/(turn*19)});
  const aim=-25.433340480666764*rad,tilt=-10.313240518602326*rad;
  const reach=[0,1.05,-.84];
  pitch=aim;pose=reach;push('ready',3);eq(step,1007);
  grip=true;push('take');
  for(let k=1;k<=6;k++){
    pitch=aim+(tilt-aim)*k/6;pose=mix(reach,begin,k/6);push('lift');
  }
  push('turn',94,{steer:-140/(turn*94)});push('aim',15);
  for(let i=0;i<4;i++){pose=mix(begin,end,i/4);push(i===3?'held':'back');}
  grip=false;pose=end;push('release');eq(step,1128);
  const angle=Math.atan2(.1-settings.hand.eye,.62+19*.1);
  for(let i=1;i<=38;i++){
    pose=mix(end,home[hand],Math.min(1,i/12));pitch=tilt+(angle-tilt)*i/38;
    push(({4:'early',18:'edge',19:'blocked',37:'before',38:'floor'})[i]??'moving');
  }
  push('settled',35);eq([step,rows.length],[1201,124]);
  eq(rows.filter(q=>pictures.includes(q.label)).map(q=>q.step),[1007,1008,1127,1128,1132,1147,1166]);
  return {eye:640,name,seed,hand,rows,photos:pictures,home,height:settings.hand.eye,
    suite:'staff',query:{mode:'live',tier:'quest',seed,xrlight:torch,sound:0}};
}
// This function runs in the loaded, unmodified page. The marker on a
// drawing command skips ONLY an unsaved default-framebuffer colour pass.
// All controller polls, night steps, offer and physics decisions are live.
async function play({hand,query,rows,photos,home,height,seed},draw){
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const C=H.controllers[hand],T=H.controllers[query.xrlight],i=9;
  const must=(v,k)=>{if(!v)throw Error('Staff '+k);};
  const vec=p=>[p.x,p.y,p.z],dist=(p,q)=>Math.hypot(...p.map((x,k)=>x-q[k]));
  const first=G.night(),events=[],ticks=[],log=[],shots=[],feed=[];
  must(first.seed===seed&&!first.brain&&first.player.room==='office'&&!first.faults.length&&
       X.state().game.steps===0,'not at start');
  let session;
  G.onSounds((sounds,changes,s)=>{
    must(!session||session===s,'new session');session=s;
    const body=s.body.state,m=s.body.makers[i],t=s.night.t,step=body.steps+1;
    ticks.push(structuredClone({step,t,x:body.x,z:body.z,holding:body.holding,air:m.air,broken:m.broken,
      point:[m.x,m.y,m.z],take:m.take,changes,sounds}));
    for(const q of sounds.filter(q=>q.thing||q.what==='lure')){
      events.push(structuredClone({step,t,object:q,rule:changes.find(c=>c.type==='thrown'),
        loud:s.night.sounds.find(k=>k.what==='thrown')}));
    }
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const key of ['left','right']){
    const c=H.controllers[key];c.quaternion.set(0,0,0,1);c.position.set(...home[key]);
  }
  async function advance(count,save=false){
    let s;
    do{
      const n=Math.min(count,60),take=save&&n===count;
      draw.begin(!take&&count!==0);X.hold(true,n||1);
      const [next,f,p]=await Promise.all([X.after(n),take&&X.picture('image/png'),take&&X.probe()]);
      s=next;feed.push([n,s.game.steps,s.counts.pictures,draw.read()]);count-=n;
      if(take){
        for(const u of [f.state,p.state])must(u.counts.pictures===s.counts.pictures&&u.views===2&&
          u.game.steps===s.game.steps&&u.game.holding===s.game.holding,'changed picture');
        must(p.unlike>0,'flat eyes');
        shots.push({label:save,step:s.game.steps,frames:[{url:f.url,frame:s.counts.pictures,gl:p.eyes,mask:false}],unlike:p.unlike});
      }
    }while(count>0);
    return s;
  }
  X.hold(true,1);must(await X.enter(),'XR refused');
  let s=await advance(0);
  // inRig.left is the working hand, including when the controllers swap.
  const offset=s.hands.inRig.left.map((v,j)=>v-vec(C.position)[j]);
  must(Math.hypot(...offset)<.2,'uncalibrated grip '+JSON.stringify(offset));
  const start={source:s.source,light:s.settings.light,eyes:s.views,game:s.game,head:s.head};
  must(s.presenting&&s.views===2&&s.wish.hands===2&&s.game.steps===0&&start.light===query.xrlight,'start');
  function light(depth,up){
    const [x,y,z]=home[query.xrlight],a=Math.atan2(x,depth+z)/2;
    const b=Math.atan2(up-y,Math.hypot(x,depth+z))/2;
    T.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  const copies=()=>window.__play.copies.list().filter(q=>
    ['shatter','shatter_broken','mugs','mugs_broken'].includes(q.kind)&&!/^N10(\/|$)/.test(q.code))
    .map(({kind,code,at,turn,shown})=>({kind,code,at,turn,shown})).sort((a,b)=>a.code.localeCompare(b.code));
  let released=false;
  for(const cmd of rows){
    const {label,axes,steer,click,grip,pitch,pose,n,step}=cmd,photo=photos.includes(label);
    H.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
    C.position.set(...pose.map((v,j)=>v-offset[j]));
    if(label==='ready')light(1.16,G.things().makers[i].on+.13);
    if(label==='lift'||label==='aim')light(1.3,1.05);
    if(label==='release')released=true;
    if(released)light(2.22,label==='floor'||label==='settled'?.07:.62);
    H.controllers.left.updateAxes('thumbstick',...axes);
    H.controllers.left.setButtonValueImmediate('thumbstick',Number(click));
    H.controllers.right.updateAxes('thumbstick',steer,0);
    C.setButtonValueImmediate('squeeze',Number(grip));
    s=await advance(n,photo&&label);
    const g=s.game,R=G.night(),t=G.things(),o=t.makers[i];
    must(s.presenting&&s.views===2&&s.wish.hands===2&&s.phase==='night'&&g.phase==='free'&&
      !s.wish.use&&!s.intent.use&&!g.tablet&&!R.over&&g.steps===s.asked&&o.code==='N10','interrupted '+step);
    must(g.steps===step&&g.pace===cmd.pace&&dist(s.hands.inRig.left,pose)<.0001,'pose '+JSON.stringify([label,step,g,s.hands.inRig,pose]));
    const row={label,step,t:R.t,room:R.player.room,x:g.x,z:g.z,yaw:g.yaw,pitch:g.pitch,pace:g.pace,
      head:s.head,rig:s.rig,views:s.views,source:s.source,torch:g.torch,frame:s.counts.pictures,draws:feed.at(-1)[3],
      inRig:s.hands.inRig.left,hand:s.intent.hand,held:s.intent.held,pad:window.__pads(C,hand),pos:vec(C.position),
      beam:s.intent.beam,curl:s.wish.grab,grab:s.intent.grab,want:s.intent.want??null,
      thrown:s.intent.throw?s.thrown:null,prompt:g.prompt,holding:g.holding,carrier:t.hand,tall:o.tall,as:o.as,
      drawn:o.drawn,air:o.air,pieces:o.pieces,point:[o.x,o.drawn==='standing'?o.on:o.y,o.z],
      offer:s.hands.canTake,other:photo||step===1201?copies():null};
    log.push(structuredClone(row));
    if(photo)console.info('Cover N10',label,step,g.holding,o.drawn,o.air,row.pad.visual.whole.kind);
  }
  return {query,visits:[{id:hand,log}],shots,feed,first,start,offset,ticks,events,stop:null,final:G.night()};
}
export const code='async config=>('+play.toString()+')(config,('+meter.toString()+')())';
export function load(dir,hand,name,b){
  const cfg=plan(hand,name);
  eq(dirname(resolve(dir)),root);eq(realpathSync(dir),resolve(dir));
  const bytes=read(join(dir,'visit.json.gz')),v=JSON.parse(gunzipSync(bytes,{maxOutputLength:32e6}));
  eq([v.config,v.summary,v.script,v.card,v.iwer,v.version,v.program,v.hook],
     [cfg,b.summary,b.summary.js,card,driver,'159.0.8154.6',sha(code),sha(hook)]);
  eq([v.errors,v.failed,v.blocked,v.stop,v.visits.map(q=>q.id)],[[],[],[],null,[hand]]);
  eq(v.query,cfg.query);eq(v.shots.map(s=>s.label),pictures);
  const counts=network(v,b);
  console.log('Staff receipt',name,hand,sha(bytes),JSON.stringify(counts),'steps',v.visits[0].log.at(-1).step,'events',JSON.stringify(v.events));
  return {visit:sha(bytes),v,dir};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [op,base,hand,dir,trial,game,...more]=process.argv.slice(2);
  eq(more,[]);assert(['plan','record','read'].includes(op)&&['old','new'].includes(base));
  const name=op==='plan'?base+'-'+hand:dir.split('/').at(-1),cfg=plan(hand,name);
  console.log('Controller tape',hash(cfg.rows),'observer',sha(hook),'page',sha(code));
  if(op==='plan'){eq(dir,undefined);process.exit(0);}
  if(base==='new')assert(trial&&game);else eq([trial,game],[undefined,undefined]);
  const b=base==='old'?await installed():await compile(trial,game);
  eq(b.summary.manifest===manifest,base==='old');
  eq(dirname(resolve(dir)),root);
  if(op==='record'){
    assert(!existsSync(dir));eq(realpathSync(dirname(dir)),root);
    assert(/; [0-9]+xrStaff[A-Za-z0-9]+ /.test(read(join(root,'slot.lock/who.txt'),'utf8')));
    space(16*1024*1024);const browser=await launch();
    try{await record(cfg,code,hook,dirname(dir),browser,b);}
    finally{await browser.close();}
  }
  load(dir,hand,name,b);b.site.clean();process.exit(0);
}
