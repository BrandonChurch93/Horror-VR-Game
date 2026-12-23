// R622. Title to the Staff locker with a physical left or right action
// hand. The player may decline the pickup. Same stick tape and night.
// A stopped headset turn isn't a change to the game's camera or controls.
// node tools/lib/staff-turn-live.mjs record stock left carry out/work/NEW
import assert from 'node:assert/strict';
import {basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {design,schedule,code,hook,run,load} from './staff-listen-live.mjs';
import {plan} from './staff-walk.mjs';
import {build} from './trolley-right-live.mjs';
import {candidate} from './staff-edge-trial.mjs';
import {sha,hash} from './listener-walk.mjs';
import {store} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import sharp from 'sharp';

const eq=assert.deepStrictEqual;
export const angles=[0,22,23,32,33,35];
export const pairs=['left-carry','left-empty','right-carry','right-empty'];
export function test(hand,loadout,name){
  assert(pairs.includes(hand+'-'+loadout));
  const c=design('quiet',name),right=hand==='right',carry=loadout==='carry';
  const pick=plan(hand,name),p=pick.rows.filter(r=>r.step<=1014);
  eq([pick.seed,c.seed,c.rows[p.length-1].step],[425,425,1014]);
  const rows=c.rows.map((old,i)=>{
    const r={...(p[i]??old)};
    const move=r.label.match(/^(in|out)(?:reach([1-5])|close|pull[1-5])$/);
    if(right&&move){
      // Approach each actual grip from the same travelling hand, without
      // changing the route round the table or the physical stick roles.
      const dx=move[1]==='in'?.36:.30;
      r.pose=[...r.pose];r.pose[0]+=dx*(move[2]?Number(move[2])/5:1);
    }
    if(!carry){
      r.grip=!!r.trigger; // fresh side squeeze instead of a trigger
      if('trigger' in r)r.trigger=false;
    }
    return r;
  });
  if(!right&&carry)eq(rows,c.rows);
  eq(rows.map(r=>[r.step,r.axes,r.click,r.steer]),c.rows.map(r=>[r.step,r.axes,r.click,r.steer]));
  const photos=[2791,3731,3735,3736],mode=hand+'-'+loadout;
  const list=schedule({...c,hand,carry,rows,query:pick.query},{mode,end:c.end,photos,pairs:[2791],who:2,contact:null});
  const first=['text','handle','glove','locker','shell','shell+glove'];
  if(carry)first.push('jar','shell+jar','shell+jar+glove');
  const all='text+handle+locker'+(carry?'+jar':'');
  first.push(all,all+'+glove',all+'+shell',all+'+shell+glove','restore');
  return {...list,angles,first,final:['text','text+handle','text+glove','restore']};
}

// In the rendered scene the action glove is the skinned "left" mesh in
// both roles. Only its carrier is mirrored. No masking of the other hand,
// its light, or other instances of the shatter prop. The jar transform is
// written anew on every display, so the omission must follow that write.
async function view({s,X,H,G,cfg,shot,match,must,draw,pitch}){
  const copies=window.__play.copies, stringify=JSON.stringify;
  let scene=copies.group;while(scene.parent)scene=scene.parent;
  const mesh=name=>{
    const m=scene.getObjectByName(name);
    must(m?.isMesh&&m.visible&&m.layers.mask!==2**31,'no '+name);return m;
  };
  const text=mesh('xr words prompt'),handle=mesh('way edge inside');
  const glove=mesh('hand: left'),shell=mesh('xr hide');
  const surfaces={text,handle,glove,shell};
  must(scene.isScene&&glove.isSkinnedMesh&&(glove.matrixWorld.determinant()<0)===(cfg.hand==='right'),'grip mirror');
  must(s.game.phase==='hidden'&&s.game.hidden===5&&s.game.holding===(cfg.carry?9:-1)&&
    s.game.prompt===s.words.promptLines[0]&&!s.veil.cut&&!s.game.tablet&&!s.game.torch,'not in H6');
  const stamp=q=>stringify([G.night(),q.step,q.game,q.rig,q.torch,q.veil,q.way.cur,q.way.pulses,q.hands.left,q.words.promptLines]);
  const expected=stamp(s),tex=()=>text.material.map.image.toDataURL('image/png');
  const texture=tex(),reading=()=>Object.values(surfaces).map(m=>[m.name,m.renderOrder,m.layers.mask,m.matrixWorld.toArray()]);
  const original=reading(),frame=shot.frames[0],at=shot.step;
  const turn=a=>{
    const y=(cfg.hand==='left'?1:-1)*a*Math.PI/360,b=pitch/2;
    H.quaternion.set(Math.cos(y)*Math.sin(b),Math.sin(y)*Math.cos(b),-Math.sin(y)*Math.sin(b),Math.cos(y)*Math.cos(b));
  };
  const same=(a,b)=>stringify(a)===stringify(b);
  let locker,jar;
  if(at===3731){
    const room=mesh('staff_metal'),g=room.geometry,v=g.attributes.position,idx=g.index;
    must(room.parent.name==='staff'&&room.matrixWorld.equals(room.matrixWorld.clone().identity()),'room frame');
    // The five locker boxes only. Keep the vending machine, chairs and
    // the rest of the combined metal buffer, including its draw range.
    const inbox=n=>v.getX(n)>=46.799&&v.getX(n)<=49.601&&v.getY(n)>=-.001&&v.getY(n)<=1.901&&
      v.getZ(n)>=.199&&v.getZ(n)<=.901;
    const hits=[];
    for(let i=0;i<idx.count;i+=3)if([0,1,2].every(j=>inbox(idx.getX(i+j))))hits.push(i);
    must(hits.length===60&&hits.every((k,j)=>k===468+j*3),'check locker indices '+stringify(hits));
    const save=idx.array.slice(),end=hits.at(-1)+3;
    locker={start:hits[0],end,count:idx.count,mask(on){
      if(on)idx.array.fill(save[hits[0]],hits[0],end);else idx.array.set(save);
      idx.needsUpdate=true;
    },clean:()=>save.every((k,j)=>idx.array[j]===k)};
    const n=copies.at('N10'),group=copies.group.children.filter(m=>m.userData.prop===n.kind);
    const index=copies.list().filter(p=>p.kind===n.kind).findIndex(p=>p.code==='N10');
    must(n.kind==='shatter'&&n.shown&&group.length===1&&index>=0&&index<group[0].count,'jar index');
    const matrix=group[0].instanceMatrix,before=matrix.array.slice(),start=16*index;
    must(n.at.every((x,i)=>Math.abs(before[start+12+i]-x)<.00001),'wrong N10');
    const prior=scene.onBeforeRender;
    jar={index,count:group[0].count,at:n.at,mask(on){
      if(!on){scene.onBeforeRender=prior;matrix.array.set(before);matrix.needsUpdate=true;return;}
      scene.onBeforeRender=function(...args){
        prior.apply(this,args);
        matrix.array.fill(0,start,start+15);matrix.needsUpdate=true;jar.hits++;
      };
    },clean:()=>scene.onBeforeRender===prior&&before.every((x,i)=>matrix.array[i]===x)};
  }
  const study=shot.study={original,texture,rows:[],normal:{...frame}};
  if(locker)study.buffers={locker:[locker.start,locker.end,locker.count],jar:[jar.index,jar.count,jar.at]};
  const photograph=async (key,angle)=>{
    const off=key.split('+'),layers=Object.values(surfaces).map(o=>o.layers.mask);
    const block=off.includes('locker'),omit=off.includes('jar');
    if(jar)jar.hits=0;
    try{
      for(const [id,m] of Object.entries(surfaces))if(off.includes(id))m.layers.set(31);
      if(block)locker.mask(true);
      if(omit)jar.mask(true);
      draw.begin(false);
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      const q=f.state;
      must(expected===stamp(q)&&expected===stamp(p.state),'time or action changed '+key);
      must(!!jar?.hits===omit,'missing jar omission');
      const yaw=(cfg.hand==='left'?1:-1)*angle;
      const err=q.head.yaw-s.head.yaw-yaw;
      must(Math.abs(err-360*Math.round(err/360))<.0001&&Math.abs(q.head.pitch-s.head.pitch)<.0001,'head '+stringify([q.head,angle]));
      return {...match(f,p),draws:draw.read(),key,angle,masks:Object.values(surfaces).map(m=>m.layers.mask),
        buffers:[block,jar?.hits??0],head:q.head,bounds:X.promptIn(),board:text.matrixWorld.toArray()};
    }finally{
      if(block)locker.mask(false);
      if(omit)jar.mask(false);
      Object.values(surfaces).forEach((m,i)=>{m.layers.mask=layers[i];});
    }
  };
  for(const a of at===3736?cfg.angles:[0]){
    const first=a===0?{...frame,head:s.head,bounds:X.promptIn(),board:original[0][3]}:
      (turn(a),await photograph('normal',a));
    const set=at===2791?['text','restore']:at===3731?cfg.first:cfg.final;
    const row={angle:a,first,tests:[]};study.rows.push(row);
    for(const key of set){
      const f=await photograph(key,a);
      must(same(f.head,first.head)&&same(f.board,first.board)&&same(f.bounds,first.bounds),'pose changed '+key);
      if(key==='restore')must(f.url===first.url,'RGB not restored '+a);
      row.tests.push(f);
    }
    if(a)console.info('Cover turn',cfg.mode,at,a,first.head.yaw,first.bounds.map(q=>q.whole).join('/'));
  }
  if(at===3736){
    turn(0);const back=await photograph('back',0);
    must(back.url===frame.url&&same(back.head,s.head),'return to original view');study.back=back;
  }
  must(same(original,reading())&&tex()===texture&&(!locker||locker.clean()&&jar.clean()),'scene not restored');
}

function program(){
  let src=code;
  const change=(a,b)=>{eq(src.split(a).length,2,a);src=src.replace(a,()=>b);};
  change("s.settings.light==='right'",'s.settings.light===query.xrlight');
  change('C.updateAxes(','H.controllers.left.updateAxes(');
  change('T.updateAxes(','H.controllers.right.updateAxes(');
  change("C.setButtonValueImmediate('thumbstick'","H.controllers.left.setButtonValueImmediate('thumbstick'");
  change('axes:[...C.inputSource','axes:[...H.controllers.left.inputSource');
  change('steer:T.inputSource','steer:H.controllers.right.inputSource');
  change('g.holding===9&&Math.hypot','g.holding===(cfg.carry?9:-1)&&Math.hypot');
  const end='    }\n  }\n  return {query,visits:';
  change(end,end.replace('  }\n  return','    await ('+view.toString()+')({s,X,H,G,cfg,shot,match,must,draw,pitch});\n  }\n  return'));
  new Function('return '+src);return src;
}
export const script=program();

// Each new head pose is a full lossless stereo pair. For the additional
// shell omissions use the shell-free view, not the almost black normal
// view, as a second reference. Each delta is still exact in both eyes.
async function saveTurns(v,save){
  const n=v.config.eye,raw={width:n*2,height:n,channels:3};
  const prefix='data:image/png;base64,';
  async function decode(f){
    assert(f.url.startsWith(prefix));
    const b=Buffer.from(f.url.slice(prefix.length),'base64');
    const {data,info}=await sharp(b,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[2*n,n,3]);eq([gl(data,n,0),gl(data,n,1)],f.gl);
    f.image={raw:sha(b),rgb:sha(data)};delete f.url;return data;
  }
  for(const s of v.shots){
    const study=s.study;
    for(const r of study.rows){
      const base=r.first,label=s.label+'-a'+r.angle,url=base.url;
      if(r.angle)await store({label,frames:[base]},save,n);
      else{eq(base.url,study.normal.url);base.image=s.frames[0].image;delete base.url;}
      const b=await decode({...base,url});
      eq(sha(b),base.image.rgb);
      let shell;
      for(const f of r.tests){
        const key=label+'-'+f.key.replaceAll('+','-');
        if(f.key==='shell'){
          shell=await decode({...f});f.anchor='self';
          await store({label:key,frames:[f]},save,n);
          eq(sha(shell),f.image.rgb);continue;
        }
        const reference=f.key.split('+').includes('shell')?shell:b;
        assert(reference);
        if(reference===shell)f.anchor='shell';
        const d=await decode(f);
        if(d.equals(reference))continue;
        assert(f.key!=='restore');
        for(let i=0;i<d.length;i++)d[i]^=reference[i];
        const out=await sharp(d,{raw}).webp({lossless:true,effort:2}).toBuffer();
        assert(d.equals(await sharp(out).raw().toBuffer()));
        f.image.webp=sha(out);save(key+'-xor1.webp',out);
      }
    }
    if(study.back){eq(study.back.url,study.normal.url);await decode(study.back);}
    delete study.normal;
  }
}
export async function visit(op,b,hand,loadout,dir){
  const cfg=test(hand,loadout,basename(dir));
  console.log('H6 turn',cfg.mode,hash(cfg.rows),sha(script),sha(hook),b.summary.manifest);
  if(op==='record')return run(dir,cfg,b,script,hook,saveTurns);
  eq(op,'read');return load(dir,cfg,b,script,hook);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,which,hand,loadout,dir,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='plan'){
    for(const k of pairs){const c=test(...k.split('-'),'t-'+k);console.log(k,c.rows.length,hash(c.rows),c.photos,sha(script));}
  }else{
    const a=await build();assert(['stock','aside'].includes(which));
    const b=which==='stock'?a:await candidate(a);
    try{await visit(op,b,hand,loadout,dir);}finally{b.site.clean();}
  }
  process.exit(0);
}
