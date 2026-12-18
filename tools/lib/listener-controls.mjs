// QA 14. Run with node tools/lib/listener-controls.mjs.
// Each case opens a separate night in the Security office. No placements,
// forced breaks, altered wake times, test-only controller or forced result.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,active,meet,pathTo,corridor,cupboard,record,look,nav,rules,program,hash} from './listener-walk.mjs';
import {near} from './listener-geometry.mjs';
import {audit} from './listener-memory.mjs';

const ear=rules.listener,ready=active/hz;
const at=(v,t)=>{const r=v.history[t/dt];assert.equal(r.t,t);return r;};
const emit=(v,t,kind)=>{
  const events=at(v,t).sounds.filter(e=>e.kind===kind);
  assert.equal(events.length,1,'expected one '+kind+' at '+t);
  return events[0];
};
const round=x=>+x.toFixed(6);
const when=v=>[v.end.t,v.end.why];
const t0=meet/hz;

export function boundary(v,delay,metres=3){
  const h=v.touch;
  const age=ear.memory+dt*(1-Math.ceil(delay/per)),sound=t0-age;
  assert.deepEqual([v.broken,v.seenWake,v.grace],[['J7'],50,55]);
  // The last start of the three-metre case lands ON the previous
  // rules tick. A longer sprint is already underway at the same delay.
  assert([3,7].includes(metres));
  const start=active+delay-metres*hz/rules.player.run;
  const before=at(v,ready-dt);
  if(start>=before.k)assert.deepEqual(before.sounds,[],'not moving yet');
  else assert.equal(emit(v,before.t,'run').reason,'waiting','grace');
  assert.equal(before.lastHeard,null,'heard during grace');
  assert.equal(emit(v,ready,'run').reason,'selected','first eligible sound');
  assert.equal(emit(v,sound,'run').reason,'selected');
  assert.deepEqual([h.t,h.lastFoot,h.gap,h.lastAny,h.lastEmitted,h.lastHeard,h.age],
    [t0,active+delay,meet-active-delay,sound,sound,sound,age]);
  assert.equal(h.state,'open');
  assert(h.close && h.pursuing && h.matching);
  assert.deepEqual([h.caught,h.eligible],[age<=ear.memory,age<=ear.memory]);
  assert.deepEqual(when(v),delay?[t0,'idle']:[ready+6-dt,null]);
  assert(v.history.every(x=>x.k<=h.lastFoot||!x.sounds.length||x.t===sound));
  if(!delay){
    assert.equal(at(v,t0+2*dt).mode,'search');
    assert(!v.history.some(x=>x.caught));
  }
  return {delay,lastFoot:h.lastFoot,stepsStill:h.gap,stillSeconds:round(h.gap/hz),
    heard:h.lastHeard,at:h.t,age:h.age,direct:round(h.direct),path:round(h.path),end:when(v)};
}

export function hideCase(v,late){
  const h=v.touch,r=v.history.find(x=>x.sounds.some(s=>s.kind==='entry'));
  const e=emit(v,r.t,'entry');
  assert.deepEqual([r.t,e.d,e.limit,e.reason],[late?58.5:58.25,(late?250:380)*.01,ear.hearSneak,late?'selected':'outside']);
  assert.equal(nav.hides[e.hide].code,'H8');
  assert.equal(h.lastFoot,3405);
  assert.deepEqual([h.t,h.state,h.mode,h.path,h.matching,h.caught],[58.75,'hidden','search',0,late,late]);
  assert.deepEqual([h.lastAny,h.lastEmitted,h.lastHeard,h.age,h.hide],
    [r.t,r.t,late?r.t:56.75,late ? .25 : 2,late?e.hide:-1]);
  assert(h.age<=ear.memory,'earlier footfall must still count');
  assert.deepEqual(when(v),late?[58.75,'hidden']:[61.75,null]);
  return {entry:r.t,metres:round(e.d),heard:h.lastHeard,age:h.age,spot:h.hide,met: h.t,end:when(v)};
}

// Prove that these are paired trials. Check both complete command streams,
// not just the final position. The one press is on different input samples.
export function sameApproach(a,b){
  const x=program(a),y=program(b),press=q=>q.flatMap((v,i)=>v.use?[i]:[]);
  const [k]=press(x);
  assert.deepEqual([press(x),press(y)],[[k],[k+per]]);
  x[k].use=false;y[k+per].use=false;
  assert.equal(hash(x),hash(y),'not just the cupboard press');
  return k;
}

const route=(x,z,seconds=62)=>({...pathTo([x,z]),end:seconds*hz});
function cart(how){
  const p=route(15.6,11.5);
  look(p,p.arrive+30,p.at,[15.6,10.55],hz,-1.35);
  if(how.startsWith('brush')){
    // Never ask a blocked step to prove motion. Move about 12 cm; a
    // longer approach would deliberately drive the body into the cart.
    const pace=how.slice(6);
    p.moves.push([active-Math.ceil(.12*hz/rules.player[pace]),active,0,-1,pace]);
    return p;
  }
  p.actions.push([p.arrive+2*hz,'grab']);
  if(how!=='carry')p.actions.push([active-10,'throw']);
  if(how==='earlier')p.moves.push([active-2,active-1,-1,0,'run'],[active-1,active,1,0,'run']);
  if(['run','walk','earlier'].includes(how))p.moves.push([active,active+8,-1,0,how==='walk'?'walk':'run']);
  return p;
}
function water(place,pace){
  const p=pathTo([17,11.5]);
  let step;
  if(place==='corridor'){
    // Wait at the office. The ordinary far-job selection now gives J4.
    for(const m of p.moves){m[0]+=43*hz;m[1]+=43*hz;}
    p.arrive+=43*hz;step=p.arrive;
  }else{
    // Let the job be picked before heading back. Reverse the actual
    // office walk edge for edge, then continue to the Lobby bell.
    p.seed=place==='lobby'?38:1;
    const mid=active+p.arrive;
    const back=p.moves.slice().reverse().map(([a,b,x,z,m])=>[mid-b,mid-a,-x,-z,m]);
    const bell=pathTo([24.5,32.4]);
    p.moves.push(...back,...bell.moves.map(([a,b,x,z,m])=>[a+mid,b+mid,x,z,m]));
    step=mid+bell.arrive;
  }
  p.moves.push([step+per,step+2*per,place==='corridor'?-1:1,0,pace]);
  p.end=step+(place==='corridor'?2*hz:4*per);
  return p;
}

function suite(){
  const logs=[],ids=new Set();
  let total=0,nBody=0,nRule=0,caught=0,out=0,selected=0,stale=0;
  const cases={},ages={};
  function run(section,label,p){
    const data=record(p),v=audit(data),h=v.end;
    assert.deepEqual(v.failures,[],section+' '+label);
    assert(!ids.has(p.seed+':'+data.commands),'duplicate case');
    ids.add(p.seed+':'+data.commands);
    const c=cases[section]??={runs:0,caught:0};
    total++;c.runs++;nBody+=data.trace.feet.length;nRule+=v.history.length;
    if(h.caught){
      assert(h.age!==null && h.age>=0 && h.age<=ear.memory && h.matching && h.pursuing && h.close);
      caught++;c.caught++;ages[h.age]=(ages[h.age]??0)+1;
    }
    for(const x of v.history){
      if(x.close && x.pursuing && x.age!==null && x.age>ear.memory)stale++;
      if(x.best?.personal)selected++;
      if(x.sounds.some(s=>s.personal&&s.reason==='outscored'))out++;
    }
    logs.push([section,label,p.seed,data.commands,hash(data.trace),when(v)]);
    return {v,rows:data.trace.rows,feet:data.trace.feet};
  }

  const stops=[];
  for(let d=0;d<=2*per;d++){
    const {v,feet}=run('stop',d,corridor(d));
    const h=boundary(v,d),[start,end]=corridor(d).moves.at(-1);
    assert.equal(end-start,45);
    near(feet[start][1]-feet[end][1],3,'same three-metre sprint');
    near(feet[end][1],14);near(feet[end][2],11.5);
    assert(feet.slice(end+1).every(b=>b[3]==='still'&&b[1]===feet[end][1]&&b[2]===feet[end][2]));
    if(d)assert.deepEqual([h.direct,h.path],[stops[0].direct,stops[0].path]);
    stops.push(h);
  }
  const long=stops.filter(h=>h.end[1] && h.stepsStill>hz*ear.memory);
  assert.deepEqual(long.map(h=>h.delay),Array.from({length:per-1},(_,i)=>i+1));
  console.log('same sprint, stops',JSON.stringify([0,1,15,16,30].map(d=>stops[d])));
  console.log('caught after physical stillness longer than memory',long.length,'of',stops.length);

  for(const offset of [-2,-1,0]){
    const p=corridor(0),k=meet+offset*per;
    p.moves.push([k-2,k-1,-1,0,'sneak'],[k-1,k,1,0,'sneak']);
    const {v}=run('sneak',offset,p),e=emit(v,k/hz,'sneak');
    assert.deepEqual([e.reason,v.touch.lastEmitted,v.touch.lastHeard,v.end.why],
      [offset?'outside':'selected',k/hz,offset?ready:t0,offset?null:'travel']);
    console.log('sneak at',k/hz,'range before motion',round(e.d),e.reason,when(v));
  }

  for(const mode of ['carry','still','walk','run','earlier','brush sneak','brush walk','brush run']){
    const {v,rows,feet}=run('cart',mode,cart(mode));
    if(mode.startsWith('brush')){
      const silent=mode.endsWith('sneak'),r=at(v,ready);
      assert.deepEqual([r.best?.kind,r.lastHeard],[silent?undefined:'knock',silent?null:ready]);
      assert.deepEqual(rows.flatMap(x=>x.told.filter(e=>e.type==='bump').map(e=>e.what)),silent?[]:['N12']);
    }else{
      const index=nav.noise.findIndex(m=>m.code==='N12');
      assert.equal(feet[active-11][5],index);
      if(mode==='carry'){
        assert.equal(feet.at(-1)[5],index);
        assert(!v.touch && !v.history.some(h=>h.best));
      }else{
        assert.equal(feet[active][5],-1);
        const r=at(v,ready+dt);
        assert.deepEqual([r.best.kind,r.best.personal],['thrown',false]);
        assert.deepEqual(rows.flatMap(x=>x.told.filter(e=>e.type==='thrown').map(e=>e.what)),['N12']);
        if(mode==='run'||mode==='earlier')assert.equal(emit(v,r.t,'run').reason,'outscored');
        assert(v.touch);
        assert.equal(v.touch.lastAny,r.t);
        assert.equal(v.touch.lastHeard,mode==='earlier'?ready:null);
        assert.deepEqual(when(v),mode==='earlier'?[57.5,'idle']:[61.75,null]);
      }
    }
    console.log('cart',mode,v.end.lastHeard,'nearest first contact',v.touch&&round(v.touch.direct),when(v));
  }

  for(const [code,x,z] of [['N8',32,1.7],['N27',24.5,32.4]])for(const pace of ['still','walk','run']){
    const p=route(x,z,66);
    look(p,p.arrive+30,p.at,[x,z-1]);
    p.actions.push([active,'use']);
    if(pace!=='still')p.moves.push([active,active+9,1,0,pace]);
    const {v,rows}=run('lure',code+' '+pace,p);
    const on=v.history.filter(h=>h.best?.kind==='lure');
    assert.equal(on.length,Math.min(rules.hand.lure[code]/dt,(v.end.t-ready)/dt));
    assert(on.every((r,j)=>r.t===ready+(j+1)*dt && !r.best.personal));
    assert(!v.history.some(h=>h.lastHeard!==null||h.caught));
    if(pace==='run')assert.equal(emit(v,ready+dt,'run').reason,'outscored');
    assert.deepEqual(rows.flatMap(r=>r.told.filter(e=>e.type==='lure').map(e=>e.what)),[code]);
    console.log('lure',code,pace,'selected',on.length,'contact',v.touch?.t??null,when(v));
  }

  // H8 before, at and after the hearing boundary, including capture
  // while entering. Early and late below are a separate matched pair.
  for(const fresh of [false,true])for(const delay of [3,4,5,6,7]){
    const p=route(13.4,11.5,61),use=active+45+per*delay;
    look(p,p.arrive+30,[10.4,11.5],[10.45,10.5]);
    p.moves.push([active,active+45,-1,0,'run']);
    if(fresh)p.moves.push([use-2,use-1,-1,0,'run'],[use-1,use,1,0,'run']);
    p.actions.push([use,'use']);
    const {v}=run('entry',[fresh,delay],p);
    const entry=v.history.find(h=>h.sounds.some(e=>e.kind==='entry'));
    if(fresh && delay===7){
      assert.equal(entry,undefined);assert.equal(v.end.why,'getting in');
    }else{
      const e=emit(v,entry.t,'entry');
      assert.equal(e.d,[500,380,250,170,0][delay-3]*.01);
      assert.equal(e.reason,delay<5?'outside':'selected');
      assert.equal(v.end.why,delay<5?null:'hidden');
      if(fresh && delay<5)assert(!v.touch.matching && v.touch.age<=ear.memory);
    }
    console.log('entry',delay,fresh?'footfall':'still',entry?.t??null,v.touch.age,when(v));
  }
  const pulse=sameApproach(cupboard(0),cupboard(per));
  for(const late of [false,true]){
    const {v}=run('paired',late,cupboard(late?per:0));
    console.log('press',pulse+(late?per:0),JSON.stringify(hideCase(v,late)));
  }

  for(const [seed,job,scale] of [[3,'J8',rules.noise.maskHear],[4,'J9',rules.noise.paHear],
    [78,'J2',rules.noise.maskHear],[22,'J10',1],[38,'J12',1]]){
    const {v,rows}=run('mask',job,{...corridor(1),seed});
    assert.deepEqual(v.broken,[job]);
    const e=emit(v,ready,'run');
    // The graph part is in integer cm, the player's partial link is not.
    const [n,,,hop]=rows[active/per].guard;
    assert.deepEqual([rows[active/per-1].node,n,hop[0]],[403,2085,2205]);
    assert.equal(e.d,1538*.01+hop[2]);assert.equal(e.limit,ear.hearRun*scale);
    assert.equal(e.reason,scale===1?'selected':'outside');
    assert.equal(v.end.lastHeard,scale===1?ready+dt:null);
    assert.equal(v.end.caught,scale===1);
    console.log('fault',seed,job,e.d,e.limit,e.reason,when(v));
  }
  for(const place of ['dry','lobby','corridor'])for(const pace of ['sneak','walk','run']){
    const {v,rows}=run('water',place+' '+pace,water(place,pace));
    const wet=rows.filter(r=>r.cues.some(e=>e.what==='steps'&&e.wet));
    assert.deepEqual(v.broken,[{dry:'J7',lobby:'J12',corridor:'J4'}[place]]);
    assert.equal(wet.length,{dry:0,lobby:17,corridor:22}[place]);
    assert(wet.every(r=>nav.rooms[nav.room[r.guard[0]]].id===place));
    const e=emit(v,v.end.lastEmitted,pace);
    const base={sneak:ear.hearSneak,walk:ear.hearWalk,run:ear.hearRun}[pace];
    assert.equal(e.limit,base*(pace==='run'||place==='dry'?1:rules.noise.water));
    console.log(place,pace,wet.length,'wet cues; final radius',e.limit,e.reason);
  }
  console.log(JSON.stringify({total,nBody,nRule,caught,ages,stale,selected,out,cases,sha:hash(logs)}));
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)suite();
