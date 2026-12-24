// R673. Independent full-size software verification. The CPU recording
// is NOT evidence of a managed run, headset speed or hardware rendering.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {identity} from './chiller-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {sha,hash} from './listener-walk.mjs';
import {compare} from './valve-glance-stage.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {replay,pairs} from './spill-check.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {plans,managed,order} from './spill-live.mjs';
import {programs} from './spill-run.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const w='out/work';
export const dest=join(w,'spill520-cpu');
const spill={name:'spill520',order,plans,managed,programs,replay,pairs};
// The live view can precede a camera exposure on a diagnostic redraw.
// This is a single measured event in the R674 route, not a general
// tolerance. Keep both frames. Prove the independent shutter trace and
// localize the difference on the tablet again in the two eye readers.
function exposure(v,s,b,visit){
  // An unmasked ending has only the moving frame. Never manufacture a
  // held image for the black, doors, title or second night.
  if(visit.name==='effigy522'&&!b.held){
    const r=v.log[s.index];
    assert(r.night===2||r.phase==='dawn'||r.phase==='title'||r.phase==='caught'&&r.caught.black);
    eq(Object.keys(b),['live']);return;
  }
  assert(b.held.equals(b.again),'held layer not restored');
  const late=visit.name==='hasp521'&&v.mode==='secure'&&s.step===36213;
  eq(!b.live.equals(b.held),late,v.mode+' moving versus held '+s.step);
  if(!late)return;
  const i=s.draw.camera;
  eq([i,s.draw.drawn,s.draw.board!=null,!!b.pursuer,v.log[s.index].game.cam],[10,true,false,false,1]);
  eq(v.cameras.slice(i).map(c=>c.step),[36195,36213]);
  assert.notEqual(v.cameras[i].hash,v.cameras[i+1].hash);
  eq(s.frames.map(f=>[f.mode,f.copy]),[['live',null],['held',null],['clear',null],['again','held']]);
}
// R674. Both walks use the identical installed game. Keep the directories,
// program hashes, order and whole-visit checkpoints separate.
function paths(work,visit){
  assert(['spill520','hasp521','effigy522'].includes(visit.name));
  eq(work,w);
  return {root:join(w,visit.name+'-stage'),dest:join(w,visit.name+'-cpu')};
}
const serial=x=>Buffer.from(JSON.stringify(x)+'\n');
const put=(p,b)=>{
  space(b.length+1048576);
  fs.writeFileSync(p,b,{flag:'wx',flush:true});
  assert(read(p).equals(b));
};
// A visit is a checkpoint only after its original job printed the gzip
// digest. Its signed list of WebPs then pins every layer. Never resume
// from a half-written visit or supply a missing view from the small test.
export async function capture(op,visit=spill){
  const {root,dest}=paths(w,visit),{order,plans,managed,programs}=visit;
  assert(!process.env.GAME_GPU);
  sharp.cache(false);sharp.concurrency(1);
  const expected=identity(w),entries={},passes=[],doc=plans();
  const source=read(join(root,'tests.json'));
  eq(sha(source),programs);assert(source.equals(serial(doc)));
  let renderer,browser;
  const compact=visit.name==='effigy522',copies=new Map();
  function identify(v){
    const {mode,eye:n,card,version}=v,p=doc.cases[mode];
    assert(card.includes('SwiftShader'));renderer??=card;browser??=version;
    eq([card,version,n,v.mode,v.summary,v.program,v.commands,v.log.length,v.shots.length],
      [renderer,browser,640,order[passes.length],expected,p.program,p.commands,p.packets,p.marks.length]);
    eq([v.stop,v.failed,v.blocked,v.errors],[null,[],[],[]]);
  }
  function finish(v){
    passes.push({label:v.mode,shots:v.shots.length,packets:v.log.length,ticks:v.beats.length});
  }
  async function archive(v,dir){
    identify(v);
    const {mode,eye:n}=v;
    const path=join(dir,mode);fs.mkdirSync(path);
    function store(name,b){
      const key=mode+'/'+name;assert(!Object.hasOwn(entries,key));
      const digest=sha(b),file=join(path,name);
      // A second reading stays a second record. Share only identical
      // bytes within this new capture, never any earlier test's files.
      const same=compact&&name.endsWith('.webp')&&copies.get(digest);
      if(same){
        assert(read(same).equals(b));fs.linkSync(same,file);
        assert(read(file).equals(b));
      }else{
        put(file,b);
        if(compact&&name.endsWith('.webp'))copies.set(digest,file);
      }
      entries[key]=[b.length,digest];
    }
    let saved=0;
    for(const s of v.shots){
      const layers=new Map();
      for(const f of s.frames){
        const m=f.mode;assert(!layers.has(m)&&/^[A-Za-z]+$/.test(m));
        let data;
        if(f.copy!==null){
          eq(f.url,null);data=layers.get(f.copy);assert(data);
        }else{
          const prefix='data:image/png;base64,';
          assert(f.url.startsWith(prefix));
          const png=Buffer.from(f.url.slice(prefix.length),'base64');
          const pic=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
          eq([pic.info.width,pic.info.height,pic.info.channels],[2*n,n,3]);data=pic.data;
          f.png=sha(png);
          const delta=m!=='live',buf=Buffer.from(data);
          if(delta){
            const base=layers.get('live');assert(base);
            for(let i=0;i<buf.length;i++)buf[i]=(buf[i]-base[i])&255;
          }
          const bytes=await sharp(buf,{raw:{width:2*n,height:n,channels:3}}).webp({lossless:true,effort:3}).toBuffer();
          const file='step-'+(s.step+(s.age??0))+'-'+m+'.webp';
          store(file,bytes);saved+=bytes.length;
          f.image={file,webp:sha(bytes),delta};
        }
        delete f.url;f.rgb=sha(data);layers.set(m,data);
        eq(f.gl,[0,1].map(i=>gl(data,n,i)));
      }
      const b=await decode(s,n,name=>read(join(path,name)));
      for(const [key,raw] of layers)assert(b[key].equals(raw));
      exposure(v,s,b,visit);
      if(mode==='probe')assert(b.live.some(Boolean));
    }
    const zip=gzipSync(serial(v));store('visit.json.gz',zip);
    finish(v);
    console.log('CPU evidence',mode,sha(zip),v.shots.length,saved);
  }
  const build=x=>openPackage(x,expected);
  async function compactCapture(path,modes){
    // Close the browser and reclaim its temporary profile before
    // encoding the longest visit. Earlier checkpoints are durable.
    let last;
    await compare(root,path,modes,build,managed,async(v,dir)=>{
      if(v.mode!==order.at(-1))return archive(v,dir);
      assert(!last);identify(v);last=[v,dir];
    });
    assert(last);await archive(...last);
  }
  if(op==='capture'&&compact)await compactCapture(dest,order);
  else if(op==='capture')await compare(root,dest,order,build,managed,archive);
  else{
    const number=visit.name.slice(-3);
    const log=read(join(w,'checks'+number+'-xrGlanceFull.out'),'utf8').trimEnd().split('\n');
    const saved=log.filter(l=>l.startsWith('CPU evidence ')).map(l=>l.split(' '));
    const previous=order.slice(0,saved.length);
    assert(previous.length>0&&previous.length<order.length);
    eq(saved.map(a=>a[2]),previous);
    const b=build(root);
    for(const [i,mode] of previous.entries()){
      const path=join(dest,mode);
      const get=name=>{
        const key=mode+'/'+name,file=join(path,name);
        assert(!Object.hasOwn(entries,key)&&!name.includes('/'));
        eq(fs.realpathSync(file),resolve(file));assert(fs.lstatSync(file).isFile());
        const bytes=read(file);entries[key]=[bytes.length,sha(bytes)];
        return bytes;
      };
      const gz=get('visit.json.gz');
      eq(sha(gz),saved[i][3]);
      const v=JSON.parse(gunzipSync(gz));identify(v);network(v,b);
      eq(v.shots.map(s=>s.step),doc.cases[mode].marks);
      let bytes=0;
      for(const s of v.shots)for(const f of s.frames)if(f.copy===null){
        const name='step-'+(s.step+(s.age??0))+'-'+f.mode+'.webp';
        eq(f.image.file,name);const buf=get(name);
        eq(sha(buf),f.image.webp);bytes+=buf.length;
      }
      eq(saved[i],['CPU','evidence',mode,sha(gz),String(v.shots.length),String(bytes)]);
      eq(fs.readdirSync(path).sort(),Object.keys(entries).filter(k=>k.startsWith(mode+'/')).map(k=>k.split('/')[1]).sort());
      finish(v);console.log('Verified checkpoint',mode,sha(gz),bytes);
    }
    if(op==='checkpoints')return;
    const rest=order.slice(previous.length);
    if(visit===spill){eq(op,'resume-walk');eq(rest,['walk']);}
    else eq(op,'resume');
    assert(log.at(-1).includes(number+'xrGlanceFull '));
    const interrupted=visit.name==='hasp521'&&log.at(-1).endsWith(' exit 1');
    const partial=join(dest,'secure'),original=join(w,visit.name+'-interrupted');
    const initial=()=>fs.readdirSync(partial).sort().map(name=>{
      const file=join(partial,name);
      assert(/^step-\d+-[a-zA-Z]+\.webp$/.test(name));
      eq(fs.realpathSync(file),resolve(file));eq(fs.lstatSync(file).nlink,1);
      return [name,sha(read(file))];
    });
    let snapshots;
    if(interrupted){
      eq(rest,['secure']);
      eq(sha(read(join(w,'checks521-xrGlanceFull.out'))),'fde1f5f0ce6f1dab3e843278228ad5b0da0c01fe40aea3f7d43e303281c8b9ac');
      assert(!fs.existsSync(original));snapshots=initial();
      eq([snapshots.length,sha(JSON.stringify(snapshots))],[64,'518c7bbad8bdfdde359e80d082e2fbefd89104d574d06f5bf3b3480fdbd00b21']);
      eq(fs.readdirSync(dest).sort(),[...order].sort());
    }else if(compact){
      // The storage watch stopped the first page during the lunge.
      // Only the completed probe is reusable, not an incomplete visit.
      eq(sha(read(join(w,'checks522-xrGlanceFull.out'))),'2899212cebc4ebbaa3d9ac3b1dfabd013da13b58f37e407d9b5247e4c8b924e6');
      assert(log.at(-1).endsWith(' exit 3'));
      eq(previous,['probe']);eq(rest,['dash','veil']);
      eq(fs.readdirSync(dest),previous);
    }else{
      assert(log.at(-1).endsWith(' exit 124'));
      eq(fs.readdirSync(dest).sort(),[...previous].sort());
    }
    const tail=join(w,visit.name+'-tail');
    if(compact)await compactCapture(tail,rest);
    else await compare(root,tail,rest,build,managed,archive);
    eq(fs.readdirSync(tail).sort(),[...rest].sort());
    if(interrupted){
      eq(initial(),snapshots);
      for(const [name,digest] of snapshots){
        const buf=read(join(tail,'secure',name));
        eq(sha(buf),digest,name);assert(buf.equals(read(join(partial,name))),name);
      }
      fs.renameSync(partial,original);
      console.log('Interrupted layers matched',snapshots.length,sha(JSON.stringify(snapshots)));
    }
    eq(fs.readdirSync(dest).sort(),[...previous].sort());
    for(const name of rest)fs.renameSync(join(tail,name),join(dest,name));
    fs.rmdirSync(tail);
  }
  eq(passes.map(p=>p.label),order);
  const index=serial({software:true,renderer,browser,game:expected.game,programs,
    passes,entries,returned:Object.keys(entries).sort()});
  put(join(dest,'index.json'),index);
  console.log('Software record',sha(index),Object.keys(entries).length);
}

// Use the actual local network, package and renderer records. No simulated
// hardware receipt, browser-load answers or exposure times are supplied.
export async function verify(work,measure=null,visit=spill){
  const {root:stage,dest:folder}=paths(work,visit);
  const {order,plans,managed,programs,replay,pairs}=visit;
  const expected=identity(work),build=openPackage(stage,expected);
  const plan=read(join(stage,'tests.json'));eq(sha(plan),programs);
  assert(plan.equals(serial(plans())));
  const regular=key=>{
    const file=join(folder,key);eq(fs.realpathSync(file),resolve(file));
    assert(fs.lstatSync(file).isFile(),key);return read(file);
  };
  const raw=regular('index.json'),r=JSON.parse(raw),index=sha(raw);
  eq([r.software,r.game,r.programs,r.passes.map(x=>x.label)],[true,expected.game,programs,order]);
  assert(/SwiftShader/.test(r.renderer)&&!/(NVIDIA|Tesla T4)/i.test(r.renderer));
  assert(/^\d+(?:\.\d+){3}$/.test(r.browser));
  eq(Object.keys(r.entries).sort(),r.returned);
  eq(fs.readdirSync(folder).sort(),[...order,'index.json'].sort());
  const files=new Set(),stats=[],views=[],visits={},e=await engine();
  for(const row of r.passes){
    const mode=row.label,p=managed(mode),n=p.eye;
    const get=name=>{
      const key=mode+'/'+name;assert(!files.has(key)&&!name.includes('/'));
      const b=regular(key);eq(r.entries[key],[b.length,sha(b)],key);files.add(key);
      return b;
    };
    eq(fs.readdirSync(join(folder,mode)).map(k=>mode+'/'+k).sort(),
      r.returned.filter(k=>k.startsWith(mode+'/')));
    const zip=get('visit.json.gz'),v=JSON.parse(gunzipSync(zip));
    eq([v.card,v.version,v.eye,v.mode,v.summary],[r.renderer,r.browser,640,mode,expected]);
    const served=network(v,build),u=await replay(v,p,e,expected);
    eq(row,{label:mode,shots:u.shots,packets:u.packets,ticks:u.callbacks});
    const cams=u.shutter.times;
    eq(cams.length,v.cameras.length);
    let copies=0,drift=0;
    for(const s of v.shots){
      const b=await decode(s,n,get),q=v.log[s.index],d=s.draw;
      copies+=s.frames.filter(f=>f.copy!==null).length;
      const changed=!!b.held&&!b.live.equals(b.held);
      if(changed)drift++;
      exposure(v,s,b,visit);
      eq([d.feed,!!d.board,!!s.letters,d.eyes.length],[false,!!q.prompt,!!q.prompt,2]);
      if(p.daybreak&&q.night===2)eq([d.camera,d.drawn,q.game.tablet],[cams.length-1,false,false]);
      else eq(d.camera,cams.findLastIndex(step=>step<=s.step)-Number(changed),mode+' exposure '+s.step);
      for(const [i,lens] of d.eyes.entries())eq(lens.vp,[i*n,0,n,n]);
      if(d.drawn)eq(d.tiles,Array.from({length:9},(_,i)=>String(i+1)));
      if(mode==='probe'){
        eq([s.step,d.drawn,q.game.focus,q.cur.code],[4384,false,{kind:'hide',i:19},'H20']);
        assert(b.live.some(Boolean));
      }
      if(measure)views.push(await measure(p,s,q,b));
    }
    const item={mode,n,...u,feeds:cams.length,copies,drift,zip:sha(zip),served};
    stats.push(item);visits[mode]=v;
    console.log('Software eyes',mode,item.shots,item.feeds,drift,hash(item));
  }
  eq([...files].sort(),r.returned);
  const fields=['packets','steps','callbacks','shots','frames','feeds','copies','drift'];
  const totals=Object.fromEntries(fields.map(k=>[k,stats.reduce((n,u)=>n+u[k],0)]));
  totals.files=files.size;totals.logs=stats.length;
  const all=Object.values(JSON.parse(plan).cases);
  eq([totals.frames-totals.copies+totals.logs,totals.logs,totals.shots,totals.packets,totals.drift],
    [files.size,all.length,all.reduce((n,v)=>n+v.marks.length,0),all.reduce((n,v)=>n+v.packets,0),visit.name==='hasp521'?1:0]);
  if(visit===spill)eq([totals.logs,totals.shots,totals.packets],[6,58,4023]);
  console.log('Software verified',index,hash(stats),JSON.stringify(totals));
  return {software:true,index,renderer:r.renderer,browser:r.browser,visits,stats,totals,views,pairs:pairs(visits)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);
  if(['capture','checkpoints','resume-walk'].includes(op))await capture(op);
  else{eq(op,'verify');await verify(w);}
}
