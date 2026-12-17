// Independent reading of R433. The three games below use the same body.
// "build" in the input file name means the earlier XR modules, not an
// unmodified checkout of build. This is not a browser or hardware test.
// Arguments: VR 226 folder, local 283 results, local 282 results, VR 225 folder.
import assert from 'node:assert/strict';
import {isDeepStrictEqual as equal} from 'node:util';
import {join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';

const [owner,here,earlier,vr225]=process.argv.slice(2);
assert(owner&&here&&earlier&&vr225);
const sha=x=>createHash('sha256').update(x).digest('hex');
const local='ba5b8e36f2952a1fd421936e95e88cb7eb32655a';
const remote='76a4aa1e6e4c404e36351dfc671f42e07e15c927';
const base='f64655a8f9e2dbc21d445d863c135f4d256c4970',before='70729a413eb72e37aac820c5a497c88f00270bbb';
const manifest=read(join(owner,'receipts.txt'));
assert.equal(sha(manifest),'0f99df2525eb0e283822116ef981b063cfdf5bfc3ea0f60699c352f17214ed6b');
const unzip=data=>gunzipSync(data,{maxOutputLength:21_000_000});
const report=(dir,f)=>JSON.parse(unzip(read(join(dir,f+'.json.gz'))));
const nav=JSON.parse(read('data/nav.json'));
const object=nav.noise.findIndex(x=>x.code==='N3');
assert.equal(object,2);
const hands=['left','right'];
const keys=nav.hides.flatMap(({code})=>hands.map(h=>code+' '+h)).sort();
const key=r=>r.code+' '+r.hand;
const ids=a=>a.map(key).sort();
const none=(rows,why)=>assert.equal(rows.length,0,why);
function compare([ownerName,leadName,xr,pass]){
  const f='xrheld-m866-pair'+ownerName+'.json';
  const gz=read(join(owner,f+'.gz')),raw=unzip(gz);
  const record=manifest.toString().split('\n').filter(l=>l.startsWith(f+' '));
  assert.equal(record.length,1);
  assert.deepEqual(record[0].split(/\s+/),[f,''+raw.length,'B','sha256',sha(raw),'|','gz',''+gz.length,'B','sha256',sha(gz)]);
  const {base:b,xr:x,...theirs}=JSON.parse(raw);
  const {base:c,xr:y,...ours}=report(here,'xrheld-'+leadName+'283');
  assert.deepEqual([b,x,c,y],[remote,xr||remote,local,xr||local]);
  // No set of fields is ignored except the two checkout identities above.
  assert(equal(theirs,ours),leadName+' raw report mismatch');
  const {dirty,edge,runs,skipped,lines,replaced}=ours;
  const swapped=xr?['body','fix','hands','input','numbers','way'].map(s=>'src/xr/'+s+'.js'):[];
  assert.deepEqual([dirty,skipped,replaced,runs.length,ids(edge)],[false,[],swapped,1466,keys]);
  assert.equal(runs.reduce((n,r)=>n+r.pictures.length,0),56966);
  assert.deepEqual([true,false,null].map(k=>lines.filter(l=>l.ok===k).length),[pass,46-pass,16]);
  assert.equal(lines.length,62);
  const shut=edge.filter(x=>!x.open);
  assert.deepEqual(ids(shut),['H1','H4','H12','H14','H18'].flatMap(c=>hands.map(h=>c+' '+h)).sort());
  const inside=ids(edge.filter(x=>x.open));
  const groups=new Map();
  for(const r of runs){
    if(!groups.has(r.run))groups.set(r.run,[]);
    groups.get(r.run).push(r);
  }
  for(const [name,list] of groups){
    if(name.startsWith('lead,')){
      assert.deepEqual(ids(list),['H16 left','H16 right']);
      assert(list.every(r=>r.seed===8));
    }else{
      assert(name.startsWith('spot,'));
      const expected=!name.includes('in the spot:')?keys:name.includes('not got in')?ids(shut):inside;
      assert.deepEqual(ids(list),expected,name);
    }
    for(const r of list)assert(r.pictures.length&&r.pictures.every(p=>p.steps===0||p.steps===1));
  }
  console.log(leadName,runs.length,'rows',runs.reduce((n,r)=>n+r.pictures.length,0),'samples, all fields match after the two checked identities.');
  return {runs,inside,groups};
}
const [trial,prior,stock]=[['','joined',null,46],['-before','before',before,26],['-build','build',base,24]].map(compare);

// Recount from the moments themselves, never using a row's told.ok, story,
// or summary. The five closed spots still receive the action; they do not
// allow entry. A moment in which no step ran is not a use by the body.
function rows(data,kind,name){
  const a=data.groups.get('spot, '+kind+': '+name);
  assert(a?.length===46||a?.length===36,name);
  return a;
}
const find=(p,tag)=>{
  const j=p.findIndex(x=>x.tag===tag);assert(j>0,tag);return j;
};
const tagged=(p,prefix)=>p.filter(v=>v.tag.startsWith(prefix));
const count=(p,k)=>p.filter(x=>x[k]).length;
const act=(r,inside,full)=>{
  const p=r.pictures;
  assert.equal(p.at(-1).phase,full&&inside.includes(key(r))?'entering':'free',r.run);
  assert.equal(p.at(-1).pulses,Number(full));
  assert.equal(p.some(v=>v.use),full);
  assert(!p.some(v=>v.thrown));
};
const frozen=(p,held,phase,pulses)=>{
  assert(p.length);
  for(const v of p){
    assert.deepEqual([v.holding,v.phase,v.pulses,v.use,v.thrown,!!v.edge?.held],
      [held,phase,pulses,false,false,false],v.tag);
    if(v.tag.startsWith('gone')||v.tag.startsWith('back'))assert.equal(v.trig,false);
    if(v.steps&&v.tag.startsWith('gone'))assert.equal(v.hand,false);
  }
};
function verify(t){
  for(const kind of ['full','empty']){
    const full=kind==='full',held=full?object:-1;
    const at=name=>rows(t,kind,name);
    const press='CONTROL a plain press';
    for(const type of [press,'CONTROL a press that waits, no loss','CONTROL gone, back with the trigger up, a first press',
      'CONTROL no loss: come to the grip with the trigger down, let go for one whole step, pressed anew']){
      for(const r of at(type))act(r,t.inside,full);
    }
    for(const type of ['a press that waits, gone at the step','gone, back with the trigger down']){
      for(const r of at(type)){
        // No preparatory pickup for the empty hand: 'there' is already sample zero.
        const p=r.pictures,start=p.findIndex(v=>v.tag==='there'),fresh=find(p,'the trigger down anew');
        assert.equal(start,full?3:0);
        const a=p.slice(start,fresh);
        frozen(a,held,'free',0);
        assert.deepEqual(tagged(a,'gone').map(v=>v.steps),[1,1,1,1,1]);
        assert.equal(tagged(a,'back').length,17);
        assert.deepEqual(a.slice(-2).map(v=>[v.trig,v.steps]),[[false,1],[false,1]]);
        assert(p[fresh].trig&&p[fresh].steps===1);
        act(r,t.inside,full);
      }
    }
    for(const r of at('a plain press, then gone, back still down')){
      const p=r.pictures,a=p.slice(find(p,'gone'));
      assert.equal(tagged(a,'gone').length,5);
      assert(a.every(x=>!x.use&&!x.thrown&&!x.trig&&!x.edge?.held&&x.holding===held));
      assert.equal(a.at(-1).pulses,p.at(-a.length-1).pulses);
    }
    for(const r of at('(told) a plain press, gone for one picture between two steps, back still down')){
      const p=r.pictures,i=find(p,'gone, no step');
      assert.deepEqual([p[i-1].steps,!!p[i-1].edge?.held,p[i].steps,p[i+1].steps],[1,full,0,1]);
      assert(p.slice(i+1).every(v=>!v.edge?.held&&!v.use&&!v.trig&&v.pulses===p[i-1].pulses&&v.holding===held));
    }
    for(const r of at('no loss: come to the grip with the trigger down, let go for one step behind a press that waited, pressed anew')){
      const p=r.pictures,i=find(p,'the trigger UP, step');
      assert.deepEqual(p.slice(i-1,i+2).map(v=>[v.steps,v.trig]),[[0,true],[1,false],[1,true]]);
      assert(!p.some(v=>v.use||v.pulses||v.phase!=='free'));
    }
    for(const tap of [true,false]){
      const type=tap?'(told) a tap between two steps, the place alone lost at the step':'(told) a press that waits, the place alone lost at the step';
      for(const r of at(type)){
        const p=r.pictures,i=find(p,'the trigger down, no step'),first=p[i+1];
        assert.deepEqual([p[i].steps,p[i].trig,first.steps,first.hand,first.trig,first.use],[0,true,1,false,!tap,tap]);
        assert(!p.some(v=>v.pulses||v.thrown));
        assert.equal(p.at(-1).phase,tap&&t.inside.includes(key(r))?'entering':'free');
      }
    }
    const leave='in the spot: ';
    for(const what of ['CONTROL got out by what the spot asks','CONTROL the place alone lost, the trigger alone gets out',
      'a press that waits, gone at the step','gone, back with the trigger down','gone, back with no place and the trigger down']){
      for(const r of at(leave+what)){
        const p=r.pictures;
        assert.equal(p.at(-1).phase,'exiting');assert.equal(p.at(-1).holding,held);
        if(what.startsWith('CONTROL'))continue;
        const from=p.findIndex(v=>v.tag.startsWith('gone'));
        const to=find(p,what.includes('no place')?'no place, the trigger down anew':'out anew');
        assert(from>0&&from<to);
        frozen(p.slice(from,to),held,'hidden',1);
        assert.equal(tagged(p,'gone').length,5);
        assert(p.slice(to).some(v=>v.use));
      }
    }
  }
  for(const r of rows(t,'full','the thing kept, then let go by the grip')){
    const p=r.pictures,i=find(p,'the grip opened');
    assert(p.slice(2,i).every(v=>v.holding===object));
    assert(p[i].thrown&&p[i].holding===-1);
    assert.equal(count(p,'thrown'),1);assert(!p.some(v=>v.use||v.pulses));
  }
}
verify(trial);
// These negative controls must actually fail in the way being tested.
for(const kind of ['full','empty'])for(const game of [prior,stock]){
  const queued=rows(game,kind,'a press that waits, gone at the step');
  assert(queued.every(r=>tagged(r.pictures,'gone')[0].use));
}
// A request and a phase transition are different. In these Node replays
// the first request on the old input is during loss but entering starts
// AFTER return. Do not copy body-step timings from the compiled browser.
for(const kind of ['full','empty']){
  const key='lead, '+kind+': 866: 30 cm off the line, a press that waits, gone at the step';
  const a=prior.groups.get(key),b=trial.groups.get(key);
  assert.equal(a.length,2);assert.equal(b.length,2);
  for(const {pictures:p} of a){
    const gone=p.findIndex(x=>x.tag.startsWith('gone')),back=p.findIndex(x=>x.tag.startsWith('back'));
    assert.deepEqual([gone,back,p.findIndex(v=>v.use),p.findIndex(v=>v.phase==='entering')],
      kind==='full'?[7,12,7,16]:[4,9,4,16]);
    assert.equal(p[gone].hand,false);
    assert(p.slice(gone,back).every(v=>v.phase==='free'&&!v.pulses));
  }
  for(const {pictures:p} of b)assert(p.every(v=>!v.use&&!v.pulses&&v.phase==='free'));
}
const hold='(told) a plain press, gone for one picture between two steps, back still down';
assert(rows(prior,'full',hold).every(r=>tagged(r.pictures,'back')[0].edge?.held));
assert(rows(stock,'full','gone, back with the trigger down').every(r=>tagged(r.pictures,'gone')[0].thrown));
for(const r of prior.runs.filter(r=>r.run.startsWith('lead, full: 868:'))){
  const p=tagged(r.pictures,'back')[0];assert(p.use&&p.pulses===1&&p.edge.held);
}
// Compare non-target checks to the previous pairing. The old join run
// came from VR 225; the other five are the lead's independent 282 runs.
for(const [name,n] of Object.entries({xrjoin:324,xrenter:2110,xrback:984,xrgone:428,xranchor:11,xrwant:4})){
  const old=name==='xrjoin'?report(vr225,'xrjoin-m861-pair'):report(earlier,name+'-joined282');
  const now=report(here,name+'-joined283');
  assert.equal(now.base??now.head,local);
  assert.equal(old.base??old.head,name==='xrjoin'?'943f402252bb44638ceea0e2647e4545ffc9423d':'6a037aabef11871ea5a539827eaef15d0c7fef80');
  assert(!old.dirty&&!now.dirty);
  const a=old.runs??old.cases,b=now.runs??now.cases;
  assert.deepEqual(Object.keys(a),Object.keys(b));assert.equal(Object.keys(b).length,n);
  const diff=Object.keys(b).filter(i=>!equal(a[i],b[i]));
  if(name==='xrback'){
    assert.deepEqual(ids(diff.map(i=>b[i])),keys);
    for(const i of diff){
      assert.equal(b[i].run,'edge: a thing carried, gone, back with the grip closed and the trigger down');
      assert.deepEqual([a[i].run,key(a[i])],[b[i].run,key(b[i])]);
    }
  }else none(diff,name);
  console.log(name,n,'records or case groups;',diff.length,'changed.');
}
const mutations=[
  [31,'gone, step','use',true],[32,'gone','holding',-1],
  [34,'the grip opened','thrown',false],[35,'the trigger UP, step','steps',0],
  [38,'back, the trigger down, step','trig',true],[40,'no place, the trigger up, step','use',false],
  [89,'gone, step','phase','exiting'],[107,'back with no place, the trigger down','pulses',2]
];
for(const [index,tag,field,value] of mutations){
  const p=trial.runs[index].pictures,v=p[find(p,tag)],saved=v[field];
  assert.notEqual(saved,value);v[field]=value;
  try{assert.throws(()=>verify(trial),assert.AssertionError);}finally{v[field]=saved;}
}
verify(trial);
console.log('R433 REPLAYS VERIFIED: 3 x 1466 records, 46 hand/spot pairs, 36 tested inside,',mutations.length,'mutations rejected.');
