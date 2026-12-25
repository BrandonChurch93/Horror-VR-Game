// R690. Count actual pixel differences, not meshes inside the frustum.
// "pursuer" is the same stopped draw minus the Statue, not a player view.
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {readTablet} from './crossing-check.mjs';
import {sample} from './diorama-eyes.mjs';
import {gl} from './xr-edge-pair.mjs';
import {checkAt,windows} from './awning-route.mjs';
const eq=assert.deepStrictEqual;
const n=640,offset=(x,y,e)=>3*((2*y+e)*n+x);
const delta=(a,b,j)=>Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
export const phone='Broken: Phone (Staff room)';
// A negative depth puts the centre of the model's head behind that
// eye. Use the pose drawn by the renderer, not the simulation node.
function headDepth(s,e){
  const m=s.draw.eyes[e].view,c=s.drawnPose.head;
  const d=[0,1,2].reduce((v,i)=>v-m[i+8]*(c[i+12]-m[i+12]),0);
  assert(Number.isFinite(d));
  return +d.toFixed(5);
}
export function difference(a,b,e){
  eq([a.length,b.length],[n*n*6,n*n*6]);
  assert(e===0||e===1);
  if(a===b)return {pixels:0,peak:0,box:null};
  let pixels=0,peak=0,l=n,t=n,r=-1,d=-1;
  for(let y=0;y<n;y++)for(let x=0,j=offset(0,y,e);x<n;x++,j+=3){
    const m=delta(a,b,j);
    if(!m)continue;
    pixels++;peak=Math.max(peak,m);
    l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);d=Math.max(d,y);
  }
  return {pixels,peak,box:pixels?[l,t,r,d]:null};
}
// Project the second of the four rows using the actual eye and LCD
// matrices. Count the tablet's contribution and any prompt on that
// row separately. None of this establishes human readability.
export function strip({s:{draw:d},b,offscreenStripSubmitted=false,blankOnRelease=false},e,lowering=false){
  const eye=d.eyes[e];
  eq(eye.vp,[e*n,0,n,n]);
  const {inside,box:[l,t,r,h],worst}=plane(eye,d.faces.strip,n);
  // During lowering the tile bar can still be drawn after the entire
  // text strip has passed below the viewport. A submitted quad can
  // already be fully clipped before the renderer culls it. Check the
  // expected draw count separately from the visible samples.
  const gone=lowering&&t>=n;
  if(offscreenStripSubmitted)assert(gone);
  eq(d.calls.filter(([k,j])=>k==='strip'&&j===e).length,gone&&!offscreenStripSubmitted?0:1);
  let samples=0,changed=0,overlap=0,peak=0,lit=0,withoutPrompt=0;
  const lines=new Set();
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(h));y++){
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
      const uv=inside(x,y);if(!uv||Math.floor(4*uv[1])!==1)continue;
      const j=offset(x,y,e);
      lines.add(y);samples++;
      if(delta(b.live,b.noTablet??b.clear,j)){
        changed++;peak=Math.max(peak,b.live[j+1]);
        if(b.live[j+1]>=64&&b.live[j+1]>b.live[j])lit++;
      }
      if(b.bare&&delta(b.live,b.bare,j))overlap++;
      if(blankOnRelease&&delta(b.bare,b.clear,j))withoutPrompt++;
    }
  }
  // A separately requested negative control, not an alternative pass
  // for a raised screen. In the Staff locker the entire projected band
  // can be inside both eyes and yet have no visible LCD pixels.
  if(blankOnRelease){
    assert(lowering&&!gone&&worst<=1&&samples>0&&overlap>0&&b.noTablet);
    eq([changed,peak,lit,withoutPrompt],[0,0,0,0]);
  }else if(gone)eq([samples,changed,peak,lit,overlap],[0,0,0,0,0]);
  else assert(samples>0&&changed>0&&peak>0);
  eq(d.tiles,Array.from({length:9},(_,i)=>String(i+1)));
  const tiles=plane(eye,d.faces.tiles,n),buttons=Array(9).fill(0),blocked=buttons.slice();
  eq(d.calls.filter(([k,j])=>k==='tiles'&&j===e).length,1);
  const [x0,y0,x1,y1]=tiles.box;
  for(let y=Math.max(0,Math.floor(y0));y<Math.min(n,Math.ceil(y1));y++){
    for(let x=Math.max(0,Math.floor(x0));x<Math.min(n,Math.ceil(x1));x++){
      const uv=tiles.inside(x,y);if(!uv)continue;
      const j=offset(x,y,e),which=Math.floor(uv[0]*9);
      if(delta(b.live,b.noTablet??b.clear,j))buttons[which]++;
      if(b.bare&&delta(b.live,b.bare,j))blocked[which]++;
    }
  }
  return {whole:worst<=1,samples,changed,overlap,green:peak,lit,rows:lines.size,
    tilesWhole:tiles.worst<=1,buttons,blocked};
}
// Bind each layer to its actual frame. sample checks both lens centres,
// tracking, projected head runs and every RGB digest before subtracting.
export function stereo(a,p,intervals=windows){
  const q=sample({...p,windows:intervals},a);
  for(const f of a.s.frames)eq(f.gl,[0,1].map(e=>gl(a.b[f.mode],n,e)),f.mode+' '+q.k);
  return q;
}
export function notifications(v){
  const shutters=windows.flatMap(([a,b])=>[a,b-1]),passes=[];
  const lcd=readTablet(v,windows,shutters,k=>k<checkAt?'Broken: Motion sensor (Armour hall)':phone,passes);
  eq(lcd.strips.map(x=>x[3][1]),['Broken: Motion sensor (Armour hall)',phone]);
  return {lcd,passes};
}
export function eyes({v,observations},p){
  const {lcd,passes}=notifications(v);
  const looks=[],alerts=[],flap=[],missing=[],sight=[],late=[],cues=[];
  eq(observations.map(a=>a.s.step),p.marks);
  for(const a of observations){
    const {s,r,b}=a,k=s.step,id=v.mode+' '+k;
    eq([v.eye,s.index,r.views,s.draw.mode,s.frames[0].mode],[n,r.i,2,'moving','live'],id);
    const q=stereo(a,p);
    const counts=target=>[0,1].map(e=>difference(b.live,b[target],e));
    const statue=counts('pursuer');
    eq(statue.map(x=>[x.pixels,x.box]),q.eyes.map(x=>[x.seen.changed,x.seen.box]));
    // Compare the exact same pose four ways. Count gained and lost
    // figure pixels separately: a net difference of zero can hide both.
    if(k===p.flap.at(-1)||k===18211){
      const text=counts('bare');
      const eyes=q.eyes.map(({bare,seen},e)=>{
        const {total,gained,lost,repainted,changed}=bare;
        eq(total,text[e].pixels,id+' prompt pixels '+e);
        assert(total>0&&changed===seen.changed+gained-lost,id+' prompt effect '+e);
        return {total,gained,lost,repainted};
      });
      cues.push({step:k,text:r.prompt,eyes});
    }
    if(k>=18196)late.push({step:k,age:q.a,t:q.t,phase:q.phase,cover:q.cover,mode:q.mode,
      sees:r.actors[0].sees,light:q.light,cut:q.black,eyes:q.eyes.map(({state,seen:x,bare:y},e)=>({
        state,pixels:x.changed,strong:x.strong,head:x.headStrong,projected:x.projected,
        depth:headDepth(s,e),withoutPrompt:y?.strong??null}))});
    if(statue.some(o=>o.pixels))sight.push([k,s.age??0,...statue.map(o=>o.pixels)]);
    else missing.push([k,s.age??0]);
    if(p.flap.includes(k)){
      eq([s.hands,s.edgePose.length,r.cur.code],[2,16,'H12'],id);
      flap.push({step:k,grip:r.cur.d,at:s.edgePose.slice(12,15),
        edge:counts('noFlap'),gloves:counts('noGloves'),words:counts('bare')});
    }
    if(s.draw.drawn){
      eq([r.game.tablet,s.draw.strip.length],[true,2]);
      alerts.push({step:k,text:s.draw.strip,eyes:[0,1].map(e=>strip(a,e))});
    }
    looks.push([k,s.age??0,q.live,q.removed,q.lens,statue]);
  }
  eq(flap.map(a=>a.step),p.flap);
  eq(cues.map(a=>a.step),[p.flap.at(-1),18211]);
  eq(alerts.map(a=>a.step),windows.map(([,b])=>b-1));
  eq(alerts.at(-1).text[1],phone);
  return {lcd,passes,alerts,flap,cues,sight,missing,late,trace:hash(looks)};
}

// Compare the two *moving* frames, not hidden-layer subtractions. At
// release the redrawn edge can differ by less than the controller did.
// A game-state difference does not guarantee a visible difference.
export function fork(result){
  const get=(id,k)=>result[id].observations.find(a=>a.s.step===k);
  return [7725,7726,7741,7816,7876,16275,18211].map(k=>{
    const a=get('run',k),b=get('short',k);
    const phases=[a.r,b.r].map(r=>r.game.phase);
    const changes=[0,1].map(e=>difference(a.b.live,b.b.live,e));
    eq(a.r.t,b.r.t);
    if(k===7725)eq(changes.map(x=>x.pixels),[0,0]);
    if(k<=7726)eq(a.s.draw.eyes,b.s.draw.eyes);
    if(k>=7741)eq(phases,[k===7741?'entering':'hidden','free']);
    if(k===18211){
      eq([a.r.actors[0].sees,b.r.actors[0].sees],[false,true]);
      for(const e of [0,1])assert(headDepth(a.s,e)>0&&headDepth(b.s,e)<0);
    }
    return {k,t:a.r.t,phases,changes};
  });
}
