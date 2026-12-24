// Use the same depth convention as the diagnostic. Until the merge is
// installed, run the rig from the isolated release, not the lead's game.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {managed,clocks} from './parallax-live.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {fixed,test} from './parallax-depth.mjs';
import {samples,surfaces} from './stoop-eyes.mjs';
import {game} from './stoop-id.mjs';
const eq=assert.deepStrictEqual,rd=fs.readFileSync,w='out/work/';
const dir=w+'stoop512-cloud/',round=x=>+x.toFixed(6);
async function rig(source){
  assert(['trial','installed'].includes(source));
  const root=source==='trial'?w+'trial512/':'';
  eq(sha(rd(root+'src/creatures/standins.js')),'1d25e08af23a291cf9d03cad61b9633121abf3cf8b34b97ec479a15445390811');
  eq(sha(rd(root+'src/game/game.js')),'4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488');
  const script=root+'tools/lib/parallax-depth.mjs';
  eq(sha(rd(script,'utf8').replace('export function test(','function test(')),
     'c41e68349b75c1e18cdb926637c1c925a32a52422ed74365f04fc3dcb472a6a1');
  return (await import(pathToFileURL(script))).reconstruct;
}
export async function depth(source){
  const reconstruct=await rig(source),receipt=rd(dir+'receipt.json'),r=JSON.parse(receipt);
  const b=rd(w+'pixels512.json'),proof=JSON.parse(b),prev=rd(w+'depth511.json'),old=JSON.parse(prev);
  eq([proof.receipt,r.game,r.ok,r.errors,sha(prev),old.input],[sha(receipt),game,true,[],surfaces,samples]);
  const {api}=await engine(),room=await fixed(),views=[],changed=[];
  eq([room.stamp,room.faces.length],[old.room,old.triangles]);
  const rows=JSON.parse(rd(w+'stoop512-stage/site.json')).game.rows;
  eq(rows.find(row=>row[0]===room.file)[2],room.stamp);
  for(const m of Object.keys(clocks)){
    const get=name=>{
      const key=m+'/'+name,buf=rd(dir+key);
      eq(r.entries[key],[buf.length,sha(buf)]);return buf;
    };
    const v=JSON.parse(gunzipSync(get('visit.json.gz'))),shots=v.shots.filter(s=>s.audit);
    eq([v.mode,v.commands,v.assets.filter(s=>s===room.file)],[m,managed(m).commands,[room.file]]);
    const metrics=proof.views.filter(q=>q.m===m&&q.pose),steps=shots.map(s=>s.step);
    eq(steps,metrics.map(q=>q.k));
    const poses=await reconstruct(api,m,new Set(steps));
    for(const [i,s] of shots.entries()){
      const k=s.step,a=poses.get(k),q=metrics[i],pixels=await decode(s,640,get);
      const prior=old.views[views.length];
      eq([q.pose.root,q.live,q.pose.lens,prior.m,prior.k],
        [a.foot.map(x=>+x.toFixed(2)),sha(pixels.live),hash(s.draw.eyes),m,k]);
      const eyes=s.draw.eyes.map((e,j)=>test(e,j,a,room.faces,s.head[j],pixels,q.eyes[j]));
      const row={m,k,pose:a.pose,centre:a.centre.map(round),heights:a.heights,eyes};
      if(a.pose===prior.pose)eq(row,prior,m+' unchanged '+k);
      else{
        assert(m==='hold'||m==='tomb',m+' unexpected change at '+k);
        changed.push([m,k]);
      }
      views.push(row);
      const read=t=>[t.mesh,t.open,t.blocks.tomb_roof??0,t.live,t.lit].join('/');
      console.log('Head',m,k,...row.heights,...eyes.map((e,j)=>read(prior.eyes[j].head)+' -> '+read(e.head)));
    }
  }
  eq([views.length,old.views.length],[36,36]);
  for(const [m,k] of [['hold',42016],['tomb',41911]]){
    const at=rows=>rows.find(q=>q.m===m&&q.k===k),a=at(old.views),z=at(views);
    assert(a.eyes.every(e=>e.head.blocks.tomb_roof>e.head.mesh*.9));
    assert(z.eyes.every(e=>e.head.mesh&&e.head.open===e.head.mesh&&e.head.lit>0),m+' head still obscured');
  }
  return {input:sha(b),previous:surfaces,room:room.stamp,triangles:room.faces.length,views,changed};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,source,...rest]=process.argv.slice(2);eq(rest,[]);assert(['read','write','scan'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const raw=Buffer.from(JSON.stringify(await depth(source))+'\n'),p=w+'depth512.json';
  if(op==='write')fs.writeFileSync(p,raw,{flag:'wx',flush:true});
  if(op!=='scan')assert(raw.equals(rd(p)));
  console.log('Depth evidence',sha(raw),raw.length);
}
