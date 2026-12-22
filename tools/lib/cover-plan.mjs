// R593. Test placements, never a walk or a substitute for a whole night.
// Availability comes from the simulator, not an override in the page.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {createServer} from 'vite';
import {Scene} from 'three';
import {makeBody} from '../../src/game/body.js';
import {loadWorld} from './world-node.mjs';
import {createSim} from '../../src/sim/night.js';
import {BODY_HZ,BODY_PER_RULE,RULES_DT} from '../../src/core/time.js';
import {placesFor} from '../play-hidestood.mjs';
import {hash} from './listener-walk.mjs';

export const game='47845cc430865f956dabb5ab373125a9a4661544',tree='508d16c0d708115a00a6beb2531a13fe862d6d4b';
export const hands=['left','right'],opposite=h=>hands[1-hands.indexOf(h)];
const eq=assert.deepEqual,angle=(x,z)=>Math.atan2(-x,-z)*180/Math.PI;
const rules=JSON.parse(read('config/rules.json')),map=JSON.parse(read('data/map.json'));
export const times={hz:BODY_HZ,period:BODY_PER_RULE,
  in:Math.ceil(rules.player.hideEnter/RULES_DT)*BODY_PER_RULE,
  out:(Math.ceil(rules.player.hideExit/RULES_DT)-1)*BODY_PER_RULE,wake:rules.wakes[0]};
eq([times.hz,times.period,times.in,times.out],[60,15,75,45]);

export async function plan(){
  const data=loadWorld('data',{losTable:false,keep:1500}),sim=createSim(data),{nav,sight}=data;
  const body=makeBody({map,rules,nav,sight,free:Uint8Array.from(read('data/free.u8'))});
  const server=await createServer({configFile:false,appType:'custom',publicDir:false,
    server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
  try{
    const {makeWay}=await server.ssrLoadModule('/src/xr/way.js');
    const {XR}=await server.ssrLoadModule('/src/xr/numbers.js');
    const way=makeWay({scene:new Scene(),game:{body},lookOut:h=>angle(h.lx-h.x,h.lz-h.z)*Math.PI/180});
    const seeds=[1,2,3,12],nights=seeds.map(seed=>{
      const n=sim.openNight(rules,null,seed,{tell:true});
      return {seed,shut:body.hides.filter(h=>!n.hideOpen[h.i]).map(h=>h.code)};
    });
    eq(way.grips().refused,[]);
    const rows=[];
    for(const hand of hands){
      XR.hands.light=opposite(hand);
      const load=seeds.map(()=>0);
      for(const h of body.hides){
        const {code,i,name,ex,ez,x,z,eye,lx,lz,kind}=h,m=map.hides[i];
        eq([code,x,z,ex,ez],[m.code,m.x,m.y,m.ex,m.ey]);
        // As in xr-shelter-stick: face along the axis, aim for a grip
        // about 46 cm away. Here we only put the body on a legal tile.
        const {rest,out2:[ox,oz],need}=way.edgeOf(h,'in'),floor=[];
        for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
          const centre=v=>(Math.floor(v/nav.res)+.5)*nav.res;
          const px=centre(ex+a*nav.res),pz=centre(ez+b*nav.res);
          if(!body.ok(px,pz)||!body.clearLine(px,pz,nav.x[h.node],nav.y[h.node]))continue;
          if(!map.rooms.find(q=>q.id===m.room).rects.some(([u,v,U,V])=>px>=u&&px<=U&&pz>=v&&pz<=V))continue;
          const dx=px-rest[0],dz=pz-rest[2],depth=dx*ox+dz*oz;
          if(depth<.25||Math.hypot(px-ex,pz-ez)>.34)continue;
          floor.push({at:[px,pz],score:Math.hypot(depth-.46,dx*oz-dz*ox)});
        }
        const stand=floor.sort((a,b)=>a.score-b.score)[0];assert(stand,code);
        const view=placesFor(m).places.sort((a,b)=>a.metres-b.metres)[0];assert(view);
        for(const open of [true,false]){
          const available=nights.filter(n=>n.shut.includes(code)!==open);
          if(!open&&m.group==='keep'){eq(available,[]);continue;}
          assert(available.length,code+' missing '+open);
          const cost=n=>load[seeds.indexOf(n.seed)],{seed}=available.sort((a,b)=>cost(a)-cost(b))[0];
          load[seeds.indexOf(seed)]+=open?1:.2;
          const inside=way.edgeOf(h,'out');
          rows.push({code,i,name,kind,hand,open,seed,absent:way.absent(h,open),warning:open?null:h.shut,
            stand:stand.at,look:angle(-ox,-oz),out:angle(lx-x,lz-z),exit:[ex,ez],spot:[x,z],eye,
            height:Math.min(rules.hand.eye,rest[1]+.57),rest,need,inner:inside.rest,push:inside.need,view});
        }
      }
    }
    for(const hand of hands)for(const open of [true,false]){
      const set=rows.filter(r=>r.hand===hand&&r.open===open);
      eq([set.length,new Set(set.map(r=>r.code)).size],Array(2).fill(open?23:15));
    }
    return {nights,rows,times,speed:XR.turn.smooth,height:rules.hand.eye,fade:Math.ceil(XR.dark.cut*BODY_HZ)};
  }finally{await server.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const p=await plan();
  console.log(hash(p),p.nights,p.times,p.height,p.fade);
  for(const r of p.rows.filter(v=>v.open&&v.hand==='left'))
    console.log(r.code,r.seed,r.stand,r.height,r.look,r.out,r.view.metres,r.view.place);
}
