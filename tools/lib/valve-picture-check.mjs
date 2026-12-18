// R402. Same instant, same camera, named wheel present vs absent.
// node tools/lib/valve-picture-check.mjs quest-png-directory desktop-png-directory
// See FLOWS.md for capture. These pairs are not pictures of the running night.
// Separate live mode: node tools/lib/valve-picture-check.mjs --signal TAG
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import sharp from 'sharp';

const [quest,desktop,...rest]=process.argv.slice(2);
assert(quest&&desktop&&!rest.length);
const W=1600,H=900,eq=assert.deepStrictEqual;
const lum=(a,k)=>.2126*a[k]+.7152*a[k+1]+.0722*a[k+2];
const fix=x=>+x.toFixed(3),sha=b=>createHash('sha256').update(b).digest('hex');
if(quest==='--signal')await signal(desktop);
else await compare();

// Feed this only a tag that has passed its own game and frame readback.
// Count the change at identical pixels in the stereo view. Do not select
// an area by looking for a green place in the result. The two failures
// have different hands and a different frame schedule: never subtract
// one experiment from the other.
async function signal(tag){
  assert(/^[a-zA-Z0-9-]+$/.test(tag));
  const root=join('out/work','tablet-warning-'+tag),r=JSON.parse(read(join(root,'report.json')));
  const finished=r.test!=='two-grip control',stationary=r.test==='two grips at rest';
  assert(stationary||!finished||r.test==='free wheel');
  eq([r.kind,r.complete,r.errors,r.network,r.trial.size,r.trial.tier],['xr',true,[],[],[1280,640],'quest']);
  const ids=stationary?['aligned','released6','final']:['rest','open11','finished'];
  const [first,second,last,after]=[...ids,'checked'].map(id=>{
    const matches=r.rows.filter(s=>s.id===id);eq(matches.length,1);return matches[0];
  });
  assert(first.step<second.step&&second.step<last.step&&last.step<after.step);
  eq([first.fixedAt,second.fixedAt,last.fixedAt>=0,last.work,after.words.jobs.map(j=>j.code)],
    [-1,-1,finished,finished?6:0,finished?[]:['J4']]);
  const pixels=[];
  for(const s of [first,second,last]){
    eq(s.head,first.head);eq(s.position,first.position);
    eq([s.room,s.slab,s.tablet,s.torch],['storage',false,false,true]);
    const p=r.shots[s.id];eq(p.name,s.id.replace(/\d/g,n=>'abcdefghij'[n])+'.webp');
    const raw=read(join(root,p.name));eq(sha(raw),p.digest);
    const {data,info}=await sharp(raw).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[1280,640,3,p.rgb]);
    pixels.push(data);
  }
  const result=[];
  for(let eye=0;eye<2;eye++){
    const mask=Buffer.alloc(640*640),red=[0,0,0],green=[0,0,0],box=[640,640,-1,-1];
    let redToGreen=0,redThroughout=0;
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const k=(y*1280+eye*640+x)*3;
      let startRed=true;
      for(let i=0;i<3;i++){
        const b=pixels[i],r=b[k]-Math.max(b[k+1],b[k+2])>=16,g=b[k+1]-Math.max(b[k],b[k+2])>=16;
        red[i]+=Number(r);green[i]+=Number(g);
        if(i<2){startRed&&=r;continue;}
        if(startRed&&r)redThroughout++;
        if(startRed&&g){
          mask[y*640+x]=1;redToGreen++;
          box[0]=Math.min(x,box[0]);box[1]=Math.min(y,box[1]);
          box[2]=Math.max(x,box[2]);box[3]=Math.max(y,box[3]);
        }
      }
    }
    result.push({eye,red,green,redThroughout,redToGreen,box:redToGreen?box:null,mask:sha(mask)});
  }
  console.log('Storage signal',tag,ids.join('/'),JSON.stringify(result));
  // Presence, not recognition or a lamp-visibility score. Keep the box and
  // full counts so an unrelated change cannot be taken for the indicator.
  for(const o of result){
    assert(o.red[0]&&o.red[1]);eq(o.redToGreen>0,finished);
    if(!finished)assert(o.redThroughout>0);
  }
}

async function compare(){
const rows=[],mask=[];
for(const [tier,dir] of [['quest',quest],['desktop',desktop]])for(const light of ['off','on']){
  const pair=[];
  for(const variant of ['wheel','no-wheel']){
    const name=[tier,'light',light,variant].join('-')+'.png',b=read(join(dir,name)),img=sharp(b);
    const m=await img.metadata();eq([m.width,m.height,m.format,m.depth],[W,H,'png','uchar']);
    const {data,info}=await img.ensureAlpha().raw().toBuffer({resolveWithObject:true});
    eq(info.channels,4);let black=0,transparent=0;
    for(let k=0;k<data.length;k+=4){
      if(!(data[k]|data[k+1]|data[k+2]))black++;
      if(data[k+3]!==255)transparent++;
    }
    console.log(name,sha(b),black,'black',transparent,'non-opaque');eq(transparent,0);
    pair.push(data);
  }
  const [a,b]=pair,hist=[new Array(256).fill(0),new Array(256).fill(0)];
  const box=[W,H,-1,-1];
  for(let i=0;i<W*H;i++){
    const k=i*4,x=i%W,y=Math.floor(i/W);
    const d=Math.max(...[0,1,2].map(c=>Math.abs(a[k+c]-b[k+c])));
    const outside=x<651||x>948||y<307||y>557;
    hist[Number(outside)][d]++;
    if(!d)continue;
    if(tier==='quest'&&light==='off')mask.push(i);
    if(!outside||d>2){
      box[0]=Math.min(x,box[0]);box[1]=Math.min(y,box[1]);
      box[2]=Math.max(x,box[2]);box[3]=Math.max(y,box[3]);
    }
  }
  const changed=h=>h.slice(1).reduce((x,y)=>x+y,0);
  const stats=(select,region=mask)=>{
    let v=0,u=0,n=0,abs=0,changed=0;
    for(const i of region)if(select(i%W,Math.floor(i/W))){
      const va=lum(a,i*4),vb=lum(b,i*4);n++;v+=va;u+=vb;abs+=Math.abs(vb-va);
      if(va!==vb)changed++;
    }
    assert(n>0);return {n,changed,shown:fix(v/n),absent:fix(u/n),absoluteDifference:fix(abs/n)};
  };
  // The central cap can stay put when the wheel is removed. Do not label
  // a patch with no changed pixels as dark wheel or omit it from the test.
  const cap=[];
  for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++)if(Math.hypot(x,y)<11)cap.push((H/2+y)*W+W/2+x);
  const [inside,outside]=hist;
  const r={tier,light,box,changedInside:changed(inside),maxInside:inside.findLastIndex(Boolean),
    changedOutside:changed(outside),ones:outside[1],twos:outside[2],maxOutside:outside.findLastIndex(Boolean),
    // The same flashlight-off Quest silhouette in every row. Include neither
    // desktop speckle nor the extra shadow from the flashlight in this mask.
    wheel:stats(()=>true),left:stats(x=>x<W/2),right:stats(x=>x>=W/2),
    top:stats((x,y)=>Math.abs(x-W/2)<60&&y<H/2),hub:stats((x,y)=>Math.hypot(x-W/2,y-H/2)<22),
    centralDisc:stats(()=>true,cap)};
  console.log(JSON.stringify(r));rows.push(r);
}
assert(mask.length>0);
console.log('off mask',mask.length,sha(JSON.stringify(mask)),'four pairs',sha(JSON.stringify(rows)));
}
