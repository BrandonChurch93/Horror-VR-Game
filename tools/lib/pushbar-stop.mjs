// R791. A corroborated push, not an easier distance or another way
// to grab. For the straight, non-hinged inside handle of H23 only.
const f32=x=>Number.isFinite(x)&&Math.fround(x)===x;
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);

// Next single-precision coordinate farther from the viewer on -Z.
// Do not assume equal-sized steps at a power of two.
function farther(z){
  if(!f32(z)||z>=0)return null;
  const v=new Float32Array([z]);
  new Uint32Array(v.buffer)[0]++;
  return v[0];
}
function sample(c,flags){
  const {pose:p,rig:s}=flags.tracking??{};
  if(c.code!=='H23'||c.mode!=='out'||c.kind!=='shut'||!c.open||c.given||
    !c.held||c.spent||!c.way||c.way[0]!==0||c.way[1]!==0||c.way[2]!==-1||
    !flags.grab||flags.opened||flags.lost||!s||!p||p.gripLost||
    !p.grip||!p.pos||!p.turn||!p.rot||same(p.grip,p.pos))return null;
  // For a mixed-axis projection we cannot infer an adjacent report.
  if(Math.cos(s.yaw)!==1||Math.abs(Math.sin(s.yaw))>1e-12)return null;
  const z=p.grip[2],ray=p.pos[2];
  if(!f32(z)||z>=0||!f32(ray))return null;
  const basis=[s.rx,s.ry,s.rz,s.yaw,...c.rest,c.need,...p.rot,...p.turn,
    p.grip[0],p.grip[1],p.pos[0],p.pos[1]];
  return basis.every(Number.isFinite)?{basis,z,ray}:null;
}

export function takeBar(c,hand,flags,along){
  if(!flags.closed||!flags.at||!same(flags.at,hand)||c.d!==0)return null;
  const a=sample(c,flags);
  if(!a)return null;
  // Unlike entry, this grip began one report BEHIND the rounded
  // rest plane. Keep the actual projected plane, not the grip,
  // as the reference for the stop. No positive head start.
  const plane=a.z+along;
  if(!(along<0)||farther(a.z)!==Math.fround(plane))return null;
  return {...a,stop:Math.fround(plane-c.need)};
}

export function pushed(c,flags,along){
  const a=c.insideGrip;
  if(!a)return false;
  const b=sample(c,flags);
  if(!b||!same(a.basis,b.basis)){
    c.insideGrip=null;
    return false;
  }
  // The normal test still decides every already-successful push.
  // Require exactly one interval short of the absolute stop and
  // full travel of BOTH reported origins from the same squeeze.
  // A shorter ray, a ray alone, or a bent motion cannot rescue it.
  return along<c.need-1e-9&&farther(b.z)===a.stop&&
    Math.fround(a.z-c.need)===b.z&&a.z-b.z>=c.need&&a.ray-b.ray>=c.need;
}
