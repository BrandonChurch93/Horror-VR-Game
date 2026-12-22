// R574. Pair the two measured games, not the rejected R573 drawing.
// Inputs: old and new visit folders, then old and new reports from
// carry-swing-check, carry-swing-cases and carry-loss-cases in that order.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,hz,rules} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {original} from './carry-loss-live.mjs';
import {release,readSwing,sourceOf} from './carry-swing-live.mjs';

const eq=assert.deepEqual,side=['left','right'],round=x=>+x.toFixed(6);
const same=(a,b)=>eq(hash(a),hash(b));
function report(path,i){
  const lines=read(path,'utf8').trimEnd().split('\n');
  const rows=lines.filter(s=>s.startsWith('{'));eq(rows.length,1);
  const data=JSON.parse(rows[0]),id=hash(data);
  const endings=['Swing visit '+id+' original 20','Swing visit '+id+' trial 20',
    'Swing controls '+id+' 32 20','Swing controls '+id+' 32 20',
    'Carry matrix '+id+' '+data.history+' 72 7','Carry matrix '+id+' '+data.history+' 72 7'];
  assert(lines.includes(endings[i]),path);return data;
}

// The two branches have different swing estimates. The locations of
// controllers and of the thing the instant it leaves the hand must match.
function bench(a,b){
  eq([a.raw.length,b.raw.length,a.paths.length,b.paths.length],[32,32,20,20]);
  const altered=[],flights=[];
  for(const [i,r] of a.raw.entries()){
    const q=b.raw[i];eq([q.side,q.name,q.unchanged],[side[i>>4],r.name,r.unchanged]);eq(r.side,q.side);
    if([2,3,4,5,6,9,10,11,15].includes(i%16)){
      assert.notEqual(q.trail,r.trail);
      const regain=r.name==='first measured swing';
      eq(round(q.vx),regain?2:0);
      if(r.name==='held while absent')eq([r.atOpen,q.atOpen],[null,null]);
      else eq(round(q.atOpen),regain||r.name==='buffered opening'?2:0);
      altered.push([r.side,r.name,round(r.vx),round(q.vx)]);
    }else eq(q,r);
  }
  for(const [i,r] of a.paths.entries()){
    const q=b.paths[i],k=i%10;
    eq(r.side,side[Math.floor(i/10)]);
    for(const f of ['side','name','gesture','step','launch','from'])eq(q[f],r[f],r.name+' '+f);
    if([0,1,2,5].includes(k)){
      assert.notEqual(r.controls,q.controls);assert.notEqual(r.history,q.history);
      assert(r.speed>0);
      eq(round(q.speed),k===2?2.4:0);assert.notDeepEqual(r.end,q.end);
      if(q.speed===0)eq(q.end,[q.launch[0],0,q.launch[2]]);
      flights.push([r.side,r.name,round(r.speed),round(q.speed),r.contact,q.contact]);
    }else{
      if([3,4,6].includes(k)){
        // The new velocity estimate is discarded because the previously
        // captured release or the later tracked swing already owns it.
        assert.notEqual(r.history,q.history);
        eq({...q,history:r.history},r);
      }else eq(q,r);
    }
    for(const p of [q,r])eq(p.sounds,[Math.ceil(p.contact/15)/4]);
  }
  eq([altered.length,flights.length],[18,8]);
  return {altered,flights};
}

function histories(a,b){
  eq([a.hands,b.hands,a.input,b.input,a.trial,b.trial],['90635f5b48ed0c1c8f7c156ec6c05ba9a49bed19',
    '90635f5b48ed0c1c8f7c156ec6c05ba9a49bed19',undefined,'684a9ab9c9c1fb592144c6a9dcb5c944f3cfde5d',false,false]);
  eq([a.rows.length,b.rows.length,a.resets.length,b.resets.length],[72,72,7,7]);eq(a.resets,b.resets);
  const byId=m=>{
    eq([m.histories.length,m.history],[80,hash(m.histories)]);
    const table=new Map(m.histories.map(([id,...rest])=>[id,rest]));eq(table.size,80);return table;
  };
  const old=byId(a),now=byId(b),changed=[],falls=[],holds=[],seen=new Set();
  for(const [id,t] of old){
    const u=now.get(id);eq(u.slice(0,2),t.slice(0,2));
    if(t[2]!==u[2])changed.push(id);
  }
  for(const [i,r] of a.rows.entries()){
    const s=b.rows[i],id=[r.side,r.height,r.loss,r.kind].join('/');
    assert(!seen.has(id)&&old.has(id));seen.add(id);
    if(r.loss!=='grip'){eq(r,s);continue;}
    eq(r.swing>0,true);eq(s.swing,0);
    if(r.kind==='closed'){
      eq({...s,swing:r.swing},r);holds.push(id);continue;
    }
    eq({...s,swing:r.swing,drop:r.drop},r);
    const t=r.drop,u=s.drop;
    eq([u.speed,round(t.speed),u.launch,u.step,u.from,u.jump],[0,3.135897,t.launch,t.step,t.from,t.jump]);
    const [x,y,z]=u.launch;
    eq(u.end,[x,0,z]);
    eq(u.first,[x,Math.max(0,y-rules.hand.gravity/(hz*hz)),z]);
    assert(t.contact>u.contact);assert.notDeepEqual(t.end,u.end);
    falls.push([id,t.contact,u.contact,t.jump]);
  }
  eq([holds.length,falls.length,changed.length],[6,12,19]);
  eq(changed.sort(),['dock',...holds,...falls.map(f=>f[0])].sort());
  return {changed,falls,holds,identical:old.size-changed.length};
}

export function paired(a,b,rawA,rawB,gridA,gridB){
  eq([a.mode,b.mode,a.summary.game,b.summary.game],['original','trial',original,rawB.rev]);
  eq([rawA.rev,a.program,a.commands,a.card,a.version,a.requests,a.negative],
    [original,b.program,b.commands,b.card,b.version,b.requests,20]);
  eq([a.commands,b.negative],[release().commands,20]);assert.notEqual(a.summary.js,b.summary.js);
  eq(a.images[0],b.images[0]);
  const l=a.details,r=b.details;
  for(const k of ['steps','release','held','foot','offsetMM'])eq(l[k],r[k]);
  eq([l.steps,l.release,l.offsetMM,l.speed,r.speed,l.contact,r.contact,l.cueStep,r.cueStep],
    [1155,1093,52.264951,3.135897,0,1126,1120,1140,1125]);
  eq([l.driftMM,r.driftMM,r.returnSpeed],[1693.239194,0,0]);
  eq([l.cue.x,l.cue.z,r.cue.x,r.cue.z],[11.83,8.44,10.14,8.3]);
  eq({...l.cue,x:r.cue.x,z:r.cue.z},r.cue);
  for(const [v,p,m] of [[l,rawA.paths[0],gridA.rows[7]],[r,rawB.paths[0],gridB.rows[7]]]){
    eq([v.speed,v.release,v.contact,v.cueStep/hz],[round(p.speed),p.step,p.contact,p.sounds[0]]);
    eq([m.side,m.height,m.kind,m.loss],['left','near','open','grip']);
    for(const [k,f] of [['foot','launch'],['first','first'],['end','end']]){
      eq(v[k],p[f].map(round));eq(m.drop[f],p[f]);
    }
  }
  return {original:l,corrected:r,controls:bench(rawA,rawB),grid:histories(gridA,gridB)};
}

function inputs(v){
  return v.log.map(({swing,thrown,body,item,intent,...rest})=>{
    if(!body)return {rest,body,item,intent};
    const {position,broken,air,...state}=body;
    const {throw:launch,...actions}=intent;
    return {rest,state,actions,launch:!!launch};
  });
}
function pixels(a,b,n,e){
  let count=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((y*2+e)*n+x);
    if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])count++;
  }
  return count;
}
async function images(old,now,a,b){
  const reports=[a,b],dirs=[old,now];
  const pair=reports.map((r,i)=>{
    const t=readSwing(dirs[i],r.summary.game);
    eq([t.visit,t.observations,t.v.summary,t.v.program,t.v.shots.length,t.v.eye,t.v.log.length],
       [r.visit,r.observations,r.summary,r.program,8,320,132]);
    return t.v;
  });
  const [x,y]=pair;
  same(x.log.slice(0,125),y.log.slice(0,125));same(inputs(x),inputs(y));
  same(x.beats.slice(0,73),y.beats.slice(0,73));
  const eyes=[];
  for(const [i,s] of x.shots.entries()){
    const t=y.shots[i];
    eq([t.label,t.index,t.clock,t.step,t.frames[0].rig],[s.label,s.index,s.clock,s.step,s.frames[0].rig]);
    const readShot=async (shot,j)=>{
      const f=shot.frames[0];
      eq([shot.label,f.image.rgb,...f.gl.map(g=>g.hash)],reports[j].images[i]);
      return (await unpack(shot,file=>read(join(dirs[j],file)),x.eye))[0];
    };
    const first=await readShot(s,0),second=await readShot(t,1);
    const change=[0,1].map(e=>pixels(first,second,x.eye,e));
    if(!i)eq(change,[0,0]);
    eyes.push([s.label,s.step,...change]);
  }
  assert(eyes[2].slice(2).every(x=>x>0));assert(eyes.at(-1).slice(2).every(x=>x>0));
  return {eyes,gestures:hash(inputs(x))};
}
const tests=[
  q=>q[0].details.speed=0,q=>q[1].details.offsetMM=0,q=>q[0].details.end[0]++,
  q=>q[1].details.cue.z++,q=>q[1].details.cueStep++,q=>q[1].details.foot[1]+=.001,
  q=>q[0].commands='',q=>q[1].program='',q=>q[1].version='',q=>q[1].images[0][1]='',
  q=>q[2].raw[0].trail='',q=>q[3].raw[2].unchanged='',q=>q[3].raw[9].atOpen=0,
  q=>q[2].paths[4].speed=0,q=>q[3].paths[2].gesture='',q=>q[3].paths[2].speed=0,
  q=>q[4].rows[0].points[0].offset++,q=>q[5].rows[6].drop.speed++,
  q=>q[5].rows[7].drop.end[2]+=.001,q=>q[5].rows[7].drop.speed++,
  q=>q[4].histories.pop(),q=>q[5].resets[0].holding=-1
];
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [old,now,...paths]=process.argv.slice(2);eq(paths.length,6);
  const data=paths.map(report),out=paired(...data);
  for(const r of data.slice(0,2))eq(sourceOf(r.summary.game),r.summary.tree);
  Object.assign(out,await images(old,now,...data));
  for(const [i,edit] of tests.entries()){
    const q=structuredClone(data);edit(q);assert.throws(()=>paired(...q),undefined,'bad evidence '+i);
  }
  out.negative=tests.length;out.reports=data.map(hash);
  console.log(JSON.stringify(out));
  console.log('Swing pair',hash(out),'ACCEPT');
}
