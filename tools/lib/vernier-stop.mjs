// R790. A guard for the last representable interval of a *straight*
// pull. This is an isolated experiment, not a new reach tolerance.
// Only use two poses already reported by WebXR. The target ray's
// origin does not generally coincide with the grip: do NOT use it
// to grab, hold, drive the handle, or substitute for a lost grip.
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const f32=x=>Number.isFinite(x)&&Math.fround(x)===x;

function pair(c,tracking){
  if(!tracking)return null;
  const {pose:p,rig:s}=tracking;
  if(!p||p.gripLost||!p.grip||!p.pos||!p.turn||!p.rot)return null;
  // Project the pull axis into the local floor. A general rotation
  // mixes bins on different axes; do not guess in that case.
  const cs=Math.cos(s.yaw),sn=Math.sin(s.yaw);
  const dx=cs*c.way[0]-sn*c.way[2],dz=sn*c.way[0]+cs*c.way[2];
  const i=Math.abs(dx)>Math.abs(dz)?0:2,sign=i?dz:dx;
  if(Math.abs(sign)!==1||Math.abs(i?dx:dz)>1e-12)return null;
  const grip=p.grip[i],ray=p.pos[i];
  if(!f32(grip)||!f32(ray)||same(p.grip,p.pos))return null;
  // Snapshot numbers, never mutable live rig/pose references. Any
  // stick travel, turn or wrist rotation invalidates the tie-break.
  const j=i?0:2;
  const basis=[s.rx,s.ry,s.rz,s.yaw,i,sign,...p.rot,...p.turn,
    p.grip[j],p.grip[1],p.pos[j],p.pos[1]];
  return basis.every(Number.isFinite)?{basis,grip,ray,sign}:null;
}

export function begin(c,hand,flags,along){
  if(c.mode!=='in'||c.kind!=='shut'||!c.given||!c.open||c.d!==0||
    !flags.closed||flags.opened||flags.lost||!flags.at||!same(flags.at,hand))return null;
  const a=pair(c,flags.tracking);
  // The initial grip must be indistinguishable from the handle's
  // rest plane at the precision of that axis. No head start.
  if(!a||Math.fround(a.grip-a.sign*along)!==a.grip)return null;
  return a;
}

export function continueStroke(c,flags,along){
  const a=c.reference;
  if(!a)return false;
  const b=pair(c,flags.tracking);
  if(!b||!same(a.basis,b.basis)){
    c.reference=null;
    return false;
  }
  // Keep the normal stop for every stroke that already passed.
  // The new case must also reach the rounded endpoint measured
  // from the acquired grip, AND the ray must have travelled the
  // full distance without rounding that comparison. No epsilon.
  const end=Math.fround(a.grip+a.sign*c.need);
  return along<c.need-1e-9&&a.sign*(b.grip-end)>=0&&
    a.sign*(b.ray-a.ray)>=c.need;
}
