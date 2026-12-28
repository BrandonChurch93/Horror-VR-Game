// R515: read-only companion to tools/balance.mjs --original 200.
// No result files are overwritten. With --cold read the saved distance
// table in memory; otherwise supply data/dist.u16 as for the original test.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {brotliDecompressSync} from 'node:zlib';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {makeWorld} from '../../src/sim/night.js';
import {loadWorld} from './world-node.mjs';
import {source,checked,sha,asModule} from './amphora-variant.mjs';

const flags=process.argv.slice(2);
assert(flags.every(f=>['--cold','--audit-rows'].includes(f)));
const eq=assert.deepEqual,keys=['careless','average','careful'];
const json=f=>JSON.parse(read(f)),cfg=json('config/rules.json');delete cfg._from;
const report=json('out/balance.json'),n=json('out/balance-original.json').nights/keys.length;
eq([n,report.seed0,report.nights],[200,0,1500]);
const band=json('archive/2026-12-28/showcase.json').quality.bandPoints;
const tested=flags.includes('--audit-rows')?['original','candidate'].map((id,i)=>{
  const digest=['a9f091369d39379a12e3ea5029bd10ed70f199aeb8555a5e1a0324c75095b9ff',
    '30f415cb764d7d1f82d3e7f753cee16ba06cb868d357a809e471ee3cbc79d66d'][i];
  const r=JSON.parse(checked('out/work/owner408-seeds/r515b-balance-'+id+'-1500.json',digest));
  eq([r.mode,r.nights,r.rows.length],[id,report.nights,report.nights]);
  assert(r.rows.every(x=>x.length===keys.length));return r;
}):null;
if(tested){
  for(const [j,key] of keys.entries()){
    const baseline=report.players[key],rows=tested.map(t=>t.rows.map(r=>r[j]));
    let gain=0,loss=0,same=0;
    for(const [i,r] of rows[0].entries()){
      const v=rows[1][i];gain+=+(v[0]>r[0]);loss+=+(v[0]<r[0]);same+=+(JSON.stringify(r)===JSON.stringify(v));
    }
    const results=rows.map((rr,i)=>{
      const by={},count=rr.filter(r=>r[0]).length;
      for(const [win,who,t] of rr){
        assert((win===0||win===1)&&(!win||!who));
        if(who){assert(['lamp','listener','statue'].includes(who)&&t>=0);by[who]=(by[who]??0)+1;}
        else eq(t,-1);
      }
      const pct=+(100*count/rr.length).toFixed(1),delta=+(pct-baseline.round15).toFixed(1);
      eq({wins:count,winPct:pct,caughtBy:by},tested[i].players[key]);
      if(!i)eq([by,pct,delta],[baseline.caughtBy,baseline.winPct,baseline.diff]);
      return {count,pct,delta,inside:Math.abs(delta)<=band,by};
    });
    eq(results[1].count-results[0].count,gain-loss);
    console.log('Archived',JSON.stringify({key,band,n:report.nights,results,same,gain,loss}));
  }
}

checked('tools/frozen/sim.round15.cjs','35763e1ea25c9d20e8c804f8e4b3f972e9f28f2d0719f89c6404eabee2aea493');
const frozen=createRequire(import.meta.url)('../frozen/sim.round15.cjs');
const game=await import('../../src/sim/night.js'),trial=await import(asModule(source('return')));
const nav=JSON.parse(checked('data/nav.json','f1a612dab85adb10078aac5d5f38d7df44317f98f6a56b4f9a978b211647272c'));
const sight=checked('data/sight.u8','719260734e8aa1678fd744a488394114a893a7e68ddc971a97665e077fd85d8f');
const bytes=2*nav.N*nav.N;
function reference(){
  let w;
  if(flags.includes('--cold')){
    const b=brotliDecompressSync(checked('out/work/nav338.br',
      '220c95a878ee50156fc5b360c049f74444ee7db52bb01e170ecf428b2caf09ef'),{maxOutputLength:bytes});
    eq(b.length,bytes);
    const table=new Uint16Array(b.buffer,b.byteOffset,bytes/2);
    for(let i=1;i<table.length;i++)table[i]+=table[i-1];
    w=makeWorld({nav,sight,table});
  }else w=frozen.loadWorld('data');
  eq(sha(Buffer.from(w.D.buffer,w.D.byteOffset,w.D.byteLength)),
    'bfaa815b957847c35ef5b4738d6050b97b10d1c6292162cd9c28a6f24d7821c7');
  return frozen.createSim(w);
}
const modules=[frozen,game,trial];
const sims=[reference(),...modules.slice(1).map(m=>m.createSim(loadWorld('data',{losTable:false,keep:1500})))];
const row=r=>[+!!r.win,r.caughtBy??'',r.tCatch];
for(const [i,player] of keys.entries()){
  const h=modules.map(()=>createHash('sha256'));
  const changes={full:0,catchOrWin:0,first:null,gain:0,loss:0};
  for(let seed=0;seed<n;seed++){
    const results=sims.map((s,j)=>s.runNight(cfg,modules[j].SKILLS[player],seed,{}));
    const records=results.map((r,j)=>{const text=JSON.stringify(r);h[j].update(text+'\n');return text;});
    eq(records[0],records[1],'control drift '+player+' '+seed);
    const [a,b]=results.slice(1).map(row);
    if(tested)eq([a,b],tested.map(t=>t.rows[seed][i]));
    if(records[0]!==records[2]){
      changes.full++;
      if(!changes.first)changes.first={seed,game:a,trial:b};
    }
    changes.catchOrWin+=+(JSON.stringify(a)!==JSON.stringify(b));
    changes.gain+=+(b[0]>a[0]);changes.loss+=+(b[0]<a[0]);
  }
  const [original,live,candidate]=h.map(x=>x.digest('hex'));
  eq(original,live);assert(changes.full&&changes.catchOrWin&&original!==candidate);
  console.log('Frozen',JSON.stringify({player,n,original,live,candidate,changes}));
}
