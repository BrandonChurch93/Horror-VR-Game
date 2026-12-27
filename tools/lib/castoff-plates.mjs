// R752. Compare the moving glove at the same instant. Keep the work
// lamps, the wrist overlay and the separate depth test out of play.
// node tools/lib/castoff-plates.mjs labels
// node tools/lib/castoff-plates.mjs write|read|delivered out/work/plates509
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {prepare} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';
import * as T from 'three';
import {copy as prior} from './drawbar-copy.mjs';
import {copy} from './castoff-copy.mjs';
import {mm} from './drawbar-check.mjs';
import {swing,departure} from './castoff-input.mjs';
import {outcome} from './castoff-wake.mjs';
import {stereo} from './unhook-plates.mjs';
import {collider} from './caddy-contact.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Three work-light tests on the meshes, then stereo depth in the corridor. Not game lighting, a VR recording or a performance test.';
const views={
  cast:[[15.906,1.613,10.671],[-.82,.245,1.39],.623],
  landing:[[15.6,1.439,10.63],[.042,1.11,2.45],1.226]
};
async function expose(scene,camera,cut){
  const key='castoff:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1638,'Right wrist after the sideways throw before and after correction under a work light',[
    ['slip','Right hand   /   Thumb opening','98 mm gap   ·   1142',false],
    ['trail','Old wrist follows the bottles','139 mm gap   ·   1147',true],
    ['clear','Revised wrist follows the hand','Aligned   ·   1147',false]]],
  [1639,'Releasing the carrier and landing at opposite ends of the cart under a work light',[
    ['launch','Right hand   /   Release east','Throw   ·   1140',false],
    ['east','East throw   /   Landing','Cart top   ·   1161',false],
    ['west','West throw   /   Landing','Cart top   ·   1161',false]]],
  [1640,'Listener stand-in at the same instant after two throws and one extra step in stereo depth',[
    ['away','East + step   /   Search','Stereo depth   ·   57.75 s',false],
    ['still','West + stop   /   Still free','Stereo depth   ·   57.75 s',false],
    ['caught','West + step   /   Caught','Stereo depth   ·   57.75 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['leftBase','swing','left',false,[]],['leftThrow','swing','left',true,[]],
  ['rightBase','swing','right',false,[[1147,'trail','cast']]],
  ['rightThrow','swing','right',true,[[1140,'launch','landing'],[1142,'slip','cast'],
    [1147,'clear','cast'],[1161,'east','landing']]],
  ['rightReverse','mirror','right',true,[[1161,'west','landing']]]
];

// A projected plus is the input origin, the ring the displayed wrist.
// Keep their coordinates in the record, including when they coincide.
// Recreate the light camera rather than fitting any marks by eye.
async function annotate(out,source){
  const {notes:n,pixels}=out,[look,from,span]=views[n.view];
  const point=a=>new T.Vector3(...a),aim=point(look),offset=point(from);
  const camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/offset.length()),width/eye,.01,6);
  camera.position.copy(offset).add(aim);camera.lookAt(aim);camera.updateMatrixWorld(true);
  // The camera is fixed even at the highest point of the return.
  // Keep both the hand and every bottle vertex inside each shot.
  {
    const edge={x:0,y:0},v=new T.Vector3();
    for(const part of [...source.prop,...source.glove])for(const p of part.pts){
      v.fromArray(p).project(camera);
      edge.x=Math.max(edge.x,Math.abs(v.x));edge.y=Math.max(edge.y,Math.abs(v.y));
    }
    assert(edge.x<.96&&edge.y<.96,n.view+' at '+n.step+': '+JSON.stringify(edge));
    n.border=edge;
  }
  const project=a=>{
    const v=point(a).project(camera),x=width*(v.x+1)/2,y=eye*(1-v.y)/2;
    assert(x>26&&x<width-26&&y>26&&y<eye-26&&Math.abs(v.z)<1);
    return [x,y].map(t=>+t.toFixed(3));
  };
  const [x,y]=project(n.wrist),[u,v]=project(n.grip);
  n.marks={ring:[x,y],plus:[u,v],scene:sha(pixels)};
  const leader=Math.hypot(u-x,v-y)>32?
    '<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke-dasharray="5 7" />':'';
  const ring='<circle cx="'+x+'" cy="'+y+'" r="14"/>';
  const plus='<path d="M'+(u-8)+' '+v+'h16 M'+u+' '+(v-8)+'v16"/>';
  const layer=(col,w,body)=>'<g fill="none" stroke="'+col+'" stroke-width="'+w+'">'+body+'</g>';
  const icon='<g transform="translate(38 42)">'+
    '<circle r="9" cx="0" cy="0" stroke="#ffc679" stroke-width="3" fill="none"/>'+
    '<path d="M113 0h16 M121 -8v16" stroke="#85e6ff" stroke-width="3"/>'+
    '<text x="20" y="7">Wrist</text><text x="140" y="7">Controller</text></g>';
  const legend='<rect x="18" y="19" width="284" height="45" rx="10" fill="#0b1822" opacity=".89"/>'+icon;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+eye+
    '" font-size="20" fill="#f4f6f7" font-family="DejaVu Sans" stroke-linecap="round">'+
    layer('#08131c',4,leader)+layer('#edf4ed',1.6,leader)+layer('#09131a',6,ring+plus)+
    layer('#ffc679',3,ring)+layer('#85e6ff',3,plus)+legend+'</svg>';
  out.pixels=await sharp(pixels,{raw:{width,height:eye,channels:3}}).composite([{input:Buffer.from(svg)}])
    .removeAlpha().raw().toBuffer();
}

// Same guard, fixed head turn. Only the sign of the horizontal swing
// or a single sample of the stick differs. Use the actual stand-in
// pose on the first draw which knows the outcome, not the lunge.
const turns=[
  ['away','swing','step','search',5160,5168],
  ['still','mirror','stop','hunt',14833,15754],
  ['caught','mirror','step','hunt',14801,15675]
];
async function corridor(pool,g,sessions,images){
  const {frame,batches}=await stereo();
  for(const [key,k,pace,mode,left,right] of turns){
    const hand='right',late=true,rows=departure(late,pace,k),cache=batches();
    const r=await g.run(pool,rows,{hand,mount:g.mount,observe(q){
      if(q.b.steps!==3466)return;
      const {notes,pixels}=frame(q,cache);
      notes.mode=q.session.night.C[2].mode;
      eq([notes.time,notes.mode],[57.75,mode]);eq(images.has(key),false);
      eq(notes.marks.map(m=>m.through),[left,right]);
      for(const e of notes.marks)for(const p of ['head','jaw','ear0','ear1'])assert(e.count[p]>0,p);
      images.set(key,{notes,pixels});
      console.log('Depth',key,sha(pixels),JSON.stringify(notes.marks.map(o=>
        [o.through,o.count.head,o.count.jaw,o.count.ear0,o.count.ear1,o.behind])));
    }});
    const result=outcome(r,k,late,pace);
    eq([r.throws[1].step,result.caught],[3265,key==='caught'?57.75:null]);
    sessions[key]={k,hand,late,pace,run:summary(r),tape:hash(rows),full:hash(r),result};
    console.log('Replay',key,hash(sessions[key]));
  }
  const [a,b,c]=turns.map(([key])=>images.get(key).notes);
  eq(a.head,b.head);eq(b.head,c.head);
  eq(a.guard,c.guard);eq(a.lenses,c.lenses);eq(mm(b.guard[0]-c.guard[0]),16.667);
  eq(new Set([a.pose,b.pose,c.pose]).size,3);
}

export async function plates(op,dest='out/work/plates509'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),old=await prior(),g=await copy(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const stage=on?g:old,rows=swing(k),follow=[];
    const observe=q=>{
      const {o,trial:t,state,b}=q;
      const s=b.steps,wrist=pool.hands.left.group.getWorldPosition(new T.Vector3());
      const gap=wrist.distanceTo(new T.Vector3(...state.hand)),rise=t.state.riser?.d??0;
      if(k==='swing'&&s>=1140){
        eq(rise,0);
        follow.push([s,mm(gap),t.state.mode,hash([state.hand,wrist.toArray(),t.mesh.matrixWorld.elements])]);
      }
      for(const [step,key,camera] of marks){
        if(s!==step)continue;
        assert(!sources.has(key));
        eq([rise,t.rod.visible],[0,false]);
        const source=capture(q);
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        const foot=Math.min(...source.prop.flatMap(f=>f.pts.map(v=>v[1])));
        const touch=mesh=>collider(mesh).glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
        const touches=touch(t.mesh);eq(touches,{hits:0,parts:{}},key);
        if(t.rod)eq(touch(t.rod),touches);
        const extra={id,on,mode:t.state.mode,pos,rule,foot,offer:state.offer,wrist:wrist.toArray(),gap,
          thumb:pool.hands.left.state.thumb,touches};
        assert(Math.abs(foot-rule[1])<2e-6,key);
        sources.set(key,{source,camera,extra});
      }
    };
    const r=await stage.run(pool,rows,{hand,mount:stage.mount,observe});
    const v=sessions[id]={k,hand,on,run:summary(r),tape:hash(rows),full:hash(r)};
    if(k==='swing'){
      const high=follow.reduce((a,p)=>a[1]>=p[1]?a:p);
      const at=follow[follow.findLastIndex(x=>x[1]>0)+1];
      v.follow={first:follow[0].slice(0,2),peak:high.slice(0,2),clear:at.slice(0,2),n:follow.length,proof:hash(follow)};
      const palm=hand==='right';
      const peak=on?(palm?[1143,114.281]:[1142,55.15]):[1147,palm?139.395:84.516];
      eq([v.follow.first[0],v.follow.peak,v.follow.clear,v.follow.n],[1140,peak,[on?(palm?1146:1145):1156,0],61]);
    }
    console.log('Replay',id,hash(v));
  }
  for(const [a,b] of [['leftBase','leftThrow'],['rightBase','rightThrow']]){
    for(const k of ['tape','full','run'])eq(sessions[a][k],sessions[b][k]);
    assert.notEqual(sessions[a].follow.proof,sessions[b].follow.proof);
  }
  for(const [key,{source,camera,extra}] of sources){
    const out=await expose(source,camera,false);
    Object.assign(out.notes,extra);await annotate(out,source);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,c.pieces.glove,c.pieces.grip,JSON.stringify(c.obstacles),
      extra.mode,extra.gap.toFixed(6),extra.offer);
    assert(c.seen>0&&c.footprint>0&&c.pieces.glove>0&&c.pieces.grip>0,key);
    eq(c.obstacles,{});eq(coloured,0);
  }
  const info=k=>images.get(k).notes;
  for(const k of ['view','step','deck','floor','grip','rule','offer','pos','prop','buffers'])
    eq(info('trail')[k],info('clear')[k],k);
  assert.notEqual(info('trail').glove,info('clear').glove);
  eq(info('trail').marks.plus,info('clear').marks.plus);
  for(const [k,gap,step,thumb] of [['slip',98,1142,.545455],['trail',139,1147,1],['clear',0,1147,0],
    ['launch',55,1140,1],['east',0,1161,0],['west',0,1161,0]]){
    const n=info(k);
    eq([Math.round(n.gap*1000),n.step,+n.thumb.toFixed(6),n.triangles],[gap,step,thumb,9136],k);
    eq([n.hand,n.cart,n.inHand,n.air],['right','upright',false,step<1161]);
    if(!n.air){
      eq([n.rule[1],n.top,n.mode],[1,1,'on deck']);assert(Math.abs(n.foot-1)<2e-6,k);
      eq(n.rule,sessions[n.id].run.landings[1].slice(1));
    }
    if(!gap)eq(n.marks.ring,n.marks.plus);
  }
  eq(info('east').deck,info('west').deck);
  eq(mm(info('east').rule[0]-info('west').rule[0]),1000.227);
  await corridor(pool,g,sessions,images);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,views,scenes,turns,assets:pool.assets,prior:old.identity,identity:g.identity};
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
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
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
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.input))).size,seen.size);
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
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
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
