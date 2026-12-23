// R627. A board partly beyond the lens need not lose a single letter.
// Inspect the live canvas, including its outline and fractional coverage,
// then check the exact contribution to each original display separately.
import assert from 'node:assert/strict';
import {readFileSync as read, readdirSync, lstatSync, realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {createHash} from 'node:crypto';
import {unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {study,readVisit,stock} from './trolley-ink-live.mjs';
sharp.cache(false);sharp.concurrency(1);
const eq=assert.deepStrictEqual,n=640;
const close=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
// The visit and mask reports round coordinates and serialize them as JSON.
// Match JSON's single zero for reported bounds, not for the raw cut tests.
const rounded=x=>{
  const q=Math.round(x*1000)/1000;
  return Object.is(q,-0)?0:q;
};
const parts=['panel','edge','hand'],targets=['lamp','listener',...parts];
const box=()=>[Infinity,Infinity,-Infinity,-Infinity];
function extend(b,x,y){
  if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;
  if(x>b[2])b[2]=x;if(y>b[3])b[3]=y;
}
const empty=b=>b[0]===Infinity;
const clear=b=>Math.min(b[0],b[1],n-b[2],n-b[3]);
const cut=b=>!empty(b)&&clear(b)<0;
function display(m,[w,h],W,H){
  eq(m.length,16);assert(m.every(Number.isFinite));
  return (u,v)=>{
    const x=(u/W-.5)*w,y=(.5-v/H)*h;
    const at=i=>m[i]*x+m[4+i]*y+m[12+i];
    const z=at(3);assert(z>1e-6&&Math.abs(at(2))<=z);
    return [(1+at(0)/z)*n/2,(1-at(1)/z)*n/2];
  };
}
// For each row the two outermost texels bound the entire strip. Under
// perspective a strip in front of the near plane stays a quadrilateral.
// Bound *all four* corners of each occupied strip (not just its centre).
export async function glyphs(s,r,names=['xr words prompt','way edge','hand: left'],raise=0){
  const {texture,eyes,size,pose}=s.ink;
  eq(size,[r.board.wide,r.board.high]);
  eq(pose.map(o=>o.name),names);
  eq(pose[0].matrix.slice(12,15),[r.board.x,r.board.y,r.board.z]);
  assert(texture.startsWith('data:image/png;base64,'));
  const bytes=Buffer.from(texture.split(',')[1],'base64'),im=sharp(bytes,{failOn:'warning',limitInputPixels:2048*1024});
  const {width:W,height:H,channels,format}=await im.metadata();eq([format,channels],['png',4]);
  close(W/H,size[0]/size[1]);const rgba=await im.raw().toBuffer();
  const all=[],fill=[],lines=[];
  let pixels=0,light=0;
  for(let v=0;v<H;v++){
    let l=W,a=W,k=-1,b=-1;
    for(let u=0;u<W;u++){
      const i=4*(v*W+u);
      if(!rgba[i+3])continue;
      l=Math.min(l,u);k=u;pixels++;
      // Text is ivory (#e9e5d8), the outline black. Include low alpha
      // edges in "all"; "fill" is the plainly lit part of the strokes.
      if(rgba[i+3]>=128&&rgba[i]>=128){a=Math.min(a,u);b=u;light++;}
    }
    if(k>=0)all.push([l,v,k+1,v+1]);
    if(b>=0){
      const row=[a,v,b+1,v+1];fill.push(row);
      if(!lines.length||lines.at(-1).at(-1)[3]!==v)lines.push([]);
      lines.at(-1).push(row);
    }
  }
  assert(pixels>light&&light>0&&lines.length>0);
  assert(all.every(([x,y,a,b])=>x>0&&y>0&&a<W&&b<H),'canvas edge');
  eq(eyes.length,2);
  const lenses=eyes.map((m,e)=>{
    // A hypothetical vertical translation of an upright unit-scale board.
    // Keep it separate from the observation and never call it a readback.
    if(raise)eq(pose[0].matrix.slice(4,8),[0,1,0,0]);
    const point=display(raise?m.map((v,i)=>i<12?v:v+raise*m[i-8]):m,size,W,H);
    function bounds(strips){
      const out=box();
      for(const [u,v,x,y] of strips){
        for(const a of [u,x])for(const b of [v,y])extend(out,...point(a,b));
      }
      return out;
    }
    const b=bounds([[0,0,W,H]]),ink=bounds(all),body=bounds(fill);
    if(!raise)eq({ahead:true,across:[b[0],b[2]].map(t=>rounded(t/n)),down:[b[1],b[3]].map(t=>rounded(t/n)),whole:!cut(b)},r.inside[e]);
    return {board:b.map(rounded),ink:ink.map(rounded),fill:body.map(rounded),
      lines:lines.map(x=>bounds(x).map(rounded)),inset:rounded(clear(ink)),panelCut:cut(b),outlineCut:cut(ink),letterCut:cut(body)};
  });
  return {canvas:sha(bytes),W,H,pixels,light,lenses};
}
// Non-zero RGB changes, not a contrast threshold. A layer can be in
// the frustum and have no surviving pixels in that eye.
function effects(base,layers,e){
  const rows=targets.map((name,i)=>({name,count:0,box:box(),overlap:0,signal:0,bright:box()}));
  const signals=targets.map(()=>createHash('sha256')),sample=Buffer.alloc(10);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x),a=base[i],b=base[i+1],c=base[i+2];
    const hit=t=>a!==t[i]||b!==t[i+1]||c!==t[i+2];
    const ink=hit(layers[2]);
    for(let j=0;j<layers.length;j++){
      const t=layers[j];
      if(!hit(t))continue;
      const q=rows[j];q.count++;extend(q.box,x,y);
      sample.writeUInt32BE(i);base.copy(sample,4,i,i+3);t.copy(sample,7,i,i+3);signals[j].update(sample);
      if(j!==2&&ink)q.overlap++;
      if(a+b+c>t[i]+t[i+1]+t[i+2]+90){q.signal++;extend(q.bright,x,y);}
    }
  }
  for(const [i,q] of rows.entries()){
    q.contribution=signals[i].digest('hex');
    if(!q.count)q.box=null;
    if(!q.signal)q.bright=null;
  }
  return Object.fromEntries(rows.map(({name,...x})=>[name,x]));
}
function state(r,f){
  eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
    [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
  assert(!f.draws.omit&&f.draws.canvas>0&&f.draws.error===0);
}
// One host entered the title with glove geometry already resident, the
// others initially drew the two block substitutes. This is not a night
// packet. Keep both startup states and demand the full model by tick 1.
export function samePacket(r,q,j,origin,oldOrigin){
  eq(r.clock-origin,q.clock-oldOrigin,'presentation time '+j);
  const stable=({board,inside,clock,...s})=>s;
  const title=({draws,gloves,fit,drawn,...s})=>{
    eq([s.phase,s.i,s.count,draws.error,draws.omit,fit.leftShown,fit.rightShown],
      ['title',0,1,0,false,true,true]);
    assert(['blocks','gloves'].includes(gloves)&&draws.canvas>0);
    return s;
  };
  const a=stable(r),b=stable(q);
  if(!j&&r.gloves!==q.gloves)eq(title(a),title(b));
  else eq(a,b,'game drift '+j);
  if(j===1)eq([r.gloves,q.gloves],['gloves','gloves']);
  const changed=hash([r.board,r.inside])!==hash([q.board,q.inside]);
  if(changed){
    eq([r.edge?.code,r.edge?.mode,r.game.phase,r.hide.on],['H9','in','free',false]);
    const {y,...xz}=r.board;
    eq({...xz,y:q.board.y},q.board);
    const placement=Math.max(.3,r.head.y-.38);
    assert(Math.abs(q.board.y-placement)>.4);
    close(y,placement+.4*Math.sign(q.board.y-placement));
    assert(r.inside.length===2&&r.inside.every(e=>e.ahead&&e.whole));
  }
  return changed;
}
export async function measure(item,other){
  const {v,p,dir,visit,observations}=item;
  const files=new Set(['visit.json.gz']),rows=[],key=p.mode.slice(5),miss=key==='miss';
  const get=name=>{
    assert(!files.has(name));files.add(name);const f=join(dir,name);
    eq(realpathSync(f),resolve(f));assert(lstatSync(f).isFile());return read(f);
  };
  eq([v.device,v.eye,v.log.length,v.interruption,v.first.seed],['Meta Quest 3',n,p.rows.length,null,425]);
  eq(v.log.map(r=>r.controls),p.rows);
  const origin=v.log[2].clock;
  let compare=0,i=0,reads=0;
  for(const [j,r] of v.log.entries()){
    const k=p.timeline[j].k;
    eq([r.i,r.game.steps,r.nightSteps,r.asked,r.light,r.views,r.present,r.source,r.tier,r.reports],
      [j,k,k,k,p.query.xrlight,2,true,'VR sticks and hands','quest',[]]);
    if(j>=2)eq([r.clock,r.phase,r.rule],[origin+k,'night',Math.ceil(k/15)]);
    eq([r.draws.error,r.draws.omit],[0,p.omit.includes(j)]);
    if(k>=16808)eq(r.pulses,miss||k<16840?0:1);
    if(other){
      const q=other.v.log[j];
      if(samePacket(r,q,j,origin,other.v.log[2].clock))compare++;
    }
    if(!p.payload.marks.includes(k))continue;
    const s=v.shots[i++];
    eq([s.index,s.clock,s.label,s.step,s.display.frame,s.display.identical],[j,r.clock,'step-'+k,k,r.count,true]);
    eq(s.frames.map(q=>q.mask),[0,1,2,0]);
    for(const f of s.frames)state(r,f);
    const [a,lamp,listener,back]=await unpack(s,get,n);
    assert(a.equals(back));reads+=4;eq([0,1].map(e=>gl(a,n,e)),s.display.gl);
    const row={k,rgb:sha(a),pitch:rounded(r.head.pitch),height:rounded(r.head.y),y:r.board&&rounded(r.board.y),phase:r.game.phase,
      handle:r.edge?.handle,grip:!!r.edge?.held,pulses:r.pulses};
    rows.push(row);
    eq(!!s.ink,study.includes(k));
    if(!s.ink)continue;
    eq([r.edge.code,r.edge.mode,r.board.fits,r.game.phase,r.edgeShown,r.near],
      ['H9','in',true,'free',true,true]);
    close(r.head.y,k===16834?1+.62/6:1);
    assert(r.prompt.startsWith(key==='right'?'Right grip':'Left grip'));
    // "hand: left" is a role, not the physical controller: input.js swaps
    // sides with a left torch and hands.js mirrors the working glove.
    // Check that the omitted layer is at the grip and mirrored only then.
    const right=key==='right',mesh=s.ink.pose[2],m=mesh.matrix;
    eq(mesh.name,'hand: left');
    eq([r.light,Math.sign(new Matrix4().fromArray(m).determinant())],
      right?['left',-1]:['right',1]);
    const gapMM=1000*Math.hypot(...m.slice(12,15).map((x,j)=>x-r.edge.handle[j]));
    eq(rounded(gapMM),k===16834?(right?97.531:98.53):1.473);
    eq(r.edge.held,!miss&&(k===16840||k===16841));
    const layers=[lamp,listener];
    for(const part of parts){
      const h=v.shots[i++];
      eq([h.part,h.step,h.index,h.clock,h.frames.map(q=>q.mask)],[part,k,j,r.clock,[0,part,0]]);
      for(const f of h.frames)state(r,f);
      const [base,off,restored]=await unpack(h,get,n);reads+=3;
      assert(base.equals(a)&&restored.equals(a));layers.push(off);
    }
    row.text=r.prompt;row.glyphs=await glyphs(s,r);
    row.effect=[0,1].map(e=>effects(a,layers,e));
    row.background=sha(layers[2]);
    if(other){
      const before=other.rows.find(x=>x.k===k);
      eq([row.glyphs.canvas,row.background],[before.glyphs.canvas,before.background],'unrelated pixels changed');
      eq(s.ink.pose.slice(1),other.v.shots.find(x=>x.step===k).ink.pose.slice(1));
      for(const [e,mask] of row.effect.entries()){
        for(const t of ['lamp','listener','edge','hand'])eq(mask[t],before.effect[e][t],t+' changed '+k);
        const lens=row.glyphs.lenses[e];
        assert(!lens.outlineCut&&!lens.letterCut&&mask.panel.signal>0&&mask.panel.box[1]>0);
        assert(['lamp','listener','edge','hand'].every(t=>mask[t].overlap===0),'new overlap');
      }
    }
  }
  eq(i,v.shots.length);eq(rows.map(x=>x.k),p.payload.marks);
  eq(v.log.at(-1).player.hidden,miss?null:'H9');
  eq([...files].sort(),readdirSync(dir).sort());
  if(other){
    eq([v.beats,v.final,v.commands,v.program,v.version,v.card],[other.v.beats,other.v.final,other.v.commands,other.v.program,other.v.version,other.v.card]);
    eq(compare,miss?15:6);
    for(const row of rows.filter(q=>q.k>=16846&&!miss||q.k<=16824))eq(row.rgb,other.rows.find(q=>q.k===row.k).rgb);
  }
  return {key,visit,observations,program:v.program,commands:p.commands,records:v.log.length,reads,compare,rows};
}
export function show(result){
  const {key,reads,compare}=result;
  for(const row of result.rows.filter(x=>x.glyphs)){
    const {k,pitch,glyphs,effect}=row;
    console.log(key,k,pitch,'board/ink/fill y',glyphs.lenses.map(x=>[x.board[1],x.ink[1],x.fill[1]]),
      'lamp, listener, words, edge, glove',effect.map(e=>targets.map(t=>e[t].count)),'overlap',effect.map(e=>targets.reduce((n,t)=>n+e[t].overlap,0)));
  }
  console.log(key,reads,'readouts',compare,'changed placements',hash(result));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,dir,after,pin]=process.argv.slice(2);
  const item=readVisit(dir,key,stock),first=await measure(item);show(first);
  if(after)show(await measure(readVisit(after,key,JSON.parse(read(pin))),{...item,...first}));
}
