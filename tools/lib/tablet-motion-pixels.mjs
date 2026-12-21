// R506. Read the stored stereo frames without a browser. Count actual
// changed RGB samples, then assign their pixel centres to the planes that
// were submitted to that eye. A hit in a row is NOT a hit on a letter.
import assert from 'node:assert/strict';
import {Matrix3,Matrix4,PerspectiveCamera,Vector4} from 'three';
import {map,rules,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,feed=rules.stage.feed;
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-7,a+' vs '+b);
const matrix=a=>{
  assert(a.length===16&&a.every(Number.isFinite));
  const m=new Matrix4().fromArray(a);assert(Math.abs(m.determinant())>1e-10);return m;
};
const width=.24,height=width*feed.height/feed.width,{tall,gap}=feed.tiles;
const face={
  picture:[width,height,0,.009,0],
  tiles:[width,tall,0,.009+height/2+gap+tall/2,0],
  strip:[width,width/8,0,.009-height/2-width/16-.002,0],
  slab:[width+.02,height+.05+tall+2*gap-.016,0,(tall+2*gap-.016)/2,-.005]
};
const bits=Array.from({length:9},(_,i)=>String(i+1));
// A request comes from a body tick but is serviced on a display. In
// particular the first held draw may cross the three-display limiter
// without a single new tick. Rebuild both counters, even on unsaved
// packets. Do not deduce which exposure was used from the body stamp.
export function exposures(v){
  const shots=new Map(v.shots.map(s=>[s.index,s])),actual=[],byFrame=new Map();
  let due=false,up=false,since=0,last=-Infinity;
  for(const r of v.log){
    if(r.phase==='title'||!r.game.steps)continue;
    const n=r.n??r.controls.n,s=shots.get(r.i);
    assert(Number.isSafeInteger(n)&&n>0);
    for(let i=0;i<n;i++){
      if(!r.game.tablet){up=due=false;continue;}
      eq(r.game.cam,0);
      if(!up||++since>=feed.every){since=0;due=true;}
      up=true;
    }
    for(let j=0;j<(s?.frames.length??1);j++){
      const frame=r.count+j;
      if(due&&frame-last>=feed.pictures){
        last=frame;due=false;actual.push(r.game.steps);
      }
      if(s){assert(!byFrame.has(frame));byFrame.set(frame,actual.length-1);}
    }
  }
  eq(actual,v.cams.map(c=>c.step),'Camera 1 shutter schedule');
  return byFrame;
}
export function feeds(v,boardPasses=null){
  // A draw call inside a camera pass is not proof that the board changed
  // its pixels. Keep it separate from the later draw into the two eyes.
  const c=map.cams[0],t=c.dir*Math.PI/180,a=Math.cos(t),b=Math.sin(t);
  eq([c.code,map.cams.length,c.name],['C1',9,'Lobby']);
  const lens=new PerspectiveCamera(360/Math.PI*Math.atan(Math.tan(map.cam_fov*Math.PI/360)*
    feed.height/feed.width),feed.width/feed.height,.1,80);
  lens.position.set(c.x+.2*a,c.h-.1,c.y+.2*b);
  lens.lookAt(c.x+7*a,map.cam_target,c.y+7*b);lens.updateMatrixWorld();
  let step=-1;
  for(const q of v.cams){
    assert(q.step>step);step=q.step;
    eq([q.feed,q.size],[true,[feed.width,feed.height]],'wrong camera '+step);
    if(q.calls.length){
      eq(q.calls,[['board',-1]],'tablet in its own feed '+step);
      assert(q.prompt.length&&boardPasses,'unreported camera pass '+step);
      boardPasses.push({step,text:q.prompt.join(' '),hash:q.hash});
    }
    for(const [key,m] of [['view',lens.matrixWorld],['proj',lens.projectionMatrix]]){
      matrix(q[key]);m.elements.forEach((x,i)=>near(x,q[key][i]));
    }
    assert(q.lit>0&&q.lit<=feed.width*feed.height&&/^[0-9a-f]{64}$/.test(q.hash));
  }
  exposures(v);
  return v.cams.map(q=>q.step);
}

// The mapping from a z=0 face to its actual camera is a homography. Its
// inverse places one sample on the face without interpolating across the
// diagonal of a rectangular crop. This also handles partial views.
export function plane(eye,m,n){
  const [w,h]=m.size;
  assert(w>0&&h>0);
  const T=matrix(eye.proj).multiply(matrix(eye.view).invert()).multiply(matrix(m.world));
  const a=T.elements,I=new Matrix3().set(a[0],a[4],a[12],a[1],a[5],a[13],a[3],a[7],a[15]);
  assert(Math.abs(I.determinant())>1e-12);
  const u=I.invert().elements;
  const uv=(x,y)=>{
    const X=2*(x+.5)/n-1,Y=1-2*(y+.5)/n;
    const d=X*u[2]+Y*u[5]+u[8];if(d<=0)return null;
    const s=(X*u[0]+Y*u[3]+u[6])/d,t=(X*u[1]+Y*u[4]+u[7])/d;
    if(Math.abs((a[2]*s+a[6]*t+a[14])*d)>1)return null;
    return [.5+s/w,.5-t/h];
  };
  const corners=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
    const p=new Vector4(x*w/2,y*h/2,0,1).applyMatrix4(T);
    assert(p.w>1e-6,'behind eye');const X=p.x/p.w,Y=p.y/p.w;
    const i=(1+X)*n/2,j=(1-Y)*n/2,[s,t]=uv(i-.5,j-.5);
    near(s,(x+1)/2);near(t,(1-y)/2);return [i,j];
  });
  const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
  const box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  const worst=Math.max(...corners.flat().map(v=>Math.abs(v*2/n-1)));
  const inside=(x,y)=>{
    if(x+.5<box[0]||x+.5>box[2]||y+.5<box[1]||y+.5>box[3])return null;
    const v=uv(x,y);
    return v&&v.every(t=>t>=0&&t<1)?v:null;
  };
  return {inside,worst,box,corners};
}
function geometry(d,r,e,n){
  const lens=d.eyes[e];eq(lens.vp,[n*e,0,n,n]);
  const called=key=>d.calls.filter(([k,j])=>k===key&&j===e).length;
  eq(called('board'),Number(!!d.board));
  if(d.board){
    const p=plane(lens,d.board,n),[l,t,b,z]=p.box,round=x=>Math.round(x/n*1000)/1000;
    eq(r.inside[e],{ahead:true,across:[round(l),round(b)],down:[round(t),round(z)],whole:p.worst<=1});
    for(const [j,k] of ['x','y','z'].entries())near(d.board.world[12+j],r.board[k]);
  }
  const shapes={};
  if(d.drawn){
    const parent=matrix(d.faces.picture.world).multiply(new Matrix4().makeTranslation(0,-.009,0));
    for(const [key,[w,h,x,y,z]] of Object.entries(face)){
      const m=d.faces[key];
      near(m.size[0],w);near(m.size[1],h);
      parent.clone().multiply(new Matrix4().makeTranslation(x,y,z)).elements.forEach((v,j)=>near(v,m.world[j]));
      const p=plane(lens,m,n);
      assert(called(key)<=1);if(called(key))shapes[key]=p;
      if(p.worst<=1)eq(called(key),1,'undrawn '+key);
      if(key==='slab'){
        eq(r.eyes[e].front,true);near(r.eyes[e].worst,p.worst);
      }
    }
  }else eq(d.calls.filter(([key])=>key!=='board'),[]);
  return shapes;
}
function tally(original,other,e,n,shapes){
  let changed=0,picture=0,strip=0,tiles=0,rim=0,outside=0;
  const buttons=Array(9).fill(0),rows=Array(4).fill(0),diff=[];
  for(let y=0;y<n;y++)for(let x=0,i=3*(2*y+e)*n;x<n;x++,i+=3){
    if(original[i]===other[i]&&original[i+1]===other[i+1]&&original[i+2]===other[i+2])continue;
    changed++;diff.push(y*n+x);
    const row=shapes.strip?.inside(x,y),tile=shapes.tiles?.inside(x,y),pic=shapes.picture?.inside(x,y);
    assert(+!!row + +!!tile + +!!pic<=1);
    if(row){strip++;rows[Math.floor(4*row[1])]++;}
    else if(tile){tiles++;buttons[Math.floor(9*tile[0])]++;}
    else if(pic)picture++;
    else if(shapes.slab?.inside(x,y))rim++;
    else outside++;
  }
  eq(changed,picture+strip+tiles+rim+outside);
  const box=diff.reduce(([l,t,r,b],k)=>{
    const x=k%n,y=Math.floor(k/n);
    return [Math.min(l,x),Math.min(t,y),Math.max(r,x+1),Math.max(b,y+1)];
  },[n,n,0,0]);
  return {changed,picture,strip,tiles,rim,outside,rows,buttons,diff,box:changed?box:null};
}
// Inspect the unfilled rows of the real strip. This tests space for a
// direct transplant of *this bitmap* in one line, not legibility, or
// whether a reflow with more than one line would work. Empty space is
// useful only if both eyes can see it. Count sample centres, not area.
export function emptyRows(d,e,n){
  if(!d.drawn||d.strip.length>=4||!d.calls.some(([k,j])=>k==='strip'&&j===e))return null;
  const {inside,box:[l,t,r,b],worst}=plane(d.eyes[e],d.faces.strip,n);
  let x0=n,x1=-1,y0=n,y1=-1,count=0,maxRun=0;
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(b));y++){
    let run=0;
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
      const v=inside(x,y);
      if(!v||v[1]<d.strip.length/4){run=0;continue;}
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
      count++;maxRun=Math.max(maxRun,++run);
    }
  }
  return {count,maxRun,whole:worst<=1,rows:4-d.strip.length,
    width:count?x1-x0+1:0,height:count?y1-y0+1:0};
}
function glyphs(p,lines){
  const {parts,size:[w,h],gap,split}=p;
  const text=key=>parts.filter(v=>v.key===key).map(v=>v.text).join(' ');
  eq(text('notice'),lines.slice(0,-1).join(' '));
  eq(text('action')+' '+text('seconds'),lines.at(-1));
  assert(text('action').length>0&&/^\(\d+\.\d s\)$/.test(text('seconds')));
  eq(parts.at(-1).key,'seconds');
  assert(!split?gap===null:gap[0]<=split&&split<=gap[1]);
  for(const [j,{key,box:[l,t,r,b],n}] of parts.entries()){
    assert(['notice','action','seconds'].includes(key));
    assert(0<l&&l<r&&r<w&&0<t&&t<b&&b<h&&n>0&&n<=(r-l)*(b-t));
    if(j){const [,y,x,z]=parts[j-1].box;
      assert(z<=t||(y===t&&x<=split&&l>=split&&key==='seconds'));}
  }
}
export function shot(v,pixels,i,r=v.log[v.shots[i].index],shutter=exposures(v)){
  const s=v.shots[i],k=s.step,frames=s.frames,[live,held,action,time,restored]=frames;
  const repair=/\(\d+\.\d s\)$/.test(r.prompt??''),n=v.eye,sets=pixels[i];
  const notice=v.mode==='rail'&&!!r.prompt;
  eq([s.index,k,live.frame,sets.length],[r.i,r.game.steps,r.count,frames.length]);
  eq(frames.map(f=>f.draw.mode),['moving','held',...(repair?['action','seconds','restored']:
    notice?['notice','restored']:[])]);
  const d=live.draw,ref=held.draw;
  eq([d.step,d.drawn,d.feed,d.eyes.length,!!d.board],[k,r.tablet,false,2,!!r.prompt]);
  eq(d.prompt.join(' '),r.lines.join(' '),'actual board ink '+k);
  eq([!!d.faces,d.tiles],[d.drawn,d.drawn?bits:[]]);
  if(d.drawn){
    const last=v.log.slice(0,s.index+1).reverse().find(q=>q.words);
    assert(last?.words);eq(d.strip,last.words.lines,'wrong painted list at '+k);
    eq([last.words.camera,last.words.noPicture],[1,null]);
  }else eq(d.strip,[]);
  for(const [key,j] of d.calls)assert(['board',...Object.keys(face)].includes(key)&&[0,1].includes(j));
  for(const [j,f] of frames.entries()){
    const {mode,paint,camera,...same}=f.draw;
    eq(f.frame,live.frame+j);eq(sha(sets[j]),f.image.rgb);
    eq({...same,mode:'moving',camera:d.camera},d,'changed scene '+k+' '+mode);
    eq(camera,shutter.get(f.frame),'feed slipped '+k+' '+mode);
    if(j>1)eq(camera,ref.camera,'exposure changed during subtraction '+k+' '+mode);
    eq(!!paint,['action','seconds','notice'].includes(mode));
  }
  if(repair){
    eq(action.draw.paint,time.draw.paint);glyphs(action.draw.paint,r.lines);
    eq(held.gl,restored.gl);assert(sets[1].equals(sets[4]),'restoration '+k);
  }else if(notice){
    const {parts,size:[w,h]}=action.draw.paint;
    eq(parts.length,1);
    const [{key,text,n:dots,box:[l,t,x,y]}]=parts;
    eq([key,text],['notice',r.lines.join(' ')]);
    assert(0<l&&l<x&&x<w&&0<t&&t<y&&y<h&&dots>0&&dots<=(x-l)*(y-t));
    eq(held.gl,time.gl);assert(sets[1].equals(sets[3]),'warning restoration '+k);
  }
  const eyes=d.eyes.map((_,e)=>{
    const shapes=geometry(d,r,e,n);
    const out={whole:r.eyes?.[e]?.worst<1,submitted:Object.keys(shapes)};
    if(notice){
      const {diff,...notice}=tally(sets[1],sets[2],e,n,shapes);
      assert(diff.length,'no warning in eye '+e+' at '+k);
      return {...out,notice};
    }
    if(!repair)return out;
    const a=tally(sets[1],sets[2],e,n,shapes),b=tally(sets[1],sets[3],e,n,shapes);
    const board=plane(d.eyes[e],d.board,n);
    for(const k of [...a.diff,...b.diff])assert(board.inside(k%n,Math.floor(k/n)),'change outside board '+s.step);
    out.empty=emptyRows(d,e,n);
    if(a.changed&&b.changed){
      out.span=[Math.max(a.box[2],b.box[2])-Math.min(a.box[0],b.box[0]),
        Math.max(a.box[3],b.box[3])-Math.min(a.box[1],b.box[1])];
    }
    const seen=new Set(a.diff);out.shared=b.diff.filter(x=>seen.has(x)).length;
    delete a.diff;delete b.diff;
    return {...out,action:a,seconds:b};
  });
  const moving=sets[0].equals(sets[1]);
  if(moving)eq(live.gl,held.gl);
  return {k,eyes,drawn:d.drawn,up:r.game.tablet,moving,feed:ref.camera,liveFeed:d.camera,repair};
}
