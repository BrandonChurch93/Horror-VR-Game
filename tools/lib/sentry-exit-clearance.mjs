// R584. Second reader. Derive contacts and distances from the recorded
// RGB files, not from the projected boxes, the colour of a prop or a JPG.
// node tools/lib/sentry-exit-clearance.mjs ORIGINAL BEFORE AFTER
import assert from 'node:assert/strict';
import {readFileSync,realpathSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const eq=assert.deepEqual,n=640,size=6*n*n;
const [prior,before,after,...extra]=process.argv.slice(2);
eq(extra,[]);assert([prior,before,after].every(Boolean));eq(new Set([prior,before,after]).size,3);
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=(dir,f)=>{
  eq(basename(f),f);const path=join(dir,f);eq(realpathSync(path),resolve(path));
  return readFileSync(path);
};
const channel=(e,x,y)=>3*(n*(2*y+e)+x);
const point=(a,b,p)=>a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2];
const get=(v,tag)=>{const a=v.shots.filter(s=>s.label===tag);eq(a.length,1,tag);return a[0];};
const xor=(b,base)=>{
  eq([b.length,base.length],[size,size]);
  for(let i=0;i<b.length;i++)b[i]^=base[i];
  return b;
};
const types=['text','text+hands','text+handle','text+handle+hands','handle','restored'];
const games={before:'b810b1dfedf69a58e569bda02010f95368753e95',after:'d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15'};
function open(mode,stage){
  const src=prior+'-'+mode,dir=(stage==='before'?before:after)+'-'+mode;
  const data=read(dir,'visit.json.gz'),v=JSON.parse(gunzipSync(data));
  const old=read(src,'visit.json.gz'),a=JSON.parse(gunzipSync(old));
  eq([v.mode,v.stage,v.summary.game,v.prior,v.eye,v.blocked,v.failed,v.errors],
     [mode,stage,games[stage],hash(old),n,[],[],[]]);
  const indices=v.shots.flatMap(s=>s.frames.map(f=>f.frame)).concat(v.log.map(r=>r.count)).sort((a,b)=>a-b);
  eq(indices,Array.from({length:indices.length},(_,i)=>indices[0]+i));
  const take=r=>[r.controls,r.game,r.player,r.actors,r.hand,r.inner,r.panel,r.pulses,r.torch,r.hands,r.prompt];
  eq(v.log.map(take),a.log.slice(0,v.log.length).map(take));
  eq(v.beats,a.beats.slice(0,v.beats.length));
  if(stage==='after')eq([v.commands,v.final,v.log.length,v.beats.length],[a.commands,a.final,a.log.length,a.beats.length]);
  async function picture(tag,i=0){
    const s=get(v,tag),f=s.frames[i],name=tag+(i?'-xor'+i:'')+'.webp';
    eq([f.mask,s.clock,v.log[s.index].game.steps],[i===1,v.log[s.index].clock,s.step]);
    if(!f.image.webp){
      // The stored triple omits the difference only when *every* pixel
      // matches its first draw. Never treat missing data as an empty mask.
      assert(i>0&&!v.reuse.includes(name));
      const original=await picture(tag);
      eq(hash(original),f.image.rgb);return original;
    }
    const b=read(v.reuse.includes(name)?src:dir,name);eq(hash(b),f.image.webp);
    const {data,info}=await sharp(b,{failOn:'warning',limitInputPixels:size/3}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,data.length],[2*n,n,3,size]);
    if(i)xor(data,await picture(tag));
    eq(hash(data),f.image.rgb);return data;
  }
  async function split(k){
    const tag='step-'+k,normal=await picture(tag);
    const s=get(v,tag),c=get(v,'check-'+tag),r=v.log[s.index];
    eq([s.step,c.step,s.index,s.clock,c.frames.map(f=>f.omit),r.cur.code,r.cur.mode],
       [k,k,c.index,c.clock,types,'H11','out']);
    const layers=c.frames.map((f,i)=>{
      const image=Buffer.from(normal);
      if(f.image.delta){
        const b=read(dir,c.label+'-'+i+'.gz');eq(hash(b),f.image.delta);
        xor(image,gunzipSync(b,{maxOutputLength:size}));
      }
      eq(hash(image),f.image.rgb);
      return image;
    });
    assert(layers.at(-1).equals(normal));
    eq(s.frames.map(x=>x.mask),[false,true,false]);
    const removed=await picture(tag,1);
    assert((await picture(tag,2)).equals(normal),'Statue was not restored');
    eq(!removed.equals(normal),mode==='rush','only the direct exit has a contribution through the slit');
    return {normal,removed,layers,hand:r.hand,edge:r.inner,text:c.texture,positions:c.planes.map(p=>p.world.slice(12,15))};
  }
  // These are head rays, not brightness or proof of visibility. Compare
  // the whole projected mask with the original capture. Work directly
  // from its sorted runs instead of visiting the individual pixels.
  function vertical(tag){
    const hit=get(v,tag),original=get(a,tag);
    eq(hit.head,original.head);eq(hit.head.length,2);
    eq(hit.frames.map(f=>f.image.rgb),original.frames.map(f=>f.image.rgb));
    return hit.head.map(runs=>{
      let pixels=0,topEdge=0,end=0;
      for(const [start,length] of runs){
        assert(Number.isInteger(start)&&Number.isInteger(length)&&start>=end&&length>0);
        end=start+length;assert(end<=n*n);
        pixels+=length;topEdge+=Math.max(0,Math.min(n,end)-start);
      }
      const span=pixels?[Math.floor(runs[0][0]/n),Math.floor((end-1)/n)]:null;
      return {pixels,span,topEdge};
    });
  }
  return {split,picture,vertical,visit:hash(data),frames:indices.length};
}

// A summed-area table and a binary search over square neighbourhoods.
// This counts diagonal contacts too, without using either raster sweep.
function mask(pixels,w){
  const d=w+1,table=new Uint32Array(d*d);
  for(let y=0;y<w;y++){
    let row=0;
    for(let x=0;x<w;x++){
      row+=pixels[w*y+x];table[d*(y+1)+x+1]=row+table[d*y+x+1];
    }
  }
  assert(table.at(-1)>0);
  return (x,y)=>{
    let l=-1,h=w-1;
    while(h-l>1){
      const k=(h+l)>>1,a=Math.max(0,x-k),b=Math.min(w,x+k+1);
      const u=d*Math.max(0,y-k),v=d*Math.min(w,y+k+1);
      if(table[v+b]-table[v+a]-table[u+b]+table[u+a])h=k;else l=k;
    }
    return h;
  };
}
for(const i of [0,4,6,12,20,24]){
  const p=new Uint8Array(25);p[i]=1;const gap=mask(p,5);
  for(let j=0;j<p.length;j++)eq(gap(j%5,j/5|0),Math.max(Math.abs(j%5-i%5),Math.abs((j/5|0)-(i/5|0))));
}
function measure({normal,removed,layers},e){
  const [bare,noGlove,noGrip,neither,noGripWithText]=layers;
  const ink=new Uint8Array(n*n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)ink[n*y+x]=Number(point(normal,bare,channel(e,x,y)));
  const distance=mask(ink,n);
  const components=[[bare,noGrip],[bare,noGlove],[noGlove,neither],[normal,noGripWithText],[normal,removed]];
  const stats=components.map(()=>({pixels:0,overlap:0,gap:n}));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const p=channel(e,x,y);
    for(let j=0;j<components.length;j++){
      const [a,b]=components[j];if(!point(a,b,p))continue;
      const r=stats[j],m=distance(x,y);
      r.pixels++;r.gap=Math.min(r.gap,m);r.overlap+=Number(m===0);
      eq(m===0,!!ink[y*n+x]);
    }
    eq(point(bare,noGrip,p),point(normal,noGripWithText,p),'handle footprint changed');
  }
  assert(stats.slice(0,4).every(r=>r.pixels>0));eq(stats[0],stats[3]);
  if(!stats[4].pixels)stats[4].gap=null;
  return {grip:stats[0],hand:stats[1],full:stats[2],statue:stats[4]};
}
sharp.cache(false);sharp.concurrency(1);
const steps=[32546,32568,32569,32571,32572],routes=[],rows=[],positive=[],projection=[];
for(const mode of ['rush','wait']){
  const old=open(mode,'before'),now=open(mode,'after');
  routes.push({mode,visits:[old.visit,now.visit],frames:[old.frames,now.frames]});
  for(const [j,k] of steps.entries()){
    const step=k+(mode==='wait'?2160:0);
    const a=await old.split(step),b=await now.split(step);
    eq([a.hand,a.edge,a.text,a.positions[1]],[b.hand,b.edge,b.text,b.positions[1]]);
    const delta=b.positions[0].map((x,i)=>Math.round(1000*(x-a.positions[0][i]))||0);
    eq(delta,[-60,0,0]);assert(!a.normal.equals(b.normal));
    for(const i of [0,1,2,3])assert(a.layers[i].equals(b.layers[i]),'non-lettering changed');
    // Compare both the location and exact RGB effect of removing the Statue.
    assert(xor(Buffer.from(a.normal),a.removed).equals(xor(Buffer.from(b.normal),b.removed)));
    for(const eye of [0,1]){
      const p=measure(a,eye),q=measure(b,eye);
      eq([p.statue.overlap,q.statue.overlap,p.statue.pixels],[0,0,q.statue.pixels]);
      if(mode==='rush')assert(p.statue.pixels>0&&p.statue.gap>1&&q.statue.gap>1);
      else eq([p.statue.pixels,p.statue.gap,q.statue.gap],[0,null,null]);
      const overlap=[[0,0],[100,130],[103,131],[103,131],[87,108]][j][eye];
      for(const key of ['hand','grip','full']){
        eq(p[key].pixels,q[key].pixels);eq(p[key].overlap,key==='hand'?0:overlap);
        eq(q[key].overlap,0);assert(q[key].gap>1);
      }
      rows.push({mode,step,eye,delta,before:p,after:q});
    }
  }
  if(mode==='rush'){
    for(const tag of ['step-32716','step-32726','step-32730','interrupted','end-6','end-18','end-36','end-72']){
      projection.push({tag,eyes:now.vertical(tag)});
    }
    for(const tag of ['step-32726','interrupted']){
      const a=await now.picture(tag),b=await now.picture(tag,1);
      const count=[0,0];
      for(const e of [0,1])for(let y=0;y<n;y++)for(let x=0;x<n;x++)
        if(point(a,b,channel(e,x,y)))count[e]++;
      assert(count.every(x=>x>0),'Statue control was blank');positive.push({tag,count});
    }
  }
}
const report=JSON.stringify({routes,rows,positive,projection});
console.log(report);console.log('Independent sentry clearance',hash(report));
