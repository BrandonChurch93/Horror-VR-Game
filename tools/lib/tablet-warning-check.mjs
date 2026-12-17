// Independent R416 readback. No game code or live test imported.
// node tools/lib/tablet-warning-check.mjs OLD_ROOT NEW_ROOT OLD_TAG NEW_TAG [OLD_TAG NEW_TAG ...]
// Expect an actual failure on the old flat build. The XR control asks only
// if the same warning and stereo picture were preserved, not if they are good.
import assert from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {Matrix4,Vector3} from 'three';

const [oldRoot,newRoot,...tags]=process.argv.slice(2);
assert(tags.length&&tags.length%2===0);
const hash=x=>createHash('sha256').update(x).digest('hex');
const json=f=>JSON.parse(read(f)),eq=assert.deepEqual;
const map=json('data/map.json'),rail=map.hides.find(h=>h.code==='H21');
const line=rail.name+': '+rail.blocked;
const warning=line+'.';
const near=(a,b,e)=>assert(Math.abs(a-b)<=e,[a,b,e].join(' / '));
const inside=([x,y,r,b],[w,h])=>x>=0&&r<=w&&x<r&&y>=0&&b<=h&&y<b;
const overlaps=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
const sum=[],seen=new Set();
function load(root,tag){
  assert(/^[a-z0-9-]+$/i.test(tag)&&!seen.has(tag));seen.add(tag);
  const folder='out/work/tablet-warning-'+tag;
  const r=json(join(folder,'report.json'));
  const git=(...args)=>exec('git',args,{cwd:root,encoding:'utf8'}).trim();
  eq(r.rev,git('rev-parse','HEAD'));eq(r.tree,git('rev-parse','HEAD^{tree}'));
  assert(/^assets\/index-[-\w]+\.js$/.test(r.script));
  const code=read(join(root,'dist',r.script));
  eq(r.bundle,hash(code));eq(code.toString().split(git('rev-parse','--short','HEAD')).length,2);
  assert(read(join(root,'dist/index.html'),'utf8').includes('src="./'+r.script+'"'));
  const files=Object.keys(r.payload);assert(files.length);
  for(const file of files){
    assert(!file.startsWith('/')&&!file.split('/').includes('..'));
    eq(r.payload[file],hash(read(join(root,'public',file))));
  }
  eq([r.seed,r.hz,r.complete,r.network,r.errors],[1,60,true,[],[]]);
  console.log(tag,r.rev,r.bundle,files.length,'local public inputs',r.rows.length,'steps');
  return {r,folder,tag};
}

function raster({folder,r},id,step,size){
  const s=r.shots[id];
  eq([s.step,s.name,s.width,s.height],[step,id+'.png',...size]);
  const file=join(folder,s.name),png=read(file);
  eq(png.toString('hex',0,8),'89504e470d0a1a0a');eq(hash(png),s.digest);
  eq([png.readUInt32BE(16),png.readUInt32BE(20)],size);
  const data=exec('magick',[file,'-depth','8','rgb:-'],{maxBuffer:png.readUInt32BE(16)*png.readUInt32BE(20)*4});
  eq(data.length,s.width*s.height*3);return data;
}
function pairs(old,now){
  const a=old.r,b=now.r;
  assert(a.rev!==b.rev&&a.tree!==b.tree&&a.bundle!==b.bundle);
  eq(a.kind,b.kind);eq(a.tier,b.tier);eq(a.payload,b.payload);eq(a.mode,b.mode);
  eq(Object.keys(a.shots),Object.keys(b.shots));
  return {kind:a.kind,tier:a.tier,mode:a.mode,observations:a.rows.length,pictures:Object.keys(a.shots).length*2};
}
const at=(r,t)=>{const x=r.rows.find(v=>v.step===r.base+t);assert(x,'no row at '+t);return x;};

// Only the two vertical coordinates of the notice may move. Compare the
// independent floating-point projections to a billionth of a CSS pixel:
// after the first backward step the two paths differed by 3.3e-12 px.
function compareFaces(x,y){
  if(!x||!y){eq(x,y);return;}
  eq(Object.keys(x).sort(),Object.keys(y).sort());
  for(const key of Object.keys(x)){
    eq(x[key].length,4);eq(y[key].length,4);
    for(let i=0;i<4;i++)near(x[key][i],y[key][i],1e-9);
  }
}
// The flat runs start at one
// body step after the measured baseline. Resize pictures do not step time.
function flat(old,now){
  const out=pairs(old,now),a=old.r,b=now.r;
  const walk=a.kind==='walk',hide=a.kind==='hide',jobs=a.kind==='jobs';
  assert((walk||hide||jobs)&&['quest','desktop'].includes(a.tier));
  const n=walk?175:154,base=jobs?162:0,stop=base+154;
  const times=a.mode!=='samples'?Array.from({length:n},(_,i)=>i+1):
    walk?[1,3,4,10,11,12,13,14,22,44,45,60,84,99,100,101,105,115,119,120,122,137,153,154,175]:
    jobs?[1,3,4,10,11,14,44,83,84,104,105,153,154]:
    [1,3,4,6,12,13,40,41,44,69,90,112,153,154];
  for(const r of [a,b]){
    eq([r.base,r.rows.map(x=>x.step-base),r.resizes.length],[base,times,walk?5:0]);
    eq(r.rail,[31.8,35.85,32.4,35.85]);eq(r.stall,hide?[36.5,37.35,36.5,39.1]:null);
    eq(r.settings,a.settings);eq(r.sounds,a.sounds);
    assert(jobs?r.settings.length>0:!r.settings.length);
    const keys=[['Enter',0,0],['KeyE',3,4],...(walk?[['Tab',10,10],['Digit4',44,44],['KeyS',44,84],
      ['Tab',99,99],['Digit9',119,119],['Tab',154,154]]:hide?[['KeyE',12,13],['Tab',40,40]]:
      [['Tab',10,10],['Tab',83,83],['Tab',104,104]])];
    eq(r.keys,keys.flatMap(([k,on,off])=>[['keydown',on],['keyup',off]].map(([e,t])=>[k,e,true,false,t?base+t:0])));
    if(walk)eq(r.resizes.map(x=>x.size),[[1280,720],[667,375],[390,844],[375,812],[1280,720]]);
    if(hide)eq(at(r,112).state,'hidden');
  }
  let timed=0,moved=0,active=0,originalHits=0,oldStrip=0,hidden=0,minGap=Infinity,minPct=Infinity;
  const gaps=[];
  function step(x,y,t,resize){
    const {box:u,faces:f,...m}=x,{box:v,faces:g,...q}=y;
    eq(m,q,'non-layout change on step '+t);
    compareFaces(f,g);
    const on=walk?(t>=11&&t<=99||t>=120&&t<=154):hide?t>=41:(t>=11&&t<=83||t>=105);
    const cam=walk&&t>=45?(t<120?4:9):1;
    eq([y.step,y.on,y.cam],[base+t,on,cam]);
    if(!resize)eq(y.size,[1280,720]);
    if(!hide)eq([y.state,y.hidden],['free',0]);
    const [w,h]=y.size;
    if(t<=4)eq([y.focus,y.prompt],['H21',line]);
    if(t>=4)eq([y.text,y.until],[warning,stop]);
    else eq([y.text,y.until],['',-1]);
    if(on){
      assert(y.drawn&&!y.prompt);
      eq([y.words.camera,y.words.cameras],[cam,9]);
      if(jobs)assert(y.words.sheet.startsWith('Broken: ')&&y.words.sheet.includes('; '));
      else eq(y.words.sheet,'Nothing broken yet.');
    }else eq(y.words,null);
    if(y.drawn){
      eq(Object.keys(y.faces).sort(),['picture','slab','strip','tiles']);
      for(const face of Object.values(y.faces)){
        assert(face.length===4&&face.every(Number.isFinite)&&face[0]<face[2]&&face[1]<face[3]);
      }
    }else eq(y.faces,null);
    const want=t>=4&&t<154&&y.prompt!==line;
    eq(y.said,want?warning:'');eq(!!u,want);eq(!!v,want);
    if(!want)return;
    timed++;eq(y.style,['16px','24px','rgb(230, 199, 154)','1']);
    for(const box of [u,v]){
      assert(inside(box,[w,h]));near(box[0]+box[2],w,.04);eq(box[3]-box[1],30);
    }
    eq([v[0],v[2]],[u[0],u[2]]);
    if(y.hidden>0){
      hidden++;eq(u,v);assert(v[3]<h*.14);
    }else{
      near(u[3],.78*h,.02);
      const expected=y.drawn?Math.min(.78*h,y.faces.slab[1]-.01*h):.78*h;
      near(v[3],expected,.016+h*.00005);
    }
    if(!y.drawn){eq(u,v);return;}
    active++;
    if(v[3]!==u[3])moved++;
    const gap=y.faces.slab[1]-v[3];
    minGap=Math.min(minGap,gap);minPct=Math.min(minPct,100*gap/h);
    for(const f of Object.values(y.faces))assert(v[3]<f[1]&&!overlaps(v,f),'contact step '+t);
    if(overlaps(u,y.faces.slab))originalHits++;
    if(overlaps(u,y.faces.strip))oldStrip++;
    if(resize)gaps.push({w,h,gap,readableWidth:y.faces.strip[0]>=0&&y.faces.strip[2]<=w});
  }
  for(let i=0;i<times.length;i++)step(a.rows[i],b.rows[i],times[i],false);
  for(let i=0;i<b.resizes.length;i++)step(a.resizes[i],b.resizes[i],44,true);
  assert(timed>0&&active>0&&minPct>.98);
  if(hide)assert(hidden>0&&!moved&&!originalHits);
  else{
    assert(originalHits>0&&oldStrip>0&&moved>0);
    const old44=at(a,44),raised=at(b,44);
    assert(overlaps(old44.box,old44.faces.strip));assert(raised.box[3]<raised.faces.tiles[1]);
    out.example={old:old44.box,now:raised.box,slabTop:raised.faces.slab[1],strip:raised.faces.strip,words:raised.words};
  }
  if(walk){
    const start=at(b,44),end=at(b,84);
    assert(start.focus==='H21'&&end.focus!=='H21'&&end.at[0]<start.at[0]);
    assert(at(b,153).said&&!at(b,154).said&&at(b,154).drawn);
    assert(at(b,101).drawn&&!at(b,101).on&&!at(b,119).drawn);
    eq(b.resizes.at(-1),b.resizes[0]);
    out.distance=Math.hypot(...end.at.map((e,i)=>e-start.at[i]));
  }
  return Object.assign(out,{timed,active,hidden,originalHits,oldStrip,moved,minGap,minPct,gaps});
}

// The slab's mid-plane is what the game itself measures for each eye.
// Project it with the separately observed raw XR views and cross-check
// the extreme corner. These are enclosing boxes, not a visibility test.
function project(row){
  const {views,model,size}=row.raw;
  eq(views.map(x=>x.side),['left','right']);
  assert(row.eyes?.length===2&&row.board?.length===2);
  return views.map(({side,proj,at},i)=>{
    const camera=new Matrix4().fromArray(at).invert();
    const vp=new Matrix4().fromArray(proj).multiply(camera).multiply(new Matrix4().fromArray(model));
    const points=[-1,1].flatMap(x=>[-1,1].map(y=>new Vector3(x*size[0]/2,y*size[1]/2,0).applyMatrix4(vp)));
    const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
    const worst=Math.max(...xs.map(Math.abs),...ys.map(Math.abs));
    assert(row.eyes[i].front&&points.every(p=>Math.abs(p.z)<1));near(worst,row.eyes[i].worst,.004);
    const face=[(1+Math.min(...xs))/2,(1-Math.max(...ys))/2,(1+Math.max(...xs))/2,(1-Math.min(...ys))/2];
    const b=row.board[i];assert(b.ahead);
    const board=[b.across[0],b.down[0],b.across[1],b.down[1]];
    return {side,board,face,overlap:overlaps(board,face)};
  });
}
function xr(old,now){
  const out=pairs(old,now),a=old.r,b=now.r;
  eq([b.kind,b.tier,b.line,b.code],['xr','quest',line,'H21']);
  for(const field of ['head','pose','centre','hz','iwer','index','line','code','rows'])eq(a[field],b[field],field);
  const row=id=>{const rows=b.rows.filter(x=>x.id===id);eq(rows.length,1);return rows[0];};
  const press=row('press'),held=row('held'),down=row('down');
  assert(!row('before').use&&press.use&&!row('refusal').use&&row('lift').tabletKey&&row('lower').tabletKey);
  assert(row('lift').switched&&!row('lower').switched&&!held.tabletKey&&!down.tabletKey);
  assert(!row('refusal').drawn&&!down.table&&!down.drawn&&held.step>press.step&&down.step>held.step);
  assert(held.table&&held.drawn&&held.onHand&&held.words.camera===1&&held.raw);
  assert(row('looking-down').table&&row('looking-down').drawn&&row('looking-down').raw);
  assert(b.rows.filter(x=>x.id.startsWith('rise-')).length>=3);
  for(const x of b.rows){
    eq([x.phase,x.holding,x.hidden,x.prompt,x.said,x.lines],['free',-1,-1,line,'',[line]]);
    eq(x.focus,{kind:'hide',i:b.index});
    assert(x.torch&&x.board?.length===2&&x.hand?.length===3);
    near(Math.hypot(...x.hand.map((v,i)=>v-b.centre[i])),0,.001);
    if(x.step>=press.step){
      eq([x.text,x.until],[warning,press.step+150]);assert(x.step<x.until);
    }
  }
  for(const id of ['refusal','held','looking-down','down']){
    const x=row(id),left=raster(old,id,x.step,[1280,640]),right=raster(now,id,x.step,[1280,640]);
    assert(left.equals(right),'stereo pixels changed '+id);
    let one=0,two=0,diff=0;
    for(let y=0;y<640;y++)for(let k=y*3840;k<y*3840+1920;k++){
      if(right[k])one++;if(right[k+1920])two++;if(right[k]!==right[k+1920])diff++;
    }
    assert(one>0&&two>0&&diff>0);
  }
  out.eyeBoxes={held:project(held),tilted:project(row('looking-down'))};
  return out;
}

// The DOM rectangle excludes text-shadow (screens.js, GROUND). Outside
// the boxes plus one raster pixel allow only a one-level fringe directly
// below either box, not a global image tolerance. Require exact equality
// everywhere else, including when the timer has expired.
function fringe(before,after,x,y,delta){
  assert.equal(delta,1,'change of more than one level outside notice');
  assert([before,after].some(b=>x>=b[0]&&x<b[2]&&y>=b[3]+1&&y<b[3]+4),
    'change outside the lower text shadow at '+x+','+y);
}
// Verify the photographed problem with the screenshot itself. Count
// lettering close to the notice colour, then check pixels of the tablet's
// writing in the space vacated by the old box. No colour grade or mock UI.
function pictures(old,now,out){
  const r=now.r;
  if(r.mode==='trace'){eq(r.shots,{});return;}
  assert(['photos','samples'].includes(r.mode));
  const list=r.kind==='walk'&&r.mode==='samples'?{raised:44,short:44,portrait:44,court:84,dock:153,expired:154}:
    r.kind==='walk'?{reason:10,rising:14,raised:44,short:44,portrait:44,court:84,lowered:119,dock:153,expired:154}
    :r.kind==='jobs'?{raised:44}:{hidden:112};
  eq(Object.keys(r.shots).sort(),Object.keys(list).sort());
  for(const [id,t] of Object.entries(list)){
    const index=id==='portrait'?2:id==='short'?1:null;
    const rows=[old,now].map(({r})=>{
      eq(r.shots[id].resize,index);return index===null?at(r,t):r.resizes[index];
    });
    const data=[old,now].map(({r,folder},i)=>raster({r,folder},id,rows[i].step,rows[i].size));
    if(r.tier!=='quest')continue;
    if(JSON.stringify(rows[0].box)===JSON.stringify(rows[1].box)){
      assert(data[0].equals(data[1]),'unmoved picture changed: '+id);continue;
    }
    const [before,after]=rows.map(x=>x.box),[width,height]=rows[0].size;
    const gold=[0,0],green=[0,0];
    let outside=0,changed=0;
    const inBox=(b,x,y,pad=0)=>x>=b[0]-pad&&x<b[2]+pad&&y>=b[1]-pad&&y<b[3]+pad;
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const i=3*(x+y*width);
      if(data[0][i]!==data[1][i]||data[0][i+1]!==data[1][i+1]||data[0][i+2]!==data[1][i+2]){
        changed++;
        if(!inBox(before,x,y,1)&&!inBox(after,x,y,1)){
          const d=Math.max(...[0,1,2].map(k=>Math.abs(data[0][i+k]-data[1][i+k])));
          fringe(before,after,x,y,d);outside++;
        }
      }
      for(let k=0;k<2;k++){
        const d=data[k];
        if(inBox(rows[k].box,x,y)&&Math.abs(d[i]-230)<=3&&Math.abs(d[i+1]-199)<=3&&Math.abs(d[i+2]-154)<=3)gold[k]++;
        if(id==='raised'&&inBox(before,x,y)&&inBox(rows[k].faces.strip,x,y)&&d[i+1]>=100&&d[i+1]>d[i]+10&&d[i+1]>d[i+2]+10)green[k]++;
      }
    }
    assert(gold.every(n=>n>0)&&changed>0,id+' lettering');
    (out.lowerFringe??={})[id]=outside;
    if(id==='raised'){
      assert(green[1]>green[0],'no more visible green in old box: '+green);
      out.pixels={changed,outside,gold,green};
    }
  }
}

function reject(label,fn){
  assert.throws(fn,assert.AssertionError,'bad control accepted: '+label);
  console.log('Rejected',label);
}
function guard(old,now){
  function change(t,edit){
    const r=structuredClone(now.r);edit(at(r,t),r);
    return {...now,r};
  }
  const bad=(key,at,edit)=>reject(key,()=>flat(old,change(at,edit)));
  bad('wrong camera',84,x=>x.cam=9);
  bad('one step short',153,x=>x.said='');
  bad('new timer',44,x=>x.until++);
  bad('smaller font',44,x=>x.style[0]='14px');
  bad('clipped notice',44,x=>x.box[0]=-1);
  bad('one frame back over the tablet',44,x=>x.box=[...at(old.r,44).box]);
  bad('untrusted input',1,(x,r)=>r.keys[2][2]=false);
  bad('fake projection',12,x=>x.faces.slab[1]+=1);
  bad('skipped step',137,x=>x.step++);
  bad('lost notice on resize',1,(x,r)=>r.resizes[2].said='');
  bad('did not walk',84,x=>x.at=[...at(old.r,44).at]);
  bad('raised twice',44,x=>x.prompt=line);
  reject('same build as control',()=>flat(now,now));
  const tampered=change(44,(x,r)=>r.shots.raised.digest='0'.repeat(64));
  reject('wrong PNG',()=>raster(tampered,'raised',44,[1280,720]));
  const boxes=[at(old.r,44).box,at(now.r,44).box];
  reject('changed outside both notices',()=>fringe(...boxes,20,20,1));
  reject('changed below shadow',()=>fringe(...boxes,724,569,1));
  reject('too strong for shadow',()=>fringe(...boxes,724,563,2));
}
for(let i=0;i<tags.length;i+=2){
  const old=load(oldRoot,tags[i]),now=load(newRoot,tags[i+1]);
  const immersive=now.r.kind==='xr',result=immersive?xr(old,now):flat(old,now);
  if(!immersive)pictures(old,now,result);
  if(result.kind==='walk'&&result.tier==='quest'&&now.r.mode!=='trace')guard(old,now);
  console.log('MATCHED',JSON.stringify(result));sum.push(result);
}
console.log('WARNING PAIRS VERIFIED',sum.map(s=>s.kind+'/'+s.tier).join(', '));
