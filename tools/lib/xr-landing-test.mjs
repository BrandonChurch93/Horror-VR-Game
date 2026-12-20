// No browser or simulation. Unit controls use made-up packets, not QA
// passes. With --archives, also read three earlier saved by-stick visits
// plus their separate owner-branch resampling log. Never feed them into
// reports() or label an interpolated point a headset observation.
// node tools/lib/xr-landing-test.mjs [--archives]
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { items, within } from './floor-contact.mjs';
import { arc, release, samples } from './xr-landing-read.mjs';
import { candidate, sha, shotFiles } from './xr-split-evidence.mjs';
import { BODY_HZ as hz } from '../../src/core/time.js';

const eq = assert.deepEqual;
const keys = ['throw','drop','late'], codes = ['N3','N7','N12'];
const {gravity,throwMax} = JSON.parse(read('config/rules.json')).hand;
const dist = (a,b) => Math.hypot(...a.map((v,k)=>v-b[k]));
const flat = p => [p[0],p[2]];
const rejected = [];
function reject(label,fn) {
  assert.throws(fn, {name:'AssertionError'}, label);
  assert(!rejected.includes(label));
  rejected.push(label);
}

// Separate construction: repeatedly add impulses, not the closed form.
function fixture(code) {
  const {name,i,height:tall}=items[code], swing=code==='N3', late=code==='N12';
  const dir=swing?[-5.2,1.8,0]:[0,-1,0], speed=swing?Math.hypot(...dir):0;
  const from={N3:[9.73,1.414,8.35],N7:[39.75,1.234,7.85],N12:[15.45,1.414,12.12]}[code];
  const held=100, first=held+(late?12:3), foot=[from[0],from[1]-tall,from[2]];
  const moved=Math.hypot(.18,.52);
  function series(v) {
    let [x,y,z]=v, [dx,dy,dz]=dir.map(c=>speed?c:0), k=0;
    const seen=[];
    while (k<120) {
      k++;
      if (y>0) {
        dy-=gravity/hz; x+=dx/hz; z+=dz/hz; y=Math.max(0,y+dy/hz);
      }
      if ((k+held-first)%20===0) {
        seen.push([held+k,x,y,z,y>0,-1]);
        if (seen.at(-2)?.[4]===false) break;
      }
    }
    const end=seen.at(-2);
    return {seen,x,z,step:end[0],stillAt:seen.at(-1)[0]};
  }
  const {x,z,seen,step,stillAt}=series(foot), high=series(from);
  const at={i,x,y:0,z,air:false,step,tall};
  const out={i,name,held:i,after:-1,counted:true,
    foot:{ok:true,why:'',held,at:[...foot],tall,under:tall,off:0,handOff:0},
    thrown:{thing:i,foot,from,dir,far:swing?moved:0,over:late?0:.1,speed},
    landed:{...at},landing:{ok:true,why:'',from:first,land:{...at,stillAt},at,seen,fly:null}};
  if (swing) {
    out.landing.fly={fall:41,held,foot:[...foot],go:[dir[0]/hz,0]};
    Object.assign(out,{farCan:false,notHeld:-1,nearCan:true,handFar:0,dirOff:0,
      swung:moved,cut:speed,want:[x,z,41],miss:0,flew:dist(flat(from),[x,z]),
      wantHand:[high.x,high.z,45],missHand:dist([x,z],[high.x,high.z])});
  } else Object.assign(out,{off:0,hand:[...from]},late?{moved,apart:.2}:
    {swing:{speed:0,over:.1,far:0,v:[0,0,0]}});
  return out;
}

const synthetic=codes.map(code=>{
  const o=fixture(code), data=release(code,o,10);
  eq(data.computedFlightSteps,items[code].flight);
  const change=(label,edit)=> {
    const row=structuredClone(o);
    edit(row,row.landing.seen);
    reject(code+' '+label,()=>release(code,row,10));
  };
  change('different object',r=>r.thrown.thing++);
  change('wrong height',r=>r.thrown.foot[1]+=.001);
  change('missing direction',r=>delete r.thrown.dir);
  change('wrong hand',r=>r.foot.handOff=1e-6);
  change('wrong release epoch',r=>r.foot.held++);
  change('false counted',r=>r.counted=false);
  change('held at launch',r=>r.after=r.i);
  change('stale step',(_,s)=>s[1][0]=s[0][0]);
  change('lost sample',(_,s)=>s.splice(1,1));
  change('bad flight height',(_,s)=>s[0][2]+=.001);
  change('missing coordinate',(_,s)=>s[0][3]=null);
  change('mistaken early rest',(_,s)=>{s[0][4]=false;s[0][2]=0;});
  change('air at contact',(_,s)=>s.at(-2)[4]=true);
  change('no confirmation',(_,s)=>s.pop());
  change('regripped',(_,s)=>s.at(-1)[5]=o.i);
  change('slides after contact',(_,s)=>s.at(-1)[1]+=1e-8);
  change('wrong contact id',r=>r.landing.at.i++);
  change('display result replaced',r=>r.landed.y=.0001);
  change('contact step changed',r=>r.landing.land.step++);
  change('stale ground read',r=>r.landing.land.stillAt--);
  const limit=code==='N3'?.15:.05;
  eq([within(code,limit-Number.EPSILON),within(code,limit),within(code,limit+Number.EPSILON)],[true,false,false]);
  if (code==='N3') {
    change('near pick refused',r=>r.nearCan=false);
    change('far pick allowed',r=>r.farCan=true);
    change('travel floor',r=>r.flew=.1);
    change('swing gate',r=>r.dirOff=.5);
    change('using hand for fall',r=>r.want=r.wantHand);
    change('missing comparator',r=>delete r.wantHand);
    change('last step stopped inside distance limit',(_,s)=>{
      for (const row of s.slice(-2)) row[1]-=o.thrown.dir[0]/hz;
    });
    const cap=arc(o.thrown.foot,{...o.thrown,speed:2*throwMax},()=>false);
    eq(cap.capped,throwMax);
    const edge=arc(o.thrown.foot,o.thrown,x=>x<o.want[0]+.01);
    eq([edge.stop,edge.n],[41,41]);
    assert(within(code,dist(flat(edge.at(41)),edge.free)));
  } else {
    change('nonzero drop speed',r=>r.thrown.speed=.001);
    change('drop away from hand',r=>r.hand[0]+=.01);
    if (code==='N12') change('not late',r=>r.apart=.1);
    else change('still hand moved',r=>r.swing.far=.001);
  }
  return [code,data.computedFlightSteps,data.samplingLagSteps];
});
const pic={tag:'hidden',file:'out/work/first/eye-hidden.png',step:1,phase:'night'};
const args={part:{part:1},pass:true,pictures:[pic]};
eq(shotFiles(args),[pic.file]);
eq(shotFiles({...args,part:{part:3},pictures:['out/work/third/eye-probe.png']}),['out/work/third/eye-probe.png']);
reject('mixed parts',()=>shotFiles({...args,part:{part:3}}));
reject('duplicate image',()=>shotFiles({...args,pictures:[pic,pic]}));
reject('wrong label',()=>shotFiles({...args,pictures:[{...pic,tag:'hands'}]}));
reject('unrelated path',()=>shotFiles({...args,pictures:[{...pic,file:'out/work/../eye-hidden.png'}]}));
console.log(JSON.stringify({kind:'synthetic; no headset verdict',synthetic,rejected:rejected.length,
  rejectionNamesSHA:sha(JSON.stringify(rejected))}));

if (process.argv[2]==='--archives') {
  // Regression only. The old failed report and owner fixtures are not
  // evidence of a pass on the candidate night.
  const dir='out/work/', c=candidate(dir+'trial384');
  const pins=[
    ['dock382-match/swing','a4125f0dfb775f75c7b72788e89a7ef724f87c355eeeb4a32ab176fa639ccd90'],
    ['floor383/tins','1012bac89bfc2696e856924ca6636dd0e82a2486e2555c6f852f6cf0c8b043ba'],
    ['floor383/cart','752c444220313b641bb81edd74933c14ab0bbc8e83a0efd8173c16c2975ed808']
  ];
  const bytes=read(dir+'checks384-branch.out');
  eq(sha(bytes),'b38775b8ad492f548f63c107ab5c0d7ac585e202d5c3e6c4b42db5faddc97b0f');
  const old=await import('../../out/work/old382.mjs').then(m=>m.owner());
  eq([old.commit,old.verdict,old.failed],['8ecbec4','FAIL',1]);
  eq(shotFiles(old).length,old.pictures.length);
  const visits=pins.map(([folder,pin],k)=>{
    const code=codes[k],spec=items[code],payload=read(dir+folder+'/visit.json.gz');
    eq(sha(payload),pin);
    const {rows}=JSON.parse(gunzipSync(payload));
    const cuts=rows.filter(r=>/^at-\d+$/.test(r.label));
    const t=cuts[0].thrown,held=spec.before;
    const p=arc(t.foot,t),first=cuts[0].game.steps;
    eq(p.stop,null);
    const residuals=cuts.map(({label,item:m,game:g},j)=>{
      const n=g.steps-held;
      eq([g.steps,label,g.holding,m.code,m.i,m.air],[first+j,'at-'+n,-1,code,spec.i,n<p.n]);
      if (!m.air) eq(m.y,0);
      const error=dist(p.at(n),[m.x,m.y,m.z]); assert(error<1e-6); return error;
    });
    const contact=cuts.find(r=>r.item.air===false).game.steps;
    eq(cuts.find(r=>r.game.steps===contact-1).item.air,true);
    eq(contact,held+p.n);
    const start='Final '+keys[k]+' ',lines=bytes.toString().split('\n').filter(l=>l.startsWith(start));
    eq(lines.length,1);
    const at=JSON.parse(lines[0].slice(start.length));
    const s=samples(code,t,held,first,at.at,10);
    eq([s.firstContact,s.landed.step,s.landed.confirmed],[contact,at.read,at.still]);
    const record=old[keys[k]],orig=record.thrown,b=arc(orig.foot,orig),hand=arc(orig.from,orig);
    const got=[record.landed.x,record.landed.z],baseMiss=dist(b.free,got),handMiss=dist(hand.free,got);
    if (k===0) {
      assert(!within(code,handMiss) && within(code,baseMiss));
      assert(Math.abs(handMiss-record.miss)<1e-8);
    }
    if (k===1) {
      assert(record.landed.air && record.landed.y>0);
      eq(record.landed.y,at.at[1][2]); eq(at.at[1][4],true);
    }
    return {code,priorStickSamples:cuts.length,worstM:Math.max(...residuals),contact,
      model:[s.landed.step,s.landed.confirmed],worstModelM:s.maxResidualM,
      original:{air:record.landed.air,height:record.landed.y,handMiss,baseMiss}};
  });
  console.log(JSON.stringify({kind:'earlier by-stick controls plus earlier resampling, not a new part',
    reference:c.identity,previous:old.verdict,visits}));
} else eq(process.argv.length,2);
