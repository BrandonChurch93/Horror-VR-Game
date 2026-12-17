// R408. Read the isolated Git objects, not the working tree, and distinguish
// the supplied program-key diff from a new compilation or a device probe.
// Argument: Play 266 folder. The trial must have been fetched locally.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const [where]=process.argv.slice(2);
assert(where);
const a='f64655a8f9e2dbc21d445d863c135f4d256c4970',b='f7127ddd1770b092cadeb16d7a3e3859250e9100';
const git=(...args)=>execFileSync('git',args,{maxBuffer:4e6});
const text=(...args)=>git(...args).toString().trim();
const hash=v=>createHash('sha256').update(v).digest('hex');
const f=join(where,'r408-bottle-f7127ddd.bundle');
assert.equal(hash(readFileSync(f)),'ba1a78dde8b1be991494ec91ccf594a692d93a309cb98413a315c00eb6018861');
assert.equal(text('bundle','list-heads',f),b+' refs/heads/r408-bottle');
assert.equal(text('rev-list','--parents','-1',b),b+' '+a);
assert.deepEqual(text('diff','--name-only',a,b).split('\n'),['ASSETS.md','data/props.json','pipeline/blender/loose.py','public/props/bottle.glb']);
const props=r=>JSON.parse(git('show',r+':data/props.json'));
const old=props(a),{bottle,...other}=props(b);
assert.equal(old.shatter.place.length,9);
assert.equal(other.shatter.place.length,8);
assert.deepEqual(bottle.place,old.shatter.place.filter(o=>o.code==='N3'));
assert.deepEqual(bottle.place,[{code:'N3',room:'dock',rot:141,x:11.3,y:0,z:8.5}]);
old.shatter.place=old.shatter.place.filter(o=>o.code!=='N3');
assert.deepEqual(old,other);
assert.equal(other.shatter_broken.place.filter(p=>p.code==='N3/broken').length,1);

// Check the actual position and index streams (not just the author's box).
const buf=git('show',b+':public/props/bottle.glb');
assert.equal(buf.length,bottle.bytes);assert.equal(hash(buf),bottle.sha256);
assert.equal(hash(buf),'2655fb850589f7bd00701fef69abda6a2bade2d92bb7e4ea9bbec8a3a7d26a0b');
assert.equal(buf.toString('ascii',0,4),'glTF');assert.equal(buf.readUInt32LE(4),2);
assert.equal(buf.readUInt32LE(8),buf.length);assert.equal(buf.toString('ascii',16,20),'JSON');
const end=20+buf.readUInt32LE(12),g=JSON.parse(buf.subarray(20,end));
const bin=buf.subarray(end+8);
assert.equal(buf.toString('ascii',end+4,end+8),'BIN\0');assert.equal(bin.length,buf.readUInt32LE(end));
assert.deepEqual(g.nodes,[{mesh:0,name:'bottle__bottle__crock'}]);
assert.equal(g.meshes[0].primitives.length,1);
const p=g.meshes[0].primitives[0];
assert.equal(p.mode??4,4);
assert.match(g.materials[p.material].name,/__crock$/);
function stream(ai,type,componentType,width,bytes){
  const at=g.accessors[ai],v=g.bufferViews[at.bufferView];
  assert.deepEqual([at.type,at.componentType,at.sparse,v.byteStride,v.buffer],[type,componentType,undefined,undefined,0]);
  const from=(at.byteOffset??0)+(v.byteOffset??0);
  assert((at.byteOffset??0)+at.count*bytes*width<=v.byteLength);
  assert(from+at.count*bytes*width<=bin.length);
  return Array.from({length:at.count},(_,j)=>Array.from({length:width},(_,k)=>{
    const offset=from+(j*width+k)*bytes;
    return bytes===4?bin.readFloatLE(offset):bin.readUInt16LE(offset);
  }));
}
const positions=stream(p.attributes.POSITION,'VEC3',5126,3,4);
const indices=stream(p.indices,'SCALAR',5123,1,2).flat();
assert.equal(indices.length,144*3);
assert(indices.every(i=>i<positions.length));assert(positions.flat().every(Number.isFinite));
const used=indices.map(i=>positions[i]);
const box=[Math.min,Math.max].map(fn=>[0,1,2].map(i=>Number(fn(...used.map(v=>v[i])).toFixed(6))));
assert.deepEqual(box,bottle.box);assert.deepEqual(box,[[-.038,0,-.038],[.038,.3,.038]]);

const diff=readFileSync(join(where,'quest-program-keys-diff.json'));
assert.equal(hash(diff),'8aaf90a47cd1538a60bfc128ecd253a60d75dcf2db4bfbdfeec7249c53ee160b');
const d=JSON.parse(diff);
assert.deepEqual([d.base.commit,d.line.commit],[a.slice(0,8),b.slice(0,8)]);
assert.deepEqual([d.base.programs,d.line.programs],[365,366]);
for(const [r,n,m] of [[d.base,365,192],[d.line,366,193]])assert.deepEqual(r.built,{programs:n,textures:67,geometries:m});
assert.deepEqual(d['only on base'],[]);assert.equal(d['only on line'].length,1);
const [added]=d['only on line'];assert(added.key.startsWith('depth,'));assert.equal(added.used,1);
const programs=d['programs of the bottle on line'];
assert.equal(programs.length,8);assert(!programs.some(r=>r.id===added.id));
assert(programs.every(r=>r.name==='prop_crock'&&r.users.some(x=>x.includes('copies: bottle '))&&r.users.some(x=>x.includes('copies: shatter '))));
assert.deepEqual(d['kinds on line'].map(x=>[x.kind,x.copies,x.shown,x.triangles]),[
  ['bottle',1,1,144],['shatter',8,8,480],['shatter_broken',9,0,288]
]);
console.log('R408 BOTTLE: 144 triangles, 76 x 300 x 76 mm, unchanged N3 base and broken record.');
console.log('Play 266 supplied diff only: 365 to 366, added depth key, not a new measurement. Reject at the program limit.');
