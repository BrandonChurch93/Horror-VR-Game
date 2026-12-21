// R515. node tools/lib/amphora-reversal.mjs
// Two fixed controller tapes. For each ruleset, run once without a tap
// and once with it in a fresh process. No game writes, extra inputs,
// browser, forced encounter, or changes to movement or collision settings.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {install,source,tap,asModule,checked} from './amphora-variant.mjs';
const eq=assert.deepEqual,file=fileURLToPath(import.meta.url);
const norm=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const close=(x,y)=>assert(Math.abs(x-y)<1e-8,JSON.stringify([x,y]));
const r=x=>+x.toFixed(6);
const [which,level,...extra]=process.argv.slice(2);eq(extra,[]);
const expected=[
  ['a03096d00c96594006ec81f2cd6076b91ee2a7f35ebf31c0bb306c045a415fea',
   '7aa1140d739aeb0e3a9cf90ce5df942688f18af5e8a2a34e520e46ab2fbb9bc6'],
  ['37ca70bfc4d6905ba50ec3fd6bc6b8b3dc010a1ea7371efcd6ee8f103edba5cd',
   'ffb37d68363b3ddb2b57d0ad06454f126f5f412be54c5be846ae971671746bdf']
];
checked('src/game/session.js','a59f0b579615292a287e9ffda1d947e9fa75caf914fedc3b8f306c3338c8d0b6');
if(!which){
  const results=[];
  for(const id of ['game','return']){
    const run=mode=>JSON.parse(execFileSync(process.execPath,[file,id,mode],
      {maxBuffer:12e6,encoding:'utf8',stdio:['ignore','pipe','inherit']}));
    const plain=run('plain'),{runs,account,units}=run('observe');
    eq(runs,plain.runs,'observer changed the run: '+id);
    results.push(runs);
    for(const [i,{keys,...record}] of runs.entries()){
      console.log('Matched',id,JSON.stringify(record));
      console.log('Path',id,record.mode,JSON.stringify(account[i]));
    }
    console.log('Unit',id,JSON.stringify(units));
  }
  for(const [i,a] of results[0].entries()){
    const b=results[1][i];
    eq(a.commands,b.commands);
    const first=a.keys.findIndex((h,j)=>h!==b.keys[j]);eq(first,131);
    // The dark test adds one decision before the catch. Compare the same
    // subrange, not just the full hashes of two differently long streams.
    eq([a.inputs,a.track],[b.prefixInputs,b.prefixTrack]);
    eq([a.over.length,b.over.length],[i===0?7:4,0]);
    console.log('Difference',a.mode,'first changed decision index',first,
      'common control steps',a.end[0],'contact',a.contact.t,b.contact.t);
  }
}else{
  assert(['plain','observe'].includes(level));
  const trial=which==='return',observed=level==='observe';
  install(which,observed);
  // All simulation dependencies must be imported AFTER installation.
  const {twin,cases}=await import('./amphora-defend.mjs');
  const {engine}=await import('./egress-controls.mjs');
  const {follow}=await import('./dock-handoff.mjs');
  const {hash,hz,per,dt,rules,world,sim}=await import('./listener-walk.mjs');
  const {topSpeeds}=await import('../../src/game/session.js');
  const {createSim}=await import('../../src/sim/night.js');
  eq(createSim.toString().includes('R515, a candidate'),trial);
  eq(createSim.toString().includes('observedStep'),observed);
  const ceiling=topSpeeds(rules),limits=rules.stage.follow;
  const {IP,IX,WT,X,Y}=world;
  const point=u=>[X[u],Y[u]],hop=(u,v)=>u===v?null:sim.nextHop(u,v);
  const edge=(u,v)=>{
    for(let j=IP[u];j<IP[u+1];j++)if(IX[j]===v){assert(WT[j]>0);return WT[j];}
    assert.fail('not an edge '+u+' to '+v);
  };
  const state=c=>[c.node,c.tgt??null,c.budget??0];
  function place([u,v,b]){
    assert(b>=0);
    if(!b)return point(u);
    assert(v!==null&&v!==u);
    const f=hop(u,v),s=b/edge(u,f);assert(s<1);
    return point(u).map((x,i)=>x+s*(point(f)[i]-x));
  }
  // Price the path from actual endpoints. A different bearing means
  // travelling back first. Never assume the old progress fits onto the
  // first new edge. Count unused distance on arrival separately.
  function price([i,target,speed,seconds,a,b,arrived]){
    const [u,v,paid]=a,[dest,w,left]=b,allow=speed*seconds;
    assert(speed>0&&Number.isInteger(target)&&target>=0);eq(seconds,dt);
    const prev=paid?hop(u,v):null,next=hop(u,target);
    const turn=paid>0&&prev!==next;
    const part=turn&&trial&&paid>allow;
    let back=turn?paid:0,forward=0;
    const cost=[];
    if(part){
      eq([dest,w,arrived],[u,v,false]);close(left,paid-allow);
      back=paid-left;
    }else{
      eq(w,target);eq(arrived,dest===target);
      for(let node=u;node!==dest;){
        const to=hop(node,target);
        assert(to!==null&&cost.length<24);
        cost.push(edge(node,to));node=to;
      }
      if(arrived)eq(left,0);
      forward=cost.reduce((total,x)=>total+x,0)+left-(turn?0:paid);
      assert(forward>=-1e-8);
    }
    const walked=back+forward,change=norm(place(a),place(b));
    const charged=part?back:turn&&!trial?forward-paid:walked;
    if(arrived)assert(charged<=allow+1e-8);else close(charged,allow);
    if(trial)assert(walked<=allow+1e-8&&change<=walked+.001);
    const type=part?'partial':turn?(target===u?'origin':'other'):
      paid&&v!==target?'same':'steady';
    return {i,type,target,prev,next,node:u,dest,paid:r(paid),left:r(left),arrived,cost:cost.map(r),
      allowed:r(allow),back:r(back),forward:r(forward),walked:r(walked),change:r(change)};
  }
  // The guard is nearest a link, not necessarily on the point used for
  // aim. Recompute both distances. On one link the game uses straight
  // distance. On different links test all endpoint combinations.
  function address(c,p,pos){
    const [u,v,b]=state(c),z=p.node,h=p.hop;
    const a=b?hop(u,v):null,e=norm(pos,[p.px,p.py]);
    const same=b&&h&&((u===z&&a===h[0])||(u===h[0]&&a===z));
    const starts=b?[[u,b],[a,edge(u,a)-b]]:[[u,0]];
    const ends=h?[[z,h[2]],[h[0],h[1]-h[2]]]:[[z,0]];
    const d=same?e:Math.min(...starts.flatMap(([x,j])=>ends.map(([y,k])=>j+k+sim.dist(x,y))));
    close(e,c.eP);close(Math.max(d,e),c.dP);
  }

  async function read(p,i){
    const env=await engine(),keys=[],over=[],track=[],frames=createHash('sha256');
    const until=cases[p.mode].caught*hz+1;
    const stats=ceiling.map(()=>({checked:0,wake:0,peak:0,lag:0,overNear:0,frozen:0}));
    const rows=[],charges=[],contacts=[],rounded=[];
    let last=null,previous,contact,bodySteps=0;
    if(observed)eq(globalThis[tap].length,0);
    function sample(g){
      const s=g.session,b=g.body.state,k=b.steps;
      if(!s||k===last?.k)return;
      eq(k,last?last.k+1:0);
      const guard=[b.x,b.z],n=s.night,t=n.t,old=last;
      last={k,guard};
      if(!k)return;
      const tick=Math.floor((k-1)/per),first=(k-1)%per===0;
      eq(t,tick*dt);bodySteps++;
      track.push([k,b.x,b.z,b.pace,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch]);
      if(first){
        const actors=n.C.map(c=>({id:c.id,state:state(c),awake:c.awake,pos:n.posOf(c),lit:!!c.lit,
          mode:c.mode,sees:!!c.sees,euclidean:c.eP,path:c.dP}));
        const calls=observed?globalThis[tap].splice(0):[];
        eq(new Set(calls.map(a=>a[0])).size,calls.length);
        eq(tick,rows.length);
        for(const call of calls){
          const j=call[0],sum=price(call);
          eq(call[5],actors[j].state);
          if(previous)eq(call[4],previous[j].state);
          charges.push({t,...sum});
        }
        for(const [j,c] of actors.entries()){
          close(norm(c.pos,place(c.state)),0);
          if(observed&&previous&&!calls.some(a=>a[0]===j))eq(c.state,previous[j].state);
          if(!previous?.[j].awake||!c.awake)continue;
          const d=norm(c.pos,previous[j].pos);
          const speed=j?ceiling[j]:c.mode==='patrol'?rules.statue.patrol:
            c.mode==='search'?rules.statue.patrol*1.5:rules.statue.chase;
          if(d>speed*dt+.001)over.push([t,c.id,r(d),r(speed*dt)]);
        }
        previous=actors;keys.push(hash(actors));rows.push({k,t,actors});
        if(k>17476){
          const c=n.C[0],h=s.inputs[tick];
          eq([h.x,h.y,n.P.px,n.P.py],[...old.guard,...old.guard]);
          assert(c.awake&&t>=c.graceUntil&&n.P.hidden<0&&n.P.entering<=0);
          address(c,n.P,actors[0].pos);
          const caught=!!(!c.lit&&c.sees&&c.eP<=rules.catchR&&c.dP<=rules.catchR+1.2);
          eq(caught,n.result.caughtBy==='statue');
          const q=s.creature(0,0),root=[q.x,q.z];
          contact={t,caught,lit:c.lit,sees:c.sees,mode:c.mode,
            straight:r(c.eP),path:r(c.dP),drawn:r(norm(root,old.guard)),
            afterBody:r(norm(actors[0].pos,guard)),guardStep:r(norm(guard,old.guard))};
          if(caught)contacts.push(t);
        }
      }else if(observed)eq(globalThis[tap],[]);
      const witness=[k,t,r(b.x),r(b.z)];
      const spans=n.C.map((c,j)=>{
        const start=s.creature(j,0),end=s.creature(j,1);
        const raw=s.ruledCreature(j,1);
        witness.push(+!!raw.awake,+!!raw.lit,r(raw.x),r(raw.z),r(end.x),r(end.z),r(end.up));
        if(!j&&first&&contact){
          contact.endRoot=r(norm([end.x,end.z],guard));
          contact.endLag=r(norm([end.x,end.z],rows.at(-1).actors[0].pos));
        }
        const a=[start.x,start.z],z=[end.x,end.z],travel=norm(a,z);
        if(old.spans)close(norm(a,old.spans[j].z),0);
        close(travel*hz,Math.hypot(start.vx,start.vz));
        const m=stats[j],row=rows.at(-1).actors[j];
        if(first)row.start=a;
        if(c.awake&&start.up>0)m.wake++;
        if(c.awake&&start.up===0){
          m.checked++;m.peak=Math.max(m.peak,travel*hz);
          assert(travel*hz<=ceiling[j]*limits.most+1e-8);
          if(!j&&c.lit){close(travel,0);m.frozen++;}
          // Only measure completed intervals. The catch hands control
          // to the lunge before the last interval is drawn in full.
          if(k%per===0){
            const lag=norm(z,row.pos);
            assert(lag<=limits.lag+1e-8);
            m.lag=Math.max(m.lag,lag);if(lag>limits.near)m.overNear++;
            row.distance=r(norm(row.start,z));row.lag=r(lag);
            close(norm(row.pos,[raw.x,raw.z]),0);
          }
        }
        return {a,z,up:start.up,v:[start.vx,start.vz]};
      });
      rounded.push(witness);
      frames.update(JSON.stringify([k,spans])+'\n');last.spans=spans;
    }
    function makeHands(o){
      const a=env.api.makeHands(o);return {...a,rest(...args){sample(o.game);return a.rest(...args);}};
    }
    function makeWay(o){
      const a=env.api.makeWay(o);return {...a,frame(...args){sample(o.game);return a.frame(...args);}};
    }
    const s=follow({...env,api:{...env.api,makeHands,makeWay}},p.payload.rows);
    const at=trial&&i?328:cases[p.mode].caught;
    eq([bodySteps,rows.length,hash(track),s.commands,hash(s.beats)],
      [s.end[0],s.beats.length,s.track,p.commands,expected[+trial][i]]);
    eq(s.end,[at*hz+1,at,'free',-1,false]);
    const unresolved=trial&&!i;
    eq(contacts,unresolved?[]:[at]);
    eq([s.result.alive,s.result.tCatch,!!s.result.win],[unresolved,unresolved?-1:at,false]);
    if(unresolved)eq([s.result.reason,s.end[0]],['',p.end]);
    const marks=i?[325.5,327.5,327.75]:[337.75,338,338.25,338.5,338.75];
    const motion=marks.map(t=>{
      const c=rows[t/dt].actors[0],a=rows[t/dt-1].actors[0];
      return [t,r(norm(a.pos,c.pos)),c.distance??null,c.lag??null,c.lit];
    });
    if(!i)eq(motion[1].slice(1),trial?[.798189,.45,.348189,false]:[1.722601,1,.722601,false]);
    const log={mode:p.mode,commands:s.commands,bodySteps,decisions:rows.length,
      track:s.track,inputs:s.inputs,prefixTrack:hash(track.slice(0,until)),
      prefixInputs:hash(s.beats.slice(0,Math.ceil(until/per)).map(b=>b.input)),
      rules:hash(s.beats),state:hash(s.state),poses:hash(rows),draw:frames.digest('hex'),
      result:hash(s.result),end:s.end,contact,over,keys,motion,owner:hash(rounded),
      stats:stats.map(m=>({...m,peak:r(m.peak),lag:r(m.lag)}))};
    const types={},witness={};
    for(const a of charges){
      types[a.type]=(types[a.type]??0)+1;
      if(a.type!=='steady'&&!(a.type in witness))witness[a.type]=a;
    }
    const detail={count:charges.length,types,sha:hash(charges),witness,
      turn:charges.filter(a=>a.i===0&&[338,338.25].includes(a.t))};
    return {log,detail};
  }
  const runs=[],account=[];
  for(const [i,p] of twin().entries()){
    const {log,detail}=await read(p,i);runs.push(log);account.push(detail);
  }
  // Exercise boundaries in the actual function, not in the recorder.
  // Expose the closure in a disposable module only. No game route.
  const units=[];
  if(observed){
    const marker='return { runNight, openNight, dist, eu,';
    const src=source(which);eq(src.split(marker).length,2);
    const {createSim}=await import(asModule(src.replace(marker,'return { advance, runNight, openNight, dist, eu,')));
    const {advance}=createSim(world);
    const u=3789,v=5515,w=3776,f=hop(u,v);
    eq([f,hop(u,w)],[3891,3788]);
    const slow=rules.statue.patrol,small=slow*dt,fast=rules.statue.chase;
    const start={node:u,tgt:v,budget:small*2};
    assert(start.budget<edge(u,f));
    const run=(name,c,target,speed)=>{
      const a=state(c),done=advance(c,target,speed,dt);
      const d=price([0,target,speed,dt,a,state(c),done]);units.push([name,d.type,d.dest,d.left,d.arrived]);
      return d;
    };
    const c={...start};
    run('partial',c,w,slow);
    if(trial){
      eq(state(c),[u,v,small]);run('exact',c,w,slow);eq(state(c),[u,w,0]);
      run('forward',c,w,slow);eq(state(c),[u,w,small]);
    }
    const origin={...start};run('back to origin',origin,u,slow);
    if(trial){eq(state(origin),[u,v,small]);run('arrive',origin,u,slow);}
    eq(state(origin),[u,u,0]);
    const same={...start,budget:small};run('same edge',same,f,slow);eq(state(same),[u,f,small*2]);
    const whole=run('full reversal',{...start},w,fast);
    if(trial)eq([whole.dest,whole.back,whole.forward],[u,.6,.2]);
  }
  process.stdout.write(JSON.stringify({runs,account,units}));
}
