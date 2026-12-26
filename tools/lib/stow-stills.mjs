// R730. Stored left-grip gameplay, two-eye depth tests and measured
// overhead views. Do not use depth tests as evidence of rendered light.
// node tools/lib/stow-stills.mjs labels|write|read|delivered [RUN [PAGES]]
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed,current} from './rush-build.mjs';
import {pair,folder} from './rush-run.mjs';
import {verify,samples} from './rush-route.mjs';
import {contact} from './rush-replay.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
import {recorded} from './rush-replay.mjs';
import {depth} from './stow-depth.mjs';
import {hands,pose,paths,sweep,duration,west,east,front,width as panel} from './stow-sweep.mjs';

const tests='e4606b9b5d4f4075c6ef85ca41e0c3c443e9e2be42409c28ae3943b4fcea194b';
const motion='9c876c364e608435fc9e94f52b9e62ab4b59d513f87f4f0d9349043819319eef';
const route='1b98d086d1dcffa66d576a1278e34b771eff9266016a3759a10543f9e79ed73d';
export const spec=[
  [1567,'Listener stand-in behind the lid in emulated VR and in two depth tests',[
    ['game','Recorded VR   /   Shut lid','183 ms after contact',true],
    ['closed','Depth   /   Shut lid','Red: blocked    Ivory: clear',true],
    ['wide','Depth   /   Wider slide','Red: blocked    Ivory: clear',false]]],
  [1568,'Right grip and the hidden Listener foreleg in two stereo depth tests',[
    ['near','Depth   /   Right grip at 317 ms','Red: new obstruction',true],
    ['near4','Short slide   /   Detail at 4x','Foreleg blocked in red',true],
    ['wide4','Wider slide   /   Same detail at 4x','Foreleg clear in ivory',false]]],
  [1569,'Left grip in emulated VR and both lid paths seen from above',[
    ['grip','Recorded VR   /   Left grip','199 mm pull',false],
    ['A','Plan A   /   Fixed hinge','Lid crosses the head',true],
    ['C','Plan C   /   Sliding pivot','Lid clears the player',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alert])=>heading(left,right,alert));
// Depth is reciprocal metres. Estimate the face normal from the slopes
// of that affine field; use just one side near a silhouette. The palette
// shows WHICH surface is first, never how bright a player would see it.
function light(a,i,x,y){
  const d=a[i],delta=(u,v)=>Math.abs(u-d)<Math.abs(d-v)?u-d:d-v;
  const dx=delta(x<eye-1?a[i+1]:d,x?a[i-1]:d),dy=delta(y<eye-1?a[i+eye]:d,y?a[i-eye]:d);
  const nx=dx*eye/2,ny=-dy*eye/2,nz=d-dx*(x+.5-eye/2)-dy*(y+.5-eye/2);
  return Math.max(0,Math.min(1,(-.52*nx+.68*ny+.515*nz)/(Math.hypot(nx,ny,nz)||1)));
}

// Draw the same nearest actor triangle even when blocked. The red mask
// is all blocked points at +11 and NEW obstructions only at +19. At
// +19, neither the crop nor the full view should hide a lost centre.
function depthPair(item,target,images){
  const {age,e,actor,closed,stowed,rail,near,deck,q,camera,mesh}=item;
  const use=age===11?['closed','wide']:['near','near4','wide4'];
  const a=near.right.all,c=deck.right.all;
  eq([a.before,a.lost,c.clear,c.lost],age===11?[[98,0,44043,0],[91,0,43849,0]][e]:
    [[154150,2300,167825,0],[145653,2199,169745,0]][e]);
  eq(camera,target[e]);
  for(const id of use){
    const cropped=id.endsWith('4'),scale=cropped?4:1;
    const x0=cropped?[32,0][e]:0,y0=cropped?480:0;
    const room=id==='closed'?closed:id.startsWith('near')?stowed.right:rail.right;
    if(!images.has(id))images.set(id,{pixels:Buffer.alloc(eye*width*3),notes:{age,stamp:mesh.stamp,eyes:[]}});
    const {pixels,notes}=images.get(id);
    let clear=0,red=0,projected=0;
    for(let y=y0;y<y0+eye/scale;y++)for(let x=x0;x<x0+eye/scale;x++){
      const j=y*eye+x;
      let r,g,b;
      if(!actor.owner[j]){
        const name=room.names[room.owner[j]],v=room.depth[j];
        const f=(['lining','sarcophagus','lid','reverse lid'].includes(name)?.46:.08)+
          .26*light(room.depth,j,x,y)+.26*Math.min(v,4)/4;
        r=9+43*f;g=15+61*f;b=24+66*f;
      }else{
        projected++;
        const d=actor.depth[j],t=light(actor.depth,j,x,y),name=actor.names[actor.owner[j]];
        const f=(name==='head'||name.startsWith('ear')?.31:.08)+.6*t;
        if(room.depth[j]<=d){
          clear++;r=147+108*f;g=151+94*f;b=137+77*f;
        }else if(age===11||closed.depth[j]<=d){
          red++;if(age===19)eq(name,'front 1');
          const stripe=(x+y)%12<2?.18:0;
          r=174+76*f+65*stripe;g=42+52*f+120*stripe;b=45+45*f+90*stripe;
        }else{r=54;g=77;b=92;}
      }
      for(let sy=0;sy<scale;sy++)for(let sx=0;sx<scale;sx++){
        const k=3*((scale*(y-y0)+sy)*width+eye*e+scale*(x-x0)+sx);
        pixels[k]=Math.round(Math.min(255,r));pixels[k+1]=Math.round(g);pixels[k+2]=Math.round(b);
      }
    }
    if(!cropped)eq(clear,id==='closed'?q.closed.all.clear:id==='near'?a.clear:c.clear);
    eq(red,age===11?projected-clear:id.startsWith('near')?a.lost:0);
    eq([notes.eyes.length,notes.stamp],[e,mesh.stamp]);
    notes.eyes.push({camera:hash(camera),scale,x0,y0,red,clear,projected});
  }
}

// In these diagrams the player is above the case and moves toward it.
// Both sides use the same scale. A shows the interpolated eye crossing;
// C shows the eye at entry. The ghost lines follow the measured motion.
async function plan(id,{proof,centresByHand}){
  const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" font-family="DejaVu Sans">'];
  const notes={motion,id,plans:[]},fixed=id==='A';
  const add=s=>svg.push(s);
  const accent=fixed?'#ff947b':'#72e0c5',paper='#f0ecdd',fog='#abc3d1';
  for(const [i,h] of hands.entries()){
    const {guard,area}=proof.rows.find(q=>q.h===h&&q.id===id),pts=centresByHand[h];
    eq(guard.safe,!fixed);
    const t=fixed?guard.cross.eyes.tick:paths.C.keys[0][0],n=Math.floor(t),s=t-n;
    const at=key=>{
      const a=pts[n][key],b=pts[n+1][key];
      return {x:a.x+(b.x-a.x)*s,z:a.z+(b.z-a.z)*s,r:a.r};
    };
    const zoom=156,X=x=>Math.round((x-(44.62+i))*zoom),Y=z=>Math.round(74+(z-27.25)*zoom);
    function line(a,b,c,w,opacity=1){
      add('<line x1="'+X(a.x)+'" y1="'+Y(a.z)+'" x2="'+X(b.x)+'" y2="'+Y(b.z)+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+opacity+'" stroke-linecap="round"/>');
    }
    function title(x,y,str,size=25,colour=paper,strong=false){
      add('<text x="'+x+'" y="'+y+'" fill="'+colour+'" font-weight="'+(strong?'bold':'normal')+'" font-size="'+size+'">'+str+'</text>');
    }
    function lid(k,w,alpha,ink=accent){
      const p=pose(id,h,k);line(p.point(0),p.point(panel),ink,w,alpha);
    }
    const eyes=at('eyes'),hand=at('grip');
    const p=pose(id,h,t);
    if(fixed){
      const u=p.point(guard.cross.eyes.fromJamb);
      assert(Math.hypot(u.x-eyes.x,u.z-eyes.z)<.00001);
    }
    add('<g transform="translate('+i*eye+' 0)"><rect width="638" height="640" fill="#0c1822"/>');
    title(27,45,i?'Right grip':'Left grip',31,paper,true);
    title(420,42,fixed?'At crossing':'At entry',25,accent);
    // Ticks on the bar are half a metre apart.
    add('<path d="M29 94v-12h78v12" stroke="'+fog+'" fill="none" stroke-width="3"/>');
    title(27,122,'50 cm',22,fog);
    const floor=Y(29.79);
    add('<rect x="0" y="'+floor+'" width="638" height="14" fill="#526778"/>');
    add('<rect x="'+X(west)+'" y="'+Y(front)+'" width="'+(X(east)-X(west))+'" height="'+(floor-Y(front))+'" fill="#203342" stroke="#607b88" stroke-width="3"/>');
    title(X(west)+22,Y(front)+91,'Case',26,paper,true);
    if(i){
      add('<rect x="'+X(48.5)+'" y="'+Y(28.6)+'" width="'+(638-X(48.5))+'" height="'+(Y(29.2)-Y(28.6))+'" fill="#4d4437"/>');
      title(X(48.5)+13,Y(28.6)+55,'Table',23,'#f1d5ab');
    }
    for(const key of ['eyes','grip']){
      const a=at(key),x=X(a.x),y=Y(a.z),colour=key==='eyes'?'#9cd9fc':'#d2bcff';
      add('<circle cx="'+x+'" cy="'+y+'" r="'+Math.round(a.r*zoom)+'" fill="'+colour+'" fill-opacity=".18" stroke="'+colour+'" stroke-width="2"/>');
      add('<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+colour+'"/>');
    }
    const edge=X(eyes.x)+(i?-110:43);
    title(edge,Y(eyes.z)+7,'Eyes',23,'#9cd9fc');
    title(X(hand.x)+(i?-112:38),Y(hand.z)+9,'Glove',23,'#d2bcff');
    const start=paths[id].keys[0][0];
    for(let k=start+.5;k<duration;k+=.5)lid(k,2,.27);
    lid(start,4,1,'#d4d8d3');
    lid(duration,8,1);
    if(fixed)lid(t,6,1);
    else lid(paths.C.keys.at(-2)[0],4,.63);
    title(27,552,fixed?'The lid passes through the eyes.':'The lid slides out before turning.',27,paper,true);
    const local=fixed?'Head crossing at '+guard.cross.eyes.angle.toFixed(1)+' degrees':
       'Glove clearance: at least '+Math.round(guard.lower[2]*1000)+' mm';
    title(27,599,local,27,accent);add('</g>');
    notes.plans.push({h,t,eyes,hand,area,guard});
  }
  add('</svg>');
  const pixels=await sharp(Buffer.from(svg.join(''))).removeAlpha().raw().toBuffer();
  eq(pixels.length,eye*width*3);return {pixels,notes};
}

export async function plates(op,dir=folder,dest='out/work/plates487'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await pair(dir),evidence=await verify(data);
  const {game,tree,manifest}=installed,{renderer}=evidence;
  eq([hz,quality],[60,88]);assert(renderer.includes('SwiftShader'));
  eq([data.stock.v.summary,data.open.v.summary],[installed,current]);
  eq(hash(evidence),route);
  const {stock}=data,frame=samples(stock).get(11),eyes=frame.s.draw.eyes;
  const grip=stock.observations.filter(q=>q.s.step===38437);eq(grip.length,1);
  const images=new Map();
  for(const [id,{s,r,b}] of [['game',frame],['grip',grip[0]]]){
    const f=s.frames[0],live=sha(b.live);
    eq([s.draw.mode,r.i,r.views,r.night,r.count,live,f.mode,b.live.length,r.game.tablet],
      ['moving',s.index,2,1,f.frame,f.rgb,'live',3*width*eye,false]);
    assert(b.live.equals(b.held)&&b.live.equals(b.again));
    if(id==='game'){
      eq([s.step,s.age,r.catch.steps,r.caught.black,r.caught.who,r.phase,r.game.phase,r.game.hidden],
         [contact,11,11,false,'listener','caught','entering',16]);
    }else{
      eq([r.phase,r.game.phase,r.caught,r.veil.dark,r.light,r.cur.code,r.cur.held,Math.round(r.cur.d*1000),!!r.intent.use],
        ['night','free',null,0,'right','H17',true,199,false]);
    }
    images.set(id,{pixels:b.live,notes:{visit:stock.store.records.run,frame:r.count,k:s.step,age:s.age??null,
      live,projection:hash(s.draw.eyes),veil:r.veil.dark}});
  }
  const source=recorded(),motionData=await sweep(source);
  eq(hash(motionData.proof),motion);
  for(const id of ['A','C'])images.set(id,await plan(id,motionData));
  const {record}=await depth(source,o=>{
    if(o.age===11||o.age===19)depthPair(o,eyes,images);
  });
  eq(hash(record),tests);eq(images.size,9);
  for(const e of [0,1]){
    const compare=id=>images.get(id).notes.eyes[e];
    eq(compare('wide4').clear-compare('near4').clear,compare('near4').red);
    eq(compare('near4').projected,compare('wide4').projected);
  }
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),motion,tests,band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
