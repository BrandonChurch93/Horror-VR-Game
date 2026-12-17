// R413: verify the five repeated recordings, then look only at the
// pictures in the sixth. The fresh run is not an independent replay.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';

const [folder,local]=process.argv.slice(2);
assert(folder&&local,'VR 225 and independent joined282 directories');
const note=readFileSync('kit/mail/vr-builder-225-r413-join.md','utf8');
const nav=JSON.parse(readFileSync('data/nav.json'));
const numbers=nav.noise.flatMap(({throw:yes,code},i)=>yes?[[code,i]]:[]);
const sha=b=>createHash('sha256').update(b).digest('hex');
const inflate=b=>gunzipSync(b,{maxOutputLength:20_000_000});
const recorded='52a03a73636c4ecf86580d08785e67c5252b3d82',ours='6a037aabef11871ea5a539827eaef15d0c7fef80';
function load(name){
  const file=name+'-m861-pair.json';
  const zipped=readFileSync(join(folder,file+'.gz')),bytes=inflate(zipped);
  const parts=note.split('\n').filter(line=>line.startsWith(file+' '));
  assert.equal(parts.length,1);
  assert.deepEqual(parts[0].split(/\s+/),[file,'original',String(bytes.length),'B','sha256',sha(bytes),
    'gz',String(zipped.length),'B','gz','sha256',sha(zipped)]);
  const data=JSON.parse(bytes);assert.equal(data.dirty,false);
  return data;
}
for(const name of ['xrwant','xranchor','xrenter','xrback','xrgone']){
  const data=load(name),replay=JSON.parse(inflate(readFileSync(join(local,name+'-joined282.json.gz'))));
  assert.equal(replay.dirty,false);
  assert.equal(data.base??data.head,recorded);
  assert.equal(replay.base??replay.head,ours);
  const key=data.runs?'runs':'cases';
  assert(data[key]&&Object.keys(data[key]).length>0);
  // Digest first: don't accidentally dump two large reports to a terminal.
  assert.equal(sha(JSON.stringify(data[key])),sha(JSON.stringify(replay[key])),name);
  assert.deepEqual(data[key],replay[key]);
  console.log(name,key,'identical',Object.keys(data[key]).length);
}
const extra=load('xrjoin');
assert.equal(extra.base,'943f402252bb44638ceea0e2647e4545ffc9423d');
assert.equal(extra.xr,extra.base);
const starts=['cold','again, open','again, closed'];
// Picture indexes, not body steps. The last observation is a known loss of
// order, not a wanted throw. The new pad starting OPEN is also not a pass.
const layout=[
  ...starts.flatMap((s,i)=>{
    const t='start, '+s+': empty',off=3*i;
    return [[t,40+off,19+off,37+off],[t+', a close and its opening that wait',7+off,3+off,4+off],
      [t+', the old squeeze and its opening wait',5+off]];
  }),
  ['start, a thing in the hand: the new pad closed, then opened',26,2,23],
  ['start, a thing in the hand: no controller for 5 pictures, then there closed, then opened',31,2,28],
  ['start, a thing in the hand: the new pad OPEN from its first picture (told)',25,2,24],
  ['return: empty',59,38,56],
  ['return: a thing in the hand, back closed, then opened',40,2,37],
  ['return: a thing in the hand, back open',23,2,20],
  ['return: empty, back open, a close and its opening that wait',26,22,23],
  ['return: empty, back closed and opened between two steps',24],
  ['return: a thing in the hand, back closed, opened and closed again between two steps (told)',41,2,23]
];
function count(rows){
  let n=0,pics=0,grabs=0,throws=0,oldOpen=0,reclosed=0;
  for(const [code,id] of numbers)for(const hand of ['left','right']){
    for(const [run,total,take,drop] of layout){
      const r=rows[n++];assert.deepEqual([r.code,r.hand,r.run,r.pictures.length],[code,hand,run,total]);
      for(const [i,p] of r.pictures.entries()){
        const grab=i===take,out=i===drop,held=i>=take&&i<drop;
        assert([0,1].includes(p.steps));
        assert.equal(p.phase,'free');assert.equal(p.use,false);assert.equal(p.pulses,0);
        assert.equal(p.grab,grab);assert.equal(p.hasWant,grab);assert.equal(p.want,grab?id:null);
        assert.equal(p.thrown,out);assert.equal(p.holding,held?id:-1);
        if(grab||out)assert.equal(p.steps,1);
        if(grab){assert.equal(p.foot.length,3);assert(p.foot.every(Number.isFinite));grabs++;}
        if(out){
          assert.equal(p.speed,0);throws++;
          if(run.includes('pad OPEN')){assert.equal(p.tag,'open');oldOpen++;}
          if(run.endsWith('steps (told)')){assert.equal(p.tag,'closed, step');reclosed++;}
        }
        pics++;
      }
    }
  }
  assert.equal(n,rows.length);
  return {n,pics,grabs,throws,oldOpen,reclosed};
}
const found=count(extra.runs);
assert.deepEqual(found,{n:324,pics:8604,grabs:252,throws:252,oldOpen:18,reclosed:18});
const changed=[
  r=>r[0].pictures[0].holding=2,
  r=>r[1].pictures[3].want=6,
  r=>r[11].pictures[24].speed=2,
  r=>r[17].pictures[23].thrown=false,
  r=>r[20].hand='left',
  r=>r.pop()
];
for(const mutate of changed){
  const rows=structuredClone(extra.runs);mutate(rows);assert.throws(()=>count(rows));
}
console.log('VR225 DATA VERIFIED',found,changed.length,'mutations rejected. Two observations, not passes.');
