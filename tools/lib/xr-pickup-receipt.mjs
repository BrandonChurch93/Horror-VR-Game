// R413. Recount the recordings, not their PASS/NOTE lines. No browser, game
// modules or helper code. Run from the repository root with the VR 222,
// joined282 and joined281 record directories, in that order.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';

const [received,joined,previous]=process.argv.slice(2);
assert(received&&joined&&previous,'need the three record directories');
const nav=JSON.parse(readFileSync('data/nav.json')),index=c=>nav.noise.findIndex(o=>o.code===c);
const items=nav.noise.filter(o=>o.throw).map(o=>o.code),hands=['left','right'];
assert.deepEqual(items.map(index),[2,6,9,11,15,20,25,28,30]);
const older='04c2732204fb30b30603344ec98d0e173a8a7615',current='6a037aabef11871ea5a539827eaef15d0c7fef80';
const temp='b3b05142a07ff41e76355738fed9104925c74870',before='745785e27e8212d7623779eff04f4f34eebd5f27';
const digest=b=>createHash('sha256').update(b).digest('hex');
function unpack(dir,name,hash,size){
  const raw=gunzipSync(readFileSync(join(dir,name+'.json.gz')),{maxOutputLength:20_000_000});
  if(size)assert.equal(raw.length,size,name);
  assert.equal(digest(raw),hash,name);
  const d=JSON.parse(raw);
  assert.equal(d.dirty,false);return d;
}
const inputs={
  xrwant:[
    ['f6511f57f07770e9873b0ecfd686d9ded61e193bb90644e0912104617f489a8d',15966616],
    ['2b2726d81732230976d8746c924da9055540b70c1fa24d0d99a84ec579fcd009',16270667],
    ['1c688caf445121fd9120b71276164f121afe8c06b676ac1cef5cb8f62f6f0a40']],
  xranchor:[
    ['1c9787936f839fd88b9dd88d86521b218e9a2017af11510e441976063558298e',2026096],
    ['1af301fbc419ace0a6ce1e8a85feb5c2c74d2e6f820e6c682c0b3f58d9500488',2058071],
    ['f2f007d0f8922c1416e3468519349405bfd1bef3d4e40f481a02b95bf14f3f9c']]
};
function group(name){
  const set=[['m852-pair',received],['m852-omitted',received],['joined282',joined]];
  return set.map(([tag,dir],i)=>{
    const d=unpack(dir,name+'-'+tag,...inputs[name][i]);
    assert.equal(d.paired,true);assert.equal(d.head,i===2?current:temp);
    assert.equal(d.xr,i===1?before:"the tree's own");
    assert.deepEqual(d.replaced,i===1?['body','fix','hands','hide','input','numbers','way'].map(n=>'src/xr/'+n+'.js'):[]);
    return d.cases;
  });
}
const eq=assert.deepEqual,none=-1,out='left out';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a.at(-1)-b.at(-1));
const codes=['from','to'],moving='in the step',kinds=[moving,'queued','lost','stale','back again'];
const timings=[[2,12],[3,7],[3,7],[3,7],[2,7]];
const where=['at the offered thing only','in reach of both','at the other thing only'];
const identify=r=>['kind','hand','feet','pace','where','pair','from','to','nightSteps','lie',
  'bodyFrom','bodyTo','wentCm','hand3','handFarCm','handReachCm','at2'].map(k=>r[k]);
const shape=p=>[p.tag,p.steps,p.body,p.gripClosed];
function checkPicture(p,numbered,wasInReach){
  assert([0,1].includes(p.steps)&&[0,1].includes(p.grab)&&[0,1].includes(p.throws));
  assert(p.grab+p.throws<=p.steps);
  assert.equal(p.want.length,p.steps);assert.equal(p.held.length,p.steps);
  if(p.grab)assert(p.offeredBefore>=0&&p.offeredBefore===p.choiceBefore);
  eq(p.want,p.steps?[numbered&&p.grab?p.offeredBefore:out]:[]);
  assert(p.buzz===0||(p.buzz===1&&p.reach&&!wasInReach));
}
function still(test,numbered){
  eq(test.map(q=>q.hand+q.code).sort(),hands.flatMap(h=>items.map(c=>h+c)).sort());
  for(const r of test){
    assert(r.set);assert.equal(r.seq.length,9);const i=index(r.code);
    for(const [j,p] of r.seq.entries()){
      checkPicture(p,numbered,r.seq[j-1]?.reach);
      eq([p.steps,p.grab,p.throws,p.holding],[1,+(j===3),+(j===8),j>=3&&j<8?i:none]);
      if(p.grab)assert.equal(p.offeredBefore,i);
    }
  }
}
function cross(r,numbered,s){
  const k=kinds.indexOf(r.kind),w=where.indexOf(r.where),step=r.feet==='step';
  assert(k>=0&&w>=0&&hands.includes(r.hand)&&['walk','run'].includes(r.pace));
  assert((step||r.feet==='still')&&(k===0||step&&w!==2));
  eq([r.at2,r.seq.length],timings[k]);assert(r.fresh);
  const [a,b]=codes.map(key=>r[key]),first=index(a),second=index(b);
  assert(first>=0&&second>=0&&first!==second);eq([...r.pair].sort(),[a,b].sort());
  const h=distance(r.lie[a],r.hand3),j=distance(r.lie[b],r.hand3);
  eq([h*100<=r.handReachCm[a]+.001,j*100<=r.handReachCm[b]+.001],[w!==2,w!==0]);
  const p=r.seq[r.at2],asked=![2,3].includes(k)&&w!==2;
  const choice=step?second:first,expected=!asked?none:step&&numbered?none:choice;
  eq([p.choiceBefore,p.grab,p.holding,p.throws],[first,+asked,expected,0]);
  eq([r.offered,r.sentGrab,r.sentWant,r.took,r.choiceAfterStep],[p.offeredBefore,p.grab,p.want,p.holding,p.choiceAfter]);
  eq(r.bodyFrom,r.seq[r.at2-1].body);eq(r.bodyTo,p.body);
  assert.equal(r.choiceFound,choice);
  assert(Math.abs(distance(r.bodyFrom,r.bodyTo)*100-r.wentCm)<.006);
  if(asked)assert.equal(p.offeredBefore,first);
  if(step)assert.equal(r.wentCm,r.pace==='run'?6.67:3.33);else assert.equal(r.wentCm,0);
  if(k===1||k===2)assert.equal(r.seq[2].steps,0);
  const end=r.seq.slice(r.at2+1),pre=r.seq.slice(0,r.at2);
  for(const [n,q] of r.seq.entries()){
    checkPicture(q,numbered,r.seq[n-1]?.reach);
    s.steps+=q.steps;s.grabs+=q.grab;s.numbers+=q.want.filter(x=>x!==out).length;s.buzz+=q.buzz;
  }
  assert(pre.every(q=>q.holding===none&&!q.grab&&!q.throws));
  const shut=k?end:end.slice(0,5);
  assert(shut.every(q=>q.steps===1&&!q.grab&&!q.throws&&q.holding===p.holding));
  if(!k){
    eq(end.slice(5,7).map(q=>[q.grab,q.holding,q.throws]),[[0,none,+(p.holding!==none)],[0,none,0]]);
    if(!step){
      if(asked)s.standing++;else s.noOffer++;
    }else if(asked&&numbered){
      assert(!p.buzz&&end.every(q=>!q.buzz));s.earlierBuzz+=+pre.some(q=>q.buzz);
      assert.equal(r.atStep.length,2);
      const affected=[];
      for(const c of [a,b]){
        const thing=r.atStep.find(v=>v.i===index(c));
        assert(thing&&!thing.air);eq(thing.at,r.lie[c]);
        if(thing.broken){assert.equal(nav.noise[thing.i].kind,'shatter');affected.push(c);}
      }
      assert(affected.length<=1);
      if(affected[0]===a)s.brokeOffered++;
      if(affected[0]===b)s.brokeOther++;
      assert.equal(p.choiceAfter,affected[0]===b?first:second);
      const again=end[7];
      eq([again.grab,again.holding,again.throws],[+(again.offeredBefore>=0),again.offeredBefore,0]);
      assert.equal(end[8].holding,again.holding);
      if(again.holding===none)s.fresh.none++;
      else if(again.holding===first)s.fresh.same++;
      else {assert.equal(again.holding,second);s.fresh.changed++;}
    }
  }
  if(step&&asked){
    const key=numbered?'declined':'wrong';
    s[key][k]=(s[key][k]??0)+1;
  }
  if(!asked)s.inert++;
}
function count(c,numbered){
  still(c.still,numbered);
  assert.equal(c.pairs.length,32);assert.equal(c.crossings.length,5376);
  const pairs=new Map(c.pairs.map(p=>[p.carried+'|'+p.to,p]));assert.equal(pairs.size,32);
  const s={steps:0,grabs:0,numbers:0,buzz:0,earlierBuzz:0,standing:0,noOffer:0,wrong:{},declined:{},
    inert:0,brokeOffered:0,brokeOther:0,fresh:{none:0,same:0,changed:0}};
  const groups=new Map();
  for(const r of c.crossings){
    const pair=pairs.get(r.pair.join('|'));assert(pair?.set);
    for(const code of r.pair)eq(r.lie[code],pair.lie[code]);
    const key=[...r.pair,r.hand,r.pace,r.feet,r.where,r.kind].join('|');
    groups.set(key,(groups.get(key)??0)+1);
    cross(r,numbered,s);
  }
  assert.equal(groups.size,32*2*2*14);assert([...groups.values()].every(n=>n===3));
  eq([s.steps,s.numbers,s.standing,s.noOffer,s.inert],[47616,numbered?s.grabs:0,768,384,2304]);
  eq(numbered?s.declined:s.wrong,{0:768,1:768,4:768});
  if(numbered)eq([s.grabs,s.earlierBuzz,s.buzz,s.brokeOffered,s.brokeOther,s.fresh],[4216,360,3664,96,96,{none:336,same:96,changed:336}]);
  return s;
}
function recount(){
  const [received,negative,candidate]=group('xrwant');
  eq(received,candidate);eq(negative.pairs,candidate.pairs);
  for(const [i,r] of candidate.crossings.entries()){
    const old=negative.crossings[i];eq(identify(r),identify(old));eq(r.seq.map(shape),old.seq.map(shape));
  }
  console.log('Control:',JSON.stringify(count(negative,false)));
  console.log('Joined:',JSON.stringify(count(candidate,true)));
  const trial=candidate.crossings.find(r=>r.kind===moving&&r.feet==='step'&&r.seq[r.at2].grab);
  for(const alter of [r=>r.seq[2].want[0]=none,r=>r.seq[3].grab=1,r=>r.seq.pop(),r=>r.seq[2].holding=index(r.to)]){
    const tmp=structuredClone(trial);alter(tmp);assert.throws(()=>cross(tmp,true,{}),assert.AssertionError);
  }
  console.log('Four damaged action records rejected.');
}
function anchor(){
  const [pair,omitted,candidate]=group('xranchor');
  const withoutPad=({lostGrip,...rest})=>rest;
  eq(withoutPad(pair),withoutPad(candidate));
  const pad=d=>d.lostGrip.filter(q=>q.how==='no controller');
  const data=d=>pad(d).map(q=>[q.hand,q.grabs,q.took,q.wasOffered,q.fresh]);
  eq(data(candidate),hands.map(h=>[h,0,Array(5).fill(none),15,15]));
  eq(data(pair),hands.map(h=>[h,1,[none,none,none,15,15],none,none]));
  eq(pair.lostGrip.filter(q=>q.how==='no place'),candidate.lostGrip.filter(q=>q.how==='no place'));
  const crosses=d=>d.two.crossings.filter(q=>q.feet==='step');
  const neg=crosses(omitted),test=crosses(candidate);
  eq([test.length,neg.length],[1152,1152]);
  let wrong=0,declined=0;
  for(const [i,x] of test.entries()){
    const y=neg[i];
    for(const key of ['hand','pace','pair','where','lie','bodyFrom','bodyTo','hand3','before'])eq(x[key],y[key]);
    assert.equal(x.after.accepted,none);assert.equal(x.after.next,none);
    if(x.step.grab){assert(x.before.offered>=0);declined++;}
    if(y.after.accepted>=0&&y.after.accepted!==y.before.offered)wrong++;
  }
  eq([wrong,declined],[768,768]);
  let frames=0;
  for(const r of candidate.carry){
    const {grip:g,carry:c,drop:d}=r;
    assert(g.grab);eq([g.offered,g.took],[index(r.code),index(r.code)]);
    eq(g.held,g.bodyHeld);eq(g.held,g.thing);eq(g.held,g.drawnFoot);
    eq([c.footOffMm,c.topOffHandMm,c.buzz],[0,0,0]);frames+=c.pictures;
    assert.equal(d.throw.speed,0);assert(d.firstStepFallMm>0&&d.riseMm<=0);
    assert.equal(d.firstStepFallMm,d.wantFallMm);
  }
  console.log('Anchor: wrong to declined',wrong,declined,'holds',candidate.carry.length,'carry pictures',frames,'absent returns',data(candidate));
}
const baseCases={
  xrenter:['1c3954e378eb10b8d19f8131068d5b793dd398968d281f2eea50b907c8ed139b',
    'f576bce771511aa71d8dd5e69f047f5b7876b1dca911c8ac8171492ed0c1b677',2110,37014,0],
  xrback:['bd59083372a232a77b920a7f7836e1ccf69a2745ca147a26b2ad0584158a3857',
    'e318ffc6feaf29c8573921e6030f992f063808805573eea3d764e41b7e9b5675',984,21808,166],
  xrgone:['89652e0c80eac5bad34b48b28695098fbcb7032b8c6aa1baa75e754b19a9121b',
    '9147ab9b12c3c52445a1f020f7d2940ecb599cdd9e854fda7c85fd4bf494eb9e',428,7774,54]
};
function history(name){
  const [ha,hb,n,frames,changes]=baseCases[name];
  const old=unpack(previous,name+'-joined281',ha),now=unpack(joined,name+'-joined282',hb);
  eq([old.base,old.xr,now.base,now.xr],[older,older,current,current]);
  eq([old.runs.length,now.runs.length],[n,n]);
  const s={frames:0,changed:0,closed:0,oldDrop:0,carried:0,opened:0,edge:0,edgeFrames:0,use:0};
  const edge=new Set(),notHeld=new Set(),types=new Map();
  const label=r=>[r.run,r.code,r.hand];
  const rest=({fresh:{closed,...fresh},holding,thrown,edge,...p})=>{
    const {held,...other}=edge??{};return [p,fresh,edge?other:null];
  };
  for(const [i,r] of now.runs.entries()){
    const b=old.runs[i],seq=r.pictures,back=b.pictures;
    eq(label(b),label(r));assert.equal(seq.length,back.length);s.frames+=seq.length;
    if(same(seq,back))continue;
    s.changed++;types.set(r.run,(types.get(r.run)??0)+1);
    const full=r.run==='held, gone, back closed';
    const trigger=r.run==='edge: a thing carried, gone, back with the grip closed and the trigger down';
    let changed=false;
    for(const [j,q] of seq.entries()){
      const p=back[j];eq(rest(q),rest(p));
      if(q.fresh.closed!==p.fresh.closed){assert(p.fresh.closed&&!q.fresh.closed);s.closed++;}
      if(p.holding!==q.holding||p.thrown!==q.thrown||p.edge?.held!==q.edge?.held){
        assert(full||trigger);changed=true;
      }
    }
    if(!changed)continue;
    const a=seq.findIndex(q=>q.tag==='gone'),carry=seq[a-1].holding;
    assert(a>0&&carry===(full?index(r.code):index('N3')));
    assert.equal(back[a].holding,none);assert(back[a].thrown);s.oldDrop++;
    const end=trigger?seq.length:seq.findIndex((q,j)=>j>a&&q.tag==='open');
    assert(end>a);
    const away=seq.slice(a,end),returned=away.filter(q=>q.tag.startsWith('back'));
    assert(returned.length&&away.every(q=>q.holding===carry&&!q.grab&&!q.thrown));
    s.carried++;
    if(full){
      eq([seq[end].holding,seq[end].thrown],[none,true]);
      assert.equal(seq.slice(a).filter(q=>q.thrown).length,1);s.opened++;
    }else{
      assert(!away.filter(q=>q.tag==='gone').some(q=>q.edge?.held));
      const reheld=returned.filter(q=>q.edge?.held);
      if(reheld.length){s.edge++;edge.add(r.code);s.edgeFrames+=reheld.length;}else notHeld.add(r.code);
      s.use+=returned.filter(q=>q.use||q.phase!=='free').length;
    }
  }
  eq([s.frames,s.changed],[frames,changes]);
  if(name==='xrgone')eq([s.oldDrop,s.carried,s.opened,s.closed],[18,18,18,54]);
  if(name==='xrback')eq([s.oldDrop,s.carried,s.closed,s.edgeFrames],[46,46,202,680]);
  console.log(name,JSON.stringify(s),'changed histories:',JSON.stringify(Object.fromEntries(types)));
  if(edge.size)console.log('Trigger held on return: edge held',Array.from(edge).join(','),'not held',Array.from(notHeld).join(','));
}
recount();anchor();
for(const name of Object.keys(baseCases))history(name);
console.log('R413 PICKUP RECORDINGS VERIFIED');
