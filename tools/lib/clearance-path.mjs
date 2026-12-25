// R680. The live capture sampled 11 of the 15 times a visible tablet
// shared a frame with the countdown. Check the other four by geometry.
// Also test the intermediate body ticks of each recorded constant input.
// These projections are NOT extra rendered frames or a headset test.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {Vector4} from 'three';
import {logbook} from './lockstep-guards.mjs';
import {delivery,game,manifest} from './lockstep-id.mjs';
import {game as installed} from './casket-id.mjs';
import {alternate} from './vitrine-source.mjs';
import {code,tabletAt,mat} from './vitrine-tablet.mjs';

const eq=assert.deepStrictEqual;
eq(process.argv.slice(2),[]);
const {v,digest}=logbook('trial'),test=alternate();
eq([v.summary.game,v.summary.manifest,v.eye],[game,manifest,640]);
for(const [i,name] of delivery.paths.entries()){
  const text=test[name.slice(4,-3)];
  const id=createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
  eq(id,delivery.blobs[i],name);
}
const recipe=await code(installed,test);
const motion=read('src/game/tablet.js','utf8').split('\n').filter(s=>s.trim().startsWith('up += '));
eq(motion.length,1);
const step=new Function('up','on',motion[0]+'\nreturn up;');
const held=v.log.filter(r=>r.game.steps>=36046&&r.game.steps<=36135);
const poses=new Map(v.shots.map(s=>[s.step,s.draw]));
const {eyes,board}=poses.get(36046),half=v.eye/2,minimum=half*recipe.options.words.caseLine.slabGap;
const projections=eyes.map(e=>mat(e.proj).multiply(mat(e.view).invert()));
const project=(p,m)=>{
  const q=new Vector4(...p,1).applyMatrix4(m);
  assert(q.w>0&&Math.abs(q.z)<q.w);
  return half*(1-q.y/q.w);
};
const corners=({size:[w,h],world},z)=>[-1,1].flatMap(x=>[-1,1].flatMap(y=>z.map(d=>
  new Vector4(x*w/2,y*h/2,d,1).applyMatrix4(mat(world)).toArray().slice(0,3))));
const top=projections.map(m=>Math.min(...corners(board,[0]).map(p=>project(p,m))));
const gap=points=>projections.map((m,i)=>top[i]-Math.max(...points.map(p=>project(p,m))));
const rows=[],saved=[],extra=[],packets=[];
let up=0,last=36045,worst=0;
eq([held.length,eyes.length,held[0].tablet],[25,2,false]);
for(const r of held){
  const k=r.game.steps,s=poses.get(k),on=k>=36057&&k<36092;
  eq([r.rig,r.head,r.controls.head,r.board],[held[0].rig,held[0].head,held[0].controls.head,held[0].board]);
  eq([k-last,r.game.tablet,r.controls.left.buttons[1],r.cabinet.parts[1].held],
     [r.controls.n,on,1,true]);
  if(s)eq([s.board,s.eyes.map(e=>[e.view,e.proj])],[board,eyes.map(e=>[e.view,e.proj])]);
  while(last<k){
    up=step(up,on);last++;
    if(last===k)eq(!!up,r.tablet);
    if(!up)continue;
    // Input pose is fixed until the next packet. The world board did not
    // move on this turn. Check both actual and fully raised corners.
    const {d}=tabletAt(r,eyes,up,recipe);
    const moving=gap(d.moving),both=gap([...d.moving,...d.slab]);
    assert(both.every(value=>value>=minimum),'collision at body tick '+last);
    rows.push({k:last,moving,both});
    if(last!==k)continue;
    packets.push(k);
    if(!s){extra.push([k,...moving]);continue;}
    const drawn=corners(s.faces.slab,[-.004,.004]);
    assert(s.drawn);eq(drawn.length,d.moving.length);
    for(const [i,p] of drawn.entries())for(const [j,x] of p.entries())
      worst=Math.max(worst,Math.abs(d.moving[i][j]-x));
    saved.push(k);
  }
}
eq([last,up,packets.length,saved.length,rows.length],[36135,0,15,11,51]);
eq(extra.map(row=>row[0]),[36071,36081,36086,36106]);
assert(worst<1e-6,'reconstructed corner mismatch: '+worst);
const least=key=>Math.min(...rows.flatMap(p=>p[key]));
const result={digest,ticks:rows.length,packets:packets.length,saved:saved.length,extra,worst,
  moving:least('moving'),both:least('both'),minimum,steps:rows.filter(p=>p.moving.includes(least('moving'))).map(p=>p.k),
  trace:createHash('sha256').update(JSON.stringify(rows)).digest('hex')};
console.log('Projected path',JSON.stringify(result));
