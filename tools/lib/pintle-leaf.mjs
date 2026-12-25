// R705. A laboratory part cut from the indexed Security office mesh.
// No change to the GLB, its materials, the other lockers or the VR grip.
// The same function runs on the parsed model and in the browser trial.
export function divide(T,metal){
  const g=metal.geometry,p=g.attributes.position,ix=g.index,attrs=Object.entries(g.attributes);
  const check=(v,s)=>{if(!v)throw Error('H22: '+s);};
  check(metal.name==='office_metal'&&p.count===2904&&ix.count===4356,'wrong input');
  const fixed=[],door=[],back=[],toe=[],moving=[],stays=[],jamb=[],xs=new Set(),ys=new Set();
  const mm=x=>Math.round(1000*x);
  const corners=j=>[ix.getX(j*3),ix.getX(j*3+1),ix.getX(j*3+2)];
  const vertex=i=>[p.getX(i),p.getY(i),p.getZ(i)];
  const point=i=>vertex(i).map(mm);
  const triangle=(to,ids)=>to.push(...ids.map(i=>({i})));
  // The pull plate was a bevel over an uninterrupted flat. Connect
  // those skins. Reuse the precise outside rectangle of its bevel;
  // interpolate the door's UVs on the new inside edge of the flat.
  const surround=()=>{
    const face=[...new Set([...corners(400),...corners(401)])];
    const plate=[...new Set(Array.from({length:10},(_,k)=>corners(1108+k)).flat())]
      .filter(i=>mm(p.getZ(i))===39154);
    const rectangle=ids=>{
      const x=ids.map(i=>p.getX(i)),y=ids.map(i=>p.getY(i));
      const pick=(a,b)=>ids.find(i=>p.getX(i)===a(...x)&&p.getY(i)===b(...y));
      const {min:l,max:h}=Math;
      const result=[pick(l,l),pick(l,h),pick(h,h),pick(h,l)];
      check(result.every(i=>Number.isInteger(i)&&mm(p.getZ(i))===39154),'plate rim');
      return result;
    };
    const outside=rectangle(face),inside=rectangle(plate);
    const [a,b,,d]=outside,outer=outside.map(i=>({i}));
    const inner=inside.map(k=>{
      const x=(p.getX(k)-p.getX(a))/(p.getX(d)-p.getX(a));
      const y=(p.getY(k)-p.getY(a))/(p.getY(b)-p.getY(a));
      check(x>0&&x<1&&y>0&&y<1,'footprint');
      const v={i:a,position:vertex(k)};
      for(const name of ['uv','uv1']){
        const f=g.attributes[name];
        v[name]=[0,1].map(j=>{
          const c=f.getComponent(a,j);
          return c+(f.getComponent(d,j)-c)*x+(f.getComponent(b,j)-c)*y;
        });
      }
      return v;
    });
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      door.push(outer[i],outer[j],inner[j],outer[i],inner[j],inner[i]);
    }
  };
  const movingFace=(j,ids)=>{
    if(j===400)return surround();
    if(j===401)return;
    // Split the long side edges at the three low louvre lips on
    // either side. A T-junction isn't a pair of opposed mesh edges.
    for(let h=0;h<3;h++){
      const i=ids[h],other=ids[(h+1)%3],end=ids[(h+2)%3];
      if(p.getX(i)!==p.getX(other)||p.getY(i)!==p.getY(other)||
         ![296,346,396].includes(mm(p.getY(i)))||Math.abs(mm(p.getZ(i))-mm(p.getZ(other)))!==10)continue;
      const mid={i,other,w:(Math.fround(39.158)-p.getZ(i))/(p.getZ(other)-p.getZ(i))};
      door.push({i},mid,{i:end},mid,{i:other},{i:end});return;
    }
    triangle(door,ids);
  };
  for(let j=0;j<ix.count/3;j++){
    const ids=corners(j),v=ids.map(point),every=f=>v.every(f);
    const locker=every(([x,y,z])=>x>=20300&&x<=22100&&y>=0&&y<=1900&&z>=39150&&z<=39850);
    // The opposite return is interleaved with the fixed upright. Do
    // not select its neighbours, or the flush strip over the opening.
    const leaf=locker&&every(([x,y,z])=>x>=20940&&x<=21460&&y>=100&&y<=1840&&z<=39164)&&
      v.some(([,,z])=>z<39164);
    if(leaf){
      check((j>=360&&j<=485)||j===488||j===489||(j>=492&&j<=609)||(j>=1108&&j<=1117),'leaf '+j);
      moving.push(j);movingFace(j,ids);
      for(const i of ids)if(mm(p.getZ(i))===39164){xs.add(p.getX(i));ys.add(p.getY(i));}
    }else if(j===918||j===919){
      // A single horizontal strip bridges the toe and the moving
      // panel. Divide it at the same depth as the upright. Interpolate
      // the two texture channels there; keep both pieces, same winding.
      check(every(([,y,z])=>y===100&&[39154,39175].includes(z)),'toe');
      const row=[...new Set([...corners(918),...corners(919)])];
      for(const i of ids){
        const outer=mm(p.getZ(i))===39154;
        const other=row.find(k=>p.getX(i)===p.getX(k)&&p.getZ(i)!==p.getZ(k));
        check(other!==undefined,'toe mate');
        const mid={i,other,w:(Math.fround(39.164)-p.getZ(i))/(p.getZ(other)-p.getZ(i))};
        fixed.push(outer?mid:{i});toe.push(fixed.at(-1));door.push(outer?{i}:mid);
      }
    }else{
      stays.push(j);triangle(fixed,ids);
      if(locker)jamb.push(j);
    }
  }
  check(moving.length===198&&stays.length===1252&&xs.size===2,'partition');
  // The room was built to be seen only from outside. Add an actual
  // steel back, not a visibility switch. Use the full vertical seam
  // on each returned edge; +Z points into the locker.
  const [x0,x1]=[...xs].sort((a,b)=>a-b),heights=[...ys].sort((a,b)=>a-b);
  const y0=heights[0],y1=heights.at(-1),z=Math.fround(39.164);
  check([x0,x1,y0,y1].map(mm).join(',')==='20940,21460,100,1840','seam');
  const sample=corners(486)[0];
  const rear=(x,y)=>({i:sample,position:[x,y,z],normal:[0,0,1],uv:[x-x0,y-y0]});
  for(let j=1;j<heights.length;j++){
    const lo=heights[j-1],hi=heights[j];
    const a=rear(x0,lo),b=rear(x1,lo),c=rear(x1,hi),d=rear(x0,hi);
    back.push(a,b,c,a,c,d);
  }
  // Keep all outer faces unmodified. Add backs to the fixed casing
  // only, not the rest of the metal in this room. A sightline from
  // inside must still be stopped by a side door or the lintel.
  const lining=[];
  for(const j of jamb){
    for(const i of corners(j).reverse())lining.push({i,normal:[0,1,2].map(k=>-g.attributes.normal.getComponent(i,k))});
  }
  check(toe.length===6,'separate toe');
  for(const v of toe.reverse())lining.push({...v,normal:[0,1,0]});
  const make=rows=>{
    const out=new T.BufferGeometry();
    for(const [name,src] of attrs){
      const a=new Float32Array(rows.length*src.itemSize);
      rows.forEach((r,j)=>{
        for(let k=0;k<src.itemSize;k++){
          const x=src.getComponent(r.i,k);
          a[j*src.itemSize+k]=r[name]?.[k]??(r.other===undefined?x:x+r.w*(src.getComponent(r.other,k)-x));
        }
      });
      out.setAttribute(name,new T.BufferAttribute(a,src.itemSize));
    }
    out.setIndex(rows.map((_,i)=>i));
    out.computeBoundingBox();out.computeBoundingSphere();
    return out;
  };
  const solid=make(door.concat(back)),frame=make(fixed.concat(lining));
  const leaf=new T.Mesh(solid,metal.material);
  leaf.name='H22 middle door';leaf.matrixAutoUpdate=false;
  leaf.castShadow=metal.castShadow;leaf.receiveShadow=metal.receiveShadow;
  leaf.layers.mask=metal.layers.mask;
  const axis=new T.Vector3(x0,0,Math.fround(39.154));
  const turn=new T.Matrix4(),to=new T.Matrix4().makeTranslation(...axis);
  const from=new T.Matrix4().makeTranslation(-axis.x,0,-axis.z);
  const sizes=[fixed.length/3,lining.length/3,door.length/3,back.length/3];
  check(sizes.join(',')==='1254,930,212,60','closed door');
  return {metal,leaf,solid,frame,axis,moving,stays,jamb,sizes,
    swing(yaw){
      leaf.matrix.copy(to).multiply(turn.makeRotationY(yaw)).multiply(from);
      leaf.matrixWorldNeedsUpdate=true;
      return leaf.matrix;
    },
    fit(){
      check(metal.geometry===g&&!leaf.parent,'already fitted');
      metal.geometry=frame;metal.add(leaf);
    },
    release(){
      check(metal.geometry===frame&&leaf.parent===metal,'not fitted');
      metal.remove(leaf);metal.geometry=g;
      solid.dispose();frame.dispose();
    }
  };
}

// The door is forced out over the duration of the existing entry fade.
// Keep it open until the night has cut to black.
export function sweepAngle(t,duration){
  const u=Math.min(1,Math.max(0,t/duration));
  return u*u*(3-2*u)*Math.PI*104/180;
}
