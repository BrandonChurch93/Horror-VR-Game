// R729. A candidate only. Test the game's existing backed door on the
// sprint without borrowing the Statue's head fit or changing the night.
// node tools/lib/rush-door.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {rejoin} from '../../src/world/joined.js';
import {hash,sha,map} from './listener-walk.mjs';
import {recorded,folder,ages,contact} from './rush-replay.mjs';
import {interrupted as prior,hinge,lidFor} from './crypt-source.mjs';
import {geometryHash,load,split} from './crypt-trial.mjs';

const eq=assert.deepStrictEqual;
export const game='5212caaafd7d9f9ffb2fda697c576a204404ab96',path='src/xr/index.js';
export const original='47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569';

export function interrupted(phase, state, spot, catchNow) {
  if (phase !== 'caught' || state.phase !== 'entering' || spot?.code !== 'H17' ||
      (catchNow?.who !== 'statue' && catchNow?.who !== 'listener') || catchNow.black !== false) return null;
  const box = spot.piece;
  return box?.room === 'antiq' && box.id === 'sarcophagus' && box.shape === 'rect' ? box : null;
}

export function source(root='.'){
  let code=read(join(root,path),'utf8');eq(sha(code),original);
  // Compare the implementations used for geometry checks byte for byte
  // with the live, always-lined hinge and its session cleanup.
  const metal=hinge.toString().replace(', lined)',')').replace('lined && here','here').replace('if (lined) for','for');
  const door=lidFor.toString().replaceAll(', lined)',')');
  for(const s of [metal,door,"session.on('leave', () => {",'    lid(null);',
    "const openLid = lid(recess, XR.hands.light === 'right' ? 'left' : 'right');"]){
    eq(code.split(s).length,2,s.slice(0,100));
  }
  function replace(a,b){
    eq(code.split(a).length,2,a.slice(0,80));assert(!code.includes(b));
    code=code.replace(a,()=>b);
  }
  replace('    if (recess) fit.apply(', '    if (recess && who === 0) fit.apply(');
  replace('// R725. Only a Statue catch during entry at H17. Open the front for the visible\n'+
    '// catch, not for ordinary hiding. Undo both drawing changes on leave or black.',
    '// R729. A Statue or Listener catch can interrupt entry at H17. Leave the\n'+
    '// door open only until black or leaving XR. Only the Statue needs a fit.');
  replace(prior.toString(),interrupted.toString());
  return code;
}

const box=map.furn.find(f=>f.id==='sarcophagus');
const spots=map.hides.map(h=>({...h,piece:map.furn.find(f=>f.id===h.obj)}));
const here=spots.find(h=>h.code==='H17');
function scope(){
  let total=0,changed=0,kept=0;
  for(const h of [...spots,null])for(const phase of ['title','night','caught','dawn'])
    for(const mode of ['free','entering','hidden','exiting'])
      for(const who of ['statue','listener','lamp',undefined])for(const black of [true,false,undefined]){
        const args=[phase,{phase:mode},h,{who,black}];
        const old=prior(...args),now=interrupted(...args);
        const caught=phase==='caught'&&mode==='entering'&&h===here&&black===false;
        eq(old,caught&&who==='statue'?box:null);eq(now,caught&&['statue','listener'].includes(who)?box:null);
        total++;if(old!==now)changed++;else if(old)kept++;
      }
  eq([spots.length,changed,kept],[23,1,1]);
  for(const piece of [null,{...box,id:'shrine'},{...box,room:'staff'},{...box,shape:'circle'}])
    eq(interrupted('caught',{phase:'entering'},{...here,piece},{who:'listener',black:false}),null);
  eq(interrupted('caught',{phase:'entering'},here,null),null);
  return {total,changed,kept};
}

// Exercise actual GLB geometry and the room join, for both grips.
// Repeating the last display cannot allocate the lid a second time.
export async function setup(run=recorded()){
  const {v}=run,code=source(),gate=scope();
  const {scene,m,g}=await load(),before=geometryHash(g);
  const sets={},result={game,path,original,trial:sha(code),gate,before,hands:{}};
  const list=['left','right'];
  for(const hand of list)sets[hand]=split(g,hand,true);
  for(const hand of list){
    const lid=lidFor(scene,rejoin,true),seen=[],removed=[];
    let copy=null,step=null;
    for(const r of v.log){
      const spot=spots[r.game.hidden],q=interrupted(r.phase,r.game,spot,r.caught);
      eq(!!q,r.night===1&&r.phase==='caught'&&!r.caught.black);
      eq(prior(r.phase,r.game,spot,r.caught),null);
      step=r.catch?.steps??null;
      eq(lid(q,hand),!!q);
      if(q){
        eq([r.game.steps,r.game.phase,spot.code,r.light],[contact,'entering','H17','right']);
        if(!copy){
          copy=m.geometry;assert(copy!==g);
          eq(geometryHash(copy),sets[hand].fingerprint);
          copy.addEventListener('dispose',()=>removed.push(step));
        }
        assert(m.geometry===copy);seen.push(step);
      }else assert(m.geometry===g);
    }
    eq(seen,ages);eq(removed,[85]);
    let releases=0;
    const take=k=>{
      eq(lid(box,k),true);
      assert(m.geometry!==g);eq(geometryHash(m.geometry),sets[k].fingerprint);
      m.geometry.addEventListener('dispose',()=>releases++);
    };
    take(hand);take(list.find(h=>h!==hand));eq(releases,1);
    eq(lid(null),false);eq(lid(null),false);
    eq(releases,2);assert(m.geometry===g);eq(geometryHash(g),before);
    result.hands[hand]={fingerprint:sets[hand].fingerprint,seen,removed,releases};
  }
  assert(!hinge(g,box,'missing',true));
  assert(!hinge(g,{...box,y0:box.y0+.05},'left',true));
  return {result,sets};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {result}=await setup(recorded(process.argv[2]??folder));
  console.log('Lid',hash(result),JSON.stringify(result));
}
