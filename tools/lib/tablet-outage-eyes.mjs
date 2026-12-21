// R527. Compare recordings from tools/lib/tablet-outage-record.mjs record DIR GAME 248 again.
// No renderer here. The first image after the outage precedes both diagnostic redraws.
// Keep both sides, not just the passing result: an unmoving scene can hide stale pixels.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {sha,hash,map} from '../../tools/lib/listener-walk.mjs';
import {target} from '../../tools/lib/recorder-target.mjs';
import {route,query,eye} from '../../tools/lib/recorder-route.mjs';
import {unpack} from '../../tools/lib/van-xr-pixels.mjs';
import {driver} from '../../tools/lib/van-xr-live.mjs';
const eq=assert.deepEqual,after=Object.freeze({
  "game": "f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1",
  "tree": "e6ccd479db38cebdb5d975840acccc2e58009374",
  "asset": "assets/index-DasHGvkr.js",
  "js": "65c9083a2f63350d030970d99879ef5e1ac3b732a0c582d0552b4597304c5b3b",
  "html": "0c9dfe4ee8117a340b948035c86cb717a20ba5c1515511debe888e133372f704",
  "files": 130,
  "manifest": "8546c310de824c298370283a2ad13f2d013d293121ad471900b7844d7ce5c185"
});
const labels=['down','row-46','touch','last-32','tick-32','again-1','again-2','tick-33','switch'];
const first='tick-32',redraw='again-1',repeat='again-2';
const state=({pictures,n,label,held,drawn,...r})=>r;
function change(a,b){
  return [0,1].map(e=>{
    let n=0,x0=eye,y0=eye,x1=-1,y1=-1;
    for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
      const j=3*((2*y+e)*eye+x);
      if(a[j]===b[j]&&a[j+1]===b[j+1]&&a[j+2]===b[j+2])continue;
      n++;x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
    }
    return {n,box:n?[x0,y0,x1,y1]:null};
  });
}
function place([name,shown,[x,,z]]){
  eq([name,shown],['statue',true]);
  const rooms=map.rooms.filter(r=>r.rects.some(([l,t,h,b])=>x>l&&x<h&&z>t&&z<b));
  eq(rooms.length,1);return rooms[0].name;
}
async function visit(dir,now){
  const bytes=read(join(dir,'feed.json.gz')),v=JSON.parse(gunzipSync(bytes)),spec=now?after:target;
  eq(v.summary,spec);eq(v.script,spec.js);eq(v.query,{...query,seed:248});eq(v.iwer,driver);
  eq([v.mode,v.eye,v.device,v.stop,v.errors,v.failed,v.blocked],['again',eye,'Meta Quest 3',null,[],[],[]]);
  assert(v.card.includes('SwiftShader'));eq(v.breaks,[26.75,1606,'down','row-46']);
  const {rows,labels:names}=route('hold');
  for(const k of ['lower','verify']){
    const a=rows[names.indexOf(k)];eq(a.left.buttons[4],1);a.left.buttons[4]=0;
  }
  eq(v.commands,hash(rows));eq(v.commands,'34bd30278591ace1200ad40b53c72070e493103ed1e910584bc7637f1273b951');
  eq(v.program,'368ddf775cd8c9720b86dadc944c105527d14717e08f4d8035610f50bd1cea9c');
  eq(v.log.length,118);eq(v.shots.map(s=>s.label),labels);eq(v.photos,labels.filter(s=>!s.startsWith('again-')));
  const base=v.log.filter(r=>!r.held);eq(base.length,rows.length);
  for(const [i,r] of base.entries())eq([r.i,r.n,r.label],[i,rows[i].n,names[i]||'row-'+i]);
  const at=n=>v.log.find(r=>r.label===n),B=at('down'),E=at(first),A=at(redraw),R=at(repeat),S=at('switch');
  const outage=v.log.filter(r=>r.noPicture);
  eq(outage,v.log.slice(46,103));eq([outage[0].step,outage.at(-1).step],[1652,2970]);
  for(const r of outage){
    eq(r.noPicture,['No picture.','The camera server is down.']);
    eq([r.camera,r.tablet,r.drawn,r.fault.code,r.fault.fixedAt],[4,true,6,'J11',-1]);
  }
  eq([B.step,B.camera,B.drawn,B.noPicture,B.t],[1592,4,6,null,26.5]);
  eq([E.i,E.step,E.t,E.camera,E.tablet,E.noPicture,E.held,E.drawn],[103,2971,49.5,4,true,null,false,now?7:6]);
  eq([E.lines.at(-1),E.name,S.name,S.camera,S.step],['Nothing broken right now.','Sculpture court','Antiquities',5,3078]);
  eq(E.fault,{code:'J11',room:'office',brokeAt:26.75,fixedAt:49.5,worked:8,secs:8,loud:false});
  eq(v.final.faults,[E.fault]);eq([B.creatures[0][2],E.creatures[0][2]],[[9.6,.5,35.4],[14.73,0,21.39]]);
  eq([place(B.creatures[0]),place(E.creatures[0])],['Sculpture court','Armour hall']);
  eq(B.creatures.slice(1),E.creatures.slice(1));eq(v.log.filter(r=>r.held),[A,R]);
  for(const [i,r] of [A,R].entries()){
    eq(state(r),state(E));eq([r.held,r.n,r.pictures-E.pictures,r.drawn-E.drawn],['feedAgain',0,i+1,i+1]);
  }
  const px={};
  for(const s of v.shots){
    const r=at(s.label);eq([s.index,s.step,s.frames.length],[r.i,r.step,1]);
    const f=s.frames[0];eq(f.frame,f.probe);eq(f.frame,[r.pictures,r.step+119,r.step,'night',2,r.prompt]);assert(f.unlike>0);
    // Lossless WebP and raw RGB digests, both per-eye independent WebGL samples.
    [px[s.label]]=await unpack(s,p=>read(join(dir,p)),eye);
  }
  assert(px[redraw].equals(px[repeat]));assert(!px.switch.equals(px[repeat]));
  const delta=change(px[first],px[redraw]);
  eq(delta,now?[{n:0,box:null},{n:0,box:null}]:[{n:80,box:[343,261,349,279]},{n:96,box:[306,261,312,279]}]);
  return {v,px,receipt:{game:spec.game,digest:sha(bytes),outage:outage.length,counts:[B,E,A,R,S].map(r=>r.drawn),delta,
    first:sha(px[first]),redraw:sha(px[redraw]),later:sha(px['tick-33']),switch:sha(px.switch)}};
}
export async function evidence(oldDir,newDir){
  const old=await visit(oldDir,false),now=await visit(newDir,true);
  for(const k of ['commands','query','version','card','device','iwer','program','photos','breaks','final'])eq(now.v[k],old.v[k],k);
  const exceptDraw=({drawn,...r})=>r;
  eq(old.v.log.map(exceptDraw),now.v.log.map(exceptDraw));
  eq(old.v.log.slice(0,103),now.v.log.slice(0,103));
  for(const k of labels)if(k!==first)assert(now.px[k].equals(old.px[k]),k);
  assert(now.px[first].equals(old.px[redraw]));
  const record={game:after.game,tree:after.tree,previous:target.game,commands:now.v.commands,program:now.v.program,
    version:now.v.version,card:now.v.card,before:old.receipt,after:now.receipt};
  return {old,now,record};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);eq(dirs.length,2);
  const {record}=await evidence(...dirs);
  console.log('Stereo',JSON.stringify(record));
  console.log('Matched both first views to their held redraws on the two tested products.');
}
