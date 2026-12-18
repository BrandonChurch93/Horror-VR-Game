// R402b/R410. Run from the lead checkout with the path of an exact local
// checkout: node tools/lib/valve-turn-check.mjs ROOT control|paired [TAG [motion]].
// For additional interruptions use paired --follow or paired --mixed.
// With TAG, replay the fixed grips or, with motion, the free hand's two
// half turns from valve-before-check.mjs. Reproduce the old traces first.
// No renderer. The game's own GLB loader, prop body, part pose, input to
// makeFix, clock, rules and session; scripted hand centres and grip edges.
// Logical "left" = free hand. Test physical assignments separately in IWER.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import * as T from 'three';

const [dir,mode,which,action,...rest]=process.argv.slice(2),motion=action==='motion';
const more=['--follow','--mixed'].includes(which)?which:null,tag=more?null:which;
assert(dir&&['control','paired'].includes(mode)&&!rest.length&&(!tag||/^[a-zA-Z0-9-]+$/.test(tag)));
assert(action===undefined||tag&&motion);
if(more)assert(mode==='paired');
const here=resolve(dir),old=mode==='control',eq=assert.deepEqual;
const git=(...a)=>execFileSync('git',['-C',here,...a],{encoding:'utf8'}).trim();
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','data','public','config'),'');
const file=f=>resolve(here,f),read=f=>readFileSync(file(f)),json=f=>JSON.parse(read(f));
const sha=b=>createHash('sha256').update(b).digest('hex');
const load=f=>import(pathToFileURL(file(f)).href);
register('data:text/javascript,'+encodeURIComponent(
  'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const {makeBody}=await load('src/game/body.js'),{openSession}=await load('src/game/session.js');
const {loadWorld}=await load('tools/lib/world-node.mjs'),{createSim}=await load('src/sim/night.js');
const {WORDS,blankIntent}=await load('src/game/input.js'),{buildThings}=await load('src/game/things.js');
const {makeFix}=await load('src/xr/fix.js'),{XR}=await load('src/xr/numbers.js');
const {loadProps,propBody}=await load('src/world/props.js'),{ownThings}=await load('src/game/own.js');
const {BODY_HZ:hz,BODY_DT:dt,BODY_PER_RULE:perRule,RULES_DT:count}=await load('src/core/time.js');
const map=json('data/map.json'),rules=json('config/rules.json'),rooms=json('data/rooms.json');
const {valve_wheel:asset}=json('data/props.json'),free=new Uint8Array(read('data/free.u8'));
const world=loadWorld(file('data'),{losTable:false,keep:1500}),sim=createSim(world),nav=world.nav;
const code='J4',name='valve_wheel@J4',job=map.jobs.find(o=>o.code===code);
const {secs,loud}=job,{behind,rim,jobs}=XR.fix,turn=jobs.J4.turn;
eq([secs,loud,turn,behind,count*hz],[6,true,120,8,perRule]);eq(!!asset,!old);
if(!old){
  const {move}=rooms.storage.own_things.find(o=>o.code===code);
  eq(move,[{axis:'z',body:'valve_wheel',from:turn,to:0,kind:'turn',grip:[-.146,0,0]}]);
}
const maxStill=Math.ceil(behind/turn*secs/count)*count;
// Only the schedule changes. The job and the two clocks do not.
rules.wakes=rules.wakes.map(()=>rules.night+1);
rules.jobs.times=nav.jobs.map((_,i)=>2+i);rules.jobs.jitter=0;
const round=n=>+n.toFixed(7);
const failures=[],all=[];
console.log('Valve step fixture',JSON.stringify({mode,rev,tree,hz,perRule,secs,count,turn,rim,behind,maxStill}));
let tape;
if(motion){
  const data=readFileSync('out/work/tablet-warning-'+tag+'/report.json');
  const r=JSON.parse(data),t=r.trial;
  eq([r.test,r.kind,r.complete,r.network,r.errors,t.stationary,t.control,t.hand,t.light,t.hz,t.per,t.radius],
    ['two-grip control','xr',true,[],[],undefined,true,'left','right',hz,perRule,.16]);
  eq(t.hub,[16.4,1.25,.39]);eq(t.stand.slice(0,3),[job.x,job.y,0]);
  const start=r.rows.find(o=>o.id==='clear');
  eq([start.work,start.angle,start.takes,start.lets,start.held],[0,0,0,0,false]);
  const rows=r.rows.slice(r.rows.indexOf(start)+1,-2);
  const order=['take0','steady','still','rest','open0'];
  for(let k=1;k<12;k++)order.push('take'+k,'open'+k);
  order.push('stationary','lift','tablet','lower','clearance','agrip');
  for(const half of ['a','b']){
    for(let i=1;i<=12;i++)order.push(half+i);
    order.push(half+'wait');
    if(half==='a')order.push('release','pause','paused','bgrip');
  }
  order.push('finish','finished');eq(rows.map(s=>s.id),order);
  const by=Object.fromEntries(rows.map(s=>[s.id,s]));
  let prev=start.step;
  for(const s of rows){
    assert(Number.isInteger(s.n)&&s.n>0);eq(s.step,prev+s.n);prev=s.step;
    eq([s.press[0][1],s.press[1][1],s.focus,s.fixedAt,s.work,s.angle],[s.held,false,code,-1,0,0]);
    eq(s.takes-s.lets,Number(s.held));
    for(const v of [s.hand,s.lamp])assert(v.length===3&&v.every(Number.isFinite));
    if(s.step<=by.agrip.step)eq(s.hand,by.rest.hand,s.id);
  }
  eq([by.stationary.lets,by.agrip.takes,by.release.lets,by.bgrip.takes,by.finished.lets],[12,13,13,14,14]);
  // This is the old page's *timed input*, not a "release at 3" input.
  // There are three extra rule periods of CLOSED grip after each arc.
  // Confirm the whole trace and the phases, not just the final position.
  eq([by.agrip.step,by.a12.step,by.await.step,by.release.step,by.bgrip.step,by.b12.step,by.bwait.step],
    [563,707,752,753,874,1018,1063]);
  for(const h of ['a','b']){
    const end=by[h+12],wait=by[h+'wait'];
    eq([wait.held,wait.hand,wait.n,wait.step-end.step],[true,end.hand,3*perRule,3*perRule]);
  }
  eq(by.paused.step-by.release.step,2*hz);
  for(const [h,offset] of [['a',0],['b',turn/2]])for(let i=1;i<=12;i++){
    const s=by[h+i],a=(-90+offset+i*turn/24)*Math.PI/180;
    const v=[t.hub[0]+t.radius*Math.sin(a),t.hub[1]+t.radius*Math.cos(a),t.hub[2]];
    assert(s.held&&Math.hypot(...s.hand.map((x,k)=>x-v[k]))<.0005,s.id);
  }
  tape={rows,digest:sha(data),phase:start.step%perRule};
  console.log('Replay from emulation',tape.digest,'moving samples',rows.length,'initial phase',tape.phase);
}else if(tag){
  const data=readFileSync('out/work/tablet-warning-'+tag+'/report.json');
  const r=JSON.parse(data),t=r.trial;
  eq([r.test,r.kind,r.complete,r.network,r.errors,t.stationary,t.control,t.hand,t.hz,t.per,t.radius],
    ['two grips at rest','xr',true,[],[],true,true,'left',hz,perRule,.16]);
  eq(t.hub,[16.4,1.25,.39]);eq(t.stand.slice(0,3),[job.x,job.y,0]);
  const start=r.rows[1];
  eq([start.id,start.work,start.angle,start.step%perRule],['aligned',0,0,0]);
  const rows=r.rows.slice(2,-3);
  eq(rows.length,40);
  let prev=start.step;
  for(const [i,s] of rows.entries()){
    const k=i%5,j=1+Math.floor(i/5),down=k<4;
    eq(s.id,['contact','tick','hold','settle','released'][k]+j);
    eq(s.n,[1,perRule-1,perRule,perRule,perRule][k]);
    eq(s.step,prev+s.n);prev=s.step;
    eq(s.press,[[false,down],[false,down]]);
    eq(s.controllers,start.controllers);eq(s.hand,start.hand);eq(s.lamp,start.lamp);
    eq([s.grasp.travel,s.other.travel,s.grasp.takes,s.grasp.lets],[0,0,j,j-Number(down)]);
  }
  for(const [g,sign] of [[start.hand,-1],[start.lamp,1]]){
    assert(g.length===3&&Math.hypot(...g.map((v,i)=>v-t.hub[i]-(i===0?sign*t.radius:0)))<.0005);
  }
  eq([rows.at(-1).work,rows.at(-1).angle,rows.at(-1).fixedAt],[secs,turn,r.end.story[1].t]);
  tape={rows,digest:sha(data),phase:0};
  console.log('Replay from emulation',tape.digest,'fixed world positions',start.hand,start.lamp);
}

async function model(real){
  if(!real)return loadProps({});
  const bytes=read('public/'+asset.file);eq(sha(bytes),asset.sha256);
  eq(asset.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
  // Supply only this exact buffer. No network. No image decoder or GPU in
  // Node; textures are empty. Do not substitute the mesh, loader or pose.
  const base='https://fixture.invalid/',request=globalThis.fetch,progress=globalThis.ProgressEvent;
  const tex=T.TextureLoader.prototype.loadAsync;let requested=0;
  globalThis.fetch=async req=>{eq(req.url,base+asset.file);requested++;return new Response(bytes);};
  globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
  T.TextureLoader.prototype.loadAsync=async()=>new T.Texture();
  try{
    const group=await loadProps({valve_wheel:asset},base);eq(requested,1);
    const body=propBody(name);eq(body.children.length,1);eq(body.children[0].geometry.index.count,780);
    return group;
  }finally{globalThis.fetch=request;globalThis.ProgressEvent=progress;T.TextureLoader.prototype.loadAsync=tex;}
}

function run(real,scene,group,batch,offset,kind){
  const keys=[real?'room':'substitute',batch,offset,kind],check=(ok,msg,...values)=>{
    if(!ok&&!faults.has(msg)){faults.add(msg);failures.push([...keys,msg,...values]);}
  },faults=new Set();
  const body=makeBody({nav,map,free,sight:world.sight,rules}),s=body.state;
  const finished=real?[job.room]:[],own=ownThings(rooms,finished,map,rules.stage.switchAt);
  eq(own.refused,[]);
  const things=buildThings({nav,map,rules,body,own,finished}),game={body,things,session:null};
  scene.add(things.group);const fix=makeFix({scene,game});
  body.words(WORDS.headset,o=>fix.byHand(o));
  let tick=0,elapsed=0,j,down=false,aux=false,previous=false,other=false,hand=null,lamp=null;
  let done=null,lost=null,drops=0,auto=0,first=null,early=0,press=0,events=0,lastWork=0,peak=0;
  let atRelease=null,atRest=null,paused=null,afterRetake=null,poseAtRest=null;
  let flat=false,key=false;
  const piece=()=>fix.state().pieces[code],path=[];
  const source={read(b){
    const i=blankIntent();i.keep=true;
    if(flat){
      // Same intent as the keyboard, not a write to the fault. A separate
      // compiled-page test covers real session transfer and physical E.
      i.use=key;
      if(i.use&&first===null)first=tick;
      return i;
    }
    if(j&&j.fixedAt>=0&&done===null)done=tick;
    if(j&&first!==null&&lost===null&&b.focus?.o.code!==code)lost=tick;
    const flags={closed:down&&!previous,grab:down,full:kind==='full',closedR:aux&&!other,grabR:aux};
    i.use=fix.step(b,{left:hand,right:lamp,head:[b.x,b.eye,b.z]},flags);
    if(j){
      if(flags.closed)press++;
      if(i.use&&first===null)first=tick;
      if(i.use&&(!down||!hand))early++;
      const p=piece(),l=p.left??p;
      if(l.lets>drops){
        if(j.fixedAt>=0)auto+=l.lets-drops;
        else if(down&&hand&&kind!=='tracking')early+=l.lets-drops;
        drops=l.lets;
      }
      if(i.use&&j.fixedAt>=0)early++;
    }
    previous=down;other=aux;return i;
  }};
  const session=game.session=openSession({sim,nav,map,rules,seed:1,body,source});
  function step(){session.step();tick++;}
  for(let k=0;k<hz*15;k++)step();
  j=session.night.jobs.find(o=>o.code===code);assert(j&&j.fixedAt<0&&j.prog===0&&j.loud);
  assert(body.put(job.x,job.y,job.wx,job.wy,jobs.J4.height));
  for(let k=0;k<perRule+offset;k++)step();
  eq(s.focus?.o.code,code);
  const words=old?job.fix:'Turn the wheel valve shut';
  const line=()=>words+' ('+(secs-j.prog).toFixed(1)+' s)';
  eq(s.prompt,line());
  session.onStep(a=>{
    const sounds=a.filter(x=>x.what==='fixing'&&x.job===code&&x.loud).length;
    eq(sounds,Number(j.prog>lastWork));events+=sounds;
    if(j.prog>lastWork){
      eq(j.prog-lastWork,count);path.push([tick,j.prog]);
      if(!first||tick-first<(j.prog/count-1)*perRule)early++;
    }
    lastWork=j.prog;
  });
  const mesh=real?propBody(name):null;
  function frame(span=batch){
    things.show(session,session.night.t,0,[],dt*tick,0);
    fix.frame({presenting:true,dt:dt*span,at:[s.x,s.z]});
    const p=piece();eq([p.real,p.drawn],[real,!real]);
    const grips=things.grips().filter(e=>e.code===code);eq(grips.length,Number(real));
    // Compare the signed pose of the actual wheel with the mesh. Its +Z
    // starts at +120 degrees, so the clockwise XR pose is -120..0, not
    // the distance travelled. Only the substitute has its zero at rest.
    const angle=real?turn+p.angle:p.angle;
    if(real){
      const [g]=grips;eq(g.body,name);assert(mesh.visible&&mesh.parent===group);
      eq(round(mesh.rotation.z*180/Math.PI),round(g.value));
      eq(p.axis.map(round),[0,0,1]);eq(round(p.angle),round(-g.value));
      eq(round(angle),round(turn-g.value));eq(round(p.r),.146);
      eq(round(angle),round(turn*g.progress));assert(g.progress>=0&&g.progress<=1);
      const radius=Math.hypot(...g.at.map((v,k)=>v-p.centre[k]));eq(round(radius),round(p.r));
    }
    peak=Math.max(peak,angle);
    if(j.fixedAt<0&&s.focus?.o.code===code)eq(s.prompt,line());
    // Return travel only to the test's follower and endpoints. Never
    // assign a value to the game, grip record, mesh or recorded input.
    return real?{...p,angle}:p;
  }
  // A newly built substitute starts shut and animates to its broken pose.
  // Take a whole rule step of empty-hand pictures before touching the wheel.
  // This also keeps the intended phase of the first squeeze unchanged.
  assert(perRule*dt>XR.fix.trip);
  for(let k=0;k<perRule;k+=batch){
    const span=Math.min(batch,perRule-k);
    frame(span);for(let j=0;j<span;j++)step();
  }
  const p=frame();eq([p.broken,p.sweep,round(p.angle),j.prog],[true,turn,0,0]);
  peak=0; // Exclude the initial movement into the broken pose.
  if(tape){
    // Reuse the measured world coordinates even though the replacement
    // wheel is 14 mm smaller. No motion or new input at the new radius.
    const replay=[],releases=[],instant=kind==='release-at-half';
    let endArc=null,waitAt=null;
    eq(tick%perRule,tape.phase);
    for(const s of tape.rows){
      // An additional A/B control: release on reaching 60 degrees,
      // deleting only the 45 steps at rest. Never edit the stored tape.
      if(instant&&s.id==='await')continue;
      const device=grip=>({grip:[...grip],tip:[...grip],rot:[0,0,0,1]});
      hand=device(s.hand);lamp=device(s.lamp);
      down=s.press[0][1];aux=s.press[1][1];
      for(let i=0;i<s.n;i++)step();
      const pose=frame(s.n),h=pose.left??pose;
      const state=[j.prog,round(pose.angle),h.held,h.takes,h.lets,j.fixedAt>=0];
      replay.push([s.id,...state]);
      if(old)eq(state,[s.work,round(s.angle),s.held,s.takes,s.lets,s.fixedAt>=0],s.id);
      else if(motion){
        if(s.id==='rest')atRest=j.prog;
        if(s.takes<=12){
          check(j.prog<=maxStill,'excess before turn',s.id,state);
          if(atRest!==null)check(j.prog===atRest,'stationary regrip',s.id,state);
        }
        if(j.fixedAt<0)check(h.held===down&&h.takes===s.takes&&h.lets===s.lets,'lost hand',s.id,state);
        if(s.id==='a12'){
          endArc=tick;
          eq([j.prog,h.held,events],[secs/2,true,secs/2/count]);
          assert(Math.abs(h.travel-turn/2)<.001);
        }
        // The original hand remains squeezed at 60°. With 8° tolerance
        // and discrete 5° counts, the first two of those three periods
        // are eligible. None is eligible after the grip opens.
        const releaseWork=secs/2+(instant?0:maxStill);
        if(s.id==='await'){
          eq([j.prog,h.held,events],[releaseWork,true,releaseWork/count]);
          const start=endArc-endArc%perRule;
          eq(path.filter(([t])=>t>=endArc),
            [[start+perRule,secs/2+count],[start+2*perRule,releaseWork]]);
          eq(tick-endArc,3*perRule);waitAt=tick;
        }
        if(['release','pause','paused','bgrip'].includes(s.id)){
          eq([j.prog,h.held,events],[releaseWork,s.id==='bgrip',releaseWork/count],s.id);
          eq(path.filter(([t])=>t>=(waitAt??endArc)),[],s.id+' work after opening');
        }
        if(s.id==='pause')poseAtRest=pose.angle;
        if(s.id==='paused'){
          eq(round(poseAtRest),round(pose.angle));
          eq(round(pose.angle),round(turn*releaseWork/(real?secs-count:secs)));
          console.log('Arc + dwell',keys[0],instant?0:3*perRule,'steps, arc',secs/2,
            'at release',releaseWork,'after two open seconds',j.prog,'travel',round(pose.angle));
        }
        if(['finish','finished'].includes(s.id))
          check(j.prog===secs&&round(pose.angle)===turn&&j.fixedAt>=0&&!h.held&&h.takes===14&&h.lets===14,
            'incomplete motion',s.id,state);
      }else {
        check(h.held===down&&h.takes===s.takes&&h.lets===s.lets,'missed switch',s.id,state);
        check(j.fixedAt<0&&j.prog<=maxStill,'stationary payment above slack',s.id,state);
        if(releases.length)check(j.prog===releases[0],'renewed stationary credit',s.id,state);
      }
      if(!down&&(!motion||releases.length<h.lets))releases.push(j.prog);
    }
    if(motion){
      eq(press,14);eq(events*count,j.prog);
      if(old)eq(releases,Array(14).fill(0));
      else check(events===secs/count&&auto===1&&early===0&&releases.length===14,
        'timing or automatic release',events,auto,early,releases.length);
    }else{
      eq([press,releases.length,events*count],[8,8,j.prog]);
      if(old)eq(releases,[.75,1.5,2.25,3,3.75,4.5,5.25,6]);
    }
    const which=(real?'room':'substitute')+(instant?'-immediate':'');
    console.log('Releases',which,JSON.stringify(releases),'loud',events,'work',j.prog,'angle',round(peak));
    all.push([which,replay]);things.leaveTo(null);scene.remove(things.group,fix.group);
    if(mesh)eq(round(mesh.rotation.z),0);
    return;
  }
  function point(deg,further=0){
    const a=deg*Math.PI/180,r=p.r+further,x=r*Math.sin(a),c=p.centre;
    const grip=[c[0]+x*p.out[1],c[1]+r*Math.cos(a),c[2]-x*p.out[0]];
    return {grip,tip:grip,rot:[0,0,0,1]};
  }
  function draw(angle,held,opt={}){
    down=held;hand=opt.gone?null:point(angle,opt.more);aux=opt.second??(old&&held);
    lamp=aux?point(angle+180):null;
    const span=opt.span??batch;
    for(let i=0;i<span;i++)step();
    elapsed+=span;return frame(span);
  }
  if(more){
    // Probe a real stop separately from the unbroken follower, and
    // compare routes that reach the same work by different sources.
    // The only controls here are hand position, grip edges and use.
    const useKeys=kind==='keys-first'||kind==='keys-between'||kind==='leave-empty';
    const firstXR=kind!=='keys-first',interrupted=kind==='arc-follower';
    let picture=p,a=0;
    if(firstXR){
      if(interrupted){
        // Follow the actual last picture up to three paid seconds.
        for(let n=0;j.prog<secs/2&&n<hz*secs;n+=batch){
          a=picture.angle;picture=draw(a,true);
        }
        eq(j.prog,secs/2);
      }else{
        for(let n=0;n<hz*2;n+=batch)picture=draw(0,true);
        eq(j.prog,maxStill);
      }
      picture=draw(a,false);eq(picture.left.held,false);
    }
    const prior=j.prog;
    let oneSecond=null;
    for(let n=0;n<hz;n+=batch)picture=draw(a,false);
    eq(j.prog,prior);
    if(useKeys){
      // Match the handoff: release first; XR leaves, source switches to
      // keys; XR is not read while flat. The same night and prop survive.
      fix.hide();body.words(WORDS.keys);flat=true;
      const keyTime=kind==='leave-empty'?0:secs/2+maxStill-prior;
      for(const [use,n] of [[false,perRule],[true,keyTime*hz],[false,hz]]){
        key=use;
        for(let k=0;k<n;k++){
          step();
          if(k%batch===0)things.show(session,session.night.t,0,[],dt*tick,0);
        }
      }
      eq(j.prog,prior+keyTime);eq(s.focus.o.code,code);
      eq(s.prompt,WORDS.keys.hold+': '+line());
      flat=false;body.words(WORDS.headset,o=>fix.byHand(o));
      // The substitute only draws while in VR. Check its visible slew
      // at each picture, including precisely one second, before asking
      // whether the next grip gets credit. A held hand never settles it.
      const startAngle=picture.angle,goal=turn*j.prog/(real?secs-count:secs);
      const speed=XR.fix.lead*turn/secs,steps=Math.ceil(secs/XR.fix.lead)*hz;
      assert(speed>0&&steps>=hz&&hz%batch===0&&steps%batch===0);
      if(!real)eq(round(startAngle),round(turn*prior/secs));
      for(let n=batch;n<=steps;n+=batch){
        picture=draw(0,false);
        eq([j.prog,picture.left.held],[prior+keyTime,false]);
        eq(round(picture.angle),round(real?goal:Math.min(goal,startAngle+speed*n/hz)));
        if(n===hz)oneSecond=round(picture.angle);
      }
      assert(oneSecond!==null);
    }
    const atReturn=j.prog,atAngle=picture.angle,baseAngle=atAngle;
    eq(round(atAngle),round(turn*atReturn/(real?secs-count:secs)));
    picture=draw(baseAngle,true);eq(picture.left.held,true);
    const heldLag=picture.lag,paidTo=picture.paidTo;
    const nearStart=round(heldLag),returnWork=j.prog;
    // A passive follower has no angular motion if the wheel is stopped.
    // The real hand then deliberately moves at the stated speed.
    for(let n=0;n<hz;n+=batch)picture=draw(picture.angle,true);
    const following=j.prog,holdAngle=picture.angle;
    let firstAt=null,earliest=null,half=null;
    for(let n=0;n<=secs*hz;n+=batch){
      const by=Math.min(turn,n*dt*turn/secs);
      picture=draw(holdAngle+by,true);
      if(firstAt===null&&j.prog>following){firstAt=by;earliest=tick;}
      if(half===null&&by>=turn/2)half=j.prog;
    }
    for(let n=0;n<hz;n+=batch)picture=draw(holdAngle+turn,true);
    const row={real,batch,offset,kind,prior,atReturn,atAngle:round(atAngle),returnWork,paidTo:round(paidTo),
      lag:nearStart,following,firstAt,earliest,half,work:j.prog,events,auto,early,takes:picture.left.takes,done};
    if(useKeys)row.oneSecond=oneSecond;
    // Work done using E must not become an additional debt in degrees.
    // Nor may switching away and back award a new still-hand allowance.
    if(firstXR&&!interrupted){
      check(nearStart===maxStill*turn/secs,'new debt from keys',row);
      check(following===atReturn,'renewed slack',row);
    }
    if(!firstXR)check(nearStart<=behind,'initial debt from keys',row);
    check(firstAt!==null&&firstAt<=behind+2*count*turn/secs,'dead clockwise movement',row);
    check(done!==null&&j.prog===secs&&events===secs/count&&early===0&&auto===1,'bad finish',row);
    check(!picture.left.held&&picture.left.lets===picture.left.takes&&round(peak)===turn,'bad release',row);
    all.push(row);things.leaveTo(null);scene.remove(things.group,fix.group);
    if(mesh)eq(round(mesh.rotation.z),0);
    return row;
  }
  const stationary=['still','slow','rapid','single','tracking','focus'].includes(kind);
  const n=kind==='slow'?30:kind==='rapid'?9:12;
  let a=0,heldSteps=0,pauseFor=0,picture=p;
  for(let i=0;elapsed<n*hz&&done===null;i++){
    if(stationary){
      const late=elapsed>=2*hz;
      const single=kind==='single'&&late&&i%2===1;
      const reopen=single||late&&((kind==='slow'&&elapsed%(2*hz)<hz/2)||(kind==='rapid'&&i%2===1));
      const absent=kind==='tracking'&&late&&i%6===1;
      if(kind==='focus'&&late&&i%12===1)assert(body.put(job.x,job.y,job.x,job.y+1,jobs.J4.height));
      if(kind==='focus'&&late&&i%12===4)assert(body.put(job.x,job.y,job.wx,job.wy,jobs.J4.height));
      picture=draw(0,!reopen&&!absent&&!(kind==='focus'&&late&&i%12<6),{gone:absent,span:single?1:batch});
      if(!late)atRest=j.prog;
    }else if(kind==='off'||kind==='light'||kind==='full'||kind==='open'){
      picture=draw(i*2,kind==='off'||kind==='full',{more:kind==='off'?rim+.005:0,second:kind==='light'});
    }else if(kind==='bank'){
      const wait=elapsed>=hz&&elapsed<hz*2;
      picture=draw(elapsed===0||elapsed>=hz?0:turn,!wait);
      if(wait)atRest=j.prog;
    }else if(kind==='closed-return'){
      const gone=elapsed>=hz&&elapsed<2*hz;
      if(gone)atRest=j.prog;
      picture=draw(Math.min(turn,Math.max(0,(elapsed-2*hz)*dt*turn/(secs-count))),true,{gone});
    }else{
      if(kind==='pause'&&atRelease===null&&j.prog>=secs/2){atRelease=j.prog;pauseFor=2*hz;}
      if(pauseFor>0){
        picture=draw(a,false);pauseFor-=batch;
        if(pauseFor<=hz&&poseAtRest===null){poseAtRest=picture.angle;atRest=j.prog;}
        if(pauseFor<=0){paused=j.prog;eq(round(poseAtRest),round(picture.angle));}
      }else{
        // For the follower use the last pose actually supplied to makeFix.
        // For the clock use elapsed *held* time, never the desired progress.
        a=kind==='follow'?picture.angle:Math.min(turn,heldSteps*dt*turn/(secs-count));
        picture=draw(a,true,{second:kind==='extra'||old});
        if(paused!==null&&afterRetake===null)afterRetake=j.prog;
        heldSteps+=batch;
      }
    }
    assert(!session.over);
  }
  if(done!==null)for(let k=0;k<3;k++)picture=draw(turn,true);
  const l=picture.left??picture,completion=['clock','pause','follow','extra'].includes(kind);
  check(events*count===j.prog,'events',events,j.prog);
  if(!old){
    check(early===0,'release or use before permitted',early);
    check(auto<=1,'duplicate automatic release',auto);
    if(stationary)check(j.prog===atRest&&j.prog<=maxStill,'still credit',atRest,j.prog);
    if(kind==='closed-return')check(j.prog===atRest,'closed reattachment',atRest,j.prog);
    if(kind==='bank')check(j.prog-atRest<=maxStill,'stored excess',atRest,j.prog);
    if(['off','light','open','full'].includes(kind))check(j.prog===0&&first===null&&l.takes===0,'invalid work',j.prog,first,l.takes);
    if(kind==='single')check(press>12&&l.takes===press,'missed one-step regrip',press,l.takes);
    if(completion){
      check(done!==null&&j.prog===secs&&events===secs/count,'unfinished',done,j.prog,events);
      check(round(peak)===turn&&s.prompt===''&&lost!==null,'final view',peak,s.prompt,lost);
      check(!l.held&&auto===1&&l.lets===l.takes,'unbalanced grip',l.held,l.takes,l.lets,auto);
      if(kind==='pause')check(paused===atRest&&paused===atRelease&&l.takes===2,'pause/retake',atRelease,atRest,paused,l.takes);
    }
  }
  const row={real,batch,offset,kind,atRest,press,takes:l.takes,drops,auto,early,first,lost,done,
    events,work:j.prog,turn:round(peak),atRelease,paused,afterRetake,angle:round(a),path};
  all.push(row);
  // Return a shared model to its original, unposed transform through the
  // game's own ownership handoff before constructing the next session.
  things.leaveTo(null);scene.remove(things.group,fix.group);
  if(mesh)eq(round(mesh.rotation.z),0);
  return row;
}
for(const real of old?[false]:[true,false]){
  const {group}=await model(real),scene=new T.Scene();scene.add(group);
  if(tape){
    run(real,scene,group,perRule,tape.phase,'replay');
    if(!old&&motion)run(real,scene,group,perRule,tape.phase,'release-at-half');
    continue;
  }
  if(more){
    for(const kind of more==='--follow'?['arc-follower','still-follower']:['keys-first','leave-empty','keys-between']){
      const rows=[];
      for(const n of [3,4,5])for(let off=0;off<n;off++)rows.push(run(real,scene,group,n,off,kind));
      const values=k=>[...new Set(rows.map(o=>o[k]))];
      console.log(real?'room':'substitute',kind,rows.length,JSON.stringify(Object.fromEntries(
        ['prior','atReturn',...(more==='--mixed'?['oneSecond','atAngle']:[]),'lag','following','firstAt','half','events','work'].map(k=>[k,values(k)]))));
    }
    continue;
  }
  const list=old?['still','slow','rapid','clock']:['still','slow','rapid','single','tracking','focus','closed-return','off','light','open','full','bank','clock','pause','follow','extra'];
  for(const kind of list){
    const rows=[];
    for(const batch of old?[3,5]:[3,4,5])for(let offset=0;offset<batch;offset++)rows.push(run(real,scene,group,batch,offset,kind));
    const values=f=>[...new Set(rows.map(f))];
    console.log(real?'room':'substitute',kind,rows.length,JSON.stringify({earned:values(o=>o.work),takes:values(o=>o.takes),
      automatic:values(o=>o.auto),done:values(o=>o.done),travel:values(o=>o.turn),pause:values(o=>o.paused)}));
    if(old&&kind==='slow')assert(rows.every(o=>o.work===secs&&o.done!==null&&o.angle===0),'control did not expose repeat credit');
    if(old&&kind==='still')assert(rows.every(o=>o.work===maxStill&&o.done===null),'uninterrupted grip control changed');
    if(old&&kind==='clock')assert(rows.every(o=>o.work===secs&&o.done!==null&&o.takes===1),'honest turn not accepted');
  }
}
console.log('Valve clock report',all.length,'routes',sha(JSON.stringify(all)),failures.length,'failures');
for(const f of failures.slice(0,30))console.log('FAIL',JSON.stringify(f));
if(failures.length)process.exitCode=2;
