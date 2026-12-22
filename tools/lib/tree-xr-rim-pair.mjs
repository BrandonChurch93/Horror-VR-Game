// R570. Read the two replay, button and checked browser reports. This
// comparison never supplies position, job progress or a result to the game.
// node PATH/tree-xr-rim-pair.mjs replay-old replay-new keys-old keys-new visit-old visit-new
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,dt} from './listener-walk.mjs';

const eq=assert.deepEqual,hands=['left','right'];
const modes=['plain','open','early','half','out','all','ray','lamp','only','resume'];
const controls=['plain','open','ray','lamp','only'];
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const ticks=(a,b)=>span(a*4,b*4).map(i=>i/4);
function expected(mode,hand,trial){
  // Each quarter second is credited to the input spanning that callback.
  // The later, fresh squeeze during settling is NOT part of the open turn.
  if(mode==='open')return [[132,132.25],[250,250]];
  if(trial&&['early','all'].includes(mode))return [[],[]];
  if(mode==='ray'||(trial&&['half','out'].includes(mode)))return [ticks(126,128.75),span(226,237)];
  if(mode!=='resume')return [ticks(126,131.75),span(226,249)];
  if(trial)return [[...ticks(126.5,129.25),...ticks(130,132.75)],[...span(229,240),...span(245,256)]];
  const right=hand==='right';
  return [[126,...(right?[126.25]:[]),...ticks(126.5,129.5),...ticks(130.25,right?132.25:132.5)],
    [225,...(right?[226]:[]),...span(229,241),...span(246,right?254:255)]];
}
function wheel(r,mode,hand,trial){
  const id=mode+' '+hand, [paid,requests]=expected(mode,hand,trial);
  eq([r.mode,r.hand,r.paid,r.requests],[mode,hand,paid,requests],id+' credits');
  const resume=mode==='resume',done=paid.length===24;
  eq([r.callbacks,r.count,r.finish,r.work.length],[resume?537:536,paid.length,done?paid.at(-1):-1,resume?43:36],id+' duration');
  eq(r.work,r.work.map((_,i)=>requests.filter(j=>j<=224+i).length*dt),id+' retained');
  const mark=label=>{const a=r.key.filter(x=>x[0]===label);eq(a.length,1);return a[0].slice(1);};
  eq(mark('after-wheel').slice(0,3),[resume?134:133.75,paid.length*dt,0],id+' end');
  if(done)eq(mark('after-wheel').at(-1),120,id+' closed');
  if(mode==='open')eq([r.taken,r.active,mark('end-turn')[1]],[[250],[],0],id+' fresh grip only');
  if(trial&&['early','all'].includes(mode))eq([r.taken,r.active],[[],[]],id+' no acquisition');
  if(mode==='ray'||(trial&&['half','out'].includes(mode)))
    eq([r.taken,r.active],[span(225,237),span(225,237)],id+' release on loss');
  if(resume){
    if(trial){
      eq(mark('missing-at-take'),[126,0,0,0,0,0,0],id+' no ghost grip');
      eq(mark('back-closed'),[126.25,0,0,1,0,0,0],id+' no reacquisition');
      eq(mark('take-rim'),[126.25,0,1,1,1,0,0],id+' deliberate grip');
      eq(mark('half-turn-wheel').slice(0,3),[129.25,3,1],id+' halfway');
      eq(mark('missing-midway'),[129.5,3,0,0,1,1,62.608696],id+' released halfway');
      eq(mark('tracked-closed'),[129.75,3,0,1,1,1,62.608696],id+' returning closed');
      eq(mark('grip-again'),[129.75,3,1,1,2,1,62.608696],id+' second fresh grip');
      eq(r.taken,[...span(228,240),...span(244,255)],id+' actual ownership');
      eq(r.active,r.taken,id+' actual use');
    }else{
      eq(mark('missing-at-take').slice(0,3),[126,.25,1],id+' original early error');
      eq(mark('missing-midway').slice(0,3),[129.5,hand==='left'?3.5:3.75,1],id+' original gap error');
    }
  }
}
function suite([a,b]){
  eq(dt,.25);eq([a.length,b.length],[20,20],'coverage');
  const changed=[],same=[];
  for(const [i,x] of a.entries()){
    const mode=modes[i>>1],hand=hands[i%2],y=b[i];
    for(const [j,r] of [x,y].entries())wheel(r,mode,hand,!!j);
    eq([x.commands,x.body,x.prefix],[y.commands,y.body,y.prefix],mode+' route');
    if(controls.includes(mode)){eq(x,y,mode+' stable control');same.push([mode,hand]);}
    else{
      assert.notEqual(x.digest,y.digest,mode+' rule history');
      assert.notEqual(x.reading,y.reading,mode+' valve history');
      changed.push([mode,hand,x.count,y.count,x.finish,y.finish]);
    }
  }
  for(const arr of [a,b]){
    for(const [k,n] of [['commands',20],['prefix',2],['body',2]])eq(new Set(arr.map(r=>r[k])).size,n,k);
  }
  eq(b[18].key,b[19].key,'both working hands');
  return {same,changed,original:hash(a),trial:hash(b)};
}
function buttons([a,b]){
  eq([a.trial,b.trial,a.rows.length,b.rows.length,a.tests.length],[true,true,18,18,14]);
  eq(a.tests,b.tests);
  // The previous fix already ignored touches on missing grips. The new
  // one also reports no hand to the repair. Tip-inclusive hashes change;
  // button depth, use, beam and press are checked in the underlying bench.
  const action=({stable,all,...row})=>row;
  eq(a.rows.map(action),b.rows.map(action),'button outcomes');
  const parts=new Set();
  for(const [i,x] of b.rows.entries()){
    eq([x.cases,x.passing,x.ghost,x.still,x.hand],[14,4,false,false,hands[+(i>=9)]]);
    assert.notEqual(x.all,a.rows[i].all);
    parts.add(x.part+' '+x.hand);
  }
  eq(parts.size,18);
  return {cases:parts.size*a.tests.length,buttons:new Set(b.rows.map(x=>x.part)).size,
    original:hash(a),trial:hash(b)};
}
function pages([a,b],runs){
  eq([a.trial,b.trial,a.rev],[false,true,'508d5ce01f6937d57ec4cc018c102684fd459fd2']);
  eq([a.key.route,a.program,a.device,a.version,a.card,a.net,a.rejected],
    [b.key.route,b.program,b.device,b.version,b.card,b.net,b.rejected],'matching browser inputs');
  eq([a.device,a.rejected.length,a.net.requests,a.net.distinct],['Meta Quest 3',13,121,120]);
  assert.notEqual(a.visit,b.visit);assert.notEqual(a.build.js,b.build.js);
  const tags=['ready-hand','missing-at-take','back-closed','take-rim','half-turn-wheel',
    'missing-midway','tracked-closed','grip-again','end-turn','after-wheel'];
  for(const [i,v] of [a,b].entries()){
    const k=v.key,r=runs[i][18];
    eq(v.reference,r,'independent replay');
    eq([k.packets,k.steps,k.beats,k.paid],[267,8042,537,r.paid],'browser totals');
    eq(v.pictures.map(p=>p[0]),tags,'stereo order');
    eq(k.work.map(w=>w[1]),tags,'focus order');
    for(const [,label,t,,work,held,takes,lets,turn,prompt] of k.work){
      const [key,time,earned,grip,,got,lost,angle]=r.key.find(w=>w[0]===label);
      eq([label,t,work,+held,takes,lets,turn],[key,time,earned,grip,got,lost,angle],'photographed grip');
      eq(prompt,earned===6?null:'Turn the wheel valve shut ('+(6-earned).toFixed(1)+' s)','visible time');
    }
  }
  const unchanged=tags.filter((t,i)=>a.pictures[i][1]===b.pictures[i][1]);
  eq(unchanged,['ready-hand','end-turn','after-wheel'],'unrelated picture change');
  return {unchanged,changed:tags.filter(t=>!unchanged.includes(t)),route:a.key.route,original:hash(a),trial:hash(b)};
}
export function compare(runs,keys,checks){
  const result={suite:suite(runs),buttons:buttons(keys),browser:pages(checks,runs)},rejected=[];
  const reject=(name,group,mutate,check)=>{
    const v=structuredClone(group);mutate(v[1]);
    assert.throws(()=>check(v),assert.AssertionError,name);rejected.push(name);
  };
  for(const [name,mutate] of [
    ['lost right hand',a=>a.pop()],['untracked credit',a=>a[10].paid.push(126)],
    ['erased progress',a=>a[6].work[19]=0],['held retry',a=>a[18].key[7][3]=1],
    ['lamp disrupted',a=>a[14].reading='bad'],['open squeeze',a=>a[2].taken.push(225)],
    ['different path',a=>a[9].body='bad'],['no new grip',a=>a[19].taken.shift()]
  ])reject(name,runs,mutate,suite);
  reject('phantom button',keys,v=>{v.rows[1].ghost=true;},buttons);
  const check=v=>pages(v,runs);
  reject('altered timer',checks,v=>{v.key.work[5][9]='Done';},check);
  reject('changed route',checks,v=>{v.key.route='bad';},check);
  reject('changed tablet',checks,v=>{v.pictures.at(-1)[1]='bad';},check);
  return {...result,rejected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,6);
  const rows=f=>read(f,'utf8').split('\n').filter(l=>l.startsWith('{')).map(JSON.parse);
  const one=f=>{const lines=rows(f);eq(lines.length,1);return lines[0];};
  const report=compare(args.slice(0,2).map(rows),args.slice(2,4).map(one),args.slice(4).map(one));
  console.log(JSON.stringify(report));console.log('Paired valve checks',hash(report));
}
