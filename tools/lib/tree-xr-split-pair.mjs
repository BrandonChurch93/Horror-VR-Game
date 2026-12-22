// R571. Compare two recordings and their independent controller replays.
// See FLOWS. Never import the game into this comparator; its inputs are
// line-by-line reports from the two checked-out game revisions.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,dt} from './listener-walk.mjs';

const eq=assert.deepEqual,side=['left','right'];
const modes=['displaced','same','first','held','good','retake','early-open','lamp','ray','only'];
const original='0d3350d7a002d8086687b072c8b1958b36276cd8';
const trial='da59d968669581718a0afdad4e5338fae0230054';
const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const mark=(r,name)=>{
  const a=r.key.filter(q=>q[0]===name);eq(a.length,1,name);return a[0].slice(1);
};
// In these sequences 225 and 241 advance no time. Before 229 there is
// only the 126.00 callback. Between 240 and 245 there is only 129.25.
// In the two rapid open sequences, 226 and 242 also advance no time.
function requests(name,fixed){
  const middle=span(229,240);
  if(name==='retake')return [227,...middle,243,...span(246,255)];
  if(name==='early-open'||fixed&&['same','displaced','ray'].includes(name))
    return [...middle,...span(245,256)];
  if(fixed&&name==='first')return [...middle,242,...span(245,255)];
  if(fixed&&name==='held')return [226,...middle,...span(245,255)];
  if(name==='displaced')return [226,...middle,242,...span(245,254)];
  return [226,...middle,242,...span(246,255)];
}
function replay(r,name,hand,fixed){
  const id=name+' '+hand,expected=requests(name,fixed);
  const times=expected.map(i=>i<229?126:i<=240?126.25+dt*(i-229):i<245?129.25:129.5+dt*(i-245));
  eq([r.mode,r.hand,r.callbacks,r.count,r.finish],[name,hand,535,24,times.at(-1)],id+' clock');
  eq([r.requests,r.paid],[expected,times],id+' work requests');
  eq(r.work,span(224,266).map(i=>expected.filter(k=>k<=i).length*dt),id+' earned work');
  eq(mark(r,'ready-hand'),[125.75,0,0,1,0,0,0],id+' free at start');
  eq(mark(r,'missing-at-take').slice(0,3),[125.75,0,0],id+' no step');
  eq(mark(r,'missing-midway'),mark(r,'half-turn-wheel'),id+' still between steps');
  eq(mark(r,'after-wheel').slice(0,3),[133.5,6,0],id+' finished');
  eq(mark(r,'after-wheel').at(-1),120,id+' closed');
  if(['displaced','same','ray'].includes(name)){
    if(fixed){
      eq(mark(r,'back-closed'),[126,0,0,1,0,0,0],id+' no ghost take');
      eq(mark(r,'take-rim'),[126,0,1,1,1,0,0],id+' next valid squeeze');
      eq(mark(r,'half-turn-wheel'),[129,3,1,1,1,0,61.565217],id+' earned three seconds');
      eq(mark(r,'tracked-closed'),[129.25,3,0,1,1,1,62.608696],id+' saved, not held');
      eq(mark(r,'second-open'),[129.25,3,0,1,1,1,62.608696],id+' still saved');
      eq(mark(r,'grip-again'),[129.25,3,1,1,2,1,62.608696],id+' clean retake');
      eq(r.taken,[...span(228,241),...span(244,255)],id+' both holds');
      eq(r.active,r.taken,id+' active periods');
    }else{
      eq(mark(r,'back-closed').slice(0,3),[126,.25,1],id+' original invalid take');
      eq(mark(r,'tracked-closed').slice(0,3),[129.25,3.5,1],id+' original invalid hold');
    }
  }
  if(name==='retake'){
    // The labels describe the normal schedule. Here the release and good
    // squeeze occur one sample earlier than usual, before the next tick.
    eq(mark(r,'second-open').slice(0,6),[129.25,3.5,1,1,fixed?2:1,fixed?1:0],id+' replacement grip');
  }
}
function wheel([before,after]){
  eq(dt,.25);eq([before.length,after.length],[20,20]);
  const kept=[],changed=[],replaced=[];
  for(const [i,a] of before.entries()){
    const b=after[i],name=modes[i>>1],hand=side[i%2];
    replay(a,name,hand,false);replay(b,name,hand,true);
    eq([a.commands,a.prefix,a.body],[b.commands,b.prefix,b.body],name+' identical walk');
    if(i%2)for(const rows of [before,after]){
      const view=({key,requests,taken,active})=>({key,requests,taken,active});
      eq(view(rows[i-1]),view(rows[i]),name+' opposite hand');
    }
    if(['good','early-open','lamp','only'].includes(name)){
      eq(a,b,name+' identical control');kept.push([name,hand]);
    }else if(name==='retake'){
      const timing=({reading,key,...q})=>q;
      eq(timing(a),timing(b),'no lost frame on retake');
      assert.notEqual(a.reading,b.reading);replaced.push([name,hand]);
    }else{
      assert.notEqual(a.digest,b.digest);assert.notEqual(a.reading,b.reading);
      changed.push([name,hand,a.finish,b.finish]);
    }
  }
  eq(new Set(before.map(r=>r.commands)).size,20);
  return {kept,replaced,changed,original:hash(before),trial:hash(after)};
}
function pages([a,b],runs){
  eq([a.trial,b.trial,a.rev,b.rev],[false,true,original,trial]);
  eq([a.key.route,a.program,a.device,a.version,a.card,a.net,a.rejected],
    [b.key.route,b.program,b.device,b.version,b.card,b.net,b.rejected],'matching browser controls');
  eq([a.device,a.rejected.length,a.net.requests,a.net.distinct],['Meta Quest 3',15,121,120]);
  assert.notEqual(a.visit,b.visit);assert.notEqual(a.build.js,b.build.js);
  const tags=['ready-hand','missing-at-take','back-closed','take-rim','half-turn-wheel',
    'missing-midway','tracked-closed','second-open','grip-again','end-turn','after-wheel'];
  const indices=[224,225,226,228,240,241,242,243,244,256,266];
  const steps=[7556,7556,7571,7573,7753,7753,7768,7769,7770,7950,8012];
  for(const [i,v] of [a,b].entries()){
    const k=v.key,r=runs[i][0];eq(v.reference,r,'independent replay');
    eq([k.packets,k.steps,k.beats,k.paid],[267,8012,535,r.paid],'browser totals');
    eq(v.pictures.map(p=>p[0]),tags,'stereo order');eq(k.work.length,tags.length);
    for(const [j,w] of k.work.entries()){
      const [label,t,earned,grip,,got,lost,angle]=r.key.find(x=>x[0]===tags[j]);
      const prompt=earned===6?null:'Turn the wheel valve shut ('+(6-earned).toFixed(1)+' s)';
      eq(w,[indices[j],label,t,steps[j],earned,!!grip,got,lost,angle,prompt],label+' browser state');
    }
  }
  const unchanged=tags.filter((_,i)=>a.pictures[i][1]===b.pictures[i][1]);
  eq(unchanged,['ready-hand','missing-at-take','end-turn','after-wheel'],'unrelated picture change');
  return {unchanged,changed:tags.filter(t=>!unchanged.includes(t)),route:a.key.route,original:hash(a),trial:hash(b)};
}
function controls([a,b],[direct,other],[c,d],[u,v],[x,y]){
  eq(a,b,'button histories');eq(direct,other,'ordinary and full-step histories');eq(u,v,'source changes');
  eq([a.trial,a.rows.length,a.tests.length,direct.length,u.count],[true,18,14,20,264]);
  eq(new Set(a.rows.map(r=>r.part)).size,9);
  for(const [i,r] of a.rows.entries())eq([r.hand,r.cases,r.ghost,r.still,r.passing],[side[+(i>=9)],14,false,false,4]);
  eq([c.mode,d.mode,c.parts,c.rates,c.count,c.groups.length],['original','trial',d.parts,[72,90,120],2200,36]);
  eq([d.rates,d.count,d.groups.length],[c.rates,c.count,c.groups.length]);
  let suppressed=0,retaken=0,stable=0;
  for(const [i,r] of c.groups.entries()){
    const q=d.groups[i];
    eq([r.kind,r.loss,r.readings],[q.kind,q.loss,q.readings]);
    if(r.loss&&['retake','retakeHeld'].includes(r.kind)){
      eq([q.held,q.used],[66,54],'good squeeze');retaken+=q.held;
    }else if(r.loss){
      eq([q.held,q.used],[0,0],'bad squeeze or hold');suppressed+=r.held;
    }else{
      eq([q.held,q.used],[r.held,r.used],'ordinary control');stable+=q.readings;
    }
  }
  eq([suppressed,retaken,stable],[858,528,528]);
  const same=({queued,active,retained,retainedActive,split,...t})=>t;
  eq(same(x),same(y),'direct timing and targets');
  const counts=t=>[t.dropped,t.cases,t.queued,t.active,t.retained,t.retainedActive,t.carriedControls];
  eq(counts(x),[22,66,66,54,66,54,66]);eq(counts(y),[22,66,0,0,0,0,66]);
  return {buttons:a.rows.length*a.tests.length,buttonHash:hash(a),direct:direct.length,directHash:hash(direct),
    parts:x.parts,rates:x.rates,cases:d.count,suppressed,retaken,stable,sources:u.count,
    history:hash(u),matrix:[hash(c),hash(d)],timing:[hash(x),hash(y)]};
}
export function compare(runs,checks,...rest){
  const suite=wheel(runs),browser=pages(checks,runs),control=controls(...rest),rejected=[];
  const reject=(name,group,mutate,check)=>{
    const v=structuredClone(group);mutate(v);
    assert.throws(()=>check(v),assert.AssertionError,name);rejected.push(name);
  };
  for(const [name,edit] of [
    ['missing right',a=>a.pop()],['credited loss',a=>a[0].paid.unshift(126)],
    ['erased progress',a=>a[1].work[18]=0],['held retry',a=>a[0].key[7][3]=1],
    ['lamp disrupted',a=>a[14].reading='bad'],['early squeeze',a=>a[4].requests.push(226)],
    ['different walk',a=>a[3].body='bad'],['no retake',a=>a[11].key[8][5]=1],
    ['wrong end',a=>a[0].finish=131.75]
  ])reject(name,runs,v=>edit(v[1]),wheel);
  for(const [name,edit] of [
    ['wrong timer',a=>a.key.work[6][9]='Done'],['wrong pose',a=>a.key.route='bad'],
    ['changed tablet',a=>a.pictures.at(-1)[1]='bad'],['skipped sample',a=>a.key.work.shift()]
  ])reject(name,checks,v=>edit(v[1]),p=>pages(p,runs));
  reject('ghost button',rest,v=>{v[0][1].rows[1].ghost=true;},z=>controls(...z));
  reject('stale hold',rest,v=>{v[2][1].groups[1].held=66;},z=>controls(...z));
  reject('missed grip',rest,v=>{v[2][1].groups[3].held=0;},z=>controls(...z));
  return {suite,browser,control,rejected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,14);
  const rows=f=>read(f,'utf8').split('\n').filter(l=>l.startsWith('{')).map(JSON.parse);
  const one=f=>{const lines=rows(f);eq(lines.length,1);return lines[0];};
  const pair=(i,load=one)=>args.slice(2*i,2*i+2).map(load);
  const out=compare(pair(0,rows),pair(1),pair(2),pair(3,rows),pair(4),pair(5),pair(6));
  console.log(JSON.stringify(out));console.log('Paired split checks',hash(out));
}
