// R428: compare unchanged controls against the separated drawing trial.
// node tools/lib/hem-post-check.mjs unused-tag before:after [before:after ...]
// Exit 1: broken comparison. Exit 2: comparison complete, obstruction found
// in the candidate. Never convert that result to a player-visibility pass.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {frame,pixels,measure,sha,close,depth} from './hem-post-rays.mjs';

const eq=assert.deepEqual;
const safe=t=>{assert(typeof t==='string'&&/^[a-z0-9-]+$/i.test(t));return t;};
const folder=t=>'out/work/hem-post-'+safe(t);
const versions=[
  ['9306ea6610a3e7330c118600c77d9b8481d796d0','f615a17d26d8755badd30b4a1bf9b1a7612745b4',
   '0ceb496db99962342931eed4744626748f696fa6133f09e016d15a65d47bb747'],
  ['f37fdc7e0e3553de3a123e3ea17d94b648c7c4c9','75dc78f9603bcb100c866833a5963ddc40e3101c',
   '1ed12a3ec66a2c9091d34e1a2bb653b6f6d8eb162947c85e1e93b507745c6bc7']
];
const almost=(p,q,e=1e-5)=>assert(p?.length===q.length&&q.every((v,j)=>close(p[j],v,e)),JSON.stringify({p,q}));
const same=(a,b,keys)=>{for(const k of keys)eq(a[k],b[k],(a.key??'pair')+': '+k);};
const shots=['pull60','toward60','pull61','toward61','pull62','toward62'];
const still=['flat','first','step','approach'];
const walk=['walk','park','touch','close'];
const missingPiece=['first','park','close','test201','released'];
const pictures={
  open:['first','step','approach','park','touch','close','pull30','pull40','pull50',...shots,
    'pull80','pull199','release','return','rest','again','pull200','entering','look','exitGrip','exit','outside'],
  side:['first','side','startWalk','near','sway','lean','reach','heldLean','recover'],
  reset:['first','step','held','back','next','resumed','caught','lunge','title','restart','restarted'],
  absent:missingPiece,off:missingPiece
};
const keys={
  open:[...walk,'pull30','pull40','pull50',...shots,'pull80','pull199','release','return','rest',
    'again','pull200','entering','turn','inside','look','exitGrip','push','exit','exiting','outside'],
  side:['side','startWalk','walkIn','near','sway','lean','reach','heldLean','recover'],
  absent:[...walk,'test40','test201','released'],
  off:[...walk,'test40','test201','released']
};

export function inspect(r,trial){
  eq([r.rev,r.tree,r.served],versions[+trial]);
  eq([r.trial,r.finished,r.errors,r.network,r.console],[trial,true,[],[],[]]);
  assert(!r.error);
  const {rows,mode,hand}=r;
  assert(['left','right'].includes(hand)&&['open','absent','off','side','reset'].includes(mode));
  eq([r.grip,r.seed,r.light,r.view,r.use,r.BODY_HZ],[[47.24,1.05,38.81],mode==='absent'?1:3,
    hand==='left'?'right':'left',{width:1280,height:640},1.3,60]);
  eq(r.params,{mode:'live',tier:'quest',seed:r.seed,xrlight:r.light,...(mode==='off'?{xrway:0}:{})});
  eq([r.iwer,r.head,r.h.code,r.h.ex,r.h.ey,r.stand],['2.9.2',1.62,'H19',47.6,38.3,[47.6,37.9,47.6,39.3]]);
  eq(r.targets,[[47.2,.95,38.8],[48,.95,38.8],[47.6,1.9,38.8]]);
  eq(r.slots,Array.from({length:10},(_,i)=>232+i));
  // loc is a position lookup, not a material lookup. The two wooden legs
  // on a boarded night share the open marker's positions but not its slots.
  eq(r.loc,mode==='absent'?[[238],[239],[]]:[[232],[233],[234]]);
  const by=Object.fromEntries(rows.map(q=>[q.key,q]));
  eq(Object.keys(by).length,rows.length);
  const names=rows.map(q=>q.key);
  const required=[...pictures[mode]];
  if(mode==='open'&&by.pull201)required.splice(required.indexOf('entering'),0,'pull201');
  eq(rows.filter(q=>q.file).map(q=>q.key),required,'missing or extra picture');
  if(mode!=='reset'){
    const expected=[...still,...keys[mode],'backFlat'];
    if(mode==='open'&&by.pull201)expected.splice(expected.indexOf('entering'),0,'pull201');
    eq(names,expected);
  }else{
    eq(names,[...still,...walk,'held','leftHeld','back','next','resumed','nearby','await1','caught','lunge',
      'toTitle1','toTitle2','toTitle3','toTitle4','title','restart','restarted','backFlat']);
    assert(by.nearby&&by.caught&&by.lunge&&r.catchSetup?.c.awake);
    eq([r.catchSetup.c.id,by.caught.recent,by.caught.who],['lamp','lamp',1]);
    eq([by.held.step,by.leftHeld.step,by.back.step,by.next.step],[44,44,44,45]);
    assert(by.held.locked&&close(by.held.pull.m,.040));
    eq([by.leftHeld.pull.m,by.back.pull.m,by.next.pull.m,by.resumed.pull.m],[null,null,0,0]);
    assert(!by.leftHeld.handle&&!by.back.locked&&!by.next.locked);
    for(const q of [by.back,by.next,by.resumed])almost(q.handle.slice(12,15),r.grip);
    assert(rows.every(q=>!q.pulses&&!q.use));
    eq([by.caught.phase,by.lunge.phase,by.title.phase,by.restart.phase,by.restarted.phase],
      ['caught','caught','title','night','night']);
    assert(by.caught.who!=null&&by.caught.who===by.lunge.who);
    eq([by.title.night,by.restart.night,by.restarted.night,by.restart.step,by.restarted.step],[1,2,2,0,1]);
    eq([by.restart.act.trigger,by.restarted.act.trigger],[1,0]);
    assert(by.restarted.game.phase==='free'&&!by.restarted.locked&&!by.restarted.use);
    for(const q of rows.slice(names.indexOf('await1'))){
      eq(q.pull.m,null);assert(!q.locked);
      if(q.phase!=='night')assert(!q.handle&&!q.drawn);
    }
    for(const q of rows.slice(-3))assert(q.missing&&q.seed===4&&q.night===2);
  }
  eq([by.flat.views,by.first.views,by.first.n,by.first.serial,by.first.step,by.step.step],[0,2,0,1,0,1]);
  eq([by.flat.pull.m,by.first.pull.m,by.step.pull.m,by.backFlat.pull.m],[null,null,
    ['absent','off'].includes(mode)?null:0,null]);
  let last=-1;
  for(const q of rows){
    const flat=['flat','backFlat','leftHeld'].includes(q.key);
    eq(q.source,flat?'keyboard and mouse':'VR sticks and hands');
    eq(q.views,flat?0:2);eq(q.eyes.length,q.views);
    eq(q.pull.code,'H19');
    if(flat)assert(!q.handle);
    eq(q.open,mode!=='off');eq(q.light,r.light);
    assert(/^[a-f0-9]{64}$/.test(q.elsewhere));
    if(!flat){
      assert(q.serial===q.previous+1&&q.serial>last&&q.n===q.advanced&&q.n>=0);
      last=q.serial;
      for(const [j,e] of q.eyes.entries()){
        eq(e.viewport,[j*640,0,640,640]);assert(e.boxes&&e.bar===!!q.handle);
        assert([e.view,e.lens].every(m=>m.length===16&&m.every(Number.isFinite)));
      }
      const [l,r]=q.eyes.map(e=>new Vector3().setFromMatrixPosition(new Matrix4().fromArray(e.view).invert()));
      assert(close(l.distanceTo(r),q.head.eyesApart)&&close(q.head.eyesApart,.063));
      if(q.file)assert(q.file===q.key+'.png'||(q.file===q.key+'.webp'&&[q.rgb,q.png].every(h=>/^[a-f0-9]{64}$/.test(h))));
    }
    assert(q.matrices.length===10&&q.matrices.every(m=>m.length===16&&m.every(Number.isFinite)));
    const {posts:{west,east,top}}=frame(q);
    const shut=q.missing,inside=q.game.phase==='hidden'&&q.game.hidden===18;
    const out=!inside&&!shut,removable=out&&!flat&&q.phase==='night'&&q.open&&Number.isFinite(q.pull.m);
    eq([!!west,!!east,!!top],[out&&!(trial&&removable),out,out],q.key+' green parts');
    const centres=q.matrices.slice(0,3).map((m,i)=>{
      if(!m[0])return null;
      almost(m.slice(12,15),r.targets[i]);return r.targets[i];
    });
    const boards=q.matrices.slice(3,8).filter(m=>m[0]!==0);
    eq(boards.length,shut?5:0,q.key+' shut pieces');
    if(shut){
      for(const [i,angle] of [.22,-.18,.12].entries()){
        const b=boards[i],c=Math.cos(angle),s=Math.sin(angle);
        almost([b[0],b[1],b[4],b[5],b[10]],[c,s,-.14*s,.14*c,.05]);
        almost(b.slice(12,15),[47.6,[.57,1.045,1.52][i],38.8]);
      }
      for(const [i,b] of boards.slice(3).entries()){
        almost([b[0],b[5],b[10]],[.06,1.9,.06]);
        almost(b.slice(12,15),r.targets[i]);
      }
      assert(q.pull.m===null&&q.cover.drawn.length===0&&q.drawn!=='H19');
      // Seed 4 after the staged catch starts in the office, NOT at H19.
      // H22's grip must be drawn at its own room coordinate. Merely letting
      // an arbitrary bar through here would hide a stale gallery handle.
      if(mode==='reset'&&['restart','restarted'].includes(q.key)){
        eq([q.drawn,q.mode,q.near,q.use],['H22','in',false,false]);
        almost([q.game.x,q.game.z],[23,37.4]);
        almost(q.bar,[21.38,1.02,39.15]);
        assert(q.handle&&q.eyes.every(e=>e.bar));almost(q.handle.slice(12,15),q.bar);
      }else assert(!q.handle);
      assert(q.matrices.slice(8).every(m=>[0,5,10].every(i=>m[i]===0)));
    }else{
      const [a,b]=q.matrices.slice(8),d=removable?q.pull.m:0;
      eq(q.cover.drawn.length,2);
      almost([a[12]-a[0]/2,a[12]+a[0]/2,b[12]-b[0]/2,b[12]+b[0]/2],[46.5,47.24-d,47.96,48.7]);
      if(q.handle&&q.drawn==='H19'&&q.mode==='in')almost(q.bar,[47.24-d,1.05,38.81]);
    }
    if(trial)eq(q.mark,{code:'H19',green:centres,boards:boards.length,hemPost:0},q.key+' source and instances');
    else assert(!q.mark);
  }
  if(mode==='side'){
    eq(r.aisle,[49.25,38.45,90,-17]);
    almost([by.side.game.x,by.side.game.z],[49.05,38.75]);
    almost([by.startWalk.game.x,by.startWalk.game.z],r.aisle.slice(0,2));
    assert(by.side.step<by.startWalk.step&&by.near.game.x<by.startWalk.game.x);
    eq([by.walkIn.n,by.walkIn.act.walk,by.near.act.walk],[13,-1,0]);
    // The eye pose is refreshed on a held draw even when there was no new
    // body step. Do not use the previous step's lean scalar as the eye pose.
    const poses={side:0,startWalk:0,near:0,sway:.1,lean:.3,reach:.3,heldLean:.3,recover:0};
    for(const [key,z] of Object.entries(poses)){
      const q=by[key],g=q.game,far=key==='side'||key==='startWalk';
      assert(q.file&&q.handle&&q.drawn==='H19'&&q.tint==='8a8f96'&&q.pull.m===0);
      assert(!q.near&&!q.squeeze&&q.cut===0);
      eq(Math.hypot(g.x-r.h.ex,g.z-r.h.ey)>r.use,far);
      eq(g.focus,far?null:{kind:'hide',i:18});
      if(!far)almost([g.x,g.z],[by.near.game.x,by.near.game.z]);
      const mid=new Vector3();
      for(const e of q.eyes)mid.add(new Vector3().setFromMatrixPosition(new Matrix4().fromArray(e.view).invert()));
      almost(mid.multiplyScalar(.5).toArray(),[g.x,r.head,g.z+z]);
      almost([q.head.x,q.head.y,q.head.z],mid.toArray());
      assert(close(q.body.lean,key==='lean'?.1:z));
    }
    eq([by.lean.n,by.lean.step,by.reach.step],[0,by.sway.step,by.sway.step+1]);
    eq([by.near.dark,by.sway.dark,by.lean.dark,by.heldLean.dark,by.recover.dark],[0,0,0,1,0]);
    assert(by.reach.dark>0&&by.reach.dark<1);
    assert(rows.every(q=>!q.locked&&!q.use&&!q.pulses));
  }else{
    eq(by.walk.act.walk,-1);eq(by.park.act.walk,0);
    almost([by.park.game.x,by.park.game.z],[r.h.ex,r.h.ey]);
    almost(by.close.physical,r.grip,.0005);
    assert(!by.touch.squeeze&&by.close.squeeze);
    eq([by.touch.step,by.close.step,by.close.act.squeeze],[42,43,1]);
    // The boarded entrance and the trigger fallback are different states.
    // No grip by itself cannot distinguish them.
    eq(r.h.name,'Curtained drawings alcove');
    const action=mode==='off'?'trigger':'grip on the edge, drawn aside';
    const prompt=mode==='absent'?r.h.name+': curtain taken down':
      (hand==='left'?'Left ':'Right ')+action+': hide in here ('+r.h.name+')';
    eq(by.close.lines,[prompt]);
    if(mode==='absent'||mode==='off'){
      assert(rows.every(q=>!q.handle&&!q.locked&&!q.use&&!q.pulses&&q.game.phase==='free'&&q.pull.m===null));
      assert(rows.every(q=>q.missing===(mode==='absent')));
      // A dropped controller, short stroke or early release would make
      // a broken control look like a correct refusal. Check the hand that
      // was actually tracked, not just the requested controller poses.
      for(const [key,step,mm,closed] of [
        ['touch',42,0,false],['close',43,0,true],['test40',44,40,true],
        ['test201',45,201,true],['released',65,201,false]
      ]){
        const q=by[key];
        eq([q.step,q.n,q.squeeze,q.tracked,q.gloves,q.dark,q.cut],[step,key==='released'?20:1,closed,2,1,0,0],key);
        assert(q.flash.on&&q.glove&&q.eyes.every(e=>e.glove&&!e.bar));
        almost(q.physical,[r.grip[0]-mm/1000,r.grip[1],r.grip[2]],.0005);
        almost(q.glove.slice(12,15),q.physical);
        almost([q.game.x,q.game.z],[r.h.ex,r.h.ey]);
      }
      eq(by.released.act.squeeze,0);
      eq(by.test201.lines,[prompt]);
      assert(by.test201.file&&by.close.file&&by.released.file);
    }else{
      assert(by.close.locked&&by.close.near&&by.close.pull.m===0&&by.touch.near);
    }
  }
  if(mode==='open'){
    eq(by.first.dark,1);eq(by.approach.dark,0);
    eq([by.approach.tint,by.touch.tint,by.close.tint,by.rest.tint],['8a8f96','e6a23c','e6a23c','8a8f96']);
    assert(by.walk.n===12&&by.park.n===2&&by.park.game.z>by.approach.game.z);
    for(const q of rows.filter(z=>/^(pull|toward)\d+$/.test(z.key))){
      const mm=+q.key.match(/\d+$/)[0],d=mm/1000;
      assert(q.file&&q.handle&&q.locked&&q.squeeze&&q.tracked===2&&q.gloves===1&&q.drawn==='H19');
      assert(q.eyes.every(e=>e.glove&&e.bar));
      // This is the swinging hand, not the mesh attached to the torch.
      assert(close(new Matrix4().fromArray(q.glove).determinant(),hand==='left'?1:-1));
      assert(q.flash.on&&q.cut===0&&q.dark===0);
      eq(q.tint,q.use?'58c070':'e6a23c');
      assert(close(q.pull.m,Math.min(d,.2),.000001));
      almost(q.physical,[47.24-d,1.05,38.81],.0005);
      almost(q.physical,q.glove.slice(12,15));
      if(q.key.startsWith('toward')){
        const prior=by['pull'+mm];
        same(prior,q,['step','pull','physical','glove','handle','matrices','pulses']);
        assert(q.n===0&&Math.abs(q.body.look-prior.body.look)>1);
      }
      if(mm<200)assert(!q.pulses&&!q.use&&q.game.phase==='free');
      eq(q.game.focus,{kind:'hide',i:18});
    }
    assert(!by.release.squeeze&&!by.release.locked&&by.release.pull.m>by.return.pull.m&&by.return.pull.m>0);
    eq(by.rest.pull.m,0);eq(by.touch.matrices,by.rest.matrices);
    const enter=by.pull201??by.pull200;
    if(by.pull201)assert(!by.pull200.use&&!by.pull200.pulses);
    assert(enter.pulses===1&&enter.use&&by.entering.game.phase==='entering');
    assert(by.look.game.phase==='hidden'&&by.look.inner&&by.look.mode==='out');
    assert(by.exit.pulses===2&&by.exit.use&&by.exiting.game.phase==='exiting');
    assert(by.outside.game.phase==='free'&&by.outside.drawn==='H19'&&by.outside.pulses===2);
    eq(rows.filter(q=>q.use).map(q=>q.key),[enter.key,'exit']);
  }
}

export async function pair(a,b){
  const dirs=[folder(a),folder(b)],buffers=dirs.map(d=>readFileSync(d+'/report.json'));
  const [r,s]=buffers.map(x=>JSON.parse(x));
  inspect(r,false);inspect(s,true);
  same(r,s,['params','mode','hand','slots','light','iwer','grip','h','head','view','seed','stand','targets','use','calibration',
    'side','aisle','catchSetup']);
  eq(r.rows.map(q=>q.key),s.rows.map(q=>q.key));
  const result={a,b,hash:buffers.map(sha),mode:r.mode,hand:r.hand,westChanges:0,identical:0,pictures:0,rows:[]};
  for(const [i,u] of r.rows.entries()){
    const v=s.rows[i],key=u.key;
    // The browser is free to paint held pictures while writing a capture.
    // Compare body ticks and the actual eye matrices, not scheduling counts.
    same(u,v,['n','act','step','tick','phase','source','views','eyes','rig','game','body','hold','cut','dark',
      'pull','drawn','cur','near','locked','pulses','bar','inner','open','missing','squeeze','physical','glove',
      'handle','boxes','cover','lines','elsewhere','use','mode','light','tracked','seed','night','tint','who','recent',
      'head','flash','read','gloves','hide']);
    eq(u.matrices.slice(1),v.matrices.slice(1),key+' all other H19 instances');
    const west=u.matrices[0][0]!==v.matrices[0][0];
    if(!west)eq(u.matrices[0],v.matrices[0]);else result.westChanges++;
    const distance=Math.hypot(u.game.x-r.h.ex,u.game.z-r.h.ey);
    const headOffset=u.views===2?Math.hypot(u.head.x-u.game.x,u.head.z-u.game.z):null;
    const summary={key,west,distance,inRange:distance<=r.use,lean:u.body.lean,headOffset,dark:u.dark,focus:u.game.focus};
    result.rows.push(summary);
    eq(!!u.file,!!v.file);
    if(!u.file)continue;
    const p=await pixels(dirs[0],u),q=await pixels(dirs[1],v);
    result.pictures++;summary.same=p.hash===q.hash;summary.black=[p.black,q.black];
    if(summary.same)result.identical++;
    eq(u.size,[1280,640]);eq(v.size,u.size);
    if(!west)assert(summary.same,r.mode+' '+key+': RGB differs without a marker change');
    const A=frame(u),B=frame(v);
    if(!A.grip)continue;
    // Explicit negative control. After the exit the head faces out, so this
    // handle must be wholly behind both eyes in both recordings.
    if(r.mode==='open'&&key==='outside'){
      const range=f=>u.eyes.map(e=>depth(e,f.grip));
      const rear=range(A);eq(rear,range(B));
      assert(rear.length===2&&rear.every(([near,far])=>near<=far&&far<0));
      summary.behind=rear;console.log(r.hand,key,'behind both eyes (not counted)',rear);
      continue;
    }
    const both=(f,im,ref)=>u.eyes.map(e=>measure(e,f.grip,f.posts,im,ref));
    summary.before=both(A,p);summary.after=both(B,q,p);
    for(const j of [0,1]){
      const x=summary.before[j],y=summary.after[j];
      eq(x.rect,y.rect);eq(x.origin,y.origin);eq(x.all.samples,y.all.samples);
      eq(x.all.east,y.all.east);eq(x.all.top,y.all.top);
      if(shots.includes(key)){
        assert(x.allIn&&y.allIn&&x.all.samples>0&&y.upper.samples>0);
        assert(x.all.west===x.all.samples&&x.all.amber===0);
        assert(!u.dark&&!v.dark&&y.all.changed>0);
        eq(y.all.amber,y.all.newAmber);
      }
    }
    if(shots.includes(key)||r.mode==='side'){
      const describe=m=>[m.all.samples,m.all.west,m.all.east,m.all.amber,m.upper.amber].join('/');
      console.log(r.hand,key,'before',...summary.before.map(describe),'after',...summary.after.map(describe));
    }
  }
  console.log(a,b,r.mode,'paired',result.rows.length,'west differs',result.westChanges,
    'identical RGB',result.identical,'of',result.pictures);
  return result;
}

const [label,...groups]=process.argv.slice(2);
export async function audit(label,groups){
  const target=folder(label)+'.json';
  assert(!existsSync(target)&&groups.length);
  const results=[],seen=new Set();
  let covered=0,total=0,clear=0,amber=0,upper=0,side=0,inRange=0,unfaded=0,partialFade=0,fullFade=0;
  console.log('Left then right: samples / west before grip / east before grip / strong amber / upper-quarter amber');
  for(const group of groups){
    const tags=group.split(':');eq(tags.length,2);
    const p=await pair(...tags),key=p.mode+'-'+p.hand;
    assert(!seen.has(key));seen.add(key);results.push(p);
    for(const row of p.rows){
      if(!row.after)continue;
      for(const [i,e] of row.after.entries()){
        if(p.mode==='open'&&shots.includes(row.key)){
          total++;
          if(row.before[i].all.west===e.all.samples)covered++;
          if(!e.all.blocked)clear++;
          if(e.all.amber)amber++;
          if(e.upper.amber)upper++;
        }
        if(p.mode==='side'&&e.all.east){
          side++;
          if(row.inRange){
            inRange++;
            if(row.dark===0)unfaded++;
            else if(row.dark===1)fullFade++;
            else partialFade++;
          }
        }
      }
    }
  }
  const counts={total,covered,clear,amber,upper,side,inRange,unfaded,partialFade,fullFade};
  const bytes=JSON.stringify({counts,results},null,2)+'\n';
  writeFileSync(target,bytes,{flag:'wx'});
  console.log('R428 PAIR CHECK COMPLETE',counts,sha(bytes));
  if(side||clear!==total||amber!==total||upper!==total){
    if(side||clear!==total)console.log('R428 OPEN: a post still precedes the grip on at least one ray. Not a playability verdict.');
    if(amber!==total||upper!==total)console.log('R428 OPEN: strong amber missing from a tested grip or its upper quarter.');
    process.exitCode=2;
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await audit(label,groups);
