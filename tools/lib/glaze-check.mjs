// R712. Compare the actual two browser visits with a controller-only
// replay of the installed night. The post-impact watch is an additional
// tape, never a camera correction to the player's ordinary walk.
// node tools/lib/glaze-check.mjs ROOT PREFIX pair|walk|both
import ok from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {contact,dawn} from './glaze-live.mjs';
import {program,collect,versions} from './glaze-run.mjs';
import {route} from './amphora-live.mjs';
import {driver} from './van-xr-live.mjs';
import {fixture} from './vessel-load.mjs';
import {follow} from './dock-handoff.mjs';
import {hash,hz,per,rules,map,nav,sim} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=ok.deepStrictEqual,plain=o=>JSON.parse(JSON.stringify(o));
const decision=Math.ceil(contact/per)*per;
const words=hz*(rules.stage.dawn.doors+rules.stage.dawn.words);
const ready=words+XR.words.startAfter*hz;
const [pot,other]=map.noise.slice(21,23);
eq([contact,decision,dawn,words,ready,pot.code,other.code],[11528,11535,43186,390,450,'N22','N23']);
function packet(v,p,version){
  const {log,shots,first:f,interruption:hit}=v,n=p.rows.length,turn=p.mode==='turn';
  eq([v.stop,v.device,v.before,v.errors,v.failed,v.blocked],
    [null,'Meta Quest 3',{phase:'title',night:0},[],[],[]]);
  const input=[...p.rows,...p.extra];
  eq([v.mode,v.eye,v.iwer,v.commands,v.query,v.program,v.summary,v.script,log.length],
    [p.mode,640,driver,hash(input),p.query,p.program,versions[version],versions[version].js,input.length]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,1,0,0,null,'office',[],null]);
  eq(hash(input.slice(0,p.prefix)),p.original);
  if(turn)eq([hit.i,hit.step,hit.phase,hit.result.win,hit.result.reason,hit.result.caughtBy],
    [n-1,dawn,'dawn',false,'jobs left broken',null]);
  else eq(hit,null);
  eq(shots.map(s=>s.step),p.marks);
  const seen=new Map(shots.map(s=>[s.index,s]));
  eq(seen.size,shots.length);
  let elapsed=-hz,count=log[0].count;
  const zero=log[2].clock;ok(zero>=hz&&count>0);
  for(const [i,r] of log.entries()){
    const j=i-n,age=p.ages[j],s=seen.get(i),at=version+' '+p.mode+' packet '+i;
    const row=input[i],next=turn&&i>=log.length-2,over=turn&&i>=n-1&&!next;
    eq(r.controls,plain(row),at+' controls');elapsed+=row.n;
    if(j<0)eq([p.timeline[i].i,p.timeline[i].k],[i,elapsed],at);
    else eq(elapsed,dawn+age,at);
    const step=next?age-ready:over?dawn:Math.max(0,elapsed),asked=step+(next?dawn:0);
    const phase=i<2?'title':over?age>=words?'title':'dawn':'night';
    eq([r.i,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.phase],
      [i,zero+elapsed,count,step,asked,asked,phase],at+' clocks');
    const night=i<2?0:next?2:1;
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light,r.night,r.started],
      ['VR sticks and hands','visible',true,2,2,'quest','right',night,night],at);
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.seed,r.catch],[ticks-Number(over),Math.max(0,ticks-1)*rules.dt,
        over?hit.result:null,night,null],at+' rules');
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(!s){count++;continue;}
    eq([s.step,s.clock,s.age,s.label,s.draw.step,s.draw.mode,s.draw.eyes.length],
      [step,r.clock,age,'step-'+step,step,'moving',2],at+' exposure');
    const want=['live'];
    if(phase==='night'&&!next){
      want.push('held');
      if(step<=11615){
        want.push('empty');
        if(version==='trial'){
          if(step===contact)want.push('intact');
          want.push('noCast');
        }
      }
      want.push('again');
    }
    eq(s.frames.map(a=>a.mode),want,at);
    eq(s.frames[0].draws,r.draws,at);
    const originals=new Map();
    for(const a of s.frames){
      eq([a.frame,a.draws.error,a.draws.omit,a.draws.skipped,a.gl.length],[count++,0,false,0,2],at);
      ok(a.draws.canvas>0);
      if(a.copy!==null){
        const b=originals.get(a.copy);ok(b&&b.copy===null);eq(a.gl,b.gl,at);eq(a.rgb,b.rgb,at);
      }
      originals.set(a.mode,a);
    }
    if(want.length>1)eq(originals.get('held').rgb,originals.get('again').rgb,at+' restoration');
  }
  const last=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [last.phase,last.rule,last.t,last.result,last.player,last.actors]);
  return {packets:log.length,firstSteps:p.last,shots:shots.length,frames:shots.reduce((a,s)=>a+s.frames.length,0),
    controls:v.commands,renderer:v.card,interruption:hit?.phase??null,through:[last.night,last.game.steps]};
}

function clay(v,q,version){
  const noisy=v.mode!=='soft',rows=[],grip=[],poses=new Map();
  const kind=version==='trial'?'amphora':'shatter';
  for(const r of v.log){
    if(r.phase!=='night')continue;
    const step=r.game.steps,down=noisy&&r.night===1&&step>=contact;
    eq(r.pottery.length,2);
    for(const [i,o] of r.pottery.entries()){
      const m=i?other:pot,broken=down&&!i;
      eq([o.i,o.code,o.kind,o.x,o.z,o.name,o.canThrow,o.air,o.knock,o.on,o.shardsOn],
        [21+i,m.code,'shatter',m.x,m.y,m.name,false,false,.45,m.on,m.shards??m.on]);
      eq([o.as,o.drawn,o.pieces],['copy',broken?'broken':'standing',
        broken?{as:'shape',at:[m.x,m.shards,m.y]}:null],m.code+' at '+step);
    }
    rows.push([r.night,step,r.pottery[0].drawn,r.pottery[1].drawn]);
    if(r.night===2)continue;
    if(step>=q.north&&step<q.clear)poses.set(step,[r.game.x,r.game.z]);
    if(step>=q.grasp&&step<=q.request){
      const c=r.cur;
      eq([r.controls.n,r.controls.left.buttons[1],r.game.phase,c.code,c.open,c.held,c.spent,c.need],
        [1,1,'free','H17',true,true,step===q.request,XR.way.pull]);
      grip.push([step,r.hand,c.d]);
    }
  }
  for(const s of v.shots){
    const r=v.log[s.index],down=noisy&&r.night===1&&s.step>=contact;
    const [a,b,c]=s.props;
    eq([a.kind,b.kind,c.kind,a.code,b.code,c.code,a.shown,b.shown,c.shown],
      [kind,kind+'_broken','shatter','N22','N22/broken','N23',!down,down,true],'copy '+s.step);
    const active=down?b:a;
    eq(active.at,[pot.x,down?pot.shards:pot.on,pot.y]);
    eq(s.parts.length,version==='trial'?2:1);
  }
  const start=rows.find(r=>r[2]==='broken')?.[1]??null;
  eq(start,noisy?contact:null);
  eq(grip.map(a=>a[0]),Array.from({length:13},(_,i)=>q.grasp+i));
  const travel=1000*(grip[0][1][2]-grip.at(-1)[1][2]);
  ok(Math.abs(travel-q.mm)<.001);eq(grip.at(-1)[2],XR.way.pull);
  const hidden=v.log.find(r=>r.game.steps===q.hidden&&r.night===1);
  eq([hidden.game.phase,hidden.player.hidden],['hidden','H17']);
  const nearest=Math.min(...[...poses.values()].map(([x,z])=>Math.hypot(x-pot.x,z-pot.y)));
  ok(nearest<=.45);
  return {start,nearest,potStates:hash(rows),grip:hash(grip),travel,request:q.request,hidden:q.hidden,
    reset:rows.find(r=>r[0]===2)??null};
}

// The historical controller fixture faces the opening on free -> entering.
// src/xr/index.js does that on entering -> hidden. Verify BOTH directions
// at each affected tick, rather than widening a tolerance on beam angles.
// The two real browser visits must still agree on the entire input stream.
function entryAngles(v,ref,q){
  const rows=new Map();
  for(const [start,hide,torch] of [[2280,7,true],[q.startIn-1,16,false]]){
    const a=start/per,end=(start+5*per)/per;
    eq(v.beats[a].input.hide,hide);
    eq([v.beats[end+1].phase,ref.beats[end+1].phase],['hidden','hidden']);
    const heading=t=>[t.input.fx,t.input.fy];
    const before=heading(v.beats[a]),after=heading(ref.beats[end+1]);
    ok(Math.hypot(...before.map((x,j)=>x-after[j]))>1);
    for(let i=a+1;i<=end;i++){
      const b=v.beats[i],r=ref.beats[i];
      eq([b.phase,r.phase,b.input.flash,r.input.flash],['entering','entering',torch,torch]);
      for(const [dir,expected] of [[heading(b),before],[heading(r),after]])
        ok(Math.hypot(...dir.map((x,j)=>x-expected[j]))<1e-6);
      rows.set(i,[i*per,hide,heading(b),heading(r)]);
    }
  }
  eq(rows.size,10);eq(v.beats.filter(b=>b.phase==='entering').length,10);
  return rows;
}
// As in amphora-replay, resolve each side of the J7 navigation boundary
// from its own poses. Test the sound node, guard, Listener range, music
// distance and heart warning, including the single differing footstep.
function atCase(n,b,i,node){
  const w=b.witness,c=n.C[2];
  eq([n.t,n.P.node,n.P.px,n.P.py,c.dP,plain(n.sounds)],[w.t,node,...w.guard,w.dist,w.sound]);
  ok(Math.hypot(n.P.px-58.5,n.P.py-23.2)<1e-6);
  if(i===459)eq([w.t,w.sound],[114.75,[{node,r:2.5,loud:false,byPlayer:true,hide:-1,what:'sneak',self:true}]]);
  if(i<=528){
    const [m,h]=b.sounds,far=+c.dP.toFixed(2),within=n.musicR(c);
    eq([m.what,m.near,h.what,h.near],['music',[{who:'listener',far,within}],'heartbeat',+(1-far/within).toFixed(2)]);
  }
  return [i,node,w.dist,w.guard,w.sound,b.sounds.slice(0,2)];
}
function compareTick(b,r,i,angles,edge,stats){
  const visit=(x,y,path)=>{
    if(x===y)return;
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      eq([Array.isArray(x),Object.keys(x).sort()],[Array.isArray(y),Object.keys(y).sort()],path);
      for(const k of Object.keys(x))visit(x[k],y[k],path+'.'+k);
      return;
    }
    ok(Number.isFinite(x)&&Number.isFinite(y),i+' '+path);
    const d=Math.abs(x-y);
    if(angles.has(i)&&['input.fx','input.fy'].includes(path))return;
    if(edge){
      if(path==='witness.dist')return;
      if(i===459&&path==='witness.sound.0.node')return eq([x,y],[4582,4583]);
      if(i<=528&&['sounds.0.near.0.far','sounds.1.near'].includes(path))return;
    }
    const jar=/^(input\.throws\.0\.[xy]|jar\.[012])$/.test(path);
    if(path.startsWith('input.throws.'))eq(i,131);
    if(!jar)ok(/^(input\.(x|y|fx|fy|fh|fup)|witness\.(guard\.[01]|dist))$/.test(path),path+' '+i);
    ok(d<(jar?2e-7:1e-5),path+' '+i+' '+d);
    stats[path]=Math.max(stats[path]??0,d);
  };
  for(const k of Object.keys(r))visit(b[k],r[k],k);
}
function actions(v,ref,q){
  const noisy=v.mode!=='soft',turn=v.mode==='turn';
  const actions=[],noises=[],pair=[],changes=[];
  eq(v.beats.length,ref.beats.length);
  const night=()=>sim.openNight(structuredClone(rules),null,1,{tell:true});
  const n=night(),other=night(),angles=entryAngles(v,ref,q),cells=[],drift={};
  for(const [i,t] of v.beats.entries()){
    const k=i*per,w=t.witness,at=v.mode+' at '+k;
    const original=plain(ref.beats[i]);
    ok(!n.done&&!other.done);n.tick(structuredClone(t.input));other.tick(structuredClone(original.input));
    const edge=i>=459&&i<=736;
    if(edge)cells.push([atCase(n,t,i,4582),atCase(other,original,i,4583)]);
    compareTick(t,original,i,angles,edge,drift);
    const c=n.C[2],down=noisy&&k>=decision;
    eq([t.step,t.rule,w.t,c.id],[k,n.step,n.t,'listener']);
    eq([w.mode,w.node,w.last,w.heard,w.hide,w.hidden,w.entering,t.events,w.sound],
      [c.mode,c.node,c.last,c.heardAt,c.heardHide,n.P.hidden,n.P.entering,plain(n.told),plain(n.sounds)],at);
    eq(t.ceramics,[[21,'N22',down,false,n.nmDone[21]],[22,'N23',false,false,n.nmDone[22]]],at);
    if(k<q.north||k>=q.end)continue;
    eq([t.input.bumps,t.input.throws,t.holding],[noisy&&k===decision?[21]:[],[],-1],at);
    if(c.heardAt===n.t)noises.push([k,c.last,c.heardHide,w.sound.map(s=>s.r)]);
    for(const e of t.events)actions.push([k,e.type,e.who??e.what??null]);
    if(changes.at(-1)?.[1]!==c.mode)changes.push([k,c.mode]);
    pair.push([k,t.input.bumps,t.input.hide,t.events,t.sounds.map(s=>s.what),
      w.mode,w.node,w.at,w.heard,w.hidden,w.entering]);
  }
  const hunts=actions.filter(a=>a[1]==='hunt'),hides=actions.filter(a=>a[1]==='hide');
  eq(hunts,noisy?[[decision,'hunt','listener']]:[]);
  eq(hides.map(a=>a[0]),[q.hidden-1]);
  if(noisy){
    eq(noises[0].slice(0,3),[decision,nav.noise[21].node,-1]);
    eq(actions.filter(a=>a[1]==='giveup').map(a=>a[0]),[12780]);
    eq(v.beats[decision/per].sounds.filter(s=>['knocked','hunt starts'].includes(s.what)).map(s=>s.what),
      ['knocked','hunt starts']);
  }else eq(noises,[]);
  eq(cells.length,278);eq([n.done,other.done],[turn,turn]);
  const firstHunt=v.log.find(r=>r.night===1&&r.game.steps>=q.north&&r.actors[2].mode==='hunt');
  if(noisy)eq(firstHunt.game.steps,decision+1);else eq(firstHunt,undefined);
  if(turn){
    eq([n.t,n.result.reason,n.result.win],[rules.night-rules.dt,'jobs left broken',false]);
    eq(v.nextBeats.length,1);
    const fresh=v.nextBeats[0];
    eq([fresh.step,fresh.witness.t,fresh.ceramics,fresh.input.bumps],
      [0,0,[[21,'N22',false,false,0],[22,'N23',false,false,0]],[]]);
    eq(v.final.player.room,'office');
  }
  return {ticks:v.beats.length,inputs:hash(v.beats.map(t=>t.input)),events:hash(v.beats.map(t=>t.events)),
    heard:noises,changes,actions,encounter:hash(pair),through:n.t,track:ref.track,night2:v.nextBeats?.length??0,
    drift,entries:hash([...angles]),boundary:hash(cells),firstHunt:firstHunt?.game.steps??null};
}

export async function audit(root,data){
  const {instrument}=await fixture(root,false),summary={},refs=new Map();
  for(const version of ['trial','stock'])for(const [mode,{v,visit}] of Object.entries(data[version])){
    const p=program(mode),q=route(mode==='turn'?'slow':mode);
    const clocks=packet(v,p,version),pots=clay(v,q,version);
    if(!refs.has(mode))refs.set(mode,follow(instrument(()=>{}),p.rows));
    const hearing=actions(v,refs.get(mode),q);
    const row={visit,clocks,pots,hearing};summary[version+'-'+mode]=row;
    console.log('Checked',version,mode,JSON.stringify(row));
  }
  for(const [mode,{v:a}] of Object.entries(data.stock)){
    const b=data.trial[mode].v;
    eq(a.beats,b.beats);eq(a.nextBeats,b.nextBeats);eq(a.first,b.first);eq(a.final,b.final);
    for(const [j,r] of a.log.entries()){
      const s=b.log[j];
      for(const k of ['controls','phase','night','game','player','actors','pottery','prompt','cur','hand',
        'pulses','edge','intent','result','reports','rig','torch','t','rule','veil','hide','seed'])
        eq(r[k],s[k],mode+' pair '+j+' '+k);
    }
    for(const [j,s] of a.shots.entries())eq(s.draw.eyes,b.shots[j].draw.eyes,mode+' camera '+s.step);
  }
  if(data.trial.slow&&data.trial.turn){
    const a=summary['trial-turn'],b=summary['trial-slow'];
    eq(a.hearing.encounter,b.hearing.encounter);
    eq([a.pots.request,a.pots.hidden],[b.pots.request,b.pots.hidden]);
  }
  console.log('Matched',hash(summary),'archive',hash(data.stored),data.unique,'unique stereo frames');
  return summary;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,5);sharp.cache(false);sharp.concurrency(1);
  const [root,prefix,set]=process.argv.slice(2);
  await audit(root,await collect(prefix,set));
}
