// R679: a separate reader, including a read of the previous night's
// reference raster. No browser, state writes, capture decoder or Three.js.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {library} from './vitrine-guards.mjs';

const eq=assert.deepStrictEqual,n=640,w='out/work/';
const sha=b=>createHash('sha256').update(b).digest('hex'),hash=v=>sha(JSON.stringify(v));
const control='93519adcf5f2258dfb1ab9a67190dde7b3efc5bef95984a1c97788486e7de507';
const script='7b6db4c0bac3cd6d830a663f8fef7505a21f158809b5b5afe5fce5a2643e6752';
const prior='dfbc6bf6856197dc71386cc22c3ec0908c7abf40bdf6be4da34dbd53db07a7b6';
const marks=[36046,36056,36057,36058,36061,36066,36076,36091,36092,36093,36096,
  36101,36107,36108,36135,36136,36166,36213,36259];
export function logbook(side){
  assert(['game','trial'].includes(side));
  const root=w+'lockstep526-'+side+'-stable/',serial=read(root+'record.json');
  const doc=JSON.parse(serial),digest=sha(serial),keys=Object.keys(doc.entries);
  const previous=side==='game'?prior:sha(read(w+'lockstep526-game-stable/record.json'));
  eq([doc.id,doc.ref],[side,previous]);
  eq(readdirSync(root).sort(),['record.json',...keys].sort());
  const bytes=key=>{
    assert(key==='visit.json.gz'||/^[a-f0-9]{64}\.webp$/.test(key));
    const b=read(root+key),id=sha(b);
    eq(doc.entries[key],[b.length,id]);if(key!=='visit.json.gz')eq(key,id+'.webp');
    return b;
  };
  const v=JSON.parse(gunzipSync(bytes('visit.json.gz'))),pin=JSON.parse(read(w+(side==='game'?'trial523':'trial526')+'.package'));
  eq([v.summary,v.script,v.mode,v.device,v.eye,v.errors,v.failed,v.stop,v.blocked,v.program],
     [pin,pin.js,'secure','Meta Quest 3',n,[],[],null,[],script]);
  assert(v.card.includes('SwiftShader'));
  eq([v.log.length,v.beats.length,v.commands,hash(v.log.map(r=>r.controls)),v.shots.map(s=>s.step)],
     [1235,2418,control,control,marks]);
  const ids=new Set(['visit.json.gz']);
  for(const s of v.shots)for(const f of s.frames)if(f.diff)ids.add(f.diff);
  eq([...ids].sort(),keys.sort());
  return {v,digest,doc,bytes};
}
function look(side){
  const {v,digest}=logbook(side),sample=[];
  // After the case goes green the right trigger goes down at 36167.
  // This switch-off also occurs in the earlier route without the X taps.
  const tail=v.log.filter(r=>r.game.steps>=36030);
  const edges=tail.filter((r,i)=>i===0||r.game.torch!==tail[i-1].game.torch);
  eq(edges.map(r=>[r.game.steps,r.game.torch,r.controls.right.buttons[0]]),
     [[36030,true,0],[36167,false,1]]);
  for(const s of v.shots){
    const {draw:d,index,step:k,frames}=s,r=v.log[index],key=r.cabinet.parts[1],job=r.alerts[2];
    eq([r.game.steps,r.views,r.game.cam,r.phase,r.game.phase,r.player.room,r.player.hidden,
      r.game.torch,r.actors[0].id,d.mode,frames[0].mode,frames[0].frame],
      [k,2,1,'night','free','antiq',null,k<36167,'statue','moving','live',r.count]);
    eq([frames.at(-1).mode,frames.at(-1).rgb],['again',frames.find(f=>f.mode==='held').rgb]);
    const hold=frames.slice(0,d.drawn?3:2);
    eq(hold.map(f=>f.mode),d.drawn?['live','settling','held']:['live','held']);
    if(d.drawn)eq(d.tiles,['1','2','3','4','5','6','7','8','9']);
    if(k<=36135){
      eq([key.held,key.takes,key.lets,r.controls.left.buttons[1],r.controls.left.buttons[4]],
        [true,1,0,1,+[36057,36092].includes(k)]);
      eq(d.prompt.join(' '),r.prompt);
    }
    const calls=['picture','tiles','strip'].map(name=>d.calls.filter(([tag])=>tag===name).map(q=>q[1]).join(''));
    const row=[k,r.t,r.controls.left.buttons[4],+r.game.tablet,+d.drawn,+key.held,key.takes,key.lets,
      job.worked,job.fixedAt,r.lampCase.set,r.actors[0].mode,d.camera,calls,
      hold.map(f=>f.rgb.slice(0,8)),d.strip[1],r.prompt];
    sample.push(row);console.log('Observed',JSON.stringify(row));
  }
  console.log('Shutter',JSON.stringify(v.cameras.filter(c=>c.step>=36046).map(c=>[c.step,c.lit,c.hash.slice(0,8)])));
  console.log('Journal',side,digest,hash(sample));
}

// Decode against the correct moving picture and its own references, not
// against whichever file happens to share a WebP. Copy references are local.
export function reader(side){
  const page=logbook(side),{v,bytes}=page;
  const base=side==='game'?library():reader('game');
  const old=side==='game'?base.visit('old','secure'):base.v;
  eq([v.card,v.version,v.first.seed],[old.card,old.version,old.first.seed]);
  let fixed=null;
  async function decode(k){
    const s=v.shots.find(r=>r.step===k);assert(s);
    let across;
    if(side==='trial')across=await base.decode(k);
    else{
      const earlier=t=>base.decode('old','secure',old.shots.find(o=>o.step===t));
      if(k<=36135){
        fixed??=(await earlier(36091)).get('bare');across={live:fixed};
      }else across={live:(await earlier(k)).get('live')};
    }
    const pictures={};
    for(const f of s.frames){
      assert(!pictures[f.mode]);let pixels;
      if(f.copy!==null){assert(!f.base&&!f.diff);pixels=pictures[f.copy];}
      else{
        const ref=f.base[0]==='@'?across[f.base.slice(1)]:pictures[f.base];assert(ref);
        if(!f.diff)pixels=ref;
        else{
          const {data,info}=await sharp(bytes(f.diff)).removeAlpha().raw().toBuffer({resolveWithObject:true});
          eq([info.width,info.height,info.channels],[n*2,n,3]);
          for(let i=0;i<ref.length;i++)data[i]=(ref[i]+data[i])%256;
          pixels=data;
        }
      }
      eq([pixels.length,sha(pixels)],[n*n*6,f.rgb]);
      pictures[f.mode]=pixels;
    }
    assert(pictures.held.equals(pictures.again));
    return pictures;
  }
  return {...page,decode};
}
const steps=[0,1,2,3],apply=(m,x)=>steps.map(i=>m[i]*x[0]+m[i+4]*x[1]+m[i+8]*x[2]+m[i+12]*x[3]);
function inverse(m){
  const rows=steps.map(i=>[...steps.map(j=>m[i+j*4]),...steps.map(j=>+(i===j))]);
  for(const i of steps){
    const p=steps.slice(i).reduce((a,j)=>Math.abs(rows[j][i])>Math.abs(rows[a][i])?j:a,i);
    [rows[i],rows[p]]=[rows[p],rows[i]];
    const x=rows[i][i];assert(Math.abs(x)>1e-10);rows[i]=rows[i].map(v=>v/x);
    for(const j of steps)if(j!==i)rows[j]=rows[j].map((v,k)=>v-rows[j][i]*rows[i][k]);
  }
  return steps.flatMap(i=>rows.map(row=>row[i+4]));
}
// Cast a ray through each changed sample. Intersect in local coordinates
// instead of using the forward projection or the first reader's homography.
function cast(eye,target){
  const proj=inverse(eye.proj),local=inverse(target.world);
  const at=p=>apply(local,apply(eye.view,p));
  const head=at([0,0,0,1]),[w,h]=target.size;
  return (x,y)=>{
    const tip=at(apply(proj,[(x+.5)/320-1,1-(y+.5)/320,0,1]));
    const dist=head[2]/(head[2]-tip[2]/tip[3]);
    if(!(dist>0))return;
    const hit=i=>head[i]+dist*(tip[i]/tip[3]-head[i]);
    const u=.5+hit(0)/w,v=.5-hit(1)/h;
    if(u>=0&&u<1&&v>=0&&v<1)return [u,v];
  };
}
const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function find(s,e,b,reported){
  const d=s.draw,visible=d.drawn,faces=['picture','tiles','strip'];
  const rays=visible?faces.map(f=>cast(d.eyes[e],d.faces[f])):[];
  const numbers=[Array(1).fill(0),Array(9).fill(0),Array(4).fill(0)],changes=[0,0,0];
  const raw=b.bare??b.held,next=b.settling??b.held;
  let ink=0,lost=0,cross=0;
  const edge=[],light=faces.map(()=>[0,0]);
  for(let y=0;y<n;y++)for(let x=0,i=3*n*(e+2*y);x<n;x++,i+=3){
    const line=diff(b.held,raw,i),first=diff(b.live,next,i),second=diff(next,b.held,i);
    if(!(line||first||second))continue;
    if(first||second){
      assert(visible);
      if(!rays[0](x,y)){
        eq([s.step,!!b.bare],[36213,false]);
        assert(rays[0](x-.5,y-.5)||rays[0](x+.5,y-.5)||rays[0](x-.5,y+.5)||rays[0](x+.5,y+.5),
          'no camera ray: '+[s.step,e,x,y]);
        for(let c=i;c<i+3;c++)assert(Math.abs(b.live[c]-b.held[c])<=1);
        edge.push([x,y]);
      }
      changes[0]+=+first;changes[1]+=+second;changes[2]+=+diff(b.live,b.held,i);
    }
    if(!line)continue;
    ink++;
    if(visible){
      cross+=+diff(raw,b.clear,i);
      lost+=+(diff(raw,b.clear,i)&&!diff(b.held,b.noTablet,i));
      for(const [j,ray] of rays.entries()){
        const a=ray(x,y);
        if(a){
          numbers[j][Math.floor(a[j===1?0:1]*numbers[j].length)]++;
          const white=p=>p[i]>=128&&p[i+1]>=128&&p[i+2]>=128;
          if(white(raw)!==white(b.held))light[j][+white(raw)]++;
        }
      }
    }
  }
  assert(changes[0]===0||changes[1]===0);
  eq(changes[0]+changes[1],changes[2]);
  eq(ink,reported.type?.pixels.size??0);eq(changes[2],reported.refresh?.size??0);
  if(visible)for(const [i,f] of faces.entries()){
    const parts=reported[f].parts;
    eq(numbers[i],parts.map(a=>a.ink));
    eq(light[i],['brightAdded','brightRemoved'].map(k=>parts.reduce((s,p)=>s+p[k],0)));
    if(numbers[i].some(Boolean))console.log('Surface',s.step,e,f,numbers[i].join('/'),light[i].join('/'));
  }
  eq(edge,reported.refresh?.edge??[]);
  if(edge.length)console.log('Boundary',s.step,e,JSON.stringify(edge));
  return {ink,changes,cross,lost,numbers,edge,light};
}
export async function inspect(side){
  const {v,decode,digest}=reader(side);
  const eyes=JSON.parse(read(w+'lockstep526-'+side+'.eyes.json'));
  eq(eyes.record,digest);eq(eyes.views.map(q=>q.k),marks);
  const log=[];
  for(const [j,s] of v.shots.entries()){
    const b=await decode(s.step),q=eyes.views[j];
    eq([q.live,q.held],[sha(b.live),sha(b.held)]);
    const a=[0,1].map(e=>find(s,e,b,q.eyes[e]));
    log.push([s.step,a]);
    console.log('Cross',s.step,JSON.stringify(a.map(p=>[p.ink,p.cross,p.lost,...p.changes])));
  }
  const refresh=log.filter(([,pair])=>pair.some(a=>a.changes[2])).map(([k,pair])=>[k,...pair.map(p=>p.changes)]);
  const overlap=log.filter(([,pair])=>pair.some(a=>a.cross)).map(([k,pair])=>[k,...pair.map(p=>[p.cross,p.lost])]);
  console.log('Camera updates',JSON.stringify(refresh));
  console.log('Whole tablet',JSON.stringify(overlap));
  console.log('Independent',side,digest,hash(log));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [side,op,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='look')look(side);
  else{eq(op,undefined);await inspect(side);}
}
