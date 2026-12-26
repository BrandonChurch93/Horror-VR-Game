// R730. In-memory display trial, not an installation or headset test.
// Check BOTH sides of every translated triangle against the sweep and
// depth work, the join invalidations, and the lifetime of the copy.
// node tools/lib/stow-room.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {Vector3,Triangle} from 'three';
import {rejoin} from '../../src/world/joined.js';
import {map,hash,sha,hz} from './listener-walk.mjs';
import {load,split,geometryHash} from './crypt-trial.mjs';
import {interrupted as prior} from './crypt-source.mjs';
import {source as swung,interrupted} from './rush-door.mjs';
import {revision} from './rush-build.mjs';
import {folder,ages} from './rush-replay.mjs';
import {watch} from './stow-entry.mjs';
import {moved,hands,paths} from './stow-sweep.mjs';

const eq=assert.deepStrictEqual;
const spots=map.hides.map(h=>({...h,piece:map.furn.find(f=>f.id===h.obj)}));
const spot=spots[16],box=spot.piece;
eq([spot.code,box.id,hz],['H17','sarcophagus',60]);

// Build from the previous experiment, not from an edited game file.
// Leave the short hand-operated panel alone. Entry itself is black.
// The geometry is only needed for the interrupted, visible catch.
export function source(root='.'){
  let text=swung(root);eq(sha(text),revision);
  function replace(a,b){
    eq(text.split(a).length,2,a);
    text=text.replace(a,()=>b);
  }
  const {p,keys}=paths.C,[,slide,back,angle]=keys.at(-1);
  eq([p,slide,back,angle],[.9,{left:1.24,right:.9},.05,90]);
  const clock=watch.toString().replace('function watch(){',
    "function watch(){\n  const hands = ['left', 'right'], wait = 15;");
  replace('  const lid = lidFor(scene, rejoin);',
    '  const lid = lidFor(scene, rejoin);\n  let stow = watch();');
  replace('    lid(null);','    lid(null);\n    stow = watch();');
  replace("      const openLid = lid(recess, XR.hands.light === 'right' ? 'left' : 'right');",
    ["      const rail = stow({ phase: ph, game: gb.state, veil: { dark: cut },",
     "        caught: ph === 'caught' ? G.caught() : null, light: XR.hands.light, night: G.session });",
     "      const listener = ph === 'caught' && G.caught()?.who === 'listener';",
     "      const openLid = lid(listener && !rail?.draw ? null : recess,",
     "        XR.hands.light === 'right' ? 'left' : 'right', !!rail?.draw);"].join('\n'));
  replace('function hinge(g, box, hand) {',clock+'\n\nfunction hinge(g, box, hand, stowed) {');
  replace('f.setXYZ(i, pin, p.getY(i), z0 - Math.abs(p.getX(i) - pin));',
    ["f.setXYZ(i,", "      stowed ? pin + (hand === 'left' ? -1.24 : .9) : pin, p.getY(i),",
     "      z0 - Math.abs(p.getX(i) - pin) + (stowed ? .95 : 0));"].join('\n'));
  replace('return (box, hand) => {','return (box, hand, stowed = false) => {');
  replace('live.hand !== hand))','live.hand !== hand || live.stowed !== stowed))');
  replace('part = hinge(original, box, hand);','part = hinge(original, box, hand, stowed);');
  replace('live = { box, hand, metal, original, copy };','live = { box, hand, metal, original, copy, stowed };');
  return text;
}

// Exercise the same closure bodies as the module swap. Avoid a second
// implementation of the vertex transform or display decision in the test.
async function display(text){
  const part=(a,b)=>{
    eq(text.split(a).length,2);const i=text.indexOf(a),j=text.indexOf(b,i);
    assert(j>i);return text.slice(i,j).trimEnd();
  };
  const functions=part('function watch(){','function progress(s, c) {');
  const frame=part('      const recess = ph ===','      if (ph === \'caught\') catchOnHead');
  const code=[
    'import * as THREE from '+JSON.stringify(import.meta.resolve('three'))+';',
    interrupted.toString(),functions,
    'export {hinge};',
    'export function view(scene,rejoin){',
    part('  const lid = lidFor(scene, rejoin);','  let stow = watch();'),'let stow = watch();',
    'return {leave(){lid(null);stow=watch();}, frame(r,spot){',
    'const ph=r.phase,gb={state:r.game,hides:{[r.game.hidden]:spot}},cut=r.veil.dark;',
    'const G={caught:()=>r.caught,session:r.night},XR={hands:{light:r.light}};',
    frame,'return {open:!!openLid,fit:!!openLid&&r.caught.who==="statue"};}};}'
  ].join('\n');
  return import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
}
function validate(hinge,g,h){
  const set=split(g,h,true),sweep=moved(set,'C',h);
  const a=hinge(g,box,h,false),b=hinge(g,box,h,true);
  eq(geometryHash(a.copy),set.fingerprint);
  const {shell,moving,copy}=b,base=g.index.count;
  eq([shell,moving,copy.index.array],[a.shell,a.moving,a.copy.index.array]);
  const corners=new Set(),faces=[];
  for(let j=0;j<copy.index.count;j+=3){
    const back=j>=base,k=back?shell[(j-base)/3]:j;
    if(!moving.has(g.index.getX(k)))continue;
    const tri=[],normals=[];
    for(let i=0;i<3;i++){
      const id=copy.index.getX(j+i);
      tri.push(new Vector3().fromBufferAttribute(copy.attributes.position,id));
      normals.push(new Vector3().fromBufferAttribute(copy.attributes.normal,id));
      corners.add(id);
    }
    const normal=new Triangle(...tri).getNormal(new Vector3());
    for(const n of normals)assert(normal.dot(n)>.99999);
    faces.push({name:back?'reverse lid':'lid',tri});
  }
  eq([corners.size,faces],[72,sweep]);
  for(const [key,v] of Object.entries(copy.attributes)){
    const old=a.copy.attributes[key];
    for(let i=0;i<v.count;i++)for(let j=0;j<v.itemSize;j++)
      if(!corners.has(i)||key!=='position'||j===1)eq(v.getComponent(i,j),old.getComponent(i,j));
  }
  const info={faces:hash(faces),old:set.fingerprint,park:geometryHash(copy)};
  assert(info.old!==info.park);a.copy.dispose();copy.dispose();
  return info;
}
export async function inspect(dir=folder){
  const text=source(),{hinge,view}=await display(text),{scene,m,g}=await load();
  const original=geometryHash(g),room=m.parent;
  const tape=readFileSync(join(dir,'room.json.xz'));
  eq(sha(tape),'f134c7de9a2f00aca8284ae382566b774d15ec2b0d3bd37b82f4fe36b8c54a55');
  const db=JSON.parse(execFileSync('xz',['-dc'],{input:tape,maxBuffer:240*1024**2}));
  const sides={},cases=[];
  for(const h of hands){
    sides[h]=validate(hinge,g,h);
    for(const v of db.visits){
      eq(sha(JSON.stringify(v)+'\n'),db.records[v.mode]);
      const seen=[],disposed=[],events=[];
      let copy,age=null;
      const latch=view(scene,parent=>{
        assert(parent===room);events.push([age,m.geometry===g?'restore':'open']);rejoin(parent);
      });
      const tick=r=>{
        const place=spots[r.game.hidden],old=prior(r.phase,r.game,place,r.caught);
        age=r.catch?.steps??null;
        const expect=v.mode==='run'&&r.phase==='caught'&&!r.caught.black;
        const x={...r,light:h==='left'?'right':'left'};
        const t=latch.frame(x,place);
        eq(t,{open:!!old||expect,fit:!!old});
        const geom=m.geometry;
        eq(latch.frame(x,place),t);assert(m.geometry===geom);
        if(!t.open){assert(geom===g);return;}
        if(!copy){
          copy=geom;assert(copy!==g);eq(geometryHash(copy),expect?sides[h].park:sides[h].old);
          copy.addEventListener('dispose',()=>disposed.push(age));
        }
        assert(geom===copy);seen.push(age);
      };
      for(const r of v.log)tick(r);
      latch.leave();assert(m.geometry===g);
      eq(geometryHash(g),original);
      if(v.mode==='run')eq(seen,ages);
      if(v.mode==='beam')eq(seen,[]);else eq(seen[0],0);
      eq(disposed,seen.length?[85]:[]);
      eq(events,seen.length?[[0,'open'],[85,'restore']]:[]);
      const result={mode:v.mode,h,seen:seen.slice(),events:events.slice(),disposed:disposed.slice()};
      cases.push(result);
      if(v.mode==='run'){
        copy=null;const rows=v.log.slice(0,v.interruption.i+1);
        for(const r of rows)tick(r);
        latch.leave();latch.leave();assert(m.geometry===g);
        eq([disposed,events.slice(2)],[[85,0],[[0,'open'],[0,'restore']]]);
        const last=rows.at(-1);
        eq(latch.frame({...last,light:h==='left'?'right':'left'},spot),{open:false,fit:false});
        assert(m.geometry===g);
        result.leave={events:events.slice(2),disposed:disposed.slice(1),stale:false};
      }
    }
  }
  eq(cases.length,6);eq(geometryHash(g),original);
  return {module:sha(text),original,sides,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const record=await inspect(process.argv[2]);
  console.log('Assembly',hash(record),JSON.stringify(record));
}
