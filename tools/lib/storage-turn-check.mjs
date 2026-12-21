// R542. Compare the look-back approach with both R539 Listener visits.
// node tools/lib/storage-turn-check.mjs NEW.json FORWARD SNEAK TURN
import assert from 'node:assert/strict';
import {writeFileSync,readFileSync,realpathSync,statfsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {prepare,game,tree} from './storage-cover-plan.mjs';
import {measure,outcome,common} from './storage-cover-check.mjs';
import {start,interval,increment,extent,samples,controls,steer} from './storage-turn-input.mjs';
import {replay} from './storage-cover-rules.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual;
const close=(x,y)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-5,x+' != '+y);
const distance=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const position=p=>[p.game.x,p.game.z];
const sample=(v,k)=>v.history.packets.find(p=>p.clock===k);
function sameRuns(ref,v){
  const a=ref.history.rules,b=v.history.rules;
  eq([a.length,b.length],[528,528]);
  eq(ref.history.phases,v.history.phases);
  let maxMetres=0,maxActor=0,changes=0;
  const timeline=[];
  for(const [i,r] of a.entries()){
    const q=b[i];
    if(r.step<ref.depart){eq(q,r);continue;}
    for(const key of ['step','rule','t','body','job','events','hidden','entering','awake',
      'actor','mode','node','sees','heard','heardHide','knows','player','end'])eq(q[key],r[key],key+' '+r.step);
    for(const k of ['input','noise','sounds']){
      const equal=(l,z)=>{
        if(typeof l==='number'){close(l,z);return;}
        if(l==null||typeof l!=='object'){eq(l,z);return;}
        eq(Object.keys(l),Object.keys(z));
        for(const key in l)equal(l[key],z[key]);
      };
      equal(q[k],r[k]);
    }
    const delta=distance(q.pos,r.pos),actor=distance(q.at,r.at);
    maxMetres=Math.max(maxMetres,delta);maxActor=Math.max(maxActor,actor);
    close(delta,0);close(actor,0);close(q.gap,r.gap);close(q.path,r.path);
    const look=steer(q.step-1,0).look;
    // In VR these two numbers describe the hand-held torch, not gaze.
    // The hand stays level and the light is off in both visits.
    close(q.input.fx,1);close(q.input.fy,0);eq(q.input.flash,false);
    if(look)changes++;
    timeline.push([q.step,q.t,look,q.input.pace,q.mode,q.heard,q.pos,q.at,q.gap]);
  }
  // Reconstruct motion from the measured stick values and the measured
  // head direction without feeding either back to the game.
  const moving=v.history.packets.filter(q=>q.tag==='first'||q.tag.startsWith('leg-'));
  let [x,z]=position(sample(v,v.depart)),k=v.depart,prior=0,drift=0;
  const turns=[],corners=[],same=[];
  for(const [i,q] of moving.entries()){
    const left=q.raw.left,right=q.raw.right,head=q.raw.head;
    eq(left.buttons,[0,0,0,Number(!i),0,0,0]);eq(right.buttons,[0,0,0,0,0,0,0]);
    eq([q.wish.pace,q.wish.crouch,q.wish.turn,q.wish.use,q.wish.tablet,q.wish.flashlight],['run',false,0,false,false,false]);
    eq(head.slice(0,4),moving[0].raw.head.slice(0,4));eq(head[5],0);
    eq([left.pos,left.rot,right.pos,right.rot],['left','right'].flatMap(h=>[moving[0].raw[h].pos,moving[0].raw[h].rot]));
    const yaw=q.head.yaw*Math.PI/180,[r,y]=left.axes.slice(2);
    const d=q.n*v.plan.speed.run/v.plan.hz/Math.hypot(r,y);
    x+=d*(Math.sin(yaw)*y+Math.cos(yaw)*r);z+=d*(Math.cos(yaw)*y-Math.sin(yaw)*r);
    const angle=Math.round(q.head.yaw+90);
    if(angle!==prior){turns.push([k,angle]);prior=angle;}
    k+=q.n;eq(k,q.clock);
    const shift=distance(position(q),[x,z]);close(shift,0);drift=Math.max(drift,shift);
    if(k===7855||k===7882||k===7906)corners.push([k,...position(q)]);
    const f=sample(ref,k);
    if(!f)continue;
    const moved=distance(position(q),position(f));close(moved,0);
    if(q.phase==='night')eq(f.drawn.at,q.drawn.at);
    same.push({step:k,metres:moved,turn:angle,old:f.way.cur?.code??null,now:q.way.cur?.code??null});
  }
  eq(turns,Array.from({length:extent/increment},(_,i)=>[start+i*interval,(i+1)*increment]));
  eq(corners.map(p=>p[0]),[7855,7882,7906]);
  for(const [i,[,gx,gz]] of corners.entries()){
    close(gx,v.plan.routes[i].x);close(gz,v.plan.routes[i].z);
  }
  return {turns,corners,same,timeline,changes,maxMetres,maxActor,drift};
}

export async function compareTurn(dirs){
  eq(dirs.length,3);eq(new Set(dirs.map(d=>realpathSync(d))).size,3);
  const pack=await prepare(),results=[],tapes=[];
  for(const dir of dirs){
    const visit=await measure(dir,pack),r=outcome(visit),{v}=visit;
    eq([r.name,r.seed,r.valve.fixed,r.valve.depart],['listener',666,125.75,7699]);
    r.confirm=replay(v,pack.m.data);
    r.assets=digest(v.requests.map(q=>[q.key,q.hash,q.n]).sort((x,y)=>x[0].localeCompare(y[0])));
    eq(r.confirm.rules,r.rules);
    eq([r.browser,r.replies,r.assets],['159.0.8154.6',121,'1a0076b93cdfb5b001a0c756f1c623c5228fd67da2e4dd20551f14b9a08d9b8b']);
    assert(r.card.includes('SwiftShader'));
    eq(r.confirm.ears.map(a=>a[0]),r.signals.heard);
    results.push(r);tapes.push(v);
  }
  const [forward,quiet,turn]=results,[f,s,v]=tapes;
  eq(tapes.map(t=>[t.pace,!!t.lookBack]),[['run',false],['sneak',false],['run',true]]);
  eq([f.card,v.card],[s.card,s.card]);
  eq([forward.contact.t,quiet.cover.hidden,turn.contact.t],[131.75,144.5,131.75]);
  eq([forward.signals.heard,turn.signals.heard],[turn.signals.noise,forward.signals.noise]);
  eq([forward.confirm.ears.length,quiet.confirm.ears.length,turn.confirm.ears.length],[14,0,14]);
  eq(quiet.signals.changes,[[128.5,'hunt'],[133,'search'],[143,'patrol']]);
  eq(quiet.cover.exit.still-quiet.cover.exit.bar,4*v.plan.hz);
  eq(turn.motion,forward.motion);
  const prefix=common(f,s);eq(common(v,s),prefix);
  const chase=sameRuns(f,v);
  const expected=(list)=>list.map(k=>'step-'+k);
  eq(turn.frames.map(a=>a.label),['half','green',...expected(samples),'contact','lunge-4','lunge-10','lunge-18']);
  eq(turn.frames.filter(a=>a.view).map(a=>a.label),[...expected(controls),'contact']);
  const before=[];
  for(const a of turn.frames){
    if(a.label.startsWith('step-'))eq(a.clock,+a.label.slice(5));
    const q=v.history.packets[a.index];
    if(!a.view)continue;
    eq(a.view.eyes.length,2);eq([q.veil.dark,q.veil.cut],[0,0]);
    if(a.view.words){
      // The hand reads the previous body focus. The words and the ring
      // are drawn with the new one. Do not turn a prompt into a squeeze.
      eq(q.game.focus,{kind:'hide',i:3});
      eq([q.way.drawn.code,q.way.drawn.open,q.way.pulses],['H4',true,0]);
      if(q.clock===7902){
        eq([sample(v,7901).game.focus,q.way.cur],[null,null]);
      }else eq([q.way.cur.code,q.way.cur.open],['H4',true]);
      assert(q.inside.every(e=>e.ahead&&e.whole));
    }
    if(q.phase!=='night')continue;
    const both=a.view.eyes.every(e=>e.head>0);
    before.push({step:q.clock,remaining:turn.contact.step-q.clock,look:q.head.yaw+90,
      inBoth:both,words:!!a.view.words,head:a.view.eyes.map(e=>e.head),
      over:a.view.eyes.map(e=>e.overHead),lost:a.view.eyes.map(e=>e.gone)});
  }
  const visible=before.filter(r=>r.inBoth);
  eq(before.filter(a=>a.words).map(a=>a.step),[7902,7904,7905]);
  const frames=turn.frames.reduce((n,f)=>n+f.count,0);
  const masks=turn.frames.filter(f=>f.view).length;
  const wordMasks=turn.frames.filter(f=>f.view?.words).length;
  eq(frames,turn.frames.length+2*masks+3*wordMasks);
  return {game,tree,package:pack.summary,prefix,results,chase,before,first:visible[0]??null,
    last:visible.at(-1)??null,frames,masks,wordMasks};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [out,...dirs]=process.argv.slice(2);eq(dirname(resolve(out)),resolve('out/work'));assert(out.endsWith('.json'));
  const audit=await compareTurn(dirs),data=Buffer.from(JSON.stringify(audit)+'\n');
  const st=statfsSync('.');assert(st.bavail*st.bsize-data.length>2101248*1024);
  writeFileSync(out,data,{flag:'wx',flush:true});assert(readFileSync(out).equals(data));
  for(const row of audit.results)console.log('VISIT',row.id,row.rules,row.packets,row.frames.length);
  for(const row of audit.before)console.log('VIEW',JSON.stringify(row));
  console.log('TURN',sha(data),audit.frames,audit.masks,audit.wordMasks,audit.prefix.prefix);
}
