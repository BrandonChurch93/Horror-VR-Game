// R483. Exercise the actual body and input tables from both checkouts.
// This is a prompt unit test, not evidence that a player reached a job.
// node tools/lib/lever-prompt-cases.mjs ORIGINAL CANDIDATE
import assert from 'node:assert/strict';
import {inspectBuild,introGame,breakerGame} from './comfort-release.mjs';
import {map,nav,world,rules} from './listener-walk.mjs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const eq=assert.deepEqual;
const hands={right:'left',left:'right'};
const line=(light,secs)=>'Lift the lever with your '+hands[light]+' hand ('+secs.toFixed(1)+' s)';
const byHand=()=>true;
const sources=[
  null,{words:'keys, drag'},{words:'headset',light:'right'},{words:'headset',light:'left'},
  {byHand},{byHand,words:{use:'A',hold:'A, held',grab:'B'}},
  {byHand,words:'headset',light:'right'},{byHand,words:'headset',light:'left'}
];
async function reader(site){
  const {makeBody}=await site.load('src/game/body.js');
  const I=await site.load('src/game/input.js');
  const body=makeBody({map,nav,rules,free:new Uint8Array(site.read('data/free.u8')),sight:world.sight});
  function stand(job){
    const o=body.jobs.find(j=>j.code===job.code);body.start();
    assert(body.put(nav.x[o.node],nav.y[o.node],o.wx,o.wz),job.code);
  }
  function source(s){body.words(I.wordsOf(s),I.byHandOf(s),I.atEdgeOf(s));}
  function read(job,prog,fixed=false){
    const {code,secs}=job,idx=map.jobs.indexOf(job);
    const n={t:0,P:{entering:0,exiting:0,hidden:-1,hideIdx:-1},
      jobs:[{code,idx,secs,prog,fixedAt:fixed?1:-1}],
      hideOpen:new Uint8Array(map.hides.length),nmDone:new Float64Array(body.makers.length).fill(-1)};
    body.step(I.blankIntent(),n);
    return body.state.prompt;
  }
  return {stand,source,read};
}
export async function matrix(original,candidate){
  const a=inspectBuild(original),b=inspectBuild(candidate);
  eq([a.summary.game,b.summary.game],[introGame.game,breakerGame.game]);
  for(const f of ['data/map.json','data/nav.json','data/free.u8','data/sight.u8','config/rules.json',
    'src/game/session.js','src/game/game.js','src/xr/input.js','src/xr/settings.js','src/xr/fix.js'])
    assert(a.site.read(f).equals(b.site.read(f)),f);
  const old=await reader(a.site),now=await reader(b.site),changed=[];
  eq(map.jobs.length,12);
  let tested=0;
  for(const job of map.jobs)for(const s of sources)for(const progress of [0,.25,job.secs-.25]){
    const [before,after]=[old,now].map(engine=>{
      engine.stand(job);engine.source(s);return engine.read(job,progress);
    });
    assert(before&&after,job.code);
    const secs=job.secs-progress;
    if(job.code==='J1'&&s?.byHand&&s.words==='headset'){
      eq(before,job.fix+' ('+secs.toFixed(1)+' s)');
      eq(after,line(s.light,secs));
      assert.notEqual(before,after);
      changed.push({light:s.light,progress,before,after});
    }else eq(before,after,job.code+' source '+sources.indexOf(s));
    tested++;
  }
  eq([tested,changed.length],[288,6]);
  // Same body, no new job or resetting progress when the table changes.
  const job=map.jobs.find(j=>j.code==='J1'),swap=[];
  now.stand(job);
  for(const [light,progress] of [['right',0],['right',.25],['left',.25],['left',1.5],['right',1.5],['right',2.75]]){
    now.source({words:'headset',light:()=>light,byHand});
    const shown=now.read(job,progress);eq(shown,line(light,job.secs-progress));
    swap.push(shown);
  }
  assert(!/Lift|lever/.test(now.read(job,job.secs,true)));
  a.site.clean();b.site.clean();
  return {tested,changed,swap};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  const [original,candidate,...rest]=process.argv.slice(2);eq(rest,[]);
  const m=await matrix(original,candidate);
  console.log('R483 prompt matrix',JSON.stringify(m));
}
