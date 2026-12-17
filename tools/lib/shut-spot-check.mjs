// R426. Read two independent compiled runs, the unchanged flat-page control
// and a separate old-game control that omits the board in the CCTV pass only.
// node tools/lib/shut-spot-check.mjs OLD_ROOT NEW_ROOT OLD_XR NEW_XR OLD_FLAT NEW_FLAT OLD_FEED [NEW_VALVE]
// The checks here don't load the game's screen, body, tablet or headset modules.
import check from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {execFileSync as run} from 'node:child_process';
import {createHash} from 'node:crypto';
import {Matrix4,Vector4} from 'three';

const [oldRoot,newRoot,oldTag,newTag,keysOld,keysNew,feedTag,jobTag]=process.argv.slice(2);
check([9,10].includes(process.argv.length));
const eq=check.deepEqual,hash=x=>createHash('sha256').update(x).digest('hex');
const json=(...p)=>JSON.parse(read(join(...p)));
const map=json(oldRoot,'data/map.json'),nav=json(oldRoot,'data/nav.json');
const feed=json(oldRoot,'config/rules.json').stage.feed;
for(const f of ['data/map.json','data/nav.json','config/rules.json','config/measure.json',
  'src/game/tablet.js','src/xr/words.js','src/xr/index.js','src/xr/input.js','tools/xrfixdo.mjs'])
  check(read(join(oldRoot,f)).equals(read(join(newRoot,f))),f);
const line=code=>{
  const h=map.hides.find(x=>x.code===code);
  return h.name+': '+h.blocked;
};
eq([line('H21'),line('H1')],['Cloakroom rail: rail empty','Crate with a loose side: nailed shut']);
const seen=new Set();
function load(root,tag,kind){
  check(/^[a-z0-9-]+$/i.test(tag)&&!seen.has(tag));seen.add(tag);
  const dir=join('out/work','tablet-warning-'+tag),r=json(dir,'report.json');
  const git=(...a)=>run('git',a,{cwd:root,encoding:'utf8'}).trim();
  eq([r.rev,r.tree],[git('rev-parse','HEAD'),git('rev-parse','HEAD^{tree}')]);
  eq([r.complete,r.errors,r.network,r.seed,r.hz,r.tier,r.kind],[true,[],[],1,60,'quest',kind]);
  check(/^assets\/index-[-\w]+\.js$/.test(r.script));
  const bundle=read(join(root,'dist',r.script));
  eq(hash(bundle),r.bundle);
  eq(bundle.toString().split(git('rev-parse','--short','HEAD')).length,2);
  check(read(join(root,'dist/index.html'),'utf8').includes('src="./'+r.script+'"'));
  const allowed=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n'));
  for(const [f,digest] of Object.entries(r.payload)){
    check(allowed.has('public/'+f));eq(hash(read(join(root,'public',f))),digest);
  }
  const inputs=Object.keys(r.payload).length;check(inputs>0);
  console.log(tag,r.rev,r.bundle,inputs,'public inputs',r.rows.length,'readings');
  return {dir,r};
}
function pair(kind,l,r){
  const a=load(oldRoot,l,kind),b=load(newRoot,r,kind);
  for(const k of ['rev','tree','bundle'])check(a.r[k]!==b.r[k]);
  eq(a.r.payload,b.r.payload);eq(Object.keys(a.r.shots),Object.keys(b.r.shots));
  return [a,b];
}
const approx=(a,b,tol)=>check(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,
  'out of tolerance: '+a+' / '+b+' ('+tol+')');
const apart=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
function pixels({r,dir},id,step,w,h){
  const {name,width,height,digest,step:t}=r.shots[id];
  eq([name,width,height,t],[id+'.png',w,h,step]);
  const path=join(dir,name),png=read(path);
  eq([png.toString('hex',0,8),png.readUInt32BE(16),png.readUInt32BE(20),hash(png)],
    ['89504e470d0a1a0a',w,h,digest]);
  const data=run('magick',[path,'-depth','8','rgb:-'],{maxBuffer:w*h*4});
  eq(data.length,w*h*3);return data;
}
const row=(r,id)=>{const out=r.rows.filter(x=>x.id===id);eq(out.length,1,id);return out[0];};

// The nominal action and the pressed inputs must agree. The two stands are
// staged, not paced walks. Find deadlines from presses, never from a HUD line.
const basic=['before','press','refusal','lift',...Array.from({length:11},(_,i)=>'rise-'+(i+1)*4),
  'held','nod','return','lower','down','again','up','away','lower-away','clear-away','last','expiry',
  'late','back','spent-facing','lower-spent','clear-facing','late-again','spent-away','lower-empty','empty','look-back'];
const extra=['new-press','release','both','mixed-up','mixed-held','replace-press','replace-release','other-away','other-lower','other-clear'];
const switches=new Set(['lift','lower','again','lower-away','late','lower-spent','late-again','lower-empty','mixed-up','other-lower']);
const away=new Set(['away','lower-away','clear-away','last','expiry','late','spent-away','lower-empty','empty','other-away','other-lower','other-clear']);
const photos=['h21-refusal','h21-held','h21-nod','h21-lower','h21-down','h21-away','h21-lower-away','h21-last','h21-expiry',
  'h1-held','h1-lower','h1-away','h1-spent-facing','h1-lower-spent','h1-lower-empty','h1-both'];
function trace(r,fixed){
  eq(r.test,'shut spots');eq(r.tune,null);eq(r.size,[1280,640]);eq(r.iwer,json(oldRoot,'node_modules/iwer/package.json').version);
  eq([r.start.night,r.start.seed],[1,1]);eq(r.head,json(oldRoot,'config/measure.json').probe.eye);
  eq(Object.keys(r.shots),photos);
  eq(r.rows.map(x=>x.id),[...basic.map(id=>'h21-'+id),...[...basic,...extra].map(id=>'h1-'+id)]);
  let previous=null,on=false,until=-1,timed='',up=0,upWith=0,upTimed=0,lowered=0;
  for(const h of ['h21','h1']){
    const id=h.toUpperCase(),at=n=>row(r,h+'-'+n),press=at('press').step;
    check(r.start.shut.includes(id));eq(at('before').step,press-1);
    const milestones={refusal:1,lift:2,held:47,nod:50,return:53,lower:54,down:74,again:75,
      up:115,away:125,'lower-away':126,'clear-away':146,last:149,expiry:150,late:151,
      back:154,'spent-facing':195,'lower-spent':196,'clear-facing':216,'late-again':217,
      'spent-away':261,'lower-empty':262,empty:282,'look-back':285};
    for(const [k,v] of Object.entries(milestones))eq(at(k).step,press+v,k);
    eq([at('last').until-at('last').step,at('expiry').until-at('expiry').step],[1,0]);
    if(h==='h21')eq(press,37);
    for(const name of [...basic,...(h==='h1'?extra:[])]){
      const x=at(name),code=extra.indexOf(name)>=2?'H21':id;
      if(previous!==null){
        const gap=x.step-previous;
        if(name==='before'||name==='both')check(gap>=x.n+3&&gap<=x.n+6);
        else eq(gap,x.n,name);
      }
      previous=x.step;
      const off=away.has(name),use=['press','new-press','replace-press'].includes(name);
      const trigger=use&&code==='H21',squeeze=use&&code==='H1';
      const hint=off?'':line(code),index=nav.hides.findIndex(p=>p.code===code);
      eq([x.night,x.seed,x.phase,x.holding,x.hidden,x.torch],[1,1,'free',-1,-1,true],x.id);
      eq(x.focus,off?null:['hide',index,code,false],x.id);
      eq(x.rawPrompt,hint,x.id);
      eq([x.key,x.buttons,x.trigger,x.grip,x.use],[switches.has(name),[trigger,squeeze],trigger,squeeze,use],x.id);
      if(x.key)on=!on;
      eq([x.table,x.switched],[on,on],x.id);
      if(use){
        timed=line(code)+'.';until=x.step+150;
        if(squeeze){
          eq(x.edge,'H1');check(x.handle?.length===3);approx(apart(x.gripAt,x.handle),0,.001);
        }else{
          eq(x.edge,null);eq(x.handle,null);
          const obj=map.hides.find(o=>o.code===code);
          approx(apart(x.hand,[obj.ex+.51*(obj.x-obj.ex),1.05,obj.ey+.51*(obj.y-obj.ey)]),0,.001);
        }
      }
      eq([x.text,x.until,x.about],[timed,until,fixed?(timed?'shut spot':''):null],x.id);
      const live=x.step<until,distinct=timed!==hint+'.',suppressed=fixed&&on;
      const prompt=suppressed?'':hint,said=!suppressed&&live&&distinct?timed:'';
      const lines=[said,prompt].filter(Boolean);
      eq([x.prompt,x.said,x.lines],[prompt,said,lines],x.id);
      eq(x.printed.join(' '),lines.join(' '),x.id+' actual paint');
      eq([!!x.panel,!!x.board],[!!lines.length,!!lines.length],x.id);
      if(x.board)eq(x.board.map(b=>b.whole),[true,true],x.id);
      eq([!!x.faces,!!x.eyes,!!x.tiles],[x.drawn,x.drawn,x.drawn],x.id);
      eq(x.views.map(v=>v.eye),['left','right']);
      if(on){
        up++;if(lines.length)upWith++;if(said)upTimed++;
        check(x.drawn&&x.onHand);eq([x.words.camera,x.words.cameras,x.words.name,x.words.sheet,x.words.noPicture],
          [1,map.cams.length,map.cams[0].name,'Nothing broken yet.',null]);
        eq(x.tiles.map(v=>[v.cam,v.number,v.name,v.shown]),map.cams.map((c,i)=>[i,i+1,c.name,i===0]));
      }else{
        eq(x.words,null);
        if(x.key){check(x.drawn);lowered++;}else check(!x.drawn);
      }
    }
    for(const k of ['rise-40','rise-44'])approx(apart(at(k).at,at('held').at),0,1e-5);
    approx(at('nod').pitch,-27,.01);
    const turn=(at('away').yaw-at('held').yaw)*Math.PI/180;
    approx(Math.atan2(Math.sin(turn),Math.cos(turn))*180/Math.PI,120,.01);
    eq(at('lower').lines,[line(id)]);eq(at('lower-away').lines,[line(id)+'.']);
    eq(at('last').lines,[line(id)+'.']);eq(at('expiry').lines,[]);
    eq(at('lower-spent').lines,[line(id)]);eq(at('lower-empty').lines,[]);
    eq(at('look-back').lines,[line(id)]);
  }
  eq(row(r,'h1-both').lines,[line('H1')+'.',line('H21')]);
  eq(row(r,'h1-other-lower').lines,[line('H21')+'.']);
  check(!on&&lowered===9);check(fixed?upWith===0:upWith>0&&upTimed>0);
  return {readings:r.rows.length,up,upWith,upTimed,lowered};
}

// Express each local corner in pixels in ONE eye, from the observed XR pose.
// Do not substitute an enclosing rectangle for a tilted face when counting ink.
const edge=640;
function corners(view,mesh){
  const {proj,at}=view,{world,size:[w,h]}=mesh;
  for(const t of [proj,at,world])check(t.length===16&&t.every(Number.isFinite));
  const matrix=t=>new Matrix4().fromArray(t);
  const clip=matrix(proj).multiply(matrix(at).invert()).multiply(matrix(world));
  return [[-1,1],[1,1],[1,-1],[-1,-1]].map(([sx,sy])=>{
    const p=new Vector4(w*sx/2,h*sy/2,0,1).applyMatrix4(clip);
    check(p.w>0&&Math.abs(p.z/p.w)<1);
    return [(1+p.x/p.w)*edge/2,(1-p.y/p.w)*edge/2];
  });
}
const inside=(poly,x,y,fringe=0)=>poly.every(([u,v],i)=>{
  const [s,t]=poly[(i+1)%4];
  return (s-u)*(y-v)-(t-v)*(x-u)>=-fringe*Math.hypot(s-u,t-v);
});
function geometry(x,i){
  const v=x.views[i],p={};
  if(x.panel){
    const points=p.panel=corners(v,x.panel),given=x.board[i];check(given.ahead);
    for(const [a,name] of ['across','down'].entries()){
      const coord=points.map(q=>q[a]/edge);
      approx(Math.min(...coord),given[name][0],.000501);approx(Math.max(...coord),given[name][1],.000501);
    }
  }
  if(x.faces){
    eq(Object.keys(x.faces).sort(),['picture','slab','strip','tiles']);
    const [width,height,depth]=x.faces.tiles.size;
    eq([height,depth],[feed.tiles.tall,0]);
    for(const t of x.tiles){approx(t.size[0]*map.cams.length,width,1e-12);eq(t.size[1],height);}
    for(const [name,model] of Object.entries(x.faces))p[name]=corners(v,model);
    const worst=Math.max(...p.slab.flat().map(v=>Math.abs(v*2/edge-1)));
    check(x.eyes[i].front);approx(worst,x.eyes[i].worst,1e-5);
    if(/-(held|nod|spent-facing)$/.test(x.id))check(worst<1);
  }
  return p;
}

// Count changed *pixels*, not channel samples or letters. The slab uses its
// middle plane, as does the game. The camera tiles use their own exact plane.
function eye(before,after,i,poly,changed,label){
  let delta=0,outside=0,slab=0,tiles=0,strip=0,feed=0,nonzero=0,stereo=0;
  for(let y=0;y<edge;y++)for(let x=0,k=(2*y+i)*edge*3;x<edge;x++,k+=3){
    const mate=k+(i?-1:1)*edge*3;
    if(after[k]||after[k+1]||after[k+2])nonzero++;
    if(after[k]!==after[mate]||after[k+1]!==after[mate+1]||after[k+2]!==after[mate+2])stereo++;
    if(before[k]===after[k]&&before[k+1]===after[k+1]&&before[k+2]===after[k+2])continue;
    delta++;
    if(!poly.panel||!inside(poly.panel,x+.5,y+.5,.01))outside++;
    if(poly.slab&&inside(poly.slab,x+.5,y+.5))slab++;
    if(poly.tiles&&inside(poly.tiles,x+.5,y+.5))tiles++;
    if(poly.picture&&inside(poly.picture,x+.5,y+.5))feed++;
    if(poly.strip&&inside(poly.strip,x+.5,y+.5))strip++;
  }
  const result={delta,outside,slab,tiles,strip,feed};
  check(nonzero&&stereo,label+' blank or repeated eye');
  check(changed?delta>0:delta===0,label+' unexpected RGB '+JSON.stringify(result));
  eq(outside,0,label+' changed beyond the prompt '+JSON.stringify(result));
  if(/^h21-(held|nod)$/.test(label))check(tiles>0,label+' missed old contact '+JSON.stringify(result));
  return result;
}
// The guard's board is also a mesh in the museum. With the original text
// present the Lobby camera can see it too. Never accept a rectangle of
// unexplained differences there. Require the *whole* original picture with
// only that camera draw changed, then make two strict comparisons.
const nestedIDs=['h21-held','h21-nod','h21-lower'];
function feedTrial(base,ctrl){
  const r=ctrl.r;
  for(const k of ['start','stands','bundle','payload','size','head','iwer','rev','tree','tune'])eq(r[k],base[k],k);
  eq(r.test,'feed');eq(Object.keys(r.shots),['h21-refusal',...nestedIDs]);
  eq(r.rows,base.rows.slice(0,base.rows.findIndex(x=>x.id==='h21-lower')+1));
  eq(r.shots['h21-refusal'],base.shots['h21-refusal']);
  check(r.masked.length>1);
  let last=0;
  for(const x of r.masked){
    check(x.step>last);last=x.step;
    const t=r.rows.find(a=>a.step===x.step);
    check(t?.table&&t.words.camera===1);
    eq([x.visible,x.restored,x.size],[true,true,[feed.width,feed.height]]);
    for(const k of ['proj','at','world'])eq(x[k],r.masked[0][k],k+' in camera pass');
  }
}
function withinFeed(x,i,frame){
  // Board in the security lens -> fractional texture coordinates -> actual
  // picture plane on the tilted tablet -> that eye. Preserve perspective.
  const uv=corners(frame,{size:x.panel.size,world:frame.world});
  const {world,size:[w,h]}=x.faces.picture,v=x.views[i];
  const m=a=>new Matrix4().fromArray(a);
  const clip=m(v.proj).multiply(m(v.at).invert()).multiply(m(world));
  return uv.map(([u,t])=>{
    const p=new Vector4((u/edge-.5)*w,(.5-t/edge)*h,0,1).applyMatrix4(clip);
    check(p.w>0);
    return [(1+p.x/p.w)*edge/2,(1-p.y/p.w)*edge/2];
  });
}
function filmed(pre,isolated,post,i,poly,x,mask){
  const projected=withinFeed(x,i,mask),changed=[];
  const match=(a,b,k)=>a[k]===b[k]&&a[k+1]===b[k+1]&&a[k+2]===b[k+2];
  for(let y=0;y<edge;y++)for(let u=0,k=(2*y+i)*edge*3;u<edge;u++,k+=3){
    if(match(pre,isolated,k))continue;
    check(match(isolated,post,k),x.id+' camera change not reproduced exactly');
    check(inside(poly.picture,u+.5,y+.5)&&!inside(poly.panel,u+.5,y+.5),x.id+' camera did not isolate feed');
    changed.push([u+.5,y+.5]);
  }
  check(changed.length,x.id+' missing nested change');
  const inBoard=changed.filter(([u,t])=>inside(projected,u,t)).length;
  check(inBoard>0,x.id+' no changed pixels on the filmed board');
  const axes=[0,1].map(j=>changed.map(p=>p[j]-.5));
  return {changed:changed.length,inBoard,step:mask.step,extent:axes.map(ns=>[Math.min(...ns),Math.max(...ns)])};
}
function compare(a,b,camera){
  const left=a.r,right=b.r;
  for(const field of ['size','stands','head','start','iwer'])eq(left[field],right[field]);
  feedTrial(left,camera);
  const omit=({about,prompt,said,lines,printed,panel,board,...rest})=>rest;
  const old=trace(left,false),now=trace(right,true);
  const changes=[],same=[],nested=[];
  for(const x of left.rows){
    const y=row(right,x.id);
    eq(omit(x),omit(y),x.id+' changed the game, pose, eyes, inputs, timer or tablet');
    if(!x.table){
      eq([x.prompt,x.said,x.lines,x.printed],[y.prompt,y.said,y.lines,y.printed],x.id+' down');
    }
    if(!left.shots[x.id])continue;
    const pre=pixels(a,x.id,x.step,...left.size),post=pixels(b,y.id,y.step,...right.size);
    const changed=x.table&&!!x.panel,secondary=nestedIDs.includes(x.id);
    const isolated=secondary?pixels(camera,x.id,x.step,...left.size):pre;
    const mask=camera.r.masked.filter(k=>k.step<=x.step).at(-1);
    const eyes=x.views.map(({eye:side},i)=>{
      const poly=geometry(x,i);geometry(y,i);
      const direct=eye(isolated,post,i,poly,changed,x.id);
      if(secondary)nested.push({id:x.id,side,...filmed(pre,isolated,post,i,poly,x,mask)});
      return {side,...direct};
    });
    if(changed)changes.push({id:x.id,eyes});else if(!secondary)same.push(x.id);
  }
  eq(changes.map(v=>v.id),['h21-held','h21-nod','h21-away','h1-held','h1-away','h1-spent-facing']);
  eq(nested.length,6);eq(same.length,9);
  return {old,now,changes,nested,same};
}
function keyboard(r){
  eq(r.mode,'samples');eq(r.resizes,[]);
  eq(r.rows.map(x=>x.step-r.base),[1,3,4,10,11,14,44,83,84,104,105,153,154]);
  eq(r.keys.map(e=>e.slice(0,4)),['Enter','KeyE','Tab','Tab','Tab'].flatMap(k=>
    ['keydown','keyup'].map(what=>[k,what,true,false])));
  eq(r.keys.slice(2).map(e=>e[4]-r.base),[3,4,10,10,83,83,104,104]);
  const clear=[];
  for(const x of r.rows){
    const t=x.step-r.base,up=(t>=11&&t<84)||t>=105;
    eq(x.on,up);eq(x.drawn,up||t===84);eq(x.focus,'H21');
    eq([x.text,x.until],t<4?['',-1]:[line('H21')+'.',r.base+154]);
    eq([x.prompt,x.said],[up?'':line('H21'),up&&t<154?line('H21')+'.':'']);
    if(!x.said){eq(x.box,null);continue;}
    for(const rect of Object.values(x.faces))check(x.box[3]<rect[1],'tablet contact at '+t);
    clear.push(x.faces.slab[1]-x.box[3]);
  }
  const v=r.rows.find(x=>x.step===r.base+44);
  eq(v.words.jobs.map(j=>j.code),['J4','J7','J6']);
  return {readings:r.rows.length,together:clear.length,minimumGapPx:Math.min(...clear)};
}
function flat(a,b){
  const x=a.r,y=b.r,summary=keyboard(x);eq(summary,keyboard(y));
  for(const k of ['rail','stall','settings','sounds'])eq(x[k],y[k],k);
  const normal=r=>r.rows.map(({step,until,...v})=>({step:step-r.base,until:until<0?until:until-r.base,...v}));
  eq(normal(x),normal(y));
  const keys=f=>pixels(f,'raised',f.r.base+44,1280,720);
  check(keys(a).equals(keys(b)),'flat control RGB changed');return summary;
}

function valve(file,main){
  const {r}=file;
  eq([r.test,r.rev,r.start,r.payload,r.size,r.iwer],['valve',main.rev,main.start,main.payload,main.size,main.iwer]);
  eq(r.tune,{night:12,wakes:[1000000,1000000,1000000],first:2,tail:0,jitter:0});
  const j=map.jobs.find(x=>x.code==='J4'),at=id=>row(r,id);
  eq(r.valveStand,[j.x,j.y,0,0]);
  const press=at('press'),end=press.step+150;
  eq([press.trigger,press.use,press.until,press.focus[2]],[true,true,end,'H21']);
  const reason=line('H21')+'.';
  const repaired=['valve','grasp','turn','lower','both','last','expired'].map(at);
  for(const x of repaired){
    eq([x.night,x.seed,x.edge,x.focus[0],x.focus[2],x.job.code,x.job.fixedAt,x.job.secs],
      [1,1,null,'job','J4','J4',-1,j.secs],x.id);
    eq([x.text,x.until,x.about],[reason,end,'shut spot']);
    const up=['valve','grasp','turn'].includes(x.id);
    eq(x.table,up);
    const remaining=j.secs-x.job.worked,said=!up&&x.step<end?reason:'';
    const instruction=j.fix+' ('+remaining.toFixed(1)+' s)';
    eq([x.prompt,x.said,x.lines,x.printed.join(' ')],
      [instruction,said,[said,instruction].filter(Boolean),[said,instruction].filter(Boolean).join(' ')],x.id);
    eq(x.board.map(v=>v.whole),[true,true]);
    for(let i=0;i<2;i++)geometry(x,i);
  }
  for(const x of ['grasp','turn','lower','both'].map(at))check(x.wheel.left.held&&x.wheel.right.held,x.id+' both grips');
  check(at('turn').job.worked>at('valve').job.worked&&at('both').job.worked>at('turn').job.worked);
  eq([at('last').step,at('expired').step],[end-1,end]);
  eq(Object.keys(r.shots),['turn','lower','both']);
  for(const id of Object.keys(r.shots)){
    const x=at(id),p=pixels(file,id,x.step,...r.size);
    // Reuse the same two nonempty, distinct-eye checks as the paired run.
    for(let i=0;i<2;i++)eye(p,p,i,geometry(x,i),false,'valve '+id);
  }
  const fresh=at('late-press'),dawn=at('near-dawn'),nightEnd=r.hz*r.tune.night;
  eq([fresh.use,fresh.trigger,dawn.table,dawn.text,dawn.about,dawn.until],[true,true,true,reason,'shut spot',fresh.step+150]);
  check(dawn.step<nightEnd&&nightEnd<dawn.until);
  check(r.phases.some(x=>x[0]==='dawn'));eq(r.phases.at(-1).slice(0,2),['title','title']);
  for(const x of ['restart','again','new-tablet','lower-again','new-down'].map(at)){
    eq([x.night,x.seed,x.text,x.until,x.about,x.said],[2,2,'',-1,'','']);
    check(!x.printed.join(' ').includes(line('H21')));
  }
  eq([at('restart').table,at('new-tablet').table,at('new-down').drawn],[false,true,false]);
  return {progress:repaired.map(x=>[x.id,x.step,x.job.worked,x.lines]),warningEnd:end,
    nextWarningEnd:dawn.until,nightEnd,restart:[at('restart').night,at('restart').step,at('restart').until]};
}

const stereo=pair('xr',oldTag,newTag),keys=pair('jobs',keysOld,keysNew);
const camera=load(oldRoot,feedTag,'xr');
const result=compare(...stereo,camera),control=flat(...keys);
const failures=[];
function reject(label,fn){check.throws(fn,check.AssertionError,label);failures.push(label);}
for(const [id,patch] of [
  ['h21-lift',{prompt:line('H21')}],['h1-away',{said:line('H1')+'.'}],
  ['h21-last',{until:188}],['h21-expiry',{lines:[line('H21')+'.']}],
  ['h1-lower-spent',{printed:[]}],['h1-lower-empty',{prompt:line('H1')}],
  ['h1-both',{lines:[line('H21')]}],['h1-press',{use:false}],['h21-nod',{pitch:0}],
]){
  const v=structuredClone(stereo[1].r);Object.assign(row(v,id),patch);
  reject(id,()=>trace(v,true));
}
{
  const v=structuredClone(keys[1].r),x=v.rows.find(x=>x.step-v.base===44);
  x.box[3]=x.faces.slab[1];reject('flat edge',()=>keyboard(v));
  const {r}=stereo[0],t=row(r,'h21-held'),poly=geometry(t,1);
  const pre=pixels(stereo[0],t.id,t.step,...r.size),post=pixels(stereo[1],t.id,t.step,...r.size);
  const clean=pixels(camera,t.id,t.step,...r.size),mask=camera.r.masked.filter(k=>k.step<=t.step).at(-1);
  reject('no right eye change',()=>eye(pre,pre,1,poly,true,t.id));
  reject('ignore secondary image',()=>eye(pre,post,1,poly,true,t.id));
  reject('mask without effect',()=>filmed(pre,pre,post,1,poly,t,mask));
  const bogus=Buffer.from(clean);bogus[edge*3]^=1;
  reject('unrelated camera change',()=>filmed(pre,bogus,post,1,poly,t,mask));
  post[edge*3]^=1;reject('one pixel outside board',()=>eye(clean,post,1,poly,true,t.id));
  const wrong=structuredClone(t);wrong.views.reverse();
  reject('left lens substituted',()=>geometry(wrong,1));
}
const repair=jobTag?valve(load(newRoot,jobTag,'xr'),stereo[1].r):null;
console.log(JSON.stringify({result,control,repair,failures}));
console.log('SHUT SPOT READBACK PASS');
