// R505. Exercise the real input tables and body in TWO source trees, for
// every paid count of every repair. Unit inputs only, not recordings of a
// player. In particular these stand points are NOT used by case-green-live.
// node tools/lib/case-green-inputs.mjs OLD_TREE R505_TREE
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {map,nav,rules,world,hash} from './listener-walk.mjs';
import {keyWords} from './case-finish-check.mjs';
import {baseline} from './case-finish-read.mjs';
import {target} from './case-green-live.mjs';

const eq=assert.deepEqual,manual=()=>true,door=map.jobs.find(j=>j.code==='J7');
const variants=[
 ['keyboard',null],['drag',{words:'keys, drag'}],
 ['trigger L',{words:'headset',light:'right'}],['trigger R',{words:'headset',light:'left'}],
 ['no words',{byHand:manual}],['custom',{byHand:manual,words:{use:'V',hold:'V, held',grab:'B'}}],
 ['lever only',{words:'headset',byHand:code=>code==='J1'}],
 ['keyboard hand',{words:'keys',byHand:manual}],
 ['glove L',{words:'headset',light:'right',byHand:manual}],
 ['glove R',{words:'headset',light:'left',byHand:manual}]
];
function sourceFiles(dir,expected){
  const git=(...a)=>execFileSync('git',a,{cwd:dir,encoding:'utf8'}).trim();
  eq(git('rev-parse',expected.game+'^{tree}'),expected.tree);
  eq(git('diff','--name-only',expected.game,'--','src','config','data'),'');
  const read=f=>readFileSync(join(dir,f)),load=f=>import(pathToFileURL(join(dir,f)).href);
  eq(JSON.parse(read('data/map.json')),map);eq(JSON.parse(read('config/rules.json')),rules);
  for(const f of ['data/free.u8','data/nav.json','data/sight.u8'])eq(read(f),readFileSync(f));
  return {load,read};
}
async function subject(dir,expected){
  const {read,load}=sourceFiles(dir,expected),I=await load('src/game/input.js');
  const {makeBody}=await load('src/game/body.js');
  const b=makeBody({map,nav,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8'))});
  const speak=s=>b.words(I.wordsOf(s),I.byHandOf(s),I.atEdgeOf(s));
  function meet(job){
    const place=b.jobs.find(q=>q.code===job.code);
    b.start();assert(b.put(nav.x[place.node],nav.y[place.node],place.wx,place.wz));
    eq(place.secs,job.secs);
  }
  function line(job,prog,fixed=false){
    const idx=map.jobs.indexOf(job),code=job.code;
    const night={t:0,P:{entering:0,exiting:0,hidden:-1,hideIdx:-1},
      hideOpen:new Uint8Array(map.hides.length),nmDone:new Float64Array(b.makers.length).fill(-1),
      jobs:[{code,idx,secs:job.secs,prog,fixedAt:fixed?1:-1}]};
    b.step(I.blankIntent(),night);
    if(!fixed)eq([b.state.focus?.kind,b.state.focus?.o.code],['job',code]);
    const {prompt,...rest}=b.state;
    return [prompt,rest];
  }
  return {meet,speak,line,I,guide:read('src/xr/HOW-TO-PLAY-IN-VR.md').toString()};
}
export async function matrix(from,to){
  const a=await subject(resolve(from),baseline),b=await subject(resolve(to),target);
  const engines=[a,b],changes=[],rows=[],counts=[];
  const {dt}=rules;
  eq([dt,map.jobs.length,door.secs,door.fix],[.25,12,3,'Swing the case door shut and turn the key']);
  eq(a.guide.includes(keyWords),false);eq(b.guide.split(keyWords).length-1,2);
  for(const phrase of ['the hand that does not hold the flashlight','turn the wrist further','closing the grip again without turning does not finish it'])
    assert(b.guide.includes(phrase),phrase);
  const old=structuredClone(a.I.WORDS),edited=structuredClone(b.I.WORDS);
  for(const [name,t] of Object.entries(edited)){
    if(name.startsWith('headset')){
      eq(t.byHand.J7,[null,keyWords]);delete t.byHand.J7;
    }
  }
  eq(old,edited);eq(a.I.FIX_WORDS,b.I.FIX_WORDS);
  for(const job of map.jobs){
    const n=job.secs/dt;assert(Number.isInteger(n));counts.push([job.code,job.secs,n]);
    for(const [name,s] of variants)for(let i=0;i<n;i++){
      const prog=i*dt,tail=' ('+(job.secs-prog).toFixed(1)+' s)';
      const [[was,previous],[is,current]]=engines.map(sub=>{
        sub.meet(job);sub.speak(s);return sub.line(job,prog);
      });
      eq(previous,current,job.code+' '+name+' changed body state');
      assert(was&&was.endsWith(tail)&&is.endsWith(tail));
      if(job===door&&name.startsWith('glove')){
        eq(was,door.fix+tail);eq(is,(i*2<n?door.fix:keyWords)+tail);
      }else eq(was,is,job.code+' '+name);
      if(was!==is)changes.push([job.code,name,prog,is]);
      rows.push([job.code,name,prog,was,is]);
    }
  }
  eq(changes.length,2*door.secs/(dt*2));
  const swap=[];
  for(const sub of engines)sub.meet(door);
  for(const [light,prog] of [['left',1.25],['right',1.5],['left',1.5],['right',2.75],['left',2.75]]){
    const [orig,next]=engines.map(sub=>{
      sub.speak({words:'headset',light:()=>light,byHand:manual});return sub.line(door,prog);
    });
    eq(orig[1],next[1]);eq(next[0],(prog<door.secs/2?door.fix:keyWords)+' ('+(door.secs-prog).toFixed(1)+' s)');
    swap.push([light,prog,next[0]]);
  }
  const fixed=engines.map(sub=>sub.line(door,door.secs,true));
  eq(fixed[0],fixed[1]);assert(!fixed[1][0].includes(keyWords));
  const cut=[0,.5-Number.EPSILON,.5,.5+Number.EPSILON,.75,1];
  for(const [,s] of variants){
    const table=b.I.wordsOf(s);
    eq(b.I.byHandWords(table,door.code,door.fix),door.fix);
    for(const w of cut)eq(b.I.byHandWords(table,door.code,door.fix,w),s?.words==='headset'&&w>=.5?keyWords:door.fix);
  }
  return {counts,variants:variants.map(([name])=>name),cases:rows.length,changes,swap,cut,hash:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,2);
  console.log('Inputs',JSON.stringify(await matrix(...paths)));
}
