// R628. Cross-check the two separate recordings against the recording
// host's mask report. Takes the original visit archives; the large omitted
// images need not be copied to the machine doing this independent read.
// node tools/lib/breaker-clear-confirm.mjs PREFIX PIN BUILD-LOG REPORT-DIR MODE... [--tablet]
// --tablet additionally compares the original and new step-22567.webp
// from the incomplete repair. These are live pictures, not frozen masks.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {Matrix4} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {load,stock} from './breaker-clear-build.mjs';
import {marks,study,masks,visits} from './breaker-clear-live.mjs';
import {route} from './breaker-clear-eyes.mjs';
import {packages} from './breaker-clear-night.mjs';
import {glyphs} from './trolley-ink-eyes.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {unpack} from './van-xr-pixels.mjs';

const [prefix,pinFile,log,folder,...keys]=process.argv.slice(2);
const tablet=keys.at(-1)==='--tablet';
if(tablet){keys.pop();assert(keys.includes('release'));}
const eq=assert.deepStrictEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' vs '+b);
const names=['xr words prompt','hand: left','breaker_lever__lever__metal'];
const num=x=>Math.round(x*1000)/1000;
const pin=JSON.parse(read(pinFile)),builds=packages(log,pin);
assert(keys.length&&new Set(keys).size===keys.length&&keys.every(k=>visits.includes(k)));
const checkHash=h=>assert(/^[a-f0-9]{64}$/.test(h));
const lensRows=(q,field)=>q.effect.map(e=>e[field].covered);
const oldMask={
  left:[[1395,1479],[158,193]],right:[[1571,1345],[200,230]],
  look:[[1250,1326],[139,165]],release:[[981,924],[0,0]]
};
// Independently predict height for the unrolled, straight, symmetric
// lenses of these four tapes. No claim about a rolled or asymmetric lens.
function height(r,trial){
  const b=r.board,h=r.head;
  eq([b.high,b.wide],[.225,.9]);near(h.roll,0);
  const yaw=h.yaw*Math.PI/180;
  near(Math.cos(yaw-b.yaw),1);
  const depth=-(b.x-h.x)*Math.sin(yaw)-(b.z-h.z)*Math.cos(yaw);
  const top=(h.pitch+45)*Math.PI/180;
  const expected=trial?Math.min(.2,Math.tan(top)*depth-b.high/2):-.38;
  near(b.y-h.y,expected);return num(b.y);
}
async function validate(item,report,prior,build){
  const {rows,files,reads,...rest}=report,{v,p}=item;
  const proof=route(item,prior);
  eq(proof,rest);
  eq([network(v,build),reads,rows.map(row=>row.k)],
    [{requests:123,distinct:122},134,marks]);
  eq(proof.placements.length,proof.key==='release'?75:51);
  const positions=v.log.filter(r=>r.prompt?.startsWith('Lift the lever')).map(r=>height(r,!!prior));
  const lenses=[],fingerprint=[];
  let count=0,images=1;
  for(const s of v.shots){
    const r=v.log[s.index];
    eq([s.step,s.clock],[r.game.steps,r.clock]);
    for(const f of s.frames){
      checkHash(f.image.raw);checkHash(f.image.rgb);
      if(f.image.webp){images++;checkHash(f.image.webp);}
      eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words,f.draws.error,f.draws.omit],
        [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines,0,false]);
      eq(f.gl.length,2);assert(f.draws.canvas>0);count++;
      fingerprint.push([s.label,s.step,f.mask,f.gl,f.image]);
    }
    const [f,off]=s.frames,last=s.frames.at(-1);
    eq([f.mask,f.gl,f.image.rgb,last.mask],[0,last.gl,last.image.rgb,0]);
    const row=rows.find(x=>x.k===s.step);
    if(s.part){
      eq([s.label,s.frames.map(h=>h.mask)],[s.part+'-'+s.step,[0,s.part,0]]);
      if(s.part==='panel')eq([f.image.rgb,off.image.rgb],[row.rgb,row.background]);
      else eq([f.image.rgb,off.image.rgb],[row.background,row.under[s.part]]);
      continue;
    }
    eq([row.rgb,row.identity,row.pitch,row.text,row.paid,row.held],
      [f.image.rgb,f.image.webp,num(r.head.pitch),r.prompt,r.faults[1]?.worked,r.breaker.panel?.held]);
    eq([s.display.frame,s.display.gl,s.label],[r.count,f.gl,'step-'+s.step]);
    const tablet=[19680,22567].includes(s.step);
    eq([s.display.identical,r.tabletState,s.frames.map(q=>q.mask)],
      [tablet?null:true,tablet,tablet?[0]:[0,1,2,0]]);
    eq(!!s.ink,study.includes(s.step));
    if(!s.ink)continue;
    const {pose}=s.ink;
    eq(row.placement,r.board.y);eq(row.pose,hash(pose.slice(1)));
    eq(pose.map(m=>m.mask),[1,1,1]);
    // The skinned object keeps the asset name even when mirrored onto
    // the opposite controller. Test both its sign and actual grip origin.
    const hand=pose[1].matrix;
    eq(Math.sign(new Matrix4().fromArray(hand).determinant()),p.hand==='right'?-1:1);
    eq(hand.slice(12,15),r.hand);eq(row.offsetMM,0);
    const ink=await glyphs(s,r,names);
    eq(ink,row.glyphs);
    if(!prior&&proof.key==='look'){
      const fixed=await glyphs(s,r,names,r.head.y+.2-r.board.y);
      eq(fixed.lenses.map(l=>({fill:l.fill,cut:l.letterCut})),row.fixed);
      eq(row.fixed.map(e=>e.cut),s.step===22275?[false,false]:[true,true]);
    }
    for(const [e,q] of row.effect.entries()){
      const lens=ink.lenses[e];lenses.push(lens.inset);
      assert(!lens.letterCut&&!lens.outlineCut&&lens.inset>0&&q.lit>0&&q.lit<=q.panel.pixels);
      for(const k of masks.slice(1)){
        const o=q[k];assert(o.pixels>=o.covered&&o.covered>=0);
        eq(row.under[k]===row.background,o.pixels===0);
        if(prior||s.step!==22275||!['hand','lever'].includes(k))eq(o.covered,0);
      }
    }
  }
  eq([images,count,lenses.length],[files,reads,8]);
  return {id:item.visit,summary:hash(report),display:hash(fingerprint),reads,files,
    y:[Math.min(...positions),Math.max(...positions)],minInk:Math.min(...lenses)};
}
// R506 remains open. Locate differences on this specific pair of camera
// tablets, without counting a change on a tile as a missing numeral. Use
// interior strips picked from the original 640 px lenses, not the JPGs.
async function compareTablet(a,b){
  const n=640,k=22567;
  async function take({v,dir}){
    const s=v.shots.find(x=>x.label==='step-'+k),r=v.log[s.index];
    eq([r.t,r.game.steps,r.tabletState,r.prompt,r.page.words.camera,r.page.words.name,
      r.page.words.jobs.map(j=>j.code),s.display.liveTablet,s.display.identical,s.frames.map(f=>f.mask)],
      [376,k,true,'Lift the lever with your left hand (1.5 s)',1,'Lobby',['J6','J1'],true,null,[0]]);
    eq(s.frames[0].gl,s.display.gl);
    const [rgb]=await unpack(s,name=>read(join(dir,name)),n);
    return {r,rgb};
  }
  const old=await take(a),current=await take(b);
  eq(old.r.page,current.r.page);eq(old.r.head,current.r.head);
  const eyes=[0,1].map(e=>{
    const [l,r]=e?[118,355]:[185,415];
    const boxes=[old,current].map(({r})=>r.inside[e]);
    const counts={oldBoard:0,newBoard:0,buttonBand:0,pictureBand:0,jobsBand:0};
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x),p=old.rgb,q=current.rgb;
      if(p[i]===q[i]&&p[i+1]===q[i+1]&&p[i+2]===q[i+2])continue;
      const inside=boxes.map(({across:[a,b],down:[c,d]})=>
        x>=n*a-1&&x<=n*b+1&&y>=n*c-1&&y<=n*d+1);
      assert(inside[0]!==inside[1],'outside the two disjoint prompt bands');
      counts[inside[0]?'oldBoard':'newBoard']++;
      if(y>=450&&y<=478)counts.jobsBand++;
      if(x<l||x>r)continue;
      if(y>=277&&y<=290){assert(inside[1]);counts.buttonBand++;}
      if(y>=310&&y<=430){assert(inside[0]);counts.pictureBand++;}
    }
    eq(counts.jobsBand,0);
    return {x:[l,r],...counts};
  });
  console.log('Tablet',JSON.stringify({k,original:sha(old.rgb),updated:sha(current.rgb),eyes}));
}
for(const key of keys){
  const path=k=>prefix+'-'+k+'-'+key,bytes=read(join(folder,key+'.json'));
  const {first,second}=JSON.parse(bytes);
  const a=load(path('stock'),key,stock),b=load(path('trial'),key,pin);
  const before=await validate(a,first,null,builds[0]),now=await validate(b,second,a,builds[1]);
  const changed=[],final=[],seen=new Set();
  for(const [i,x] of first.rows.entries()){
    const y=second.rows[i];
    eq([x.k,x.text,x.held,x.paid,x.pitch],[y.k,y.text,y.held,y.paid,y.pitch]);
    if(x.rgb!==y.rgb)changed.push(x.k);
    if(!second.changed.includes(x.k))eq(x,y);
    if(!x.effect)continue;
    for(const k of ['background','under','pose','offsetMM'])eq(x[k],y[k]);
    eq(x.glyphs.canvas,y.glyphs.canvas);
    for(const [e,q] of x.effect.entries())for(const t of masks.slice(1)){
      const {covered,...rest}=q[t],{covered:after,...again}=y.effect[e][t];
      eq(rest,again);eq(after,0);
      if(rest.pixels)seen.add(t);
    }
    if(x.k===22275){
      for(const t of ['hand','lever'])final.push(lensRows(x,t));
      eq(final,oldMask[key]);
    }
  }
  eq(changed,marks.filter(k=>second.changed.includes(k)));
  eq([first.beats,first.paid,first.what,first.codes,first.commands,first.pushMM],
    [second.beats,second.paid,second.what,second.codes,second.commands,180]);
  if(key==='release'&&tablet)await compareTablet(a,b);
  console.log('Pair',JSON.stringify({key,report:sha(bytes),before,now,changed,final,seen:[...seen],
    placements:second.changed.length,seconds:second.work,steps:second.paid,remain:second.codes,beats:second.beats}));
}
